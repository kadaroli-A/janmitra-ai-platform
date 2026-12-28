"""Main recommendation RAG. Only reviewed public scheme material enters the model."""
import json
import os
from threading import Lock
from typing import Annotated, Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

if __package__:
    from .evidence import RecommendationQuery, recommendation_passages, validate_selection
else:
    from evidence import RecommendationQuery, recommendation_passages, validate_selection

SchemeId = Annotated[str, Field(pattern=r"^[a-z0-9][a-z0-9-]{1,80}$")]


class MainRecommendationQuery(BaseModel):
    model_config = ConfigDict(extra="forbid")
    scheme_ids: list[SchemeId] = Field(min_length=1, max_length=3)
    language: Literal["en", "ta", "hi"] = "en"

    @field_validator("scheme_ids")
    @classmethod
    def unique_ids(cls, values):
        if len(set(values)) != len(values):
            raise ValueError("Scheme IDs must be unique")
        return values


def collect(query):
    items = {}
    missing = []
    for scheme_id in query.scheme_ids:
        rows = recommendation_passages(RecommendationQuery(scheme_id=scheme_id, language=query.language))
        if rows:
            items[scheme_id] = rows
        else:
            missing.append(scheme_id)
    return items, missing


def render_items(items):
    # Exact reviewed localized text only; no model-supplied URLs, factual prose, or decisions.
    return [{"scheme_id": sid, "claims": [
        {"text": row["text"], "citations": [row["id"]]} for row in rows
    ], "sources": rows} for sid, rows in items.items()]


def order_with_model(client, model_id, items, language):
    """Generate a structured ordering in a single Converse invocation."""
    instruction = (
        "Arrange the evidence for the user's welfare-scheme recommendations. "
        "Return a JSON object whose keys are exactly the provided scheme IDs and whose values "
        "are arrays containing all passage IDs for that scheme, exactly once. Put eligibility "
        "and exceptions first, then benefits, documents and application. Never mix schemes, "
        "omit requirements, or add prose. Return only JSON."
    )
    public_passages = {sid: [{"id": r["id"], "text": r["text"]} for r in rows]
                       for sid, rows in items.items()}
    result = client.converse(
        modelId=model_id,
        system=[{"text": instruction}],
        messages=[{"role": "user", "content": [{"text": json.dumps(
            {"language": language, "schemes": public_passages}, ensure_ascii=False
        )}]}],
        inferenceConfig={"maxTokens": 384, "temperature": 0},
    )
    if result.get("stopReason") != "end_turn":
        return None
    content = result["output"]["message"]["content"]
    text = "".join(part.get("text", "") for part in content)
    if len(text) > 12000:
        return None
    return json.loads(text)


def validate_order(answer, items):
    if not isinstance(answer, dict) or set(answer) != set(items):
        return None
    ordered = {}
    for sid, rows in items.items():
        selected = validate_selection(answer[sid], rows)
        if selected is None:
            return None
        ordered[sid] = selected
    return ordered


_limit_lock = Lock()
_attempts = 0


def reserve_generation_attempt():
    """Process-local attempt ceiling; restarts reset it (not a billing cap)."""
    global _attempts
    try:
        limit = min(20, max(0, int(os.getenv("JANMITRA_MAIN_RAG_MAX_CALLS", "3"))))
    except ValueError:
        return False
    with _limit_lock:
        if _attempts >= limit:
            return False
        _attempts += 1
        return True
