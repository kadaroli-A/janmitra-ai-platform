"""Actual video playback, localized verified captions, navigation and mobile layout."""
import os
from playwright.sync_api import sync_playwright
from voice_smoke import setup, enter_intake

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('JANMITRA_TEST_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
    for lang in ['en','ta','hi']:
        page = setup(browser)
        page.set_viewport_size({'width':390,'height':844})
        loads=[]
        page.on('request',lambda req:loads.append(req.url) if req.url.endswith('/assets/video/application-walkthrough.mp4') else None)
        enter_intake(page,lang)
        page.locator('#manual-mode-btn').click()
        page.locator('#input-age').fill('21')
        for key,value in [('gender','female'),('occupation','student'),('state','Tamil Nadu')]:
            page.locator('#input-'+key).select_option(value)
        page.locator('#form-submit-btn').click()
        page.locator('#eligible-title-page4').wait_for(timeout=20000)
        # Open Vetri laptop via existing personalized result card.
        card=page.locator('#eligible-cards-page4 .personalized-scheme-card').filter(has_text={'en':'Vetri','ta':'வெற்றி மடிக்கணினி','hi':'वेट्री'}[lang])
        # Scheme selection by the real generated card identifier or label.
        if not card.count():
            card=page.locator('#eligible-cards-page4 .personalized-scheme-card').filter(has_text={'en':'Laptop','ta':'மடிக்கணினி','hi':'लैपटॉप'}[lang])
        card.first.locator('.scheme-guide-button').click()
        page.locator('#guide-stage-nav button').nth(2).click()
        player=page.locator('#guide-how-to-apply-content .application-video-guide')
        player.wait_for()
        assert player.get_attribute('data-scheme-id') == 'vetri-laptop'
        assert player.locator('.application-video-caption').inner_text() == page.locator('#guide-how-to-apply-content .application-step-list li p').first.inner_text()
        assert player.locator('video').get_attribute('src') is None and not loads
        assert page.evaluate("""() => {
            const p=document.querySelector('#guide-how-to-apply-content .application-video-guide');
            const a=document.querySelector('#guide-how-to-apply-content .scheme-website-link, #guide-how-to-apply-content .official-scheme-link');
            return Boolean(p.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_FOLLOWING) &&
                p.scrollWidth<=p.clientWidth+2 && document.documentElement.scrollWidth<=innerWidth+2;
        }""")
        assert player.get_attribute('data-step-count') == '1'
        assert player.locator('.application-video-next').is_disabled()
        player.locator('.application-video-play').click()
        page.wait_for_function("""() => {
            let v=document.querySelector('#guide-how-to-apply-content video'); return v && !v.paused && v.currentTime>0.15;
        }""",timeout=15000)
        assert loads
        player.locator('.application-video-play').click()
        assert player.locator('video').evaluate('(v)=>v.paused')
        player.locator('.application-video-play').click()
        page.wait_for_function("!document.querySelector('#guide-how-to-apply-content video').paused")
        page.evaluate("window.oldGuideVideo=document.querySelector('#guide-how-to-apply-content video')")
        page.locator('#guide-stage-nav button').nth(1).click()
        assert page.evaluate("oldGuideVideo.paused && activeApplicationVideo===null")
        page.locator('#guide-stage-nav button').nth(2).click()
        player.locator('.application-video-play').click()
        page.wait_for_function("!document.querySelector('#guide-how-to-apply-content video').paused")
        page.locator('#guide-scheme-selector button[aria-pressed=false]').first.click()
        assert page.evaluate("oldGuideVideo.paused && activeApplicationVideo===null")
        page.locator('#guide-stage-nav button').nth(2).click()
        replacement=page.locator('#guide-how-to-apply-content .application-video-guide')
        assert replacement.get_attribute('data-scheme-id')!='vetri-laptop'
        assert replacement.get_attribute('data-active-step')=='1'
        assert replacement.locator('video').get_attribute('src') is None
        assert replacement.locator('.application-video-caption').inner_text() == page.locator('#guide-how-to-apply-content .application-step-list li p').first.inner_text()
        # The directory uses the same player for multi-step source guides.
        page.goto(os.environ['JANMITRA_TEST_URL'],wait_until='domcontentloaded')
        page.locator('#lang-card-'+lang).click()
        page.locator('#home-official-scheme > details > summary').click()
        catalog=page.locator('#local-scheme-catalog')
        catalog.locator('#catalog-state').select_option('tamil_nadu')
        catalog.get_by_role('searchbox').fill('UYEGP')
        card=catalog.locator('.catalog-card').filter(has=page.locator('.application-video-guide[data-scheme-id=tn-uyegp]'))
        card.locator('details.catalog-application-guide summary').click()
        multi=card.locator('.application-video-guide')
        assert multi.get_attribute('data-step-count') == '3'
        multi.locator('.application-video-next').click()
        assert multi.get_attribute('data-active-step')=='2'
        assert multi.locator('.application-video-caption').inner_text()==card.locator('details.catalog-application-guide ol li').nth(1).inner_text()
        multi.locator('.application-video-previous').click()
        assert multi.get_attribute('data-active-step')=='1'
        multi.locator('.application-video-play').click()
        page.wait_for_function("!document.querySelector('.application-video-guide[data-scheme-id=tn-uyegp] video').paused")
        if lang=='ta':
            multi.scroll_into_view_if_needed()
            multi.screenshot(path='/tmp/jm-application-video-mobile.png')
        card.locator('details.catalog-application-guide summary').click()
        page.wait_for_function("activeApplicationVideo===null")
        page.close()
        print(f'PASS {lang}: actual inline video, verified captions, no preload, controls, correct link order, navigation stops playback')
    browser.close()
