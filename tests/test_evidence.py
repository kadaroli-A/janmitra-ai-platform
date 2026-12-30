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


    def test_explicit_topic_priority_reaches_public_documents_and_status(self):
        with patch.dict(os.environ, {"JANMITRA_EVIDENCE_GENERATION_ENABLED":"0"}), patch.object(api,"aws_client") as aws:
            for lang in ("en","ta","hi"):
                for scheme,topic,expected in (
                    ("tn-uyegp","documents","tn-uyegp-dic2025-checklist"),
                    ("tn-aabcs","documents","tn-aabcs-dic2025-checklist"),
                    ("pm-vishwakarma","status","pmv-current-registration-target"),
                    ("ka-anna-bhagya","status","ka-ab-roster-note"),
                    ("tn-bc-sewing-machine","documents","bc-sewing-cuddalore-checklist"),
                    ("tn-rural-girls-incentive","documents","rural-girls-cuddalore-checklist"),
                    ("tn-disability-bus-concession","documents","dis-bus-cuddalore-checklist"),
                ):
                    response=self.client.post("/evidence-answer",json={"scheme_id":scheme,"topic":topic,"language":lang}).json()
                    self.assertEqual(response["mode"],"retrieval")
                    self.assertEqual(response["sources"][0]["id"],expected)
                    self.assertIn(response["sources"][0]["text"],response["answer"])
            aws.assert_not_called()

    def test_corrected_state_charter_and_scoped_document_routes(self):
        with patch.dict(os.environ, {"JANMITRA_EVIDENCE_GENERATION_ENABLED": "0"}), patch.object(api, "aws_client") as aws:
            for lang in ("en", "ta", "hi"):
                for scheme, topic, expected in (
                    ("tn-girl-child-protection", "eligibility", "girl-protect-additional"),
                    ("tn-girl-child-protection", "age", "girl-protect-additional"),
                    ("tn-girl-child-protection", "documents", "girl-protect-docs"),
                    ("tn-girl-child-protection", "benefit", "girl-protect-maturity"),
                    ("pmjdy", "documents", "jdy-bob-ovd"),
                    ("kl-kasp", "apply", "kl-kasp-add-members"),
                    ("tn-janani-suraksha", "documents", "jsy-tn-chennai-payment"),
                    ("haryana-old-age-samman", "eligibility", "hr-oas-pension-difference"),
                    ("haryana-old-age-samman", "documents", "hr-oas-ppp-age-proof"),
                    ("tn-tabcedco-group", "documents", "tab-gls-cuddalore-checklist"),
                    ("pmkvy", "apply", "pmkvy-sidh-batch-workflow"),
                    ("pmkvy", "documents", "pmkvy-sidh-ekyc"),
                    ("ddu-gky", "age", "ddu-gky-requirements"),
                    ("ddu-gky", "documents", "ddu-gky-documents"),
                    ("ddu-gky", "apply", "ddu-gky-apply"),
                    ("ddu-gky", "fee", "ddu-gky-2-deposit"),
                    ("ddu-gky", "status", "ddu-gky-2-guideline-scope"),
                    ("rseti", "documents", "rseti-kaushal-panjee-enrolment"),
                ):
                    result=self.client.post("/evidence-answer",json={"scheme_id":scheme,"topic":topic,"language":lang}).json()
                    self.assertEqual(result["mode"],"retrieval")
                    self.assertEqual(result["sources"][0]["id"],expected)
                    if scheme == "tn-girl-child-protection" and topic in ("eligibility","age"):
                        self.assertIn("40",result["sources"][0]["text"])
                        self.assertNotIn("49",result["answer"])
            aws.assert_not_called()
