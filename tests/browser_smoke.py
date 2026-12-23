"""Optional browser smoke tests; start the static server first."""

import os
from playwright.sync_api import sync_playwright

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
    page.locator("#start-btn").click()
    page.locator("#manual-mode-btn").click()
    page.locator("#input-name").fill("Synthetic Student")
    page.locator("#input-age").fill("18")
    page.locator("#input-gender").select_option("other")
    page.locator("#input-occupation").select_option("student")
    page.locator("#input-state").select_option("Kerala")
    page.locator("#applicant-form button[type=submit]").click()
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
    page.locator("#applicant-form button[type=submit]").click()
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
    checkbox = page.locator("#guide-doc-list input[type=checkbox]").first
    checkbox.check()
    assert "1 /" in page.locator("#guide-doc-list .checklist-progress").inner_text()
    assert page.locator('#guide-doc-list progress').evaluate('(el) => el.value') == 1
    page.locator('#guide-stage-actions .guide-stage-next').click()
    assert page.locator('#guide-how-to-apply').is_visible() and not page.locator('#guide-docs').is_visible()
    page.locator('#guide-stage-actions .guide-stage-previous').click()
    assert checkbox.is_checked()
    page.locator('#guide-stage-nav button').nth(2).click()
    assert page.locator("#guide-how-to-apply-content .application-step-listen").count()
    laptop_url = page.locator("#guide-how-to-apply-content .scheme-website-link").get_attribute("href")
    page.locator("#guide-back").click()
    assert laptop.evaluate("(node) => document.activeElement === node")
    cards.get_by_role("button", name="விண்ணப்ப வழிகாட்டியைப் பாருங்கள்: கலைஞர் மகளிர் உரிமைத் தொகை").click()
    assert "மகளிர் உரிமைத் தொகை" in page.locator("#page5-title").inner_text()
    assert page.locator("#guide-how-to-apply-content .scheme-website-link").get_attribute("href") != laptop_url
    page.locator('#guide-stage-nav button').nth(1).click()
    assert page.locator("#guide-doc-list input[type=checkbox]").first.is_checked() is False
    page.locator("#guide-scheme-selector button",has_text="வெற்றி மடிக்கணினி").click()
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
