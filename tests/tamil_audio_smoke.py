"""Mobile-layout real media playback with an empty device-voice inventory."""
import os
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
    assert not errors, errors
    print('PASS: actual bundled Tamil welcome, intake, manual, name and age audio decode and play with no installed Tamil voice; Stop cancels audio.')
    browser.close()
