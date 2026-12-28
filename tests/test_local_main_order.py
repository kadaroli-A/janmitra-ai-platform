import json
import os
import types
import unittest
from unittest.mock import Mock, patch
from backend import main_rag, local_rag


class LocalMainOrderTests(unittest.TestCase):
    def test_model_orders_compact_ids_and_preserves_locale(self):
        items,_=main_rag.collect(main_rag.MainRecommendationQuery(scheme_ids=["ujjwala","mudra","pm-kisan-maandhan"],language="ta"))
        fake_grammar=types.SimpleNamespace(LlamaGrammar=Mock())
        model=Mock()
        indexes={str(i):list(reversed(range(len(rows)))) for i,rows in enumerate(items.values())}
        model.create_chat_completion.return_value={"choices":[{"message":{"content":json.dumps(indexes)}}]}
        with patch.dict(os.environ,{"JANMITRA_LOCAL_MODEL_PATH":"test.gguf"}), patch.dict("sys.modules",{"llama_cpp":fake_grammar}), patch.object(local_rag,"_model",return_value=model):
            ids=local_rag.order_main_local(items)
            self.assertEqual(ids,{sid:[r["id"] for r in reversed(rows)] for sid,rows in items.items()})
            localized=main_rag.render_items(main_rag.validate_order(ids,items))
            self.assertTrue(any("விண்ணப்ப" in claim["text"] for group in localized for claim in group["claims"]))
            # Invalid model result must not cause missing evidence or false status.
            model.create_chat_completion.return_value={"choices":[{"message":{"content":json.dumps({**indexes,"0":[0]*len(indexes["0"])})}}]}
            self.assertIsNone(local_rag.order_main_local(items))
            model.create_chat_completion.return_value={"choices":[{"message":{"content":json.dumps({**indexes,"0":[True]+indexes["0"][1:]})}}]}
            self.assertIsNone(local_rag.order_main_local(items))
