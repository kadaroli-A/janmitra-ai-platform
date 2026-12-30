// Progressive form presentation. Existing profile controls, conditional logic
// and deterministic submission remain authoritative; hidden panels never
// disable fields or infer answers.
const UI_COPY={
 en:{title:'Discover government schemes for you',subtitle:'Check your eligibility, understand benefits and learn how to apply in your language.',voice:'Speak to JanMitra',manual:'Enter details',explore:'Explore schemes',choose:'Choose...',steps:['Basic details','Optional details','Review details'],next:'Continue',back:'Back',skip:'Skip optional details',submit:'Find my schemes',opt:'Optional questions',optnote:'These questions can help find more relevant schemes. Leave anything you do not know blank.',review:'Review your details',reviewnote:'Only confirmed answers are used. You can go back to edit or leave optional details unanswered.',ask:'Ask JanMitra',bigger:'Increase text size',smaller:'Decrease text size',size:'Text size',connecting:'Checking the online source service… Local evidence stays available.',connected:'Online sources retrieved.',fallback:'Online service unavailable or waking up. Local reviewed evidence remains available; tap again to retry.'},
 ta:{title:'உங்களுக்கான அரசுத் திட்டங்களைக் கண்டறியுங்கள்',subtitle:'உங்கள் தகுதி, திட்டப் பயன்கள் மற்றும் விண்ணப்பிக்கும் முறையை எளிதாக அறிந்துகொள்ளுங்கள்.',voice:'பேசித் தொடங்குங்கள்',manual:'விவரங்களை உள்ளிடுங்கள்',explore:'திட்டங்களைத் தேடுங்கள்',choose:'தேர்வு செய்யுங்கள்',steps:['அடிப்படை விவரங்கள்','கூடுதல் விவரங்கள்','விவரங்களைச் சரிபார்'],next:'அடுத்து',back:'பின்னால்',skip:'கூடுதல் விவரங்களைத் தவிர்',submit:'திட்டங்களைக் கண்டறி',opt:'விருப்பக் கேள்விகள்',optnote:'கூடுதல் விவரங்கள் பொருத்தமான திட்டங்களைக் கண்டறிய உதவும். தெரியாதவற்றை காலியாக விடுங்கள்.',review:'உங்கள் விவரங்களைச் சரிபாருங்கள்',reviewnote:'உறுதி செய்த பதில்கள் மட்டுமே பயன்படுத்தப்படும். திருத்தலாம் அல்லது விருப்பக் கேள்விகளைத் தவிர்க்கலாம்.',ask:'JanMitra-விடம் கேள்',bigger:'எழுத்தை பெரிதாக்கு',smaller:'எழுத்தை சிறிதாக்கு',size:'எழுத்தின் அளவு',connecting:'இணைய ஆதார சேவையைச் சரிபார்க்கிறது… உள்ளூர் ஆதாரங்கள் கிடைக்கும்.',connected:'இணைய ஆதாரங்கள் பெறப்பட்டன.',fallback:'இணைய சேவை தயார் இல்லை. உள்ளூர் அரசு ஆதாரங்கள் கிடைக்கும்; மீண்டும் முயலுங்கள்.'},
 hi:{title:'अपने लिए सरकारी योजनाएँ खोजें',subtitle:'अपनी पात्रता, योजना के लाभ और आवेदन की प्रक्रिया अपनी भाषा में समझें।',voice:'JanMitra से बोलें',manual:'जानकारी भरें',explore:'योजनाएँ खोजें',choose:'चुनें',steps:['मूल जानकारी','वैकल्पिक जानकारी','जानकारी जाँचें'],next:'आगे',back:'पीछे',skip:'वैकल्पिक जानकारी छोड़ें',submit:'मेरी योजनाएँ खोजें',opt:'वैकल्पिक सवाल',optnote:'इन सवालों से अधिक उपयुक्त योजनाएँ मिल सकती हैं। जो पता नहीं है उसे खाली छोड़ें।',review:'अपनी जानकारी जाँचें',reviewnote:'केवल पुष्टि किए गए उत्तर उपयोग होंगे। जानकारी बदलें या वैकल्पिक सवाल खाली छोड़ें।',ask:'JanMitra से पूछें',bigger:'अक्षर बड़े करें',smaller:'अक्षर छोटे करें',size:'अक्षर का आकार',connecting:'ऑनलाइन स्रोत सेवा जाँच रहे हैं… स्थानीय प्रमाण उपलब्ध हैं।',connected:'ऑनलाइन स्रोत प्राप्त हुए।',fallback:'ऑनलाइन सेवा अभी उपलब्ध नहीं है। स्थानीय प्रमाण उपलब्ध हैं; दोबारा कोशिश करें।'}
};
let wizardStep=1;
const uiLang=()=>UI_COPY[currentLang]||UI_COPY.en;
function isLocalDeveloperDemo(){return ['localhost','127.0.0.1'].includes(location.hostname)&&new URLSearchParams(location.search).get('localRag')==='1';}
function setWizardStep(step,focus=true){
    wizardStep=step;
    const c=uiLang();
    const ids=['wizard-basic','wizard-optional','wizard-review'];
    ids.forEach((id,i)=>{const panel=document.getElementById(id); if(panel)panel.hidden=step!==i+1;});
    const nav=document.getElementById('wizard-progress');
    if(!nav)return;
    nav.replaceChildren(...c.steps.map((label,i)=>{const span=document.createElement('span');span.className='wizard-indicator';span.textContent=(i+1)+' '+label;if(i+1===step)span.setAttribute('aria-current','step');return span;}));
    nav.setAttribute('aria-label',c.steps[step-1]+' '+step+'/3');
    for(const [id,hide] of [['wizard-back',step===1],['wizard-skip',step!==2],['wizard-next',step===3],['form-submit-btn',step!==3]])document.getElementById(id).hidden=hide;
    const dl=document.getElementById('wizard-review-list');dl.replaceChildren();
    if(step===3){
        for(const el of document.querySelectorAll('#applicant-form input[id],#applicant-form select[id]')){
            if(el.disabled||!el.value)continue;
            const label=document.querySelector('label[for="'+el.id+'"]');
            if(!label)continue;
            const dt=document.createElement('dt'),dd=document.createElement('dd');
            dt.textContent=label.textContent;dd.textContent=el.tagName==='SELECT'?el.selectedOptions[0].textContent:el.value;
            dl.append(dt,dd);
        }
    }
    if(focus){nav.tabIndex=-1;nav.focus({preventScroll:true});nav.scrollIntoView({block:'start',behavior:'instant'});}
}
function wizardNext(){
    const panel=document.getElementById(wizardStep===1?'wizard-basic':'wizard-optional');
    for(const el of panel.querySelectorAll('input,select'))if(!el.disabled&&!el.checkValidity()){el.reportValidity();return;}
    if(wizardStep<3)setWizardStep(wizardStep+1);
}
function wizardSubmit(){if(wizardStep<3)wizardNext();else submitApplicantForm();}
function updateCitizenUI(lang){
    const c=UI_COPY[lang]||UI_COPY.en;
    for(const [id,v] of Object.entries({'welcome-title':c.title,'civic-welcome-subtitle':c.subtitle,'start-btn-text':c.voice,'home-manual-btn':c.manual,'home-explore-btn':c.explore,'voice-mode-text':c.voice,'manual-mode-text':c.manual,'wizard-next':c.next,'wizard-back':c.back,'wizard-skip':c.skip,'wizard-skip-top':c.skip,'form-submit-text':c.submit,'wizard-optional-summary':c.opt,'wizard-optional-note':c.optnote,'wizard-review-heading':c.review,'wizard-review-note':c.reviewnote,'chatbot-fab-label':c.ask}))setText(id,v);
    document.querySelector('#input-year option[value=""]').textContent=c.choose;
    document.getElementById('font-larger').setAttribute('aria-label',c.bigger);
    document.getElementById('font-smaller').setAttribute('aria-label',c.smaller);
    document.querySelector('.ui-font-controls').setAttribute('aria-label',c.size);
    setWizardStep(wizardStep,false);
}
document.addEventListener('DOMContentLoaded',()=>{
    const click=(id,fn)=>document.getElementById(id).addEventListener('click',fn);
    click('wizard-next',wizardNext);
    click('wizard-back',()=>setWizardStep(Math.max(1,wizardStep-1)));
    click('wizard-skip',()=>wizardNext());click('wizard-skip-top',()=>wizardNext());
    click('home-explore-btn',()=>{const details=document.getElementById('home-catalog-disclosure');details.open=true;const search=details.querySelector('input[type=search]');search.focus();search.scrollIntoView({block:'center'});});
    document.getElementById('applicant-form').addEventListener('reset',()=>setWizardStep(1,false));
    let scale=100;
    function adjust(delta){scale=Math.min(125,Math.max(100,scale+delta));document.documentElement.style.fontSize=scale+'%';document.getElementById('font-smaller').disabled=scale===100;document.getElementById('font-larger').disabled=scale===125;}
    click('font-larger',()=>adjust(12.5));click('font-smaller',()=>adjust(-12.5));adjust(0);
});
