"""Mobile-layout real media playback with an empty device-voice inventory."""
import os
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional
from playwright.sync_api import sync_playwright

BASE = os.getenv('JANMITRA_TEST_URL','http://127.0.0.1:5500/')

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv('JANMITRA_TEST_CHROMIUM'), args=['--no-sandbox','--disable-gpu','--mute-audio'])
    page = browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    page.add_init_script("""Object.defineProperty(window, 'speechSynthesis', {value: {getVoices: () => [], cancel: () => {}, speak: () => {throw Error('Unexpected native speech');}}});""")
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(BASE) else route.abort())
    page.goto(BASE,wait_until='domcontentloaded')
    page.locator('#lang-card-ta').tap()
    page.wait_for_function("currentAudio?.src.includes('/welcome.mp3') && currentAudio.currentTime > 0.15 && !currentAudio.paused",timeout=15000)
    assert page.evaluate('currentAudio.duration') > 2
    assert page.locator('#speech-status').inner_text() == 'வாசிக்கிறது…'
    page.locator('#start-btn').tap()
    page.wait_for_function("currentAudio?.currentTime > 0.1 && !currentAudio.paused",timeout=15000)
    page.locator('#manual-mode-btn').tap()
    page.wait_for_function("currentAudio?.src.includes('/manual.mp3') && currentAudio.currentTime > 0.1",timeout=15000)
    page.locator('#input-name').tap()
    page.wait_for_function("currentAudio?.src.includes('/name.mp3') && currentAudio.currentTime > 0.1",timeout=15000)
    page.locator('#input-age').tap()
    page.wait_for_function("currentAudio?.src.includes('/age.mp3') && currentAudio.currentTime > 0.1",timeout=15000)
    page.locator('#speech-stop').tap()
    assert page.evaluate('currentAudio === null')
    page.locator("#input-name").fill("மாதிரி")
    page.locator("#input-age").fill("21")
    page.locator("#input-gender").select_option("female")
    page.locator("#input-occupation").select_option("student")
    page.locator("#input-state").select_option("Tamil Nadu")
    # New student questions must play real bundled Tamil audio with no native voice.
    for field,clip in [('counselling','counselling'),('siblingconcession','siblingconcession'),('parentincome','parentincome'),('govtschool','schoolhistory')]:
        page.evaluate("(field)=>triggerVoiceInstruction('label-'+field,'ta')",field)
        page.wait_for_function("(clip)=>currentAudio?.src.includes('/followup-'+clip+'.mp3') && currentAudio.currentTime > 0.15 && !currentAudio.paused",arg=clip,timeout=15000)
        assert page.evaluate('currentAudio.duration') > 3
        page.locator('#speech-stop').tap()
    print('PASS: four school/admission/parent-income/sibling questions use real Tamil audio')
    # Every added role-specific question has a real, locally bundled Tamil clip.
    for field in ['informalworker','monthly15k','taxpayer','tnstateemployee','tnstatepensioner','esiinsured','firstepfjob','epfwage','epfsixmonths','newenterprise','tradereligible','hasbankaccount','insuranceaccount','boardmembership','boardspectacles','parentboardeducation']:
        page.evaluate("(field)=>triggerVoiceInstruction('label-'+field,'ta')",field)
        page.wait_for_function("(clip)=>currentAudio?.src.includes('/followup-'+clip+'.mp3') && currentAudio.currentTime > 0.15 && !currentAudio.paused",arg=field,timeout=15000)
        assert page.evaluate('currentAudio.duration') > 1
        page.locator('#speech-stop').tap()
    print('PASS: 16 role-specific Tamil questions play without native voices')
    submit_wizard(page)
    page.locator("#eligible-title-page4").wait_for(timeout=15000)
    page.locator("#eligible-cards-page4").get_by_role("button", name="விண்ணப்ப வழிகாட்டியைப் பாருங்கள்: வெற்றி மடிக்கணினித் திட்டம் (2026–27)").tap()
    page.locator("#guide-eligibility .eligibility-listen").tap()
    page.wait_for_function("currentAudio?.src.includes('/eligibility-verify.mp3') && currentAudio.currentTime > 0.15",timeout=15000)
    page.locator("#guide-stage-nav button").nth(2).tap()
    assert page.evaluate('currentAudio === null')
    page.locator("#guide-how-to-apply-content .application-step-listen").first.tap()
    page.wait_for_function("currentAudio?.src.includes('/guide-vetri-laptop-1.mp3') && currentAudio.currentTime > 0.15 && !currentAudio.paused",timeout=15000)
    page.locator("#speech-stop").tap()
    assert page.evaluate('currentAudio === null')
    page.locator("#guide-stage-nav button").nth(1).tap()
    page.locator("#guide-doc-list .document-item-listen").first.tap()
    page.wait_for_function("currentAudio?.src.includes('/docs-vetri-laptop-1.mp3') && currentAudio.currentTime > 0.15",timeout=15000)
    assert not page.locator("#guide-doc-list input[type=checkbox]").first.is_checked()
    page.locator("#speech-stop").tap()
    page.locator("#guide-doc-list .document-listen-all").tap()
    page.wait_for_function("currentAudio?.src.includes('/docs-vetri-laptop-1.mp3') && currentAudio.currentTime > 0.15",timeout=15000)
    page.locator("#speech-stop").tap()
    page.locator("#guide-stage-nav button").nth(2).tap()
    page.locator("#guide-how-to-apply-content .application-listen-all").tap()
    page.wait_for_function("currentAudio?.src.includes('/guide-vetri-laptop-1.mp3') && currentAudio.currentTime > 0.15",timeout=15000)
    page.locator("#speech-stop").tap()
    # Test sequential progression and interruption with actual bundled media.
    page.evaluate("speakGuideSequence(SCHEME_GUIDES['tn-first-graduate'].apply.ta, 'ta')")
    page.wait_for_function("currentAudio?.src.includes('/guide-tn-first-graduate-1.mp3') && currentAudio.currentTime > 0.15",timeout=15000)
    page.evaluate("currentAudio.currentTime = currentAudio.duration - 0.1")
    page.wait_for_function("currentAudio?.src.includes('/guide-tn-first-graduate-2.mp3') && currentAudio.currentTime > 0.15",timeout=15000)
    page.locator("#speech-stop").tap()
    assert page.evaluate('currentAudio === null')
    page.screenshot(path="/tmp/jan-guide-mobile.png",full_page=True)
    assert not errors, errors
    # Simulate recognition results while testing actual Tamil audio without native voices.
    page.goto(BASE,wait_until='domcontentloaded')
    page.evaluate("""() => { window.captureCount = 0;
    window.SpeechRecognition = class {
        start() { window.captureCount++; setTimeout(() => this.onresult?.({results:[[{transcript:'புரியவில்லை'}]]}),20); }
        abort() {}
    }; }""")
    page.locator('#lang-card-ta').tap()
    page.locator('#start-btn').tap()
    page.evaluate("processVoiceTranscript('என் பெயர் ரவி, ஆண், மாணவர், தமிழ்நாடு')")
    page.wait_for_function("currentAudio?.src.includes('/age.mp3') && currentAudio.currentTime > 0.15",timeout=15000)
    page.evaluate("currentAudio.currentTime = currentAudio.duration - 0.1")
    page.wait_for_function("currentAudio?.src.includes('/field-retry.mp3') && currentAudio.currentTime > 0.15",timeout=15000)
    page.evaluate("currentAudio.currentTime = currentAudio.duration - 0.1")
    page.wait_for_function("currentAudio?.src.includes('/age.mp3') && currentAudio.currentTime > 0.15",timeout=15000)
    assert page.locator('#input-age').input_value() == ''
    assert page.locator('#input-occupation').input_value() == 'student'
    assert page.evaluate('window.captureCount') == 1
    page.locator('#speech-stop').tap()
    assert not errors, errors
    print('PASS: actual Tamil prompts, document audio and sequential application steps play without installed voice; Stop cancels.')
    browser.close()
