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
