"""Test actual local saved plans, calendar export, area finder and translated UI."""
import os
from playwright.sync_api import sync_playwright

BASE=os.getenv("JANMITRA_TEST_URL","http://127.0.0.1:5500/")
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv("JANMITRA_TEST_CHROMIUM"),args=["--no-sandbox","--disable-gpu"])
    page=browser.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True,accept_downloads=True)
    errors=[]
    page.on("pageerror",lambda e:errors.append(str(e)))
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#home-official-scheme > details > summary").click()
    page.locator("#local-scheme-catalog").get_by_role("searchbox").fill("PM Kisan")
    page.locator('[data-plan-scheme="pm-kisan"]').first.click()
    dialog=page.locator("#jm-plans-dialog")
    assert dialog.is_visible()
    assert "PM-KISAN" in dialog.inner_text().upper()
    assert "not verified by the government" in dialog.inner_text()
    dialog.locator("select").select_option("submitted")
    dialog.locator("input[type=date]").fill("2027-01-05")
    dialog.locator("input[type=date]").dispatch_event("change")
    assert page.evaluate("JSON.parse(localStorage.getItem('janmitra.saved-plans.v1'))['pm-kisan']")=={"status":"submitted","reminder":"2027-01-05"}
    with page.expect_download() as download:
        dialog.get_by_text("Add to calendar (.ics)",exact=True).click()
    content=download.value.path().read_text()
    assert "DTSTART:20270105T033000Z" in content and "BEGIN:VALARM" in content and "Personal reminder" in content
    page.reload(wait_until="domcontentloaded")
    page.locator("#jm-plans-open").click()
    assert dialog.locator("select").input_value()=="submitted"
    assert dialog.locator("input[type=date]").input_value()=="2027-01-05"
    dialog.get_by_role("button",name="Find a service centre").click()
    assert dialog.get_by_text("Official CSC map & address directory").get_attribute("href")=="https://findmycsc.nic.in/csc/"
    dialog.locator('input[type=search]').fill("Villupuram")
    dialog.get_by_role("button",name="Find centres").click()
    assert "605602" in dialog.inner_text() and "1800 425 1333" in dialog.inner_text()
    assert dialog.get_by_text("Map directions",exact=True).first.get_attribute("href").startswith("https://www.google.com/maps/dir/")
    dialog.locator('input[type=search]').fill("Tambaram")
    dialog.get_by_role("button",name="Find centres").click()
    assert "Muthurangam" in dialog.inner_text() and "Kadapperi" in dialog.inner_text()
    assert "Chengalpattu" in dialog.inner_text()
    assert "17 Nov 2022" in dialog.inner_text()
    dialog.locator("select").select_option("Tenkasi")
    assert "Published centre addresses · 12" in dialog.inner_text()
    dialog.locator("select").select_option("")
    dialog.locator('input[type=search]').fill("Delhi")
    dialog.get_by_role("button",name="Find centres").click()
    assert "605602" not in dialog.inner_text()
    dialog.get_by_role("button",name="Official notices").click()
    assert "Cuddalore only" in dialog.inner_text()
    assert "5 Oct 2026 to 15 Jan 2027" in dialog.inner_text()
    assert "Other marriages follow" in dialog.inner_text()
    dialog.locator('[data-plan-scheme="tn-annan-seer"]').first.click()
    annan=dialog.locator("article").filter(has_text="Special application window").first
    if annan.get_by_text("Set reminder 7 days before").count():
        annan.get_by_text("Set reminder 7 days before").click()
        assert annan.locator("input[type=date]").input_value()=="2027-01-08"
    dialog.get_by_role("button",name="Official notices").click()
    assert "not new scheme launches" in dialog.inner_text()
    dialog.locator('[data-plan-scheme="tn-disability-student-scholarship"]').click()
    card=dialog.locator("article").filter(has_text="Cuddalore only").first
    if card.get_by_text("Set reminder 7 days before").count():
        card.get_by_text("Set reminder 7 days before").click()
        assert card.locator("input[type=date]").input_value()=="2027-01-24"
    dialog.locator("#jm-close-plans").click()
    page.locator("#lang-card-ta").click()
    page.locator("#jm-plans-open").click()
    assert "சேமித்த திட்டங்கள்" in dialog.inner_text()
    assert dialog.locator("select").first.input_value()=="submitted"
    assert dialog.evaluate("(el)=>el.scrollWidth<=el.clientWidth+2")
    dialog.locator("#jm-close-plans").click()
    page.locator("#lang-card-hi").click()
    page.locator("#jm-plans-open").click()
    assert "सहेजी गई योजनाएँ" in dialog.inner_text()
    page.on("dialog",lambda d:d.accept())
    dialog.get_by_role("button",name="सभी योजनाएँ हटाएँ").click()
    assert page.evaluate("JSON.parse(localStorage.getItem('janmitra.saved-plans.v1'))")=={}
    assert not errors,errors
    print("PASS: save, manual status, date and ICS, reload, official CSC, district source, map, notices, scoped deadline, Tamil/Hindi, clear, mobile")
    browser.close()
