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


def _use_portable():
    return os.name == "nt"


@lru_cache(maxsize=1)
def _windows_model(path):
    if __package__:
        from .windows_local_runtime import WindowsLocalRuntime
    else:
        from windows_local_runtime import WindowsLocalRuntime
    return WindowsLocalRuntime(path)


def _complete(path, messages, grammar, max_tokens):
    if _use_portable():
        return _windows_model(path).complete(messages, grammar, max_tokens)
    from llama_cpp import LlamaGrammar
    response = _model(path).create_chat_completion(
        messages=messages, grammar=LlamaGrammar.from_string(grammar, verbose=False),
        max_tokens=max_tokens, temperature=0.0)
    return response["choices"][0]["message"]["content"]


def synthesize_local(candidates, language):
    """Generate an evidence ordering; render every reviewed passage unchanged.

    Free-form local multilingual generation omitted important qualifications
    during real-model evaluations. Constraining the choice to passage IDs
    avoids paraphrasing exclusions, amounts, and document requirements.
    """
    path = os.getenv("JANMITRA_LOCAL_MODEL_PATH", "")
    if not path:
        raise RuntimeError("Local model path not configured")
    ids = [r["id"] for r in candidates]
    if not 1 <= len(ids) <= 6:
        raise ValueError("Expected one to six evidence passages")
    options = ' | '.join(json.dumps(json.dumps(i)) for i in ids)
    grammar = ('root ::= "[" ws ' + ' ws "," ws '.join(['item'] * len(ids))
               + ' ws "]"\nws ::= [ ]?\nitem ::= ' + options)
    system = ("Order all provided official evidence passage IDs for a citizen reviewing a welfare scheme. "
              "Put eligibility and exclusions first, then benefits, documents, application and other details. "
              "Return every ID exactly once as a JSON array. Do not paraphrase. /no_think")
    data = {"language": language, "passages": [{"id": r["id"], "text": r["text"]} for r in candidates]}
    with _LOCK:
        response = _complete(path, [{"role": "system", "content": system},
                                   {"role": "user", "content": json.dumps(data, ensure_ascii=False)}],
                             grammar, 160)
    return json.loads(response)


def main_order_grammar(counts):
    """Generate a bounded GBNF grammar accepting each passage index exactly once.

    The previous JSON schema allowed duplicate array indexes; the validator
    rejected them, but a small model could unnecessarily fall back to plain
    retrieval. Remaining-index bit masks make every completed model array a
    unique permutation, while the independent validator stays authoritative.
    """
    if not 1 <= len(counts) <= 3 or any(type(n) is not int or not 1 <= n <= 6 for n in counts):
        raise ValueError("Main ordering requires one to three groups with one to six passages each")
    literal = json.dumps
    groups = [f'{literal(literal(str(i)))} ws ":" ws group{i}' for i in range(len(counts))]
    rules = ['root ::= "{" ws ' + ' ws "," ws '.join(groups) + ' ws "}"',
             'ws ::= [ ]?']
    for group, count in enumerate(counts):
        def rule(mask):
            return f'g{group}-{mask}'
        rules.append(f'group{group} ::= "[" ws {rule((1 << count) - 1)} ws "]"')
        for mask in range(1, 1 << count):
            choices = []
            for index in range(count):
                bit = 1 << index
                if not mask & bit:
                    continue
                remaining = mask ^ bit
                token = literal(str(index))
                choices.append(token + (f' ws "," ws {rule(remaining)}' if remaining else ''))
            rules.append(f'{rule(mask)} ::= ' + ' | '.join(choices))
    return "\n".join(rules)


def order_main_local(items):
    """Generate a complete per-scheme order on a local CPU, with no API use.

    Use canonical English reviewed passages for the model's ordering decision;
    the caller renders the requested language's reviewed text unchanged.
    A compact numeric grammar prevents invented scheme or passage references.
    """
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
    grammar = main_order_grammar([len(rows) for _, rows in groups])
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
        response = _complete(path, [{"role": "system", "content": system},
                                    {"role": "user", "content": json.dumps(data, ensure_ascii=False)}],
                             grammar, 96)
    answer = json.loads(response)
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
