"""Actual scheme-first UI; synthetic speech events, no microphone/network/model."""
import os
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional
from playwright.sync_api import sync_playwright
from voice_smoke import BOOT
BASE=os.getenv("JANMITRA_TEST_URL","http://127.0.0.1:5500/")
LOCALE={"en":"en-IN","ta":"ta-IN","hi":"hi-IN"}
YES={"en":"yes","ta":"ஆம்","hi":"हाँ"}
TRADE={"en":"Carpenter","ta":"தச்சர்","hi":"बढ़ई"}
SEARCH={"en":"vishwakarma","ta":"vishwakarma","hi":"vishwakarma"}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv("JANMITRA_TEST_CHROMIUM"),args=["--no-sandbox","--disable-gpu"])
    for lang in ["en","ta","hi"]:
        page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
        errors=[];external=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        def route(r):
            if r.request.url.startswith(BASE):r.continue_()
            else:external.append(r.request.url);r.abort()
        page.route("**/*",route)
        page.add_init_script(BOOT)
        page.goto(BASE,wait_until="domcontentloaded")
        page.locator("#lang-card-"+lang).click()
        page.locator("#start-btn").click();page.locator("#manual-mode-btn").click()
        page.locator("#input-age").fill("19")
        page.locator("#input-gender").select_option("male")
        page.locator("#input-occupation").select_option("student")
        page.locator("#input-state").select_option("Tamil Nadu")
        submit_wizard(page)
        page.locator("#eligible-title-page4").wait_for(timeout=16000)
        before=page.evaluate("JSON.stringify(analysisResults)")
        assert page.locator("#input-pmvtrade").is_disabled()
        page.locator(".scheme-specific-catalog > summary").click()
        catalog=page.locator("#results-scheme-catalog")
        catalog.wait_for()
        def open_scheme(search):
            catalog.locator("input[type=search]").fill(search)
            assert catalog.locator(".catalog-card").count()==1,search
            catalog.locator(".catalog-application-guide > summary").click()
            catalog.locator(".scheme-specific-check-button").click()
            dlg=page.locator("#scheme-specific-check[open]");dlg.wait_for()
            return dlg
        dlg=open_scheme(SEARCH[lang])
        assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="pmvTrade"
        assert dlg.locator(".scheme-check-question").get_attribute("data-kind")=="trade"
        assert dlg.locator(".scheme-check-speech-privacy").is_visible()
        assert dlg.locator("#scheme-check-answer option").count()==21
        assert dlg.locator("#scheme-check-answer option[value=none]").count()==1
        assert dlg.locator("#scheme-check-answer option[value=unsure]").count()==1
        assert dlg.locator("a[href*='my.msme.gov.in']").count()
        assert dlg.locator(".scheme-check-summary li[data-status=missing]").count()>=1
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="pending"
        assert dlg.locator("#scheme-check-answer").is_enabled()
        assert dlg.locator(".eligibility-breakdown").get_attribute("open") is None
        assert dlg.locator(".scheme-check-question").evaluate("(el)=>el.getBoundingClientRect().top < el.closest('dialog').getBoundingClientRect().bottom")
        assert dlg.locator(".criterion-row[data-status=matched]").count()>=1
        assert not dlg.locator(".scheme-check-question[data-field=age]").count()
        assert dlg.locator(".recommendation-evidence[data-evidence-kind=indexed]").count()==1
        assert not dlg.locator(".rag-explanation-button").count()
        # A read-aloud question uses the correct locale, or valid bundled Tamil
        # audio. No unrelated language substitutes are permitted.
        dlg.locator(".scheme-check-listen").click()
        if lang!="ta":
            assert page.evaluate("testSpoken.at(-1).lang")==LOCALE[lang]
        else:
            assert page.evaluate("!!currentAudio || testSpoken.at(-1)?.lang==='ta-IN'")
        dlg.locator(".scheme-check-stop").click()
        # Denying the microphone must not block a manual selection/confirmation.
        page.evaluate("window.testVoiceResult={error:'not-allowed'}")
        dlg.locator(".scheme-check-mic").click()
        dlg.locator(".scheme-check-voice-status").wait_for(state="visible")
        page.wait_for_function("document.querySelector('.scheme-check-voice-status').textContent.length>0")
        assert dlg.locator("#scheme-check-answer").is_enabled()
        dlg.locator("#scheme-check-answer").select_option("carpenter")
        assert dlg.locator(".scheme-check-confirm").is_enabled()
        dlg.locator("#scheme-check-answer").select_option("")
        # Recognition populates the draft answer only. Confirm commits solely
        # to the temporary scheme evaluation; not the global profile.
        page.evaluate("value=>window.testVoiceResult={text:value}",TRADE[lang])
        dlg.locator(".scheme-check-mic").click()
        page.wait_for_function("document.querySelector('#scheme-check-answer').value==='carpenter'")
        assert page.evaluate("testCapture.at(-1)")==LOCALE[lang]
        assert page.evaluate("JSON.stringify(analysisResults)")==before
        assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="pmvTrade"
        dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-question").get_attribute("data-kind")=="own"
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="pending"
        dlg.locator("#scheme-check-answer").select_option("yes")
        dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="pmvFamilyClear"
        dlg.locator("#scheme-check-answer").select_option("none")
        dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="pmvLoanClear"
        assert dlg.locator("#scheme-check-answer option[value=repaid]").count()
        assert dlg.locator(".scheme-check-summary li[data-status=matched]").count()>=3
        dlg.locator(".scheme-check-skip").click()
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="pending"
        assert dlg.locator(".criterion-row[data-status=missing]").count()>=1
        assert not dlg.locator(".scheme-check-confirm").count()
        dlg.locator(".scheme-check-reset").click()
        dlg.locator("#scheme-check-answer").select_option("unsure")
        dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="pending"
        dlg.locator(".scheme-check-reset").click()
        dlg.locator("#scheme-check-answer").select_option("none")
        dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
        assert dlg.locator(".scheme-check-summary li[data-status=not_matched]").count()>=1
        assert dlg.locator(".criterion-row[data-status=not_matched]").count()>=1
        assert not dlg.locator(".scheme-check-question").count()
        if lang=="en":
            # Picking the name of a trade alone is not proof of current
            # independent work; a negative answer must prevent a match.
            dlg.locator(".scheme-check-reset").click()
            dlg.locator("#scheme-check-answer").select_option("tailor")
            dlg.locator(".scheme-check-confirm").click()
            assert dlg.locator(".scheme-check-question").get_attribute("data-kind")=="own"
            dlg.locator("#scheme-check-answer").select_option("no")
            dlg.locator(".scheme-check-confirm").click()
            assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
            dlg.locator(".scheme-check-reset").click()
            dlg.locator("#scheme-check-answer").select_option("tailor")
            dlg.locator(".scheme-check-confirm").click()
            dlg.locator("#scheme-check-answer").select_option("yes")
            dlg.locator(".scheme-check-confirm").click()
            dlg.locator("#scheme-check-answer").select_option("none")
            dlg.locator(".scheme-check-confirm").click()
            dlg.locator("#scheme-check-answer").select_option("repaid")
            dlg.locator(".scheme-check-confirm").click()
            assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="official"
            assert dlg.locator(".scheme-check-summary li[data-status=official_check]").count()==1
            assert "Tailor" in dlg.locator(".scheme-check-summary").inner_text()
            dlg.locator(".scheme-check-reset").click()
            dlg.locator("#scheme-check-answer").select_option("tailor")
            dlg.locator(".scheme-check-confirm").click()
            dlg.locator("#scheme-check-answer").select_option("yes")
            dlg.locator(".scheme-check-confirm").click()
            dlg.locator("#scheme-check-answer").select_option("none")
            dlg.locator(".scheme-check-confirm").click()
            assert "PMEGP" in dlg.locator("#scheme-check-answer option[value=blocked]").inner_text()
            dlg.locator("#scheme-check-answer").select_option("blocked")
            dlg.locator(".scheme-check-confirm").click()
            assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
        assert dlg.locator("a[href^='https://pmvishwakarma.gov.in']").count()
        assert dlg.locator("ol li").count() and dlg.locator("ul li").count()
        assert page.evaluate("JSON.stringify(analysisResults)")==before
        dlg.locator(".scheme-check-close").click()
        assert not page.locator("#scheme-specific-check").count()
        assert page.locator("#input-occupation").input_value()=="student"
        # An occupation conflict can be answered locally with a genuine
        # secondary occupation; never forces an edit or silently changes role.
        dlg=open_scheme("pm-kisan samman nidhi")
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
        assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="occupation"
        dlg.locator("#scheme-check-answer").select_option("farmer")
        dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="familyLand"
        dlg.locator("#scheme-check-answer").select_option("yes")
        dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status") in ["official","pending"]
        assert dlg.locator(".criterion-row[data-status=official_check]").count()
        assert page.evaluate("JSON.stringify(analysisResults)")==before
        assert page.locator("#input-occupation").input_value()=="student"
        dlg.locator(".scheme-check-close").click()
        # Browse-only schemes never ask profile questions or claim a match.
        dlg=open_scheme("tn-disability-bus-concession")
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="catalog"
        assert not dlg.locator(".scheme-check-question").count()
        assert dlg.locator("ol li").count()
        dlg.locator(".scheme-check-close").click()
        assert not errors,errors
        assert not any("/recommendation-evidence" in url or "/main-recommendations" in url for url in external),external
        page.close()
        print(f"PASS {lang}: profile reuse, contextual questions, voice review, missing/negative rules, occupation conflict, source and browse-only guard")
    # Home catalogue without a profile: only the required age is requested.
    page=b.new_page()
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#home-official-scheme > details > summary").click()
    catalog=page.locator("#local-scheme-catalog")
    catalog.locator("input[type=search]").fill("vishwakarma")
    catalog.locator(".catalog-application-guide > summary").click()
    catalog.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="age"
    dlg.locator("#scheme-check-answer").fill("12")
    dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
    assert not dlg.locator(".scheme-check-question").count()
    assert page.evaluate("analysisResults") is None
    dlg.locator(".scheme-check-close").click()
    page.close()
    print("PASS: home catalogue without a confirmed profile; underage applicant never receives approval")

    # Real locally bundled audio on a Tamil device with no installed TTS voice.
    page=b.new_page()
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.add_init_script("Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],cancel:()=>{},speak:()=>{throw Error('Unexpected native voice')}}})")
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#lang-card-ta").click()
    page.locator("#tamil-voice-tone").select_option("b")
    page.locator("#home-official-scheme > details > summary").click()
    catalog=page.locator("#local-scheme-catalog")
    catalog.locator("input[type=search]").fill("vishwakarma")
    catalog.locator(".catalog-application-guide > summary").click()
    catalog.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    dlg.locator("#scheme-check-answer").fill("12")
    dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
    dlg.locator(".scheme-check-read").click()
    page.wait_for_function("currentAudio?.src.includes('/ta-b/scheme-check-notmatched.mp3') && currentAudio.currentTime>0.15 && !currentAudio.paused",timeout=15000)
    dlg.locator(".scheme-check-stop").click()
    assert page.evaluate("currentAudio === null")
    dlg.locator(".scheme-check-close").click()
    catalog.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    dlg.locator("#scheme-check-answer").fill("19")
    dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-question").get_attribute("data-kind")=="trade"
    dlg.locator(".scheme-check-listen").click()
    page.wait_for_function("currentAudio?.src.includes('/ta-b/scheme-simple-trade.mp3') && currentAudio.currentTime>0.15 && !currentAudio.paused",timeout=15000)
    dlg.locator(".scheme-check-stop").click()
    assert page.evaluate("currentAudio === null")
    dlg.locator(".scheme-check-close").click()
    catalog.locator("input[type=search]").fill("pm-kisan samman nidhi")
    catalog.locator(".catalog-application-guide > summary").click()
    catalog.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    dlg.locator("#scheme-check-answer").fill("19")
    dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="occupation"
    dlg.locator(".scheme-check-listen").click()
    page.wait_for_function("currentAudio?.src.includes('/ta-b/scheme-check-scope.mp3') && currentAudio.currentTime>0.15 && !currentAudio.paused",timeout=15000)
    dlg.locator(".scheme-check-stop").click()
    assert page.evaluate("currentAudio === null")
    dlg.locator(".scheme-check-close").click()
    b.close()
    print("PASS: actual bundled Tamil Voice B outcome and scoped occupation prompt; Stop works")
