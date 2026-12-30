"""Browser verifies main-result RAG request, privacy, citation guard and offline fallback."""
import json, os
from playwright.sync_api import sync_playwright
BASE = os.getenv("JANMITRA_TEST_URL","http://127.0.0.1:5500/")
CHROMIUM=os.getenv("JANMITRA_TEST_CHROMIUM")
LOCAL_LABELS={
    "en":"Local retrieved official evidence · no model generation",
    "ta":"சாதனத்திலிருந்து பெற்ற அரசு ஆதாரம் · AI உருவாக்கம் இல்லை",
    "hi":"डिवाइस से प्राप्त आधिकारिक प्रमाण · मॉडल निर्माण नहीं",
}
def open_results(page, lang):
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#lang-card-"+lang).click()
    page.locator("#start-btn").click()
    page.locator("#manual-mode-btn").click()
    page.locator("#input-name").fill("Synthetic private name")
    page.locator("#input-age").fill("21")
    page.locator("#input-gender").select_option("female")
    page.locator("#input-occupation").select_option("student")
    page.locator("#input-state").select_option("Tamil Nadu")
    page.locator("#applicant-form button[type=submit]").click()
    page.locator("#main-recommendation-rag").wait_for(timeout=15000)

def evidence(page, lang):
    expected=page.evaluate("""lang => personalizedSchemes().filter(e=>mainRagRows(e,lang).length).slice(0,3).map(e=>({scheme_id:e.scheme.id,sources:mainRagRows(e,lang).map(r=>({id:r.id,text:r.summary[lang],source_url:r.url,source_section:r.section,checked:r.checked}))}))""",lang)
    assert expected
    for item in expected:
        item["claims"]=[{"text":r["text"],"citations":[r["id"]]} for r in item["sources"]]
    return expected

def check_reviewed_output(page, expected, lang):
    out=page.locator("#main-rag-output")
    out.get_by_text(LOCAL_LABELS[lang],exact=True).wait_for(timeout=10000)
    rows=[r for item in expected for r in item["sources"]]
    assert out.locator("p").count()==len(rows)
    assert out.locator("h4").count()==len(expected)
    rendered=out.locator("p").evaluate_all("""ps=>ps.map(p=>({text:p.firstChild.textContent.trimEnd(),url:p.querySelector('a').href}))""")
    assert rendered==[{"text":r["text"],"url":page.evaluate("u=>safePublicUrl(u)",r["source_url"])} for r in rows]

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=CHROMIUM,args=["--no-sandbox","--disable-gpu"])
    for lang in ("en","ta","hi"):
        page=browser.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
        requests=[]
        reply={"data":None,"abort":False}
        def route_request(route):
            if route.request.url.endswith("/main-recommendations"):
                if route.request.method=="OPTIONS":
                    route.fulfill(status=204,headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST","Access-Control-Allow-Headers":"content-type,authorization"})
                    return
                requests.append(route.request.post_data_json)
                if reply["abort"]:
                    route.abort()
                else:
                    route.fulfill(status=200,content_type="application/json",headers={"Access-Control-Allow-Origin":"*"},body=json.dumps(reply["data"],ensure_ascii=False))
            elif route.request.url.startswith(BASE):
                route.continue_()
            else:
                route.abort()
        page.route("**/*",route_request)
        open_results(page,lang)
        assert not requests, "Must not send inferred scheme IDs without explicit tap"
        expected=evidence(page,lang)
        query={"scheme_ids":[x["scheme_id"] for x in expected],"language":lang}
        if lang=="en":
            reply["data"]={"mode":"model_selected","items":expected,"unindexed":[]}
            page.locator("#main-rag-button").click()
            page.locator("#main-rag-output").get_by_text("AI-organized official evidence",exact=False).wait_for(timeout=10000)
            assert requests==[query], requests
            # Change only the response, never the locally reviewed expected text.
            bad=json.loads(json.dumps(reply["data"]))
            bad["items"][0]["claims"][0]["text"]="Unsupported guaranteed approval"
            reply["data"]=bad
            page.locator("#main-rag-button").click()
            check_reviewed_output(page,expected,lang)
            assert "guaranteed approval" not in page.locator("#main-rag-output").inner_text()
        reply["abort"]=True
        page.locator("#main-rag-button").click()
        check_reviewed_output(page,expected,lang)
        assert requests[-1]==query, requests
        # Offline detection skips a needless request and keeps the same citations.
        count=len(requests)
        page.evaluate("Object.defineProperty(navigator,'onLine',{configurable:true,value:false})")
        page.locator("#main-rag-button").click()
        check_reviewed_output(page,expected,lang)
        assert len(requests)==count
        if lang=="en":
            page.evaluate("""() => {
                Object.defineProperty(navigator,'onLine',{configurable:true,value:true});
                window.__oldRagOutput=document.getElementById('main-rag-output');
                window.fetch=()=>new Promise((_,reject)=>{window.__rejectRag=reject});
                document.getElementById('main-rag-button').click();
            }""")
            page.wait_for_function("typeof window.__rejectRag==='function'")
            page.get_by_role("button",name="Edit your details",exact=True).last.click()
            page.evaluate("window.__rejectRag(Error('late network failure'))")
            page.wait_for_timeout(150)
            assert page.locator("#main-recommendation-rag").count()==0
            assert page.evaluate("!window.__oldRagOutput.isConnected && window.__oldRagOutput.querySelectorAll('a').length===0")
        page.close()
    browser.close()
print("PASS: explicit private request, validated online evidence, rejected malformed claims, localized exact offline fallback and stale profile protection")
