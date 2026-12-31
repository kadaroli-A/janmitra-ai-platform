const {test}=require('node:test'),assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const ctx=vm.createContext({window:{},document:{addEventListener(){},getElementById(id){return id==='voice-status-css'?{}:null}},URL,console,setTimeout,clearTimeout});
for(const name of ['config','scheme-expansion','schemes','eligibility','scheme-guides','i18n','scheme-images','tamil-prompts','evidence-index','recommendation-retrieval','citizen-tools','app']){
 vm.runInContext(fs.readFileSync('frontend/'+name+'.js','utf8'),ctx);
}
const read=x=>vm.runInContext(x,ctx);
test('retrieval orders exact role and state before unrelated records without dropping any',()=>{
 const result=read('RecommendationRetrieval.retrieve({state:"Tamil Nadu",occupation:"daily-wage-worker",name:"DO NOT RETRIEVE"},VERIFIED_SCHEMES,JANMITRA_OFFICIAL_EVIDENCE)');
 assert.equal(result.length,174);
 assert.equal(new Set(result.map(x=>x.id)).size,174);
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
  const expected=read('Object.entries(VERIFIED_SCHEMES).filter(([,s])=>!s.browseOnly&&!s.discoveryOnly).map(([id,s])=>({id,result:checkEligibility('+JSON.stringify(p)+',s,'+JSON.stringify(lang)+')}))');
  const flatten=[...r.eligible,...r.notEligible,...r.needsInfo,...r.verifyOfficial];
  assert.equal(r.catalogCount,174);assert.equal(flatten.length,expected.length);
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
test('Dec29 scheme-specific document sources and topics are scoped independently',()=>{
 const ids=['tn-ignoaps','tn-destitute-widow-pension','tn-deserted-women-pension','tn-unmarried-women-pension','tn-disability-pension','tn-fisher-savings','tn-fisherwomen-savings','tn-fishing-ban-relief','tn-fishing-lean-relief','tn-postmatric-adw','tn-adw-welfare-hostels','tn-adw-overseas-scholarship'];
 for(const id of ids){
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.equal(g.documentEvidence,'published');assert.equal(g.documentsChecked,'2026-12-29');assert.ok(g.documentsSourceSection);assert.ok(g.documentsSourceUrl);
  for(const lang of ['en','ta','hi'])assert.ok(g.documents[lang].length>=5);
  const chunks=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+'&&x.topics.includes("documents"))');
  assert.ok(chunks.length>0,id);assert.ok(chunks.some(x=>x.url===g.documentsSourceUrl),id);
 }
 const docs=id=>read('SCHEME_GUIDES['+JSON.stringify(id)+'].documents.en').join(' ');
 assert.match(docs('tn-destitute-widow-pension'),/death certificate/i);
 assert.doesNotMatch(docs('tn-deserted-women-pension'),/death certificate/i);
 assert.match(docs('tn-deserted-women-pension'),/Court order/i);
 assert.match(docs('tn-disability-pension'),/disability identity card/i);
 assert.doesNotMatch(docs('tn-ignoaps'),/disability identity card/i);
 assert.match(docs('tn-adw-overseas-scholarship'),/Passport/);
 assert.doesNotMatch(docs('tn-postmatric-adw'),/Passport/);
 assert.match(docs('tn-adw-welfare-hostels'),/EMIS or UMIS/);
 // Official fisheries table lists the same eight items separately by service.
 assert.equal(docs('tn-fisher-savings'),docs('tn-fishing-lean-relief'));
 assert.notEqual(read('SCHEME_GUIDES["tn-fisher-savings"].documentsSourceSection'),read('SCHEME_GUIDES["tn-fishing-lean-relief"].documentsSourceSection'));
 assert.match(read('documentEvidenceText(SCHEME_GUIDES["tn-fisher-savings"],"en")'),/10 Apr 2023/);
});

test('new official PMUY, Maandhan and MUDRA evidence keeps scheme-specific conditions and docs',()=>{
 const ids=['ujjwala','pm-kisan-maandhan','mudra'];
 for(const id of ids){
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.ok(g.documentsSourceUrl);assert.equal(g.documentsChecked,id==='mudra'?'2026-12-31':'2026-12-29');
  for(const lang of ['en','ta','hi'])assert.ok(g.documents[lang].length>=5);
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(r=>r.scheme==='+JSON.stringify(id)+')');
  assert.equal(rows.length,id==='mudra'?7:4);
  assert.ok(rows.every(r=>r.summary.en&&r.summary.ta&&r.summary.hi));
 }
 assert.match(read('SCHEME_GUIDES.ujjwala.documents.en.join(" ")'),/deprivation declaration/i);
 assert.doesNotMatch(read('SCHEME_GUIDES.ujjwala.documents.en.join(" ")'),/BPL certificate/i);
 assert.match(read('SCHEME_GUIDES.mudra.documents.en.join(" ")'),/Tarun repayment/i);
 assert.equal(read('SCHEME_GUIDES.mudra.documentEvidence'),'published');
 assert.match(read('VERIFIED_SCHEMES.mudra.description.en'),/20 lakh only/);
 const result=read('checkEligibility({age:30,gender:"female",occupation:"homemaker",bpl:false},VERIFIED_SCHEMES.ujjwala,"en")');
 assert.equal(result.eligible,false);
 assert.equal(result.status,'verify_official');
 assert.ok(result.unchecked_fields.includes('household'));
});

test('health and unemployment evidence separate different routes and document certainty',()=>{
 for(const id of ['tn-cmchis','tn-unemployment-assistance','tn-disability-unemployment-assistance','employees-state-insurance']){
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.equal(g.documentsChecked,id==='employees-state-insurance'?'2026-12-31':id.includes('unemployment')?'2026-12-30':'2026-12-29');
  assert.ok(g.documentsSourceUrl);
  for(const lang of ['en','ta','hi']) assert.ok(g.documents[lang].length>=3);
  assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.filter(r=>r.scheme==='+JSON.stringify(id)+').length')>=3);
 }
 const ua=read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="tn-ua-rules").summary.en');
 const dua=read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="tn-dua-rules").summary.en');
 assert.match(ua,/Professional degree holders/);
 assert.match(dua,/no upper age or parental income limit/);
 assert.equal(read('SCHEME_GUIDES["tn-unemployment-assistance"].documentEvidence'),'published');
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="cmchis-conflict").summary.en'),/₹72,000.*₹1,20,000/);
 assert.equal(read('SCHEME_GUIDES["tn-cmchis"].documentEvidence'),'published');
 assert.match(read('SCHEME_GUIDES["employees-state-insurance"].documents.en.join(" ")'),/voluntary/i);
});

test('three new rural schemes have separate official documents and complete localised evidence',()=>{
 for(const id of ['ddu-gky','rseti','day-nrlm-shg']){
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.equal(g.documentEvidence,id==='ddu-gky'?'published':'partial');
  assert.equal(g.documentsChecked,id==='ddu-gky'?'2026-12-31':id==='day-nrlm-shg'?'2026-12-29':'2026-12-30');
  for(const lang of ['en','ta','hi']) assert.ok(g.documents[lang].length>=5);
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(r=>r.scheme==='+JSON.stringify(id)+')');
  assert.equal(rows.length,id==='ddu-gky'?8:5);assert.ok(rows.every(r=>r.summary.en&&r.summary.ta&&r.summary.hi));
 }
 assert.match(read('SCHEME_GUIDES["day-nrlm-shg"].documents.en.join(" ")'),/group resolution/);
 assert.match(read('SCHEME_GUIDES["ddu-gky"].documents.en.join(" ")'),/guardian consent/);
 assert.doesNotMatch(read('SCHEME_GUIDES.rseti.documents.en.join(" ")'),/guardian consent/);
 assert.equal(read('parseFollowUpAnswer("residence","நகரம்",null)'),'urban');
});

test('student assistance evidence distinguishes source-specific proof and verification dates',()=>{
  for(const id of ['tamil-pudhalvan','pudhumai-penn']){
    const guide=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
    assert.equal(guide.documentEvidence,'published');
    assert.equal(guide.documentsChecked,'2026-12-31');
    assert.match(guide.documentsSourceUrl,/tndalu\.ac\.in/);
    assert.match(guide.documents.en.join(' '),/EMIS number/);
    assert.match(guide.documents.en.join(' '),/deadline is over/);
    for(const lang of ['en','ta','hi']) assert.ok(guide.documents[lang].some(v=>v.includes('MICR')));
  }
  assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="tp-aadhaar-order").summary.en'),/slip\/request copy or/);
  assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="pp-aadhaar-order").summary.en'),/slip\/request copy or/);
  assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="pp-rule").summary.en'),/irrespective of economic status/);
  assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="tp-apply").summary.en'),/not application deadlines/);
  assert.match(read('SCHEME_GUIDES["thozhi-hostel"].documents.en.join(" ")'),/Original ID/);
  assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="bc-hostel-rules").summary.en'),/girls are exempt/);
});
test('Annan Seer uses source-backed checks, not inferred marriage eligibility',()=>{
  const scheme=read('VERIFIED_SCHEMES["tn-annan-seer"]');
  assert.equal(scheme.browseOnly,false);
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(r=>r.scheme==="tn-annan-seer")');
  assert.equal(rows.length,6);
  assert.match(rows.find(r=>r.id==='annan-window').summary.en,/5 October 2026–15 January 2027/);
  assert.match(rows.find(r=>r.id==='annan-window').summary.en,/60 days/);
  assert.match(rows.find(r=>r.id==='annan-benefit').summary.en,/not cash/);
  assert.match(read('SCHEME_GUIDES["tn-annan-seer"].documents.en.join(" ")'),/Marriage invitation/);
  assert.equal(read('checkEligibility({age:25,gender:"female",state:"Tamil Nadu",annualFamilyIncome:50000},VERIFIED_SCHEMES["tn-annan-seer"],"en").status'),'need_more_info');
});

test('Kerala employment schemes distinguish individual, group, vulnerable and senior routes',()=>{
 const ids=['kl-kesru','kl-job-club','kl-saranya','kl-kaivalya','kl-navajeevan'];
 for(const id of ids){
  const s=read('VERIFIED_SCHEMES['+JSON.stringify(id)+']');
  assert.equal(s.criteria.state,'kerala');
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.equal(g.documentEvidence,'partial');
  assert.equal(g.documentsChecked,'2026-12-31');
  for(const lang of ['en','ta','hi'])assert.ok(g.documents[lang].length>=3);
  assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.filter(r=>r.scheme==='+JSON.stringify(id)+').length')>=5);
 }
 assert.match(read('SCHEME_GUIDES["kl-job-club"].documents.en.join(" ")'),/partnership agreement/);
 assert.doesNotMatch(read('SCHEME_GUIDES["kl-kesru"].documents.en.join(" ")'),/partnership/);
 assert.match(read('SCHEME_GUIDES["kl-kasp"].documents.en.join(" ")'),/alternative accepted government/);
 assert.equal(read('VERIFIED_SCHEMES["kl-saranya"].browseOnly'),false);
 assert.equal(read('VERIFIED_SCHEMES["kl-kaivalya"].browseOnly'),false);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="kl-kaivalya-age-conflict").summary.en'),/21–55.*21–60/);
});

test('Karnataka guidance distinguishes unemployment, ration and enterprise routes',()=>{
 const ids=['ka-yuva-nidhi','ka-anna-bhagya','ka-udyogini','ka-shakti'];
 for(const id of ids){
   const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
   assert.equal(g.documentsChecked,id==="ka-yuva-nidhi"?"2026-12-31":id==="ka-udyogini"?"2026-12-30":"2026-12-29");
   assert.ok(g.documentsSourceUrl.startsWith('https://'));
   for(const lang of ['en','ta','hi'])assert.ok(g.documents[lang].length);
   assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.filter(r=>r.scheme==='+JSON.stringify(id)+').length')>=2);
 }
 assert.match(read('SCHEME_GUIDES["ka-yuva-nidhi"].documents.en.join(" ")'),/Degree or diploma/);
 assert.match(read('SCHEME_GUIDES["ka-anna-bhagya"].documents.en.join(" ")'),/For a new ration card only/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="ka-ud-conflict").summary.en'),/18–55.*18–45/);
 assert.match(read('SCHEME_GUIDES["ka-shakti"].documents.en.join(" ")'),/DigiLocker/);
});

test('Kerala pension documents preserve each category-specific requirement',()=>{
 const ids=['kl-old-age-pension','kl-widow-pension','kl-disability-pension','kl-unmarried-women-pension','kl-agricultural-labour-pension'];
 for(const id of ids){
   const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
   assert.equal(g.documentsChecked,id==='kl-widow-pension'?'2026-12-30':'2026-12-29');
   for(const lang of ['en','ta','hi'])assert.ok(g.documents[lang].length>=5);
   assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.filter(r=>r.scheme==='+JSON.stringify(id)+').length')>=4);
 }
 assert.match(read('SCHEME_GUIDES["kl-widow-pension"].documents.en.join(" ")'),/death certificate/);
 assert.match(read('SCHEME_GUIDES["kl-disability-pension"].documents.en.join(" ")'),/Form V, VI or VII/);
 assert.match(read('SCHEME_GUIDES["kl-unmarried-women-pension"].documents.en.join(" ")'),/unmarried-status/);
 assert.match(read('SCHEME_GUIDES["kl-agricultural-labour-pension"].documents.en.join(" ")'),/relieving certificate/);
 assert.doesNotMatch(read('SCHEME_GUIDES["kl-old-age-pension"].documents.en.join(" ")'),/death certificate|relieving certificate/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="kl-widow-residence-conflict").summary.en'),/three years.*two/);
 assert.match(read('SCHEME_GUIDES["atal-pension"].documents.en.join(" ")'),/nominee/);
});

test('housing, banking, skill training and PM-JAY retrieve distinct verified facts and documents in all languages',()=>{
 const ids=['pmay','pmjdy','pmkvy','ayushman-bharat'];
 for(const id of ids){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  assert.ok(rows.length>=3);
  for(const lang of ['en','ta','hi']) assert.ok(rows.every(r=>r.summary[lang]&&r.checked=== (['jdy-official-account-form','pmjay-bis-family-proof','pmkvy-ncs-role-document-list'].includes(r.id)?'2026-12-31':['jdy-bob-ovd','jdy-small-account','pmkvy-sidh-batch-workflow','pmkvy-sidh-ekyc'].includes(r.id)?'2026-12-30':'2026-12-29')));
 }
 const housing=read('SCHEME_GUIDES.pmay');
 assert.match(housing.documents.en.join(' '),/only for BLC/);
 assert.match(read('SCHEME_GUIDES.pmjdy.documents.en.join(" ")'),/PAN or Form 60/);
 assert.match(read('SCHEME_GUIDES["ayushman-bharat"].documents.en.join(" ")'),/alternate/);
 assert.match(read('SCHEME_GUIDES["ayushman-bharat"].variants.seniorPmjay.documents.en.join(" ")'),/only enrollment document/);
 assert.equal(read('SCHEME_GUIDES["ayushman-bharat"].variants.seniorPmjay.documentEvidence'),'published');
 assert.equal(read('checkEligibility({age:55},VERIFIED_SCHEMES.pmkvy,"en").status'),'verify_official');
 assert.equal(read('checkEligibility({age:60},VERIFIED_SCHEMES.pmkvy,"en").status'),'not_eligible');
});

test('current livestock Gazette and rural employment rules remain distinct and cautious',()=>{
 const docs=id=>read('SCHEME_GUIDES['+JSON.stringify(id)+'].documents.en.join(" ")');
 assert.match(docs('vetri-magalir-goats'),/goat scheme conditions/);
 assert.match(docs('tn-free-milch-cow'),/2\.5 acres/);
 assert.match(docs('tn-free-milch-cow'),/no household milch animal/);
 assert.match(docs('vb-g-ram-g'),/old card|job card/i);
 for(const id of ['vetri-magalir-goats','tn-free-milch-cow','vb-g-ram-g']){
  const passages=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  assert.equal(passages.length,id==='vb-g-ram-g'?6:id==='vetri-magalir-goats'?9:8);
  assert.ok(passages.every(x=>(x.checked==='2026-12-29'||(['vetri-goat-thoothukudi-window','vetri-goat-district-eligibility-precise','milch-cow-kallakurichi-current-criteria'].includes(x.id)&&x.checked==='2026-12-30'))&&x.summary.en&&x.summary.ta&&x.summary.hi));
 }
 const cow={age:42,state:'Tamil Nadu',gender:'female',occupation:'housewife',residence:'rural',annualFamilyIncome:240000};
 const check=(id,p)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
 assert.equal(check('tn-free-milch-cow',cow).status,'need_more_info');
 assert.equal(check('tn-free-milch-cow',cow).profile_match,false);
 assert.equal(check('tn-free-milch-cow',{...cow,annualFamilyIncome:250001}).status,'not_eligible');
 assert.equal(check('tn-free-milch-cow',{...cow,residence:'urban'}).status,'not_eligible');
 assert.equal(check('vetri-magalir-goats',cow).status,'need_more_info');
 assert.equal(check('vb-g-ram-g',{age:40,residence:'rural',annualFamilyIncome:999999,occupation:'daily-wage-worker'}).status,'verify_official');
 assert.equal(check('vb-g-ram-g',{age:17,residence:'rural'}).status,'not_eligible');
 assert.equal(check('vb-g-ram-g',{age:40,residence:'urban'}).status,'not_eligible');
 assert.equal(read('findSchemeByName("MGNREGA").id'),'vb-g-ram-g');
});

test('current rooftop intake pause and Tamil Nadu pump assistance are separated',()=>{
 const solar=read('VERIFIED_SCHEMES["pm-surya-ghar"]');
 assert.equal(solar.browseOnly,false);
 const a=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==="pm-surya-ghar")');
 assert.equal(a.length,8);
 assert.ok(a.some(x=>x.summary.en.includes('31 March 2027')&&x.summary.en.includes('not a promise')));
 assert.ok(a.some(x=>x.summary.en.includes('15 days')&&x.summary.en.includes('45 days')));
 assert.match(read('SCHEME_GUIDES["pm-surya-ghar"].documents.en.join(" ")'),/bank e-statement/);
 const pump=read('VERIFIED_SCHEMES["tn-solar-pumpset"]');
 assert.equal(pump.browseOnly,false);
 assert.equal(pump.criteria.state,'tamil_nadu');
 assert.equal(read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==="tn-solar-pumpset").length'),6);
 assert.match(pump.description.en,/60–80%/);
 assert.match(read('SCHEME_GUIDES["tn-solar-pumpset"].documents.en.join(" ")'),/water source/);
 assert.match(read('SCHEME_GUIDES["tn-solar-pumpset"].apply.en.join(" ")'),/503/);
 assert.match(read('findSchemeByName("pm kusum tamil nadu").id'),/tn-solar-pumpset/);
});

