"""Verify the exact five official-source images, not generic JanMitra artwork, on mobile."""
import os
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional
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
    for query, file, source, website in [
        ('Vetri Laptop','vetri-laptop.webp','https://elcotlaptop.tn.gov.in/home','https://elcotlaptop.tn.gov.in/home'),
        ('Magalir Urimai','magalir-urimai.webp','https://ranipet.nic.in/kalaignar-magalir-urimai-thittam-kmut-2nd-phase-12-12-2025/','https://kmut.tn.gov.in/'),
        ('First Graduate','tn-first-graduate.webp','https://static.tneaonline.org/docs/11_FG_PMSS_2026.pdf?t=1781437580208#page=3','https://www.tneaonline.org/'),
        ('Thozhi','thozhi-hostel.webp','https://www.tnwwhcl.in/ta/gallery','https://www.tnwwhcl.in/'),
        ('Free Milch Cow','tn-free-milch-cow.webp','https://tnahschemes.tn.gov.in/','https://tnahschemes.tn.gov.in/')
    ]:
        catalog.get_by_role('searchbox').fill(query)
        img=catalog.locator(f'img[src$="{file}"]')
        img.scroll_into_view_if_needed()
        page.wait_for_function('(file)=>Array.from(document.images).some(i=>i.src.endsWith(file)&&i.naturalWidth>0)',arg=file)
        card=img.locator('xpath=ancestor::article')
        assert img.bounding_box()['y'] < card.locator('div > a').first.bounding_box()['y']
        assert card.locator('figure a').count() == 0
        link = card.locator('a.scheme-website-link')
        assert link.get_attribute('href') == website
        assert img.bounding_box()['y'] < link.bounding_box()['y'] < card.locator('div > a').first.bounding_box()['y']
        assert catalog.locator(f'.scheme-image-credits a[href="{source}"]').count() >= 1
        assert card.locator('.scheme-janmitra-figure').count() == 0
    page.locator('#home-official-scheme > details > summary').tap()
    page.locator('#start-btn').tap()
    assert page.evaluate('currentPage === 2 && scrollY === 0'), 'intake must start at the top without moving under the next tap'
    page.locator('#manual-mode-btn').tap()
    assert page.locator('#manual-mode-btn').get_attribute('aria-pressed') == 'true'
    page.locator('#input-name').fill('Test Citizen')
    page.locator('#input-age').fill('21')
    page.locator('#input-gender').select_option('female')
    page.locator('#input-occupation').select_option('student')
    page.locator('#input-state').select_option('Tamil Nadu')
    optional_step(page)
    assert page.locator('#student-extra-fields').is_visible()
    assert page.locator('#label-income').evaluate("el => getComputedStyle(el,'::after').content") == 'none'
    assert not page.locator('#input-name').evaluate('(el) => el.required')
    assert page.locator('#label-name').evaluate("el => getComputedStyle(el,'::after').content") == 'none'
    assert page.locator('#label-age').evaluate("el => getComputedStyle(el,'::after').content").strip('"') == '*'
    assert not page.locator('#farmer-extra-fields').is_visible()
    page.locator('#input-course').select_option('engineering')
    page.locator('#input-institution').select_option('government')
    page.locator('#input-year').select_option('2')
    page.locator('#input-firstgraduate').select_option('yes')
    page.locator('#input-govtschool').select_option('yes')
    assert page.locator('#input-counselling').is_visible()
    page.locator('#input-counselling').select_option('yes')
    page.locator('#input-siblingconcession').select_option('no')
    page.locator('#input-parentincome').select_option('yes')
    assert page.evaluate("parseFollowUpAnswer('counsellingAdmission','ஆமா',document.getElementById('input-counselling'))") == 'yes'
    assert page.evaluate("parseFollowUpAnswer('siblingConcession','இல்லை',document.getElementById('input-siblingconcession'))") == 'no'
    assert page.evaluate("parseFollowUpAnswer('parentIncomeBelow8L','हाँ',document.getElementById('input-parentincome'))") == 'yes'
    page.locator('#input-income').fill('150000')
    page.locator('#input-district').fill('Villupuram')
    page.locator('#input-residence').select_option('rural')
    submit_wizard(page)
    cards=page.locator('#eligible-cards-page4')
    cards.locator('article').first.wait_for(timeout=15000)
    assert cards.locator('.scheme-janmitra-figure').count() == 0
    for file, website in [('vetri-laptop.webp','https://elcotlaptop.tn.gov.in/home'),('tn-first-graduate.webp','https://www.tneaonline.org/'),('magalir-urimai.webp','https://kmut.tn.gov.in/')]:
        img=cards.locator(f'img[src$="{file}"]')
        img.scroll_into_view_if_needed()
        page.wait_for_function('(file)=>Array.from(document.images).some(i=>i.src.endsWith(file)&&i.naturalWidth>0)',arg=file)
        card=img.locator('xpath=ancestor::article')
        link=card.locator('a.scheme-website-link')
        assert link.get_attribute('href') == website
        assert card.locator('h3').bounding_box()['y'] < img.bounding_box()['y'] < link.bounding_box()['y']
        assert card.locator('figure a').count() == 0
        if file=='tn-first-graduate.webp':
            preview=card.locator('button.scheme-document-preview')
            assert preview.get_attribute('aria-expanded')=='false'
            assert img.bounding_box()['height']<=89
            preview.click()
            assert preview.get_attribute('aria-expanded')=='true'
            assert img.bounding_box()['height']>89
            assert page.evaluate('currentPage')==4
            preview.click()
            assert preview.get_attribute('aria-expanded')=='false'
        page.screenshot(path='/tmp/jan-five-'+file+'.png')
    assert page.evaluate('analysisResults.profile.annualFamilyIncome') == 150000
    assert page.evaluate('analysisResults.profile.district') == 'Villupuram'
    assert page.evaluate('analysisResults.profile.residence') == 'rural'
    assert page.evaluate('analysisResults.profile.courseType') == 'engineering'
    assert page.evaluate('analysisResults.profile.firstGraduate') == 'yes'
    assert page.evaluate('analysisResults.profile.counsellingAdmission') == 'yes'
    assert page.evaluate('analysisResults.profile.siblingConcession') == 'no'
    assert page.evaluate('analysisResults.profile.parentIncomeBelow8L') == 'yes'
    assert page.evaluate("checkEligibility(analysisResults.profile,VERIFIED_SCHEMES['tn-first-graduate'],'en').criterion_results.some(x=>x.field==='siblingConcession'&&x.status==='matched')")
    assert page.evaluate("checkEligibility({...analysisResults.profile,siblingConcession:'yes'},VERIFIED_SCHEMES['tn-first-graduate'],'en').status") == 'not_eligible'
    assert page.evaluate("checkEligibility({...analysisResults.profile,counsellingAdmission:'no'},VERIFIED_SCHEMES['tn-govt-school-75-fee-waiver'],'en').status") == 'not_eligible'

    assert page.evaluate('personalizedSchemes().some(x=>x.scheme.id === "tn-govt-school-75-fee-waiver")')
    assert not page.evaluate('personalizedSchemes().some(x=>x.scheme.id === "tn-aicte-tfw")')
    verify=page.locator('#scam-verify-btn').bounding_box()
    assert verify['x']+verify['width'] <= 391, verify
    assert not errors,errors
    browser.close()
    print('PASS: all five official-source assets decode above titles; three actual personalized photos displayed; income and residence reach analysis')
