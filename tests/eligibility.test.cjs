const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
for (const name of ['schemes', 'eligibility']) {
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
    const classify = state => read('checkEligibility({age:18,occupation:"student",state:' +
        JSON.stringify(state) + '}, VERIFIED_SCHEMES["tn-free-laptop"], "en").status');
    assert.equal(classify(null), 'need_more_info');
    assert.equal(classify('Kerala'), 'not_eligible');
    assert.equal(classify('Tamil Nadu'), 'verify_official');
    assert.equal(classify('தமிழ் நாடு'), 'verify_official');
});

test('manual and free-text occupation labels share the same rules', () => {
    const result = read('checkEligibility({age:30,occupation:"daily-wage-worker"}, VERIFIED_SCHEMES.mudra, "en")');
    assert.equal(result.eligible, true);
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
        assert.equal(result.status, 'verify_official', id);
        assert.equal(result.eligible, false);
        assert.ok(result.unchecked_fields.includes(field), id);
        assert.equal(result.next_steps.length, 0);
    }
});


test('guardian is not graded using the child age or gender', () => {
    const result = read('checkEligibility({age:32,gender:"male"}, VERIFIED_SCHEMES["sukanya-samriddhi"], "en")');
    assert.equal(result.status, 'catalog_only');
    assert.ok(result.unchecked_fields.includes('childAccount'));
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
        const answer = read(`checkEligibility({age:22,occupation:"student",state:"Tamil Nadu",gender:"female"}, VERIFIED_SCHEMES[${JSON.stringify(id)}], "ta")`);
        assert.equal(answer.eligible, false);
        assert.ok(['catalog_only','verify_official'].includes(answer.status));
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