test('Odisha, Bengal and Assam women programmes have distinct cited rules and documents',()=>{
 const ids=['od-subhadra','wb-kanyashree','assam-orunodoi'];
 for(const id of ids){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  assert.equal(rows.length,id==='assam-orunodoi'?8:6);
  for(const r of rows) assert.ok(r.summary.en&&r.summary.ta&&r.summary.hi&&(r.checked==='2026-12-29'||r.id==='oru-2026-active-guidance'&&r.checked==='2026-12-30'||r.id==='orunodoi-dhemaji-income-doc'&&r.checked==='2026-12-31'));
 }
 assert.match(read('SCHEME_GUIDES["od-subhadra"].documents.en.join(" ")'),/Single-holder/);
 assert.match(read('SCHEME_GUIDES["wb-kanyashree"].documents.en.join(" ")'),/guardian voter ID/);
 assert.match(read('SCHEME_GUIDES["assam-orunodoi"].documents.en.join(" ")'),/NFSA Aadhaar-seeded ration card/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="kanyashree-income-conflict").summary.en'),/do not reject solely on income/);
 assert.equal(read('checkEligibility({age:25,state:"Assam",gender:"female"},VERIFIED_SCHEMES["assam-orunodoi"],"en").status'),'need_more_info');
 assert.equal(read('checkEligibility({age:15,state:"West Bengal",gender:"female",occupation:"student"},VERIFIED_SCHEMES["wb-kanyashree"],"en").status'),'verify_official');
});

test('seven student, employment, maternity and pension routes get official detailed evidence',()=>{
 const ids=['vetri-laptop','pm-viksit-bharat-rozgar','national-apprenticeship-nats','pm-matru-vandana','tn-ignwps','tn-igndaps','tn-uzhavar-old-age-pension'];
 for(const id of ids) {
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  assert.ok(rows.length>=3);
  for(const row of rows) assert.ok(row.summary.en&&row.summary.ta&&row.summary.hi&&(row.checked==='2026-12-29'||((row.id.endsWith('-district-checklist-2026-review')||row.id.startsWith('nats-enrollment-'))&&row.checked==='2026-12-30')));
 }
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="vetri-laptop-docs").summary.en'),/No student document checklist/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="vetri-laptop-rollout").summary.en'),/Institution-led distribution.*No individual application deadline/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="pmvbry-employer").summary.en'),/not extra employee cash/);
 assert.match(read('SCHEME_GUIDES["national-apprenticeship-nats"].documents.en.join(" ")'),/APAAR ID/);
 assert.match(read('SCHEME_GUIDES["pm-matru-vandana"].documents.en.join(" ")'),/husband Aadhaar not mandatory/);
 assert.match(read('SCHEME_GUIDES["tn-uzhavar-old-age-pension"].documents.en.join(" ")'),/CMUPT membership card/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="tn-igndaps-eligibility").summary.en'),/80%/);
});

test('eight business, artisan, SHG and agricultural programmes have separate official evidence and preserve conflicts',()=>{
 const ids=['tn-needs','tn-aabcs','tn-kalaignar-kaivinai','tn-tabcedco-individual','tn-tabcedco-group','tn-tabcedco-milch','tn-vetri-thozhil-munaivor','tn-mannin-magal'];
 for(const id of ids){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  assert.ok(rows.length>=4,id);
  assert.ok(rows.every(x=>['2026-12-29','2026-12-30'].includes(x.checked)&&x.summary.en&&x.summary.ta&&x.summary.hi));
 }
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="needs-source-conflict").summary.en'),/revised limits/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="aabcs-caps").summary.en'),/₹1.5 crore.*confirm/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="tab-gls-caps").summary.en'),/₹15 lakh.*₹25 lakh/);
 assert.match(read('SCHEME_GUIDES["tn-tabcedco-milch"].documents.en.join(" ")'),/Milk society membership/);
 assert.match(read('SCHEME_GUIDES["tn-mannin-magal"].documents.en.join(" ")'),/preceding five years/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="mannin-eligibility").summary.en'),/male heir/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="mannin-subsidy").summary.en'),/lower of market and government guideline value/);
 assert.equal(read('VERIFIED_SCHEMES["tn-mannin-magal"].browseOnly'),false);
 assert.equal(read('VERIFIED_SCHEMES["tn-mannin-magal"].criteria.gender'),undefined);
});

test('all evidence topics are canonical and benefit-only facts are retrievable',()=>{
 const canonical=['age','eligibility','income','fee','status','benefit','documents','apply'];
 const topics=read('JANMITRA_OFFICIAL_EVIDENCE.flatMap(r=>r.topics)');
 assert.ok(topics.every(t=>canonical.includes(t)));
 for(const id of ['needs-project','aabcs-caps','kkt-loan','tab-ils-loan','mannin-subsidy']){
  const row=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==='+JSON.stringify(id)+')');
  assert.ok(row.topics.includes('benefit'),id);
  assert.equal(read('RecommendationRetrieval.evidenceFor({passages:[JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==='+JSON.stringify(id)+')]},{},"en").length'),1,id);
 }
});

test('ADW scholarships retain distinct documents, current law notice and conservative eligibility',()=>{
 const ids=['tn-adw-higher-special','tn-adw-law-internship','tn-adw-skill-voucher','tn-adw-phd'];
 for (const id of ids) {
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  assert.ok(rows.length>=4,id);
  assert.ok(rows.every(x=>['2026-12-29','2026-12-30'].includes(x.checked)&&x.summary.en&&x.summary.ta&&x.summary.hi));
  assert.equal(read('VERIFIED_SCHEMES['+JSON.stringify(id)+'].browseOnly'),false,id);
 }
 assert.match(read('SCHEME_GUIDES["tn-adw-higher-special"].documents.en.join(" ")'),/hostel residence/);
 assert.match(read('SCHEME_GUIDES["tn-adw-law-internship"].documents.en.join(" ")'),/Internship joining/);
 assert.match(read('SCHEME_GUIDES["tn-adw-skill-voucher"].documents.en.join(" ")'),/Post-matric scholarship beneficiary/);
 assert.match(read('SCHEME_GUIDES["tn-adw-phd"].documents.en.join(" ")'),/Research guide recommendation/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="adw-law-judge").summary.en'),/30 selected/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="adw-law-conflict").summary.en'),/15 selected.*30 recent graduates/);
});

test('disability maintenance, caregiver, air-bed, education and reader guidance remains distinct and conservative',()=>{
 const ids=['tn-disability-maintenance','tn-high-support-caregiver','tn-air-bed-support','tn-disability-student-scholarship','tn-visual-reader-allowance'];
 for(const id of ids){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  assert.ok(rows.length>=4,id);
  assert.ok(rows.every(x=>['2026-12-29','2026-12-30'].includes(x.checked)&&x.summary.en&&x.summary.ta&&x.summary.hi));
  assert.equal(read('VERIFIED_SCHEMES['+JSON.stringify(id)+'].browseOnly'),!['tn-disability-maintenance','tn-visual-reader-allowance','tn-high-support-caregiver','tn-air-bed-support','tn-disability-student-scholarship'].includes(id));
 }
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="tn-disability-maintenance-conflict").summary.en'),/inclusive thresholds/);
 assert.match(read('SCHEME_GUIDES["tn-disability-maintenance"].documents.en.join(" ")'),/joint bank passbook/);
 assert.match(read('SCHEME_GUIDES["tn-high-support-caregiver"].documents.en.join(" ")'),/assessment board recommendation/);
 assert.match(read('SCHEME_GUIDES["tn-air-bed-support"].documents.en.join(" ")'),/Board membership/);
 assert.match(read('SCHEME_GUIDES["tn-disability-student-scholarship"].apply.en.join(" ")'),/31 Jan 2027.*other districts/);
 assert.match(read('SCHEME_GUIDES["tn-visual-reader-allowance"].documents.en.join(" ")'),/person who reads lessons/);
 assert.match(read('SCHEME_GUIDES["tn-visual-reader-allowance"].apply.en.join(" ")'),/separate deadline/);
 assert.doesNotMatch(read('SCHEME_GUIDES["tn-visual-reader-allowance"].apply.en.join(" ")'),/e-Sevai/);
});

test('farmer, funeral, livelihood-tool and accident evidence keeps forms, documents and conditions separate',()=>{
 const ids=['tn-uzhavar-incapacity','tn-uzhavar-dependent-education','tn-adw-funeral','tn-adw-occupational-tools','tn-uwwb-accident'];
 for(const id of ids){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  assert.ok(rows.length>=5,id);
  assert.ok(rows.every(x=>(x.checked==='2026-12-29'||(x.id==='adw-funeral-docs'&&x.checked==='2026-12-31')||((x.id==='uwwb-accident-route-distinction'||x.id==='tn-uzhavar-dependent-education-district-checklist-2026-review'||['adw-tools-eligibility','adw-tools-docs','adw-tools-screen','adw-tools-tenkasi-2020-variation','adw-funeral-docs','adw-funeral-go105-2020'].includes(x.id))&&x.checked==='2026-12-30'))&&x.summary.en&&x.summary.ta&&x.summary.hi));
  assert.equal(read('VERIFIED_SCHEMES['+JSON.stringify(id)+'].browseOnly'),!['tn-uzhavar-incapacity','tn-uzhavar-dependent-education','tn-adw-funeral','tn-adw-occupational-tools','tn-uwwb-accident'].includes(id));
 }
 assert.match(read('SCHEME_GUIDES["tn-uzhavar-incapacity"].documents.en.join(" ")'),/Government Medical Officer/);
 assert.match(read('SCHEME_GUIDES["tn-uzhavar-dependent-education"].apply.en.join(" ")'),/six months/);
 assert.equal(read('SCHEME_GUIDES["tn-adw-funeral"].documentEvidence'),'published');
 const funeralGuide=read('SCHEME_GUIDES["tn-adw-funeral"]');
 assert.match(funeralGuide.sourceUrl,/doc_1794837864_6afb0d681d6ab\.pdf#page=2$/);
 assert.match(funeralGuide.documents.en.join(' '),/Death certificate.*Community certificate.*Annual family income certificate.*Aadhaar and bank passbook/i);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="adw-funeral-go105-2020").summary.en'),/₹2,500 to ₹5,000.*₹40,000 rural\/₹60,000 urban to ₹72,000/);
 assert.equal(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="adw-funeral-docs").preferredTopics[0]'),'documents');

 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="adw-tools-ironing").summary.en'),/25–60/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="adw-tools-sewing").summary.en'),/25–45/);
 const toolGuide=read('SCHEME_GUIDES["tn-adw-occupational-tools"]');
 assert.equal(toolGuide.documentEvidence,'partial');
 assert.match(toolGuide.documents.en.join(' '),/Community certificate.*Annual family income certificate.*Aadhaar/);
 assert.match(toolGuide.documents.en[0],/Sewing machine only/);
 assert.doesNotMatch(toolGuide.documents.en.join(' '),/certificate of not receiving/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="adw-tools-eligibility").summary.en'),/annual family income up to/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="adw-tools-tenkasi-2020-variation").summary.en'),/older district.*Puthirai Vannan.*rather than applying/);

 assert.match(read('SCHEME_GUIDES["tn-uwwb-accident"].documents.en.join(" ")'),/Death only:.*Disability only:/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="uwwb-accident-death-rates").summary.en'),/₹5 lakh.*₹2 lakh.*₹1.25 lakh/);
});

test('health service evidence distinguishes maternity cash, free care and clinical assessment',()=>{
 const ids=['tn-janani-suraksha','tn-jssk','tn-makkalai-thedi-maruthuvam','tn-padham-paadhukappom','tn-muthulakshmi-maternity'];
 for(const id of ids){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  assert.ok(rows.length>=4,id);
  assert.ok(rows.every(x=>(x.checked==='2026-12-29'||(x.id==='picme-registration-address-alternatives'&&x.checked==='2026-12-31')||(['tn-muthulakshmi-maternity-district-checklist-2026-review','mrm-bs-erode-migrant-route','jsy-tn-chennai-payment','jsy-tn-thanjavur-rch'].includes(x.id)&&x.checked==='2026-12-30'))&&x.summary.en&&x.summary.ta&&x.summary.hi));
  assert.ok(rows.some(x=>x.topics.includes('documents')));
  assert.equal(read('VERIFIED_SCHEMES['+JSON.stringify(id)+'].browseOnly'),!['tn-janani-suraksha','tn-jssk','tn-muthulakshmi-maternity'].includes(id));
 }
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="jsy-tn-institution").summary.en'),/₹700.*₹600/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="jssk-public-delivery").summary.en'),/not a cash grant/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="mtm-medication").summary.en'),/Age alone does not qualify/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="mrmbs-amount").summary.en'),/₹14,000.*₹2,000.*₹18,000/);
});

test('housing and marriage pathways distinguish titles, contacts, documents, deadlines and uncertainties',()=>{
 const ids=['tn-samathuva-vettu-manai','tn-iniya-illam','tn-dharmambal-remarriage','tn-maniammaiyar-widow-daughter','tn-therasa-orphan-marriage','tn-intercaste-marriage','tn-girl-child-protection'];
 for(const id of ids){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.ok(rows.length>=4,id);assert.equal(g.documentEvidence,'published');
  assert.ok(rows.some(x=>x.url===g.documentsSourceUrl&&x.topics.includes('documents')),id);
  assert.equal(read('VERIFIED_SCHEMES['+JSON.stringify(id)+'].browseOnly'),!['tn-samathuva-vettu-manai', 'tn-iniya-illam','tn-dharmambal-remarriage','tn-maniammaiyar-widow-daughter','tn-therasa-orphan-marriage','tn-intercaste-marriage'].includes(id),id);
  for(const lang of ['en','ta','hi'])assert.ok(g.documents[lang].length>=4);
 }
 assert.doesNotMatch(read('SCHEME_GUIDES["tn-samathuva-vettu-manai"].documents.en.join(" ")'),/e-Patta/);
 assert.match(read('SCHEME_GUIDES["tn-iniya-illam"].documents.en.join(" ")'),/E-patta/);
 assert.match(read('SCHEME_GUIDES["tn-dharmambal-remarriage"].apply.en.join(" ")'),/six months after/);
 assert.match(read('SCHEME_GUIDES["tn-maniammaiyar-widow-daughter"].apply.en.join(" ")'),/40 days before/);
 assert.match(read('SCHEME_GUIDES["tn-therasa-orphan-marriage"].documents.en.join(" ")'),/death certificates OR MLA/);
 assert.match(read('SCHEME_GUIDES["tn-intercaste-marriage"].apply.en.join(" ")'),/two years from marriage/);
 assert.match(read('SCHEME_GUIDES["tn-girl-child-protection"].documents.en.join(" ")'),/Sterilisation/);
});

test('education and transport retrieval distinguishes closed intake, fee receipts and exact pass requirements',()=>{
 const ids=['tn-bc-premier-institution','tn-tholkudi-fellowship','tn-free-bicycle','tn-rural-girls-incentive','tn-yasasvi-prematric-girls','tn-mtc-free-student-pass','tn-mtc-college-concession','tn-govt-polytechnic-waiver'];
 for(const id of ids){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.ok(rows.length>=4,id);assert.ok(rows.some(x=>x.url===g.documentsSourceUrl&&x.topics.includes('documents')),id);
  assert.equal(read('VERIFIED_SCHEMES['+JSON.stringify(id)+'].browseOnly'),!['tn-tholkudi-fellowship','tn-bc-premier-institution','tn-free-bicycle','tn-govt-polytechnic-waiver','tn-mtc-free-student-pass','tn-mtc-college-concession','tn-yasasvi-prematric-girls','tn-rural-girls-incentive'].includes(id),id);
 }
 assert.match(read('VERIFIED_SCHEMES["tn-bc-premier-institution"].description.en'),/30 Nov 2026 have passed.*15 Jan 2027/);
 assert.match(read('SCHEME_GUIDES["tn-bc-premier-institution"].documents.en.join(" ")'),/Fresh 2026–27.*1 April 2026/);
 assert.match(read('VERIFIED_SCHEMES["tn-rural-girls-incentive"].description.en'),/₹72,000 to ₹1 lakh/);
 assert.match(read('SCHEME_GUIDES["tn-mtc-free-student-pass"].documents.en.join(" ")'),/bus stops/);
 assert.match(read('VERIFIED_SCHEMES["tn-mtc-college-concession"].description.en'),/1st–13th/);
 assert.equal(read('SCHEME_GUIDES["tn-tholkudi-fellowship"].documentEvidence'),'partial');
});

test('career study circle has an authentic tutorial and optional identity fields remain optional',()=>{
 const id='tn-career-study-circle';
 const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
 assert.equal(rows.length,6);
 assert.match(read('SCHEME_GUIDES["tn-career-study-circle"].documents.en.join(" ")'),/Optional: Aadhaar, ration card and employment registration/);
 assert.equal(read('OFFICIAL_APPLICATION_VIDEOS["tn-career-study-circle"][0].id'),'OM-hMp2dzeA');
 assert.match(read('VERIFIED_SCHEMES["tn-iniya-illam"].description.en'),/must not have already benefited from another house-construction scheme/);
});

test('2026-27 farm, garden and emergency health passages preserve scheme-specific conditions',()=>{
 const ids=['tn-innuyir-kaappom-48','tn-vetri-illatharasi-home-garden','tn-micro-irrigation','tn-farm-mechanisation'];
 for(const id of ids){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.ok(rows.length>=5,id);assert.ok(rows.some(x=>x.url===g.documentsSourceUrl&&x.topics.includes('documents')),id);
  assert.equal(read('VERIFIED_SCHEMES['+JSON.stringify(id)+'].browseOnly'),['tn-innuyir-kaappom-48'].includes(id));
 }
 assert.match(read('SCHEME_GUIDES["tn-innuyir-kaappom-48"].documents.en.join(" ")'),/CMCHIS insurance card is expressly not required/);
 assert.match(read('VERIFIED_SCHEMES["tn-vetri-illatharasi-home-garden"].description.en'),/₹750 per kit at 50% subsidy/);
 assert.match(read('VERIFIED_SCHEMES["tn-micro-irrigation"].description.en'),/100%.*2 hectares.*75%.*5 hectares/);
 assert.match(read('VERIFIED_SCHEMES["tn-farm-mechanisation"].description.en'),/50%.*40%/);
});

test('tribal top-up is not a second award, historic laptop not active, women bus alias retained',()=>{
 const ids=['tn-st-prematric','tn-st-girls-incentive','tn-tribal-scholarship','tn-free-laptop','vidiyal-payanam'];
 for(const id of ids){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');assert.ok(rows.length>=4,id);
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');assert.ok(rows.some(x=>x.url===g.documentsSourceUrl&&x.topics.includes('documents')),id);
 }
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="tribal-special-pre").summary.en'),/₹750\/₹500/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="st-pre-base").summary.en'),/do not double count/);
 assert.equal(read('VERIFIED_SCHEMES["tn-free-laptop"].discoveryOnly'),true);
 assert.equal(read('findSchemeByName("magalir payanam").id'),'vidiyal-payanam');
 assert.match(read('SCHEME_GUIDES["tn-st-girls-incentive"].documents.en.join(" ")'),/School bonafide/);
});

