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
    for(const name of ['config','scheme-expansion','schemes','eligibility','scheme-guides','i18n','scheme-images','tamil-prompts','evidence-index','recommendation-retrieval','citizen-tools','app']){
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
    assert.match(answer,/Direct household \(non-ULA\) intake paused at 72 lakh/);
    assert.match(answer,/No fresh direct slot confirmed/);
    assert.match(h.data().website,/pmsuryaghar\.gov\.in/);
    assert.match(h.ask('documents?'),/Residential consumer account number/);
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

test('published document requirements are distinct, sources are visible, and partial guidance is honest',()=>{
    const h=harness();
    const ids=['tn-dharmambal-remarriage','tn-maniammaiyar-widow-daughter','tn-therasa-orphan-marriage','tn-intercaste-marriage','tn-girl-child-protection','national-apprenticeship-nats'];
    const lists=ids.map(id=>h.read('SCHEME_GUIDES['+JSON.stringify(id)+'].documents.en').join('|'));
    assert.equal(new Set(lists).size,ids.length);
    assert.match(lists[0],/groom’s first marriage/);
    assert.match(lists[2],/Both parents’ death certificates/);
    assert.match(lists[3],/Inter-caste marriage certificate/);
    assert.match(lists[4],/Sterilisation certificate/);
    assert.match(lists[5],/APAAR ID/);
    assert.match(h.ask('NATS documents to be eligible?'),/APAAR ID/);
    assert.equal(h.data().documentSource,'https://nats.education.gov.in/student_register.php');
    assert.match(h.ask('Vetri Laptop documents'),/could not verify a separate official document checklist/);
    assert.match(h.read('SCHEME_GUIDES["tn-bc-ug-free"].documents.en.join(" ")'),/no income or first-graduate/);
    assert.match(h.read('SCHEME_GUIDES["tn-bc-polytechnic-free"].documents.en.join(" ")'),/₹2.5 lakh/);
});
test('natural greetings, Tanglish document requests and open-window questions work without guessing',()=>{
    const h=harness();
    assert.match(h.ask('hi'),/Hello/);
    assert.match(h.ask('enaku enna schemes kedaikum','ta'),/முதலில் உங்கள் விவரங்களைக் கொடுத்து/);
    h.ask('PM-KISAN');
    assert.match(h.ask('enna enna documents venum?','ta'),/ஆதார்/);
    assert.equal(h.scheme(),'pm-kisan');
    assert.match(h.ask('epdi apply panrathu?','ta'),/விண்ணப்பிப்பது எப்படி/);
    h.ask('PM Surya Ghar');
    assert.match(h.ask('deadline?'),/Current slots unconfirmed/);
    h.ask('documents for a new imaginary scheme');
    assert.equal(h.scheme(),null);
    assert.equal(h.data(),null);
    h.read('analysisResults=evaluateDemoSchemes({age:21,gender:"female",occupation:"student",state:"Tamil Nadu"},"en")');
    assert.match(h.ask('which schemes am I eligible for?'),/Schemes for your profile/);
    const answer=h.ask('enakku government scholarship kidaikkuma?', 'ta');
    assert.match(answer,/பொருந்தும் திட்டங்கள்/);
    assert.doesNotMatch(answer,/ஜன் தன்/);
});

test('school-history voice refuses ambiguous yes/no even when internal option values match',()=>{
    const h=harness();
    const control={options:[{value:'',textContent:'Not sure'},{value:'yes',textContent:'Government schools (all classes 6–12)'},{value:'aided_tamil',textContent:'Government-aided schools, Tamil medium'},{value:'no',textContent:'Other school history'}]};
    const parse=speech=>h.read('parseFollowUpAnswer("govtSchoolHistory",'+JSON.stringify(speech)+','+JSON.stringify(control)+')');
    for (const speech of ['yes','no','aama','illa','ஆம்','ஆமா','இல்லை','हाँ','नहीं']) assert.equal(parse(speech),null,speech);
    assert.equal(parse('government school'),'yes');
    assert.equal(parse('tamil medium government aided'),'aided_tamil');
    assert.equal(parse('private school'),'no');
});

test('ordinary question families return distinct grounded answers and context',()=>{
    const h=harness();
    h.ask('PM-KISAN');
    const amount=h.ask('how much money?');
    assert.match(amount,/Benefit \/ amount:/);
    assert.match(amount,/6,000|6000/);
    assert.match(h.ask('what documents do I need?'),/Documents to prepare/);
    assert.match(h.ask('how do I apply?'),/How to apply/);
    const both=h.ask('documents and how to apply');
    assert.match(both,/Documents to prepare/);assert.match(both,/How to apply/);
    assert.match(h.ask('official website?'),/Use the official link below/);
    assert.match(h.ask('video?'),/An official video tutorial is currently unavailable/);
    assert.match(h.ask('video?'),/How to apply/);
    assert.equal(h.data().links.length,0);
    assert.match(h.ask('application fee?'),/fee is not separately verified/);
    assert.match(h.ask('payment date?'),/Individual payment dates/);
    assert.match(h.ask('age limit?'),/age limit|Age:/);
    assert.equal(h.scheme(),'pm-kisan');
    assert.match(h.ask('PM-KISAN what is my account balance?'),/cannot be checked/);
    h.ask('NATS');
    assert.match(h.ask('video?'),/Student registration on NATS/);
    assert.equal(h.data().links.length,3);
    assert.match(h.ask('APAAR required?'),/APAAR ID/);
    h.ask('PM Surya Ghar');
    assert.match(h.ask('when can i apply?'),/new applications paused/i);
    assert.match(h.ask('video?'),/Consumer application/);
    assert.equal(h.data().links.length,3);
    assert.match(h.data().links[0].url,/ybAm15bn6ok/);
    h.ask('Vetri Laptop');
    assert.match(h.ask('video?'),/An official video tutorial is currently unavailable/);
    assert.equal(h.data().links.length,0);
});

test('discovery separates profile matches, official checks, missing facts and people',()=>{
    const h=harness();
    h.read('analysisResults=evaluateDemoSchemes({age:21,gender:"male",occupation:"student",state:"Tamil Nadu",annualFamilyIncome:180000},"en")');
    const answer=h.ask('What scholarships are available for me?');
    assert.match(answer,/Education/);
    assert.match(h.ask('What is Magical Money scheme?'),/could not identify/);
    assert.equal(h.scheme(),null);
    assert.match(answer,/official conditions still need verification/i);
    assert.doesNotMatch(answer,/PM-Kisan/);
    assert.match(h.ask('which schemes for farmers?'),/Agriculture/);
    const farmers=h.ask('which schemes for farmers?');
    assert.match(farmers,/No confirmed profile matches/);
    assert.match(farmers,/More details are needed/);
    assert.match(farmers,/Vetri Magalir Goat Rearing Scheme.*Selected rural scheme village/);
    assert.match(farmers,/Check My Eligibility/);
    assert.doesNotMatch(farmers,/\bscope[A-Z]/);
    assert.match(h.ask('can my mother get PM-KISAN scheme?'),/another person/);
    assert.equal(h.scheme(),null);
    assert.match(h.ask('I am 70 years old, am I eligible for Ayushman Bharat?'),/confirm these new details/);
    assert.match(h.ask('I am 70 years old, what schemes am I eligible for?'),/confirm those details/);
});

test('Tamil Tanglish and Hindi questions cover distinct intents, no fake videos',()=>{
    const h=harness();
    h.ask('PM-KISAN','ta');
    assert.match(h.ask('evlo kedaikum?','ta'),/பலன் \/ தொகை/);
    assert.match(h.ask('வீடியோ','ta'),/தற்போது அதிகாரப்பூர்வ வீடியோ வழிகாட்டி கிடைக்கவில்லை/);
    assert.match(h.ask('இணையதளம்','ta'),/அரசு இணைப்பில்/);
    h.ask('PM-KISAN','hi');
    assert.match(h.ask('वीडियो','hi'),/आधिकारिक वीडियो ट्यूटोरियल उपलब्ध नहीं है/);
    assert.match(h.ask('आय सीमा','hi'),/आय सीमा/);
    assert.match(h.ask('जनमित्र क्या है','hi'),/आवाज़-प्रथम/);
});

test('natural short follow-ups preserve named scheme without guessing a new one',()=>{
    const h=harness();
    h.ask('PM-KISAN');
    assert.match(h.ask('eppo apply?'),/PM-KISAN|PM-Kisan/i);
    assert.equal(h.scheme(),'pm-kisan');
    assert.match(h.ask('varumanam evlo?'),/income/i);
    assert.equal(h.scheme(),'pm-kisan');
    for (const q of ['eppo panam varum?','Application status?','my application status?','track my application?']) {
        assert.match(h.ask(q),/personal application records, cannot be checked/);
        assert.equal(h.scheme(),'pm-kisan',q);
        assert.match(h.data().website,/pmkisan.gov.in/);
    }
    assert.match(h.ask('eppo apply?','ta'),/கிசான்/);
    assert.match(h.ask('varumanam evlo?','ta'),/வருமான/);
    assert.match(h.ask('eppo panam varum?','ta'),/விண்ணப்பப் பதிவுகளை/);
    h.ask('application status for an imaginary programme');
    assert.equal(h.scheme(),null);
    assert.match(h.ask('my application status?'),/Which scheme/);
});

test('retrieval uses verified scheme/topic passages and abstains on unrelated facts',()=>{
 const h=harness();
 assert.match(h.ask('e-Shram registration fee'),/Registration is free/i);
 assert.equal(h.data().links[0].url,'https://eshram.gov.in/faqs');
 assert.match(h.ask('e-Shram last date'),/no closing date/i);
 assert.match(h.ask('e-Shram benefit'),/does not by itself give a cash/i);
 assert.match(h.ask('PM Shram Yogi Maandhan income limit'),/own monthly income of ₹15,000/i);
 assert.match(h.ask('e-Shram registration fee','ta'),/பதிவு இலவசம்/);
 assert.match(h.ask('e-Shram registration fee','hi'),/निःशुल्क/);
 assert.doesNotMatch(h.ask('PM KISAN application fee'),/Registration is free/i);
});

test('expanded evidence is source-specific and preserves approval boundary',()=>{
 const h=harness();
 assert.match(h.ask('labour board pension age limit'),/age 60/i);
 assert.equal(h.data().links.at(-1).url,'https://tnuwwb.tn.gov.in/claims/login');
 assert.match(h.ask('worker higher education deadline'),/before the relevant academic year ends/i);
 assert.match(h.ask('worker spectacles fee'),/claim services are free/i);
 assert.match(h.ask('PM-KISAN benefit'),/₹6,000 annually/);
 assert.match(h.ask('AICTE TFW income limit'),/strictly below ₹8 lakh/i);
 assert.doesNotMatch(h.ask('PM-KISAN registration fee'),/claim services are free/i);
 assert.match(h.ask('worker spectacles fee','ta'),/இலவசம்/);
});

test('chat discovery and named eligibility localize every scoped field and tell citizens how to answer',()=>{
 const h=harness();
 h.read('analysisResults=evaluateDemoSchemes({age:40,gender:"female",occupation:"farmer",state:"Tamil Nadu",annualFamilyIncome:200000,residence:"rural"},"en")');
 for(const [lang,query] of [['en','which schemes for farmers?'],['ta','விவசாயிகளுக்கான திட்டங்கள்'],['hi','किसानों के लिए योजनाएं']]){
   const a=h.ask(query,lang);
   assert.doesNotMatch(a,/\bscope[A-Z]/);
 }
 const a=h.ask('Vetri Magalir Goat Rearing Scheme eligibility','en');
 assert.doesNotMatch(a,/\bscope[A-Z]/);
 assert.match(a,/Selected rural scheme village|Check My Eligibility/);
});
