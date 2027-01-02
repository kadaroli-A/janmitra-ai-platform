import json
import os
import unittest
from unittest.mock import patch
from fastapi.testclient import TestClient
from backend import app as api, main_rag, cloud_qwen


class CloudQwenTests(unittest.TestCase):
    def setUp(self):
        self.client = TestClient(api.app)
        self.query = {"scheme_ids": ["tn-twees", "e-shram-registration", "pm-kisan"], "language": "ta"}
        self.env = {
            "JANMITRA_MAIN_RAG_ENABLED": "1", "JANMITRA_MAIN_RAG_PROVIDER": "cloudflare",
            "JANMITRA_MAIN_RAG_PUBLIC_CLOUDFLARE": "1", "JANMITRA_CLOUDFLARE_FREE_PLAN_CONFIRMED": "1",
            "JANMITRA_CLOUDFLARE_ACCOUNT_ID": "a" * 32, "JANMITRA_CLOUDFLARE_API_TOKEN": "test-only",
            "JANMITRA_MAIN_RAG_MAX_CALLS": "3", "JANMITRA_MAIN_RAG_TOKEN": "",
        }
        self.header = {"X-JanMitra-Model": "qwen"}

    def post(self, query=None, header=None):
        return self.client.post("/main-recommendations", json=query or self.query, headers=header or {})

    def good_response(self, items):
        answer = {str(i): list(reversed(range(len(rows)))) for i, rows in enumerate(items.values())}
        return {"model": cloud_qwen.MODEL_ID, "choices": [{"finish_reason": "stop",
                "message": {"content": json.dumps(answer)}}]}

    def test_explicit_public_click_uses_cloud_qwen_and_exact_localized_sources(self):
        for language in ("en", "ta", "hi"):
            query = {**self.query, "language": language}
            items, _ = main_rag.collect(main_rag.MainRecommendationQuery(**query))
            with patch.dict(os.environ, self.env), patch.object(main_rag, "_attempts", 0), \
                    patch.object(cloud_qwen, "request_completion", return_value=self.good_response(items)) as model, \
                    patch.object(api, "main_rag_client") as aws:
                self.assertEqual(self.post(query).json()["mode"], "retrieval")
                model.assert_not_called()
                r = self.post(query, self.header).json()
                self.assertEqual(r["mode"], "model_selected")
                self.assertEqual(r["provider"], "cloudflare_qwen")
                self.assertEqual(r["model_id"], cloud_qwen.MODEL_ID)
                self.assertEqual(r["items"], main_rag.render_items({sid: list(reversed(rows)) for sid,rows in items.items()}))
                payload = model.call_args.args[0]
                self.assertEqual(payload["model"], cloud_qwen.MODEL_ID)
                self.assertEqual(payload["max_completion_tokens"], cloud_qwen.MAX_COMPLETION_TOKENS)
                self.assertEqual(payload["chat_template_kwargs"], {"enable_thinking": False})
                self.assertNotIn("reasoning_effort", payload)
                self.assertEqual(payload["response_format"]["type"], "json_schema")
                props = payload["response_format"]["json_schema"]["schema"]["properties"]
                for j, rows in enumerate(items.values()):
                    self.assertEqual(props[str(j)]["items"]["enum"], list(range(len(rows))))
                    self.assertEqual(props[str(j)]["minItems"], len(rows))
                input_data = json.loads(payload["messages"][1]["content"])
                self.assertEqual(set(input_data), {"0", "1", "2"})
                self.assertTrue(all(set(g) == {"scheme", "passages"} for g in input_data.values()))
                self.assertNotIn("profile", json.dumps(input_data))
                self.assertEqual(payload["store"], False)
                aws.assert_not_called()

    def test_disabled_free_plan_unconfigured_or_no_optin_abstains(self):
        for key, value in (("JANMITRA_CLOUDFLARE_FREE_PLAN_CONFIRMED", "0"),
                           ("JANMITRA_MAIN_RAG_PUBLIC_CLOUDFLARE", "0"),
                           ("JANMITRA_CLOUDFLARE_API_TOKEN", ""),
                           ("JANMITRA_CLOUDFLARE_ACCOUNT_ID", "bad"),
                           ("JANMITRA_MAIN_RAG_ENABLED", "0")):
            with patch.dict(os.environ,{**self.env,key:value}),patch.object(cloud_qwen,"request_completion") as model:
                self.assertEqual(self.post(header=self.header).json()["mode"],"retrieval")
                model.assert_not_called()

    def test_bad_output_provider_timeout_and_limit_fallback(self):
        items, _=main_rag.collect(main_rag.MainRecommendationQuery(**self.query))
        good=self.good_response(items)
        bad=[
            {**good,"model":"not-qwen"},
            {**good,"choices":[{"finish_reason":"length","message":{"content":"{}"}}]},
            {**good,"choices":[{"finish_reason":"stop","message":{"content":"{\"0\":[0],\"1\":[0],\"2\":[0]}"}}]},
            {**good,"choices":[{"finish_reason":"stop","message":{"content":"{\"0\":[0,0,0,0,0,0],\"1\":[0],\"2\":[0]}"}}]},
        ]
        for value in bad:
            with patch.dict(os.environ,self.env),patch.object(main_rag,"_attempts",0),patch.object(cloud_qwen,"request_completion",return_value=value):
                self.assertEqual(self.post(header=self.header).json()["mode"],"retrieval")
        with patch.dict(os.environ,self.env),patch.object(main_rag,"_attempts",0),patch.object(cloud_qwen,"request_completion",side_effect=TimeoutError):
            self.assertEqual(self.post(header=self.header).json()["mode"],"retrieval")
        with patch.dict(os.environ,self.env),patch.object(main_rag,"_attempts",3),patch.object(cloud_qwen,"request_completion") as model:
            self.assertEqual(self.post(header=self.header).json()["mode"],"retrieval")
            self.assertEqual(self.post({"scheme_ids":["unknown","pm-kisan"],"language":"en"},self.header).json()["mode"],"retrieval")
            model.assert_not_called()

    def test_profile_is_rejected_before_provider(self):
        with patch.dict(os.environ,self.env),patch.object(cloud_qwen,"request_completion") as model:
            self.assertEqual(self.post({**self.query,"profile":{"name":"fake"}},self.header).status_code,422)
            model.assert_not_called()

    def test_cors_optin_header(self):
        r=self.client.options("/main-recommendations",headers={"Origin":"https://janmitra-ai-platform.vercel.app","Access-Control-Request-Method":"POST","Access-Control-Request-Headers":"content-type,x-janmitra-model"})
        self.assertEqual(r.status_code,200)
        self.assertIn("x-janmitra-model", r.headers["access-control-allow-headers"].lower())
