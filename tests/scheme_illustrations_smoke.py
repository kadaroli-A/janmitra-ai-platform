"""The owner rejected substitute illustrations. Verify truthful official links on mobile."""
import os
from playwright.sync_api import sync_playwright

BASE = os.getenv('JANMITRA_TEST_URL', 'http://127.0.0.1:5500/')
CHROMIUM = os.getenv('JANMITRA_TEST_CHROMIUM')
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROMIUM, args=['--no-sandbox', '--disable-gpu'])
    context = browser.new_context(viewport={'width':390,'height':844}, is_mobile=True, has_touch=True)
    context.route('**/*',lambda route:route.continue_() if route.request.url.startswith(BASE) else route.abort())
    page = context.new_page()
    errors = []
    page.on('pageerror',lambda err:errors.append(str(err)))
    page.goto(BASE,wait_until='domcontentloaded')
    page.locator('#lang-card-ta').tap()
    page.locator('#home-official-scheme > details > summary').tap()
    catalog = page.locator('#local-scheme-catalog')
    for query, source in [
        ('Vetri Laptop','https://elcotlaptop.tn.gov.in/home'),
        ('Magalir Urimai','https://kmut.tn.gov.in/'),
        ('First Graduate','https://www.dte.tn.gov.in/schemes-engineering-students')
    ]:
        catalog.get_by_role('searchbox').fill(query)
        assert catalog.locator('.scheme-janmitra-figure').count() == 0
        assert catalog.locator(f'a.scheme-official-banner-link[href="{source}"]').count() >= 1
    page.locator('#home-official-scheme > details > summary').tap()
    page.locator('#start-btn').tap()
    page.locator('#manual-mode-btn').tap()
    page.locator('#input-name').fill('Test Citizen')
    page.locator('#input-age').fill('21')
    page.locator('#input-gender').select_option('female')
    page.locator('#input-occupation').select_option('student')
    assert page.locator('#student-extra-fields').is_visible()
    assert page.locator('#label-income').evaluate("el => getComputedStyle(el,'::after').content") == 'none'
    assert page.locator('#label-name').evaluate("el => getComputedStyle(el,'::after').content").strip('"') == '*'
    assert not page.locator('#farmer-extra-fields').is_visible()
    page.locator('#input-course').select_option('engineering')
    page.locator('#input-institution').select_option('government')
    page.locator('#input-year').select_option('2')
    page.locator('#input-firstgraduate').select_option('yes')
    page.locator('#input-govtschool').select_option('yes')
    page.locator('#input-state').select_option('Tamil Nadu')
    page.locator('#input-income').fill('150000')
    page.locator('#input-district').fill('Villupuram')
    page.locator('#input-residence').select_option('rural')
    page.locator('#applicant-form button[type=submit]').tap()
    cards=page.locator('#eligible-cards-page4')
    cards.locator('article').first.wait_for(timeout=15000)
    assert cards.locator('.scheme-janmitra-figure').count() == 0
    assert cards.locator('a.scheme-official-banner-link[href="https://elcotlaptop.tn.gov.in/home"]').count() == 1
    assert page.evaluate('analysisResults.profile.annualFamilyIncome') == 150000
    assert page.evaluate('analysisResults.profile.district') == 'Villupuram'
    assert page.evaluate('analysisResults.profile.residence') == 'rural'
    assert page.evaluate('analysisResults.profile.courseType') == 'engineering'
    assert page.evaluate('analysisResults.profile.firstGraduate') == 'yes'
    assert page.evaluate('personalizedSchemes().some(x=>x.scheme.id === "tn-govt-school-75-fee-waiver")')
    assert not page.evaluate('personalizedSchemes().some(x=>x.scheme.id === "tn-aicte-tfw")')
    verify=page.locator('#scam-verify-btn').bounding_box()
    assert verify['x']+verify['width'] <= 391, verify
    assert not errors,errors
    browser.close()
    print('PASS: no substitute illustration, official links, optional income and residence reach analysis')
