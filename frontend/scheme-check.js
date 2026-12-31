// Scheme-first eligibility: a temporary, scheme-scoped check. No mutation of
// the confirmed profile, no storage, no network call or model needed.
const SCHEME_CHECK_COPY = {
 en:{button:'Check My Eligibility',browse:'Browse all schemes and check eligibility',title:'Check my eligibility',close:'Close check',reset:'Reset this check',next:'Confirm answer',skip:'Skip for now',listen:'Hear question',voice:'Answer by voice',read:'Read result aloud',stop:'Stop voice',voiceUnavailable:'Read-aloud is unavailable in this language on this device. The text is still available.',voiceSummary:'The recorded summary is available; the complete explanation remains on screen.',private:'New answers apply only to this scheme. JanMitra does not save them or send them to its server. You may skip.',noProfile:'No confirmed profile yet. We will ask only the details needed for this scheme.',scope:'For this check only: which occupation do you actually have, including a second occupation? Your main profile will not change.',known:'Your confirmed profile is reused; only missing details are asked.',criteria:'Criteria checked',pending:'More information needed',official:'Official verification needed',matched:'Matches the checked criteria',notMatched:'Does not match the checked criteria',catalog:'Automated assessment unavailable: the available verified rules are not sufficient for an automated check. Read the official guidance below.',unknown:'Some information is still missing. No eligibility approval is assumed.',invalid:'Choose or enter a valid answer. No answer was assumed.',reviewVoice:'Review the recognized answer and confirm it.',finish:'This is a screening result, not government approval. Check the official scheme authority and current application window.',evidence:'Reviewed official evidence (local retrieval)',noEvidence:'No additional indexed passage; use the official guidance links.',noPaid:'No JanMitra model call; typed answers stay on this device.'},
 ta:{button:'என் தகுதியைச் சரிபார்',browse:'அனைத்துத் திட்டங்களையும் பார்த்து தகுதி சரிபார்க்க',title:'என் தகுதியைச் சரிபார்',close:'சரிபார்ப்பை மூடு',reset:'இந்தச் சரிபார்ப்பை மீண்டும் தொடங்கு',next:'பதிலை உறுதி செய்',skip:'இப்போது தவிர்',listen:'கேள்வியைக் கேள்',voice:'குரலில் பதில் சொல்',read:'முடிவைக் கேள்',stop:'குரலை நிறுத்து',voiceUnavailable:'இந்தச் சாதனத்தில் இந்த மொழிக்கான குரல் கிடைக்கவில்லை. உரையைப் படிக்கலாம்.',voiceSummary:'பதிவு செய்யப்பட்ட சுருக்கத்தைக் கேட்கலாம்; முழு விளக்கம் திரையில் உள்ளது.',private:'புதிய பதில்கள் இந்தத் திட்டத்திற்கு மட்டும். JanMitra அவற்றைச் சேமிக்கவோ தன் சர்வருக்கு அனுப்பவோ மாட்டாது. தவிர்க்கலாம்.',noProfile:'உறுதிப்படுத்திய சுயவிவரம் இல்லை. இத்திட்டத்திற்குத் தேவையான விவரங்கள் மட்டும் கேட்கப்படும்.',scope:'இந்தச் சரிபார்ப்புக்கு மட்டும்: நீங்கள் உண்மையில் செய்யும் தொழில் எது? கூடுதல் தொழிலையும் தேர்வு செய்யலாம். உங்கள் முதன்மை சுயவிவரம் மாறாது.',known:'உறுதிப்படுத்திய விவரங்களைப் பயன்படுத்தி, விடுபட்டதை மட்டும் கேட்போம்.',criteria:'சரிபார்த்த தகுதிகள்',pending:'மேலும் விவரம் தேவை',official:'அரசு சரிபார்ப்பு தேவை',matched:'சரிபார்த்த தகுதிகளுடன் பொருந்துகிறது',notMatched:'சரிபார்த்த தகுதிகளுடன் பொருந்தவில்லை',catalog:'தானியங்கி தகுதி சரிபார்ப்பு இல்லை: கிடைத்த உறுதியான விதிகள் இச்சரிபார்ப்புக்குப் போதவில்லை. கீழுள்ள அரசு வழிகாட்டியைப் பாருங்கள்.',unknown:'சில விவரங்கள் இன்னும் இல்லை. தகுதி உறுதி என்று கருதவில்லை.',invalid:'சரியான பதிலைத் தேர்வு செய்யுங்கள் அல்லது உள்ளிடுங்கள். பதிலை ஊகிக்கவில்லை.',reviewVoice:'அறியப்பட்ட பதிலைப் பார்த்து உறுதி செய்யுங்கள்.',finish:'இது தகுதி மதிப்பீடு மட்டுமே; அரசு ஒப்புதல் அல்ல. அரசு விதிகள் மற்றும் நடப்பு விண்ணப்ப காலத்தை உறுதி செய்யுங்கள்.',evidence:'சரிபார்த்த அரசு ஆதாரம் (உள்ளூர் தேடல்)',noEvidence:'கூடுதல் ஆதாரப் பகுதி இல்லை; அரசு வழிகாட்டியைப் பாருங்கள்.',noPaid:'JanMitra AI மாதிரி அழைப்பு இல்லை; உள்ளிடும் பதில்கள் சாதனத்தில் மட்டும்.'},
 hi:{button:'मेरी पात्रता जाँचें',browse:'सभी योजनाएँ देखें और पात्रता जाँचें',title:'मेरी पात्रता जाँचें',close:'जाँच बंद करें',reset:'इस जाँच को रीसेट करें',next:'उत्तर की पुष्टि करें',skip:'अभी छोड़ें',listen:'प्रश्न सुनें',voice:'आवाज़ से उत्तर दें',read:'नतीजा सुनें',stop:'आवाज़ रोकें',voiceUnavailable:'इस डिवाइस में इस भाषा का वाचन उपलब्ध नहीं है। पाठ उपलब्ध है।',voiceSummary:'रिकॉर्ड किया सार सुन सकते हैं; पूरी जानकारी स्क्रीन पर है।',private:'नए उत्तर केवल इस योजना के लिए हैं। JanMitra इन्हें सहेजता या अपने सर्वर पर भेजता नहीं है। छोड़ सकते हैं।',noProfile:'कोई पुष्ट प्रोफ़ाइल नहीं है। केवल इस योजना के लिए जरूरी जानकारी पूछेंगे।',scope:'केवल इस जाँच के लिए: आप वास्तव में कौन-सा काम करते हैं? दूसरा व्यवसाय भी चुन सकते हैं। मुख्य प्रोफ़ाइल नहीं बदलेगी।',known:'पुष्ट प्रोफ़ाइल का इस्तेमाल होगा; केवल छूटी जानकारी पूछेंगे।',criteria:'जाँची गई शर्तें',pending:'और जानकारी चाहिए',official:'आधिकारिक पुष्टि ज़रूरी',matched:'जाँची गई शर्तों से मेल',notMatched:'जाँची गई शर्तों से मेल नहीं',catalog:'स्वचालित पात्रता जाँच उपलब्ध नहीं: उपलब्ध सत्यापित नियम इस जाँच के लिए पर्याप्त नहीं हैं। नीचे आधिकारिक मार्गदर्शन देखें।',unknown:'कुछ जानकारी बाकी है। पात्रता मंजूरी नहीं मानी गई है।',invalid:'सही उत्तर चुनें या दर्ज करें। कोई अनुमान नहीं लगाया गया।',reviewVoice:'पहचाने गए उत्तर की समीक्षा और पुष्टि करें।',finish:'यह केवल प्रारंभिक जाँच है, सरकारी मंजूरी नहीं। आधिकारिक नियम और मौजूदा आवेदन अवधि जाँचें।',evidence:'समीक्षित आधिकारिक प्रमाण (स्थानीय खोज)',noEvidence:'अतिरिक्त अनुक्रमित अंश नहीं है; आधिकारिक मार्गदर्शन देखें।',noPaid:'JanMitra मॉडल कॉल नहीं; दर्ज उत्तर इसी डिवाइस पर रहते हैं।'}
};
const schemeCheckCopy = lang => SCHEME_CHECK_COPY[lang] || SCHEME_CHECK_COPY.en;
function schemeCheckConfig(field) {
    if (typeof SCOPED_RULE_FIELDS !== "undefined" && SCOPED_RULE_FIELDS[field]) return {...SCOPED_RULE_FIELDS[field],id:field,key:field};
    if (FOLLOW_FIELDS[field]) return FOLLOW_FIELDS[field];
    const base = {age:{id:'age',key:'age'},gender:{id:'gender',key:'gender'},
        occupation:{id:'occupation',key:'occupation'},state:{id:'state',key:'state'}};
    return base[field] || null;
}
function schemeCheckQuestion(result, skipped, answered, hasControl) {
    // Known contradictions cannot be solved by filling unrelated missing
    // fields. A person can explicitly disclose a concurrent occupation only
    // when the occupation itself is the sole conflicting condition.
    const rows = result.criterion_results || [];
    const failures = rows.filter(row=>row.status==='not_matched');
    if(failures.length) return failures.every(row=>row.field==='occupation') &&
        !answered.has('occupation') && !skipped.has('occupation') && hasControl('occupation')
        ? 'occupation' : null;
    return [...new Set(rows.filter(row=>row.status==='missing').map(row=>row.field))]
        .find(field=>!skipped.has(field)&&!answered.has(field)&&hasControl(field)) || null;
}
function schemeCheckOutcome(result) {
    if(result.status==='catalog_only')return 'catalog';
    if(result.status==='not_eligible')return 'notMatched';
    if(result.status==='need_more_info'||result.criterion_results?.some(row=>row.status==='missing'))return 'pending';
    if(result.status==='verify_official')return 'official';
    return result.status==='eligible'?'matched':'official';
}
function schemeCheckParseVoice(field, transcript, control, lang) {
    if(!['age','gender','occupation','state'].includes(field)) return parseFollowUpAnswer(field,transcript,control);
    const parsed=parseUserInput(transcript,lang);
    if(field==='age')return parsed.age;
    if(field==='gender')return parsed.gender;
    if(field==='state'){
        const key=normalizeEligibilityState(parsed.state || (/^(?:up|mp)$/i.test(transcript.trim()) ? extractStateFromSpeech(transcript) : transcript));
        return [...control.options].find(o=>key&&normalizeEligibilityState(o.value)===key)?.value;
    }
    const key=normalizeOccupation(parsed.occupation||transcript.trim().toLowerCase());
    return [...control.options].find(o=>key&&normalizeOccupation(o.value)===key)?.value;
}
function schemeCheckAnswer(field, control) {
    const raw=control.value.trim();
    if(!raw||!control.checkValidity())return null;
    if(field==='age'||field==='income'){
        const n=Number(raw), lower=field==='age'?1:0, upper=field==='age'?120:1000000000;
        return Number.isSafeInteger(n)&&n>=lower&&n<=upper?n:null;
    }
    if(![...control.options].some(o=>o.value===raw&&o.value))return null;
    return field==='occupation'?normalizeOccupation(raw):raw;
}
let activeSchemeCheck=null;
function closeSchemeEligibilityCheck() {
    const state=activeSchemeCheck;
    if(!state)return;
    activeSchemeCheck=null;
    cancelVoiceCapture();stopSpeech();
    state.dialog.close?.();state.dialog.remove();
    if(state.trigger?.isConnected)state.trigger.focus({preventScroll:true});
}
function makeSchemeEligibilityButton(scheme,lang) {
    const button=document.createElement('button'),copy=schemeCheckCopy(lang);
    button.type='button';button.className='scheme-listen-btn scheme-specific-check-button';
    button.textContent=copy.button;
    button.setAttribute('aria-label',copy.button+': '+(scheme.name[lang]||scheme.name.en));
    button.onclick=()=>openSchemeEligibilityCheck(scheme,lang,button);
    return button;
}
function makeSchemeCheckCatalog(lang) {
    const copy=schemeCheckCopy(lang),details=document.createElement('details'),summary=document.createElement('summary');
    details.className='scheme-specific-catalog';summary.textContent=copy.browse;details.appendChild(summary);
    details.addEventListener('toggle',()=>{
        if(details.open&&!details.querySelector('#results-scheme-catalog'))details.appendChild(makeSchemeCatalog(lang,'results-scheme-catalog'));
    });return details;
}
function openSchemeEligibilityCheck(scheme,lang,trigger) {
    closeSchemeEligibilityCheck();cancelVoiceCapture();stopSpeech();
    const copy=schemeCheckCopy(lang),plain=schemeCheckPlain(lang),base={...(analysisResults?.profile||{})};
    // Do not keep identifiers in a scheme-only profile even if supplied by
    // another caller. Only rule fields are ever consulted by checkEligibility.
    delete base.name;delete base.district;
    let profile={...base},tradeSelection=null;const skipped=new Set(),answered=new Set();
    const dialog=document.createElement('dialog');dialog.id='scheme-specific-check';dialog.className='scheme-specific-dialog';
    dialog.setAttribute('aria-labelledby','scheme-check-title');
    const header=document.createElement('div');header.className='scheme-check-header';
    const title=document.createElement('h2');title.id='scheme-check-title';title.textContent=copy.title+': '+(scheme.name[lang]||scheme.name.en);title.tabIndex=-1;
    const close=guideAudioButton(copy.close,copy.close,'scheme-check-close',closeSchemeEligibilityCheck);
    const stop=guideAudioButton('■ '+copy.stop,copy.stop,'scheme-check-stop',()=>{cancelVoiceCapture();stopSpeech();stop.hidden=true;});
    stop.hidden=true;
    header.append(title,stop,close);
    const info=document.createElement('p');info.textContent=copy.private;
    const reuse=document.createElement('p');reuse.textContent=analysisResults?.profile?copy.known:copy.noProfile;
    const playback=document.createElement('p');playback.className='scheme-check-playback';playback.setAttribute('role','status');
    const body=document.createElement('div');body.className='scheme-check-body';
    const state={dialog,trigger};activeSchemeCheck=state;
    dialog.addEventListener('cancel',event=>{event.preventDefault();closeSchemeEligibilityCheck();});
    dialog.addEventListener('close',()=>{if(activeSchemeCheck===state)closeSchemeEligibilityCheck();});
    const speechDisclosure=document.createElement('p');speechDisclosure.className='guide-helper scheme-check-speech-privacy';
    speechDisclosure.textContent=({en:'Voice input or device read-aloud may use your browser’s speech service. You can tap or type instead.',ta:'குரல் பதிவு அல்லது சாதன குரல் வாசிப்பு உலாவியின் குரல் சேவையைப் பயன்படுத்தலாம். விரும்பினால் தேர்வு செய்யலாம் அல்லது டைப் செய்யலாம்.',hi:'आवाज़ या डिवाइस वाचन आपके ब्राउज़र की वाणी सेवा का उपयोग कर सकता है। चाहें तो टैप करें या लिखें।'})[lang]||'Voice input or device read-aloud may use your browser’s speech service. You can tap or type instead.';
    dialog.append(header,info,reuse,playback,body);document.body.appendChild(dialog);
    const src=field=>{
        const cfg=schemeCheckConfig(field);
        if(cfg?.scoped){
            const control=document.createElement('select');
            const words=({en:['Choose / not sure','Yes','No'],ta:['தேர்வு செய் / தெரியவில்லை','ஆம்','இல்லை'],hi:['चुनें / निश्चित नहीं','हाँ','नहीं']})[lang]||['Choose / not sure','Yes','No'];
            if(cfg.options){control.add(new Option(words[0],''));
                for(const [value,label] of Object.entries(cfg.options))control.add(new Option(label[lang]||label.en,value));
            }else for(const [i,v] of ['','yes','no'].entries())control.add(new Option(words[i],v));
            return control;
        }
        return cfg&&document.getElementById('input-'+cfg.id);
    };
    const current=()=>activeSchemeCheck===state&&dialog.isConnected;
    const speak = (text, fallback='')=>{
        if(!current())return;
        const mapped=lang==='ta'&&typeof TAMIL_PROMPT_AUDIO!=='undefined'&&TAMIL_PROMPT_AUDIO[text];
        const alternative=lang==='ta'&&fallback&&typeof TAMIL_PROMPT_AUDIO!=='undefined'&&TAMIL_PROMPT_AUDIO[fallback];
        playback.textContent='';
        if(mapped||findVoiceForLang(lang)){stop.hidden=false;speakText(text,lang,()=>{stop.hidden=true;});}
        else if(alternative){stop.hidden=false;speakText(fallback,lang,()=>{stop.hidden=true;});playback.textContent=copy.voiceSummary;}
        else playback.textContent=copy.voiceUnavailable;
    };
    function render() {
        if(!current())return;
        cancelVoiceCapture();stopSpeech();stop.hidden=true;playback.textContent='';body.replaceChildren();
        // Browse-only records cannot be approved, even if all known fields
        // happen to match. Do not solicit sensitive details without rules.
        const catalogOnly=scheme.browseOnly===true||scheme.discoveryOnly===true;
        const result=catalogOnly?{status:'catalog_only',criterion_results:[],unchecked_fields:[]}:checkEligibility(profile,scheme,lang);
        const outcome=schemeCheckOutcome(result);
        const heading=document.createElement('h3');heading.className='scheme-check-outcome';heading.dataset.status=outcome;heading.textContent=copy[outcome];heading.tabIndex=-1;
        body.appendChild(heading);
        if(!catalogOnly) {
            const explanation=document.createElement('p');
            explanation.textContent=outcome==='pending'?copy.unknown:result.explanation;
            body.appendChild(explanation);
            const criteria=makeEligibilityBreakdown(result,lang,scheme);
            criteria.querySelector('summary').textContent=copy.criteria;
            const field=schemeCheckQuestion(result,skipped,answered,key=>!!src(key));
            // Ask the next actionable question near the top on mobile;
            // the criteria remain available and open on the final result.
            criteria.open=!field;
            if(field){
                const cfg=schemeCheckConfig(field),original=src(field);
                const pmv=scheme.id==='pm-vishwakarma';
                const kind=pmv&&field==='pmvTrade'&&!tradeSelection?'trade':pmv&&field==='pmvFamilyClear'?'family':pmv&&field==='pmvLoanClear'?'loan':null;
                const own=pmv&&field==='pmvTrade'&&!!tradeSelection;
                const compound=SCHEME_CHECK_COMPOUND.has(field);
                const control=kind?document.createElement('select'):original.cloneNode(true);
                control.disabled=false;control.hidden=false;control.removeAttribute('required');control.removeAttribute('aria-describedby');control.id='scheme-check-answer';control.value='';
                const option=(label,value)=>control.add(new Option(label,value));
                if(kind){
                    option(kind==='trade'?plain.choose:({en:'Choose an answer',ta:'பதிலைத் தேர்வு செய்யுங்கள்',hi:'उत्तर चुनें'})[lang],'');
                    if(kind==='trade'){
                        for(const trade of SCHEME_CHECK_TRADES)option(trade[tradeColumn(lang)],trade[0]);
                        option(plain.none,'none');
                    } else if(kind==='family'){option(plain.familyNo,'none');option(plain.familyYes,'any');}
                    else if(kind==='loan'){option(plain.loanNone,'none');option(plain.loanRepaid,'repaid');option(plain.loanBlocked,'blocked');}
                    option(plain.unsure,'unsure');
                }else if(control.tagName==='SELECT'){
                    const blank=control.querySelector('option[value=""]');
                    if(blank)blank.textContent=({en:'Choose / not sure',ta:'தேர்வு செய் / உறுதியாகத் தெரியவில்லை',hi:'चुनें / निश्चित नहीं'})[lang]||'Choose / not sure';
                    if(compound)for(const opt of control.options){
                        if(opt.value==='yes')opt.textContent=plain.allYes;
                        if(opt.value==='no')opt.textContent=plain.allNo;
                    }
                    if(field==='state')for(const opt of control.options)if(opt.value){
                        const stateKey=Object.keys(DIRECTORY_STATE_NAMES).find(key=>normalizeEligibilityState(key)===normalizeEligibilityState(opt.value));
                        if(stateKey)opt.textContent=directoryLabel(DIRECTORY_STATE_NAMES[stateKey],lang);
                    }
                }
                for(const el of [control,...control.querySelectorAll('*')])for(const attr of [...el.attributes])if(attr.name.startsWith('on'))el.removeAttribute(attr.name);
                const originalQuestion=cfg.q?.[lang]||document.getElementById('label-'+cfg.id)?.textContent||guideCopy(lang).labels[field]||field;
                // Short topic headings help scanning; the exact qualification
                // stays visible so a simple answer never relaxes the rule.
                const question=kind==='trade'?plain.trade:kind==='family'?plain.family:kind==='loan'?plain.loan:own?plain.own:field==='occupation'?copy.scope:compound?plain.conditions:shortSchemeQuestion(field,lang)||originalQuestion;
                const detail=kind==='trade'?plain.tradeNote:kind==='family'?plain.familyNote:kind==='loan'?plain.loanNote:own?plain.ownNote:compound?originalQuestion:question!==originalQuestion&&field!=='occupation'?originalQuestion:null;
                const box=document.createElement('section');box.className='scheme-check-question';box.dataset.field=field;
                if(kind)box.dataset.kind=kind;else if(own)box.dataset.kind='own';
                const topic=document.createElement('p');topic.className='scheme-check-topic';topic.textContent=shortSchemeCriterion(field,lang);
                const label=document.createElement('label');label.htmlFor=control.id;label.textContent=question;
                const status=document.createElement('p');status.setAttribute('role','status');status.className='scheme-check-voice-status';
                const buttons=document.createElement('div');buttons.className='followup-actions scheme-check-actions';
                const listen=guideAudioButton('🔊 '+copy.listen,copy.listen,'scheme-check-listen',()=>speak(question+(detail?' '+detail:''),kind||own?question:originalQuestion));
                const microphone=guideAudioButton('🎤 '+copy.voice,copy.voice,'scheme-check-mic',()=>{
                    if(activeVoiceCapture){cancelVoiceCapture();stop.hidden=true;return;}
                    status.textContent='';stop.hidden=false;
                    captureVoice({onTranscript:transcript=>{
                        if(!current()||!control.isConnected)return;
                        const value=kind?schemeCheckVoiceChoice(kind,transcript,control,lang):schemeCheckParseVoice(field,transcript,control,lang);
                        if(value==null||value===''){status.textContent=copy.invalid;return;}
                        control.value=String(value);
                        status.textContent=(kind?schemeCheckChoice(kind,control.value):schemeCheckAnswer(field,control))===null?copy.invalid:copy.reviewVoice;
                    },onFailure:reason=>{if(current()&&control.isConnected)status.textContent=voiceMessage(reason);},
                    onFinish:()=>{microphone.removeAttribute('aria-pressed');stop.hidden=true;}});
                    if(activeVoiceCapture)microphone.setAttribute('aria-pressed','true');
                });
                const confirm=guideAudioButton(copy.next,copy.next,'scheme-check-confirm',()=>{
                    if(kind){
                        const choice=schemeCheckChoice(kind,control.value);
                        if(!choice){status.textContent=copy.invalid;return;}
                        if(choice.skip){skipped.add(field);render();return;}
                        if(choice.trade){tradeSelection=choice.trade;render();return;}
                        profile={...profile,[cfg.key]:choice.value};answered.add(field);render();return;
                    }
                    const value=schemeCheckAnswer(field,control);
                    if(value===null){status.textContent=copy.invalid;return;}
                    profile={...profile,[cfg.key]:value};answered.add(field);render();
                });
                const skip=guideAudioButton(copy.skip,copy.skip,'scheme-check-skip',()=>{skipped.add(field);render();});
                control.addEventListener('change',cancelVoiceCapture);control.addEventListener('input',cancelVoiceCapture);
                buttons.append(listen,microphone,confirm,skip);box.append(topic,label);
                if(own&&tradeSelection){const selected=document.createElement('p');selected.className='scheme-check-trade-selected';selected.textContent=SCHEME_CHECK_TRADES.find(x=>x[0]===tradeSelection)?.[tradeColumn(lang)]||'';box.appendChild(selected);}
                if(detail){const hint=document.createElement('p');hint.className='scheme-check-question-hint';hint.textContent=detail;box.appendChild(hint);}
                if(kind==='trade'){const source=document.createElement('a');source.href=SCHEME_CHECK_TRADE_SOURCE;source.target='_blank';source.rel='noopener noreferrer';source.textContent=plain.tradeSource;box.appendChild(source);}
                box.append(control,status,buttons,speechDisclosure);body.appendChild(box);
            }
            const summary=document.createElement('section');summary.className='scheme-check-summary';
            const summaryTitle=document.createElement('h3');summaryTitle.textContent=plain.summary;summary.appendChild(summaryTitle);
            const list=document.createElement('ul');
            for(const row of schemeCheckCompactSummary(result,lang)){
                const item=document.createElement('li');item.dataset.status=row.status;
                const label=document.createElement('span');label.textContent=row.name+(row.field==='pmvTrade'&&tradeSelection?' ('+(SCHEME_CHECK_TRADES.find(t=>t[0]===tradeSelection)?.[tradeColumn(lang)]||'')+')':'');
                const badge=document.createElement('strong');badge.textContent=row.text;item.append(label,badge);list.appendChild(item);
            }
            summary.appendChild(list);body.appendChild(summary);
            criteria.querySelector('summary').textContent=plain.criteria;criteria.open=!field;body.appendChild(criteria);
            if(!field)body.append(guideAudioButton('🔊 '+copy.read,copy.read,'scheme-check-read',()=>speak(result.status==='verify_official'&&['ka-anna-bhagya','pm-surya-ghar'].includes(scheme.id)?scheme.verification[lang]:[copy[outcome],explanation.textContent,copy.finish].join('. '),[copy[outcome],copy.finish].join('. '))),speechDisclosure);
            if(answered.size||skipped.size||tradeSelection)body.appendChild(guideAudioButton(copy.reset,copy.reset,'scheme-check-reset',()=>{profile={...base};tradeSelection=null;answered.clear();skipped.clear();render();}));
        } else {
            const guidance=scheme.discoveryGuidance?.[lang]||scheme.discoveryGuidance?.en||copy.catalog;
            const note=document.createElement('p');note.className='scheme-check-discovery-guidance';note.textContent=guidance;body.appendChild(note);
            if(scheme.id==='tn-free-laptop'){
                const link=document.createElement('a');link.href='https://elcotlaptop.tn.gov.in/';link.target='_blank';link.rel='noopener noreferrer';
                link.textContent=({en:'Explore current Vetri Laptop scheme',ta:'தற்போதைய வெற்றி மடிக்கணினித் திட்டம்',hi:'वर्तमान Vetri Laptop योजना देखें'})[lang];body.appendChild(link);
            }
            body.append(guideAudioButton(copy.read,copy.read,'scheme-check-read',()=>speak(guidance,copy.catalog)),speechDisclosure);
        }
        const disclaimer=document.createElement('p');disclaimer.className='guide-helper';disclaimer.textContent=copy.finish;body.appendChild(disclaimer);
        // Retrieve reviewed passages locally using the existing index; do not
        // send the scheme check profile, token or any answer to a provider.
        const retrieved=RecommendationRetrieval.retrieve(profile,{[scheme.id]:scheme},typeof JANMITRA_OFFICIAL_EVIDENCE==='undefined'?[]:JANMITRA_OFFICIAL_EVIDENCE)[0]?.retrieval;
        const evidence=makeRecommendationEvidence(scheme,result,retrieved,lang,false);
        evidence.querySelector('summary').textContent=copy.evidence;evidence.querySelector('.rag-explanation')?.remove();body.appendChild(evidence);
        const noPaid=document.createElement('p');noPaid.className='guide-helper';noPaid.textContent=copy.noPaid;body.appendChild(noPaid);
        const facts=schemeGuideFacts(scheme,result,lang),labels=resultCopy(lang);
        for(const [label,items,tag] of [[labels.documents,facts.docs,'ul'],[labels.apply,facts.apply,'ol']]){
            const h=document.createElement('h3');h.textContent=label;const list=document.createElement(tag);
            for(const item of items){const li=document.createElement('li');li.textContent=item;list.appendChild(li);}
            body.appendChild(h);
            if(tag==='ol'){
                const video=makeApplicationVideo(scheme,facts.data,lang);
                const missingVideo=!itemsHaveSchemeTutorial(scheme);
                if(missingVideo)body.appendChild(video);
                const listenCopy=(GUIDE_AUDIO_COPY[lang]||GUIDE_AUDIO_COPY.en).steps;
                body.appendChild(guideAudioButton(listenCopy,listenCopy,'scheme-check-application-listen',()=>{playback.textContent='';
                    const availableRecorded=lang==='ta'&&typeof TAMIL_PROMPT_AUDIO!=='undefined'&&(!itemsHaveSchemeTutorial(scheme)||items.some(t=>TAMIL_PROMPT_AUDIO[t.trim()]));
                    if(!findVoiceForLang(lang)&&!availableRecorded){stopSpeech();stop.hidden=true;playback.textContent=copy.voiceUnavailable;return;}
                    stop.hidden=false;speakApplicationGuidance(scheme,items,lang,partial=>{if(current()){stop.hidden=true;if(partial)playback.textContent=copy.voiceSummary;}});
                }));
                body.appendChild(list);
                if(video&&!missingVideo)body.appendChild(video);
            } else {
                body.appendChild(list);
                const note=document.createElement('p');note.className='guide-helper';note.textContent=documentEvidenceText(facts.data,lang);body.appendChild(note);
            }
        }
        const website=makeSchemeWebsiteLink(scheme,lang,facts.website,result);if(website)body.appendChild(website);
        if(facts.data){const source=makeDocumentSource(facts.data,lang);if(source)body.appendChild(source);}
        dialog.scrollTop=0;heading.focus({preventScroll:true});
    }
    dialog.showModal();render();
}
