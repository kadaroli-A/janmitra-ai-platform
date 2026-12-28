import json
import os
import unittest
from unittest.mock import Mock, patch
from fastapi.testclient import TestClient
from backend import app as api
from backend import main_rag


class MainRagTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(api.app)
        self.query = {"scheme_ids": ["tn-twees", "e-shram-registration", "pm-kisan"], "language": "ta"}
        self.env = {"JANMITRA_MAIN_RAG_ENABLED":"1", "JANMITRA_MAIN_RAG_TOKEN":"test-only",
                    "JANMITRA_MAIN_RAG_MODEL_ID":"test-model", "JANMITRA_MAIN_RAG_MAX_CALLS":"3"}
        self.header = {"Authorization": "Bearer test-only"}

    def post(self, query=None, header=None):
        return self.client.post("/main-recommendations", json=query or self.query, headers=header or {})

    def test_public_request_is_bounded_private_and_abstains(self):
        with patch.dict(os.environ, self.env), patch.object(api, "main_rag_client") as provider:
            d = self.post().json()
            self.assertEqual(d["mode"], "retrieval")
            self.assertEqual([row["scheme_id"] for row in d["items"]], self.query["scheme_ids"])
            self.assertEqual(self.post({**self.query, "profile":{"name":"synthetic"}}).status_code, 422)
            self.assertEqual(self.post({**self.query, "scheme_ids":["pm-kisan"]*2}).status_code, 422)
            self.assertEqual(self.post({**self.query, "scheme_ids":["pm-kisan","tn-twees","unknown","extra"]}).status_code, 422)
            self.assertEqual(self.post({"scheme_ids":["unknown"],"language":"en"}).json(),
                             {"mode":"abstain","items":[],"unindexed":["unknown"]})
            provider.assert_not_called()

    def test_converse_orders_all_passages_in_one_request(self):
        items,_ = main_rag.collect(main_rag.MainRecommendationQuery(**self.query))
        order = {sid:[row["id"] for row in reversed(rows)] for sid,rows in items.items()}
        provider = Mock()
        provider.converse.return_value = {"stopReason":"end_turn","output":{"message":{"content":[{"text":json.dumps(order)}]}}}
        with patch.dict(os.environ,self.env), patch.object(main_rag,"_attempts",0), patch.object(api,"main_rag_client",return_value=provider):
            d = self.post(header=self.header).json()
            self.assertEqual(d["mode"],"model_selected")
            self.assertEqual(d["items"],main_rag.render_items({sid:list(reversed(rows)) for sid,rows in items.items()}))
            provider.converse.assert_called_once()
            kwargs = provider.converse.call_args.kwargs
            self.assertEqual(kwargs["modelId"],"test-model")
            prompt = json.loads(kwargs["messages"][0]["content"][0]["text"])
            self.assertEqual(set(prompt),{"language","schemes"})
            self.assertEqual(prompt["language"],"Tamil")
            self.assertEqual(set(prompt["schemes"]),set(items))
            self.assertEqual(kwargs["inferenceConfig"]["maxTokens"],384)

    def test_cross_scheme_missing_duplicate_and_provider_failure_abstain(self):
        items,_ = main_rag.collect(main_rag.MainRecommendationQuery(**self.query))
        good = {sid:[row["id"] for row in rows] for sid,rows in items.items()}
        for bad in [
            {**good, "pm-kisan":good["tn-twees"]},
            {**good, "pm-kisan":good["pm-kisan"][:-1]},
            {**good, "pm-kisan":[good["pm-kisan"][0]]*len(good["pm-kisan"])},
            {"invented": ["false"]},
        ]:
            with patch.dict(os.environ,self.env), patch.object(main_rag,"_attempts",0), patch.object(api,"main_rag_client"), patch.object(main_rag,"order_with_model",return_value=bad):
                self.assertEqual(self.post(header=self.header).json()["mode"],"retrieval")
        with patch.dict(os.environ,self.env), patch.object(main_rag,"_attempts",0), patch.object(api,"main_rag_client",side_effect=RuntimeError):
            self.assertEqual(self.post(header=self.header).json()["mode"],"retrieval")

    def test_attempt_cap_and_config_guard(self):
        with patch.dict(os.environ,self.env), patch.object(main_rag,"_attempts",3), patch.object(api,"main_rag_client") as provider:
            self.assertEqual(self.post(header=self.header).json()["mode"],"retrieval")
            provider.assert_not_called()
        with patch.dict(os.environ,{**self.env,"JANMITRA_MAIN_RAG_MODEL_ID":""}), patch.object(api,"main_rag_client") as provider:
            self.assertEqual(self.post(header=self.header).json()["mode"],"retrieval")
            provider.assert_not_called()

    def test_free_local_model_batch_never_invokes_aws(self):
        env={**self.env, "JANMITRA_MAIN_RAG_PROVIDER":"local", "JANMITRA_LOCAL_MODEL_PATH":"local-test.gguf",
             "JANMITRA_MAIN_RAG_MODEL_ID":""}
        items,_=main_rag.collect(main_rag.MainRecommendationQuery(**self.query))
        order={sid:[r["id"] for r in reversed(rows)] for sid,rows in items.items()}
        with patch.dict(os.environ,env), patch.object(main_rag,"_attempts",0), \
                patch("backend.local_rag.order_main_local",return_value=order) as local, patch.object(api,"main_rag_client") as aws, patch.object(api,"aws_client") as legacy:
            self.assertEqual(self.post().json()["mode"],"retrieval")
            local.assert_not_called()
            d=self.post(header=self.header).json()
            self.assertEqual(d["mode"],"model_selected")
            self.assertEqual(d["items"],main_rag.render_items({sid:list(reversed(rows)) for sid,rows in items.items()}))
            local.assert_called_once()
            aws.assert_not_called()
            legacy.assert_not_called()
            local.return_value={"invalid":["bogus"]}
            self.assertEqual(self.post(header=self.header).json()["mode"],"retrieval")
