// Local, source-grounded citizen guidance. No profile is sent to a server.
let conversationScheme = null;
let lastGroundedAnswer = null;
const skippedFollowUps = new Set();
const CITIZEN_COPY = {
 en:{follow:'One more detail may help',why:'This detail can help check:',listen:'Hear question',voice:'Answer by voice',confirm:'Confirm and update results',skip:'Skip for now',invalid:'Please choose a valid answer. We will not guess.',updated:'Results updated using your answer.',input:'Your answer',none:'Leave unanswered if you are unsure.',ask:'Ask about this scheme',print:'Print / Save checklist as PDF',checklist:'Application checklist',prepared:'Reviewed',pending:'To prepare',source:'Official site',unknown:'No verified answer in our catalog. Check the official source.',noProfile:'Check your eligibility first by entering your details. I cannot confirm eligibility without them.',choose:'In this demo, try asking for a scheme by name, such as PM-KISAN, and then ask about documents, eligibility or how to apply.',catalog:'This is a catalog entry, not a personal recommendation.',notMatch:'Your stated details do not match the checked rules.',need:'More details are needed:',match:'Your stated details match the checked rules.',verify:'Some official conditions still need verification.',saved:'No personal identifiers are included. Choose Save as PDF in the print dialog.'},
 ta:{follow:'மேலும் ஒரு விவரம் உதவும்',why:'இந்த விவரம் இத்திட்டங்களைச் சரிபார்க்க உதவும்:',listen:'கேள்வியைக் கேளுங்கள்',voice:'குரலில் பதிலளிக்கவும்',confirm:'உறுதி செய்து முடிவுகளை மாற்று',skip:'இப்போது தவிர்க்கவும்',invalid:'சரியான பதிலைத் தேர்ந்தெடுங்கள். நாங்கள் ஊகிக்க மாட்டோம்.',updated:'உங்கள் பதிலின் அடிப்படையில் முடிவுகள் புதுப்பிக்கப்பட்டன.',input:'உங்கள் பதில்',none:'உறுதியாகத் தெரியாவிட்டால் பதில் அளிக்க வேண்டாம்.',ask:'இந்தத் திட்டத்தைப் பற்றிக் கேளுங்கள்',print:'அச்சிடு / PDF ஆக சேமி',checklist:'விண்ணப்ப ஆவணப் பட்டியல்',prepared:'பார்த்தது',pending:'தயார் செய்ய',source:'அதிகாரப்பூர்வ தளம்',unknown:'எங்கள் பட்டியலில் உறுதிப்படுத்தப்பட்ட பதில் இல்லை. அதிகாரப்பூர்வ தளத்தைப் பாருங்கள்.',noProfile:'முதலில் உங்கள் விவரங்களைக் கொடுத்து தகுதியைச் சரிபாருங்கள். அவை இல்லாமல் தகுதியை உறுதி செய்ய முடியாது.',choose:'PM-KISAN போன்ற திட்டத்தின் பெயரை முதலில் கேளுங்கள். பிறகு ஆவணங்கள், தகுதி அல்லது விண்ணப்பிப்பது பற்றி கேளுங்கள்.',catalog:'இது திட்டப் பட்டியலில் உள்ள பதிவு; தனிப்பட்ட பரிந்துரை அல்ல.',notMatch:'நீங்கள் கூறிய விவரங்கள் சரிபார்த்த விதிகளுடன் பொருந்தவில்லை.',need:'மேலும் விவரங்கள் தேவை:',match:'நீங்கள் கூறிய விவரங்கள் சரிபார்த்த விதிகளுடன் பொருந்துகின்றன.',verify:'சில விதிகளை அதிகாரப்பூர்வமாகச் சரிபார்க்க வேண்டும்.',saved:'தனிப்பட்ட அடையாள விவரங்கள் சேர்க்கப்படாது. அச்சிடும் திரையில் PDF ஆக சேமிக்கவும்.'},
 hi:{follow:'एक और जानकारी मदद कर सकती है',why:'इन योजनाओं की जाँच में मदद मिलेगी:',listen:'प्रश्न सुनें',voice:'आवाज़ से जवाब दें',confirm:'पुष्टि करके नतीजे बदलें',skip:'अभी छोड़ें',invalid:'सही उत्तर चुनें। हम अनुमान नहीं लगाएंगे।',updated:'आपके उत्तर के आधार पर नतीजे बदले गए।',input:'आपका उत्तर',none:'यदि निश्चित नहीं हैं तो खाली छोड़ें।',ask:'इस योजना के बारे में पूछें',print:'प्रिंट / PDF में सहेजें',checklist:'आवेदन चेकलिस्ट',prepared:'देख लिया',pending:'तैयार करें',source:'आधिकारिक वेबसाइट',unknown:'हमारी सूची में सत्यापित उत्तर नहीं है। आधिकारिक स्रोत देखें।',noProfile:'पहले अपनी जानकारी देकर पात्रता जाँचें। उसके बिना पात्रता की पुष्टि नहीं कर सकते।',choose:'PM-KISAN जैसी योजना का नाम पूछें, फिर दस्तावेज़ों, पात्रता या आवेदन के बारे में पूछें।',catalog:'यह सूची की प्रविष्टि है, व्यक्तिगत सुझाव नहीं।',notMatch:'आपकी बताई जानकारी जाँची गई शर्तों से मेल नहीं खाती।',need:'और जानकारी चाहिए:',match:'आपकी जानकारी जाँची गई शर्तों से मेल खाती है।',verify:'कुछ आधिकारिक शर्तों की पुष्टि आवश्यक है।',saved:'कोई निजी पहचान विवरण नहीं जोड़ा जाता। प्रिंट स्क्रीन में PDF में सहेजें चुनें।'}
};
const citizenCopy = lang => CITIZEN_COPY[lang] || CITIZEN_COPY.en;
const FOLLOW_FIELDS = {
 residence:{id:'residence',key:'residence',q:{en:'Do you live in a rural (village) or urban (town/city) area?',ta:'கிராமப்புறத்தில் வசிக்கிறீர்களா அல்லது நகர்ப்புறத்தில் வசிக்கிறீர்களா?',hi:'क्या आप ग्रामीण (गाँव) या शहरी (नगर) क्षेत्र में रहते हैं?'}},
 income:{id:'income',key:'annualFamilyIncome',q:{en:'What is your annual family income in rupees?',ta:'உங்கள் குடும்ப ஆண்டு வருமானம் எவ்வளவு ரூபாய்?',hi:'आपकी वार्षिक पारिवारिक आय कितने रुपये है?'}},
 govtSchoolHistory:{id:'govtschool',key:'govtSchoolHistory',q:{en:'Which type of school did you study in throughout classes 6–12: government, Tamil-medium government-aided, or other?',ta:'6 முதல் 12 வரை எந்த வகைப் பள்ளியில் படித்தீர்கள்: அரசுப் பள்ளி, அரசு உதவிபெறும் தமிழ்வழிப் பள்ளி அல்லது பிற பள்ளியா?',hi:'कक्षा 6–12 में किस प्रकार के स्कूल में पढ़े: सरकारी, तमिल माध्यम सहायता प्राप्त या अन्य?'}},
 firstGraduate:{id:'firstgraduate',key:'firstGraduate',q:{en:'Are you the first graduate in your family?',ta:'நீங்கள் குடும்பத்தின் முதல் பட்டதாரியா?',hi:'क्या आप अपने परिवार के पहले स्नातक हैं?'}},
 counsellingAdmission:{id:'counselling',key:'counsellingAdmission',q:{en:'Were you admitted through single-window counselling? Leave blank if not yet admitted.',ta:'ஒற்றைச் சாளரக் கலந்தாய்வு மூலம் சேர்ந்தீர்களா? இன்னும் சேரவில்லை என்றால் காலியாக விடுங்கள்.',hi:'एकल-खिड़की काउंसलिंग से प्रवेश लिया? अभी प्रवेश नहीं हुआ तो खाली छोड़ें।'}},
 siblingConcession:{id:'siblingconcession',key:'siblingConcession',q:{en:'Has any sibling already used First Graduate tuition fee concession for a professional course?',ta:'சகோதரர் அல்லது சகோதரி தொழில்முறைப் படிப்புக்கான முதல் பட்டதாரி கட்டணச் சலுகையை ஏற்கெனவே பெற்றாரா?',hi:'क्या भाई या बहन व्यावसायिक पाठ्यक्रम के लिए प्रथम स्नातक शुल्क रियायत पहले ले चुके हैं?'}},
 parentIncomeBelow8L:{id:'parentincome',key:'parentIncomeBelow8L',q:{en:'Is your parents’ combined annual income from all sources strictly below ₹8 lakh?',ta:'அனைத்து வருமானங்களையும் சேர்த்து பெற்றோரின் மொத்த ஆண்டு வருமானம் ₹8 லட்சத்திற்குக் குறைவா?',hi:'क्या सभी स्रोतों से माता-पिता की कुल वार्षिक आय ₹8 लाख से कम है?'}},
 familyLand:{id:'familyland',key:'familyLand',q:{en:'Does your family have registered cultivable land?',ta:'உங்கள் குடும்பத்திற்கு பதிவு செய்யப்பட்ட விவசாய நிலம் உள்ளதா?',hi:'क्या आपके परिवार के पास पंजीकृत खेती की जमीन है?'}},
 institution:{id:'institution',key:'institutionType',q:{en:'What type of institution do you study at?',ta:'நீங்கள் எந்த வகையான கல்வி நிறுவனத்தில் படிக்கிறீர்கள்?',hi:'आप किस प्रकार के संस्थान में पढ़ते हैं?'}},
 courseType:{id:'course',key:'courseType',q:{en:'What type of course are you studying?',ta:'நீங்கள் எந்த வகையான படிப்பைப் படிக்கிறீர்கள்?',hi:'आप किस प्रकार का पाठ्यक्रम पढ़ रहे हैं?'}}
};
Object.assign(FOLLOW_FIELDS,{"informalWorker": {"id": "informalworker", "key": "informalWorker", "q": {"en": "Do you work in the unorganised sector and have no EPFO, ESIC or government-funded NPS membership?", "ta": "அமைப்புசாரா துறையில் பணிபுரிகிறீர்களா, மேலும் EPFO, ESIC அல்லது அரசு நிதியுதவி NPS உறுப்பினராக இல்லையா?", "hi": "क्या आप असंगठित क्षेत्र में काम करते हैं और EPFO, ESIC या सरकारी NPS सदस्य नहीं हैं?"}}, "monthlyIncome15k": {"id": "monthly15k", "key": "monthlyIncome15k", "q": {"en": "Is your own monthly income ₹15,000 or less (not family income)?", "ta": "உங்கள் தனிப்பட்ட மாத வருமானம் ₹15,000 அல்லது அதற்குக் குறைவா (குடும்ப வருமானம் அல்ல)?", "hi": "क्या आपकी व्यक्तिगत मासिक आय ₹15,000 या कम है (पारिवारिक आय नहीं)?"}}, "incomeTaxpayer": {"id": "taxpayer", "key": "incomeTaxpayer", "q": {"en": "Are you an income tax payer?", "ta": "நீங்கள் வருமானவரி செலுத்துபவரா?", "hi": "क्या आप आयकरदाता हैं?"}}, "tnStateEmployee": {"id": "tnstateemployee", "key": "tnStateEmployee", "q": {"en": "Are you a Tamil Nadu State government employee or employee of an organisation covered by TN NHIS?", "ta": "நீங்கள் தமிழக அரசு ஊழியரா அல்லது தமிழக NHIS-ல் உள்ள நிறுவன ஊழியரா?", "hi": "क्या आप तमिलनाडु राज्य सरकार या TN NHIS में शामिल संस्था के कर्मचारी हैं?"}}, "tnStatePensioner": {"id": "tnstatepensioner", "key": "tnStatePensioner", "q": {"en": "Do you draw Tamil Nadu treasury pension/family pension or qualify under the specified CPS/TAPS retirement route?", "ta": "தமிழக கருவூல ஓய்வூதியம்/குடும்ப ஓய்வூதியம் பெறுகிறீர்களா அல்லது குறிப்பிட்ட CPS/TAPS ஓய்வு பிரிவில் தகுதி உள்ளதா?", "hi": "क्या आपको तमिलनाडु कोषागार पेंशन/परिवार पेंशन मिलती है या निर्दिष्ट CPS/TAPS सेवानिवृत्ति मार्ग पात्र है?"}}, "esiInsured": {"id": "esiinsured", "key": "esiInsured", "q": {"en": "Are you already registered as an ESI-insured employee through your employer?", "ta": "உங்கள் முதலாளி மூலம் ESI காப்பீட்டில் ஏற்கெனவே பதிவு செய்யப்பட்டுள்ளீர்களா?", "hi": "क्या आप नियोक्ता द्वारा ESI बीमित कर्मचारी के रूप में पहले से पंजीकृत हैं?"}}, "firstEpfJob": {"id": "firstepfjob", "key": "firstEpfJob", "q": {"en": "Was your first-ever EPF-contributing job started between 1 Aug 2025 and 31 Jul 2027?", "ta": "உங்கள் முதல் EPF பங்களிப்பு வேலை 1 ஆகஸ்ட் 2025 முதல் 31 ஜூலை 2027 வரை தொடங்கியதா?", "hi": "क्या आपकी पहली EPF अंशदान वाली नौकरी 1 अगस्त 2025 से 31 जुलाई 2027 के बीच शुरू हुई?"}}, "epfJoiningWage": {"id": "epfwage", "key": "epfJoiningWage", "q": {"en": "Were your gross monthly wages at joining ₹1 lakh or less?", "ta": "பணியில் சேர்ந்தபோது உங்கள் மொத்த மாத ஊதியம் ₹1 லட்சம் அல்லது அதற்குக் குறைவா?", "hi": "क्या नौकरी शुरू करते समय आपका सकल मासिक वेतन ₹1 लाख या कम था?"}}, "epfSixMonths": {"id": "epfsixmonths", "key": "epfSixMonths", "q": {"en": "Have you completed the required six months of EPF contributions with the same employer (seasonal exception as applicable)?", "ta": "அதே முதலாளியிடம் தேவையான ஆறு மாத EPF பங்களிப்பை முடித்துள்ளீர்களா (பொருந்தும் பருவகால விதியுடன்)?", "hi": "क्या उसी नियोक्ता के साथ आवश्यक छह माह EPF अंशदान पूरा हुआ (लागू मौसमी नियम सहित)?"}}, "newEnterprise": {"id": "newenterprise", "key": "newEnterprise", "q": {"en": "Are you planning to start a qualifying new enterprise (not simply expand an existing one)?", "ta": "ஏற்கெனவே உள்ள தொழிலை விரிவாக்குவது அல்லாமல் தகுதியான புதிய தொழில் தொடங்கத் திட்டமிடுகிறீர்களா?", "hi": "क्या आप मौजूदा व्यवसाय के विस्तार के बजाय पात्र नया उद्यम शुरू करना चाहते हैं?"}}, "traderEligible": {"id": "tradereligible", "key": "traderEligible", "q": {"en": "Are you a trader, shopkeeper or self-employed person with annual turnover ₹1.5 crore or less, not paying income tax, and not enrolled in EPFO, ESIC, NPS or PM-SYM?", "ta": "நீங்கள் வணிகர், கடைக்காரர் அல்லது சுயதொழிலாளரா? ஆண்டு விற்றுமுதல் ₹1.5 கோடி வரை, வருமானவரி செலுத்தாதவர், EPFO, ESIC, NPS, PM-SYM உறுப்பினர் அல்லாதவரா?", "hi": "क्या आप ₹1.5 करोड़ तक वार्षिक कारोबार वाले व्यापारी, दुकानदार या स्वरोजगार वाले हैं, आयकरदाता नहीं और EPFO, ESIC, NPS या PM-SYM सदस्य नहीं?"}}, "hasBankAccount": {"id": "hasbankaccount", "key": "hasBankAccount", "q": {"en": "Do you already have a bank account? (Optional; no account details)", "ta": "உங்களுக்கு ஏற்கெனவே வங்கிக் கணக்கு உள்ளதா? (விருப்பம்; கணக்கு விவரங்கள் வேண்டாம்)", "hi": "क्या आपका पहले से बैंक खाता है? (वैकल्पिक; खाता विवरण नहीं)"}}, "insuranceAccount": {"id": "insuranceaccount", "key": "insuranceAccount", "q": {"en": "Do you have an individual account at a participating bank or post office and want to check low-cost insurance? (No enrolment or payment here.)", "ta": "பங்கேற்கும் வங்கி அல்லது அஞ்சலகத்தில் தனிப்பட்ட கணக்கு உள்ளதா, குறைந்த கட்டணக் காப்பீட்டை அறிய விரும்புகிறீர்களா? (இங்கு பதிவு அல்லது பணம் செலுத்த வேண்டாம்.)", "hi": "क्या भागीदार बैंक या डाकघर में व्यक्तिगत खाता है और कम लागत बीमा देखना चाहते हैं? (यहाँ नामांकन या भुगतान नहीं।)"}}});
Object.assign(FOLLOW_FIELDS,{"boardMembership": {"id": "boardmembership", "key": "boardMembership", "q": {"en": "Do you have active membership in a Tamil Nadu construction, drivers or manual workers welfare board at the qualifying event?", "ta": "தகுதி நிகழ்வின்போது தமிழக கட்டுமான, ஓட்டுநர் அல்லது உடலுழைப்புத் தொழிலாளர் நலவாரியத்தில் உங்கள் பதிவு நடப்பில் இருந்ததா?", "hi": "पात्र घटना के समय क्या तमिलनाडु निर्माण, चालक या श्रमिक कल्याण बोर्ड में आपका पंजीकरण सक्रिय था?"}}, "boardSpectacles": {"id": "boardspectacles", "key": "boardSpectacles", "q": {"en": "Do you have an eye specialist prescription, a dated numbered spectacles receipt and no earlier board spectacles benefit?", "ta": "கண் மருத்துவர் பரிந்துரை, தேதி மற்றும் எண் உள்ள கண்கண்ணாடி ரசீது உள்ளதா, மேலும் இதற்கு முன் வாரிய கண்கண்ணாடி உதவி பெறவில்லையா?", "hi": "क्या आपके पास नेत्र विशेषज्ञ की पर्ची, दिनांक व क्रमांक वाली चश्मे की रसीद है और पहले बोर्ड से चश्मा सहायता नहीं ली?"}}, "parentBoardEducation": {"id": "parentboardeducation", "key": "parentBoardEducation", "q": {"en": "Is a parent actively registered with a Tamil Nadu workers welfare board, within the two-child education assistance limit, with only one parent claiming?", "ta": "தமிழக தொழிலாளர் நலவாரியத்தில் பெற்றோர் பதிவு நடப்பில் உள்ளதா, இரண்டு குழந்தைகள் கல்வி உதவி வரம்புக்குள் ஒரு பெற்றோர் மட்டும் கோருகிறாரா?", "hi": "क्या माता या पिता का तमिलनाडु श्रमिक कल्याण बोर्ड पंजीकरण सक्रिय है, दो बच्चों की शिक्षा सहायता सीमा के भीतर, और केवल एक अभिभावक दावा कर रहा है?"}}});
Object.assign(FOLLOW_FIELDS,{"bcCommunity": {"id": "bccommunity", "key": "bcCommunity", "q": {"en": "Do you belong to a Tamil Nadu BC, MBC or DNC category? (optional; no certificate number needed)", "ta": "தமிழ்நாடு BC, MBC அல்லது DNC பிரிவைச் சேர்ந்தவரா? (விருப்பம்; சான்றிதழ் எண் தேவையில்லை)", "hi": "क्या आप तमिलनाडु BC, MBC या DNC वर्ग में आते हैं? (वैकल्पिक; प्रमाणपत्र नंबर नहीं चाहिए)"}}, "bcCourseTrack": {"id": "bccoursetrack", "key": "bcCourseTrack", "q": {"en": "Which scholarship course track applies? (optional)", "ta": "எந்த உதவித்தொகைப் படிப்பு வகை பொருந்துகிறது? (விருப்பம்)", "hi": "कौन-सा छात्रवृत्ति पाठ्यक्रम वर्ग लागू है? (वैकल्पिक)"}}, "parentIncomeAtMost250k": {"id": "bcparentincome", "key": "parentIncomeAtMost250k", "q": {"en": "Is the combined annual parent/guardian income ₹2.5 lakh or less? (optional)", "ta": "பெற்றோர்/பாதுகாவலரின் மொத்த ஆண்டு வருமானம் ₹2.5 லட்சம் அல்லது அதற்குக் குறைவா? (விருப்பம்)", "hi": "क्या माता-पिता/अभिभावक की कुल वार्षिक आय ₹2.5 लाख या कम है? (वैकल्पिक)"}}, "firstDiplomaGraduate": {"id": "bcfirstdiploma", "key": "firstDiplomaGraduate", "q": {"en": "Are you the first diploma holder or graduate in your family? (optional)", "ta": "குடும்பத்தில் முதல் பட்டயதாரி அல்லது பட்டதாரி நீங்களா? (விருப்பம்)", "hi": "क्या आप परिवार के पहले डिप्लोमा धारक या स्नातक हैं? (वैकल्पिक)"}}, "governmentQuota": {"id": "bcgovtquota", "key": "governmentQuota", "q": {"en": "For a self-financing institution, is your seat in the government quota? (optional)", "ta": "சுயநிதி நிறுவனத்தில் உங்கள் சேர்க்கை அரசு ஒதுக்கீட்டு இடமா? (விருப்பம்)", "hi": "स्ववित्तपोषित संस्थान में क्या आपकी सीट सरकारी कोटे की है? (वैकल्पिक)"}}});
Object.assign(FOLLOW_FIELDS,{"handloomCoopMember": {"id": "handloomcoopmember", "key": "handloomCoopMember", "q": {"en": "Are you an enrolled member of a Tamil Nadu handloom weavers cooperative society? (optional)", "ta": "தமிழ்நாடு கைத்தறி நெசவாளர் கூட்டுறவு சங்கத்தின் பதிவு பெற்ற உறுப்பினரா? (விருப்பம்)", "hi": "क्या आप तमिलनाडु हथकरघा बुनकर सहकारी समिति के पंजीकृत सदस्य हैं? (वैकल्पिक)"}}, "handloomSavingsMember": {"id": "handloomsavingsmember", "key": "handloomSavingsMember", "q": {"en": "Are you enrolled in the Tamil Nadu Co-operative Handloom Weavers Savings and Security Scheme? (optional)", "ta": "தமிழ்நாடு கூட்டுறவு கைத்தறி நெசவாளர் சேமிப்பு பாதுகாப்புத் திட்டத்தில் பதிவு பெற்ற உறுப்பினரா? (விருப்பம்)", "hi": "क्या आप तमिलनाडु सहकारी हथकरघा बुनकर बचत एवं सुरक्षा योजना में पंजीकृत हैं? (वैकल्पिक)"}}});
Object.assign(FOLLOW_FIELDS,{"streetVendor": {"id": "streetvendor", "key": "streetVendor", "q": {"en": "Do you currently sell goods or services as a street vendor or hawker in a covered town? (optional)", "ta": "பொருந்தும் நகரத்தில் தெருவோர வியாபாரியாக பொருட்கள் அல்லது சேவைகளை விற்கிறீர்களா? (விருப்பம்)", "hi": "क्या आप किसी पात्र नगर में पथ विक्रेता या फेरीवाले के रूप में सामान या सेवाएँ बेचते हैं? (वैकल्पिक)"}}, "pmvTrade": {"id": "pmvtrade", "key": "pmvTrade", "q": {"en": "Do you currently work independently with hands/tools in one of the 18 PM Vishwakarma traditional trades listed in the scheme guide? (optional)", "ta": "திட்ட வழிகாட்டியில் உள்ள PM விஸ்வகர்மாவின் 18 பாரம்பரிய தொழில்களில் ஒன்றில் கைகள்/கருவிகளுடன் சுயதொழில் செய்கிறீர்களா? (விருப்பம்)", "hi": "क्या आप योजना मार्गदर्शिका के 18 पीएम विश्वकर्मा पारंपरिक ट्रेडों में हाथ/औजार से स्वतंत्र काम करते हैं? (वैकल्पिक)"}}, "pmvFamilyClear": {"id": "pmvfamilyclear", "key": "pmvFamilyClear", "q": {"en": "Is no member of your family (self, spouse, unmarried children) already registered under PM Vishwakarma or in government service? (optional)", "ta": "குடும்பத்தில் (நீங்கள், துணை, திருமணமாகாத குழந்தைகள்) யாரும் PM விஸ்வகர்மா பதிவு செய்யாதவராகவும் அரசுப் பணியில் இல்லாதவராகவும் இருக்கிறார்களா? (விருப்பம்)", "hi": "क्या परिवार (स्वयं, जीवनसाथी, अविवाहित बच्चे) में कोई पीएम विश्वकर्मा में पहले से पंजीकृत या सरकारी सेवा में नहीं है? (वैकल्पिक)"}}, "pmvLoanClear": {"id": "pmvloanclear", "key": "pmvLoanClear", "q": {"en": "Have you avoided similar government self-employment loans in the last 5 years, or fully repaid an earlier MUDRA/PM SVANidhi loan as permitted? (optional)", "ta": "கடந்த 5 ஆண்டில் இதே போன்ற அரசு சுயதொழில் கடன் பெறவில்லையா அல்லது விதிப்படி MUDRA/PM SVANidhi கடனை முழுமையாகத் திருப்பிச் செலுத்திவிட்டீர்களா? (விருப்பம்)", "hi": "क्या पिछले 5 वर्षों में समान सरकारी स्वरोजगार ऋण नहीं लिया, या अनुमत पिछले MUDRA/PM SVANidhi ऋण को पूरा चुका दिया? (वैकल्पिक)"}}, "pmegpBasic": {"id": "pmegpBasic", "key": "pmegpBasic", "q": {"en": "Is your planned new PMEGP project non-farm, with capital expenditure, no previous subsidy for the unit and no other family member claiming this new-unit benefit? (optional)", "ta": "புதிய PMEGP திட்டம் விவசாயமல்லாதது, மூலதனச் செலவுடன், அலகுக்கு முந்தைய மானியமின்றி, குடும்பத்தில் வேறு யாரும் இதே உதவியைக் கோராததா? (விருப்பம்)", "hi": "क्या नया PMEGP गैर-कृषि उद्यम पूंजीगत खर्च वाला है, इकाई को पूर्व सब्सिडी नहीं और परिवार का कोई दूसरा सदस्य यह लाभ नहीं ले रहा? (वैकल्पिक)"}}});
// The form's conditional controls are the authority for whether a question
// can be answered. Do not infer an eligibility answer from a disabled field.
function answerableFieldControl(field) {
    const id = FOLLOW_FIELDS[field]?.id ||
        ({age:'age',gender:'gender',occupation:'occupation',state:'state',studyYear:'year'})[field];
    const source = id && document.getElementById('input-'+id);
    return source && !source.matches(':disabled') ? source : null;
}
function answerableMissingFields(result) {
    return result.missing_fields.filter(field => answerableFieldControl(field));
}

