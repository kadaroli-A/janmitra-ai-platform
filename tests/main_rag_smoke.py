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
REMOTE_LABELS={
    "en":"Retrieved official evidence · no model generation",
    "ta":"அரசு ஆதாரம் பெறப்பட்டது · AI உருவாக்கம் இல்லை",
    "hi":"आधिकारिक प्रमाण प्राप्त · मॉडल निर्माण नहीं",
}
def open_results(page, lang, url=BASE):
    page.goto(url,wait_until="domcontentloaded")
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

def check_reviewed_output(page, expected, lang, label=None):
    out=page.locator("#main-rag-output")
    out.get_by_text(label or LOCAL_LABELS[lang],exact=True).wait_for(timeout=10000)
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
        # Delay the API at the fetch boundary. The initial output must already
        # be the entire exact local result, before the server responds.
        page.evaluate("""() => {
            window.__realFetch=window.fetch;
            window.fetch=(...args)=>new Promise((resolve,reject)=>{
                window.__resolveRag=resolve;window.__rejectRag=reject;
                window.__requestRag=args;
            });
        }""")
        valid={"mode":"retrieval","items":expected,"unindexed":[]}
        page.locator("#main-rag-button").click()
        page.wait_for_function("typeof window.__resolveRag==='function'")
        assert page.locator("#main-rag-button").is_disabled()
        check_reviewed_output(page,expected,lang)
        assert page.evaluate("JSON.parse(window.__requestRag[1].body)")==query
        assert page.evaluate("!window.__requestRag[1].headers.Authorization")
        page.evaluate("data=>window.__resolveRag({ok:true,json:async()=>data})",valid)
        check_reviewed_output(page,expected,lang,REMOTE_LABELS[lang])
        page.wait_for_function("!document.getElementById('main-rag-button').disabled")
        # Delayed transport failure leaves the already displayed citations intact.
        page.locator("#main-rag-button").click()
        check_reviewed_output(page,expected,lang)
        page.evaluate("window.__rejectRag(Error('delayed network failure'))")
        page.wait_for_function("!document.getElementById('main-rag-button').disabled")
        check_reviewed_output(page,expected,lang)
        # Delayed malformed evidence cannot replace the exact local content.
        bad=json.loads(json.dumps(valid))
        bad["items"][0]["claims"][0]["text"]="Unsupported guaranteed approval"
        page.locator("#main-rag-button").click()
        check_reviewed_output(page,expected,lang)
        page.evaluate("data=>window.__resolveRag({ok:true,json:async()=>data})",bad)
        page.wait_for_function("!document.getElementById('main-rag-button').disabled")
        check_reviewed_output(page,expected,lang)
        assert "guaranteed approval" not in page.locator("#main-rag-output").inner_text()
        # Actual network interception verifies privacy and offline behavior.
        page.evaluate("window.fetch=window.__realFetch")
        reply["abort"]=True
        page.locator("#main-rag-button").click()
        page.wait_for_function("!document.getElementById('main-rag-button').disabled")
        check_reviewed_output(page,expected,lang)
        assert requests[-1]==query,requests
        count=len(requests)
        page.evaluate("Object.defineProperty(navigator,'onLine',{configurable:true,value:false})")
        page.locator("#main-rag-button").click()
        page.wait_for_function("!document.getElementById('main-rag-button').disabled")
        check_reviewed_output(page,expected,lang)
        assert len(requests)==count
        page.evaluate("""() => {
            Object.defineProperty(navigator,'onLine',{configurable:true,value:true});
            window.fetch=(...args)=>new Promise((resolve,reject)=>{
                window.__resolveRag=resolve;window.__rejectRag=reject;
                window.__requestRag=args;
            });
        }""")
        if lang=="en":
            # A key-bearing model demo retains its loading path (all calls mocked).
            page.evaluate("history.replaceState(null,'','?localRag=1')")
            page.locator("#main-rag-demo-key").fill("fake-test-token")
            page.locator("#main-rag-button").click()
            assert page.locator("#main-rag-output").inner_text()=="Retrieving the reviewed evidence…"
            assert page.locator("#main-rag-demo-key").input_value()==""
            assert page.evaluate("window.__requestRag[1].headers.Authorization")=="Bearer fake-test-token"
            assert page.evaluate("window.__requestRag[0]")=="http://127.0.0.1:8000/main-recommendations"
            selected={**valid,"mode":"model_selected"}
            page.evaluate("data=>window.__resolveRag({ok:true,json:async()=>data})",selected)
            page.locator("#main-rag-output").get_by_text("AI-organized official evidence",exact=False).wait_for(timeout=10000)
            page.wait_for_function("!document.getElementById('main-rag-button').disabled")
            page.evaluate("history.replaceState(null,'',location.pathname)")
        # Profile editing removes the old panel; a late valid response may not
        # modify its detached output or resurrect it.
        page.locator("#main-rag-button").click()
        check_reviewed_output(page,expected,lang)
        page.evaluate("""() => {
            window.__oldRagOutput=document.getElementById('main-rag-output');
            window.__oldRagHTML=window.__oldRagOutput.innerHTML;

        }""")
        page.get_by_role("button",name=page.evaluate("lang=>resultCopy(lang).edit",lang),exact=True).last.click()
        page.evaluate("data=>window.__resolveRag({ok:true,json:async()=>data})",valid)
        page.wait_for_timeout(150)
        assert page.locator("#main-recommendation-rag").count()==0
        assert page.evaluate("!window.__oldRagOutput.isConnected && window.__oldRagOutput.innerHTML===window.__oldRagHTML")
        page.close()
    # A fresh genuine loopback-demo URL bounds local CPU inference to one
    # scheme without reducing the other deterministic recommendation cards.
    page=browser.new_page()
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    open_results(page,"en",BASE+"?localRag=1")
    expected=evidence(page,"en")[:1]
    assert page.evaluate("personalizedSchemes().length")>1
    assert page.locator("#main-recommendation-rag > ul > li").count()==1
    assert "one recommended scheme at a time" in page.locator("#main-recommendation-rag").inner_text()
    page.evaluate("""() => {
        window.fetch=(url,opts)=>new Promise(resolve=>{
            window.__localRequest={url,opts};window.__resolveLocal=resolve;
        });
    }""")
    page.locator("#main-rag-demo-key").fill("fake-test-local")
    page.locator("#main-rag-button").click()
    assert page.evaluate("window.__localRequest.url")=="http://127.0.0.1:8000/main-recommendations"
    assert page.evaluate("JSON.parse(window.__localRequest.opts.body)")=={"scheme_ids":[expected[0]["scheme_id"]],"language":"en"}
    assert page.evaluate("window.__localRequest.opts.headers.Authorization")=="Bearer fake-test-local"
    page.evaluate("items=>window.__resolveLocal({ok:true,json:async()=>({mode:'model_selected',items,unindexed:[]})})",expected)
    check_reviewed_output(page,expected,"en","AI-organized official evidence · unchanged text")
    page.close()
    browser.close()
print("PASS: explicit private request, validated online evidence, rejected malformed claims, localized exact offline fallback, stale profile protection, and bounded one-scheme laptop AI")