test('remaining regional and central evidence uses distinct documents and updated official conditions',()=>{
 const ids=['tg-mahalaxmi-bus','py-disability-scholarship','py-disability-aid','py-old-age-pension','sukanya-samriddhi','scholarship-nsp','stand-up-india'];
 for(const id of ids){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.ok(rows.length>=2,id);
  assert.ok(rows.some(x=>x.url===g.documentsSourceUrl&&x.topics.includes('documents')),id);
  assert.ok(['en','ta','hi'].every(l=>rows.every(x=>x.summary[l])&&g.documents[l].length&&g.apply[l].length),id);
 }
 assert.match(read('SCHEME_GUIDES["py-disability-scholarship"].documents.en.join(" ")'),/marksheet/);
 assert.doesNotMatch(read('SCHEME_GUIDES["py-disability-aid"].documents.en.join(" ")'),/marksheet/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="py-oap-benefit").summary.en'),/₹2,500\/3,000\/4,000/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="supi-status").summary.en'),/31 March 2031/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="ssa-balance").summary.en'),/not a government cash grant/);
 assert.match(read('SCHEME_GUIDES["scholarship-nsp"].documents.en.join(" ")'),/no universal list/);
 assert.equal(read('SCHEME_GUIDES["scholarship-nsp"].documentEvidence'),'partial');
});

test('ninety-six newly screenable records require all stated facts, never treat unknown as matched',()=>{
 const rules=read('SCOPED_RULE_SCHEMES'),fields=read('SCOPED_RULE_FIELDS');
 assert.equal(Object.keys(rules).length,96);
 assert.equal(read('Object.values(VERIFIED_SCHEMES).filter(s=>!s.browseOnly&&!s.discoveryOnly).length'),165);
 for(const [id,expected] of Object.entries(rules)){
  const scheme=read('VERIFIED_SCHEMES['+JSON.stringify(id)+']');
  const sourceRows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  assert.ok(sourceRows.length,id);assert.ok(scheme.verify.includes('sourceRules'),id);
  const base={age:id==='kl-sthree-suraksha'?40:scheme.criteria.minAge||19,state:scheme.criteria.state==='karnataka'?'Karnataka':scheme.criteria.state==='kerala'?'Kerala':scheme.criteria.state==='puducherry'?'Puducherry':scheme.criteria.state==='gujarat'?'Gujarat':scheme.criteria.state==='meghalaya'?'Meghalaya':'Tamil Nadu',gender:'female',occupation:scheme.criteria.occupation?.[0]||'other',residence:scheme.criteria.residence||'rural',annualFamilyIncome:50000};
  for(const lang of ['en','ta','hi']){
   const assess=p=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
   const omitted=assess(base);assert.equal(omitted.status,'need_more_info',id);assert.equal(omitted.eligible,false,id);
   for(const field of Object.keys(expected)){
    assert.ok(omitted.missing_fields.includes(field),id+':'+field);
    if(fields[field])assert.ok(fields[field].label[lang]&&fields[field].q[lang],id);
    const neg=assess({...base,...expected,[field]:expected[field]==='yes'?'no':'yes'});
    assert.equal(neg.status,'not_eligible',id+':'+field);
    assert.ok(neg.criterion_results.some(r=>r.field===field&&r.status==='not_matched'),id+':'+field);
    const unknown=assess({...base,...expected,[field]:'unsure'});
    assert.equal(unknown.status,'need_more_info',id+':'+field);
   }
   const extra=id==='ka-anna-bhagya'?{scopeAnnaCard:'phh'}:id==='pm-surya-ghar'?{scopeSuryaConnection:'residential',scopeSuryaRoof:'yes',scopeSuryaPrior:'new'}:id==='tn-disability-pension'?{scopeDapsEmployment:'unemployed'}:id==='tn-adw-occupational-tools'?{scopeADWToolChoice:'ironing',scopeADWToolOther:'no',scopeADWToolRepeat:'yes'}:id==='tn-bc-welfare-hostels'?{scopeBCHostelRescued:'yes'}:id==='tn-aabcs'?{scopeAABCSRoute:'new',scopeAABCSActivity:'service'}:id==='tn-kalaignar-kaivinai'?{scopeKKTTrade:'tailoring'}:id==='national-apprenticeship-naps2'?{scopeNAPSRegAge:'18to35'}:id==='pm-matru-vandana'?{scopePMMVYAge:'ok',scopePMMVYCategory:'income',scopePMMVYRoute:'first'}:id==='tn-janani-suraksha'?{scopeJSYFacility:'govt'}:id==='tn-jssk'?{scopeJSSKRoute:'maternal'}:id==='tn-disability-student-scholarship'?{scopeStudentDisabilityCourse:'class1to9'}:id==='tn-mannin-magal'?{scopeManninApplicant:'woman'}:id==='tn-solar-pumpset'?{scopeSolarRoute:'safe'}:id==='gj-ganga-swarupa'?{scopeGangaIncome:'ruralYes'}:id==='kl-saranya'?{scopeSaranyaCategory:'widow'}:id==='vetri-magalir-goats'?{scopeGoatCategory:'widow',scopeGoatLand:'none',scopeLivestockPoultry:'under'}:id==='tn-free-milch-cow'?{scopeCowCategory:'woman',scopeLivestockPoultry:'under'}:id==='tn-uwwb-accident'?{scopeAccidentRoute:'ordinaryDeath',scopeAccidentOrdinaryLive:'yes',scopeBoardHeirNominee:'yes'}:['tn-maniammaiyar-widow-daughter','tn-therasa-orphan-marriage'].includes(id)?{scopeMarriagePreWindow:'early'}:id==='tn-intercaste-marriage'?{scopeIntercasteCategories:'scst'}:id==='tn-muthulakshmi-maternity'?{scopeMRMBSGroup:'bpl',scopeMRMBSBirthOrder:'first'}:id==='ga-laadli-laxmi'?{scopeGoaLaxmiRoute:'bornGoa',scopeGoa15Years:'yes',scopeGoaParentRoute:'yes',scopeGoaParentIncome:'yes'}:id==='rj-palanhar'?{scopePalanharAge:'two5',scopePalanharIncome:'below',scopePalanharAttendance:'yes'}:id==='tn-dharmambal-remarriage'?{scopeRemarriageBrideAge:'twentyPlus',scopeRemarriageGroomAge:'twentyone39',scopeRemarriageWindow:'within'}:id==='tn-disability-maintenance'?{scopeMaintGroup:'intellectual',scopeMaint40:'above',scopeMaintRevenue:'no'}:id==='national-apprenticeship-nats'?{scopeNATSQualification:'passed',scopeNATSWithin5:'yes',scopeNATSPrevious:'no',scopeNATSExperience:'no'}:id==='ch-old-age-pension'?{scopeChOldAgeResidence:'more',scopeChIncome150:'yes'}:id==='ap-deepam2'?{scopeDeepamKYC:'yes'}:id==='assam-orunodoi'?{scopeOruNomination:'pwd',scopeOruCard:'yes',scopeOruBankKYC:'yes',scopeOruPublicExclusion:'no',scopeOruProfessionExclusion:'no',scopeOruAssetExclusion:'no'}:id==='punjab-aashirwad'?{scopePunjabMarriageRoute:'listed',scopePunjabIncome:'below'}:id==='tn-vetri-illatharasi-home-garden'?{scopeGardenOwnContact:'yes',scopeGardenKit:'standard'}:id==='pm-fasal-bima'?{scopeCropProof:'yes'}:id==='kl-sthree-suraksha'?{scopeSSGovJob:'none'}:{};
   const yes=assess({...base,...expected,...extra});assert.equal(yes.status,'verify_official',id);assert.equal(yes.eligible,false,id);
   assert.equal(assess({...base,...expected,...extra,state:base.state==='Kerala'?'Tamil Nadu':'Kerala'}).status,(scheme.scopedServiceArea||!scheme.criteria.state)?'verify_official':'not_eligible',id);
  }
 }
 // Different income subjects do not become interchangeable; neither is gender nor age a substitute for class.
 assert.equal(read('checkEligibility({age:19,state:"Tamil Nadu",occupation:"student",annualFamilyIncome:10000,scopeADWCommunity:"yes",scopeADWHigherInstitution:"yes",scopePaidInstitutionHostel:"yes"},VERIFIED_SCHEMES["tn-adw-higher-special"],"en").status'),'need_more_info');
 assert.equal(read('checkEligibility({age:19,state:"Tamil Nadu",occupation:"student"},VERIFIED_SCHEMES["tn-free-bicycle"],"en").status'),'need_more_info');
});

test('DAPS asks income only for private or self employment; Tamil bus travel does not exclude transgender passengers or visitors',()=>{
 const assess=(id,profile,lang='en')=>read('checkEligibility('+JSON.stringify(profile)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
 const base={state:'Tamil Nadu',age:26,scopeDisability40:'yes'};
 for(const lang of ['en','ta','hi']){
  let r=assess('tn-disability-pension',base,lang);
  assert.equal(r.status,'need_more_info');assert.ok(r.missing_fields.includes('scopeDapsEmployment'));
  assert.equal(assess('tn-disability-pension',{...base,scopeDapsEmployment:'unemployed'},lang).status,'verify_official');
  for(const employment of ['private','self']){
   r=assess('tn-disability-pension',{...base,scopeDapsEmployment:employment,annualFamilyIncome:50000},lang);
   assert.equal(r.status,'need_more_info');assert.ok(r.missing_fields.includes('scopeOwnIncome300k'));
   assert.equal(assess('tn-disability-pension',{...base,scopeDapsEmployment:employment,scopeOwnIncome300k:'no'},lang).status,'not_eligible');
   assert.equal(assess('tn-disability-pension',{...base,scopeDapsEmployment:employment,scopeOwnIncome300k:'yes'},lang).status,'verify_official');
  }
  assert.equal(assess('tn-disability-pension',{...base,scopeDapsEmployment:'other'},lang).status,'not_eligible');
  assert.equal(assess('vidiyal-payanam',{state:'Kerala',gender:'other',scopeBusIdentity:'yes',scopeOrdinaryBus:'yes'},lang).status,'verify_official');
  assert.equal(assess('vidiyal-payanam',{state:'Tamil Nadu',gender:'female',scopeBusIdentity:'yes',scopeOrdinaryBus:'no'},lang).status,'not_eligible');
 }
});

test('every new scoped Tamil question has original and both playable variant assets',()=>{
 const fields=read('SCOPED_RULE_FIELDS');
 assert.equal(Object.keys(fields).length,308);
 for(const [id,field] of Object.entries(fields)){
  const url=read('TAMIL_PROMPT_AUDIO['+JSON.stringify(field.q.ta)+']');
  assert.ok(url?.includes(['scopeAnnaCard','scopeAnnaAayMembers','scopeSuryaConnection','scopeSuryaRoof','scopeSuryaPrior'].includes(id)?'screen165-':'scope-'),id);
  const file='frontend/'+url.split('?')[0];
  const a=file.replace('/ta/','/ta-a/'),b=file.replace('/ta/','/ta-b/');
  assert.ok(fs.statSync(file).size>1000,id);
  assert.deepEqual(fs.readFileSync(file),fs.readFileSync(a),id);
  assert.notDeepEqual(fs.readFileSync(a),fs.readFileSync(b),id);
 }
});

test('disability unemployment route requires actual registration, no student/employment and age-specific no-pension rule',()=>{
 const id='tn-disability-unemployment-assistance';
 const base={state:'Tamil Nadu',occupation:'unemployed',age:26,scopeCertifiedDisability:'yes',scopeEmploymentRegister1y:'yes',scopeCurrentlyStudent:'no',scopeCurrentlyEmployed:'no'};
 for(const lang of ['en','ta','hi']){
  const assess=p=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
  assert.equal(assess(base).status,'verify_official');
  for(const field of ['scopeCurrentlyStudent','scopeCurrentlyEmployed'])assert.equal(assess({...base,[field]:'yes'}).status,'not_eligible');
  assert.equal(assess({...base,scopeEmploymentRegister1y:'no'}).status,'not_eligible');
  assert.equal(assess({...base,age:46}).status,'need_more_info');
  assert.equal(assess({...base,age:46,scopeDisabilityPensionNow:'yes'}).status,'not_eligible');
  assert.equal(assess({...base,age:46,scopeDisabilityPensionNow:'no'}).status,'verify_official');
  assert.equal(assess({...base,age:45}).status,'verify_official');
  assert.equal(assess({...base,age:null}).status,'need_more_info');
 }
});

test('Odisha and Andhra source guides preserve distinct eligibility, current limitations and documents',()=>{
 for(const id of ['od-cm-kisan','od-krishi-vidya','ap-annadata','ap-jnanabhumi-postmatric','ap-deepam2']){
  const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  const guide=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.ok(rows.length>=3,id);assert.ok(rows.some(x=>x.url===guide.documentsSourceUrl&&x.topics.includes('documents')),id);
 }
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="odcmk-urban").summary.en'),/urban small and marginal/);
 assert.match(read('SCHEME_GUIDES["od-cm-kisan"].documents.en.join(" ")'),/MGNREGA job card/);
 assert.doesNotMatch(read('SCHEME_GUIDES["od-krishi-vidya"].documents.en.join(" ")'),/MGNREGA job card/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="ap-annadata-support").summary.en'),/inclusive of ₹6,000/);
 assert.equal(read('SCHEME_GUIDES["ap-deepam2"].documentEvidence'),'partial');
});

test('new pension and marriage-scheme evidence keeps official exceptions, distinct documents, and no unsupported screening',()=>{
 const ids=['bihar-mvpy','ga-laadli-laxmi','gj-ganga-swarupa','haryana-old-age-samman','uk-old-age-pension'];
 for(const id of ids){
  const s=read('VERIFIED_SCHEMES['+JSON.stringify(id)+']'), g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  const result=read('checkEligibility({state:VERIFIED_SCHEMES['+JSON.stringify(id)+'].criteria.state,age:65,gender:"female"},VERIFIED_SCHEMES['+JSON.stringify(id)+'],"en")');
  assert.equal(result.eligible,false,id+' never treats age and state as approval');
  assert.ok(['catalog_only','verify_official','not_eligible','need_more_info'].includes(result.status));
  if(id==='ga-laadli-laxmi')assert.equal(result.status,'need_more_info',id+' requires beneficiary-specific facts');
  if(id==='gj-ganga-swarupa')assert.equal(result.status,'need_more_info',id);
  assert.ok(g.documentsSourceUrl.startsWith('https://'));
  const e=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==='+JSON.stringify(id)+')');
  assert.ok(e.length>=3);
  for(const lang of ['en','ta','hi']){
   assert.ok(g.documents[lang].length>=2&&g.apply[lang].length>=2);
   assert.ok(e.every(x=>x.summary[lang]));
  }
 }
 const guide=id=>read('SCHEME_GUIDES['+JSON.stringify(id)+']');
 assert.match(guide('bihar-mvpy').documents.en.join(' '),/EPIC/);
 assert.match(guide('ga-laadli-laxmi').documents.en.join(' '),/15\/25-year/);
 assert.match(guide('gj-ganga-swarupa').documents.en.join(' '),/widow certificate/);
 assert.equal(guide('haryana-old-age-samman').documentEvidence,'partial');
 assert.match(guide('uk-old-age-pension').documents.en.join(' '),/BPL/);
 const all=read('JSON.stringify(JANMITRA_OFFICIAL_EVIDENCE.filter(x=>["ga-ll-exceptions","gj-gs-criteria","uk-oap-criteria"].includes(x.id)))');
 assert.match(all,/Tillari/);assert.match(all,/inconsistent upper age/);assert.match(all,/OR BPL/);
});

test('all 174 catalogue schemes now have localized official evidence; last seven retain uncertainty and distinct documents',()=>{
 const all=read('Object.keys(VERIFIED_SCHEMES)');
 const evidence=read('JANMITRA_OFFICIAL_EVIDENCE');
 assert.equal(new Set(evidence.map(x=>x.scheme)).size,174);
 assert.equal(all.filter(id=>!evidence.some(r=>r.scheme===id)).length,0);
 assert.ok(evidence.every(r=>r.url.startsWith('https://')&&r.summary.en&&r.summary.ta&&r.summary.hi));
 const ids=['ch-old-age-pension','jharkhand-maiyan-samman','mp-ladli-behna','mh-majhi-ladki-bahin','meghalaya-cm-scholarship','punjab-aashirwad','rj-palanhar'];
 for(const id of ids){
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.ok(g.documentsSourceUrl.startsWith('https://'));
  for(const lang of ['en','ta','hi'])assert.ok(g.documents[lang].length>=2&&g.apply[lang].length>=2,id+lang);
 }
 const g=id=>read('SCHEME_GUIDES['+JSON.stringify(id)+']');
 assert.equal(g('ch-old-age-pension').documentEvidence,'published');
 assert.match(g('jharkhand-maiyan-samman').documents.en.join(),/PAN optional/);
 assert.match(g('mp-ladli-behna').documents.en.join(),/Samagra/);
 assert.match(g('mh-majhi-ladki-bahin').documents.en.join(),/Yellow\/orange/);
 assert.match(g('meghalaya-cm-scholarship').documents.en.join(),/cancelled cheque/);
 assert.match(g('punjab-aashirwad').documents.en.join(),/BPL card optional/);
 assert.match(g('rj-palanhar').documents.en.join(),/orphan parent death certificates/);
 assert.match(evidence.find(x=>x.id==='ml-cm-window').summary.en,/extension/);
 assert.match(evidence.find(x=>x.id==='jh-ms-benefit').summary.en,/2,500/);
});

