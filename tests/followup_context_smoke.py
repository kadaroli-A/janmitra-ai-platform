"""Check actual browser result DOM against conditional form controls."""
import os
from playwright.sync_api import sync_playwright
from wizard_helpers import submit_wizard, optional_step, set_basic_on_optional

BASE = os.getenv("JANMITRA_TEST_URL", "http://127.0.0.1:5500/")
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.getenv("JANMITRA_TEST_CHROMIUM"),
                                args=["--no-sandbox", "--disable-gpu"])
    page = browser.new_page(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.route("**/*", lambda r: r.continue_() if r.request.url.startswith(BASE) else r.abort())
    page.goto(BASE, wait_until="domcontentloaded")
    # Exercise all occupation/language selections in the real browser DOM.
    # Render the normal results function without animation or voice wait.
    matrix = page.evaluate("""() => {
        const roles = [...document.querySelector('#input-occupation').options].map(o=>o.value).filter(Boolean);
        const failures = [], samples = {};
        const editable = field => {
            const id = FOLLOW_FIELDS[field]?.id ||
                ({age:'age',gender:'gender',occupation:'occupation',state:'state',studyYear:'year'})[field];
            const el = id && document.getElementById('input-'+id);
            return !!el && !el.disabled;
        };
        let count=0;
        for(const lang of ['en','ta','hi']) for(const role of roles) {
            selectLanguage(lang);
            document.getElementById('input-occupation').value=role;
            document.getElementById('input-state').value='Tamil Nadu';
            updateConditionalFields();
            const profile={age:role==='student'?19:role==='retired'?65:32,gender:'male',
                occupation:normalizeOccupation(role),state:'Tamil Nadu',annualFamilyIncome:null};
            analysisResults=evaluateDemoSchemes(profile,lang);
            const unchanged=JSON.stringify(analysisResults);
            const expected=analysisResults.needsInfo.filter(({scheme,result})=>
                !scheme.browseOnly&&!scheme.discoveryOnly&&!scheme.scopedScreening&&result.match_fields.some(f=>f!=='age')&&
                result.missing_fields.some(editable));
            const general=[...new Set(analysisResults.needsInfo.filter(e=>!e.scheme.scopedScreening).flatMap(e=>e.result.missing_fields.filter(editable)))];
            goToExplanations();
            const rows=[...document.querySelectorAll('.missing-schemes li')];
            const msg=document.getElementById('eligibility-missing-info');
            const total=document.querySelector('.scheme-result-summary > div:last-child strong')?.textContent;
            const problem=detail=>failures.push([lang,role,detail]);
            if(rows.length!==expected.length||Number(total)!==expected.length)problem('wrong count');
            const shown=personalizedSchemes();
            const matched=shown.filter(e=>e.result.status==='eligible').length;
            const verify=shown.filter(e=>e.result.status==='verify_official').length;
            const summary=document.querySelector('.scheme-summary-explainer');
            const counters=[...document.querySelectorAll('.scheme-result-summary strong')].map(x=>Number(x.textContent));
            if(!summary||summary.nextElementSibling?.className!=='scheme-result-summary')problem('summary absent or out of order');
            if(counters[0]!==matched||counters[1]!==verify||counters[2]!==expected.length)problem('incorrect summary counts');
            if(!matched&&verify&&!summary.textContent.includes(String(verify)))problem('missing potential scheme count');
            if(verify&&!(lang==='en'?/official/i:lang==='ta'?/அதிகாரப்பூர்வ|அரசு/:/आधिकारिक|सरकारी/).test(summary.textContent))problem('missing official verification warning');
            for(const [i,e] of expected.entries()){
                const fields=e.result.missing_fields.filter(editable);
                if(!rows[i]?.querySelector('p')?.textContent.startsWith(missingEligibilityMessage(fields,lang)))problem('wrong row '+e.id);
            }
            if((msg?.textContent||'')!==(general.length?missingEligibilityMessage(general,lang):''))problem('wrong general message');
            // Scope-only scheme questions must not leak into the global form prompts.
            // They must instead be reachable in the dedicated pending check list.
            const scoped=analysisResults.needsInfo.filter(({scheme,result})=>scheme.scopedScreening&&
                (result.match_fields.includes('state')||scheme.scopedServiceArea&&
                 normalizeEligibilityState(profile.state)===normalizeEligibilityState(scheme.criteria.state))&&
                (!scheme.criteria.occupation||result.match_fields.includes('occupation')));
            const scopedRows=[...document.querySelectorAll('.scheme-specific-pending li')];
            if(scopedRows.length!==scoped.length)problem('scoped count');
            for(const [i,e] of scoped.entries()){
                const li=scopedRows[i],title=e.scheme.name[lang]||e.scheme.name.en;
                if(li?.querySelector('p')?.textContent!==title||!li?.querySelector('button.scheme-specific-check-button'))problem('missing scoped action '+e.id);
            }
            const follow=document.querySelector('#smart-followup label')?.textContent;
            if(follow&&!Object.entries(FOLLOW_FIELDS).some(([key,f])=>editable(key)&&f.q[lang]===follow))problem('hidden voice question');
            if(JSON.stringify(analysisResults)!==unchanged)problem('eligibility mutated');
            if(lang==='en')samples[role]=general;
            count++;
        }
        return {count,failures,samples};
    }""")
    assert matrix["count"] == 36 and not matrix["failures"], matrix
    samples = matrix["samples"]
    assert "income" in samples["student"] and "govtSchoolHistory" in samples["student"], samples["student"]
    for key in ("handloomCoopMember", "streetVendor", "pmvTrade", "newEnterprise"):
        assert key not in samples["student"], samples["student"]
    # Genuine role questions remain editable and are not suppressed.
    assert "boardMembership" in samples["daily-wage-worker"], samples["daily-wage-worker"]
    assert "tnStateEmployee" in samples["government-employee"], samples["government-employee"]

    # A real submission, skip, edit and second evaluation.
    page.goto(BASE, wait_until="domcontentloaded")
    page.locator("#start-btn").click()
    page.locator("#manual-mode-btn").click()
    page.locator("#input-age").fill("19")
    page.locator("#input-gender").select_option("male")
    page.locator("#input-occupation").select_option("student")
    page.locator("#input-state").select_option("Tamil Nadu")
    submit_wizard(page)
    page.locator("#smart-followup").wait_for(timeout=16000)
    assert page.locator("#eligibility-missing-info").count()
    msg = page.locator("#eligibility-missing-info").inner_text().lower()
    assert not any(term in msg for term in ["handloom", "street vendor", "traditional trades", "new enterprise"]), msg
    before = page.evaluate("JSON.stringify(analysisResults)")
    question = page.locator("#smart-followup label").inner_text()
    page.locator(".followup-skip").click()
    assert page.evaluate("JSON.stringify(analysisResults)") == before
    assert not page.locator("#smart-followup").count() or page.locator("#smart-followup label").inner_text() != question
    page.get_by_role("button", name="Edit your details", exact=True).last.click()
    page.locator("#input-occupation").select_option("government-employee")
    page.locator("#input-state").select_option("Kerala")
    assert page.locator("#input-tnstateemployee").is_disabled()
    submit_wizard(page)
    page.locator("#eligible-title-page4").wait_for(timeout=16000)
    assert page.evaluate("analysisResults.profile.tnStateEmployee") is None
    assert not page.evaluate("answerableFieldControl('tnStateEmployee')")
    assert "Tamil Nadu State government employee" not in page.locator("#explanation-cards").inner_text()
    assert not errors, errors
    browser.close()
    print("PASS: 36 real-browser occupation/language result combinations, role changes and skip preserve eligibility")
