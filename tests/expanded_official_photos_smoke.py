"""Each new official visual decodes in a mobile catalog, with real scheme links."""
import os, json
from pathlib import Path
from playwright.sync_api import sync_playwright
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional

BASE=os.getenv('JANMITRA_TEST_URL','http://127.0.0.1:5500/')
CHROMIUM=os.getenv('JANMITRA_TEST_CHROMIUM')
IDS=['tamil-pudhalvan','tn-aabcs','tn-free-bicycle','tn-makkalai-thedi-maruthuvam',
     'tn-kalaignar-kaivinai','tn-twees','national-apprenticeship-nats','od-subhadra',
     'pm-viksit-bharat-rozgar','tn-micro-irrigation','pm-matru-vandana',
     'vetri-magalir-goats','pm-kisan-maandhan']
AUDIT=json.loads((Path(__file__).resolve().parents[1]/'audits/official-photo-2026-12-31.json').read_text(encoding='utf-8'))
IDS += [r['id'] for r in AUDIT['rows'] if r['status']=='added']

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=CHROMIUM,args=['--no-sandbox','--disable-gpu'])
    ctx=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    external=[];errors=[]
    def route(request):
        if request.request.url.startswith(BASE):request.continue_()
        else:external.append(request.request.url);request.abort()
    ctx.route('**/*',route)
    page=ctx.new_page();page.on('pageerror',lambda e:errors.append(str(e)))
    page.goto(BASE,wait_until='domcontentloaded')
    page.locator('#lang-card-ta').tap()
    page.locator('#home-official-scheme > details > summary').tap()
    catalog=page.locator('#local-scheme-catalog')
    catalog.wait_for()
    entries=page.evaluate("(ids)=>ids.map(id=>({id, name:VERIFIED_SCHEMES[id].name.en, source:SCHEME_IMAGES[id].source, credit:SCHEME_IMAGES[id].credit, website:schemeWebsiteUrl(VERIFIED_SCHEMES[id])}))",IDS)
    for item in entries:
        catalog.get_by_role('searchbox').fill(item['name'])
        image=catalog.locator(f'img[src$="/{item["id"]}.webp"]')
        image.scroll_into_view_if_needed()
        page.wait_for_function("(id)=>Array.from(document.images).some(i=>i.src.endsWith('/'+id+'.webp')&&i.naturalWidth>0)",arg=item['id'])
        card=image.locator('xpath=ancestor::article')
        assert card.locator('.scheme-photo-credit').inner_text().endswith(item['credit'])
        assert image.get_attribute('alt')
        assert card.locator('figure a').count()==0
        assert card.locator('.scheme-website-link').get_attribute('href').startswith('https://')
        assert card.locator('.scheme-website-link').get_attribute('href')==item['website']
        assert image.evaluate("(img)=>getComputedStyle(img).objectFit")=='contain'
        assert card.evaluate("(card)=>Boolean(card.querySelector('figure').compareDocumentPosition(card.querySelector('a.scheme-website-link'))&Node.DOCUMENT_POSITION_FOLLOWING)")
        assert catalog.locator('.scheme-image-credits a').filter(has_text=item['credit']).count()>=1
        if item['id']=='tamil-pudhalvan':
            card.screenshot(path='/tmp/jm-new-official-photo-mobile.png')
        print('PASS official image:',item['id'])
    assert not external,external
    assert not errors,errors
    # Personalized Tamil male student, actual result photo above title.
    page.goto(BASE,wait_until='domcontentloaded')
    page.locator('#lang-card-ta').tap()
    page.locator('#start-btn').tap()
    page.locator('#manual-mode-btn').click()
    page.locator('#input-age').fill('21')
    page.locator('#input-gender').select_option('male')
    page.locator('#input-occupation').select_option('student')
    page.locator('#input-state').select_option('Tamil Nadu')
    optional_step(page)
    page.locator('#input-govtschool').select_option('yes')
    submit_wizard(page)
    page.locator('#eligible-title-page4').wait_for(timeout=20000)
    image=page.locator('#eligible-cards-page4 img[src$="/tamil-pudhalvan.webp"]')
    image.scroll_into_view_if_needed()
    page.wait_for_function("Array.from(document.images).some(i=>i.src.endsWith('/tamil-pudhalvan.webp')&&i.naturalWidth>0)")
    c=image.locator('xpath=ancestor::article')
    assert c.locator('.scheme-card-name').bounding_box()['y']<image.bounding_box()['y']
    assert c.locator('.scheme-photo-credit').inner_text().endswith('Nagapattinam District Administration, Government of Tamil Nadu')
    assert c.locator('a.scheme-website-link').count()==1
    print('PASS Tamil Pudhalvan personalized official image')
    browser.close()
