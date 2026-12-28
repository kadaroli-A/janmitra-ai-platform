"""Browser verifies main-result RAG request, privacy, citation guard and fallback."""
import json, os
from playwright.sync_api import sync_playwright
BASE = os.getenv("JANMITRA_TEST_URL","http://127.0.0.1:5500/")
CHROMIUM=os.getenv("JANMITRA_TEST_CHROMIUM")
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=CHROMIUM,args=["--no-sandbox","--disable-gpu"])
    page=browser.new_page()
    requests=[]
    reply={"data":None}
    def route_request(route):
        if route.request.url.endswith("/main-recommendations"):
            if route.request.method=="OPTIONS":
                route.fulfill(status=204,headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST","Access-Control-Allow-Headers":"content-type,authorization"})
                return
            requests.append(route.request.post_data_json)
            route.fulfill(status=200,content_type="application/json",headers={"Access-Control-Allow-Origin":"*"},body=json.dumps(reply["data"],ensure_ascii=False))
        elif route.request.url.startswith(BASE):
            route.continue_()
        else:
            route.abort()
    page.route("**/*",route_request)
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#start-btn").click()
    page.locator("#manual-mode-btn").click()
    page.locator("#input-name").fill("Synthetic private name")
    page.locator("#input-age").fill("21")
    page.locator("#input-gender").select_option("female")
    page.locator("#input-occupation").select_option("student")
    page.locator("#input-state").select_option("Tamil Nadu")
    page.locator("#applicant-form button[type=submit]").click()
    page.locator("#main-recommendation-rag").wait_for(timeout=15000)
    assert not requests, "Must not send inferred scheme IDs without explicit tap"
    expected=page.evaluate("""() => personalizedSchemes().filter(e=>mainRagRows(e,'en').length).slice(0,3).map(e=>({scheme_id:e.scheme.id,sources:mainRagRows(e,'en').map(r=>({id:r.id,text:r.summary.en,source_url:r.url,source_section:r.section,checked:r.checked}))}))""")
    assert expected
    for item in expected:
        item["claims"]=[{"text":r["text"],"citations":[r["id"]]} for r in item["sources"]]
    reply["data"]={"mode":"model_selected","items":expected,"unindexed":[]}
    page.locator("#main-rag-button").click()
    page.locator("#main-rag-output").get_by_text("AI-organized official evidence",exact=False).wait_for(timeout=10000)
    assert requests==[{"scheme_ids":[x["scheme_id"] for x in expected],"language":"en"}], requests
    assert page.locator("#main-rag-output a").count()>=1
    reply["data"]["items"][0]["claims"][0]["text"]="Unsupported guaranteed approval"
    page.locator("#main-rag-button").click()
    page.locator("#main-rag-output").get_by_text("Overview unavailable",exact=False).wait_for(timeout=10000)
    assert "guaranteed approval" not in page.locator("#main-rag-output").inner_text()
    browser.close()
print("PASS: main recommendations explicitly retrieve, display verified citations, reject altered claims and leave profile local")
