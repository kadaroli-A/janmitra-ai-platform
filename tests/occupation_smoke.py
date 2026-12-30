"""Actual role-scoped form and result checks on a phone viewport."""
import os
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional
from playwright.sync_api import sync_playwright
BASE=os.getenv("JANMITRA_TEST_URL","http://127.0.0.1:5500/")
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv("JANMITRA_TEST_CHROMIUM"),args=["--no-sandbox","--disable-gpu"])
    page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    page.add_init_script("Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],cancel:()=>{},speak:()=>{}}})")
    errors=[];page.on("pageerror",lambda e:errors.append(str(e)))
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE,wait_until="domcontentloaded")
    # State options must be readable in the chosen language, while the
    # canonical values (including all places with no curated scheme) stay stable.
    values=page.locator("#input-state option").evaluate_all("options=>options.map(o=>o.value)")
    assert len(values)==37 and len(set(values))==37
    for lang,choose,tn,ladakh in [("ta","தேர்வு செய்யுங்கள்","தமிழ்நாடு","லடாக்"),("hi","चुनें","तमिलनाडु","लद्दाख"),("en","Choose...","Tamil Nadu","Ladakh")]:
        page.evaluate("lang=>selectLanguage(lang)",lang)
        state=page.locator("#input-state")
        assert state.locator("option").evaluate_all("options=>options.map(o=>o.value)")==values
        assert state.locator('option[value="Tamil Nadu"]').text_content()==tn
        assert state.locator('option[value="Ladakh"]').text_content()==ladakh
        for field in ("gender","occupation","state","residence"):
            assert page.locator('#input-'+field+' option[value=""]').text_content()==choose
        actual=state.locator("option").evaluate_all("options=>options.filter(o=>o.value).map(o=>[o.value,o.textContent])")
        assert page.evaluate("([rows,lang])=>rows.every(([value,label])=>label===getProfileStateLabel(value,lang))",[actual,lang])
    print("PASS: 36 state and union territory option labels localized across all languages; canonical option values unchanged")
    page.locator("#start-btn").click();page.locator("#manual-mode-btn").click()
    page.locator("#input-age").fill("32");page.locator("#input-gender").select_option("male")
    page.locator("#input-state").select_option("Tamil Nadu")
    page.locator("#input-occupation").select_option("farmer")
    optional_step(page)
    for occupation,field in [("farmer","informalworker"),("student","hasbankaccount"),("unemployed","newenterprise"),("self-employed","tradereligible"),("business","tradereligible"),("entrepreneur","newenterprise"),("private-employee","firstepfjob"),("government-employee","tnstateemployee"),("daily-wage-worker","monthly15k"),("housewife","newenterprise"),("retired","tnstatepensioner"),("other","hasbankaccount")]:
        set_basic_on_optional(page,"occupation",occupation)
        assert page.locator("#input-"+field).is_visible() and page.locator("#input-"+field).is_enabled(),occupation
    set_basic_on_optional(page,"occupation","retired")
    assert page.locator("#input-handloomsavingsmember").is_enabled()
    page.locator("#input-handloomsavingsmember").select_option("yes")
    set_basic_on_optional(page,"state","Kerala")
    assert page.locator("#input-handloomsavingsmember").is_disabled()
    set_basic_on_optional(page,"state","Tamil Nadu")
    set_basic_on_optional(page,"occupation","self-employed")
    assert page.locator("#input-streetvendor").is_enabled()
    assert page.locator("#input-pmvtrade").is_enabled()
    page.locator("#input-streetvendor").select_option("yes")
    page.locator("#input-pmvtrade").select_option("yes")
    set_basic_on_optional(page,"occupation","student")
    assert page.locator("#input-parentboardeducation").is_visible()
    assert page.locator("#input-bccommunity").is_visible()
    page.locator("#input-bccommunity").select_option("yes")
    page.locator("#input-bccoursetrack").select_option("poly3")
    page.locator("#input-bcparentincome").select_option("yes")
    set_basic_on_optional(page,"state","Kerala")
    assert page.locator("#input-bccommunity").is_disabled()
    set_basic_on_optional(page,"state","Tamil Nadu")
    assert page.locator("#input-bccommunity").is_enabled()
    page.locator("#input-parentboardeducation").select_option("yes")
    set_basic_on_optional(page,"occupation","government-employee")
    page.locator("#input-tnstateemployee").select_option("yes")
    set_basic_on_optional(page,"state","Kerala")
    assert page.locator("#input-tnstateemployee").is_disabled()
    set_basic_on_optional(page,"state","Tamil Nadu")
    set_basic_on_optional(page,"occupation","private-employee")
    assert page.locator("#input-tnstateemployee").is_disabled()
    assert page.locator("#input-parentboardeducation").is_disabled()
    page.locator("#input-boardmembership").select_option("yes")
    page.locator("#input-boardspectacles").select_option("yes")
    page.locator("#input-esiinsured").select_option("yes")
    page.locator("#input-firstepfjob").select_option("yes")
    page.locator("#input-epfwage").select_option("yes")
    page.locator("#input-epfsixmonths").select_option("yes")
    submit_wizard(page)
    page.locator("#eligible-title-page4").wait_for(timeout=16000)
    assert page.evaluate("analysisResults.profile.esiInsured")=="yes"
    assert page.evaluate("analysisResults.profile.tnStateEmployee") is None
    results=page.locator("#eligible-cards-page4").inner_text()
    assert "Employees’ State Insurance" in results and "PM Viksit Bharat Rozgar" in results
    assert "New Health Insurance Scheme 2026" not in results
    assert "Unorganised Workers Board Spectacles Assistance" in results
    assert page.evaluate("analysisResults.profile.parentBoardEducation") is None
    assert page.evaluate("analysisResults.profile.bcCommunity") is None
    assert page.evaluate("analysisResults.profile.handloomSavingsMember") is None
    assert page.evaluate("analysisResults.profile.streetVendor") is None
    assert page.evaluate("analysisResults.profile.pmvTrade") is None
    assert page.evaluate("analysisResults.verifyOfficial.find(e=>e.id==='tn-uwwb-spectacles').result.eligible") is False
    assert page.evaluate("analysisResults.verifyOfficial.find(e=>e.id==='pm-viksit-bharat-rozgar').result.eligible") is False
    card=page.locator("#eligible-cards-page4 .personalized-scheme-card").filter(has_text="Unorganised Workers Board Spectacles Assistance")
    evidence=card.locator(".recommendation-evidence")
    assert evidence.get_attribute("data-evidence-kind")=="indexed"
    evidence.locator("summary").click()
    assert "one spectacles benefit" in evidence.inner_text().lower()
    assert evidence.locator("a.recommendation-source").first.get_attribute("href")=="https://tnuwwb.tn.gov.in/claims/login"
    assert "not your eligibility approval" in evidence.inner_text()
    posted=[]
    def rag_mock(route):
        if route.request.method=="OPTIONS":
            route.fulfill(status=204,headers={"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"POST","Access-Control-Allow-Headers":"content-type,authorization"});return
        posted.append(route.request.post_data_json)
        route.fulfill(json={"mode":"retrieval","claims":[{"text":"Source-backed result","citations":["board-spectacles-eligibility"]}],"sources":[{"id":"board-spectacles-eligibility","source_url":"https://tnuwwb.tn.gov.in/claims/login","source_section":"SOP spectacles"}]},headers={"Access-Control-Allow-Origin":"*"})
    page.route("https://janmitra-backend.onrender.com/recommendation-evidence",rag_mock)
    evidence.locator(".rag-explanation-button").click()
    evidence.get_by_text("Source-backed result",exact=False).wait_for()
    assert posted==[{"scheme_id":"tn-uwwb-spectacles","language":"en"}],posted
    assert "no model generation" in evidence.inner_text()
    assert "rule-checked" in page.locator(".recommendation-flow").inner_text()
    assert page.locator("#eligible-title-page4").is_visible()
    card.locator(".scheme-guide-button").click()
    page.locator("#guide-eligibility .recommendation-evidence").wait_for()
    assert page.locator("#guide-eligibility .recommendation-evidence").get_attribute("data-evidence-kind")=="indexed"
    assert "Official evidence" in page.locator("#guide-eligibility .recommendation-evidence").inner_text()
    print("PASS: official evidence in main recommended card and guide, source link and no approval claim")
    assert not errors,errors
    print("PASS: all twelve role-specific form routes, stale government answer excluded, employee eligibility and official-only verification")
    b.close()
