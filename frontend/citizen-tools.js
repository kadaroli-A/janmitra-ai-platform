// Local, source-grounded citizen guidance. No profile is sent to a server.
let conversationScheme = null;
let lastGroundedAnswer = null;
const skippedFollowUps = new Set();
const CITIZEN_COPY = {
 en:{follow:'One more detail may help',why:'This detail can help check:',listen:'Hear question',voice:'Answer by voice',confirm:'Confirm and update results',skip:'Skip for now',invalid:'Please choose a valid answer. We will not guess.',updated:'Results updated using your answer.',input:'Your answer',none:'Leave unanswered if you are unsure.',ask:'Ask about this scheme',print:'Print / Save checklist as PDF',checklist:'Application checklist',prepared:'Reviewed',pending:'To prepare',source:'Official site',unknown:'No verified answer in our catalog. Check the official source.',noProfile:'Check your eligibility first by entering your details. I cannot confirm eligibility without them.',choose:'In this demo, try asking for a scheme by name, such as PM-KISAN, and then ask about documents, eligibility or how to apply.',catalog:'This is a catalog entry, not a personal recommendation.',notMatch:'Your stated details do not match the checked rules.',need:'More details are needed:',match:'Your stated details match the checked rules.',verify:'Some official conditions still need verification.',saved:'No personal identifiers are included. Choose Save as PDF in the print dialog.'},
 ta:{follow:'மேலும் ஒரு விவரம் உதவும்',why:'இந்த விவரம் இத்திட்டங்களைச் சரிபார்க்க உதவும்:',listen:'கேள்வியைக் கேளுங்கள்',voice:'குரலில் பதிலளிக்கவும்',confirm:'உறுதி செய்து முடிவுகளை மாற்று',skip:'இப்போது தவிர்க்கவும்',invalid:'சரியான பதிலைத் தேர்ந்தெடுங்கள். நாங்கள் ஊகிக்க மாட்டோம்.',updated:'உங்கள் பதிலின் அடிப்படையில் முடிவுகள் புதுப்பிக்கப்பட்டன.',input:'உங்கள் பதில்',none:'உறுதியாகத் தெரியாவிட்டால் பதில் அளிக்க வேண்டாம்.',ask:'இந்தத் திட்டத்தைப் பற்றிக் கேளுங்கள்',print:'அச்சிடு / PDF ஆக சேமி',checklist:'விண்ணப்ப ஆவணப் பட்டியல்',prepared:'பார்த்தது',pending:'தயார் செய்ய',source:'அதிகாரப்பூர்வ தளம்',unknown:'எங்கள் பட்டியலில் உறுதிப்படுத்தப்பட்ட பதில் இல்லை. அதிகாரப்பூர்வ தளத்தைப் பாருங்கள்.',noProfile:'முதலில் உங்கள் விவரங்களைக் கொடுத்து தகுதியைச் சரிபாருங்கள். அவை இல்லாமல் தகுதியை உறுதி செய்ய முடியாது.',choose:'PM-KISAN போன்ற திட்டத்தின் பெயரை முதலில் கேளுங்கள். பிறகு ஆவணங்கள், தகுதி அல்லது விண்ணப்பிப்பது பற்றி கேளுங்கள்.',catalog:'இது திட்டப் பட்டியலில் உள்ள பதிவு; தனிப்பட்ட பரிந்துரை அல்ல.',notMatch:'நீங்கள் கூறிய விவரங்கள் சரிபார்த்த விதிகளுடன் பொருந்தவில்லை.',need:'மேலும் விவரங்கள் தேவை:',match:'நீங்கள் கூறிய விவரங்கள் சரிபார்த்த விதிகளுடன் பொருந்துகின்றன.',verify:'சில விதிகளை அதிகாரப்பூர்வமாகச் சரிபார்க்க வேண்டும்.',saved:'தனிப்பட்ட அடையாள விவரங்கள் சேர்க்கப்படாது. அச்சிடும் திரையில் PDF ஆக சேமிக்கவும்.'},
 hi:{follow:'एक और जानकारी मदद कर सकती है',why:'इन योजनाओं की जाँच में मदद मिलेगी:',listen:'प्रश्न सुनें',voice:'आवाज़ से जवाब दें',confirm:'पुष्टि करके नतीजे बदलें',skip:'अभी छोड़ें',invalid:'सही उत्तर चुनें। हम अनुमान नहीं लगाएंगे।',updated:'आपके उत्तर के आधार पर नतीजे बदले गए।',input:'आपका उत्तर',none:'यदि निश्चित नहीं हैं तो खाली छोड़ें।',ask:'इस योजना के बारे में पूछें',print:'प्रिंट / PDF में सहेजें',checklist:'आवेदन चेकलिस्ट',prepared:'देख लिया',pending:'तैयार करें',source:'आधिकारिक वेबसाइट',unknown:'हमारी सूची में सत्यापित उत्तर नहीं है। आधिकारिक स्रोत देखें।',noProfile:'पहले अपनी जानकारी देकर पात्रता जाँचें। उसके बिना पात्रता की पुष्टि नहीं कर सकते।',choose:'PM-KISAN जैसी योजना का नाम पूछें, फिर दस्तावेज़ों, पात्रता या आवेदन के बारे में पूछें।',catalog:'यह सूची की प्रविष्टि है, व्यक्तिगत सुझाव नहीं।',notMatch:'आपकी बताई जानकारी जाँची गई शर्तों से मेल नहीं खाती।',need:'और जानकारी चाहिए:',match:'आपकी जानकारी जाँची गई शर्तों से मेल खाती है।',verify:'कुछ आधिकारिक शर्तों की पुष्टि आवश्यक है।',saved:'कोई निजी पहचान विवरण नहीं जोड़ा जाता। प्रिंट स्क्रीन में PDF में सहेजें चुनें।'}
};
const citizenCopy = lang => CITIZEN_COPY[lang] || CITIZEN_COPY.en;
const FOLLOW_FIELDS = {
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
function clearCitizenSession() {
    conversationScheme = null; lastGroundedAnswer = null; skippedFollowUps.clear();
    document.getElementById('citizen-print-sheet')?.remove();
    document.getElementById('chatbot-messages')?.replaceChildren();
    const input = document.getElementById('chatbot-input'); if(input) input.value='';
    // The lookup input can contain a pasted message with private details.
    // Invalidate it with the profile, not just on a complete restart.
    const scamInput = document.getElementById('scam-input');
    if (scamInput) scamInput.value = '';
    const scamResult = document.getElementById('scam-result');
    if (scamResult) { scamResult.replaceChildren(); scamResult.classList.add('hidden'); }
}
function makeSmartFollowUp(lang) {
    if (!analysisResults) return null;
    const options = new Map(), copy=citizenCopy(lang);
    // Required missing criteria first; optional facts are asked only for a relevant match.
    for (const entry of [...relevantMissingSchemes(), ...personalizedSchemes()]) {
        for (const criterion of entry.result.criterion_results || []) {
            const f = FOLLOW_FIELDS[criterion.field], source = f && document.getElementById('input-'+f.id);
            if(criterion.status !== 'missing' || !source || source.disabled || skippedFollowUps.has(criterion.field) ||
                (analysisResults.profile[f.key] != null && analysisResults.profile[f.key] !== '')) continue;
            if(!options.has(criterion.field)) options.set(criterion.field,{field:f,schemes:new Set(),required:0});
            const o=options.get(criterion.field); o.schemes.add(entry.scheme.name[lang] || entry.scheme.name.en);
            if(entry.result.missing_fields.includes(criterion.field)) o.required++;
        }
    }
    const selected=[...options].sort((a,b)=>b[1].required-a[1].required || b[1].schemes.size-a[1].schemes.size)[0];
    if(!selected) return null;
    const [key,{field,schemes}] = selected, question=field.q[lang] || field.q.en;
    const section=document.createElement('section'); section.className='smart-followup'; section.id='smart-followup';
    const h=document.createElement('h3'); h.textContent=copy.follow;
    const label=document.createElement('label'); label.textContent=question; label.htmlFor='followup-answer';
    const reason=document.createElement('p'); reason.textContent=copy.why+' '+[...schemes].slice(0,3).join(', ')+(schemes.size>3?' …':'');
    const hint=document.createElement('p'); hint.textContent=copy.none;
    const source=document.getElementById('input-'+field.id), answer=source.cloneNode(true);
    answer.id='followup-answer'; answer.removeAttribute('required'); answer.value='';
    answer.setAttribute('aria-label',question);
    answer.addEventListener('input',cancelVoiceCapture);
    answer.addEventListener('change',cancelVoiceCapture);
    answer.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
    const status=document.createElement('p'); status.className='followup-status'; status.setAttribute('role','status');
    const actions=document.createElement('div'); actions.className='followup-actions';
    const listen=guideAudioButton(copy.listen,copy.listen,'followup-listen',()=>speakText(lang==='ta'&&!findVoiceForLang(lang)?(document.getElementById('label-'+field.id)?.textContent||question):question,lang));
    const microphone=guideAudioButton(copy.voice,copy.voice,'followup-voice',()=>{
        if(activeVoiceCapture){cancelVoiceCapture();return;}
        status.textContent='';
        captureVoice({onTranscript:transcript=>{
            const value=parseFollowUpAnswer(key,transcript,answer);
            if(value===null){status.textContent=copy.invalid;return;}
            answer.value=String(value); status.textContent=copy.confirm;
        },onFailure:r=>status.textContent=voiceMessage(r),onFinish:()=>microphone.removeAttribute('aria-pressed')});
        if(activeVoiceCapture) microphone.setAttribute('aria-pressed','true');
    });
    const submit=guideAudioButton(copy.confirm,copy.confirm,'followup-confirm',()=>{
        if(!answer.value.trim()||!answer.checkValidity()){status.textContent=copy.invalid;return;}
        const value=key==='income'?Number(answer.value):answer.value;
        if(key==='income'&&(!Number.isSafeInteger(value)||value<0||value>1000000000)){status.textContent=copy.invalid;return;}
        if(key!=='income'&&![...source.options].some(o=>o.value===value&&o.value)){status.textContent=copy.invalid;return;}
        cancelVoiceCapture();
        stopSpeech();
        source.value=String(value); collectedProfile[field.key]=value;
        analysisResults=evaluateDemoSchemes({...analysisResults.profile,[field.key]:value},lang);
        guideReview.clear(); activeGuideSchemeIndex=0;
        goToExplanations(true); showToast('✓',copy.updated);
    });
    const skip=guideAudioButton(copy.skip,copy.skip,'followup-skip',()=>{
        cancelVoiceCapture();
        skippedFollowUps.add(key); goToExplanations(true);
    });
    actions.append(listen,microphone,submit,skip);
    section.append(h,label,reason,hint,answer,status,actions); return section;
}
function parseFollowUpAnswer(key,text,control) {
    if (key==='income') return parseAnnualFamilyIncome(text,{bare:true});
    const input=text.trim().toLocaleLowerCase().replace(/[.!?।]+$/u,'');
    if(key==='govtSchoolHistory'){
        // A yes/no response to a three-way school type question is ambiguous.
        // Do not fall through to the select's internal yes/no values; those
        // encode school types, not a yes/no answer to the spoken question.
        if(['yes','no','ஆம்','ஆமாம்','ஆமா','இல்லை','இல்ல','हाँ','हां','नहीं','नही','aama','ama','illa','illai'].includes(input))return null;
        if(/^(?:government school|govt school|அரசுப் பள்ளி|அரசு பள்ளி|सरकारी स्कूल)$/iu.test(input))return 'yes';
        if(/^(?:tamil medium government aided|government aided tamil medium|tamil medium aided school|அரசு உதவிபெறும் தமிழ்வழிப் பள்ளி|தமிழ்வழி அரசு உதவி பள்ளி|तमिल माध्यम सहायता प्राप्त स्कूल)$/iu.test(input))return 'aided_tamil';
        if(/^(?:other school|private school|பிற பள்ளி|தனியார் பள்ளி|अन्य स्कूल|निजी स्कूल)$/iu.test(input))return 'no';
    }
    if(['yes','ஆம்','ஆமாம்','ஆமா','हाँ','हां','aama','ama'].includes(input)&&['firstGraduate','familyLand','counsellingAdmission','siblingConcession','parentIncomeBelow8L'].includes(key))return 'yes';
    if(['no','இல்லை','இல்ல','नहीं','नही','illa','illai'].includes(input)&&['firstGraduate','familyLand','counsellingAdmission','siblingConcession','parentIncomeBelow8L'].includes(key))return 'no';
    const opt=[...control.options].find(o=>o.value && [o.textContent.trim().toLowerCase(),o.value.toLowerCase()].includes(input));
    if(opt)return opt.value;
    if(key==='institution'){
        const aliases={government:['government college','அரசு','அரசு கல்லூரி','सरकारी'],aided:['government aided','government-aided college','அரசு உதவி பெறும்','सरकारी सहायता प्राप्त'],private:['private college','தனியார்','தனியார் கல்லூரி','निजी']};
        return Object.entries(aliases).find(([,a])=>a.includes(input))?.[0]||null;
    }
    return null;
}
function documentEvidenceText(guide,lang) {
    const published=guide?.documentEvidence==='published';
    const copy={
        en:published?'Published government checklist; confirm local/current instructions before submitting.':'Scheme-specific preparation guidance. A complete current government checklist is not confirmed; check the source before submitting.',
        ta:published?'அரசு வெளியிட்ட ஆவணப் பட்டியல்; சமர்ப்பிப்பதற்கு முன் நடப்பு மாவட்ட வழிமுறைகளை உறுதி செய்யுங்கள்.':'இந்தத் திட்டத்திற்கான ஆவண வழிகாட்டி. முழுமையான நடப்பு அரசு ஆவணப் பட்டியல் உறுதி செய்யப்படவில்லை; சமர்ப்பிப்பதற்கு முன் ஆதாரத்தைப் பாருங்கள்.',
        hi:published?'सरकार की प्रकाशित दस्तावेज़ सूची; जमा करने से पहले वर्तमान स्थानीय निर्देश जाँचें।':'इस योजना के लिए तैयारी मार्गदर्शन। पूर्ण वर्तमान सरकारी सूची पुष्ट नहीं है; आवेदन से पहले स्रोत जाँचें।'
    };
    return copy[lang]||copy.en;
}
function schemeGuideFacts(scheme,result,lang) {
    const base=typeof SCHEME_GUIDES==='undefined'?null:SCHEME_GUIDES[scheme.id];
    const senior=result?.unchecked_fields?.includes('seniorPmjay');
    const data=senior?base?.variants?.seniorPmjay:base, copy=resultCopy(lang);
    return {data, variant:senior?'senior':'base',
        docs:data?.documents?.[lang]?.length?data.documents[lang]:[copy.docsUnknown],
        apply:data?.apply?.[lang]?.length?data.apply[lang]:[copy.applyUnknown],
        docsVerified:!!data?.documents?.[lang]?.length,
        website:schemeWebsiteUrl(scheme,scheme.officialUrl,result),
        source:safePublicUrl(data?.sourceUrl)||safePublicUrl(scheme.officialUrl),
        documentSource:safePublicUrl(data?.documentsSourceUrl)||safePublicUrl(data?.sourceUrl)||safePublicUrl(scheme.officialUrl)};
}
function queryIntent(query) {
    if (/documents?|\bdocs?\b|certificates?|proof|ஆவண|சான்று|ஆவணம்|document enna|paperwork|दस्तावेज|प्रमाणपत्र/iu.test(query))return 'documents';
    if (/eligib|qualif|can i get|do i get|am i eligible|kidaikkuma|kedaikuma|kidaikum|kedaikum|kidaikuma|தகுதி|கிடைக்குமா|பெற முடியுமா|पात्र|योग्य|मिल सकती|मिल सकता/iu.test(query))return 'eligibility';
    if (/deadline|last date|closing date|application open|still open|window|kadaisi thethi|கடைசி தேதி|விண்ணப்ப காலம்|अंतिम तिथि|अंतिम तारीख/iu.test(query))return 'status';
    if (/apply|application|register|registration|website|official link|விண்ணப்ப|எங்கு|எப்படி|enga apply|epdi apply|आवेदन|पंजीकरण|कहाँ|कैसे/iu.test(query))return 'apply';
    if (/benefit|amount|how much|எவ்வளவு|தொகை|நன்மை|லாபம்|लाभ|राशि|कितना/iu.test(query))return 'overview';
    return null;
}
function localSchemeAnswer(query,lang) {
    lastGroundedAnswer=null;
    const copy=citizenCopy(lang), intent=queryIntent(query);
    const clean=query.toLowerCase().trim().replace(/[?!.,।]+$/u,'').trim();
    if(/^(hi+|hey+|hello|vanakkam|வணக்கம்|ஹலோ|நமஸ்தே|नमस्ते|hello janmitra)$/iu.test(clean)){
        return ({en:'Hello! I can help you understand scheme benefits, documents and application steps.',ta:'வணக்கம்! திட்டத்தின் பயன், ஆவணங்கள் மற்றும் விண்ணப்ப வழிமுறைகளைப் புரிந்துகொள்ள உதவுகிறேன்.',hi:'नमस्ते! योजना के लाभ, दस्तावेज़ और आवेदन चरण समझने में मदद कर सकता हूँ।'})[lang]+' '+copy.choose;
    }
    if(/^(thanks?|thank you|nandri|நன்றி|धन्यवाद)$/iu.test(clean))return ({en:'You are welcome. Ask another question whenever you need.',ta:'மகிழ்ச்சி. மேலும் ஏதேனும் கேட்கலாம்.',hi:'स्वागत है। कोई और प्रश्न पूछ सकते हैं।'})[lang];
    const historic=/old|previous|historic|201[0-9]|பழைய|पुरान/i.test(query);
    const candidates=[...new Map(findSchemeMatches(query).map(item=>{
        const current=item.id==='tn-free-laptop'&&!historic ? VERIFIED_SCHEMES['vetri-laptop'] : item;
        return [current.id,current];
    })).values()];
    if(candidates.length>1){
        conversationScheme=null;
        const choose=({en:'I found more than one scheme. Which one should I check first?',
            ta:'ஒன்றுக்கு மேற்பட்ட திட்டங்கள் பொருந்துகின்றன. முதலில் எந்தத் திட்டத்தைப் பார்க்க வேண்டும்?',
            hi:'एक से अधिक योजनाएँ मिलीं। पहले किस योजना की जाँच करें?'})[lang]||copy.choose;
        return choose+'\n\n'+candidates.map(item=>'• '+(item.name[lang]||item.name.en)).join('\n');
    }
    let scheme=candidates[0]||null;
    // A generic scholarship question is discovery, not the NSP scheme name.
    if(scheme?.id==='scholarship-nsp' && /(?:scholarship|உதவித்தொகை).*(?:kidaikkuma|kedaikuma|kidaikuma|kedaikum|kidaikum|கிடைக்குமா)/iu.test(query) &&
        !/\bNSP\b|national scholarship portal|தேசிய உதவித்தொகை போர்டல்/iu.test(query)) scheme=null;
    // The legacy laptop entry is retained for browsing; ordinary current laptop
    // questions should use the specific current rollout, unless history is asked.
    if(!scheme && /(?:laptop|மடிக்கணினி|லேப்டாப்|लैपटॉप)/iu.test(query) && /(?:scheme|திட்டம்|योजना|கிடைக்குமா|eligible|apply)/iu.test(query)) scheme=VERIFIED_SCHEMES['vetri-laptop'];
    // Context is limited to clear follow-up requests, not an unidentified new scheme.
    if(!scheme && intent && conversationScheme && !/\b(?:another|other|different|new scheme)\b|வேறு|மற்ற திட்டம்|दूसरी योजना/iu.test(query) && query.length<100) {
        const normalized=query.toLowerCase().trim();
        const cleaned=normalized.replace(/[?!.,।]+$/u,'').trim();
        const follow=/^(?:where (?:do|can|should) i apply(?: for (?:it|this))?|how (?:do|can|should) i apply(?: for (?:it|this))?|how to apply|what (?:documents|certificates)(?: do i need| are required)?|which documents|documents?|required documents|am i eligible(?: for (?:it|this))?|can i get it|do i qualify|eligibility|benefits?|how much(?: is it)?|official (?:site|website|link)|apply|எங்கு விண்ணப்பிக்க வேண்டும்|எப்படி விண்ணப்பிப்பது|எங்கே விண்ணப்பிப்பது|எப்படி விண்ணப்பிக்க வேண்டும்|எப்படி விண்ணப்பிக்கலாம்|எங்க(?:ே)? apply(?: பண்ணனும்| பண்ணுவது)?|எப்படி apply(?: பண்ணனும்| பண்ணுவது)?|என்ன ஆவணங்கள்(?: தேவை)?|என்ன(?:ென்ன)? documents(?: தேவை)?|ஆவணங்கள்|(?:இது )?எனக்கு கிடைக்குமா|இது கிடைக்குமா|தகுதி|எவ்வளவு|enga apply(?: pannanum| panrathu| panradhu| pannrathu)?|(?:epdi|eppadi|eppdi|epadi) apply(?: pannanum| panrathu| panradhu| pannrathu| pannanuma)?|(?:enaku |enakku )?(?:kedaikuma|kidaikkuma)|document enna|enna documents(?: venum)?|enna enna documents(?: venum| thevai)?|ennena documents(?: venum| thevai)?|(?:what|which) docs(?: do i need| are required)?|docs|document(?:s)? (?:list|needed|required|venum|thevai)|(?:enna|enna enna|ennena) (?:docs|certificate|certificates)(?: venum| thevai)?|certificate enna|documents for (?:it|this|this scheme)|what is the (?:last date|deadline)|deadline|last date|application status|is it still open|kadaisi thethi|கடைசி தேதி|कहाँ आवेदन करूँ|कैसे आवेदन करें|कौन से दस्तावेज़|दस्तावेज़|क्या मैं पात्र हूँ|पात्रता|आवेदन)$/iu;
        if(follow.test(cleaned))scheme=conversationScheme;
    }
    if(!scheme){
        // Do not leave a previous scheme attached to an unanswered or unrelated
        // request. A later vague follow-up must not silently use stale context.
        conversationScheme=null;
        if(/(?:what schemes|which schemes|schemes (?:for me|can i)|என்ன திட்டங்கள்|எந்த திட்டம்|எனக்கு என்ன|कौन सी योजनाएँ|(?:enaku|enakku) (?:enna|entha|enthadhu) (?:scheme|schemes|thittam)|(?:scholarship|scholarships|government scheme|govt scheme|pension) (?:kidaikkuma|kedaikuma|kidaikuma|kedaikum|kidaikum)|உதவித்தொகை கிடைக்குமா)/iu.test(query)){
            if(!analysisResults)return copy.noProfile+' '+copy.choose;
            const matched=personalizedSchemes();
            const education=/scholarship|students?|உதவித்தொகை|மாணவ|छात्रवृत्ति/iu.test(query);
            const pension=/pension|ஓய்வூதியம்|पेंशन/iu.test(query);
            const names=matched.filter(e=>!education&&!pension||(education&&(e.scheme.category||LEGACY_SCHEME_CATEGORIES[e.scheme.id])==='education')||(pension&&/pension|ஓய்வூதியம்|पेंशन/i.test(Object.values(e.scheme.name).join(' ')))).map(e=>e.scheme.name[lang]||e.scheme.name.en);
            return [names.length?matchLabel(lang)+':\n'+names.map(x=>'• '+x).join('\n'):resultCopy(lang).empty,demoDisclaimer(lang)].join('\n\n');
        }
        return copy.choose;
    }
    conversationScheme=scheme;
    const result=analysisResults?checkEligibility(analysisResults.profile,scheme,lang):null;
    const facts=schemeGuideFacts(scheme,result,lang), title=scheme.name[lang]||scheme.name.en;
    lastGroundedAnswer={website:facts.website||facts.source,documentSource:intent==='documents'?facts.documentSource:null,audioItems:intent==='documents'?facts.docs:intent==='apply'?facts.apply:null};
    let body;
    if(intent==='documents')body=resultCopy(lang).documents+':\n'+facts.docs.map(x=>'• '+x).join('\n')+'\n\n'+documentEvidenceText(facts.data,lang);
    else if(intent==='status')body=applicationStatusText(scheme,lang);
    else if(intent==='apply')body=resultCopy(lang).apply+':\n'+facts.apply.map((x,i)=>(i+1)+'. '+x).join('\n');
    else if(intent==='eligibility'){
        if(!result) body=copy.noProfile;
        else {
            const status={eligible:copy.match,verify_official:copy.verify,need_more_info:copy.need,not_eligible:copy.notMatch,catalog_only:copy.catalog}[result.status]||copy.unknown;
            body=[status,result.explanation,...(result.criterion_results||[]).filter(c=>c.status==='missing').map(c=>guideCopy(lang).labels[c.field]||'').filter(Boolean)].filter(Boolean).join('\n');
        }
    }else body=scheme.description[lang]||scheme.description.en;
    return [title,body,copy.source+': '+(facts.website||facts.source||copy.unknown),demoDisclaimer(lang)].join('\n\n');
}
function addCitizenGuideTools(scheme,result,lang){
    document.getElementById('citizen-guide-tools')?.remove();
    const copy=citizenCopy(lang);
    const panel=document.createElement('div'); panel.id='citizen-guide-tools'; panel.className='citizen-guide-tools';
    const ask=guideAudioButton(copy.ask,copy.ask,'ask-guide-scheme',()=>{
        conversationScheme=scheme;
        if(!chatbotOpen)toggleChatbot();
        document.getElementById('chatbot-input').focus();
        addChatbotMessage(localSchemeAnswer(scheme.id,lang),'bot',false,lastGroundedAnswer);
    });
    const print=guideAudioButton(copy.print,copy.print,'print-checklist',()=>printApplicationChecklist(scheme,result,lang));
    const hint=document.createElement('p'); hint.textContent=copy.saved;
    panel.append(ask,print,hint);document.getElementById('guide-stage-actions').after(panel);
}
async function printApplicationChecklist(scheme,result,lang){
    const copy=citizenCopy(lang), facts=schemeGuideFacts(scheme,result,lang);
    document.getElementById('citizen-print-sheet')?.remove();
    const sheet=document.createElement('article');sheet.id='citizen-print-sheet';sheet.lang=lang;
    const add=(tag,str)=>{const el=document.createElement(tag);el.textContent=str;sheet.appendChild(el);return el;};
    add('h1','JanMitra AI · '+copy.checklist);
    add('h2',scheme.name[lang]||scheme.name.en);
    add('p',demoDisclaimer(lang));
    const resultLabel=result.status==='eligible'?copy.match:copy.verify;
    add('p',resultLabel+' '+result.explanation);
    add('h3',resultCopy(lang).documents);
    add('p',documentEvidenceText(facts.data,lang));
    const reviewed=guideReview.get(scheme.id+':'+lang+':'+facts.variant)||new Set();
    const docs=document.createElement('ul');
    facts.docs.forEach((doc,i)=>{const li=document.createElement('li');li.textContent=(facts.docsVerified?'['+(reviewed.has(i)?'x':' ')+'] ':'')+doc;docs.append(li);});sheet.append(docs);
    add('h3',resultCopy(lang).apply);
    const steps=document.createElement('ol');facts.apply.forEach(step=>{const li=document.createElement('li');li.textContent=step;steps.append(li);});sheet.append(steps);
    for(const url of [...new Set([facts.website,facts.source,facts.documentSource].filter(Boolean))]){
        const p=add('p',copy.source+': '); const link=document.createElement('a');link.href=url;link.textContent=url;p.append(link);
    }
    document.body.append(sheet);stopSpeech();
    // The sheet is hidden on screen. Explicitly request its embedded
    // display faces before opening the native print dialog.
    if(document.fonts && typeof document.fonts.load === 'function'){
        const sample=lang==='ta'?'தமிழ்':lang==='hi'?'हिन्दी':'JanMitra';
        const family=lang==='ta'?'Noto Sans Tamil':lang==='hi'?'Noto Sans Devanagari':'Inter';
        const requests=[document.fonts.load('400 11pt "Inter"','JanMitra'),document.fonts.load('700 11pt "Inter"','JanMitra')];
        if(family!=='Inter')requests.push(document.fonts.load('400 11pt "'+family+'"',sample),document.fonts.load('700 11pt "'+family+'"',sample));
        let timeout;
        try {
            await Promise.race([Promise.allSettled(requests),new Promise(resolve=>{timeout=setTimeout(resolve,1800)})]);
        } finally { clearTimeout(timeout); }
    }
    if(!sheet.isConnected)return;
    window.addEventListener('afterprint',()=>sheet.remove(),{once:true});
    window.print();
}
