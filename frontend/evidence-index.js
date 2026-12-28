// Curated paraphrases of verified government passages. Not live facts or eligibility decisions.
const JANMITRA_OFFICIAL_EVIDENCE = [
  {
    "scheme": "e-shram-registration",
    "id": "eshram-age",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://eshram.gov.in/faqs",
    "section": "FAQ 3, 10–11",
    "checked": "2026-12-28",
    "summary": {
      "en": "Workers in the unorganised sector aged 16–59 may register if they satisfy the other rules. Income taxpayers and EPFO/ESIC members are excluded.",
      "ta": "16–59 வயதுடைய அமைப்புசாரா தொழிலாளர்கள் பிற விதிகளுக்கு உட்பட்டு பதிவு செய்யலாம். வருமானவரி செலுத்துபவர்களும் EPFO/ESIC உறுப்பினர்களும் விலக்கப்படுகிறார்கள்.",
      "hi": "16–59 वर्ष के असंगठित कामगार अन्य नियमों के अधीन पंजीकरण कर सकते हैं। आयकरदाता और EPFO/ESIC सदस्य अपात्र हैं।"
    }
  },
  {
    "scheme": "e-shram-registration",
    "id": "eshram-income",
    "topics": [
      "income"
    ],
    "url": "https://eshram.gov.in/faqs",
    "section": "FAQ 10",
    "checked": "2026-12-28",
    "summary": {
      "en": "There is no numerical income ceiling for registration, but an income taxpayer cannot register as an eligible unorganised worker.",
      "ta": "பதிவுக்கு குறிப்பிட்ட வருமான உச்சவரம்பு இல்லை. ஆனால் வருமானவரி செலுத்துபவர் அமைப்புசாரா தொழிலாளராக தகுதி பெறமாட்டார்.",
      "hi": "पंजीकरण हेतु आय की कोई संख्यात्मक सीमा नहीं है, लेकिन आयकरदाता पात्र असंगठित कामगार के रूप में पंजीकरण नहीं कर सकता।"
    }
  },
  {
    "scheme": "e-shram-registration",
    "id": "eshram-fee",
    "topics": [
      "fee"
    ],
    "url": "https://eshram.gov.in/faqs",
    "section": "FAQ 15",
    "checked": "2026-12-28",
    "summary": {
      "en": "Registration is free; do not pay a registration intermediary.",
      "ta": "பதிவு இலவசம்; பதிவு செய்ய இடைத்தரகருக்கு பணம் கொடுக்க வேண்டாம்.",
      "hi": "पंजीकरण निःशुल्क है; पंजीकरण के लिए बिचौलिए को भुगतान न करें।"
    }
  },
  {
    "scheme": "e-shram-registration",
    "id": "eshram-status",
    "topics": [
      "status"
    ],
    "url": "https://eshram.gov.in/faqs",
    "section": "FAQ 41",
    "checked": "2026-12-28",
    "summary": {
      "en": "The ministry FAQ lists no closing date for registration, which is offered around the clock. Recheck the official portal for temporary service interruptions.",
      "ta": "அமைச்சகக் கேள்வி பதிலில் பதிவுக்கு கடைசி தேதி இல்லை; நாள் முழுவதும் பதிவு செய்யலாம். தற்காலிக சேவை இடையூறுக்கு அரசு தளத்தைப் பாருங்கள்.",
      "hi": "मंत्रालय FAQ के अनुसार पंजीकरण की अंतिम तिथि नहीं है और सुविधा चौबीसों घंटे उपलब्ध है। अस्थायी सेवा बाधा के लिए पोर्टल जाँचें।"
    }
  },
  {
    "scheme": "e-shram-registration",
    "id": "eshram-benefits",
    "topics": [
      "benefit"
    ],
    "url": "https://eshram.gov.in/faqs",
    "section": "FAQ 13, 42",
    "checked": "2026-12-28",
    "summary": {
      "en": "e-Shram registers workers and helps connect them to social security services; registering does not by itself give a cash entitlement.",
      "ta": "இ-ஷ்ரம் தொழிலாளர்களைப் பதிவு செய்து சமூகப் பாதுகாப்புச் சேவைகளுடன் இணைக்க உதவுகிறது; பதிவு செய்தாலே பணப் பலன் கிடைக்காது.",
      "hi": "ई-श्रम कामगारों का पंजीकरण करके सामाजिक सुरक्षा सेवाओं से जोड़ता है; सिर्फ पंजीकरण से नकद लाभ का अधिकार नहीं मिलता।"
    }
  },
  {
    "scheme": "e-shram-registration",
    "id": "eshram-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://eshram.gov.in/faqs",
    "section": "FAQ 12, 14, 28",
    "checked": "2026-12-28",
    "summary": {
      "en": "The FAQ specifies Aadhaar and a linked mobile for self-registration. Without a linked mobile, use an official CSC or State Seva Kendra for assisted registration. Never share identifiers in JanMitra.",
      "ta": "சுய பதிவுக்கு ஆதார் மற்றும் இணைக்கப்பட்ட கைபேசி தேவை. இணைக்கப்பட்ட கைபேசி இல்லையெனில் அரசு CSC அல்லது சேவை மையம் மூலம் பதிவு செய்யலாம். அடையாள எண்களை ஜன்மித்ராவில் பகிர வேண்டாம்.",
      "hi": "स्व-पंजीकरण के लिए आधार और उससे जुड़ा मोबाइल चाहिए। मोबाइल जुड़ा न हो तो आधिकारिक CSC या राज्य सेवा केंद्र से पंजीकरण कराएँ। जनमित्र में पहचान संख्या न दें।"
    }
  },
  {
    "scheme": "pm-shram-yogi-maandhan",
    "id": "pmsym-age",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://www.labour.gov.in/static/uploads/2025/06/2e7e01b90e6358cb82f396615fc87a94.pdf#page=3",
    "section": "Eligibility, p. 3",
    "checked": "2026-12-28",
    "summary": {
      "en": "Entry is for qualifying unorganised workers aged 18–40, earning ₹15,000 or less personally each month, with specified social insurance and tax exclusions.",
      "ta": "18–40 வயது, தனிப்பட்ட மாத வருமானம் ₹15,000 வரை உள்ள தகுதியான அமைப்புசாரா தொழிலாளர்கள் சேரலாம்; சமூகக் காப்பீடு மற்றும் வரி விலக்கு விதிகள் பொருந்தும்.",
      "hi": "18–40 वर्ष के पात्र असंगठित कामगार, जिनकी व्यक्तिगत मासिक आय ₹15,000 तक है, निर्दिष्ट सामाजिक बीमा व कर अपवर्जनों के अधीन जुड़ सकते हैं।"
    }
  },
  {
    "scheme": "pm-shram-yogi-maandhan",
    "id": "pmsym-income",
    "topics": [
      "income"
    ],
    "url": "https://www.labour.gov.in/static/uploads/2025/06/2e7e01b90e6358cb82f396615fc87a94.pdf#page=3",
    "section": "Eligibility, p. 3",
    "checked": "2026-12-28",
    "summary": {
      "en": "The limit is the worker’s own monthly income of ₹15,000 or less, not the household’s annual income.",
      "ta": "தனிப்பட்ட மாத வருமானம் ₹15,000 அல்லது குறைவு; குடும்ப ஆண்டு வருமானம் அல்ல.",
      "hi": "सीमा कामगार की अपनी मासिक आय ₹15,000 या उससे कम है, परिवार की वार्षिक आय नहीं।"
    }
  },
  {
    "scheme": "pm-shram-yogi-maandhan",
    "id": "pmsym-contribution",
    "topics": [
      "fee",
      "benefit"
    ],
    "url": "https://www.labour.gov.in/static/uploads/2025/06/2e7e01b90e6358cb82f396615fc87a94.pdf#page=3",
    "section": "Contribution structure, p. 3",
    "checked": "2026-12-28",
    "summary": {
      "en": "This is a contributory pension, not free immediate cash. The worker contributes ₹55–₹200 per month depending on entry age; the government matches that amount. Pension is ₹3,000 monthly from age 60, subject to scheme rules.",
      "ta": "இது பங்களிப்பு ஓய்வூதியம்; உடனடி இலவசப் பணம் அல்ல. சேரும் வயதின்படி மாதம் ₹55–₹200 பங்களிப்பு; அரசு அதே தொகையைச் செலுத்தும். விதிகளுக்கு உட்பட்டு 60 வயதிலிருந்து மாதம் ₹3,000 ஓய்வூதியம்.",
      "hi": "यह अंशदायी पेंशन है, तत्काल मुफ्त नकद नहीं। प्रवेश आयु के अनुसार मासिक ₹55–₹200 अंशदान और सरकार का बराबर योगदान होता है। नियमों के अधीन 60 वर्ष से ₹3,000 मासिक पेंशन।"
    }
  },
  {
    "scheme": "pm-shram-yogi-maandhan",
    "id": "pmsym-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.labour.gov.in/static/uploads/2025/06/2e7e01b90e6358cb82f396615fc87a94.pdf#page=3",
    "section": "Documents and enrolment, p. 3",
    "checked": "2026-12-28",
    "summary": {
      "en": "Take Aadhaar, savings/Jan Dhan account details with IFSC and mobile to an official CSC or use the Maandhan portal. Do not enter these identifiers here.",
      "ta": "ஆதார், சேமிப்பு/ஜன் தன் கணக்கு IFSC விவரங்கள் மற்றும் கைபேசியுடன் அரசு CSC அல்லது மான்-தன் தளத்தை அணுகவும். இங்கு அடையாள விவரங்களைத் தர வேண்டாம்.",
      "hi": "आधार, बचत/जनधन खाते का IFSC और मोबाइल लेकर आधिकारिक CSC जाएँ या मानधन पोर्टल इस्तेमाल करें। यहाँ पहचान विवरण दर्ज न करें।"
    }
  },
  {
    "scheme": "nps-traders-maandhan",
    "id": "traders-income",
    "topics": [
      "income",
      "eligibility"
    ],
    "url": "https://www.labour.gov.in/static/uploads/2025/06/91e0210df5cca17eb6579e88e9a9c690.pdf#page=38",
    "section": "Annual Report 2024–25, §8.8",
    "checked": "2026-12-28",
    "summary": {
      "en": "Annual business turnover must be at most ₹1.5 crore. The subscriber must not be an income taxpayer or enrolled in EPFO, ESIC, NPS or PM-SYM.",
      "ta": "ஆண்டு வணிக விற்றுமுதல் ₹1.5 கோடி வரை இருக்க வேண்டும். வருமானவரி செலுத்துபவர் அல்லது EPFO, ESIC, NPS, PM-SYM உறுப்பினர் தகுதி பெறமாட்டார்.",
      "hi": "वार्षिक कारोबार अधिकतम ₹1.5 करोड़ होना चाहिए। आयकरदाता या EPFO, ESIC, NPS, PM-SYM सदस्य पात्र नहीं हैं।"
    }
  },
  {
    "scheme": "tn-nhis-employee-2026",
    "id": "nhis-employee",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.karuvoolam.tn.gov.in/web/tnta/nhis",
    "section": "Employee section; G.O. 122",
    "checked": "2026-12-28",
    "summary": {
      "en": "Use the Employee section, G.O. 122, employee ID certificate, package rates, covered hospital lists and TPA contact details. Employee coverage must be confirmed with the employer.",
      "ta": "ஊழியர் பகுதி, அரசாணை 122, ஊழியர் அடையாளச் சான்று, சிகிச்சை கட்டணங்கள், மருத்துவமனைப் பட்டியல் மற்றும் TPA தொடர்பைப் பாருங்கள். பணியளிப்பவரிடம் காப்பீட்டை உறுதிசெய்யுங்கள்.",
      "hi": "कर्मचारी अनुभाग, G.O. 122, ID प्रमाणपत्र, पैकेज दरें, अस्पताल सूची और TPA संपर्क देखें। नियोक्ता से कवरेज की पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-nhis-pensioner-2026",
    "id": "nhis-pensioner",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.karuvoolam.tn.gov.in/web/tnta/nhis",
    "section": "Pensioner section; G.O. 123",
    "checked": "2026-12-28",
    "summary": {
      "en": "Use the Pensioner section, G.O. 123, pensioner ID certificate, option form and relevant hospital/TPA lists. Confirm entitlement with the treasury.",
      "ta": "ஓய்வூதியர் பகுதி, அரசாணை 123, ஓய்வூதியர் அடையாளச் சான்று, விருப்பப் படிவம் மற்றும் மருத்துவமனை/TPA பட்டியலைப் பாருங்கள். கருவூலத்தில் தகுதியை உறுதிசெய்யுங்கள்.",
      "hi": "पेंशनर अनुभाग, G.O. 123, ID प्रमाणपत्र, विकल्प प्रपत्र और अस्पताल/TPA सूची देखें। कोषागार से पात्रता की पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-first-graduate",
    "id": "fg-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1782887713932#page=11",
    "section": "TNEA 2026 §7.2",
    "checked": "2026-12-28",
    "summary": {
      "en": "The concession is for a first graduate joining a professional course through counselling; a sibling’s earlier receipt of this concession makes the applicant ineligible.",
      "ta": "கலந்தாய்வு மூலம் தொழில்முறைப் படிப்பில் சேரும் முதல் பட்டதாரிக்கான சலுகை. சகோதரர் அல்லது சகோதரி ஏற்கெனவே இச்சலுகை பெற்றிருந்தால் தகுதி இல்லை.",
      "hi": "काउंसलिंग से व्यावसायिक पाठ्यक्रम में प्रवेश लेने वाले परिवार के प्रथम स्नातक के लिए रियायत है। भाई या बहन पहले यह रियायत ले चुके हों तो पात्रता नहीं।"
    }
  },
  {
    "scheme": "tn-first-graduate",
    "id": "fg-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1782887713932#page=11",
    "section": "TNEA 2026 §7.2",
    "checked": "2026-12-28",
    "summary": {
      "en": "Obtain the digitally signed first graduate certificate from the Headquarters Deputy Tahsildar covering the specified family members, and the joint declaration with parent/guardian. Only tuition fees are waived; check other fees separately.",
      "ta": "குறிப்பிட்ட குடும்ப உறுப்பினர் விவரங்களுடன் தலைமையிட துணை வட்டாட்சியரிடம் மின்னணு முதல் பட்டதாரி சான்று பெறவும்; பெற்றோர் அல்லது பாதுகாவலருடன் கூட்டுப் பிரகடனம் அளிக்கவும். கல்விக் கட்டணம் மட்டும் சலுகை.",
      "hi": "मुख्यालय उप-तहसीलदार का डिजिटल प्रथम स्नातक प्रमाणपत्र, निर्दिष्ट परिवार सदस्यों सहित, और अभिभावक के साथ संयुक्त घोषणा दें। केवल ट्यूशन शुल्क में छूट है।"
    }
  },
  {
    "scheme": "tn-aicte-tfw",
    "id": "tfw-income",
    "topics": [
      "income",
      "eligibility"
    ],
    "url": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1782887713932#page=12",
    "section": "TNEA 2026 §7.3",
    "checked": "2026-12-28",
    "summary": {
      "en": "For the B.E./B.Tech TFW route, combined parental annual income from all sources must be strictly below ₹8 lakh. It applies to specified self-financing or self-supporting courses; the counselling seat must be available.",
      "ta": "பி.இ./பி.டெக் TFW திட்டத்திற்கு பெற்றோரின் அனைத்து ஆண்டு வருமானமும் ₹8 லட்சத்திற்குக் குறைவாக இருக்க வேண்டும். குறிப்பிட்ட சுயநிதி படிப்புகள் மற்றும் கலந்தாய்வு இடம் பொருந்தும்.",
      "hi": "बी.ई./बी.टेक TFW में सभी स्रोतों से माता-पिता की वार्षिक आय ₹8 लाख से कम होनी चाहिए। निर्दिष्ट स्ववित्तपोषित पाठ्यक्रम और काउंसलिंग सीट लागू हैं।"
    }
  },
  {
    "scheme": "tn-aicte-tfw",
    "id": "tfw-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1782887713932#page=12",
    "section": "TNEA 2026 §7.3",
    "checked": "2026-12-28",
    "summary": {
      "en": "At most 5% of sanctioned course seats may be available under TFW. The institution waives tuition only, not other fees; beneficiaries cannot switch course or institution.",
      "ta": "பாடப்பிரிவின் அனுமதிக்கப்பட்ட இடங்களில் அதிகபட்சம் 5% TFW இடங்கள் இருக்கலாம். கல்விக் கட்டணம் மட்டுமே தள்ளுபடி; பிற கட்டணங்கள் அல்ல. பாடப்பிரிவு அல்லது கல்லூரியை மாற்ற முடியாது.",
      "hi": "पाठ्यक्रम की स्वीकृत सीटों में अधिकतम 5% TFW सीटें हो सकती हैं। केवल ट्यूशन शुल्क माफ है, अन्य शुल्क नहीं। पाठ्यक्रम या संस्थान बदल नहीं सकते।"
    }
  },
  {
    "scheme": "tn-govt-school-75-fee-waiver",
    "id": "govt-school-fee",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1782887713932#page=11",
    "section": "TNEA 2026 §7.1",
    "checked": "2026-12-28",
    "summary": {
      "en": "Students actually admitted under government school 7.5% reservation can receive tuition, hostel and development fee coverage; school proof for classes 6–12 is required. Studying in a government school alone does not prove allotment.",
      "ta": "அரசுப் பள்ளி 7.5% ஒதுக்கீட்டில் உண்மையில் சேர்ந்த மாணவர்களுக்கு கல்வி, விடுதி, மேம்பாட்டு கட்டண உதவி. 6–12 வகுப்பு பள்ளிச் சான்று தேவை. அரசுப் பள்ளியில் படித்தது மட்டும் இட ஒதுக்கீட்டை நிரூபிக்காது.",
      "hi": "सरकारी स्कूल की 7.5% आरक्षण सीट पर वास्तव में दाखिल छात्रों के ट्यूशन, छात्रावास और विकास शुल्क का प्रावधान है। कक्षा 6–12 का स्कूल प्रमाण आवश्यक; केवल सरकारी स्कूल में पढ़ना सीट आवंटन का प्रमाण नहीं है।"
    }
  },
  {
    "scheme": "pm-kisan",
    "id": "kisan-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://pmkisan.gov.in/Documents/RevisedPM-KISANOperationalGuidelines%28English%29.pdf#page=2",
    "section": "Revised guidelines §2–3",
    "checked": "2026-12-28",
    "summary": {
      "en": "The scheme provides ₹6,000 annually in three instalments to qualifying cultivable-landholding farmer families, subject to exclusions and official land-record verification.",
      "ta": "தகுதியான விவசாய நில உரிமையுள்ள குடும்பங்களுக்கு ஆண்டுக்கு ₹6,000 மூன்று தவணைகளில் வழங்கும் திட்டம். விலக்கு விதிகளும் நில ஆவணச் சரிபார்ப்பும் பொருந்தும்.",
      "hi": "पात्र कृषि भूमि धारक किसान परिवारों को वर्ष में तीन किस्तों में ₹6,000, अपवर्जनों और भूमि रिकॉर्ड की आधिकारिक जाँच के अधीन।"
    }
  },
  {
    "scheme": "pm-kisan",
    "id": "kisan-exclusions",
    "topics": [
      "eligibility"
    ],
    "url": "https://pmkisan.gov.in/Documents/RevisedPM-KISANOperationalGuidelines%28English%29.pdf#page=3",
    "section": "Revised guidelines §4",
    "checked": "2026-12-28",
    "summary": {
      "en": "Some landholding families are excluded, including taxpayers in the previous assessment year, specified public-office or government employment and pension categories, and registered practising professionals. Verify the detailed exceptions on the official source.",
      "ta": "முந்தைய மதிப்பீட்டு ஆண்டில் வருமானவரி செலுத்தியோர், குறிப்பிட்ட அரசுப் பதவி அல்லது பணியாளர் ஓய்வூதிய பிரிவுகள், பதிவு பெற்ற தொழில்முறை நிபுணர்கள் உள்ளிட்ட சில குடும்பங்கள் விலக்கப்படுவர். விதிவிலக்குகளை அரசு ஆதாரத்தில் சரிபார்க்கவும்.",
      "hi": "पिछले आकलन वर्ष के आयकरदाता, निर्दिष्ट सरकारी पद/नौकरी या पेंशन वर्ग, और पंजीकृत पेशेवर सहित कुछ भूधारक परिवार अपात्र हैं। विस्तृत अपवाद आधिकारिक स्रोत पर जाँचें।"
    }
  },
  {
    "scheme": "tn-uwwb-pension",
    "id": "board-pension-age",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP §7",
    "checked": "2026-12-28",
    "summary": {
      "en": "Ordinary board pension is for a registered worker who has reached age 60. Active registration at the qualifying event matters; disability pension has a separate route.",
      "ta": "சாதாரண வாரிய ஓய்வூதியம் 60 வயது நிறைந்த பதிவுபெற்ற தொழிலாளருக்கு. தகுதி நிகழ்வின்போது பதிவு நடப்பில் இருக்க வேண்டும்; முடக்க ஓய்வூதியம் தனித் திட்டம்.",
      "hi": "सामान्य बोर्ड पेंशन 60 वर्ष पूरे कर चुके पंजीकृत श्रमिक के लिए है। पात्र घटना के समय पंजीकरण सक्रिय होना चाहिए; दिव्यांग पेंशन अलग मार्ग है।"
    }
  },
  {
    "scheme": "tn-uwwb-pension",
    "id": "board-pension-apply",
    "topics": [
      "apply"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP §7",
    "checked": "2026-12-28",
    "summary": {
      "en": "Submit the relevant board pension form: CC for construction, IX for drivers, VIII for other manual workers. The official board confirms current amount and final approval.",
      "ta": "சம்பந்தப்பட்ட ஓய்வூதியப் படிவம்: கட்டுமானம் CC, ஓட்டுநர் IX, பிற உடலுழைப்பு VIII. நடப்பு தொகை மற்றும் இறுதி அனுமதியை வாரியம் உறுதிசெய்யும்.",
      "hi": "संबंधित बोर्ड का पेंशन फॉर्म दें: निर्माण CC, चालक IX, अन्य श्रमिक VIII। वर्तमान राशि और अंतिम मंजूरी बोर्ड से पुष्ट करें।"
    }
  },
  {
    "scheme": "tn-uwwb-spectacles",
    "id": "board-spectacles-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP §6",
    "checked": "2026-12-28",
    "summary": {
      "en": "One spectacles benefit is available per qualifying registered member; an eye specialist’s registration-number certificate and a numbered dated cash receipt are required.",
      "ta": "தகுதியான பதிவுபெற்ற உறுப்பினருக்கு ஒருமுறை கண்கண்ணாடி உதவி. கண் மருத்துவர் பதிவு எண் உள்ள சான்று மற்றும் எண், தேதி உள்ள ரசீது தேவை.",
      "hi": "पात्र पंजीकृत सदस्य को चश्मा सहायता एक बार। नेत्र विशेषज्ञ का पंजीकरण संख्या वाला प्रमाण और क्रमांकित दिनांकित रसीद आवश्यक।"
    }
  },
  {
    "scheme": "tn-uwwb-higher-education",
    "id": "board-edu-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP §§1,3",
    "checked": "2026-12-28",
    "summary": {
      "en": "Education claims are limited to two children of registered members, with only one registered parent claiming. Higher-education claims require live membership and the relevant academic-year course proof.",
      "ta": "பதிவுபெற்ற உறுப்பினரின் இரண்டு குழந்தைகளுக்கு மட்டும் கல்வி உதவி; ஒரு பெற்றோர் மட்டும் கோரலாம். உயர்கல்விக்கு நடப்பு பதிவு மற்றும் கல்வியாண்டு படிப்புச் சான்று தேவை.",
      "hi": "पंजीकृत सदस्य के दो बच्चों तक शिक्षा सहायता, केवल एक अभिभावक दावा करे। उच्च शिक्षा के लिए सक्रिय पंजीकरण और शैक्षणिक वर्ष का पाठ्यक्रम प्रमाण चाहिए।"
    }
  },
  {
    "scheme": "tn-uwwb-higher-education",
    "id": "board-edu-deadline",
    "topics": [
      "status"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP §3",
    "checked": "2026-12-28",
    "summary": {
      "en": "Submit the claim before the relevant academic year ends. The portal gives this relative rule, not a universal calendar date.",
      "ta": "சம்பந்தப்பட்ட கல்வியாண்டு முடிவதற்கு முன் கோரிக்கை சமர்ப்பிக்க வேண்டும். அனைவருக்கும் ஒரே நாட்காட்டித் தேதி குறிப்பிடப்படவில்லை.",
      "hi": "संबंधित शैक्षणिक वर्ष समाप्त होने से पहले दावा दें। पोर्टल कोई सार्वभौमिक कैलेंडर तारीख नहीं बताता।"
    }
  },
  {
    "scheme": "tn-uwwb-maternity",
    "id": "board-maternity-window",
    "topics": [
      "status"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP §5",
    "checked": "2026-12-28",
    "summary": {
      "en": "For eligible registered female members, the first claim is during pregnancy months 7–9 and the second 2–5 months after delivery; the portal limits maternity assistance to two claims and applies child-number rules.",
      "ta": "தகுதியான பதிவுபெற்ற பெண் உறுப்பினருக்கு கர்ப்பம் 7–9 மாதத்தில் முதல் கோரிக்கை, பிரசவத்திற்குப் பின் 2–5 மாதத்தில் இரண்டாம் கோரிக்கை. இரண்டு முறை வரம்பும் குழந்தை எண்ணிக்கை விதியும் பொருந்தும்.",
      "hi": "पात्र पंजीकृत महिला सदस्य के लिए पहला दावा गर्भावस्था के 7–9 महीने में, दूसरा प्रसव के 2–5 महीने बाद। दो दावों की सीमा और बच्चों की संख्या के नियम लागू हैं।"
    }
  },
  {
    "scheme": "tn-uwwb-pension",
    "id": "tn-uwwb-pension-fee",
    "topics": [
      "fee"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP common conditions",
    "checked": "2026-12-28",
    "summary": {
      "en": "The board portal states that registration, renewal and claim services are free; do not pay an intermediary for these services.",
      "ta": "வாரியப் பதிவு, புதுப்பித்தல், கோரிக்கை சேவைகள் இலவசம் என அரசு தளம் தெரிவிக்கிறது. இச்சேவைகளுக்கு இடைத்தரகரிடம் பணம் தர வேண்டாம்.",
      "hi": "बोर्ड पोर्टल के अनुसार पंजीकरण, नवीनीकरण और दावा सेवाएँ निःशुल्क हैं। इन सेवाओं के लिए बिचौलिए को भुगतान न करें।"
    }
  },
  {
    "scheme": "tn-uwwb-spectacles",
    "id": "tn-uwwb-spectacles-fee",
    "topics": [
      "fee"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP common conditions",
    "checked": "2026-12-28",
    "summary": {
      "en": "The board portal states that registration, renewal and claim services are free; do not pay an intermediary for these services.",
      "ta": "வாரியப் பதிவு, புதுப்பித்தல், கோரிக்கை சேவைகள் இலவசம் என அரசு தளம் தெரிவிக்கிறது. இச்சேவைகளுக்கு இடைத்தரகரிடம் பணம் தர வேண்டாம்.",
      "hi": "बोर्ड पोर्टल के अनुसार पंजीकरण, नवीनीकरण और दावा सेवाएँ निःशुल्क हैं। इन सेवाओं के लिए बिचौलिए को भुगतान न करें।"
    }
  },
  {
    "scheme": "tn-uwwb-higher-education",
    "id": "tn-uwwb-higher-education-fee",
    "topics": [
      "fee"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP common conditions",
    "checked": "2026-12-28",
    "summary": {
      "en": "The board portal states that registration, renewal and claim services are free; do not pay an intermediary for these services.",
      "ta": "வாரியப் பதிவு, புதுப்பித்தல், கோரிக்கை சேவைகள் இலவசம் என அரசு தளம் தெரிவிக்கிறது. இச்சேவைகளுக்கு இடைத்தரகரிடம் பணம் தர வேண்டாம்.",
      "hi": "बोर्ड पोर्टल के अनुसार पंजीकरण, नवीनीकरण और दावा सेवाएँ निःशुल्क हैं। इन सेवाओं के लिए बिचौलिए को भुगतान न करें।"
    }
  },
  {
    "scheme": "tn-uwwb-maternity",
    "id": "tn-uwwb-maternity-fee",
    "topics": [
      "fee"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP common conditions",
    "checked": "2026-12-28",
    "summary": {
      "en": "The board portal states that registration, renewal and claim services are free; do not pay an intermediary for these services.",
      "ta": "வாரியப் பதிவு, புதுப்பித்தல், கோரிக்கை சேவைகள் இலவசம் என அரசு தளம் தெரிவிக்கிறது. இச்சேவைகளுக்கு இடைத்தரகரிடம் பணம் தர வேண்டாம்.",
      "hi": "बोर्ड पोर्टल के अनुसार पंजीकरण, नवीनीकरण और दावा सेवाएँ निःशुल्क हैं। इन सेवाओं के लिए बिचौलिए को भुगतान न करें।"
    }
  },
  {
    "scheme": "tn-uwwb-family-pension",
    "id": "tn-uwwb-family-pension-fee",
    "topics": [
      "fee"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP common conditions",
    "checked": "2026-12-28",
    "summary": {
      "en": "The board portal states that registration, renewal and claim services are free; do not pay an intermediary for these services.",
      "ta": "வாரியப் பதிவு, புதுப்பித்தல், கோரிக்கை சேவைகள் இலவசம் என அரசு தளம் தெரிவிக்கிறது. இச்சேவைகளுக்கு இடைத்தரகரிடம் பணம் தர வேண்டாம்.",
      "hi": "बोर्ड पोर्टल के अनुसार पंजीकरण, नवीनीकरण और दावा सेवाएँ निःशुल्क हैं। इन सेवाओं के लिए बिचौलिए को भुगतान न करें।"
    }
  },
  {
    "scheme": "tn-uwwb-funeral",
    "id": "tn-uwwb-funeral-fee",
    "topics": [
      "fee"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP common conditions",
    "checked": "2026-12-28",
    "summary": {
      "en": "The board portal states that registration, renewal and claim services are free; do not pay an intermediary for these services.",
      "ta": "வாரியப் பதிவு, புதுப்பித்தல், கோரிக்கை சேவைகள் இலவசம் என அரசு தளம் தெரிவிக்கிறது. இச்சேவைகளுக்கு இடைத்தரகரிடம் பணம் தர வேண்டாம்.",
      "hi": "बोर्ड पोर्टल के अनुसार पंजीकरण, नवीनीकरण और दावा सेवाएँ निःशुल्क हैं। इन सेवाओं के लिए बिचौलिए को भुगतान न करें।"
    }
  },
  {
    "scheme": "tn-twees",
    "id": "twees-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://msmeonline.tn.gov.in/twees/pdf/twees_faqs.pdf#page=1",
    "section": "FAQ 1",
    "checked": "2026-12-28",
    "summary": {
      "en": "Tamil Nadu domiciled women entrepreneurs, including transgender applicants, aged 18–55 may apply. The scheme specifies neither a minimum educational qualification nor an income ceiling.",
      "ta": "தமிழகத்தைச் சேர்ந்த 18–55 வயது பெண்கள் மற்றும் திருநங்கை தொழில்முனைவோர் விண்ணப்பிக்கலாம். குறைந்தபட்ச கல்வித் தகுதியும் வருமான உச்சவரம்பும் இல்லை.",
      "hi": "तमिलनाडु के निवासी 18–55 वर्ष के महिला और ट्रांसजेंडर उद्यमी आवेदन कर सकते हैं। न्यूनतम शिक्षा या आय सीमा नहीं है।"
    }
  },
  {
    "scheme": "tn-twees",
    "id": "twees-new-unit",
    "topics": [
      "eligibility"
    ],
    "url": "https://msmeonline.tn.gov.in/twees/pdf/twees_faqs.pdf#page=1",
    "section": "FAQ 2, 5, 8",
    "checked": "2026-12-28",
    "summary": {
      "en": "Only viable new manufacturing, service or trading projects qualify; the KKT top-up exception applies to existing units. Direct crop cultivation, animal husbandry, prohibited MSME activities, and projects consisting solely of working capital are excluded.",
      "ta": "புதிய உற்பத்தி, சேவை அல்லது வணிகத் திட்டங்கள் மட்டுமே தகுதியானவை; KKT கூடுதல் உதவிக்கு விதிவிலக்கு உண்டு. நேரடிப் பயிர் சாகுபடி, கால்நடை வளர்ப்பு, தடைப்பட்ட தொழில்கள், பணி மூலதனம் மட்டும் கொண்ட திட்டங்கள் விலக்கப்படுகின்றன.",
      "hi": "केवल व्यवहार्य नए विनिर्माण, सेवा या व्यापार उद्यम पात्र हैं; KKT टॉप-अप अपवाद है। प्रत्यक्ष खेती, पशुपालन, निषिद्ध गतिविधियाँ और केवल कार्यशील पूँजी वाली परियोजनाएँ बाहर हैं।"
    }
  },
  {
    "scheme": "tn-twees",
    "id": "twees-finance",
    "topics": [
      "benefit"
    ],
    "url": "https://msmeonline.tn.gov.in/twees/pdf/twees_faqs.pdf#page=2",
    "section": "FAQ 10–12",
    "checked": "2026-12-28",
    "summary": {
      "en": "The project limit is ₹10 lakh. The entrepreneur contributes 5%; the bank finances 95%, which includes the 25% government subsidy. Loan approval and subsidy release are separate steps.",
      "ta": "திட்ட மதிப்பு அதிகபட்சம் ₹10 லட்சம். தொழில்முனைவோர் 5% செலுத்த வேண்டும்; 25% அரசு மானியம் உள்ளிட்ட 95% வங்கி நிதி. வங்கிக் கடன் ஒப்புதலும் மானிய விடுவிப்பும் தனித்தனி நடவடிக்கைகள்.",
      "hi": "परियोजना सीमा ₹10 लाख है। उद्यमी 5% देता है; बैंक 95% वित्त देता है, जिसमें 25% सरकारी सब्सिडी शामिल है। ऋण मंजूरी और सब्सिडी वितरण अलग चरण हैं।"
    }
  },
  {
    "scheme": "tn-twees",
    "id": "twees-docs-project",
    "topics": [
      "documents"
    ],
    "url": "https://msmeonline.tn.gov.in/twees/pdf/twees_faqs.pdf#page=2",
    "section": "FAQ 6 (document checklist)",
    "checked": "2026-12-28",
    "summary": {
      "en": "Prepare the business project report, supplier quotation with the supplier GST number, affidavit, and passport photograph. The FAQ marks educational certificates as optional.",
      "ta": "தொழில் திட்ட அறிக்கை, விற்பனையாளர் GST எண்ணுடன் விலைப்புள்ளி, உறுதிமொழிப் பத்திரம் மற்றும் பாஸ்போர்ட் அளவு புகைப்படம் தயார் செய்யவும். கல்விச் சான்றிதழ்கள் கட்டாயமில்லை என FAQ குறிப்பிடுகிறது.",
      "hi": "व्यवसाय परियोजना रिपोर्ट, विक्रेता के GST नंबर वाला कोटेशन, शपथपत्र और पासपोर्ट फोटो तैयार करें। FAQ में शैक्षणिक प्रमाणपत्र वैकल्पिक हैं।"
    }
  },
  {
    "scheme": "tn-twees",
    "id": "twees-docs-applicant",
    "topics": [
      "documents"
    ],
    "url": "https://msmeonline.tn.gov.in/twees/pdf/twees_faqs.pdf#page=2",
    "section": "FAQ 6 (applicant documents)",
    "checked": "2026-12-28",
    "summary": {
      "en": "The FAQ lists Aadhaar card, ration card, community certificate and bank passbook. Special-category applicants alone supply the applicable disability, transgender, widow, destitute-widow or BPL certificate. Submit identifiers only on the official portal.",
      "ta": "ஆதார் அட்டை, குடும்ப அட்டை, சமூகச் சான்றிதழ், வங்கிக் கணக்குப் புத்தகம் ஆகியவை FAQ பட்டியலில் உள்ளன. சிறப்புப் பிரிவினர் மட்டும் பொருந்தும் மாற்றுத்திறனாளர், திருநங்கை, விதவை, ஆதரவற்ற விதவை அல்லது BPL சான்று அளிக்க வேண்டும். அடையாள எண்களை அரசு தளத்தில் மட்டும் அளிக்கவும்.",
      "hi": "FAQ में आधार, राशन कार्ड, समुदाय प्रमाणपत्र और बैंक पासबुक हैं। केवल विशेष श्रेणी के आवेदक संबंधित दिव्यांग, ट्रांसजेंडर, विधवा, निराश्रित विधवा या BPL प्रमाणपत्र दें। पहचान विवरण केवल आधिकारिक पोर्टल पर दें।"
    }
  },
  {
    "scheme": "tn-twees",
    "id": "twees-process",
    "topics": [
      "apply"
    ],
    "url": "https://msmeonline.tn.gov.in/twees/pdf/twees_flow.pdf#page=1",
    "section": "Official process flow",
    "checked": "2026-12-28",
    "summary": {
      "en": "Submit the online application for district industries centre screening and interview, then bank review. Complete the required skills training and submit its certificate and bank documents. After disbursement, the bank files the subsidy claim; the subsidy is held in a term deposit for three years before loan adjustment.",
      "ta": "இணைய விண்ணப்பத்துக்கு மாவட்ட தொழில் மையச் சரிபார்ப்பு, நேர்காணல், வங்கி மதிப்பீடு நடைபெறும். தேவையான பயிற்சிச் சான்றையும் வங்கி ஆவணங்களையும் சமர்ப்பிக்கவும். கடன் விடுவித்த பின் வங்கி மானியக் கோரிக்கையை அளிக்கும்; மானியம் மூன்று ஆண்டுகள் வைப்பில் இருந்து கடனில் சரிசெய்யப்படும்.",
      "hi": "ऑनलाइन आवेदन के बाद जिला उद्योग केंद्र की जाँच व साक्षात्कार तथा बैंक समीक्षा होती है। अनिवार्य प्रशिक्षण पूरा कर प्रमाणपत्र व बैंक दस्तावेज दें। ऋण वितरण के बाद बैंक सब्सिडी दावा करता है; तीन वर्ष की सावधि जमा के बाद राशि ऋण में समायोजित होती है।"
    }
  },
  {
    "scheme": "tn-uwwb-higher-education",
    "id": "board-edu-specific-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "SOP 3, higher education documents and notes",
    "checked": "2026-12-28",
    "summary": {
      "en": "Obtain a current-year bonafide certificate showing the registered worker’s ward, course, duration and year, with institution seal. A hostel certificate is needed only for hostellers; student Aadhaar and employment verification also appear in the official checklist. Submit the claim before the academic year ends.",
      "ta": "பதிவு பெற்ற தொழிலாளரின் குழந்தை, பாடப்பிரிவு, கால அளவு, பயிலும் ஆண்டு மற்றும் கல்வி நிறுவன முத்திரையுடன் நடப்பு ஆண்டின் படிப்புச் சான்றைப் பெறவும். விடுதியில் தங்கினால் மட்டும் விடுதிச் சான்று; மாணவர் ஆதார் மற்றும் பணிச் சரிபார்ப்புச் சான்றும் தேவை. கல்வியாண்டு முடிவதற்கு முன் விண்ணப்பிக்கவும்.",
      "hi": "चालू शैक्षणिक वर्ष का बोनाफाइड प्रमाणपत्र लें जिसमें पंजीकृत श्रमिक का बच्चा, पाठ्यक्रम, अवधि, वर्ष और संस्थान की मुहर हो। छात्रावास प्रमाणपत्र केवल छात्रावास में रहने वालों के लिए है; छात्र आधार व रोजगार सत्यापन भी सूचीबद्ध हैं। शैक्षणिक वर्ष समाप्त होने से पहले दावा करें।"
    }
  },
  {
    "scheme": "tn-uwwb-maternity",
    "id": "board-maternity-specific-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "SOP 5, maternity documents",
    "checked": "2026-12-28",
    "summary": {
      "en": "For the pregnancy-stage claim obtain a government hospital certificate from an officer at least of Civil Assistant Surgeon rank during months 7–9. For the post-delivery claim submit the child’s birth certificate within months 2–5; for miscarriage or termination the specified government doctor certificate applies. Employment verification is also required.",
      "ta": "கர்ப்பத்தின் 7–9 மாதத்தில் அரசு மருத்துவமனை உதவி சிவில் சர்ஜன் தரத்துக்கு குறையாத மருத்துவரின் சான்று பெறவும். குழந்தை பிறந்த 2–5 மாதங்களில் பிறப்புச் சான்றுடன் விண்ணப்பிக்கவும்; கருச்சிதைவு அல்லது கருக்கலைப்புக்கு குறிப்பிட்ட அரசு மருத்துவர் சான்று பொருந்தும். பணிச் சரிபார்ப்புச் சான்றும் தேவை.",
      "hi": "गर्भावस्था के 7–9 माह में सरकारी अस्पताल के कम से कम सिविल असिस्टेंट सर्जन स्तर के अधिकारी का प्रमाणपत्र लें। प्रसव के 2–5 महीने बाद जन्म प्रमाणपत्र दें; गर्भपात या गर्भसमापन में निर्दिष्ट सरकारी चिकित्सक प्रमाणपत्र लागू है। रोजगार सत्यापन भी जरूरी है।"
    }
  },
  {
    "scheme": "tn-uwwb-maternity",
    "id": "board-maternity-children",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "SOP 5, notes",
    "checked": "2026-12-28",
    "summary": {
      "en": "Registered female members with two existing children cannot claim this maternity assistance; the doctor’s certificate must identify whether the child is the first or second.",
      "ta": "ஏற்கனவே இரண்டு குழந்தைகள் உள்ள பதிவு பெற்ற பெண் உறுப்பினருக்கு இந்த மகப்பேறு உதவி கிடையாது; மருத்துவர் சான்றில் முதல் அல்லது இரண்டாவது குழந்தை என்பதை குறிப்பிட வேண்டும்.",
      "hi": "पहले से दो बच्चों वाली पंजीकृत महिला सदस्य इस मातृत्व सहायता का दावा नहीं कर सकती; चिकित्सक प्रमाणपत्र में पहला या दूसरा बच्चा स्पष्ट हो।"
    }
  }
];
