"""Exercise the configured AWS request/response shapes without a live account."""
import io
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

import boto3
from botocore.response import StreamingBody
from botocore.stub import ANY, Stubber

from backend import app


def client(service):
    return boto3.client(service, region_name="us-east-1", aws_access_key_id="test-only",
                        aws_secret_access_key="test-only")


class AwsContractTests(unittest.TestCase):
    def test_bedrock_stream_to_text(self):
        bedrock = client("bedrock-runtime")
        payload = json.dumps({"generation": " Example explanation. "}).encode()
        with Stubber(bedrock) as stub, patch.object(app, "aws_client", return_value=bedrock):
            stub.add_response(
                "invoke_model",
                {"body": StreamingBody(io.BytesIO(payload), len(payload)), "contentType": "application/json"},
                {"modelId": ANY, "body": ANY, "contentType": "application/json", "accept": "application/json"},
            )
            self.assertEqual(app.ask_bedrock("What is a scheme?", "ta"), "Example explanation.")
            stub.assert_no_pending_responses()

    def test_polly_stream_to_audio_file(self):
        polly = client("polly")
        payload = b"synthetic-audio-fixture"
        with tempfile.TemporaryDirectory() as tmp, Stubber(polly) as stub, \
                patch.object(app, "AUDIO_DIR", Path(tmp)), patch.object(app, "aws_client", return_value=polly):
            stub.add_response(
                "synthesize_speech",
                {"AudioStream": StreamingBody(io.BytesIO(payload), len(payload)), "ContentType": "audio/mpeg"},
                {"Text": "Example explanation.", "VoiceId": "Joanna", "OutputFormat": "mp3"},
            )
            name = app.generate_voice("Example explanation.")
            self.assertRegex(name, r"^speech_[a-f0-9]{32}\.mp3$")
            self.assertEqual((Path(tmp) / name).read_bytes(), payload)
            stub.assert_no_pending_responses()
