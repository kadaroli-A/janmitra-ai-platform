// Test the actual analysis scheduler and profile navigation without browser
// dependencies. The separate DOM and Playwright suites test real elements.
const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm'), fs = require('node:fs'), path = require('node:path');

function harness({stubVoice=true}={}) {
    const timers = new Map(), cancelled = [];
    let id = 0;
    const fields = new Map();
    const cls = () => ({add(){},remove(){},toggle(){}});
    const doc = {
        addEventListener(){},
        getElementById(key) {
            if(key === 'voice-status-css') return {};
            if (!fields.has(key)) fields.set(key,{value:'',classList:cls(),replaceChildren(){this.cleared=true;},remove(){this.removed=true;}});
            return fields.get(key);
        },
        querySelectorAll(){return [];}
    };
    const ctx=vm.createContext({
        window:{scrollTo(){}}, document:doc, console, URL,
        setTimeout(fn){const n=++id;timers.set(n,fn);return n;},
        clearTimeout(n){const fn=timers.get(n);if(fn)cancelled.push(fn);timers.delete(n);}
    });
    for (const name of ['config','scheme-expansion','schemes','eligibility','scheme-guides','i18n','scheme-images','tamil-prompts','citizen-tools','app'])
        vm.runInContext(fs.readFileSync(path.join(__dirname,'../frontend',name+'.js'),'utf8'),ctx);
    vm.runInContext("stopSpeech=()=>{}; var callbacks=0;",ctx);
    if(stubVoice) vm.runInContext("cancelVoiceCapture=()=>{};",ctx);
    const read=expression=>vm.runInContext(expression,ctx);
    return {read,fields, doc, timers, cancelled,flush(){for(const [n,fn] of [...timers]){timers.delete(n);fn();}}};
}

test('delayed analysis callbacks cannot run after cancellation, even if already queued',()=>{
    const h=harness();
    h.read('scheduleAnalysisStep(()=>callbacks++, 100); scheduleAnalysisStep(()=>callbacks++, 200)');
    assert.equal(h.read('analysisTimers.size'),2);
    h.read('cancelPendingAnalysis()');
    assert.equal(h.read('analysisTimers.size'),0);
    assert.equal(h.timers.size,0);
    h.cancelled.forEach(fn=>fn()); // simulate a callback already queued
    assert.equal(h.read('callbacks'),0);
    h.read('scheduleAnalysisStep(()=>callbacks++, 100)');
    h.flush();
    assert.equal(h.read('callbacks'),1);
    assert.equal(h.read('analysisTimers.size'),0);
});
test('editing from results invalidates the earlier confirmed profile and conversation',()=>{
    const h=harness();
    h.read("currentPage=4; analysisResults={profile:{age:21}}; guideReview.set('demo',new Set([0])); conversationScheme={id:'vetri-laptop'};");
    h.read('navigateToPage(2)');
    assert.equal(h.read('currentPage'),2);
    assert.equal(h.read('analysisResults'),null);
    assert.equal(h.read('conversationScheme'),null);
    assert.equal(h.read('guideReview.size'),0);
    assert.equal(h.fields.get('chatbot-messages').cleared,true);
    assert.equal(h.fields.get('citizen-print-sheet').removed,true);
});
test('name may be missing without blocking an otherwise complete voice profile',()=>{
    const h=harness();
    for (const [name,value] of Object.entries({age:'21',gender:'female',occupation:'student',state:'Tamil Nadu'}))h.doc.getElementById('input-'+name).value=value;
    assert.equal(h.read('missingVoiceFields().length'),0);
    h.doc.getElementById('input-age').value='';
    assert.deepEqual(Array.from(h.read('missingVoiceFields()')),['age']);
});

test('cancelling recognition ignores queued results and finalizes exactly once',()=>{
    const h=harness({stubVoice:false});
    h.read(`
        var captures=[],heard=[],failures=[],finishes=0;
        window.SpeechRecognition=class {
            start(){captures.push(this);}
            abort(){this.onerror?.({error:'aborted'});this.onend?.();}
        };
        var opts={onTranscript:t=>heard.push(t),onFailure:r=>failures.push(r),onFinish:()=>finishes++};
        captureVoice(opts);
        cancelVoiceCapture();
        captures[0].onresult({results:[[{transcript:'70'}]]});
        captures[0].onend();
    `);
    assert.equal(h.read('activeVoiceCapture'),null);
    assert.equal(h.read('heard.length'),0);
    assert.equal(h.read('failures.length'),0);
    assert.equal(h.read('finishes'),1);
    assert.equal(h.timers.size,0);
    h.read(`captureVoice(opts); captures[1].onresult({results:[[{transcript:'22'}]]}); captures[1].onend();`);
    assert.deepEqual(Array.from(h.read('heard')),['22']);
    assert.equal(h.read('finishes'),2);
    assert.equal(h.read('failures.length'),0);
});
test('recognition timeout ignores a subsequent stale transcript',()=>{
    const h=harness({stubVoice:false});
    h.read(`
        var lastVoice,heard=[],failures=[],finishes=0;
        window.SpeechRecognition=class {start(){lastVoice=this;} abort(){this.onend?.();}};
        captureVoice({onTranscript:t=>heard.push(t),onFailure:r=>failures.push(r),onFinish:()=>finishes++});
    `);
    h.flush();
    h.read("lastVoice.onresult({results:[[{transcript:'80'}]]})");
    assert.equal(h.read('activeVoiceCapture'),null);
    assert.equal(h.read('heard.length'),0);
    assert.deepEqual(Array.from(h.read('failures')),['retry']);
    assert.equal(h.read('finishes'),1);
});

test('full intake accumulates cumulative and offset final voice fragments then delivers exactly once',()=>{
    const h=harness({stubVoice:false});
    h.read(`
        var captures=[],heard=[],failures=[],finishes=0;
        window.SpeechRecognition=class {
            start(){captures.push(this);}
            stop(){this.onend?.();}
            abort(){this.onerror?.({error:'aborted'});this.onend?.();}
        };
        var opts={accumulate:true,onTranscript:t=>heard.push(t),onFailure:r=>failures.push(r),onFinish:()=>finishes++};
        captureVoice(opts);
        var c=captures[0], age=[{transcript:'எனக்கு வயது 21'}], role=[{transcript:'நான் மாணவன்'}], state=[{transcript:'தமிழ்நாடு'}];
        c.onresult({resultIndex:0,results:[age]});
        c.onresult({resultIndex:1,results:[age,role]}); // cumulative snapshot
        c.onresult({resultIndex:2,results:[state]}); // changed fragment
    `);
    assert.equal(h.read('heard.length'),0);assert.equal(h.read('captures[0].continuous'),true);
    h.read('activeVoiceCapture.stop(); captures[0].onend(); captures[0].onresult({results:[[{transcript:"stale"}]]});');
    assert.deepEqual(Array.from(h.read('heard')),['எனக்கு வயது 21 நான் மாணவன் தமிழ்நாடு']);
    assert.equal(h.read('finishes'),1);assert.equal(h.read('failures.length'),0);assert.equal(h.timers.size,0);
    h.read(`captureVoice(opts);captures[1].onresult({results:[age]});cancelVoiceCapture();captures[1].onend();`);
    assert.equal(h.read('heard.length'),1);assert.equal(h.read('finishes'),2);assert.equal(h.read('failures.length'),0);
});