test('TABCEDCO schemes ask different group and dairy facts; no automatic loan or caregiver approval',()=>{
 const base={state:'Tamil Nadu',age:60,annualFamilyIncome:500000,scopeTabFamilyLoanClear:'yes',scopeTabOneScheme:'yes',scopeTabIncomeActivity:'yes'};
 for(const lang of ['en','ta','hi']){
  const a=(id,p)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
  assert.equal(a('tn-tabcedco-individual',{...base,bcCommunity:'yes'}).status,'verify_official');
  assert.equal(a('tn-tabcedco-individual',{...base,bcCommunity:'no'}).status,'not_eligible');
  assert.equal(a('tn-tabcedco-individual',{...base,bcCommunity:'yes',annualFamilyIncome:500001}).status,'not_eligible');
  const group={...base,bcCommunity:'no',scopeTabSHG:'yes',scopeTabSHGSize:'yes',scopeTabSHGAge:'yes',scopeTabSHGShare:'yes'};
  assert.equal(a('tn-tabcedco-group',group).status,'verify_official');
  assert.equal(a('tn-tabcedco-group',{...group,scopeTabSHGShare:'no'}).status,'not_eligible');
  assert.equal(a('tn-tabcedco-group',{...group,scopeTabSHGAge:'unsure'}).status,'need_more_info');
  assert.equal(a('tn-tabcedco-milch',{...base,bcCommunity:'yes',scopeTabDairySkill:'yes'}).status,'need_more_info');
  assert.equal(a('tn-tabcedco-milch',{...base,bcCommunity:'yes',scopeTabDairySkill:'yes',scopeTabMilkMember:'yes'}).status,'verify_official');
  assert.equal(a('tn-high-support-caregiver',{state:'Tamil Nadu',age:25,scopeDisability80:'yes',scopeHighSupportCare:'yes'}).status,'need_more_info');
  assert.equal(a('tn-high-support-caregiver',{state:'Tamil Nadu',age:25,scopeHighSupportCertificate:'yes',scopeHighSupportCare:'yes'}).status,'verify_official');
 }
});

test('family, agricultural dependent and school routes use the right person and distinct criteria',()=>{
 const base={state:'Tamil Nadu',age:40,annualFamilyIncome:72000,occupation:'other',gender:'female'};
 for(const lang of ['en','ta','hi']){
  const a=(id,p)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
  assert.equal(a('tn-uzhavar-incapacity',{...base,scopeUzhavarMainMember:'yes'}).status,'need_more_info');
  assert.equal(a('tn-uzhavar-incapacity',{...base,scopeUzhavarMainMember:'yes',scopeUzhavarMedIncapacity:'yes'}).status,'verify_official');
  assert.equal(a('tn-uzhavar-incapacity',{...base,age:66,scopeUzhavarMainMember:'yes',scopeUzhavarMedIncapacity:'yes'}).status,'not_eligible');
  assert.equal(a('tn-uzhavar-dependent-education',{...base,scopeUzhavarMainMember:'yes',scopeUzhavarStudy:'yes'}).status,'need_more_info');
  assert.equal(a('tn-uzhavar-dependent-education',{...base,scopeUzhavarDependent:'yes',scopeUzhavarStudy:'yes'}).status,'verify_official');
  assert.equal(a('tn-adw-funeral',{...base,scopeADWCommunity:'yes',scopeADWFuneral:'yes'}).status,'need_more_info');
  assert.equal(a('tn-adw-funeral',{...base,scopeADWFuneralCommunity:'yes',scopeADWFuneral:'yes'}).status,'verify_official');
  assert.equal(a('tn-adw-funeral',{...base,annualFamilyIncome:72001,scopeADWFuneralCommunity:'yes',scopeADWFuneral:'yes'}).status,'not_eligible');
  const family={...base,age:70,scopeWeaverDeceasedMember:'yes',scopeWeaverDeathUnder60:'yes',scopeWeaverNominee:'yes',scopeWeaverPeriod:'yes'};
  assert.equal(a('tn-handloom-family-pension',family).status,'verify_official');
  assert.equal(a('tn-handloom-family-pension',{...family,scopeWeaverPeriod:'no'}).status,'not_eligible');
  assert.equal(a('tn-mgr-handloom-scholarship',{...base,scopeWeaverWard:'yes',scopeWeaverHigherStudy:'yes'}).status,'verify_official');
  const girl={...base,age:14,bcCommunity:'yes',scopeIXtoX:'yes',scopeCurrentGovtSchool:'yes',parentIncomeAtMost250k:'yes'};
  assert.equal(a('tn-yasasvi-prematric-girls',girl).status,'verify_official');
  assert.equal(a('tn-yasasvi-prematric-girls',{...girl,gender:'male'}).status,'not_eligible');
  assert.equal(a('tn-yasasvi-prematric-girls',{...girl,scopeCurrentGovtSchool:'no',scopeGovtAidedSchool:'yes'}).status,'not_eligible');
  assert.equal(a('tn-yasasvi-prematric-girls',{...girl,parentIncomeAtMost250k:undefined,annualFamilyIncome:1}).status,'need_more_info');
 }
});

test('every catalogue guide has explicit document source status; uncertain lists remain partial',()=>{
 const schemes=read('Object.keys(VERIFIED_SCHEMES)');
 const rows=read('JANMITRA_OFFICIAL_EVIDENCE');
 for(const id of schemes){
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.ok(['published','partial'].includes(g.documentEvidence),id);
  assert.ok(g.documentsSourceUrl.startsWith('https://'),id);
  assert.ok(g.documentsSourceSection&&g.documentsChecked,id);
  for(const l of ['en','ta','hi'])assert.ok(g.documents[l].length,id+l);
 }
 const g=id=>read('SCHEME_GUIDES['+JSON.stringify(id)+']');
 for(const id of ['vetri-laptop','magalir-urimai','tn-vetri-illatharasi-home-garden','tn-muthulakshmi-maternity'])assert.equal(g(id).documentEvidence,'partial');
 for(const id of ['pm-kisan','tn-uwwb-spectacles','tn-uwwb-family-pension','tn-uwwb-funeral','nps-traders-maandhan']){
  assert.equal(g(id).documentEvidence,'published');
  assert.ok(rows.some(x=>x.scheme===id&&x.topics.includes('documents')),id);
 }
 assert.match(g('pm-kisan').documents.en.join(' '),/land ownership/);
 assert.match(g('tn-disability-bus-concession').documents.en.join(' '),/UDID/);
 assert.match(g('tn-uwwb-pension').documents.en.join(' '),/separate construction disability pension/);
 assert.match(g('nps-traders-maandhan').documents.en.join(' '),/turnover self-declaration/);
});

test('board maternity and death claims distinguish member from spouse/heir and preserve official check',()=>{
 const base={state:'Tamil Nadu',age:32,gender:'female',occupation:'other'};
 for(const lang of ['en','ta','hi']){
  const a=(id,p)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
  const m={...base,boardMembership:'yes',scopeBoardMaternityChild:'yes',scopeBoardMaternityWindow:'yes'};
  assert.equal(a('tn-uwwb-maternity',m).status,'verify_official');
  assert.equal(a('tn-uwwb-maternity',{...m,scopeBoardMaternityChild:'no'}).status,'not_eligible');
  assert.equal(a('tn-uwwb-maternity',{...m,scopeBoardMaternityWindow:'unsure'}).status,'need_more_info');
  assert.equal(a('tn-uwwb-family-pension',{...base,boardMembership:'yes',scopeBoardOtherGovtPension:'no'}).status,'need_more_info');
  assert.equal(a('tn-uwwb-family-pension',{...base,age:72,scopeBoardConstructionSpouse:'yes',scopeBoardOtherGovtPension:'no'}).status,'verify_official');
  assert.equal(a('tn-uwwb-family-pension',{...base,scopeBoardConstructionSpouse:'yes',scopeBoardOtherGovtPension:'yes'}).status,'not_eligible');
  assert.equal(a('tn-uwwb-funeral',{...base,boardMembership:'yes',scopeBoardHeirNominee:'yes',scopeBoardNaturalDeath:'yes'}).status,'need_more_info');
  assert.equal(a('tn-uwwb-funeral',{...base,scopeBoardDeceasedRegistered:'yes',scopeBoardHeirNominee:'yes',scopeBoardNaturalDeath:'yes'}).status,'verify_official');
 }
});

test('regional pension and hostel questions distinguish household, parental and special exemptions',()=>{
 const assess=(id,p,lang)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
 for(const lang of ['ta','en','hi']){
  const base={state:'Kerala',age:65,gender:'female',annualFamilyIncome:100000,occupation:'retired',scopeKeralaTax:'no'};
  const w={...base,scopeKeralaWidowRoute:'yes',scopeKeralaRemarried:'no'};
  assert.equal(assess('kl-widow-pension',w,lang).status,'verify_official');
  assert.equal(assess('kl-widow-pension',{...w,scopeKeralaRemarried:'yes'},lang).status,'not_eligible');
  assert.equal(assess('kl-disability-pension',{...base,age:12,scopeKeralaDisabilityDoc:'yes',scopeDestitute:'yes'},lang).status,'verify_official');
  assert.equal(assess('kl-agricultural-labour-pension',{...base,scopeKeralaResidence10:'yes',scopeKeralaFarmWork10:'yes',scopeKeralaFarmFund:'no'},lang).status,'not_eligible');
  const host={state:'Tamil Nadu',occupation:'student',gender:'female',scopeHostelClassIVCollege:'yes',parentIncomeAtMost250k:'yes'};
  assert.equal(assess('tn-adw-welfare-hostels',host,lang).status,'verify_official');
  assert.equal(assess('tn-adw-welfare-hostels',{...host,parentIncomeAtMost250k:null,annualFamilyIncome:1},lang).status,'need_more_info');
  assert.ok(assess('tn-adw-welfare-hostels',{...host,gender:'male'},lang).missing_fields.includes('scopeADWHostelDistance'));
  assert.equal(assess('tn-adw-welfare-hostels',{...host,gender:'male',scopeADWHostelDistance:'yes'},lang).status,'verify_official');
  assert.equal(assess('tn-adw-welfare-hostels',{...host,gender:'male',scopeADWHostelDistance:'no'},lang).status,'not_eligible');
  const premier={...host,annualFamilyIncome:250000,bcCommunity:'yes',scopePremierNative:'yes',scopePremierUGPG:'yes',scopePremierOtherScholarship:'yes'};
  assert.equal(assess('tn-bc-premier-institution',premier,lang).status,'not_eligible');
  assert.equal(assess('tn-bc-premier-institution',{...premier,scopePremierOtherScholarship:'no'},lang).status,'verify_official');
 }
});

test('advanced studies and child savings screen the correct person, age date and scholarship conditions',()=>{
 const assess=(id,p,lang)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
 for(const lang of ['en','ta','hi']){
  const phd={state:'Tamil Nadu',gender:'male',age:50,occupation:'other',annualFamilyIncome:800000,scopeADWCommunity:'yes',scopePhdFullTime:'yes',scopePhdPG55:'yes',scopePhdPaidStudy:'no',scopePhdStudyPeriod:'yes'};
  assert.equal(assess('tn-adw-phd',phd,lang).status,'verify_official');
  assert.equal(assess('tn-adw-phd',{...phd,age:51},lang).status,'not_eligible');
  assert.equal(assess('tn-adw-phd',{...phd,gender:'female',age:55},lang).status,'verify_official');
  assert.equal(assess('tn-adw-phd',{...phd,scopePhdPaidStudy:'yes'},lang).status,'not_eligible');
  const overseas={state:'Tamil Nadu',occupation:'unemployed',gender:'male',age:35,annualFamilyIncome:1200000,scopeADWCommunity:'yes',scopeOverseasOffer:'yes',scopeOverseasQS:'yes',scopeOverseasAge:'yes',scopeOverseasFamilyAward:'no'};
  assert.equal(assess('tn-adw-overseas-scholarship',overseas,lang).status,'verify_official');
  assert.equal(assess('tn-adw-overseas-scholarship',{...overseas,annualFamilyIncome:1200001},lang).status,'not_eligible');
  assert.equal(assess('tn-adw-overseas-scholarship',{...overseas,scopeOverseasAge:'no'},lang).status,'not_eligible');
  const ssa={age:42,gender:'male',scopeSSAGuardian:'yes',scopeSSAChildUnder10:'yes',scopeSSAExisting:'no',scopeSSAFamilyLimit:'yes',scopeSSAResident:'yes'};
  assert.equal(assess('sukanya-samriddhi',ssa,lang).status,'verify_official');
  assert.equal(assess('sukanya-samriddhi',{...ssa,scopeSSAChildUnder10:'no'},lang).status,'not_eligible');
  assert.equal(assess('sukanya-samriddhi',{...ssa,scopeSSAExisting:'yes'},lang).status,'not_eligible');
  assert.equal(assess('sukanya-samriddhi',{...ssa,scopeSSAChildUnder10:null},lang).status,'need_more_info');
 }
});

test('tool routes, rescued hostel student and disability assistance use exact branches without automatic approval',()=>{
 const assess=(id,p,lang)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
 for(const lang of ['en','ta','hi']){
  const tool={state:'Tamil Nadu',age:50,scopeADWCommunity:'yes',scopeADWToolLivelihood:'yes',scopeADWToolIncome:'yes',scopeADWToolOther:'no',scopeADWToolRepeat:'yes'};
  assert.equal(assess('tn-adw-occupational-tools',tool,lang).status,'need_more_info');
  let sewing=assess('tn-adw-occupational-tools',{...tool,scopeADWToolChoice:'sewing',scopeADWSewingTraining:'yes'},lang);
  assert.equal(sewing.status,'not_eligible');assert.equal(sewing.criterion_results.filter(r=>r.field==='age').length,1);
  assert.equal(assess('tn-adw-occupational-tools',{...tool,scopeADWToolChoice:'ironing'},lang).status,'verify_official');
  assert.equal(assess('tn-adw-occupational-tools',{...tool,age:40,scopeADWToolChoice:'sewing'},lang).status,'need_more_info');
  assert.equal(assess('tn-adw-occupational-tools',{...tool,age:40,scopeADWToolChoice:'sewing',scopeADWSewingTraining:'yes'},lang).status,'verify_official');
  assert.equal(assess('tn-adw-occupational-tools',{...tool,scopeADWToolChoice:'ironing',scopeADWToolRepeat:'no'},lang).status,'not_eligible');
  const hostel={state:'Tamil Nadu',scopeBCHostelSeek:'yes',scopeBCHostelRescued:'yes'};
  assert.equal(assess('tn-bc-welfare-hostels',hostel,lang).status,'verify_official');
  assert.equal(assess('tn-bc-welfare-hostels',{...hostel,scopeBCHostelRescued:'no'},lang).status,'need_more_info');
  assert.equal(assess('tn-bc-welfare-hostels',{...hostel,scopeBCHostelRescued:'no',scopeBCHostelCourse:'yes',scopeBCHostelIncome:'yes',gender:'female'},lang).status,'verify_official');
  const py={state:'Puducherry',age:5,scopePYResidence5:'yes',scopePYStudentIncome:'yes',scopePYDisabilityStudy:'yes',scopeDisability40:'yes'};
  assert.equal(assess('py-disability-scholarship',py,lang).status,'verify_official');
  assert.equal(assess('py-disability-scholarship',{...py,age:4},lang).status,'not_eligible');
  assert.equal(assess('py-disability-aid',{...py,scopePYDisabilityAidProof:'yes',scopePYAidIncome:'yes'},lang).status,'verify_official');
  const bed={state:'Tamil Nadu',age:42,occupation:'worker',scopeAirBedSpinal:'yes',scopeAirBedUDID:'yes',scopeAirBedBoard:'yes'};
  assert.equal(assess('tn-air-bed-support',bed,lang).status,'verify_official');
  assert.equal(assess('tn-air-bed-support',{...bed,scopeAirBedBoard:'no'},lang).status,'not_eligible');
 }
});

test('Kerala official blank forms carry distinct government enclosure requirements',()=>{
 const names={'kl-old-age-pension':'IGNOAPS','kl-widow-pension':'IGNWPS','kl-disability-pension':'IGNDPS','kl-unmarried-women-pension':'UNWP','kl-agricultural-labour-pension':'ALP'};
 for(const [id,file] of Object.entries(names)){
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.ok(id==='kl-widow-pension'?g.documentsSourceUrl.includes('thirumaradypanchayat'):g.documentsSourceUrl.endsWith('/'+file+'.pdf'));
  assert.equal(g.documentEvidence,'published');
  assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.some(x=>x.scheme==='+JSON.stringify(id)+'&&x.url==='+JSON.stringify(g.documentsSourceUrl)+'&&x.topics.includes("documents"))'));
  assert.match(g.documents.en.join(' '),/six months/);
 }
 assert.equal(read('Object.values(SCHEME_GUIDES).filter(g=>g.documentEvidence==="published").length'),124);
 assert.equal(read('Object.values(SCHEME_GUIDES).filter(g=>g.documentEvidence==="partial").length'),50);
});

test('2026–27 premier scholarship uses distinct fresh and renewal official lists, not old specimen',()=>{
 const g=read('SCHEME_GUIDES["tn-bc-premier-institution"]');
 assert.equal(g.documentEvidence,'published');assert.match(g.documentsSourceUrl,/2026-2027-IIT-NIT-FreshApplication.pdf/);
 assert.match(g.documents.en.join(' '),/entrance exam score/);
 assert.match(g.documents.en.join(' '),/Renewal 2026–27/);
 assert.match(g.documents.en.join(' '),/self-declaration/);
 assert.match(g.apply.en.join(' '),/30 Nov 2026 have passed.*15 Jan 2027/);
 assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.some(x=>x.id==="bc-premier-current-renewal-docs"&&x.url.includes("RenewalApplication.pdf"))'));
 assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==="tn-bc-premier-institution"&&x.topics.includes("documents")).every(x=>x.url.includes("2026-2027"))'));
 assert.match(read('SCOPED_RULE_FIELDS.scopePremierOtherScholarship.q.en'),/any institution or agency/);
 assert.equal(read('SCHEME_GUIDES["tn-bc-welfare-hostels"].documentEvidence'),'published');
});

test('Kerala employment forms preserve distinct current document evidence and partial status',()=>{
 const expected={
  'kl-navajeevan':['U1-Navajeevan-Application-Form',/six months/,/Form 2/,/Village Officer/],
  'kl-kaivalya':['Kaivalya_Application_Form',/photograph attested/,/skills training/,/do not enter account numbers/],
  'kl-saranya':['Saranya-scheme-Guidelines',/SSLC/,/Tahsildar/,/currently prescribed proof/]
 };
 for(const [id,[url,...patterns]] of Object.entries(expected)){
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.equal(g.documentEvidence,'partial');
  assert.ok(g.documentsSourceUrl.includes(url));
  for(const re of patterns)assert.match(g.documents.en.join(' '),re);
  for(const lang of ['ta','hi'])assert.equal(g.documents[lang].length,g.documents.en.length);
  const e=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==='+JSON.stringify(id+'-documents')+')');
  assert.equal(e.url,g.documentsSourceUrl);
  for(const lang of ['en','ta','hi'])assert.equal(e.summary[lang],g.documents[lang].slice(0,-1).join('; '));
 }
});

