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
    const marker = /\s+(?:my age|age\b|aged\b|annual family income|annual income|family income|district\b|residence\b|i am\b|i'm\b|and i\b|i live\b|i study\b|i work\b|from\b|gender\b|occupation\b|state\b|வயது|எனக்கு|நான்|ஆண்|பெண்|மாணவர்|மாணவி|தமிழ்நாடு|தமிழ் நாடு|उम्र|आयु|मैं|लिंग|राज्य|साल|vayasu\b|vayathu\b|naan\b|state\b)/iu;
    rest = rest.split(/[,;!?।\n]/u)[0].split(marker)[0].replace(/\s+(?:is|है)$/iu, '').trim().replace(/\.+$/u,'').trim();
    if (!/^[\p{L}\p{M}][\p{L}\p{M} .'-]{0,79}$/u.test(rest)) return '';
    // A bare mic answer must not swallow a second profile assertion.
    if (/^(?:i am|i'm|a |an |from |student\b|farmer\b|worker\b|male\b|female\b|unemployed\b|நான்|மாணவர்|மாணவி|விவசாயி|मैं|छात्र|किसान)/iu.test(rest)) return '';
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

function ambiguousApplicantReference(input) {
    const thirdParty = /\b(?:my|our)\s+(?:father|mother|son|daughter|wife|husband|sister|brother|friend|parent|cousin|grandfather|grandmother)\b|(?:என்|எனது|என்னுடைய)\s*(?:அப்பா|அம்மா|தந்தை|தாய்|மகன்|மகள்|கணவர்|மனைவி|அண்ணன்|தங்கை|நண்பர்)|(?:मेरे|मेरी|मेरा)\s*(?:पिता|माता|माँ|बेटा|बेटी|पति|पत्नी|भाई|बहन|दोस्त)/iu.test(input);
    const negated = /\b(?:not|never|isn't|aren't|wasn't)\b|(?:இல்லை|அல்ல|नहीं|नही)/iu.test(input);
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
    const agePatterns = [
        /\b(?:my age is|age|aged)\s*[:=]?\s*(\d{1,3})(?!\d|[.,]\d)/i,
        /(?:^|[^\d.,])(\d{1,3})\s*(?:years?\s*old|yrs?\s*old|வயது|साल|वर्ष)/i,
        /(?:வயது|உமர்|vayasu|vayathu|உம்ர்|उम्र|आयु)\s*:?\s*(\d{1,3})(?!\d|[.,]\d)/i,
        /^(?:i am|i'm|am)\s+(\d{1,3})(?!\d|[.,]\d)(?=$|\s*[.,;]|\s+(?:and|from|a|an)\b)/i,
        /^(\d{1,3})$/
    ];
    const ages = new Set();
    let ambiguousAge = /(?:^|[^\d])\d{1,3}\s*(?:[-–—/&]|to\b|or\b|and\b|முதல்|அல்லது|से|या)\s*\d{1,3}\s*(?:years?\s*old|yrs?\s*old|வயது|साल|वर्ष)/u.test(lower);
    for (const pattern of agePatterns) {
        for (const match of lower.trim().matchAll(new RegExp(pattern.source,pattern.flags+'g'))) {
            const age=Number(match[1]);
            if (age < 1 || age > 120 || /^-\s*\d/.test(match[0])) { ambiguousAge=true; continue; }
            ages.add(age);
            const tail=lower.trim().slice(match.index+match[0].length);
            if (/^\s*(?:[-–—/&,;]|to\b|or\b|and\b|முதல்|அல்லது|से|या)\s*\d/u.test(tail)) ambiguousAge=true;
        }
    }
    if (!ambiguousAge && ages.size===1) profile.age=[...ages][0];

    // --- Occupation Extraction ---
    const occupationMap = {
        "government-employee": ["government employee", "government job", "government officer", "அரசு ஊழியர்", "सरकारी कर्मचारी"],
        "private-employee": ["private employee", "private company", "private job", "company employee", "தனியார் ஊழியர்", "निजी कर्मचारी"],
        self_employed: ["self employed", "self-employed", "own business", "freelance", "சுய தொழில்", "स्वरोजगार"],
        farmer: [
            "farmer", "farming", "agriculture", "kisan", "kisaan", "vivasayi",
            "விவசாயி", "விவசாயம்", "किसान", "खेती", "कृषक", "कृषि"
        ],
        student: [
            "student", "studying", "college", "school", "university", "padikiran", "padikkiren",
            "மாணவர்", "மாணவி", "படிக்கிறேன்", "छात्र", "छात्रा", "विद्यार्थी", "पढ़", "स्कूल", "कॉलेज"
        ],
        worker: [
            "worker", "labour", "labor", "daily wage", "construction",
            "தொழிலாளி", "கூலி", "मजदूर", "श्रमिक", "कामगार", "दिहाड़ी"
        ],
        business: [
            "business", "shop", "store", "trader", "merchant",
            "வியாபாரி", "கடை", "व्यापारी", "दुकान", "कारोबार"
        ],
        entrepreneur: [
            "entrepreneur", "startup", "self-employed", "freelance",
            "தொழில்முனைவோர்", "उद्यमी", "स्वरोजगार"
        ],
        unemployed: [
            "unemployed", "jobless", "no job", "no work",
            "வேலையில்லா", "बेरोजगार"
        ],
        homemaker: [
            "homemaker", "housewife", "home maker",
            "இல்லத்தரசி", "गृहिणी"
        ],
        senior_citizen: [
            "senior citizen", "senior", "retired", "pensioner", "old age",
            "மூத்த குடிமகன்", "ஓய்வு", "वरिष्ठ नागरिक", "सीनियर", "रिटायर", "पेंशनर"
        ]
    };

    let occupationMatches = Object.entries(occupationMap)
        .filter(([, keywords]) => keywords.some(k => hasProfileKeyword(lower, k))).map(([occ])=>occ);
    // Specific employment terms outrank broad overlapping descriptions. If a
    // transcript mentions unrelated roles, ask for the user's role rather than
    // assuming the first word describes the speaker.
    if (occupationMatches.includes('self_employed')) occupationMatches = occupationMatches.filter(x=>!['entrepreneur','business'].includes(x));
    if (occupationMatches.includes('government-employee') || occupationMatches.includes('private-employee')) occupationMatches = occupationMatches.filter(x=>x!=='worker');
    if (occupationMatches.length === 1) profile.occupation = occupationMatches[0];

    // Explicit gender/identity terms only, not references to a spouse or child.
    const genders = {
        female: ["female", "woman", "girl", "மாணவி", "பெண்", "pen", "महिला", "लड़की", "औरत", "छात्रा"],
        male: ["male", "man", "boy", "ஆண்", "மாணவன்", "aan", "पुरुष", "लड़का", "आदमी", "छात्र"],
        other: ["nonbinary", "non-binary", "transgender", "other gender", "மூன்றாம் பாலினம்", "अन्य लिंग"]
    };
    if (/^\s*(other|மற்றவை|अन्य)\s*[.!?।]?\s*$/iu.test(lower)) profile.gender = 'other';
    else {
        const matches = Object.entries(genders).filter(([key, words]) =>
            words.some(word => hasProfileKeyword(lower, word))).map(([key]) => key);
        if (matches.length === 1) profile.gender = matches[0];
        // Hindi छात्रा contains छात्र: use the complete explicitly stated feminine term.
        if (matches.length === 2 && /छात्रा/u.test(lower) && !/छात्र(?!ा)/u.test(lower)) profile.gender = 'female';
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
        "महाराष्ट्र", "राजस्थान", "दिल्ली", "गुजरात"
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

function missingEligibilityMessage(fields, lang) {
    const labels = {
        en: { age: 'age', occupation: 'occupation', gender: 'gender', state: 'state', income: 'annual family income', govtSchoolHistory:'government-school history' },
        hi: { age: 'उम्र', occupation: 'व्यवसाय', gender: 'लिंग', state: 'राज्य', income: 'वार्षिक पारिवारिक आय', govtSchoolHistory:'सरकारी स्कूल का इतिहास' },
        ta: { age: 'வயது', occupation: 'தொழில்', gender: 'பாலினம்', state: 'மாநிலம்', income: 'குடும்ப ஆண்டு வருமானம்', govtSchoolHistory:'அரசுப் பள்ளிப் படிப்பு' }
    };
    const list = fields.map(field => (labels[lang] || labels.en)[field]).join(', ');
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

function checkEligibility(profile, scheme, lang) {
    const criteria = scheme.criteria;
    const reasons = [];
    const missingFields = [];
    let failed = false;
    let checks = 0;
    let passed = 0;
    const matchFields = [];
    const criterionResults = [];
    const check = (field, known, matches, reason) => {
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
    if (criteria.state) {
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
    const knownCheck = (field, value, matches) => {
        if (value != null && value !== '') check(field,true,matches, matches ? null : detailMismatch[lang] || detailMismatch.en);
        else criterionResults.push({field, status: 'missing', reason: ''});
    };
    const professional = ['engineering','professional'].includes(profile.courseType);
    if (scheme.id === 'vetri-laptop') {
        knownCheck('institution',profile.institutionType,['government','aided'].includes(profile.institutionType));
        if (profile.studyYear && profile.studyYear > 2 && profile.courseType) knownCheck('courseType',profile.courseType,professional && profile.studyYear <= 4);
    }
    if (scheme.id === 'tn-first-graduate') {
        knownCheck('firstGraduate', profile.firstGraduate, profile.firstGraduate === 'yes');
        if (profile.courseType && profile.courseType !== 'other') knownCheck('courseType',profile.courseType,professional);
    }
    if (scheme.id === 'tn-aicte-tfw') {
        if (profile.courseType && profile.courseType !== 'other') knownCheck('courseType',profile.courseType,profile.courseType === 'engineering');
        if (profile.institutionType && profile.institutionType !== 'other') knownCheck('institution',profile.institutionType,profile.institutionType !== 'government');
    }
    if (scheme.id === 'tn-govt-school-75-fee-waiver') {
        check('govtSchoolHistory',!!profile.govtSchoolHistory,profile.govtSchoolHistory === 'yes',null);
        if (profile.courseType && profile.courseType !== 'other') knownCheck('courseType',profile.courseType,profile.courseType === 'engineering');
    }
    if (['pm-kisan','pm-kisan-maandhan'].includes(scheme.id)) {
        knownCheck('familyLand',profile.familyLand,profile.familyLand === 'yes');
    }
    if (Number.isFinite(criteria.maxAnnualIncome)) {
        const income = profile.annualFamilyIncome;
        const known = Number.isSafeInteger(income) && income >= 0;
        const matches = known && (criteria.incomeStrict ? income < criteria.maxAnnualIncome : income <= criteria.maxAnnualIncome);
        const messages = { en: 'Check the annual family income limit and income certificate on the official page.', ta: 'குடும்ப ஆண்டு வருமான வரம்பையும் வருமானச் சான்றையும் அதிகாரப்பூர்வ தளத்தில் சரிபாருங்கள்.', hi: 'वार्षिक पारिवारिक आय सीमा और आय प्रमाणपत्र आधिकारिक पृष्ठ पर जाँचें।' };
        check('income', known, matches, messages[lang] || messages.en);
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
    const status = scheme.browseOnly ? 'catalog_only' : failed ? 'not_eligible' : missingFields.length ? 'need_more_info' :
        unchecked.length ? 'verify_official' : 'eligible';
    const eligible = status === 'eligible';
    const confidence = eligible ? 0.95 : Math.round((checks ? passed / checks : 0) * 100) / 100;
    const explanation = status === 'need_more_info' ? missingEligibilityMessage(missingFields, lang) :
        ['catalog_only', 'verify_official'].includes(status) ? officialCheckMessage(unchecked, lang, scheme.verification) : buildExplanation(eligible, reasons, scheme, lang, profile);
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
        confidence,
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
    // If scheme has predefined documents, use those
    if (scheme.requiredDocuments && scheme.requiredDocuments[lang]) {
        return scheme.requiredDocuments[lang];
    }
    
    // Fallback to generic document generation
    const docs = [];
    const docLabels = {
        en: {
            aadhaar: "Aadhaar Card",
            bank: "Bank Account / Passbook",
            income: "Income Certificate",
            caste: "Caste Certificate (if applicable)",
            land: "Land Ownership Records",
            photo: "Passport-size Photographs",
            ration: "Ration Card / BPL Certificate",
            domicile: "Domicile / Residence Proof",
            age_proof: "Age Proof (Birth Certificate / School Certificate)",
            enrollment: "School / College Enrollment Certificate",
            bpl: "BPL Certificate",
            gender_proof: "Gender Proof (for gender-specific schemes)"
        },
        hi: {
            aadhaar: "आधार कार्ड",
            bank: "बैंक खाता / पासबुक",
            income: "आय प्रमाण पत्र",
            caste: "जाति प्रमाण पत्र (यदि लागू हो)",
            land: "भूमि स्वामित्व रिकॉर्ड",
            photo: "पासपोर्ट साइज फोटो",
            ration: "राशन कार्ड / बीपीएल प्रमाण पत्र",
            domicile: "निवास प्रमाण पत्र",
            age_proof: "आयु प्रमाण (जन्म प्रमाण पत्र / स्कूल प्रमाण पत्र)",
            enrollment: "स्कूल / कॉलेज नामांकन प्रमाण पत्र",
            bpl: "बीपीएल प्रमाण पत्र",
            gender_proof: "लिंग प्रमाण (लिंग-विशिष्ट योजनाओं के लिए)"
        },
        ta: {
            aadhaar: "ஆதார் அட்டை",
            bank: "வங்கிக் கணக்கு / பாஸ்புக்",
            income: "வருமானச் சான்றிதழ்",
            caste: "சாதிச் சான்றிதழ் (பொருந்தினால்)",
            land: "நில உரிமை ஆவணங்கள்",
            photo: "பாஸ்போர்ட் அளவு புகைப்படங்கள்",
            ration: "ரேஷன் கார்டு / BPL சான்றிதழ்",
            domicile: "குடியிருப்பு சான்று",
            age_proof: "வயது சான்று (பிறப்புச் சான்றிதழ் / பள்ளி சான்றிதழ்)",
            enrollment: "பள்ளி / கல்லூரி சேர்க்கை சான்றிதழ்",
            bpl: "BPL சான்றிதழ்",
            gender_proof: "பாலின சான்று (பாலின-குறிப்பிட்ட திட்டங்களுக்கு)"
        }
    };

    const dl = docLabels[lang] || docLabels.en;

    // Common documents
    docs.push(dl.aadhaar);
    docs.push(dl.bank);
    docs.push(dl.photo);

    // Scheme-specific documents
    const criteria = scheme.criteria;

    if (criteria.occupation && criteria.occupation.includes("farmer")) {
        docs.push(dl.land);
    }
    if (criteria.occupation && criteria.occupation.includes("student")) {
        docs.push(dl.enrollment);
    }
    if (criteria.bpl) {
        docs.push(dl.bpl);
    }
    if (criteria.incomeLimit) {
        docs.push(dl.income);
    }
    if (criteria.gender && criteria.gender !== "any") {
        // No extra document needed usually, just ID
    }

    // Age proof if age-specific
    if (criteria.minAge || criteria.maxAge) {
        docs.push(dl.age_proof);
    }

    return docs;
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
            text = `दी गई जानकारी के आधार पर, आप इस समय ${schemeName} के लिए पात्र नहीं हो सकते।\n\n`;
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
            text = `வழங்கப்பட்ட தகவலின் அடிப்படையில், நீங்கள் இப்போது ${schemeName} திட்டத்திற்கு தகுதியற்றவராக இருக்கலாம்.\n\n`;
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
    const reqStr = required.join(", ");
    if (lang === "hi") return `यह योजना ${reqStr} के लिए है। आपका व्यवसाय (${occupation}) इसमें शामिल नहीं है।`;
    if (lang === "ta") return `இந்த திட்டம் ${reqStr} பிரிவினருக்கானது. உங்கள் தொழில் (${occupation}) இதில் சேர்க்கப்படவில்லை.`;
    return `This scheme is for ${reqStr}. Your occupation (${occupation}) does not match.`;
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
    const stateLabel = profile.state || '—';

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
