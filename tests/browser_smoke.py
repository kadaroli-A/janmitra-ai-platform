"""Optional browser smoke tests; start the static server first."""

import os
from playwright.sync_api import sync_playwright

BASE = 'http://127.0.0.1:5500/'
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
    page.get_by_text("These are demo matches, not confirmed eligibility.", exact=False).first.wait_for()
    assert page.locator("#official-scheme-search").get_attribute("href") == "https://www.myscheme.gov.in/search"
    catalog = page.locator("#local-scheme-catalog")
    assert catalog.get_by_role("link", name="Tamil Nadu Special Scholarship for Tribal Students").count() == 1
    assert catalog.get_by_role("link", name="PM Surya Ghar: Muft Bijli Yojana").count() == 1
    assert page.locator("#eligibility-verify-official").get_by_role("link", name="PM Surya Ghar: Muft Bijli Yojana").count() == 0
    for section in [catalog, page.locator("#eligibility-verify-official"), page.locator("#eligible-cards-page4")]:
        assert section.locator(".scheme-thumb").count() > 0
        assert section.locator("img").count() == 0
        assert section.locator(".scheme-thumb").first.is_visible()
    catalog.get_by_role("searchbox").fill("sukanya")
    assert catalog.get_by_role("link").count() == 1
    assert "Sukanya" in catalog.get_by_role("link").first.inner_text()
    assert "gender" in page.locator("#eligibility-missing-info").inner_text()
    assert "laptop" not in page.locator("#eligible-cards-page4").inner_text().lower()
    assert not page.locator("#eligibility-verify-official").get_by_text("Tamil Nadu Free Laptop Scheme", exact=True).count()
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
    page.locator("#input-age").fill("18")
    page.locator("#input-gender").select_option("female")
    page.locator("#input-occupation").select_option("student")
    page.locator("#input-state").select_option("Tamil Nadu")
    page.locator("#applicant-form button[type=submit]").click()
    page.locator("#eligible-title-page4").wait_for(timeout=12000)
    assert "மாதிரி" in page.locator("#eligible-title-page4").inner_text()
    official_checks = page.locator("#eligibility-verify-official")
    laptop = official_checks.get_by_role("link", name="தமிழ்நாடு இலவச லேப்டாப் திட்டம்")
    assert laptop.get_attribute("href") == "https://elcotlaptop.tn.gov.in/"
    assert "கல்வி நிறுவனம்" in official_checks.inner_text()
    assert official_checks.get_by_role("link", name="புதுமைப் பெண்", exact=True).count() == 1
    catalog = page.locator("#local-scheme-catalog")
    catalog.get_by_role("searchbox").fill("தமிழ் புதல்வன்")
    assert catalog.get_by_role("link", name="தமிழ் புதல்வன்", exact=True).count() == 1
    catalog.get_by_role("searchbox").fill("வெற்றி மடிக்கணினி")
    assert catalog.get_by_role("link", name="வெற்றி மடிக்கணினித் திட்டம் (2026–27)", exact=True).count() == 1
    assert catalog.locator(".scheme-thumb").count() == 1
    catalog.get_by_role("searchbox").fill("மகளிர் உதவித்தொகை")
    assert catalog.get_by_role("link", name="கலைஞர் மகளிர் உரிமைத் தொகை", exact=True).count() == 1
    assert catalog.locator(".scheme-thumb").count() == 1
    assert official_checks.get_by_role("link", name="வெற்றி மடிக்கணினித் திட்டம் (2026–27)", exact=True).count() == 1
    assert official_checks.get_by_role("link", name="கலைஞர் மகளிர் உரிமைத் தொகை", exact=True).count() == 1
    assert not page.locator("#eligible-cards-page4").get_by_text("தமிழ்நாடு இலவச லேப்டாப் திட்டம்", exact=True).count()
    assert page.locator("#eligible-cards-page4 .scheme-card-realistic").count() == page.locator(".exp-name").count()
    page.locator("#guide-btn").click()
    page.locator(".guide-scheme-tab.active").wait_for()
    assert page.locator("#guide-how-to-apply-content").get_by_role("link").count()
    print("PASS: Tamil manual flow, official-only laptop check, clickable guide for demo matches")
    assert not errors, errors
    browser.close()
