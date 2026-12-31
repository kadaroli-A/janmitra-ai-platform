const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
for (const name of ['scheme-expansion', 'schemes', 'eligibility', 'scheme-guides']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'frontend', name + '.js'), 'utf8'), context);
}
const read = expression => vm.runInContext(expression, context);

test('does not turn money or other unlabelled numbers into an age', () => {
    for (const text of ['My income is 25 lakh', 'I earn 50,000', 'age 25.5', 'I am 25 years in business']) {
        assert.equal(read('parseUserInput(' + JSON.stringify(text) + ', "en").age'), null);
    }
});

test('extracts a stated age in English, Tamil, or Hindi', () => {
    for (const text of ['I am 25 years old', 'வயது 25', 'வயது ௨௫', 'வயது ௨௫, மாணவர்', 'मेरी उम्र 25', 'मेरी उम्र २५', '25']) {
        assert.equal(read('parseUserInput(' + JSON.stringify(text) + ', "en").age'), 25);
    }
});

test('missing mandatory fields abstain rather than qualifying', () => {
    const answer = read('checkEligibility({age:24,occupation:"worker"}, VERIFIED_SCHEMES.ujjwala, "en")');
    assert.equal(answer.status, 'need_more_info');
    assert.equal(answer.eligible, false);
    assert.ok(answer.missing_fields.includes('gender'));
});

test('state rule distinguishes missing data, mismatch and matching localized input', () => {
    const classify = state => read('checkEligibility({age:21,occupation:"student",institutionType:"government",courseType:"engineering",studyYear:4,state:' +
        JSON.stringify(state) + '}, VERIFIED_SCHEMES["vetri-laptop"], "en").status');
    assert.equal(classify(null), 'need_more_info');
    assert.equal(classify('Kerala'), 'not_eligible');
    assert.equal(classify('Tamil Nadu'), 'verify_official');
    assert.equal(classify('தமிழ் நாடு'), 'verify_official');
});

test('manual and free-text occupation labels share the same rules', () => {
    assert.equal(read('normalizeOccupation("daily-wage-worker")'), "worker");
    assert.equal(read('checkEligibility({age:30,occupation:"daily-wage-worker"}, VERIFIED_SCHEMES.mudra, "en").profile_match'), false);
});

test('named pension scheme is not confused with the base scheme', () => {
    assert.equal(read('findSchemeByName("What is PM-KISAN Maandhan?").id'), 'pm-kisan-maandhan');
    assert.equal(read('findSchemeByName("What is PM-KISAN?").id'), 'pm-kisan');
    assert.equal(read('findSchemeByName("constructor")'), null);
});

test('other gender is not treated as a known male or female value', () => {
    const result = read('checkEligibility({age:24,gender:"other"}, VERIFIED_SCHEMES.ujjwala, "ta")');
    assert.equal(result.status, 'need_more_info');
    assert.match(result.application_summary.gender, /மற்றவை/);
});


test('known uncollected checks never produce a demo match', () => {
    for (const [id, field] of [['pm-kisan', 'land'], ['pm-kisan-maandhan', 'land'], ['pmay', 'income'], ['ujjwala', 'household'], ['ayushman-bharat', 'pmjay'], ['tn-free-laptop', 'institution']]) {
        const result = read(`checkEligibility({age:23,gender:"female",occupation:"${id === 'tn-free-laptop' ? 'student' : 'farmer'}",state:"Tamil Nadu"}, VERIFIED_SCHEMES[${JSON.stringify(id)}], "en")`);
        assert.equal(result.status, id==='tn-free-laptop'?'catalog_only':'verify_official', id);
        assert.equal(result.eligible, false);
        assert.ok(result.unchecked_fields.includes(field), id);
        assert.equal(result.next_steps.length, 0);
    }
});


test('guardian is not graded using the child age or gender', () => {
    const result = read('checkEligibility({age:32,gender:"male"}, VERIFIED_SCHEMES["sukanya-samriddhi"], "en")');
    assert.equal(result.status, 'need_more_info');
    assert.ok(result.unchecked_fields.includes('childAccount'));
    assert.ok(result.missing_fields.includes('scopeSSAChildUnder10'));
});

test('Ayushman age 70 routes to the senior policy without an income requirement', () => {
    const age = value => read(`checkEligibility({age:${value}}, VERIFIED_SCHEMES["ayushman-bharat"], "en")`);
    assert.equal(age(69).unchecked_fields[0], 'pmjay');
    assert.equal(age(70).unchecked_fields[0], 'seniorPmjay');
    assert.match(age(70).explanation, /regardless of income/);
});

test('latest entries have a source, localized names and no automatic eligibility verdict', () => {
    const ids = ['tn-tribal-scholarship', 'tamil-pudhalvan', 'pudhumai-penn', 'pm-surya-ghar', 'pm-viksit-bharat-rozgar'];
    for (const id of ids) {
        const scheme = read(`VERIFIED_SCHEMES[${JSON.stringify(id)}]`);
        assert.match(scheme.officialUrl, /^https:/);
        for (const lang of ['en','ta','hi']) assert.ok(scheme.name[lang] && scheme.description[lang]);
        const gender = id === "tamil-pudhalvan" ? "male" : "female";
        const answer = read(`checkEligibility({age:22,occupation:"student",state:"Tamil Nadu",gender:"${gender}"}, VERIFIED_SCHEMES[${JSON.stringify(id)}], "ta")`);
        assert.equal(answer.eligible, false);
        if(id==='pm-viksit-bharat-rozgar')assert.equal(answer.status,'not_eligible');
        else if(id==='pm-surya-ghar')assert.equal(answer.status,'need_more_info');
        else assert.ok(['catalog_only','verify_official'].includes(answer.status));
    }
    assert.equal(read('findSchemeByName("தமிழ் புதல்வன் பற்றி சொல்லுங்கள்").id'), 'tamil-pudhalvan');
    assert.equal(read('findSchemeByName("What is PM Surya Ghar?").id'), 'pm-surya-ghar');
});

