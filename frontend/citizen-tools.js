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
// The form's conditional controls are the authority for whether a question
// can be answered. Do not infer an eligibility answer from a disabled field.
function answerableFieldControl(field) {
    const id = FOLLOW_FIELDS[field]?.id ||
        ({age:'age',gender:'gender',occupation:'occupation',state:'state',studyYear:'year'})[field];
    const source = id && document.getElementById('input-'+id);
    return source && !source.matches(':disabled') ? source : null;
}
function answerableMissingFields(result) {
    return result.missing_fields.filter(field => answerableFieldControl(field));
}

function clearCitizenSession() {
    if (typeof closeSchemeEligibilityCheck === 'function') closeSchemeEligibilityCheck();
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
    // Retrieval ranks display candidates, not the established missing-field
    // question sequence. Preserve the catalogue-order tie break within each
    // original decision bucket so an optional question cannot jump ahead.
    const order = new Map(Object.keys(VERIFIED_SCHEMES).map((id,i)=>[id,i]));
    const originalOrder = (a,b) => (order.get(a.id)??Infinity)-(order.get(b.id)??Infinity);
    const matched = personalizedSchemes().filter(e=>!e.scheme.scopedScreening);
    const followupEntries = [
        ...relevantMissingSchemes().slice().sort(originalOrder),
        ...matched.filter(e=>e.result.status==='eligible').sort(originalOrder),
        ...matched.filter(e=>e.result.status==='verify_official').sort(originalOrder)
    ];
    for (const entry of followupEntries) {
        for (const criterion of entry.result.criterion_results || []) {
            const f = FOLLOW_FIELDS[criterion.field], source = f && answerableFieldControl(criterion.field);
            if(criterion.status !== 'missing' || !source || skippedFollowUps.has(criterion.field) ||
                (analysisResults.profile[f.key] != null && analysisResults.profile[f.key] !== '')) continue;
            if(!options.has(criterion.field)) options.set(criterion.field,{field:f,schemes:new Set(),required:0});
            const o=options.get(criterion.field); o.schemes.add(entry.scheme.name[lang] || entry.scheme.name.en);
            if(entry.result.missing_fields.includes(criterion.field)) o.required++;
        }
    }
    const selected=[...options].sort((a,b)=>Number(a[0]==="bcCommunity")-Number(b[0]==="bcCommunity") || b[1].required-a[1].required || b[1].schemes.size-a[1].schemes.size)[0];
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
    if (key==='residence') return parseResidence(text,{bare:true});
    const input=text.trim().toLocaleLowerCase().replace(/[.!?।]+$/u,'');
    if(typeof SCOPED_RULE_FIELDS!=='undefined' && SCOPED_RULE_FIELDS[key]){
        if(SCOPED_RULE_FIELDS[key].options){
            const match=[...control.options].find(o=>o.value&&[o.textContent.trim().toLowerCase(),o.value.toLowerCase()].includes(input));
            return match?.value||null;
        }
        if(['yes','ஆம்','ஆமாம்','ஆமா','हाँ','हां','aama','ama'].includes(input))return 'yes';
        if(['no','இல்லை','இல்ல','नहीं','नही','illa','illai'].includes(input))return 'no';
        return null;
    }
    if(key==='govtSchoolHistory'){
        // A yes/no response to a three-way school type question is ambiguous.
        // Do not fall through to the select's internal yes/no values; those
        // encode school types, not a yes/no answer to the spoken question.
        if(['yes','no','ஆம்','ஆமாம்','ஆமா','இல்லை','இல்ல','हाँ','हां','नहीं','नही','aama','ama','illa','illai'].includes(input))return null;
        if(/^(?:government school|govt school|அரசுப் பள்ளி|அரசு பள்ளி|सरकारी स्कूल)$/iu.test(input))return 'yes';
        if(/^(?:tamil medium government aided|government aided tamil medium|tamil medium aided school|அரசு உதவிபெறும் தமிழ்வழிப் பள்ளி|தமிழ்வழி அரசு உதவி பள்ளி|तमिल माध्यम सहायता प्राप्त स्कूल)$/iu.test(input))return 'aided_tamil';
        if(/^(?:other school|private school|பிற பள்ளி|தனியார் பள்ளி|अन्य स्कूल|निजी स्कूल)$/iu.test(input))return 'no';
    }
    if(['yes','ஆம்','ஆமாம்','ஆமா','हाँ','हां','aama','ama'].includes(input)&&['firstGraduate','familyLand','counsellingAdmission','siblingConcession','parentIncomeBelow8L','informalWorker','monthlyIncome15k','incomeTaxpayer','tnStateEmployee','tnStatePensioner','esiInsured','firstEpfJob','epfJoiningWage','epfSixMonths','newEnterprise','traderEligible','hasBankAccount','insuranceAccount','boardMembership','boardSpectacles','parentBoardEducation','bcCommunity','parentIncomeAtMost250k','firstDiplomaGraduate','governmentQuota','handloomCoopMember','handloomSavingsMember','streetVendor','pmvTrade','pmvFamilyClear','pmvLoanClear','pmegpBasic'].includes(key))return 'yes';
    if(['no','இல்லை','இல்ல','नहीं','नही','illa','illai'].includes(input)&&['firstGraduate','familyLand','counsellingAdmission','siblingConcession','parentIncomeBelow8L','informalWorker','monthlyIncome15k','incomeTaxpayer','tnStateEmployee','tnStatePensioner','esiInsured','firstEpfJob','epfJoiningWage','epfSixMonths','newEnterprise','traderEligible','hasBankAccount','insuranceAccount','boardMembership','boardSpectacles','parentBoardEducation','bcCommunity','parentIncomeAtMost250k','firstDiplomaGraduate','governmentQuota','handloomCoopMember','handloomSavingsMember','streetVendor','pmvTrade','pmvFamilyClear','pmvLoanClear','pmegpBasic'].includes(key))return 'no';
    const opt=[...control.options].find(o=>o.value && [o.textContent.trim().toLowerCase(),o.value.toLowerCase()].includes(input));
    if(opt)return opt.value;
    if(key==='institution'){
        const aliases={government:['government college','அரசு','அரசு கல்லூரி','सरकारी'],aided:['government aided','government-aided college','அரசு உதவி பெறும்','सरकारी सहायता प्राप्त'],private:['private college','தனியார்','தனியார் கல்லூரி','निजी']};
        return Object.entries(aliases).find(([,a])=>a.includes(input))?.[0]||null;
    }
    return null;
}
function documentNoticeParts(guide,lang) {
    const state=guide?.documentsListState;
    const kind=guide?.documentsServiceOnly?'service':state==='no-separate-list'?'none':state==='route-published'?'route':guide?.documentEvidence==='published'?'published':'partial';
    const copy={
        published:{en:'Published official checklist; confirm current local instructions before applying.',ta:'அதிகாரப்பூர்வ ஆவணப் பட்டியல் வெளியிடப்பட்டுள்ளது. விண்ணப்பிக்கும் முன் நடப்பு உள்ளூர் வழிமுறைகளை உறுதி செய்யவும்.',hi:'आधिकारिक दस्तावेज़ सूची प्रकाशित है। आवेदन से पहले वर्तमान स्थानीय निर्देश जाँचें।'},
        route:{en:'Published checklist for the named application route. Other institutions, lenders, regions or stages may require different documents. Verify current requirements on the official website.',ta:'குறிப்பிடப்பட்ட விண்ணப்ப வழிக்கான ஆவணப் பட்டியல் வெளியிடப்பட்டுள்ளது. மற்ற நிறுவனம், வங்கி, மாவட்டம் அல்லது கட்டத்துக்கு ஆவணங்கள் மாறலாம். நடப்பு தேவையை அதிகாரப்பூர்வ இணையதளத்தில் உறுதி செய்யவும்.',hi:'बताए गए आवेदन मार्ग की प्रकाशित सूची है। दूसरे संस्थान, बैंक, जिले या चरण में दस्तावेज़ अलग हो सकते हैं। आधिकारिक वेबसाइट पर वर्तमान आवश्यकता जाँचें।'},
        partial:{en:'These are the documents or preparation details we could verify. Additional documents may be required. Check the official scheme website before applying.',ta:'கீழே உள்ள ஆவணங்கள் அல்லது ஆயத்த விவரங்களை உறுதி செய்ய முடிந்தது. கூடுதல் ஆவணங்கள் தேவைப்படலாம். விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ இணையதளத்தில் பார்க்கவும்.',hi:'ये वे दस्तावेज़ या तैयारी विवरण हैं जिनकी पुष्टि हुई। अतिरिक्त दस्तावेज़ लग सकते हैं। आवेदन से पहले आधिकारिक योजना वेबसाइट देखें।'},
        none:{en:'We could not verify a separate official document checklist for this scheme. Check the official scheme website or contact the concerned office for guidance.',ta:'இந்தத் திட்டத்திற்கான தனி அதிகாரப்பூர்வ ஆவணப் பட்டியலை உறுதி செய்ய முடியவில்லை. மேலும் விவரங்களுக்கு அதிகாரப்பூர்வ இணையதளத்தைப் பார்க்கவும் அல்லது சம்பந்தப்பட்ட அலுவலகத்தை அணுகவும்.',hi:'इस योजना की अलग आधिकारिक दस्तावेज़ सूची की पुष्टि नहीं हो सकी। मार्गदर्शन के लिए आधिकारिक वेबसाइट देखें या संबंधित कार्यालय से संपर्क करें।'},
        service:{en:'Follow the service-specific guidance below; do not treat it as a grant application checklist.',ta:'கீழே உள்ள சேவைக்குரிய வழிகாட்டுதலைப் பின்பற்றுங்கள். இதை உதவித்தொகை விண்ணப்ப ஆவணப் பட்டியலாகக் கருத வேண்டாம்.',hi:'नीचे संबंधित सेवा के निर्देश मानें। इसे अनुदान आवेदन की दस्तावेज़ सूची न समझें।'}
    };
    return [copy[kind][lang]||copy[kind].en,guide?.documentsHelp?.[lang]||guide?.documentsHelp?.en].filter(Boolean);
}
function documentEvidenceText(guide,lang) {
    const label={en:"Source checked",ta:"ஆதாரம் சரிபார்த்த நாள்",hi:"स्रोत जाँच तिथि"}[lang]||"Source checked";
    return documentNoticeParts(guide,lang).join(' ')+(guide?.documentsChecked?" "+label+": "+guide.documentsChecked+".":"")+(guide?.documentsSourceSection?" "+guide.documentsSourceSection+".":"");
}
function documentReviewable(guide,lang) {
    return !!guide?.documents?.[lang]?.length && guide.documentsListState!=='no-separate-list' && !guide.documentsServiceOnly;
}
function documentSupportLink(guide,lang){
    const url=safePublicUrl(guide?.documentsServiceCentreUrl);
    if(!url)return null;
    const labels=guide.documentsServiceCentreType==='esevai'?{en:'Find an official e-Sevai centre',ta:'அரசு இ-சேவை மையத்தைக் கண்டறிய',hi:'सरकारी ई-सेवा केंद्र खोजें'}:{en:'Find a participating CSC (confirm service first)',ta:'பங்கேற்கும் CSC மையத்தைக் கண்டறிய (சேவையை உறுதி செய்யவும்)',hi:'भाग लेने वाला CSC खोजें (सेवा पहले जाँचें)'};
    return {label:labels[lang]||labels.en,url};
}
function schemeGuideFacts(scheme,result,lang) {
    const base=typeof SCHEME_GUIDES==='undefined'?null:SCHEME_GUIDES[scheme.id];
    const senior=result?.unchecked_fields?.includes('seniorPmjay');
    const data=senior?base?.variants?.seniorPmjay:base, copy=resultCopy(lang);
    return {data, variant:senior?'senior':'base',
        docs:data?.documents?.[lang]?.length?data.documents[lang]:[copy.docsUnknown],
        apply:data?.apply?.[lang]?.length?data.apply[lang]:[copy.applyUnknown],
        docsVerified:documentReviewable(data,lang),
        website:schemeWebsiteUrl(scheme,scheme.officialUrl,result),
        source:safePublicUrl(data?.sourceUrl)||safePublicUrl(scheme.officialUrl),
        documentSource:safePublicUrl(data?.documentsSourceUrl)||safePublicUrl(data?.sourceUrl)||safePublicUrl(scheme.officialUrl)};
}
// Intent detection covers citizens' common questions instead of returning the
// same general scheme summary. The underlying facts remain catalogue-grounded.
function queryIntent(query) {
    if (/\b(?:video|tutorial|youtube)\b|வீடியோ|காணொளி|वीडियो/iu.test(query))return 'video';
    if (/\b(?:fees?|charges?|cost to apply|application cost|pay to apply)\b|விண்ணப்பக் கட்டணம்|கட்டணம் எவ்வளவு|आवेदन शुल्क/iu.test(query))return 'fee';
    if (/\b(?:account balance|beneficiary status|payment status|(?:my )?application status|track (?:my|the) application|application number|check my status)\b|எனது விண்ணப்ப நிலை|मेरा आवेदन स्टेटस/iu.test(query))return 'payment';
    if (/payment date|when (?:will|do|can) (?:i|we) (?:get|receive)|when (?:will|does) (?:the )?(?:money|payment|amount)|(?:eppo|epo) (?:panam|amount|money)|பணம் எப்போது|राशि कब/iu.test(query))return 'payment';
    if (/\b(?:aadhaar|aadhar|apaar|ration card|bank passbook|income certificate|community certificate)\b|ஆதார்|குடும்ப அட்டை|आधार|राशन कार्ड/iu.test(query))return 'documents';
    if (/documents?|\bdocs?\b|certificates?|proof|ஆவண|சான்று|ஆவணம்|paperwork|दस्तावेज|प्रमाणपत्र/iu.test(query))return 'documents';
    if (/deadline|last date|closing date|application open|still open|is (?:it |the scheme )?open|window|when (?:can i apply|to apply|does (?:it|registration) (?:open|close)|will (?:registration|applications?) (?:open|close))|kadaisi thethi|(?:eppo|epo) (?:apply|open|close)|கடைசி தேதி|விண்ணப்ப காலம்|எப்போது|अंतिम तिथि|अंतिम तारीख|कब/iu.test(query))return 'status';
    if (/\b(?:website|official (?:link|site)|portal|url|link)\b|இணையதளம்|இணைப்பு|वेबसाइट|लिंक/iu.test(query))return 'link';
    if (/income (?:limit|criteria|requirement)|(?:annual|family|parental) income|salary limit|varumanam|வருமான|आय सीमा|वार्षिक आय/iu.test(query))return 'income';
    if (/age (?:limit|criteria|requirement)|minimum age|maximum age|how old|vayasu|vayathu|வயது|उम्र|आयु/iu.test(query))return 'age';
    if (/how much|evlo|evalo|evvalavu|எவ்வளவு|कितना/iu.test(query))return 'benefit';
    if (/eligib|qualif|can i apply(?! online)|can i get|do i get|who can (?:apply|get)|who is eligible|requirements?|conditions?|why (?:am i|not|eligible|was|this)|kidaikkuma|kedaikuma|kidaikum|kedaikum|kidaikuma|thaguthi|தகுதி|கிடைக்குமா|பெற முடியுமா|யாருக்கு|पात्र|योग्य|मिल सकती|मिल सकता/iu.test(query))return 'eligibility';
    if (/apply|application|register|registration|விண்ணப்ப|எங்கு|எப்படி|enga apply|epdi apply|आवेदन|पंजीकरण|कहाँ|कैसे/iu.test(query))return 'apply';
    if (/benefit|amount|how much|evlo|evalo|evvalavu|panam|எவ்வளவு|தொகை|நன்மை|லாபம்|लाभ|राशि|कितना/iu.test(query))return 'benefit';
    return null;
}
const CHAT_TOPICS = [
    ['education',/scholarships?|education|students?|college|kalvi|மாணவ|கல்வி|உதவித்தொகை|छात्र|शिक्षा/iu],
    ['agriculture',/farmers?|farming|agriculture|vivasay|விவசாய|கிசான்|किसान|कृषि/iu],
    ['employment',/unemploy|jobs?|employment|skills? training|velai|வேலைவாய்ப்பு|रोज़गार|बेरोजगार/iu],
    ['health',/health|medical|hospital|maruthuv|மருத்துவ|சுகாதார|स्वास्थ्य|अस्पताल/iu],
    ['housing',/housing|house|home|veedu|வீடு|வீட்டு|आवास|घर/iu],
    ['business',/business|entrepreneur|self.employ|thozhil|தொழில் முனைவு|व्यवसाय|उद्यम/iu],
    ['women',/women|woman|girls?|pregnan|magalir|மகளிர்|பெண்கள்|பெண்|महिला|बालिका/iu],
    ['finance',/insurance|banking|bank|pension|ஓய்வூதியம்|காப்பீடு|வங்கி|बीमा|पेंशन/iu],
    ['social',/disabil|senior citizens?|old age|widow|மாற்றுத்திற|முதியோர்|விதவை|दिव्यांग|वृद्ध|विधवा/iu],
    ['transport',/transport|bus pass|பேருந்து|போக்குவரத்து|बस पास/iu]
];
const chatText = (lang,en,ta,hi) => ({en,ta,hi})[lang] || en;
const chatCategory = scheme => scheme.category||LEGACY_SCHEME_CATEGORIES[scheme.id]||'other';
// Never expose JS keys such as scopeLivestockVillage to citizens. Scoped facts
// can be answered inside the scheme-specific check, not the primary profile.
function chatFieldLabel(field,lang) {
    const scoped=typeof SCOPED_RULE_FIELDS!=='undefined'?SCOPED_RULE_FIELDS[field]:null;
    return scoped?.label?.[lang] || scoped?.label?.en || guideCopy(lang).labels[field] ||
        FOLLOW_FIELDS[field]?.q?.[lang] || FOLLOW_FIELDS[field]?.q?.en ||
        chatText(lang,'Additional scheme condition','கூடுதல் திட்ட நிபந்தனை','अतिरिक्त योजना शर्त');
}
function chatScopedHint(fields,lang) {
    return fields.some(f=>typeof SCOPED_RULE_FIELDS!=='undefined'&&SCOPED_RULE_FIELDS[f]) ?
      ' '+chatText(lang,'Open this scheme in the catalogue and choose Check My Eligibility to answer its extra questions.','இந்தத் திட்டத்தை பட்டியலில் திறந்து தனிப்பட்ட தகுதி சரிபார்ப்பைத் தேர்ந்தெடுத்து கூடுதல் கேள்விகளுக்கு பதில் அளிக்கவும்.','योजना को सूची में खोलें और अतिरिक्त प्रश्नों के लिए मेरी पात्रता जाँचें चुनें।') : '';
}

