// Exercise the actual browser script logic in a minimal DOM-free harness.
// No microphone, actual layout, or browser rendering is claimed by these tests.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');

function harness(){
    const ctx=vm.createContext({
        window:{},
        document:{addEventListener(){},getElementById(id){return id==='voice-status-css'?{}:null}},
        URL,console,setTimeout,clearTimeout
    });
    for(const name of ['config','scheme-expansion','schemes','eligibility','scheme-guides','i18n','scheme-images','tamil-prompts','citizen-tools','app']){
        vm.runInContext(fs.readFileSync(path.join(__dirname,'../frontend',name+'.js'),'utf8'),ctx);
    }
    const read=expression=>vm.runInContext(expression,ctx);
    return {
        read,
        ask:(query,lang='en')=>read('localSchemeAnswer('+JSON.stringify(query)+','+JSON.stringify(lang)+')'),
        scheme:()=>read('conversationScheme?.id||null'),
        data:()=>read('lastGroundedAnswer'),
        profile:p=>read('analysisResults={profile:'+JSON.stringify(p)+'}'),
        reset:()=>read('clearCitizenSession()')
    };
}

test('Tamil and Tanglish natural follow-ups keep the correct current scheme',()=>{
    const h=harness();
    h.ask('வெற்றி மடிக்கணினி பற்றி சொல்லுங்கள்','ta');
    assert.equal(h.scheme(),'vetri-laptop');
    for(const prompt of ['இது எனக்கு கிடைக்குமா?','enakku kedaikuma?']){
        assert.match(h.ask(prompt,'ta'),/முதலில் உங்கள் விவரங்களைக் கொடுத்து/);
        assert.equal(h.scheme(),'vetri-laptop');
    }
    for(const prompt of ['எப்படி விண்ணப்பிப்பது?','எங்க apply பண்ணனும்?','epdi apply pannanum?']){
        assert.match(h.ask(prompt,'ta'),/விண்ணப்பிப்பது எப்படி/);
        assert.match(h.data().website,/elcotlaptop\.tn\.gov\.in/);
    }
    assert.match(h.ask('என்னென்ன documents தேவை?','ta'),/ஆவணங்கள்/);
    assert.ok(h.data().audioItems.length);
});

test('Unrecognized new queries clear stale scheme context and source links',()=>{
    const h=harness();
    h.ask('PM-KISAN');
    assert.equal(h.scheme(),'pm-kisan');
    assert.match(h.ask('what documents do I need?'),/PM-Kisan/);
    assert.match(h.ask('documents for an unknown scheme'),/try asking for a scheme by name/);
    assert.equal(h.scheme(),null);
    assert.equal(h.data(),null);
    assert.match(h.ask('documents?'),/try asking for a scheme by name/);
    assert.equal(h.data(),null);
    h.ask('PMJDY'); assert.equal(h.scheme(),'pmjdy');
    assert.match(h.ask('documents?'),/bank/i);
    h.reset();
    assert.equal(h.scheme(),null);
    assert.equal(h.data(),null);
});

test('Hindi dialogue selects the source of the named scheme without confusing similarly named schemes',()=>{
    const h=harness();
    h.ask('मुथुलक्ष्मी रेड्डी मातृत्व सहायता योजना (PICME)','hi');
    assert.equal(h.scheme(),'tn-muthulakshmi-maternity');
    const answer=h.ask('कैसे आवेदन करें?','hi');
    assert.match(answer,/PICME/);
    assert.match(h.data().website,/picme3\.tn\.gov\.in/);
    h.ask('கலப்புத் திருமணம்','ta');
    assert.equal(h.scheme(),'tn-intercaste-marriage');
    assert.match(h.ask('எப்படி விண்ணப்பிப்பது?','ta'),/SWL-106/);
});

test('The actual Q&A path never claims a provisional student match is government approval',()=>{
    const h=harness();
    h.profile({age:21,gender:'female',occupation:'student',state:'Tamil Nadu'});
    const answer=h.ask('Vetri Laptop am I eligible?');
    assert.equal(h.scheme(),'vetri-laptop');
    assert.match(answer,/official conditions still need verification/i);
    assert.match(answer,/official/i);
    assert.notEqual(h.read('checkEligibility(analysisResults.profile, VERIFIED_SCHEMES["vetri-laptop"],"en").eligible'),true);
    h.profile({age:21,gender:'female',occupation:'student',state:'Kerala'});
    assert.match(h.ask('Vetri Laptop am I eligible?'),/do not match the checked rules/i);
});

test('The official solar registration pause is preserved in the grounded application answer',()=>{
    const h=harness();
    const answer=h.ask('How to apply for PM Surya Ghar?');
    assert.match(answer,/New applications were paused/);
    assert.match(h.data().website,/pmsuryaghar\.gov\.in/);
    assert.match(h.ask('documents?'),/Electricity consumer number/);
});

test('multiple schemes ask which scheme first instead of returning a wrong source or inheriting context',()=>{
    const h=harness();
    h.ask('PM-KISAN');
    const result=h.ask('documents for PM-KISAN and PMAY');
    assert.match(result,/more than one scheme/i);
    assert.match(result,/PM-Kisan/i);
    assert.match(result,/Awas/i);
    assert.equal(h.scheme(),null);
    assert.equal(h.data(),null);
    assert.match(h.ask('documents?'),/try asking for a scheme by name/);
    assert.match(h.ask('laptop scheme and Ujjwala'),/more than one scheme/i);
    assert.match(h.ask('வெற்றி மடிக்கணினி மற்றும் மகளிர் உரிமைத் தொகை','ta'),/ஒன்றுக்கு மேற்பட்ட திட்டங்கள்/);
    assert.equal(h.scheme(),null);
    h.ask('PM-KISAN Maandhan');assert.equal(h.scheme(),'pm-kisan-maandhan');
});
