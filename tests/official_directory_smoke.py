"""Touch-sized browser smoke for the external directory and separate catalog."""
import os
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional

from playwright.sync_api import sync_playwright

BASE = os.getenv("JANMITRA_TEST_URL", "http://127.0.0.1:5500/")
CHROMIUM = os.getenv("JANMITRA_TEST_CHROMIUM")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROMIUM, args=["--no-sandbox", "--disable-gpu"])
    context = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    external = []

    def local_only(route):
        if route.request.url.startswith(BASE):
            route.continue_()
        else:
            external.append(route.request.url)
            route.abort()

    context.route("**/*", local_only)
    page = context.new_page()
    errors = []
    page.on("pageerror", lambda err: errors.append(str(err)))
    page.goto(BASE, wait_until="domcontentloaded")
    directory = page.locator("#official-scheme-directory")
    assert directory.get_by_role("heading", name="Official government scheme directory").is_visible()
    assert directory.get_by_role("link", name="All states and union territories").get_attribute("href").endswith("/search/state/all-states")
    page.locator("#lang-card-ta").tap()
    assert page.evaluate("getComputedStyle(document.body).backgroundColor") == "rgb(247, 250, 248)"
    assert page.evaluate("Array.from(document.querySelectorAll('.language-card')).every(el=>{const r=el.getBoundingClientRect();return r.left>=0 && r.right<=innerWidth && r.width>=44})")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1")
    assert directory.get_by_role("heading", name="அதிகாரப்பூர்வ அரசு திட்டத் தேடல்").is_visible()
    education = directory.get_by_role("link", name="கல்வி")
    assert education.get_attribute("target") == "_blank"
    assert education.get_attribute("rel") == "noopener noreferrer"
    assert education.get_attribute("href") == "https://www.myscheme.gov.in/search/category/Education%20%26%20Learning"
    assert not any("myscheme.gov.in" in url for url in external)
    with page.expect_popup() as popup:
        education.tap()
    popup.value.close()
    assert any(url.endswith("/search/category/Education%20%26%20Learning") for url in external), external

    page.locator("#home-official-scheme > details > summary").tap()
    catalog = page.locator("#local-scheme-catalog")
    assert catalog.is_visible()
    assert catalog.locator('.scheme-catalog-group > h4').filter(has_text='புதுச்சேரி').count() == 1
    assert catalog.get_by_role("status").inner_text().strip().endswith('/ 174')
    catalog.locator('#catalog-grouping').select_option('category')
    assert catalog.locator('.scheme-catalog-group > h4').filter(has_text='கல்வி').count() == 1
    assert not catalog.locator('.scheme-catalog-group > h4').filter(has_text='புதுச்சேரி').count()
    catalog.locator('#catalog-state').select_option('puducherry')
    catalog.locator('#catalog-category').select_option('education')
    assert catalog.locator('.catalog-card').count() == 1
    assert 'மாற்றுத்திறனாளி' in catalog.locator('.catalog-card').inner_text()
    catalog.locator('.catalog-application-guide summary').tap()
    catalog.locator(".catalog-application-guide[open]").wait_for(state="visible", timeout=5000)
    assert catalog.locator('.catalog-application-guide ul li').first.is_visible()
    catalog.locator('#catalog-grouping').select_option('state')
    assert catalog.locator('.scheme-catalog-group > h4').filter(has_text='புதுச்சேரி').count() == 1
    catalog.locator("#catalog-state").select_option("tamil_nadu")
    catalog.locator("#catalog-category").select_option("education")
    assert catalog.locator(".catalog-card").get_by_role("link", name="வெற்றி மடிக்கணினித் திட்டம் (2026–27)", exact=True).count() == 1
    assert catalog.locator(".catalog-card").get_by_role("link", name="கலைஞர் மகளிர் உரிமைத் தொகை", exact=True).count() == 0
    catalog.get_by_role("searchbox").fill("தமிழ் புதல்வன்")
    assert catalog.locator(".catalog-card").get_by_role("link", name="தமிழ் புதல்வன்", exact=True).count() == 1
    assert catalog.locator(".catalog-card").count() == 1
    catalog.locator(".catalog-application-guide summary").tap()
    catalog.locator(".catalog-application-guide[open]").wait_for(state="visible", timeout=5000)
    assert catalog.locator(".catalog-application-guide ol li").first.is_visible()
    assert catalog.locator("#catalog-state").input_value() == "tamil_nadu"
    catalog.get_by_role("searchbox").fill("")
    catalog.locator("#catalog-state").select_option("odisha")
    catalog.locator("#catalog-category").select_option("agriculture")
    assert catalog.locator(".catalog-card").count() == 1
    assert "கிசான்" in catalog.locator(".catalog-card").inner_text()
    catalog.locator(".catalog-application-guide summary").tap()
    catalog.locator(".catalog-application-guide[open]").wait_for(state="visible", timeout=5000)
    assert "AgriStack" in catalog.locator(".catalog-application-guide ol").inner_text()
    assert "AgriStack" in catalog.locator(".catalog-application-guide ul").inner_text()
    catalog.locator("#catalog-state").select_option("tamil_nadu")
    catalog.locator("#catalog-category").select_option("education")
    catalog.get_by_role("searchbox").fill("State Scholarship for Students with Disabilities")
    assert catalog.locator(".catalog-card").count() == 1
    status = catalog.locator(".scheme-application-status").inner_text()
    assert "கடலூர்" in status and "31 ஜனவரி 2027" in status
    # New housing, fishery and worker guides are discoverable in Tamil without
    # allowing unrelated profiles to count as eligible.
    for category, query, witness in [
        ("housing", "இனிய இல்லம்", "மின் பட்டா"),
        ("finance", "fisherwomen savings", "ADF-202"),
        ("education", "worker higher education", "EE"),
        ("business", "ambedkar business", "AABCS"),
        ("agriculture", "mannin magal", "TAHDCO"),
        ("transport", "disability bus pass", "மாற்றுத்திறன்"),
        ("employment", "tnpsc coaching", "மாதிரித் தேர்வு"),
        ("social", "construction worker family pension", "CCC"),
        ("business", "free ironing box", "ஏழு ஆண்டு"),
        ("agriculture", "MIMIS", "MIMIS"),
        ("business", "tabcedco shg loan", "தரமதிப்பீடு"),
        ("education", "nallosai hostel", "UMIS"),
        ("education", "pm yasasvi pre matric tamil nadu", "பள்ளி"),
        ("education", "tribal overseas scholarship", "QS"),
        ("education", "tribal girls incentive", "ST"),
    ]:
        catalog.locator("#catalog-category").select_option(category)
        catalog.get_by_role("searchbox").fill(query)
        assert catalog.locator(".catalog-card").count() == 1, query
        print("Mobile catalog tap:", query, flush=True)
        catalog.locator(".catalog-application-guide summary").tap()
        catalog.locator(".catalog-application-guide[open]").wait_for(state="visible", timeout=5000)
        assert witness in catalog.locator(".catalog-application-guide").inner_text(), query
    catalog.locator("#catalog-state").select_option("central")
    catalog.locator("#catalog-category").select_option("employment")
    catalog.get_by_role("searchbox").fill("MGNREGA")
    assert catalog.locator(".catalog-card").count() == 1
    assert "125" in catalog.locator(".catalog-card").inner_text()
    catalog.locator(".catalog-application-guide summary").tap()
    assert "Form 6" in catalog.locator(".catalog-application-guide ol").inner_text()
    catalog.locator("#catalog-state").select_option("tamil_nadu")
    catalog.locator("#catalog-category").select_option("agriculture")
    catalog.get_by_role("searchbox").fill("Free Milch Cow")
    assert catalog.locator(".catalog-card").count() == 1
    assert "17 டிசம்பர் 2026" in catalog.locator(".scheme-application-status").inner_text()
    catalog.locator(".catalog-application-guide summary").tap()
    assert "2.5 ஏக்கர்" in catalog.locator(".catalog-application-guide ul").inner_text()
    page.locator("#start-btn").tap()
    page.locator("#manual-mode-btn").tap()
    page.locator("#input-name").fill("மாதிரி")
    page.locator("#input-age").fill("35")
    page.locator("#input-gender").select_option("female")
    page.locator("#input-occupation").select_option("farmer")
    page.locator("#input-state").select_option("Odisha")
    submit_wizard(page)
    page.locator("#eligible-title-page4").wait_for(timeout=12000)
    cards = page.locator("#eligible-cards-page4")
    matches = cards.locator(".scheme-card-name").all_text_contents()
    assert any("முதலமைச்சர் கிசான்" in name for name in matches), matches
    assert any("சுபத்ரா" in name for name in matches), matches
    assert not any("சக்தி இலவசப்" in name or "மகாலட்சுமி" in name for name in matches), matches
    assert not directory.is_visible()
    cards.get_by_role("button", name="விண்ணப்ப வழிகாட்டியைப் பாருங்கள்: சுபத்ரா மகளிர் நிதியுதவி (ஒடிசா)").tap()
    assert "சுபத்ரா" in page.locator("#page5-title").inner_text()
    page.locator("#guide-stage-nav button").nth(2).tap()
    assert "e-KYC" in page.locator("#guide-how-to-apply-content").inner_text()
    page.locator("#guide-stage-nav button").nth(1).tap()
    assert "DBT" in page.locator("#guide-doc-list").inner_text()
    assert page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1")
    assert not errors, errors
    browser.close()
    print("PASS: Tamil/English, mobile tap opens official category, no prefetch of myScheme, combined state/category/name filters")
