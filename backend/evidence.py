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


def topic_ranked(rows, topic):
    """Prefer explicitly reviewed best sources for this topic; preserve original order otherwise.
    A review date is not a source publication date and does not imply authority.
    """
    return sorted(rows, key=lambda row: topic not in row.get("preferredTopics", ()))


def retrieve(q: EvidenceQuery):
    rows = topic_ranked((row for row in index() if row["scheme"] == q.scheme_id and q.topic in row["topics"]), q.topic)
    return [{
        "id": row["id"], "text": row["summary"][q.language],
        "source_url": row["url"], "source_section": row["section"],
        "checked": row["checked"],
    } for row in rows[:2]]


def validate_selection(answer, candidates):
    """Accept a model-selected permutation only, not new facts, URLs or dropped evidence."""
    if not isinstance(answer, list) or not all(isinstance(x, str) for x in answer):
        return None
    by_id = {row["id"]: row for row in candidates}
    if len(answer) != len(candidates) or set(answer) != set(by_id):
        return None
    return [by_id[ident] for ident in answer]

class RecommendationQuery(BaseModel):
    """A public scheme ID and locale; no applicant details are accepted."""
    model_config = ConfigDict(extra="forbid")
    scheme_id: str = Field(pattern=r"^[a-z0-9][a-z0-9-]{1,80}$")
    language: Literal["en", "ta", "hi"] = "en"


def recommendation_passages(q: RecommendationQuery):
    """Rank topical chunks of the same scheme; cover distinct practical topics."""
    pool = [r for r in index() if r["scheme"] == q.scheme_id and r["summary"].get(q.language)]
    chosen = []
    for topic in ("eligibility", "benefit", "documents", "apply", "status", "income", "age", "fee"):
        for row in topic_ranked(pool, topic):
            if row not in chosen and topic in row["topics"]:
                chosen.append(row)
                break
        if len(chosen) == 6:
            break
    for row in pool:
        if len(chosen) == 6:
            break
        if row not in chosen:
            chosen.append(row)
    return [{"id": r["id"], "text": r["summary"][q.language], "source_url": r["url"],
             "source_section": r["section"], "checked": r["checked"]} for r in chosen]


def validate_synthesis(answer, candidates):
    """Reject malformed, uncited or numerically unsupported model text.

    This is a structural guard, not proof of factual entailment. Original
    reviewed passages remain visible and rules remain authoritative.
    """
    import re
    if not isinstance(answer, list) or not 1 <= len(answer) <= 5:
        return None
    source = {x["id"]: x["text"] for x in candidates}
    clean = []
    for claim in answer:
        if not isinstance(claim, dict) or set(claim) != {"text", "citations"}:
            return None
        text, citations = claim["text"], claim["citations"]
        if not isinstance(text, str) or not 1 <= len(text.strip()) <= 420 or not isinstance(citations, list):
            return None
        if not citations or any(not isinstance(x, str) or x not in source for x in citations):
            return None
        if len(set(citations)) != len(citations):
            return None
        if re.search(r"https?://|[<>]|\b(?:you are eligible|guaranteed approval|approved for you|your application is approved)\b|நீங்கள் தகுதியானவர்|आप पात्र हैं", text, re.I):
            return None
        def numbers(s):
            return set(re.findall(r"\d+(?:[,.]\d+)*", s.replace(",", "")))
        if not numbers(text) <= numbers(" ".join(source[x] for x in citations)):
            return None
        clean.append({"text": text.strip(), "citations": citations})
    return clean
