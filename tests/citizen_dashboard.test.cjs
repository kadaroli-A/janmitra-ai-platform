const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm');
const context=vm.createContext({TextEncoder,Date,Intl,VERIFIED_SCHEMES:{'pm-kisan':{},'tn-disability-student-scholarship':{}}});
vm.runInContext(fs.readFileSync('frontend/esevai-directory.js','utf8'),context);
vm.runInContext(fs.readFileSync('frontend/citizen-dashboard.js','utf8')+';globalThis.d=CitizenDashboard;',context);
const d=context.d;
test(' saved plans discard private or unexpected fields and invalid scheme IDs',()=>{
 const x=d.valid({'pm-kisan':{status:'approved',reminder:'2027-02-30',name:'private',applicationId:'private'},'unknown':{status:'approved'}},context.VERIFIED_SCHEMES);
 assert.deepEqual(JSON.parse(JSON.stringify(x)),{'pm-kisan':{status:'approved',reminder:''}});
 assert.equal(d.dateOK('2027-02-30'),false);
 assert.equal(d.dateOK('2028-02-29'),true);
 assert.equal(d.dateOK('2027-1-1'),false);
 assert.match(d.today(),/^\d{4}-\d{2}-\d{2}$/);
});
test(' calendar reminders use Indian morning time, escaped and folded text, no user records',()=>{
 const data=d.calendarFile('pm-kisan','உதவித்தொகை '.repeat(15)+'; comma, newline\nBEGIN:VEVENT','2027-01-05','https://pmkisan.gov.in/');
 assert.match(data,/DTSTART:20270105T033000Z/);
 assert.match(data,/BEGIN:VALARM/);
 assert.ok(data.split('\r\n').every(l=>Buffer.byteLength(l)<=75));
 assert.ok(data.replace(/\r\n /g,'').includes('\\; comma\\, newline\\nBEGIN:VEVENT'));
 assert.equal(d.calendarFile('unknown','test','2027-01-05',''),null);
 assert.equal(d.calendarFile('pm-kisan','test','2027-02-30',''),null);
});

test('all 38 districts and exact Tambaram taluk have published address results',()=>{
 assert.equal(Object.keys(d.districts).length,38);
 for(const district of Object.keys(d.districts)){
  const hits=d.searchCentres(district);
  assert.ok(hits.length,district);
  assert.ok(hits.every(r=>r[1]===district));
 }
 assert.ok(d.searchCentres('Tambaram').some(r=>r[1]==='Chengalpattu'&&r[3].includes('Kadapperi')));
 assert.ok(d.searchCentres('தாம்பரம்').some(r=>r[1]==='Chengalpattu'));
 assert.ok(d.searchCentres('600045').some(r=>r[1]==='Chengalpattu'));
 assert.equal(d.searchCentres('Not a real place').length,0);
 assert.equal(d.searchCentres('Tambaram','Madurai').length,0);
 assert.ok(d.searchCentres('Kovai').length);
});

test('verified taluk aliases and district-qualified queries find the same dated address',()=>{
 for(const q of ['Thirukalukundram','Thirukazhukundram','திருக்கழுக்குன்றம்','Chengalpattu Thirukalukundram'])assert.ok(d.searchCentres(q).some(r=>r[0]===189),q);
 assert.ok(d.searchCentres('ஆண்டிமடம்').some(r=>r[1]==='Ariyalur'));
 assert.ok(d.searchCentres('Andimadam Ariyalur').length);
 assert.ok(d.searchCentres('Tambaram Chengalpattu').length);
 assert.equal(d.searchCentres('Tambaram Chengalpattu','Madurai').length,0);
});
