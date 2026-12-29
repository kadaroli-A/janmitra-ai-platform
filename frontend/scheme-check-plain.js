// Citizen-facing labels only. Existing eligibility fields and deterministic
// yes/no values are unchanged. Source: MSME scheme booklet, Feb 2025, p.35.
// https://my.msme.gov.in/files/assets/pdf/v2.0%20-2025-%20Scheme%20booklet%20Eng-14.02.2025.pdf#page=37
const SCHEME_CHECK_TRADE_SOURCE = 'https://my.msme.gov.in/files/assets/pdf/v2.0%20-2025-%20Scheme%20booklet%20Eng-14.02.2025.pdf#page=37';
const SCHEME_CHECK_TRADES = [
 ['carpenter','Carpenter','தச்சர்','बढ़ई'],
 ['boat','Boat maker','படகு செய்பவர்','नाव बनाने वाले'],
 ['armourer','Traditional armourer','பாரம்பரிய ஆயுதத் தொழிலாளர்','परंपरागत शस्त्रकार'],
 ['blacksmith','Blacksmith (Lohar)','கொல்லர் / இரும்பு வேலை','लोहार'],
 ['toolmaker','Hammer and tool maker','சுத்தியல் மற்றும் கருவி செய்பவர்','हथौड़ा और औज़ार निर्माता'],
 ['locksmith','Locksmith','பூட்டு செய்பவர்','ताला बनाने वाले'],
 ['goldsmith','Goldsmith','பொற்கொல்லர்','सुनार'],
 ['potter','Potter','மண்பாண்டம் செய்பவர்','कुम्हार'],
 ['sculptor','Sculptor / stone carver or breaker','சிற்பி / கல் செதுக்குபவர், உடைப்பவர்','मूर्तिकार / पत्थर तराशने या तोड़ने वाले'],
 ['footwear','Cobbler / footwear maker or repairer','செருப்பு செய்பவர் / பழுது பார்ப்பவர்','मोची / जूते बनाने या मरम्मत करने वाले'],
 ['mason','Mason','கொத்தனார்','राजमिस्त्री'],
 ['basket','Basket, mat, broom maker / coir weaver','கூடை, பாய், துடைப்பம் / தேங்காய் நார் நெசவு','टोकरी, चटाई, झाड़ू / नारियल रेशा बुनकर'],
 ['toymaker','Traditional doll / toy maker','பாரம்பரிய பொம்மை செய்பவர்','परंपरागत गुड़िया / खिलौना निर्माता'],
 ['barber','Barber','முடி திருத்துபவர்','नाई'],
 ['garland','Garland maker','மாலை கட்டுபவர்','माला बनाने वाले'],
 ['washerman','Washerman / laundry worker','துணி துவைப்பவர்','धोबी'],
 ['tailor','Tailor','தையல்காரர்','दर्जी'],
 ['netmaker','Fishing net maker','மீன்பிடி வலை செய்பவர்','मछली पकड़ने का जाल बनाने वाले']
];
const SCHEME_CHECK_SHORT = {
 age:['Age','வயது','उम्र'],gender:['Gender','பாலினம்','लिंग'],occupation:['Occupation','தொழில்','व्यवसाय'],state:['State','மாநிலம்','राज्य'],income:['Family income','குடும்ப வருமானம்','पारिवारिक आय'],residence:['Village or town','கிராமம் அல்லது நகரம்','गाँव या शहर'],
 govtSchoolHistory:['School history','பள்ளிப் படிப்பு','स्कूल का विवरण'],institution:['College type','கல்லூரி வகை','कॉलेज का प्रकार'],courseType:['Course type','படிப்பு வகை','पाठ्यक्रम प्रकार'],firstGraduate:['First graduate in family','குடும்ப முதல் பட்டதாரி','परिवार में प्रथम स्नातक'],familyLand:['Family farmland','குடும்ப விவசாய நிலம்','पारिवारिक खेत'],
 counsellingAdmission:['Counselling admission','கலந்தாய்வு சேர்க்கை','काउंसलिंग प्रवेश'],siblingConcession:['Sibling fee concession','உடன்பிறந்தவர் கட்டணச் சலுகை','भाई-बहन की शुल्क रियायत'],parentIncomeBelow8L:['Parents’ income under ₹8 lakh','பெற்றோர் வருமானம் ₹8 லட்சத்திற்குக் கீழ்','अभिभावक आय ₹8 लाख से कम'],
 informalWorker:['Unorganised work and pension cover','அமைப்புசாரா வேலை மற்றும் ஓய்வூதியம்','असंगठित काम और पेंशन'],monthlyIncome15k:['Your monthly income','உங்கள் மாத வருமானம்','आपकी मासिक आय'],incomeTaxpayer:['Income tax','வருமான வரி','आयकर'],
 tnStateEmployee:['TN government employee','தமிழக அரசு ஊழியர்','TN सरकारी कर्मचारी'],tnStatePensioner:['TN government pension','தமிழக அரசு ஓய்வூதியம்','TN सरकारी पेंशन'],esiInsured:['ESI membership','ESI உறுப்பினர்','ESI सदस्यता'],
 firstEpfJob:['First EPF job','முதல் EPF வேலை','पहली EPF नौकरी'],epfJoiningWage:['Starting salary','பணியில் சேர்ந்தபோது சம்பளம்','शुरुआती वेतन'],epfSixMonths:['Six months of EPF','ஆறு மாத EPF','छह माह EPF'],newEnterprise:['Starting a new business','புதிய தொழில் தொடங்குவது','नया व्यवसाय'],
 traderEligible:['Small trade conditions','சிறு வணிக நிபந்தனைகள்','छोटे व्यापार की शर्तें'],hasBankAccount:['Bank account','வங்கிக் கணக்கு','बैंक खाता'],insuranceAccount:['Insurance account conditions','காப்பீட்டுக் கணக்கு நிபந்தனைகள்','बीमा खाते की शर्तें'],boardMembership:['Workers board membership','தொழிலாளர் வாரிய உறுப்பினர்','श्रमिक बोर्ड सदस्यता'],boardSpectacles:['Spectacles assistance conditions','கண்ணாடி உதவி நிபந்தனைகள்','चश्मा सहायता शर्तें'],parentBoardEducation:['Parent’s workers board membership','பெற்றோர் தொழிலாளர் வாரிய உறுப்பினர்','अभिभावक श्रमिक बोर्ड सदस्यता'],
 bcCommunity:['BC/MBC/DNC category','BC/MBC/DNC பிரிவு','BC/MBC/DNC वर्ग'],bcCourseTrack:['Scholarship course type','உதவித்தொகை படிப்பு வகை','छात्रवृत्ति पाठ्यक्रम'],parentIncomeAtMost250k:['Parents’ income up to ₹2.5 lakh','பெற்றோர் வருமானம் ₹2.5 லட்சம் வரை','अभिभावक आय ₹2.5 लाख तक'],firstDiplomaGraduate:['First diploma or degree holder','முதல் பட்டயம் அல்லது பட்டதாரி','पहला डिप्लोमा या डिग्री धारक'],governmentQuota:['Government quota seat','அரசு ஒதுக்கீட்டு இடம்','सरकारी कोटा सीट'],handloomCoopMember:['Weavers cooperative membership','நெசவாளர் கூட்டுறவு உறுப்பினர்','बुनकर सहकारी सदस्यता'],handloomSavingsMember:['Weavers savings membership','நெசவாளர் சேமிப்பு உறுப்பினர்','बुनकर बचत सदस्यता'],streetVendor:['Street vending','தெருவோர வியாபாரம்','पथ विक्रय'],pmvTrade:['Traditional occupation','பாரம்பரியத் தொழில்','परंपरागत काम'],pmvFamilyClear:['Family restrictions','குடும்ப நிபந்தனைகள்','पारिवारिक शर्तें'],pmvLoanClear:['Previous loan restrictions','முந்தைய கடன் நிபந்தனைகள்','पिछले ऋण की शर्तें'],pmegpBasic:['New business conditions','புதிய தொழில் நிபந்தனைகள்','नए व्यवसाय की शर्तें']
};
const SCHEME_CHECK_PLAIN = {
 en:{summary:'Your eligibility summary',criteria:'Full criteria and details',matched:'Matched based on your answer',not_matched:'Not matched',missing:'Missing',official_check:'Pending',official:'Government verification',details:'Check the details below',none:'None of these',unsure:'Not sure',choose:'Choose a trade',trade:'What traditional work do you do?',tradeNote:'Choose work you actually do now. All 18 government-listed trades are shown.',tradeSource:'Official list of 18 trades',own:'Do you currently do this work yourself, independently, using your hands or tools?',ownNote:'Choose Yes only for your current work as a traditional artisan.',family:'Has anyone in your family already registered for this scheme or currently works in government service?',familyNote:'Family means you, your spouse and unmarried children. Government employment must be current.',familyYes:'Yes, at least one applies',familyNo:'No, neither applies',loan:'Which describes your government self-employment loans in the last 5 years?',loanNote:'A fully repaid previous MUDRA or PM SVANidhi loan may be allowed under the scheme rules.',loanNone:'No similar government loan',loanRepaid:'Only MUDRA / PM SVANidhi loan, fully repaid',loanBlocked:'Another similar loan (e.g. PMEGP), or MUDRA / PM SVANidhi not fully repaid',allYes:'Yes, all conditions apply',allNo:'No, not all conditions apply',conditions:'Do all these conditions apply to you?',yes:'Yes',no:'No',listen:'Hear question',voice:'Answer by voice',stop:'Stop voice',read:'Read result aloud'},
 ta:{summary:'உங்கள் தகுதி சுருக்கம்',criteria:'முழு விதிகள் மற்றும் விவரங்கள்',matched:'நீங்கள் கூறியபடி பொருந்துகிறது',not_matched:'பொருந்தவில்லை',missing:'விவரம் இல்லை',official_check:'நிலுவை',official:'அரசு சரிபார்ப்பு',details:'கீழுள்ள விவரங்களைப் பாருங்கள்',none:'இதில் எதுவும் இல்லை',unsure:'உறுதியாகத் தெரியவில்லை',choose:'தொழிலைத் தேர்வு செய்யுங்கள்',trade:'நீங்கள் எந்த பாரம்பரியத் தொழில் செய்கிறீர்கள்?',tradeNote:'தற்போது உண்மையில் செய்யும் தொழிலைத் தேர்வு செய்யுங்கள். அரசு பட்டியலிட்ட 18 தொழில்களும் உள்ளன.',tradeSource:'18 தொழில்களுக்கான அரசு பட்டியல்',own:'இப்போது இந்தத் தொழிலை நீங்களே, சுயமாக, கைகள் அல்லது கருவிகளால் செய்கிறீர்களா?',ownNote:'தற்போது பாரம்பரிய கைவினைஞராக செய்தால் மட்டும் ஆம் என்பதைத் தேர்வு செய்யுங்கள்.',family:'உங்கள் குடும்பத்தில் யாராவது இந்தத் திட்டத்தில் பதிவு செய்துள்ளார்களா அல்லது தற்போது அரசுப் பணியில் இருக்கிறார்களா?',familyNote:'குடும்பம் என்பது நீங்கள், துணை மற்றும் திருமணமாகாத குழந்தைகள்.',familyYes:'ஆம், குறைந்தது ஒன்று பொருந்தும்',familyNo:'இல்லை, இரண்டும் பொருந்தாது',loan:'கடந்த 5 ஆண்டில் உங்கள் அரசு சுயதொழில் கடன் நிலை என்ன?',loanNote:'விதிப்படி முழுவதும் திருப்பிச் செலுத்திய முந்தைய MUDRA அல்லது PM SVANidhi கடன் அனுமதிக்கப்படலாம்.',loanNone:'இதேபோன்ற அரசு கடன் பெறவில்லை',loanRepaid:'MUDRA / PM SVANidhi கடன் மட்டும், முழுவதும் செலுத்திவிட்டேன்',loanBlocked:'வேறு இதேபோன்ற கடன் (எ.கா. PMEGP) அல்லது MUDRA / PM SVANidhi கடன் முழுமையாக செலுத்தவில்லை',allYes:'ஆம், அனைத்து நிபந்தனைகளும் பொருந்தும்',allNo:'இல்லை, அனைத்தும் பொருந்தவில்லை',conditions:'இந்த நிபந்தனைகள் அனைத்தும் உங்களுக்குப் பொருந்துமா?',yes:'ஆம்',no:'இல்லை',listen:'கேள்வியைக் கேள்',voice:'குரலில் பதில் சொல்',stop:'குரலை நிறுத்து',read:'முடிவைக் கேள்'},
 hi:{summary:'आपकी पात्रता का सार',criteria:'पूरी शर्तें और जानकारी',matched:'आपके उत्तर के आधार पर मेल',not_matched:'मेल नहीं',missing:'जानकारी नहीं दी',official_check:'बाकी',official:'सरकारी पुष्टि',details:'नीचे की जानकारी देखें',none:'इनमें से कोई नहीं',unsure:'निश्चित नहीं',choose:'काम चुनें',trade:'आप कौन-सा परंपरागत काम करते हैं?',tradeNote:'वही काम चुनें जो अभी करते हैं। सरकार की सूची के सभी 18 काम दिखाए गए हैं।',tradeSource:'18 कामों की सरकारी सूची',own:'क्या आप अभी यह काम अपने हाथों या औज़ारों से स्वतंत्र रूप से करते हैं?',ownNote:'अभी स्वयं परंपरागत कारीगर के रूप में काम करते हों तभी हाँ चुनें।',family:'क्या परिवार में कोई इस योजना में पहले से पंजीकृत है या अभी सरकारी नौकरी में है?',familyNote:'परिवार का अर्थ आप, जीवनसाथी और अविवाहित बच्चे हैं।',familyYes:'हाँ, कम से कम एक लागू है',familyNo:'नहीं, दोनों लागू नहीं हैं',loan:'पिछले 5 वर्षों में आपका सरकारी स्वरोजगार ऋण क्या रहा है?',loanNote:'नियमों के अनुसार पहले का पूरा चुकाया MUDRA या PM SVANidhi ऋण स्वीकार हो सकता है।',loanNone:'ऐसा सरकारी ऋण नहीं लिया',loanRepaid:'केवल MUDRA / PM SVANidhi ऋण, पूरा चुकाया',loanBlocked:'अन्य ऐसा ऋण (जैसे PMEGP) या MUDRA / PM SVANidhi पूरा नहीं चुकाया',allYes:'हाँ, सभी शर्तें लागू हैं',allNo:'नहीं, सभी शर्तें लागू नहीं हैं',conditions:'क्या ये सभी शर्तें आप पर लागू हैं?',yes:'हाँ',no:'नहीं',listen:'प्रश्न सुनें',voice:'आवाज़ से उत्तर दें',stop:'आवाज़ रोकें',read:'नतीजा सुनें'}
};
const schemeCheckPlain = lang => SCHEME_CHECK_PLAIN[lang]||SCHEME_CHECK_PLAIN.en;
const tradeColumn=lang=>({en:1,ta:2,hi:3})[lang]||1;
const shortSchemeCriterion=(field,lang)=>SCHEME_CHECK_SHORT[field]?.[tradeColumn(lang)-1]||(typeof SCOPED_RULE_FIELDS!=="undefined"?SCOPED_RULE_FIELDS[field]?.label?.[lang]:null)||field;
const schemeCheckNormalize=text=>String(text||'').trim().toLocaleLowerCase().replace(/[.!?।]+$/u,'').replace(/\s+/g,' ');
// Brief, affirmative questions for facts that can be asked independently.
// The longer verified prompt remains visible below when it adds conditions.
const SCHEME_CHECK_SHORT_Q={
 residence:['Do you live in a village or town?','நீங்கள் கிராமத்திலா நகரத்திலா வசிக்கிறீர்கள்?','आप गाँव में रहते हैं या शहर में?'],
 income:['What is your family income per year?','உங்கள் குடும்ப ஆண்டு வருமானம் எவ்வளவு?','आपके परिवार की सालाना आय कितनी है?'],
 govtSchoolHistory:['What school did you attend in classes 6–12?','6 முதல் 12 வரை எந்தப் பள்ளியில் படித்தீர்கள்?','कक्षा 6–12 में किस स्कूल में पढ़े?'],
 firstGraduate:['Are you the first graduate in your family?','குடும்பத்தில் முதல் பட்டதாரி நீங்களா?','क्या आप परिवार के पहले स्नातक हैं?'],
 siblingConcession:['Did a brother or sister already receive this fee concession?','உடன்பிறந்தவர் இந்தக் கட்டணச் சலுகையை ஏற்கெனவே பெற்றாரா?','क्या भाई या बहन ने यह शुल्क रियायत पहले ली है?'],
 parentIncomeBelow8L:['Is your parents’ yearly income below ₹8 lakh?','பெற்றோர் ஆண்டு வருமானம் ₹8 லட்சத்திற்குக் குறைவா?','क्या माता-पिता की सालाना आय ₹8 लाख से कम है?'],
 familyLand:['Does your family have registered farmland?','உங்கள் குடும்பத்திற்கு பதிவு செய்த விவசாய நிலம் உள்ளதா?','क्या परिवार के नाम पंजीकृत खेती की जमीन है?'],
 monthlyIncome15k:['Is your own monthly income ₹15,000 or less?','உங்கள் மாத வருமானம் ₹15,000 அல்லது குறைவா?','क्या आपकी अपनी मासिक आय ₹15,000 या कम है?'],
 incomeTaxpayer:['Do you pay income tax?','நீங்கள் வருமானவரி செலுத்துகிறீர்களா?','क्या आप आयकर देते हैं?'],
 esiInsured:['Are you covered by ESI through your employer?','உங்கள் முதலாளி மூலம் ESI காப்பீடு உள்ளதா?','क्या नियोक्ता के माध्यम से ESI बीमा है?'],
 firstEpfJob:['Was your first EPF job within these dates?','கீழுள்ள தேதிகளுக்குள் முதல் EPF வேலை தொடங்கியதா?','क्या पहली EPF नौकरी इन तारीखों के बीच शुरू हुई?'],
 epfJoiningWage:['Was your monthly salary at joining ₹1 lakh or less?','சேர்ந்தபோது மாத சம்பளம் ₹1 லட்சம் அல்லது குறைவா?','क्या नौकरी पर शुरुआती मासिक वेतन ₹1 लाख या कम था?'],
 newEnterprise:['Are you starting a new business?','புதிய தொழில் தொடங்கப் போகிறீர்களா?','क्या आप नया व्यवसाय शुरू कर रहे हैं?'],
 hasBankAccount:['Do you have a bank account?','உங்களிடம் வங்கிக் கணக்கு உள்ளதா?','क्या आपका बैंक खाता है?'],
 bcCommunity:['Do you belong to a TN BC, MBC or DNC community?','நீங்கள் தமிழ்நாடு BC, MBC அல்லது DNC பிரிவைச் சேர்ந்தவரா?','क्या आप तमिलनाडु BC, MBC या DNC वर्ग से हैं?'],
 parentIncomeAtMost250k:['Is parent/guardian yearly income ₹2.5 lakh or less?','பெற்றோர்/பாதுகாவலர் ஆண்டு வருமானம் ₹2.5 லட்சம் அல்லது குறைவா?','क्या माता-पिता/अभिभावक की सालाना आय ₹2.5 लाख या कम है?'],
 firstDiplomaGraduate:['Are you the first diploma holder or graduate in your family?','குடும்பத்தில் முதல் பட்டயதாரி அல்லது பட்டதாரி நீங்களா?','क्या आप परिवार में पहले डिप्लोमा/डिग्री धारक हैं?'],
 governmentQuota:['Is your seat in the government quota?','உங்கள் சேர்க்கை அரசு ஒதுக்கீட்டு இடமா?','क्या आपकी सीट सरकारी कोटे की है?'],
 handloomCoopMember:['Are you registered in a TN handloom weavers cooperative?','தமிழ்நாடு கைத்தறி கூட்டுறவில் பதிவு செய்துள்ளீர்களா?','क्या आप TN हथकरघा बुनकर सहकारी समिति में पंजीकृत हैं?'],
 handloomSavingsMember:['Are you in the TN handloom savings scheme?','தமிழ்நாடு கைத்தறி சேமிப்பு திட்டத்தில் உள்ளீர்களா?','क्या आप TN हथकरघा बचत योजना में पंजीकृत हैं?'],
 streetVendor:['Do you currently sell goods or services on the street?','இப்போது தெருவில் பொருள் அல்லது சேவை விற்கிறீர்களா?','क्या आप अभी सड़क पर सामान या सेवाएँ बेचते हैं?']
};
const shortSchemeQuestion=(field,lang)=>SCHEME_CHECK_SHORT_Q[field]?.[tradeColumn(lang)-1]||null;
const SCHEME_CHECK_COMPOUND=new Set(['informalWorker','traderEligible','tnStateEmployee','tnStatePensioner','epfSixMonths','boardMembership','boardSpectacles','parentBoardEducation','insuranceAccount','pmegpBasic']);
function schemeCheckCompactSummary(result,lang){
 const copy=schemeCheckPlain(lang),rows=[],seen=new Set();
 for(const row of result.criterion_results||[]){
   if(!['matched','not_matched','missing','official_check'].includes(row.status))continue;
   const key=row.status==='official_check'?'official_check':row.field+':'+row.status;
   if(seen.has(key))continue;seen.add(key);
   rows.push({field:row.field,name:row.status==='official_check'?copy.official:shortSchemeCriterion(row.field,lang),status:row.status,text:copy[row.status]});
 }
 return rows;
}
function schemeCheckChoice(key, raw) {
 if(raw==='unsure')return {skip:true};
 if(key==='trade') return raw==='none'?{value:'no'}:SCHEME_CHECK_TRADES.some(t=>t[0]===raw)?{trade:raw}:null;
 if(key==='family')return raw==='any'?{value:'no'}:raw==='none'?{value:'yes'}:null;
 if(key==='loan')return raw==='none'||raw==='repaid'?{value:'yes'}:raw==='blocked'?{value:'no'}:null;
 return null;
}
function schemeCheckVoiceChoice(kind,transcript,control,lang) {
 const input=schemeCheckNormalize(transcript),copy=schemeCheckPlain(lang);
 const option=[...control.options].find(o=>o.value&&[schemeCheckNormalize(o.textContent),schemeCheckNormalize(o.value)].includes(input));
 if(option) return option.value;
 if(['not sure','unknown','தெரியவில்லை','உறுதியாக தெரியவில்லை','पता नहीं','निश्चित नहीं'].includes(input))return 'unsure';
 if(kind==='trade'){
    const aliases={
      carpenter:['தச்சு','தச்சு வேலை','தச்சர்','बढ़ई','सुतार'],
      blacksmith:['கொல்லர்','இரும்பு வேலை','लोहार'],
      tailor:['தையல்','தையல்காரர்','दर्जी'],
      barber:['முடி திருத்தம்','முடி திருத்துபவர்','நாவிதர்','नाई'],
      potter:['மண்பாண்டம்','குயவர்','कुम्हार'],
      mason:['கொத்தனார்','राजमिस्त्री'],goldsmith:['பொற்கொல்லர்','सुनार']
    };
    if(['none','none of these','எதுவும் இல்லை','இதில் எதுவும் இல்லை','कोई नहीं'].includes(input))return 'none';
    // Exact names in all three languages and limited common aliases. Avoid
    // guessing a trade from an ambiguous "yes", description or job title.
    return SCHEME_CHECK_TRADES.find(t=>t.slice(1).some(x=>schemeCheckNormalize(x)===input)||aliases[t[0]]?.includes(input))?.[0]||null;
 }
 const yes=['yes','ஆம்','ஆமா','ஆமாம்','हाँ','हां'].includes(input),no=['no','இல்லை','இல்ல','नहीं','नही'].includes(input);
 if(kind==='family')return yes?'any':no?'none':null;
 if(kind==='loan')return ['no loan','no similar loan','no government loan','loan not taken','கடன் பெறவில்லை','அரசு கடன் பெறவில்லை','ऋण नहीं लिया','सरकारी ऋण नहीं लिया'].includes(input)?'none':null; // Bare yes/no is ambiguous.
 return null;
}
