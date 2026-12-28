import os
import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient
from backend import app as api


class EvidenceTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(api.app)
        self.query = {"scheme_id": "e-shram-registration", "topic": "fee", "language": "en"}

    def test_public_metadata_only_and_no_model_by_default(self):
        with patch.dict(os.environ, {"JANMITRA_EVIDENCE_GENERATION_ENABLED": "0"}), patch.object(api, "aws_client") as aws:
            result = self.client.post("/evidence-answer", json=self.query).json()
            self.assertEqual(result["mode"], "retrieval")
            self.assertIn("Registration is free", result["answer"])
            self.assertEqual(result["sources"][0]["source_url"], "https://eshram.gov.in/faqs")
            unknown = self.client.post("/evidence-answer", json={**self.query, "scheme_id": "unknown"}).json()
            self.assertEqual(unknown, {"mode":"abstain", "answer":None, "sources":[]})
            self.assertEqual(self.client.post("/evidence-answer", json={**self.query,"profile":{"name":"synthetic"}}).status_code, 422)
            aws.assert_not_called()

    def test_model_may_not_invent_or_drop_facts(self):
        with patch.dict(os.environ, {"JANMITRA_EVIDENCE_GENERATION_ENABLED": "1"}):
            for returned in [["invented"], ["eshram-fee","eshram-fee"], "fake"]:
                with patch.object(api, "select_evidence_bedrock", return_value=returned):
                    result = self.client.post("/evidence-answer", json=self.query).json()
                    self.assertEqual(result["mode"], "retrieval")
                    self.assertIn("Registration is free", result["answer"])
            with patch.object(api, "select_evidence_bedrock", return_value=["eshram-fee"]) as model:
                result=self.client.post("/evidence-answer", json=self.query).json()
                self.assertEqual(result["mode"],"model_ordered_evidence")
                self.assertEqual(model.call_args.args[1:],("en","fee"))

    def test_multilingual_and_scheme_isolation(self):
        q={**self.query,"language":"ta"}
        with patch.dict(os.environ,{"JANMITRA_EVIDENCE_GENERATION_ENABLED":"0"}):
            self.assertIn("பதிவு இலவசம்",self.client.post("/evidence-answer",json=q).json()["answer"])
            self.assertEqual(self.client.post("/evidence-answer",json={**q,"scheme_id":"tn-nhis-pensioner-2026"}).json()["mode"],"abstain")