test('PMAY and UYEGP official form checklists retain scheme-specific and conditional proofs',()=>{
 const p=read('SCHEME_GUIDES.pmay'), u=read('SCHEME_GUIDES["tn-uyegp"]');
 assert.equal(p.documentEvidence,'published');
 assert.match(p.documentsSourceUrl,/BeneficairyApplication_for_SoP_27_12_24.pdf#page=18/);
 assert.equal(p.documents.en.length,6);
 assert.match(p.documents.en.join(' '),/Caste certificate only for SC, ST or OBC/);
 assert.match(p.documents.en.join(' '),/only for BLC construction/);
 assert.equal(u.documentEvidence,'published');
 assert.match(u.documentsSourceUrl,/2025012184.pdf#page=1/);
 assert.match(u.documents.en.join(' '),/disability\/ex-serviceman evidence if applicable/);
 assert.match(u.documents.en.join(' '),/family income affidavit/);
 for(const lang of ['en','ta','hi']){
  const pm=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="pmay-u2-docs")');
  assert.equal(pm.summary[lang],p.documents[lang].join('; '));
  const first=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="tn-uyegp-specific-registration-documents")');
  const second=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="uyegp-online-photo-affidavit")');
  assert.ok(first.summary[lang]&&second.summary[lang]);
  const newer=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="tn-uyegp-dic2025-checklist")');
  assert.ok(newer.summary[lang]&&newer.url.endsWith('#page=1'));
 }
});

test('five additional enterprise and education schemes keep conditional criteria, source conflicts and occupation scope',()=>{
 const assess=(id,p,lang)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
 const fields=read('SCOPED_RULE_FIELDS');
 assert.equal(Object.keys(fields.scopeKKTTrade.options).length,26);
 for(const lang of ['en','ta','hi']){
  for(const label of Object.values(fields.scopeKKTTrade.options))assert.ok(label[lang]);
  const kkt={state:'Tamil Nadu',age:35,occupation:'private-employee',scopeKKTExperience5:'yes',scopeKKTFamily:'yes',scopeKKTPriorSubsidy:'no',scopeKKTProjectCost:'yes'};
  assert.equal(assess('tn-kalaignar-kaivinai',kkt,lang).status,'need_more_info');
  assert.equal(assess('tn-kalaignar-kaivinai',{...kkt,scopeKKTTrade:'tailoring'},lang).status,'verify_official');
  assert.equal(assess('tn-kalaignar-kaivinai',{...kkt,scopeKKTTrade:'none'},lang).status,'not_eligible');
  assert.equal(assess('tn-kalaignar-kaivinai',{...kkt,scopeKKTTrade:'tailoring',scopeKKTPriorSubsidy:'yes'},lang).status,'not_eligible');
  const a={state:'Tamil Nadu',age:60,scopeSCST:'yes',scopeAABCSFullOwnership:'yes',scopeAABCSActivity:'service'};
  assert.equal(assess('tn-aabcs',{...a,scopeAABCSRoute:'new'},lang).status,'not_eligible');
  assert.equal(assess('tn-aabcs',{...a,scopeAABCSRoute:'expansion'},lang).status,'verify_official');
  assert.equal(assess('tn-aabcs',{...a,age:35,scopeAABCSRoute:'new',scopeAABCSActivity:'trade'},lang).status,'need_more_info');
  assert.equal(assess('tn-aabcs',{...a,age:35,scopeAABCSRoute:'new',scopeAABCSActivity:'trade',scopeAABCSTradeThreshold:'no'},lang).status,'not_eligible');
  assert.equal(assess('tn-aabcs',{...a,age:35,scopeAABCSRoute:'new',scopeAABCSActivity:'trade',scopeAABCSTradeThreshold:'yes'},lang).status,'verify_official');
  const n={state:'Tamil Nadu',age:46,scopeNEEDSFirstGeneration:'yes',scopeNEEDSNewProject:'yes',scopeNEEDSEducation:'yes',scopeNEEDSResidence3:'yes',scopeNEEDSProject10L5Cr:'yes'};
  assert.equal(assess('tn-needs',n,lang).status,'need_more_info');
  assert.equal(assess('tn-needs',{...n,scopeNEEDSSpecialCategory:'yes'},lang).status,'verify_official');
  assert.equal(assess('tn-needs',{...n,scopeNEEDSSpecialCategory:'no'},lang).status,'not_eligible');
  assert.equal(assess('tn-needs',{...n,age:45},lang).status,'verify_official');
  const r={state:'Tamil Nadu',gender:'female',occupation:'student',age:10,annualFamilyIncome:1000,scopeMBCDNC:'yes',scopeRuralGirlsGrade3to6:'yes',scopeRuralGovtSchool:'yes'};
  assert.equal(assess('tn-rural-girls-incentive',r,lang).status,'need_more_info'); // household income is not parents' income
  assert.equal(assess('tn-rural-girls-incentive',{...r,scopeParentIncome100k:'yes'},lang).status,'verify_official');
  assert.equal(assess('tn-rural-girls-incentive',{...r,scopeParentIncome100k:'yes',scopeMBCDNC:'no'},lang).status,'not_eligible');
  const bc={state:'Tamil Nadu',occupation:'student',bcCommunity:'yes',parentIncomeAtMost250k:'yes',scopeBCPostCourse:'yes',scopeBCPostInstitution:'yes'};
  assert.equal(assess('tn-bc-postmatric',bc,lang).status,'verify_official');
  assert.equal(assess('tn-bc-postmatric',{...bc,scopeBCPostInstitution:'no'},lang).status,'not_eligible');
 }
});
test('KKT official district booklet gives PAN, photograph, GST and project-specific supporting records',()=>{
 const g=read('SCHEME_GUIDES["tn-kalaignar-kaivinai"]');
 assert.match(g.documents.en.join(' '),/PAN/);assert.match(g.documents.en.join(' '),/photograph/);assert.match(g.documents.en.join(' '),/Project report/);
 assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.some(s=>s.id==="kkt-dic-form-documents"&&s.url.includes("2025012184.pdf"))'));
});

test('four fishing routes and NAPS stipend check use the correct beneficiary and registration age',()=>{
 const assess=(id,p,lang)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
 for(const lang of ['en','ta','hi']){
  const f={state:'Tamil Nadu',age:25,gender:'female',occupation:'daily-wage-worker',scopeMarineActive:'yes',scopeMarineCoop:'yes',scopeBPL:'yes'};
  assert.equal(assess('tn-fisher-savings',f,lang).status,'need_more_info');
  assert.equal(assess('tn-fisher-savings',{...f,scopeMarineSavings:'yes'},lang).status,'verify_official');
  assert.equal(assess('tn-fisherwomen-savings',{...f,scopeMarineSavings:'yes'},lang).status,'verify_official');
  assert.equal(assess('tn-fisherwomen-savings',{...f,scopeMarineSavings:'yes',gender:'male'},lang).status,'not_eligible');
  assert.equal(assess('tn-fisher-savings',{...f,scopeMarineSavings:'yes',age:61},lang).status,'not_eligible');
  for(const id of ['tn-fishing-ban-relief','tn-fishing-lean-relief']){
   const family={state:'Tamil Nadu',age:66,gender:'female',occupation:'housewife',scopeMarineFamilyActive:'yes',scopeMarineFamilyCoop:'yes',scopeMarineFamilyBPL:'yes'};
   const unknown=assess(id,family,lang);
   assert.equal(unknown.status,'need_more_info');assert.ok(unknown.missing_fields.includes('scopeMarineFamilyAge'));assert.ok(!unknown.missing_fields.includes('age'));
   assert.equal(assess(id,{...family,scopeMarineFamilyAge:'yes'},lang).status,'verify_official');
   assert.equal(assess(id,{...family,scopeMarineFamilyAge:'no'},lang).status,'not_eligible');
  }
  const n={scopeNAPSNonGovtEmployer:'yes',age:36,state:'Kerala',occupation:'private-employee'};
  assert.equal(assess('national-apprenticeship-naps2',n,lang).status,'need_more_info');
  assert.equal(assess('national-apprenticeship-naps2',{...n,scopeNAPSRegAge:'18to35'},lang).status,'verify_official');
  assert.equal(assess('national-apprenticeship-naps2',{...n,scopeNAPSRegAge:'over35'},lang).status,'not_eligible');
  assert.equal(assess('national-apprenticeship-naps2',{...n,scopeNAPSRegAge:'14to17'},lang).status,'need_more_info');
  assert.equal(assess('national-apprenticeship-naps2',{...n,scopeNAPSRegAge:'14to17',scopeNAPSHazardous:'yes'},lang).status,'not_eligible');
  assert.equal(assess('national-apprenticeship-naps2',{...n,scopeNAPSRegAge:'14to17',scopeNAPSHazardous:'no'},lang).status,'verify_official');
 }
});

test('maternity eligibility respects beneficiary age, non-prenatal second child, state coverage and urgent public services',()=>{
 const assess=(id,p,lang)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(lang)+')');
 for(const lang of ['en','ta','hi']){
  const p={state:'Tamil Nadu',gender:'male',age:60,scopeMaternityBeneficiary:'yes',scopePMMVYState:'yes',scopePMMVYExcluded:'no',scopePMMVYWindow:'yes',scopePMMVYAge:'ok',scopePMMVYCategory:'income'};
  assert.equal(assess('pm-matru-vandana',{...p,scopePMMVYRoute:'first'},lang).status,'verify_official');
  assert.equal(assess('pm-matru-vandana',{...p,scopePMMVYRoute:'secondPregnancy'},lang).status,'need_more_info');
  assert.equal(assess('pm-matru-vandana',{...p,scopePMMVYRoute:'secondGirl'},lang).status,'need_more_info');
  assert.equal(assess('pm-matru-vandana',{...p,scopePMMVYRoute:'secondGirl',scopePMMVYSecondRegistered:'no'},lang).status,'not_eligible');
  assert.equal(assess('pm-matru-vandana',{...p,scopePMMVYRoute:'secondGirl',scopePMMVYSecondRegistered:'yes'},lang).status,'verify_official');
  assert.equal(assess('pm-matru-vandana',{...p,scopePMMVYRoute:'first',scopePMMVYAge:'at55'},lang).status,'verify_official');
  assert.equal(assess('pm-matru-vandana',{...p,scopePMMVYRoute:'first',scopePMMVYState:'no'},lang).status,'not_eligible');
  const j={state:'Kerala',age:60,gender:'male',scopeMaternityBeneficiary:'yes',scopeJSYServiceTN:'yes'};
  assert.equal(assess('tn-janani-suraksha',{...j,scopeJSYFacility:'govt'},lang).status,'verify_official');
  assert.equal(assess('tn-janani-suraksha',{...j,scopeJSYFacility:'accredited'},lang).status,'need_more_info');
  assert.equal(assess('tn-janani-suraksha',{...j,scopeJSYFacility:'accredited',scopeJSYPrivateCategory:'no'},lang).status,'not_eligible');
  assert.equal(assess('tn-janani-suraksha',{...j,scopeJSYFacility:'homePast',scopeJSYHomeBPL:'yes'},lang).status,'verify_official');
  const care={state:'Kerala',gender:'male',age:50,annualFamilyIncome:9999999,scopeJSSKPublicTN:'yes'};
  for(const route of ['maternal','infant']){
   const r=assess('tn-jssk',{...care,scopeJSSKRoute:route},lang);
   assert.equal(r.status,'verify_official');assert.ok(!r.criterion_results.some(x=>['age','gender','income'].includes(x.field)));
  }
  const sew={state:'Tamil Nadu',gender:'male',age:20,occupation:'private-employee',bcCommunity:'yes',scopeBCSewKnowledge:'yes',scopeBCSewIncome:'yes',scopeBCSewRepeat:'yes'};
  assert.equal(assess('tn-bc-sewing-machine',sew,lang).status,'verify_official');
  assert.equal(assess('tn-bc-sewing-machine',{...sew,scopeBCSewRepeat:'no'},lang).status,'not_eligible');
 }
});

test('agricultural and disability checks preserve actual study, land and water conditions',()=>{
 const assess=(id,p,l)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(l)+')');
 for(const l of ['en','ta','hi']){
  const b={state:'Tamil Nadu',age:18,occupation:'student',scopeCertifiedDisability:'yes'};
  const id='tn-disability-student-scholarship';
  assert.equal(assess(id,{...b,scopeStudentDisabilityCourse:'class1to9'},l).status,'verify_official');
  assert.equal(assess(id,{...b,scopeStudentDisabilityCourse:'above9'},l).status,'need_more_info');
  assert.equal(assess(id,{...b,scopeStudentDisabilityCourse:'above9',scopeStudentDisabilityPass:'no'},l).status,'not_eligible');
  assert.equal(assess(id,{...b,scopeStudentDisabilityCourse:'above9',scopeStudentDisabilityPass:'yes'},l).status,'verify_official');
  const m={state:'Tamil Nadu',age:35,gender:'male',occupation:'daily_wage',scopeSCST:'yes',scopeLandlessAgriculturalLabour:'yes',scopeManninIncome:'yes',scopeManninSeller:'yes',scopeManninLand:'yes'};
  assert.equal(assess('tn-mannin-magal',m,l).status,'need_more_info');
  assert.equal(assess('tn-mannin-magal',{...m,scopeManninApplicant:'exception'},l).status,'verify_official');
  assert.equal(assess('tn-mannin-magal',{...m,scopeManninApplicant:'other'},l).status,'not_eligible');
  const solar={state:'Tamil Nadu',scopeFarmOwnLease:'yes',scopeSolarOutsideChennai:'yes',scopeSolarWater:'yes',scopeSolarElectric:'no',scopeSolarCapacity:'yes'};
  assert.equal(assess('tn-solar-pumpset',{...solar,scopeSolarRoute:'other'},l).status,'need_more_info');
  assert.equal(assess('tn-solar-pumpset',{...solar,scopeSolarRoute:'diesel'},l).status,'verify_official');
  assert.equal(assess('tn-solar-pumpset',{...solar,scopeSolarRoute:'safe',scopeSolarElectric:'yes'},l).status,'not_eligible');
  assert.equal(assess('tn-micro-irrigation',{state:'Tamil Nadu',scopeFarmOwnLease:'yes',scopeFarmPumping:'yes',occupation:'other'},l).status,'verify_official');
  assert.equal(assess('tn-farm-mechanisation',{state:'Tamil Nadu',scopeMechanisationOwnLand:'yes'},l).status,'need_more_info');
 }
});

test('regional scholarship and women checks use honest domicile, income and category facts',()=>{
 const assess=(id,p,l)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(l)+')');
 for(const l of ['en','ta','hi']){
  const ml={state:'Tamil Nadu',occupation:'student',scopeMeghalayaDomicile:'yes',scopeMeghalayaCourse:'yes'};
  assert.equal(assess('meghalaya-cm-scholarship',ml,l).status,'verify_official');
  assert.equal(assess('meghalaya-cm-scholarship',{...ml,scopeMeghalayaDomicile:'no'},l).status,'not_eligible');
  const gj={state:'Gujarat',age:70,gender:'female',scopeGangaNotRemarried:'yes'};
  assert.equal(assess('gj-ganga-swarupa',gj,l).status,'need_more_info');
  assert.equal(assess('gj-ganga-swarupa',{...gj,scopeGangaIncome:'urbanYes'},l).status,'verify_official');
  assert.equal(assess('gj-ganga-swarupa',{...gj,scopeGangaIncome:'ruralNo'},l).status,'not_eligible');
  const kl={state:'Kerala',age:30,gender:'female',scopeSaranyaLive:'yes',scopeSaranyaIncome:'yes',scopeCurrentlyEmployed:'no',scopeSaranyaProject:'yes',scopeSaranyaCategory:'unmarried'};
  assert.equal(assess('kl-saranya',kl,l).status,'need_more_info');
  assert.equal(assess('kl-saranya',{...kl,scopeSaranyaApr30:'no'},l).status,'not_eligible');
  assert.equal(assess('kl-saranya',{...kl,scopeSaranyaApr30:'yes'},l).status,'verify_official');
  assert.equal(assess('kl-saranya',{...kl,scopeSaranyaCategory:'disability'},l).status,'verify_official');
  assert.equal(assess('kl-saranya',{...kl,gender:'male',scopeSaranyaCategory:'widow'},l).status,'not_eligible');
 }
});

test('Annan Seer uses actual bride family facts and district goat notice does not imply statewide intake',()=>{
 const id='tn-annan-seer';const all=read('SCOPED_RULE_SCHEMES["tn-annan-seer"]');
 for(const l of ['en','ta','hi']){
  const check=p=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES["tn-annan-seer"],'+JSON.stringify(l)+')');
  assert.equal(check({state:'Tamil Nadu',age:25,annualFamilyIncome:100000,gender:'female'}).status,'need_more_info');
  assert.equal(check({state:'Tamil Nadu',age:55,gender:'male',...all,incomeTaxpayer:'yes'}).status,'verify_official');
  assert.equal(check({state:'Tamil Nadu',...all,scopeAnnanLegalAge:'no'}).status,'not_eligible');
  assert.equal(check({state:'Tamil Nadu',...all,scopeAnnanWindow:'no'}).status,'not_eligible');
  assert.equal(check({state:'Tamil Nadu',...all,scopeAnnanGovFamily:'unsure'}).status,'need_more_info');
 }
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="annan-precise-tax-and-assets").summary.en'),/not every taxpayer/);
 const goat=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="vetri-goat-thoothukudi-window")');
 assert.match(goat.summary.en,/31 December 2026.*17 December 2026/);
 assert.match(goat.url,/thoothukudi.nic.in/);
});

test('livestock checks distinguish beneficiary categories, land, poultry boundary and no automatic sanction',()=>{
 const check=(id,p,l)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(l)+')');
 for(const l of ['en','ta','hi']){
  const base={state:'Tamil Nadu',age:40,residence:'rural',annualFamilyIncome:240000,scopeLivestockVillage:'yes',scopeLivestockPrior:'no',scopeLivestockEmployment:'no',scopeLivestockPoultry:'under'};
  const goat={...base,scopeGoatNoLivestock:'no',scopeGoatCategory:'familyDisability',scopeGoatLand:'home'};
  assert.equal(check('vetri-magalir-goats',goat,l).status,'verify_official');
  assert.equal(check('vetri-magalir-goats',{...goat,scopeGoatCategory:'none'},l).status,'not_eligible');
  assert.equal(check('vetri-magalir-goats',{...goat,scopeGoatLand:'other'},l).status,'not_eligible');
  assert.equal(check('vetri-magalir-goats',{...goat,scopeLivestockPoultry:'exact'},l).status,'need_more_info');
  const cow={...base,scopeCowCategory:'transgender',gender:'other',scopeCowLand:'no',scopeCowMilch:'no',scopeCowCare:'yes',scopeCowOtherAnimals:'no'};
  assert.equal(check('tn-free-milch-cow',cow,l).status,'verify_official');
  assert.equal(check('tn-free-milch-cow',{...cow,scopeCowLand:'yes'},l).status,'not_eligible');
  assert.equal(check('tn-free-milch-cow',{...cow,scopeCowOtherAnimals:'yes'},l).status,'not_eligible');
  assert.equal(check('tn-free-milch-cow',{...cow,scopeCowMilch:'yes'},l).status,'not_eligible');
 }
 const e=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="vetri-goat-thoothukudi-window")');
 assert.match(e.summary.en,/31 December 2026.*17 December 2026.*Do not assume/);
});

