"""Optional JanMitra explanation API. Static intake needs no AWS credentials."""

import json
import hmac
import logging
import os
import re
from functools import lru_cache
from pathlib import Path
from typing import Literal
from uuid import uuid4

import boto3
from botocore.config import Config
from fastapi import FastAPI, HTTPException, Header
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel, Field, field_validator

# Render may use backend as its root and start uvicorn app:app.
# Local development uses uvicorn backend.app:app from the repository root.
if __package__:
    from .evidence import EvidenceQuery, retrieve, validate_selection, RecommendationQuery, recommendation_passages, validate_synthesis, index
    from . import main_rag, cloud_qwen
else:
    from evidence import EvidenceQuery, retrieve, validate_selection, RecommendationQuery, recommendation_passages, validate_synthesis, index
    import main_rag
    import cloud_qwen

log = logging.getLogger(__name__)
app = FastAPI(title="JanMitra AI prototype")
origins = os.getenv(
    "JANMITRA_ALLOWED_ORIGINS", "http://127.0.0.1:5500,http://localhost:5500"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=list(dict.fromkeys([origin.strip() for origin in origins.split(",") if origin.strip()] + ["https://janmitra-ai-platform.vercel.app"])),
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization", "X-JanMitra-Model"],
)
AUDIO_DIR = Path(__file__).resolve().parent / "audio"
AUDIO_NAME = re.compile(r"speech_[a-f0-9]{32}\.mp3")


class InputData(BaseModel):
    question: str = Field(max_length=2000)

    @field_validator("question")
    @classmethod
    def normalize_question(cls, question: str) -> str:
        question = question.strip()
        if not question:
            raise ValueError("Question must not be blank")
        return question


class Query(BaseModel):
    language: Literal["en", "hi", "ta"]
    input: InputData


class Answer(BaseModel):
    response: str
    audio: str | None


LANGUAGES = {"en": "English", "hi": "Hindi", "ta": "Tamil"}
NOT_CONFIGURED = {
    "en": "Cloud explanations are not enabled in this demo. Ask for a scheme by name to use the local catalog.",
    "hi": "इस डेमो में क्लाउड सेवा चालू नहीं है। स्थानीय सूची के लिए योजना का नाम पूछें।",
    "ta": "இந்த மாதிரியில் கிளவுட் சேவை இயக்கப்படவில்லை. உள்ளூர் பட்டியலைப் பயன்படுத்த திட்டத்தின் பெயரைக் கேளுங்கள்.",
}


@lru_cache
def aws_client(service: str):
    return boto3.client(
        service,
        region_name=os.getenv("AWS_REGION", "us-east-1"),
        config=Config(connect_timeout=3, read_timeout=5, retries={"total_max_attempts": 1}),
    )


def ask_bedrock(question: str, language: str) -> str:
    prompt = (
        "<|begin_of_text|><|start_header_id|>system<|end_header_id|>\n\n"
        "You explain Indian government welfare schemes for a prototype. "
        "Do not decide personal eligibility, invent facts, or request identity numbers. "
        "When uncertain, say so and refer to the official scheme website. "
        f"Answer briefly in {LANGUAGES[language]}."
        "<|eot_id|><|start_header_id|>user<|end_header_id|>\n\n"
        + json.dumps({"question": question}, ensure_ascii=False)
        + "<|eot_id|><|start_header_id|>assistant<|end_header_id|>\n\n"
    )
    result = aws_client("bedrock-runtime").invoke_model(
        modelId=os.getenv("JANMITRA_MODEL_ID", "meta.llama3-8b-instruct-v1:0"),
        body=json.dumps({"prompt": prompt, "max_gen_len": 300, "temperature": 0.2, "top_p": 0.9}),
        contentType="application/json",
        accept="application/json",
    )
    with result["body"] as stream:
        answer = json.loads(stream.read()).get("generation")
    if not isinstance(answer, str) or not answer.strip():
        raise ValueError("Provider returned no usable explanation")
    return answer.strip()


def generate_voice(text: str) -> str:
    result = aws_client("polly").synthesize_speech(
        Text=text, VoiceId="Joanna", OutputFormat="mp3"
    )
    with result["AudioStream"] as stream:
        audio = stream.read()
    if not audio:
        raise ValueError("Provider returned no audio")
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    name = f"speech_{uuid4().hex}.mp3"
    (AUDIO_DIR / name).write_bytes(audio)
    return name


@app.get("/health")
def health():
    return {"status": "ok"}


@app.post("/ask-ai", response_model=Answer)
def ask_ai(data: Query):
    if os.getenv("JANMITRA_BEDROCK_ENABLED") != "1":
        return Answer(response=NOT_CONFIGURED[data.language], audio=None)
    if re.search(r"<\|[a-z_]+\|>", data.input.question, re.IGNORECASE):
        raise HTTPException(status_code=422, detail="Please enter a plain-text question.")
    try:
        answer = ask_bedrock(data.input.question, data.language)
    except Exception as exc:
        log.warning("Explanation provider unavailable (%s)", type(exc).__name__)
        raise HTTPException(status_code=503, detail="Explanation service temporarily unavailable.") from None

    audio = None
    if data.language == "en" and os.getenv("JANMITRA_POLLY_ENABLED") == "1":
        try:
            audio = generate_voice(answer)
        except Exception as exc:
            log.warning("Voice provider unavailable (%s)", type(exc).__name__)
    return Answer(response=answer, audio=audio)