function clearCitizenSession() {
    if (typeof closeSchemeEligibilityCheck === 'function') closeSchemeEligibilityCheck();
    conversationScheme = null; lastGroundedAnswer = null; skippedFollowUps.clear();
    document.getElementById('citizen-print-sheet')?.remove();
    document.getElementById('chatbot-messages')?.replaceChildren();
    const input = document.getElementById('chatbot-input'); if(input) input.value='';
    // The lookup input can contain a pasted message with private details.
    // Invalidate it with the profile, not just on a complete restart.
    const scamInput = document.getElementById('scam-input');
    if (scamInput) scamInput.value = '';
    const scamResult = document.getElementById('scam-result');
    if (scamResult) { scamResult.replaceChildren(); scamResult.classList.add('hidden'); }
}
function makeSmartFollowUp(lang) {
    if (!analysisResults) return null;
    const options = new Map(), copy=citizenCopy(lang);
    // Required missing criteria first; optional facts are asked only for a relevant match.
    // Retrieval ranks display candidates, not the established missing-field
    // question sequence. Preserve the catalogue-order tie break within each
    // original decision bucket so an optional question cannot jump ahead.
    const order = new Map(Object.keys(VERIFIED_SCHEMES).map((id,i)=>[id,i]));
    const originalOrder = (a,b) => (order.get(a.id)??Infinity)-(order.get(b.id)??Infinity);
    const matched = personalizedSchemes().filter(e=>!e.scheme.scopedScreening);
    const followupEntries = [
        ...relevantMissingSchemes().slice().sort(originalOrder),
        ...matched.filter(e=>e.result.status==='eligible').sort(originalOrder),
        ...matched.filter(e=>e.result.status==='verify_official').sort(originalOrder)
    ];
    for (const entry of followupEntries) {
        for (const criterion of entry.result.criterion_results || []) {
            const f = FOLLOW_FIELDS[criterion.field], source = f && answerableFieldControl(criterion.field);
            if(criterion.status !== 'missing' || !source || skippedFollowUps.has(criterion.field) ||
                (analysisResults.profile[f.key] != null && analysisResults.profile[f.key] !== '')) continue;
            if(!options.has(criterion.field)) options.set(criterion.field,{field:f,schemes:new Set(),required:0});
            const o=options.get(criterion.field); o.schemes.add(entry.scheme.name[lang] || entry.scheme.name.en);
            if(entry.result.missing_fields.includes(criterion.field)) o.required++;
        }
    }
    const selected=[...options].sort((a,b)=>Number(a[0]==="bcCommunity")-Number(b[0]==="bcCommunity") || b[1].required-a[1].required || b[1].schemes.size-a[1].schemes.size)[0];
    if(!selected) return null;
    const [key,{field,schemes}] = selected, question=field.q[lang] || field.q.en;
    const section=document.createElement('section'); section.className='smart-followup'; section.id='smart-followup';
    const h=document.createElement('h3'); h.textContent=copy.follow;
    const label=document.createElement('label'); label.textContent=question; label.htmlFor='followup-answer';
    const reason=document.createElement('p'); reason.textContent=copy.why+' '+[...schemes].slice(0,3).join(', ')+(schemes.size>3?' …':'');
    const hint=document.createElement('p'); hint.textContent=copy.none;
    const source=document.getElementById('input-'+field.id), answer=source.cloneNode(true);
    answer.id='followup-answer'; answer.removeAttribute('required'); answer.value='';
    answer.setAttribute('aria-label',question);
    answer.addEventListener('input',cancelVoiceCapture);
    answer.addEventListener('change',cancelVoiceCapture);
    answer.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));
    const status=document.createElement('p'); status.className='followup-status'; status.setAttribute('role','status');
    const actions=document.createElement('div'); actions.className='followup-actions';
    const listen=guideAudioButton(copy.listen,copy.listen,'followup-listen',()=>speakText(lang==='ta'&&!findVoiceForLang(lang)?(document.getElementById('label-'+field.id)?.textContent||question):question,lang));
    const microphone=guideAudioButton(copy.voice,copy.voice,'followup-voice',()=>{
        if(activeVoiceCapture){cancelVoiceCapture();return;}
        status.textContent='';
        captureVoice({onTranscript:transcript=>{
            const value=parseFollowUpAnswer(key,transcript,answer);
            if(value===null){status.textContent=copy.invalid;return;}
            answer.value=String(value); status.textContent=copy.confirm;
        },onFailure:r=>status.textContent=voiceMessage(r),onFinish:()=>microphone.removeAttribute('aria-pressed')});
        if(activeVoiceCapture) microphone.setAttribute('aria-pressed','true');
    });
    const submit=guideAudioButton(copy.confirm,copy.confirm,'followup-confirm',()=>{
        if(!answer.value.trim()||!answer.checkValidity()){status.textContent=copy.invalid;return;}
        const value=key==='income'?Number(answer.value):answer.value;
        if(key==='income'&&(!Number.isSafeInteger(value)||value<0||value>1000000000)){status.textContent=copy.invalid;return;}
        if(key!=='income'&&![...source.options].some(o=>o.value===value&&o.value)){status.textContent=copy.invalid;return;}
        cancelVoiceCapture();
        stopSpeech();
        source.value=String(value); collectedProfile[field.key]=value;
        analysisResults=evaluateDemoSchemes({...analysisResults.profile,[field.key]:value},lang);
        guideReview.clear(); activeGuideSchemeIndex=0;
        goToExplanations(true); showToast('✓',copy.updated);
    });
    const skip=guideAudioButton(copy.skip,copy.skip,'followup-skip',()=>{
        cancelVoiceCapture();
        skippedFollowUps.add(key); goToExplanations(true);
    });
    actions.append(listen,microphone,submit,skip);
    section.append(h,label,reason,hint,answer,status,actions); return section;
}
function parseFollowUpAnswer(key,text,control) {
    if (key==='income') return parseAnnualFamilyIncome(text,{bare:true});
    if (key==='residence') return parseResidence(text,{bare:true});
    const input=text.trim().toLocaleLowerCase().replace(/[.!?।]+$/u,'');
    if(typeof SCOPED_RULE_FIELDS!=='undefined' && SCOPED_RULE_FIELDS[key]){
        if(SCOPED_RULE_FIELDS[key].options){
            const match=[...control.options].find(o=>o.value&&[o.textContent.trim().toLowerCase(),o.value.toLowerCase()].includes(input));
            return match?.value||null;
        }
        if(['yes','ஆம்','ஆமாம்','ஆமா','हाँ','हां','aama','ama'].includes(input))return 'yes';
        if(['no','இல்லை','இல்ல','नहीं','नही','illa','illai'].includes(input))return 'no';
        return null;
    }
    if(key==='govtSchoolHistory'){
        // A yes/no response to a three-way school type question is ambiguous.
        // Do not fall through to the select's internal yes/no values; those
        // encode school types, not a yes/no answer to the spoken question.
        if(['yes','no','ஆம்','ஆமாம்','ஆமா','இல்லை','இல்ல','हाँ','हां','नहीं','नही','aama','ama','illa','illai'].includes(input))return null;
        if(/^(?:government school|govt school|அரசுப் பள்ளி|அரசு பள்ளி|सरकारी स्कूल)$/iu.test(input))return 'yes';
        if(/^(?:tamil medium government aided|government aided tamil medium|tamil medium aided school|அரசு உதவிபெறும் தமிழ்வழிப் பள்ளி|தமிழ்வழி அரசு உதவி பள்ளி|तमिल माध्यम सहायता प्राप्त स्कूल)$/iu.test(input))return 'aided_tamil';
        if(/^(?:other school|private school|பிற பள்ளி|தனியார் பள்ளி|अन्य स्कूल|निजी स्कूल)$/iu.test(input))return 'no';
    }
    if(['yes','ஆம்','ஆமாம்','ஆமா','हाँ','हां','aama','ama'].includes(input)&&['firstGraduate','familyLand','counsellingAdmission','siblingConcession','parentIncomeBelow8L','informalWorker','monthlyIncome15k','incomeTaxpayer','tnStateEmployee','tnStatePensioner','esiInsured','firstEpfJob','epfJoiningWage','epfSixMonths','newEnterprise','traderEligible','hasBankAccount','insuranceAccount','boardMembership','boardSpectacles','parentBoardEducation','bcCommunity','parentIncomeAtMost250k','firstDiplomaGraduate','governmentQuota','handloomCoopMember','handloomSavingsMember','streetVendor','pmvTrade','pmvFamilyClear','pmvLoanClear','pmegpBasic'].includes(key))return 'yes';
    if(['no','இல்லை','இல்ல','नहीं','नही','illa','illai'].includes(input)&&['firstGraduate','familyLand','counsellingAdmission','siblingConcession','parentIncomeBelow8L','informalWorker','monthlyIncome15k','incomeTaxpayer','tnStateEmployee','tnStatePensioner','esiInsured','firstEpfJob','epfJoiningWage','epfSixMonths','newEnterprise','traderEligible','hasBankAccount','insuranceAccount','boardMembership','boardSpectacles','parentBoardEducation','bcCommunity','parentIncomeAtMost250k','firstDiplomaGraduate','governmentQuota','handloomCoopMember','handloomSavingsMember','streetVendor','pmvTrade','pmvFamilyClear','pmvLoanClear','pmegpBasic'].includes(key))return 'no';
    const opt=[...control.options].find(o=>o.value && [o.textContent.trim().toLowerCase(),o.value.toLowerCase()].includes(input));
    if(opt)return opt.value;
    if(key==='institution'){
        const aliases={government:['government college','அரசு','அரசு கல்லூரி','सरकारी'],aided:['government aided','government-aided college','அரசு உதவி பெறும்','सरकारी सहायता प्राप्त'],private:['private college','தனியார்','தனியார் கல்லூரி','निजी']};
        return Object.entries(aliases).find(([,a])=>a.includes(input))?.[0]||null;
    }
    return null;
}
function documentEvidenceText(guide,lang) {
    const published=guide?.documentEvidence==='published';
    const copy={
        en:published?'Published government checklist; confirm local/current instructions before submitting.':'Scheme-specific preparation guidance. A complete current government checklist is not confirmed; check the source before submitting.',
        ta:published?'அரசு வெளியிட்ட ஆவணப் பட்டியல்; சமர்ப்பிப்பதற்கு முன் நடப்பு மாவட்ட வழிமுறைகளை உறுதி செய்யுங்கள்.':'இந்தத் திட்டத்திற்கான ஆவண வழிகாட்டி. முழுமையான நடப்பு அரசு ஆவணப் பட்டியல் உறுதி செய்யப்படவில்லை; சமர்ப்பிப்பதற்கு முன் ஆதாரத்தைப் பாருங்கள்.',
        hi:published?'सरकार की प्रकाशित दस्तावेज़ सूची; जमा करने से पहले वर्तमान स्थानीय निर्देश जाँचें।':'इस योजना के लिए तैयारी मार्गदर्शन। पूर्ण वर्तमान सरकारी सूची पुष्ट नहीं है; आवेदन से पहले स्रोत जाँचें।'
    };
    const label={en:"Source checked",ta:"ஆதாரம் சரிபார்த்த நாள்",hi:"स्रोत जाँच तिथि"}[lang]||"Source checked";
    return (copy[lang]||copy.en)+(guide?.documentsChecked?" "+label+": "+guide.documentsChecked+".":"")+(guide?.documentsSourceSection?" "+guide.documentsSourceSection+".":"");
}
function schemeGuideFacts(scheme,result,lang) {
    const base=typeof SCHEME_GUIDES==='undefined'?null:SCHEME_GUIDES[scheme.id];
    const senior=result?.unchecked_fields?.includes('seniorPmjay');
    const data=senior?base?.variants?.seniorPmjay:base, copy=resultCopy(lang);
    return {data, variant:senior?'senior':'base',
        docs:data?.documents?.[lang]?.length?data.documents[lang]:[copy.docsUnknown],
        apply:data?.apply?.[lang]?.length?data.apply[lang]:[copy.applyUnknown],
        docsVerified:!!data?.documents?.[lang]?.length,
        website:schemeWebsiteUrl(scheme,scheme.officialUrl,result),
        source:safePublicUrl(data?.sourceUrl)||safePublicUrl(scheme.officialUrl),
        documentSource:safePublicUrl(data?.documentsSourceUrl)||safePublicUrl(data?.sourceUrl)||safePublicUrl(scheme.officialUrl)};
}
// Intent detection covers citizens' common questions instead of returning the
// same general scheme summary. The underlying facts remain catalogue-grounded.
function queryIntent(query) {
    if (/\b(?:video|tutorial|youtube)\b|வீடியோ|காணொளி|वीडियो/iu.test(query))return 'video';
    if (/\b(?:fees?|charges?|cost to apply|application cost|pay to apply)\b|விண்ணப்பக் கட்டணம்|கட்டணம் எவ்வளவு|आवेदन शुल्क/iu.test(query))return 'fee';
    if (/\b(?:account balance|beneficiary status|payment status|(?:my )?application status|track (?:my|the) application|application number|check my status)\b|எனது விண்ணப்ப நிலை|मेरा आवेदन स्टेटस/iu.test(query))return 'payment';
    if (/payment date|when (?:will|do|can) (?:i|we) (?:get|receive)|when (?:will|does) (?:the )?(?:money|payment|amount)|(?:eppo|epo) (?:panam|amount|money)|பணம் எப்போது|राशि कब/iu.test(query))return 'payment';
    if (/\b(?:aadhaar|aadhar|apaar|ration card|bank passbook|income certificate|community certificate)\b|ஆதார்|குடும்ப அட்டை|आधार|राशन कार्ड/iu.test(query))return 'documents';
    if (/documents?|\bdocs?\b|certificates?|proof|ஆவண|சான்று|ஆவணம்|paperwork|दस्तावेज|प्रमाणपत्र/iu.test(query))return 'documents';
    if (/deadline|last date|closing date|application open|still open|is (?:it |the scheme )?open|window|when (?:can i apply|to apply|does (?:it|registration) (?:open|close)|will (?:registration|applications?) (?:open|close))|kadaisi thethi|(?:eppo|epo) (?:apply|open|close)|கடைசி தேதி|விண்ணப்ப காலம்|எப்போது|अंतिम तिथि|अंतिम तारीख|कब/iu.test(query))return 'status';
    if (/\b(?:website|official (?:link|site)|portal|url|link)\b|இணையதளம்|இணைப்பு|वेबसाइट|लिंक/iu.test(query))return 'link';
    if (/income (?:limit|criteria|requirement)|(?:annual|family|parental) income|salary limit|varumanam|வருமான|आय सीमा|वार्षिक आय/iu.test(query))return 'income';
    if (/age (?:limit|criteria|requirement)|minimum age|maximum age|how old|vayasu|vayathu|வயது|उम्र|आयु/iu.test(query))return 'age';
    if (/how much|evlo|evalo|evvalavu|எவ்வளவு|कितना/iu.test(query))return 'benefit';
    if (/eligib|qualif|can i apply(?! online)|can i get|do i get|who can (?:apply|get)|who is eligible|requirements?|conditions?|why (?:am i|not|eligible|was|this)|kidaikkuma|kedaikuma|kidaikum|kedaikum|kidaikuma|thaguthi|தகுதி|கிடைக்குமா|பெற முடியுமா|யாருக்கு|पात्र|योग्य|मिल सकती|मिल सकता/iu.test(query))return 'eligibility';
    if (/apply|application|register|registration|விண்ணப்ப|எங்கு|எப்படி|enga apply|epdi apply|आवेदन|पंजीकरण|कहाँ|कैसे/iu.test(query))return 'apply';
    if (/benefit|amount|how much|evlo|evalo|evvalavu|panam|எவ்வளவு|தொகை|நன்மை|லாபம்|लाभ|राशि|कितना/iu.test(query))return 'benefit';
    return null;
}
const CHAT_TOPICS = [
    ['education',/scholarships?|education|students?|college|kalvi|மாணவ|கல்வி|உதவித்தொகை|छात्र|शिक्षा/iu],
    ['agriculture',/farmers?|farming|agriculture|vivasay|விவசாய|கிசான்|किसान|कृषि/iu],
    ['employment',/unemploy|jobs?|employment|skills? training|velai|வேலைவாய்ப்பு|रोज़गार|बेरोजगार/iu],
    ['health',/health|medical|hospital|maruthuv|மருத்துவ|சுகாதார|स्वास्थ्य|अस्पताल/iu],
    ['housing',/housing|house|home|veedu|வீடு|வீட்டு|आवास|घर/iu],
    ['business',/business|entrepreneur|self.employ|thozhil|தொழில் முனைவு|व्यवसाय|उद्यम/iu],
    ['women',/women|woman|girls?|pregnan|magalir|மகளிர்|பெண்கள்|பெண்|महिला|बालिका/iu],
    ['finance',/insurance|banking|bank|pension|ஓய்வூதியம்|காப்பீடு|வங்கி|बीमा|पेंशन/iu],
    ['social',/disabil|senior citizens?|old age|widow|மாற்றுத்திற|முதியோர்|விதவை|दिव्यांग|वृद्ध|विधवा/iu],
    ['transport',/transport|bus pass|பேருந்து|போக்குவரத்து|बस पास/iu]
];
const chatText = (lang,en,ta,hi) => ({en,ta,hi})[lang] || en;
const chatCategory = scheme => scheme.category||LEGACY_SCHEME_CATEGORIES[scheme.id]||'other';
// Never expose JS keys such as scopeLivestockVillage to citizens. Scoped facts
// can be answered inside the scheme-specific check, not the primary profile.
function chatFieldLabel(field,lang) {
    const scoped=typeof SCOPED_RULE_FIELDS!=='undefined'?SCOPED_RULE_FIELDS[field]:null;
    return scoped?.label?.[lang] || scoped?.label?.en || guideCopy(lang).labels[field] ||
        FOLLOW_FIELDS[field]?.q?.[lang] || FOLLOW_FIELDS[field]?.q?.en ||
        chatText(lang,'Additional scheme condition','கூடுதல் திட்ட நிபந்தனை','अतिरिक्त योजना शर्त');
}
function chatScopedHint(fields,lang) {
    return fields.some(f=>typeof SCOPED_RULE_FIELDS!=='undefined'&&SCOPED_RULE_FIELDS[f]) ?
      ' '+chatText(lang,'Open this scheme in the catalogue and choose Check My Eligibility to answer its extra questions.','இந்தத் திட்டத்தை பட்டியலில் திறந்து தனிப்பட்ட தகுதி சரிபார்ப்பைத் தேர்ந்தெடுத்து கூடுதல் கேள்விகளுக்கு பதில் அளிக்கவும்.','योजना को सूची में खोलें और अतिरिक्त प्रश्नों के लिए मेरी पात्रता जाँचें चुनें।') : '';
}

