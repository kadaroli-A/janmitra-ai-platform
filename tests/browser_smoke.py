"""Optional browser smoke tests; start the static server first."""

import os
from playwright.sync_api import sync_playwright
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional

BASE = os.getenv('JANMITRA_TEST_URL', 'http://127.0.0.1:5500/')
CHROMIUM = os.getenv('JANMITRA_TEST_CHROMIUM')

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROMIUM, args=["--no-sandbox", "--disable-gpu"])
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    def local_only(route):
        if route.request.url.startswith(BASE):
            route.continue_()
        else:
            route.abort()
    page.route("**/*",local_only)
    page.goto(BASE, wait_until="domcontentloaded")
    # Explicit zero, verify-only, match-only, and mixed cases in every locale.
    summary_cases = page.evaluate("""() => {
        const rows=[];
        for(const lang of ['en','ta','hi']){
            for(const [m,v] of [[0,0],[0,5],[1,0],[2,3]]){
                const entries=[...Array.from({length:m},()=>({result:{status:'eligible'}})),
                    ...Array.from({length:v},()=>({result:{status:'verify_official'}}))];
                const before=JSON.stringify(entries);
                const block=makeResultSummary(entries,lang);
                const notice=block.querySelector('.scheme-summary-explainer');
                rows.push({lang,m,v,notice:notice?.textContent,
                    counts:[...block.querySelectorAll('.scheme-result-summary strong')].map(x=>Number(x.textContent)),
                    unchanged:JSON.stringify(entries)===before});
            }
        }
        return rows;
    }""")
    for row in summary_cases:
        assert row["counts"]==[row["m"],row["v"],0] and row["unchanged"],row
        if row["v"]:
            assert str(row["v"]) in row["notice"],row
            assert any(term in row["notice"] for term in ("official verification","அதிகாரப்பூர்வ சரிபார்ப்பு","आधिकारिक")),row
        if row["m"]:
            assert str(row["m"]) in row["notice"],row
    tamil=next(x for x in summary_cases if x["lang"]=="ta" and x["m"]==0 and x["v"]==5)
    assert tamil["notice"]=="உங்களுக்குப் பொருந்தக்கூடிய 5 திட்டங்கள் கண்டறியப்பட்டுள்ளன. இறுதித் தகுதிக்கு அதிகாரப்பூர்வ சரிபார்ப்பு தேவை.",tamil
    print("PASS: localized result explanation distinguishes zero, verification-only, matched and mixed cases")
    page.locator("#start-btn").click()
    page.locator("#manual-mode-btn").click()
    page.locator("#input-name").fill("Synthetic Student")
    page.locator("#input-age").fill("18")
    page.locator("#input-gender").select_option("other")
    page.locator("#input-occupation").select_option("student")
    page.locator("#input-state").select_option("Kerala")
    submit_wizard(page)
    page.locator("#eligible-title-page4").wait_for(timeout=12000)
    assert page.locator("#official-scheme-search").get_attribute("href") == "https://www.myscheme.gov.in/search"
    assert page.locator("#local-scheme-catalog").count() == 1
    assert not page.locator("#local-scheme-catalog").is_visible()
    assert "gender" in page.locator("#eligibility-missing-info").inner_text()
    assert "laptop" not in page.locator("#eligible-cards-page4").inner_text().lower()
    page.locator("#scam-input").fill("PM-KISAN")
    page.locator("#scam-verify-btn").click()
    assert "does not verify the message" in page.locator("#scam-result").inner_text()
    print("PASS: manual intake, missing gender, state restriction, cautious catalog check")

    page.locator("#chatbot-fab").click()
    page.locator("#chatbot-input").fill("What is PM-KISAN?")
    page.locator("#chatbot-send").click()
    page.locator(".chatbot-msg-bot").last.get_by_text("Official site", exact=False).wait_for()
    page.locator("#chatbot-input").fill("Comparison: 2 < 3")
    page.locator("#chatbot-send").click()
    page.locator(".chatbot-msg-user").last.get_by_text("Comparison: 2 < 3", exact=True).wait_for()
    page.locator(".chatbot-msg-bot").last.get_by_text("try asking for a scheme", exact=False).wait_for()
    assert page.locator("#chatbot-send").is_enabled()
    print("PASS: local chatbot, plain-text rendering, unavailable-backend fallback")

    page.goto(BASE, wait_until="domcontentloaded")
    page.evaluate("selectLanguage('ta')")
    page.locator("#start-btn").click()
    page.locator("#manual-mode-btn").click()
    page.locator("#input-name").fill("மாதிரி")
    page.locator("#input-age").fill("21")
    page.locator("#input-gender").select_option("female")
    page.locator("#input-occupation").select_option("student")
    page.locator("#input-state").select_option("Tamil Nadu")
    submit_wizard(page)
    page.locator("#eligible-title-page4").wait_for(timeout=12000)
    cards = page.locator("#eligible-cards-page4")
    names = cards.locator(".scheme-card-name").all_text_contents()
    assert any("வெற்றி மடிக்கணினி" in name for name in names), names
    assert any("மகளிர் உரிமைத் தொகை" in name for name in names), names
    assert any("புதுமைப் பெண்" in name for name in names), names
    assert not any("தமிழ் புதல்வன்" in name for name in names), names
    assert not any("தமிழ்நாடு இலவச லேப்டாப்" in name for name in names), names
    assert cards.locator(".scheme-thumb").count() == 0
    assert cards.locator('.scheme-result-status').count() == len(names)
    assert page.locator('.scheme-result-summary > div').count() == 3
    assert all(status in ['eligible','verify_official'] for status in cards.locator('.scheme-result-status').evaluate_all("(els)=>els.map(x=>x.dataset.status)"))
    for image in cards.locator(".scheme-official-image").all():
        assert image.get_attribute("src").startswith("assets/scheme-images/")
        assert image.get_attribute("alt")
    laptop = cards.get_by_role("button", name="விண்ணப்ப வழிகாட்டியைப் பாருங்கள்: வெற்றி மடிக்கணினித் திட்டம் (2026–27)")
    laptop.press("Enter")
    assert "வெற்றி மடிக்கணினி" in page.locator("#page5-title").inner_text()
    assert page.locator("#guide-how-to-apply-content ol li").count()
    assert page.locator("#guide-doc-list ul li").count()
    assert page.locator("#guide-eligibility details").get_attribute("open") is not None
    assert page.locator("#guide-eligibility .criterion-row[data-status=matched]").count()
    assert page.locator("#guide-eligibility .criterion-row[data-status=official_check]").count()
    assert page.locator('#guide-stage-nav button[aria-current=step]').inner_text().endswith('தகுதி')
    assert not page.locator('#guide-docs').is_visible()
    page.locator('#guide-stage-actions .guide-stage-next').click()
    assert page.locator('#guide-docs').is_visible() and not page.locator('#guide-eligibility').is_visible()
    assert page.locator("#guide-doc-list input[type=checkbox]").count() == 0
    assert page.locator("#guide-doc-list .document-evidence").inner_text().strip()
    page.locator('#guide-stage-actions .guide-stage-next').click()
    assert page.locator('#guide-how-to-apply').is_visible() and not page.locator('#guide-docs').is_visible()
    page.locator('#guide-stage-actions .guide-stage-previous').click()
    assert page.locator("#guide-doc-list input[type=checkbox]").count() == 0
    page.locator('#guide-stage-nav button').nth(2).click()
    assert page.locator("#guide-how-to-apply-content .application-step-listen").count()
    laptop_url = page.locator("#guide-how-to-apply-content .scheme-website-link").get_attribute("href")
    page.locator("#guide-back").click()
    assert laptop.evaluate("(node) => document.activeElement === node")
    cards.get_by_role("button", name="விண்ணப்ப வழிகாட்டியைப் பாருங்கள்: கலைஞர் மகளிர் உரிமைத் தொகை").click()
    assert "மகளிர் உரிமைத் தொகை" in page.locator("#page5-title").inner_text()
    assert page.locator("#guide-how-to-apply-content .scheme-website-link").get_attribute("href") != laptop_url
    page.locator('#guide-stage-nav button').nth(1).click()
    checkbox = page.locator("#guide-doc-list input[type=checkbox]").first
    assert checkbox.is_checked() is False
    checkbox.check()
    assert "1 /" in page.locator("#guide-doc-list .checklist-progress").inner_text()
    assert page.locator("#guide-doc-list progress").evaluate("(el) => el.value") == 1
    page.locator(".guide-tab-disclosure summary").click()
    page.locator("#guide-scheme-selector button",has_text="வெற்றி மடிக்கணினி").click()
    page.locator("#guide-stage-nav button").nth(1).click()
    assert page.locator("#guide-doc-list input[type=checkbox]").count() == 0
    if not page.locator("#guide-scheme-selector button",has_text="கலைஞர் மகளிர்").is_visible():
        page.locator(".guide-tab-disclosure summary").click()
    page.locator("#guide-scheme-selector button",has_text="கலைஞர் மகளிர்").click()
    page.locator("#guide-stage-nav button").nth(1).click()
    assert page.locator("#guide-doc-list input[type=checkbox]").first.is_checked()
    page.screenshot(path="/tmp/jan-guide-desktop.png",full_page=True)
    assert not errors, errors
    print("PASS: personalized Tamil results, Vetri/KMUT guides, keyboard and back focus")

    page.goto(BASE, wait_until="domcontentloaded")
    page.locator("#home-official-scheme > details > summary").click()
    catalog = page.locator("#local-scheme-catalog")
    assert page.evaluate("Object.values(VERIFIED_SCHEMES).every(s=>schemeWebsiteUrl(s)?.startsWith('https://'))")
    catalog.get_by_role("searchbox").fill("sukanya")
    assert catalog.locator(".catalog-card").count() == 1
    assert catalog.locator(".catalog-card").get_by_role("link", name="Sukanya Samriddhi Yojana", exact=True).count() == 1
    print("PASS: optional catalog remains searchable outside personalized results")

    page.goto(BASE, wait_until="domcontentloaded")
    page.locator("#start-btn").click()
    page.locator("#manual-mode-btn").click()
    assert not page.locator("#input-name").evaluate("(e) => e.required")
    page.locator("#input-age").fill("21")
    page.locator("#input-gender").select_option("female")
    page.locator("#input-occupation").select_option("student")
    page.locator("#input-state").select_option("Tamil Nadu")
    submit_wizard(page)
    page.locator("#cancel-analysis-btn").click(timeout=5000)
    page.wait_for_function("currentPage === 2 && analysisTimers.size === 0")
    assert page.locator("#input-age").input_value() == "21"
    # If an old callback were to run, it would send the citizen back to results.
    page.wait_for_timeout(4100)
    assert page.evaluate("currentPage === 2 && analysisResults === null")
    page.locator("#input-age").fill("22")
    page.locator("#input-state").select_option("Kerala")
    submit_wizard(page)
    page.locator("#eligible-title-page4").wait_for(timeout=12000)
    assert page.evaluate("analysisResults.profile.age === 22 && analysisResults.profile.state === 'Kerala'")
    assert "Vetri" not in page.locator("#eligible-cards-page4").inner_text()
    page.locator("#scam-input").fill("Previous citizen note PM-KISAN")
    page.locator("#scam-verify-btn").click()
    assert page.locator("#scam-result").is_visible()
    page.get_by_role("button", name="Edit your details", exact=True).last.click()
    assert page.locator("#scam-input").input_value() == ""
    assert page.locator("#scam-result").text_content() == ""
    assert page.locator("#explanation-cards").text_content() == ""
    page.locator("#input-age").fill("23")
    submit_wizard(page)
    page.locator("#eligible-title-page4").wait_for(timeout=12000)
    assert page.evaluate("analysisResults.profile.age === 23")
    assert page.locator("#scam-input").input_value() == ""
    assert not page.locator("#scam-result").is_visible()
    page.locator("#restart-results").click()
    assert page.evaluate("currentPage === 1 && analysisResults === null && guideReview.size === 0")
    assert page.locator("#explanation-cards").text_content() == ""
    assert page.locator("#input-name").input_value() == ""
    print("PASS: optional name, cancel/edit, fresh profile, no stale results or hidden personal data")
    # Native keyboard access and short viewport composer test. A short
    # headless viewport is not a physical phone or mobile keyboard test.
    page.set_viewport_size({"width":360,"height":320})
    page.locator('#chatbot-fab').focus()
    page.keyboard.press('Enter')
    fab=page.locator('#chatbot-fab')
    panel=page.locator('#chatbot-panel')
    assert fab.get_attribute('aria-expanded')=='true'
    assert page.evaluate("document.activeElement.id === 'chatbot-panel'")
    assert page.locator('#chatbot-close').get_attribute('aria-label')
    send=page.locator('#chatbot-send')
    assert send.bounding_box()['width']>=44 and send.bounding_box()['height']>=44
    assert send.bounding_box()['y']+send.bounding_box()['height']<=320
    page.locator('#chatbot-input').fill('PM-KISAN and PMAY')
    page.locator('#chatbot-input').press('Enter')
    assert 'more than one scheme' in page.locator('.chatbot-msg-bot').last.inner_text().lower()
    assert page.locator('.chatbot-msg-bot').last.locator('a').count()==0
    page.locator('#chatbot-input').press('Escape')
    assert fab.get_attribute('aria-expanded')=='false'
    assert page.evaluate("document.activeElement.id === 'chatbot-fab'")
    print("PASS: keyboard chat, accessible controls, short viewport and ambiguous query clarification")
    browser.close()