def select_evidence_bedrock(candidates, language: str, topic: str):
    """Optional extractive generation: provider may order, but never invent, facts."""
    prompt = (
        "<|begin_of_text|><|start_header_id|>system<|end_header_id|>\n\n"
        "Order these public government evidence passages to answer the named topic. "
        "Return JSON array containing every passage ID exactly once, with no prose or new facts."
        "<|eot_id|><|start_header_id|>user<|end_header_id|>\n\n"
        + json.dumps({"topic": topic, "language": LANGUAGES[language], "passages": candidates}, ensure_ascii=False)
        + "<|eot_id|><|start_header_id|>assistant<|end_header_id|>\n\n"
    )
    result = aws_client("bedrock-runtime").invoke_model(
        modelId=os.getenv("JANMITRA_MODEL_ID", "meta.llama3-8b-instruct-v1:0"),
        body=json.dumps({"prompt": prompt, "max_gen_len": 100, "temperature": 0.0, "top_p": 0.9}),
        contentType="application/json", accept="application/json",
    )
    with result["body"] as stream:
        return json.loads(json.loads(stream.read())["generation"])


@app.post("/evidence-answer")
def evidence_answer(data: EvidenceQuery):
    """Retrieve scheme/topic evidence, then optionally order passages using Bedrock.
    No identifiers, free text, eligibility estimates or personal profile are accepted.
    """
    candidates = retrieve(data)
    if not candidates:
        return {"mode": "abstain", "answer": None, "sources": []}
    mode = "retrieval"
    if os.getenv("JANMITRA_EVIDENCE_GENERATION_ENABLED") == "1":
        try:
            selected = validate_selection(select_evidence_bedrock(candidates, data.language, data.topic), candidates)
            if selected is not None:
                candidates, mode = selected, "model_ordered_evidence"
        except Exception as exc:
            log.warning("Evidence ordering unavailable (%s)", type(exc).__name__)
    return {"mode": mode, "answer": "\n".join(row["text"] for row in candidates), "sources": candidates}


def synthesize_recommendation_bedrock(candidates, language):
    """Generate a cited explanation from public evidence, never a decision."""
    prompt = (
        "<|begin_of_text|><|start_header_id|>system<|end_header_id|>\n\n"
        "Summarize the supplied reviewed public government evidence in the requested language. "
        "Use only those facts, keep exceptions and uncertainty, never decide a person's eligibility. "
        "Return JSON array of 1 to 5 objects with keys text and citations (array of passage IDs). "
        "Every claim must cite its supporting passage IDs. No invented numbers, links, or facts."
        "<|eot_id|><|start_header_id|>user<|end_header_id|>\n\n"
        + json.dumps({"language": LANGUAGES[language], "passages": candidates}, ensure_ascii=False)
        + "<|eot_id|><|start_header_id|>assistant<|end_header_id|>\n\n"
    )
    result = aws_client("bedrock-runtime").invoke_model(
        modelId=os.getenv("JANMITRA_MODEL_ID", "meta.llama3-8b-instruct-v1:0"),
        body=json.dumps({"prompt": prompt, "max_gen_len": 420, "temperature": 0.0, "top_p": 0.9}),
        contentType="application/json", accept="application/json",
    )
    with result["body"] as stream:
        return json.loads(json.loads(stream.read())["generation"])


@app.get("/knowledge-base-status")
def knowledge_base_status():
    """Public count of the reviewed corpus actually loaded by this deployment."""
    rows = index()
    return {"passages": len(rows), "schemes": len({r["scheme"] for r in rows}),
            "latest_review": max((r["checked"] for r in rows), default=None)}


