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
        with patch.dict(os.environ,{"JANMITRA_LOCAL_MODEL_PATH":"test.gguf"}), patch.dict("sys.modules",{"llama_cpp":fake_grammar}), patch.object(local_rag,"_model",return_value=model), patch.object(local_rag,"_use_portable",return_value=False):
            ids=local_rag.order_main_local(items)
            self.assertEqual(ids,{sid:[r["id"] for r in reversed(rows)] for sid,rows in items.items()})
            localized=main_rag.render_items(main_rag.validate_order(ids,items))
            self.assertTrue(any("விண்ணப்ப" in claim["text"] for group in localized for claim in group["claims"]))
            # Invalid model result must not cause missing evidence or false status.
            model.create_chat_completion.return_value={"choices":[{"message":{"content":json.dumps({**indexes,"0":[0]*len(indexes["0"])})}}]}
            self.assertIsNone(local_rag.order_main_local(items))
            model.create_chat_completion.return_value={"choices":[{"message":{"content":json.dumps({**indexes,"0":[True]+indexes["0"][1:]})}}]}
            self.assertIsNone(local_rag.order_main_local(items))

    def test_portable_adapter_preserves_exact_passages(self):
        items,_=main_rag.collect(main_rag.MainRecommendationQuery(scheme_ids=["pm-vishwakarma"],language="hi"))
        fake=Mock()
        fake.complete.return_value=json.dumps({"0":list(range(len(items["pm-vishwakarma"])))})
        with patch.dict(os.environ,{"JANMITRA_LOCAL_MODEL_PATH":"test.gguf"}), patch.object(local_rag,"_use_portable",return_value=True), patch.object(local_rag,"_windows_model",return_value=fake), patch.object(local_rag,"_model") as binding:
            result=local_rag.order_main_local(items)
            self.assertEqual(result,{"pm-vishwakarma":[r["id"] for r in items["pm-vishwakarma"]]})
            binding.assert_not_called()
            self.assertEqual(fake.complete.call_args.args[1],local_rag.main_order_grammar([len(items["pm-vishwakarma"])]))

    def test_unique_grammar_accepts_each_index_exactly_once(self):
        import itertools
        import re
        counts=[1,3,6]
        grammar=local_rag.main_order_grammar(counts)
        self.assertIn('root ::= "{" ws',grammar)
        rules=dict(line.split(" ::= ",1) for line in grammar.splitlines())
        def expand(name):
            output=[]
            for choice in rules[name].split(" | "):
                match=re.fullmatch(r'"(\d+)"(?: ws "," ws (g\d+-\d+))?',choice)
                self.assertIsNotNone(match,choice)
                token=int(match.group(1))
                if match.group(2):
                    output.extend((token,)+tail for tail in expand(match.group(2)))
                else:
                    output.append((token,))
            return output
        for group,count in enumerate(counts):
            values=expand(f'g{group}-{(1<<count)-1}')
            self.assertEqual(len(values),len(set(values)))
            self.assertEqual(set(values),set(itertools.permutations(range(count))))
        for bad in ([],[0],[7],[1,1,1,1],[True]):
            with self.assertRaises(ValueError):local_rag.main_order_grammar(bad)
