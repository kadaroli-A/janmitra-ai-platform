'use strict';
// Reproducible, offline catalogue audit. No citizen profile, network or model calls.
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname,'..');
const ctx = vm.createContext({window:{},document:{addEventListener(){},getElementById(id){return id==='voice-status-css'?{}:null}},URL,console,setTimeout,clearTimeout});
for(const name of ['config','scheme-expansion','schemes','eligibility','scheme-guides','i18n','scheme-images','tamil-prompts','evidence-index','recommendation-retrieval','citizen-tools','app'])
  vm.runInContext(fs.readFileSync(path.join(root,'frontend',name+'.js'),'utf8'),ctx);
const audit = vm.runInContext(`(()=>{
  const catalog=Object.values(VERIFIED_SCHEMES);
  const passages=JANMITRA_OFFICIAL_EVIDENCE;
  const rows=catalog.map(s=>{
    const g=SCHEME_GUIDES[s.id],videos=OFFICIAL_APPLICATION_VIDEOS[s.id]||[],tutorialPages=OFFICIAL_APPLICATION_TUTORIAL_PAGES[s.id]||[];
    const evidence=passages.filter(p=>p.scheme===s.id);
    const visual=SCHEME_IMAGES[s.id];const officialVisual=Boolean(visual?.file&&visual.kind!=='janmitra');
    return {id:s.id,name:s.name.en,officialVisual,officialVisualSource:officialVisual?visual.source:null,screenable:!s.browseOnly&&!s.discoveryOnly,documentEvidence:g?.documentEvidence||'unverified',documentChecklistMode:g?.documentsListState||(g?.documentEvidence==='published'?'published':'partial-list'),documentSource:g?.documentsSourceUrl||null,documentChecked:g?.documentsChecked||null,sourcePassages:evidence.length,sourceUrls:[...new Set(evidence.map(p=>p.url))],schemeSpecificVideo:itemsHaveSchemeTutorial(s),officialVideoLinks:videos.map(v=>({kind:v.kind,language:v.language||null,autoCaptionLanguages:v.autoCaptionLanguages||[],mediaStatus:v.mediaStatus,coverage:v.coverage,reviewedOn:v.reviewedOn,url:v.kind==='youtube'?'https://www.youtube.com/watch?v='+v.id:v.url,source:v.source})),officialTutorialPages:tutorialPages.map(v=>({url:v.url,source:v.source,mediaStatus:v.mediaStatus})),officialReview:s.verification?.en||null};
  });
  const count=(fn)=>rows.filter(fn).length;
  return {catalogSchemes:rows.length,personalizedScreening:count(r=>r.screenable),discoveryOnly:count(r=>!r.screenable),knowledgeBasePassages:passages.length,schemesWithOfficialVisual:count(r=>r.officialVisual),schemesWithoutOfficialVisual:count(r=>!r.officialVisual),schemesWithEvidence:count(r=>r.sourcePassages>0),publishedDocuments:count(r=>r.documentEvidence==='published'),partialDocuments:count(r=>r.documentEvidence==='partial'),unverifiedDocuments:count(r=>!['published','partial'].includes(r.documentEvidence)),routeScopedDocuments:count(r=>r.documentChecklistMode==='route-published'),someRecordsOnly:count(r=>r.documentChecklistMode==='partial-list'),providerGuidanceOnly:count(r=>r.documentChecklistMode==='no-separate-list'),schemesWithOfficialVideoSource:count(r=>r.officialVideoLinks.length>0),schemesWithSchemeSpecificTutorial:count(r=>r.schemeSpecificVideo),schemesWithOfficialTutorialPageOnly:count(r=>r.officialTutorialPages.length>0&&!r.officialVideoLinks.length),schemesUsingVideoFallback:count(r=>!r.schemeSpecificVideo),supportedLanguages:['en','ta','hi'],notes:['Screenable means rule-based pre-screening, not government approval.','Published document lists may be dated; current portal requirements can still differ.','Direct official video source counts provider-reported playability or original MP4 response, not actual physical-device playback; official tutorial directories are separate. Related prerequisite-only media does not count as scheme-specific.','Public RAG retrieval is not live LLM generation.'],rows};
})()`,ctx);
if(require.main===module){
  if(process.argv.includes('--json')) console.log(JSON.stringify(audit,null,2));
  else {
    const {rows,...summary}=audit; console.log(JSON.stringify(summary,null,2));
    console.log('\nDiscovery-only schemes (official guidance, no automatic assessment):');
    for(const r of rows.filter(r=>!r.screenable))console.log('- '+r.name+' ('+r.id+')');
    console.log('\nPartial document checklists:');
    for(const r of rows.filter(r=>r.documentEvidence!=='published'))console.log('- '+r.name+' ('+r.id+') — '+(r.documentSource||'no complete published list'));
  }
}
module.exports=audit;
