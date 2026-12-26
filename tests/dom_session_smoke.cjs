// Optional DOM-level smoke test using jsdom (no actual browser, layout or microphone).
// Run with jsdom installed or NODE_PATH pointing to an authorized existing installation:
//   node tests/dom_session_smoke.cjs
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const vm = require('node:vm');
const { JSDOM, VirtualConsole } = require('jsdom');

function session() {
    const root = path.join(__dirname,'../frontend');
    const errors = [];
    const vc = new VirtualConsole();
    vc.on('jsdomError', e => errors.push(e.message));
    const dom = new JSDOM(fs.readFileSync(path.join(root,'index.html'),'utf8'), {
        url:'http://localhost:5500/',runScripts:'outside-only',virtualConsole:vc,pretendToBeVisual:true
    });
    const w=dom.window, d=w.document;
    w.scrollTo=()=>{};
    w.HTMLElement.prototype.scrollIntoView=function(){};
    let prints=0;
    w.print=()=>{ prints++; };
    w.HTMLMediaElement.prototype.play=()=>Promise.reject(new Error('No audio in DOM test'));
    w.HTMLMediaElement.prototype.pause=()=>{};
    const timers=new Map();
    let sequence=0, time=0;
    w.setTimeout=(f,ms=0)=>{const id=++sequence;timers.set(id,{f,at:time+Number(ms)});return id;};
    w.clearTimeout=id=>timers.delete(id);
    function advance(ms=10000) {
        const limit=time+ms;
        let count=0;
        while(timers.size) {
            const [id,item]=[...timers.entries()].sort((a,b)=>a[1].at-b[1].at||a[0]-b[0])[0];
            if(item.at>limit)break;
            if(++count>1000)throw new Error('Timer runaway');
            time=item.at;timers.delete(id);item.f();
        }
        time=limit;
    }
    for(const script of d.querySelectorAll('script[src]')) {
        const src=script.getAttribute('src').split('?')[0];
        vm.runInContext(fs.readFileSync(path.join(root,src),'utf8'),dom.getInternalVMContext(),{filename:src});
    }
    d.dispatchEvent(new w.Event('DOMContentLoaded'));
    function manual(profile={}) {
        w.startAnalysis();w.selectInputMode('manual',false);
        for(const [key,value] of Object.entries({age:'21',gender:'female',occupation:'student',state:'Tamil Nadu',...profile}))
            d.getElementById('input-'+key).value=value;
    }
    return {w,d,advance,manual,read:expr=>vm.runInContext(expr,dom.getInternalVMContext()),
        page:()=>d.querySelector('.page.active')?.id,prints:()=>prints,errors,
        close(){dom.window.close();}};
}

