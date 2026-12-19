"""Offline regression tests. Never make real AWS calls."""
import os
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient
from backend import app as api


class ApiTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(api.app)
        self.payload = {"language": "en", "input": {"question": "What is JanMitra?"}}

    def test_health_and_demo_do_not_need_aws(self):
        with patch.dict(os.environ, {"JANMITRA_BEDROCK_ENABLED": "0"}), patch.object(api, "aws_client") as aws:
            self.assertEqual(self.client.get("/health").json(), {"status": "ok"})
            response = self.client.post("/ask-ai", json=self.payload)
            self.assertEqual(response.status_code, 200)
            self.assertIsNone(response.json()["audio"])
            aws.assert_not_called()

    def test_rejects_blank_long_and_unsupported_language(self):
        for payload in (
            {"language": "en", "input": {"question": " "}},
            {"language": "en", "input": {"question": "a" * 2001}},
            {"language": "fr", "input": {"question": "Hello"}},
        ):
            with self.subTest(language=payload["language"], length=len(payload["input"]["question"])):
                self.assertEqual(self.client.post("/ask-ai", json=payload).status_code, 422)

    def test_voice_failure_does_not_discard_generated_text(self):
        with patch.dict(os.environ, {"JANMITRA_BEDROCK_ENABLED": "1", "JANMITRA_POLLY_ENABLED": "1"}), \
                patch.object(api, "ask_bedrock", return_value="Example explanation"), \
                patch.object(api, "generate_voice", side_effect=RuntimeError):
            self.assertEqual(
                self.client.post("/ask-ai", json=self.payload).json(),
                {"response": "Example explanation", "audio": None},
            )

    def test_tamil_does_not_use_the_english_polly_voice(self):
        with patch.dict(os.environ, {"JANMITRA_BEDROCK_ENABLED": "1", "JANMITRA_POLLY_ENABLED": "1"}), \
                patch.object(api, "ask_bedrock", return_value="மாதிரி"), patch.object(api, "generate_voice") as voice:
            payload = {**self.payload, "language": "ta"}
            self.assertEqual(self.client.post("/ask-ai", json=payload).json(), {"response": "மாதிரி", "audio": None})
            voice.assert_not_called()

    def test_provider_error_is_controlled(self):
        with patch.dict(os.environ, {"JANMITRA_BEDROCK_ENABLED": "1"}), \
                patch.object(api, "ask_bedrock", side_effect=RuntimeError("private provider error")):
            response = self.client.post("/ask-ai", json=self.payload)
            self.assertEqual(response.status_code, 503)
            self.assertNotIn("private", response.text)

    def test_audio_only_serves_generated_mp3_names(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(api, "AUDIO_DIR", Path(tmp)):
            name = "speech_" + ("a" * 32) + ".mp3"
            (Path(tmp) / name).write_bytes(b"sample")
            (Path(tmp) / "notes.txt").write_text("not an audio file")
            self.assertEqual(self.client.get("/audio/" + name).content, b"sample")
            self.assertEqual(self.client.get("/audio/notes.txt").status_code, 404)
            self.assertEqual(self.client.get("/audio/speech_" + ("b" * 32) + ".mp3").status_code, 404)
