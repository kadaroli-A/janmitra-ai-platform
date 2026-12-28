const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const ctx=vm.createContext({window:{},document:{addEventListener(){},getElementById(id){return id==='voice-status-css'?{}:null}},URL,console,setTimeout,clearTimeout});
for(const name of ['config','scheme-expansion','schemes','eligibility','scheme-guides','i18n','scheme-images','tamil-prompts','evidence-index','recommendation-retrieval','citizen-tools','app']){
 vm.runInContext(fs.readFileSync('frontend/'+name+'.js','utf8'),ctx);
}
const read=x=>vm.runInContext(x,ctx);
test('retrieval orders exact role and state before unrelated records without dropping any',()=>{
 const result=read('RecommendationRetrieval.retrieve({state:"Tamil Nadu",occupation:"daily-wage-worker",name:"DO NOT RETRIEVE"},VERIFIED_SCHEMES,JANMITRA_OFFICIAL_EVIDENCE)');
 assert.equal(result.length,146);
 assert.equal(new Set(result.map(x=>x.id)).size,146);
 assert.equal(result[0].retrieval.roleMatch,true);
 assert.equal(result[0].retrieval.stateMatch,true);
 assert.equal(result.find(x=>x.id==='pm-kisan').retrieval.roleConflict,true);
 assert.ok(!JSON.stringify(result).includes('DO NOT RETRIEVE'));
});
test('retrieval never changes rule eligibility or removes screenable records across languages, states and roles',()=>{
 const roles=['farmer','student','unemployed','self-employed','business','entrepreneur','private-employee','government-employee','daily-wage-worker','housewife','retired','other'];
 for(const occupation of roles) for(const state of ['Tamil Nadu','Kerala','Karnataka']) for(const lang of ['en','ta','hi']){
  const p={occupation,state,age:occupation==='retired'?65:29,gender:'female',annualFamilyIncome:120000,boardMembership:'yes',boardSpectacles:'yes',hasBankAccount:'no',insuranceAccount:'yes'};
  const r=read('evaluateDemoSchemes('+JSON.stringify(p)+','+JSON.stringify(lang)+')');
  const expected=read('Object.entries(VERIFIED_SCHEMES).filter(([,s])=>!s.browseOnly).map(([id,s])=>({id,result:checkEligibility('+JSON.stringify(p)+',s,'+JSON.stringify(lang)+')}))');
  const flatten=[...r.eligible,...r.notEligible,...r.needsInfo,...r.verifyOfficial];
  assert.equal(r.catalogCount,146);assert.equal(flatten.length,expected.length);
  assert.equal(r.evaluatedCount,expected.length);
  const a=new Map(flatten.map(x=>[x.id,x.result]));
  for(const e of expected) assert.equal(JSON.stringify(a.get(e.id)),JSON.stringify(e.result),occupation+' '+state+' '+e.id);
 }
});
test('indexed evidence is scheme-scoped, localized and selected by checked topics; fallback is explicit',()=>{
 for(const lang of ['en','ta','hi']){
  const rows=read('(()=>{const c=RecommendationRetrieval.retrieve({state:"Tamil Nadu",occupation:"farmer"},VERIFIED_SCHEMES,JANMITRA_OFFICIAL_EVIDENCE).find(x=>x.id==="pm-kisan");return RecommendationRetrieval.evidenceFor(c.retrieval,{criterion_results:[{field:"familyLand"}]},'+JSON.stringify(lang)+')})()');
  assert.ok(rows.length>0);assert.ok(rows.every(x=>x.id.startsWith('kisan-')&&x.url.includes('pmkisan.gov.in')&&x.summary&&x.checked==='2026-12-28'));
 }
 assert.equal(read('RecommendationRetrieval.evidenceFor({passages:[]},{},"en").length'),0);
 const bad=read('RecommendationRetrieval.retrieve({state:"Tamil Nadu",occupation:"farmer"},VERIFIED_SCHEMES,[{scheme:"pm-kisan",topics:["eligibility"],summary:{en:"untrusted"},url:"javascript:alert(1)"}]).find(x=>x.id==="pm-kisan").retrieval.passages.length');
 assert.equal(bad,0);
});
test('TWEES evidence and scheme-specific official document list are distinct',()=>{
 const guide=read('SCHEME_GUIDES["tn-twees"]');
 assert.equal(guide.documentEvidence,'published');
 assert.match(guide.documentsSourceUrl,/twees_faqs\.pdf/);
 assert.equal(guide.documents.en.length,10);
 assert.ok(guide.documents.en.some(d=>d.includes('optional')));
 assert.ok(guide.documents.en.some(d=>d.includes('only special-category')));
 const chunks=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==="tn-twees")');
 assert.equal(chunks.length,6);
 assert.ok(chunks.every(c=>c.summary.en&&c.summary.ta&&c.summary.hi));
});
