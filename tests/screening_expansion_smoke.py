"""New scoped rule UI: synthetic test data, no model/network or actual microphone."""
import os
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional
from playwright.sync_api import sync_playwright
from voice_smoke import BOOT
BASE=os.getenv("JANMITRA_TEST_URL","http://127.0.0.1:5500/")
YES={"en":"yes","ta":"ஆம்","hi":"हाँ"}
NO={"en":"no","ta":"இல்லை","hi":"नहीं"}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=os.getenv("JANMITRA_TEST_CHROMIUM"),args=["--no-sandbox","--disable-gpu"])
    for lang in YES:
        page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
        errors=[];ext=[]
        page.on("pageerror",lambda e:errors.append(str(e)))
        def route(r):
            if r.request.url.startswith(BASE):r.continue_()
            else:ext.append(r.request.url);r.abort()
        page.route("**/*",route);page.add_init_script(BOOT)
        page.goto(BASE,wait_until="domcontentloaded")
        page.locator("#lang-card-"+lang).click()
        page.locator("#start-btn").click();page.locator("#manual-mode-btn").click()
        page.locator("#input-age").fill("16")
        page.locator("#input-gender").select_option("female")
        page.locator("#input-occupation").select_option("student")
        page.locator("#input-state").select_option("Tamil Nadu")
        submit_wizard(page)
        page.locator("#eligible-title-page4").wait_for(timeout=20000)
        before=page.evaluate("JSON.stringify(analysisResults)")
        section=page.locator(".scheme-specific-pending")
        section.wait_for()
        section.locator("summary").click()
        # Scope-specific question button for the bicycle programme is available
        # without adding hidden global form controls.
        btn=section.locator("li").filter(has_text={"en":"Free Bicycle","ta":"மிதிவண்டி","hi":"साइकिल"}[lang]).locator("button")
        # Some locales use a different transliteration; use stable aria-label via full catalogue if needed.
        assert btn.count()==1
        btn.click()
        dlg=page.locator("#scheme-specific-check[open]");dlg.wait_for()
        assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="scopeClassXI"
        assert dlg.locator("#scheme-check-answer option").count()==3
        assert dlg.locator(".scopeClassXI").count()==0
        # No on the first scoped question explains the exact failing condition.
        dlg.locator("#scheme-check-answer").select_option("no")
        dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
        reason={"en":"not currently studying in Class XI","ta":"தற்போது 11ஆம் வகுப்பில் படிக்கவில்லை","hi":"अभी कक्षा XI में नहीं पढ़ रहे"}[lang]
        assert reason in dlg.locator(".scheme-check-body").inner_text()
        assert reason in dlg.locator(".criterion-row[data-status=not_matched] p").inner_text()
        assert not dlg.locator(".scheme-check-question").count()
        dlg.locator(".scheme-check-reset").click()
        page.evaluate("voice=>window.testVoiceResult={text:voice}",YES[lang])
        dlg.locator(".scheme-check-mic").click()
        page.wait_for_function("document.querySelector('#scheme-check-answer').value==='yes'")
        assert page.evaluate("JSON.stringify(analysisResults)")==before
        dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="scopeBicycleSchool"
        dlg.locator("#scheme-check-answer").select_option("yes");dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="scopeResidentialSchool"
        dlg.locator(".scheme-check-skip").click()
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="pending"
        dlg.locator(".scheme-check-reset").click()
        for val in ("yes","yes","yes"):
            dlg.locator("#scheme-check-answer").select_option(val);dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
        exclusion={"en":"Your answer: Yes. Required answer: No","ta":"உங்கள் பதில்: ஆம். தேவையான பதில்: இல்லை","hi":"आपका उत्तर: हाँ। ज़रूरी उत्तर: नहीं"}[lang]
        assert exclusion in dlg.locator(".criterion-row[data-status=not_matched] p").inner_text()
        dlg.locator(".scheme-check-reset").click()
        for val in ("yes","yes","no"):
            dlg.locator("#scheme-check-answer").select_option(val);dlg.locator(".scheme-check-confirm").click()
        assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="official"
        assert dlg.locator(".scheme-check-summary li[data-status=official_check]").count()==1
        assert dlg.locator(".recommendation-evidence[data-evidence-kind=indexed]").count()
        assert page.evaluate("JSON.stringify(analysisResults)")==before
        dlg.locator(".scheme-check-close").click()
        assert page.locator("#input-occupation").input_value()=="student"
        assert not errors,errors
        assert not any("/recommendation-evidence" in url or "/main-recommendations" in url for url in ext),ext
        page.close()
        print(f"PASS {lang}: actionable scoped bicycle flow, voice confirmed, skip/negative/official, profile unchanged")
    # DAPS is a real dropdown with distinct employment alternatives.
    page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#home-official-scheme > details > summary").click()
    cat=page.locator("#local-scheme-catalog")
    cat.locator("input[type=search]").fill("Tamil Nadu Differently Abled Pension")
    assert cat.locator(".catalog-card").count()==1
    cat.locator(".catalog-application-guide > summary").click()
    cat.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    for value in ("19","Tamil Nadu","yes","private","no"):
        control=dlg.locator("#scheme-check-answer")
        if value=="19":control.fill(value)
        else:control.select_option(value)
        dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
    dlg.locator(".scheme-check-reset").click()
    for value in ("19","Tamil Nadu","yes","unemployed"):
        control=dlg.locator("#scheme-check-answer")
        if value=="19":control.fill(value)
        else:control.select_option(value)
        dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="official"
    assert dlg.locator(".scheme-check-question[data-field=scopeOwnIncome300k]").count()==0
    assert page.evaluate("analysisResults") is None
    page.close();print("PASS DAPS: unemployed route does not ask income; private high income rejected")
    # Tamil B must speak the newly added question with no usable native voice.
    page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.add_init_script("Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],cancel:()=>{},speak:()=>{throw Error('Unexpected native voice')}}})")
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#lang-card-ta").click()
    page.locator("#tamil-voice-tone").select_option("b")
    page.locator("#home-official-scheme > details > summary").click()
    cat=page.locator("#local-scheme-catalog")
    cat.locator("input[type=search]").fill("Free Bicycle for Class XI Students")
    assert cat.locator(".catalog-card").count()==1
    cat.locator(".catalog-application-guide > summary").click()
    cat.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    dlg.locator("#scheme-check-answer").select_option("student")
    dlg.locator(".scheme-check-confirm").click()
    dlg.locator("#scheme-check-answer").select_option("Tamil Nadu")
    dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="scopeClassXI"
    dlg.locator(".scheme-check-listen").click()
    page.wait_for_function("currentAudio?.src.includes('/ta-b/scope-scopeclassxi.mp3') && currentAudio.currentTime>0.15 && !currentAudio.paused",timeout=15000)
    dlg.locator(".scheme-check-stop").click()
    assert page.evaluate("currentAudio===null")
    page.close();print("PASS real Tamil B local audio for new scheme question and Stop")
    # The additional disability-unemployment route must not treat age alone,
    # a student concurrently unemployed, or disability certification as enough.
    page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#home-official-scheme > details > summary").click()
    cat=page.locator("#local-scheme-catalog")
    cat.locator("input[type=search]").fill("Unemployment Assistance for Differently Abled Persons")
    assert cat.locator(".catalog-card").count()==1
    cat.locator(".catalog-application-guide > summary").click()
    cat.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    answers={"occupation":"unemployed","state":"Tamil Nadu","scopeCertifiedDisability":"yes","scopeEmploymentRegister1y":"yes","scopeCurrentlyStudent":"no","scopeCurrentlyEmployed":"no","scopeAgeOver45":"yes","scopeDisabilityPensionNow":"yes"}
    for _ in range(len(answers)):
        field=dlg.locator(".scheme-check-question").get_attribute("data-field")
        assert field in answers,field
        dlg.locator("#scheme-check-answer").select_option(answers[field]);dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
    dlg.locator(".scheme-check-reset").click()
    answers["scopeAgeOver45"]="no"
    for _ in range(len(answers)-1):
        field=dlg.locator(".scheme-check-question").get_attribute("data-field")
        assert field in answers and field!="scopeDisabilityPensionNow"
        dlg.locator("#scheme-check-answer").select_option(answers[field]);dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="official"
    assert not dlg.locator(".scheme-check-question").count()
    assert page.evaluate("analysisResults") is None
    page.close();print("PASS disability unemployment: above-45 pension exclusion versus no age cap; no profile persistence")
    # Group members may belong to other communities; group composition, not
    # the person's category, is the relevant eligibility rule.
    page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#home-official-scheme > details > summary").click()
    cat=page.locator("#local-scheme-catalog")
    cat.locator("input[type=search]").fill("TABCEDCO Group Loan")
    assert cat.locator(".catalog-card").count()==1
    cat.locator(".catalog-application-guide > summary").click()
    cat.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    answers={"age":"45","state":"Tamil Nadu","income":"500000","scopeTabFamilyLoanClear":"yes","scopeTabOneScheme":"yes","scopeTabSHG":"yes","scopeTabSHGSize":"yes","scopeTabSHGAge":"yes","scopeTabSHGShare":"yes","scopeTabIncomeActivity":"yes"}
    seen=set()
    for _ in range(len(answers)):
        field=dlg.locator(".scheme-check-question").get_attribute("data-field")
        assert field in answers and field not in seen,field
        seen.add(field)
        control=dlg.locator("#scheme-check-answer")
        if field in ("age","income"):control.fill(answers[field])
        else:control.select_option(answers[field])
        dlg.locator(".scheme-check-confirm").click()
    assert seen==set(answers)
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="official"
    assert not dlg.locator(".scheme-check-question").count()
    assert page.evaluate("analysisResults") is None
    page.close();print("PASS group loan: no personal caste gate, all group requirements, no automatic loan approval")
    page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#home-official-scheme > details > summary").click()
    cat=page.locator("#local-scheme-catalog")
    cat.locator("input[type=search]").fill("handloom family pension")
    assert cat.locator(".catalog-card").count()==1
    cat.locator(".catalog-application-guide > summary").click()
    cat.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    answers={"state":"Tamil Nadu","scopeWeaverDeceasedMember":"yes","scopeWeaverDeathUnder60":"yes","scopeWeaverNominee":"yes","scopeWeaverPeriod":"yes"}
    seen=set()
    for _ in range(len(answers)):
        field=dlg.locator(".scheme-check-question").get_attribute("data-field")
        assert field in answers and field not in seen,field
        seen.add(field)
        dlg.locator("#scheme-check-answer").select_option(answers[field])
        dlg.locator(".scheme-check-confirm").click()
    assert seen==set(answers)
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="official"
    assert page.evaluate("analysisResults") is None
    page.close();print("PASS handloom family pension: deceased member facts and nominee; no nominee age gate or approval claim")
    page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#home-official-scheme > details > summary").click()
    cat=page.locator("#local-scheme-catalog")
    cat.locator("input[type=search]").fill("Construction Workers Board Family Pension")
    assert cat.locator(".catalog-card").count()==1
    cat.locator(".catalog-application-guide > summary").click()
    cat.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    answers={"state":"Tamil Nadu","scopeBoardConstructionSpouse":"yes","scopeBoardOtherGovtPension":"yes"}
    for _ in range(len(answers)):
        field=dlg.locator(".scheme-check-question").get_attribute("data-field")
        assert field in answers,field
        dlg.locator("#scheme-check-answer").select_option(answers[field]);dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
    dlg.locator(".scheme-check-reset").click();answers["scopeBoardOtherGovtPension"]="no"
    for _ in range(len(answers)):
        field=dlg.locator(".scheme-check-question").get_attribute("data-field")
        assert field in answers,field
        dlg.locator("#scheme-check-answer").select_option(answers[field]);dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="official"
    assert page.evaluate("analysisResults") is None
    page.close();print("PASS construction board family pension: spouse only and other pension excluded; no official approval")
    page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#home-official-scheme > details > summary").click()
    cat=page.locator("#local-scheme-catalog")
    cat.locator("input[type=search]").fill("Nallosai")
    assert cat.locator(".catalog-card").count()==1
    cat.locator(".catalog-application-guide > summary").click()
    cat.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    answers={"state":"Tamil Nadu","scopeHostelClassIVCollege":"yes","parentIncomeAtMost250k":"yes","scopeADWHostelDistance":"no"}
    for _ in range(len(answers)):
        field=dlg.locator(".scheme-check-question").get_attribute("data-field")
        assert field in answers,field
        dlg.locator("#scheme-check-answer").select_option(answers[field]);dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="notMatched"
    dlg.locator(".scheme-check-reset").click();answers["scopeADWHostelDistance"]="yes"
    for _ in range(len(answers)):
        field=dlg.locator(".scheme-check-question").get_attribute("data-field")
        assert field in answers,field
        dlg.locator("#scheme-check-answer").select_option(answers[field]);dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="official"
    assert page.evaluate("analysisResults") is None
    page.close();print("PASS ADW hostel: parental income and distance exemption, no community blanket exclusion or sanction claim")
    def catalogue_check(search):
        page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
        page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
        page.goto(BASE,wait_until="domcontentloaded")
        page.locator("#home-official-scheme > details > summary").click()
        cat=page.locator("#local-scheme-catalog")
        cat.locator("input[type=search]").fill(search)
        assert cat.locator(".catalog-card").count()==1,search
        cat.locator(".catalog-application-guide > summary").click()
        cat.locator(".scheme-specific-check-button").click()
        return page,page.locator("#scheme-specific-check[open]")
    def answer_until_result(dialog,answers):
        asked=[]
        for _ in range(len(answers)+2):
            question=dialog.locator(".scheme-check-question")
            if not question.count(): break
            field=question.get_attribute("data-field")
            assert field in answers,(field,asked)
            control=dialog.locator("#scheme-check-answer")
            if field in ("age","income"):control.fill(str(answers[field]))
            else:control.select_option(answers[field])
            asked.append(field);dialog.locator(".scheme-check-confirm").click()
        return asked,dialog.locator(".scheme-check-outcome").get_attribute("data-status")
    page,dlg=catalogue_check("Sukanya Samriddhi")
    ans={"scopeSSAGuardian":"yes","scopeSSAChildUnder10":"yes","scopeSSAExisting":"no","scopeSSAFamilyLimit":"yes","scopeSSAResident":"yes"}
    asked,out=answer_until_result(dlg,ans)
    assert set(asked)==set(ans) and out=="official",(asked,out)
    assert "age" not in asked and "gender" not in asked and page.evaluate("analysisResults") is None
    page.close();print("PASS Sukanya: child-specific guardian age facts, no applicant age/gender gate, no approval claim")
    page,dlg=catalogue_check("ADW Free Sewing Machines and Ironing Boxes")
    ans={"state":"Tamil Nadu","age":50,"scopeADWCommunity":"yes","scopeADWToolLivelihood":"yes","scopeADWToolIncome":"yes","scopeADWToolChoice":"sewing","scopeADWToolOther":"no","scopeADWToolRepeat":"yes"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched" and "scopeADWToolChoice" in asked and "scopeADWSewingTraining" not in asked,(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeADWToolChoice"]="ironing"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and "scopeADWSewingTraining" not in asked,(asked,out)
    assert page.evaluate("analysisResults") is None
    page.close();print("PASS ADW tools: choose sewing or ironing, narrower age only for sewing, training not required for ironing")
    page,dlg=catalogue_check("Kalaignar Kaivinai")
    ans={"state":"Tamil Nadu","age":35,"scopeKKTExperience5":"yes","scopeKKTFamily":"yes","scopeKKTPriorSubsidy":"no","scopeKKTProjectCost":"yes"}
    # Verify the exact official 25 trade choices plus None and Not sure.
    for _ in range(len(ans)):
        field=dlg.locator(".scheme-check-question").get_attribute("data-field")
        assert field in ans,field
        control=dlg.locator("#scheme-check-answer")
        if field=="age":control.fill(str(ans[field]))
        else:control.select_option(ans[field])
        dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-question").get_attribute("data-field")=="scopeKKTTrade"
    assert dlg.locator("#scheme-check-answer option").count()==27
    dlg.locator("#scheme-check-answer").select_option("tailoring");dlg.locator(".scheme-check-confirm").click()
    assert dlg.locator(".scheme-check-outcome").get_attribute("data-status")=="official"
    assert page.evaluate("analysisResults") is None
    page.close();print("PASS KKT: 25 official trades, no forced occupation, official verification")
    page,dlg=catalogue_check("Annal Ambedkar")
    ans={"state":"Tamil Nadu","scopeSCST":"yes","scopeAABCSFullOwnership":"yes","scopeAABCSRoute":"new","age":60,"scopeAABCSActivity":"service"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched" and "age" in asked,(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeAABCSRoute"]="expansion"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and "age" not in asked,(asked,out)
    assert page.evaluate("analysisResults") is None
    page.close();print("PASS AABCS: new age cap, expansion conflict stays official, no forced occupation")
    page,dlg=catalogue_check("Marine Fishing Lean Period")
    ans={"state":"Tamil Nadu","scopeMarineFamilyActive":"yes","scopeMarineFamilyAge":"yes","scopeMarineFamilyCoop":"yes","scopeMarineFamilyBPL":"yes"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans) and "age" not in asked,(asked,out)
    page.close();print("PASS fishing family: beneficiary age, no claimant age/occupation assumptions")
    page,dlg=catalogue_check("National Apprenticeship Promotion Scheme")
    ans={"scopeNAPSNonGovtEmployer":"yes","scopeNAPSRegAge":"14to17","scopeNAPSHazardous":"yes"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched" and "scopeNAPSHazardous" in asked,(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeNAPSHazardous"]="no"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and "age" not in asked,(asked,out)
    page.close();print("PASS NAPS-2: registration age and hazardous trade, only partial government stipend eligibility")
    page,dlg=catalogue_check("Pradhan Mantri Matru Vandana")
    ans={"scopeMaternityBeneficiary":"yes","scopePMMVYState":"yes","scopePMMVYExcluded":"no","scopePMMVYWindow":"yes","scopePMMVYAge":"ok","scopePMMVYCategory":"income","scopePMMVYRoute":"secondPregnancy"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="pending" and "scopePMMVYSecondRegistered" not in asked,(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopePMMVYRoute"]="secondGirl";ans["scopePMMVYSecondRegistered"]="yes"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and "scopePMMVYSecondRegistered" in asked and "gender" not in asked,(asked,out)
    page.close();print("PASS PMMVY: second pregnancy pending without prenatal sex, second born girl registration")
    page,dlg=catalogue_check("Janani Shishu Suraksha Karyakram")
    ans={"scopeJSSKPublicTN":"yes","scopeJSSKRoute":"infant"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS JSSK: sick infant service without applicant age, income, gender gate")
    page,dlg=catalogue_check("Tamil Nadu State Scholarship for Students with Disabilities")
    ans={"state":"Tamil Nadu","scopeCertifiedDisability":"yes","scopeStudentDisabilityCourse":"above9","scopeStudentDisabilityPass":"no"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched" and "scopeStudentDisabilityPass" in asked,(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeStudentDisabilityCourse"]="class1to9"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and "scopeStudentDisabilityPass" not in asked,(asked,out)
    page.close();print("PASS disability student scholarship: preceding annual exam only above class 9")
    page,dlg=catalogue_check("Tamil Nadu Solar Powered Pumpsets")
    ans={"state":"Tamil Nadu","scopeFarmOwnLease":"yes","scopeSolarOutsideChennai":"yes","scopeSolarWater":"yes","scopeSolarElectric":"no","scopeSolarCapacity":"yes","scopeSolarRoute":"diesel"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeSolarElectric"]="yes"
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched",(asked,out)
    page.close();print("PASS solar pump: reliable water, no electricity, eligible diesel route, no sanction claim")
    page,dlg=catalogue_check("Meghalaya Chief Minister")
    ans={"scopeMeghalayaDomicile":"yes","scopeMeghalayaCourse":"yes"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS Meghalaya scholarship: domicile not present study state")
    page,dlg=catalogue_check("Ganga Swarupa")
    ans={"state":"Gujarat","age":70,"scopeGangaNotRemarried":"yes","scopeGangaIncome":"ruralNo"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched",(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeGangaIncome"]="urbanYes"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and "scopeGangaIncome" in asked,(asked,out)
    page.close();print("PASS Ganga Swarupa: distinct rural and urban incomes, no upper age limit")
    page,dlg=catalogue_check("Annan Seer")
    ans={"state":"Tamil Nadu","scopeAnnanLegalAge":"yes","scopeAnnanCard":"yes","scopeAnnanIncome":"yes","scopeAnnanPrior":"no","scopeAnnanVehicle":"no","scopeAnnanLand":"no","scopeAnnanElectricity":"no","scopeAnnanGovFamily":"no","scopeAnnanGST":"no","scopeAnnanWindow":"yes"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans) and "age" not in asked,(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeAnnanVehicle"]="yes"
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched",(asked,out)
    page.close();print("PASS Annan Seer: bride/groom facts, no personal claimant age, asset exclusion and official verification")
    page,dlg=catalogue_check("Vetri Magalir Goat Rearing Scheme")
    ans={"state":"Tamil Nadu","age":40,"residence":"rural","income":240000,"scopeLivestockVillage":"yes","scopeLivestockPrior":"no","scopeLivestockEmployment":"no","scopeGoatNoLivestock":"no","scopeGoatCategory":"transgender","scopeGoatLand":"home","scopeLivestockPoultry":"under"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeGoatLand"]="other"
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched",(asked,out)
    page.close();print("PASS Vetri goats: explicit beneficiary category, house exception pending official review, other land excluded")
    page,dlg=catalogue_check("Unorganised Workers Board Accident Assistance")
    ans={"scopeAccidentTNBoard":"yes","scopeAccidentRoute":"worksiteDeath","scopeAccidentConstructionWork":"yes","scopeAccidentDeathESIPF":"yes","scopeBoardHeirNominee":"yes"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched" and "scopeAccidentOrdinaryLive" not in asked,(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeAccidentRoute"]="worksiteDisability"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and "scopeAccidentDeathESIPF" not in asked and "scopeBoardHeirNominee" not in asked and "age" not in asked,(asked,out)
    page.close();print("PASS construction accident: unregistered route, death-only ESI/PF exclusion, disability no claimant age")
    page,dlg=catalogue_check("Inter-caste Marriage Assistance")
    ans={"scopeIntercasteNatives":"yes","scopeIntercasteWithinTwoYears":"yes","scopeAnnanLegalAge":"yes","scopeIntercasteCategories":"other"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched",(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeIntercasteCategories"]="scst"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans) and "age" not in asked,(asked,out)
    page.close();print("PASS inter-caste marriage: two verified combinations, nativity, timeline and legal age, no income or unsupported education exclusion")
    page,dlg=catalogue_check("Dr Muthulakshmi Reddy Maternity Benefit Scheme")
    ans={"scopeMaternityBeneficiary":"yes","scopeMRMBSTN":"yes","scopeMRMBSAge":"yes","scopeMRMBSGroup":"refugee","scopeMRMBSBirthOrder":"later"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="pending" and "age" not in asked,(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeMRMBSBirthOrder"]="second"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS PICME: refugee route, later delivery pending, no claimant age or prenatal sex")
    page,dlg=catalogue_check("Laadli Laxmi")
    ans={"scopeGoaMarriage":"yes","scopeGoaMarriageTime":"yes","scopeGoaLaxmiRoute":"exception"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    dlg.locator(".scheme-check-reset").click();ans.update(scopeGoaLaxmiRoute="bornOutside",scopeGoa15Years="yes",scopeGoaParentRoute="yes",scopeGoaParentIncome="yes",scopeGoaSchool7="yes")
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS Goa: official exception and foreign-born education requirement, no claimant age")
    page,dlg=catalogue_check("Palanhar")
    ans={"scopePalanharResidence":"yes","scopePalanharCategory":"yes","scopePalanharAge":"under2","scopePalanharIncome":"below"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    dlg.locator(".scheme-check-reset").click();ans.update(scopePalanharAge="six17",scopePalanharAttendance="yes",scopePalanharIncome="equal")
    asked,out=answer_until_result(dlg,ans)
    assert out=="pending" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS Rajasthan Palanhar: child-specific age and attendance, equal income needs review")
    page,dlg=catalogue_check("Widow Remarriage")
    ans={"scopeMarriageTNResidence":"yes","scopeRemarriageWidow":"yes","scopeRemarriageGroomFirst":"yes","scopeRemarriageBrideAge":"eighteen19","scopeRemarriageGroomAge":"twentyone39","scopeRemarriageWindow":"within"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="pending" and "age" not in asked,(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeRemarriageBrideAge"]="twentyPlus"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS widow remarriage: bride age boundary and groom first marriage, not claimant age")
    page,dlg=catalogue_check("Disability Maintenance Allowance")
    ans={"scopeMaintTN":"yes","scopeMaintCertificate":"yes","scopeMaintGroup":"severe","scopeMaint75":"equal","scopeMaintRevenue":"no"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="pending" and "scopeMaint40" not in asked,(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeMaint75"]="above"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS maintenance: severe threshold boundary, no unsupported income gate")
    page,dlg=catalogue_check("National Apprenticeship Training Scheme")
    ans={"scopeNATSQualification":"notYet"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched" and set(asked)==set(ans),(asked,out)
    dlg.locator(".scheme-check-reset").click();ans.update(scopeNATSQualification="passed",scopeNATSWithin5="yes",scopeNATSPrevious="no",scopeNATSExperience="no")
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS NATS: ordinary passed-out registration, no vacancy or job approval")
    page,dlg=catalogue_check("Chandigarh Old Age Pension")
    ans={"scopeChOldAge60":"yes","scopeChOldAgeResidence":"exact","scopeChIncome150":"yes"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="pending" and set(asked)==set(ans),(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeChOldAgeResidence"]="more"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS Chandigarh pension: three-year boundary and applicant-specific age without approval")
    page,dlg=catalogue_check("Deepam 2.0")
    ans={"scopeDeepamRice":"yes","scopeDeepamLPG":"yes","scopeDeepamKYC":"no"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="pending" and set(asked)==set(ans),(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeDeepamKYC"]="yes"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS Deepam: existing refill route and pending e-KYC, not new connection")
    page,dlg=catalogue_check("Orunodoi 3.0")
    ans={"scopeOruResidence":"yes","scopeOruNomination":"pwd","scopeOruCard":"yes","scopeOruBankKYC":"yes","scopeOruPublicExclusion":"no","scopeOruProfessionExclusion":"no","scopeOruAssetExclusion":"no"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    dlg.locator(".scheme-check-reset").click();ans.update(scopeOruNomination="woman",scopeOruInclusion="lowIncome")
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS Orunodoi: nominated disability/woman pathways, household exclusions and no automatic approval")
    page,dlg=catalogue_check("Aashirwad")
    ans={"scopePunjabBride18":"yes","scopePunjabDomicile":"yes","scopePunjabMarriageRoute":"listed","scopePunjabIncome":"equal"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="pending" and set(asked)==set(ans),(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopePunjabIncome"]="below"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS Aashirwad: verified bride age and domicile, income boundary pending, no automatic sanction")
    page,dlg=catalogue_check("Vetri Illatharasi Home Garden")
    ans={"scopeGardenResident":"yes","scopeGardenHomeUse":"yes","scopeGardenOwnContact":"yes","scopeGardenKit":"shade","scopeGardenPrereq":"applied"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="pending" and set(asked)==set(ans),(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeGardenPrereq"]="received"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS garden: shade-net application vs receipt, no allotment or personal identifier collection")
    page,dlg=catalogue_check("Pradhan Mantri Fasal Bima Yojana")
    ans={"scopeCropInsurable":"yes","scopeCropNotified":"yes","scopeCropWithin":"yes","scopeCropProof":"no"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="pending" and set(asked)==set(ans),(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeCropProof"]="yes"
    asked,out=answer_until_result(dlg,ans)
    assert out=="official" and set(asked)==set(ans),(asked,out)
    page.close();print("PASS PMFBY: notified crop and season, tenant/sharecropper included, no automatic coverage")
    page,dlg=catalogue_check("Sthree Suraksha Pension")
    ans={"age":"40","scopeSSResidence":"yes","scopeSSCard":"yes","scopeSSPension":"no","scopeSSWoman":"yes","scopeSSGovJob":"daily"}
    asked,out=answer_until_result(dlg,ans)
    assert out=="official",(asked,out)
    dlg.locator(".scheme-check-reset").click();ans["scopeSSGovJob"]="permanent"
    asked,out=answer_until_result(dlg,ans)
    assert out=="notMatched",(asked,out)
    page.close();print("PASS Sthree Suraksha: trans women included, daily wage official review, permanent employment excluded")
    page,dlg=catalogue_check("Karnataka Anna Bhagya")
    _,out=answer_until_result(dlg,{"state":"Karnataka","scopeAnnaCard":"aay","scopeAnnaAayMembers":"threeOrLess"})
    assert out=="official",out
    dlg.locator(".scheme-check-reset").click()
    _,out=answer_until_result(dlg,{"state":"Karnataka","scopeAnnaCard":"other"})
    assert out=="notMatched",out
    page.close();print("PASS Karnataka Anna Bhagya: small AAY household official review; nonqualifying card rejected")
    page,dlg=catalogue_check("PM Surya Ghar")
    _,out=answer_until_result(dlg,{"scopeSuryaConnection":"residential","scopeSuryaRoof":"yes","scopeSuryaPrior":"expandBelow3"})
    assert out=="official",out
    assert "paused" in dlg.inner_text()
    dlg.locator(".scheme-check-reset").click()
    _,out=answer_until_result(dlg,{"scopeSuryaConnection":"residential","scopeSuryaRoof":"yes","scopeSuryaPrior":"noAdditional"})
    assert out=="notMatched",out
    page.close();print("PASS Surya Ghar: expansion and closed intake separated")
    page,dlg=catalogue_check("Innuyir Kaappom")
    assert dlg.locator(".scheme-check-discovery-guidance").count()==1
    assert "Do not wait" in dlg.locator(".scheme-check-discovery-guidance").inner_text()
    assert not dlg.locator(".scheme-check-question").count()
    page.close();print("PASS emergency guidance: no questionnaire")
    page=b.new_page(viewport={"width":390,"height":844},is_mobile=True,has_touch=True)
    page.route("**/*",lambda r:r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.add_init_script("Object.defineProperty(window,'speechSynthesis',{value:{getVoices:()=>[],cancel:()=>{},speak:()=>{throw Error('Unexpected native voice')}}})")
    page.goto(BASE,wait_until="domcontentloaded")
    page.locator("#lang-card-ta").click()
    page.locator("#tamil-voice-tone").select_option("b")
    page.locator("#home-official-scheme > details > summary").click()
    cat=page.locator("#local-scheme-catalog")
    cat.locator("input[type=search]").fill("Innuyir Kaappom")
    cat.locator(".catalog-application-guide > summary").click()
    cat.locator(".scheme-specific-check-button").click()
    dlg=page.locator("#scheme-specific-check[open]")
    assert "அவசரத்தில்" in dlg.locator(".scheme-check-discovery-guidance").inner_text()
    dlg.locator(".scheme-check-read").click()
    page.wait_for_function("currentAudio?.src.includes('/ta-b/screen165-') && currentAudio.currentTime>0.15 && !currentAudio.paused",timeout=15000)
    dlg.locator(".scheme-check-stop").click()
    assert page.evaluate("currentAudio===null")
    b.close();print("PASS Tamil B exact discovery guidance audio and stop")
