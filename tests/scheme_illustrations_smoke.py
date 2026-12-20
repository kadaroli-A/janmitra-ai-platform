"""Exercise JanMitra illustrations on the home catalogue and personalized results."""
import json
import os
from urllib.parse import urlsplit

from playwright.sync_api import sync_playwright

BASE = os.getenv('JANMITRA_TEST_URL', 'http://127.0.0.1:5500/')
CHROMIUM = os.getenv('JANMITRA_TEST_CHROMIUM')
REAL_ART = os.getenv('JANMITRA_VERIFY_REAL_ART') == '1'
IDS = ('vetri-laptop', 'magalir-urimai', 'tn-first-graduate')
FIXTURES = {id: {'kind': 'janmitra', 'file': 'assets/scheme-images/fixture-' + id + '.svg'} for id in IDS}
FIXTURES['vetri-laptop'].update(source='https://elcotlaptop.tn.gov.in/home', credit='ELCOT')
# A local SVG that is not declared as JanMitra art must stay out of the UI.
FIXTURES['pudhumai-penn'] = {
    'file': 'assets/scheme-images/not-curated.svg',
    'source': 'https://example.gov.in/gallery',
    'credit': 'Fixture department',
}
SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="200"><rect width="600" height="200" fill="#594cbc"/></svg>'
TA_LABEL = 'JanMitra விளக்கப்படம் · அரசு புகைப்படம் அல்ல'

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=CHROMIUM, args=['--no-sandbox', '--disable-gpu'])
    context = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=1, is_mobile=True, has_touch=True)
    page = context.new_page()
    page.set_default_timeout(12000)
    errors = []
    page.on('pageerror', lambda error: errors.append(str(error)))

    def route_request(route):
        url = route.request.url
        name = urlsplit(url).path.rsplit('/', 1)[-1]
        if not url.startswith(BASE):
            route.abort()
        elif not REAL_ART and name == 'scheme-images.js':
            route.fulfill(content_type='application/javascript', body='const SCHEME_IMAGES = ' + json.dumps(FIXTURES) + ';')
        elif not REAL_ART and name in {'fixture-' + id + '.svg' for id in IDS}:
            route.fulfill(content_type='image/svg+xml', body=SVG)
        else:
            route.continue_()

    context.route('**/*', route_request)

    def assert_above(card, title):
        fig = card.locator('.scheme-janmitra-figure')
        fig.scroll_into_view_if_needed()
        fig.locator('img').evaluate('node => node.decode()')
        fig.locator('figcaption').wait_for(state='visible')
        assert fig.locator('figcaption').inner_text() == TA_LABEL
        assert fig.locator('figcaption a').count() == 0
        pic_box = fig.locator('img').bounding_box()
        title_box = title.bounding_box()
        assert pic_box['y'] + pic_box['height'] <= title_box['y'] + 1, (pic_box, title_box)

    page.goto(BASE, wait_until='domcontentloaded')
    page.locator('#lang-card-ta').tap()
    page.locator('#home-official-scheme > details > summary').tap()
    catalog = page.locator('#local-scheme-catalog')
    for query in ('Vetri Laptop', 'Magalir Urimai', 'First Graduate'):
        catalog.get_by_role('searchbox').fill(query)
        card = catalog.locator('.catalog-card').filter(has=page.locator('.scheme-janmitra-figure'))
        assert_above(card, card.locator('div > a').first)
    catalog.get_by_role('searchbox').fill('Vetri Laptop')
    assert catalog.locator('.scheme-official-banner-link').get_attribute('href') == 'https://elcotlaptop.tn.gov.in/home'

    page.locator('#home-official-scheme > details > summary').tap()
    page.locator('#start-btn').click()
    page.locator('#manual-mode-btn').click()
    page.locator('#input-name').fill('மாதிரி')
    page.locator('#input-age').fill('21')
    page.locator('#input-gender').select_option('female')
    page.locator('#input-occupation').select_option('student')
    page.locator('#input-state').select_option('Tamil Nadu')
    page.locator('#applicant-form button[type=submit]').tap()
    cards = page.locator('#eligible-cards-page4')
    for id in IDS:
        file_name = f'{id}-janmitra.svg' if REAL_ART else f'fixture-{id}.svg'
        card = cards.locator('article').filter(has=page.locator(f'img[src$="{file_name}"]'))
        assert_above(card, card.locator('.scheme-card-name'))
        if os.getenv('JANMITRA_DEBUG_CARD_RENDER'):
            card.screenshot(path=f'/tmp/jm-card-{id}.png', animations='disabled')
    assert cards.locator('img[src$="not-curated.svg"]').count() == 0
    assert cards.locator('.scheme-official-banner-link[href="https://elcotlaptop.tn.gov.in/home"]').get_attribute('href') == 'https://elcotlaptop.tn.gov.in/home'
    assert not errors, errors
    browser.close()
    print('PASS: three original SVGs above title in Tamil catalogue and results, truthful provenance, separate ELCOT link')
