"""Follow-up, local conversational guidance and print checklist for the mobile demo."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional

BASE = os.getenv("JANMITRA_TEST_URL", "http://127.0.0.1:5500/")
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("JANMITRA_TEST_CHROMIUM"), args=["--no-sandbox","--disable-gpu"])
    page = browser.new_page(viewport={"width":390,"height":844}, is_mobile=True, has_touch=True)
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#start-btn").click()
    page.locator("#manual-mode-btn").click()
    page.locator("#input-name").fill("Synthetic Citizen")
    page.locator("#input-age").fill("21")
    page.locator("#input-gender").select_option("female")
    page.locator("#input-occupation").select_option("student")
    page.locator("#input-state").select_option("Tamil Nadu")
    submit_wizard(page)
    page.locator("#smart-followup").wait_for(timeout=14000)
    # School history now helps multiple schemes and is asked before the general income field.
    assert "school" in page.locator("#smart-followup label").inner_text().lower()
    assert page.evaluate("parseFollowUpAnswer('govtSchoolHistory','yes',document.querySelector('#followup-answer'))") is None
    page.locator("#followup-answer").select_option("yes")
    page.locator(".followup-confirm").click()
    assert page.evaluate("analysisResults.profile.govtSchoolHistory") == "yes"
    # The TFW's parental income condition is a separate yes/no question, not a generic amount.
    assert "parents" in page.locator("#smart-followup label").inner_text().lower()
    page.locator("#followup-answer").select_option("no")
    page.locator(".followup-confirm").click()
    assert page.evaluate("analysisResults.profile.parentIncomeBelow8L") == "no"
    assert page.evaluate("checkEligibility(analysisResults.profile, VERIFIED_SCHEMES['tn-aicte-tfw'],'en').status") == "not_eligible"
    assert "annual family income" in page.locator("#smart-followup label").inner_text().lower()
    page.locator("#smart-followup").screenshot(path="/tmp/jan-followup-mobile.png")
    page.locator(".followup-confirm").click()
    assert "valid answer" in page.locator(".followup-status").inner_text()
    # Voice parsing does not change profile until user confirms.
    page.evaluate("""() => {
        window.SpeechRecognition=class {
            start(){setTimeout(()=>this.onresult({results:[[{transcript:'two lakh'}]]}),30)}
            abort(){}
        };
    }""")
    page.locator(".followup-voice").click()
    page.wait_for_function("document.querySelector('#followup-answer').value === '200000'")
    assert page.evaluate("analysisResults.profile.annualFamilyIncome") is None
    assert page.evaluate("parseFollowUpAnswer('income','ரெண்டு லட்சம்',document.querySelector('#followup-answer'))") == 200000
    assert page.evaluate("parseFollowUpAnswer('income','दो लाख',document.querySelector('#followup-answer'))") == 200000
    assert page.evaluate("parseFollowUpAnswer('income','two lakh fifty thousand',document.querySelector('#followup-answer'))") is None
    page.locator(".followup-confirm").click()
    assert page.evaluate("analysisResults.profile.annualFamilyIncome") == 200000
    assert page.locator("#input-income").input_value() == "200000"
    assert page.evaluate("analysisResults.eligible.concat(analysisResults.verifyOfficial).every(e=>e.result.status !== 'need_more_info')")
    # Skipping does not invent value, and the next question is different.
    if page.locator("#smart-followup").count():
        prev=page.locator("#smart-followup label").inner_text()
        page.locator(".followup-skip").click()
        assert not page.locator("#smart-followup").count() or page.locator("#smart-followup label").inner_text()!=prev
    print("PASS: actual voice-answer review, invalid answer guard, automatic eligibility re-evaluation, skip")
    page.locator("#chatbot-fab").click()
    def ask(question):
        page.locator("#chatbot-input").fill(question)
        page.locator("#chatbot-send").click()
        return page.locator(".chatbot-msg-bot").last.inner_text()
    response=ask("Can I get the laptop scheme?")
    assert "Vetri" in response and "Official site" in response
    assert "government" in response.lower() or "official" in response.lower()
    response=ask("What documents do I need?")
    assert "Vetri" in response and "Documents to prepare" in response
    assert "document" in response.lower()
    assert page.locator(".chatbot-msg-bot").last.locator("a").first.get_attribute("href").startswith("https://elcotlaptop.tn.gov.in")
    assert page.locator(".chatbot-msg-bot").last.get_by_text("Document source", exact=True).count()==1
    assert "could not verify a separate official document checklist" in response
    response=ask("enna enna documents venum?")
    assert "Vetri" in response and "Documents to prepare" in response
    response=ask("How do I apply?")
    assert "Vetri" in response and "How to apply" in response
    assert "https://elcotlaptop.tn.gov.in" in response
    assert "An official video tutorial is currently unavailable" in ask("video?")
    assert "Use the official link below" in ask("official website?")
    assert "Institution-led distribution" in ask("deadline?")
    assert "fee is not separately verified" in ask("application fee?")
    assert "Individual payment dates" in ask("payment date?")
    assert "Institution-led distribution" in ask("eppo apply?")
    assert "income" in ask("varumanam evlo?").lower()
    for question in ["eppo panam varum?", "Application status?", "my application status?"]:
        answer=ask(question)
        assert "Vetri" in answer and "personal application records, cannot be checked" in answer, answer
        assert page.locator(".chatbot-msg-bot").last.locator("a").first.get_attribute("href").startswith("https://elcotlaptop.tn.gov.in")
    response=ask("e-Shram registration fee")
    assert "Registration is free" in response and "Official evidence" in response
    assert page.locator(".chatbot-msg-bot").last.get_by_text("Official evidence (checked 2026-12-28) · FAQ 15",exact=True).get_attribute("href")=="https://eshram.gov.in/faqs"
    assert "no closing date" in ask("e-Shram last date")
    assert "does not by itself give a cash entitlement" in ask("e-Shram benefit")
    assert "fee is not separately verified" in ask("PM KISAN application fee")
    assert "Education" in ask("What scholarships are available for me?")
    assert "another person" in ask("can my mother get PM-KISAN scheme?")
    response=ask("How do I apply for a passport?")
    assert "try asking for a scheme" in response
    response=ask("What documents do I need?")
    assert "try asking for a scheme" in response and "Vetri" not in response
    response=ask("PM-KISAN eligibility")
    assert "kisan" in response.lower() and "do not match" in response, response
    page.locator("#chatbot-fab").click()
    print("PASS: named scheme and contextual Q&A, local rules, unrelated query abstains")
    page.locator("#chatbot-fab").click()
    response=ask("NATS documents to be eligible?")
    assert "APAAR ID" in response and "under 1 MB" in response
    assert page.locator(".chatbot-msg-bot").last.get_by_text("Document source",exact=True).get_attribute("href")=="https://nats.education.gov.in/student_register.php"
    assert "Student registration on NATS" in ask("video?")
    assert page.locator(".chatbot-msg-bot").last.get_by_text("Student registration on NATS 2.0 (Part 1)",exact=True).get_attribute("href")=="https://www.youtube.com/watch?v=JgLfMePA31Q"
    assert "APAAR ID" in ask("APAAR required?")
    response=ask("Inter-caste marriage documents")
    assert "Inter-caste marriage certificate" in response and "Community certificates for both spouses" in response
    assert "APAAR ID" not in response
    page.locator("#chatbot-fab").click()
    laptop=page.locator("#eligible-cards-page4 .scheme-guide-button").filter(has_text="View application guide")
    page.locator("#eligible-cards-page4 article").filter(has_text="Vetri").locator(".scheme-guide-button").click()
    page.locator("#guide-stage-nav button").nth(1).click()
    assert page.locator("#guide-doc-list .document-evidence").is_visible()
    assert page.locator("#guide-doc-list .document-official-source").is_visible()
    if page.locator("#guide-doc-list input[type=checkbox]").count():
        page.locator("#guide-doc-list input[type=checkbox]").first.check()
    page.evaluate("window.print=()=>{window.printInvoked=true}")
    page.locator(".print-checklist").click()
    page.wait_for_function("window.printInvoked === true")
    sheet=page.locator("#citizen-print-sheet")
    assert "Vetri" in sheet.text_content() and "Documents to prepare" in sheet.text_content()
    assert "Synthetic Citizen" not in sheet.text_content() and "200000" not in sheet.text_content()
    assert "https://elcotlaptop.tn.gov.in" in sheet.text_content()
    page.emulate_media(media="print")
    assert sheet.is_visible() and not page.locator("#page-5").is_visible()
    pdf=page.pdf(path="/tmp/jan-checklist-en.pdf",format="A4")
    assert pdf.startswith(b"%PDF") and len(pdf)>1000
    page.emulate_media(media="screen")
    print("PASS: printable PDF contains scheme-specific documents, instructions, links and no personal identifiers")
    # Tamil direct query and follow-up are resolved in the selected language.
    page.evaluate("selectLanguage('ta')")
    assert "வெற்றி" in page.evaluate("localSchemeAnswer('எனக்கு லேப்டாப் திட்டம் கிடைக்குமா','ta')")
    assert "விண்ணப்பிப்பது எப்படி" in page.evaluate("localSchemeAnswer('எப்படி விண்ணப்பிப்பது','ta')")
    page.evaluate("""() => {
      const s=VERIFIED_SCHEMES['vetri-laptop'], r=checkEligibility(analysisResults.profile,s,'ta');
      window.printInvoked=false;
      return printApplicationChecklist(s,r,'ta');
    }""")
    page.emulate_media(media="print")
    assert page.locator("#citizen-print-sheet").is_visible()
    assert page.evaluate("document.fonts.check('400 11pt \"Noto Sans Tamil\"','தமிழ்')")
    assert page.evaluate("document.fonts.check('700 11pt \"Noto Sans Tamil\"','தமிழ்')")
    assert page.evaluate("window.printInvoked")
    tamil_pdf=page.pdf(path="/tmp/jan-checklist-ta.pdf",format="A4")
    assert tamil_pdf.startswith(b"%PDF") and len(tamil_pdf)>1000
    # Chromium should embed the real local Tamil face, not merely create
    # a PDF containing missing-glyph boxes. Visual review is still required.
    import shutil, subprocess
    if shutil.which("pdffonts"):
        embedded=subprocess.check_output(["pdffonts","/tmp/jan-checklist-ta.pdf"],text=True)
        assert "NotoSansTamil" in embedded or "Noto Sans Tamil" in embedded,embedded
    page.emulate_media(media="screen")
    page.evaluate("selectLanguage('hi')")
    assert "PM-KISAN" in page.evaluate("localSchemeAnswer('PM-KISAN','hi')").upper() or "किसान" in page.evaluate("localSchemeAnswer('PM-KISAN','hi')")
    assert "आवेदन कैसे करें" in page.evaluate("localSchemeAnswer('कैसे आवेदन करें','hi')")
    assert not errors,errors
    print("PASS: Tamil context and PDF generation; Hindi contextual answer")
    # A long, category-specific checklist must retain the entire set of source
    # links without splitting a URL between printed pages. Use actual A4 PDFs.
    import tempfile, re
    for lang in ("en","ta","hi"):
        page.emulate_media(media="screen")
        page.evaluate("""lang=>{selectLanguage(lang);window.printInvoked=false;
          const s=VERIFIED_SCHEMES['rj-palanhar'],r=checkEligibility({age:40,state:'Rajasthan',occupation:'other'},s,lang);
          return printApplicationChecklist(s,r,lang)}""",lang)
        page.wait_for_function("window.printInvoked===true")
        page.emulate_media(media="print")
        assert page.locator(".print-source-link").count()==3
        assert page.locator(".print-source-link").first.evaluate("el=>getComputedStyle(el).breakInside")=="avoid"
        with tempfile.TemporaryDirectory() as folder:
            path=folder+"/check.pdf"
            data=page.pdf(path=path,format="A4")
            assert data.startswith(b"%PDF") and len(data)>1000
            if shutil.which("pdfinfo"):
                info=subprocess.check_output(["pdfinfo",path],text=True)
                assert re.search(r"^Pages:\s+1\s*$",info,re.M),info
    page.emulate_media(media="screen")
    print("PASS: one-page A4 Palanhar forms in English, Tamil, Hindi; source links cannot split across pages")
    browser.close()
