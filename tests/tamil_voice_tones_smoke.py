"""Optional Tamil prompt selection uses actual local audio, no installed voice."""
import os
from playwright.sync_api import sync_playwright
BASE=os.getenv('JANMITRA_TEST_URL','http://127.0.0.1:5500/')
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('JANMITRA_TEST_CHROMIUM'),args=['--no-sandbox','--disable-gpu','--mute-audio'])
    page=browser.new_page(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
    page.add_init_script("Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],cancel:()=>{},speak:()=>{throw Error('Unexpected native voice')}}})")
    page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(BASE) else route.abort())
    page.goto(BASE,wait_until='domcontentloaded')
    assert not page.locator('#tamil-voice-choice').is_visible()
    page.locator('#lang-card-ta').tap()
    assert page.locator('#tamil-voice-choice').is_visible()
    assert page.locator('#tamil-voice-tone').input_value()=='original'
    page.wait_for_function("currentAudio?.src.includes('/ta/welcome.mp3') && currentAudio.currentTime>0.15",timeout=15000)
    for tone in ('a','b'):
        page.locator('#tamil-voice-tone').select_option(tone)
        assert page.evaluate('currentAudio === null')
        page.locator('#tamil-voice-preview').tap()
        page.wait_for_function("(tone)=>currentAudio?.src.includes('/ta-'+tone+'/welcome.mp3') && currentAudio.currentTime>0.15 && !currentAudio.paused",arg=tone,timeout=15000)
        assert page.evaluate('currentAudio.duration')>2
        page.locator('#speech-stop').tap()
        assert page.evaluate('currentAudio === null')
    page.reload(wait_until='domcontentloaded')
    page.locator('#lang-card-ta').tap()
    assert page.locator('#tamil-voice-tone').input_value()=='b'
    page.wait_for_function("currentAudio?.src.includes('/ta-b/welcome.mp3') && currentAudio.currentTime>0.15",timeout=15000)
    page.locator('#speech-stop').tap()
    # Failed alternate clip loads the original before trying a device voice.
    page.route('**/assets/audio/ta-a/welcome.mp3*',lambda route:route.abort())
    page.locator('#tamil-voice-tone').select_option('a')
    page.locator('#tamil-voice-preview').tap()
    page.wait_for_function("currentAudio?.src.includes('/ta/welcome.mp3') && currentAudio.currentTime>0.15",timeout=15000)
    page.locator('#speech-stop').tap()
    page.locator('#lang-card-en').tap()
    assert not page.locator('#tamil-voice-choice').is_visible()
    browser.close()
print('PASS: original default, A/B real audio, reload preference, Stop, fallback, language isolation')
