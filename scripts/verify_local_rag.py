"""Run real local model main-RAG checks in EN, TA and HI; never call AWS."""
import argparse
import json
import os
from pathlib import Path
import secrets
import sys
import time
from unittest.mock import patch
from setup_local_model import MODEL, verify

ROOT=Path(__file__).resolve().parents[1]


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model",type=Path,default=Path.home()/".janmitra-models"/MODEL)
    args=parser.parse_args()
    if not verify(args.model):
        print("Pinned model missing or invalid; run setup_local_model.py --download first.")
        return 1
    token=secrets.token_urlsafe(32)
    os.environ.update(JANMITRA_MAIN_RAG_PROVIDER="local",JANMITRA_MAIN_RAG_ENABLED="1",
                      JANMITRA_LOCAL_MODEL_PATH=str(args.model.resolve()),JANMITRA_MAIN_RAG_TOKEN=token,
                      JANMITRA_MAIN_RAG_MAX_CALLS="3",JANMITRA_BEDROCK_ENABLED="0",
                      JANMITRA_POLLY_ENABLED="0",JANMITRA_EVIDENCE_GENERATION_ENABLED="0",AWS_EC2_METADATA_DISABLED="true")
    sys.path.insert(0,str(ROOT))
    from fastapi.testclient import TestClient
    from backend import app
    client=TestClient(app.app)
    with patch.object(app,"aws_client",side_effect=AssertionError("Unexpected AWS invocation")), \
         patch.object(app,"main_rag_client",side_effect=AssertionError("Unexpected AWS invocation")):
        for lang in ("en","ta","hi"):
            start=time.monotonic()
            response=client.post("/main-recommendations",json={
                "scheme_ids":["ujjwala","mudra","pm-kisan-maandhan"],"language":lang},
                headers={"Authorization":"Bearer "+token})
            result=response.json()
            checks=response.status_code==200 and result.get("mode")=="model_selected" and not result.get("unindexed")
            groups=result.get("items",[])
            checks=checks and len(groups)==3 and all(
                len(g["claims"])==len(g["sources"])==4 and
                {c["citations"][0]:c["text"] for c in g["claims"]}==
                {s["id"]:s["text"] for s in g["sources"]} for g in groups
            )
            print(json.dumps({"language":lang,"mode":result.get("mode"),"groups":len(groups),
                "citations":sum(len(g["claims"]) for g in groups),"seconds":round(time.monotonic()-start,2),
                "verified":checks}),flush=True)
            if not checks:
                return 1
    print("PASS: all three local model requests preserved reviewed source facts; AWS calls blocked.")
    return 0


if __name__=="__main__":
    raise SystemExit(main())