test('worksite accident route does not force registration, ESI death exclusion or claimant age onto other claims',()=>{
 const check=(p,l)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES["tn-uwwb-accident"],'+JSON.stringify(l)+')');
 for(const l of ['en','ta','hi']){
  const base={state:'Kerala',age:11,scopeAccidentTNBoard:'yes'};
  assert.equal(check(base,l).status,'need_more_info');
  const death={...base,scopeAccidentRoute:'worksiteDeath',scopeAccidentConstructionWork:'yes',scopeAccidentDeathESIPF:'no',scopeBoardHeirNominee:'yes'};
  assert.equal(check(death,l).status,'verify_official');
  assert.equal(check({...death,scopeAccidentDeathESIPF:'yes'},l).status,'not_eligible');
  const disability={...base,scopeAccidentRoute:'worksiteDisability',scopeAccidentConstructionWork:'yes'};
  const d=check(disability,l);
  assert.equal(d.status,'verify_official');
  assert.ok(!d.criterion_results.some(x=>['age','scopeAccidentDeathESIPF','scopeBoardHeirNominee','scopeAccidentOrdinaryLive'].includes(x.field)));
  const ordinary={...base,scopeAccidentRoute:'ordinaryDisability',scopeAccidentOrdinaryLive:'yes',scopeAccidentJobDisability:'no'};
  assert.equal(check(ordinary,l).status,'not_eligible');
  assert.equal(check({...ordinary,scopeAccidentJobDisability:'yes'},l).status,'verify_official');
 }
});

test('marriage assistance uses beneficiary facts, not claimant age, and preserves conflicting district conditions',()=>{
 const check=(id,p,l)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(l)+')');
 for(const l of ['en','ta','hi']){
  const a={state:'Kerala',age:55,gender:'male',scopeMarriageTNResidence:'yes',scopeAnnanLegalAge:'yes'};
  const m={...a,scopeWidowDaughter:'yes',scopeWidowOneDaughter:'no',scopeWidowFamilyIncome:'yes',scopeMarriagePreWindow:'later'};
  assert.equal(check('tn-maniammaiyar-widow-daughter',m,l).status,'verify_official');
  assert.equal(check('tn-maniammaiyar-widow-daughter',{...m,scopeWidowOneDaughter:'yes'},l).status,'not_eligible');
  assert.equal(check('tn-maniammaiyar-widow-daughter',{...m,scopeMarriagePreWindow:'after'},l).status,'not_eligible');
  const orphan={...a,scopeOrphanBride:'yes',scopeMarriagePreWindow:'early',annualFamilyIncome:900000};
  assert.equal(check('tn-therasa-orphan-marriage',orphan,l).status,'verify_official');
  assert.equal(check('tn-therasa-orphan-marriage',{...orphan,scopeOrphanBride:'no'},l).status,'not_eligible');
  const inter={...a,scopeIntercasteNatives:'yes',scopeIntercasteWithinTwoYears:'yes',scopeIntercasteCategories:'fcbc'};
  const r=check('tn-intercaste-marriage',inter,l);
  assert.equal(r.status,'verify_official');
  assert.ok(!r.criterion_results.some(x=>['age','income','gender','courseType'].includes(x.field)));
  assert.equal(check('tn-intercaste-marriage',{...inter,scopeIntercasteCategories:'other'},l).status,'not_eligible');
 }
});

test('district pension and Uzhavar documents are distinct, dated and cited; PICME does not double count',()=>{
 const g=id=>read('SCHEME_GUIDES['+JSON.stringify(id)+']');
 for(const id of ['tn-ignwps','tn-igndaps','tn-uzhavar-old-age-pension','tn-uzhavar-dependent-education']){
   const guide=g(id);assert.equal(guide.documentEvidence,'published');assert.equal(guide.documentsChecked,'2026-12-30');
   assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.some(x=>x.scheme==='+JSON.stringify(id)+'&&x.url==='+JSON.stringify(guide.documentsSourceUrl)+'&&x.topics.includes("documents"))'));
 }
 assert.match(g('tn-ignwps').documents.en.join(' '),/Husband’s death certificate/);
 assert.doesNotMatch(g('tn-igndaps').documents.en.join(' '),/death certificate/);
 assert.match(g('tn-igndaps').documents.en.join(' '),/UDID/);
 assert.match(g('tn-uzhavar-old-age-pension').documents.en.join(' '),/CMUPT membership card/);
 assert.match(g('tn-uzhavar-dependent-education').documents.en.join(' '),/Bonafide certificate/);
 assert.equal(g('tn-muthulakshmi-maternity').documentEvidence,'partial');
 assert.match(g('tn-muthulakshmi-maternity').documents.en.join(' '),/RCH/);
 for(const l of ['en','ta','hi']){
  const check=p=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES["tn-muthulakshmi-maternity"],'+JSON.stringify(l)+')');
  const base={state:'Kerala',age:45,gender:'male',scopeMaternityBeneficiary:'yes',scopeMRMBSTN:'yes',scopeMRMBSAge:'yes',scopeMRMBSGroup:'farmer',scopeMRMBSBirthOrder:'first'};
  const r=check(base);assert.equal(r.status,'verify_official');assert.ok(!r.criterion_results.some(x=>['age','gender'].includes(x.field)));
  assert.equal(check({...base,scopeMRMBSBirthOrder:'later'}).status,'need_more_info');
  assert.equal(check({...base,scopeMRMBSGroup:'other'}).status,'need_more_info');
  assert.equal(check({...base,scopeMRMBSAge:'no'}).status,'not_eligible');
 }
 assert.match(read('VERIFIED_SCHEMES["tn-muthulakshmi-maternity"].verification.en'),/do not add both benefit totals.*prenatal sex/);
});


test('Goa marriage exceptions and Rajasthan child eligibility isolate the beneficiary and never guess official approval',()=>{
 const assess=(id,p,l)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(l)+')');
 for(const l of ['en','ta','hi']){
  const g={state:'Tamil Nadu',age:65,gender:'male',scopeGoaMarriage:'yes',scopeGoaMarriageTime:'yes',scopeGoaLaxmiRoute:'bornGoa',scopeGoa15Years:'yes',scopeGoaParentRoute:'yes',scopeGoaParentIncome:'yes'};
  let x=assess('ga-laadli-laxmi',g,l);assert.equal(x.status,'verify_official');assert.equal(x.eligible,false);assert.ok(!x.criterion_results.some(r=>['age','gender','scopeGoaSchool7'].includes(r.field)));
  assert.equal(assess('ga-laadli-laxmi',{...g,scopeGoaLaxmiRoute:'bornOutside'},l).status,'need_more_info');
  assert.equal(assess('ga-laadli-laxmi',{...g,scopeGoaLaxmiRoute:'bornOutside',scopeGoaSchool7:'no'},l).status,'not_eligible');
  assert.equal(assess('ga-laadli-laxmi',{...g,scopeGoaLaxmiRoute:'bornOutside',scopeGoaSchool7:'yes'},l).status,'verify_official');
  assert.equal(assess('ga-laadli-laxmi',{...g,scopeGoaLaxmiRoute:'exception',scopeGoaParentIncome:'no',scopeGoa15Years:'no'},l).status,'verify_official');
  assert.equal(assess('ga-laadli-laxmi',{...g,scopeGoaMarriageTime:'no'},l).status,'not_eligible');
  const p={state:'Tamil Nadu',age:47,gender:'male',annualFamilyIncome:9999999,scopePalanharResidence:'yes',scopePalanharCategory:'yes',scopePalanharAge:'under2',scopePalanharIncome:'below'};
  x=assess('rj-palanhar',p,l);assert.equal(x.status,'verify_official');assert.ok(!x.criterion_results.some(r=>['age','income','scopePalanharAttendance'].includes(r.field)));
  assert.equal(assess('rj-palanhar',{...p,scopePalanharAge:'six17'},l).status,'need_more_info');
  assert.equal(assess('rj-palanhar',{...p,scopePalanharAge:'six17',scopePalanharAttendance:'yes'},l).status,'verify_official');
  assert.equal(assess('rj-palanhar',{...p,scopePalanharIncome:'equal'},l).status,'need_more_info');
  assert.equal(assess('rj-palanhar',{...p,scopePalanharIncome:'above'},l).status,'not_eligible');
  assert.equal(assess('rj-palanhar',{...p,scopePalanharAge:'adult'},l).status,'not_eligible');
 }
});

test('employment relief and disabled unemployment documents differ with source-backed conditional affidavit',()=>{
 const g=id=>read('SCHEME_GUIDES['+JSON.stringify(id)+']');
 const a=g('tn-unemployment-assistance'),b=g('tn-disability-unemployment-assistance');
 assert.equal(a.documentEvidence,'published');assert.equal(b.documentEvidence,'published');
 assert.match(a.documents.en.join(' '),/Family income certificate from VAO/);
 assert.match(a.documents.en.join(' '),/enrolment slip.*alternate ID/);
 assert.doesNotMatch(a.documents.en.join(' '),/Disability priority certificate/);
 assert.match(b.documents.en.join(' '),/Disability priority certificate/);
 assert.match(b.documents.en.join(' '),/older than 45: self-affidavit/);
 assert.match(b.documents.en.join(' '),/No parental income certificate as an eligibility condition/);
 for (const id of ['tn-unemployment-aadhaar-alternatives','tn-disability-unemployment-self-declaration'])assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.some(x=>x.id==='+JSON.stringify(id)+'&&x.topics.includes("documents"))'));
});

test('widow remarriage and maintenance disability threshold conflicts remain unresolved without claimant age or income assumptions',()=>{
 const check=(id,p,l)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(l)+')');
 for(const l of ['en','ta','hi']){
  const w={state:'Kerala',age:60,gender:'male',annualFamilyIncome:9999999,scopeMarriageTNResidence:'yes',scopeRemarriageWidow:'yes',scopeRemarriageGroomFirst:'yes',scopeRemarriageBrideAge:'twentyPlus',scopeRemarriageGroomAge:'twentyone39',scopeRemarriageWindow:'within'};
  assert.equal(check('tn-dharmambal-remarriage',w,l).status,'verify_official');
  assert.equal(check('tn-dharmambal-remarriage',{...w,scopeRemarriageBrideAge:'eighteen19'},l).status,'need_more_info');
  assert.equal(check('tn-dharmambal-remarriage',{...w,scopeRemarriageGroomAge:'forty'},l).status,'need_more_info');
  assert.equal(check('tn-dharmambal-remarriage',{...w,scopeRemarriageGroomAge:'under21'},l).status,'not_eligible');
  assert.equal(check('tn-dharmambal-remarriage',{...w,scopeRemarriageWindow:'future'},l).status,'need_more_info');
  assert.equal(check('tn-dharmambal-remarriage',{...w,scopeRemarriageWindow:'late'},l).status,'not_eligible');
  const d={state:'Kerala',age:21,gender:'female',annualFamilyIncome:999999,scopeMaintTN:'yes',scopeMaintCertificate:'yes',scopeMaintGroup:'intellectual',scopeMaint40:'above',scopeMaintRevenue:'no'};
  let a=check('tn-disability-maintenance',d,l);assert.equal(a.status,'verify_official');assert.ok(!a.criterion_results.some(r=>['age','income','scopeMaint75'].includes(r.field)));
  assert.equal(check('tn-disability-maintenance',{...d,scopeMaint40:'equal'},l).status,'need_more_info');
  assert.equal(check('tn-disability-maintenance',{...d,scopeMaintRevenue:'yes'},l).status,'not_eligible');
  a=check('tn-disability-maintenance',{...d,scopeMaintGroup:'autism',scopeMaintRevenue:'yes'},l);assert.equal(a.status,'verify_official');assert.ok(!a.criterion_results.some(r=>r.field==='scopeMaintRevenue'));
  assert.equal(check('tn-disability-maintenance',{...d,scopeMaintGroup:'severe',scopeMaint75:'equal'},l).status,'need_more_info');
  assert.equal(check('tn-disability-maintenance',{...d,scopeMaintGroup:'severe',scopeMaint75:'above'},l).status,'verify_official');
 }
});

test('NATS distinguishes ordinary graduate registration from sandwich and individual job advertising',()=>{
 const check=(p,l)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES["national-apprenticeship-nats"],'+JSON.stringify(l)+')');
 for(const l of ['en','ta','hi']){
  const p={age:20,occupation:'student',scopeNATSQualification:'passed',scopeNATSWithin5:'yes',scopeNATSPrevious:'no',scopeNATSExperience:'no'};
  let a=check(p,l);assert.equal(a.status,'verify_official');assert.equal(a.eligible,false);
  assert.equal(check({...p,scopeNATSQualification:'notYet'},l).status,'not_eligible');
  a=check({...p,scopeNATSQualification:'sandwich'},l);assert.equal(a.status,'need_more_info');assert.ok(!a.criterion_results.some(x=>x.field==='scopeNATSWithin5'));
  assert.equal(check({...p,scopeNATSWithin5:'no'},l).status,'not_eligible');
  assert.equal(check({...p,scopeNATSPrevious:'yes'},l).status,'not_eligible');
  assert.equal(check({...p,scopeNATSExperience:'yes'},l).status,'not_eligible');
  assert.equal(check({...p,scopeNATSExperience:'unsure'},l).status,'need_more_info');
  assert.ok(!check(p,l).criterion_results.some(r=>['occupation','age','income'].includes(r.field)));
 }
});

test('Chandigarh pension uses administering department and form rather than another state thresholds',()=>{
 const g=read('SCHEME_GUIDES["ch-old-age-pension"]');
 assert.equal(g.documentEvidence,'published');assert.match(g.documentsSourceUrl,/chdsw.gov.in.*Pension_Old/);
 assert.match(g.documents.en.join(' '),/signed self-undertaking/);assert.match(g.documents.en.join(' '),/Tehsildar verification/);assert.match(g.documents.en.join(' '),/PMO age assessment/);
 for(const l of ['en','ta','hi']){
  const p={age:19,state:'Tamil Nadu',gender:'male',scopeChOldAge60:'yes',scopeChOldAgeResidence:'more',scopeChIncome150:'yes'};
  const check=q=>read('checkEligibility('+JSON.stringify(q)+',VERIFIED_SCHEMES["ch-old-age-pension"],'+JSON.stringify(l)+')');
  assert.equal(check(p).status,'verify_official');assert.equal(check(p).eligible,false);
  assert.equal(check({...p,scopeChOldAgeResidence:'exact'}).status,'need_more_info');
  assert.equal(check({...p,scopeChOldAgeResidence:'less'}).status,'not_eligible');
  assert.equal(check({...p,scopeChIncome150:'no'}).status,'need_more_info');
  assert.equal(check({...p,scopeChOldAge60:'no'}).status,'not_eligible');
 }
});

test('refill linkage and Assam household nomination remain distinct; no automatic entitlement',()=>{
 const check=(id,p,l)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES['+JSON.stringify(id)+'],'+JSON.stringify(l)+')');
 for(const l of ['en','ta','hi']){
  const a={age:21,state:'Tamil Nadu',scopeDeepamRice:'yes',scopeDeepamLPG:'yes',scopeDeepamKYC:'yes'};
  assert.equal(check('ap-deepam2',a,l).status,'verify_official');assert.equal(check('ap-deepam2',a,l).eligible,false);
  assert.equal(check('ap-deepam2',{...a,scopeDeepamLPG:'no'},l).status,'not_eligible');assert.equal(check('ap-deepam2',{...a,scopeDeepamKYC:'no'},l).status,'need_more_info');
  const o={state:'Kerala',gender:'male',age:32,scopeOruResidence:'yes',scopeOruNomination:'pwd',scopeOruCard:'yes',scopeOruBankKYC:'yes',scopeOruPublicExclusion:'no',scopeOruProfessionExclusion:'no',scopeOruAssetExclusion:'no'};
  let r=check('assam-orunodoi',o,l);assert.equal(r.status,'verify_official');assert.ok(!r.criterion_results.some(x=>['gender','scopeOruInclusion'].includes(x.field)));
  assert.equal(check('assam-orunodoi',{...o,scopeOruNomination:'woman'},l).status,'need_more_info');
  assert.equal(check('assam-orunodoi',{...o,scopeOruNomination:'woman',scopeOruInclusion:'lowIncome'},l).status,'verify_official');
  assert.equal(check('assam-orunodoi',{...o,scopeOruNomination:'woman',scopeOruInclusion:'none'},l).status,'not_eligible');
  assert.equal(check('assam-orunodoi',{...o,scopeOruCard:'no'},l).status,'not_eligible');
  assert.equal(check('assam-orunodoi',{...o,scopeOruBankKYC:'no'},l).status,'need_more_info');
  assert.equal(check('assam-orunodoi',{...o,scopeOruProfessionExclusion:'yes'},l).status,'not_eligible');
  r=check('assam-orunodoi',{...o,scopeOruNomination:'exception',scopeOruCard:'no'},l);assert.equal(r.status,'need_more_info');assert.ok(!r.criterion_results.some(x=>x.field==='scopeOruCard'));
 }
});

test('Punjab Aashirwad uses bride and applicant facts and routes conflicting boundary to official review',()=>{
 const check=(p,l)=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES["punjab-aashirwad"],'+JSON.stringify(l)+')');
 for(const l of ['en','ta','hi']){
  const p={age:19,gender:'male',state:'Tamil Nadu',annualFamilyIncome:999999,scopePunjabBride18:'yes',scopePunjabDomicile:'yes',scopePunjabMarriageRoute:'listed',scopePunjabIncome:'below'};
  const a=check(p,l);assert.equal(a.status,'verify_official');assert.equal(a.eligible,false);
  assert.ok(!a.criterion_results.some(r=>['age','gender','income','state'].includes(r.field)));
  assert.equal(check({...p,scopePunjabBride18:'no'},l).status,'not_eligible');
  assert.equal(check({...p,scopePunjabIncome:'equal'},l).status,'need_more_info');
  assert.equal(check({...p,scopePunjabIncome:'above'},l).status,'not_eligible');
  assert.equal(check({...p,scopePunjabMarriageRoute:'other'},l).status,'need_more_info');
 }
 assert.equal(read('SCHEME_GUIDES["punjab-aashirwad"].documentEvidence'),'partial');
 assert.equal(read('VERIFIED_SCHEMES["ka-anna-bhagya"].browseOnly'),false);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="ka-ab-roster-note").summary.en'),/at least four/);
});