(async()=>{
    // Before the fix a submit followed by restart incorrectly reopened page 4.
    {
        const s=session();s.manual({name:'Previous Citizen',income:'123456'});
        s.w.submitApplicantForm();s.w.restartFlow();s.advance();
        assert.equal(s.page(),'page-1');
        assert.equal(s.read('analysisResults'),null);
        assert.equal(s.read('analysisTimers.size'),0);
        assert.deepEqual(s.errors,[]);s.close();
    }
    {
        const s=session();s.manual({name:'Old Citizen'});
        s.w.submitApplicantForm();s.advance(900);
        assert.equal(s.page(),'page-3');
        // jsdom outside-only does not execute inline handlers. Confirm the
        // actual HTML is wired and run the same handler (Playwright clicks it).
        assert.equal(s.d.getElementById('cancel-analysis-btn').getAttribute('onclick'),'cancelAnalysisAndEdit()');
        s.w.cancelAnalysisAndEdit();s.advance();
        assert.equal(s.page(),'page-2');assert.equal(s.read('analysisResults'),null);
        assert.equal(s.d.getElementById('input-name').value,'Old Citizen');
        s.w.restartFlow();s.advance();
        assert.equal(s.page(),'page-1');assert.equal(s.read('analysisResults'),null);
        s.manual({name:'',age:'22',state:'Kerala'});
        assert.equal(s.d.getElementById('input-name').required,false);
        assert.equal(s.d.getElementById('applicant-form').checkValidity(),true);
        s.w.submitApplicantForm();s.w.submitApplicantForm();s.advance();
        assert.equal(s.page(),'page-4');
        assert.equal(s.read('analysisResults.profile.state'),'Kerala');
        assert.equal(s.read('analysisResults.profile.age'),22);
        assert.ok(!s.d.getElementById('eligible-cards-page4').textContent.includes('Vetri Laptop'));
        assert.deepEqual(s.errors,[]);s.close();
    }
    {
        const s=session();s.manual({name:'Test Applicant',income:'123456'});s.w.submitApplicantForm();s.advance();
        const card=[...s.d.querySelectorAll('#eligible-cards-page4 article')].find(el=>el.textContent.includes('Vetri'));
        assert.ok(card);card.querySelector('.scheme-guide-button').click();
        assert.equal(s.page(),'page-5');
        s.d.querySelectorAll('#guide-stage-nav button')[1].click();
        const check=s.d.querySelector('#guide-doc-list input[type=checkbox]');
        if(check)check.click();
        s.w.toggleChatbot();s.d.getElementById('chatbot-input').value='Previous Citizen Question about Vetri Laptop';
        s.w.sendChatbotMessage();
        const scam=s.d.getElementById('scam-input');scam.value='previous scam text';
        // Simulate native print fonts still loading. Restart must prevent dialog.
        let resolveFonts;
        Object.defineProperty(s.d,'fonts',{value:{load:()=>new Promise(r=>{resolveFonts=r;})},configurable:true});
        const printing=s.read("printApplicationChecklist(VERIFIED_SCHEMES['vetri-laptop'],checkEligibility(analysisResults.profile,VERIFIED_SCHEMES['vetri-laptop'],'en'),'en')");
        assert.ok(s.d.getElementById('citizen-print-sheet'));
        s.w.restartFlow();s.advance();resolveFonts?.([]);await printing;
        assert.equal(s.prints(),0);
        assert.equal(s.page(),'page-1');
        assert.equal(s.d.getElementById('citizen-print-sheet'),null);
        assert.equal(s.d.getElementById('scam-input').value,'');
        assert.equal(s.d.getElementById('chatbot-messages').textContent,'');
        assert.equal(s.d.getElementById('guide-doc-list').textContent,'');
        assert.equal(s.d.getElementById('json-panel').textContent,'');
        assert.equal(s.d.getElementById('restart-results').getAttribute('onclick'),'restartFlow()');
        assert.equal(s.d.getElementById('explanation-cards').textContent,'');
        assert.equal(s.d.getElementById('input-name').value,'');
        assert.equal(s.read('guideReview.size'),0);
        assert.equal(s.read('analysisResults'),null);
        assert.deepEqual(s.errors,[]);s.close();
    }
    console.log('PASS: actual HTML/DOM session restart cancels delayed analysis and print, name optional, new profile isolated, guide and chat cleared');
    {
        const s=session();
        const fab=s.d.getElementById('chatbot-fab'),panel=s.d.getElementById('chatbot-panel');
        assert.equal(fab.tagName,'BUTTON');
        assert.equal(fab.getAttribute('aria-expanded'),'false');
        assert.equal(fab.getAttribute('aria-controls'),panel.id);
        fab.focus();s.w.toggleChatbot();
        assert.equal(fab.getAttribute('aria-expanded'),'true');
        assert.equal(s.d.activeElement,panel);
        assert.equal(s.d.getElementById('chatbot-messages').getAttribute('role'),'log');
        const input=s.d.getElementById('chatbot-input');input.focus();input.value='PM-KISAN and PMAY';
        const composing = new s.w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,isComposing:true});
        input.dispatchEvent(composing);
        assert.equal(input.value,'PM-KISAN and PMAY');
        assert.equal(s.d.querySelectorAll('.chatbot-msg-user').length,0);
        input.dispatchEvent(new s.w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));
        assert.equal(input.value,'');
        assert.match(s.d.querySelector('.chatbot-msg-bot:last-child').textContent,/more than one scheme/i);
        Object.defineProperty(s.w,'visualViewport',{value:{height:310,offsetTop:20},configurable:true});
        s.w.fitChatbotViewport();
        assert.equal(panel.style.getPropertyValue('--chat-top'),'28px');
        assert.equal(panel.style.getPropertyValue('--chat-height'),'290px');
        input.dispatchEvent(new s.w.KeyboardEvent('keydown',{key:'Escape',bubbles:true,cancelable:true}));
        assert.equal(fab.getAttribute('aria-expanded'),'false');
        assert.equal(s.d.activeElement,fab);
        s.w.selectLanguage('hi');
        assert.match(fab.getAttribute('aria-label'),/जनमित्र/);
        s.manual();assert.equal(s.d.getElementById('manual-mode-btn').getAttribute('aria-pressed'),'true');
        assert.equal(s.d.getElementById('voice-mode-btn').getAttribute('aria-pressed'),'false');
        assert.deepEqual(s.errors,[]);s.close();
    }
    console.log('PASS: real DOM controls, keyboard/IME, focus restore, short viewport sizing, multiple scheme clarification');
    {
        const s=session();s.manual();
        const callbacks=[];
        s.w.SpeechRecognition=class {
            start(){callbacks.push(this);}
            abort(){this.onend?.();}
        };
        const deliver=(recognizer,text)=>recognizer.onresult?.({results:[[{transcript:text}]]});
        const age=s.d.getElementById('input-age');
        s.w.startVoiceInput('age');
        assert.equal(s.read('activeVoiceCapture !== null'),true);
        age.value='22';age.dispatchEvent(new s.w.Event('input',{bubbles:true}));
        deliver(callbacks.at(-1),'70');
        assert.equal(age.value,'22','late voice result must not overwrite typed age');
        assert.equal(s.read('activeVoiceCapture'),null);
        s.w.startVoiceInput('age');
        s.w.submitApplicantForm();
        deliver(callbacks.at(-1),'80');
        assert.equal(age.value,'22','submit commits the reviewed value and stops capture');
        assert.equal(s.read('activeVoiceCapture'),null);
        s.advance();
        assert.equal(s.read('analysisResults.profile.age'),22);
        s.w.toggleChatbot();s.w.toggleChatbotMic();
        const chat=s.d.getElementById('chatbot-input');
        chat.value='PM-KISAN';chat.dispatchEvent(new s.w.Event('input',{bubbles:true}));
        deliver(callbacks.at(-1),'PMAY');
        assert.equal(chat.value,'PM-KISAN','late chat voice cannot replace typed question');
        s.w.sendChatbotMessage();
        assert.match(s.d.querySelector('.chatbot-msg-user').textContent,/PM-KISAN/);
        s.w.toggleChatbot();
        const follow=s.d.getElementById('followup-answer');
        assert.ok(follow);
        s.d.querySelector('.followup-voice').click();
        assert.equal(s.read('activeVoiceCapture !== null'),true);
        // The actual question may be a select or numeric field.
        const typed=follow.tagName==='SELECT'?[...follow.options].find(o=>o.value).value:'200000';
        follow.value=typed;follow.dispatchEvent(new s.w.Event('input',{bubbles:true}));
        assert.equal(s.read('activeVoiceCapture'),null);
        deliver(callbacks.at(-1),follow.tagName==='SELECT'?'no':'750000');
        assert.equal(follow.value,typed);
        assert.deepEqual(s.errors,[]);s.close();
    }
    {
        const s=session();s.manual({age:'21'});
        s.w.submitApplicantForm();
        // Edit before the delayed transition: the user must re-confirm.
        const age=s.d.getElementById('input-age');
        age.value='23';age.dispatchEvent(new s.w.Event('input',{bubbles:true}));
        s.advance();
        assert.equal(s.page(),'page-2','editing after submission cancels stale analysis');
        assert.equal(s.read('analysisResults'),null);
        s.w.submitApplicantForm();s.advance();
        assert.equal(s.read('analysisResults.profile.age'),23);
        assert.deepEqual(s.errors,[]);s.close();
    }
    console.log('PASS: manual corrections cancel active voice; late transcripts ignored; edited submission requires reconfirmation');
    {
        const s=session();s.w.startAnalysis();
        s.w.processVoiceTranscript('age 21, female, student from Tamil Nadu, annual family income 2 to 4 lakh');
        assert.equal(s.d.getElementById('input-income').value,'');
        assert.equal(s.d.getElementById('input-age').value,'21');
        assert.equal(s.d.getElementById('ai-detected-card').classList.contains('hidden'),false);
        const captures=[];
        s.w.SpeechRecognition=class {start(){captures.push(this);} abort(){this.onend?.();}};
        const deliver=text=>captures.at(-1).onresult({results:[[{transcript:text}]]});
        s.w.startVoiceInput('income');
        deliver('2 lakh 50 thousand');
        assert.equal(s.d.getElementById('input-income').value,'');
        s.w.startVoiceInput('income');
        deliver('ரெண்டு லட்சம்');
        assert.equal(s.d.getElementById('input-income').value,'200000');
        assert.match(s.d.getElementById('detected-grid').textContent,/200000/,'review card must show updated recognized income');
        s.w.submitApplicantForm();
        s.w.startVoiceInput('age');deliver('23');
        s.advance();
        assert.equal(s.page(),'page-2','new voice edit cancels queued analysis');
        assert.match(s.d.getElementById('detected-grid').textContent,/23/,'review card must show corrected recognized age');
        s.w.restartFlow();s.manual();
        s.w.submitApplicantForm();s.advance();
        const answer=s.d.getElementById('followup-answer');
        assert.equal(answer.type,'number');
        s.d.querySelector('.followup-voice').click();deliver('2 to 4 lakh');
        assert.equal(answer.value,'');
        s.d.querySelector('.followup-voice').click();deliver('दो लाख');
        assert.equal(answer.value,'200000');
        assert.equal(s.read('analysisResults.profile.annualFamilyIncome'),null,'speech is not confirmed yet');
        s.d.querySelector('.followup-confirm').click();
        assert.equal(s.read('analysisResults.profile.annualFamilyIncome'),200000);
        assert.deepEqual(s.errors,[]);s.close();
    }
    console.log('PASS: ambiguous voice income is blank, valid multilingual amount reflected in review; smart follow-up requires confirmation');
    {
        const s=session();s.manual({age:'21',income:'100000'});
        s.w.submitApplicantForm();s.advance();
        const input=s.d.getElementById('scam-input'), result=s.d.getElementById('scam-result');
        input.value='Previous Citizen private note PM-KISAN';s.w.verifyScheme();
        assert.equal(result.classList.contains('hidden'),false);
        s.w.cancelAnalysisAndEdit();
        assert.equal(input.value,'','editing invalidates the old scam lookup');
        assert.equal(s.d.getElementById('explanation-cards').textContent,'');
        assert.equal(s.d.getElementById('guide-doc-list').textContent,'');
        assert.equal(result.textContent,'');
        assert.equal(result.classList.contains('hidden'),true);
        s.d.getElementById('input-age').value='45';
        s.w.submitApplicantForm();s.advance();
        assert.equal(s.page(),'page-4');
        assert.equal(s.read('analysisResults.profile.age'),45);
        assert.equal(input.value,'');assert.equal(result.textContent,'');
        assert.deepEqual(s.errors,[]);s.close();
    }
    console.log('PASS: changed citizen profile clears the earlier scam lookup and private text');
    {
        const s=session();s.manual({name:'Synthetic Citizen'});
        s.read(`var spoken=[],cancels=0;
            synthesis={getVoices:()=>[{lang:'en-IN',name:'English Female'}],
                speak(u){spoken.push(u);u.onstart?.();},cancel(){cancels++;}};
            window.SpeechSynthesisUtterance=class {constructor(text){this.text=text;}};
        `);
        s.w.submitApplicantForm();
        assert.match(s.read('spoken[0].text'),/Thank you/);
        const announcement=s.read('activeSpeech');
        s.advance(900);
        assert.equal(s.page(),'page-3');
        assert.equal(s.read('activeSpeech'),announcement,'page 3 must not cancel the thank-you utterance');
        assert.equal(s.read('spoken.length'),1);
        // The result UI should arrive without waiting on a slow device voice.
        s.advance(4000);
        assert.equal(s.page(),'page-4');
        assert.equal(s.read('activeSpeech'),announcement,'results and follow-up must not interrupt confirmation');
        assert.equal(s.read('spoken.length'),1);
        s.read('spoken[0].onend()');s.advance(0);
        assert.match(s.read('spoken[1].text'),/analyzing schemes/i);
        s.read('spoken[1].onend()');s.advance(0);
        assert.equal(s.read('spoken.length'),3,'follow-up is read once after the complete announcement');
        assert.match(s.read('spoken[2].text'),/income/i);
        assert.deepEqual(s.errors,[]);s.close();
    }
    console.log('PASS: thank-you and analysis narration completes uninterrupted before automatic follow-up');


})().catch(error=>{console.error(error);process.exitCode=1;});