function chatDiscovery(query,lang,topic) {
    const copy=citizenCopy(lang);
    if(/\b(?:i am|i'm|my age|my income|my annual income|i live|i study)\b.*(?:\d|student|farmer|unemployed|kerala|tamil nadu)|\b(?:age|aged)\s*[:=]?\s*\d|\d+\s*(?:years? old|வயது|साल)/iu.test(query))return chatText(lang,'Please confirm those details in the eligibility form so your results use the correct profile.','சரியான முடிவுக்கு அந்த விவரங்களைத் தகுதி படிவத்தில் உறுதி செய்யுங்கள்.','सही नतीजों के लिए वे विवरण पात्रता फ़ॉर्म में पुष्ट करें।');
    if(analysisResults?.profile?.state){
        const askedState=Object.entries(DIRECTORY_STATE_NAMES).find(([,names])=>names.some(n=>hasProfileKeyword(query.toLowerCase(),n.toLowerCase())));
        if(askedState&&normalizeEligibilityState(askedState[0])!==normalizeEligibilityState(analysisResults.profile.state))return chatText(lang,'That state differs from your confirmed profile. Edit your state in the eligibility form, or use the official scheme directory for general browsing.','அந்த மாநிலம் உங்கள் உறுதிசெய்த விவரத்திலிருந்து வேறுபடுகிறது. தகுதி படிவத்தில் மாநிலத்தை மாற்றுங்கள் அல்லது பொதுத் தேடலுக்கு அரசு திட்டப் பட்டியலைப் பாருங்கள்.','वह राज्य आपकी पुष्ट प्रोफ़ाइल से अलग है। पात्रता फ़ॉर्म में राज्य बदलें या सामान्य खोज के लिए आधिकारिक योजना निर्देशिका देखें।');
    }
    if(!analysisResults?.profile)return copy.noProfile+' '+chatText(lang,'Choose Voice or Manual entry on the main screen, then I can list your matches and the conditions still to check.','முதன்மைத் திரையில் குரல் அல்லது கைமுறை பதிவைத் தேர்ந்தெடுங்கள். பொருந்தும் திட்டங்களையும் மீதமுள்ள நிபந்தனைகளையும் காட்டுவேன்.','मुख्य स्क्रीन पर आवाज़ या मैनुअल एंट्री चुनें। फिर मेल और बाकी शर्तें दिखाऊँगा।');
    // Always recalculate in the current language from confirmed form facts.
    const evaluated=evaluateDemoSchemes(analysisResults.profile,lang);
    const isPension=/pension|ஓய்வூதியம்|पेंशन/iu.test(query);
    const filter=e=>isPension ? /pension|ஓய்வூதியம்|पेंशन/i.test(Object.values(e.scheme.name).join(' ')) : !topic||chatCategory(e.scheme)===topic;
    const matched=[...evaluated.eligible,...evaluated.verifyOfficial].filter(e=>e.result.profile_match&&filter(e));
    const pending=evaluated.needsInfo.filter(e=>!e.scheme.discoveryOnly&&e.result.match_fields.some(f=>f!=='age')&&filter(e));
    const name=e=>e.scheme.name[lang]||e.scheme.name.en;
    const format=e=>{
        const missing=e.result.criterion_results.filter(c=>c.status==='missing').map(c=>chatFieldLabel(c.field,lang));
        return '• '+name(e)+' — '+(e.result.status==='eligible'?copy.match:copy.verify)+(missing.length?' ('+copy.need+' '+missing.join(', ')+')':'');
    };
    const parts=[matchLabel(lang)+(topic?' · '+directoryLabel(SCHEME_DIRECTORY_CATEGORIES[topic],lang):'')+':'];
    parts.push(matched.length?matched.map(format).join('\n'):chatText(lang,'No confirmed profile matches in this category yet.','இந்தப் பிரிவில் இன்னும் உறுதியான பொருத்தம் இல்லை.','इस श्रेणी में अभी कोई पुष्ट मेल नहीं है।'));
    if(pending.length)parts.push(copy.need+'\n'+pending.map(e=>'• '+name(e)+' — '+e.result.missing_fields.map(f=>chatFieldLabel(f,lang)).join(', ')).join('\n')+chatScopedHint(pending.flatMap(e=>e.result.missing_fields),lang));
    parts.push(demoDisclaimer(lang));
    return parts.join('\n\n');
}
function chatCriterionAnswer(scheme,result,lang,intent) {
    const copy=citizenCopy(lang), rule=scheme.criteria, labels=guideCopy(lang).labels;
    const guide=guideCopy(lang);
    const lines=[];
    if(intent==='age'){
        if(rule.minAge!==undefined||rule.maxAge!==undefined) lines.push(labels.age+': '+[rule.minAge!==undefined?'≥ '+rule.minAge:'',rule.maxAge!==undefined?'≤ '+rule.maxAge:''].filter(Boolean).join(' / '));
        else lines.push(chatText(lang,'No numerical age limit is independently encoded in our checked rules.','சரிபார்த்த விதிகளில் தனியான வயது வரம்பு பதிவு செய்யப்படவில்லை.','जाँचे गए नियमों में अलग आयु सीमा दर्ज नहीं है।'));
    }
    if(intent==='income'){
        if(Number.isFinite(rule.maxAnnualIncome))lines.push(labels.income+': '+(rule.incomeStrict?'< ':'≤ ')+'₹'+new Intl.NumberFormat('en-IN').format(rule.maxAnnualIncome));
        else if(scheme.id==='tn-aicte-tfw')lines.push(labels.parentIncomeBelow8L);
        else lines.push(chatText(lang,'No numerical income limit is independently encoded here; that does not mean income is unrestricted.','இங்கு தனியான வருமான வரம்பு பதிவு செய்யப்படவில்லை; வருமான நிபந்தனை இல்லை என்று பொருள் அல்ல.','यहाँ अलग आय सीमा दर्ज नहीं है; इसका अर्थ आय की कोई शर्त नहीं होना नहीं है।'));
    }
    if(intent==='eligibility'){
        if(rule.minAge!==undefined||rule.maxAge!==undefined)lines.push(labels.age+': '+[rule.minAge!==undefined?'≥ '+rule.minAge:'',rule.maxAge!==undefined?'≤ '+rule.maxAge:''].filter(Boolean).join(' / '));
        if(rule.state)lines.push(labels.state+': '+(DIRECTORY_STATE_NAMES[rule.state]?directoryLabel(DIRECTORY_STATE_NAMES[rule.state],lang):rule.state));
        if(rule.occupation&&!rule.occupation.includes('any'))lines.push(labels.occupation+': '+rule.occupation.map(o=>getOccupationLabel(o,lang)).join(' / '));
        if(rule.gender&&rule.gender!=='any')lines.push(labels.gender+': '+chatText(lang,rule.gender==='female'?'Female':'Male',rule.gender==='female'?'பெண்':'ஆண்',rule.gender==='female'?'महिला':'पुरुष'));
        if(Number.isFinite(rule.maxAnnualIncome))lines.push(labels.income+': '+(rule.incomeStrict?'< ':'≤ ')+'₹'+new Intl.NumberFormat('en-IN').format(rule.maxAnnualIncome));
        if(scheme.verification)lines.push(scheme.verification[lang]||scheme.verification.en);
    }
    if(intent!=='eligibility'&&scheme.verification)lines.push(scheme.verification[lang]||scheme.verification.en);
    if(!result){lines.push(copy.noProfile);return [scheme.description[lang]||scheme.description.en,...lines].join('\n');}
    const status={eligible:copy.match,verify_official:copy.verify,need_more_info:copy.need,not_eligible:copy.notMatch,catalog_only:copy.catalog}[result.status]||copy.unknown;
    lines.push(status,result.explanation);
    for(const c of result.criterion_results||[]){
        if(intent!=='eligibility'&&c.field!==intent&&!(intent==='income'&&c.field==='parentIncomeBelow8L'))continue;
        if(c.status==='official_check')continue;
        lines.push('• '+chatFieldLabel(c.field,lang)+' — '+guide[c.status]+(c.reason?': '+c.reason:''));
    }
    // The official exceptions are relevant even if a single age or income rule matches.
    return lines.filter(Boolean).join('\n')+chatScopedHint(result.missing_fields||[],lang);
}
function localSchemeAnswer(query,lang) {
    lastGroundedAnswer=null;
    const copy=citizenCopy(lang), intent=queryIntent(query);
    const clean=query.toLowerCase().trim().replace(/[?!.,।]+$/u,'').trim();
    if(/^(hi+|hey+|hello|vanakkam|வணக்கம்|ஹலோ|நமஸ்தே|नमस्ते|hello janmitra)$/iu.test(clean)){
        return ({en:'Hello! I can help you understand scheme benefits, documents and application steps.',ta:'வணக்கம்! திட்டத்தின் பயன், ஆவணங்கள் மற்றும் விண்ணப்ப வழிமுறைகளைப் புரிந்துகொள்ள உதவுகிறேன்.',hi:'नमस्ते! योजना के लाभ, दस्तावेज़ और आवेदन चरण समझने में मदद कर सकता हूँ।'})[lang]+' '+copy.choose;
    }
    if(/^(thanks?|thank you|nandri|நன்றி|धन्यवाद)$/iu.test(clean))return ({en:'You are welcome. Ask another question whenever you need.',ta:'மகிழ்ச்சி. மேலும் ஏதேனும் கேட்கலாம்.',hi:'स्वागत है। कोई और प्रश्न पूछ सकते हैं।'})[lang];
    // Safely distinguish other applicants from the currently confirmed profile.
    const otherApplicant=/\b(?:my|our) (?:mother|father|son|daughter|wife|husband|sister|brother|friend|parent|grandmother|grandfather)\b|(?:என்|எனது)\s*(?:அம்மா|அப்பா|மகன்|மகள்|மனைவி|கணவர்|நண்பர்)|\b(?:amma|appa|wife|husband) (?:ku|kku)\b|(?:मेरी|मेरे)\s*(?:माँ|पिता|बेटी|बेटा)/iu.test(query);
    if(otherApplicant && (intent==='eligibility'||/schemes?|திட்ட|योजना/iu.test(query))){
        conversationScheme=null;return chatText(lang,'I cannot use your profile to assess another person. Start a separate eligibility check with their own details.','உங்கள் விவரங்களைக் கொண்டு மற்றவரின் தகுதியை முடிவு செய்ய முடியாது. அவருடைய விவரங்களுடன் தனியாகச் சரிபாருங்கள்.','आपकी जानकारी से किसी अन्य व्यक्ति की पात्रता तय नहीं कर सकता। उनके अपने विवरण से अलग जाँच करें।');
    }
    if(/^(?:what (?:is|are) janmitra(?: ai)?|who are you|what can you do|how (?:does|do) janmitra(?: ai)? work|janmitra na enna|janmitra enna|ஜன்மித்ரா என்றால் என்ன|जनमित्र क्या है)$/iu.test(clean)){
        return chatText(lang,'JanMitra is a voice-first welfare scheme guide. It uses your confirmed details to check the scheme rules, asks for missing facts, and explains documents and application steps. It cannot approve or submit an application.','ஜன்மித்ரா குரல் வழி அரசு நலத்திட்ட வழிகாட்டி. நீங்கள் உறுதிசெய்த விவரங்களைக் கொண்டு விதிகளைச் சரிபார்த்து, கூடுதல் விவரம் கேட்டு, ஆவணங்களையும் விண்ணப்ப வழிமுறைகளையும் விளக்குகிறது. அரசு அங்கீகாரமோ விண்ணப்பச் சமர்ப்பிப்போ செய்யாது.','जनमित्र आवाज़-प्रथम सरकारी कल्याण योजना मार्गदर्शक है। यह आपके पुष्ट विवरण से नियम जाँचता है, छूटी जानकारी पूछता है और दस्तावेज़ व आवेदन चरण समझाता है। आवेदन स्वीकृत या जमा नहीं करता।');
    }
    if(/^(?:is (?:this|it) (?:a )?scam|how (?:to|do i) (?:check|spot|avoid) (?:a )?(?:scam|fake scheme)|scam check|fake scheme|scam ah|போலி திட்டம்|धोखाधड़ी)$/iu.test(clean)){
        return chatText(lang,'Check a suspicious message in JanMitra’s Scam Alert Check. Verify it on myScheme or the named department’s website, and do not share OTPs, Aadhaar or bank details with unknown people. A missing catalogue entry is not proof of fraud.','சந்தேகமான செய்தியை Scam Alert Check-ல் சரிபாருங்கள். myScheme அல்லது அரசு தளத்தில் உறுதி செய்யுங்கள். அறிமுகமில்லாதவர்களுக்கு OTP, ஆதார், வங்கி விவரங்களைத் தராதீர்கள். பட்டியலில் இல்லாதது மட்டும் போலி என்பதற்குச் சான்றல்ல.','संदिग्ध संदेश Scam Alert Check में जाँचें। myScheme या विभाग की वेबसाइट से पुष्टि करें। अज्ञात लोगों को OTP, आधार या बैंक विवरण न दें। सूची में न होना धोखाधड़ी का प्रमाण नहीं है।');
    }
    const historic=/old|previous|historic|201[0-9]|பழைய|पुरान/i.test(query);
    const candidates=[...new Map(findSchemeMatches(query).map(item=>{
        const current=item.id==='tn-free-laptop'&&!historic ? VERIFIED_SCHEMES['vetri-laptop'] : item;
        return [current.id,current];
    })).values()];
    if(candidates.length>1){
        conversationScheme=null;
        const choose=({en:'I found more than one scheme. Which one should I check first?',
            ta:'ஒன்றுக்கு மேற்பட்ட திட்டங்கள் பொருந்துகின்றன. முதலில் எந்தத் திட்டத்தைப் பார்க்க வேண்டும்?',
            hi:'एक से अधिक योजनाएँ मिलीं। पहले किस योजना की जाँच करें?'})[lang]||copy.choose;
        return choose+'\n\n'+candidates.map(item=>'• '+(item.name[lang]||item.name.en)).join('\n');
    }
    let scheme=candidates[0]||null;
    const topic=CHAT_TOPICS.find(([,pattern])=>pattern.test(query))?.[0];
    const broad=/\b(?:schemes?|scholarships?|benefits?|subsidies|assistance|pensions?)\b|திட்டம்|திட்டங்கள்|உதவித்தொகை|ஓய்வூதியம்|योजना|योजनाएँ|छात्रवृत्ति/iu.test(query);
    // Generic discovery must not turn "what is [unknown] scheme?" into
    // an unrelated list of personal matches. Require a real discovery request.
    const wantsDiscovery=/\b(?:which|any|list|show|find|suggest|recommend|available|for me|for students|for farmers|for women|for unemployed|for senior citizens|what schemes|what scholarships|what benefits|what pensions)\b|(?:enaku|enakku) (?:enna|entha|enthadhu)|(?:scholarships?|government schemes?|govt schemes?|pensions?) (?:kidaikkuma|kedaikuma|kidaikuma|kedaikum|kidaikum)|என்ன திட்ட|எந்த திட்ட|எனக்கு என்ன|உதவித்தொகை கிடைக்குமா|कौन सी|मेरे लिए/iu.test(query);
    const genericRequest=wantsDiscovery && (topic||/\b(?:schemes|scholarships|benefits|pensions|subsidies)\b|(?:enaku|enakku) (?:enna|entha|enthadhu)|என்ன திட்ட|எந்த திட்ட|எனக்கு என்ன|कौन सी योजनाएँ/iu.test(query)||/^(?:any|which|what) (?:government |govt )?scheme(?: for me)?[?]?$/iu.test(clean));
    const genericAlias=scheme && (
        (scheme.id==='scholarship-nsp'&&!/\bNSP\b|national scholarship portal|தேசிய உதவித்தொகை போர்டல்/iu.test(query))||
        (scheme.id==='pm-kisan'&&!/kisan|கிசான்|किसान सम्मान/iu.test(query))||
        (scheme.id==='atal-pension'&&!/atal|\bapy\b|அடல்|अटल/iu.test(query))||
        (scheme.id==='pmay'&&!/pmay|awas|ஆவாஸ்|आवास योजना/iu.test(query))||
        (scheme.id==='mudra'&&!/mudra|முத்ரா|मुद्रा/iu.test(query)));
    if(broad&&genericRequest&&(!scheme||genericAlias)&&(!intent||intent==='eligibility'||intent==='benefit')){
        conversationScheme=null;return chatDiscovery(query,lang,topic);
    }

    // A generic scholarship question is discovery, not the NSP scheme name.
    if(scheme?.id==='scholarship-nsp' && /(?:scholarship|உதவித்தொகை).*(?:kidaikkuma|kedaikuma|kidaikuma|kedaikum|kidaikum|கிடைக்குமா)/iu.test(query) &&
        !/\bNSP\b|national scholarship portal|தேசிய உதவித்தொகை போர்டல்/iu.test(query)) scheme=null;
    // The legacy laptop entry is retained for browsing; ordinary current laptop
    // questions should use the specific current rollout, unless history is asked.
    if(!scheme && /(?:laptop|மடிக்கணினி|லேப்டாப்|लैपटॉप)/iu.test(query) && /(?:scheme|திட்டம்|योजना|கிடைக்குமா|eligible|apply)/iu.test(query)) scheme=VERIFIED_SCHEMES['vetri-laptop'];
    // Context is limited to clear follow-up requests, not an unidentified new scheme.
    if(!scheme && intent && conversationScheme && !/\b(?:another|other|different|new scheme)\b|வேறு|மற்ற திட்டம்|दूसरी योजना/iu.test(query) && query.length<100) {
        const normalized=query.toLowerCase().trim();
        const cleaned=normalized.replace(/[?!.,।]+$/u,'').trim();
        const follow=/^(?:where (?:do|can|should) i apply(?: for (?:it|this))?|how (?:do|can|should) i apply(?: for (?:it|this))?|how to apply|what (?:documents|certificates)(?: do i need| are required)?|which documents|documents?|required documents|am i eligible(?: for (?:it|this))?|can i get it|do i qualify|eligibility|benefits?|how much(?: is it)?|official (?:site|website|link)|apply|எங்கு விண்ணப்பிக்க வேண்டும்|எப்படி விண்ணப்பிப்பது|எங்கே விண்ணப்பிப்பது|எப்படி விண்ணப்பிக்க வேண்டும்|எப்படி விண்ணப்பிக்கலாம்|எங்க(?:ே)? apply(?: பண்ணனும்| பண்ணுவது)?|எப்படி apply(?: பண்ணனும்| பண்ணுவது)?|என்ன ஆவணங்கள்(?: தேவை)?|என்ன(?:ென்ன)? documents(?: தேவை)?|ஆவணங்கள்|(?:இது )?எனக்கு கிடைக்குமா|இது கிடைக்குமா|தகுதி|எவ்வளவு|enga apply(?: pannanum| panrathu| panradhu| pannrathu)?|(?:epdi|eppadi|eppdi|epadi) apply(?: pannanum| panrathu| panradhu| pannrathu| pannanuma)?|(?:enaku |enakku )?(?:kedaikuma|kidaikkuma)|document enna|enna documents(?: venum)?|enna enna documents(?: venum| thevai)?|ennena documents(?: venum| thevai)?|(?:what|which) docs(?: do i need| are required)?|docs|document(?:s)? (?:list|needed|required|venum|thevai)|(?:enna|enna enna|ennena) (?:docs|certificate|certificates)(?: venum| thevai)?|certificate enna|documents for (?:it|this|this scheme)|what is the (?:last date|deadline)|deadline|last date|application status|is it still open|kadaisi thethi|கடைசி தேதி|कहाँ आवेदन करूँ|कैसे आवेदन करें|कौन से दस्तावेज़|दस्तावेज़|क्या मैं पात्र हूँ|पात्रता|आवेदन)$/iu;
        const shortFollow=/^(?:documents and (?:application steps|how to apply)|what documents (?:do i need )?and how (?:do i|to) apply|how much (?:money|will i get|can i get|is the benefit)|what (?:is|are) (?:the )?(?:age limit|income limit|eligibility criteria|conditions|benefits|requirements|official link|application link)|what is (?:its|the) benefit|why (?:am i (?:eligible|not eligible)|not eligible)|who can apply|can i apply|is it open|when can i apply|when is the last date|(?:is|do i need|is it compulsory to have) (?:aadhaar|aadhar|apaar|ration card|bank passbook)(?: mandatory| required| compulsory)?|(?:aadhaar|aadhar|apaar|ration card|bank passbook)(?: mandatory| required| needed| venuma| compulsory)?|(?:what is the )?application (?:fee|cost|charges)|any (?:fee|charges)|is there (?:a|any) (?:fee|charge)|when will i (?:get|receive) (?:the )?(?:money|payment|amount)|payment date|(?:application |official )?(?:video|tutorial|link|website)|(?:age|income) limit|(?:evlo|evalo|evvalavu)(?: amount| panam| kidaikum| kedaikum)?|(?:income|age) (?:limit )?enna|(?:eppo|epo) (?:apply|open|close)(?: (?:pannanum|panrathu|panlam))?|(?:enga|engae) apply (?:panlam|pannalam|pannrathu)|(?:epdi|eppadi) apply (?:panlam|pannalam|pannrathu)|enakku (?:eligible ah|thaguthi iruka)|வயது வரம்பு|வருமான வரம்பு|எவ்வளவு தொகை|எப்போது விண்ணப்பிக்கலாம்|யார் விண்ணப்பிக்கலாம்|வீடியோ|இணையதளம்|उम्र सीमा|आय सीमा|कितनी राशि|कब आवेदन करें|वीडियो)$/iu;
        // Keep context only for a bounded, recognized question (not arbitrary text).
        const statusFollow=/^(?:(?:my )?application status|(?:my )?payment status|beneficiary status|track (?:my|the) application|check my status|(?:eppo|epo) (?:panam|amount|money)(?: (?:varum|kidaikum|kedaikum))?|varumanam (?:evlo|evalo|evvalavu|limit enna)|எனது விண்ணப்ப நிலை|பணம் எப்போது|मेरा आवेदन स्टेटस|राशि कब)$/iu;
        if(follow.test(cleaned)||shortFollow.test(cleaned)||statusFollow.test(cleaned))scheme=conversationScheme;
    }
    if(!scheme){
        // Do not leave a previous scheme attached to an unanswered or unrelated
        // request. A later vague follow-up must not silently use stale context.
        conversationScheme=null;
        if(broad&&genericRequest&&(!intent||intent==='eligibility'||intent==='benefit'))return chatDiscovery(query,lang,topic);
        if(intent){
            const prompt=chatText(lang,'Which scheme do you mean? Tell me its name so I can answer that specific question.','எந்தத் திட்டத்தைப் பற்றிக் கேட்கிறீர்கள்? அதன் பெயரைச் சொல்லுங்கள்; குறிப்பிட்ட கேள்விக்குப் பதிலளிக்கிறேன்.','किस योजना की बात कर रहे हैं? नाम बताइए ताकि उसी प्रश्न का उत्तर दूँ।');
            return prompt+' '+copy.choose;
        }
        return chatText(lang,'I could not identify a verified scheme or question in our catalogue. I can help find schemes by category, explain eligibility, amounts, documents, deadlines or official application steps.','எங்கள் பட்டியலில் இந்தக் கேள்விக்கான திட்டம் அல்லது உறுதியான பதில் கிடைக்கவில்லை. வகை வாரியாகத் திட்டங்கள், தகுதி, தொகை, ஆவணங்கள், காலக்கெடு, விண்ணப்ப வழிமுறைகளை விளக்க முடியும்.','सूची में इस प्रश्न की सत्यापित योजना या उत्तर नहीं मिला। श्रेणी, पात्रता, राशि, दस्तावेज़, अंतिम तिथि और आवेदन चरणों में मदद कर सकता हूँ।')+' '+copy.choose;
    }
    conversationScheme=scheme;
    // Do not apply an old saved profile to a hypothetical or newly stated
    // demographic. The confirmed intake form remains the source of truth.
    const mentionedProfile=/\b(?:i am|i'm|my age|my income|my annual income|i live|i study)\b.*(?:\d|student|farmer|unemployed|kerala|tamil nadu)|\b(?:age|aged)\s*[:=]?\s*\d|\d+\s*(?:years? old|வயது|साल)|(?:வயது|उम्र)\s*\d/iu.test(query);
    if(mentionedProfile&&['eligibility','age','income'].includes(intent)){
        return chatText(lang,'Please confirm these new details in the eligibility form first. I will not use your previous profile to assess different details.','புதிய விவரங்களைத் தகுதி படிவத்தில் முதலில் உறுதி செய்யுங்கள். வேறு விவரங்களைப் பழைய பதிவைக் கொண்டு மதிப்பிட மாட்டேன்.','नई जानकारी पहले पात्रता फ़ॉर्म में पुष्ट करें। अलग विवरण के लिए पिछली प्रोफ़ाइल इस्तेमाल नहीं करूँगा।');
    }
    const result=analysisResults?.profile?checkEligibility(analysisResults.profile,scheme,lang):null;
    const facts=schemeGuideFacts(scheme,result,lang), title=scheme.name[lang]||scheme.name.en;
    lastGroundedAnswer={website:facts.website||facts.source,documentSource:intent==='documents'?facts.documentSource:null,audioItems:intent==='documents'?facts.docs:intent==='apply'?facts.apply:null};
    let body;
    if(intent==='documents'){
        body=resultCopy(lang).documents+':\n'+facts.docs.map(x=>'• '+x).join('\n')+'\n\n'+documentEvidenceText(facts.data,lang);
        if(/(?:and|also|மற்றும்|और)\s+(?:how (?:do i|to) apply|application steps|how can i apply|விண்ணப்பிப்பது எப்படி|आवेदन कैसे)/iu.test(query)){
            body+='\n\n'+resultCopy(lang).apply+':\n'+facts.apply.map((x,i)=>(i+1)+'. '+x).join('\n');
            lastGroundedAnswer.audioItems=[...facts.docs,...facts.apply];
        }
    }
    else if(intent==='status'){
        body=applicationStatusText(scheme,lang);
        const statusUrl=safePublicUrl(scheme.statusSourceUrl);
        if(statusUrl&&statusUrl!==lastGroundedAnswer.website)lastGroundedAnswer.links=[{label:chatText(lang,'Application status source','விண்ணப்ப நிலை ஆதாரம்','आवेदन स्थिति स्रोत'),url:statusUrl}];
    }
    else if(intent==='fee')body=chatText(lang,'The current application or service fee is not separately verified here. Use the official instructions below before paying anyone.','நடப்பு விண்ணப்பம் அல்லது சேவைக் கட்டணம் இங்கு தனியாக உறுதி செய்யப்படவில்லை. பணம் செலுத்தும் முன் அரசு வழிமுறையைப் பாருங்கள்.','वर्तमान आवेदन या सेवा शुल्क यहाँ अलग से सत्यापित नहीं है। भुगतान से पहले आधिकारिक निर्देश देखें।');
    else if(intent==='payment')body=chatText(lang,'Individual payment dates and status, and personal application records, cannot be checked in JanMitra. If you have already applied, check the official beneficiary or application status route.','தனிப்பட்ட பணம் வழங்கும் தேதி, நிலை அல்லது விண்ணப்பப் பதிவுகளை ஜன்மித்ராவில் சரிபார்க்க முடியாது. விண்ணப்பித்திருந்தால் அரசு பயனாளர் அல்லது விண்ணப்ப நிலையைப் பாருங்கள்.','व्यक्तिगत भुगतान तारीख, स्थिति या आवेदन रिकॉर्ड जनमित्र में नहीं जाँचे जा सकते। आवेदन किया है तो आधिकारिक लाभार्थी या आवेदन स्थिति देखें।');
    else if(intent==='apply')body=resultCopy(lang).apply+':\n'+facts.apply.map((x,i)=>(i+1)+'. '+x).join('\n');
    else if(['eligibility','age','income'].includes(intent))body=chatCriterionAnswer(scheme,result,lang,intent);
    else if(intent==='link')body=chatText(lang,'Use the official link below to check the scheme and current application instructions.','திட்டத்தையும் நடப்பு விண்ணப்ப வழிமுறைகளையும் கீழேயுள்ள அரசு இணைப்பில் பாருங்கள்.','योजना और वर्तमान आवेदन निर्देश नीचे दिए आधिकारिक लिंक पर देखें।')+'\n'+applicationStatusText(scheme,lang);
    else if(intent==='video'){
        const videos=OFFICIAL_APPLICATION_VIDEOS[scheme.id]||[];
        lastGroundedAnswer.links=videos.map(v=>({label:v.title[lang]||v.title.en,url:v.kind==='youtube'?'https://www.youtube.com/watch?v='+v.id:v.url}));
        body=videos.length?videos.map(v=>'• '+(v.title[lang]||v.title.en)+'\n'+(v.scope[lang]||v.scope.en)+'\n'+v.publisher).join('\n\n'):(APPLICATION_VIDEO_COPY[lang]||APPLICATION_VIDEO_COPY.en).missing;
    }
    else if(intent==='benefit')body=chatText(lang,'Benefit / amount:','பலன் / தொகை:','लाभ / राशि:')+'\n'+(scheme.description[lang]||scheme.description.en);
    else if(/[?？]$/.test(query.trim())&&!/what is|tell me about|about|explain|enna|பற்றி|क्या है|बताइए/iu.test(query))body=chatText(lang,'I do not have a verified answer to that specific question. Ask about the scheme’s benefits, eligibility, documents, application process or official source.','இந்தக் குறிப்பிட்ட கேள்விக்கு உறுதிப்படுத்தப்பட்ட பதில் இல்லை. திட்டப் பலன், தகுதி, ஆவணங்கள், விண்ணப்ப முறை அல்லது அரசு ஆதாரம் பற்றி கேளுங்கள்.','इस विशेष प्रश्न का सत्यापित उत्तर नहीं है। लाभ, पात्रता, दस्तावेज़, आवेदन प्रक्रिया या आधिकारिक स्रोत के बारे में पूछें।');
    else body=scheme.description[lang]||scheme.description.en;
    // Retrieve a separate, checked primary-source passage for this exact scheme and topic.
    // Never use evidence retrieval to approve eligibility or override personalized rules.
    const evidence=typeof JANMITRA_OFFICIAL_EVIDENCE==='undefined'?[]:JANMITRA_OFFICIAL_EVIDENCE.filter(e=>e.scheme===scheme.id&&e.topics.includes(intent)&&e.summary[lang]&&safePublicUrl(e.url)).sort((a,b)=>Number((b.preferredTopics||[]).includes(intent))-Number((a.preferredTopics||[]).includes(intent))).slice(0,2);
    if(evidence.length){
        const heading=chatText(lang,'Official evidence (checked '+evidence[0].checked+')','அரசு ஆதாரம் (சரிபார்ப்பு '+evidence[0].checked+')','सरकारी प्रमाण (जाँचा '+evidence[0].checked+')');
        const passages=evidence.map(e=>e.summary[lang]+' ['+e.section+']').join('\n');
        // An explicitly sourced fee/deadline replaces an unknown-only answer, not
        // a user's eligibility assessment. Other passages add supporting detail.
        if(['fee','status'].includes(intent))body=heading+':\n'+passages;
        else body+='\n\n'+heading+':\n'+passages;
        lastGroundedAnswer.links=[...(lastGroundedAnswer.links||[]),...evidence.map(e=>({label:heading+' · '+e.section,url:e.url}))];
    }
    return [title,body,copy.source+': '+(facts.website||facts.source||copy.unknown),demoDisclaimer(lang)].join('\n\n');
}
function addCitizenGuideTools(scheme,result,lang){
    document.getElementById('citizen-guide-tools')?.remove();
    const copy=citizenCopy(lang);
    const panel=document.createElement('div'); panel.id='citizen-guide-tools'; panel.className='citizen-guide-tools';
    const ask=guideAudioButton(copy.ask,copy.ask,'ask-guide-scheme',()=>{
        conversationScheme=scheme;
        if(!chatbotOpen)toggleChatbot();
        document.getElementById('chatbot-input').focus();
        addChatbotMessage(localSchemeAnswer(scheme.id,lang),'bot',false,lastGroundedAnswer);
    });
    const print=guideAudioButton(copy.print,copy.print,'print-checklist',()=>printApplicationChecklist(scheme,result,lang));
    const hint=document.createElement('p'); hint.textContent=copy.saved;
    panel.append(ask,print,hint);document.getElementById('guide-stage-actions').after(panel);
}
async function printApplicationChecklist(scheme,result,lang){
    const copy=citizenCopy(lang), facts=schemeGuideFacts(scheme,result,lang);
    document.getElementById('citizen-print-sheet')?.remove();
    const sheet=document.createElement('article');sheet.id='citizen-print-sheet';sheet.lang=lang;
    const add=(tag,str)=>{const el=document.createElement(tag);el.textContent=str;sheet.appendChild(el);return el;};
    add('h1','JanMitra AI · '+copy.checklist);
    add('h2',scheme.name[lang]||scheme.name.en);
    add('p',demoDisclaimer(lang));
    const resultLabel=result.status==='eligible'?copy.match:copy.verify;
    add('p',resultLabel+' '+result.explanation);
    add('h3',resultCopy(lang).documents);
    add('p',documentEvidenceText(facts.data,lang));
    const reviewed=guideReview.get(scheme.id+':'+lang+':'+facts.variant)||new Set();
    const docs=document.createElement('ul');
    facts.docs.forEach((doc,i)=>{const li=document.createElement('li');li.textContent=(facts.docsVerified?'['+(reviewed.has(i)?'x':' ')+'] ':'')+doc;docs.append(li);});sheet.append(docs);
    add('h3',resultCopy(lang).apply);
    const steps=document.createElement('ol');facts.apply.forEach(step=>{const li=document.createElement('li');li.textContent=step;steps.append(li);});sheet.append(steps);
    for(const url of [...new Set([facts.website,facts.source,facts.documentSource].filter(Boolean))]){
        const p=add('p',copy.source+': '); p.className='print-source-link'; const link=document.createElement('a');link.href=url;link.textContent=url;p.append(link);
    }
    document.body.append(sheet);stopSpeech();
    // The sheet is hidden on screen. Explicitly request its embedded
    // display faces before opening the native print dialog.
    if(document.fonts && typeof document.fonts.load === 'function'){
        const sample=lang==='ta'?'தமிழ்':lang==='hi'?'हिन्दी':'JanMitra';
        const family=lang==='ta'?'Noto Sans Tamil':lang==='hi'?'Noto Sans Devanagari':'Inter';
        const requests=[document.fonts.load('400 11pt "Inter"','JanMitra'),document.fonts.load('700 11pt "Inter"','JanMitra')];
        if(family!=='Inter')requests.push(document.fonts.load('400 11pt "'+family+'"',sample),document.fonts.load('700 11pt "'+family+'"',sample));
        let timeout;
        try {
            await Promise.race([Promise.allSettled(requests),new Promise(resolve=>{timeout=setTimeout(resolve,1800)})]);
        } finally { clearTimeout(timeout); }
    }
    if(!sheet.isConnected)return;
    window.addEventListener('afterprint',()=>sheet.remove(),{once:true});
    window.print();
}
