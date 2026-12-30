"""Run the complete JanMitra local model RAG demo without cloud inference."""
import argparse
import os
from pathlib import Path
import secrets
import sys
from threading import Thread
import time
import webbrowser

from run_demo import create_demo_server
from setup_local_model import MODEL, verify

ROOT = Path(__file__).resolve().parents[1]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model", type=Path, default=Path.home()/".janmitra-models"/MODEL)
    parser.add_argument("--no-browser", action="store_true")
    args = parser.parse_args()
    if not verify(args.model):
        print("Pinned model missing or invalid; run python scripts/setup_local_model.py --download first.")
        return 1
    try:
        import uvicorn
        if os.name != "nt":
            import llama_cpp  # noqa: F401
        frontend = create_demo_server(5500)
    except (ImportError, OSError) as exc:
        print("Could not start local RAG:", type(exc).__name__)
        print("Install backend/requirements.txt and backend/requirements-local-llm.txt in your Python environment; free port 5500.")
        return 1
    sys.path.insert(0, str(ROOT))
    token = secrets.token_urlsafe(32)
    os.environ.update(JANMITRA_MAIN_RAG_PROVIDER="local", JANMITRA_LOCAL_MODEL_PATH=str(args.model.resolve()),
                      JANMITRA_MAIN_RAG_TOKEN=token, JANMITRA_MAIN_RAG_ENABLED="1", JANMITRA_MAIN_RAG_MAX_CALLS="20",
                      JANMITRA_RECOMMENDATION_PROVIDER="local", JANMITRA_RECOMMENDATION_GENERATION_TOKEN=token,
                      JANMITRA_RECOMMENDATION_GENERATION_ENABLED="1", JANMITRA_BEDROCK_ENABLED="0",
                      JANMITRA_POLLY_ENABLED="0", JANMITRA_EVIDENCE_GENERATION_ENABLED="0",
                      AWS_EC2_METADATA_DISABLED="true", JANMITRA_ALLOWED_ORIGINS="http://127.0.0.1:5500,http://localhost:5500")
    # Preflight a single public scheme locally before opening the review screen.
    # The same cached model remains available for the main result request.
    print("Loading and checking the local Qwen model; this may take a few minutes.", flush=True)
    try:
        from backend import main_rag, local_rag
        items, missing = main_rag.collect(main_rag.MainRecommendationQuery(scheme_ids=["pm-kisan"],language="en"))
        if missing or not items or main_rag.validate_order(local_rag.order_main_local(items),items) is None:
            raise RuntimeError("Invalid model ordering")
    except Exception as exc:
        print("Local model preflight failed:", type(exc).__name__)
        print("Use START_JANMITRA.cmd for the static retrieval-only demo; no paid fallback is enabled.")
        frontend.server_close()
        return 1
    print("Local model preflight passed. Ready for the main recommendation request.", flush=True)
    from backend.app import app
    server = uvicorn.Server(uvicorn.Config(app, host="127.0.0.1", port=8000, log_level="warning"))
    worker = Thread(target=server.run, daemon=True)
    worker.start()
    try:
        for _ in range(100):
            if server.started or not worker.is_alive():
                break
            time.sleep(0.1)
        if not server.started:
            print("The local backend could not bind port 8000.")
            return 1
        url = "http://127.0.0.1:5500/?localRag=1"
        print("JanMitra local RAG:", url, flush=True)
        print("Local-only demo access key (paste into the results page):", token, flush=True)
        print("No AWS inference is enabled. The model has been preflighted; each CPU inference may still take time.")
        print("Ctrl+C stops both local services.")
        if not args.no_browser:
            webbrowser.open(url)
        frontend.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        frontend.server_close()
        server.should_exit = True
        worker.join(timeout=5)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