test('Tamil Nadu additions have localized cards, official sources, and no automatic verdict', () => {
    const ids = ['vetri-laptop', 'magalir-urimai', 'tn-first-graduate', 'tn-postmatric-adw',
        'thozhi-hostel', 'vidiyal-payanam', 'vetri-magalir-goats', 'tn-free-milch-cow'];
    for (const id of ids) {
        const record = read('VERIFIED_SCHEMES[' + JSON.stringify(id) + ']');
        assert.equal(record.id, id);
        assert.match(record.officialUrl, /^https:\/\/[^/]*\.tn\.gov\.in\//);
        assert.equal(record.catalogAdded, true);
        for (const lang of ['en','ta','hi']) assert.ok(record.name[lang] && record.description[lang]);
        assert.equal(read('checkEligibility({age:22,occupation:"student",state:"Tamil Nadu",gender:"female"}, VERIFIED_SCHEMES[' + JSON.stringify(id) + '], "ta").eligible'), false);
    }
});

test('Vetri and Magalir are reachable from Tamil and Tanglish without overclaiming', () => {
    for (const [query, id] of [
        ['வெற்றி மடிக்கணினி பற்றி சொல்லுங்க', 'vetri-laptop'],
        ['vetri madikanini thittam details', 'vetri-laptop'],
        ['மகளிர் உதவித்தொகை எப்படி கிடைக்கும்', 'magalir-urimai'],
        ['magalir uthavithogai', 'magalir-urimai'],
        ['வெற்றி மகளிர் ஆடு வளர்ப்பு', 'vetri-magalir-goats']
    ]) assert.equal(read('findSchemeByName(' + JSON.stringify(query) + ').id'), id);
    assert.equal(read('checkEligibility({age:22,occupation:"student",state:"Kerala"}, VERIFIED_SCHEMES["vetri-laptop"], "ta").status'), 'not_eligible');
    assert.equal(read('checkEligibility({age:25,gender:"female",state:"Tamil Nadu"}, VERIFIED_SCHEMES["magalir-urimai"], "ta").status'), 'verify_official');
    assert.match(read('VERIFIED_SCHEMES["vetri-laptop"].description.en'), /third- and fourth-year.*2025–26/);
});

test('student results require actual profile relevance and keep verification separate from approval', () => {
    const eligibleIds = profile => read(`Object.keys(VERIFIED_SCHEMES).filter(id => checkEligibility(${JSON.stringify(profile)}, VERIFIED_SCHEMES[id], 'en').profile_match)`);
    const profile = { age:21, gender:'female', occupation:'student', state:'Tamil Nadu' };
    const ids = eligibleIds(profile);
    for (const id of ['vetri-laptop', 'magalir-urimai', 'pudhumai-penn', 'tn-first-graduate']) assert.ok(ids.includes(id), id);
    for (const id of ['tamil-pudhalvan', 'tn-free-laptop', 'pmay', 'pmjdy', 'pmjjby', 'pm-kisan', 'pm-surya-ghar']) assert.ok(!ids.includes(id), id);
    assert.ok(eligibleIds({...profile, gender:'male'}).includes('tamil-pudhalvan'));
    assert.ok(!eligibleIds({...profile, state:'Kerala'}).includes('vetri-laptop'));
    assert.ok(!eligibleIds({...profile, gender:'other'}).includes('magalir-urimai'));
    assert.deepEqual(Array.from(eligibleIds({age:21})), []);
    assert.ok(!eligibleIds({...profile, age:69}).includes('ayushman-bharat'));
    assert.ok(eligibleIds({...profile, age:70}).includes('ayushman-bharat'));
});

test('every personalized result has a localized source-backed guide, including Ayushman 70+', () => {
    const ids = read(`(() => {
        const resultIds = new Set();
        for (const age of [15, 18, 22, 40, 65, 70, 89])
        for (const gender of ['female','male','other'])
        for (const occupation of ['student','farmer','business','entrepreneur','self_employed','unemployed','worker','retired','other'])
        for (const state of ['Tamil Nadu','Kerala']) {
            for (const scheme of Object.values(VERIFIED_SCHEMES)) {
                if (checkEligibility({age,gender,occupation,state},scheme,'en').profile_match) resultIds.add(scheme.id);
            }
        }
        return [...resultIds];
    })()`);
    assert.ok(ids.length >= 15);
    for (const id of [...ids, 'seniorPmjay']) {
        const guide = id === 'seniorPmjay' ? read('SCHEME_GUIDES["ayushman-bharat"].variants.seniorPmjay') :
            read('SCHEME_GUIDES[' + JSON.stringify(id) + ']');
        assert.ok(guide, id);
        assert.match(guide.sourceUrl, /^https:\/\//, id);
        for (const lang of ['en', 'ta', 'hi']) {
            assert.ok(guide.apply[lang]?.length, id + ' application ' + lang);
            assert.ok(guide.documents[lang]?.length, id + ' documents ' + lang);
        }
    }
});

test('new state programs have official links and localized application/document guides', () => {
    for (const id of ['tn-uyegp', 'tg-mahalaxmi-bus', 'ka-shakti', 'od-subhadra', 'wb-kanyashree',
        'od-cm-kisan', 'od-krishi-vidya', 'kl-kasp']) {
        const [scheme, guide] = read(`[VERIFIED_SCHEMES['${id}'], SCHEME_GUIDES['${id}']]`);
        assert.ok(scheme.criteria.state && scheme.category, id);
        assert.equal(scheme.verifiedOn, id === 'tn-uyegp' ? '2026-12-23' : ['od-subhadra','wb-kanyashree','tg-mahalaxmi-bus','od-cm-kisan','od-krishi-vidya'].includes(id) ? '2026-12-29' : '2026-12-20');
        assert.match(scheme.officialUrl, /^https:\/\/[^/]+\.gov\.in\//, id);
        assert.match(guide.sourceUrl, /^https:\/\/[^/]+\.gov\.in\//, id);
        for (const lang of ['en', 'ta', 'hi']) {
            assert.ok(scheme.description[lang] && guide.apply[lang][0] && guide.documents[lang][0], id + ':' + lang);
        }
    }
});

test('state checks prevent cross-state results and chatbot suggestions', () => {
    const profile = {age: 28, occupation: 'farmer', gender: 'female', state: 'Odisha'};
    const check = (id, p = profile) => read(`checkEligibility(${JSON.stringify(p)}, VERIFIED_SCHEMES['${id}'], 'en')`);
    assert.equal(check('od-cm-kisan').status, 'verify_official');
    assert.equal(check('od-cm-kisan', {...profile, occupation: 'private-employee'}).profile_match, false);
    assert.equal(check('od-subhadra').profile_match, true);
    assert.equal(check('od-subhadra', {...profile, age: 19}).profile_match, false);
    assert.equal(check('od-subhadra', {...profile, gender: 'male'}).profile_match, false);
    assert.equal(check('ka-shakti').profile_match, false);
    assert.equal(check('tg-mahalaxmi-bus').profile_match, false);
    assert.equal(check('kl-kasp', {...profile, state:'Kerala'}).profile_match, false);
    const suggestions = read(`getRelevantSchemes(${JSON.stringify(profile)}).map(scheme => scheme.id)`);
    assert.ok(suggestions.includes('od-cm-kisan'));
    assert.ok(suggestions.includes('od-subhadra'));
    assert.ok(!suggestions.includes('ka-shakti'));
    assert.equal(read('findSchemeByName("CM-KISAN").id'), 'od-cm-kisan');
});

test('multi-state profile intake recognizes common Tamil and Hindi state names', () => {
    for (const [utterance, canonical] of [
        ['வயது 22 தெலங்கானா பெண்', 'telangana'], ['வயது 40 ஒடிசா விவசாயி', 'odisha'],
        ['வயது 14 மேற்கு வங்கம் மாணவி', 'westbengal'], ['உதவி கர்நாடகா', 'karnataka'],
        ['मैं केरल में रहती हूँ', 'kerala'],
    ]) {
        assert.equal(read(`normalizeEligibilityState(parseUserInput(${JSON.stringify(utterance)}, "ta").state)`), canonical);
    }
    assert.match(read('generateScamAlert("Not in the registry", "en").explanation'), /does not mean it is fake/);
});

test('expanded state and central programs are source-backed, unique, and not automatic verdicts', () => {
    const rows = read('SCHEME_EXPANSION');
    assert.ok(rows.length >= 22);
    assert.equal(new Set(rows.map(r => r.id)).size, rows.length);
    assert.ok(new Set(rows.map(r => r.state)).size >= 16);
    for (const r of rows) {
        for (const url of [r.officialUrl, r.statusSourceUrl, ...(r.documentsSourceUrl ? [r.documentsSourceUrl] : [])]) {
            const parsed = new URL(url);
            assert.equal(parsed.protocol, 'https:');
            assert.ok(/\.(gov|nic)\.in$/.test(parsed.hostname) || ['www.tneaonline.org','static.tneaonline.org','www.cmchistn.com','docs.cmchistn.com','newscheme.tahdco.com','www.tahdco.com','maandhan.in'].includes(parsed.hostname), parsed.hostname);
        }
        const [scheme, guide, assessed] = read(`[VERIFIED_SCHEMES["${r.id}"], SCHEME_GUIDES["${r.id}"],
            checkEligibility({state:"${r.state}", age:65, gender:"female", occupation:"student"}, VERIFIED_SCHEMES["${r.id}"], "ta")]`);
        assert.ok(['2026-12-20','2026-12-22','2026-12-23','2026-12-24','2026-12-28','2026-12-29','2026-12-30','2026-12-31'].includes(scheme.verifiedOn), r.id);
        assert.equal(assessed.eligible,false,r.id);
        assert.ok(!r.browseOnly || !assessed.profile_match,r.id);
        for (const language of ['en','ta','hi']) {
            assert.ok(scheme.name[language] && guide.apply[language].length && guide.documents[language].length, r.id);
        }
    }
    assert.equal(read('normalizeEligibilityState(parseUserInput("புதுச்சேரி விவசாயி", "ta").state)'), 'puducherry');
});

test('disability and widow benefit browsing does not imply eligibility from age, state, gender or student status', () => {
    assert.equal(read('checkEligibility({state:"Puducherry", age:19, gender:"female",occupation:"student"}, VERIFIED_SCHEMES["py-disability-scholarship"],"ta").profile_match'),false);
    assert.equal(read('checkEligibility({state:"Gujarat", age:50, gender:"female"}, VERIFIED_SCHEMES["gj-ganga-swarupa"],"ta").profile_match'),false);
    assert.equal(read('checkEligibility({state:"Bihar", age:65}, VERIFIED_SCHEMES["bihar-mvpy"],"en").status'),'verify_official');
    assert.equal(read('checkEligibility({state:"Assam", age:65}, VERIFIED_SCHEMES["bihar-mvpy"],"en").profile_match'),false);
});


test('explicit spoken names keep multiple words and reject demographics as names', () => {
    for (const [speech, name] of [
        ['My name is Muhammad Kadar Oli A, I am 21 years old, male, student from Tamil Nadu', 'Muhammad Kadar Oli A'],
        ['My name is Ravi Kumar Rajesh age 20 student Tamil Nadu', 'Ravi Kumar Rajesh'],
        ['என் பெயர் ராஜா குமார் சுந்தரம். எனக்கு 21 வயது', 'ராஜா குமார் சுந்தரம்'],
        ['मेरा नाम रवि कुमार है, मेरी उम्र 21 वर्ष है', 'रवि कुमार'],
        ['I am a student from Tamil Nadu', ''],
        ['my name is student', '']
    ]) assert.equal(read('extractProfileName(' + JSON.stringify(speech) + ')'), name);
    assert.equal(read('extractProfileName("Kadar Oli A", {bare:true})'), 'Kadar Oli A');
    assert.equal(read('extractProfileName("I am a student",{bare:true})'), '');
});

test('explicit occupation and gender do not use unrelated words or ambiguous states', () => {
    const parse = text => read('parseUserInput(' + JSON.stringify(text) + ', "en")');
    assert.equal(parse('I am a private employee from Tamil Nadu').occupation, 'private-employee');
    assert.equal(parse('I am a government employee').occupation, 'government-employee');
    assert.equal(parse('I am unemployed and live in Tamil Nadu').occupation, 'unemployed');
    assert.equal(parse('My father is a farmer and I am a student').occupation, null);
    assert.equal(parse('My mother is a farmer').gender, null);
    assert.equal(parse('I am female').gender, 'female');
    assert.equal(parse('I am male and female').gender, null);
    assert.equal(parse('I moved from Kerala to Tamil Nadu').state, null);
    assert.equal(parse('vayasu 21').age, 21);
});

test('new scheme income rules honor strict limits and leave unknown income unresolved', () => {
    const base = {age:21,occupation:'student',gender:'male',state:'Tamil Nadu'};
    const check = (id, profile) => read('checkEligibility('+JSON.stringify(profile)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
    assert.equal(check('tn-aicte-tfw',base).status,'need_more_info');
    // Whole-family income is not interchangeable with the parents' combined income.
    assert.equal(check('tn-aicte-tfw',{...base,annualFamilyIncome:799999}).status,'need_more_info');
    assert.equal(check('tn-aicte-tfw',{...base,annualFamilyIncome:800000}).status,'need_more_info');
    assert.equal(check('tn-aicte-tfw',{...base,parentIncomeBelow8L:'yes',annualFamilyIncome:900000}).status,'verify_official');
    assert.equal(check('tn-aicte-tfw',{...base,parentIncomeBelow8L:'no',annualFamilyIncome:200000}).status,'not_eligible');
    assert.equal(check('tn-cmchis',{...base,annualFamilyIncome:120000}).status,'not_eligible');
    assert.equal(check('tn-bc-professional-free',{...base,annualFamilyIncome:120000}).profile_match,false);
    assert.ok(read('SCHEME_GUIDES["tn-first-graduate"].apply.en.length') >= 4);
});

test('annual family income and residence speech require explicit context', () => {
    for (const [speech, expected] of [['annual family income 2.5 lakh',250000],['annual income is 0',0],['குடும்ப ஆண்டு வருமானம் 2 லட்சம்',200000],['वार्षिक आय 3 लाख',300000],['I am 21 years old',null],['monthly income 20000',null]]) {
        assert.equal(read('parseAnnualFamilyIncome('+JSON.stringify(speech)+')'),expected);
    }
    assert.equal(read('parseAnnualFamilyIncome("two lakh", {bare:true})'),200000);
    assert.equal(read('parseResidence("I live in a village")'),'rural');
    assert.equal(read('parseResidence("I live in a city or village")'),null);
    assert.equal(read('normalizeEligibilityState(parseUserInput("நான் தமிழ்நாட்டை சேர்ந்த ஒரு மாணவன்", "ta").state)'),'tamilnadu');
});

test('known student and family land facts exclude incompatible schemes without assuming approval', () => {
    const profile={age:21,occupation:'student',gender:'male',state:'Tamil Nadu',annualFamilyIncome:200000};
    const check = (id, facts) => read('checkEligibility('+JSON.stringify({...profile,...facts})+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
    assert.equal(check('vetri-laptop',{institutionType:'private'}).profile_match,false);
    assert.equal(check('vetri-laptop',{institutionType:'government',courseType:'engineering',studyYear:4}).status,'verify_official');
    assert.equal(check('tn-first-graduate',{firstGraduate:'no'}).profile_match,false);
    assert.equal(check('tn-govt-school-75-fee-waiver',{}).profile_match,false);
    assert.equal(check('tn-govt-school-75-fee-waiver',{govtSchoolHistory:'yes',courseType:'engineering'}).status,'verify_official');
    assert.equal(check('tn-aicte-tfw',{courseType:'postgraduate'}).profile_match,false);
    assert.equal(check('tn-postmatric-adw',{}).profile_match,false);
    assert.equal(check('tn-tribal-scholarship',{}).profile_match,false);
    assert.equal(check('pm-kisan',{occupation:'farmer',familyLand:'no'}).profile_match,false);
});

test('Tamil Nadu pensions and other new records require specific recipient facts', () => {
    const assess=(id,p)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
    const elder={age:70,occupation:'retired',gender:'female',state:'Tamil Nadu'};
    assert.equal(assess('tn-ignoaps',elder).status,'verify_official');
    assert.equal(assess('tn-ignoaps',{...elder,state:'Kerala'}).profile_match,false);
    assert.equal(assess('tn-ignoaps',{...elder,age:50}).profile_match,false);
    for(const id of ['tn-ignwps','tn-igndaps','tn-disability-pension','tn-destitute-widow-pension','tn-uzhavar-old-age-pension','tn-deserted-women-pension','tn-unmarried-women-pension','tn-jssk']) assert.equal(assess(id,elder).profile_match,false,id);
    const unemployed={age:22,occupation:'unemployed',state:'Tamil Nadu',annualFamilyIncome:70000};
    assert.equal(assess('tn-unemployment-assistance',unemployed).status,'verify_official');
    assert.equal(assess('tn-unemployment-assistance',{...unemployed,annualFamilyIncome:73000}).profile_match,false);
    assert.equal(assess('tn-free-bicycle',{age:21,occupation:'student',state:'Tamil Nadu'}).profile_match,false);
    assert.equal(read('Object.keys(VERIFIED_SCHEMES).length'),174);
});

test('health, disability and fisheries programmes do not infer sensitive conditions', () => {
    const p={age:70,occupation:'retired',gender:'female',state:'Tamil Nadu',annualFamilyIncome:50000};
    const assess=(id,profile)=>read('checkEligibility('+JSON.stringify(profile)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
    for(const id of ['tn-disability-maintenance','tn-high-support-caregiver','tn-air-bed-support','tn-innuyir-kaappom-48','tn-makkalai-thedi-maruthuvam','tn-padham-paadhukappom','tn-fishing-ban-relief','tn-uzhavar-incapacity']) assert.equal(assess(id,p).profile_match,false,id);
    for(const id of ['tn-disability-student-scholarship','tn-visual-reader-allowance','tn-uzhavar-dependent-education']) assert.equal(assess(id,{...p,age:21,occupation:'student'}).profile_match,false,id);
    assert.match(read('VERIFIED_SCHEMES["tn-disability-student-scholarship"].description.en'),/Cuddalore.*31 Jan 2027/);
    assert.match(read('VERIFIED_SCHEMES["tn-fishing-ban-relief"].description.en'),/₹8,000/);
});

test('criterion breakdown distinguishes match, mismatch, missing and unverified rules', () => {
    const r = read('checkEligibility({age:21,occupation:"student",state:"Tamil Nadu"}, VERIFIED_SCHEMES["tn-first-graduate"], "en")');
    assert.equal(r.status, 'verify_official');
    assert.ok(r.criterion_results.some(c=>c.field==='state' && c.status==='matched'));
    assert.ok(r.criterion_results.some(c=>c.field==='firstGraduate' && c.status==='missing'));
    assert.ok(r.criterion_results.some(c=>c.status==='official_check'));
    const mismatch = read('checkEligibility({age:21,occupation:"student",state:"Kerala"}, VERIFIED_SCHEMES["tn-first-graduate"], "en")');
    assert.equal(mismatch.status,'not_eligible');
    assert.ok(mismatch.criterion_results.some(c=>c.field==='state' && c.status==='not_matched'));
});

test('new housing, fisheries and board claims stay discoverable without inferring sensitive membership or circumstances', () => {
    const ids=['tn-samathuva-vettu-manai','tn-iniya-illam','tn-fisher-savings','tn-fisherwomen-savings','tn-fishing-lean-relief','tn-uwwb-maternity'];
    const p={state:'Tamil Nadu',age:21,occupation:'student',gender:'female',annualFamilyIncome:50000};
    for(const id of ids) {
        const result=read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
        assert.equal(result.status,'need_more_info',id);
        assert.equal(result.profile_match,false,id);
        assert.equal(result.eligible,false,id);
        const guide=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
        for(const language of ['en','ta','hi']) assert.ok(guide.apply[language].length >= 2,id);
    }
    assert.match(read('SCHEME_GUIDES["tn-fisher-savings"].apply.en[0]'),/ADF-201/);
    assert.match(read('SCHEME_GUIDES["tn-fisherwomen-savings"].apply.en[0]'),/ADF-202/);
    assert.match(read('SCHEME_GUIDES["tn-fishing-lean-relief"].apply.en[0]'),/ADF-204/);
    assert.match(read('SCHEME_GUIDES["tn-iniya-illam"].documents.en.join(" ")'),/E-patta/);
    assert.match(read('SCHEME_GUIDES["tn-uwwb-higher-education"].apply.en.join(" ")'),/Form EE/);
});

test('Tamil Nadu employment and enterprise guides account for real income ceilings without assuming special-category eligibility', () => {
    const assess=(id,p)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
    const p={state:'Tamil Nadu',age:24,occupation:'unemployed',gender:'female'};
    assert.equal(assess('tn-uyegp',{...p,annualFamilyIncome:800001}).status,'not_eligible');
    assert.equal(assess('tn-uyegp',p).status,'need_more_info');
    assert.equal(assess('tn-uyegp',{...p,annualFamilyIncome:200000}).status,'verify_official');
    for(const id of ['tn-needs','tn-aabcs','tn-kalaignar-kaivinai','tn-vetri-thozhil-munaivor','tn-mannin-magal','tn-disability-bus-concession']) {
        assert.equal(assess(id,{...p,annualFamilyIncome:200000}).profile_match,false,id);
        assert.equal(assess(id,p).eligible,false,id);
    }
    assert.equal(assess('tn-career-study-circle',p).status,'verify_official');
    assert.equal(assess('tn-career-study-circle',{...p,state:'Kerala'}).profile_match,false);
    assert.equal(assess('tn-career-study-circle',{...p,occupation:'farmer'}).profile_match,false);
    assert.match(read('SCHEME_GUIDES["tn-aabcs"].apply.en[0]'),/AABCS/);
    assert.match(read('SCHEME_GUIDES["tn-mannin-magal"].documents.en.join(" ")'),/Patta/);
});

test('Dec 24 worker, ADW and irrigation guides cannot infer eligibility', () => {
    const ids = ['tn-adw-funeral','tn-adw-occupational-tools','tn-uwwb-family-pension','tn-uwwb-funeral','tn-uwwb-accident','tn-micro-irrigation'];
    for (const occupation of ['farmer','worker','student','retired']) {
        for (const id of ids) {
            const r=read(`checkEligibility({state:"Tamil Nadu",age:40,gender:"female",occupation:"${occupation}",annualFamilyIncome:40000},VERIFIED_SCHEMES["${id}"],"en")`);
            assert.equal(r.status,['tn-adw-funeral','tn-adw-occupational-tools','tn-uwwb-family-pension','tn-uwwb-funeral','tn-micro-irrigation','tn-uwwb-accident'].includes(id)?'need_more_info':'catalog_only',id);
            assert.equal(r.eligible,false,id);
            assert.equal(r.profile_match,false,id);
        }
    }
    assert.equal(read('findSchemeByName("MIMIS").id'),'tn-micro-irrigation');
    assert.match(read('SCHEME_GUIDES["tn-uwwb-family-pension"].apply.en[0]'),/CCC/);
    assert.match(read('SCHEME_GUIDES["tn-adw-occupational-tools"].documents.en[0]'),/training/);
});

test('TABCEDCO loans and ADW hostel require verified scheme-specific criteria', () => {
    const ids=['tn-tabcedco-individual','tn-tabcedco-group','tn-tabcedco-milch','tn-bc-welfare-hostels','tn-adw-welfare-hostels','tn-yasasvi-prematric-girls'];
    for(const id of ids) {
        for(const occupation of ['farmer','worker','student']) {
            const r=read(`checkEligibility({state:"Tamil Nadu",age:25,gender:"female",occupation:"${occupation}",annualFamilyIncome:40000},VERIFIED_SCHEMES["${id}"],"en")`);
            assert.equal(r.status,(id.startsWith('tn-tabcedco-')||['tn-yasasvi-prematric-girls','tn-adw-welfare-hostels','tn-bc-welfare-hostels'].includes(id))?'need_more_info':'catalog_only',id);
            assert.equal(r.eligible,false,id);
            assert.equal(r.profile_match,false,id);
        }
    }
    assert.match(read('VERIFIED_SCHEMES["tn-tabcedco-group"].description.en'),/₹15 lakh.*₹25 lakh/);
    assert.match(read('VERIFIED_SCHEMES["tn-tabcedco-milch"].description.en'),/Not a free cow scheme/);
    assert.match(read('SCHEME_GUIDES["tn-adw-welfare-hostels"].documents.en.join(" ")'),/never enter them in JanMitra/);
    assert.equal(read('findSchemeByName("Nallosai hostel").id'),'tn-adw-welfare-hostels');
    assert.equal(read('findSchemeByName("tabcedco aavin loan").id'),'tn-tabcedco-milch');
    assert.equal(read('Object.values(VERIFIED_SCHEMES).filter(s=>normalizeEligibilityState(s.criteria?.state )==="tamilnadu").length'),103);
});

test('tribal education guides preserve distinct criteria and no automatic match', () => {
    for (const id of ['tn-st-prematric','tn-st-girls-incentive','tn-adw-overseas-scholarship']) {
        const r=read(`checkEligibility({state:"Tamil Nadu",age:21,gender:"female",occupation:"student",annualFamilyIncome:40000},VERIFIED_SCHEMES["${id}"],"en")`);
        assert.equal(r.status,'need_more_info',id);
        assert.equal(r.profile_match,false,id);
    }
    assert.equal(read('findSchemeByName("tribal overseas scholarship").id'),'tn-adw-overseas-scholarship');
    assert.match(read('VERIFIED_SCHEMES["tn-adw-overseas-scholarship"].description.en'),/₹36 lakh.*₹24 lakh/);
    assert.match(read('VERIFIED_SCHEMES["tn-st-girls-incentive"].description.en'),/no income ceiling/);
    assert.match(read('VERIFIED_SCHEMES["tn-st-prematric"].description.en'),/classes 9–10/);
});

test('every catalog entry has trilingual application and document guidance with HTTPS evidence', () => {
    const missing = read(`Object.entries(VERIFIED_SCHEMES).filter(([id,s]) => {
        const g = SCHEME_GUIDES[id];
        return !g || !g.sourceUrl?.startsWith('https://') || !s.officialUrl?.startsWith('https://') ||
          ['en','ta','hi'].some(l => !s.name?.[l] || !s.description?.[l] || !g.apply?.[l]?.length || !g.documents?.[l]?.length);
    }).map(([id])=>id)`);
    assert.deepEqual(Array.from(missing), []);
    assert.match(read('SCHEME_GUIDES["pm-surya-ghar"].apply.en[0]'), /paused/);
    assert.match(read('SCHEME_GUIDES["tn-free-laptop"].apply.en[0]'), /not a separate current application/);
    assert.match(read('SCHEME_GUIDES["atal-pension"].apply.en[0]'), /income-tax/);
    assert.match(read('SCHEME_GUIDES["sukanya-samriddhi"].apply.en[1]'), /not a cash grant/);
});

test('solar registration pause is visible to catalog readers before opening details', () => {
    const source = fs.readFileSync(path.join(__dirname,'..','frontend','app.js'),'utf8');
    const statusFn = source.slice(source.indexOf('function applicationStatusText('),source.indexOf('function makeApplicationStatus('));
    vm.runInContext(statusFn, context);
    assert.match(read('applicationStatusText(VERIFIED_SCHEMES["pm-surya-ghar"],"en")'),/paused/);
    assert.match(read('applicationStatusText(VERIFIED_SCHEMES["pm-surya-ghar"],"ta")'),/நிறுத்தப்பட்டுள்ளன/);
    assert.match(read('applicationStatusText(VERIFIED_SCHEMES["pm-surya-ghar"],"hi")'),/रुके हैं/);
    assert.match(read('VERIFIED_SCHEMES["pm-surya-ghar"].description.en'),/pause in new applications/);
    assert.match(read('VERIFIED_SCHEMES["pm-surya-ghar"].description.en'),/availability could not be independently confirmed/);
    assert.equal(read('VERIFIED_SCHEMES["pm-surya-ghar"].officialUrl'),'https://pmsuryaghar.gov.in/');
    assert.match(read('VERIFIED_SCHEMES["pm-surya-ghar"].statusSourceUrl'),/pib.gov.in.*2351419/);
});

test('TN marriage, maternity and farm machinery guides avoid inferred personal circumstances', () => {
    const ids=['tn-dharmambal-remarriage','tn-maniammaiyar-widow-daughter','tn-therasa-orphan-marriage','tn-intercaste-marriage','tn-muthulakshmi-maternity','tn-farm-mechanisation'];
    for(const id of ids) {
        const r=read(`checkEligibility({state:"Tamil Nadu",age:25,gender:"female",occupation:"farmer",annualFamilyIncome:40000},VERIFIED_SCHEMES["${id}"],"en")`);
        assert.equal(r.status,['tn-dharmambal-remarriage','tn-farm-mechanisation','tn-maniammaiyar-widow-daughter','tn-therasa-orphan-marriage','tn-intercaste-marriage','tn-muthulakshmi-maternity'].includes(id)?'need_more_info':'catalog_only',id);
        assert.equal(r.profile_match,false,id);
        assert.equal(r.eligible,false,id);
    }
    assert.match(read('SCHEME_GUIDES["tn-dharmambal-remarriage"].apply.en[0]'),/SWL-105/);
    assert.match(read('SCHEME_GUIDES["tn-therasa-orphan-marriage"].apply.en[0]'),/SWL-104/);
    assert.match(read('VERIFIED_SCHEMES["tn-intercaste-marriage"].description.en'),/conflicting education/);
    assert.match(read('SCHEME_GUIDES["tn-muthulakshmi-maternity"].apply.en[0]'),/RCH ID/);
    assert.match(read('SCHEME_GUIDES["tn-farm-mechanisation"].apply.en[1]'),/before making a purchase/);
});

test('separate named schemes are ambiguous instead of silently selecting the longest name',()=>{
    for(const query of ['PM-KISAN and PMAY','PMAY vs PM-KISAN','documents for PM-KISAN and PMAY']){
        const matches=Array.from(read('findSchemeMatches('+JSON.stringify(query)+').map(x=>x.id)'));
        assert.deepEqual(new Set(matches),new Set(['pm-kisan','pmay']));
        assert.equal(read('findSchemeByName('+JSON.stringify(query)+')'),null);
        assert.equal(read('isPotentialScam('+JSON.stringify(query)+')'),false);
    }
    assert.deepEqual(Array.from(read('findSchemeMatches("PM-KISAN Maandhan").map(x=>x.id)')),['pm-kisan-maandhan']);
    assert.deepEqual(Array.from(read('findSchemeMatches("PM-KISAN and PM-KISAN").map(x=>x.id)')),['pm-kisan']);
});

test('annual income parser rejects ranges, compound amounts, malformed grouping and nonannual periods',()=>{
    const income=(text,bare=false)=>read('parseAnnualFamilyIncome('+JSON.stringify(text)+',{bare:'+bare+'})');
    for(const answer of [
        '2 to 4 lakh','2 lakh 50 thousand','2 lakh and 50 thousand','2 lakh, 50 thousand',
        '2,3','20,000 per month','2 lakh or 3 lakh','2 lakh monthly', '2 லட்சம் முதல் 4 லட்சம்',
        '2 लाख से 4 लाख','2 lakh approximately','2 lakh or more'
    ]) {
        assert.equal(income(answer,true),null,answer);
        assert.equal(income('annual family income '+answer),null,answer);
    }
    assert.equal(income('annual income 2 lakh, annual income 4 lakh'),null);
    for(const [answer,n] of [['₹2,00,000',200000],['2.5 lakh',250000],['2 lakh rupees',200000],['ரெண்டு லட்சம்',200000],['दो लाख',200000],['0',0]]) {
        assert.equal(income(answer,true),n,answer);
        assert.equal(income('annual family income '+answer),n,answer);
    }
    assert.equal(income('age 21, student, annual income 2 lakh, I live in a village'),200000);
});

test('ambiguous age and third-person or negated profile facts are not inferred as applicant details',()=>{
    const parse=text=>read('parseUserInput('+JSON.stringify(text)+',"en")');
    for(const text of ['age 21 or 25','age 21 and age 25','age 21 to 25','age 21-25','21 to 25 years old','-21 years old','age 21, correction age 25','I am not 21 years old']) assert.equal(parse(text).age,null,text);
    const family=parse('My father is a 65 years old male farmer from Tamil Nadu');
    for(const field of ['age','occupation','gender','state']) assert.equal(family[field],null,field);
    const negative=parse('I am not a farmer, not male, not from Kerala');
    for(const field of ['occupation','gender','state']) assert.equal(negative[field],null,field);
    assert.equal(parse('என் அப்பா விவசாயி, வயது 65').occupation,null);
    assert.equal(parse('मेरे पिता किसान हैं, उम्र 60').age,null);
    assert.equal(parse('My age is 21, female, student from Tamil Nadu').age,21);
    assert.equal(read('parseResidence("not rural",{bare:true})'),null);
    assert.equal(read('parseResidence("My mother lives in a village",{bare:true})'),null);
    assert.equal(read('parseResidence("city scheme",{bare:true})'),null);
    assert.equal(read('parseResidence("rural",{bare:true})'),'rural');
    assert.equal(read('parseResidence("I live in a city",{bare:true})'),'urban');
});

test('voice age rejects conflicting bare numbers and preserves ordinary self introduction',()=>{
    const age=text=>read('parseUserInput('+JSON.stringify(text)+',"en").age');
    for(const text of ['I am 21 and 35','age 21, 25','21 years old, 25','age 21/25','age 21 & 25','21/25 years old']) assert.equal(age(text),null,text);
    for(const text of ['I am 21 and a student','I am 21 from Tamil Nadu','age 21, student','21 years old, annual family income 200000']) assert.equal(age(text),21,text);
});

test('full profile income must explicitly specify annual period; monthly statements remain unresolved',()=>{
    const income=(text,bare=false)=>read('parseAnnualFamilyIncome('+JSON.stringify(text)+',{bare:'+bare+'})');
    for(const text of ['family income 2 lakh','पारिवारिक आय 2 लाख','monthly family income 20000','not annual income 2 lakh','monthly annual income 2 lakh']) assert.equal(income(text),null,text);
    for(const text of ['family income 2 lakh per year','annual family income 2 lakh','पारिवारिक आय 2 लाख सालाना','family annual income 2 lakh']) assert.equal(income(text),200000,text);
    assert.equal(income('2 lakh',true),200000);
    assert.equal(income('family income 2 lakh',true),200000);
    assert.equal(income('monthly family income 2 lakh',true),null);
});

test('every decision uses scheme-specific guide documents, not a universal generic list', () => {
    const bad=read(`Object.entries(VERIFIED_SCHEMES).flatMap(([id,s])=>['en','ta','hi'].filter(lang=>{
        const expected=SCHEME_GUIDES[id].documents[lang];
        const actual=checkEligibility({age:21,state:'Tamil Nadu',occupation:'student',gender:'female'},s,lang).missing_documents;
        return JSON.stringify(expected)!==JSON.stringify(actual);
    }).map(lang=>id+':'+lang))`);
    assert.deepEqual(Array.from(bad),[]);
    const senior=read('checkEligibility({age:70},VERIFIED_SCHEMES["ayushman-bharat"],"en")');
    assert.deepEqual(Array.from(senior.missing_documents),Array.from(read('SCHEME_GUIDES["ayushman-bharat"].variants.seniorPmjay.documents.en')));
    assert.equal('confidence' in senior,false);
    assert.equal(senior.rule_coverage.officialChecks,1);
});

test('age alone never confirms banking, pension or job-role-specific programme eligibility',()=>{
    for(const id of ['pmjdy','pmjjby','pmsby','atal-pension','pmkvy']){
        const r=read('checkEligibility({age:25},VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
        assert.equal(r.status,'verify_official',id);
        assert.equal(r.eligible,false,id);
        assert.ok(r.unchecked_fields.includes('sourceRules'),id);
        assert.equal(r.profile_match,false,id);
    }
});

test('Tamil student school-history rules distinguish government, Tamil-medium aided and unverified pathways',()=>{
    const student={age:21,gender:'female',occupation:'student',state:'Tamil Nadu',courseType:'engineering'};
    const check=(id,extra)=>read('checkEligibility('+JSON.stringify({...student,...extra})+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
    assert.equal(check('pudhumai-penn',{govtSchoolHistory:'yes'}).status,'verify_official');
    assert.equal(check('pudhumai-penn',{govtSchoolHistory:'aided_tamil'}).status,'verify_official');
    assert.equal(check('pudhumai-penn',{govtSchoolHistory:'no'}).status,'not_eligible');
    assert.equal(check('pudhumai-penn',{govtSchoolHistory:'no',courseType:'diploma'}).status,'verify_official');
    assert.equal(check('pudhumai-penn',{courseType:'postgraduate'}).status,'not_eligible');
    assert.equal(check('tn-govt-school-75-fee-waiver',{govtSchoolHistory:'aided_tamil'}).status,'not_eligible');
    assert.equal(check('vetri-laptop',{institutionType:'other'}).status,'verify_official');
});

test('TNEA supports explicit admission and sibling checks without guessing seat allocation',()=> {
    const p={age:21,occupation:'student',gender:'male',state:'Tamil Nadu',courseType:'engineering',institutionType:'private',govtSchoolHistory:'yes',firstGraduate:'yes',parentIncomeBelow8L:'yes'};
    const check=(id,f={})=>read('checkEligibility('+JSON.stringify({...p,...f})+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
    for(const id of ['tn-first-graduate','tn-govt-school-75-fee-waiver','tn-aicte-tfw']){
        const unknown=check(id);
        assert.equal(unknown.status,'verify_official');
        assert.ok(unknown.criterion_results.some(x=>x.field==='counsellingAdmission'&&x.status==='missing'));
        assert.equal(check(id,{counsellingAdmission:'no'}).status,'not_eligible');
        assert.equal(check(id,{counsellingAdmission:'yes'}).status,'verify_official');
    }
    assert.equal(check('tn-first-graduate',{siblingConcession:'yes'}).status,'not_eligible');
    assert.equal(check('tn-first-graduate',{siblingConcession:'no',counsellingAdmission:'yes'}).status,'verify_official');
    assert.equal(check('tn-aicte-tfw',{parentIncomeBelow8L:null}).status,'need_more_info');
    assert.ok(check('tn-aicte-tfw',{parentIncomeBelow8L:null}).missing_fields.includes('parentIncomeBelow8L'));
});

test('job-specific gates never infer income, payroll or state-government pension from occupation',()=>{
 const run=(id,p)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
 const worker={age:32,state:'Tamil Nadu',occupation:'daily-wage-worker',gender:'male',annualFamilyIncome:150000};
 assert.equal(run('pm-shram-yogi-maandhan',worker).status,'need_more_info');
 assert.equal(run('pm-shram-yogi-maandhan',{...worker,informalWorker:'yes',monthlyIncome15k:'yes',incomeTaxpayer:'no'}).status,'verify_official');
 assert.equal(run('pm-shram-yogi-maandhan',{...worker,informalWorker:'yes',monthlyIncome15k:'no',incomeTaxpayer:'no'}).status,'not_eligible');
 assert.equal(run('pm-shram-yogi-maandhan',{...worker,age:41,informalWorker:'yes',monthlyIncome15k:'yes',incomeTaxpayer:'no'}).status,'not_eligible');
 assert.equal(run('e-shram-registration',{...worker,informalWorker:'no'}).status,'not_eligible');
 assert.equal(run('e-shram-registration',{...worker,informalWorker:'yes'}).status,'need_more_info');
 assert.equal(run('e-shram-registration',{...worker,informalWorker:'yes',incomeTaxpayer:'yes'}).status,'not_eligible');
 const emp={age:24,state:'Tamil Nadu',occupation:'private-employee'};
 assert.equal(run('pm-viksit-bharat-rozgar',emp).status,'need_more_info');
 assert.equal(run('pm-viksit-bharat-rozgar',{...emp,firstEpfJob:'yes',epfJoiningWage:'yes',epfSixMonths:'no'}).status,'not_eligible');
 assert.equal(run('pm-viksit-bharat-rozgar',{...emp,firstEpfJob:'yes',epfJoiningWage:'yes',epfSixMonths:'yes'}).status,'verify_official');
 assert.equal(run('employees-state-insurance',{...emp,esiInsured:'yes'}).status,'verify_official');
 const gov={...emp,age:30,occupation:'government-employee'};
 assert.equal(run('tn-nhis-employee-2026',gov).status,'need_more_info');
 assert.equal(run('tn-nhis-employee-2026',{...gov,tnStateEmployee:'yes'}).status,'verify_official');
 assert.equal(run('tn-nhis-employee-2026',{...gov,tnStateEmployee:'yes',state:'Kerala'}).status,'not_eligible');
 const retired={...gov,age:65,occupation:'retired'};
 assert.equal(run('tn-nhis-pensioner-2026',retired).status,'need_more_info');
 assert.equal(run('tn-nhis-pensioner-2026',{...retired,tnStatePensioner:'yes'}).status,'verify_official');
 assert.equal(run('tn-nhis-pensioner-2026',{...retired,tnStatePensioner:'no'}).status,'not_eligible');
 const woman={age:30,state:'Tamil Nadu',occupation:'housewife',gender:'female'};
 assert.equal(run('tn-twees',woman).status,'need_more_info');
 assert.equal(run('tn-twees',{...woman,newEnterprise:'yes'}).status,'verify_official');
 assert.equal(run('tn-twees',{...woman,newEnterprise:'no'}).status,'not_eligible');
});
test('representative stated profiles across all twelve occupations find relevant conditional schemes',()=>{
 const cases=[
 ['farmer','pm-kisan',{familyLand:'yes',age:32}],
 ['student','vetri-laptop',{age:21,institutionType:'government',courseType:'engineering',studyYear:4}],
 ['unemployed','tn-unemployment-assistance',{age:25,annualFamilyIncome:50000}],
 ['self-employed','pm-shram-yogi-maandhan',{age:30,informalWorker:'yes',monthlyIncome15k:'yes',incomeTaxpayer:'no'}],
 ['business','nps-traders-maandhan',{age:30,traderEligible:'yes'}],
 ['entrepreneur','mudra',{age:30}],
 ['private-employee','employees-state-insurance',{age:25,esiInsured:'yes'}],
 ['government-employee','tn-nhis-employee-2026',{age:35,tnStateEmployee:'yes'}],
 ['daily-wage-worker','e-shram-registration',{age:35,informalWorker:'yes',incomeTaxpayer:'no'}],
 ['housewife','tn-twees',{age:36,gender:'female',newEnterprise:'yes'}],
 ['retired','tn-nhis-pensioner-2026',{age:66,tnStatePensioner:'yes'}],
 ['other','pmjdy',{age:30,hasBankAccount:'no'}]
 ];
 for(const [occupation,id,details] of cases){
  const p={state:'Tamil Nadu',occupation,gender:'male',...details};
  const r=read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
  assert.equal(r.profile_match,true,occupation+' '+id);
  assert.equal(r.status,'verify_official',occupation+' '+id);
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  for(const l of ['en','ta','hi'])assert.ok(g.documents[l].length&&g.apply[l].length,id);
 }
 assert.equal(read('checkEligibility({age:30,occupation:"other",hasBankAccount:"yes"},VERIFIED_SCHEMES.pmjdy,"en").profile_match'),false);
 assert.equal(read('checkEligibility({age:30,occupation:"other",insuranceAccount:"yes"},VERIFIED_SCHEMES.pmsby,"en").profile_match'),true);
});

test('workers board claims require explicit membership and relevant facts, not occupation alone',()=>{
 const run=(id,p)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
 const pension={age:65,state:'Tamil Nadu',occupation:'retired',gender:'male'};
 const worker={...pension,age:40,occupation:'daily-wage-worker'};
 const student={...pension,age:21,occupation:'student',courseType:'engineering'};
 assert.equal(run('tn-uwwb-pension',pension).status,'need_more_info');
 assert.equal(run('tn-uwwb-pension',{...pension,boardMembership:'no'}).status,'not_eligible');
 assert.equal(run('tn-uwwb-pension',{...pension,boardMembership:'yes'}).status,'verify_official');
 assert.equal(run('tn-uwwb-pension',{...pension,age:59,boardMembership:'yes'}).status,'not_eligible');
 assert.equal(run('tn-uwwb-pension',{...pension,state:'Kerala',boardMembership:'yes'}).status,'not_eligible');
 assert.equal(run('tn-uwwb-spectacles',{...worker,boardMembership:'yes'}).status,'need_more_info');
 assert.equal(run('tn-uwwb-spectacles',{...worker,boardMembership:'yes',boardSpectacles:'no'}).status,'not_eligible');
 assert.equal(run('tn-uwwb-spectacles',{...worker,boardMembership:'yes',boardSpectacles:'yes'}).status,'verify_official');
 assert.equal(run('tn-uwwb-higher-education',student).status,'need_more_info');
 assert.equal(run('tn-uwwb-higher-education',{...student,parentBoardEducation:'yes'}).status,'verify_official');
 assert.equal(run('tn-uwwb-higher-education',{...student,courseType:'school',parentBoardEducation:'yes'}).status,'not_eligible');
 assert.match(read('SCHEME_GUIDES["tn-uwwb-spectacles"].documents.en.join(" ")'),/MICR/);
});
test('BC free education routes use exact tracks, parental income, first graduate and quota',()=>{
 const p={age:20,occupation:'student',state:'Tamil Nadu',institutionType:'government',bcCommunity:'yes',bcCourseTrack:'degree3'};
 const check=(id,profile)=>read('checkEligibility('+JSON.stringify(profile)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
 assert.equal(check('tn-bc-ug-free',{...p,annualFamilyIncome:3000000,firstGraduate:'no'}).status,'verify_official');
 assert.equal(check('tn-bc-ug-free',{...p,bcCommunity:null}).status,'need_more_info');
 assert.equal(check('tn-bc-ug-free',{...p,bcCommunity:'no'}).status,'not_eligible');
 assert.equal(check('tn-bc-ug-free',{...p,institutionType:'private'}).status,'not_eligible');
 const poly={...p,bcCourseTrack:'poly3',parentIncomeAtMost250k:'yes',firstDiplomaGraduate:'yes'};
 assert.equal(check('tn-bc-polytechnic-free',poly).status,'verify_official');
 assert.equal(check('tn-bc-polytechnic-free',{...poly,parentIncomeAtMost250k:null,annualFamilyIncome:100000}).status,'need_more_info');
 assert.equal(check('tn-bc-polytechnic-free',{...poly,firstDiplomaGraduate:'no'}).status,'not_eligible');
 const prof={...p,bcCourseTrack:'prof4',institutionType:'private',parentIncomeAtMost250k:'yes',firstGraduate:'yes'};
 assert.equal(check('tn-bc-professional-free',prof).status,'need_more_info');
 assert.equal(check('tn-bc-professional-free',{...prof,governmentQuota:'no'}).status,'not_eligible');
 assert.equal(check('tn-bc-professional-free',{...prof,governmentQuota:'yes'}).status,'verify_official');
 assert.equal(check('tn-bc-professional-free',{...prof,governmentQuota:'yes',state:'Kerala'}).status,'not_eligible');
 assert.equal(check('tn-bc-postmatric',prof).status,'need_more_info');
 assert.equal(check('tn-bc-postmatric',{...prof,scopeBCPostCourse:'yes',scopeBCPostInstitution:'yes'}).status,'verify_official');
});
test('handloom schemes use verified membership, no guess from occupation or age',()=>{
 const p={age:64,state:'Tamil Nadu',occupation:'retired'};
 const check=(id,x)=>read('checkEligibility('+JSON.stringify(x)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
 assert.equal(check('tn-handloom-old-age-pension',p).status,'need_more_info');
 assert.equal(check('tn-handloom-old-age-pension',{...p,handloomSavingsMember:'yes'}).status,'verify_official');
 assert.equal(check('tn-handloom-old-age-pension',{...p,handloomSavingsMember:'no'}).status,'not_eligible');
 assert.equal(check('tn-handloom-old-age-pension',{...p,age:59,handloomSavingsMember:'yes'}).status,'not_eligible');
 assert.equal(check('tn-handloom-old-age-pension',{...p,state:'Kerala',handloomSavingsMember:'yes'}).status,'not_eligible');
 assert.equal(check('tn-handloom-savings-security',{...p,handloomCoopMember:'yes'}).status,'verify_official');
 assert.equal(check('tn-handloom-family-pension',p).status,'need_more_info');
 assert.equal(check('tn-mgr-handloom-scholarship',{...p,occupation:'student'}).status,'need_more_info');
 const a=read('SCHEME_GUIDES["tn-handloom-old-age-pension"]'), b=read('SCHEME_GUIDES["tn-handloom-family-pension"]');
 assert.match(a.documents.en.join(' '),/admission order/i);assert.match(b.documents.en.join(' '),/Death certificate of weaver/);
 assert.doesNotMatch(a.documents.en.join(' '),/Death certificate/);
 assert.equal(a.documentEvidence,'published');assert.match(b.documentsSourceSection,/row 35/);
});
test('new enterprise and street vendor routes require explicit scheme-specific answers',()=>{
 const p={age:28,occupation:'self-employed',state:'Tamil Nadu'};
 const check=(id,x)=>read('checkEligibility('+JSON.stringify(x)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
 assert.equal(check('pm-vishwakarma',p).status,'need_more_info');
 assert.equal(check('pm-vishwakarma',{...p,pmvTrade:'yes',pmvFamilyClear:'yes',pmvLoanClear:'yes'}).status,'verify_official');
 assert.equal(check('pm-vishwakarma',{...p,pmvTrade:'yes',pmvFamilyClear:'no',pmvLoanClear:'yes'}).status,'not_eligible');
 assert.equal(check('pm-vishwakarma',{...p,age:17,pmvTrade:'yes',pmvFamilyClear:'yes',pmvLoanClear:'yes'}).status,'not_eligible');
 assert.equal(check('pm-svanidhi',{...p,streetVendor:'yes'}).status,'verify_official');
 assert.equal(check('pm-svanidhi',{...p,streetVendor:'no'}).status,'not_eligible');
 assert.equal(check('pm-employment-generation',{...p,newEnterprise:'yes',pmegpBasic:'yes'}).status,'verify_official');
 assert.equal(check('pm-employment-generation',{...p,newEnterprise:'yes',pmegpBasic:'no'}).status,'not_eligible');
 assert.equal(check('national-apprenticeship-naps2',{...p,occupation:'student'}).status,'need_more_info');
 assert.equal(check('national-apprenticeship-naps2',{...p,occupation:'student',scopeNAPSNonGovtEmployer:'yes',scopeNAPSRegAge:'18to35'}).status,'verify_official');
 const a=read('SCHEME_GUIDES["pmjjby"]'),b=read('SCHEME_GUIDES["pmsby"]');
 assert.match(a.documents.en.join(' '),/life insurance/);assert.match(b.documents.en.join(' '),/accident insurance/);
 assert.notEqual(a.documentsSourceUrl,b.documentsSourceUrl);
});

test('rural skills and livelihood routes require rural residence and never guarantee admission',()=>{
 for(const id of ['ddu-gky','rseti','day-nrlm-shg']){
  const check=residence=>read('checkEligibility('+JSON.stringify({age:25,occupation:'unemployed',gender:'female',residence})+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
  assert.equal(check('urban').status,'not_eligible',id);
  assert.equal(check('rural').status,'verify_official',id);
  assert.equal(check(null).status,'need_more_info',id);
  assert.ok(check(null).missing_fields.includes('residence'),id);
 }
 assert.equal(read('checkEligibility({age:46,occupation:"unemployed",gender:"female",residence:"rural"},VERIFIED_SCHEMES["ddu-gky"],"en").status'),'not_eligible');
});

test('Kerala employment loan screening never guarantees bank sanction',()=>{
 const check=(id,profile)=>read('checkEligibility('+JSON.stringify(profile)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
 const base={age:30,occupation:'unemployed',gender:'female',state:'Kerala',annualFamilyIncome:90000};
 assert.equal(check('kl-kesru',base).status,'verify_official');
 assert.equal(check('kl-kesru',{...base,occupation:'student'}).status,'not_eligible');
 assert.equal(check('kl-kesru',{...base,state:'Tamil Nadu'}).status,'not_eligible');
 assert.equal(check('kl-kesru',{...base,annualFamilyIncome:100001}).status,'not_eligible');
 assert.equal(check('kl-job-club',{...base,age:49}).status,'verify_official');
 assert.equal(check('kl-navajeevan',{...base,age:60}).status,'verify_official');
 assert.equal(check('kl-navajeevan',{...base,age:40}).status,'not_eligible');
 assert.equal(check('kl-saranya',base).status,'need_more_info');
 assert.equal(check('kl-kaivalya',base).status,'need_more_info');
});

test('Karnataka schemes do not certify uncollected employment history, cards or conflicting loan conditions',()=>{
 const base={age:25,state:'Karnataka',occupation:'unemployed',gender:'female'};
 const check=(id,p)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
 assert.equal(check('ka-yuva-nidhi',base).status,'verify_official');
 assert.equal(check('ka-yuva-nidhi',{...base,state:'Tamil Nadu'}).status,'not_eligible');
 assert.equal(check('ka-yuva-nidhi',{...base,occupation:'student'}).status,'not_eligible');
 assert.equal(check('ka-anna-bhagya',base).status,'need_more_info');
 assert.equal(check('ka-udyogini',base).status,'catalog_only');
});

test('Kerala pension category screening does not infer disability, widowhood or welfare membership',()=>{
 const base={age:65,state:'Kerala',occupation:'retired',gender:'female',annualFamilyIncome:90000};
 const check=(id,p)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
 assert.equal(check('kl-old-age-pension',base).status,'verify_official');
 assert.equal(check('kl-old-age-pension',{...base,state:'Tamil Nadu'}).status,'not_eligible');
 assert.equal(check('kl-old-age-pension',{...base,age:59}).status,'not_eligible');
 assert.equal(check('kl-old-age-pension',{...base,annualFamilyIncome:100001}).status,'not_eligible');
 for(const id of ['kl-widow-pension','kl-disability-pension','kl-unmarried-women-pension','kl-agricultural-labour-pension']){assert.equal(check(id,base).status,'need_more_info');assert.equal(check(id,base).eligible,false);}
});

test('localized rejection reasons isolate actual failed conditions, preserve unknown and official rows',()=>{
    for(const lang of ['en','ta','hi']){
        const assess=(id,p)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
        const profile={age:16,occupation:'student',gender:'female',state:'Tamil Nadu',scopeClassXI:'no',scopeBicycleSchool:'no',scopeResidentialSchool:'yes'};
        const result=assess('tn-free-bicycle',profile);
        assert.equal(result.status,'not_eligible');
        const failures=result.criterion_results.filter(r=>r.status==='not_matched');
        assert.equal(failures.length,3);
        const [xi,school,hostel]=failures.map(r=>r.reason);
        assert.ok(xi.includes({en:'not currently studying in Class XI',ta:'தற்போது 11ஆம் வகுப்பில் படிக்கவில்லை',hi:'अभी कक्षा XI में नहीं पढ़ रहे'}[lang]),xi);
        assert.ok(school.includes({en:'Required answer: Yes',ta:'தேவையான பதில்: ஆம்',hi:'ज़रूरी उत्तर: हाँ'}[lang]),school);
        assert.ok(hostel.includes({en:'Your answer: Yes. Required answer: No',ta:'உங்கள் பதில்: ஆம். தேவையான பதில்: இல்லை',hi:'आपका उत्तर: हाँ। ज़रूरी उत्तर: नहीं'}[lang]),hostel);
        assert.ok(failures.every(r=>result.explanation.includes(r.reason)));
        for(const row of result.criterion_results.filter(r=>r.status!=='not_matched'&&r.reason))assert.ok(!result.explanation.includes(row.reason));
        const unknown=assess('tn-free-bicycle',{...profile,scopeClassXI:'',scopeBicycleSchool:'yes',scopeResidentialSchool:'no'});
        assert.equal(unknown.status,'need_more_info');assert.equal(unknown.criterion_results.find(r=>r.field==='scopeClassXI').status,'missing');
        const p={age:40,state:'Tamil Nadu',occupation:'self-employed',scopeKKTTrade:'none'};
        const none=assess('tn-kalaignar-kaivinai',p);
        const reason=none.criterion_results.find(r=>r.field==='scopeKKTTrade');
        assert.equal(reason.status,'not_matched');assert.ok(reason.reason.includes(read('SCOPED_RULE_FIELDS.scopeKKTTrade.options.none['+JSON.stringify(lang)+']')));
        const unsure=assess('tn-kalaignar-kaivinai',{...p,scopeKKTTrade:'unsure'});
        assert.equal(unsure.criterion_results.find(r=>r.field==='scopeKKTTrade').status,'missing');
        const typed=assess('tn-first-graduate',{...profile,age:20,courseType:'diploma',firstGraduate:'no',siblingConcession:'yes',counsellingAdmission:'yes'});
        assert.equal(typed.status,'not_eligible');
        const course=typed.criterion_results.find(r=>r.field==='courseType');
        assert.equal(course.status,'not_matched');assert.ok(course.reason.includes(read('rejectionAnswer("courseType","diploma",'+JSON.stringify(lang)+')')));
        assert.ok(course.reason.includes('B.E./B.Tech.'));
        assert.ok(typed.explanation.includes(course.reason));
        const matched=typed.criterion_results.filter(r=>r.status==='matched'&&r.reason);
        assert.ok(matched.every(r=>!typed.explanation.includes(r.reason)));
    }
});

test('voice parses explicit Tamil/Tanglish and English/Hindi word ages and gendered student self-description without guessing',()=>{
    const parse=(speech,lang='en')=>read('parseUserInput('+JSON.stringify(speech)+','+JSON.stringify(lang)+')');
    for(const lang of ['en','ta','hi']){
        for(const speech of ['எனக்கு வயது 21, நான் மாணவன், தமிழ்நாடு','எனக்கு இருபத்தொன்று வயது, நான் மாணவன், தமிழ்நாடு','எனக்கு வயசு இருபத்தி ஒண்ணு, நான் மாணவனாக இருக்கிறேன், தமிழ்நாடு','enakku vayasu irupathi onnu, naan maanavan Tamil Nadu','I am twenty-one years old, male student from Tamil Nadu','मेरी उम्र इक्कीस साल है, मैं छात्र हूं, तमिलनाडु']){
            const p=parse(speech,lang);
            assert.equal(p.age,21,speech);assert.equal(p.occupation,'student',speech);assert.equal(p.gender,speech.includes(' male ')?'male':null,speech);
            assert.equal(read('normalizeEligibilityState('+JSON.stringify(p.state)+')'),'tamilnadu');
        }
        assert.equal(parse('வயது முப்பத்தி ரெண்டு',lang).age,32);
        assert.equal(parse('வயது நாற்பத்தைந்து',lang).age,45);
        assert.equal(parse('I am thirty five and a student',lang).age,35);
        assert.equal(parse('मेरा नाम रवि, उम्र पैंतीस साल',lang).age,35);
        const female=parse('எனக்கு வயசு இருபத்தி இரண்டு, நான் மாணவி',lang);
        assert.equal(female.age,22);assert.equal(female.occupation,'student');assert.equal(female.gender,null);
        for(const [speech,gender] of [['நான் மாணவன், நான் ஆண்','male'],['நான் மாணவி, நான் பெண்','female'],['मैं छात्र हूं, पुरुष','male'],['मैं छात्रा हूं, महिला','female'],['student, gender male','male']])assert.equal(parse(speech,lang).gender,gender,speech);
        const neutral=parse('naan student from Tamil Nadu',lang);assert.equal(neutral.gender,null);assert.equal(neutral.occupation,'student');
        const only=parse('தமிழ்நாடு',lang);assert.equal(only.age,null);assert.equal(only.occupation,null);assert.equal(only.gender,null);
        for(const speech of ['age twenty one or twenty five','age twenty one to twenty five','age twenty one, twenty five','age twenty one lakh','age twenty one thirty','age twenty one point five','age twenty something','around twenty one years old','எனக்கு வயது இருபத்தொன்று அல்லது இருபத்தைந்து','उम्र इक्कीस या पच्चीस','age twenty-one and age 25','I am not twenty one years old','My father is twenty one years old and is a student','என் அப்பா இருபத்தொன்று வயது மாணவன்','en appa vayasu irupathi onnu, maanavan','annual income twenty one lakh']){
            assert.equal(parse(speech,lang).age,null,speech);
        }
    }
});

test('natural voice occupations across the supported languages preserve explicit profile facts',()=>{
    const parse=(speech,lang)=>read('parseUserInput('+JSON.stringify(speech)+','+JSON.stringify(lang)+')');
    for(const [lang,speech,occupation] of [
        ['ta','எனக்கு வயது 40 நான் வேலை இல்லை தமிழ்நாடு','unemployed'],
        ['ta','நான் இப்போது வேலை செய்யவில்லை','unemployed'],
        ['ta','வேலை இல்லாதவர்','unemployed'],
        ['ta','நான் தனியார் நிறுவனத்தில் வேலை செய்கிறேன்','private-employee'],
        ['ta','நான் அரசு வேலையில் இருக்கிறேன்','government-employee'],
        ['ta','நான் தினக்கூலி வேலை செய்கிறேன்','worker'],
        ['ta','நான் சுயதொழில் செய்கிறேன்','self_employed'],
        ['ta','நான் கடை வைத்திருக்கிறேன்','business'],
        ['ta','நான் தொழில் முனைவோர்','entrepreneur'],
        ['ta','நான் ஓய்வுபெற்றவர்','senior_citizen'],
        ['ta','நான் இல்லத்தரசி','homemaker'],
        ['ta','நான் விவசாயி','farmer'],
        ['ta','மாணவன்','student'],
        ['ta','பிற தொழில்','other'],
        ['en','I am not employed','unemployed'],
        ['en','I am 40 years old, currently unemployed, Tamil Nadu','unemployed'],
        ['en','I am a small business owner','business'],
        ['ta','naan suya thozhil seiren','self_employed'],
        ['ta','naan arasu velai seiren','government-employee'],
        ['ta','enaku job illa','unemployed'],
        ['hi','मैं नौकरी नहीं करता','unemployed'],
        ['hi','मैं बेरोज़गार हूं','unemployed'],
        ['hi','मैं प्राइवेट कंपनी में काम करता हूं','private-employee'],
        ['hi','मैं सरकारी नौकरी करता हूं','government-employee'],
        ['hi','स्वरोज़गार','self_employed']
    ])assert.equal(parse(speech,lang).occupation,occupation,speech);
    const tamil=parse('எனக்கு வயது 40 நான் வேலை இல்லை தமிழ்நாடு','ta');
    assert.equal(tamil.age,40);assert.equal(tamil.state,'தமிழ்நாடு');assert.equal(tamil.gender,null);
    for(const speech of ['I am not a farmer','My father is not employed','என் அப்பா வேலை இல்லை','நான் விவசாயி இல்லை','मेरे पिता नौकरी नहीं करते','I am not employed and not from Tamil Nadu','I am a student and not employed'])assert.equal(parse(speech,'ta').occupation,null,speech);
});

test('scheme beneficiary mentions and gender-coded roles never imply a gender declaration',()=>{
    const parse=(speech,lang)=>read('parseUserInput('+JSON.stringify(speech)+','+JSON.stringify(lang)+')');
    for(const [lang,speech] of [['ta','எனக்கு வயது 21 தமிழ்நாடு பெண்கள் திட்டம் என்ன'],['ta','பெண் குழந்தை திட்டம்'],['ta','நான் மாணவன் ஆண்கள் திட்டம்'],['hi','महिला योजना'],['en','What schemes for a woman'],['en','female child scheme'],['en','schemes for male student']])assert.equal(parse(speech,lang).gender,null,speech);
    for(const [lang,speech,gender] of [['ta','நான் மாணவன், நான் ஆண்','male'],['ta','நான் பெண், பெண்கள் திட்டம்','female'],['en','I am a female student','female'],['hi','मैं महिला हूं','female']])assert.equal(parse(speech,lang).gender,gender,speech);
});

test('all eleven named primary occupation choices parse in each display language without gender inference',()=>{
    const roles=['farmer','student','unemployed','self_employed','business','entrepreneur','private-employee','government-employee','worker','homemaker','senior_citizen'];
    for(const lang of ['en','ta','hi'])for(const role of roles){
        const label=read('getOccupationLabel('+JSON.stringify(role)+','+JSON.stringify(lang)+')');
        const parsed=read('parseUserInput('+JSON.stringify(label)+','+JSON.stringify(lang)+')');
        assert.equal(parsed.occupation,role,lang+': '+label);
        assert.equal(parsed.gender,null,lang+': '+label);
    }
});

test('all 28 states and 8 union territories display and parse in all supported languages',()=>{
    const rows=read('Object.entries(SCHEME_STATE_LABELS)');
    assert.equal(rows.length,36);
    for(const [key,names] of rows)for(const [index,lang] of ['en','ta','hi'].entries()){
        const name=names[index];
        const canonical=read('normalizeEligibilityState('+JSON.stringify(name)+')');
        assert.equal(canonical,key.replaceAll('_',''),lang+': '+name);
        assert.equal(read('getProfileStateLabel('+JSON.stringify(names[0])+','+JSON.stringify(lang)+')'),name);
        const parsed=read('parseUserInput('+JSON.stringify(name)+','+JSON.stringify(lang)+')');
        assert.equal(read('normalizeEligibilityState('+JSON.stringify(parsed.state)+')'),canonical,lang+': '+name);
        assert.equal(parsed.gender,null,lang+': '+name);
    }
    const multiple=read('parseUserInput("கேரளா மற்றும் தமிழ்நாடு","ta")');assert.equal(multiple.state,null);
    const profile={age:21,occupation:'student',gender:'male',state:'Tamil Nadu'};
    const rule=state=>read('checkEligibility('+JSON.stringify({...profile,state})+',VERIFIED_SCHEMES["vetri-laptop"],"en").status');
    assert.equal(rule('Tamil Nadu'),rule('தமிழ்நாடு'));assert.equal(rule('Tamil Nadu'),rule('तमिलनाडु'));
    assert.equal(rule('Kerala'),rule('கேரளா'));assert.notEqual(rule('Tamil Nadu'),rule('Kerala'));
});
