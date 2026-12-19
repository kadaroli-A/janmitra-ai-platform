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
    for (const [id, field] of [['pm-kisan', 'land'], ['pm-kisan-maandhan', 'land'], ['pmay', 'income'], ['ujjwala', 'household'], ['ayushman-bharat', 'household'], ['tn-free-laptop', 'institution']]) {
        const result = read(`checkEligibility({age:23,gender:"female",occupation:"${id === 'tn-free-laptop' ? 'student' : 'farmer'}",state:"Tamil Nadu"}, VERIFIED_SCHEMES[${JSON.stringify(id)}], "en")`);
        assert.equal(result.status, 'verify_official', id);
        assert.equal(result.eligible, false);
        assert.ok(result.unchecked_fields.includes(field), id);
        assert.equal(result.next_steps.length, 0);
    }
});
