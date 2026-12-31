const {test}=require('node:test'),assert=require('node:assert/strict');
const a=require('../scripts/audit_coverage.cjs');
test('offline coverage audit counts unique scheme records and distinguishes actual screening from discovery',()=>{
  assert.equal(a.catalogSchemes,174);assert.equal(new Set(a.rows.map(r=>r.id)).size,a.catalogSchemes);
  assert.equal(a.personalizedScreening+a.discoveryOnly,a.catalogSchemes);
  assert.equal(a.publishedDocuments+a.partialDocuments+a.unverifiedDocuments,a.catalogSchemes);
  assert.equal(a.routeScopedDocuments,19);assert.equal(a.someRecordsOnly,30);assert.equal(a.providerGuidanceOnly,9);
  assert.equal(a.schemesWithEvidence,a.catalogSchemes);assert.equal(a.rows.reduce((n,r)=>n+r.sourcePassages,0),a.knowledgeBasePassages);
  assert.ok(a.rows.every(r=>r.sourceUrls.length>0&&r.sourceUrls.every(u=>u.startsWith('https://'))));
  for(const id of ['tn-free-laptop','tn-innuyir-kaappom-48'])assert.equal(a.rows.find(r=>r.id===id).screenable,false);
  const pmv=a.rows.find(r=>r.id==='pm-vishwakarma');assert.deepEqual(new Set(pmv.officialVideoLinks.map(v=>v.language)),new Set(['en','ta','hi']));
});

test('source audit keeps sensitive scheme browse-only and corrects conflicting state rule',()=>{
  const girl=a.rows.find(r=>r.id==='tn-girl-child-protection');
  assert.equal(girl.screenable,false);
  assert.match(girl.officialReview,/age limit of 40/);
  assert.match(girl.officialReview,/conflicting limit/);
  assert.match(girl.documentSource,/SW_CITIZENS_CHARTER_2025_26_TAMIL/);
  const esic=a.rows.find(r=>r.id==='employees-state-insurance');
  assert.deepEqual(Array.from(esic.officialVideoLinks,v=>v.url),['https://www.youtube.com/watch?v=wMd-6DyUIaM','https://www.youtube.com/watch?v=_uIllMaOqhA']);
  assert.ok(esic.officialVideoLinks.every(v=>v.kind==='page'&&v.source.startsWith('https://roap.esic.gov.in/')));
  assert.equal(a.rows.find(r=>r.id==='kl-kasp').screenable,false);
  for(const id of ['pmjdy','tn-janani-suraksha','tn-muthulakshmi-maternity'])assert.equal(a.rows.find(r=>r.id===id).documentEvidence,'partial');
});

test('video audit has a unique reviewed outcome for all 174 entries and reconciles live registry coverage',()=>{
 const report=require('../audits/official-video-2026-12-31.json');
 assert.equal(report.rows.length,174);
 assert.equal(new Set(report.rows.map(r=>r.id)).size,174);
 assert.equal(a.schemesWithOfficialVideoSource,14);
 assert.equal(a.schemesWithSchemeSpecificTutorial,13);
 assert.equal(a.schemesUsingVideoFallback,161);
 assert.equal(a.schemesWithOfficialTutorialPageOnly,3);
 assert.equal(report.summary.schemesWithApplicationOrRegistrationTutorial,a.schemesWithSchemeSpecificTutorial);
 for(const row of report.rows){
  const current=a.rows.find(r=>r.id===row.id);
  assert.ok(current,row.id);
  assert.deepEqual(row.directTutorials.map(v=>v.url),Array.from(current.officialVideoLinks,v=>v.url),row.id);
  assert.equal(row.classification==='application/registration tutorial',current.schemeSpecificVideo,row.id);
  assert.ok(row.primarySources.length,row.id);
 }
});


test('photo audit reconciles every missing scheme, exact source and bundled official image',()=>{
 const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
 const report=require('../audits/official-photo-2026-12-31.json');
 assert.equal(report.rows.length,140);
 assert.equal(new Set(report.rows.map(r=>r.id)).size,140);
 assert.equal(report.added,24);
 const second=require('../audits/official-photo-second-pass-2026-12-31.json');
 assert.equal(second.rows.length,119);assert.equal(new Set(second.rows.map(r=>r.id)).size,119);
 assert.equal(second.rows.filter(r=>r.status==='added').length,3);
 assert.equal(second.remainingWithoutVerifiedVisual,report.remainingWithoutVerifiedVisual);
 assert.equal(a.schemesWithOfficialVisual,report.after);
 assert.equal(a.schemesWithoutOfficialVisual,report.remainingWithoutVerifiedVisual);
 for(const row of report.rows){
  const current=a.rows.find(r=>r.id===row.id);assert.ok(current,row.id);
  assert.equal(current.officialVisual,row.status==='added',row.id);
  assert.ok(row.sourceUrlsAttempted.length,row.id);
  if(row.status!=='added')continue;
  for(const field of ['source','original','policy'])assert.match(row[field],/^https:\/\//,row.id);
  assert.equal(current.officialVisualSource,row.source,row.id);
  assert.ok(row.credit&&['en','ta','hi'].every(lang=>row.caption[lang]?.trim()),row.id);
  assert.match(row.file,/^assets\/scheme-images\/[a-z0-9-]+\.webp$/);
  const bytes=fs.readFileSync(path.join(__dirname,'../frontend',row.file));
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),row.sha256,row.id);
 }
});