test('DIC published enterprise checklists distinguish income affidavit, driving licence and premises evidence',()=>{
 const u=read('SCHEME_GUIDES["tn-uyegp"]'),a=read('SCHEME_GUIDES["tn-aabcs"]');
 assert.equal(u.documentEvidence,'published');assert.equal(a.documentEvidence,'published');
 assert.match(u.documentsSourceUrl,/2025012184.pdf#page=1/);
 assert.match(a.documentsSourceUrl,/2025012184.pdf#page=4/);
 assert.match(u.documents.en.join(' '),/Notary-attested family income affidavit/);
 assert.match(u.documents.en.join(' '),/Driving licence only if/);
 assert.doesNotMatch(a.documents.en.join(' '),/income affidavit|Driving licence/);
 assert.match(a.documents.en.join(' '),/land record or rental agreement/);
 assert.doesNotMatch(u.documents.en.join(' '),/land record or rental agreement/);
 for(const id of ['tn-uyegp-dic2025-checklist','tn-aabcs-dic2025-checklist']) assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.some(x=>x.id==='+JSON.stringify(id)+')'));
});

test('PM Vishwakarma registration target reached does not mean new applications guaranteed or closed',()=>{
 const scheme=read('VERIFIED_SCHEMES["pm-vishwakarma"]');
 assert.match(scheme.statusSourceUrl,/159998/);
 assert.match(scheme.description.en,/30 lakh registration target was achieved/);
 assert.match(read('SCHEME_GUIDES["pm-vishwakarma"].apply.en[0]'),/whether fresh applications are being accepted/);
 assert.match(read('applicationStatusText(VERIFIED_SCHEMES["pm-vishwakarma"],"en")'),/fresh intake is not confirmed/);
 assert.equal(scheme.browseOnly,false);
 const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>["pmv-current-registration-target","pmv-registration-cap-committee"].includes(x.id))');
 assert.equal(rows.length,2);assert.ok(rows.every(r=>r.topics.includes("status")&&r.summary.en&&r.summary.ta&&r.summary.hi));
 assert.match(rows[0].summary.en,/does not establish that new enrolment slots remain open/);
});

test('local chat pulls explicit best current reviewed document source before older same-topic evidence',()=>{
 for(const l of ['en','ta','hi']){
  for(const [query,expected] of [
   ['UYEGP documents','2025012184.pdf#page=1'],
   ['Annal Ambedkar Business Champions Scheme documents','2025012184.pdf#page=4'],
   ['PM Vishwakarma still open','159998']
  ]){
   read('localSchemeAnswer('+JSON.stringify(query)+','+JSON.stringify(l)+')');
   const evidence=read('lastGroundedAnswer.links.filter(x=>x.label.includes(" · "))');
   assert.ok(evidence.length,query);
   assert.ok(evidence[0].url.includes(expected),query+' '+l+' '+JSON.stringify(evidence));
  }
 }
});

test('three district-published lists retain unique tailoring, student and disability travel requirements',()=>{
 const d=id=>read('SCHEME_GUIDES['+JSON.stringify(id)+']');
 const a=d('tn-bc-sewing-machine'),b=d('tn-rural-girls-incentive'),c=d('tn-disability-bus-concession');
 for(const g of [a,b,c]){assert.equal(g.documentEvidence,'published');assert.match(g.documentsSourceSection,/district-published checklist/)}
 assert.match(a.documents.en.join(' '),/Tailoring training certificate/);
 assert.match(a.documents.en.join(' '),/Two applicant photographs/);
 assert.match(b.documents.en.join(' '),/Class III–VI/);
 assert.match(c.documents.en.join(' '),/UDID card/);
 assert.match(c.documents.en.join(' '),/excludes visually impaired/);
 assert.equal(read('VERIFIED_SCHEMES["tn-disability-bus-concession"].browseOnly'),true);
});

test('garden terms screen permanent residents and own-home use without gender, income or ownership assumption',()=>{
 const id='tn-vetri-illatharasi-home-garden';
 assert.match(read('applicationStatusText(VERIFIED_SCHEMES["tn-vetri-illatharasi-home-garden"],"en")'),/payment does not guarantee allotment/);
 for(const l of ['en','ta','hi']){
  const p={state:'Kerala',age:25,gender:'male',annualFamilyIncome:9999999,scopeGardenResident:'yes',scopeGardenHomeUse:'yes',scopeGardenOwnContact:'yes',scopeGardenKit:'standard'};
  const assess=q=>read('checkEligibility('+JSON.stringify(q)+',VERIFIED_SCHEMES["'+id+'"],'+JSON.stringify(l)+')');
  const a=assess(p);assert.equal(a.status,'verify_official');assert.equal(a.eligible,false);
  assert.ok(!a.criterion_results.some(x=>['age','gender','income','state','scopeGardenPrereq'].includes(x.field)));
  assert.equal(assess({...p,scopeGardenResident:'no'}).status,'not_eligible');
  assert.equal(assess({...p,scopeGardenHomeUse:'no'}).status,'not_eligible');
  assert.equal(assess({...p,scopeGardenOwnContact:'no'}).status,'need_more_info');
  assert.equal(assess({...p,scopeGardenKit:'shade',scopeGardenPrereq:'applied'}).status,'need_more_info');
  assert.equal(assess({...p,scopeGardenKit:'shade',scopeGardenPrereq:'none'}).status,'not_eligible');
  assert.equal(assess({...p,scopeGardenKit:'shade',scopeGardenPrereq:'received'}).status,'verify_official');
 }
});

test('PMFBY accepts tenant or sharecropper interest, requires notified crop and timely enrollment, never approves coverage',()=>{
 const id='pm-fasal-bima';
 for(const l of ['en','ta','hi']){
  const p={state:'Bihar',age:25,gender:'female',occupation:'student',annualFamilyIncome:9999999,scopeCropInsurable:'yes',scopeCropNotified:'yes',scopeCropWithin:'yes',scopeCropProof:'yes'};
  const assess=q=>read('checkEligibility('+JSON.stringify(q)+',VERIFIED_SCHEMES["'+id+'"],'+JSON.stringify(l)+')');
  const a=assess(p);assert.equal(a.status,'verify_official');assert.equal(a.eligible,false);
  assert.ok(!a.criterion_results.some(x=>['age','gender','income','state','occupation','familyLand'].includes(x.field)));
  assert.equal(assess({...p,scopeCropNotified:'no'},l).status,'not_eligible');
  assert.equal(assess({...p,scopeCropWithin:'no'},l).status,'not_eligible');
  assert.equal(assess({...p,scopeCropProof:'no'},l).status,'need_more_info');
 }
 assert.equal(read('SCHEME_GUIDES["pm-fasal-bima"].documentEvidence'),'partial');
 assert.equal(read('OFFICIAL_APPLICATION_TUTORIAL_PAGES["pm-fasal-bima"][0].kind'),'page');
 assert.equal(read('OFFICIAL_APPLICATION_TUTORIAL_PAGES["pm-fasal-bima"][0].url'),'https://pmfby.gov.in/lms/');
 assert.match(read('OFFICIAL_APPLICATION_TUTORIAL_PAGES["pm-fasal-bima"][0].scope.en'),/video and its playback were not independently verified/);
});


test('PDMC published district checklist and PMFBY local crop docs remain distinct',()=>{
 const g=read('SCHEME_GUIDES["tn-micro-irrigation"]');
 assert.equal(g.documentEvidence,'published');assert.match(g.documentsSourceUrl,/krishnagiri\.nic\.in/);
 assert.match(g.documents.en.join(' '),/FMB sketch/);assert.match(g.documents.en.join(' '),/seven-year lease/);assert.match(g.documents.en.join(' '),/current district/);
 const crop=read('SCHEME_GUIDES["pm-fasal-bima"]');assert.equal(crop.documentEvidence,'partial');
 const r=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="pmfby-erode-docs")');assert.match(r.url,/erode\.nic\.in/);assert.match(r.summary.en,/not a universal national list/);
});


test('Kerala Sthree Suraksha respects official age boundary, employment and gender inclusion',()=>{
 for(const l of ['en','ta','hi']){
  const assess=p=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES["kl-sthree-suraksha"],'+JSON.stringify(l)+')');
  const p={age:40,state:'Kerala',gender:'other',occupation:'daily_wage',scopeSSResidence:'yes',scopeSSCard:'yes',scopeSSPension:'no',scopeSSWoman:'yes',scopeSSGovJob:'none'};
  assert.equal(assess(p).status,'verify_official');assert.equal(assess(p).eligible,false);
  assert.equal(assess({...p,age:34}).status,'not_eligible');assert.equal(assess({...p,age:61}).status,'not_eligible');
  assert.ok(assess({...p,age:60}).criterion_results.some(c=>c.field==='age'&&c.status==='official_check'));
  assert.ok(assess({...p,scopeSSGovJob:'daily'}).criterion_results.some(c=>c.field==='scopeSSGovJob'&&c.status==='official_check'));
  assert.equal(assess({...p,scopeSSGovJob:'permanent'}).status,'not_eligible');
  assert.equal(assess({...p,scopeSSPension:'yes'}).status,'not_eligible');
  assert.equal(assess({...p,scopeSSWoman:'unsure'}).status,'need_more_info');
  assert.ok(!assess({...p,gender:'female',scopeSSWoman:undefined}).missing_fields.includes('scopeSSWoman'));
 }
 assert.equal(read('SCHEME_GUIDES["kl-sthree-suraksha"].documentEvidence'),'published');
 assert.match(read('SCHEME_GUIDES["kl-sthree-suraksha"].documents.en.join(" ")'),/Self-attested declaration/);
});


test('NHIS 2026 current claim checklists keep employee DDO and pension TO/PPO separate',()=>{
 const e=read('SCHEME_GUIDES["tn-nhis-employee-2026"]'),p=read('SCHEME_GUIDES["tn-nhis-pensioner-2026"]');
 assert.equal(e.documentEvidence,'published');assert.equal(p.documentEvidence,'published');
 assert.match(e.documentsSourceUrl,/122/);assert.match(p.documentsSourceUrl,/123/);
 assert.match(e.documents.en.join(' '),/complete itemized hospital bill/);assert.match(p.documents.en.join(' '),/IFHRMS ID number/);
 assert.match(e.apply.en.join(' '),/DDO.*60 days.*90 days/);assert.match(p.apply.en.join(' '),/TO\/PPO.*60 days.*90 days/);
 assert.ok(read('JANMITRA_OFFICIAL_EVIDENCE.some(x=>x.id==="nhis-employee-2026-claim-docs"&&x.preferredTopics.includes("documents"))'));
});


test('Palanhar source separates caregiver, child and conditional category certificates; Haryana proactive route is not a generic paper form',()=>{
 const g=read('SCHEME_GUIDES["rj-palanhar"]');assert.equal(g.documentEvidence,'published');assert.match(g.documentsSourceUrl,/202402061159256361/);
 const s=g.documents.en.join(' ');assert.match(s,/Shala Darpan/);assert.match(s,/PDS beneficiaries/);assert.match(s,/court sentence order/);assert.match(s,/40% or more/);assert.match(s,/Only the applicable child category/);
 const h=read('SCHEME_GUIDES["haryana-old-age-samman"]');assert.equal(h.documentEvidence,'partial');assert.match(h.apply.en.join(' '),/CRID.*SEWA automatically/);
});

test('Dec 30 current KSWDC closed cycle, Krishi scholarship docs, hostel exception and farm land records are source-specific',()=>{
 const u=read('VERIFIED_SCHEMES["ka-udyogini"]');assert.equal(u.browseOnly,true);
 assert.match(u.statusSourceUrl,/30-11-2026/);assert.match(read('applicationStatusText(VERIFIED_SCHEMES["ka-udyogini"],"en")'),/ended 30 November 2026/);
 const k=read('SCHEME_GUIDES["od-krishi-vidya"]');assert.equal(k.documentEvidence,'published');assert.match(k.documents.en.join(' '),/CM-KISAN beneficiary ID/);assert.match(k.documents.en.join(' '),/last passed examination/);
 const h=read('SCHEME_GUIDES["tn-bc-welfare-hostels"]');assert.equal(h.documentEvidence,'published');assert.match(h.documents.en.join(' '),/original enrolment slip/);assert.match(h.documents.en.join(' '),/OTP\/TOTP/);
 const f=read('SCHEME_GUIDES["tn-farm-mechanisation"]');assert.equal(f.documentEvidence,'partial');assert.match(f.documents.en.join(' '),/Patta, Chitta and Adangal/);
 assert.equal(read('OFFICIAL_APPLICATION_VIDEOS["ujjwala"]'),undefined);
 assert.equal(read('OFFICIAL_APPLICATION_VIDEOS["national-apprenticeship-naps2"].length'),2);
 assert.equal(read('OFFICIAL_APPLICATION_TUTORIAL_PAGES["od-krishi-vidya"][0].kind'),'page');
 assert.equal(read('Object.keys(OFFICIAL_APPLICATION_VIDEOS).length'),14);
});

test('offline main overview preserves exact scheme-scoped source text and citations in all three locales',()=>{
 for(const lang of ['en','ta','hi']){
  const result=read('(()=>{const ids=["pm-kisan","tn-twees","pm-vishwakarma"];return localMainRagResult(new Map(ids.map(id=>[id,{retrieval:{passages:JANMITRA_OFFICIAL_EVIDENCE.filter(r=>r.scheme===id)}}])),'+JSON.stringify(lang)+')})()');
  assert.equal(result.mode,'retrieval');assert.equal(result.unindexed.length,0);assert.equal(result.items.length,3);
  for(const item of result.items){
   const rows=read('mainRagRows({retrieval:{passages:JANMITRA_OFFICIAL_EVIDENCE.filter(r=>r.scheme==='+JSON.stringify(item.scheme_id)+')}},'+JSON.stringify(lang)+')');
   assert.ok(rows.length>0);assert.equal(item.sources.length,rows.length);assert.equal(item.claims.length,rows.length);
   for(let i=0;i<rows.length;i++){
    const row=rows[i],source=item.sources[i],claim=item.claims[i];
    assert.equal(source.id,row.id);assert.equal(source.text,row.summary[lang]);assert.equal(source.source_url,row.url);assert.equal(source.checked,row.checked);assert.equal(source.source_section,row.section);
    assert.equal(claim.citations.length,1);assert.equal(claim.citations[0],row.id);assert.equal(claim.text,row.summary[lang]);
   }
  }
  assert.ok(read('MAIN_RAG_COPY['+JSON.stringify(lang)+'].local'));
 }
});

test('TNEA waiver routes have distinct required evidence and widow checklist retains conditional proofs',()=>{
 const w=read('SCHEME_GUIDES["kl-widow-pension"]');assert.equal(w.documentEvidence,'published');assert.match(w.documents.en.join(' '),/at least two years/);assert.match(w.documents.en.join(' '),/EPF pension below/);
 const a=read('SCHEME_GUIDES["tn-aicte-tfw"]'),b=read('SCHEME_GUIDES["tn-govt-school-75-fee-waiver"]');
 assert.equal(a.documentEvidence,'published');assert.equal(b.documentEvidence,'published');assert.match(a.documents.en[0],/income below ₹8 lakh/);assert.match(b.documents.en[0],/classes 6–12/);
 assert.match(b.documents.en.join(' '),/does not itself require first-graduate status/);assert.match(a.documents.en.join(' '),/Government school history only for separate 7.5% reservation/);
});

test('every catalogue document source binds to its own indexed scheme; insurance and TNEA application topics distinct',()=>{
 const gaps=read('Object.values(VERIFIED_SCHEMES).filter(s=>!JANMITRA_OFFICIAL_EVIDENCE.some(r=>r.scheme===s.id&&r.topics.includes("documents")&&r.url===SCHEME_GUIDES[s.id].documentsSourceUrl)).map(s=>s.id)');
 assert.equal(gaps.length,0);
 const j=read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="pmjjby-rule-entry-benefit")');
 const p=read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="pmsby-rule-entry-benefit")');
 assert.match(j.summary.en,/₹436/);assert.match(p.summary.en,/₹20 annual premium/);assert.match(p.summary.en,/₹1 lakh/);assert.match(j.summary.en,/age 55/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="pmjjby-rule-apply").summary.en'),/first 30 days/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="tn-tfw-admission-route").summary.en'),/Tuition only/);
});


test('official KASP roster and tribal medical fee evidence does not enable automatic screening',()=>{
 for(const id of ['kl-kasp','tn-tribal-scholarship']){
  assert.equal(read('Boolean(VERIFIED_SCHEMES['+JSON.stringify(id)+'].discoveryOnly||VERIFIED_SCHEMES['+JSON.stringify(id)+'].browseOnly)'),true);
 }
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="kl-kasp-epep-route").summary.en'),/income alone does not establish coverage/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="tribal-special-medical-current").summary.en'),/₹6 lakh.*no automatic grant/);
 assert.match(read('SCHEME_GUIDES["pm-surya-ghar"].apply.en[0]'),/72 lakh.*28 lakh.*No fresh direct slot confirmed.*only the national portal/);
});

test('DDU-GKY 2.0 distinguishes entry age, completion age, household and actual registration proof',()=>{
 const guide=read('SCHEME_GUIDES["ddu-gky"]');
 assert.equal(guide.documentEvidence,'published');
 assert.match(guide.documentsSourceUrl,/ncs\.gov\.in\/deenDayalGrameenScheme/);
 for(const lang of ['en','ta','hi']){
  assert.match(guide.documents[lang].join(' '),/15/);
  assert.match(guide.documents[lang].join(' '),/18/);
  assert.match(guide.documents[lang].join(' '),/OTP/);
  assert.match(guide.apply[lang].join(' '),/250/);
  const result=read('checkEligibility({age:17,occupation:"unemployed",gender:"female",residence:"rural"},VERIFIED_SCHEMES["ddu-gky"],'+JSON.stringify(lang)+')');
  assert.equal(result.status,'verify_official');
  assert.ok(result.criterion_results.some(r=>r.status==='official_check'&&r.reason.includes('18')));
 }
 assert.match(guide.documents.en.join(' '),/at least 15 days/);
 const rseti=read('SCHEME_GUIDES.rseti');
 assert.match(rseti.documents.en.join(' '),/registration ID/);
 assert.equal(rseti.documentEvidence,'partial');
 assert.doesNotMatch(rseti.documents.en.join(' '),/250/);
});

