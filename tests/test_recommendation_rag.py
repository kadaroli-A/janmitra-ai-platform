import os
import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient
from backend import app as api

class RecommendationRagTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(api.app)
        self.q = {"scheme_id": "tn-twees", "language": "en"}

    def test_public_retrieval_topics_and_no_profile(self):
        with patch.dict(os.environ, {"JANMITRA_RECOMMENDATION_GENERATION_ENABLED": "0"}), patch.object(api, "aws_client") as aws:
            result = self.client.post("/recommendation-evidence", json=self.q).json()
            self.assertEqual(result["mode"], "retrieval")
            self.assertTrue(4 <= len(result["sources"]) <= 6)
            self.assertTrue(all(r["id"].startswith("twees-") for r in result["sources"]))
            self.assertTrue(any("optional" in r["text"] for r in result["sources"]))
            self.assertEqual(self.client.post("/recommendation-evidence", json={**self.q,"profile":{"name":"private"}}).status_code,422)
            self.assertEqual(self.client.post("/recommendation-evidence",json={**self.q,"scheme_id":"unindexed"}).json()["mode"],"abstain")
            aws.assert_not_called()

    def test_generation_auth_and_validation(self):
        good=[{"text":"Project limit is ₹10 lakh.","citations":["twees-finance"]}]
        env={"JANMITRA_RECOMMENDATION_GENERATION_ENABLED":"1","JANMITRA_RECOMMENDATION_GENERATION_TOKEN":"local-test-only"}
        with patch.dict(os.environ,env),patch.object(api,"synthesize_recommendation_bedrock",return_value=good) as model:
            self.assertEqual(self.client.post("/recommendation-evidence",json=self.q).json()["mode"],"retrieval")
            model.assert_not_called()
            self.assertEqual(self.client.post("/recommendation-evidence",json=self.q,headers={"Authorization":"Bearer wrong"}).json()["mode"],"retrieval")
            model.assert_not_called()
            res=self.client.post("/recommendation-evidence",json=self.q,headers={"Authorization":"Bearer local-test-only"}).json()
            self.assertEqual(res["mode"],"generated")
            self.assertEqual(res["claims"],good)
            self.assertEqual(model.call_args.args[1],"en")
        bads=[[{"text":"Project limit is ₹99 lakh.","citations":["twees-finance"]}],
              [{"text":"You are eligible.","citations":["twees-finance"]}],
              [{"text":"Unsupported","citations":["unindexed"]}],
              [{"text":"No sources","citations":[]}]]
        for bad in bads:
            with patch.dict(os.environ,env),patch.object(api,"synthesize_recommendation_bedrock",return_value=bad):
                result=self.client.post("/recommendation-evidence",json=self.q,headers={"Authorization":"Bearer local-test-only"}).json()
                self.assertEqual(result["mode"],"retrieval")
        with patch.dict(os.environ,env),patch.object(api,"synthesize_recommendation_bedrock",side_effect=RuntimeError):
            self.assertEqual(self.client.post("/recommendation-evidence",json=self.q,headers={"Authorization":"Bearer local-test-only"}).json()["mode"],"retrieval")

    def test_canonical_frontend_cors(self):
        r=self.client.options("/recommendation-evidence",headers={"Origin":"https://janmitra-ai-platform.vercel.app","Access-Control-Request-Method":"POST","Access-Control-Request-Headers":"content-type,authorization"})
        self.assertEqual(r.status_code,200)
        self.assertEqual(r.headers["access-control-allow-origin"],"https://janmitra-ai-platform.vercel.app")

    def test_live_corpus_status(self):
        result=self.client.get("/knowledge-base-status").json()
        self.assertEqual(result,{"passages":69,"schemes":36,"latest_review":"2026-12-29"})
