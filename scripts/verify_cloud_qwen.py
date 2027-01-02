"""Opt-in live Qwen verification, 3 requests maximum. Requires confirmed free plan."""
import json
import sys
from pathlib import Path
from urllib.request import Request, urlopen

ROOT=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(ROOT))
from backend import main_rag, cloud_qwen

URL="https://janmitra-backend.onrender.com/main-recommendations"

def main():
    for language in ("en","ta","hi"):
        query=main_rag.MainRecommendationQuery(scheme_ids=["pm-vishwakarma"],language=language)
        expected,_=main_rag.collect(query)
        req=Request(URL,data=json.dumps(query.model_dump()).encode(),headers={
            "Content-Type":"application/json","X-JanMitra-Model":"qwen"},method="POST")
        with urlopen(req,timeout=60) as resp:
            result=json.load(resp)
        assert result.get("mode")=="model_selected", f"{language}: cloud model not active; mode={result.get('mode')}"
        assert result.get("provider")=="cloudflare_qwen" and result.get("model_id")==cloud_qwen.MODEL_ID
        assert not result["unindexed"] and len(result["items"])==1
        group=result["items"][0]
        source_by_id={r["id"]:r for r in expected["pm-vishwakarma"]}
        assert group["scheme_id"]=="pm-vishwakarma"
        assert len(group["sources"])==len(source_by_id) and {r["id"]:r for r in group["sources"]}==source_by_id
        assert group["claims"]==[{"text":r["text"],"citations":[r["id"]]} for r in group["sources"]]
        print(language,"PASS live Qwen, exact citations:",len(source_by_id),flush=True)
    print("PASS all three languages; verified actual live cloud model mode.")
    return 0

if __name__=="__main__":
    sys.exit(main())
