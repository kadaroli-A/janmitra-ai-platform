"""Verify actual Tamil Nadu official pictures decode and preserve credited visuals."""
import os
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional
from playwright.sync_api import sync_playwright
BASE=os.getenv('JANMITRA_TEST_URL','http://127.0.0.1:5500/')
CHROMIUM=os.getenv('JANMITRA_TEST_CHROMIUM')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=CHROMIUM,args=['--no-sandbox','--disable-gpu'])
    ctx=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    ctx.route('**/*', lambda route: route.continue_() if route.request.url.startswith(BASE) else route.abort())
    page=ctx.new_page()
    page.goto(BASE,wait_until='domcontentloaded')
    page.locator('#lang-card-ta').tap()
    page.locator('#home-official-scheme > details > summary').tap()
    catalog=page.locator('#local-scheme-catalog')
    for query,filename in [('Pudhumai Penn','pudhumai-penn.jpg'),('Girl Child Protection','tn-girl-child-protection.jpg'),('National Scholarship Portal','scholarship-nsp.jpg')]:
        catalog.get_by_role('searchbox').fill(query)
        img=catalog.locator(f'img[src$="{filename}"]')
        img.scroll_into_view_if_needed()
        page.wait_for_function("(file) => Array.from(document.images).some(i=>i.src.endsWith(file)&&i.naturalWidth>0)",arg=filename)
        card=img.locator('xpath=ancestor::*[contains(@class,"catalog-card")]')
        assert img.bounding_box()['y'] < card.locator('div > a').first.bounding_box()['y']
        assert card.locator('figure a').count() == 0
        assert card.locator('a.scheme-website-link').get_attribute('href').startswith('https://')
        assert catalog.locator('.scheme-image-credits').count() == 1
    page.goto(BASE, wait_until='domcontentloaded')
    page.locator('#lang-card-ta').tap()
    page.locator('#start-btn').tap()
    page.locator('#manual-mode-btn').click()
    page.locator('#manual-mode-container').wait_for()
    page.locator('#input-name').fill('Test Citizen')
    page.locator('#input-age').fill('21')
    page.locator('#input-gender').select_option('female')
    page.locator('#input-occupation').select_option('student')
    page.locator('#input-state').select_option('Tamil Nadu')
    optional_step(page)
    page.locator('#input-govtschool').select_option('yes')
    submit_wizard(page)
    img=page.locator('#eligible-cards-page4 img[src$="pudhumai-penn.jpg"]')
    img.scroll_into_view_if_needed()
    page.wait_for_function("Array.from(document.images).some(i=>i.src.endsWith('pudhumai-penn.jpg')&&i.naturalWidth>0)")
    card=img.locator('xpath=ancestor::article')
    assert card.locator("h3").bounding_box()['y'] < img.bounding_box()['y']
    assert img.locator('xpath=parent::figure').evaluate("f=>f.previousElementSibling.matches('.scheme-card-name') && (f.nextElementSibling.matches('.scheme-website-link') ? f.nextElementSibling.nextElementSibling.matches('.scheme-result-status') : f.nextElementSibling.matches('.scheme-result-status'))")
    assert img.bounding_box()['y'] + img.bounding_box()['height'] <= card.locator('.scheme-result-status').bounding_box()['y']
    link=card.locator('a.scheme-website-link')
    assert link.evaluate("a=>a.previousElementSibling.matches('.scheme-official-figure') && a.nextElementSibling.matches('.scheme-result-status')")
    assert link.get_attribute('href').startswith('https://')
    assert link.get_attribute('target')=='_blank'
    assert card.locator('.scheme-photo-credit').bounding_box()['y'] < link.bounding_box()['y'] < card.locator('.scheme-result-status').bounding_box()['y']
    nsp=page.locator('#eligible-cards-page4 img[src$="scholarship-nsp.jpg"]')
    nsp.scroll_into_view_if_needed()
    page.wait_for_function("Array.from(document.images).some(i=>i.src.endsWith('scholarship-nsp.jpg')&&i.naturalWidth>0)")
    assert nsp.locator('xpath=ancestor::article').locator('h3').bounding_box()['y'] < nsp.bounding_box()['y']
    page.screenshot(path='/tmp/jan-nsp-result.png')
    browser.close()
    print('PASS: 3 official image files decode; image above catalog titles and directly below personalized titles')
