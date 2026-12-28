"""Optional offline inference for a local demo, not a Render dependency."""
import json
import os
from functools import lru_cache
from pathlib import Path
from threading import Lock

_LOCK = Lock()


@lru_cache(maxsize=1)
def _model(path: str):
    from llama_cpp import Llama
    if not Path(path).is_file():
        raise FileNotFoundError("Configured local GGUF not found")
    return Llama(model_path=path, n_ctx=4096, n_threads=2, n_gpu_layers=0, verbose=False)


def synthesize_local(candidates, language):
    """Generate an evidence ordering; render every reviewed passage unchanged.

    Free-form local multilingual generation omitted important qualifications
    during real-model evaluations. Constraining the choice to passage IDs
    avoids paraphrasing exclusions, amounts, and document requirements.
    """
    from llama_cpp import LlamaGrammar
    path = os.getenv("JANMITRA_LOCAL_MODEL_PATH", "")
    if not path:
        raise RuntimeError("Local model path not configured")
    ids = [r["id"] for r in candidates]
    schema = {"type": "array", "minItems": len(ids), "maxItems": len(ids),
              "items": {"type": "string", "enum": ids}}
    system = ("Order all provided official evidence passage IDs for a citizen reviewing a welfare scheme. "
              "Put eligibility and exclusions first, then benefits, documents, application and other details. "
              "Return every ID exactly once as a JSON array. Do not paraphrase. /no_think")
    data = {"language": language, "passages": [{"id": r["id"], "text": r["text"]} for r in candidates]}
    with _LOCK:
        response = _model(path).create_chat_completion(
            messages=[{"role": "system", "content": system},
                      {"role": "user", "content": json.dumps(data, ensure_ascii=False)}],
            grammar=LlamaGrammar.from_json_schema(json.dumps(schema), verbose=False),
            max_tokens=160, temperature=0.0)
    return json.loads(response["choices"][0]["message"]["content"])


def order_main_local(items):
    """Generate a complete per-scheme order on a local CPU, with no API use.

    Use canonical English reviewed passages for the model's ordering decision;
    the caller renders the requested language's reviewed text unchanged.
    A compact numeric grammar prevents invented scheme or passage references.
    """
    from llama_cpp import LlamaGrammar
    if __package__:
        from .evidence import index
    else:
        from evidence import index
    path = os.getenv("JANMITRA_LOCAL_MODEL_PATH", "")
    if not path:
        raise RuntimeError("Local model path not configured")
    english = {r["id"]: r for r in index()}
    # Short numeric IDs keep the constrained generation small. Scheme groups
    # are keyed independently; their local numbering cannot be cross-applied.
    group_keys = [str(i) for i in range(len(items))]
    groups = list(items.items())
    schema = {"type": "object", "properties": {
        g: {"type": "array", "minItems": len(rows), "maxItems": len(rows),
            "items": {"type": "integer", "minimum": 0, "maximum": len(rows)-1}}
        for g, (_, rows) in zip(group_keys, groups)
    }, "required": group_keys, "additionalProperties": False}
    data = {g: {"scheme": sid, "passages": [
        {"number": i, "topics": english[row["id"]]["topics"], "text": english[row["id"]]["summary"]["en"]}
        for i, row in enumerate(rows)
    ]} for g, (sid, rows) in zip(group_keys, groups)}
    system = ("Order the government scheme evidence for a helpful recommendation explanation. "
              "For each scheme group, put requirements and exclusions first, then benefits, documents and how to apply. "
              "Return exactly one JSON object whose keys are the group keys and values are "
              "arrays of all passage numbers in your chosen order, each number exactly once. "
              "Do not invent or repeat numbers or omit a passage. /no_think")
    with _LOCK:
        response = _model(path).create_chat_completion(
            messages=[{"role": "system", "content": system},
                      {"role": "user", "content": json.dumps(data, ensure_ascii=False)}],
            grammar=LlamaGrammar.from_json_schema(json.dumps(schema), verbose=False),
            max_tokens=200, temperature=0.0)
    answer = json.loads(response["choices"][0]["message"]["content"])
    if not isinstance(answer, dict) or set(answer) != set(group_keys):
        return None
    result = {}
    for g, (sid, rows) in zip(group_keys, groups):
        order = answer[g]
        if (not isinstance(order, list) or len(order) != len(rows) or
                any(type(i) is not int for i in order) or set(order) != set(range(len(rows)))):
            return None
        result[sid] = [rows[i]["id"] for i in order]
    return result
