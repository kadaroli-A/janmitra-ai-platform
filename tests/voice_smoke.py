"""Exercise the app's voice UI with synthetic browser events, not a real microphone."""

import os
from playwright.sync_api import sync_playwright

BASE = os.getenv("JANMITRA_TEST_URL", "http://127.0.0.1:5500/")
BOOT = """
Object.defineProperty(window, 'speechSynthesis', {value: {
    getVoices: () => window.testVoices,
    speak: utterance => window.testSpoken.push({lang:utterance.lang, voice:utterance.voice?.lang}),
    cancel: () => {},
}});
window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
window.testVoices = [
    {lang:'en-IN',name:'English'}, {lang:'ta-IN',name:'Tamil'}, {lang:'hi-IN',name:'Hindi'}
];
window.testSpoken = [];
window.testCapture = [];
window.testVoiceResult = {};
window.SpeechRecognition = class {
    start() {
        window.testCapture.push(this.lang);
        const scheduled = window.testVoiceResult;
        this.timer = setTimeout(() => {
            if (scheduled.error) this.onerror?.({error:scheduled.error});
            else if (scheduled.text) this.onresult?.({resultIndex:0,results:[[{transcript:scheduled.text}]]});
            this.onend?.();
        }, scheduled.delay || 5);
    }
    abort() { clearTimeout(this.timer); this.onerror?.({error:'aborted'}); }
};
"""


def setup(browser, extra=""):
    page = browser.new_page()
    page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(BASE) else route.abort())
    page.add_init_script(BOOT + extra)
    page.goto(BASE, wait_until="domcontentloaded")
    return page


def enter_intake(page, lang):
    page.locator("#lang-card-" + lang).click()
    page.locator("#start-btn").click()


def result(page, **response):
    page.evaluate("reply => { window.testVoiceResult = reply; }", response)


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            executable_path=os.getenv("JANMITRA_TEST_CHROMIUM"), args=["--no-sandbox", "--disable-gpu"]
        )

        page = setup(browser)
        page_errors = []
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        enter_intake(page, "ta")
        result(page, text="என் பெயர் ரவி, வயது ௨௧, ஆண், மாணவர், தமிழ் நாடு")
        page.locator("#voice-mic-big").wait_for(state="visible")
        page.locator("#voice-mic-big").press("Enter")
        page.locator("#confirm-detected-btn").wait_for()
        assert page.locator("#input-name").input_value() == "ரவி"
        assert page.locator("#input-age").input_value() == "21"
        assert page.locator("#input-state").input_value() == "Tamil Nadu"
        assert page.evaluate("window.testCapture.at(-1)") == "ta-IN"
        assert page.evaluate("window.testSpoken.some(x => x.voice === 'ta-IN' && x.lang === 'ta-IN')")
        page.locator("#input-age").fill("19")
        page.locator("#confirm-detected-btn").click()
        page.locator("#eligible-title-page4").wait_for()
        assert page.evaluate("analysisResults.profile.age") == 19
        print("PASS: Tamil voice transcript populates form, preserves edits, and selects Tamil speech")

        page.locator("#chatbot-fab").click()
        result(page, text="PM-KISAN")
        page.locator("#chatbot-mic").click()
        page.wait_for_function("document.querySelector('#chatbot-input').value === 'PM-KISAN'")
        assert not page.locator(".chatbot-msg-user").count()
        page.locator("#chatbot-send").click()
        page.locator(".chatbot-msg-bot").last.get_by_text("அதிகாரப்பூர்வ தளம்", exact=False).wait_for()
        assert not page_errors, page_errors
        page.close()
        print("PASS: chatbot voice drafts a question; only Send runs the local answer")

        page = setup(browser)
        enter_intake(page, "hi")
        result(page, error="not-allowed")
        page.locator("#voice-mic-big").wait_for(state="visible")
        page.locator("#voice-mic-big").press("Enter")
        page.locator("#manual-mode-container").wait_for()
        assert "अनुमति" in page.locator("#voice-notice").inner_text()
        assert not page.locator("#voice-listening-indicator").is_visible()
        assert page.evaluate("window.testCapture.at(-1)") == "hi-IN"
        page.close()
        print("PASS: Hindi permission denial clears the microphone UI and opens manual entry")

        page = setup(browser, "window.testVoices = [{lang:'en-IN', name:'English'}];")
        enter_intake(page, "ta")
        result(page)
        page.locator("#voice-mic-big").wait_for(state="visible")
        page.locator("#voice-mic-big").press("Enter")
        page.locator("#manual-mode-container").wait_for()
        assert "குரல் பதிவாகவில்லை" in page.locator("#voice-notice").inner_text()
        assert not page.evaluate("window.testSpoken.some(x => x.lang === 'ta-IN' && x.voice === 'en-IN')")
        page.close()
        print("PASS: no-transcript fallback, and no English voice for Tamil text")

        page = setup(browser, "window.SpeechRecognition = undefined; window.webkitSpeechRecognition = undefined;")
        enter_intake(page, "en")
        page.locator("#manual-mode-container").wait_for()
        assert "unavailable" in page.locator("#voice-notice").inner_text()
        page.close()
        print("PASS: browsers without voice capture default to manual intake")

        page = setup(browser)
        enter_intake(page, "en")
        page.locator("#manual-mode-btn").click()
        page.locator("#input-name").fill("Existing Demo Name")
        result(page, text="34")
        page.locator('button[onclick="startVoiceInput(\'age\')"]').click()
        page.wait_for_function("document.querySelector('#input-age').value === '34'")
        assert page.locator("#input-name").input_value() == "Existing Demo Name"
        page.close()
        print("PASS: field microphone writes only to the selected field")

        browser.close()


if __name__ == "__main__":
    main()