test('Haryana updated pension exception, route-specific documents and training-centre enrolment stay cautious',()=>{
 const h=read('VERIFIED_SCHEMES["haryana-old-age-samman"]');
 const g=read('SCHEME_GUIDES["haryana-old-age-samman"]');
 assert.equal(g.documentEvidence,'partial');
 assert.match(g.documents.en.join(' '),/voter ID issued by 2017/);
 assert.match(g.documents.en.join(' '),/self-declaration/);
 for(const lang of ['en','ta','hi']){
   const check=p=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES["haryana-old-age-samman"],'+JSON.stringify(lang)+')');
   const base={age:60,state:'Haryana',occupation:'retired'};
   for(const pension of [undefined,0,3000,3200,5000]){
     // Pension amount is not an input supported by this screening. None of these values can automatically approve/reject the exception.
     const result=check({...base,pensionAmount:pension});
     assert.equal(result.status,'verify_official');
     assert.equal(result.eligible,false);
     assert.ok(result.unchecked_fields.includes('sourceRules'));
     assert.match(result.explanation,/2024/);
   }
   assert.equal(check({...base,age:59}).status,'not_eligible');
   assert.equal(check({...base,state:'Tamil Nadu'}).status,'not_eligible');
   assert.equal(check({state:'Haryana'}).status,'need_more_info');
   assert.ok(h.verification[lang]);
   assert.ok(g.documents[lang].length>=4);
 }
 const exception=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="hr-oas-pension-difference")');
 assert.match(exception.summary.en,/only the difference/);
 assert.match(exception.url,/202407091260933721/);
 assert.match(read('SCHEME_GUIDES["tn-tabcedco-group"].documents.en.join(" ")'),/two passport-size photos.*bank passbook copy/);
 assert.equal(read('SCHEME_GUIDES["tn-tabcedco-group"].documentEvidence'),'published');
 assert.match(read('SCHEME_GUIDES["pmkvy"].apply.en.join(" ")'),/up to five.*accept the training centre/);
 assert.equal(read('SCHEME_GUIDES["pmkvy"].documentEvidence'),'partial');
});

test('Haryana SARAL alternate age proof is stated without a mandatory universal paper checklist',()=>{
 const source=read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==="hr-oas-saral-age-proof")');
 assert.match(source.url,/#page=1$/);assert.match(source.summary.en,/two-doctor civil-hospital age assessment/);
 assert.match(read('SCHEME_GUIDES["haryana-old-age-samman"].documents.en.join(" ")'),/Class 5\/8\/10/);
});

test('Farm identity exception is cited for each named scheme, distinct from official eligibility',()=>{
 for(const [id,evidence,page,status] of [
 ['tn-solar-pumpset','tn-solar-pump-aadhaar-alternatives','6','partial'],
 ['tn-farm-mechanisation','tn-farm-smam-aadhaar-alternatives','6','partial'],
 ['tn-micro-irrigation','tn-pdmc-aadhaar-alternatives','4','published']]){
  const g=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
  assert.equal(g.documentEvidence,status);
  const row=read('JANMITRA_OFFICIAL_EVIDENCE.find(r=>r.id==='+JSON.stringify(evidence)+')');
  assert.equal(row.scheme,id);
  assert.equal(row.url,'https://stationeryprinting.tn.gov.in/extraordinary/2022/389_Ex_II_1.pdf#page='+page);
  assert.match(row.summary.en,/enrolment slip plus one listed ID/);
  for(const lang of ['en','ta','hi']){
   assert.ok(g.documents[lang].includes(row.summary[lang]));
   assert.match(row.summary[lang],/OTP\/TOTP/);
  }
 }
});

test('Dec 31 official hostel route checklist, local exceptions and fresh campus scholarship docs remain source scoped',()=>{
 const h=read('SCHEME_GUIDES["tn-bc-welfare-hostels"]'),p=read('SCHEME_GUIDES["tn-bc-postmatric"]');
 assert.equal(h.documentEvidence,'published');assert.equal(p.documentEvidence,'published');assert.match(p.documentsSourceSection,/not a statewide or renewal checklist/);assert.match(h.documentsSourceUrl,/cuddalore/);
 for(const lang of ['en','ta','hi']){assert.ok(h.documents[lang].length>=5);assert.match(p.documents[lang].join(' '),/2026/);assert.match(p.documents[lang].join(' '),/UMIS/);}
 assert.match(h.documents.en.join(' '),/after hostel admission/);assert.match(h.documents.en.join(' '),/parents’ declaration/);assert.match(h.documents.en.join(' '),/school transfer certificate/);
 assert.equal(read('OFFICIAL_APPLICATION_VIDEOS["od-cm-kisan"][0].id'),'23OLHZ7yFtg');
 assert.equal(read('OFFICIAL_APPLICATION_VIDEOS["kl-sthree-suraksha"][0].id'),'PeaHBjklQGg');
 assert.match(read('SCHEME_GUIDES["tn-tribal-scholarship"].documents.en.join(" ")'),/not a verified separate/);
});

test('PMMY lender routes and Kerala prerequisite lists stay scoped and source grounded',()=>{
 const m=read('SCHEME_GUIDES.mudra');
 assert.equal(m.documentEvidence,'published');
 assert.match(m.documents.en.join(' '),/Bank of Baroda.*Other lenders may differ/);
 assert.match(m.documents.en.join(' '),/Digital Mudra.*six-month bank statement.*not all PMMY loans/);
 for(const id of ['kl-kesru','kl-job-club','kl-saranya','kl-kaivalya','kl-navajeevan']){
   const guide=read('SCHEME_GUIDES['+JSON.stringify(id)+']');
   const source=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==='+JSON.stringify(id+'-registration-prerequisites')+')');
   assert.equal(source.url,'https://employment.kerala.gov.in/en/registration-renewal/');
   assert.equal(guide.documentEvidence,'partial');
   for(const lang of ['en','ta','hi'])assert.equal(guide.documents[lang].at(-1),source.summary[lang]);
 }
});

test('new scheme-specific forms retain campus, historical and route limits in every language',()=>{
 const entries={'tp-ooty-application':'tamil-pudhalvan','tp-cutn-umis-docs':'tamil-pudhalvan','pp-ooty-application':'pudhumai-penn','pp-cutn-umis-docs':'pudhumai-penn','bc-prof-drmcet-fresh2026':'tn-bc-professional-free','bc-post-drmcet-fresh2026':'tn-bc-postmatric','bc-ug-department-fresh-form':'tn-bc-ug-free','bc-poly-department-fresh-form':'tn-bc-polytechnic-free','ap-jnana-student-manual':'ap-jnanabhumi-postmatric','pmfby-salem-kharif-2026':'pm-fasal-bima','orunodoi-dhemaji-income-doc':'assam-orunodoi'};
 for(const [id,scheme] of Object.entries(entries)){
   const row=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==='+JSON.stringify(id)+')');
   const guide=read('SCHEME_GUIDES['+JSON.stringify(scheme)+']');
   assert.equal(row.scheme,scheme);assert.equal(guide.documentsChecked,'2026-12-31');assert.ok(row.url.startsWith('https://'));
   for(const lang of ['en','ta','hi'])assert.ok(guide.documents[lang].includes(row.summary[lang]),id+':'+lang);
   assert.equal(guide.documentEvidence,['tn-bc-postmatric','tn-bc-professional-free','tamil-pudhalvan','pudhumai-penn'].includes(scheme)?'published':'partial');
 }
 assert.match(read('SCHEME_GUIDES["tn-bc-professional-free"].documents.en.join(" ")'),/TNEA allotment order.*parent pay slip if applicable/);
 assert.match(read('SCHEME_GUIDES["tn-bc-ug-free"].documents.en.join(" ")'),/no income or first-graduate eligibility ceiling/);
 assert.match(read('SCHEME_GUIDES["ap-jnanabhumi-postmatric"].documents.en.join(" ")'),/mother’s linked account.*interchangeable/);
 assert.match(read('SCHEME_GUIDES["pm-fasal-bima"].documents.en.join(" ")'),/enrolment window has passed/);
 assert.match(read('SCHEME_GUIDES["assam-orunodoi"].documents.en.join(" ")'),/no income certificate is needed/);
});

test('new route checklists are cited and preserve scope, conditional proofs and senior distinction',()=>{
 const expected={'pmjay-bis-family-proof':'ayushman-bharat','ka-yn-bengaluru-rural-docs':'ka-yuva-nidhi','ddu-gky-ncs-admission-docs':'ddu-gky','jdy-official-account-form':'pmjdy','esi-declaration-registration':'employees-state-insurance','esi-online-claims-no-routine-paper':'employees-state-insurance','nsp-haryana-pms-2025-docs':'scholarship-nsp'};
 for(const [id,scheme] of Object.entries(expected)){
  const r=read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==='+JSON.stringify(id)+')'),g=read('SCHEME_GUIDES['+JSON.stringify(scheme)+']');
  assert.equal(r.scheme,scheme);assert.equal(r.checked,'2026-12-31');assert.equal(g.documentsChecked,'2026-12-31');
  for(const lang of ['en','ta','hi'])assert.ok(g.documents[lang].includes(r.summary[lang]),id+lang);
  assert.equal(g.documentEvidence,['ayushman-bharat','ka-yuva-nidhi','ddu-gky'].includes(scheme)?'published':'partial');
 }
 assert.match(read('SCHEME_GUIDES["ayushman-bharat"].documents.en.join(" ")'),/state-accepted.*not the separate 70\+/);
 assert.match(read('SCHEME_GUIDES["ka-yuva-nidhi"].documents.en.join(" ")'),/not an independently verified income ceiling/);
 assert.match(read('SCHEME_GUIDES["ddu-gky"].documents.en.join(" ")'),/not a demand for every certificate/);
 assert.match(read('SCHEME_GUIDES.pmjdy.documents.en.join(" ")'),/not the old overdraft terms/);
 assert.match(read('SCHEME_GUIDES["employees-state-insurance"].documents.en.join(" ")'),/not to routinely demand paper/);
 assert.match(read('SCHEME_GUIDES["scholarship-nsp"].documents.en.join(" ")'),/past cycle only/);
 const rows=read('JANMITRA_OFFICIAL_EVIDENCE.filter(x=>x.scheme==="ayushman-bharat"&&x.preferredTopics?.includes("documents"))');
 assert.ok(rows.some(x=>x.id==='pmjay-senior-apply')&&rows.some(x=>x.id==='pmjay-bis-family-proof'));
});

test('all 58 reviewed schemes receive the correct scoped notice and service contact in three languages',()=>{
 const reviewed=read('Object.entries(SCHEME_GUIDES).filter(([id,g])=>g.documentsListState).map(([id,g])=>[id,g.documentsListState,g.documentsHelp])');
 assert.equal(reviewed.length,58);
 assert.equal(reviewed.filter(x=>x[1]==='route-published').length,19);
 assert.equal(reviewed.filter(x=>x[1]==='partial-list').length,30);
 assert.equal(reviewed.filter(x=>x[1]==='no-separate-list').length,9);
 for(const [id,mode,office] of reviewed){
   for(const lang of ['en','ta','hi']){
     const g='SCHEME_GUIDES['+JSON.stringify(id)+']';
     const notice=read('documentNoticeParts('+g+','+JSON.stringify(lang)+')');
     assert.ok(notice.includes(office[lang]),id+' '+lang);
     assert.ok(notice[0].length>5);
     if(lang==='ta')for(const part of notice)assert.ok(read('Boolean(TAMIL_PROMPT_AUDIO['+JSON.stringify(part)+'])'),id+': '+part);
     if(mode==='no-separate-list')assert.equal(read('documentReviewable('+g+','+JSON.stringify(lang)+')'),false);
   }
 }
 assert.match(read('documentEvidenceText(SCHEME_GUIDES["vetri-laptop"],"en")'),/could not verify a separate.*college/);
 assert.match(read('documentEvidenceText(SCHEME_GUIDES["tn-innuyir-kaappom-48"],"en")'),/Do not delay treatment/);
 assert.match(read('documentEvidenceText(SCHEME_GUIDES["haryana-old-age-samman"],"en")'),/CSC visit is not generally required/);
 assert.equal(read('documentSupportLink(SCHEME_GUIDES["mudra"],"en")'),null);
 assert.match(read('documentSupportLink(SCHEME_GUIDES["pm-fasal-bima"],"en").url'),/findmycsc/);
 assert.match(read('documentSupportLink(SCHEME_GUIDES["tn-annan-seer"],"en").url'),/esevai/);
 assert.match(read('SCHEME_GUIDES["ka-yuva-nidhi"].documents.en.join(" ")'),/six years of Karnataka study.*Aadhaar-linked phone and email/);
 assert.match(read('SCHEME_GUIDES["tn-career-study-circle"].documents.en.join(" ")'),/registration number as optional/);
 assert.doesNotMatch(read('SCHEME_GUIDES["tn-adw-funeral"].documents.en.join(" ")'),/omits a full checklist/);
});

test('Anna Bhagya screens qualifying cards only and never denies basic NFSA for a small AAY household',()=>{
 for(const lang of ['en','ta','hi']){
  const a=p=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES["ka-anna-bhagya"],'+JSON.stringify(lang)+')');
  const base={state:'Karnataka',occupation:'student',age:19};
  assert.deepEqual(Array.from(a(base).missing_fields),['scopeAnnaCard']);
  assert.equal(a({...base,scopeAnnaCard:'phh'}).status,'verify_official');
  assert.equal(a({...base,scopeAnnaCard:'aay'}).status,'need_more_info');
  for(const members of ['fourPlus','threeOrLess']){
   const result=a({...base,scopeAnnaCard:'aay',scopeAnnaAayMembers:members});
   assert.equal(result.status,'verify_official');assert.equal(result.eligible,false);
  }
  for(const card of ['other','none'])assert.equal(a({...base,scopeAnnaCard:card}).status,'not_eligible');
  assert.equal(a({...base,state:'Tamil Nadu',scopeAnnaCard:'phh'}).status,'not_eligible');
  assert.equal(a({...base,scopeAnnaCard:'unsure'}).status,'need_more_info');
 }
});
test('Surya Ghar screening separates direct residential subsidy from paused application and expansion',()=>{
 for(const lang of ['en','ta','hi']){
  const a=p=>read('checkEligibility('+JSON.stringify(p)+',VERIFIED_SCHEMES["pm-surya-ghar"],'+JSON.stringify(lang)+')');
  const base={scopeSuryaConnection:'residential',scopeSuryaRoof:'yes'};
  assert.equal(a({}).status,'need_more_info');
  assert.equal(a({scopeSuryaConnection:'nonResidential'}).status,'not_eligible');
  assert.equal(a({scopeSuryaConnection:'otherRoute'}).status,'verify_official');
  assert.equal(a({...base,scopeSuryaRoof:'no'}).status,'not_eligible');
  assert.equal(a(base).status,'need_more_info');
  for(const prior of ['new','expandBelow3','other']){
   const result=a({...base,scopeSuryaPrior:prior});assert.equal(result.status,'verify_official');assert.equal(result.eligible,false);
   assert.ok(!result.criterion_results.some(r=>['age','state','gender','occupation','income'].includes(r.field)));
  }
  assert.equal(a({...base,scopeSuryaPrior:'noAdditional'}).status,'not_eligible');
 }
 assert.match(read('applicationStatusText(VERIFIED_SCHEMES["pm-surya-ghar"],"en")'),/paused/);
 assert.match(read('JANMITRA_OFFICIAL_EVIDENCE.find(x=>x.id==="surya-cfa-expansion").summary.en'),/remaining capacity/);
});
test('nine discovery routes have unique multilingual guidance and never assert eligibility',()=>{
 const rem=read('Object.values(VERIFIED_SCHEMES).filter(s=>s.browseOnly||s.discoveryOnly)');
 assert.equal(rem.length,9);
 for(const lang of ['en','ta','hi']){
  assert.equal(new Set(rem.map(s=>s.discoveryGuidance[lang])).size,9);
  for(const s of rem){
   const r=read('checkEligibility({age:25,occupation:"student",gender:"female",state:"Tamil Nadu"},VERIFIED_SCHEMES['+JSON.stringify(s.id)+'],'+JSON.stringify(lang)+')');
   assert.equal(r.status,'catalog_only');assert.equal(r.eligible,false);assert.equal(r.explanation,s.discoveryGuidance[lang]);
   assert.equal(read('chatCriterionAnswer(VERIFIED_SCHEMES['+JSON.stringify(s.id)+'],null,'+JSON.stringify(lang)+',"eligibility")'),s.discoveryGuidance[lang]);
  }
 }
});


test('verified application video audit excludes promotions, dead links and directory-only pages',()=>{
 const catalog=read('Object.values(VERIFIED_SCHEMES)');
 const direct=read('OFFICIAL_APPLICATION_VIDEOS'), dirs=read('OFFICIAL_APPLICATION_TUTORIAL_PAGES');
 assert.equal(catalog.length,174);
 assert.equal(Object.keys(direct).length,14);
 assert.equal(Object.values(direct).flat().length,26);
 assert.equal(Object.keys(dirs).length,3);
 assert.equal(catalog.filter(s=>read('itemsHaveSchemeTutorial(VERIFIED_SCHEMES['+JSON.stringify(s.id)+'])')).length,13);
 assert.equal(catalog.filter(s=>!read('itemsHaveSchemeTutorial(VERIFIED_SCHEMES['+JSON.stringify(s.id)+'])')).length,161);
 for(const id of ['ujjwala','pm-kisan','tn-first-graduate','pm-fasal-bima','od-krishi-vidya','pm-matru-vandana'])assert.equal(direct[id],undefined);
 for(const row of Object.values(direct).flat()){
  assert.ok(['provider-playable','http-range'].includes(row.mediaStatus));
  assert.equal(row.reviewedOn,'2026-12-31');
  assert.ok(row.source.startsWith('https://'));
  assert.ok(row.title.en&&row.title.ta&&row.title.hi);
 }
 for(const id of ['k0pJ3Nf-Pl8','tZwNxI36kU4','gjPkUF23UTg','6QoPyIYirks','0VLmO736puY','0UAmEicjt9E','xiFIAkMycC4'])assert.ok(!JSON.stringify(direct).includes(id),id);
 assert.deepEqual(Array.from(direct['e-shram-registration'],v=>v.id),['a0fE5dlaJVM','jU2NQviABB8']);
 assert.deepEqual(Array.from(direct['pm-viksit-bharat-rozgar'],v=>v.id),['w0wP4Aiw3IA','EO-oUZep1Bg']);
 assert.match(direct['pm-viksit-bharat-rozgar'][0].scope.en,/not an employee/);
 assert.equal(read('APPLICATION_VIDEO_COPY.en.missing'),'An official video tutorial is currently unavailable. Please follow the step-by-step written guide below or listen to the audio instructions.');
 const notice=read('APPLICATION_VIDEO_COPY.ta.missing');
 const audio=read('TAMIL_PROMPT_AUDIO['+JSON.stringify(notice)+']');
 assert.ok(audio.includes('official-video-unavailable.mp3'));
 const file='frontend/'+audio.split('?')[0];
 assert.ok(fs.statSync(file).size>1000);
 assert.deepEqual(fs.readFileSync(file),fs.readFileSync(file.replace('/ta/','/ta-a/')));
 assert.notDeepEqual(fs.readFileSync(file),fs.readFileSync(file.replace('/ta/','/ta-b/')));
});
