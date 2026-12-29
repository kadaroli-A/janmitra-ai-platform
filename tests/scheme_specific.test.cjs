const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const ctx=vm.createContext({window:{},document:{addEventListener(){},getElementById(id){return id==='voice-status-css'?{}:null}},URL,console,setTimeout,clearTimeout});
for(const name of ['config','scheme-expansion','schemes','eligibility','scheme-guides','i18n','scheme-images','tamil-prompts','evidence-index','recommendation-retrieval','citizen-tools','scheme-check-plain','scheme-check','app']){
 vm.runInContext(fs.readFileSync('frontend/'+name+'.js','utf8'),ctx);
}
const run=x=>vm.runInContext(x,ctx);
const student={age:19,gender:'male',occupation:'student',state:'Tamil Nadu',annualFamilyIncome:null};
const check=(profile,id,lang)=>run('checkEligibility('+JSON.stringify(profile)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
const next=(result,skipped=[],answered=[])=>run('schemeCheckQuestion('+JSON.stringify(result)+',new Set('+JSON.stringify(skipped)+'),new Set('+JSON.stringify(answered)+'),()=>true)');
const status=r=>run('schemeCheckOutcome('+JSON.stringify(r)+')');
test('scheme-specific artificial artisan question is available to a student without changing their role',()=>{
 for(const lang of ['en','ta','hi']){
  const base={...student};const first=check(base,'pm-vishwakarma',lang);
  assert.equal(next(first),'pmvTrade');assert.equal(status(first),'pending');
  const local={...base,pmvTrade:'yes'};const second=check(local,'pm-vishwakarma',lang);
  assert.equal(next(second),'pmvFamilyClear');assert.equal(base.pmvTrade,undefined);
  assert.equal(base.occupation,'student');assert.equal(status(second),'pending');
  assert.equal(status(check({...local,pmvFamilyClear:'yes',pmvLoanClear:'no'},'pm-vishwakarma',lang)),'notMatched');
  assert.equal(status(check({...local,pmvFamilyClear:'yes',pmvLoanClear:'yes'},'pm-vishwakarma',lang)),'official');
 }
});
test('occupation conflict asks explicit scoped secondary work; known hard mismatch blocks irrelevant questions',()=>{
 const conflict=check(student,'pm-kisan','en');assert.equal(status(conflict),'notMatched');
 assert.equal(next(conflict),'occupation');assert.equal(next(conflict,[],['occupation']),null);
 const farmer={...student,occupation:'farmer'};assert.equal(next(check(farmer,'pm-kisan','en')),'familyLand');
 assert.equal(student.occupation,'student');assert.notEqual(status(check({...farmer,familyLand:'yes'},'pm-kisan','en')),'matched');
 assert.equal(next(check({...student,age:12},'pm-kisan','en')),null);
});
test('skipped and unresolved conditions never turn into a positive check; optional missing stays pending',()=>{
 const r=check(student,'pm-vishwakarma','en');
 assert.equal(next(r,['pmvTrade']),null);assert.equal(status(r),'pending');
 assert.equal(status({status:'eligible',criterion_results:[{field:'x',status:'missing'}]}),'pending');
 assert.equal(status({status:'catalog_only',criterion_results:[]}),'catalog');
});
test('scheme-specific fields validate age/income and multilingual voice without an inferred answer',()=>{
 assert.equal(run("schemeCheckAnswer('age',{value:'19',checkValidity:()=>true})"),19);
 assert.equal(run("schemeCheckAnswer('age',{value:'120.5',checkValidity:()=>true})"),null);
 assert.equal(run("schemeCheckAnswer('income',{value:'-1',checkValidity:()=>true})"),null);
 assert.equal(run("schemeCheckAnswer('income',{value:'0',checkValidity:()=>true})"),0);
 for(const [lang,word] of [['en','yes'],['ta','ஆம்'],['hi','हाँ']]){
  assert.equal(run('schemeCheckParseVoice("pmvTrade",'+JSON.stringify(word)+',{options:[{value:"yes",textContent:"Yes"}]},'+JSON.stringify(lang)+')'),'yes');
 }
 assert.equal(run('schemeCheckParseVoice("pmvTrade","maybe",{options:[{value:"yes",textContent:"Yes"}]},"en")'),null);
});
test('local evidence isolates that scheme, never serializes personal answers',()=>{
 const rows=run('RecommendationRetrieval.retrieve('+JSON.stringify({...student,name:'SECRET_NAME',pmvTrade:'yes'})+',{["pm-vishwakarma"]:VERIFIED_SCHEMES["pm-vishwakarma"]},JANMITRA_OFFICIAL_EVIDENCE)[0].retrieval.passages');
 assert.ok(rows.length>0);assert.ok(rows.every(x=>x.scheme==='pm-vishwakarma'));assert.ok(!JSON.stringify(rows).includes('SECRET_NAME'));
});

test('exactly 18 official trade categories, all localized; none and not sure never become a positive match',()=>{
 const trades=run('SCHEME_CHECK_TRADES');
 assert.equal(trades.length,18);assert.equal(new Set(trades.map(t=>t[0])).size,18);
 assert.ok(trades.every(t=>t.length===4&&t.slice(1).every(v=>v.trim().length)));
 assert.deepEqual(JSON.parse(JSON.stringify(run('schemeCheckChoice("trade","tailor")'))),{trade:'tailor'});
 assert.equal(run('schemeCheckChoice("trade","none").value'),'no');
 assert.equal(run('schemeCheckChoice("trade","unsure").skip'),true);
 assert.equal(run('schemeCheckChoice("trade","software engineer")'),null);
 assert.equal(run('schemeCheckVoiceChoice("trade","yes",{options:[]},"en")'),null);
 assert.equal(run('schemeCheckVoiceChoice("trade","தச்சர்",{options:[]},"ta")'),'carpenter');
 assert.equal(run('schemeCheckVoiceChoice("trade","दर्जी",{options:[]},"hi")'),'tailor');
});
test('positive family question and multiple credit options preserve original engine meanings',()=>{
 assert.equal(run('schemeCheckChoice("family","none").value'),'yes');
 assert.equal(run('schemeCheckChoice("family","any").value'),'no');
 assert.equal(run('schemeCheckVoiceChoice("family","ஆம்",{options:[]},"ta")'),'any');
 assert.equal(run('schemeCheckVoiceChoice("family","नहीं",{options:[]},"hi")'),'none');
 assert.equal(run('schemeCheckChoice("loan","none").value'),'yes');
 assert.equal(run('schemeCheckChoice("loan","repaid").value'),'yes');
 assert.equal(run('schemeCheckChoice("loan","blocked").value'),'no');
 assert.equal(run('schemeCheckChoice("loan","unsure").skip'),true);
 for(const phrase of ['yes','no','हाँ','नहीं','ஆம்','இல்லை'])assert.equal(run('schemeCheckVoiceChoice("loan",'+JSON.stringify(phrase)+',{options:[]},"en")'),null);
 assert.equal(run('schemeCheckVoiceChoice("loan","no similar loan",{options:[]},"en")'),'none');
});
test('summary uses the actual raw statuses, never a score, for supported schemes and locales',()=>{
 for(const lang of ['en','ta','hi']){
   for(const scheme of run('Object.values(VERIFIED_SCHEMES).filter(s=>!s.browseOnly&&!s.discoveryOnly)')){
    const r=check(student,scheme.id,lang);
    const summary=run('schemeCheckCompactSummary('+JSON.stringify(r)+','+JSON.stringify(lang)+')');
    assert.ok(summary.every(row=>r.criterion_results.some(x=>x.status===row.status&&x.field===row.field)));
    assert.ok(summary.every(row=>typeof row.name==='string'&&row.name&&row.text));
    assert.ok(!summary.some(x=>Object.hasOwn(x,'percentage')));
   }
 }
 const r=check({...student,pmvTrade:'yes',pmvFamilyClear:'yes',pmvLoanClear:'yes'},'pm-vishwakarma','en');
 const summary=run('schemeCheckCompactSummary('+JSON.stringify(r)+',"en")');
 assert.ok(summary.some(x=>x.status==='matched'&&x.field==='pmvTrade'));
 assert.ok(summary.some(x=>x.status==='official_check'));
 const unknown=check(student,'pm-vishwakarma','en');
 assert.ok(run('schemeCheckCompactSummary('+JSON.stringify(unknown)+',"en")').some(x=>x.field==='pmvTrade'&&x.status==='missing'));
});

test('fully repaid prior MUDRA/SVANidhi and recent PMEGP map differently under unchanged rules',()=>{
 const base={...student,pmvTrade:'yes',pmvFamilyClear:'yes'};
 for(const lang of ['en','ta','hi']){
   const repaid=run('schemeCheckChoice("loan","repaid").value');
   const recentOther=run('schemeCheckChoice("loan","blocked").value');
   assert.equal(check({...base,pmvLoanClear:repaid},'pm-vishwakarma',lang).status,'verify_official');
   assert.equal(check({...base,pmvLoanClear:recentOther},'pm-vishwakarma',lang).status,'not_eligible');
 }
});
