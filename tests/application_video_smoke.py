"""Real source mappings and mobile guide routing; no external media fetched by tests."""
import os
from playwright.sync_api import sync_playwright
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional
from voice_smoke import setup, enter_intake

BASE=os.environ['JANMITRA_TEST_URL']
NSP='https://egrantz.kerala.gov.in/assets/video/nsp_video.mp4'
SOURCES={
    'kl-sthree-suraksha':'https://www.youtube.com/watch?v=PeaHBjklQGg',
    'od-cm-kisan':'https://www.youtube.com/watch?v=23OLHZ7yFtg',
    'employees-state-insurance':'https://www.youtube.com/watch?v=wMd-6DyUIaM',
    'tn-career-study-circle':'https://www.youtube.com/watch?v=OM-hMp2dzeA',
    'scholarship-nsp':NSP,
    'national-apprenticeship-nats':'https://www.youtube.com/watch?v=JgLfMePA31Q',
    'pm-viksit-bharat-rozgar':'https://www.youtube.com/watch?v=w0wP4Aiw3IA',
    'ayushman-bharat':'https://www.youtube.com/watch?v=Z0dY_dATErE',
    'e-shram-registration':'https://www.youtube.com/watch?v=a0fE5dlaJVM',
    'pmay':'https://www.youtube.com/watch?v=7tPaQyig528',
    'pm-surya-ghar':'https://www.youtube.com/watch?v=ybAm15bn6ok',
    'pm-employment-generation':'https://www.youtube.com/watch?v=7ngtHGNQvcM',
    'pm-vishwakarma':'https://www.youtube.com/watch?v=eDbqRJLA7yA',
    'national-apprenticeship-naps2':'https://www.youtube.com/watch?v=0dt82kfvbQ4',
}
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('JANMITRA_TEST_CHROMIUM'),args=['--no-sandbox','--disable-gpu'])
    for lang in ['en','ta','hi']:
        page=setup(browser)
        page.set_viewport_size({'width':390,'height':844})
        requests=[]
        page.on('request',lambda req: requests.append(req.url) if not req.url.startswith(BASE) else None)
        enter_intake(page,lang)
        page.locator('#manual-mode-btn').click()
        page.locator('#input-age').fill('21')
        for key,value in [('gender','female'),('occupation','student'),('state','Tamil Nadu')]:
            page.locator('#input-'+key).select_option(value)
        submit_wizard(page)
        page.locator('#eligible-title-page4').wait_for(timeout=20000)
        card=page.locator('#eligible-cards-page4 .personalized-scheme-card').filter(has=page.locator('img[src$="scholarship-nsp.jpg"]'))
        card.locator('.scheme-guide-button').click()
        page.locator('#guide-stage-nav button').nth(2).click()
        player=page.locator('#guide-how-to-apply-content .application-video-guide')
        player.wait_for()
        assert player.get_attribute('data-scheme-id')=='scholarship-nsp'
        assert player.locator('a.application-official-video').first.get_attribute('href')==NSP
        assert player.locator('iframe, video').count()==0 and not requests
        assert page.locator('#guide-how-to-apply-content .application-step-list li').count()>0
        assert page.evaluate("""() => {
            const p=document.querySelector('#guide-how-to-apply-content .application-video-guide');
            const a=document.querySelector('#guide-how-to-apply-content .scheme-website-link, #guide-how-to-apply-content .official-scheme-link');
            return Boolean(p.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_FOLLOWING) &&
                p.scrollWidth<=p.clientWidth+2 && document.documentElement.scrollWidth<=innerWidth+2;
        }""")
        if lang=='en':
            # External requests are blocked by setup() so the test certifies routing,
            # not network playback; live source metadata was checked separately.
            player.scroll_into_view_if_needed()
            player.screenshot(path='/tmp/jm-official-nsp-mobile.png')
        player.locator('.application-video-play').first.click()
        assert player.locator('video').get_attribute('src')==NSP
        assert player.locator('video').get_attribute('controls') is not None
        page.wait_for_function("!!document.querySelector('#guide-how-to-apply-content video')")
        # External network is intentionally blocked. The actual media error must
        # be explained, while a later media recovery event clears the stale warning.
        state=player.locator('.application-video-state').first
        page.wait_for_function("document.querySelector('#guide-how-to-apply-content video')?.error !== null",timeout=15000)
        state.wait_for(state='visible',timeout=15000)
        assert state.inner_text().strip()
        player.locator('video').evaluate("(video)=>video.dispatchEvent(new Event('loadedmetadata'))")
        assert state.inner_text()==""
        # Closing clears feedback; events from a discarded player cannot affect a new one.
        page.evaluate("window.oldJanmitraVideo=document.querySelector('#guide-how-to-apply-content video')")
        player.locator('.application-video-play').first.click()
        assert state.inner_text()==""
        player.locator('.application-video-play').first.click()
        unchanged=state.evaluate("(state)=>{const before=state.textContent;window.oldJanmitraVideo.dispatchEvent(new Event('error'));return before===state.textContent;}")
        assert unchanged

        assert player.locator('a.application-official-video').count()==1
        assert player.locator('video').count()==1
        page.locator('#guide-stage-nav button').nth(1).click()
        assert player.locator('iframe, video').count()==0
        assert page.evaluate('activeApplicationVideo===null')
        page.locator('#guide-stage-nav button').nth(2).click()
        player.locator('.application-video-play').first.click()
        page.locator('.guide-tab-disclosure summary').click()
        page.locator('#guide-scheme-selector button[aria-pressed=false]').first.click()
        assert page.evaluate('activeApplicationVideo===null')
        page.locator('#guide-stage-nav button').nth(2).click()
        assert page.locator('#guide-how-to-apply-content iframe,#guide-how-to-apply-content video').count()==0
        # Check all source registry entries against real scheme IDs, direct original
        # links, source type and localization; nothing generic gets a video player.
        assert page.evaluate("""(expected)=>{
            return Object.keys(OFFICIAL_APPLICATION_VIDEOS).length===Object.keys(expected).length &&
                Object.entries(expected).every(([id,url])=>{
                    const s=VERIFIED_SCHEMES[id], g=SCHEME_GUIDES[id], panel=makeApplicationVideo(s,g,currentLang);
                    return s && g && panel.dataset.schemeId===id && panel.querySelector('a.application-official-video').href===url &&
                        panel.querySelectorAll('iframe,video').length===0 &&
                        [...panel.querySelectorAll('a')].every(a=>a.rel.includes('noopener') && a.href.startsWith('https://'));
                });
        }""",{**SOURCES,"pm-vishwakarma":"https://www.youtube.com/watch?v="+{"en":"eDbqRJLA7yA","ta":"09ddl_78gOE","hi":"PAkbKoWP7EA"}[lang]})
        assert page.evaluate("""()=> {
            const n=makeApplicationVideo(VERIFIED_SCHEMES['national-apprenticeship-nats'],SCHEME_GUIDES['national-apprenticeship-nats'],currentLang);
            const urls=[...n.querySelectorAll('a.application-official-video')].map(a=>a.href);
            return urls.length===3 && urls[0].endsWith('JgLfMePA31Q') && urls[1].endsWith('5z8BXutpsSI') && urls[2].endsWith('rPSltNCGT1c') && n.querySelectorAll('iframe,video').length===0;
        }""")
        assert page.evaluate("""()=> {
            const panel=makeApplicationVideo(VERIFIED_SCHEMES['employees-state-insurance'],SCHEME_GUIDES['employees-state-insurance'],currentLang);
            const links=[...panel.querySelectorAll('a.application-official-video')].map(a=>a.href);
            return links.length===2 && links[0].endsWith('wMd-6DyUIaM') && links[1].endsWith('_uIllMaOqhA') && !panel.querySelector('iframe,video,.application-video-play');
        }""")
        assert page.evaluate("makeApplicationVideo(VERIFIED_SCHEMES['vetri-laptop'],SCHEME_GUIDES['vetri-laptop'],currentLang).className==='application-video-missing'")
        page.goto(BASE,wait_until='domcontentloaded')
        page.locator('#lang-card-'+lang).click()
        if lang=='ta':page.locator('#tamil-voice-tone').select_option('b')
        page.locator('#home-official-scheme > details > summary').click()
        catalog=page.locator('#local-scheme-catalog')
        catalog.get_by_role('searchbox').fill('National Scholarship Portal')
        card=catalog.locator('.catalog-card').filter(has=page.locator('.application-video-guide[data-scheme-id=scholarship-nsp]'))
        detail=card.locator('details.catalog-application-guide')
        detail.locator('summary').click()
        detail.wait_for(state='visible')
        page.wait_for_function("document.querySelector('.catalog-card details.catalog-application-guide[open]')")
        player=card.locator('.application-video-guide')
        assert player.locator('a.application-official-video').first.get_attribute('href')==NSP
        player.locator('.application-video-play').first.click()
        assert player.locator('video').get_attribute('src')==NSP
        detail.locator('summary').click()
        page.wait_for_function("activeApplicationVideo===null")
        assert player.locator('iframe,video').count()==0
        catalog.get_by_role('searchbox').fill('Pradhan Mantri Awas Yojana')
        housing=catalog.locator('.catalog-card').filter(has=page.locator('.application-video-guide[data-scheme-id=pmay]'))
        details=housing.locator('details.catalog-application-guide')
        details.locator('summary').click()
        videos=housing.locator('.application-video-guide')
        assert videos.locator('a.application-official-video').count()==3
        assert videos.locator('iframe').count()==0
        assert videos.locator('.official-video-entry h6').count()==3
        for i,video_id in enumerate(['7tPaQyig528','vGQynWezqoA','LtQjfjZCgrY']):
            assert videos.locator('a.application-official-video').nth(i).get_attribute('href')=='https://www.youtube.com/watch?v='+video_id
            videos.locator('.application-video-play').nth(i).click()
            assert videos.locator('iframe').count()==1
            assert videos.locator('iframe').get_attribute('src')=='https://www.youtube-nocookie.com/embed/'+video_id
        details.locator('summary').click()
        page.wait_for_function('activeApplicationVideo===null')
        assert videos.locator('iframe').count()==0
        catalog.get_by_role('searchbox').fill('PM Surya Ghar')
        solar=catalog.locator('.catalog-card').filter(has=page.locator('.application-video-guide[data-scheme-id=pm-surya-ghar]'))
        detail=solar.locator('details.catalog-application-guide')
        detail.locator('summary').click()
        panel=solar.locator('.application-video-guide')
        assert panel.locator('a.application-official-video').count()==3
        assert panel.locator('iframe').count()==0
        for i,vid in enumerate(['ybAm15bn6ok','V8s0QiYYncg','xAOc5eP1mkA']):
            assert panel.locator('a.application-official-video').nth(i).get_attribute('href')=='https://www.youtube.com/watch?v='+vid
            panel.locator('.application-video-play').nth(i).click()
            assert panel.locator('iframe').get_attribute('src')=='https://www.youtube-nocookie.com/embed/'+vid
        detail.locator('summary').click()
        page.wait_for_function('activeApplicationVideo===null')
        assert panel.locator('iframe').count()==0
        catalog.get_by_role('searchbox').fill('PM Vishwakarma')
        artisan=catalog.locator('.catalog-card').filter(has=page.locator('.application-video-guide[data-scheme-id=pm-vishwakarma]'))
        status=artisan.locator('.scheme-application-status').first
        assert status.is_visible() and '30' in status.inner_text()
        assert {'en':'fresh intake is not confirmed','ta':'புதிய பதிவு உறுதியாகவில்லை','hi':'नया पंजीकरण पुष्ट नहीं'}[lang] in status.inner_text()
        assert artisan.locator('a[href*="159998"]').count()>0
        detail=artisan.locator('details.catalog-application-guide')
        detail.locator('summary').click()
        panel=artisan.locator('.application-video-guide')
        assert panel.locator('a.application-official-video').count()==3
        preferred={"en":"eDbqRJLA7yA","ta":"09ddl_78gOE","hi":"PAkbKoWP7EA"}[lang]
        assert panel.locator('a.application-official-video').first.get_attribute('href')=='https://www.youtube.com/watch?v='+preferred
        assert panel.locator('iframe,video').count()==0
        assert set(panel.locator('a.application-official-video').evaluate_all("(links)=>links.map(l=>new URL(l.href).searchParams.get('v'))"))=={'eDbqRJLA7yA','09ddl_78gOE','PAkbKoWP7EA'}
        panel.locator('.application-video-play').first.click()
        assert panel.locator('iframe').get_attribute('src')=='https://www.youtube-nocookie.com/embed/'+preferred
        detail.locator('summary').click()
        page.wait_for_function('activeApplicationVideo===null')
        assert panel.locator('iframe').count()==0
        before=len(requests)
        catalog.get_by_role('searchbox').fill('Vetri Laptop')
        card=catalog.locator('.catalog-card').first
        card.locator('details.catalog-application-guide summary').click()
        assert card.locator('.application-video-missing').is_visible()
        assert card.locator('.application-video-guide,video,iframe').count()==0
        expected=page.evaluate("APPLICATION_VIDEO_COPY[currentLang].missing")
        assert card.locator('.application-video-missing').inner_text()==expected
        assert card.locator('.catalog-application-listen').is_visible()
        assert card.locator('.application-video-missing').evaluate("(p)=>Boolean(p.compareDocumentPosition(p.parentElement.querySelector('ol'))&Node.DOCUMENT_POSITION_FOLLOWING)")
        assert len(requests)==before
        card.locator('.catalog-application-listen').click()
        if lang=='ta':
            page.wait_for_function("currentAudio?.src.includes('/ta-b/official-video-unavailable.mp3') && currentAudio.currentTime>0.1 && !currentAudio.paused",timeout=15000)
        else:
            page.wait_for_function("testSpoken.some(x=>x.lang==="+repr('en-IN' if lang=='en' else 'hi-IN')+" && x.text.includes("+repr('An official video tutorial' if lang=='en' else 'आधिकारिक वीडियो ट्यूटोरियल')+"))")
        page.evaluate("stopSpeech()")
        card.locator('.scheme-specific-check-button').click()
        dlg=page.locator('#scheme-specific-check[open]')
        assert dlg.locator('.application-video-missing').inner_text()==expected
        assert dlg.locator('.scheme-check-application-listen').is_visible()
        dlg.locator('.scheme-check-close').click()
        # All 174 scheme records have a localized no-video message or a genuine
        # source registry; collection references are not direct media players.
        audited=page.evaluate("""()=>Object.values(VERIFIED_SCHEMES).map(s=>{const p=makeApplicationVideo(s,SCHEME_GUIDES[s.id],currentLang);const has=itemsHaveSchemeTutorial(s);const missing=p.classList.contains('application-video-missing')||!!p.querySelector('.application-video-missing');return {id:s.id,has,missing,media:p.querySelectorAll('video,iframe').length};})""")
        assert len(audited)==174 and sum(r['has'] for r in audited)==13 and sum(r['missing'] for r in audited)==161
        assert all(r['missing']==(not r['has']) and not r['media'] for r in audited)
        page.close()
        print(f'PASS {lang}: all 174 video/fallback routes, original NSP MP4 and official YouTube routing, localized notices, opt-in media and no fabricated tutorial')
    browser.close()
