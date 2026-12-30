"""Exercise the app's voice UI with synthetic browser events, not a real microphone."""

import os
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional
from playwright.sync_api import sync_playwright

BASE = os.getenv("JANMITRA_TEST_URL", "http://127.0.0.1:5500/")
BOOT = """
Object.defineProperty(window, 'speechSynthesis', {value: {
    getVoices: () => window.testVoices,
    speak: utterance => {
        window.testUtterances.push(utterance);
        window.testSpoken.push({lang:utterance.lang, voice:utterance.voice?.lang, text:utterance.text});
        if (window.testPlaybackStarts) utterance.onstart?.();
    },
    cancel: () => {},
}});
window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; } };
window.testVoices = [
    {lang:'en-IN',name:'English'}, {lang:'ta-IN',name:'Tamil'}, {lang:'hi-IN',name:'Hindi'},
    {lang:'ta-LK',name:'Tamil Premium (Sri Lanka)'}, {lang:'ta-IN',name:'Tamil Enhanced'}
];
window.testSpoken = [];
window.testUtterances = [];
window.testPlaybackStarts = true;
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

        page = setup(browser, """
            window.testVoices = [
                {lang:'ta-IN', name:'Tamil Neural', default:true},
                {lang:'ta-IN', name:'Microsoft Pallavi Neural'},
                {lang:'en-IN', name:'English Enhanced', default:true},
                {lang:'en-IN', name:'Microsoft Neerja Neural'},
                {lang:'hi-IN', name:'Hindi Neural', default:true},
                {lang:'hi-IN', name:'Microsoft Swara Neural'},
                {lang:'ta-LK', name:'Tamil Female Premium'}
            ];
        """)
        assert page.evaluate("findVoiceForLang('ta').name") == 'Microsoft Pallavi Neural'
        assert page.evaluate("findVoiceForLang('en').name") == 'Microsoft Neerja Neural'
        assert page.evaluate("findVoiceForLang('hi').name") == 'Microsoft Swara Neural'
        page.close()
        print("PASS: compatible female voices preferred in all three languages")

        # Real-device report reproduced as separate final chunks. Keep the
        # UI English deliberately: language indicator reflects recognizer
        # locale, while the parser also understands Tamil if transcribed.
        page = setup(browser, """
            window.SpeechRecognition=class {
                start(){window.fragmentRecognizer=this;window.testCapture.push(this.lang);}
                stop(){this.onend?.();}
                abort(){this.onerror?.({error:'aborted'});this.onend?.();}
            };
        """)
        enter_intake(page,"en")
        assert "English (India)" in page.locator("#voice-input-language").inner_text()
        page.locator("#voice-mic-big").click()
        # Complete the synthetic event sequence and invoke the same visible
        # button's click handler in one browser task. Playwright's normal
        # click waits for stability on the animated listening pulse and may
        # race the app's silence auto-stop on a loaded CI runner.
        assert page.evaluate("""() => {
            const mic=window.fragmentRecognizer;
            const age=[{transcript:'எனக்கு வயது இருபத்தி ஒண்ணு'}];
            const role=[{transcript:'நான் மாணவன்'}];
            mic.onresult({resultIndex:0,results:[age]});
            mic.onresult({resultIndex:1,results:[age,role]});
            mic.onresult({resultIndex:2,results:[[{transcript:'தமிழ்நாடு'}]]});
            const stillListening=document.getElementById('ai-detected-card').classList.contains('hidden') && mic.continuous===true;
            document.getElementById('voice-mic-big').click();
            return stillListening;
        }""")
        page.locator("#confirm-detected-btn").wait_for()
        assert page.locator("#input-age").input_value()=="21"
        assert page.locator("#input-occupation").input_value()=="student"
        assert page.locator("#input-gender").input_value()==""
        assert page.locator("#input-state").input_value()=="Tamil Nadu"
        assert page.locator("#voice-heard-text").text_content()=="எனக்கு வயது இருபத்தி ஒண்ணு நான் மாணவன் தமிழ்நாடு"
        assert page.locator("#voice-heard-review").is_visible()
        page.locator("#input-age").fill("22")
        page.locator("#input-gender").select_option("male")
        assert page.locator("#voice-heard-text").text_content()=="எனக்கு வயது இருபத்தி ஒண்ணு நான் மாணவன் தமிழ்நாடு"
        page.locator("#confirm-detected-btn").click()
        page.locator("#eligible-title-page4").wait_for()
        assert page.locator("#voice-heard-text").text_content()==""
        assert page.evaluate("analysisResults.profile.age===22 && !JSON.stringify(analysisResults).includes('எனக்கு வயது')")
        page.close()
        print("PASS: full segmented Tamil transcript under English recognizer locale, manual correction, and ephemeral review cleared")

        page = setup(browser)
        enter_intake(page,"ta")
        assert "தமிழ்" in page.locator("#voice-input-language").inner_text()
        result(page,text="தமிழ்நாடு")
        page.locator("#voice-mic-big").click()
        page.locator("#confirm-detected-btn").wait_for()
        assert page.locator("#input-state").input_value()=="Tamil Nadu"
        for key in ("age","occupation","gender"):
            assert page.locator("#input-"+key).input_value()==""
        assert page.locator("#voice-heard-text").text_content()=="தமிழ்நாடு"
        assert page.locator("#voice-followup-btn").is_visible()
        page.evaluate("selectLanguage('en')")
        assert page.locator("#voice-heard-text").text_content()==""
        page.close()
        print("PASS: partial speech stays explicitly missing; language change clears microphone text")

        # Actual voice intake, followed by a field-specific correction.
        # Tests synthetic recognition events, not device microphone quality.
        page = setup(browser)
        enter_intake(page,"ta")
        result(page,text="எனக்கு வயது 40 நான் வேலை இல்லை தமிழ்நாடு பெண்கள் திட்டம் என்ன")
        page.locator("#voice-mic-big").click()
        page.locator("#confirm-detected-btn").wait_for()
        assert page.locator("#input-age").input_value()=="40"
        assert page.locator("#input-occupation").input_value()=="unemployed"
        assert page.locator("#input-gender").input_value()==""
        assert page.locator("#input-state").input_value()=="Tamil Nadu"
        for speech, expected in [("நான் சுயதொழில் செய்கிறேன்","self-employed"),("நான் தனியார் நிறுவனத்தில் வேலை செய்கிறேன்","private-employee"),("மற்றவை","other")]:
            result(page,text=speech)
            page.locator("[onclick=\"startVoiceInput('occupation')\"]").click()
            page.wait_for_function("expected => document.getElementById('input-occupation').value===expected",arg=expected)
            assert page.locator("#input-gender").input_value()==""
        page.close()
        print("PASS: natural Tamil role recognition, gender remains unconfirmed, localized Other field voice correction")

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
        page.evaluate("speakText('தமிழில் வாசிக்கவும்', 'ta')")
        assert page.evaluate("window.testSpoken.some(x => x.voice === 'ta-IN' && x.lang === 'ta-IN')")
        assert page.evaluate("window.testUtterances.some(x => x.voice.name === 'Tamil Enhanced' && x.rate === .92 && x.pitch === 1.04)")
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

        page = setup(browser, """
            // Model a recognition result already queued before abort.
            window.SpeechRecognition = class {
                start(){ window.lateRecognizer=this; }
                abort(){ this.onend?.(); }
            };
        """)
        enter_intake(page, "en")
        page.locator("#manual-mode-btn").click()
        page.evaluate("startVoiceInput('age')")
        page.locator("#input-age").fill("22")
        page.evaluate("lateRecognizer.onresult({results:[[{transcript:'70'}]]})")
        assert page.locator("#input-age").input_value() == "22"
        assert page.evaluate("activeVoiceCapture === null")
        page.locator("#input-gender").select_option("female")
        page.locator("#input-occupation").select_option("student")
        page.locator("#input-state").select_option("Tamil Nadu")
        # Deliver the queued result and edit before yielding to the browser
        # timer. Separate Playwright round trips may exceed the 800 ms
        # transition on a loaded CI runner, which would test the wrong path.
        assert page.evaluate("""() => {
            startVoiceInput('age'); submitApplicantForm();
            lateRecognizer.onresult({results:[[{transcript:'80'}]]});
            const age=document.querySelector('#input-age');
            const preserved=age.value==='22' && currentPage===2 && analysisTimers.size>0;
            age.value='23';
            age.dispatchEvent(new InputEvent('input',{bubbles:true,inputType:'insertText',data:'23'}));
            return preserved && analysisTimers.size===0;
        }""")
        page.wait_for_timeout(1100)
        assert page.locator("#page-2").is_visible()
        submit_wizard(page)
        page.locator("#eligible-title-page4").wait_for()
        assert page.evaluate("analysisResults.profile.age") == 23
        page.locator("#chatbot-fab").click()
        page.locator("#chatbot-mic").click()
        page.locator("#chatbot-input").fill("PM-KISAN")
        page.evaluate("lateRecognizer.onresult({results:[[{transcript:'PMAY'}]]})")
        assert page.locator("#chatbot-input").input_value() == "PM-KISAN"
        page.locator("#chatbot-send").click()
        assert "PM-KISAN" in page.locator(".chatbot-msg-user").last.inner_text()
        page.close()
        print("PASS: manual correction wins over queued voice results and stale submitted profiles")

        page = setup(browser)
        enter_intake(page,"en")
        result(page,text="age 21, female, student from Tamil Nadu, annual family income 2 to 4 lakh")
        page.locator("#voice-mic-big").press("Enter")
        page.locator("#confirm-detected-btn").wait_for()
        assert page.locator("#input-income").input_value() == ""
        optional_step(page)
        result(page,text="2 lakh 50 thousand")
        page.locator('button[onclick="startVoiceInput(\'income\')"]').click()
        page.wait_for_function("activeVoiceCapture === null")
        assert page.locator("#input-income").input_value() == ""
        result(page,text="ரெண்டு லட்சம்")
        page.locator('button[onclick="startVoiceInput(\'income\')"]').click()
        page.wait_for_function("document.querySelector('#input-income').value === '200000'")
        assert "200000" in page.locator("#detected-grid").inner_text()
        page.close()
        print("PASS: ambiguous amounts left unresolved; recognized correction updates review")

        page = setup(browser)
        enter_intake(page, "en")
        result(page, text="I am 21 and 35, female, student from Tamil Nadu, family income 2 lakh")
        page.locator("#voice-mic-big").press("Enter")
        page.locator("#confirm-detected-btn").wait_for()
        assert page.locator("#input-age").input_value() == ""
        assert page.locator("#input-income").input_value() == ""
        assert page.locator("#voice-followup-btn").is_visible()
        page.close()
        print("PASS: conflicting ages and unspecified income period require confirmation")




        page = setup(browser)
        enter_intake(page, "en")
        result(page, text="My name is Ravi Kumar Rajesh, student from Tamil Nadu")
        page.locator("#voice-mic-big").press("Enter")
        page.locator("#confirm-detected-btn").wait_for()
        assert page.locator("#input-name").input_value() == "Ravi Kumar Rajesh"
        assert page.locator("#input-age").input_value() == ""
        assert page.locator("#voice-followup-btn").is_visible()
        assert "age" in page.locator("#voice-followup-btn").inner_text().lower()
        result(page, text="21")
        page.locator("#voice-followup-btn").click()
        page.wait_for_function("document.querySelector('#input-age').value === '21'")
        assert "gender" in page.locator("#voice-followup-btn").inner_text().lower()
        result(page, text="male")
        # End the spoken gender prompt; the microphone opens only after audio completes.
        page.evaluate("testUtterances.at(-1).onend()")
        page.wait_for_function("document.querySelector('#input-gender').value === 'male'")
        assert page.locator("#input-occupation").input_value() == "student"
        assert not page.locator("#voice-followup-btn").is_visible()
        page.close()
        print("PASS: missing age and gender are prompted by voice, filled without losing known fields")

        page = setup(browser)
        enter_intake(page, "en")
        page.locator("#manual-mode-btn").click()
        page.locator("#input-name").click()
        page.wait_for_function("testSpoken.some(x => /name/i.test(x.text))")
        count = page.evaluate("testSpoken.filter(x => /name/i.test(x.text)).length")
        page.locator("#input-name").click()
        page.wait_for_function("n => testSpoken.filter(x => /name/i.test(x.text)).length > n", arg=count)
        page.locator("#input-age").click()
        assert "age" in page.evaluate("testSpoken.at(-1).text").lower()
        page.locator("#input-age").fill("21")
        page.locator("#input-gender").select_option("female")
        page.locator("#input-occupation").select_option("student")
        page.locator("#input-state").select_option("Tamil Nadu")
        optional_step(page)
        result(page, text="2.5 lakh")
        page.locator('button[onclick="startVoiceInput(\'income\')"]').click()
        page.wait_for_function("document.querySelector('#input-income').value === '250000'")
        result(page, text="rural")
        page.locator('button[onclick="startVoiceInput(\'residence\')"]').click()
        page.wait_for_function("document.querySelector('#input-residence').value === 'rural'")
        page.locator('#wizard-back').click()
        page.locator("#input-name").click()
        assert "name" in page.evaluate("testSpoken.at(-1).text").lower()
        page.close()
        print("PASS: repeated taps and moving between fields replay the relevant prompt")

        page = setup(browser)
        page.set_viewport_size({"width": 390, "height": 844})
        page.evaluate("""() => speakText(("A long explanation should not freeze while reading. ").repeat(12), "en")""")
        assert page.locator("#speech-status").inner_text() == "Reading aloud…"
        assert page.evaluate("testSpoken.length") == 1
        page.evaluate("testUtterances.at(-1).onend()")
        page.wait_for_function("testSpoken.length === 2")
        assert page.evaluate("testSpoken.every(entry => entry.text.length <= 115)")
        page.locator("#speech-stop").click()
        page.evaluate("testUtterances.at(-1).onend()")
        assert not page.locator("#speech-playback").is_visible()
        assert page.evaluate("testSpoken.length") == 2
        print("PASS: long speech advances by end events; Stop ignores stale callbacks on mobile layout")

        page.evaluate("window.testPlaybackStarts = false")
        page.evaluate('speakText("The driver did not start.", "en")')
        page.get_by_text("Read-aloud stopped. You can still read the text.", exact=True).wait_for(timeout=12000)
        assert not page.locator("#speech-stop").is_visible()
        page.evaluate('window.testVoices = []')
        page.evaluate('speakText("தமிழில் வாசி", "ta")')
        assert "உரையைப் படிக்கலாம்" in page.locator("#speech-status").inner_text()
        assert page.evaluate("testSpoken.length") == 3
        print("PASS: silent audio times out; empty voice list never falls back to English for Tamil")

        page.evaluate("window.testPlaybackStarts = true; window.testVoices = [{lang:'en-IN'}]")
        page.locator("#chatbot-fab").click()
        page.locator("#chatbot-input").fill("PM-KISAN")
        page.locator("#chatbot-send").click()
        page.locator(".chatbot-msg-bot").last.get_by_role("button", name="Read aloud").click()
        assert page.evaluate("testSpoken.at(-1).text.includes('Kisan')")
        page.locator("#chatbot-fab").click()
        assert not page.locator("#speech-playback").is_visible()
        page.close()
        print("PASS: user-tapped replay reads a bot reply and close stops audio")
        browser.close()


if __name__ == "__main__":
    main()
