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


def exact_model_result(result, expected):
    """Require real model-selected output and every reviewed source byte unchanged."""
    if result.get("mode")!="model_selected" or result.get("unindexed"):
        return False
    groups=result.get("items",[])
    if [g["scheme_id"] for g in groups]!=list(expected):
        return False
    for group in groups:
        sources=group["sources"]
        claims=group["claims"]
        reviewed={r["id"]:r for r in expected[group["scheme_id"]]}
        if len(claims)!=len(sources) or len(sources)!=len(reviewed):
            return False
        if {r["id"]:r for r in sources}!=reviewed:
            return False
        if claims!=[{"text":r["text"],"citations":[r["id"]]} for r in sources]:
            return False
    return True


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--model",type=Path,default=Path.home()/".janmitra-models"/MODEL)
    parser.add_argument("--scheme-ids",nargs="+",default=["pm-vishwakarma"],
                        help="One to three public scheme IDs from the actual demo results.")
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
    from backend import app, main_rag
    client=TestClient(app.app)
    with patch.object(app,"aws_client",side_effect=AssertionError("Unexpected AWS invocation")), \
         patch.object(app,"main_rag_client",side_effect=AssertionError("Unexpected AWS invocation")):
        for lang in ("en","ta","hi"):
            start=time.monotonic()
            query=main_rag.MainRecommendationQuery(scheme_ids=args.scheme_ids,language=lang)
            expected,missing=main_rag.collect(query)
            if missing or len(expected)!=len(args.scheme_ids):
                print("Unindexed demo scheme IDs:",missing)
                return 1
            response=client.post("/main-recommendations",json=query.model_dump(),
                headers={"Authorization":"Bearer "+token})
            result=response.json()
            groups=result.get("items",[])
            checks=response.status_code==200 and exact_model_result(result,expected)
            print(json.dumps({"language":lang,"mode":result.get("mode"),"groups":len(groups),
                "citations":sum(len(g["claims"]) for g in groups),"seconds":round(time.monotonic()-start,2),
                "verified":checks}),flush=True)
            if not checks:
                return 1
    print("PASS: all three local model requests preserved reviewed source facts; AWS calls blocked.")
    return 0


if __name__=="__main__":
    raise SystemExit(main())