@app.post("/recommendation-evidence")
def recommendation_evidence(data: RecommendationQuery, authorization: str | None = Header(default=None)):
    """Public retrieval by scheme; metered generation is separately authorized."""
    candidates = recommendation_passages(data)
    if not candidates:
        return {"mode": "abstain", "claims": [], "sources": []}
    fallback = {"mode": "retrieval", "claims": [{"text": r["text"], "citations": [r["id"]]} for r in candidates], "sources": candidates}
    token = os.getenv("JANMITRA_RECOMMENDATION_GENERATION_TOKEN", "")
    enabled = os.getenv("JANMITRA_RECOMMENDATION_GENERATION_ENABLED") == "1"
    if not enabled or not token or not authorization or not hmac.compare_digest(authorization, "Bearer " + token):
        return fallback
    try:
        provider = os.getenv("JANMITRA_RECOMMENDATION_PROVIDER", "bedrock")
        if provider == "local":
            if __package__:
                from .local_rag import synthesize_local
            else:
                from local_rag import synthesize_local
            order = synthesize_local(candidates, LANGUAGES[data.language])
            sources = {r["id"]: r for r in candidates}
            if not isinstance(order, list) or len(order) != len(sources) or any(
                not isinstance(i, str) for i in order
            ) or set(order) != set(sources):
                return fallback
            return {"mode": "model_selected", "claims": [
                {"text": sources[i]["text"], "citations": [i]} for i in order
            ], "sources": candidates}
        elif provider == "bedrock":
            raw = synthesize_recommendation_bedrock(candidates, data.language)
        else:
            return fallback
        claims = validate_synthesis(raw, candidates)
        if claims:
            return {"mode": "generated", "claims": claims, "sources": candidates}
    except Exception as exc:
        log.warning("Recommendation synthesis unavailable (%s)", type(exc).__name__)
    return fallback


@lru_cache
def main_rag_client():
    # A separate bounded client, with no automatic metered retries.
    return boto3.client("bedrock-runtime", region_name=os.getenv("AWS_REGION", "us-east-1"),
                        config=Config(connect_timeout=4, read_timeout=25, retries={"total_max_attempts": 1}))


@app.post("/main-recommendations")
def main_recommendations(data: main_rag.MainRecommendationQuery, authorization: str | None = Header(default=None),
                         x_janmitra_model: str | None = Header(default=None)):
    """Retrieve a bounded batch of already-discovered public schemes, never the profile."""
    items, missing = main_rag.collect(data)
    fallback = {"mode": "retrieval" if items else "abstain", "items": main_rag.render_items(items),
                "unindexed": missing}
    provider = os.getenv("JANMITRA_MAIN_RAG_PROVIDER", "bedrock")
    model_id = os.getenv("JANMITRA_MAIN_RAG_MODEL_ID", "").strip()
    local_path = os.getenv("JANMITRA_LOCAL_MODEL_PATH", "").strip()
    configured = ((provider == "bedrock" and bool(model_id)) or
                  (provider == "local" and bool(local_path)) or
                  (provider == "cloudflare" and cloud_qwen.configured()))
    token = os.getenv("JANMITRA_MAIN_RAG_TOKEN", "")
    authorized_demo = bool(token and authorization and hmac.compare_digest(authorization, "Bearer " + token))
    # Browser sends only an explicit opt-in marker, not a secret. This mode
    # must be enabled separately on a confirmed free account. Ordinary API
    # calls, including live retrieval regression tests, stay retrieval-only.
    public_cloud = (provider == "cloudflare" and x_janmitra_model == "qwen" and
                    os.getenv("JANMITRA_MAIN_RAG_PUBLIC_CLOUDFLARE") == "1")
    if x_janmitra_model == "qwen" and provider == "cloudflare":
        logging.getLogger("uvicorn.error").info(
            "Cloud Qwen opt-in: configured=%s public=%s enabled=%s indexed=%s",
            bool(configured), public_cloud, os.getenv("JANMITRA_MAIN_RAG_ENABLED") == "1",
            bool(items and not missing))
    if (not items or (public_cloud and missing) or os.getenv("JANMITRA_MAIN_RAG_ENABLED") != "1" or
            not configured or not (authorized_demo or public_cloud)):
        return fallback
    if not main_rag.reserve_generation_attempt():
        if public_cloud:
            logging.getLogger("uvicorn.error").info("Cloud Qwen attempt ceiling reached")
        return fallback
    try:
        if provider == "local":
            if __package__:
                from .local_rag import order_main_local
            else:
                from local_rag import order_main_local
            answer = order_main_local(items)
        elif provider == "cloudflare":
            answer = cloud_qwen.order_main_cloud(items)
        else:
            answer = main_rag.order_with_model(main_rag_client(), model_id, items, LANGUAGES[data.language])
        ordered = main_rag.validate_order(answer, items)
        if ordered is not None:
            result = {"mode": "model_selected", "items": main_rag.render_items(ordered), "unindexed": missing}
            if provider == "cloudflare":
                result.update(provider="cloudflare_qwen", model_id=cloud_qwen.MODEL_ID)
            return result
        if public_cloud:
            logging.getLogger("uvicorn.error").warning("Cloud Qwen returned unvalidated ordering")
    except Exception as exc:
        log.warning("Main recommendation provider unavailable (%s)", type(exc).__name__)
        if public_cloud:
            logging.getLogger("uvicorn.error").warning("Cloud Qwen request error: %s", type(exc).__name__)
    return fallback


@app.get("/audio/{file_name}")
def get_audio(file_name: str):
    if not AUDIO_NAME.fullmatch(file_name):
        raise HTTPException(status_code=404, detail="Audio not found")
    path = AUDIO_DIR / file_name
    if not path.is_file():
        raise HTTPException(status_code=404, detail="Audio not found")
    return FileResponse(path, media_type="audio/mpeg")
