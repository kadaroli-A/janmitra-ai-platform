const {test}=require('node:test'),assert=require('node:assert/strict');
const a=require('../scripts/audit_coverage.cjs');
test('offline coverage audit counts unique scheme records and distinguishes actual screening from discovery',()=>{
  assert.equal(a.catalogSchemes,173);assert.equal(new Set(a.rows.map(r=>r.id)).size,a.catalogSchemes);
  assert.equal(a.personalizedScreening+a.discoveryOnly,a.catalogSchemes);
  assert.equal(a.publishedDocuments+a.partialDocuments+a.unverifiedDocuments,a.catalogSchemes);
  assert.equal(a.schemesWithEvidence,a.catalogSchemes);assert.equal(a.rows.reduce((n,r)=>n+r.sourcePassages,0),a.knowledgeBasePassages);
  assert.ok(a.rows.every(r=>r.sourceUrls.length>0&&r.sourceUrls.every(u=>u.startsWith('https://'))));
  for(const id of ['tn-free-laptop','tn-innuyir-kaappom-48'])assert.equal(a.rows.find(r=>r.id===id).screenable,false);
  const pmv=a.rows.find(r=>r.id==='pm-vishwakarma');assert.deepEqual(new Set(pmv.officialVideoLinks.map(v=>v.language)),new Set(['en','ta','hi']));
});
