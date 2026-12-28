"""Shared, reviewed evidence retrieval; no profile processing or network access."""
import json
from functools import lru_cache
from pathlib import Path
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field

INDEX = Path(__file__).resolve().parents[1] / "frontend" / "evidence-index.js"
MARKER = "const JANMITRA_OFFICIAL_EVIDENCE = "
Topic = Literal["age", "eligibility", "income", "fee", "status", "benefit", "documents", "apply"]


class EvidenceQuery(BaseModel):
    # This endpoint accepts public metadata only, not free text or applicant data.
    model_config = ConfigDict(extra="forbid")
    scheme_id: str = Field(pattern=r"^[a-z0-9][a-z0-9-]{1,80}$")
    topic: Topic
    language: Literal["en", "ta", "hi"] = "en"


@lru_cache(maxsize=1)
def index():
    content = INDEX.read_text(encoding="utf-8")
    _, marker, value = content.partition(MARKER)
    if not marker or not value.strip().endswith(";"):
        raise ValueError("Invalid shared evidence index")
    return tuple(json.loads(value.strip()[:-1]))


def retrieve(q: EvidenceQuery):
    return [{
        "id": row["id"], "text": row["summary"][q.language],
        "source_url": row["url"], "source_section": row["section"],
        "checked": row["checked"],
    } for row in index() if row["scheme"] == q.scheme_id and q.topic in row["topics"]][:2]


def validate_selection(answer, candidates):
    """Accept a model-selected permutation only, not new facts, URLs or dropped evidence."""
    if not isinstance(answer, list) or not all(isinstance(x, str) for x in answer):
        return None
    by_id = {row["id"]: row for row in candidates}
    if len(answer) != len(candidates) or set(answer) != set(by_id):
        return None
    return [by_id[ident] for ident in answer]
