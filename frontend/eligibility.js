/* ============================================
   JanMitra AI — Eligibility Engine (Enhanced)
   ============================================ */

// ---- Conversation State (Agent Mode) ----
let collectedProfile = {
    age: null,
    occupation: null,
    gender: null,
    state: null,
    schemeName: null
};
let conversationStep = 'idle'; // idle, ask_age, ask_occupation, ask_state, processing, done

/**
 * Reset the conversation state
 */
function resetConversationState() {
    collectedProfile = {
        age: null,
        occupation: null,
        gender: null,
        state: null,
        schemeName: null
    };
    conversationStep = 'idle';
}

/** Extract self-introduction names without interpreting demographics as a name. */
function extractProfileName(text, { bare = false } = {}) {
    const clean = String(text || '').trim();
    const prefix = /(?:\b(?:my name is|name is|name\s*:|myself)\s*|(?:என் பெயர்|எனது பெயர்|பெயர்|मेरा नाम|नाम)\s*[:：]?\s*|\b(?:en peru|en peyar|ennoda peru|mera naam)\s*[:：]?\s*)/iu;
    const explicit = prefix.exec(clean);
    let rest = explicit ? clean.slice(explicit.index + explicit[0].length) : '';
    if (!explicit && bare) rest = clean;
    if (!rest) return '';
    // Speech transcripts often omit commas; explicit field markers delimit the name.
    const marker = /\s+(?:my age|age\b|aged\b|annual family income|annual income|family income|district\b|residence\b|i am\b|i'm\b|and i\b|i live\b|i study\b|i work\b|from\b|gender\b|occupation\b|state\b|வயது|வயசு|எனக்கு|நான்|ஆண்|பெண்|மாணவர்|மாணவன்|மாணவி|தமிழ்நாடு|தமிழ் நாடு|उम्र|आयु|मैं|लिंग|राज्य|साल|vayasu\b|vayathu\b|naan\b|state\b)/iu;
    rest = rest.split(/[,;!?।\n]/u)[0].split(marker)[0].replace(/\s+(?:is|है)$/iu, '').trim().replace(/\.+$/u,'').trim();
    if (!/^[\p{L}\p{M}][\p{L}\p{M} .'-]{0,79}$/u.test(rest)) return '';
    // A bare mic answer must not swallow a second profile assertion.
    if (/^(?:i am|i'm|a |an |from |student\b|farmer\b|worker\b|male\b|female\b|unemployed\b|நான்|மாணவர்|மாணவன்|மாணவி|விவசாயி|मैं|छात्र|किसान)/iu.test(rest)) return '';
    return rest;
}

function hasProfileKeyword(text, word) {
    if (/^[a-z][a-z\s-]*$/i.test(word.trim())) {
        const escaped = word.trim().replace(/[.*+?^$\{\}()|[\]\\]/g, '\\$&');
        return new RegExp('(?:^|[^a-z])' + escaped + '(?:$|[^a-z])', 'i').test(text);
    }
    return text.includes(word);
}

// One explicit annual amount, not an estimate, range, monthly salary or
// partial extraction from a compound number. Used for all three voice routes.
function parseAnnualFamilyIncome(text, {bare = false} = {}) {
    let value = String(text || '').toLowerCase().trim().replace(/[௦-௯०-९]/g, digit =>
        String(digit.codePointAt(0) - (digit >= '௦' ? '௦' : '०').codePointAt(0)));
    const marker = /(?:annual family income|family annual income|annual household income|annual income|family income|குடும்ப ஆண்டு வருமானம்|ஆண்டு வருமானம்|varusha varumanam|annual varumanam|वार्षिक पारिवारिक आय|वार्षिक आय|पारिवारिक आय)\s*(?:is\b|of\b|:|=|है)?\s*/iu;
    const match = marker.exec(value);
    let explicitAnnual = false;
    if (match) {
        // A generic family income is not necessarily annual. Full voice
        // introductions need a stated period; a dedicated annual field
        // already provides that context. Contradictory periods/negation
        // directly before the marker must not be treated as annual.
        explicitAnnual = /annual|ஆண்டு|varusha|वार्षिक/i.test(match[0]);
        const prefix = value.slice(0, match.index).trim();
        if (/(?:\b(?:monthly|weekly|daily|not|never)\b|மாதம்|மாதாந்திர|இல்லை|मासिक|महीने|नहीं)\s*$/iu.test(prefix)) return null;
        value = value.slice(match.index + match[0].length);
        // More than one reported income needs a single confirmed amount.
        if (marker.test(value)) return null;
    } else if (!bare) return null;
    const amount = /^(?:₹\s*|rs\.?\s*|rupees?\s*)?([0-9]+(?:,[0-9]+)*(?:\.[0-9]+)?|[\p{L}\p{M}]+)\s*(lakhs?\b|lacs?\b|crores?\b|thousand\b|லட்சம்|லக்ஷம்|லட்ச|கோடி|ஆயிரம்|लाख|करोड़|हज़ार|हजार)?(?=$|\s|[,;.!?।])/iu.exec(value);
    if (!amount) return null;
    // Accept consistently grouped Indian or international rupee amounts.
    if (amount[1].includes(',') && !/^(?:\d{1,3}(?:,\d{3})+|\d{1,2}(?:,\d{2})*,\d{3})(?:\.\d+)?$/u.test(amount[1])) return null;
    const words = {one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,
        'ஒரு':1,'ஒன்று':1,'இரண்டு':2,'ரெண்டு':2,'மூன்று':3,'மூணு':3,'நான்கு':4,'நாலு':4,'ஐந்து':5,'அஞ்சு':5,'ஆறு':6,'ஏழு':7,'எட்டு':8,'ஒன்பது':9,'பத்து':10,
        'एक':1,'दो':2,'तीन':3,'चार':4,'पाँच':5,'पांच':5,'छह':6,'सात':7,'आठ':8,'नौ':9,'दस':10};
    const number = Object.hasOwn(words,amount[1]) ? words[amount[1]] : Number(amount[1].replaceAll(',',''));
    const unit = amount[2] || '';
    // Accept a currency and annual-period suffix, but never silently consume
    // another amount. For full intro speech, only a clear new profile clause
    // can follow the completed amount. Bare field answers must end there.
    const amountTail=value.slice(amount[0].length).trim()
        .replace(/^(?:rupees?\b|rs\.?\b|ரூபாய்|रुपये|रुपए)\s*/iu,'');
    const annualPeriod = /^(?:per year\b|annually\b|a year\b|வருடத்திற்கு|ஆண்டுக்கு|प्रति वर्ष|सालाना)\s*/iu;
    if (!bare && !explicitAnnual && !annualPeriod.test(amountTail)) return null;
    const tail=amountTail.replace(annualPeriod,'').trim();
    if (tail && !/^[.!?।,;]+$/u.test(tail)) {
        if (bare || !/^(?:[,;.!?।]\s*|and\s+)?(?:my age\b|age\b|i am\b|i'm\b|i live\b|i reside\b|i study\b|i work\b|gender\b|occupation\b|state\b|district\b|residence\b|student\b|female\b|male\b|வயது|நான்|மாவட்டம்|மாநிலம்|உம்ர்|उम्र|मैं|राज्य|लिंग)/iu.test(tail)) return null;
    }
    const multiplier = /lakh|lac|லட்ச|லக்ஷ|लाख/i.test(unit) ? 100000 :
        /crore|கோடி|करोड़/i.test(unit) ? 10000000 : /thousand|ஆயிரம்|ह[ज़ज]ार/i.test(unit) ? 1000 : 1;
    const rupees = number * multiplier;
    return Number.isSafeInteger(rupees) && rupees >= 0 && rupees <= 1000000000 ? rupees : null;
}

// Explicit current unemployment can contain grammatical negation. Mask only
// these self-descriptions, not unrelated negatives or family-member facts.
const NEGATIVE_EMPLOYMENT_SPEECH = /\b(?:i am|i'm)\s+(?:currently\s+)?not employed\b|(?:நான்|எனக்கு)\s*(?:இப்போது\s*)?(?:வேலை\s*இல்லை|வேலை\s*செய்யவில்லை)|मैं\s*(?:अभी\s*)?(?:नौकरी|काम)\s*नहीं\s*(?:करता|करती)\s*(?:हूं|हूँ)?/giu;
function normalizeEmploymentSpeech(input) {
    return input.replace(NEGATIVE_EMPLOYMENT_SPEECH, ' unemployed ')
        .replace(/^\s*(?:வேலை\s*இல்லை|வேலை\s*செய்யவில்லை|வேலை\s*இல்லாதவர்|काम\s*नहीं|नौकरी\s*नहीं)[.!?।]?\s*$/u,'unemployed');
}

function ambiguousApplicantReference(input) {
    const thirdParty = /\b(?:en|ennoda|enoda)\s+(?:appa|amma|thambi|akka|annan|thangachi|magan|magal|nanban|friend)\b|\b(?:my|our)\s+(?:father|mother|son|daughter|wife|husband|sister|brother|friend|parent|cousin|grandfather|grandmother)\b|(?:என்|எனது|என்னுடைய)\s*(?:அப்பா|அம்மா|தந்தை|தாய்|மகன்|மகள்|கணவர்|மனைவி|அண்ணன்|தங்கை|நண்பர்)|(?:मेरे|मेरी|मेरा)\s*(?:पिता|माता|माँ|बेटा|बेटी|पति|पत्नी|भाई|बहन|दोस्त)/iu.test(input);
    const negated = /\b(?:not|never|isn't|aren't|wasn't)\b|(?:இல்லை|அல்ல|नहीं|नही)/iu.test(normalizeEmploymentSpeech(input));
    return thirdParty || negated;
}

function parseResidence(text, {bare=false}={}) {
    const input = String(text || '').toLowerCase().trim();
    if (ambiguousApplicantReference(input)) return null;
    const rural = /(?:\brural\b|\bvillage\b|கிராமம்|கிராமத்தில்|गाँव|गांव|ग्रामीण)/iu.test(input);
    const urban = /(?:\burban\b|\bcity\b|நகரம்|நகரத்தில்|शहर|शहरी)/iu.test(input);
    if (rural === urban) return null;
    const bareValue=/^(?:rural|village|urban|city|கிராமம்|நகரம்|गाँव|गांव|ग्रामीण|शहर|शहरी)[.!?।]?$/iu.test(input);
    const selfResidence=/(?:\b(?:i live|i reside|my residence|i am from|i'm from|from)\b|வசிக்க|ஊர்|இருக்கிறேன்|रहता|रहती|निवास)/iu.test(input);
    if (!(selfResidence || (bare && bareValue))) return null;
    return rural ? 'rural' : 'urban';
}

/**
 * Parse user input to extract profile information
 */
// Normalize only the age parser's view of the transcript. Number words never
// alter the original transcript, income parser, name, or other profile fields.
const SPOKEN_AGE_NUMBERS=(()=> {
    const values=new Map(), add=(number,...words)=>words.filter(Boolean).forEach(word=>values.set(word,number));
    const en=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
    const enTens=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'];
    for(let n=1;n<100;n++)add(n,n<20?en[n]:enTens[Math.floor(n/10)]+(n%10?' '+en[n%10]:''));
    add(100,'one hundred','a hundred');
    for(let n=1;n<=20;n++)add(100+n,'one hundred '+(n===20?'twenty':en[n]),'one hundred and '+(n===20?'twenty':en[n]));
    const hi=['शून्य','एक','दो','तीन','चार','पाँच','छह','सात','आठ','नौ','दस','ग्यारह','बारह','तेरह','चौदह','पंद्रह','सोलह','सत्रह','अठारह','उन्नीस','बीस','इक्कीस','बाईस','तेईस','चौबीस','पच्चीस','छब्बीस','सत्ताईस','अट्ठाईस','उनतीस','तीस','इकतीस','बत्तीस','तैंतीस','चौंतीस','पैंतीस','छत्तीस','सैंतीस','अड़तीस','उनतालीस','चालीस','इकतालीस','बयालीस','तैंतालीस','चवालीस','पैंतालीस','छियालीस','सैंतालीस','अड़तालीस','उनचास','पचास','इक्यावन','बावन','तिरपन','चौवन','पचपन','छप्पन','सत्तावन','अट्ठावन','उनसठ','साठ','इकसठ','बासठ','तिरसठ','चौंसठ','पैंसठ','छियासठ','सड़सठ','अड़सठ','उनहत्तर','सत्तर','इकहत्तर','बहत्तर','तिहत्तर','चौहत्तर','पचहत्तर','छिहत्तर','सतहत्तर','अठहत्तर','उन्नासी','अस्सी','इक्यासी','बयासी','तिरासी','चौरासी','पचासी','छियासी','सत्तासी','अट्ठासी','नवासी','नब्बे','इक्यानवे','बानवे','तिरानवे','चौरानवे','पंचानवे','छियानवे','सत्तानवे','अट्ठानवे','निन्यानवे'];
    hi.forEach((word,n)=>{if(n)add(n,word);});
    add(5,'पांच');add(15,'पन्द्रह');add(21,'इक्‍कीस');add(22,'बाइस');add(23,'तेइस');add(27,'सत्ताइस');add(28,'अट्ठाइस');add(100,'सौ','एक सौ');
    for(let n=1;n<=20;n++)add(100+n,'एक सौ '+hi[n]);
    const ta=[[],['ஒன்று','ஒண்ணு','ஒரு','onnu','ondru','oru'],['இரண்டு','ரெண்டு','irandu','rendu'],['மூன்று','மூணு','moonu','moondru'],['நான்கு','நாலு','naalu','nangu'],['ஐந்து','அஞ்சு','anju','aindhu'],['ஆறு','aaru'],['ஏழு','ezhu'],['எட்டு','ettu'],['ஒன்பது','ombathu','onbathu']];
    ta.forEach((words,n)=>{if(n)add(n,...words)});
    const teens=[['பத்து','pathu','patthu'],['பதினொன்று','பதினோரு','பதினொண்ணு','pathinonnu','pathinoru'],['பன்னிரண்டு','பனிரெண்டு','pannirandu','pannirendu'],['பதின்மூன்று','பதிமூன்று','பதிமூணு','pathimoonu'],['பதினான்கு','பதினாலு','pathinaalu'],['பதினைந்து','பதினஞ்சு','pathinanju'],['பதினாறு','pathinaaru'],['பதினேழு','pathinezhu'],['பதினெட்டு','pathinettu'],['பத்தொன்பது','pathonbathu']];
    teens.forEach((words,n)=>add(n+10,...words));
    const tens=[
      [20,['இருபது','இருவது','irupathu','irubathu','iruvathu'],['இருபத்து','இருபத்தி','இருவத்து','இருவத்தி','irupathi','irubathi','iruvathi','irupaththi','irupaththu','irupatti'],'இருபத்'],
      [30,['முப்பது','muppathu','mupathu'],['முப்பத்து','முப்பத்தி','muppathi','mupathi','muppaththu'],'முப்பத்'],
      [40,['நாற்பது','நாப்பது','narpathu','naapathu','nalpathu'],['நாற்பத்து','நாற்பத்தி','நாப்பத்தி','narpathi','naapathi','nalpathi'],'நாற்பத்'],
      [50,['ஐம்பது','அம்பது','aimbathu','ambathu'],['ஐம்பத்து','ஐம்பத்தி','அம்பத்தி','aimbathi','ambathi'],'ஐம்பத்'],
      [60,['அறுபது','arubathu','arupathu'],['அறுபத்து','அறுபத்தி','arubathi','arupathi'],'அறுபத்'],
      [70,['எழுபது','ezhubathu','ezhupathu'],['எழுபத்து','எழுபத்தி','ezhubathi','ezhupathi'],'எழுபத்'],
      [80,['எண்பது','enbathu','enpathu'],['எண்பத்து','எண்பத்தி','enbathi','enpathi'],'எண்பத்'],
      [90,['தொண்ணூறு','thonnuru','thonnnooru'],['தொண்ணூற்று','தொண்ணூற்றி','thonnutri','thonnootri'],'தொண்ணூற்']
    ];
    const merged=['','தொன்று','திரண்டு','துமூன்று','துநான்கு','தைந்து','தாறு','தேழு','தெட்டு','தொன்பது'];
    const merged90=['','றொன்று','றிரண்டு','றுமூன்று','றுநான்கு','றைந்து','றாறு','றேழு','றெட்டு','றொன்பது'];
    for(const [n,whole,stems,prefix] of tens){
        add(n,...whole);
        for(let k=1;k<=9;k++){
            for(const stem of stems)for(const unit of ta[k]){
                add(n+k,stem+' '+unit);
                if(/[஀-௿]/u.test(stem)&&/[஀-௿]/u.test(unit))add(n+k,stem+unit);
            }
            add(n+k,prefix+(n===90?merged90:merged)[k]);
        }
    }
    add(21,'இருபத்தியொன்று','இருபத்தியொரு','இருபத்தி ஒண்ணு','இருபத்தோரு','இருவத்தி ஒண்ணு','iruvathi onnu','irupathiyoru');
    add(100,'நூறு','nooru','nuru');
    for(let n=1;n<=9;n++)for(const w of ta[n])add(100+n,'நூற்று '+w,'நூற்றி '+w,'nootri '+w);
    for(let n=10;n<=19;n++)for(const w of teens[n-10])add(100+n,'நூற்று '+w,'nootri '+w);
    add(120,'நூற்று இருபது','nootri irupathu');
    return values;
})();
const SPOKEN_AGE_PATTERN=new RegExp('(?<![\\p{L}\\p{M}\\p{N}])(?:'+
    [...SPOKEN_AGE_NUMBERS.keys()].sort((a,b)=>b.length-a.length).map(w=>w.replace(/ /g,'[-\\s]+')).join('|')+
    ')(?![\\p{L}\\p{M}\\p{N}])','gu');
function normalizeSpokenAgeNumbers(text){
    return text.replace(SPOKEN_AGE_PATTERN,word=>String(SPOKEN_AGE_NUMBERS.get(word.replace(/[-\s]+/g,' '))));
}

function parseUserInput(text, lang) {
    const profile = {
        age: null,
        occupation: null,
        gender: null,
        state: null,
        schemeName: null,
        annualFamilyIncome: parseAnnualFamilyIncome(text),
        residence: parseResidence(text),
        rawText: text
    };

    const lower = text.toLowerCase().replace(/[௦-௯०-९]/g, digit =>
        String(digit.codePointAt(0) - (digit >= '௦' ? '௦' : '०').codePointAt(0)));

    // --- Age Extraction ---
    const ageText=normalizeSpokenAgeNumbers(lower.trim());
    const agePatterns = [
        /\b(?:my age is|age|aged)\s*[:=]?\s*(\d{1,3})(?!\d|[.,]\d)/i,
        /(?:^|[^\d.,])(\d{1,3})\s*(?:years?\s*old|yrs?\s*old|வயது|வயசு|vayasu\b|vayathu\b|साल|वर्ष)/i,
        /(?:வயது|வயசு|உமர்|vayasu|vayathu|உம்ர்|उम्र|आयु)\s*:?\s*(\d{1,3})(?!\d|[.,]\d)/i,
        /^(?:i am|i'm|am)\s+(\d{1,3})(?!\d|[.,]\d)(?=$|\s*[.,;]|\s+(?:and|from|a|an)\b)/i,
        /^(\d{1,3})$/
    ];
    const ages = new Set();
    let ambiguousAge = /(?:^|[^\d])\d{1,3}\s*(?:[-–—/&]|to\b|or\b|and\b|முதல்|அல்லது|से|या)\s*\d{1,3}\s*(?:years?\s*old|yrs?\s*old|வயது|வயசு|vayasu\b|vayathu\b|साल|वर्ष)/u.test(ageText);
    for (const pattern of agePatterns) {
        for (const match of ageText.matchAll(new RegExp(pattern.source,pattern.flags+'g'))) {
            const age=Number(match[1]);
            if (age < 1 || age > 120 || /^-\s*\d/.test(match[0])) { ambiguousAge=true; continue; }
            ages.add(age);
            const tail=ageText.slice(match.index+match[0].length);
            if (/^\s*(?:[-–—/&,;]|to\b|or\b|and\b|முதல்|அல்லது|से|या)\s*\d/u.test(tail)||/^\s+(?:\d|lakh|lac|crore|thousand|hundred|லட்சம்|ஆயிரம்|लाख|हजार|करोड़|rupees?|point\b|something\b|odd\b)/iu.test(tail)) ambiguousAge=true;
            const before=ageText.slice(0,match.index);
            if(/(?:\b(?:about|around|roughly|approximately|maybe|almost|more than|less than)\b|சுமார்|கிட்டத்தட்ட|ஏறக்குறைய|लगभग|करीब|शायद)\s*$/iu.test(before))ambiguousAge=true;
        }
    }
    if (!ambiguousAge && ages.size===1) profile.age=[...ages][0];

    // --- Occupation Extraction ---
    const occupationMap = {
        "government-employee": ["government employee", "government job", "government officer", "அரசு ஊழியர்", "அரசு பணி", "அரசு வேலை", "அரசுப் பணி", "அரசு வேலையில்", "arasu velai", "government la work", "सरकारी कर्मचारी", "सरकारी नौकरी"],
        "private-employee": ["private employee", "private company", "private job", "company employee", "தனியார் ஊழியர்", "தனியார் நிறுவனம்", "தனியார் நிறுவனத்தில்", "தனியார் வேலை", "தனியார் பணி", "private la work", "निजी कर्मचारी", "प्राइवेट नौकरी", "प्राइवेट कंपनी", "निजी कंपनी"],
        self_employed: ["self employed", "self-employed", "own business", "freelance", "சுய தொழில்", "சுயதொழில்", "சொந்த தொழில்", "சொந்தத் தொழில்", "suyathozhil", "suya thozhil", "स्वरोजगार", "स्वरोज़गार"],
        farmer: [
            "farmer", "farming", "agriculture", "kisan", "kisaan", "vivasayi",
            "விவசாயி", "விவசாயம்", "किसान", "खेती", "कृषक", "कृषि"
        ],
        student: [
            "student", "studying", "college", "school", "university", "padikiran", "padikkiren",
            "மாணவர்", "மாணவன்", "மாணவனாக", "மாணவி", "மாணவியாக", "maanavan", "manavan", "maanavi", "manavi", "படிக்கிறேன்", "படிக்கிறன்", "padikiren", "padikkiran", "छात्र", "छात्रा", "विद्यार्थी", "पढ़", "स्कूल", "कॉलेज"
        ],
        worker: [
            "worker", "labour", "labor", "daily wage", "construction",
            "தொழிலாளி", "கூலி", "தினக்கூலி", "தினசரி கூலி", "daily coolie", "கட்டிட வேலை", "मजदूर", "मज़दूर", "श्रमिक", "कामगार", "दिहाड़ी"
        ],
        business: [
            "business", "shop", "store", "trader", "merchant",
            "வியாபாரி", "கடை", "व्यापारी", "दुकान", "कारोबार"
        ],
        entrepreneur: [
            "entrepreneur", "startup", "self-employed", "freelance",
            "தொழில்முனைவோர்", "தொழில் முனைவோர்", "उद्यमी", "स्वरोजगार"
        ],
        unemployed: [
            "unemployed", "jobless", "no job", "no work",
            "வேலையில்லா", "வேலை இல்லாதவர்", "வேலை இல்லாதவன்", "வேலை இல்லாதவள்", "velai illai", "velai illa", "job illa", "बेरोजगार", "बेरोज़गार"
        ],
        homemaker: [
            "homemaker", "housewife", "home maker",
            "இல்லத்தரசி", "गृहिणी"
        ],
        other: ["other occupation", "different occupation", "பிற தொழில்", "வேறு தொழில்", "अन्य व्यवसाय"],
        senior_citizen: [
            "senior citizen", "senior", "retired", "pensioner", "old age",
            "மூத்த குடிமகன்", "மூத்த குடிமகள்", "ஓய்வு", "वरिष्ठ नागरिक", "सीनियर", "रिटायर", "पेंशनर"
        ]
    };

    const occupationSpeech = normalizeEmploymentSpeech(lower);
    let occupationMatches = Object.entries(occupationMap)
        .filter(([, keywords]) => keywords.some(k => hasProfileKeyword(occupationSpeech, k))).map(([occ])=>occ);
    // Specific employment terms outrank broad overlapping descriptions. If a
    // transcript mentions unrelated roles, ask for the user's role rather than
    // assuming the first word describes the speaker.
    if (occupationMatches.includes('self_employed')) occupationMatches = occupationMatches.filter(x=>!['entrepreneur','business'].includes(x));
    if (occupationMatches.includes('government-employee') || occupationMatches.includes('private-employee')) occupationMatches = occupationMatches.filter(x=>x!=='worker');
    if (occupationMatches.length === 1) profile.occupation = occupationMatches[0];

    // Explicit gender/identity terms only. Gender-coded occupation words
    // (மாணவன், மாணவி, छात्र, छात्रा) establish a role, never gender.
    const genders = {
        female: ["female", "woman", "girl", "பெண்", "pen", "महिला", "लड़की", "औरत"],
        male: ["male", "man", "boy", "ஆண்", "aan", "पुरुष", "लड़का", "आदमी"],
        other: ["nonbinary", "non-binary", "transgender", "other gender", "மூன்றாம் பாலினம்", "अन्य लिंग"]
    };
    if (/^\s*(other|மற்றவை|अन्य)\s*[.!?।]?\s*$/iu.test(lower)) profile.gender = 'other';
    else {
        const matches = Object.entries(genders).filter(([, words]) => words.some(word => {
            const token=word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
            const pattern=new RegExp('(?<![\\p{L}\\p{M}\\p{N}])'+token+'(?![\\p{L}\\p{M}\\p{N}])','giu');
            return [...lower.matchAll(pattern)].some(match=>{
                const before=lower.slice(0,match.index),after=lower.slice(match.index+match[0].length);
                // A beneficiary description or scheme question is not a declaration.
                if (/(?:\b(?:for|about|benefits for)\s+(?:(?:a|an|the)\s+)?)$/iu.test(before)) return false;
                if (/^\s+(?:schemes?\b|children?\b|child\b|beneficiar(?:y|ies)\b|குழந்தை|திட்டம்|योजना|बच्चा|बच्ची)/iu.test(after)) return false;
                return true;
            });
        })).map(([key]) => key);
        if (matches.length === 1) profile.gender = matches[0];
    }

    // --- State Extraction ---
    const indianStates = [
        "tamil nadu", "tamilnadu", "kerala", "karnataka", "andhra pradesh",
        "telangana", "maharashtra", "gujarat", "rajasthan", "madhya pradesh",
        "uttar pradesh", "bihar", "west bengal", "odisha", "punjab",
        "haryana", "uttarakhand", "jharkhand", "chhattisgarh", "assam",
        "himachal pradesh", "goa", "tripura", "meghalaya", "manipur",
        "nagaland", "mizoram", "arunachal pradesh", "sikkim", "delhi",
        "jammu", "kashmir", "ladakh",
        "தமிழ்நாடு", "தமிழ் நாடு", "தமிழ்நாட்டை", "தமிழ்நாட்டில்", "கேரளா", "கர்நாடகா", "கர்நாடகம்", "தெலங்கானா", "தெலுங்கானா", "ஒடிசா", "மேற்கு வங்கம்", "மேற்கு வங்காளம்", "மகாராஷ்டிரா", "केरल", "तेलंगाना", "ओडिशा", "पश्चिम बंगाल", "कर्नाटक", "उत्तर प्रदेश", "बिहार",
        "महाराष्ट्र", "राजस्थान", "दिल्ली", "गुजरात", "तमिलनाडु", "तमिल नाडु"
    ];

    const expandedStateNames = Object.values(SCHEME_STATE_LABELS).flat().map(name => name.toLowerCase());
    const states = new Map();
    for (const state of [...indianStates, ...expandedStateNames]) {
        if (hasProfileKeyword(lower, state)) states.set(normalizeEligibilityState(state), state);
    }
    // Short aliases for Jammu/Kashmir can overlap a longer canonical label.
    if (states.has('jammuandkashmir')) { states.delete('jammu'); states.delete('kashmir'); }
    if (states.size === 1) profile.state = states.values().next().value;

    // Voice recognition cannot reliably resolve who a fact belongs to in a
    // third-person or negated statement. Ask for the applicant's own details
    // rather than assign a relative's age, job, gender or state to them.
    if (ambiguousApplicantReference(lower)) {
        for (const field of ['age','occupation','gender','state','residence']) profile[field]=null;
    }

    // --- Scheme Name Extraction ---
    const scheme = findSchemeByName(lower);
    if (scheme) {
        profile.schemeName = scheme.id;
    }

    return profile;
}


/**
 * Check if user is asking identity question
 */
function isIdentityQuestion(text) {
    const lower = text.toLowerCase();
    const patterns = [
        "who are you", "what are you", "tell me about yourself",
        "your name", "what is your name", "who is janmitra",
        "நீ யார்", "உன் பெயர் என்ன", "ஜன்மித்ரா யார்",
        "तुम कौन हो", "आप कौन हैं", "तुम्हारा नाम", "आपका नाम"
    ];
    return patterns.some(p => lower.includes(p));
}

/**
 * Get identity response
 */
function getIdentityResponse(lang) {
    if (lang === "hi") {
        return "मैं जनमित्र AI हूँ। मैं भारत के नागरिकों को सरकारी योजनाओं को आसानी से समझने में मदद करता हूँ, उनकी अपनी भाषा में।";
    } else if (lang === "ta") {
        return "நான் ஜன்மித்ரா AI. இந்தியக் குடிமக்களுக்கு அரசுத் திட்டங்களை அவர்களின் சொந்த மொழியில் எளிதாகப் புரிந்துகொள்ள உதவுகிறேன்.";
    }
    return "I am JanMitra AI. I help citizens understand government schemes easily, in their own language.";
}


/**
 * Check eligibility for a specific scheme
 */
function normalizeOccupation(occupation) {
    return ({ 'self-employed': 'self_employed', 'daily-wage-worker': 'worker',
        housewife: 'homemaker', retired: 'senior_citizen' })[occupation] || occupation || null;
}

function normalizeEligibilityState(state) {
    const key = String(state || '').trim().toLowerCase().replace(/[\s_-]+/g, '');
    const aliases = {"tamilnadu": ["தமிழ்நாடு", "தமிழ்நாட்டை", "தமிழ்நாட்டில்", "तमिलनाडु"], "kerala": ["கேரளா", "केरल"], "karnataka": ["கர்நாடகா", "கர்நாடகம்", "कर्नाटक"], "telangana": ["தெலங்கானா", "தெலுங்கானா", "तेलंगाना"], "odisha": ["ஒடிசா", "ओडिशा", "orissa"], "westbengal": ["மேற்குவங்கம்", "மேற்குவங்காளம்", "पश्चिमबंगाल"], "maharashtra": ["महाराष्ट्र", "மகாராஷ்டிரா"], "rajasthan": ["राजस्थान"], "delhi": ["दिल्ली"], "gujarat": ["गुजरात"], "uttarpradesh": ["उत्तरप्रदेश"], "bihar": ["बिहार"]};
    for (const [canonical, names] of Object.entries(aliases)) if (names.includes(key)) return canonical;
    for (const [stateKey, names] of Object.entries(SCHEME_STATE_LABELS)) {
        if (names.some(name => name.toLowerCase().replace(/[\s_-]+/g, '') === key)) {
            return stateKey.replace(/_/g, '');
        }
    }
    return ['other', 'unknown', 'n/a', ''].includes(key) ? '' : key;
}

// Localize the display only. Eligibility and persisted values stay canonical.
function getProfileStateLabel(state, lang) {
    if (!state) return '';
    const key=normalizeEligibilityState(state);
    const row=Object.entries(SCHEME_STATE_LABELS).find(([id])=>normalizeEligibilityState(id)===key)?.[1];
    return row?.[lang==='ta'?1:lang==='hi'?2:0] || state;
}

function missingEligibilityMessage(fields, lang) {
    const labels = {
        en: { residence: 'rural or urban residence', age: 'age', occupation: 'occupation', gender: 'gender', state: 'state', income: 'annual family income', govtSchoolHistory:'government-school history',parentIncomeBelow8L:'whether parental annual income is below ₹8 lakh' },
        hi: { residence: 'ग्रामीण या शहरी निवास', age: 'उम्र', occupation: 'व्यवसाय', gender: 'लिंग', state: 'राज्य', income: 'वार्षिक पारिवारिक आय', govtSchoolHistory:'सरकारी स्कूल का इतिहास',parentIncomeBelow8L:'माता-पिता की वार्षिक आय ₹8 लाख से कम है या नहीं' },
        ta: { residence: 'கிராமம் அல்லது நகர வசிப்பிடம்', age: 'வயது', occupation: 'தொழில்', gender: 'பாலினம்', state: 'மாநிலம்', income: 'குடும்ப ஆண்டு வருமானம்', govtSchoolHistory:'அரசுப் பள்ளிப் படிப்பு',parentIncomeBelow8L:'பெற்றோரின் ஆண்டு வருமானம் ₹8 லட்சத்திற்குக் குறைவா' }
    };
    const more={"informalWorker": {"en": "Do you work in the unorganised sector and have no EPFO, ESIC or government-funded NPS membership?", "ta": "அமைப்புசாரா துறையில் பணிபுரிகிறீர்களா, மேலும் EPFO, ESIC அல்லது அரசு நிதியுதவி NPS உறுப்பினராக இல்லையா?", "hi": "क्या आप असंगठित क्षेत्र में काम करते हैं और EPFO, ESIC या सरकारी NPS सदस्य नहीं हैं?"}, "monthlyIncome15k": {"en": "Is your own monthly income ₹15,000 or less (not family income)?", "ta": "உங்கள் தனிப்பட்ட மாத வருமானம் ₹15,000 அல்லது அதற்குக் குறைவா (குடும்ப வருமானம் அல்ல)?", "hi": "क्या आपकी व्यक्तिगत मासिक आय ₹15,000 या कम है (पारिवारिक आय नहीं)?"}, "incomeTaxpayer": {"en": "Are you an income tax payer?", "ta": "நீங்கள் வருமானவரி செலுத்துபவரா?", "hi": "क्या आप आयकरदाता हैं?"}, "tnStateEmployee": {"en": "Are you a Tamil Nadu State government employee or employee of an organisation covered by TN NHIS?", "ta": "நீங்கள் தமிழக அரசு ஊழியரா அல்லது தமிழக NHIS-ல் உள்ள நிறுவன ஊழியரா?", "hi": "क्या आप तमिलनाडु राज्य सरकार या TN NHIS में शामिल संस्था के कर्मचारी हैं?"}, "tnStatePensioner": {"en": "Do you draw Tamil Nadu treasury pension/family pension or qualify under the specified CPS/TAPS retirement route?", "ta": "தமிழக கருவூல ஓய்வூதியம்/குடும்ப ஓய்வூதியம் பெறுகிறீர்களா அல்லது குறிப்பிட்ட CPS/TAPS ஓய்வு பிரிவில் தகுதி உள்ளதா?", "hi": "क्या आपको तमिलनाडु कोषागार पेंशन/परिवार पेंशन मिलती है या निर्दिष्ट CPS/TAPS सेवानिवृत्ति मार्ग पात्र है?"}, "esiInsured": {"en": "Are you already registered as an ESI-insured employee through your employer?", "ta": "உங்கள் முதலாளி மூலம் ESI காப்பீட்டில் ஏற்கெனவே பதிவு செய்யப்பட்டுள்ளீர்களா?", "hi": "क्या आप नियोक्ता द्वारा ESI बीमित कर्मचारी के रूप में पहले से पंजीकृत हैं?"}, "firstEpfJob": {"en": "Was your first-ever EPF-contributing job started between 1 Aug 2025 and 31 Jul 2027?", "ta": "உங்கள் முதல் EPF பங்களிப்பு வேலை 1 ஆகஸ்ட் 2025 முதல் 31 ஜூலை 2027 வரை தொடங்கியதா?", "hi": "क्या आपकी पहली EPF अंशदान वाली नौकरी 1 अगस्त 2025 से 31 जुलाई 2027 के बीच शुरू हुई?"}, "epfJoiningWage": {"en": "Were your gross monthly wages at joining ₹1 lakh or less?", "ta": "பணியில் சேர்ந்தபோது உங்கள் மொத்த மாத ஊதியம் ₹1 லட்சம் அல்லது அதற்குக் குறைவா?", "hi": "क्या नौकरी शुरू करते समय आपका सकल मासिक वेतन ₹1 लाख या कम था?"}, "epfSixMonths": {"en": "Have you completed the required six months of EPF contributions with the same employer (seasonal exception as applicable)?", "ta": "அதே முதலாளியிடம் தேவையான ஆறு மாத EPF பங்களிப்பை முடித்துள்ளீர்களா (பொருந்தும் பருவகால விதியுடன்)?", "hi": "क्या उसी नियोक्ता के साथ आवश्यक छह माह EPF अंशदान पूरा हुआ (लागू मौसमी नियम सहित)?"}, "newEnterprise": {"en": "Are you planning to start a qualifying new enterprise (not simply expand an existing one)?", "ta": "ஏற்கெனவே உள்ள தொழிலை விரிவாக்குவது அல்லாமல் தகுதியான புதிய தொழில் தொடங்கத் திட்டமிடுகிறீர்களா?", "hi": "क्या आप मौजूदा व्यवसाय के विस्तार के बजाय पात्र नया उद्यम शुरू करना चाहते हैं?"}, "traderEligible": {"en": "Are you a trader, shopkeeper or self-employed person with annual turnover ₹1.5 crore or less, not paying income tax, and not enrolled in EPFO, ESIC, NPS or PM-SYM?", "ta": "நீங்கள் வணிகர், கடைக்காரர் அல்லது சுயதொழிலாளரா? ஆண்டு விற்றுமுதல் ₹1.5 கோடி வரை, வருமானவரி செலுத்தாதவர், EPFO, ESIC, NPS, PM-SYM உறுப்பினர் அல்லாதவரா?", "hi": "क्या आप ₹1.5 करोड़ तक वार्षिक कारोबार वाले व्यापारी, दुकानदार या स्वरोजगार वाले हैं, आयकरदाता नहीं और EPFO, ESIC, NPS या PM-SYM सदस्य नहीं?"}, "hasBankAccount": {"en": "Do you already have a bank account? (Optional; no account details)", "ta": "உங்களுக்கு ஏற்கெனவே வங்கிக் கணக்கு உள்ளதா? (விருப்பம்; கணக்கு விவரங்கள் வேண்டாம்)", "hi": "क्या आपका पहले से बैंक खाता है? (वैकल्पिक; खाता विवरण नहीं)"}, "insuranceAccount": {"en": "Do you have an individual account at a participating bank or post office and want to check low-cost insurance? (No enrolment or payment here.)", "ta": "பங்கேற்கும் வங்கி அல்லது அஞ்சலகத்தில் தனிப்பட்ட கணக்கு உள்ளதா, குறைந்த கட்டணக் காப்பீட்டை அறிய விரும்புகிறீர்களா? (இங்கு பதிவு அல்லது பணம் செலுத்த வேண்டாம்.)", "hi": "क्या भागीदार बैंक या डाकघर में व्यक्तिगत खाता है और कम लागत बीमा देखना चाहते हैं? (यहाँ नामांकन या भुगतान नहीं।)"}};
    Object.assign(more,{"boardMembership": {"en": "Do you have active membership in a Tamil Nadu construction, drivers or manual workers welfare board at the qualifying event?", "ta": "தகுதி நிகழ்வின்போது தமிழக கட்டுமான, ஓட்டுநர் அல்லது உடலுழைப்புத் தொழிலாளர் நலவாரியத்தில் உங்கள் பதிவு நடப்பில் இருந்ததா?", "hi": "पात्र घटना के समय क्या तमिलनाडु निर्माण, चालक या श्रमिक कल्याण बोर्ड में आपका पंजीकरण सक्रिय था?"}, "boardSpectacles": {"en": "Do you have an eye specialist prescription, a dated numbered spectacles receipt and no earlier board spectacles benefit?", "ta": "கண் மருத்துவர் பரிந்துரை, தேதி மற்றும் எண் உள்ள கண்கண்ணாடி ரசீது உள்ளதா, மேலும் இதற்கு முன் வாரிய கண்கண்ணாடி உதவி பெறவில்லையா?", "hi": "क्या आपके पास नेत्र विशेषज्ञ की पर्ची, दिनांक व क्रमांक वाली चश्मे की रसीद है और पहले बोर्ड से चश्मा सहायता नहीं ली?"}, "parentBoardEducation": {"en": "Is a parent actively registered with a Tamil Nadu workers welfare board, within the two-child education assistance limit, with only one parent claiming?", "ta": "தமிழக தொழிலாளர் நலவாரியத்தில் பெற்றோர் பதிவு நடப்பில் உள்ளதா, இரண்டு குழந்தைகள் கல்வி உதவி வரம்புக்குள் ஒரு பெற்றோர் மட்டும் கோருகிறாரா?", "hi": "क्या माता या पिता का तमिलनाडु श्रमिक कल्याण बोर्ड पंजीकरण सक्रिय है, दो बच्चों की शिक्षा सहायता सीमा के भीतर, और केवल एक अभिभावक दावा कर रहा है?"}});
    for(const [field,local] of Object.entries({"bcCommunity": {"en": "BC/MBC/DNC category", "ta": "BC/MBC/DNC சமூகப் பிரிவு", "hi": "BC/MBC/DNC वर्ग"}, "bcCourseTrack": {"en": "Scholarship course track", "ta": "உதவித்தொகைப் படிப்பு வகை", "hi": "छात्रवृत्ति पाठ्यक्रम वर्ग"}, "parentIncomeAtMost250k": {"en": "Parent/guardian annual income up to ₹2.5 lakh", "ta": "பெற்றோர்/பாதுகாவலர் ஆண்டு வருமானம் ₹2.5 லட்சம் வரை", "hi": "अभिभावक वार्षिक आय ₹2.5 लाख तक"}, "firstDiplomaGraduate": {"en": "First diploma holder or graduate in family", "ta": "குடும்பத்தின் முதல் பட்டயதாரி அல்லது பட்டதாரி", "hi": "परिवार में प्रथम डिप्लोमा धारक या स्नातक"}, "governmentQuota": {"en": "Government quota seat", "ta": "அரசு ஒதுக்கீட்டு இடம்", "hi": "सरकारी कोटा सीट"}}))for(const l of ['en','ta','hi'])labels[l][field]=local[l];
    Object.assign(more,{"handloomCoopMember": {"en": "Are you an enrolled member of a Tamil Nadu handloom weavers cooperative society? (optional)", "ta": "தமிழ்நாடு கைத்தறி நெசவாளர் கூட்டுறவு சங்கத்தின் பதிவு பெற்ற உறுப்பினரா? (விருப்பம்)", "hi": "क्या आप तमिलनाडु हथकरघा बुनकर सहकारी समिति के पंजीकृत सदस्य हैं? (वैकल्पिक)"}, "handloomSavingsMember": {"en": "Are you enrolled in the Tamil Nadu Co-operative Handloom Weavers Savings and Security Scheme? (optional)", "ta": "தமிழ்நாடு கூட்டுறவு கைத்தறி நெசவாளர் சேமிப்பு பாதுகாப்புத் திட்டத்தில் பதிவு பெற்ற உறுப்பினரா? (விருப்பம்)", "hi": "क्या आप तमिलनाडु सहकारी हथकरघा बुनकर बचत एवं सुरक्षा योजना में पंजीकृत हैं? (वैकल्पिक)"}});
    Object.assign(more,{"streetVendor": {"en": "Do you currently sell goods or services as a street vendor or hawker in a covered town? (optional)", "ta": "பொருந்தும் நகரத்தில் தெருவோர வியாபாரியாக பொருட்கள் அல்லது சேவைகளை விற்கிறீர்களா? (விருப்பம்)", "hi": "क्या आप किसी पात्र नगर में पथ विक्रेता या फेरीवाले के रूप में सामान या सेवाएँ बेचते हैं? (वैकल्पिक)"}, "pmvTrade": {"en": "Do you currently work independently with hands/tools in one of the 18 PM Vishwakarma traditional trades listed in the scheme guide? (optional)", "ta": "திட்ட வழிகாட்டியில் உள்ள PM விஸ்வகர்மாவின் 18 பாரம்பரிய தொழில்களில் ஒன்றில் கைகள்/கருவிகளுடன் சுயதொழில் செய்கிறீர்களா? (விருப்பம்)", "hi": "क्या आप योजना मार्गदर्शिका के 18 पीएम विश्वकर्मा पारंपरिक ट्रेडों में हाथ/औजार से स्वतंत्र काम करते हैं? (वैकल्पिक)"}, "pmvFamilyClear": {"en": "Is no member of your family (self, spouse, unmarried children) already registered under PM Vishwakarma or in government service? (optional)", "ta": "குடும்பத்தில் (நீங்கள், துணை, திருமணமாகாத குழந்தைகள்) யாரும் PM விஸ்வகர்மா பதிவு செய்யாதவராகவும் அரசுப் பணியில் இல்லாதவராகவும் இருக்கிறார்களா? (விருப்பம்)", "hi": "क्या परिवार (स्वयं, जीवनसाथी, अविवाहित बच्चे) में कोई पीएम विश्वकर्मा में पहले से पंजीकृत या सरकारी सेवा में नहीं है? (वैकल्पिक)"}, "pmvLoanClear": {"en": "Have you avoided similar government self-employment loans in the last 5 years, or fully repaid an earlier MUDRA/PM SVANidhi loan as permitted? (optional)", "ta": "கடந்த 5 ஆண்டில் இதே போன்ற அரசு சுயதொழில் கடன் பெறவில்லையா அல்லது விதிப்படி MUDRA/PM SVANidhi கடனை முழுமையாகத் திருப்பிச் செலுத்திவிட்டீர்களா? (விருப்பம்)", "hi": "क्या पिछले 5 वर्षों में समान सरकारी स्वरोजगार ऋण नहीं लिया, या अनुमत पिछले MUDRA/PM SVANidhi ऋण को पूरा चुका दिया? (वैकल्पिक)"}, "pmegpBasic": {"en": "Is your planned new PMEGP project non-farm, with capital expenditure, no previous subsidy for the unit and no other family member claiming this new-unit benefit? (optional)", "ta": "புதிய PMEGP திட்டம் விவசாயமல்லாதது, மூலதனச் செலவுடன், அலகுக்கு முந்தைய மானியமின்றி, குடும்பத்தில் வேறு யாரும் இதே உதவியைக் கோராததா? (விருப்பம்)", "hi": "क्या नया PMEGP गैर-कृषि उद्यम पूंजीगत खर्च वाला है, इकाई को पूर्व सब्सिडी नहीं और परिवार का कोई दूसरा सदस्य यह लाभ नहीं ले रहा? (वैकल्पिक)"}});
    const list = fields.map(field => (labels[lang] || labels.en)[field] || (typeof SCOPED_RULE_FIELDS!=='undefined'?SCOPED_RULE_FIELDS[field]?.label?.[lang]:null) || more[field]?.[lang] || more[field]?.en || field).join(', ');
    return lang === 'hi' ? 'कुछ योजनाओं के लिए और जानकारी चाहिए: ' + list :
        lang === 'ta' ? 'சில திட்டங்களுக்கு மேலும் தகவல் தேவை: ' + list :
        'Some schemes need more information: ' + list + '.';
}

function officialCheckMessage(fields, lang, verification) {
    const labels = {
        en: { uyegp: "age by category, at least Class 8, family income, local residence and business requirements", residency: "state residence and the bus operator’s current proof requirements", subhadra: "age on the official qualifying date, household income/card and all exclusions", kanyashree: "the K1/K2 age band, unmarried status, enrollment and current programme rules", farmerRecord: "the eligible farmer category, AgriStack ID, land or landless status, and exclusions", farmerScholarship: "the parent’s CM-KISAN beneficiary status, covered course and current application window", kasp: "the Kerala KASP beneficiary list and hospital coverage", businessLoan: "your enterprise activity, loan category and lender requirements", income: 'household income and housing conditions', household: 'household eligibility', exclusions: 'exclusion rules', land: 'land records', institution: 'institution and beneficiary list', childAccount: "the girl child’s age and parent or guardian requirements", scholarship: "the individual scholarship’s rules and application window", enterprise: "women or SC/ST eligibility, a new enterprise and lender requirements", pmjay: "the PM-JAY beneficiary list and coverage route", seniorPmjay: "the 70+ Ayushman Vay Vandana route, regardless of income", tribalStudy: "community, covered studies and the application route in the government order", schoolHistory: "school history, course and institution requirements", solarHome: "residential electricity connection, roof and installation requirements", epf: "first-time employee status, EPFO wages, dates and contributions" },
        ta: { uyegp: "பிரிவுக்கான வயது, குறைந்தது எட்டாம் வகுப்பு, குடும்ப வருமானம், வசிப்பிடம் மற்றும் தொழில் நிபந்தனைகள்", residency: "மாநில வசிப்பிடம் மற்றும் போக்குவரத்துக் கழகம் தற்போது ஏற்கும் சான்றுகள்", subhadra: "அரசு நிர்ணயித்த தேதியிலான வயது, குடும்ப வருமானம்/அட்டை மற்றும் விலக்கு விதிகள்", kanyashree: "K1/K2 வயது வரம்பு, திருமண நிலை, படிப்புச் சேர்க்கை மற்றும் நடப்பு விதிகள்", farmerRecord: "தகுதியான விவசாயப் பிரிவு, AgriStack ID, நிலம் அல்லது நிலமற்ற நிலை மற்றும் விலக்கு விதிகள்", farmerScholarship: "பெற்றோரின் CM-KISAN பயனாளி நிலை, பொருந்தும் படிப்பு மற்றும் நடப்பு விண்ணப்ப காலம்", kasp: "கேரள KASP பயனாளர் பட்டியல் மற்றும் மருத்துவமனைச் சிகிச்சைப் பாதுகாப்பு", businessLoan: "தொழில் வகை, கடன் பிரிவு மற்றும் கடன் வழங்கும் நிறுவனத்தின் விதிகள்", income: 'குடும்ப வருமானம் மற்றும் வீட்டுவசதி நிபந்தனைகள்', household: 'குடும்பத் தகுதி', exclusions: 'விலக்கு விதிகள்', land: 'நில ஆவணங்கள்', institution: 'கல்வி நிறுவனம் மற்றும் பயனாளர் பட்டியல்', childAccount: "பெண் குழந்தையின் வயது மற்றும் பாதுகாவலர் நிபந்தனைகள்", scholarship: "ஒவ்வொரு உதவித்தொகையின் விதிகள் மற்றும் விண்ணப்பக் காலம்", enterprise: "மகளிர் அல்லது SC/ST தகுதி, புதிய தொழில் மற்றும் வங்கி நிபந்தனைகள்", pmjay: "பிஎம்-ஜேஏஒய் பயனாளர் பட்டியல் மற்றும் காப்பீட்டு வழி", seniorPmjay: "வருமான வரம்பில்லாத 70+ ஆயுஷ்மான் வய் வந்தனா வழி", tribalStudy: "சமுதாயத் தகுதி, பொருந்தும் படிப்புகள் மற்றும் அரசாணையில் உள்ள விண்ணப்ப வழி", schoolHistory: "பள்ளிப் படிப்பு, பாடநெறி மற்றும் கல்வி நிறுவன நிபந்தனைகள்", solarHome: "வீட்டு மின் இணைப்பு, மேற்கூரை மற்றும் நிறுவல் நிபந்தனைகள்", epf: "முதல்முறை ஊழியர் நிலை, EPFO ஊதியம், தேதிகள் மற்றும் பங்களிப்பு" },
        hi: { uyegp: "श्रेणी की आयु, कम से कम आठवीं कक्षा, पारिवारिक आय, स्थानीय निवास और व्यवसाय की शर्तें", residency: "राज्य का निवास और बस निगम के मौजूदा प्रमाण नियम", subhadra: "आधिकारिक कटऑफ पर आयु, परिवार की आय/कार्ड और अपवर्जन", kanyashree: "K1/K2 की आयु सीमा, अविवाहित स्थिति, नामांकन और मौजूदा नियम", farmerRecord: "पात्र किसान श्रेणी, एग्रीस्टैक आईडी, भूमि/भूमिहीन स्थिति और अपवर्जन", farmerScholarship: "माता-पिता की सीएम-किसान लाभार्थी स्थिति, तय पाठ्यक्रम और आवेदन अवधि", kasp: "केरल KASP की लाभार्थी सूची और अस्पताल कवरेज", businessLoan: "उद्यम गतिविधि, ऋण श्रेणी और ऋणदाता की शर्तें", income: 'पारिवारिक आय और आवास की शर्तें', household: 'परिवार की पात्रता', exclusions: 'अपवर्जन नियम', land: 'भूमि के रिकॉर्ड', institution: 'संस्थान और लाभार्थी सूची', childAccount: "बालिका की आयु और अभिभावक की शर्तें", scholarship: "छात्रवृत्ति की अलग शर्तें और आवेदन अवधि", enterprise: "महिला या SC/ST पात्रता, नया उद्यम और बैंक की शर्तें", pmjay: "पीएम-जय लाभार्थी सूची और कवरेज का विकल्प", seniorPmjay: "आय सीमा के बिना 70+ आयुष्मान वय वंदना विकल्प", tribalStudy: "सरकारी आदेश में समुदाय, पाठ्यक्रम और आवेदन की शर्तें", schoolHistory: "स्कूल, पाठ्यक्रम और संस्था की शर्तें", solarHome: "घरेलू बिजली कनेक्शन, छत और स्थापना की शर्तें", epf: "पहली नौकरी, ईपीएफओ वेतन, तारीखें और अंशदान" }
    };
    const list = fields.map(field => field === 'sourceRules' ?
        (verification?.[lang] || verification?.en) : (labels[lang] || labels.en)[field]).filter(Boolean).join(', ');
    return lang === 'ta' ? 'அதிகாரப்பூர்வமாகச் சரிபார்க்க வேண்டியவை: ' + list :
        lang === 'hi' ? 'आधिकारिक तौर पर जाँचें: ' + list : 'Verify on the official site: ' + list + '.';
}

// Shared localized rule-question metadata used by the engine and both user flows.
const FOLLOW_FIELDS = {
 residence:{id:'residence',key:'residence',q:{en:'Do you live in a rural (village) or urban (town/city) area?',ta:'கிராமப்புறத்தில் வசிக்கிறீர்களா அல்லது நகர்ப்புறத்தில் வசிக்கிறீர்களா?',hi:'क्या आप ग्रामीण (गाँव) या शहरी (नगर) क्षेत्र में रहते हैं?'}},
 income:{id:'income',key:'annualFamilyIncome',q:{en:'What is your annual family income in rupees?',ta:'உங்கள் குடும்ப ஆண்டு வருமானம் எவ்வளவு ரூபாய்?',hi:'आपकी वार्षिक पारिवारिक आय कितने रुपये है?'}},
 govtSchoolHistory:{id:'govtschool',key:'govtSchoolHistory',q:{en:'Which type of school did you study in throughout classes 6–12: government, Tamil-medium government-aided, or other?',ta:'6 முதல் 12 வரை எந்த வகைப் பள்ளியில் படித்தீர்கள்: அரசுப் பள்ளி, அரசு உதவிபெறும் தமிழ்வழிப் பள்ளி அல்லது பிற பள்ளியா?',hi:'कक्षा 6–12 में किस प्रकार के स्कूल में पढ़े: सरकारी, तमिल माध्यम सहायता प्राप्त या अन्य?'}},
 firstGraduate:{id:'firstgraduate',key:'firstGraduate',q:{en:'Are you the first graduate in your family?',ta:'நீங்கள் குடும்பத்தின் முதல் பட்டதாரியா?',hi:'क्या आप अपने परिवार के पहले स्नातक हैं?'}},
 counsellingAdmission:{id:'counselling',key:'counsellingAdmission',q:{en:'Were you admitted through single-window counselling? Leave blank if not yet admitted.',ta:'ஒற்றைச் சாளரக் கலந்தாய்வு மூலம் சேர்ந்தீர்களா? இன்னும் சேரவில்லை என்றால் காலியாக விடுங்கள்.',hi:'एकल-खिड़की काउंसलिंग से प्रवेश लिया? अभी प्रवेश नहीं हुआ तो खाली छोड़ें।'}},
 siblingConcession:{id:'siblingconcession',key:'siblingConcession',q:{en:'Has any sibling already used First Graduate tuition fee concession for a professional course?',ta:'சகோதரர் அல்லது சகோதரி தொழில்முறைப் படிப்புக்கான முதல் பட்டதாரி கட்டணச் சலுகையை ஏற்கெனவே பெற்றாரா?',hi:'क्या भाई या बहन व्यावसायिक पाठ्यक्रम के लिए प्रथम स्नातक शुल्क रियायत पहले ले चुके हैं?'}},
 parentIncomeBelow8L:{id:'parentincome',key:'parentIncomeBelow8L',q:{en:'Is your parents’ combined annual income from all sources strictly below ₹8 lakh?',ta:'அனைத்து வருமானங்களையும் சேர்த்து பெற்றோரின் மொத்த ஆண்டு வருமானம் ₹8 லட்சத்திற்குக் குறைவா?',hi:'क्या सभी स्रोतों से माता-पिता की कुल वार्षिक आय ₹8 लाख से कम है?'}},
 familyLand:{id:'familyland',key:'familyLand',q:{en:'Does your family have registered cultivable land?',ta:'உங்கள் குடும்பத்திற்கு பதிவு செய்யப்பட்ட விவசாய நிலம் உள்ளதா?',hi:'क्या आपके परिवार के पास पंजीकृत खेती की जमीन है?'}},
 institution:{id:'institution',key:'institutionType',q:{en:'What type of institution do you study at?',ta:'நீங்கள் எந்த வகையான கல்வி நிறுவனத்தில் படிக்கிறீர்கள்?',hi:'आप किस प्रकार के संस्थान में पढ़ते हैं?'}},
 courseType:{id:'course',key:'courseType',q:{en:'What type of course are you studying?',ta:'நீங்கள் எந்த வகையான படிப்பைப் படிக்கிறீர்கள்?',hi:'आप किस प्रकार का पाठ्यक्रम पढ़ रहे हैं?'}}
};
Object.assign(FOLLOW_FIELDS,{"informalWorker": {"id": "informalworker", "key": "informalWorker", "q": {"en": "Do you work in the unorganised sector and have no EPFO, ESIC or government-funded NPS membership?", "ta": "அமைப்புசாரா துறையில் பணிபுரிகிறீர்களா, மேலும் EPFO, ESIC அல்லது அரசு நிதியுதவி NPS உறுப்பினராக இல்லையா?", "hi": "क्या आप असंगठित क्षेत्र में काम करते हैं और EPFO, ESIC या सरकारी NPS सदस्य नहीं हैं?"}}, "monthlyIncome15k": {"id": "monthly15k", "key": "monthlyIncome15k", "q": {"en": "Is your own monthly income ₹15,000 or less (not family income)?", "ta": "உங்கள் தனிப்பட்ட மாத வருமானம் ₹15,000 அல்லது அதற்குக் குறைவா (குடும்ப வருமானம் அல்ல)?", "hi": "क्या आपकी व्यक्तिगत मासिक आय ₹15,000 या कम है (पारिवारिक आय नहीं)?"}}, "incomeTaxpayer": {"id": "taxpayer", "key": "incomeTaxpayer", "q": {"en": "Are you an income tax payer?", "ta": "நீங்கள் வருமானவரி செலுத்துபவரா?", "hi": "क्या आप आयकरदाता हैं?"}}, "tnStateEmployee": {"id": "tnstateemployee", "key": "tnStateEmployee", "q": {"en": "Are you a Tamil Nadu State government employee or employee of an organisation covered by TN NHIS?", "ta": "நீங்கள் தமிழக அரசு ஊழியரா அல்லது தமிழக NHIS-ல் உள்ள நிறுவன ஊழியரா?", "hi": "क्या आप तमिलनाडु राज्य सरकार या TN NHIS में शामिल संस्था के कर्मचारी हैं?"}}, "tnStatePensioner": {"id": "tnstatepensioner", "key": "tnStatePensioner", "q": {"en": "Do you draw Tamil Nadu treasury pension/family pension or qualify under the specified CPS/TAPS retirement route?", "ta": "தமிழக கருவூல ஓய்வூதியம்/குடும்ப ஓய்வூதியம் பெறுகிறீர்களா அல்லது குறிப்பிட்ட CPS/TAPS ஓய்வு பிரிவில் தகுதி உள்ளதா?", "hi": "क्या आपको तमिलनाडु कोषागार पेंशन/परिवार पेंशन मिलती है या निर्दिष्ट CPS/TAPS सेवानिवृत्ति मार्ग पात्र है?"}}, "esiInsured": {"id": "esiinsured", "key": "esiInsured", "q": {"en": "Are you already registered as an ESI-insured employee through your employer?", "ta": "உங்கள் முதலாளி மூலம் ESI காப்பீட்டில் ஏற்கெனவே பதிவு செய்யப்பட்டுள்ளீர்களா?", "hi": "क्या आप नियोक्ता द्वारा ESI बीमित कर्मचारी के रूप में पहले से पंजीकृत हैं?"}}, "firstEpfJob": {"id": "firstepfjob", "key": "firstEpfJob", "q": {"en": "Was your first-ever EPF-contributing job started between 1 Aug 2025 and 31 Jul 2027?", "ta": "உங்கள் முதல் EPF பங்களிப்பு வேலை 1 ஆகஸ்ட் 2025 முதல் 31 ஜூலை 2027 வரை தொடங்கியதா?", "hi": "क्या आपकी पहली EPF अंशदान वाली नौकरी 1 अगस्त 2025 से 31 जुलाई 2027 के बीच शुरू हुई?"}}, "epfJoiningWage": {"id": "epfwage", "key": "epfJoiningWage", "q": {"en": "Were your gross monthly wages at joining ₹1 lakh or less?", "ta": "பணியில் சேர்ந்தபோது உங்கள் மொத்த மாத ஊதியம் ₹1 லட்சம் அல்லது அதற்குக் குறைவா?", "hi": "क्या नौकरी शुरू करते समय आपका सकल मासिक वेतन ₹1 लाख या कम था?"}}, "epfSixMonths": {"id": "epfsixmonths", "key": "epfSixMonths", "q": {"en": "Have you completed the required six months of EPF contributions with the same employer (seasonal exception as applicable)?", "ta": "அதே முதலாளியிடம் தேவையான ஆறு மாத EPF பங்களிப்பை முடித்துள்ளீர்களா (பொருந்தும் பருவகால விதியுடன்)?", "hi": "क्या उसी नियोक्ता के साथ आवश्यक छह माह EPF अंशदान पूरा हुआ (लागू मौसमी नियम सहित)?"}}, "newEnterprise": {"id": "newenterprise", "key": "newEnterprise", "q": {"en": "Are you planning to start a qualifying new enterprise (not simply expand an existing one)?", "ta": "ஏற்கெனவே உள்ள தொழிலை விரிவாக்குவது அல்லாமல் தகுதியான புதிய தொழில் தொடங்கத் திட்டமிடுகிறீர்களா?", "hi": "क्या आप मौजूदा व्यवसाय के विस्तार के बजाय पात्र नया उद्यम शुरू करना चाहते हैं?"}}, "traderEligible": {"id": "tradereligible", "key": "traderEligible", "q": {"en": "Are you a trader, shopkeeper or self-employed person with annual turnover ₹1.5 crore or less, not paying income tax, and not enrolled in EPFO, ESIC, NPS or PM-SYM?", "ta": "நீங்கள் வணிகர், கடைக்காரர் அல்லது சுயதொழிலாளரா? ஆண்டு விற்றுமுதல் ₹1.5 கோடி வரை, வருமானவரி செலுத்தாதவர், EPFO, ESIC, NPS, PM-SYM உறுப்பினர் அல்லாதவரா?", "hi": "क्या आप ₹1.5 करोड़ तक वार्षिक कारोबार वाले व्यापारी, दुकानदार या स्वरोजगार वाले हैं, आयकरदाता नहीं और EPFO, ESIC, NPS या PM-SYM सदस्य नहीं?"}}, "hasBankAccount": {"id": "hasbankaccount", "key": "hasBankAccount", "q": {"en": "Do you already have a bank account? (Optional; no account details)", "ta": "உங்களுக்கு ஏற்கெனவே வங்கிக் கணக்கு உள்ளதா? (விருப்பம்; கணக்கு விவரங்கள் வேண்டாம்)", "hi": "क्या आपका पहले से बैंक खाता है? (वैकल्पिक; खाता विवरण नहीं)"}}, "insuranceAccount": {"id": "insuranceaccount", "key": "insuranceAccount", "q": {"en": "Do you have an individual account at a participating bank or post office and want to check low-cost insurance? (No enrolment or payment here.)", "ta": "பங்கேற்கும் வங்கி அல்லது அஞ்சலகத்தில் தனிப்பட்ட கணக்கு உள்ளதா, குறைந்த கட்டணக் காப்பீட்டை அறிய விரும்புகிறீர்களா? (இங்கு பதிவு அல்லது பணம் செலுத்த வேண்டாம்.)", "hi": "क्या भागीदार बैंक या डाकघर में व्यक्तिगत खाता है और कम लागत बीमा देखना चाहते हैं? (यहाँ नामांकन या भुगतान नहीं।)"}}});
Object.assign(FOLLOW_FIELDS,{"boardMembership": {"id": "boardmembership", "key": "boardMembership", "q": {"en": "Do you have active membership in a Tamil Nadu construction, drivers or manual workers welfare board at the qualifying event?", "ta": "தகுதி நிகழ்வின்போது தமிழக கட்டுமான, ஓட்டுநர் அல்லது உடலுழைப்புத் தொழிலாளர் நலவாரியத்தில் உங்கள் பதிவு நடப்பில் இருந்ததா?", "hi": "पात्र घटना के समय क्या तमिलनाडु निर्माण, चालक या श्रमिक कल्याण बोर्ड में आपका पंजीकरण सक्रिय था?"}}, "boardSpectacles": {"id": "boardspectacles", "key": "boardSpectacles", "q": {"en": "Do you have an eye specialist prescription, a dated numbered spectacles receipt and no earlier board spectacles benefit?", "ta": "கண் மருத்துவர் பரிந்துரை, தேதி மற்றும் எண் உள்ள கண்கண்ணாடி ரசீது உள்ளதா, மேலும் இதற்கு முன் வாரிய கண்கண்ணாடி உதவி பெறவில்லையா?", "hi": "क्या आपके पास नेत्र विशेषज्ञ की पर्ची, दिनांक व क्रमांक वाली चश्मे की रसीद है और पहले बोर्ड से चश्मा सहायता नहीं ली?"}}, "parentBoardEducation": {"id": "parentboardeducation", "key": "parentBoardEducation", "q": {"en": "Is a parent actively registered with a Tamil Nadu workers welfare board, within the two-child education assistance limit, with only one parent claiming?", "ta": "தமிழக தொழிலாளர் நலவாரியத்தில் பெற்றோர் பதிவு நடப்பில் உள்ளதா, இரண்டு குழந்தைகள் கல்வி உதவி வரம்புக்குள் ஒரு பெற்றோர் மட்டும் கோருகிறாரா?", "hi": "क्या माता या पिता का तमिलनाडु श्रमिक कल्याण बोर्ड पंजीकरण सक्रिय है, दो बच्चों की शिक्षा सहायता सीमा के भीतर, और केवल एक अभिभावक दावा कर रहा है?"}}});
Object.assign(FOLLOW_FIELDS,{"bcCommunity": {"id": "bccommunity", "key": "bcCommunity", "q": {"en": "Do you belong to a Tamil Nadu BC, MBC or DNC category? (optional; no certificate number needed)", "ta": "தமிழ்நாடு BC, MBC அல்லது DNC பிரிவைச் சேர்ந்தவரா? (விருப்பம்; சான்றிதழ் எண் தேவையில்லை)", "hi": "क्या आप तमिलनाडु BC, MBC या DNC वर्ग में आते हैं? (वैकल्पिक; प्रमाणपत्र नंबर नहीं चाहिए)"}}, "bcCourseTrack": {"id": "bccoursetrack", "key": "bcCourseTrack", "q": {"en": "Which scholarship course track applies? (optional)", "ta": "எந்த உதவித்தொகைப் படிப்பு வகை பொருந்துகிறது? (விருப்பம்)", "hi": "कौन-सा छात्रवृत्ति पाठ्यक्रम वर्ग लागू है? (वैकल्पिक)"}}, "parentIncomeAtMost250k": {"id": "bcparentincome", "key": "parentIncomeAtMost250k", "q": {"en": "Is the combined annual parent/guardian income ₹2.5 lakh or less? (optional)", "ta": "பெற்றோர்/பாதுகாவலரின் மொத்த ஆண்டு வருமானம் ₹2.5 லட்சம் அல்லது அதற்குக் குறைவா? (விருப்பம்)", "hi": "क्या माता-पिता/अभिभावक की कुल वार्षिक आय ₹2.5 लाख या कम है? (वैकल्पिक)"}}, "firstDiplomaGraduate": {"id": "bcfirstdiploma", "key": "firstDiplomaGraduate", "q": {"en": "Are you the first diploma holder or graduate in your family? (optional)", "ta": "குடும்பத்தில் முதல் பட்டயதாரி அல்லது பட்டதாரி நீங்களா? (விருப்பம்)", "hi": "क्या आप परिवार के पहले डिप्लोमा धारक या स्नातक हैं? (वैकल्पिक)"}}, "governmentQuota": {"id": "bcgovtquota", "key": "governmentQuota", "q": {"en": "For a self-financing institution, is your seat in the government quota? (optional)", "ta": "சுயநிதி நிறுவனத்தில் உங்கள் சேர்க்கை அரசு ஒதுக்கீட்டு இடமா? (விருப்பம்)", "hi": "स्ववित्तपोषित संस्थान में क्या आपकी सीट सरकारी कोटे की है? (वैकल्पिक)"}}});
Object.assign(FOLLOW_FIELDS,{"handloomCoopMember": {"id": "handloomcoopmember", "key": "handloomCoopMember", "q": {"en": "Are you an enrolled member of a Tamil Nadu handloom weavers cooperative society? (optional)", "ta": "தமிழ்நாடு கைத்தறி நெசவாளர் கூட்டுறவு சங்கத்தின் பதிவு பெற்ற உறுப்பினரா? (விருப்பம்)", "hi": "क्या आप तमिलनाडु हथकरघा बुनकर सहकारी समिति के पंजीकृत सदस्य हैं? (वैकल्पिक)"}}, "handloomSavingsMember": {"id": "handloomsavingsmember", "key": "handloomSavingsMember", "q": {"en": "Are you enrolled in the Tamil Nadu Co-operative Handloom Weavers Savings and Security Scheme? (optional)", "ta": "தமிழ்நாடு கூட்டுறவு கைத்தறி நெசவாளர் சேமிப்பு பாதுகாப்புத் திட்டத்தில் பதிவு பெற்ற உறுப்பினரா? (விருப்பம்)", "hi": "क्या आप तमिलनाडु सहकारी हथकरघा बुनकर बचत एवं सुरक्षा योजना में पंजीकृत हैं? (वैकल्पिक)"}}});
Object.assign(FOLLOW_FIELDS,{"streetVendor": {"id": "streetvendor", "key": "streetVendor", "q": {"en": "Do you currently sell goods or services as a street vendor or hawker in a covered town? (optional)", "ta": "பொருந்தும் நகரத்தில் தெருவோர வியாபாரியாக பொருட்கள் அல்லது சேவைகளை விற்கிறீர்களா? (விருப்பம்)", "hi": "क्या आप किसी पात्र नगर में पथ विक्रेता या फेरीवाले के रूप में सामान या सेवाएँ बेचते हैं? (वैकल्पिक)"}}, "pmvTrade": {"id": "pmvtrade", "key": "pmvTrade", "q": {"en": "Do you currently work independently with hands/tools in one of the 18 PM Vishwakarma traditional trades listed in the scheme guide? (optional)", "ta": "திட்ட வழிகாட்டியில் உள்ள PM விஸ்வகர்மாவின் 18 பாரம்பரிய தொழில்களில் ஒன்றில் கைகள்/கருவிகளுடன் சுயதொழில் செய்கிறீர்களா? (விருப்பம்)", "hi": "क्या आप योजना मार्गदर्शिका के 18 पीएम विश्वकर्मा पारंपरिक ट्रेडों में हाथ/औजार से स्वतंत्र काम करते हैं? (वैकल्पिक)"}}, "pmvFamilyClear": {"id": "pmvfamilyclear", "key": "pmvFamilyClear", "q": {"en": "Is no member of your family (self, spouse, unmarried children) already registered under PM Vishwakarma or in government service? (optional)", "ta": "குடும்பத்தில் (நீங்கள், துணை, திருமணமாகாத குழந்தைகள்) யாரும் PM விஸ்வகர்மா பதிவு செய்யாதவராகவும் அரசுப் பணியில் இல்லாதவராகவும் இருக்கிறார்களா? (விருப்பம்)", "hi": "क्या परिवार (स्वयं, जीवनसाथी, अविवाहित बच्चे) में कोई पीएम विश्वकर्मा में पहले से पंजीकृत या सरकारी सेवा में नहीं है? (वैकल्पिक)"}}, "pmvLoanClear": {"id": "pmvloanclear", "key": "pmvLoanClear", "q": {"en": "Have you avoided similar government self-employment loans in the last 5 years, or fully repaid an earlier MUDRA/PM SVANidhi loan as permitted? (optional)", "ta": "கடந்த 5 ஆண்டில் இதே போன்ற அரசு சுயதொழில் கடன் பெறவில்லையா அல்லது விதிப்படி MUDRA/PM SVANidhi கடனை முழுமையாகத் திருப்பிச் செலுத்திவிட்டீர்களா? (விருப்பம்)", "hi": "क्या पिछले 5 वर्षों में समान सरकारी स्वरोजगार ऋण नहीं लिया, या अनुमत पिछले MUDRA/PM SVANidhi ऋण को पूरा चुका दिया? (वैकल्पिक)"}}, "pmegpBasic": {"id": "pmegpBasic", "key": "pmegpBasic", "q": {"en": "Is your planned new PMEGP project non-farm, with capital expenditure, no previous subsidy for the unit and no other family member claiming this new-unit benefit? (optional)", "ta": "புதிய PMEGP திட்டம் விவசாயமல்லாதது, மூலதனச் செலவுடன், அலகுக்கு முந்தைய மானியமின்றி, குடும்பத்தில் வேறு யாரும் இதே உதவியைக் கோராததா? (விருப்பம்)", "hi": "क्या नया PMEGP गैर-कृषि उद्यम पूंजीगत खर्च वाला है, इकाई को पूर्व सब्सिडी नहीं और परिवार का कोई दूसरा सदस्य यह लाभ नहीं ले रहा? (वैकल्पिक)"}}});
const ELIGIBILITY_ANSWER_LABELS = {
    residence:{rural:['Rural (village)','கிராமப்புறம்','ग्रामीण (गाँव)'],urban:['Urban (town/city)','நகர்ப்புறம்','शहरी (नगर)']},
    institution:{government:['Government institution','அரசு நிறுவனம்','सरकारी संस्था'],aided:['Government-aided institution','அரசு உதவி பெறும் நிறுவனம்','सरकारी सहायता प्राप्त संस्था'],private:['Private/self-financing institution','தனியார்/சுயநிதி நிறுவனம்','निजी/स्ववित्तपोषित संस्था'],other:['Other institution','பிற நிறுவனம்','अन्य संस्था']},
    courseType:{engineering:['B.E./B.Tech.','B.E./B.Tech.','B.E./B.Tech.'],professional:['Other professional degree','பிற தொழில்முறை பட்டம்','अन्य व्यावसायिक डिग्री'],undergraduate:['Other undergraduate degree','பிற இளநிலை பட்டம்','अन्य स्नातक डिग्री'],diploma:['Diploma/ITI','பட்டயம்/ITI','डिप्लोमा/ITI'],postgraduate:['Postgraduate/PhD','முதுநிலை/முனைவர் பட்டம்','स्नातकोत्तर/पीएचडी'],school:['School','பள்ளி','स्कूल'],other:['Other course','பிற படிப்பு','अन्य पाठ्यक्रम']},
    govtSchoolHistory:{yes:['Government schools, classes 6–12 throughout','6–12 வரை முழுவதும் அரசுப் பள்ளி','कक्षा 6–12 तक सरकारी स्कूल'],aided_tamil:['Tamil-medium government-aided schools, classes 6–12 throughout','6–12 வரை முழுவதும் அரசு உதவிபெறும் தமிழ்வழிப் பள்ளி','कक्षा 6–12 तक तमिल माध्यम सरकारी सहायता प्राप्त स्कूल'],no:['Other school history','பிற பள்ளிப் படிப்பு','अन्य स्कूल में पढ़ाई']},
    bcCourseTrack:{degree3:['Three-year undergraduate degree','மூன்று ஆண்டு இளநிலை பட்டம்','तीन वर्षीय स्नातक डिग्री'],poly3:['Three-year polytechnic diploma','மூன்று ஆண்டு பாலிடெக்னிக் பட்டயம்','तीन वर्षीय पॉलिटेक्निक डिप्लोमा'],prof4:['Four-year professional undergraduate degree','நான்கு ஆண்டு தொழில்முறை இளநிலை பட்டம்','चार वर्षीय व्यावसायिक स्नातक डिग्री'],other:['Other course','பிற படிப்பு','अन्य पाठ्यक्रम']}
};
const eligibilityText=(lang,values)=>values[lang==='ta'?1:lang==='hi'?2:0];
function rejectionAnswer(field,value,lang) {
    const options=typeof SCOPED_RULE_FIELDS!=='undefined'?SCOPED_RULE_FIELDS[field]?.options:null;
    const translated=options?.[value];
    if(translated)return translated[lang]||translated.en;
    const typed=ELIGIBILITY_ANSWER_LABELS[field]?.[value];
    if(typed)return eligibilityText(lang,typed);
    if(value==='yes')return eligibilityText(lang,['Yes','ஆம்','हाँ']);
    if(value==='no')return eligibilityText(lang,['No','இல்லை','नहीं']);
    return null; // Do not display or guess an unrecognized stored value.
}
function failureCriterionReason(field,profile,scheme,criteria,lang,reason,expected) {
    // Numeric and state constraints have a verified threshold, not a generic explanation.
    if(field==='income'&&Number.isFinite(criteria.maxAnnualIncome)){
        const n=new Intl.NumberFormat('en-IN'),actual='₹'+n.format(profile.annualFamilyIncome),limit='₹'+n.format(criteria.maxAnnualIncome),op=criteria.incomeStrict?'<':'≤';
        return eligibilityText(lang,[`Your annual family income is ${actual}; the scheme requires income ${op} ${limit}.`,`உங்கள் குடும்ப ஆண்டு வருமானம் ${actual}; இத்திட்டத்திற்கு வருமானம் ${op} ${limit} வேண்டும்.`,`आपकी वार्षिक पारिवारिक आय ${actual} है; योजना की आय सीमा ${op} ${limit} है।`]);
    }
    if(field==='state'&&criteria.state){
        const label=value=>Object.entries(SCHEME_STATE_LABELS).find(([key])=>normalizeEligibilityState(key)===normalizeEligibilityState(value))?.[1];
        const required=label(criteria.state),actual=label(profile.state);
        if(required&&actual)return eligibilityText(lang,[`This scheme requires ${required[0]}; you selected ${actual[0]}.`,`இத்திட்டம் ${required[1]} மாநிலத்திற்கானது; நீங்கள் ${actual[1]} தேர்ந்தெடுத்தீர்கள்.`,`यह योजना ${required[2]} के लिए है; आपने ${actual[2]} चुना।`]);
        if(required)return eligibilityText(lang,[`This scheme requires ${required[0]}; your selected state does not match.`,`இத்திட்டம் ${required[1]} மாநிலத்திற்கானது; நீங்கள் தேர்ந்தெடுத்த மாநிலம் பொருந்தவில்லை.`,`यह योजना ${required[2]} के लिए है; आपका चुना राज्य मेल नहीं खाता।`]);
    }
    if(field==='courseType'&&scheme.id==='vetri-laptop'&&profile.studyYear>2){
        const answer=rejectionAnswer(field,profile.courseType,lang);
        if(answer)return eligibilityText(lang,[`For years after year 2, the reviewed laptop rule allows professional courses up to year 4; your course is ${answer}, year ${profile.studyYear}.`,`இரண்டாம் ஆண்டிற்குப் பின், ஆய்வு செய்த மடிக்கணினி விதி தொழில்முறைப் படிப்பில் நான்காம் ஆண்டு வரை அனுமதிக்கிறது; உங்கள் படிப்பு ${answer}, ஆண்டு ${profile.studyYear}.`,`दूसरे वर्ष के बाद समीक्षित लैपटॉप नियम व्यावसायिक पाठ्यक्रम के चौथे वर्ष तक लागू है; आपका पाठ्यक्रम ${answer}, वर्ष ${profile.studyYear} है।`]);
    }
    if(field==='scopeClassXI'&&profile[field]==='no'&&expected==='yes')
        return eligibilityText(lang,['This scheme is for students currently studying in Class XI; you answered that you are not currently studying in Class XI.','இந்தத் திட்டம் தற்போது 11ஆம் வகுப்பில் படிக்கும் மாணவர்களுக்கானது; நீங்கள் தற்போது 11ஆம் வகுப்பில் படிக்கவில்லை என்று பதிலளித்தீர்கள்.','यह योजना अभी कक्षा XI में पढ़ रहे विद्यार्थियों के लिए है; आपने बताया कि आप अभी कक्षा XI में नहीं पढ़ रहे हैं।']);
    if(field==='age'||field==='gender'||field==='occupation'){
        if(reason)return reason;
        if(field==='age')return eligibilityText(lang,[`Your age (${profile.age}) does not meet this screening route's age condition.`,`உங்கள் வயது (${profile.age}) இந்தத் திட்டப் பிரிவின் வயது நிபந்தனையுடன் பொருந்தவில்லை.`,`आपकी उम्र (${profile.age}) इस योजना की पात्रता आयु की शर्त से मेल नहीं खाती।`]);
    }
    const cfg=(typeof SCOPED_RULE_FIELDS!=='undefined'?SCOPED_RULE_FIELDS[field]:null)||FOLLOW_FIELDS[field];
    const question=cfg?.q?.[lang]||cfg?.q?.en;
    const answer=rejectionAnswer(field,profile[cfg?.key||field],lang);
    const accepted=(Array.isArray(expected)?expected:[expected]).map(v=>rejectionAnswer(field,v,lang)).filter(Boolean);
    const actual=answer?eligibilityText(lang,[`Your answer: ${answer}.`,`உங்கள் பதில்: ${answer}.`,`आपका उत्तर: ${answer}।`]):'';
    const required=accepted.length?eligibilityText(lang,[`Required answer: ${accepted.join(' / ')}.`,`தேவையான பதில்: ${accepted.join(' / ')}.`,`ज़रूरी उत्तर: ${accepted.join(' / ')}।`]):eligibilityText(lang,['This answer does not meet the screening condition.','இந்தப் பதில் தகுதி விதியுடன் பொருந்தவில்லை.','यह उत्तर पात्रता शर्त से मेल नहीं खाता।']);
    // Keep the question exactly as reviewed. Never negate negative or compound
    // wording: show the actual and required choices instead of inventing facts.
    return question?[question,actual,required].filter(Boolean).join(' '):reason||required;
}

function checkEligibility(profile, scheme, lang) {
    const criteria = scheme.id==="tn-adw-occupational-tools" && profile.scopeADWToolChoice==="sewing" ? {...scheme.criteria,maxAge:45} : scheme.criteria;
    const reasons = [];
    const missingFields = [];
    let failed = false;
    let checks = 0;
    let passed = 0;
    const matchFields = [];
    const criterionResults = [];
    const check = (field, known, matches, reason, expected) => {
        if(known&&!matches)reason=failureCriterionReason(field,profile,scheme,criteria,lang,reason,expected);
        criterionResults.push({ field, status: !known ? 'missing' : matches ? 'matched' : 'not_matched', reason: reason || '' });
        checks++;
        if (!known) missingFields.push(field);
        else if (matches) {
            passed++;
            matchFields.push(field);
        }
        else failed = true;
        if (reason) reasons.push(reason);
    };

    if (criteria.minAge !== undefined || criteria.maxAge !== undefined) {
        const age = profile.age;
        const known = Number.isInteger(age) && age >= 0 && age <= 120;
        const under = known && criteria.minAge !== undefined && age < criteria.minAge;
        const over = known && criteria.maxAge !== undefined && age > criteria.maxAge;
        check('age', known, !under && !over, !known ? getAgeMissingMessage(lang) :
            under ? getAgeFailMessage(lang, age, criteria.minAge, 'min') :
            over ? getAgeFailMessage(lang, age, criteria.maxAge, 'max') : getAgePassMessage(lang, age));
    }
    if (criteria.occupation && !criteria.occupation.includes('any')) {
        const occupation = normalizeOccupation(profile.occupation);
        const known = !!occupation && occupation !== 'other';
        const matches = criteria.occupation.includes(occupation);
        check('occupation', known, matches, !known ? getOccupationMissingMessage(lang) :
            matches ? getOccupationPassMessage(lang, occupation) :
                getOccupationFailMessage(lang, occupation, criteria.occupation, scheme.name[lang]));
    }
    if (criteria.gender && criteria.gender !== 'any') {
        // "Other / prefer not to say" cannot settle a gender-restricted rule.
        const known = profile.gender === 'female' || profile.gender === 'male';
        const matches = profile.gender === criteria.gender;
        check('gender', known, matches, !known ? getGenderMissingMessage(lang, criteria.gender) :
            matches ? getGenderPassMessage(lang, criteria.gender) : getGenderFailMessage(lang, criteria.gender));
    }
    if (criteria.state && !scheme.scopedServiceArea) {
        const state = normalizeEligibilityState(profile.state);
        const required = normalizeEligibilityState(criteria.state);
        const matches = state === required;
        const message = {
            en: 'Check the required state on the official scheme website.',
            hi: 'राज्य की शर्त आधिकारिक वेबसाइट पर देखें।',
            ta: 'மாநிலத் தேவையைத் திட்டத்தின் அதிகாரப்பூர்வ தளத்தில் பாருங்கள்.'
        };
        check('state', !!state, matches, matches ? null : message[lang] || message.en);
    }

    // Only reject a known incompatible self-reported field; missing optional facts
    // stay as official checks, except an explicitly gated scheme like the 7.5% route.
    const detailMismatch = {en:'One of your additional details does not match the current scheme rule.', ta:'உங்கள் கூடுதல் விவரங்களில் ஒன்று திட்ட விதியுடன் பொருந்தவில்லை.', hi:'आपकी अतिरिक्त जानकारी वर्तमान योजना नियम से मेल नहीं खाती।'};
    const knownCheck = (field, value, matches, expected) => {
        if (value != null && value !== '') check(field,true,matches, matches ? null : detailMismatch[lang] || detailMismatch.en,expected);
        else criterionResults.push({field, status: 'missing', reason: ''});
    };
    if (criteria.residence) {
        const residence = profile.residence;
        const known = residence === 'rural' || residence === 'urban';
        check('residence',known,residence===criteria.residence,known&&residence!==criteria.residence?detailMismatch[lang]||detailMismatch.en:null,criteria.residence);
    }
    const professional = ['engineering','professional'].includes(profile.courseType);
    if (scheme.id === 'vetri-laptop') {
        knownCheck('institution',profile.institutionType==='other'?null:profile.institutionType,['government','aided'].includes(profile.institutionType),['government','aided']);
        if (profile.studyYear && profile.studyYear > 2 && profile.courseType) knownCheck('courseType',profile.courseType,professional && profile.studyYear <= 4);
    }
    if (['tamil-pudhalvan','pudhumai-penn'].includes(scheme.id)) {
        // The 6–12 rule includes government schools and Tamil-medium aided
        // schools. The diploma/ITI pathway has separate school-stage exceptions.
        const schooling=profile.govtSchoolHistory;
        if(['yes','aided_tamil'].includes(schooling)) knownCheck('govtSchoolHistory',schooling,true);
        else if(schooling==='no' && ['engineering','professional','undergraduate'].includes(profile.courseType))
            knownCheck('govtSchoolHistory',schooling,false,['yes','aided_tamil']);
        else criterionResults.push({field:'govtSchoolHistory',status:'missing',reason:''});
        if(['school','postgraduate'].includes(profile.courseType)) knownCheck('courseType',profile.courseType,false);
        else if(['engineering','professional','undergraduate','diploma'].includes(profile.courseType)) knownCheck('courseType',profile.courseType,true);
        else criterionResults.push({field:'courseType',status:'missing',reason:''});
    }
    if (scheme.id === 'tn-first-graduate') {
        knownCheck('firstGraduate', profile.firstGraduate, profile.firstGraduate === 'yes','yes');
        knownCheck('siblingConcession',['yes','no'].includes(profile.siblingConcession)?profile.siblingConcession:null,profile.siblingConcession==='no','no');
        knownCheck('counsellingAdmission',['yes','no'].includes(profile.counsellingAdmission)?profile.counsellingAdmission:null,profile.counsellingAdmission==='yes','yes');
        knownCheck('courseType',profile.courseType==='other'?null:profile.courseType,professional,['engineering','professional']);
    }
    if (['tn-bc-ug-free','tn-bc-polytechnic-free','tn-bc-professional-free'].includes(scheme.id)) {
        const route={'tn-bc-ug-free':'degree3','tn-bc-polytechnic-free':'poly3','tn-bc-professional-free':'prof4'}[scheme.id];
        const yn=(field,value,expected='yes')=>check(field,['yes','no'].includes(value),value===expected, value==='no'?detailMismatch[lang]||detailMismatch.en:null,expected);
        yn('bcCommunity',profile.bcCommunity);
        // Do not request additional sensitive or unrelated scholarship facts
        // until the applicant voluntarily confirms category and course track.
        if(profile.bcCommunity==='yes'){
            check('bcCourseTrack',['degree3','poly3','prof4','other'].includes(profile.bcCourseTrack),profile.bcCourseTrack===route,null,route);
            if(profile.bcCourseTrack===route){
                const institution=profile.institutionType;
                check('institution',['government','aided','private','other'].includes(institution),
                    ['government','aided'].includes(institution)||(route==='prof4'&&institution==='private'),null);
                if(route!=='degree3')yn('parentIncomeAtMost250k',profile.parentIncomeAtMost250k);
                if(route==='poly3')yn('firstDiplomaGraduate',profile.firstDiplomaGraduate);
                if(route==='prof4'){
                    yn('firstGraduate',profile.firstGraduate);
                    if(institution==='private')yn('governmentQuota',profile.governmentQuota);
                }
            }
        }
    }
    if (scheme.id === 'tn-aicte-tfw') {
        const parentIncomeKnown=['yes','no'].includes(profile.parentIncomeBelow8L);
        check('parentIncomeBelow8L',parentIncomeKnown,profile.parentIncomeBelow8L==='yes', parentIncomeKnown && profile.parentIncomeBelow8L==='no' ? detailMismatch[lang] || detailMismatch.en : null,'yes');
        knownCheck('counsellingAdmission',['yes','no'].includes(profile.counsellingAdmission)?profile.counsellingAdmission:null,profile.counsellingAdmission==='yes','yes');
        knownCheck('courseType',profile.courseType==='other'?null:profile.courseType,profile.courseType==='engineering','engineering');
        knownCheck('institution',profile.institutionType==='other'?null:profile.institutionType,['aided','private'].includes(profile.institutionType),['aided','private']);
    }
    if (scheme.id === 'tn-govt-school-75-fee-waiver') {
        knownCheck('counsellingAdmission',['yes','no'].includes(profile.counsellingAdmission)?profile.counsellingAdmission:null,profile.counsellingAdmission==='yes','yes');
        check('govtSchoolHistory',!!profile.govtSchoolHistory,profile.govtSchoolHistory === 'yes',null,'yes');
        knownCheck('courseType',profile.courseType==='other'?null:profile.courseType,profile.courseType==='engineering','engineering');
    }
    if (['pm-kisan','pm-kisan-maandhan'].includes(scheme.id)) {
        knownCheck('familyLand',profile.familyLand,profile.familyLand === 'yes','yes');
    }
    if (Number.isFinite(criteria.maxAnnualIncome)) {
        const income = profile.annualFamilyIncome;
        const known = Number.isSafeInteger(income) && income >= 0;
        const matches = known && (criteria.incomeStrict ? income < criteria.maxAnnualIncome : income <= criteria.maxAnnualIncome);
        const messages = { en: 'Check the annual family income limit and income certificate on the official page.', ta: 'குடும்ப ஆண்டு வருமான வரம்பையும் வருமானச் சான்றையும் அதிகாரப்பூர்வ தளத்தில் சரிபாருங்கள்.', hi: 'वार्षिक पारिवारिक आय सीमा और आय प्रमाणपत्र आधिकारिक पृष्ठ पर जाँचें।' };
        check('income', known, matches, messages[lang] || messages.en);
    }

    if(scheme.id==='tn-uwwb-higher-education'){
        const course=profile.courseType;
        knownCheck('courseType',course==='other'?null:course,['engineering','professional','undergraduate','postgraduate','diploma'].includes(course));
    }
    if(scheme.id==='pmjdy')knownCheck('hasBankAccount',profile.hasBankAccount,profile.hasBankAccount==='no','no');
    if(['pmjjby','pmsby'].includes(scheme.id))knownCheck('insuranceAccount',profile.insuranceAccount,profile.insuranceAccount==='yes','yes');
    // Explicit role-specific answers only. Never substitute household income,
    // state of residence or an occupation label for a missing employment fact.
    for(const [field,expected] of Object.entries(scheme.profileChecks||{})){
        if(scheme.id==='pm-vishwakarma'&&field!=='pmvTrade'&&profile.pmvTrade!=='yes')continue;
        if(scheme.id==='pm-employment-generation'&&field==='pmegpBasic'&&profile.newEnterprise!=='yes')continue;
        const value=profile[field], known=['yes','no'].includes(value);
        check(field,known,value===expected,known&&value!==expected?detailMismatch[lang]||detailMismatch.en:null,expected);
    }

    if(scheme.id==='tn-disability-pension' && scheme.scopedScreening && profile.scopeDisability40==='yes'){
        const employment=profile.scopeDapsEmployment;
        const known=['unemployed','private','self','other'].includes(employment);
        check('scopeDapsEmployment',known,employment!=='other',known&&employment==='other'?detailMismatch[lang]||detailMismatch.en:null);
        if(['private','self'].includes(employment)){
            const value=profile.scopeOwnIncome300k, knownIncome=['yes','no'].includes(value);
            check('scopeOwnIncome300k',knownIncome,value==='yes',knownIncome&&value==='no'?detailMismatch[lang]||detailMismatch.en:null);
        }
    }

    if(scheme.id==='tn-disability-unemployment-assistance' && scheme.scopedScreening && profile.scopeCertifiedDisability==='yes' && profile.scopeEmploymentRegister1y==='yes' && profile.scopeCurrentlyStudent==='no' && profile.scopeCurrentlyEmployed==='no'){
        const ageKnown=Number.isInteger(profile.age)&&profile.age>=0&&profile.age<=120;
        const over=ageKnown?profile.age>45:profile.scopeAgeOver45==='yes';
        const known=ageKnown||['yes','no'].includes(profile.scopeAgeOver45);
        if(!known)check('scopeAgeOver45',false,false,'');
        // Above 45 is not a disqualifying age; only the concurrent pension condition applies.
        if(known&&over){const value=profile.scopeDisabilityPensionNow,k=['yes','no'].includes(value);
            check('scopeDisabilityPensionNow',k,value==='no',k&&value==='yes'?detailMismatch[lang]||detailMismatch.en:null);}
    }

    if(scheme.id==='tn-adw-welfare-hostels' && scheme.scopedScreening && profile.scopeHostelClassIVCollege==='yes' && profile.parentIncomeAtMost250k==='yes'){
        if(profile.gender!=='female'){
            const value=profile.scopeADWHostelDistance,k=['yes','no'].includes(value);
            check('scopeADWHostelDistance',k,value==='yes',k&&value==='no'?detailMismatch[lang]||detailMismatch.en:null);
        }
    }

    if(scheme.id==='tn-adw-phd'&&scheme.scopedScreening&&profile.scopePhdFullTime==='yes'){
        const age=profile.age,known=Number.isInteger(age)&&age>=1&&age<=120;
        const limit=profile.gender==='male'?50:profile.gender==='female'?55:null;
        if(known&&limit)check('age',true,age<=limit,age>limit?getAgeFailMessage(lang,age,limit,'max'):null);
        else {
            const value=profile.scopePhdAgeRule,k=['yes','no'].includes(value);
            check('scopePhdAgeRule',k,value==='yes',k&&value==='no'?detailMismatch[lang]||detailMismatch.en:null);
        }
    }

    if(scheme.id==='tn-adw-occupational-tools'&&scheme.scopedScreening&&profile.scopeADWCommunity==='yes'&&profile.scopeADWToolLivelihood==='yes'&&profile.scopeADWToolIncome==='yes'){
        const tool=profile.scopeADWToolChoice,k=['sewing','ironing','none'].includes(tool);
        check('scopeADWToolChoice',k,tool==='sewing'||tool==='ironing',null,['sewing','ironing']);
        if(tool==='sewing'||tool==='ironing'){
            if(tool==='sewing'){
                const trained=profile.scopeADWSewingTraining;
                check('scopeADWSewingTraining',['yes','no'].includes(trained),trained==='yes',null);
            }
            for(const [field,expected] of [['scopeADWToolOther','no'],['scopeADWToolRepeat','yes']]){
                const val=profile[field];check(field,['yes','no'].includes(val),val===expected,null);
            }
        }
    }
    if(scheme.id==='tn-bc-welfare-hostels'&&scheme.scopedScreening&&profile.scopeBCHostelSeek==='yes'){
        const rescued=profile.scopeBCHostelRescued,k=['yes','no'].includes(rescued);
        // Both answers are valid; the statutory exception bypasses ordinary criteria.
        check('scopeBCHostelRescued',k,k,null);
        if(rescued==='no'){
            for(const field of ['scopeBCHostelCourse','scopeBCHostelIncome']){
                const val=profile[field];check(field,['yes','no'].includes(val),val==='yes',null);
            }
            if(profile.gender!=='female'){
                const val=profile.scopeBCHostelDistance;check('scopeBCHostelDistance',['yes','no'].includes(val),val==='yes',null);
            }
        }
    }

    if(scheme.id==='tn-needs'&&scheme.scopedScreening&&Number.isInteger(profile.age)&&profile.age>45){
        const val=profile.scopeNEEDSSpecialCategory;check('scopeNEEDSSpecialCategory',['yes','no'].includes(val),val==='yes',null);
    }
    if(scheme.id==='tn-aabcs'&&scheme.scopedScreening&&profile.scopeSCST==='yes'&&profile.scopeAABCSFullOwnership==='yes'){
        const route=profile.scopeAABCSRoute,activity=profile.scopeAABCSActivity;
        check('scopeAABCSRoute',['new','expansion','none'].includes(route),['new','expansion'].includes(route),null,['new','expansion']);
        if(route==='new'){
            const age=profile.age,known=Number.isInteger(age)&&age>=0&&age<=120;
            check('age',known,known&&age<=55,!known?getAgeMissingMessage(lang):age>55?getAgeFailMessage(lang,age,55,'max'):getAgePassMessage(lang,age));
        }
        if(['new','expansion'].includes(route)){
            check('scopeAABCSActivity',['manufacturing','service','trade','other'].includes(activity),['manufacturing','service','trade'].includes(activity),null);
            if(activity==='trade'){
                const val=profile.scopeAABCSTradeThreshold;check('scopeAABCSTradeThreshold',['yes','no'].includes(val),val==='yes',null);
            }
        }
    }
    if(scheme.id==='tn-kalaignar-kaivinai'&&scheme.scopedScreening){
        const trade=profile.scopeKKTTrade,opts=SCOPED_RULE_FIELDS.scopeKKTTrade.options;
        const known=typeof trade==='string'&&Object.prototype.hasOwnProperty.call(opts,trade);
        check('scopeKKTTrade',known,known&&trade!=='none',null);
    }

    if(scheme.id==='national-apprenticeship-naps2'&&scheme.scopedScreening){
        const age=profile.scopeNAPSRegAge;
        check('scopeNAPSRegAge',['under14','14to17','18to35','over35'].includes(age),['14to17','18to35'].includes(age),null,['14to17','18to35']);
        if(age==='14to17'){
            const h=profile.scopeNAPSHazardous;check('scopeNAPSHazardous',['yes','no'].includes(h),h==='no',null);
        }
    }

    if(scheme.id==='pm-matru-vandana'&&scheme.scopedScreening&&profile.scopeMaternityBeneficiary==='yes'){
        const age=profile.scopePMMVYAge,category=profile.scopePMMVYCategory,route=profile.scopePMMVYRoute;
        check('scopePMMVYAge',['under','ok','at55','over'].includes(age),['ok','at55'].includes(age),null);
        const opts=SCOPED_RULE_FIELDS.scopePMMVYCategory.options;
        const known=typeof category==='string'&&Object.prototype.hasOwnProperty.call(opts,category);
        check('scopePMMVYCategory',known,known&&category!=='none',null);
        // Never ask for or predict fetal sex. Second pregnancy remains pending until birth.
        const liveRoute=['first','secondGirl','other'].includes(route);
        check('scopePMMVYRoute',liveRoute,['first','secondGirl'].includes(route),null);
        if(route==='secondGirl'){
            const reg=profile.scopePMMVYSecondRegistered;
            check('scopePMMVYSecondRegistered',['yes','no'].includes(reg),reg==='yes',null);
        }
    }
    if(scheme.id==='tn-janani-suraksha'&&scheme.scopedScreening&&profile.scopeMaternityBeneficiary==='yes'){
        const val=profile.scopeJSYFacility;
        check('scopeJSYFacility',['govt','accredited','homePast','other'].includes(val),['govt','accredited','homePast'].includes(val),null);
        if(val==='accredited'){
            const category=profile.scopeJSYPrivateCategory;check('scopeJSYPrivateCategory',['yes','no'].includes(category),category==='yes',null);
        }
        if(val==='homePast'){
            const bpl=profile.scopeJSYHomeBPL;check('scopeJSYHomeBPL',['yes','no'].includes(bpl),bpl==='yes',null);
        }
    }
    if(scheme.id==='tn-jssk'&&scheme.scopedScreening){
        const val=profile.scopeJSSKRoute;
        check('scopeJSSKRoute',['maternal','infant','other'].includes(val),['maternal','infant'].includes(val),null);
    }

    if(scheme.id==='tn-disability-student-scholarship'&&scheme.scopedScreening&&profile.scopeCertifiedDisability==='yes'){
        const course=profile.scopeStudentDisabilityCourse;
        check('scopeStudentDisabilityCourse',['class1to9','above9','other'].includes(course),['class1to9','above9'].includes(course),null);
        if(course==='above9'){
            const passed=profile.scopeStudentDisabilityPass;
            check('scopeStudentDisabilityPass',['yes','no'].includes(passed),passed==='yes',null);
        }
    }
    if(scheme.id==='tn-mannin-magal'&&scheme.scopedScreening){
        const route=profile.scopeManninApplicant;
        check('scopeManninApplicant',['woman','exception','other'].includes(route),['woman','exception'].includes(route),null);
    }
    if(scheme.id==='tn-solar-pumpset'&&scheme.scopedScreening){
        const route=profile.scopeSolarRoute;
        // Unconfirmed groundwater classification remains missing, not a rejected or approved claim.
        check('scopeSolarRoute',['safe','diesel'].includes(route),['safe','diesel'].includes(route),null);
    }

    if(scheme.id==='gj-ganga-swarupa'&&scheme.scopedScreening&&profile.scopeGangaNotRemarried==='yes'){
        const val=profile.scopeGangaIncome;
        check('scopeGangaIncome',['ruralYes','urbanYes','ruralNo','urbanNo'].includes(val),['ruralYes','urbanYes'].includes(val),null);
    }
    if(scheme.id==='kl-saranya'&&scheme.scopedScreening){
        const val=profile.scopeSaranyaCategory;
        const supported=['widow','divorced','deserted','unmarried','stMother','disability','bedridden'];
        check('scopeSaranyaCategory',[...supported,'other'].includes(val),supported.includes(val),null);
        if(val==='unmarried'){
            const age=profile.scopeSaranyaApr30;
            check('scopeSaranyaApr30',['yes','no'].includes(age),age==='yes',null);
        }
    }

    if(scheme.id==='vetri-magalir-goats'&&scheme.scopedScreening){
        const category=profile.scopeGoatCategory,land=profile.scopeGoatLand;
        const cats=['widow','deserted','transgender','disability','familyDisability'];
        check('scopeGoatCategory',[...cats,'none'].includes(category),cats.includes(category),null);
        check('scopeGoatLand',['none','home','other'].includes(land),['none','home'].includes(land),null);
    }
    if(scheme.id==='tn-free-milch-cow'&&scheme.scopedScreening){
        const category=profile.scopeCowCategory;
        check('scopeCowCategory',['woman','transgender','other'].includes(category),['woman','transgender'].includes(category),null);
    }
    if(['vetri-magalir-goats','tn-free-milch-cow'].includes(scheme.id)&&scheme.scopedScreening){
        const count=profile.scopeLivestockPoultry;
        // District wording differs exactly at 100, so keep that case pending.
        check('scopeLivestockPoultry',['under','over'].includes(count),count==='under',null);
    }

    if(scheme.id==='tn-uwwb-accident'&&scheme.scopedScreening&&profile.scopeAccidentTNBoard==='yes'){
        const route=profile.scopeAccidentRoute,allowed=['ordinaryDeath','ordinaryDisability','worksiteDeath','worksiteDisability'];
        check('scopeAccidentRoute',[...allowed,'other'].includes(route),allowed.includes(route),null);
        const yes=(field,expect='yes')=>check(field,['yes','no'].includes(profile[field]),profile[field]===expect,null);
        if(['ordinaryDeath','ordinaryDisability'].includes(route))yes('scopeAccidentOrdinaryLive');
        if(['worksiteDeath','worksiteDisability'].includes(route))yes('scopeAccidentConstructionWork');
        if(route==='ordinaryDisability')yes('scopeAccidentJobDisability');
        if(route==='worksiteDeath')yes('scopeAccidentDeathESIPF','no');
        // Death documents/nominee are not required from a living disability claimant.
        if(['ordinaryDeath','worksiteDeath'].includes(route))yes('scopeBoardHeirNominee');
    }

    if(['tn-maniammaiyar-widow-daughter','tn-therasa-orphan-marriage'].includes(scheme.id)&&scheme.scopedScreening){
        const date=profile.scopeMarriagePreWindow;
        check('scopeMarriagePreWindow',['early','later','after'].includes(date),['early','later'].includes(date),null);
    }
    if(scheme.id==='tn-intercaste-marriage'&&scheme.scopedScreening){
        const category=profile.scopeIntercasteCategories;
        check('scopeIntercasteCategories',['scst','fcbc','other'].includes(category),['scst','fcbc'].includes(category),null);
    }

    if(scheme.id==='tn-muthulakshmi-maternity'&&scheme.scopedScreening&&profile.scopeMaternityBeneficiary==='yes'){
        const group=profile.scopeMRMBSGroup,birth=profile.scopeMRMBSBirthOrder;
        const covered=['bpl','farmer','refugee'];
        // Uncertified category and disputed later deliveries need the nurse, not a guessed denial or approval.
        check('scopeMRMBSGroup',covered.includes(group),covered.includes(group),null);
        check('scopeMRMBSBirthOrder',['first','second'].includes(birth),['first','second'].includes(birth),null);
    }

    if(scheme.id==='ga-laadli-laxmi'&&scheme.scopedScreening){
        const route=profile.scopeGoaLaxmiRoute;
        check('scopeGoaLaxmiRoute',['bornGoa','bornOutside','exception'].includes(route),['bornGoa','bornOutside','exception'].includes(route),null);
        if(['bornGoa','bornOutside'].includes(route)){
            for(const f of ['scopeGoa15Years','scopeGoaParentRoute','scopeGoaParentIncome',...(route==='bornOutside'?['scopeGoaSchool7']:[])])check(f,['yes','no'].includes(profile[f]),profile[f]==='yes',null);
        }
    }
    if(scheme.id==='rj-palanhar'&&scheme.scopedScreening){
        const age=profile.scopePalanharAge,income=profile.scopePalanharIncome;
        check('scopePalanharAge',['under2','two5','six17','adult'].includes(age),['under2','two5','six17'].includes(age),null,['under2','two5','six17']);
        check('scopePalanharIncome',['below','above'].includes(income),income==='below',null);
        if(['two5','six17'].includes(age))check('scopePalanharAttendance',['yes','no'].includes(profile.scopePalanharAttendance),profile.scopePalanharAttendance==='yes',null);
    }

    if(scheme.id==='tn-dharmambal-remarriage'&&scheme.scopedScreening){
        const bride=profile.scopeRemarriageBrideAge,groom=profile.scopeRemarriageGroomAge,when=profile.scopeRemarriageWindow;
        check('scopeRemarriageBrideAge',['under18','twentyPlus'].includes(bride),bride==='twentyPlus',null);
        check('scopeRemarriageGroomAge',['under21','twentyone39','over40'].includes(groom),groom==='twentyone39',null);
        // Future marriage, unclear conflicting prior guidance and age boundaries stay unresolved.
        check('scopeRemarriageWindow',['within','late'].includes(when),when==='within',null);
    }
    if(scheme.id==='tn-disability-maintenance'&&scheme.scopedScreening&&profile.scopeMaintCertificate==='yes'){
        const group=profile.scopeMaintGroup, covered=['intellectual','dystrophyLeprosy','autism','state40','severe'];
        check('scopeMaintGroup',covered.includes(group),covered.includes(group),null);
        if(covered.includes(group)){
            const field=group==='severe'?'scopeMaint75':'scopeMaint40',v=profile[field];
            check(field,['below','above'].includes(v),v==='above',null);
            if(['intellectual','dystrophyLeprosy','severe'].includes(group))check('scopeMaintRevenue',['yes','no'].includes(profile.scopeMaintRevenue),profile.scopeMaintRevenue==='no',null);
        }
    }

    if(scheme.id==='national-apprenticeship-nats'&&scheme.scopedScreening){
        const route=profile.scopeNATSQualification;
        // The sandwich route is institution-led; ordinary students who have not passed are not ordinary registrants.
        check('scopeNATSQualification',['passed','notYet'].includes(route),route==='passed',null);
        if(route==='passed')for(const [field,expected] of [['scopeNATSWithin5','yes'],['scopeNATSPrevious','no'],['scopeNATSExperience','no']])check(field,['yes','no'].includes(profile[field]),profile[field]===expected,null);
    }

    if(scheme.id==='ch-old-age-pension'&&scheme.scopedScreening){
        const res=profile.scopeChOldAgeResidence, income=profile.scopeChIncome150;
        check('scopeChOldAgeResidence',['less','more'].includes(res),res==='more',null);
        // Official page uses inconsistent monthly/annual wording. Above the published annual figure is unresolved.
        check('scopeChIncome150',income==='yes',income==='yes',null);
    }

    if(scheme.id==='ap-deepam2'&&scheme.scopedScreening&&profile.scopeDeepamRice==='yes'&&profile.scopeDeepamLPG==='yes'){
        // Incomplete linking or e-KYC needs official action, not a permanent denial.
        check('scopeDeepamKYC',profile.scopeDeepamKYC==='yes',profile.scopeDeepamKYC==='yes',null);
    }
    if(scheme.id==='assam-orunodoi'&&scheme.scopedScreening&&profile.scopeOruResidence==='yes'){
        const route=profile.scopeOruNomination, ordinary=['pwd','woman'].includes(route);
        check('scopeOruNomination',ordinary,ordinary,null);
        if(ordinary){
            check('scopeOruCard',['yes','no'].includes(profile.scopeOruCard),profile.scopeOruCard==='yes',null);
            check('scopeOruBankKYC',profile.scopeOruBankKYC==='yes',profile.scopeOruBankKYC==='yes',null);
            if(route==='woman'){const groups=['lowIncome','widow','older','vulnerable'];check('scopeOruInclusion',[...groups,'none'].includes(profile.scopeOruInclusion),groups.includes(profile.scopeOruInclusion),null);}
            for(const field of ['scopeOruPublicExclusion','scopeOruProfessionExclusion','scopeOruAssetExclusion'])check(field,['yes','no'].includes(profile[field]),profile[field]==='no',null);
        }
    }

    if(scheme.id==='punjab-aashirwad'&&scheme.scopedScreening){
        const route=profile.scopePunjabMarriageRoute,income=profile.scopePunjabIncome;
        // The historical list is not necessarily exhaustive today; other routes remain unresolved.
        check('scopePunjabMarriageRoute',route==='listed',route==='listed',null);
        // The two official form versions disagree at the exact threshold.
        check('scopePunjabIncome',['below','above'].includes(income),income==='below',null);
    }

    if(scheme.id==='tn-vetri-illatharasi-home-garden'&&scheme.scopedScreening){
        const identity=profile.scopeGardenOwnContact,kit=profile.scopeGardenKit;
        // No Aadhaar/mobile number is requested; no alternate identity is inferred.
        check('scopeGardenOwnContact',identity==='yes',identity==='yes',null);
        check('scopeGardenKit',['standard','shade'].includes(kit),['standard','shade'].includes(kit),null);
        if(kit==='shade'){
            const previous=profile.scopeGardenPrereq;
            // Portal home says recipients only while terms say prior application.
            check('scopeGardenPrereq',['received','none'].includes(previous),previous==='received',null);
        }
    }

    if(scheme.id==='pm-fasal-bima'&&scheme.scopedScreening){
        // Missing paperwork may be obtained through the applicable official route.
        const proof=profile.scopeCropProof;
        check('scopeCropProof',proof==='yes',proof==='yes',null);
    }

    if(scheme.id==='kl-sthree-suraksha'&&scheme.scopedScreening){
        const age=profile.age,known=Number.isInteger(age)&&age>=0&&age<=120;
        // Published range wording is not precise at the 60-year boundary.
        if(known&&age===60)criterionResults.push({field:'age',status:'official_check',reason:officialCheckMessage(['sourceRules'],lang,scheme.verification)});
        else check('age',known,known&&age>=35&&age<60,known?(age<35?getAgeFailMessage(lang,age,35,'min'):age>60?getAgeFailMessage(lang,age,59,'max'):null):null);
        if(profile.gender==='female')check('gender',true,true,null);
        else check('scopeSSWoman',['yes','no'].includes(profile.scopeSSWoman),profile.scopeSSWoman==='yes',null);
        // The official form explicitly asks daily wage work; the public notice
        // describes permanent/contract employment. Do not guess a rejection.
        const job=profile.scopeSSGovJob;
        if(job==='daily')criterionResults.push({field:'scopeSSGovJob',status:'official_check',reason:officialCheckMessage(['sourceRules'],lang,scheme.verification)});
        else check('scopeSSGovJob',['none','permanent'].includes(job),job==='none',null);
    }


    if(scheme.id==='ka-anna-bhagya'&&scheme.scopedScreening){
        const card=profile.scopeAnnaCard;
        check('scopeAnnaCard',['phh','aay','other','none'].includes(card),['phh','aay'].includes(card),
            ['other','none'].includes(card)?({en:'The current qualifying-card route requires PHH/BPL or AAY. Check new-card guidance if needed.',ta:'நடப்பு வழிக்கு பி.எச்.எச், பி.பி.எல் அல்லது ஏ.ஏ.ஒய் அட்டை தேவை. புதிய அட்டை வழியை அரசு தளத்தில் பாருங்கள்.',hi:'वर्तमान मार्ग के लिए PHH/BPL या AAY कार्ड चाहिए। जरूरत हो तो नए कार्ड की सरकारी जानकारी देखें।'}[lang]):null,['phh','aay']);
        if(card==='aay'){
            const members=profile.scopeAnnaAayMembers;
            if(members==='threeOrLess')criterionResults.push({field:'scopeAnnaAayMembers',status:'official_check',reason:scheme.verification[lang]});
            else check('scopeAnnaAayMembers',members==='fourPlus',members==='fourPlus',null);
        }
    }
    if(scheme.id==='pm-surya-ghar'&&scheme.scopedScreening){
        const route=profile.scopeSuryaConnection;
        if(route==='otherRoute')criterionResults.push({field:'scopeSuryaConnection',status:'official_check',reason:scheme.verification[lang]});
        else check('scopeSuryaConnection',['residential','nonResidential'].includes(route),route==='residential',route==='nonResidential'?({en:'This direct household subsidy route requires a grid-connected residential connection.',ta:'இந்த நேரடி வீட்டு மானிய வழிக்கு மின் கட்டமைப்புடன் இணைந்த வீட்டு இணைப்பு தேவை.',hi:'इस सीधे घरेलू अनुदान मार्ग के लिए ग्रिड से जुड़ा घरेलू कनेक्शन चाहिए।'}[lang]):null,'residential');
        if(route==='residential'){
            const roof=profile.scopeSuryaRoof, prior=profile.scopeSuryaPrior;
            check('scopeSuryaRoof',['yes','no'].includes(roof),roof==='yes',roof==='no'?({en:'The rooftop installation needs roof access and permission; enquire about alternative routes.',ta:'கூரையில் அமைக்க இடமும் அனுமதியும் வேண்டும். மாற்று வழிகளை அரசு தளத்தில் கேளுங்கள்.',hi:'छत पर लगाने की जगह और अनुमति चाहिए। अन्य मार्ग के बारे में पूछें।'}[lang]):null,'yes');
            if(roof==='yes'){
                if(prior==='other')criterionResults.push({field:'scopeSuryaPrior',status:'official_check',reason:scheme.verification[lang]});
                else check('scopeSuryaPrior',['new','expandBelow3','noAdditional'].includes(prior),['new','expandBelow3'].includes(prior),prior==='noAdditional'?({en:'No additional central subsidy is indicated for an unchanged or relocated subsidised system, or previously subsidised capacity of 3 kW or more.',ta:'அதே மானிய அமைப்பு அல்லது இடமாற்றிய அமைப்பு, அல்லது முன் 3 கிலோவாட் அல்லது மேல் மானியம் பெற்றால் கூடுதல் மத்திய மானியம் இல்லை.',hi:'उसी या स्थानांतरित सब्सिडी वाले संयंत्र अथवा पहले 3 किलोवाट या अधिक सब्सिडी पर अतिरिक्त केंद्रीय अनुदान नहीं।'}[lang]):null,['new','expandBelow3']);
            }
        }
    }

    // The form cannot verify these rules. Keep the scheme discoverable without
    // claiming a match, and ask the user to confirm on the official site.
    const unchecked = [...(scheme.verify || [])];
    if (scheme.id === 'ayushman-bharat' && Number.isInteger(profile.age) && profile.age >= 70) {
        unchecked.splice(0, unchecked.length, 'seniorPmjay');
        if (profile.age <= 120) matchFields.push('age70plus');
    }
    if (criteria.incomeLimit) unchecked.push('income');
    if (criteria.bpl && scheme.id !== 'ayushman-bharat') unchecked.push('household');
    if (criteria.exclusions?.length) unchecked.push('exclusions');
    if (['pm-kisan', 'pm-kisan-maandhan'].includes(scheme.id)) unchecked.push('land');
    if (scheme.id === 'tn-free-laptop') unchecked.push('institution');
    for (const field of [...new Set(unchecked)]) {
        criterionResults.push({field, status: 'official_check', reason: officialCheckMessage([field], lang, scheme.verification)});
    }
    const status = (scheme.browseOnly || scheme.discoveryOnly) ? 'catalog_only' : failed ? 'not_eligible' : missingFields.length ? 'need_more_info' :
        unchecked.length ? 'verify_official' : 'eligible';
    const eligible = status === 'eligible';
    const ruleCoverage = {matched:passed, evaluated:checks, missing:missingFields.length, officialChecks:[...new Set(unchecked)].length};
    const explanation = status === 'need_more_info' ? missingEligibilityMessage(missingFields, lang) :
        status==='catalog_only'&&scheme.discoveryGuidance ? (scheme.discoveryGuidance[lang]||scheme.discoveryGuidance.en) :
        ['catalog_only', 'verify_official'].includes(status) ? officialCheckMessage(unchecked, lang, scheme.verification) : buildExplanation(eligible, status==='not_eligible'?[...new Set(criterionResults.filter(row=>row.status==='not_matched').map(row=>row.reason).filter(Boolean))]:reasons, scheme, lang, profile);
    const missingDocuments = getMissingDocuments(profile, scheme, lang);
    const nextSteps = ['need_more_info', 'verify_official', 'catalog_only'].includes(status) ? [] : getNextSteps(eligible, scheme, lang);

    return {
        eligible,
        status,
        missing_fields: missingFields,
        match_fields: matchFields,
        criterion_results: criterionResults,
        // Do not fill personalized results with general programs that only fit by age.
        profile_match: !scheme.discoveryOnly && (status === 'eligible' || status === 'verify_official') && matchFields.some(field => field !== 'age'),
        unchecked_fields: unchecked,
        explanation,
        rule_coverage: ruleCoverage,
        scheme_name: scheme.name[lang],
        application_summary: {
            age: profile.age ? String(profile.age) : (lang === 'hi' ? 'प्रदान नहीं किया गया' : lang === 'ta' ? 'வழங்கப்படவில்லை' : 'Not provided'),
            occupation: profile.occupation ? getOccupationLabel(profile.occupation, lang) : (lang === 'hi' ? 'प्रदान नहीं किया गया' : lang === 'ta' ? 'வழங்கப்படவில்லை' : 'Not provided'),
            state: profile.state || (lang === 'hi' ? 'प्रदान नहीं किया गया' : lang === 'ta' ? 'வழங்கப்படவில்லை' : 'Not provided'),
            gender: profile.gender ? (lang === 'hi' ? (profile.gender === 'female' ? 'महिला' : profile.gender === 'male' ? 'पुरुष' : 'अन्य / नहीं बताया') : lang === 'ta' ? (profile.gender === 'female' ? 'பெண்' : profile.gender === 'male' ? 'ஆண்' : 'மற்றவை / கூறவில்லை') : profile.gender) : (lang === 'hi' ? 'प्रदान नहीं किया गया' : lang === 'ta' ? 'வழங்கப்படவில்லை' : 'Not provided')
        },
        missing_documents: missingDocuments,
        next_steps: nextSteps
    };
}


/**
 * Get occupation label in the selected language
 */
function getOccupationLabel(occupation, lang) {
    const labels = {
        en: { "private-employee":"Private Employee", "government-employee":"Government Employee", other:"Other", farmer: "Farmer", student: "Student", worker: "Worker", business: "Business Owner", entrepreneur: "Entrepreneur", self_employed: "Self-Employed", unemployed: "Unemployed", homemaker: "Homemaker", senior_citizen: "Senior Citizen" },
        hi: { "private-employee":"निजी कर्मचारी", "government-employee":"सरकारी कर्मचारी", other:"अन्य", farmer: "किसान", student: "छात्र", worker: "श्रमिक", business: "व्यापारी", entrepreneur: "उद्यमी", self_employed: "स्वरोजगारी", unemployed: "बेरोजगार", homemaker: "गृहिणी", senior_citizen: "वरिष्ठ नागरिक" },
        ta: { "private-employee":"தனியார் ஊழியர்", "government-employee":"அரசு ஊழியர்", other:"மற்றவை", farmer: "விவசாயி", student: "மாணவர்", worker: "தொழிலாளி", business: "வியாபாரி", entrepreneur: "தொழில்முனைவோர்", self_employed: "சுய தொழில்", unemployed: "வேலையில்லாதவர்", homemaker: "இல்லத்தரசி", senior_citizen: "மூத்த குடிமகன்" }
    };
    return (labels[lang] && labels[lang][occupation]) || occupation;
}

/**
 * Get missing documents for the scheme
 */
function getMissingDocuments(profile, scheme, lang) {
    // The guide is the single source for documents. Never generate generic ID,
    // bank or photo requirements just because a scheme has an age/income rule.
    const base=typeof SCHEME_GUIDES==='undefined'?null:SCHEME_GUIDES[scheme.id];
    const senior=scheme.id==='ayushman-bharat'&&Number.isInteger(profile.age)&&profile.age>=70&&profile.age<=120;
    const guide=senior?base?.variants?.seniorPmjay:base;
    return [...(guide?.documents?.[lang]||guide?.documents?.en||[])];
}

/**
 * Get next steps based on eligibility result
 */
function getNextSteps(eligible, scheme, lang) {
    const steps = [];

    if (lang === "hi") {
        if (eligible) {
            steps.push(`आधिकारिक वेबसाइट पर जाएं: ${scheme.officialUrl}`);
            steps.push("अपने नजदीकी जन सेवा केंद्र (CSC) पर जाएं");
            steps.push("सभी आवश्यक दस्तावेज़ साथ ले जाएं");
            steps.push("myscheme.gov.in पर भी जानकारी जांचें");
        } else {
            steps.push("पात्रता मापदंड बदल सकते हैं — समय-समय पर जांचते रहें");
            steps.push("myscheme.gov.in पर अन्य योजनाएं देखें");
            steps.push("अपने नजदीकी CSC से मार्गदर्शन लें");
        }
    } else if (lang === "ta") {
        if (eligible) {
            steps.push(`அதிகாரப்பூர்வ இணையதளத்தை பார்வையிடவும்: ${scheme.officialUrl}`);
            steps.push("உங்கள் அருகிலுள்ள பொது சேவை மையம் (CSC) செல்லவும்");
            steps.push("தேவையான அனைத்து ஆவணங்களையும் எடுத்துச் செல்லவும்");
            steps.push("myscheme.gov.in-ல் கூடுதல் தகவல்களை சரிபார்க்கவும்");
        } else {
            steps.push("தகுதி நிபந்தனைகள் மாறலாம் — அவ்வப்போது சரிபார்க்கவும்");
            steps.push("myscheme.gov.in-ல் பிற திட்டங்களைப் பாருங்கள்");
            steps.push("உங்கள் அருகிலுள்ள CSC-யில் வழிகாட்டுதல் பெறுங்கள்");
        }
    } else {
        if (eligible) {
            steps.push(`Visit the official website: ${scheme.officialUrl}`);
            steps.push("Visit your nearest Common Service Centre (CSC)");
            steps.push("Carry all required documents with you");
            steps.push("Also check myscheme.gov.in for more details");
        } else {
            steps.push("Eligibility criteria may change — keep checking periodically");
            steps.push("Explore other schemes at myscheme.gov.in");
            steps.push("Visit your nearest CSC for guidance");
        }
    }

    return steps;
}


/**
 * Build the final explanation text
 */
function buildExplanation(eligible, reasons, scheme, lang, profile) {
    let text = "";
    const schemeName = scheme.name[lang];

    if (lang === "en") {
        if (eligible) {
            text = `Your details match the demo rules for ${schemeName}.\n\n`;
            text += `${scheme.description[lang]}\n\n`;
            text += "Here's why:\n";
            reasons.forEach(r => { text += `• ${r}\n`; });
        } else {
            text = `Your details do not match all of the demo rules for ${schemeName}. This is not an official eligibility decision.\n\n`;
            text += "Here's why:\n";
            reasons.forEach(r => { text += `• ${r}\n`; });
            text += "\nDon't worry — eligibility criteria can change, and there may be other schemes that suit you better.";
        }
    } else if (lang === "hi") {
        if (eligible) {
            text = `आपकी जानकारी ${schemeName} के डेमो नियमों से मेल खाती है।\n\n`;
            text += `${scheme.description[lang]}\n\n`;
            text += "कारण:\n";
            reasons.forEach(r => { text += `• ${r}\n`; });
        } else {
            text = `दी गई जानकारी के आधार पर, आप इस समय ${schemeName} के लिए पात्र नहीं हो सकते। यह सरकारी पात्रता निर्णय नहीं है।\n\n`;
            text += "कारण:\n";
            reasons.forEach(r => { text += `• ${r}\n`; });
            text += "\nचिंता न करें — पात्रता मापदंड बदल सकते हैं, और अन्य योजनाएं भी हो सकती हैं जो आपके लिए उपयुक्त हों।";
        }
    } else if (lang === "ta") {
        if (eligible) {
            text = `${schemeName} திட்டத்தின் மாதிரி விதிகளுடன் உங்கள் தகவல் பொருந்துகிறது.\n\n`;
            text += `${scheme.description[lang]}\n\n`;
            text += "காரணங்கள்:\n";
            reasons.forEach(r => { text += `• ${r}\n`; });
        } else {
            text = `வழங்கப்பட்ட தகவலின் அடிப்படையில், நீங்கள் இப்போது ${schemeName} திட்டத்திற்கு தகுதியற்றவராக இருக்கலாம். இது அரசு தகுதி முடிவு அல்ல.\n\n`;
            text += "காரணங்கள்:\n";
            reasons.forEach(r => { text += `• ${r}\n`; });
            text += "\nகவலைப்பட வேண்டாம் — தகுதி நிபந்தனைகள் மாறலாம், உங்களுக்கு பொருத்தமான பிற திட்டங்கள் இருக்கலாம்.";
        }
    }

    return text;
}


// ---- Localized reason messages ----

function getAgeFailMessage(lang, age, limit, type) {
    if (lang === "hi") {
        return type === 'min'
            ? `आपकी उम्र ${age} है, लेकिन इस योजना के लिए न्यूनतम ${limit} वर्ष होनी चाहिए।`
            : `आपकी उम्र ${age} है, लेकिन इस योजना के लिए अधिकतम ${limit} वर्ष होनी चाहिए।`;
    } else if (lang === "ta") {
        return type === 'min'
            ? `உங்கள் வயது ${age}, ஆனால் இந்த திட்டத்திற்கு குறைந்தபட்ச வயது ${limit} ஆண்டுகள் தேவை.`
            : `உங்கள் வயது ${age}, ஆனால் இந்த திட்டத்திற்கு அதிகபட்ச வயது ${limit} ஆண்டுகள்.`;
    }
    return type === 'min'
        ? `Your age is ${age}, but this scheme requires a minimum age of ${limit}.`
        : `Your age is ${age}, but this scheme has a maximum age limit of ${limit}.`;
}

function getAgePassMessage(lang, age) {
    if (lang === "hi") return `आपकी उम्र ${age} है — आयु सीमा के अंतर्गत है।`;
    if (lang === "ta") return `உங்கள் வயது ${age} — வயது வரம்பிற்குள் உள்ளது.`;
    return `Your age is ${age} — within the eligible age range.`;
}

function getAgeMissingMessage(lang) {
    if (lang === "hi") return "उम्र की जानकारी नहीं मिली — कृपया बेहतर मूल्यांकन के लिए अपनी उम्र बताएं।";
    if (lang === "ta") return "வயது தகவல் கிடைக்கவில்லை — சிறந்த மதிப்பீட்டிற்கு உங்கள் வயதைத் தெரிவிக்கவும்.";
    return "Age not provided — please share your age for a more accurate assessment.";
}

function getOccupationPassMessage(lang, occupation) {
    const label = getOccupationLabel(occupation, lang);
    if (lang === "hi") return `आपका व्यवसाय (${label}) इस योजना के लिए उपयुक्त है।`;
    if (lang === "ta") return `உங்கள் தொழில் (${label}) இந்த திட்டத்திற்கு பொருத்தமானது.`;
    return `Your occupation (${label}) matches the scheme requirements.`;
}

function getOccupationFailMessage(lang, occupation, required, schemeName) {
    const reqStr = required.map(value=>getOccupationLabel(value,lang)).join(", ");
    const actual=getOccupationLabel(occupation,lang);
    if (lang === "hi") return `यह योजना ${reqStr} के लिए है। आपका व्यवसाय (${actual}) इसमें शामिल नहीं है।`;
    if (lang === "ta") return `இந்த திட்டம் ${reqStr} பிரிவினருக்கானது. உங்கள் தொழில் (${actual}) இதில் சேர்க்கப்படவில்லை.`;
    return `This scheme is for ${reqStr}. Your occupation (${actual}) does not match.`;
}

function getOccupationOpenMessage(lang) {
    if (lang === "hi") return "यह योजना सभी व्यवसायों के लिए खुली है।";
    if (lang === "ta") return "இந்த திட்டம் அனைத்து தொழில்களுக்கும் திறந்தது.";
    return "This scheme is open to all occupations.";
}

function getOccupationMissingMessage(lang) {
    if (lang === "hi") return "व्यवसाय की जानकारी नहीं मिली — कृपया अपना व्यवसाय बताएं।";
    if (lang === "ta") return "தொழில் தகவல் கிடைக்கவில்லை — உங்கள் தொழிலைத் தெரிவிக்கவும்.";
    return "Occupation not provided — please share your occupation for better results.";
}

function getGenderPassMessage(lang, gender) {
    if (lang === "hi") return `यह योजना आपके लिंग (${gender === 'female' ? 'महिला' : 'पुरुष'}) के लिए उपलब्ध है।`;
    if (lang === "ta") return `இந்த திட்டம் உங்கள் பாலினத்திற்கு (${gender === 'female' ? 'பெண்' : 'ஆண்'}) கிடைக்கும்.`;
    return `This scheme is available for your gender (${gender}).`;
}

function getGenderFailMessage(lang, requiredGender) {
    if (lang === "hi") return `यह योजना केवल ${requiredGender === 'female' ? 'महिलाओं' : 'पुरुषों'} के लिए है।`;
    if (lang === "ta") return `இந்த திட்டம் ${requiredGender === 'female' ? 'பெண்களுக்கு' : 'ஆண்களுக்கு'} மட்டுமே.`;
    return `This scheme is only for ${requiredGender === 'female' ? 'women' : 'men'}.`;
}

function getGenderMissingMessage(lang, requiredGender) {
    if (lang === "hi") return `यह योजना ${requiredGender === 'female' ? 'महिलाओं' : 'पुरुषों'} के लिए है — कृपया अपना लिंग बताएं।`;
    if (lang === "ta") return `இந்த திட்டம் ${requiredGender === 'female' ? 'பெண்களுக்கு' : 'ஆண்களுக்கு'} — உங்கள் பாலினத்தைத் தெரிவிக்கவும்.`;
    return `This scheme is for ${requiredGender === 'female' ? 'women' : 'men'} — please confirm your gender.`;
}


/**
 * Generate scam alert response
 */
function generateScamAlert(input, lang) {
    let explanation;

    if (lang === "hi") {
        explanation = `"${input}" — यह योजना जनमित्र की सीमित सूची में नहीं मिली। इससे यह साबित नहीं होता कि योजना नकली है।\n\nकई नकली योजनाएं सोशल मीडिया पर प्रचारित की जाती हैं। कृपया किसी भी योजना को myscheme.gov.in या अपने जिला कलेक्टर कार्यालय से सत्यापित करें।\n\nकभी भी किसी अज्ञात व्यक्ति को पैसे या अपना आधार/बैंक विवरण न दें।`;
    } else if (lang === "ta") {
        explanation = `"${input}" — ஜன்மித்ராவின் வரையறுக்கப்பட்ட பட்டியலில் இந்தத் திட்டம் கிடைக்கவில்லை. இதனால் திட்டம் போலி என்று முடிவு செய்ய முடியாது.\n\nபல போலித் திட்டங்கள் சமூக ஊடகங்களில் பரப்பப்படுகின்றன. எந்த ஒரு திட்டத்தையும் myscheme.gov.in அல்லது உங்கள் மாவட்ட ஆட்சியர் அலுவலகத்தில் சரிபார்க்கவும்.\n\nயாரிடமும் பணம் அல்லது ஆதார்/வங்கி விவரங்களை கொடுக்காதீர்கள்.`;
    } else {
        explanation = `"${input}" — This scheme was not found in JanMitra’s limited catalog. That does not mean it is fake.\n\nMany fake schemes are promoted on social media. Please verify any scheme at myscheme.gov.in or your local district collector's office.\n\nNever share money, Aadhaar, or bank details with unknown persons.`;
    }

    return {
        eligible: false,
        scheme_name: "None",
        explanation,
        confidence: 0.0,
        application_summary: {
            age: "N/A",
            occupation: "N/A",
            state: "N/A"
        },
        missing_documents: [],
        next_steps: lang === 'hi'
            ? ["myscheme.gov.in पर सत्यापित करें", "नजदीकी CSC से संपर्क करें", "अज्ञात व्यक्तियों को कोई जानकारी न दें"]
            : lang === 'ta'
                ? ["myscheme.gov.in-ல் சரிபார்க்கவும்", "அருகிலுள்ள CSC-ஐ தொடர்பு கொள்ளவும்", "அறிமுகமில்லாதவர்களிடம் எந்த தகவலும் தர வேண்டாம்"]
                : ["Verify at myscheme.gov.in", "Contact your nearest CSC", "Do not share any information with unknown persons"]
    };
}


// ---- Agent-Mode Step Messages ----

function getAskAgeMessage(lang) {
    if (lang === "hi") return "आपकी उम्र क्या है? मैं यह इसलिए पूछ रहा हूँ ताकि पात्रता नियमों की जांच कर सकूं।";
    if (lang === "ta") return "உங்கள் வயது என்ன? தகுதி விதிகளை சரிபார்க்க நான் இதைக் கேட்கிறேன்.";
    return "What is your age? I am asking this to check eligibility rules.";
}

function getAskOccupationMessage(lang) {
    if (lang === "hi") {
        return "आपका व्यवसाय क्या है? उदाहरण: छात्र, किसान, बेरोजगार, श्रमिक, वरिष्ठ नागरिक। मैं यह इसलिए पूछ रहा हूँ ताकि सही योजनाएं खोज सकूं।";
    }
    if (lang === "ta") {
        return "உங்கள் தொழில் என்ன? எடுத்துக்காட்டு: மாணவர், விவசாயி, வேலையில்லாதவர், தொழிலாளி, மூத்த குடிமகன். சரியான திட்டங்களைக் கண்டறிய இதைக் கேட்கிறேன்.";
    }
    return "What is your occupation? Example: Student, Farmer, Unemployed, Worker, Senior Citizen. I am asking this to find the right schemes for you.";
}

function getAskStateMessage(lang) {
    if (lang === "hi") return "आप किस राज्य में रहते हैं? यह वैकल्पिक है, लेकिन कुछ योजनाएं राज्य-विशिष्ट होती हैं।";
    if (lang === "ta") return "நீங்கள் எந்த மாநிலத்தில் வசிக்கிறீர்கள்? இது விருப்பமானது, ஆனால் சில திட்டங்கள் மாநிலம் சார்ந்தவை.";
    return "Which state do you live in? This is optional, but some schemes are state-specific.";
}

function getProfileSummaryMessage(profile, lang) {
    const occLabel = profile.occupation ? getOccupationLabel(profile.occupation, lang) : '—';
    const stateLabel = getProfileStateLabel(profile.state, lang) || '—';

    if (lang === "hi") {
        return `धन्यवाद! आपकी जानकारी:\n• उम्र: ${profile.age || '—'}\n• व्यवसाय: ${occLabel}\n• राज्य: ${stateLabel}\n\nमैं अब आपके लिए उपयुक्त योजनाएं खोज रहा हूँ...`;
    }
    if (lang === "ta") {
        return `நன்றி! உங்கள் தகவல்:\n• வயது: ${profile.age || '—'}\n• தொழில்: ${occLabel}\n• மாநிலம்: ${stateLabel}\n\nநான் இப்போது உங்களுக்கு ஏற்ற திட்டங்களைத் தேடுகிறேன்...`;
    }
    return `Thank you! Your details:\n• Age: ${profile.age || '—'}\n• Occupation: ${occLabel}\n• State: ${stateLabel}\n\nI am now searching for suitable schemes for you...`;
}


/**
 * Handle agent-mode step-by-step conversation
 */
function handleAgentStep(text, lang) {
    const parsed = parseUserInput(text, lang);

    // Merge parsed data into collected profile
    if (parsed.age) collectedProfile.age = parsed.age;
    if (parsed.occupation) collectedProfile.occupation = parsed.occupation;
    if (parsed.gender) collectedProfile.gender = parsed.gender;
    if (parsed.state) collectedProfile.state = parsed.state;
    if (parsed.schemeName) collectedProfile.schemeName = parsed.schemeName;

    // If a scheme is directly mentioned at any step, skip to processing
    if (collectedProfile.schemeName) {
        conversationStep = 'processing';
        return null; // Signal to process immediately
    }

    // Determine what we still need
    switch (conversationStep) {
        case 'ask_age':
            if (collectedProfile.age) {
                conversationStep = 'ask_occupation';
                return { type: 'ask', message: getAskOccupationMessage(lang), occupationOptions: true };
            } else {
                return { type: 'ask', message: getAskAgeMessage(lang) };
            }

        case 'ask_occupation':
            if (collectedProfile.occupation) {
                conversationStep = 'ask_state';
                return { type: 'ask', message: getAskStateMessage(lang) };
            } else {
                return { type: 'ask', message: getAskOccupationMessage(lang), occupationOptions: true };
            }

        case 'ask_state':
            // State is optional, so we proceed even without it
            if (parsed.state || text.toLowerCase().includes('skip') || text.toLowerCase().includes('no') ||
                text.toLowerCase().includes('छोड़') || text.toLowerCase().includes('தேவையில்லை') ||
                text.toLowerCase().includes('நோ')) {
                conversationStep = 'processing';
                return null; // Signal to process
            }
            // Try to match state name
            if (text.trim().length > 1) {
                collectedProfile.state = text.trim();
                conversationStep = 'processing';
                return null;
            }
            return { type: 'ask', message: getAskStateMessage(lang) };

        default:
            conversationStep = 'ask_age';
            return { type: 'ask', message: getAskAgeMessage(lang) };
    }
}


/**
 * Main processing function
 */
function processUserQuery(text, lang) {
    // Check for identity questions first
    if (isIdentityQuestion(text)) {
        return {
            type: "identity",
            result: {
                eligible: false,
                scheme_name: "None",
                explanation: getIdentityResponse(lang),
                confidence: 1.0,
                application_summary: { age: "N/A", occupation: "N/A", state: "N/A" },
                missing_documents: [],
                next_steps: []
            },
            profile: collectedProfile
        };
    }

    // Parse user input
    const profile = parseUserInput(text, lang);

    // Merge with collected profile from agent mode
    if (profile.age) collectedProfile.age = profile.age;
    if (profile.occupation) collectedProfile.occupation = profile.occupation;
    if (profile.gender) collectedProfile.gender = profile.gender;
    if (profile.state) collectedProfile.state = profile.state;
    if (profile.schemeName) collectedProfile.schemeName = profile.schemeName;

    // Use collectedProfile for processing
    const workingProfile = { ...collectedProfile };

    // Check for scam alert first
    if (isPotentialScam(text) && !workingProfile.schemeName) {
        return {
            type: "scam",
            result: generateScamAlert(text, lang),
            profile: workingProfile
        };
    }

    // If a specific scheme is mentioned, check eligibility for that scheme
    if (workingProfile.schemeName) {
        const scheme = VERIFIED_SCHEMES[workingProfile.schemeName];
        const result = checkEligibility(workingProfile, scheme, lang);
        return {
            type: result.status,
            result,
            profile: workingProfile,
            scheme
        };
    }

    // If no scheme is mentioned, try to find relevant schemes
    const relevantSchemes = getRelevantSchemes(workingProfile);

    if (relevantSchemes.length > 0) {
        const topScheme = relevantSchemes[0];
        const result = checkEligibility(workingProfile, topScheme, lang);
        return {
            type: result.status,
            result,
            profile: workingProfile,
            scheme: topScheme,
            otherSchemes: relevantSchemes.slice(1)
        };
    }

    // Couldn't determine anything
    let explanation;
    if (lang === "hi") {
        explanation = "मुझे आपकी जानकारी से कोई विशेष योजना पहचानने में कठिनाई हो रही है। कृपया अपनी उम्र, व्यवसाय, या कोई विशिष्ट योजना का नाम बताएं।";
    } else if (lang === "ta") {
        explanation = "உங்கள் தகவலிலிருந்து குறிப்பிட்ட திட்டத்தை அடையாளம் காண சிரமப்படுகிறேன். உங்கள் வயது, தொழில் அல்லது குறிப்பிட்ட திட்டத்தின் பெயரை தெரிவிக்கவும்.";
    } else {
        explanation = "I'm having difficulty identifying a specific scheme from your information. Please share your age, occupation, or mention a specific scheme name.";
    }

    return {
        type: "need_more_info",
        result: {
            eligible: false,
            scheme_name: "None",
            explanation,
            confidence: 0.0,
            application_summary: {
                age: workingProfile.age ? String(workingProfile.age) : "Not provided",
                occupation: workingProfile.occupation || "Not provided",
                state: workingProfile.state || "Not provided"
            },
            missing_documents: [],
            next_steps: []
        },
        profile: workingProfile
    };
}
