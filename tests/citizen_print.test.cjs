const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const code = fs.readFileSync(path.join(__dirname,'../frontend/citizen-tools.js'),'utf8');
function harness() {
    let sheet, prints=0;
    const requests=[], listeners=[];
    function element(type) {
        return {
            type, children:[], textContent:'', isConnected:false,
            appendChild(child){this.children.push(child);return child;},
            append(...children){this.children.push(...children);},
            remove(){this.isConnected=false;}
        };
    }
    const document={
        getElementById(id){return id==='citizen-print-sheet'&&sheet?.isConnected?sheet:null;},
        createElement:element,
        body:{append(el){sheet=el;el.isConnected=true;}},
        fonts:{load(font,sample){return new Promise(resolve=>requests.push({font,sample,resolve}));}}
    };
    const result={status:'verify_official',explanation:'Official checks remain'};
    const scheme={id:'example',name:{en:'Example',ta:'வெற்றி',hi:'योजना'}};
    const ctx=vm.createContext({
        document, window:{print(){prints++;},addEventListener(name,fn){listeners.push(fn);}},
        setTimeout, clearTimeout, stopSpeech(){},
        guideReview:new Map(),
        SCHEME_GUIDES:{example:{documents:{en:['Sample'],ta:['ஆவணம்'],hi:['दस्तावेज़']},apply:{en:['Check'],ta:['சரி'],hi:['जाँच']}}},
        schemeWebsiteUrl(){return 'https://example.gov.in';},safePublicUrl(){return null;},
        demoDisclaimer(){return 'Demo only';}, resultCopy(){return {documents:'Documents',apply:'Apply'};}
    });
    vm.runInContext(code,ctx);
    return {requests,listeners,prints:()=>prints,sheet:()=>sheet,start:lang=>ctx.printApplicationChecklist(scheme,result,lang)};
}

test('Tamil checklist delays the native print dialog until local fonts load',async()=>{
    const h=harness(), printing=h.start('ta');
    assert.equal(h.prints(),0);
    assert.equal(h.requests.length,4);
    assert.ok(h.requests.some(r=>r.font.includes('Noto Sans Tamil') && r.sample==='தமிழ்'));
    h.requests.forEach(r=>r.resolve([]));
    await printing;
    assert.equal(h.prints(),1);
    h.listeners[0]();
    assert.equal(h.sheet().isConnected,false);
});

test('a superseded print request cannot open a second print dialog',async()=>{
    const h=harness(), first=h.start('ta'), second=h.start('hi');
    assert.equal(h.requests.length,8);
    h.requests.forEach(r=>r.resolve([]));
    await Promise.all([first, second]);
    assert.equal(h.prints(),1);
    assert.equal(h.sheet().lang,'hi');
});