function chatDiscovery(query,lang,topic) {
    const copy=citizenCopy(lang);
    if(/\b(?:i am|i'm|my age|my income|my annual income|i live|i study)\b.*(?:\d|student|farmer|unemployed|kerala|tamil nadu)|\b(?:age|aged)\s*[:=]?\s*\d|\d+\s*(?:years? old|வயது|साल)/iu.test(query))return chatText(lang,'Please confirm those details in the eligibility form so your results use the correct profile.','சரியான முடிவுக்கு அந்த விவரங்களைத் தகுதி படிவத்தில் உறுதி செய்யுங்கள்.','सही नतीजों के लिए वे विवरण पात्रता फ़ॉर्म में पुष्ट करें।');
    if(analysisResults?.profile?.state){
        const askedState=Object.entries(DIRECTORY_STATE_NAMES).find(([,names])=>names.some(n=>hasProfileKeyword(query.toLowerCase(),n.toLowerCase())));
        if(askedState&&normalizeEligibilityState(askedState[0])!==normalizeEligibilityState(analysisResults.profile.state))return chatText(lang,'That state differs from your confirmed profile. Edit your state in the eligibility form, or use the official scheme directory for general browsing.','அந்த மாநிலம் உங்கள் உறுதிசெய்த விவரத்திலிருந்து வேறுபடுகிறது. தகுதி படிவத்தில் மாநிலத்தை மாற்றுங்கள் அல்லது பொதுத் தேடலுக்கு அரசு திட்டப் பட்டியலைப் பாருங்கள்.','वह राज्य आपकी पुष्ट प्रोफ़ाइल से अलग है। पात्रता फ़ॉर्म में राज्य बदलें या सामान्य खोज के लिए आधिकारिक योजना निर्देशिका देखें।');
    }
    if(!analysisResults?.profile)return copy.noProfile+' '+chatText(lang,'Choose Voice or Manual entry on the main screen, then I can list your matches and the conditions still to check.','முதன்மைத் திரையில் குரல் அல்லது கைமுறை பதிவைத் தேர்ந்தெடுங்கள். பொருந்தும் திட்டங்களையும் மீதமுள்ள நிபந்தனைகளையும் காட்டுவேன்.','मुख्य स्क्रीन पर आवाज़ या मैनुअल एंट्री चुनें। फिर मेल और बाकी शर्तें दिखाऊँगा।');
    // Always recalculate in the current language from confirmed form facts.
    const evaluated=evaluateDemoSchemes(analysisResults.profile,lang);
    const isPension=/pension|ஓய்வூதியம்|पेंशन/iu.test(query);
    const filter=e=>isPension ? /pension|ஓய்வூதியம்|पेंशन/i.test(Object.values(e.scheme.name).join(' ')) : !topic||chatCategory(e.scheme)===topic;
    const matched=[...evaluated.eligible,...evaluated.verifyOfficial].filter(e=>e.result.profile_match&&filter(e));
    const pending=evaluated.needsInfo.filter(e=>!e.scheme.discoveryOnly&&e.result.match_fields.some(f=>f!=='age')&&filter(e));
    const name=e=>e.scheme.name[lang]||e.scheme.name.en;
    const format=e=>{
        const missing=e.result.criterion_results.filter(c=>c.status==='missing').map(c=>chatFieldLabel(c.field,lang));
        return '• '+name(e)+' — '+(e.result.status==='eligible'?copy.match:copy.verify)+(missing.length?' ('+copy.need+' '+missing.join(', ')+')':'');
    };
    const parts=[matchLabel(lang)+(topic?' · '+directoryLabel(SCHEME_DIRECTORY_CATEGORIES[topic],lang):'')+':'];
    parts.push(matched.length?matched.map(format).join('\n'):chatText(lang,'No confirmed profile matches in this category yet.','இந்தப் பிரிவில் இன்னும் உறுதியான பொருத்தம் இல்லை.','इस श्रेणी में अभी कोई पुष्ट मेल नहीं है।'));
    if(pending.length)parts.push(copy.need+'\n'+pending.map(e=>'• '+name(e)+' — '+e.result.missing_fields.map(f=>chatFieldLabel(f,lang)).join(', ')).join('\n')+chatScopedHint(pending.flatMap(e=>e.result.missing_fields),lang));
    parts.push(demoDisclaimer(lang));
    return parts.join('\n\n');
}
function chatCriterionAnswer(scheme,result,lang,intent) {
    if(scheme.discoveryGuidance&&(scheme.browseOnly||scheme.discoveryOnly))return scheme.discoveryGuidance[lang]||scheme.discoveryGuidance.en;
    const copy=citizenCopy(lang), rule=scheme.criteria, labels=guideCopy(lang).labels;
    const guide=guideCopy(lang);
    const lines=[];
    if(intent==='age'){
        if(rule.minAge!==undefined||rule.maxAge!==undefined) lines.push(labels.age+': '+[rule.minAge!==undefined?'≥ '+rule.minAge:'',rule.maxAge!==undefined?'≤ '+rule.maxAge:''].filter(Boolean).join(' / '));
        else lines.push(chatText(lang,'No numerical age limit is independently encoded in our checked rules.','சரிபார்த்த விதிகளில் தனியான வயது வரம்பு பதிவு செய்யப்படவில்லை.','जाँचे गए नियमों में अलग आयु सीमा दर्ज नहीं है।'));
    }
    if(intent==='income'){
        if(Number.isFinite(rule.maxAnnualIncome))lines.push(labels.income+': '+(rule.incomeStrict?'< ':'≤ ')+'₹'+new Intl.NumberFormat('en-IN').format(rule.maxAnnualIncome));
        else if(scheme.id==='tn-aicte-tfw')lines.push(labels.parentIncomeBelow8L);
        else lines.push(chatText(lang,'No numerical income limit is independently encoded here; that does not mean income is unrestricted.','இங்கு தனியான வருமான வரம்பு பதிவு செய்யப்படவில்லை; வருமான நிபந்தனை இல்லை என்று பொருள் அல்ல.','यहाँ अलग आय सीमा दर्ज नहीं है; इसका अर्थ आय की कोई शर्त नहीं होना नहीं है।'));
    }
    if(intent==='eligibility'){
        if(rule.minAge!==undefined||rule.maxAge!==undefined)lines.push(labels.age+': '+[rule.minAge!==undefined?'≥ '+rule.minAge:'',rule.maxAge!==undefined?'≤ '+rule.maxAge:''].filter(Boolean).join(' / '));
        if(rule.state)lines.push(labels.state+': '+(DIRECTORY_STATE_NAMES[rule.state]?directoryLabel(DIRECTORY_STATE_NAMES[rule.state],lang):rule.state));
        if(rule.occupation&&!rule.occupation.includes('any'))lines.push(labels.occupation+': '+rule.occupation.map(o=>getOccupationLabel(o,lang)).join(' / '));
        if(rule.gender&&rule.gender!=='any')lines.push(labels.gender+': '+chatText(lang,rule.gender==='female'?'Female':'Male',rule.gender==='female'?'பெண்':'ஆண்',rule.gender==='female'?'महिला':'पुरुष'));
        if(Number.isFinite(rule.maxAnnualIncome))lines.push(labels.income+': '+(rule.incomeStrict?'< ':'≤ ')+'₹'+new Intl.NumberFormat('en-IN').format(rule.maxAnnualIncome));
        if(scheme.verification)lines.push(scheme.verification[lang]||scheme.verification.en);
    }
    if(intent!=='eligibility'&&scheme.verification)lines.push(scheme.verification[lang]||scheme.verification.en);
    if(!result){lines.push(copy.noProfile);return [scheme.description[lang]||scheme.description.en,...lines].join('\n');}
    const status={eligible:copy.match,verify_official:copy.verify,need_more_info:copy.need,not_eligible:copy.notMatch,catalog_only:copy.catalog}[result.status]||copy.unknown;
    lines.push(status,result.explanation);
    for(const c of result.criterion_results||[]){
        if(intent!=='eligibility'&&c.field!==intent&&!(intent==='income'&&c.field==='parentIncomeBelow8L'))continue;
        if(c.status==='official_check')continue;
        lines.push('• '+chatFieldLabel(c.field,lang)+' — '+guide[c.status]+(c.reason?': '+c.reason:''));
    }
    // The official exceptions are relevant even if a single age or income rule matches.
    return lines.filter(Boolean).join('\n')+chatScopedHint(result.missing_fields||[],lang);
}
function localSchemeAnswer(query,lang) {
    lastGroundedAnswer=null;
    const copy=citizenCopy(lang), intent=queryIntent(query);
    const clean=query.toLowerCase().trim().replace(/[?!.,।]+$/u,'').trim();
    if(/^(hi+|hey+|hello|vanakkam|வணக்கம்|ஹலோ|நமஸ்தே|नमस्ते|hello janmitra)$/iu.test(clean)){
        return ({en:'Hello! I can help you understand scheme benefits, documents and application steps.',ta:'வணக்கம்! திட்டத்தின் பயன், ஆவணங்கள் மற்றும் விண்ணப்ப வழிமுறைகளைப் புரிந்துகொள்ள உதவுகிறேன்.',hi:'नमस्ते! योजना के लाभ, दस्तावेज़ और आवेदन चरण समझने में मदद कर सकता हूँ।'})[lang]+' '+copy.choose;
    }
    if(/^(thanks?|thank you|nandri|நன்றி|धन्यवाद)$/iu.test(clean))return ({en:'You are welcome. Ask another question whenever you need.',ta:'மகிழ்ச்சி. மேலும் ஏதேனும் கேட்கலாம்.',hi:'स्वागत है। कोई और प्रश्न पूछ सकते हैं।'})[lang];
    // Safely distinguish other applicants from the currently confirmed profile.
    const otherApplicant=/\b(?:my|our) (?:mother|father|son|daughter|wife|husband|sister|brother|friend|parent|grandmother|grandfather)\b|(?:என்|எனது)\s*(?:அம்மா|அப்பா|மகன்|மகள்|மனைவி|கணவர்|நண்பர்)|\b(?:amma|appa|wife|husband) (?:ku|kku)\b|(?:मेरी|मेरे)\s*(?:माँ|पिता|बेटी|बेटा)/iu.test(query);
    if(otherApplicant && (intent==='eligibility'||/schemes?|திட்ட|योजना/iu.test(query))){
        conversationScheme=null;return chatText(lang,'I cannot use your profile to assess another person. Start a separate eligibility check with their own details.','உங்கள் விவரங்களைக் கொண்டு மற்றவரின் தகுதியை முடிவு செய்ய முடியாது. அவருடைய விவரங்களுடன் தனியாகச் சரிபாருங்கள்.','आपकी जानकारी से किसी अन्य व्यक्ति की पात्रता तय नहीं कर सकता। उनके अपने विवरण से अलग जाँच करें।');
    }
    if(/^(?:what (?:is|are) janmitra(?: ai)?|who are you|what can you do|how (?:does|do) janmitra(?: ai)? work|janmitra na enna|janmitra enna|ஜன்மித்ரா என்றால் என்ன|जनमित्र क्या है)$/iu.test(clean)){
        return chatText(lang,'JanMitra is a voice-first welfare scheme guide. It uses your confirmed details to check the scheme rules, asks for missing facts, and explains documents and application steps. It cannot approve or submit an application.','ஜன்மித்ரா குரல் வழி அரசு நலத்திட்ட வழிகாட்டி. நீங்கள் உறுதிசெய்த விவரங்களைக் கொண்டு விதிகளைச் சரிபார்த்து, கூடுதல் விவரம் கேட்டு, ஆவணங்களையும் விண்ணப்ப வழிமுறைகளையும் விளக்குகிறது. அரசு அங்கீகாரமோ விண்ணப்பச் சமர்ப்பிப்போ செய்யாது.','जनमित्र आवाज़-प्रथम सरकारी कल्याण योजना मार्गदर्शक है। यह आपके पुष्ट विवरण से नियम जाँचता है, छूटी जानकारी पूछता है और दस्तावेज़ व आवेदन चरण समझाता है। आवेदन स्वीकृत या जमा नहीं करता।');
    }
    if(/^(?:is (?:this|it) (?:a )?scam|how (?:to|do i) (?:check|spot|avoid) (?:a )?(?:scam|fake scheme)|scam check|fake scheme|scam ah|போலி திட்டம்|धोखाधड़ी)$/iu.test(clean)){
        return chatText(lang,'Check a suspicious message in JanMitra’s Scam Alert Check. Verify it on myScheme or the named department’s website, and do not share OTPs, Aadhaar or bank details with unknown people. A missing catalogue entry is not proof of fraud.','சந்தேகமான செய்தியை Scam Alert Check-ல் சரிபாருங்கள். myScheme அல்லது அரசு தளத்தில் உறுதி செய்யுங்கள். அறிமுகமில்லாதவர்களுக்கு OTP, ஆதார், வங்கி விவரங்களைத் தராதீர்கள். பட்டியலில் இல்லாதது மட்டும் போலி என்பதற்குச் சான்றல்ல.','संदिग्ध संदेश Scam Alert Check में जाँचें। myScheme या विभाग की वेबसाइट से पुष्टि करें। अज्ञात लोगों को OTP, आधार या बैंक विवरण न दें। सूची में न होना धोखाधड़ी का प्रमाण नहीं है।');
    }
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
    const topic=CHAT_TOPICS.find(([,pattern])=>pattern.test(query))?.[0];
    const broad=/\b(?:schemes?|scholarships?|benefits?|subsidies|assistance|pensions?)\b|திட்டம்|திட்டங்கள்|உதவித்தொகை|ஓய்வூதியம்|योजना|योजनाएँ|छात्रवृत्ति/iu.test(query);
    // Generic discovery must not turn "what is [unknown] scheme?" into
    // an unrelated list of personal matches. Require a real discovery request.
    const wantsDiscovery=/\b(?:which|any|list|show|find|suggest|recommend|available|for me|for students|for farmers|for women|for unemployed|for senior citizens|what schemes|what scholarships|what benefits|what pensions)\b|(?:enaku|enakku) (?:enna|entha|enthadhu)|(?:scholarships?|government schemes?|govt schemes?|pensions?) (?:kidaikkuma|kedaikuma|kidaikuma|kedaikum|kidaikum)|என்ன திட்ட|எந்த திட்ட|எனக்கு என்ன|உதவித்தொகை கிடைக்குமா|कौन सी|मेरे लिए/iu.test(query);
    const genericRequest=wantsDiscovery && (topic||/\b(?:schemes|scholarships|benefits|pensions|subsidies)\b|(?:enaku|enakku) (?:enna|entha|enthadhu)|என்ன திட்ட|எந்த திட்ட|எனக்கு என்ன|कौन सी योजनाएँ/iu.test(query)||/^(?:any|which|what) (?:government |govt )?scheme(?: for me)?[?]?$/iu.test(clean));
    const genericAlias=scheme && (
        (scheme.id==='scholarship-nsp'&&!/\bNSP\b|national scholarship portal|தேசிய உதவித்தொகை போர்டல்/iu.test(query))||
        (scheme.id==='pm-kisan'&&!/kisan|கிசான்|किसान सम्मान/iu.test(query))||
        (scheme.id==='atal-pension'&&!/atal|\bapy\b|அடல்|अटल/iu.test(query))||
        (scheme.id==='pmay'&&!/pmay|awas|ஆவாஸ்|आवास योजना/iu.test(query))||
        (scheme.id==='mudra'&&!/mudra|முத்ரா|मुद्रा/iu.test(query)));
    if(broad&&genericRequest&&(!scheme||genericAlias)&&(!intent||intent==='eligibility'||intent==='benefit')){
        conversationScheme=null;return chatDiscovery(query,lang,topic);
    }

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
        const shortFollow=/^(?:documents and (?:application steps|how to apply)|what documents (?:do i need )?and how (?:do i|to) apply|how much (?:money|will i get|can i get|is the benefit)|what (?:is|are) (?:the )?(?:age limit|income limit|eligibility criteria|conditions|benefits|requirements|official link|application link)|what is (?:its|the) benefit|why (?:am i (?:eligible|not eligible)|not eligible)|who can apply|can i apply|is it open|when can i apply|when is the last date|(?:is|do i need|is it compulsory to have) (?:aadhaar|aadhar|apaar|ration card|bank passbook)(?: mandatory| required| compulsory)?|(?:aadhaar|aadhar|apaar|ration card|bank passbook)(?: mandatory| required| needed| venuma| compulsory)?|(?:what is the )?application (?:fee|cost|charges)|any (?:fee|charges)|is there (?:a|any) (?:fee|charge)|when will i (?:get|receive) (?:the )?(?:money|payment|amount)|payment date|(?:application |official )?(?:video|tutorial|link|website)|(?:age|income) limit|(?:evlo|evalo|evvalavu)(?: amount| panam| kidaikum| kedaikum)?|(?:income|age) (?:limit )?enna|(?:eppo|epo) (?:apply|open|close)(?: (?:pannanum|panrathu|panlam))?|(?:enga|engae) apply (?:panlam|pannalam|pannrathu)|(?:epdi|eppadi) apply (?:panlam|pannalam|pannrathu)|enakku (?:eligible ah|thaguthi iruka)|வயது வரம்பு|வருமான வரம்பு|எவ்வளவு தொகை|எப்போது விண்ணப்பிக்கலாம்|யார் விண்ணப்பிக்கலாம்|வீடியோ|இணையதளம்|उम्र सीमा|आय सीमा|कितनी राशि|कब आवेदन करें|वीडियो)$/iu;
        // Keep context only for a bounded, recognized question (not arbitrary text).
        const statusFollow=/^(?:(?:my )?application status|(?:my )?payment status|beneficiary status|track (?:my|the) application|check my status|(?:eppo|epo) (?:panam|amount|money)(?: (?:varum|kidaikum|kedaikum))?|varumanam (?:evlo|evalo|evvalavu|limit enna)|எனது விண்ணப்ப நிலை|பணம் எப்போது|मेरा आवेदन स्टेटस|राशि कब)$/iu;
        if(follow.test(cleaned)||shortFollow.test(cleaned)||statusFollow.test(cleaned))scheme=conversationScheme;
    }
    if(!scheme){
        // Do not leave a previous scheme attached to an unanswered or unrelated
        // request. A later vague follow-up must not silently use stale context.
        conversationScheme=null;
        if(broad&&genericRequest&&(!intent||intent==='eligibility'||intent==='benefit'))return chatDiscovery(query,lang,topic);
        if(intent){
            const prompt=chatText(lang,'Which scheme do you mean? Tell me its name so I can answer that specific question.','எந்தத் திட்டத்தைப் பற்றிக் கேட்கிறீர்கள்? அதன் பெயரைச் சொல்லுங்கள்; குறிப்பிட்ட கேள்விக்குப் பதிலளிக்கிறேன்.','किस योजना की बात कर रहे हैं? नाम बताइए ताकि उसी प्रश्न का उत्तर दूँ।');
            return prompt+' '+copy.choose;
        }
        return chatText(lang,'I could not identify a verified scheme or question in our catalogue. I can help find schemes by category, explain eligibility, amounts, documents, deadlines or official application steps.','எங்கள் பட்டியலில் இந்தக் கேள்விக்கான திட்டம் அல்லது உறுதியான பதில் கிடைக்கவில்லை. வகை வாரியாகத் திட்டங்கள், தகுதி, தொகை, ஆவணங்கள், காலக்கெடு, விண்ணப்ப வழிமுறைகளை விளக்க முடியும்.','सूची में इस प्रश्न की सत्यापित योजना या उत्तर नहीं मिला। श्रेणी, पात्रता, राशि, दस्तावेज़, अंतिम तिथि और आवेदन चरणों में मदद कर सकता हूँ।')+' '+copy.choose;
    }
    conversationScheme=scheme;
    // Do not apply an old saved profile to a hypothetical or newly stated
    // demographic. The confirmed intake form remains the source of truth.
    const mentionedProfile=/\b(?:i am|i'm|my age|my income|my annual income|i live|i study)\b.*(?:\d|student|farmer|unemployed|kerala|tamil nadu)|\b(?:age|aged)\s*[:=]?\s*\d|\d+\s*(?:years? old|வயது|साल)|(?:வயது|उम्र)\s*\d/iu.test(query);
    if(mentionedProfile&&['eligibility','age','income'].includes(intent)){
        return chatText(lang,'Please confirm these new details in the eligibility form first. I will not use your previous profile to assess different details.','புதிய விவரங்களைத் தகுதி படிவத்தில் முதலில் உறுதி செய்யுங்கள். வேறு விவரங்களைப் பழைய பதிவைக் கொண்டு மதிப்பிட மாட்டேன்.','नई जानकारी पहले पात्रता फ़ॉर्म में पुष्ट करें। अलग विवरण के लिए पिछली प्रोफ़ाइल इस्तेमाल नहीं करूँगा।');
    }
    const result=analysisResults?.profile?checkEligibility(analysisResults.profile,scheme,lang):null;
    const facts=schemeGuideFacts(scheme,result,lang), title=scheme.name[lang]||scheme.name.en;
    lastGroundedAnswer={website:facts.website||facts.source,documentSource:intent==='documents'?facts.documentSource:null,audioItems:intent==='documents'?[...documentNoticeParts(facts.data,lang),...facts.docs]:intent==='apply'?facts.apply:null};
    let body;
    if(intent==='documents'){
        lastGroundedAnswer.documentAudio=true;
        const support=documentSupportLink(facts.data,lang);if(support)lastGroundedAnswer.links=[support];
        body=resultCopy(lang).documents+':\n'+facts.docs.map(x=>'• '+x).join('\n')+'\n\n'+documentEvidenceText(facts.data,lang);
        if(/(?:and|also|மற்றும்|और)\s+(?:how (?:do i|to) apply|application steps|how can i apply|விண்ணப்பிப்பது எப்படி|आवेदन कैसे)/iu.test(query)){
            body+='\n\n'+resultCopy(lang).apply+':\n'+facts.apply.map((x,i)=>(i+1)+'. '+x).join('\n');
            lastGroundedAnswer.audioItems=[...documentNoticeParts(facts.data,lang),...facts.docs,...facts.apply];
        }
    }
    else if(intent==='status'){
        body=applicationStatusText(scheme,lang);
        const statusUrl=safePublicUrl(scheme.statusSourceUrl);
        if(statusUrl&&statusUrl!==lastGroundedAnswer.website)lastGroundedAnswer.links=[{label:chatText(lang,'Application status source','விண்ணப்ப நிலை ஆதாரம்','आवेदन स्थिति स्रोत'),url:statusUrl}];
    }
    else if(intent==='fee')body=chatText(lang,'The current application or service fee is not separately verified here. Use the official instructions below before paying anyone.','நடப்பு விண்ணப்பம் அல்லது சேவைக் கட்டணம் இங்கு தனியாக உறுதி செய்யப்படவில்லை. பணம் செலுத்தும் முன் அரசு வழிமுறையைப் பாருங்கள்.','वर्तमान आवेदन या सेवा शुल्क यहाँ अलग से सत्यापित नहीं है। भुगतान से पहले आधिकारिक निर्देश देखें।');
    else if(intent==='payment')body=chatText(lang,'Individual payment dates and status, and personal application records, cannot be checked in JanMitra. If you have already applied, check the official beneficiary or application status route.','தனிப்பட்ட பணம் வழங்கும் தேதி, நிலை அல்லது விண்ணப்பப் பதிவுகளை ஜன்மித்ராவில் சரிபார்க்க முடியாது. விண்ணப்பித்திருந்தால் அரசு பயனாளர் அல்லது விண்ணப்ப நிலையைப் பாருங்கள்.','व्यक्तिगत भुगतान तारीख, स्थिति या आवेदन रिकॉर्ड जनमित्र में नहीं जाँचे जा सकते। आवेदन किया है तो आधिकारिक लाभार्थी या आवेदन स्थिति देखें।');
    else if(intent==='apply')body=resultCopy(lang).apply+':\n'+facts.apply.map((x,i)=>(i+1)+'. '+x).join('\n');
    else if(['eligibility','age','income'].includes(intent)){body=chatCriterionAnswer(scheme,result,lang,intent);if(scheme.discoveryGuidance)lastGroundedAnswer.audioItems=[body];}
    else if(intent==='link')body=chatText(lang,'Use the official link below to check the scheme and current application instructions.','திட்டத்தையும் நடப்பு விண்ணப்ப வழிமுறைகளையும் கீழேயுள்ள அரசு இணைப்பில் பாருங்கள்.','योजना और वर्तमान आवेदन निर्देश नीचे दिए आधिकारिक लिंक पर देखें।')+'\n'+applicationStatusText(scheme,lang);
    else if(intent==='video'){
        const videos=OFFICIAL_APPLICATION_VIDEOS[scheme.id]||[];
        lastGroundedAnswer.links=videos.map(v=>({label:v.title[lang]||v.title.en,url:v.kind==='youtube'?'https://www.youtube.com/watch?v='+v.id:v.url}));
        body=videos.length?videos.map(v=>'• '+(v.title[lang]||v.title.en)+'\n'+(v.scope[lang]||v.scope.en)+'\n'+v.publisher).join('\n\n'):(APPLICATION_VIDEO_COPY[lang]||APPLICATION_VIDEO_COPY.en).missing;
        if(!itemsHaveSchemeTutorial(scheme)){
            const steps=facts.apply||[];
            if(videos.length)body=(APPLICATION_VIDEO_COPY[lang]||APPLICATION_VIDEO_COPY.en).missing+'\n\n'+body;
            body+='\n\n'+resultCopy(lang).apply+':\n'+steps.map((x,i)=>(i+1)+'. '+x).join('\n');
            lastGroundedAnswer.audioItems=[(APPLICATION_VIDEO_COPY[lang]||APPLICATION_VIDEO_COPY.en).missing,...steps];
            lastGroundedAnswer.documentAudio=true;
            lastGroundedAnswer.links=[...lastGroundedAnswer.links,...(OFFICIAL_APPLICATION_TUTORIAL_PAGES[scheme.id]||[]).map(v=>({label:v.title[lang]||v.title.en,url:v.url}))];
        }
    }
    else if(intent==='benefit')body=chatText(lang,'Benefit / amount:','பலன் / தொகை:','लाभ / राशि:')+'\n'+(scheme.description[lang]||scheme.description.en);
    else if(/[?？]$/.test(query.trim())&&!/what is|tell me about|about|explain|enna|பற்றி|क्या है|बताइए/iu.test(query))body=chatText(lang,'I do not have a verified answer to that specific question. Ask about the scheme’s benefits, eligibility, documents, application process or official source.','இந்தக் குறிப்பிட்ட கேள்விக்கு உறுதிப்படுத்தப்பட்ட பதில் இல்லை. திட்டப் பலன், தகுதி, ஆவணங்கள், விண்ணப்ப முறை அல்லது அரசு ஆதாரம் பற்றி கேளுங்கள்.','इस विशेष प्रश्न का सत्यापित उत्तर नहीं है। लाभ, पात्रता, दस्तावेज़, आवेदन प्रक्रिया या आधिकारिक स्रोत के बारे में पूछें।');
    else body=scheme.description[lang]||scheme.description.en;
    // Retrieve a separate, checked primary-source passage for this exact scheme and topic.
    // Never use evidence retrieval to approve eligibility or override personalized rules.
    const evidence=typeof JANMITRA_OFFICIAL_EVIDENCE==='undefined'?[]:JANMITRA_OFFICIAL_EVIDENCE.filter(e=>e.scheme===scheme.id&&e.topics.includes(intent)&&e.summary[lang]&&safePublicUrl(e.url)).sort((a,b)=>Number((b.preferredTopics||[]).includes(intent))-Number((a.preferredTopics||[]).includes(intent))).slice(0,2);
    if(evidence.length){
        const heading=chatText(lang,'Official evidence (checked '+evidence[0].checked+')','அரசு ஆதாரம் (சரிபார்ப்பு '+evidence[0].checked+')','सरकारी प्रमाण (जाँचा '+evidence[0].checked+')');
        const passages=evidence.map(e=>e.summary[lang]+' ['+e.section+']').join('\n');
        // An explicitly sourced fee/deadline replaces an unknown-only answer, not
        // a user's eligibility assessment. Other passages add supporting detail.
        if(['fee','status'].includes(intent))body=heading+':\n'+passages;
        else body+='\n\n'+heading+':\n'+passages;
        lastGroundedAnswer.links=[...(lastGroundedAnswer.links||[]),...evidence.map(e=>({label:heading+' · '+e.section,url:e.url}))];
    }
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
    for(const url of [...new Set([facts.website,facts.source,facts.documentSource,documentSupportLink(facts.data,lang)?.url].filter(Boolean))]){
        const p=add('p',copy.source+': '); p.className='print-source-link'; const link=document.createElement('a');link.href=url;link.textContent=url;p.append(link);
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
