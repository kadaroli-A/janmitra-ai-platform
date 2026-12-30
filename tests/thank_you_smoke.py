"""Regression: analysis UI cannot interrupt its own confirmation narration."""
import os
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional
from playwright.sync_api import sync_playwright
from voice_smoke import setup, enter_intake

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("JANMITRA_TEST_CHROMIUM"), args=["--no-sandbox","--disable-gpu"])
    for lang, first, second in [
        ("en","Thank you","analyzing schemes"),
        ("ta","நன்றி","பகுப்பாய்வு"),
        ("hi","धन्यवाद","विश्लेषण"),
    ]:
        page=setup(browser)
        enter_intake(page,lang)
        page.locator("#manual-mode-btn").click()
        page.locator("#input-age").fill("21")
        for key,value in [("gender","female"),("occupation","student"),("state","Tamil Nadu")]:
            page.locator("#input-"+key).select_option(value)
        page.evaluate("window.testSpoken=[];window.testUtterances=[]")
        submit_wizard(page)
        page.wait_for_function("testSpoken.length === 1")
        assert first in page.evaluate("testSpoken[0].text")
        page.evaluate("window.confirmationSession=activeSpeech")
        page.locator("#page-3").wait_for()
        assert page.evaluate("activeSpeech===confirmationSession && testSpoken.length===1")
        page.locator("#eligible-title-page4").wait_for(timeout=20000)
        assert page.evaluate("activeSpeech===confirmationSession && testSpoken.length===1")
        # Native synthesis completes each sentence only via its own end event.
        page.evaluate("testUtterances[0].onend()")
        page.wait_for_function("testSpoken.length===2")
        assert second.lower() in page.evaluate("testSpoken[1].text").lower()
        page.evaluate("testUtterances[1].onend()")
        if lang == "ta":
            # New school-history follow-up uses real bundled audio, not the mocked native synthesizer.
            page.wait_for_function("currentAudio?.src.includes('/followup-schoolhistory.mp3') && currentAudio.currentTime > 0.15 && !currentAudio.paused",timeout=15000)
            assert page.evaluate("testSpoken.length===2")
        else:
            page.wait_for_function("testSpoken.length===3")
        assert page.evaluate("activeSpeech!==confirmationSession")
        page.close()
        print(f"PASS {lang}: thank-you and analysis sentences finish; follow-up then starts")
    page=setup(browser)
    enter_intake(page,"en")
    page.locator("#manual-mode-btn").click()
    page.locator("#input-age").fill("21")
    for key,value in [("gender","female"),("occupation","student"),("state","Tamil Nadu")]:
        page.locator("#input-"+key).select_option(value)
    page.evaluate("window.testSpoken=[];window.testUtterances=[]")
    submit_wizard(page)
    page.wait_for_function("testSpoken.length===1")
    page.locator("#page-3").wait_for()
    page.locator("#speech-stop").click()
    page.locator("#eligible-title-page4").wait_for(timeout=20000)
    page.evaluate("testUtterances[0].onend()")
    page.wait_for_timeout(150)
    assert page.evaluate("activeSpeech===null && testSpoken.length===1")
    page.close()
    print("PASS: explicit Stop suppresses stale narration and automatic follow-up; results still load")
    browser.close()
