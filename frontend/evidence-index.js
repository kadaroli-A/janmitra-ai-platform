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
  },
  {
    "scheme": "tn-bc-ug-free",
    "id": "bc-degree-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "Post-Matric Scholarship comparison, column 2",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC students on three-year degrees at government or government-aided colleges have neither a parental-income ceiling nor a first-graduate requirement for this free education route.",
      "ta": "அரசு அல்லது அரசு உதவி பெறும் கல்லூரிகளில் மூன்றாண்டுப் பட்டப்படிப்பு பயிலும் BC/MBC/DNC மாணவர்களுக்கு இந்த இலவசக் கல்வித் திட்டத்தில் பெற்றோர் வருமான உச்சவரம்போ முதல் பட்டதாரி நிபந்தனையோ இல்லை.",
      "hi": "सरकारी या अनुदानित कॉलेज के तीन वर्षीय डिग्री पाठ्यक्रम में BC/MBC/DNC विद्यार्थियों के लिए इस मार्ग में अभिभावक आय सीमा या प्रथम स्नातक शर्त नहीं है।"
    }
  },
  {
    "scheme": "tn-bc-polytechnic-free",
    "id": "bc-poly-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "Post-Matric Scholarship comparison, column 3",
    "checked": "2026-12-29",
    "summary": {
      "en": "The three-year polytechnic free education route is for government or aided institutions, parental or guardian yearly income at most ₹2.5 lakh, and the first diploma/graduate in the family.",
      "ta": "அரசு அல்லது அரசு உதவி பெறும் மூன்றாண்டுப் பாலிடெக்னிக் படிப்பு; பெற்றோர் அல்லது பாதுகாவலர் ஆண்டு வருமானம் ₹2.5 லட்சம் வரை; குடும்பத்தில் முதல் டிப்ளமோ அல்லது பட்டதாரி என்ற நிபந்தனைகள் பொருந்தும்.",
      "hi": "सरकारी या अनुदानित तीन वर्षीय पॉलिटेक्निक के लिए माता-पिता या अभिभावक की वार्षिक आय अधिकतम ₹2.5 लाख और परिवार में प्रथम डिप्लोमा/स्नातक की शर्त है।"
    }
  },
  {
    "scheme": "tn-bc-professional-free",
    "id": "bc-prof-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "Post-Matric Scholarship comparison, column 4",
    "checked": "2026-12-29",
    "summary": {
      "en": "For a four-year professional undergraduate course, the institution must be government, aided, or a government-quota seat in a self-financing institution. Parent/guardian annual income must be no more than ₹2.5 lakh, with first-graduate status.",
      "ta": "நான்காண்டு தொழில்முறை பட்டப்படிப்புக்கு அரசு, அரசு உதவி பெறும் நிறுவனம் அல்லது சுயநிதி நிறுவனத்தின் அரசு ஒதுக்கீட்டு இடம் தேவை. பெற்றோர்/பாதுகாவலர் ஆண்டு வருமானம் ₹2.5 லட்சத்துக்கு மிகாமல், முதல் பட்டதாரியாக இருக்க வேண்டும்.",
      "hi": "चार वर्षीय पेशेवर स्नातक पाठ्यक्रम में सरकारी, अनुदानित या स्ववित्तपोषित संस्थान की सरकारी कोटा सीट होनी चाहिए। अभिभावक की आय अधिकतम ₹2.5 लाख और प्रथम स्नातक शर्त आवश्यक है।"
    }
  },
  {
    "scheme": "tn-bc-postmatric",
    "id": "bc-postmatric-other",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "Post-Matric Scholarship comparison, column 5",
    "checked": "2026-12-29",
    "summary": {
      "en": "The separate post-matric route concerns other covered courses and non-first graduates, with parent/guardian income not above ₹2.5 lakh and government, aided or government-quota self-financing institution conditions.",
      "ta": "மற்ற பொருந்தும் படிப்புகள் மற்றும் முதல் பட்டதாரி அல்லாதோருக்கு தனி மெட்ரிக் பிந்தைய உதவித்தொகை வழி உள்ளது. பெற்றோர்/பாதுகாவலர் வருமானம் ₹2.5 லட்சம் வரை; அரசு, உதவி பெறும் அல்லது சுயநிதி அரசு ஒதுக்கீட்டு நிபந்தனைகள் பொருந்தும்.",
      "hi": "अन्य पात्र पाठ्यक्रमों और गैर-प्रथम स्नातकों के लिए अलग पोस्ट-मैट्रिक मार्ग है; अभिभावक आय अधिकतम ₹2.5 लाख और सरकारी/अनुदानित/सरकारी कोटा संस्थान की शर्तें लागू हैं।"
    }
  },
  {
    "scheme": "tn-postmatric-adw",
    "id": "adw-pm-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/post-matric-scholarship",
    "section": "Eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Students of the listed Adi Dravidar, Scheduled Tribe or Christian Adi Dravidar categories studying beyond Class 10 in a recognised institution can be considered when yearly parental income is ₹2.5 lakh or lower.",
      "ta": "அங்கீகரிக்கப்பட்ட நிறுவனத்தில் 10ஆம் வகுப்புக்குப் பிறகு படிக்கும் ஆதிதிராவிடர், பழங்குடியினர் அல்லது கிறித்தவ ஆதிதிராவிடர் மாணவர்களின் பெற்றோர் ஆண்டு வருமானம் ₹2.5 லட்சம் வரை இருந்தால் பரிசீலிக்கலாம்.",
      "hi": "मान्यता प्राप्त संस्थान में दसवीं के बाद पढ़ रहे सूचीबद्ध आदि द्रविड़, अनुसूचित जनजाति या ईसाई आदि द्रविड़ विद्यार्थियों के माता-पिता की वार्षिक आय ₹2.5 लाख या कम होनी चाहिए।"
    }
  },
  {
    "scheme": "tn-postmatric-adw",
    "id": "adw-pm-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/post-matric-scholarship",
    "section": "Documents needed",
    "checked": "2026-12-29",
    "summary": {
      "en": "Prepare community and income certificates, last academic year marksheet, admission or bonafide proof, Aadhaar and bank passbook. Provide identifiers only to the authorised college or portal.",
      "ta": "சமூக மற்றும் வருமானச் சான்றுகள், கடந்த ஆண்டு மதிப்பெண் பட்டியல், சேர்க்கை அல்லது படிப்புச் சான்று, ஆதார், வங்கிக் கணக்குப் புத்தகம் தயார் செய்யவும். அடையாள விவரங்களை அதிகாரப்பூர்வ கல்லூரி அல்லது தளத்தில் மட்டுமே அளிக்கவும்.",
      "hi": "समुदाय व आय प्रमाणपत्र, पिछले शैक्षणिक वर्ष की अंकतालिका, प्रवेश या बोनाफाइड प्रमाण, आधार और बैंक पासबुक तैयार रखें। पहचान विवरण केवल अधिकृत कॉलेज या पोर्टल पर दें।"
    }
  },
  {
    "scheme": "tn-postmatric-adw",
    "id": "adw-pm-apply",
    "topics": [
      "apply"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/post-matric-scholarship",
    "section": "How to Apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "Contact the college scholarship cell for UMIS registration and upload the community and income certificates. The institution forwards the case to the district welfare officer; fees go to the institution and the allowance is paid to the student account.",
      "ta": "UMIS பதிவுக்கு கல்லூரி உதவித்தொகைப் பிரிவை அணுகி சமூக, வருமானச் சான்றுகளைப் பதிவேற்றவும். கல்லூரி மாவட்ட நல அலுவலருக்கு அனுப்பும்; கட்டணம் நிறுவனத்திற்கும் படித்தொகை மாணவர் கணக்கிற்கும் செலுத்தப்படும்.",
      "hi": "UMIS पंजीकरण के लिए कॉलेज छात्रवृत्ति प्रकोष्ठ से संपर्क करें और समुदाय व आय प्रमाणपत्र अपलोड करें। संस्थान जिला कल्याण अधिकारी को भेजता है; फीस संस्थान और भत्ता विद्यार्थी खाते में जाता है।"
    }
  },
  {
    "scheme": "tn-adw-welfare-hostels",
    "id": "nallosai-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/hostel-admission",
    "section": "Documents needed",
    "checked": "2026-12-29",
    "summary": {
      "en": "The hostel page lists Aadhaar, community and income certificates, and an EMIS or UMIS number. College students also need the appropriate scholarship registration number under the eligibility conditions.",
      "ta": "விடுதிப் பக்கத்தில் ஆதார், சமூகச் சான்று, வருமானச் சான்று, EMIS அல்லது UMIS எண் கூறப்பட்டுள்ளன. கல்லூரி மாணவர்களுக்கு பொருந்தும் உதவித்தொகைப் பதிவு எண்ணும் தேவை.",
      "hi": "छात्रावास पृष्ठ आधार, समुदाय व आय प्रमाणपत्र और EMIS या UMIS नंबर सूचीबद्ध करता है। कॉलेज छात्रों को संबंधित छात्रवृत्ति पंजीकरण नंबर भी चाहिए।"
    }
  },
  {
    "scheme": "tn-adw-welfare-hostels",
    "id": "nallosai-process",
    "topics": [
      "apply"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/hostel-admission",
    "section": "How to Apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply via Nallosai; district officer scrutiny and district committee selection follow. Current residents renew online each academic year. Applicants unable to apply online may approach the district ADW office, subject to available places.",
      "ta": "நல்லோசையில் விண்ணப்பிக்கவும்; மாவட்ட அலுவலர் சரிபார்த்து மாவட்டக் குழு தேர்வு செய்யும். விடுதி மாணவர்கள் ஒவ்வோர் கல்வியாண்டிலும் இணையத்தில் புதுப்பிக்க வேண்டும். இணையத்தில் முடியாவிட்டால் காலியிடத்துக்கு உட்பட்டு மாவட்ட நல அலுவலகத்தை அணுகலாம்.",
      "hi": "Nallosai से आवेदन करें; जिला अधिकारी जाँच और समिति चयन करती है। वर्तमान निवासी हर शैक्षणिक वर्ष ऑनलाइन नवीनीकरण करें। ऑनलाइन आवेदन न कर पाने वाले रिक्त स्थान के अधीन जिला ADW कार्यालय जा सकते हैं।"
    }
  },
  {
    "scheme": "tn-adw-overseas-scholarship",
    "id": "adw-overseas-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/annal-ambedkar-overseas-higher-education-scholarship-scheme",
    "section": "Documents needed",
    "checked": "2026-12-29",
    "summary": {
      "en": "Prepare community and income certificates, overseas university offer/admission letter, school and degree certificates with marksheets, passport and Aadhaar. The Tamil list additionally mentions bank passbook; confirm the current notice.",
      "ta": "சமூக, வருமானச் சான்றுகள், வெளிநாட்டுப் பல்கலைக்கழகச் சேர்க்கைக் கடிதம், பள்ளி மற்றும் பட்டச் சான்றுகள், மதிப்பெண் பட்டியல், கடவுச்சீட்டு, ஆதார் தயார் செய்யவும். தமிழ் பட்டியலில் வங்கிப் புத்தகமும் உள்ளது; நடப்பு அறிவிப்பை உறுதி செய்யவும்.",
      "hi": "समुदाय व आय प्रमाणपत्र, विदेशी विश्वविद्यालय प्रवेश पत्र, स्कूल व डिग्री प्रमाणपत्र/अंकतालिकाएँ, पासपोर्ट और आधार तैयार रखें। तमिल सूची में बैंक पासबुक भी है; नवीन सूचना जाँचें।"
    }
  },
  {
    "scheme": "tn-adw-overseas-scholarship",
    "id": "adw-overseas-eligibility",
    "topics": [
      "eligibility",
      "benefit",
      "income"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/annal-ambedkar-overseas-higher-education-scholarship-scheme",
    "section": "Eligibility and note",
    "checked": "2026-12-29",
    "summary": {
      "en": "The department describes overseas master’s or PhD admission at a QS top-1000 institution for the stated communities. Its listed annual aid ceilings are ₹36 lakh for income up to ₹8 lakh and ₹24 lakh for income from ₹8–12 lakh. Confirm boundaries and the current government order.",
      "ta": "குறிப்பிட்ட சமூகத்தினர் QS முதல் 1000 நிறுவனங்களில் வெளிநாட்டு முதுநிலை அல்லது முனைவர் படிப்பில் சேர்ந்திருக்க வேண்டும். ₹8 லட்சம் வரை வருமானத்துக்கு ஆண்டுக்கு ₹36 லட்சம் வரை; ₹8–12 லட்சம் வருமானத்துக்கு ₹24 லட்சம் வரை என்று துறை குறிப்பிடுகிறது. எல்லை மற்றும் நடப்பு அரசாணையை உறுதி செய்யவும்.",
      "hi": "सूचीबद्ध समुदायों के छात्रों का QS शीर्ष 1000 संस्थान में विदेश में मास्टर या पीएचडी प्रवेश होना चाहिए। विभाग ₹8 लाख तक आय पर वार्षिक सहायता सीमा ₹36 लाख और ₹8–12 लाख आय पर ₹24 लाख बताता है; सीमाएँ व नवीन शासनादेश जाँचें।"
    }
  },
  {
    "scheme": "tn-ignoaps",
    "id": "tn-ignoaps-esevai-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 83 (page last updated 10 Apr 2023; recheck service before applying)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Applicant photograph; Aadhaar card (official service only); Aadhaar consent form; Smart/ration card or other address proof; Applicant self-declaration; Identity proof (listed alternatives: voter ID, passport, PAN, driving licence); Bank passbook.",
      "ta": "விண்ணப்பதாரர் புகைப்படம்; ஆதார் அட்டை (அரசு சேவையில் மட்டும்); ஆதார் ஒப்புதல் படிவம்; ஸ்மார்ட்/குடும்ப அட்டை அல்லது முகவரிச் சான்று; விண்ணப்பதாரர் சுய உறுதிமொழி; அடையாளச் சான்று (வாக்காளர் அட்டை, கடவுச்சீட்டு, PAN, ஓட்டுநர் உரிமம் ஆகிய மாற்றுகள்); வங்கிக் கணக்குப் புத்தகம்.",
      "hi": "आवेदक का फोटो; आधार कार्ड (केवल सरकारी सेवा); आधार सहमति पत्र; स्मार्ट/राशन कार्ड या पता प्रमाण; आवेदक स्व-घोषणा; पहचान प्रमाण (मतदाता ID, पासपोर्ट, PAN या ड्राइविंग लाइसेंस); बैंक पासबुक。"
    }
  },
  {
    "scheme": "tn-destitute-widow-pension",
    "id": "tn-destitute-widow-pension-esevai-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 84 (page last updated 10 Apr 2023; recheck service before applying)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Applicant photograph; Aadhaar card (official service only); Aadhaar consent form; Smart/ration card or other address proof; Applicant self-declaration; Identity proof (listed alternatives: voter ID, passport, PAN, driving licence); Bank passbook; Husband’s death certificate; Widow certificate.",
      "ta": "விண்ணப்பதாரர் புகைப்படம்; ஆதார் அட்டை (அரசு சேவையில் மட்டும்); ஆதார் ஒப்புதல் படிவம்; ஸ்மார்ட்/குடும்ப அட்டை அல்லது முகவரிச் சான்று; விண்ணப்பதாரர் சுய உறுதிமொழி; அடையாளச் சான்று (வாக்காளர் அட்டை, கடவுச்சீட்டு, PAN, ஓட்டுநர் உரிமம் ஆகிய மாற்றுகள்); வங்கிக் கணக்குப் புத்தகம்; கணவரின் இறப்புச் சான்று; விதவைச் சான்று.",
      "hi": "आवेदक का फोटो; आधार कार्ड (केवल सरकारी सेवा); आधार सहमति पत्र; स्मार्ट/राशन कार्ड या पता प्रमाण; आवेदक स्व-घोषणा; पहचान प्रमाण (मतदाता ID, पासपोर्ट, PAN या ड्राइविंग लाइसेंस); बैंक पासबुक; पति का मृत्यु प्रमाणपत्र; विधवा प्रमाणपत्र。"
    }
  },
  {
    "scheme": "tn-deserted-women-pension",
    "id": "tn-deserted-women-pension-esevai-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 85 (page last updated 10 Apr 2023; recheck service before applying)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Applicant photograph; Aadhaar card (official service only); Aadhaar consent form; Smart/ration card or other address proof; Applicant self-declaration; Identity proof (listed alternatives: voter ID, passport, PAN, driving licence); Bank passbook; Court order copy.",
      "ta": "விண்ணப்பதாரர் புகைப்படம்; ஆதார் அட்டை (அரசு சேவையில் மட்டும்); ஆதார் ஒப்புதல் படிவம்; ஸ்மார்ட்/குடும்ப அட்டை அல்லது முகவரிச் சான்று; விண்ணப்பதாரர் சுய உறுதிமொழி; அடையாளச் சான்று (வாக்காளர் அட்டை, கடவுச்சீட்டு, PAN, ஓட்டுநர் உரிமம் ஆகிய மாற்றுகள்); வங்கிக் கணக்குப் புத்தகம்; நீதிமன்ற உத்தரவு நகல்.",
      "hi": "आवेदक का फोटो; आधार कार्ड (केवल सरकारी सेवा); आधार सहमति पत्र; स्मार्ट/राशन कार्ड या पता प्रमाण; आवेदक स्व-घोषणा; पहचान प्रमाण (मतदाता ID, पासपोर्ट, PAN या ड्राइविंग लाइसेंस); बैंक पासबुक; न्यायालय आदेश की प्रति。"
    }
  },
  {
    "scheme": "tn-unmarried-women-pension",
    "id": "tn-unmarried-women-pension-esevai-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 86 (page last updated 10 Apr 2023; recheck service before applying)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Applicant photograph; Aadhaar card (official service only); Aadhaar consent form; Smart/ration card or other address proof; Applicant self-declaration; Identity proof (listed alternatives: voter ID, passport, PAN, driving licence); Bank passbook.",
      "ta": "விண்ணப்பதாரர் புகைப்படம்; ஆதார் அட்டை (அரசு சேவையில் மட்டும்); ஆதார் ஒப்புதல் படிவம்; ஸ்மார்ட்/குடும்ப அட்டை அல்லது முகவரிச் சான்று; விண்ணப்பதாரர் சுய உறுதிமொழி; அடையாளச் சான்று (வாக்காளர் அட்டை, கடவுச்சீட்டு, PAN, ஓட்டுநர் உரிமம் ஆகிய மாற்றுகள்); வங்கிக் கணக்குப் புத்தகம்.",
      "hi": "आवेदक का फोटो; आधार कार्ड (केवल सरकारी सेवा); आधार सहमति पत्र; स्मार्ट/राशन कार्ड या पता प्रमाण; आवेदक स्व-घोषणा; पहचान प्रमाण (मतदाता ID, पासपोर्ट, PAN या ड्राइविंग लाइसेंस); बैंक पासबुक。"
    }
  },
  {
    "scheme": "tn-disability-pension",
    "id": "tn-disability-pension-esevai-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 88 (page last updated 10 Apr 2023; recheck service before applying)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Applicant photograph; Aadhaar card (official service only); Aadhaar consent form; Smart/ration card or other address proof; Applicant self-declaration; Other identity proof such as voter ID, passport, PAN or driving licence (the source marks this optional); Bank passbook; National disability identity card.",
      "ta": "விண்ணப்பதாரர் புகைப்படம்; ஆதார் அட்டை (அரசு சேவையில் மட்டும்); ஆதார் ஒப்புதல் படிவம்; ஸ்மார்ட்/குடும்ப அட்டை அல்லது முகவரிச் சான்று; விண்ணப்பதாரர் சுய உறுதிமொழி; வாக்காளர் அட்டை, கடவுச்சீட்டு, PAN அல்லது ஓட்டுநர் உரிமம் போன்ற கூடுதல் அடையாளச் சான்று (விருப்பம் என ஆதாரம் குறிப்பிடுகிறது); வங்கிக் கணக்குப் புத்தகம்; தேசிய மாற்றுத்திறனாளர் அடையாள அட்டை.",
      "hi": "आवेदक का फोटो; आधार कार्ड (केवल सरकारी सेवा); आधार सहमति पत्र; स्मार्ट/राशन कार्ड या पता प्रमाण; आवेदक स्व-घोषणा; मतदाता ID, पासपोर्ट, PAN या ड्राइविंग लाइसेंस जैसा अन्य पहचान प्रमाण (स्रोत में वैकल्पिक); बैंक पासबुक; राष्ट्रीय दिव्यांग पहचान पत्र。"
    }
  },
  {
    "scheme": "tn-fisher-savings",
    "id": "tn-fisher-savings-esevai-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 1 (page last updated 10 Apr 2023; recheck service before applying)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar card; Recent applicant photo; Smart ration card number (official service only); Bank passbook first page; Fishermen cooperative society passbook with photo; Voter card; Biometric identity card; Separate address proof only if residence differs from Aadhaar address.",
      "ta": "ஆதார் அட்டை; சமீபத்திய விண்ணப்பதாரர் புகைப்படம்; ஸ்மார்ட் குடும்ப அட்டை எண் (அரசு சேவையில் மட்டும்); வங்கிக் கணக்குப் புத்தக முதல் பக்கம்; புகைப்படத்துடன் மீனவர் கூட்டுறவுச் சங்கக் கணக்குப் புத்தகம்; வாக்காளர் அட்டை; உயிரளவியல் அடையாள அட்டை; ஆதார் முகவரியிலிருந்து வசிப்பிடம் மாறினால் மட்டும் தனி முகவரிச் சான்று.",
      "hi": "आधार कार्ड; हाल का आवेदक फोटो; स्मार्ट राशन कार्ड नंबर (केवल सरकारी सेवा); बैंक पासबुक का पहला पृष्ठ; फोटो सहित मछुआरा सहकारी समिति पासबुक; मतदाता कार्ड; बायोमेट्रिक पहचान पत्र; आधार से निवास पता अलग होने पर ही अलग पता प्रमाण。"
    }
  },
  {
    "scheme": "tn-fisherwomen-savings",
    "id": "tn-fisherwomen-savings-esevai-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 2 (page last updated 10 Apr 2023; recheck service before applying)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar card; Recent applicant photo; Smart ration card number (official service only); Bank passbook first page; Fishermen cooperative society passbook with photo; Voter card; Biometric identity card; Separate address proof only if residence differs from Aadhaar address.",
      "ta": "ஆதார் அட்டை; சமீபத்திய விண்ணப்பதாரர் புகைப்படம்; ஸ்மார்ட் குடும்ப அட்டை எண் (அரசு சேவையில் மட்டும்); வங்கிக் கணக்குப் புத்தக முதல் பக்கம்; புகைப்படத்துடன் மீனவர் கூட்டுறவுச் சங்கக் கணக்குப் புத்தகம்; வாக்காளர் அட்டை; உயிரளவியல் அடையாள அட்டை; ஆதார் முகவரியிலிருந்து வசிப்பிடம் மாறினால் மட்டும் தனி முகவரிச் சான்று.",
      "hi": "आधार कार्ड; हाल का आवेदक फोटो; स्मार्ट राशन कार्ड नंबर (केवल सरकारी सेवा); बैंक पासबुक का पहला पृष्ठ; फोटो सहित मछुआरा सहकारी समिति पासबुक; मतदाता कार्ड; बायोमेट्रिक पहचान पत्र; आधार से निवास पता अलग होने पर ही अलग पता प्रमाण。"
    }
  },
  {
    "scheme": "tn-fishing-ban-relief",
    "id": "tn-fishing-ban-relief-esevai-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 3 (page last updated 10 Apr 2023; recheck service before applying)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar card; Recent applicant photo; Smart ration card number (official service only); Bank passbook first page; Fishermen cooperative society passbook with photo; Voter card; Biometric identity card; Separate address proof only if residence differs from Aadhaar address.",
      "ta": "ஆதார் அட்டை; சமீபத்திய விண்ணப்பதாரர் புகைப்படம்; ஸ்மார்ட் குடும்ப அட்டை எண் (அரசு சேவையில் மட்டும்); வங்கிக் கணக்குப் புத்தக முதல் பக்கம்; புகைப்படத்துடன் மீனவர் கூட்டுறவுச் சங்கக் கணக்குப் புத்தகம்; வாக்காளர் அட்டை; உயிரளவியல் அடையாள அட்டை; ஆதார் முகவரியிலிருந்து வசிப்பிடம் மாறினால் மட்டும் தனி முகவரிச் சான்று.",
      "hi": "आधार कार्ड; हाल का आवेदक फोटो; स्मार्ट राशन कार्ड नंबर (केवल सरकारी सेवा); बैंक पासबुक का पहला पृष्ठ; फोटो सहित मछुआरा सहकारी समिति पासबुक; मतदाता कार्ड; बायोमेट्रिक पहचान पत्र; आधार से निवास पता अलग होने पर ही अलग पता प्रमाण。"
    }
  },
  {
    "scheme": "tn-fishing-lean-relief",
    "id": "tn-fishing-lean-relief-esevai-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 4 (page last updated 10 Apr 2023; recheck service before applying)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar card; Recent applicant photo; Smart ration card number (official service only); Bank passbook first page; Fishermen cooperative society passbook with photo; Voter card; Biometric identity card; Separate address proof only if residence differs from Aadhaar address.",
      "ta": "ஆதார் அட்டை; சமீபத்திய விண்ணப்பதாரர் புகைப்படம்; ஸ்மார்ட் குடும்ப அட்டை எண் (அரசு சேவையில் மட்டும்); வங்கிக் கணக்குப் புத்தக முதல் பக்கம்; புகைப்படத்துடன் மீனவர் கூட்டுறவுச் சங்கக் கணக்குப் புத்தகம்; வாக்காளர் அட்டை; உயிரளவியல் அடையாள அட்டை; ஆதார் முகவரியிலிருந்து வசிப்பிடம் மாறினால் மட்டும் தனி முகவரிச் சான்று.",
      "hi": "आधार कार्ड; हाल का आवेदक फोटो; स्मार्ट राशन कार्ड नंबर (केवल सरकारी सेवा); बैंक पासबुक का पहला पृष्ठ; फोटो सहित मछुआरा सहकारी समिति पासबुक; मतदाता कार्ड; बायोमेट्रिक पहचान पत्र; आधार से निवास पता अलग होने पर ही अलग पता प्रमाण。"
    }
  },
  {
    "scheme": "tn-handloom-savings-security",
    "id": "tn-handloom-savings-security-rules",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://tnhandlooms.tn.gov.in/english/schemeshandloom",
    "section": "TN Co-operative Handloom Weavers Savings and Security (department updated amounts/results through 2023–24)",
    "checked": "2026-12-29",
    "summary": {
      "en": "For enrolled handloom cooperative members: 8 paise per rupee of wages from the weaver and matching state contribution, 6.5% interest as listed. The department records the subscription term reduced to 20 years in 2023; confirm current rates.",
      "ta": "கூட்டுறவு கைத்தறி உறுப்பினரின் ஊதிய ரூபாய்க்கு 8 பைசா பங்கு மற்றும் அதே அளவு அரசு பங்கு, பட்டியலில் 6.5% வட்டி. 2023 இல் சந்தா காலம் 20 ஆண்டாக குறைக்கப்பட்டது; நடப்பு விகிதம் உறுதி செய்யவும்.",
      "hi": "सहकारी हथकरघा सदस्य के हर रुपये के वेतन पर 8 पैसे योगदान और राज्य का समान योगदान, सूची में 6.5% ब्याज। 2023 में अवधि 20 वर्ष की गई; वर्तमान दर जाँचें."
    }
  },
  {
    "scheme": "tn-handloom-savings-security",
    "id": "tn-handloom-savings-security-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 33; page last updated 10 Apr 2023",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar card (official service only); Applicant photograph; Bank passbook first page; Society membership ID; Ration card; Voter ID; Other supporting document if requested by the operator.",
      "ta": "ஆதார் அட்டை (அரசு சேவையில் மட்டும்); விண்ணப்பதாரர் புகைப்படம்; வங்கிப் புத்தக முதல் பக்கம்; கூட்டுறவுச் சங்க உறுப்பினர் அட்டை; குடும்ப அட்டை; வாக்காளர் அட்டை; அலுவலர் கோரும் பிற ஆதார ஆவணம்.",
      "hi": "आधार कार्ड (केवल सरकारी सेवा); आवेदक फोटो; बैंक पासबुक का पहला पृष्ठ; सहकारी समिति सदस्य पहचान पत्र; राशन कार्ड; मतदाता पहचान पत्र; ऑपरेटर द्वारा मांगा अन्य दस्तावेज़."
    }
  },
  {
    "scheme": "tn-handloom-old-age-pension",
    "id": "tn-handloom-old-age-pension-rules",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://tnhandlooms.tn.gov.in/english/schemeshandloom",
    "section": "TN Co-operative Handloom Weavers Old-Age Pension (department updated amounts/results through 2023–24)",
    "checked": "2026-12-29",
    "summary": {
      "en": "At age 60, enrolled Savings and Security Scheme members may receive old-age pension. The department reports an increase to ₹1,200 monthly from 1 August 2023; confirm current rate and claim conditions.",
      "ta": "சேமிப்பு பாதுகாப்புத் திட்டத்தில் பதிவு பெற்ற உறுப்பினர்கள் 60 வயதில் முதியோர் ஓய்வூதியம் பெறலாம். 1 ஆகஸ்ட் 2023 முதல் மாதம் ₹1,200 என துறை குறிப்பிடுகிறது; நடப்பு விதி உறுதி செய்யவும்.",
      "hi": "बचत एवं सुरक्षा योजना में पंजीकृत सदस्य 60 वर्ष पर वृद्धावस्था पेंशन पा सकते हैं। विभाग ने 1 अगस्त 2023 से ₹1,200 मासिक बताया है; वर्तमान दर और दावा शर्तें जाँचें."
    }
  },
  {
    "scheme": "tn-handloom-old-age-pension",
    "id": "tn-handloom-old-age-pension-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 34; page last updated 10 Apr 2023",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar card (official service only); Applicant photograph; Bank passbook first page; Member passbook and any additional documents specified by the operator; Society membership ID; Old-age pension scheme member admission order copy; Ration card; Voter ID.",
      "ta": "ஆதார் அட்டை (அரசு சேவையில் மட்டும்); விண்ணப்பதாரர் புகைப்படம்; வங்கிப் புத்தக முதல் பக்கம்; உறுப்பினர் கணக்குப் புத்தகம் மற்றும் அலுவலர் குறிப்பிடும் பிற ஆவணங்கள்; கூட்டுறவுச் சங்க உறுப்பினர் அட்டை; முதியோர் ஓய்வூதியத் திட்ட உறுப்பினர் சேர்க்கை ஆணை நகல்; குடும்ப அட்டை; வாக்காளர் அட்டை.",
      "hi": "आधार कार्ड (केवल सरकारी सेवा); आवेदक फोटो; बैंक पासबुक का पहला पृष्ठ; सदस्य पासबुक तथा ऑपरेटर द्वारा बताए अन्य दस्तावेज़; सहकारी समिति सदस्य पहचान पत्र; वृद्धावस्था पेंशन सदस्य प्रवेश आदेश प्रति; राशन कार्ड; मतदाता पहचान पत्र."
    }
  },
  {
    "scheme": "tn-handloom-family-pension",
    "id": "tn-handloom-family-pension-rules",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://tnhandlooms.tn.gov.in/english/schemeshandloom",
    "section": "TN Co-operative Handloom Weavers Family Pension (department updated amounts/results through 2023–24)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Nominee of a qualifying enrolled weaver who died before age 60. Pension period is ten years or until the weaver would have reached 60, whichever is more beneficial; the department lists ₹1,200 monthly from August 2023. Confirm current terms.",
      "ta": "60 வயதுக்கு முன் இறந்த தகுதியான பதிவு பெற்ற நெசவாளரின் நியமனதாரருக்கு, பத்து ஆண்டுகள் அல்லது நெசவாளர் 60 வயதை எய்தியிருக்கும் காலம் இவற்றில் அதிகப் பயன் தரும் காலம்; 2023 ஆகஸ்ட் முதல் ₹1,200 மாத ஓய்வூதியம் என துறை கூறுகிறது. நடப்பு விதிகளை உறுதி செய்யவும்.",
      "hi": "60 वर्ष से पहले दिवंगत पात्र पंजीकृत बुनकर के नामित व्यक्ति को दस वर्ष या बुनकर के 60 वर्ष का होने तक, जो अधिक लाभकारी हो; विभाग में अगस्त 2023 से ₹1,200 मासिक सूचीबद्ध। वर्तमान शर्तें जाँचें."
    }
  },
  {
    "scheme": "tn-handloom-family-pension",
    "id": "tn-handloom-family-pension-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 35; page last updated 10 Apr 2023",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar card (official service only); Applicant photograph; Bank passbook first page; Death certificate of weaver; Legal heir certificate; Member passbook and any additional documents specified by the operator; Society membership ID; Ration card; Voter ID; Family pension scheme member admission order copy; Nominee death certificate if applicable; confirm why required.",
      "ta": "ஆதார் அட்டை (அரசு சேவையில் மட்டும்); விண்ணப்பதாரர் புகைப்படம்; வங்கிப் புத்தக முதல் பக்கம்; நெசவாளரின் இறப்புச் சான்று; வாரிசுச் சான்று; உறுப்பினர் கணக்குப் புத்தகம் மற்றும் அலுவலர் குறிப்பிடும் பிற ஆவணங்கள்; கூட்டுறவுச் சங்க உறுப்பினர் அட்டை; குடும்ப அட்டை; வாக்காளர் அட்டை; குடும்ப ஓய்வூதியத் திட்ட சேர்க்கை ஆணை நகல்; நியமனதாரர் இறப்புச் சான்று பொருந்தினால்; தேவையை உறுதி செய்யவும்.",
      "hi": "आधार कार्ड (केवल सरकारी सेवा); आवेदक फोटो; बैंक पासबुक का पहला पृष्ठ; बुनकर का मृत्यु प्रमाणपत्र; कानूनी उत्तराधिकारी प्रमाणपत्र; सदस्य पासबुक तथा ऑपरेटर द्वारा बताए अन्य दस्तावेज़; सहकारी समिति सदस्य पहचान पत्र; राशन कार्ड; मतदाता पहचान पत्र; परिवार पेंशन सदस्य प्रवेश आदेश प्रति; नामित व्यक्ति का मृत्यु प्रमाण यदि लागू; आवश्यकता की पुष्टि करें."
    }
  },
  {
    "scheme": "tn-mgr-handloom-scholarship",
    "id": "tn-mgr-handloom-scholarship-rules",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://tnhandlooms.tn.gov.in/english/schemeshandloom",
    "section": "Dr MGR Handloom Weavers Welfare Trust Scholarship (department updated amounts/results through 2023–24)",
    "checked": "2026-12-29",
    "summary": {
      "en": "The department describes support for wards of weavers pursuing higher studies, including merit selection in Classes 10 and 12. Listed annual assistance ranges from ₹1,000 to ₹7,500 by discipline and marks; verify the current selection and window.",
      "ta": "நெசவாளர்களின் குழந்தைகள் உயர்கல்வி படிக்க, 10 மற்றும் 12ஆம் வகுப்பு தரவரிசை உள்ளிட்ட தேர்வின் அடிப்படையில் உதவி. படிப்பு மற்றும் மதிப்பெண்ணின் அடிப்படையில் ஆண்டுக்கு ₹1,000 முதல் ₹7,500 வரை என துறை குறிப்பிடுகிறது; நடப்பு தேர்வு, காலத்தை உறுதி செய்யவும்.",
      "hi": "बुनकरों के उच्च शिक्षा वाले बच्चों को दसवीं/बारहवीं की मेरिट सहित चयन पर सहायता। पाठ्यक्रम और अंकों के अनुसार वार्षिक ₹1,000–₹7,500 सूचीबद्ध; वर्तमान चयन और अवधि जाँचें."
    }
  },
  {
    "scheme": "tn-mgr-handloom-scholarship",
    "id": "tn-mgr-handloom-scholarship-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service list row 32; page last updated 10 Apr 2023",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar card (official service only); Applicant photograph; Bank passbook first page; Bonafide certificate; Marksheet; Member ID and other specified documents.",
      "ta": "ஆதார் அட்டை (அரசு சேவையில் மட்டும்); விண்ணப்பதாரர் புகைப்படம்; வங்கிப் புத்தக முதல் பக்கம்; படிப்புச் சான்று; மதிப்பெண் பட்டியல்; உறுப்பினர் அட்டை மற்றும் குறிப்பிட்ட பிற ஆவணங்கள்.",
      "hi": "आधार कार्ड (केवल सरकारी सेवा); आवेदक फोटो; बैंक पासबुक का पहला पृष्ठ; बोनाफाइड प्रमाणपत्र; अंकतालिका; सदस्य ID और निर्दिष्ट अन्य दस्तावेज़."
    }
  },
  {
    "scheme": "pm-vishwakarma",
    "id": "pm-vishwakarma-benefit-rules",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://ncs.gov.in/pmVishwakarmaScheme",
    "section": "Benefits and eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Training, eligible toolkit e-voucher up to ₹15,000, ₹500/day training stipend and concessional loans in ₹1 lakh and ₹2 lakh tranches for eligible traditional artisans. Official program runs FY2023–24 to 2027–28; verify fresh registration availability.",
      "ta": "தகுதியான பாரம்பரிய கைவினைஞர்களுக்கு பயிற்சி, ₹15,000 வரை கருவி மின்னணு வவுச்சர், பயிற்சி நாளுக்கு ₹500, ₹1 லட்சம் மற்றும் ₹2 லட்சம் கடன் தவணைகள். 2023–24 முதல் 2027–28 வரை திட்டம்; புதிய பதிவு நிலையை உறுதி செய்யவும்.",
      "hi": "पात्र पारंपरिक कारीगरों के लिए प्रशिक्षण, ₹15,000 तक टूलकिट ई-वाउचर, प्रशिक्षण पर ₹500 प्रतिदिन और ₹1 लाख व ₹2 लाख ऋण किस्तें। योजना FY2023–24 से 2027–28 तक; नए पंजीकरण की उपलब्धता जाँचें।"
    }
  },
  {
    "scheme": "pm-vishwakarma",
    "id": "pm-vishwakarma-documents",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://ncs.gov.in/pmVishwakarmaScheme",
    "section": "Documents to keep ready (National Career Service)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar card or number — official CSC only; Active mobile number; Bank account details and IFSC or passbook; Ration card; if unavailable, family Aadhaar details as required by official guidance; Additional loan-stage KYC only if the portal or lender requests it; do not upload documents to JanMitra",
      "ta": "ஆதார் அட்டை/எண் — அரசு CSC-ல் மட்டும்; செயலில் உள்ள கைபேசி எண்; வங்கிக் கணக்கு விவரம் மற்றும் IFSC அல்லது கணக்குப் புத்தகம்; குடும்ப அட்டை; இல்லையெனில் அரசின் வழிகாட்டிப்படி குடும்ப உறுப்பினர்களின் ஆதார் விவரம்; கடன் கட்டத்தில் தளம் அல்லது வங்கி கேட்டால் கூடுதல் KYC; JanMitra-வில் பதிவேற்ற வேண்டாம்",
      "hi": "आधार कार्ड/नंबर — केवल सरकारी CSC; सक्रिय मोबाइल नंबर; बैंक खाता विवरण और IFSC या पासबुक; राशन कार्ड; न होने पर सरकारी निर्देश के अनुसार परिवार के आधार विवरण; ऋण चरण में पोर्टल या बैंक मांगे तभी अतिरिक्त KYC; JanMitra पर अपलोड न करें"
    }
  },
  {
    "scheme": "pm-employment-generation",
    "id": "pm-employment-generation-benefit-rules",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://ncs.gov.in/pmEmploymentGeneration",
    "section": "Benefits and eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Bank-linked subsidy for qualifying new non-farm microenterprises, not upfront free cash. No income ceiling. Above ₹10 lakh manufacturing or ₹5 lakh service/business, at least Class VIII is required. Verify activity, bank and current allocation.",
      "ta": "தகுதியான புதிய விவசாயமல்லாத சிறுதொழிலுக்கு வங்கி சார்ந்த மானியம்; முன்கூட்டிய இலவசப் பணம் அல்ல. வருமான வரம்பில்லை. உற்பத்தி ₹10 லட்சத்துக்கு மேல் அல்லது சேவை/வணிகம் ₹5 லட்சத்துக்கு மேல் குறைந்தபட்சம் 8ஆம் வகுப்பு தேவை. தொழில், வங்கி, நடப்பு ஒதுக்கீட்டை உறுதி செய்யவும்.",
      "hi": "पात्र नए गैर-कृषि सूक्ष्म उद्यम को बैंक-सम्बद्ध सब्सिडी, अग्रिम मुफ्त नकद नहीं। आय सीमा नहीं। विनिर्माण ₹10 लाख या सेवा/व्यापार ₹5 लाख से ऊपर कम से कम आठवीं पास। गतिविधि, बैंक और आवंटन जाँचें।"
    }
  },
  {
    "scheme": "pm-employment-generation",
    "id": "pm-employment-generation-documents",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://ncs.gov.in/pmEmploymentGeneration",
    "section": "Documents to keep ready (National Career Service)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Passport-size photo, Aadhaar and PAN; Mobile, email and address proof; Detailed Project Report and proposed financing-bank details; Shed or rental/lease documents and machinery quotations/licences where applicable; Class VIII education proof when project exceeds the prescribed threshold; Applicable special-category or rural-area proof only if claiming that benefit; EDP certificate, if already completed; Udyam registration before physical verification and subsidy adjustment",
      "ta": "பாஸ்போர்ட் புகைப்படம், ஆதார், PAN; கைபேசி, மின்னஞ்சல், முகவரிச் சான்று; விரிவான திட்ட அறிக்கை மற்றும் திட்ட வங்கி விவரம்; பொருந்தும் பணிமனை/வாடகை ஆவணங்கள், இயந்திர விலைப்புள்ளி/உரிமம்; திட்ட மதிப்பு வரம்பை மீறினால் 8ஆம் வகுப்புச் சான்று; சிறப்புப் பிரிவு அல்லது ஊரக மானியம் கோரும்போது பொருந்தும் சான்று; EDP முடிந்திருந்தால் சான்று; நேரடி சரிபார்ப்பு மற்றும் மானிய சரிசெய்தலுக்கு முன் Udyam பதிவு",
      "hi": "पासपोर्ट फोटो, आधार और PAN; मोबाइल, ईमेल और पता प्रमाण; विस्तृत परियोजना रिपोर्ट व प्रस्तावित बैंक विवरण; लागू शेड/किराया दस्तावेज़ व मशीनरी कोटेशन/लाइसेंस; निर्धारित परियोजना सीमा से अधिक पर आठवीं का प्रमाण; विशेष श्रेणी या ग्रामीण लाभ लेने पर लागू प्रमाण; EDP पूरा हो तो प्रमाणपत्र; भौतिक सत्यापन व सब्सिडी समायोजन से पहले Udyam पंजीकरण"
    }
  },
  {
    "scheme": "national-apprenticeship-naps2",
    "id": "national-apprenticeship-naps2-benefit-rules",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://ncs.gov.in/naps2",
    "section": "Benefits and eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Workplace apprenticeship; minimum age 14 (18 for hazardous trades), qualification and vacancy vary. Government share is 25% of eligible stipend up to ₹1,500/month, not an extra guarantee. Actual employer stipend and selection depend on contract.",
      "ta": "பணியிட தொழிற்பயிற்சி; குறைந்தபட்ச வயது 14 (ஆபத்தான தொழிலுக்கு 18), கல்வித் தகுதி மற்றும் காலியிடம் மாறும். தகுதியான உதவித்தொகையின் 25%, மாதம் ₹1,500 வரை அரசு பங்கு; கூடுதல் தொகைக்கு உத்தரவாதம் இல்லை. ஒப்பந்தம் சார்ந்தது.",
      "hi": "कार्यस्थल अप्रेंटिसशिप; न्यूनतम आयु 14 (खतरनाक ट्रेड 18), योग्यता व रिक्ति अलग। पात्र स्टाइपेंड का 25%, अधिकतम ₹1,500 मासिक सरकारी हिस्सा, अतिरिक्त गारंटी नहीं। वास्तविक चयन और भुगतान अनुबंध पर निर्भर।"
    }
  },
  {
    "scheme": "national-apprenticeship-naps2",
    "id": "national-apprenticeship-naps2-documents",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://ncs.gov.in/naps2",
    "section": "Documents to keep ready (National Career Service)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar or accepted ID and linked mobile; Aadhaar-seeded DBT bank details and passbook/cancelled cheque; Photo and birth-date proof; Applicable school, ITI, vocational, diploma or degree certificates and marksheets; Category, disability, residence or fitness proof only where vacancy requires",
      "ta": "ஆதார் அல்லது ஏற்ற அடையாளம், இணைக்கப்பட்ட கைபேசி; DBT ஆதார் இணைந்த வங்கி விவரம், புத்தகம்/ரத்து காசோலை; புகைப்படம், பிறந்த தேதி சான்று; பொருந்தும் பள்ளி, ITI, தொழிற்பயிற்சி, பட்டயம் அல்லது பட்டச் சான்றுகள்/மதிப்பெண்கள்; காலியிட நிபந்தனை இருந்தால் சமூக, மாற்றுத்திறன், இருப்பிடம், உடற்தகுதிச் சான்று",
      "hi": "आधार या स्वीकार्य ID और लिंक मोबाइल; आधार-सीडेड DBT बैंक विवरण, पासबुक/रद्द चेक; फोटो और जन्मतिथि प्रमाण; लागू स्कूल, ITI, व्यावसायिक, डिप्लोमा या डिग्री प्रमाणपत्र व अंकतालिकाएँ; श्रेणी, दिव्यांगता, निवास या फिटनेस प्रमाण केवल रिक्ति की शर्त होने पर"
    }
  },
  {
    "scheme": "pmjjby",
    "id": "pmjjby-specific-registration-documents",
    "topics": [
      "documents"
    ],
    "url": "https://jansuraksha.gov.in/Files/PMJJBY/English/applicationform.pdf",
    "section": "PMJJBY consent-cum-declaration, pages 1–2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Bank/post-office savings account details and IFSC; One accepted identity/KYC document such as Aadhaar, voter ID, driving licence, PAN or passport; Nominee details; guardian/appointee details if nominee is a minor; PMJJBY life insurance enrolment and signed consent for annual premium auto-debit; declaration of no duplicate enrolment; Confirm date of birth with bank, and obtain acknowledgement certificate; no non-accident death cover in the first 30 days of fresh/rejoining coverage",
      "ta": "வங்கி/அஞ்சலக சேமிப்புக் கணக்கு விவரம் மற்றும் IFSC; ஆதார், வாக்காளர் அட்டை, ஓட்டுநர் உரிமம், PAN அல்லது கடவுச்சீட்டு போன்ற ஏற்ற அடையாளச் சான்று ஒன்று; நியமனதாரர் விவரங்கள்; சிறுவர் எனில் பாதுகாவலர் விவரம்; PMJJBY ஆயுள் காப்பீடு பதிவு, ஆண்டு கட்டணம் தானாகப் பிடிக்க கையொப்ப ஒப்புதல்; இரட்டைப் பதிவு இல்லை என்ற உறுதி; வங்கியிடம் பிறந்த தேதியை உறுதி செய்து ஏற்புச் சான்று பெறவும்; புதிய/மறுபதிவின் முதல் 30 நாளில் விபத்தல்லாத இறப்புக்கு காப்பீடு இல்லை",
      "hi": "बैंक/डाकघर बचत खाता विवरण और IFSC; आधार, मतदाता ID, ड्राइविंग लाइसेंस, PAN या पासपोर्ट जैसा एक मान्य KYC प्रमाण; नामित व्यक्ति का विवरण; नाबालिग हो तो अभिभावक विवरण; PMJJBY जीवन बीमा नामांकन और वार्षिक प्रीमियम ऑटो-डेबिट सहमति; दोहरा पंजीकरण न होने की घोषणा; बैंक में जन्मतिथि सत्यापित कर पावती लें; नए/दोबारा नामांकन के पहले 30 दिन गैर-दुर्घटना मृत्यु पर कवर नहीं"
    }
  },
  {
    "scheme": "pmsby",
    "id": "pmsby-specific-registration-documents",
    "topics": [
      "documents"
    ],
    "url": "https://jansuraksha.gov.in/files/pmsby/English/applicationform.pdf",
    "section": "PMSBY consent-cum-declaration, pages 1–2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Bank/post-office savings account details and IFSC; One accepted identity/KYC document such as Aadhaar, voter ID, driving licence, PAN or passport; Nominee details; guardian/appointee details if nominee is a minor; PMSBY accident insurance enrolment and auto-debit consent; date of birth and any disability details asked on the form; No duplicate-enrolment declaration and bank acknowledgement; accident claim paperwork is separate from enrolment",
      "ta": "வங்கி/அஞ்சலக சேமிப்புக் கணக்கு விவரம் மற்றும் IFSC; ஆதார், வாக்காளர் அட்டை, ஓட்டுநர் உரிமம், PAN அல்லது கடவுச்சீட்டு போன்ற ஏற்ற அடையாளச் சான்று ஒன்று; நியமனதாரர் விவரங்கள்; சிறுவர் எனில் பாதுகாவலர் விவரம்; PMSBY விபத்துக் காப்பீடு பதிவு மற்றும் தானியங்கு கட்டண ஒப்புதல்; பிறந்த தேதி மற்றும் படிவத்தில் கேட்ட மாற்றுத்திறன் விவரங்கள்; இரட்டைப் பதிவு இல்லை என்ற உறுதி, வங்கி ஏற்பு; விபத்துக் கோரிக்கை ஆவணங்கள் பதிவிலிருந்து தனியானவை",
      "hi": "बैंक/डाकघर बचत खाता विवरण और IFSC; आधार, मतदाता ID, ड्राइविंग लाइसेंस, PAN या पासपोर्ट जैसा एक मान्य KYC प्रमाण; नामित व्यक्ति का विवरण; नाबालिग हो तो अभिभावक विवरण; PMSBY दुर्घटना बीमा नामांकन व ऑटो-डेबिट सहमति; जन्मतिथि और फॉर्म में पूछे दिव्यांगता विवरण; दोहरा पंजीकरण न होने की घोषणा व बैंक पावती; दुर्घटना दावा दस्तावेज नामांकन से अलग हैं"
    }
  },
  {
    "scheme": "tn-uyegp",
    "id": "tn-uyegp-specific-registration-documents",
    "topics": [
      "documents"
    ],
    "url": "https://www.msmeonline.tn.gov.in/uyegp/pdf/faqs.pdf#page=2",
    "section": "UYEGP FAQ Q7: DIC application enclosures",
    "checked": "2026-12-29",
    "summary": {
      "en": "Education proof: school transfer certificate or school record sheet.; Ration card copy or nativity certificate issued by the Revenue Department.; Business project report and vendor quotation.; Community certificate, where applicable; ex-serviceman or disability proof only for the applicable special category.",
      "ta": "கல்வித் தகுதி: பள்ளி மாற்றுச் சான்று அல்லது பள்ளிப் பதிவேடு.; குடும்ப அட்டை நகல் அல்லது வருவாய்த் துறை வழங்கும் பிறப்பிடச் சான்று.; தொழில் திட்ட அறிக்கை, விற்பனையாளர் விலைப்புள்ளி.; பொருந்தும் சமூகச் சான்று; முன்னாள் படைவீரர் அல்லது மாற்றுத்திறன் சான்று அந்தச் சிறப்புப் பிரிவினருக்கு மட்டும்.",
      "hi": "शिक्षा प्रमाण: स्कूल स्थानांतरण प्रमाणपत्र या स्कूल रिकॉर्ड शीट।; राशन कार्ड की प्रति या राजस्व विभाग द्वारा जारी मूल-निवास प्रमाणपत्र।; व्यवसाय परियोजना रिपोर्ट और कोटेशन।; लागू समुदाय प्रमाणपत्र; पूर्व सैनिक या दिव्यांग प्रमाण केवल संबंधित विशेष वर्ग के लिए।"
    }
  },
  {
    "scheme": "pm-svanidhi",
    "id": "pm-svanidhi-specific-registration-documents",
    "topics": [
      "documents"
    ],
    "url": "https://ncs.gov.in/pmStreetVendorScheme",
    "section": "Documents to keep ready, NCS ministry guidance",
    "checked": "2026-12-29",
    "summary": {
      "en": "Certificate of Vending, vendor ID, ULB/TVC Letter of Recommendation (LoR), or survey reference number; if none, use official LoR-cum-loan route; If seeking LoR: vendor association membership, prior assistance or other genuine vending evidence; Aadhaar, active mobile, accepted KYC, recent photo and address details; Bank account and IFSC; passbook or cancelled cheque if lender asks; Vending location and activity details as requested — official portal only",
      "ta": "விற்பனைச் சான்று, வியாபாரி அட்டை, உள்ளாட்சி/TVC பரிந்துரைக் கடிதம் (LoR) அல்லது கணக்கெடுப்பு எண்; இல்லையெனில் LoR-உடன் கடன் வழி; LoR தேவைப்பட்டால் வியாபாரி சங்க பதிவு, முந்தைய உதவி அல்லது உண்மையான விற்பனைச் சான்று; ஆதார், செயலில் உள்ள கைபேசி, ஏற்ற KYC, சமீபத்திய புகைப்படம் மற்றும் முகவரி; வங்கிக் கணக்கு மற்றும் IFSC; வங்கி கேட்டால் புத்தகம் அல்லது ரத்து காசோலை; கேட்கப்படும் விற்பனை இடம் மற்றும் தொழில் விவரங்கள் — அரசு தளத்தில் மட்டும்",
      "hi": "विक्रय प्रमाणपत्र, विक्रेता ID, ULB/TVC अनुशंसा पत्र (LoR) या सर्वे संदर्भ नंबर; न हो तो LoR-सह-ऋण मार्ग; LoR के लिए विक्रेता संघ सदस्यता, पूर्व सहायता या वास्तविक विक्रय प्रमाण; आधार, सक्रिय मोबाइल, स्वीकार्य KYC, हाल का फोटो और पता; बैंक खाता और IFSC; बैंक मांगे तो पासबुक या रद्द चेक; मांगे गए विक्रय स्थल और गतिविधि विवरण — केवल सरकारी पोर्टल"
    }
  },
  {
    "scheme": "pm-vishwakarma",
    "id": "pmv-trades",
    "topics": [
      "eligibility"
    ],
    "url": "https://ncs.gov.in/pmVishwakarmaScheme",
    "section": "The 18 eligible trades and conditions",
    "checked": "2026-12-29",
    "summary": {
      "en": "The 18 trades are carpenter, boat maker, armourer, blacksmith, hammer/toolkit maker, locksmith, sculptor/stone carver/breaker, goldsmith, potter, cobbler, mason, basket/mat/broom maker or coir weaver, traditional dolls/toys, barber, garland maker, washerman, tailor and fishing-net maker. Self-employment in the unorganised sector is required; family and prior loan exclusions apply.",
      "ta": "18 தொழில்கள்: தச்சர், படகு தயாரிப்பவர், ஆயுதக் கைவினைஞர், கொல்லர், சுத்தியல்/கருவி தயாரிப்பவர், பூட்டு தயாரிப்பவர், சிற்பி/கல் செதுக்குபவர், பொற்கொல்லர், குயவர், காலணித் தொழிலாளர், கட்டுமான கொத்தனார், கூடை/பாய்/துடைப்பம் தயாரிப்பவர் அல்லது தென்னைநார் நெசவாளர், பாரம்பரிய பொம்மை தயாரிப்பவர், சவரத் தொழிலாளர், மாலை தயாரிப்பவர், சலவைத் தொழிலாளர், தையலர், மீன்பிடி வலை தயாரிப்பவர். அமைப்புசாரா சுயதொழில்; குடும்ப, முந்தைய கடன் விலக்குகள் பொருந்தும்.",
      "hi": "18 ट्रेड: बढ़ई, नाव निर्माता, शस्त्र कारीगर, लोहार, हथौड़ा/औजार निर्माता, ताला निर्माता, मूर्तिकार/पत्थर तराशने या तोड़ने वाला, सुनार, कुम्हार, मोची, राजमिस्त्री, टोकरी/चटाई/झाड़ू निर्माता या नारियल रेशा बुनकर, पारंपरिक गुड़िया/खिलौना निर्माता, नाई, मालाकार, धोबी, दर्जी और मछली जाल निर्माता। असंगठित क्षेत्र में स्वरोजगार, परिवार और पूर्व ऋण अपवर्जन लागू हैं।"
    }
  },
  {
    "scheme": "pm-svanidhi",
    "id": "svanidhi-loan-tranches",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://ncs.gov.in/pmStreetVendorScheme",
    "section": "Benefits and who can apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "Eligible street vendors in participating towns can seek loans of up to ₹15,000, then ₹25,000 and ₹50,000 after repayment of earlier tranches. Local body and bank verify; the loan is not a grant.",
      "ta": "பங்கேற்கும் நகரங்களில் தகுதியான தெருவோர வியாபாரிகள் ₹15,000 வரை முதல் கடன், முந்தைய தவணையைத் திருப்பிச் செலுத்திய பின் ₹25,000 மற்றும் ₹50,000 வரை கடன் கோரலாம். உள்ளாட்சி, வங்கி சரிபார்க்கும்; இது மானியம் அல்ல.",
      "hi": "भाग लेने वाले नगरों के पात्र पथ विक्रेता ₹15,000 तक पहला ऋण, पिछले ऋण के भुगतान के बाद ₹25,000 और ₹50,000 तक मांग सकते हैं। स्थानीय निकाय व बैंक जाँचते हैं; यह अनुदान नहीं है।"
    }
  },
  {
    "scheme": "pm-kisan-maandhan",
    "id": "pmkmy-eligibility",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://pmkisan.gov.in/Documents/PMKMYFAQs.pdf",
    "section": "FAQ 1–5, 8–11",
    "checked": "2026-12-29",
    "summary": {
      "en": "Entry is for small or marginal farmers aged 18–40 with cultivable land of at most 2 hectares recorded in their name as on 1 August 2019; statutory exclusions apply.",
      "ta": "18–40 வயதுள்ள சிறு/குறு விவசாயிகளுக்கு, 1 ஆகஸ்ட் 2019 நிலவரப்படி தங்கள் பெயரில் பதிவான 2 ஹெக்டேர் வரையிலான சாகுபடி நிலம் இருந்தால் பிற விலக்கு விதிகளுக்கு உட்பட்டு சேரலாம்.",
      "hi": "18–40 वर्ष के लघु या सीमांत किसान, जिनके नाम 1 अगस्त 2019 को अधिकतम 2 हेक्टेयर कृषि भूमि दर्ज थी, अन्य अपवर्जनों के अधीन जुड़ सकते हैं।"
    }
  },
  {
    "scheme": "pm-kisan-maandhan",
    "id": "pmkmy-exclusions",
    "topics": [
      "eligibility"
    ],
    "url": "https://pmkisan.gov.in/Documents/PMKMYFAQs.pdf",
    "section": "FAQ 4, 7",
    "checked": "2026-12-29",
    "summary": {
      "en": "NPS, ESIC, EPFO and specified other Maandhan pension membership are excluded. Institutional landholders, specified public officeholders, government staff (with exceptions), income taxpayers and practising registered professionals are excluded; check the full FAQ.",
      "ta": "NPS, ESIC, EPFO மற்றும் குறிப்பிடப்பட்ட பிற மான்தன் ஓய்வூதிய உறுப்பினர்கள் விலக்கப்படுவர். நிறுவன நில உரிமையாளர்கள், குறிப்பிட்ட பொதுப் பதவியாளர்கள், அரசு ஊழியர்கள் (விதிவிலக்குடன்), வருமானவரி செலுத்துவோர் மற்றும் பதிவு பெற்ற தொழில்முறை நிபுணர்கள் விலக்கப்படுவர்; முழு விதியைப் பார்க்கவும்.",
      "hi": "NPS, ESIC, EPFO और निर्दिष्ट अन्य मानधन सदस्य अपवर्जित हैं। संस्थागत भूमिधारक, निर्दिष्ट सार्वजनिक पदाधिकारी, सरकारी कर्मचारी (अपवाद सहित), आयकरदाता और पंजीकृत पेशेवर भी अपवर्जित हैं; पूरा FAQ देखें।"
    }
  },
  {
    "scheme": "pm-kisan-maandhan",
    "id": "pmkmy-benefit",
    "topics": [
      "benefit",
      "fee"
    ],
    "url": "https://pmkisan.gov.in/Documents/PMKMYFAQs.pdf",
    "section": "FAQ 3, 6, 16",
    "checked": "2026-12-29",
    "summary": {
      "en": "Voluntary contributory pension of ₹3,000 monthly from age 60; the member pays ₹55–₹200 monthly according to entry age, matched by the central government. Family pension is subject to spouse conditions.",
      "ta": "விருப்பப் பங்களிப்பு ஓய்வூதியம்: 60 வயதிலிருந்து மாதம் ₹3,000; சேரும் வயதின்படி மாதம் ₹55–₹200 உறுப்பினர் செலுத்த, மத்திய அரசு அதே தொகை செலுத்தும். துணைக்கான குடும்ப ஓய்வூதியத்திற்கு நிபந்தனைகள் உள்ளன.",
      "hi": "स्वैच्छिक अंशदायी पेंशन में 60 वर्ष पर ₹3,000 मासिक; प्रवेश आयु के अनुसार सदस्य ₹55–₹200 मासिक देता है और केंद्र समान राशि देता है। जीवनसाथी की पारिवारिक पेंशन शर्तों के अधीन है।"
    }
  },
  {
    "scheme": "pm-kisan-maandhan",
    "id": "pmkmy-enrolment",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://pmkisan.gov.in/Documents/PMKMYFAQs.pdf",
    "section": "FAQ 12, 14–15, 20–21",
    "checked": "2026-12-29",
    "summary": {
      "en": "At the CSC, verify land records and provide Aadhaar, birth details, mobile and bank passbook/account information including IFSC. Sign the enrolment and auto-debit consent. CSC enrolment is free; confirm present intake.",
      "ta": "பொது சேவை மையத்தில் நிலப் பதிவை உறுதிசெய்து ஆதார், பிறந்த தேதி, கைபேசி, IFSC உள்ளிட்ட வங்கிப் புத்தகம்/கணக்கு விவரம் அளிக்கவும். சேர்க்கை மற்றும் தானியங்கிப் பிடித்த ஒப்புதலில் கையொப்பமிடவும். CSC பதிவு இலவசம்; தற்போதைய சேர்க்கையை உறுதி செய்யவும்.",
      "hi": "CSC पर भूमि अभिलेख जाँचकर आधार, जन्म विवरण, मोबाइल और IFSC सहित बैंक पासबुक/खाता विवरण दें। नामांकन व ऑटो-डेबिट सहमति पर हस्ताक्षर करें। CSC नामांकन निःशुल्क है; वर्तमान नामांकन जाँचें।"
    }
  },
  {
    "scheme": "ujjwala",
    "id": "pmuy-eligibility",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://pmuy.gov.in/Ujjwala2.html",
    "section": "Eligibility criteria",
    "checked": "2026-12-29",
    "summary": {
      "en": "Applicant must be a woman aged at least 18, from a poor household under the prescribed deprivation declaration, and nobody in that household may have another OMC LPG connection.",
      "ta": "விண்ணப்பதாரர் குறைந்தது 18 வயதுள்ள பெண்ணாகவும், நிர்ணயிக்கப்பட்ட வறுமை அறிவிப்பின்படி ஏழைக் குடும்பத்தைச் சேர்ந்தவராகவும் இருக்க வேண்டும்; குடும்பத்தில் வேறு OMC LPG இணைப்பு இருக்கக்கூடாது.",
      "hi": "आवेदक कम से कम 18 वर्ष की महिला हो, निर्धारित वंचना घोषणा के अनुसार गरीब परिवार से हो, और परिवार में किसी का अन्य OMC LPG कनेक्शन न हो।"
    }
  },
  {
    "scheme": "ujjwala",
    "id": "pmuy-documents",
    "topics": [
      "documents"
    ],
    "url": "https://pmuy.gov.in/Ujjwala2.html",
    "section": "Documents required",
    "checked": "2026-12-29",
    "summary": {
      "en": "KYC form, applicant and adult family members' Aadhaar, family composition record, bank passbook or cancelled cheque, deprivation declaration; alternate address proof if Aadhaar address differs. Migrants may use the prescribed declaration.",
      "ta": "KYC படிவம், விண்ணப்பதாரர் மற்றும் குடும்பப் பெரியவர்களின் ஆதார், குடும்ப உறுப்பினர் ஆவணம், வங்கிப் புத்தகம் அல்லது ரத்து செய்த காசோலை, வறுமை அறிவிப்பு; ஆதார் முகவரி மாறினால் மாற்று முகவரிச் சான்று. இடம்பெயர்ந்தோர் நிர்ணயித்த அறிவிப்பைப் பயன்படுத்தலாம்.",
      "hi": "KYC फॉर्म, आवेदक व वयस्क परिवार सदस्यों के आधार, परिवार संरचना का प्रमाण, बैंक पासबुक या रद्द चेक, वंचना घोषणा; आधार का पता अलग हो तो वैकल्पिक पता प्रमाण। प्रवासी निर्धारित घोषणा दे सकते हैं।"
    }
  },
  {
    "scheme": "ujjwala",
    "id": "pmuy-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://pmuy.gov.in/about.html",
    "section": "Deposit-free connection benefits",
    "checked": "2026-12-29",
    "summary": {
      "en": "The official scheme provides the deposit-free LPG connection, first refill and stove without charge. This is not a promise of free subsequent refills; verify current subsidy and supply conditions with the distributor.",
      "ta": "அரசுத் திட்டத்தில் பிணையத் தொகையில்லா LPG இணைப்பு, முதல் நிரப்பு மற்றும் அடுப்பு இலவசம். அடுத்தடுத்த நிரப்புகள் இலவசம் என்ற உத்தரவாதமல்ல; நடப்பு மானியம் மற்றும் விநியோக விதியை உறுதிசெய்யவும்.",
      "hi": "योजना में जमा-मुक्त LPG कनेक्शन, पहली रिफिल और चूल्हा निःशुल्क हैं। आगे की रिफिल मुफ्त होने की गारंटी नहीं; वर्तमान सब्सिडी और आपूर्ति की शर्तें वितरक से जाँचें।"
    }
  },
  {
    "scheme": "ujjwala",
    "id": "pmuy-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://pmuy.gov.in/Ujjwala2.html",
    "section": "Online application and distributor",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply through the official Ujjwala portal or a participating LPG distributor with the prescribed documents; the distributor processes the application and verifies household eligibility.",
      "ta": "நிர்ணயித்த ஆவணங்களுடன் அதிகாரப்பூர்வ உஜ்வலா தளம் அல்லது பங்கேற்கும் LPG விநியோகஸ்தரிடம் விண்ணப்பிக்கவும்; விநியோகஸ்தர் குடும்பத் தகுதியைச் சரிபார்ப்பார்.",
      "hi": "निर्धारित दस्तावेज़ों के साथ आधिकारिक उज्ज्वला पोर्टल या भागीदार LPG वितरक के पास आवेदन करें; वितरक परिवार की पात्रता और आवेदन की जाँच करता है।"
    }
  },
  {
    "scheme": "mudra",
    "id": "pmmy-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://ncs.gov.in/pmMudraYojna",
    "section": "Who can apply / requirements",
    "checked": "2026-12-29",
    "summary": {
      "en": "Existing or planned viable non-farm micro-enterprises and permitted allied-agriculture activities can seek credit. Lenders assess KYC, repayment capacity, loan purpose and defaults. No single scheme-wide income or education ceiling; sanction is not automatic.",
      "ta": "தற்போதைய அல்லது திட்டமிட்ட தகுதியான விவசாயமல்லாத சிறுதொழில் மற்றும் அனுமதிக்கப்பட்ட விவசாயம் சார்ந்த செயல்களுக்கு கடன் கோரலாம். KYC, திருப்பிச் செலுத்தும் திறன், கடன் நோக்கம், தவணை தவறுதல் ஆகியவற்றை வங்கி மதிப்பிடும். பொதுவான வருமான/கல்வி வரம்பில்லை; ஒப்புதல் தானாக கிடைக்காது.",
      "hi": "व्यवहार्य मौजूदा या प्रस्तावित गैर-कृषि सूक्ष्म उद्यम और अनुमत कृषि-संबद्ध गतिविधियाँ ऋण माँग सकती हैं। ऋणदाता KYC, चुकौती क्षमता, उद्देश्य और डिफॉल्ट जाँचता है। समान आय या शिक्षा सीमा नहीं; मंजूरी स्वतः नहीं।"
    }
  },
  {
    "scheme": "mudra",
    "id": "pmmy-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://ncs.gov.in/pmMudraYojna",
    "section": "Loan categories",
    "checked": "2026-12-29",
    "summary": {
      "en": "Shishu up to ₹50,000; Kishor above ₹50,000 to ₹5 lakh; Tarun above ₹5 lakh to ₹10 lakh; Tarun Plus above ₹10 lakh to ₹20 lakh only after successful repayment of a Tarun loan. This is repayable credit, not a cash grant.",
      "ta": "சிசு ₹50,000 வரை; கிஷோர் ₹50,000 மேல் ₹5 லட்சம் வரை; தருண் ₹5 லட்சம் மேல் ₹10 லட்சம் வரை; முந்தைய தருண் கடனை வெற்றிகரமாகத் திருப்பிச் செலுத்தியவர்களுக்கு மட்டும் தருண் பிளஸ் ₹10 லட்சம் மேல் ₹20 லட்சம் வரை. இது திருப்பிச் செலுத்த வேண்டிய கடன், மானியம் அல்ல.",
      "hi": "शिशु ₹50,000 तक, किशोर ₹50,000 से ऊपर ₹5 लाख तक, तरुण ₹5 लाख से ऊपर ₹10 लाख तक; पुराने तरुण ऋण की सफल चुकौती पर ही तरुण प्लस ₹10 लाख से ऊपर ₹20 लाख तक। यह चुकाने योग्य ऋण है, अनुदान नहीं।"
    }
  },
  {
    "scheme": "mudra",
    "id": "pmmy-docs",
    "topics": [
      "documents"
    ],
    "url": "https://ncs.gov.in/pmMudraYojna",
    "section": "Documents to keep ready",
    "checked": "2026-12-29",
    "summary": {
      "en": "Prepare the lender form, Aadhaar/PAN, photo, address proof, bank statements and business plan. Premises, machinery quotes, Udyam/GST, financial records and firm papers are conditional; Tarun Plus needs proof of Tarun repayment. Final list is lender-specific.",
      "ta": "கடன் படிவம், ஆதார்/PAN, புகைப்படம், முகவரிச் சான்று, வங்கி அறிக்கை மற்றும் தொழில் திட்டம் தயாரிக்கவும். பொருந்தினால் இடம், இயந்திர விலைப்புள்ளி, உதயம்/GST, நிதிப் பதிவுகள், நிறுவன ஆவணங்கள்; தருண் பிளஸுக்கு முந்தைய கடன் திருப்பிச் செலுத்திய சான்று. இறுதிப் பட்டியல் கடன் நிறுவனத்தைப் பொறுத்தது.",
      "hi": "ऋण फॉर्म, आधार/PAN, फोटो, पता प्रमाण, बैंक विवरण और व्यवसाय योजना तैयार रखें। परिसर, मशीनरी कोटेशन, उद्यम/GST, वित्तीय रिकॉर्ड और फर्म दस्तावेज़ लागू होने पर; तरुण प्लस में पिछली तरुण चुकौती का प्रमाण। अंतिम सूची ऋणदाता तय करता है।"
    }
  },
  {
    "scheme": "mudra",
    "id": "pmmy-apply",
    "topics": [
      "apply",
      "fee"
    ],
    "url": "https://ncs.gov.in/pmMudraYojna",
    "section": "How to apply / interest rate",
    "checked": "2026-12-29",
    "summary": {
      "en": "Choose MUDRA business loan on JanSamarth or approach a participating lender. Submit business and financing details there. Interest, charges and repayment conditions differ by lender; approval is subject to appraisal.",
      "ta": "JanSamarth தளத்தில் முத்ரா தொழில் கடனைத் தேர்வு செய்யவும் அல்லது பங்கேற்கும் கடன் நிறுவனத்தை அணுகவும். தொழில், நிதி விவரங்களை அங்கு அளிக்கவும். வட்டி, கட்டணம், திருப்பிச் செலுத்தும் விதி கடன் நிறுவனத்தைப் பொறுத்தது; மதிப்பீட்டுக்குப் பிறகே ஒப்புதல்.",
      "hi": "JanSamarth पर मुद्रा व्यवसाय ऋण चुनें या भागीदार ऋणदाता से संपर्क करें। व्यवसाय व वित्तीय विवरण वहीं दें। ब्याज, शुल्क और चुकौती शर्तें ऋणदाता पर निर्भर हैं; मूल्यांकन के बाद ही मंजूरी।"
    }
  },
  {
    "scheme": "tn-cmchis",
    "id": "cmchis-rules",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.cmchistn.com/eligibility",
    "section": "General category / GO 560 dated 16 Dec 2021",
    "checked": "2026-12-29",
    "summary": {
      "en": "The general-category rule cites a family income below ₹1,20,000 annually and Tamil Nadu family ration card with listed family members. Special-category conditions differ. Verify with the district card centre.",
      "ta": "பொதுப் பிரிவில் ஆண்டு குடும்ப வருமானம் ₹1,20,000க்குக் கீழ் மற்றும் குடும்ப உறுப்பினர்கள் இடம்பெற்ற தமிழக குடும்ப அட்டை தேவை என அரசாணை 560 கூறுகிறது. சிறப்புப் பிரிவு விதிகள் வேறு; மாவட்ட அட்டை மையத்தில் உறுதிசெய்யவும்.",
      "hi": "सामान्य श्रेणी में सालाना पारिवारिक आय ₹1,20,000 से कम और परिवार सदस्यों वाला तमिलनाडु राशन कार्ड आवश्यक है। विशेष श्रेणियों की शर्तें अलग हैं; जिला कार्ड केंद्र से पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-cmchis",
    "id": "cmchis-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.cmchistn.com/eligibility",
    "section": "General category enrolment steps",
    "checked": "2026-12-29",
    "summary": {
      "en": "Obtain VAO income certificate, family ration card and Aadhaar; visit the CMCHIS card-issuing centre at the District Collector's Office for verification and card issuance. Check all listed dependants.",
      "ta": "VAO வருமானச் சான்று, குடும்ப அட்டை மற்றும் ஆதார் பெற்று மாவட்ட ஆட்சியர் அலுவலக CMCHIS அட்டை மையத்தில் சரிபார்த்து அட்டை பெறவும். பட்டியலில் உள்ள சார்ந்த குடும்ப உறுப்பினர்களை உறுதி செய்யவும்.",
      "hi": "VAO का आय प्रमाण, परिवार राशन कार्ड और आधार लेकर जिला कलेक्ट्रेट के CMCHIS कार्ड केंद्र में सत्यापन व कार्ड जारी करवाएँ। दर्ज आश्रित परिवार सदस्यों को जाँचें।"
    }
  },
  {
    "scheme": "tn-cmchis",
    "id": "cmchis-conflict",
    "topics": [
      "status",
      "income"
    ],
    "url": "https://cmchistn.com/enrollment/eligibility-check",
    "section": "Eligibility checker vs GO-backed official eligibility page",
    "checked": "2026-12-29",
    "summary": {
      "en": "The online eligibility checker displays ₹72,000 but the GO-backed general eligibility page specifies below ₹1,20,000. Do not assume eligibility from the checker alone. Confirm the current rule and approved cashless treatment package with the official card centre.",
      "ta": "இணைய தகுதி சரிபார்ப்பில் ₹72,000 எனவும் அரசாணை ஆதாரமுள்ள தகுதிப் பக்கத்தில் ₹1,20,000க்குக் கீழ் எனவும் உள்ளது. இணையச் சரிபார்ப்பை மட்டும் வைத்து முடிவு செய்ய வேண்டாம். நடப்பு விதி மற்றும் அங்கீகரிக்கப்பட்ட பணமில்லா சிகிச்சையை அட்டை மையத்தில் உறுதி செய்யவும்.",
      "hi": "ऑनलाइन पात्रता जाँच ₹72,000 दिखाती है जबकि GO पर आधारित सामान्य पात्रता पृष्ठ ₹1,20,000 से कम बताता है। केवल ऑनलाइन जाँच पर निर्णय न लें; कार्ड केंद्र से वर्तमान नियम और स्वीकृत कैशलेस उपचार पैकेज जाँचें।"
    }
  },
  {
    "scheme": "tn-unemployment-assistance",
    "id": "tn-ua-rules",
    "topics": [
      "eligibility",
      "income",
      "age"
    ],
    "url": "https://ramanathapuram.nic.in/departments/district-employment-and-career-guidance-centre/",
    "section": "Unemployment Assistance for Unemployed Youth",
    "checked": "2026-12-29",
    "summary": {
      "en": "General route: unemployed registrant on the live employment register for at least 5 continuous years; family annual income at most ₹72,000; age limit 40 or 45 for SC/ST. Professional degree holders are excluded by the district guidance. Verify current form conditions.",
      "ta": "பொதுப் பிரிவில் தொடர்ச்சியாக குறைந்தது 5 ஆண்டுகள் நடப்பு வேலைவாய்ப்பு பதிவில் வேலையற்றவர்; ஆண்டு குடும்ப வருமானம் ₹72,000 வரை; வயது 40 அல்லது SC/STக்கு 45 வரை. மாவட்ட வழிகாட்டுதலின்படி தொழில்முறைப் பட்டதாரிகள் விலக்கு; நடப்பு படிவ விதிகளை உறுதி செய்யவும்.",
      "hi": "सामान्य मार्ग में बेरोजगार अभ्यर्थी कम से कम लगातार 5 वर्ष लाइव रोजगार पंजी में हो; वार्षिक पारिवारिक आय ₹72,000 तक; अधिकतम आयु 40 या SC/ST के लिए 45। जिला मार्गदर्शन में व्यावसायिक डिग्रीधारक अपात्र हैं; वर्तमान फॉर्म की शर्तें जाँचें।"
    }
  },
  {
    "scheme": "tn-unemployment-assistance",
    "id": "tn-ua-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://ramanathapuram.nic.in/departments/district-employment-and-career-guidance-centre/",
    "section": "G.O. 19 of 20 February 2017 / allowance",
    "checked": "2026-12-29",
    "summary": {
      "en": "Monthly rates published by the district: ₹200 for SSLC failed, ₹300 for SSLC passed, ₹400 for HSC and ₹600 for degree. Quarterly transfer for up to 3 years or until employment, whichever is earlier; other conditions apply.",
      "ta": "மாவட்டம் வெளியிட்ட மாதத் தொகை: SSLC தோல்வி ₹200, SSLC தேர்ச்சி ₹300, HSC ₹400, பட்டம் ₹600. 3 ஆண்டுகள் வரை அல்லது வேலை கிடைக்கும் வரை (முதலில் வருவது), காலாண்டு வழங்கல்; பிற விதிகள் பொருந்தும்.",
      "hi": "जिले द्वारा प्रकाशित मासिक राशि: SSLC अनुत्तीर्ण ₹200, SSLC उत्तीर्ण ₹300, HSC ₹400, डिग्री ₹600। 3 वर्ष या रोजगार मिलने तक, जो पहले हो, त्रैमासिक भुगतान; अन्य शर्तें लागू।"
    }
  },
  {
    "scheme": "tn-unemployment-assistance",
    "id": "tn-ua-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tiruvarur.nic.in/departments/district-employment-office/",
    "section": "Unemployment Relief Scheme / application enclosures",
    "checked": "2026-12-29",
    "summary": {
      "en": "District guidance lists the completed application with photo, VAO/RI income certificate, original qualification certificates, bank passbook and employment registration card. Its older income ceiling differs; use the current department rule and confirm today's enclosures.",
      "ta": "மாவட்ட வழிகாட்டுதலில் புகைப்படத்துடன் நிரப்பிய படிவம், VAO/RI வருமானச் சான்று, அசல் கல்விச் சான்றுகள், வங்கிப் புத்தகம், வேலைவாய்ப்பு அட்டை உள்ளன. பழைய வருமான வரம்பு வேறுபடுகிறது; நடப்பு துறை விதியும் இணைப்புகளும் உறுதிசெய்யவும்.",
      "hi": "जिला मार्गदर्शन में फोटो सहित भरा फॉर्म, VAO/RI आय प्रमाण, मूल योग्यता प्रमाणपत्र, बैंक पासबुक और रोजगार पंजीकरण कार्ड हैं। उसमें पुरानी आय सीमा अलग है; वर्तमान विभागीय नियम और संलग्नक जाँचें।"
    }
  },
  {
    "scheme": "tn-unemployment-assistance",
    "id": "tn-ua-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://ramanathapuram.nic.in/departments/district-employment-and-career-guidance-centre/",
    "section": "How to avail",
    "checked": "2026-12-29",
    "summary": {
      "en": "Obtain the prescribed free form from the district employment and career guidance centre or official employment portal; submit the completed form and required certificates to the centre. Confirm current intake and annual renewal declaration.",
      "ta": "மாவட்ட வேலைவாய்ப்பு மற்றும் தொழில்நெறி வழிகாட்டும் மையம் அல்லது அரசு வேலைவாய்ப்பு தளத்தில் நிர்ணயித்த இலவசப் படிவம் பெற்று, நிரப்பிய படிவம்/சான்றுகளை மையத்தில் அளிக்கவும். நடப்பு விண்ணப்பம் மற்றும் ஆண்டு உறுதிமொழி விதியை உறுதிசெய்யவும்.",
      "hi": "जिला रोजगार और करियर मार्गदर्शन केंद्र या सरकारी रोजगार पोर्टल से निर्धारित निःशुल्क फॉर्म लें; भरा फॉर्म और प्रमाणपत्र केंद्र पर जमा करें। वर्तमान आवेदन और वार्षिक घोषणा की पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-disability-unemployment-assistance",
    "id": "tn-dua-rules",
    "topics": [
      "eligibility",
      "income",
      "age"
    ],
    "url": "https://ramanathapuram.nic.in/departments/district-employment-and-career-guidance-centre/",
    "section": "Unemployment Assistance for Differently Abled",
    "checked": "2026-12-29",
    "summary": {
      "en": "Different route for unemployed persons with disabilities: at least 1 year on the live employment register; the district states no upper age or parental income limit. Disability and other official conditions require verification.",
      "ta": "மாற்றுத்திறனாளி வேலையற்றோருக்கான தனி வழி: நடப்பு வேலைவாய்ப்பு பதிவில் குறைந்தது 1 ஆண்டு; மாவட்ட விதிப்படி அதிகபட்ச வயது அல்லது பெற்றோர் வருமான வரம்பில்லை. மாற்றுத்திறன் மற்றும் பிற அரசு விதிகள் உறுதிசெய்யப்பட வேண்டும்.",
      "hi": "दिव्यांग बेरोजगारों के अलग मार्ग में लाइव रोजगार पंजी में कम से कम 1 वर्ष; जिले के अनुसार अधिकतम आयु या माता-पिता आय सीमा नहीं। दिव्यांगता व अन्य आधिकारिक शर्तें जाँची जाएँगी।"
    }
  },
  {
    "scheme": "tn-disability-unemployment-assistance",
    "id": "tn-dua-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://ramanathapuram.nic.in/departments/district-employment-and-career-guidance-centre/",
    "section": "Differently abled allowance table",
    "checked": "2026-12-29",
    "summary": {
      "en": "Published monthly allowance: ₹600 up to SSLC, ₹750 for HSC and ₹1,000 for degree. Payment is through ECS for at most 10 years or until employment, whichever comes first.",
      "ta": "வெளியிட்ட மாத உதவி: SSLC வரை ₹600, HSC ₹750, பட்டம் ₹1,000. அதிகபட்சம் 10 ஆண்டுகள் அல்லது வேலை கிடைக்கும் வரை (முதலில் வருவது), வங்கி ECS வழி வழங்கப்படும்.",
      "hi": "प्रकाशित मासिक सहायता: SSLC तक ₹600, HSC ₹750, डिग्री ₹1,000। अधिकतम 10 वर्ष या रोजगार मिलने तक, जो पहले हो, ECS से भुगतान।"
    }
  },
  {
    "scheme": "tn-disability-unemployment-assistance",
    "id": "tn-dua-apply",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://ramanathapuram.nic.in/departments/district-employment-and-career-guidance-centre/",
    "section": "How to avail / differently abled route",
    "checked": "2026-12-29",
    "summary": {
      "en": "Get the prescribed form and current enclosures from the district employment and career guidance centre; verify live registration and disability-related requirements. The district page does not publish an exhaustive document list.",
      "ta": "மாவட்ட வேலைவாய்ப்பு மற்றும் தொழில்நெறி மையத்தில் நிர்ணயிக்கப்பட்ட படிவம் மற்றும் நடப்பு இணைப்புகள் பெற்று பதிவு மற்றும் மாற்றுத்திறன் விதிகளை உறுதி செய்யவும். முழு ஆவணப் பட்டியல் மாவட்டப் பக்கத்தில் இல்லை.",
      "hi": "जिला रोजगार और करियर मार्गदर्शन केंद्र से निर्धारित फॉर्म और वर्तमान संलग्नक लें, लाइव पंजीकरण एवं दिव्यांगता संबंधी शर्तें जाँचें। जिले के पृष्ठ पर पूरी दस्तावेज़ सूची नहीं दी गई।"
    }
  },
  {
    "scheme": "employees-state-insurance",
    "id": "esi-wage",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.esic.gov.in/attachments/actfile/ff565588588373dc30795058bc8aefec.pdf#page=15",
    "section": "Central Rules 1950 Rule 50",
    "checked": "2026-12-29",
    "summary": {
      "en": "The published wage ceiling is ₹21,000 monthly, or ₹25,000 for covered persons with disabilities. An insured employee exceeding the ceiling after the contribution period starts can remain covered until that period ends. Verify employer and current ESIC record.",
      "ta": "வெளியிட்ட ஊதிய வரம்பு மாதம் ₹21,000; பொருந்தும் மாற்றுத்திறனாளிகளுக்கு ₹25,000. பங்களிப்பு காலம் தொடங்கிய பின் வரம்பை மீறும் காப்பீட்டாளர் அந்த காலம் முடியும் வரை தொடரலாம். முதலாளி மற்றும் ESIC பதிவை உறுதிசெய்யவும்.",
      "hi": "प्रकाशित मासिक वेतन सीमा ₹21,000, पात्र दिव्यांग व्यक्ति के लिए ₹25,000। अंशदान अवधि शुरू होने के बाद सीमा पार करने वाला बीमित कर्मचारी अवधि के अंत तक कवर्ड रह सकता है। नियोक्ता और ESIC रिकॉर्ड जाँचें।"
    }
  },
  {
    "scheme": "employees-state-insurance",
    "id": "esi-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://www.esic.gov.in/attachments/publicationfile/6f673bcd3d6110170f790d2909767b4f.pdf#page=4",
    "section": "Benefits under ESI scheme",
    "checked": "2026-12-29",
    "summary": {
      "en": "Insured members and qualifying dependants can receive medical care. Sickness, maternity, disablement and dependant benefits have separate contribution and eligibility conditions; an insurance number alone does not guarantee every benefit.",
      "ta": "காப்பீட்டாளரும் தகுதியான சார்ந்த குடும்பத்தினரும் மருத்துவச் சிகிச்சை பெறலாம். நோய், மகப்பேறு, உடல்திறன் இழப்பு மற்றும் சார்ந்தோர் உதவிக்கு தனித்தனி பங்களிப்பு/தகுதி விதிகள் உள்ளன; காப்பீட்டு எண் மட்டுமே அனைத்திற்கும் உத்தரவாதமல்ல.",
      "hi": "बीमित सदस्य और पात्र आश्रित चिकित्सा देखभाल प्राप्त कर सकते हैं। बीमारी, मातृत्व, अक्षमता और आश्रित लाभ में अलग अंशदान व पात्रता शर्तें हैं; बीमा नंबर हर लाभ की गारंटी नहीं।"
    }
  },
  {
    "scheme": "employees-state-insurance",
    "id": "esi-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.esic.gov.in/attachments/publicationfile/6f673bcd3d6110170f790d2909767b4f.pdf#page=4",
    "section": "Registration and e-Pehchan card",
    "checked": "2026-12-29",
    "summary": {
      "en": "Employer registration supplies employee/family details and a unique insurance number. Use e-Pehchan card; the guide describes photos of the insured person and family and employer/branch countersignature. Aadhaar seeding is voluntary; claim-specific documents vary.",
      "ta": "முதலாளி பதிவு ஊழியர்/குடும்பத் தகவல் மற்றும் தனித்த காப்பீட்டு எண்ணை வழங்கும். e-Pehchan அட்டையைப் பயன்படுத்தவும்; வழிகாட்டியில் குடும்பப் புகைப்படங்கள் மற்றும் முதலாளி/கிளை எதிர் கையொப்பம் குறிப்பிடப்படுகிறது. ஆதார் இணைப்பு விருப்பமானது; பயன் சார்ந்த ஆவணங்கள் மாறும்.",
      "hi": "नियोक्ता पंजीकरण में कर्मचारी/परिवार विवरण और विशिष्ट बीमा नंबर मिलता है। e-Pehchan कार्ड उपयोग करें; गाइड में परिवार के फोटो और नियोक्ता/शाखा प्रतिहस्ताक्षर हैं। आधार सीडिंग स्वैच्छिक है; लाभ-विशिष्ट दस्तावेज़ अलग हैं।"
    }
  },
  {
    "scheme": "employees-state-insurance",
    "id": "esi-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://esic.gov.in/attachments/citizens_charter/citizens_charter_1751627535.pdf#page=41",
    "section": "Citizen Charter Annexure A / insured person portal",
    "checked": "2026-12-29",
    "summary": {
      "en": "Check entitlement and assigned dispensary through the official ESIC insured-person portal. Obtain e-Pehchan there, through the employer or supported government app. Submit eligible benefit-specific claims through the portal or ESIC office.",
      "ta": "அரசு ESIC காப்பீட்டாளர் தளத்தில் தகுதி மற்றும் ஒதுக்கப்பட்ட மருத்துவ நிலையத்தைப் பார்க்கவும். e-Pehchan அட்டையை அங்கு, முதலாளி அல்லது ஆதரிக்கும் அரசு செயலி வழி பெறவும். பொருந்தும் பயன் கோரிக்கையை தளம் அல்லது ESIC அலுவலகத்தில் அளிக்கவும்.",
      "hi": "आधिकारिक ESIC बीमित व्यक्ति पोर्टल से पात्रता और औषधालय देखें। e-Pehchan वहीं, नियोक्ता या समर्थित सरकारी ऐप से लें। पात्र लाभ-विशिष्ट दावा पोर्टल या ESIC कार्यालय में जमा करें।"
    }
  },
  {
    "scheme": "tn-cmchis",
    "id": "cmchis-treatment",
    "topics": [
      "benefit"
    ],
    "url": "https://www.cmchistn.com/Tender%20document%202022.pdf#page=4",
    "section": "2022 scheme tender / coverage",
    "checked": "2026-12-29",
    "summary": {
      "en": "For an enrolled eligible family, coverage is up to ₹5 lakh per year for listed procedures at empanelled hospitals, subject to approved packages. This is cashless treatment, not cash paid to the applicant.",
      "ta": "பதிவான தகுதியுள்ள குடும்பத்திற்கு அங்கீகரிக்கப்பட்ட மருத்துவமனைகளில் பட்டியலிட்ட சிகிச்சைகளுக்கு ஆண்டுக்கு ₹5 லட்சம் வரை, ஒப்புதல் பெற்ற தொகுப்பு விதிக்கு உட்பட்டு. இது பணமில்லா மருத்துவ சிகிச்சை; விண்ணப்பதாரருக்கு பணமாக வழங்கப்படுவதல்ல.",
      "hi": "नामांकित पात्र परिवार के लिए सूचीबद्ध अस्पतालों में स्वीकृत पैकेज के अंतर्गत सूचीबद्ध प्रक्रियाओं हेतु सालाना ₹5 लाख तक कवरेज। यह कैशलेस चिकित्सा है, आवेदक को नकद भुगतान नहीं।"
    }
  },
  {
    "scheme": "ddu-gky",
    "id": "ddu-gky-requirements",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://www.kaushal.rural.gov.in/assets/files/Deen%20Dayal%20Upadhyaya%20Grameen%20Kaushal%20Yojana.pdf#page=25",
    "section": "DDU-GKY 2.0 §3.1, printed p20",
    "checked": "2026-12-30",
    "summary": {
      "en": "The DDU-GKY 2.0 guidelines target poor rural youth aged 15–35; women and specified groups (PVTGs, persons with disabilities, transgender people and other notified special groups) may qualify up to age 45. For 2.0 projects, the applicant must be at least 18 when training ends. Check household eligibility, the course and seat availability; no job or cash is guaranteed.",
      "ta": "DDU-GKY 2.0 விதிப்படி ஏழைக் கிராமப்புற இளைஞர்களுக்கு 15–35 வயது; பெண்கள், குறிப்பிட்ட பாதிக்கப்படக்கூடிய பழங்குடியினர் (PVTG), மாற்றுத்திறனாளிகள், திருநர்கள் மற்றும் அறிவிக்கப்பட்ட பிற சிறப்புப் பிரிவுகளுக்கு 45 வரை வாய்ப்பு. 2.0 திட்டப் பயிற்சி முடியும்போது 18 வயது நிறைந்திருக்க வேண்டும். குடும்பத் தகுதி, பாடம், இடம் உறுதி; வேலை அல்லது பணம் உத்தரவாதமில்லை.",
      "hi": "DDU-GKY 2.0 में ग्रामीण गरीब युवाओं की सामान्य आयु 15–35 है; महिलाओं, PVTG, दिव्यांग, ट्रांसजेंडर और अन्य अधिसूचित विशेष समूहों को 45 तक छूट मिल सकती है। 2.0 परियोजना में प्रशिक्षण पूरा होने तक 18 वर्ष होना जरूरी है। परिवार की पात्रता, कोर्स और सीट जाँचें; नौकरी या नकद की गारंटी नहीं।"
    },
    "preferredTopics": [
      "eligibility",
      "age"
    ]
  },
  {
    "scheme": "ddu-gky",
    "id": "ddu-gky-documents",
    "topics": [
      "documents"
    ],
    "url": "https://www.kaushal.rural.gov.in/assets/files/Deen%20Dayal%20Upadhyaya%20Grameen%20Kaushal%20Yojana.pdf#page=25",
    "section": "DDU-GKY 2.0 §3.1 household criteria, not universal attachment list",
    "checked": "2026-12-30",
    "summary": {
      "en": "Age and rural residence evidence; the training centre must verify date of birth against the training completion date (18 by completion for 2.0). Confirm household status through Participatory Identification of Poor (PIP) or BPL list, or an applicable AAY/BPL PDS card, RSBY card naming the youth, NRLM family SHG membership or SECC 2011 automatic inclusion. If using MGNREGA household eligibility, confirm evidence of at least 15 days of work by any family member in the previous financial year.",
      "ta": "வயது, கிராமப்புற வசிப்பிடச் சான்று; பயிற்சி முடியும் தேதியுடன் பிறந்த தேதியைப் பயிற்சி மையம் உறுதி செய்யும் (2.0 இல் முடிவில் 18 வயது). PIP ஏழைக் குடும்ப அடையாளம் அல்லது BPL பட்டியல், பொருந்தும் AAY/BPL குடும்ப அட்டை, இளைஞர் பெயருள்ள RSBY அட்டை, NRLM குடும்பக் குழு உறுப்பினர் அல்லது SECC 2011 தானியக்க சேர்க்கை மூலம் குடும்பத் தகுதி உறுதி. MGNREGA குடும்பத் தகுதிக்கு முந்தைய நிதியாண்டில் குடும்ப உறுப்பினர் ஒருவர் குறைந்தது 15 நாட்கள் பணிபுரிந்த ஆதாரத்தை உறுதி.",
      "hi": "आयु व ग्रामीण निवास प्रमाण; प्रशिक्षण केंद्र जन्मतिथि और प्रशिक्षण समाप्ति की तारीख जाँचेगा (2.0 में समाप्ति तक 18 वर्ष)। परिवार की पात्रता PIP पहचान या BPL सूची, लागू AAY/BPL PDS कार्ड, युवा का नाम वाला RSBY कार्ड, NRLM परिवार SHG सदस्यता या SECC 2011 स्वतः समावेशन से जाँचें। MGNREGA परिवार मार्ग में पिछले वित्त वर्ष में परिवार के किसी सदस्य के कम से कम 15 दिन के काम का प्रमाण जाँचें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "ddu-gky",
    "id": "ddu-gky-apply",
    "topics": [
      "apply"
    ],
    "url": "https://www.kaushal.rural.gov.in/assets/files/DDUGKYWorkshop_v1.pdf#page=8",
    "section": "MoRD/NIC workshop: candidate registration prerequisites, p8; batch mapping p32",
    "checked": "2026-12-30",
    "summary": {
      "en": "Official workshop shows Kaushal Panjee and Aadhaar Face RD apps, mobile and email OTP verification and Aadhaar authentication. Complete the Kaushal Panjee profile and select DDU-GKY; the centre maps candidates into approved district batches, checks age at completion and verifies other conditions. Never disclose OTP or Aadhaar to JanMitra.",
      "ta": "அரசு பயிற்சி வழிகாட்டியில் Kaushal Panjee, Aadhaar Face RD செயலிகள், கைபேசி/மின்னஞ்சல் OTP மற்றும் ஆதார் உறுதி. சுயவிவரம் பூர்த்தி செய்து DDU-GKY தேர்வு; மையம் அனுமதித்த மாவட்டப் பயிற்சியில் சேர்க்கை, முடிவுத் தேதி வயது, பிற விதிகளை உறுதி செய்யும். JanMitraவில் ஆதார்/OTP தர வேண்டாம்.",
      "hi": "आधिकारिक कार्यशाला में Kaushal Panjee और Aadhaar Face RD ऐप, मोबाइल/ईमेल OTP और आधार प्रमाणीकरण बताए हैं। प्रोफाइल पूरी कर DDU-GKY चुनें; केंद्र स्वीकृत जिला बैच में जोड़ता है और समाप्ति की आयु व अन्य शर्तें जाँचता है। JanMitra में आधार/OTP न दें।"
    },
    "preferredTopics": [
      "apply"
    ]
  },
  {
    "scheme": "rseti",
    "id": "rseti-requirements",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://ncs.gov.in/ruralSelfEmploymentScheme",
    "section": "Who can join / requirements",
    "checked": "2026-12-29",
    "summary": {
      "en": "Free district-level skills and entrepreneurship courses for rural unemployed or underemployed persons, normally aged 18–50. Older local guidance may show 45; confirm course and seats. Training does not guarantee a loan, job or grant.",
      "ta": "கிராமப்புற வேலையற்ற அல்லது குறைவான வேலை உள்ளவர்களுக்கு இலவச மாவட்ட திறன்/தொழில்முனைவு பயிற்சி; வழக்கமாக 18–50 வயது. பழைய உள்ளூர் விதியில் 45 இருக்கலாம்; பாடம், இடம் உறுதி செய்யவும். கடன், வேலை அல்லது மானியம் உத்தரவாதமல்ல.",
      "hi": "ग्रामीण बेरोजगार या अल्परोजगार व्यक्तियों के लिए नि:शुल्क जिला कौशल/उद्यमिता प्रशिक्षण, सामान्य आयु 18–50। पुरानी स्थानीय जानकारी 45 दर्शा सकती है; कोर्स और सीट जाँचें। ऋण, नौकरी या अनुदान की गारंटी नहीं।"
    }
  },
  {
    "scheme": "rseti",
    "id": "rseti-documents",
    "topics": [
      "documents"
    ],
    "url": "https://ncs.gov.in/ruralSelfEmploymentScheme",
    "section": "Documents to keep ready",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar, photo and age proof; Mobile number and bank passbook; Rural residence proof such as ration card, domicile or MGNREGS card; Applicable rural-poor/SHG proof or category/disability certificate; Course-specific education proof and planned livelihood details when asked",
      "ta": "ஆதார், புகைப்படம், வயதுச் சான்று; கைபேசி எண் மற்றும் வங்கிப் புத்தகம்; ரேஷன் அட்டை, வசிப்பிடச் சான்று அல்லது MGNREGS அட்டை போன்ற கிராமப்புற ஆதாரம்; பொருந்தும் ஏழைக் குடும்ப/SHG அல்லது பிரிவு/மாற்றுத்திறன் சான்று; கேட்கப்பட்ட பாடக் கல்விச் சான்று மற்றும் திட்டமிட்ட வாழ்வாதார விவரம்",
      "hi": "आधार, फोटो और आयु प्रमाण; मोबाइल नंबर और बैंक पासबुक; राशन कार्ड, निवास या MGNREGS कार्ड जैसा ग्रामीण निवास प्रमाण; लागू ग्रामीण गरीबी/SHG या श्रेणी/दिव्यांगता प्रमाण; कोर्स की शिक्षा और माँगी गई प्रस्तावित आजीविका जानकारी"
    }
  },
  {
    "scheme": "rseti",
    "id": "rseti-apply",
    "topics": [
      "apply"
    ],
    "url": "https://ncs.gov.in/ruralSelfEmploymentScheme",
    "section": "Official application steps",
    "checked": "2026-12-29",
    "summary": {
      "en": "Register interest via Kaushal Panjee/UMANG or contact your district RSETI or lead bank. Select a livelihood trade and attend counselling. Submit relevant proofs and complete the institute's course-specific assessment.",
      "ta": "Kaushal Panjee/UMANG வழியாக பதிவு செய்யவும் அல்லது மாவட்ட RSETI/முன்னோடி வங்கியை அணுகவும். வாழ்வாதாரத் தொழிலைத் தேர்ந்தெடுத்து ஆலோசனையில் கலந்து கொள்ளவும். பொருந்தும் சான்றுகளை அளித்து பாடத்திற்கான மதிப்பீட்டை முடிக்கவும்.",
      "hi": "Kaushal Panjee/UMANG से रुचि दर्ज करें या जिला RSETI/लीड बैंक से संपर्क करें। आजीविका ट्रेड चुनें और काउंसलिंग में जाएँ। प्रमाण देकर संस्थान का कोर्स-विशिष्ट चयन पूरा करें।"
    }
  },
  {
    "scheme": "day-nrlm-shg",
    "id": "day-nrlm-shg-requirements",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://ncs.gov.in/deenDayalAntyodayScheme",
    "section": "Who can join / requirements",
    "checked": "2026-12-29",
    "summary": {
      "en": "Rural women from poor or vulnerable households can be mobilised into Self-Help Groups for savings, training and group credit. Revolving and community funds are assessed for eligible groups, not automatic cash per person. Other special-group routes exist.",
      "ta": "ஏழை அல்லது பாதிக்கப்படக்கூடிய கிராமப்புறக் குடும்பப் பெண்கள் சுயஉதவிக் குழுவில் சேர்ந்து சேமிப்பு, பயிற்சி மற்றும் குழுக் கடன் பெறலாம். சுழற்சி/சமூக நிதி தகுதியான குழுவுக்கே மதிப்பிடப்படும்; தனிநபர் தானியக்கப் பணமல்ல. பிற சிறப்புப் பிரிவு வழிகளும் உள்ளன.",
      "hi": "गरीब या कमजोर ग्रामीण परिवारों की महिलाएँ बचत, प्रशिक्षण और समूह ऋण हेतु SHG में जुड़ सकती हैं। रिवॉल्विंग/सामुदायिक निधि पात्र समूहों के लिए है, प्रति व्यक्ति स्वतः नकद नहीं। अन्य विशेष समूह मार्ग भी हैं।"
    }
  },
  {
    "scheme": "day-nrlm-shg",
    "id": "day-nrlm-shg-documents",
    "topics": [
      "documents"
    ],
    "url": "https://ncs.gov.in/deenDayalAntyodayScheme",
    "section": "Documents to keep ready",
    "checked": "2026-12-29",
    "summary": {
      "en": "Accepted ID, rural residence and household/ration record; Photo and contact information; applicable bank/post office details; Existing group membership details if joining an eligible group; For SHG bank account: group resolution, member list, minutes and office-bearer KYC; For group financing: fund/loan application, bank/passbook, group savings/repayment records and livelihood plan as applicable",
      "ta": "ஏற்கப்படும் அடையாளம், கிராமப்புற வசிப்பிடம் மற்றும் குடும்ப/ரேஷன் ஆவணம்; புகைப்படம், தொடர்பு மற்றும் பொருந்தும் வங்கி/அஞ்சல் கணக்கு விவரம்; குழுவில் இருந்தால் உறுப்பினர் விவரம்; குழு வங்கி கணக்கிற்கு தீர்மானம், உறுப்பினர் பட்டியல், கூட்டக் குறிப்புகள் மற்றும் நிர்வாகி KYC; குழு நிதிக்கு விண்ணப்பம், வங்கி/புத்தகம், சேமிப்பு/திருப்பிச் செலுத்தும் பதிவு மற்றும் பொருந்தும் வாழ்வாதாரத் திட்டம்",
      "hi": "स्वीकृत पहचान, ग्रामीण निवास और परिवार/राशन रिकॉर्ड; फोटो व संपर्क; लागू बैंक/डाक खाता विवरण; समूह में होने पर सदस्यता विवरण; SHG खाता हेतु समूह प्रस्ताव, सदस्य सूची, बैठक विवरण और पदाधिकारी KYC; समूह वित्त हेतु आवेदन, बैंक/पासबुक, बचत/चुकौती रिकॉर्ड और लागू आजीविका योजना"
    }
  },
  {
    "scheme": "day-nrlm-shg",
    "id": "day-nrlm-shg-apply",
    "topics": [
      "apply"
    ],
    "url": "https://ncs.gov.in/deenDayalAntyodayScheme",
    "section": "Official application steps",
    "checked": "2026-12-29",
    "summary": {
      "en": "Contact the nearest women’s SHG, Village Organisation, Gram Panchayat or Block/District Rural Livelihood Mission. Have household eligibility checked; join/form a group and complete membership and bank steps. Group members save and keep records; eligible group applications are assessed by mission/federation/bank.",
      "ta": "அருகிலுள்ள மகளிர் குழு, கிராம அமைப்பு, ஊராட்சி அல்லது வட்ட/மாவட்ட ஊரக வாழ்வாதார இயக்கத்தை அணுகவும். குடும்பத் தகுதியை உறுதி செய்து குழுவில் சேர்ந்து உறுப்பினர்/வங்கி நடைமுறை முடிக்கவும். குழு சேமித்து பதிவுகளை வைத்திருக்கும்; தகுதியான குழு விண்ணப்பம் இயக்கம்/கூட்டமைப்பு/வங்கியால் மதிப்பிடப்படும்.",
      "hi": "नज़दीकी महिला SHG, ग्राम संगठन, पंचायत या ब्लॉक/जिला ग्रामीण आजीविका मिशन से संपर्क करें। परिवार पात्रता जाँचकर समूह में जुड़ें और सदस्यता/बैंक प्रक्रिया पूरी करें। समूह बचत व रिकॉर्ड रखता है; मिशन/संघ/बैंक पात्र समूह आवेदन का आकलन करता है।"
    }
  },
  {
    "scheme": "ddu-gky",
    "id": "ddu-gky-benefits",
    "topics": [
      "benefit"
    ],
    "url": "https://ncs.gov.in/deenDayalGrameenScheme",
    "section": "Benefits",
    "checked": "2026-12-29",
    "summary": {
      "en": "Government-funded training and assessment, approved residential boarding/lodging, certification and placement support. No guaranteed employment or standard cash amount.",
      "ta": "அரசு செலவில் பயிற்சி/மதிப்பீடு, அங்கீகரித்த தங்கும் பயிற்சிக்கு உணவு மற்றும் தங்குமிடம், சான்றிதழ் மற்றும் வேலைவாய்ப்பு உதவி; உறுதியான வேலை அல்லது பொதுவான பணத் தொகை இல்லை.",
      "hi": "सरकारी वित्तपोषित प्रशिक्षण/मूल्यांकन, स्वीकृत आवासीय कोर्स में भोजन/आवास, प्रमाणन और प्लेसमेंट सहायता; निश्चित नौकरी या नकद राशि नहीं।"
    }
  },
  {
    "scheme": "rseti",
    "id": "rseti-benefits",
    "topics": [
      "benefit"
    ],
    "url": "https://ncs.gov.in/ruralSelfEmploymentScheme",
    "section": "Benefits",
    "checked": "2026-12-29",
    "summary": {
      "en": "Free practical skill and self-employment training, approved residential accommodation, assessment/certificate and mentoring. Bank loan requires separate appraisal.",
      "ta": "இலவச நடைமுறை திறன்/சுயதொழில் பயிற்சி, அங்கீகரித்த தங்கும் பயிற்சி வசதி, மதிப்பீடு/சான்றிதழ், வழிகாட்டுதல்; வங்கிக் கடனுக்கு தனி மதிப்பீடு வேண்டும்.",
      "hi": "निःशुल्क व्यावहारिक कौशल/स्वरोजगार प्रशिक्षण, अनुमोदित आवासीय सुविधा, मूल्यांकन/प्रमाणपत्र और मार्गदर्शन; बैंक ऋण का अलग मूल्यांकन।"
    }
  },
  {
    "scheme": "day-nrlm-shg",
    "id": "day-nrlm-shg-benefits",
    "topics": [
      "benefit"
    ],
    "url": "https://ncs.gov.in/deenDayalAntyodayScheme",
    "section": "Benefits",
    "checked": "2026-12-29",
    "summary": {
      "en": "The official NCS overview describes a revolving fund of ₹20,000–₹30,000 per eligible SHG and community investment fund up to ₹2.5 lakh per SHG, assessed through mission arrangements; these are group funds, not direct individual cash.",
      "ta": "NCS வழிகாட்டியில் தகுதியான சுயஉதவிக் குழுவிற்கு ₹20,000–₹30,000 சுழற்சி நிதி, குழுவிற்கு ₹2.5 லட்சம் வரை சமூக முதலீட்டு நிதி இயக்க விதிப்படி மதிப்பிடப்படும்; தனிநபருக்கான நேரடிப் பணமல்ல.",
      "hi": "NCS विवरण में पात्र SHG के लिए ₹20,000–₹30,000 रिवॉल्विंग फंड और प्रति SHG ₹2.5 लाख तक सामुदायिक निवेश निधि मिशन प्रक्रिया के अधीन है; ये समूह निधियाँ हैं, व्यक्तिगत नकद नहीं।"
    }
  },
  {
    "scheme": "tamil-pudhalvan",
    "id": "tp-school",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnsocialwelfare.tn.gov.in/en/specilisationswoman-welfare/tamil-pudhalvan",
    "section": "Under this scheme / eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Boys who studied classes 6–12 in government schools or Tamil-medium government-aided schools and pursue a recognized first undergraduate, diploma or ITI course can seek assistance; verify school and college records.",
      "ta": "அரசுப் பள்ளி அல்லது தமிழ் வழி அரசு உதவிபெறும் பள்ளியில் 6–12 வகுப்பு படித்து அங்கீகரிக்கப்பட்ட முதல் பட்டம், டிப்ளமோ அல்லது ITI படிக்கும் மாணவர்கள் உதவி கோரலாம்; பள்ளி/கல்லூரிப் பதிவை உறுதிசெய்யவும்.",
      "hi": "कक्षा 6–12 सरकारी या तमिल-माध्यम सहायता प्राप्त स्कूल में पढ़े और मान्य प्रथम स्नातक, डिप्लोमा या ITI कोर्स के छात्र सहायता ले सकते हैं; स्कूल व कॉलेज रिकॉर्ड जाँचें।"
    }
  },
  {
    "scheme": "tamil-pudhalvan",
    "id": "tp-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://tnsocialwelfare.tn.gov.in/en/specilisationswoman-welfare/tamil-pudhalvan",
    "section": "DBT and scholarship conditions",
    "checked": "2026-12-29",
    "summary": {
      "en": "₹1,000 monthly by DBT until completion of the first higher-education course, subject to continued enrolment. Other scholarships and multiple eligible boys in the family are permitted.",
      "ta": "முதல் உயர்கல்விப் படிப்பு முடியும் வரை தொடர்ந்து படிப்பதற்கு உட்பட்டு மாதம் ₹1,000 DBT; பிற உதவித்தொகையும் குடும்பத்தில் தகுதியான பல மாணவர்களும் அனுமதிக்கப்படுகின்றனர்.",
      "hi": "पहला उच्च शिक्षा कोर्स पूरा होने तक निरंतर अध्ययन की शर्त पर ₹1,000 मासिक DBT; अन्य छात्रवृत्तियाँ और परिवार के कई पात्र छात्र अनुमत हैं।"
    }
  },
  {
    "scheme": "tamil-pudhalvan",
    "id": "tp-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tnsocialwelfare.tn.gov.in/en/specilisationswoman-welfare/tamil-pudhalvan",
    "section": "UMIS and institution verification",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply through UMIS with college assistance. The department describes bonafide certification each 30 June and 31 December; those are verification dates, not application deadlines.",
      "ta": "கல்லூரி உதவியுடன் UMIS மூலம் விண்ணப்பிக்கவும். துறை 30 ஜூன் மற்றும் 31 டிசம்பரில் கல்வி நிலையை உறுதி செய்வதாகக் கூறுகிறது; அவை விண்ணப்பக் கடைசி தேதிகள் அல்ல.",
      "hi": "कॉलेज सहायता से UMIS पर आवेदन करें। विभाग 30 जून व 31 दिसंबर को बोनाफाइड सत्यापन बताता है; ये आवेदन की अंतिम तिथियाँ नहीं हैं।"
    }
  },
  {
    "scheme": "pudhumai-penn",
    "id": "pp-rule",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://it.tn.gov.in/sites/default/files/2025-08/it_e_pn_2025_26.pdf#page=85",
    "section": "IT Department policy note 2025–26, p.85",
    "checked": "2026-12-29",
    "summary": {
      "en": "Girls who completed classes 6–12 in government or fully aided Tamil-medium schools and enter UG, diploma or ITI courses may seek assistance irrespective of economic status, caste or religion.",
      "ta": "அரசு அல்லது முழு அரசு உதவிபெறும் தமிழ் வழிப் பள்ளியில் 6–12 படித்து பட்டம்/டிப்ளமோ/ITI சேரும் மாணவிகளுக்கு பொருளாதாரம், சாதி, மதம் பாராமல் உதவி வழங்கப்படுகிறது.",
      "hi": "सरकारी या पूर्ण सहायता प्राप्त तमिल-माध्यम स्कूल में कक्षा 6–12 पढ़कर UG, डिप्लोमा या ITI में प्रवेश लेने वाली छात्राओं को आय, जाति या धर्म से परे सहायता मिल सकती है।"
    }
  },
  {
    "scheme": "pudhumai-penn",
    "id": "pp-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://tnsocialwelfare.tn.gov.in/en/specilisationswoman-welfare/pudhumai-penn",
    "section": "First recognized higher education",
    "checked": "2026-12-29",
    "summary": {
      "en": "₹1,000 monthly DBT while continuously pursuing the eligible first higher-education course; other scholarships and multiple eligible girls in a family may also qualify.",
      "ta": "தகுதியான முதல் உயர்கல்வியை தொடர்ந்து படிக்கும்போது மாதம் ₹1,000 DBT; பிற உதவித்தொகை மற்றும் குடும்பத்தில் பல தகுதியான மாணவிகளும் அனுமதி.",
      "hi": "पात्र प्रथम उच्च शिक्षा जारी रहने पर ₹1,000 मासिक DBT; अन्य छात्रवृत्तियाँ और परिवार की कई पात्र छात्राएँ भी अनुमत हैं।"
    }
  },
  {
    "scheme": "pudhumai-penn",
    "id": "pp-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tils.tn.gov.in/schemes",
    "section": "Government institute application checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "The Tamil Nadu Institute of Labour Studies lists school-study and admission proof, community/income certificates, bank passbook and Aadhaar; apply via UMIS and confirm the actual checklist with your own college. This is an institute list, not independent income eligibility.",
      "ta": "தமிழ்நாடு தொழிலாளர் கல்வி நிறுவனம் பள்ளி/சேர்க்கைச் சான்று, சமூக/வருமானச் சான்று, வங்கிப் புத்தகம், ஆதார் எனப் பட்டியலிடுகிறது; UMIS வழி விண்ணப்பித்து உங்கள் கல்லூரியில் உறுதிசெய்யவும். இது நிறுவனப் பட்டியல், வருமானத் தகுதி அல்ல.",
      "hi": "तमिलनाडु श्रम अध्ययन संस्थान स्कूल अध्ययन व प्रवेश प्रमाण, समुदाय/आय प्रमाण, बैंक पासबुक व आधार बताता है; UMIS पर आवेदन कर अपने कॉलेज से सूची जाँचें। यह संस्थान की सूची है, आय पात्रता नहीं।"
    }
  },
  {
    "scheme": "tamil-pudhalvan",
    "id": "tp-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tils.tn.gov.in/schemes",
    "section": "Government institute application checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "The Tamil Nadu Institute of Labour Studies lists school-study and admission proof, community/income certificates, bank passbook and Aadhaar; apply via UMIS and confirm the actual checklist with your own college. This is an institute list, not independent income eligibility.",
      "ta": "தமிழ்நாடு தொழிலாளர் கல்வி நிறுவனம் பள்ளி/சேர்க்கைச் சான்று, சமூக/வருமானச் சான்று, வங்கிப் புத்தகம், ஆதார் எனப் பட்டியலிடுகிறது; UMIS வழி விண்ணப்பித்து உங்கள் கல்லூரியில் உறுதிசெய்யவும். இது நிறுவனப் பட்டியல், வருமானத் தகுதி அல்ல.",
      "hi": "तमिलनाडु श्रम अध्ययन संस्थान स्कूल अध्ययन व प्रवेश प्रमाण, समुदाय/आय प्रमाण, बैंक पासबुक व आधार बताता है; UMIS पर आवेदन कर अपने कॉलेज से सूची जाँचें। यह संस्थान की सूची है, आय पात्रता नहीं।"
    }
  },
  {
    "scheme": "tamil-pudhalvan",
    "id": "tp-aadhaar-order",
    "topics": [
      "documents"
    ],
    "url": "https://stationeryprinting.tn.gov.in/extraordinary/2024/230_Ex_II_1_2024.pdf#page=2",
    "section": "G.O. Ms. 42, 2024, pp1–2, Aadhaar proof and interim identification",
    "checked": "2026-12-30",
    "summary": {
      "en": "G.O. 42 dated 18 July 2024 requires Aadhaar proof or authentication and enrolment if not assigned. Its interim identification list includes enrolment slip/request copy or an accepted identification document (e.g. photo bank/post office passbook, PAN, passport, ration card or voter ID). Ask the college to verify the interim route; never upload ID to JanMitra.",
      "ta": "18 ஜூலை 2024 அரசாணை 42 ஆதார் சான்று அல்லது அங்கீகாரம், வழங்கப்படாவிட்டால் பதிவு கோருகிறது. இடைக்கால அடையாளப் பட்டியலில் பதிவு ரசீது/கோரிக்கை நகல் அல்லது ஏற்ற அடையாள ஆவணம் (புகைப்பட வங்கி/அஞ்சல் புத்தகம், PAN, கடவுச்சீட்டு, குடும்ப அட்டை அல்லது வாக்காளர் அட்டை போன்றவை). இடைக்கால வழியை கல்லூரியில் உறுதிசெய்யுங்கள்; JanMitraவில் அடையாள ஆவணத்தைப் பதிவேற்ற வேண்டாம்.",
      "hi": "18 जुलाई 2024 के शासनादेश 42 में आधार प्रमाण/प्रमाणीकरण और आधार न मिलने पर नामांकन आवश्यक है। अंतरिम सूची में नामांकन पर्ची/अनुरोध प्रति या स्वीकृत पहचान दस्तावेज (फोटो बैंक/डाकघर पासबुक, PAN, पासपोर्ट, राशन कार्ड या मतदाता ID जैसे) दें। कॉलेज से अंतरिम मार्ग जाँचें; JanMitra में ID अपलोड न करें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tamil-pudhalvan",
    "id": "tp-tndalu-2026-documents",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tndalu.ac.in/public/storage/cms/6ac742af81073.pdf#page=1",
    "section": "TNDALU SOEL, circular 3559/SOEL/UG/S8/2026, 8 Oct 2026",
    "checked": "2026-12-30",
    "summary": {
      "en": "For its five-year honours law courses, TNDALU School of Excellence in Law listed student name and college register number, EMIS number, copies of Class 10/12 marksheets, transfer certificate, Aadhaar and active Aadhaar-seeded bank passbook showing name, bank, branch, account, IFSC and MICR. Its 23 October 2026 closing date was campus-specific and has passed. Confirm your own college’s checklist and intake.",
      "ta": "ஐந்தாண்டு சட்டப் படிப்புகளுக்கு TNDALU SOEL மாணவர் பெயர், கல்லூரி பதிவு எண், EMIS எண், 10/12ஆம் வகுப்பு மதிப்பெண் சான்றுகள், மாற்றுச் சான்று, ஆதார் நகல்கள் மற்றும் பெயர், வங்கி, கிளை, கணக்கு, IFSC, MICR கொண்ட செயலிலுள்ள ஆதார் இணைத்த வங்கிப் புத்தக நகல் கேட்டது. 23 அக்டோபர் 2026 முடிவுத் தேதி அந்தக் கல்லூரிக்கு மட்டும்; முடிந்தது. உங்கள் கல்லூரிப் பட்டியல்/விண்ணப்ப காலத்தை உறுதி.",
      "hi": "पाँच वर्षीय ऑनर्स कानून कोर्स हेतु TNDALU SOEL ने छात्र नाम, कॉलेज पंजीकरण संख्या, EMIS, कक्षा 10/12 अंकपत्र, TC, आधार की प्रतियाँ और नाम, बैंक, शाखा, खाता, IFSC व MICR वाली सक्रिय आधार-संबद्ध पासबुक की प्रति माँगी। 23 अक्टूबर 2026 की अंतिम तिथि उसी परिसर की थी और बीत चुकी है। अपने कॉलेज की सूची व प्रवेश अवधि जाँचें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "pudhumai-penn",
    "id": "pp-aadhaar-order",
    "topics": [
      "documents"
    ],
    "url": "https://stationeryprinting.tn.gov.in/extraordinary/2022/405_Ex_II_1.pdf#page=2",
    "section": "G.O. Ms. 41, 2022, pp1–2, Aadhaar proof and interim identification",
    "checked": "2026-12-30",
    "summary": {
      "en": "G.O. 41 dated 25 July 2022 requires Aadhaar proof or authentication and enrolment if not assigned. Its interim identification list includes enrolment slip/request copy or an accepted identity record (e.g. photo bank/post office passbook, PAN, passport, ration or voter card). Confirm the applicable interim process with the college; never upload ID to JanMitra.",
      "ta": "25 ஜூலை 2022 அரசாணை 41 ஆதார் சான்று அல்லது அங்கீகாரம், வழங்கப்படாவிட்டால் பதிவு கோருகிறது. இடைக்கால அடையாளப் பட்டியலில் பதிவு ரசீது/கோரிக்கை நகல் அல்லது ஏற்ற அடையாள ஆவணம் (புகைப்பட வங்கி/அஞ்சல் புத்தகம், PAN, கடவுச்சீட்டு, குடும்ப அல்லது வாக்காளர் அட்டை போன்றவை) உள்ளது. பொருந்தும் முறையை கல்லூரியில் உறுதிசெய்யுங்கள்; JanMitraவில் அடையாள ஆவணத்தைப் பதிவேற்ற வேண்டாம்.",
      "hi": "25 जुलाई 2022 के शासनादेश 41 में आधार प्रमाण/प्रमाणीकरण और आधार न मिलने पर नामांकन आवश्यक है। अंतरिम सूची में नामांकन पर्ची/अनुरोध प्रति या स्वीकृत पहचान (फोटो बैंक/डाकघर पासबुक, PAN, पासपोर्ट, राशन या मतदाता कार्ड) है। लागू अंतरिम प्रक्रिया कॉलेज से जाँचें; JanMitra में ID अपलोड न करें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "pudhumai-penn",
    "id": "pp-tndalu-2026-documents",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tndalu.ac.in/public/storage/cms/6ac742af81073.pdf#page=1",
    "section": "TNDALU SOEL, circular 3559/SOEL/UG/S8/2026, 8 Oct 2026",
    "checked": "2026-12-30",
    "summary": {
      "en": "For its five-year honours law courses, TNDALU School of Excellence in Law listed student name and college register number, EMIS number, copies of Class 10/12 marksheets, transfer certificate, Aadhaar and active Aadhaar-seeded bank passbook showing name, bank, branch, account, IFSC and MICR. Its 23 October 2026 closing date was campus-specific and has passed. Confirm your own college’s checklist and intake.",
      "ta": "ஐந்தாண்டு சட்டப் படிப்புகளுக்கு TNDALU SOEL மாணவர் பெயர், கல்லூரி பதிவு எண், EMIS எண், 10/12ஆம் வகுப்பு மதிப்பெண் சான்றுகள், மாற்றுச் சான்று, ஆதார் நகல்கள் மற்றும் பெயர், வங்கி, கிளை, கணக்கு, IFSC, MICR கொண்ட செயலிலுள்ள ஆதார் இணைத்த வங்கிப் புத்தக நகல் கேட்டது. 23 அக்டோபர் 2026 முடிவுத் தேதி அந்தக் கல்லூரிக்கு மட்டும்; முடிந்தது. உங்கள் கல்லூரிப் பட்டியல்/விண்ணப்ப காலத்தை உறுதி.",
      "hi": "पाँच वर्षीय ऑनर्स कानून कोर्स हेतु TNDALU SOEL ने छात्र नाम, कॉलेज पंजीकरण संख्या, EMIS, कक्षा 10/12 अंकपत्र, TC, आधार की प्रतियाँ और नाम, बैंक, शाखा, खाता, IFSC व MICR वाली सक्रिय आधार-संबद्ध पासबुक की प्रति माँगी। 23 अक्टूबर 2026 की अंतिम तिथि उसी परिसर की थी और बीत चुकी है। अपने कॉलेज की सूची व प्रवेश अवधि जाँचें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "thozhi-hostel",
    "id": "thozhi-book",
    "topics": [
      "benefit",
      "apply"
    ],
    "url": "https://www.tnwwhcl.in/",
    "section": "How it works",
    "checked": "2026-12-29",
    "summary": {
      "en": "Government-backed paid accommodation for working women; select location and vacancy, complete verification, then pay the listed rent and deposit through the official portal. No free-room or availability guarantee.",
      "ta": "பணிபுரியும் மகளிருக்கு அரசு ஆதரவு கட்டணத் தங்குமிடம்; இடம்/காலியிடம் தேர்ந்து சரிபார்த்து அதிகாரப்பூர்வ தளத்தில் வாடகை மற்றும் வைப்புத்தொகையைச் செலுத்தவும். இலவச அறை அல்லது காலியிடம் உத்தரவாதமல்ல.",
      "hi": "कामकाजी महिलाओं हेतु सरकारी समर्थित सशुल्क आवास; स्थान व खाली बेड चुनें, सत्यापन के बाद आधिकारिक पोर्टल पर किराया व जमा दें। मुफ्त कमरा या उपलब्धता की गारंटी नहीं।"
    }
  },
  {
    "scheme": "thozhi-hostel",
    "id": "thozhi-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnwwhcl.in/",
    "section": "Choose & verify",
    "checked": "2026-12-29",
    "summary": {
      "en": "The booking portal requests an employer or institution letter and valid Aadhaar or government ID; the hostel rules require the original ID used at registration on check-in.",
      "ta": "முன்பதிவு தளத்தில் பணியிடம்/கல்வி நிறுவனக் கடிதம் மற்றும் ஆதார் அல்லது அரசு அடையாளம் கேட்கப்படுகிறது; வருகையில் பதிவு செய்த அசல் அடையாளத்தை எடுத்துச் செல்லவும்.",
      "hi": "बुकिंग पोर्टल नियोक्ता या संस्थान का पत्र व वैध आधार या सरकारी पहचान माँगता है; चेक-इन पर पंजीकरण में इस्तेमाल मूल पहचान लाएँ।"
    }
  },
  {
    "scheme": "thozhi-hostel",
    "id": "thozhi-status",
    "topics": [
      "status"
    ],
    "url": "https://www.tnwwhcl.in/rules",
    "section": "September 2026 hostel rules",
    "checked": "2026-12-29",
    "summary": {
      "en": "Room/bed allocation depends on availability. Reservation confirmations are generated between 8 AM and 8 PM; confirm current payment and cancellation terms on the official portal.",
      "ta": "அறை/படுக்கை ஒதுக்கீடு காலியிடத்தைப் பொறுத்தது. முன்பதிவு உறுதிப்படுத்தல் காலை 8 முதல் இரவு 8 வரை; நடப்பு கட்டண/ரத்து விதிகளை தளத்தில் பாருங்கள்.",
      "hi": "बेड आवंटन उपलब्धता पर निर्भर है। आरक्षण पुष्टि सुबह 8 से रात 8 बजे के बीच बनती है; वर्तमान भुगतान व रद्द नियम पोर्टल पर जाँचें।"
    }
  },
  {
    "scheme": "tn-bc-sewing-machine",
    "id": "bc-sew-rules",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://bcw.tn.gov.in/sub_page/51",
    "section": "Free motorized sewing machine",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC applicants aged 20–45 need tailoring knowledge and annual parental income within ₹1 lakh. Both men and women may apply; widows/deserted women may apply; prior recipients may apply after 7 years.",
      "ta": "BC/MBC/DNC 20–45 வயதினர், தையல் அறிவு, பெற்றோர் ஆண்டு வருமானம் ₹1 லட்சம் வரை தேவை. ஆண்/பெண், விதவை/கைவிடப்பட்ட பெண்களும் விண்ணப்பிக்கலாம்; முன்பு பெற்றோர் 7 ஆண்டுக்குப் பிறகு விண்ணப்பிக்கலாம்.",
      "hi": "BC/MBC/DNC आवेदक 20–45 वर्ष, सिलाई ज्ञान और अभिभावक वार्षिक आय ₹1 लाख तक हो। पुरुष, महिला, विधवा/परित्यक्ता आवेदन कर सकते हैं; पूर्व लाभार्थी 7 वर्ष बाद आवेदन कर सकते हैं।"
    }
  },
  {
    "scheme": "tn-bc-sewing-machine",
    "id": "bc-sew-benefit",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://bcw.tn.gov.in/sub_page/51",
    "section": "Supply of sewing machines",
    "checked": "2026-12-29",
    "summary": {
      "en": "The benefit is a motorized sewing machine, not cash. Current stock, selection, application form and exact documents must be confirmed with the district BC welfare office.",
      "ta": "உதவி மோட்டார் தையல் இயந்திரம்; பணம் அல்ல. தற்போதைய இருப்பு, தேர்வு, விண்ணப்பம், ஆவணத்தை மாவட்ட பிற்படுத்தப்பட்டோர் நல அலுவலகத்தில் உறுதிசெய்யவும்.",
      "hi": "लाभ मोटर सिलाई मशीन है, नकद नहीं। वर्तमान स्टॉक, चयन, फॉर्म और दस्तावेज़ जिला BC कल्याण कार्यालय से जाँचें।"
    }
  },
  {
    "scheme": "tn-bc-welfare-hostels",
    "id": "bc-hostel-rules",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://bcw.tn.gov.in/sub_page/7",
    "section": "School and college hostel eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "School hostel covers classes 4–12; college hostel diploma, UG and PG. Parental annual income must not exceed ₹2 lakh; usual distance is over 8 km, but girls are exempt from this distance rule. Special routes and reservation apply.",
      "ta": "பள்ளி விடுதி 4–12 வகுப்பு; கல்லூரி விடுதி டிப்ளமோ, UG, PG. பெற்றோர் ஆண்டு வருமானம் ₹2 லட்சம் வரை; பொதுவாக தூரம் 8 கிமீக்கு மேல், மாணவிகளுக்கு தூர விதிவிலக்கு. சிறப்புப் பிரிவு/இடஒதுக்கீடு உள்ளது.",
      "hi": "स्कूल छात्रावास कक्षा 4–12 और कॉलेज छात्रावास डिप्लोमा, UG, PG हेतु। अभिभावक आय ₹2 लाख तक; सामान्य दूरी 8 किमी से अधिक, छात्राओं पर दूरी शर्त लागू नहीं। विशेष मार्ग और आरक्षण हैं।"
    }
  },
  {
    "scheme": "tn-bc-welfare-hostels",
    "id": "bc-hostel-benefit",
    "topics": [
      "benefit",
      "apply"
    ],
    "url": "https://bcw.tn.gov.in/sub_page/7",
    "section": "Objectives and official contact",
    "checked": "2026-12-29",
    "summary": {
      "en": "Admitted students receive free boarding and lodging. Contact District Backward Classes and Minorities Welfare Officer or hostel warden/matron for application, current seats and accepted proof.",
      "ta": "சேர்க்கப்பட்ட மாணவர்களுக்கு இலவச உணவு, தங்குமிடம். விண்ணப்பம், தற்போதைய இடங்கள், ஏற்கப்படும் சான்றுக்காக மாவட்ட பிற்படுத்தப்பட்டோர் மற்றும் சிறுபான்மையினர் நல அலுவலர் அல்லது விடுதி காப்பாளரை அணுகவும்.",
      "hi": "प्रवेशित छात्रों को निःशुल्क भोजन व आवास। आवेदन, वर्तमान सीट और प्रमाण हेतु जिला BC/अल्पसंख्यक कल्याण अधिकारी या छात्रावास वार्डन से संपर्क करें।"
    }
  },
  {
    "scheme": "tn-bc-welfare-hostels",
    "id": "bc-hostel-exceptions",
    "topics": [
      "eligibility",
      "documents"
    ],
    "url": "https://bcw.tn.gov.in/sub_page/7",
    "section": "Special admissions",
    "checked": "2026-12-29",
    "summary": {
      "en": "The department provides special seats for children of camp-resident Tamil refugees and 4% seats for differently abled students; rescued bonded-labour children have unconditional admission. Specified Kerala-border plantation workers' children in Theni can use parental declaration in place of community/income certificates. Confirm applicable route.",
      "ta": "முகாமில் தமிழர் அகதி குழந்தைகளுக்கு கூடுதல் இடங்களும் மாற்றுத்திறனாளி மாணவர்களுக்கு 4% இடங்களும் உள்ளன; மீட்கப்பட்ட கொத்தடிமை குழந்தைகளுக்கு நிபந்தனையற்ற சேர்க்கை. தேனியில் குறிப்பிட்ட கேரள எல்லை தோட்டத் தொழிலாளர் குழந்தைகளுக்கு சமூக/வருமானச் சான்றுக்குப் பதில் பெற்றோர் அறிவிப்பு; பொருந்தும் வழியை உறுதிசெய்யவும்.",
      "hi": "शिविर में रह रहे तमिल शरणार्थी बच्चों के अतिरिक्त और दिव्यांग विद्यार्थियों के 4% सीटें हैं; मुक्त बंधुआ बाल श्रमिकों को बिना शर्त प्रवेश। थेनी में निर्दिष्ट केरल-सीमा बागान श्रमिक बच्चों को समुदाय/आय प्रमाण की जगह अभिभावक घोषणा स्वीकार है; लागू मार्ग जाँचें।"
    }
  },
  {
    "scheme": "tn-disability-bus-concession",
    "id": "dis-bus-policy",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://scd.tn.gov.in/pdf/wda_e_pb_2023_24.pdf#page=35",
    "section": "2023–24 policy book travel concessions",
    "checked": "2026-12-29",
    "summary": {
      "en": "The department's published policy describes 75% statewide fare concession for differently abled people and escorts, plus free travel for all disability categories with one escort in ordinary-fare MTC buses. Other free-pass routes have disability, journey and distance conditions; confirm current route rules.",
      "ta": "துறை 2023–24 கொள்கையில் மாற்றுத்திறனாளி/துணைக்கு மாநிலம் முழுவதும் 75% கட்டணச் சலுகை, சாதாரண கட்டண MTC பேருந்தில் ஒரு துணையுடன் இலவசப் பயணம் கூறுகிறது. பிற இலவச பயணத்துக்கு மாற்றுத்திறன், பயண நோக்கம், தூர விதிகள்; நடப்பு விதியை உறுதிசெய்யவும்.",
      "hi": "विभाग की 2023–24 नीति दिव्यांग और सहायक को राज्यभर 75% किराया रियायत तथा साधारण MTC बस में एक सहायक सहित मुफ्त यात्रा बताती है। अन्य मुफ्त पास में दिव्यांगता, यात्रा व दूरी शर्तें हैं; वर्तमान मार्ग नियम जाँचें।"
    }
  },
  {
    "scheme": "tn-disability-bus-concession",
    "id": "dis-bus-routes",
    "topics": [
      "eligibility"
    ],
    "url": "https://scd.tn.gov.in/pdf/wda_e_pb_2023_24.pdf#page=35",
    "section": "Distinct free-pass routes",
    "checked": "2026-12-29",
    "summary": {
      "en": "Policy describes special-school children up to class 12 travelling between home and school and persons with intellectual disability travelling with escorts without income limit. Other disabilities and journey purposes have distinct rules.",
      "ta": "சிறப்புப் பள்ளியில் 12 வரை படிக்கும் குழந்தைகளின் வீடு–பள்ளி பயணம், அறிவுசார் மாற்றுத்திறனாளி துணையுடன் வருமான வரம்பின்றி பயணம் என கொள்கை குறிப்பிடுகிறது. பிற மாற்றுத்திறன்/பயண நோக்கங்களுக்கு தனி விதிகள்.",
      "hi": "नीति विशेष विद्यालय में कक्षा 12 तक घर–स्कूल यात्रा और बौद्धिक दिव्यांग व्यक्तियों को सहायक सहित बिना आय सीमा यात्रा बताती है। अन्य दिव्यांगता/प्रयोजन की अलग शर्तें हैं।"
    }
  },
  {
    "scheme": "magalir-urimai",
    "id": "kmutt-benefit",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://www.tnbudget.tn.gov.in/tnweb_files/BS_2025_26_ENG_FINAL.pdf#page=24",
    "section": "2025–26 budget para 47",
    "checked": "2026-12-29",
    "summary": {
      "en": "The budget describes ₹1,000 monthly direct bank assistance for eligible women heads of households. Its announcement of an upcoming application opportunity does not establish a current open window; check official district guidance.",
      "ta": "தகுதியான குடும்பத் தலைவிகளுக்கு மாதம் ₹1,000 வங்கியில் செலுத்தப்படும் என பட்ஜெட் கூறுகிறது. புதிய விண்ணப்ப வாய்ப்பு குறித்த பழைய அறிவிப்பு நடப்பு விண்ணப்பம் திறந்திருப்பதை உறுதி செய்யாது; மாவட்ட அரசு வழிகாட்டுதலைப் பாருங்கள்.",
      "hi": "बजट पात्र महिला परिवार प्रमुखों को ₹1,000 मासिक बैंक सहायता बताता है। पुराने आवेदन अवसर की घोषणा वर्तमान खुली अवधि साबित नहीं करती; जिला सरकारी जानकारी जाँचें।"
    }
  },
  {
    "scheme": "tn-annan-seer",
    "id": "annan-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://stationeryprinting.tn.gov.in/extraordinary/2026/436_Ex_II_1_2026.pdf#page=1",
    "section": "GO 29, 6 October 2026",
    "checked": "2026-12-29",
    "summary": {
      "en": "Eligible Tamil Nadu brides receive an 8-gram 22-karat gold coin and silk saree, not cash, through Directorate of Social Welfare.",
      "ta": "தகுதியான தமிழக மணமகளுக்கு 8 கிராம் 22 காரட் தங்க நாணயம் மற்றும் பட்டுப்புடவை வழங்கப்படும்; பணமல்ல. சமூக நல இயக்ககம் செயல்படுத்துகிறது.",
      "hi": "पात्र तमिलनाडु दुल्हनों को समाज कल्याण निदेशालय के माध्यम से 8 ग्राम 22-कैरेट सोने का सिक्का व रेशमी साड़ी मिलती है, नकद नहीं।"
    }
  },
  {
    "scheme": "tn-annan-seer",
    "id": "annan-rules",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tirupathur.nic.in/scheme/annan-seer-scheme/",
    "section": "Beneficiary conditions",
    "checked": "2026-12-29",
    "summary": {
      "en": "Bride and groom must be of legal marriage age, bride listed on active PDS ration card, bride's family annual income at most ₹2.5 lakh and no previous marriage assistance from another department/board. Further exclusions apply.",
      "ta": "மணமக்கள் சட்டப்படி திருமண வயது நிறைவு, மணமகள் நடப்பு PDS குடும்ப அட்டையில் இடம்பெறுதல், மணமகள் குடும்ப ஆண்டு வருமானம் ₹2.5 லட்சம் வரை, வேறு துறை/வாரிய திருமண உதவி முன்பு பெறாதது தேவை; கூடுதல் விலக்குகள் உள்ளன.",
      "hi": "वर-वधू की कानूनी विवाह आयु, वधू का सक्रिय PDS राशन कार्ड में नाम, वधू की पारिवारिक आय ₹2.5 लाख तक और अन्य विभाग/बोर्ड से पूर्व विवाह सहायता न ली हो; अन्य अपवर्जन लागू हैं।"
    }
  },
  {
    "scheme": "tn-annan-seer",
    "id": "annan-exclusions",
    "topics": [
      "eligibility"
    ],
    "url": "https://tirupathur.nic.in/scheme/annan-seer-scheme/",
    "section": "Published exclusions",
    "checked": "2026-12-29",
    "summary": {
      "en": "Exclusions include personal four-wheelers, wetland over 5 acres or dryland over 10 acres, household electricity over 3,600 units annually, specified taxpayers, elected representatives (village panchayat member exception), government employees/pensioners and specified GST-paying businesses. Check full official list.",
      "ta": "சொந்தப் பயன்பாட்டு நான்கு சக்கர வாகனம், நன்செய் 5 ஏக்கர் மேல் அல்லது புன்செய் 10 ஏக்கர் மேல், ஆண்டு மின்பயன்பாடு 3,600 யூனிட் மேல், குறிப்பிட்ட வரி செலுத்துவோர், தேர்ந்தெடுக்கப்பட்ட பிரதிநிதிகள் (கிராம ஊராட்சி உறுப்பினர் விலக்கு), அரசு ஊழியர்/ஓய்வூதியர், குறிப்பிட்ட GST தொழில்கள் விலக்கு. முழுப் பட்டியலை அரசு தளத்தில் சரிபார்க்கவும்.",
      "hi": "व्यक्तिगत चारपहिया, 5 एकड़ से अधिक सिंचित या 10 एकड़ से अधिक असिंचित भूमि, वार्षिक बिजली 3,600 यूनिट से अधिक, निर्दिष्ट करदाता, निर्वाचित प्रतिनिधि (ग्राम पंचायत सदस्य अपवाद), सरकारी कर्मचारी/पेंशनर और निर्दिष्ट GST व्यवसाय अपवर्जित हैं। पूरी सूची आधिकारिक स्रोत से जाँचें।"
    }
  },
  {
    "scheme": "tn-annan-seer",
    "id": "annan-window",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://tirupathur.nic.in/scheme/annan-seer-scheme/",
    "section": "Application guidelines, 1 December 2026",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ordinary application period is 60 days before marriage through the wedding date. Special window: weddings dated 5 October 2026–15 January 2027 can apply through 15 January 2027. Apply via government e-Sevai or official portal; verify any extension.",
      "ta": "வழக்கமாக திருமணத்திற்கு 60 நாட்களுக்கு முன்பிருந்து திருமண நாள் வரை விண்ணப்பம். சிறப்பு வாய்ப்பு: 5 அக்டோபர் 2026 முதல் 15 ஜனவரி 2027 வரையிலான திருமணங்களுக்கு 15 ஜனவரி 2027 வரை. அரசு இ-சேவை அல்லது அதிகாரப்பூர்வ தளத்தில் விண்ணப்பிக்கவும்; நீட்டிப்பு இருந்தால் உறுதி செய்யவும்.",
      "hi": "सामान्य आवेदन विवाह से 60 दिन पहले से विवाह की तारीख तक। विशेष अवधि: 5 अक्टूबर 2026–15 जनवरी 2027 के विवाह हेतु 15 जनवरी 2027 तक आवेदन। सरकारी ई-सेवा या आधिकारिक पोर्टल; कोई विस्तार हो तो जाँचें।"
    }
  },
  {
    "scheme": "tn-annan-seer",
    "id": "annan-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://chengalpattu.nic.in/departments/social-welfare/",
    "section": "Application process",
    "checked": "2026-12-29",
    "summary": {
      "en": "Government process checks Aadhaar and family ration card; eligible applicants upload invitation. Register marriage in Tamil Nadu within 15 days of marriage. Gazette provides Aadhaar exception procedure for eligible applicants awaiting enrolment or failed authentication. Confirm additional proof at e-Sevai; never enter identifiers into JanMitra.",
      "ta": "அரசு நடைமுறையில் ஆதார், குடும்ப அட்டை சரிபார்ப்பு; தகுதியானவர் திருமண அழைப்பிதழைப் பதிவேற்ற வேண்டும். திருமணத்திலிருந்து 15 நாட்களில் தமிழகத்தில் திருமணப் பதிவு வேண்டும். ஆதார் சேர்க்கை நிலுவை அல்லது அங்கீகாரத் தோல்விக்கு அரசிதழில் விதிவிலக்கு நடைமுறை உள்ளது. கூடுதல் சான்று இ-சேவையில் கேளுங்கள்; ஜன்மித்ராவில் அடையாள எண் வழங்க வேண்டாம்.",
      "hi": "सरकारी प्रक्रिया आधार व परिवार राशन कार्ड जाँचती है; पात्र आवेदक निमंत्रण अपलोड करें। विवाह के 15 दिन में तमिलनाडु में पंजीकरण करें। आधार नामांकन लंबित या प्रमाणीकरण असफल होने पर राजपत्र में अपवाद व्यवस्था है। अतिरिक्त प्रमाण ई-सेवा से जाँचें; JanMitra में पहचान संख्या न दें।"
    }
  },
  {
    "scheme": "kl-kesru",
    "id": "kl-kesru-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://employment.kerala.gov.in/en/kesru/",
    "section": "Published scheme eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Bank loan up to ₹1 lakh for live-registered unemployed residents aged 21–50, family income at most ₹1 lakh; 20% government subsidy. Students excluded. Sanction depends on project and bank assessment.",
      "ta": "வேலைவாய்ப்பு பதிவில் உள்ள 21–50 வயது வேலையற்றோருக்கு, குடும்ப ஆண்டு வருமானம் ₹1 லட்சம் வரை, வங்கிக் கடன் ₹1 லட்சம் வரை; 20% அரசு மானியம். மாணவர்கள் விலக்கு; தொழில் மற்றும் வங்கி மதிப்பீடு தேவை.",
      "hi": "लाइव रोजगार पंजीकृत 21–50 वर्ष बेरोजगार, पारिवारिक आय ₹1 लाख तक, बैंक ऋण ₹1 लाख तक; 20% सरकारी सब्सिडी। विद्यार्थी अपात्र; परियोजना व बैंक मूल्यांकन आवश्यक।"
    }
  },
  {
    "scheme": "kl-kesru",
    "id": "kl-kesru-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://employment.kerala.gov.in/en/kesru/",
    "section": "Published loan and subsidy terms",
    "checked": "2026-12-29",
    "summary": {
      "en": "Loan up to ₹1 lakh; 20% reimbursed government subsidy. Spouse or parent guarantor; own contribution not mandatory. Beneficiaries cannot receive unemployment dole but remain considered for regular vacancies.",
      "ta": "₹1 லட்சம் வரை கடன்; 20% அரசு மானியம். துணை/பெற்றோர் உத்தரவாதம்; தனிப்பங்களிப்பு கட்டாயமில்லை. வேலையின்மை உதவி பெறமுடியாது; நிரந்தர வேலைக்கு பரிசீலனை தொடரும்.",
      "hi": "ऋण ₹1 लाख तक, 20% सरकारी सब्सिडी। जीवनसाथी/अभिभावक गारंटर; स्वयं का अंशदान अनिवार्य नहीं। बेरोजगारी भत्ता नहीं, नियमित रिक्ति पर विचार जारी।"
    }
  },
  {
    "scheme": "kl-kesru",
    "id": "kl-kesru-documents",
    "topics": [
      "documents"
    ],
    "url": "https://employment.kerala.gov.in/en/kesru/",
    "section": "Department application guidance; confirm current enclosures",
    "checked": "2026-12-29",
    "summary": {
      "en": "Free KESRU form from registered Employment Exchange; Detailed proposed business/project report; Family income certificate from Village Officer; Live Employment Exchange registration record; confirm age, qualification and spouse/parent guarantor proof at the exchange",
      "ta": "பதிவு செய்த வேலைவாய்ப்பு அலுவலகத்தில் இலவச KESRU படிவம்; முன்மொழியப்பட்ட தொழில் திட்ட அறிக்கை; கிராம அலுவலர் குடும்ப வருமானச் சான்று; நடப்பு வேலைவாய்ப்பு பதிவு; வயது, கல்வி, துணை/பெற்றோர் உத்தரவாத ஆவணத்தை அலுவலகத்தில் உறுதிசெய்யவும்",
      "hi": "पंजीकृत रोजगार कार्यालय से निःशुल्क KESRU फॉर्म; प्रस्तावित व्यवसाय की विस्तृत परियोजना रिपोर्ट; ग्राम अधिकारी का पारिवारिक आय प्रमाण; लाइव रोजगार पंजीकरण; आयु, योग्यता और जीवनसाथी/अभिभावक गारंटर प्रमाण कार्यालय से जाँचें"
    }
  },
  {
    "scheme": "kl-kesru",
    "id": "kl-kesru-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://employment.kerala.gov.in/en/kesru/",
    "section": "Application guidance; verify current intake",
    "checked": "2026-12-29",
    "summary": {
      "en": "Collect and submit the prescribed form with project and income certificate at the Employment Exchange where registered. Eligible applications go to district scrutiny and District Committee for bank sanction; confirm current intake.",
      "ta": "பதிவு செய்த வேலைவாய்ப்பு அலுவலகத்தில் படிவம், தொழில் அறிக்கை, வருமானச் சான்றைச் சமர்ப்பிக்கவும். தகுதியான விண்ணப்பம் மாவட்ட ஆய்வு மற்றும் குழுவிற்கு வங்கி ஒப்புதலுக்குச் செல்லும்; நடப்பு சேர்க்கையை உறுதி செய்யவும்.",
      "hi": "जहाँ पंजीकृत हैं वहाँ फॉर्म, परियोजना रिपोर्ट और आय प्रमाण जमा करें। पात्र आवेदन जिला जाँच व समिति के माध्यम से बैंक स्वीकृति हेतु जाते हैं; वर्तमान आवेदन की पुष्टि करें।"
    }
  },
  {
    "scheme": "kl-job-club",
    "id": "kl-job-club-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://employment.kerala.gov.in/en/mpsc-jc/",
    "section": "Published scheme eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Group venture for 2–5 eligible registered unemployed members. Bank loan up to ₹10 lakh; subsidy 25% capped at ₹2 lakh; own contribution 10%. Normal age 21–45 with published category relaxation.",
      "ta": "2–5 தகுதியான பதிவு செய்த வேலையற்றோர் குழுத் தொழில். வங்கிக் கடன் ₹10 லட்சம் வரை; மானியம் 25%, அதிகபட்சம் ₹2 லட்சம்; தனிப்பங்களிப்பு 10%. வழக்கமான வயது 21–45; பிரிவு சலுகை உண்டு.",
      "hi": "2–5 पात्र पंजीकृत बेरोजगार सदस्यों का समूह उद्यम। बैंक ऋण ₹10 लाख तक; 25% सब्सिडी अधिकतम ₹2 लाख; 10% अंशदान। सामान्य आयु 21–45, निर्दिष्ट श्रेणी छूट।"
    }
  },
  {
    "scheme": "kl-job-club",
    "id": "kl-job-club-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://employment.kerala.gov.in/en/mpsc-jc/",
    "section": "Published loan and subsidy terms",
    "checked": "2026-12-29",
    "summary": {
      "en": "Group bank loan up to ₹10 lakh with 25% subsidy capped ₹2 lakh. 10% project contribution; joint liability and partnership agreement. Approval not automatic.",
      "ta": "குழு வங்கி கடன் ₹10 லட்சம் வரை, 25% மானியம் அதிகபட்சம் ₹2 லட்சம். 10% திட்டப் பங்களிப்பு; கூட்டு பொறுப்பு/கூட்டாண்மை ஒப்பந்தம்; தானியங்கு ஒப்புதல் இல்லை.",
      "hi": "समूह बैंक ऋण ₹10 लाख तक; 25% सब्सिडी अधिकतम ₹2 लाख। 10% अंशदान, संयुक्त देयता और साझेदारी समझौता; स्वीकृति स्वतः नहीं।"
    }
  },
  {
    "scheme": "kl-job-club",
    "id": "kl-job-club-documents",
    "topics": [
      "documents"
    ],
    "url": "https://employment.kerala.gov.in/en/mpsc-jc/",
    "section": "Department application guidance; confirm current enclosures",
    "checked": "2026-12-29",
    "summary": {
      "en": "Prescribed group application from registered Employment Exchange; Detailed group project report; Village Officer family income certificate; Signed partnership agreement of 2–5 members, with team leader and member particulars; Confirm skill, age/category proof and bank joint-account requirements",
      "ta": "பதிவு செய்த வேலைவாய்ப்பு அலுவலக குழு விண்ணப்பம்; விரிவான குழு தொழில் திட்ட அறிக்கை; கிராம அலுவலர் குடும்ப வருமானச் சான்று; 2–5 உறுப்பினர்கள் கையொப்பமிட்ட கூட்டாண்மை ஒப்பந்தம் மற்றும் குழுத் தலைவர்/உறுப்பினர் விவரம்; திறன், வயது/பிரிவு சான்று மற்றும் வங்கி கூட்டு கணக்கு விதிகளை உறுதிசெய்யவும்",
      "hi": "पंजीकृत रोजगार कार्यालय का समूह आवेदन; विस्तृत समूह परियोजना रिपोर्ट; ग्राम अधिकारी परिवार आय प्रमाण; 2–5 सदस्यों का हस्ताक्षरित साझेदारी समझौता व नेता/सदस्य विवरण; कौशल, आयु/श्रेणी प्रमाण व बैंक संयुक्त खाता नियम जाँचें"
    }
  },
  {
    "scheme": "kl-job-club",
    "id": "kl-job-club-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://employment.kerala.gov.in/en/mpsc-jc/",
    "section": "Application guidance; verify current intake",
    "checked": "2026-12-29",
    "summary": {
      "en": "Form a group of 2–5 eligible registrants, appoint leader and agree partnership; submit free form, report and income certificate at Employment Exchange. District scrutiny and committee decide bank sanction; if sanctioned, joint loan account and 10% project contribution are required.",
      "ta": "2–5 தகுதியான பதிவாளர்கள் குழு, தலைவர் மற்றும் கூட்டாண்மை அமைத்து இலவசப் படிவம், அறிக்கை, வருமானச் சான்றை அலுவலகத்தில் அளிக்கவும். மாவட்ட ஆய்வு/குழு வங்கி ஒப்புதலை முடிவு செய்யும்; ஒப்புதல் கிடைத்தால் கூட்டு கடன் கணக்கு மற்றும் 10% திட்டப் பங்களிப்பு தேவை.",
      "hi": "2–5 पात्र पंजीकृत व्यक्ति समूह, नेता और साझेदारी तय करके फॉर्म, रिपोर्ट व आय प्रमाण रोजगार कार्यालय में दें। जिला जाँच/समिति बैंक स्वीकृति तय करती है; स्वीकृति पर संयुक्त ऋण खाता व 10% परियोजना अंशदान आवश्यक।"
    }
  },
  {
    "scheme": "kl-saranya",
    "id": "kl-saranya-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://employment.kerala.gov.in/en/saranya/",
    "section": "Published scheme eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "For specified unemployed women in difficult circumstances with live Employment Exchange registration; family income up to ₹1 lakh. Normal age 18–55, unmarried women must have completed 30. Interest-free loan up to ₹50,000 with 50% subsidy capped ₹25,000; higher amount has separate terms.",
      "ta": "குறிப்பிட்ட நலிவுற்ற வேலையற்ற பெண்கள் நடப்பு வேலைவாய்ப்பு பதிவு, குடும்ப வருமானம் ₹1 லட்சம் வரை. பொதுவாக வயது 18–55, திருமணமாகாத பெண்களுக்கு 30 நிறைவு. வட்டியில்லா கடன் ₹50,000 வரை, 50% மானியம் அதிகபட்சம் ₹25,000; அதிகத் தொகைக்கு தனி விதி.",
      "hi": "निर्दिष्ट कठिन परिस्थिति की बेरोजगार महिलाएँ लाइव रोजगार पंजीकरण, पारिवारिक आय ₹1 लाख तक। सामान्य आयु 18–55, अविवाहित महिला 30 पूरी। ब्याजमुक्त ऋण ₹50,000 तक, 50% सब्सिडी अधिकतम ₹25,000; अधिक राशि की अलग शर्तें।"
    }
  },
  {
    "scheme": "kl-saranya",
    "id": "kl-saranya-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://employment.kerala.gov.in/en/saranya/",
    "section": "Published loan and subsidy terms",
    "checked": "2026-12-29",
    "summary": {
      "en": "Interest-free loan up to ₹50,000 with half subsidy capped ₹25,000; 60 monthly instalments. Excess over ₹50,000 has specified contribution and 3% flat interest conditions; obtain current sanction terms.",
      "ta": "₹50,000 வரை வட்டியில்லா கடன், பாதி மானியம் அதிகபட்சம் ₹25,000; 60 மாத தவணைகள். ₹50,000க்கு மேல் குறிப்பிட்ட பங்களிப்பு, 3% நிலையான வட்டி விதிகள்; நடப்பு ஒப்புதல் விதிகளைப் பெறவும்.",
      "hi": "₹50,000 तक ब्याजमुक्त ऋण, आधी सब्सिडी अधिकतम ₹25,000; 60 मासिक किस्तें। ₹50,000 से अधिक पर निर्दिष्ट अंशदान व 3% फ्लैट ब्याज शर्तें; वर्तमान स्वीकृति पूछें।"
    }
  },
  {
    "scheme": "kl-saranya",
    "id": "kl-saranya-documents",
    "topics": [
      "documents"
    ],
    "url": "https://employment.kerala.gov.in/wp-content/uploads/2020/12/Saranya-scheme-Guidelines.pdf#page=2",
    "section": "Official guidelines pp. 1–3, category-specific certificates; current department Saranya page and newer routes",
    "checked": "2026-12-29",
    "summary": {
      "en": "Prescribed Saranya application, live Employment Exchange registration, detailed project report and Village Officer family income certificate; Widow/non-remarriage or divorced/non-remarriage: obtain the applicable official status certificate as set out in the department guidelines; Never-married age 30+ route: birth or SSLC age certificate and Village Officer unmarried certificate; ST unmarried mother: Village Officer certificate showing community and status; Deserted or missing husband route: Tahsildar certificate and non-remarriage proof; confirm the current qualifying period and certificate with the exchange; For disability or spouse-bedridden categories, confirm the currently prescribed proof. The older guidelines also describe renewed no-remarriage proof if release is delayed and the prescribed undertaking before loan release.",
      "ta": "அரசு சரண்யா விண்ணப்பம், நடப்பு வேலைவாய்ப்பு பதிவு, விரிவான தொழில் திட்ட அறிக்கை, கிராம அலுவலரின் குடும்ப வருமானச் சான்று; விதவை/மறுமணம் செய்யாதவர் அல்லது விவாகரத்து/மறுமணம் செய்யாதவர்: துறை வழிகாட்டியின்படி பொருந்தும் நிலைச் சான்று; 30+ திருமணமாகாதவர்: பிறப்பு அல்லது SSLC வயதுச் சான்று, கிராம அலுவலரின் திருமணமாகாதவர் சான்று; ST திருமணமாகாத தாய்: சமூகம் மற்றும் நிலை காட்டும் கிராம அலுவலர் சான்று; கணவரால் கைவிடப்பட்டவர்/கணவர் காணாமற்போனவர்: வட்டாட்சியர் சான்று, மறுமணம் செய்யாத ஆதாரம்; தற்போதைய கால விதி மற்றும் சான்றை அலுவலகத்தில் உறுதி; மாற்றுத்திறன் அல்லது படுக்கையிலுள்ள கணவர் பிரிவுக்கு நடப்பு சான்றை உறுதிசெய்யவும். கடன் தாமதமானால் புதுப்பித்த மறுமணமின்மை சான்று மற்றும் கடன் விடுவிக்கும் முன் உரிய உறுதிமொழியும் பழைய வழிகாட்டியில் உள்ளன.",
      "hi": "निर्धारित शरण्य आवेदन, लाइव रोजगार कार्यालय पंजीकरण, विस्तृत परियोजना रिपोर्ट तथा ग्राम अधिकारी का पारिवारिक आय प्रमाणपत्र; विधवा/पुनर्विवाह न किया हो या तलाकशुदा/पुनर्विवाह न किया हो: विभागीय दिशानिर्देश अनुसार लागू स्थिति प्रमाणपत्र; 30+ अविवाहित: जन्म या SSLC आयु प्रमाण और ग्राम अधिकारी का अविवाहित प्रमाणपत्र; ST अविवाहित माँ: समुदाय व स्थिति दर्शाने वाला ग्राम अधिकारी प्रमाण; परित्यक्ता या पति लापता: तहसीलदार प्रमाण और पुनर्विवाह न करने का प्रमाण; वर्तमान अवधि एवं प्रमाण कार्यालय से जाँचें; दिव्यांग या बिस्तर पर आश्रित पति वाले वर्ग हेतु वर्तमान प्रमाण जाँचें। पुराने दिशानिर्देश में ऋण देर होने पर नया पुनर्विवाह न करने का प्रमाण एवं ऋण जारी होने से पूर्व निर्धारित घोषणा भी है।"
    }
  },
  {
    "scheme": "kl-saranya",
    "id": "kl-saranya-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://employment.kerala.gov.in/en/saranya/",
    "section": "Application guidance; verify current intake",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ask the registered Employment Exchange which Saranya category applies, collect free form and required certificates. Submit project and family income proof for district scrutiny and committee sanction; do not treat subsidy as guaranteed cash.",
      "ta": "பதிவு செய்த அலுவலகத்தில் பொருந்தும் சரண்யா பிரிவு, இலவசப் படிவம், சான்றுகளை உறுதிசெய்யவும். தொழில் மற்றும் வருமானச் சான்றை மாவட்ட ஆய்வு/குழு ஒப்புதலுக்குச் சமர்ப்பிக்கவும்; மானியம் உறுதியான பணமல்ல.",
      "hi": "पंजीकृत कार्यालय से लागू सरन्या श्रेणी, फॉर्म व प्रमाण पूछें। परियोजना व आय प्रमाण जिला जाँच/समिति स्वीकृति हेतु दें; सब्सिडी निश्चित नकद नहीं।"
    }
  },
  {
    "scheme": "kl-kaivalya",
    "id": "kl-kaivalya-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://employment.kerala.gov.in/en/kaivalya/",
    "section": "Published scheme eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Vocational guidance, training, exam coaching and interest-free self-employment loan for registered persons with disabilities. Department scheme page lists age 21–60 and income up to ₹2 lakh for loan; citizen charter lists a different upper age, so confirm current rule. ₹50,000 basic loan, up to ₹1 lakh based on viability, 50% subsidy.",
      "ta": "மாற்றுத்திறனாளர் பதிவாளர்களுக்கு வழிகாட்டல், திறன்/தேர்வுப் பயிற்சி, வட்டியில்லா சுயதொழில் கடன். துறை பக்கத்தில் கடனுக்கு 21–60 வயது, வருமானம் ₹2 லட்சம் வரை; குடிமக்கள் சாசனத்தில் வேறு உச்ச வயது இருப்பதால் தற்போதைய விதியை உறுதி செய்யவும். ₹50,000 அடிப்படைக் கடன்; தொழில் சாத்தியமெனில் ₹1 லட்சம், 50% மானியம்.",
      "hi": "पंजीकृत दिव्यांगों हेतु मार्गदर्शन, प्रशिक्षण, परीक्षा कोचिंग व ब्याजमुक्त स्वरोजगार ऋण। विभाग योजना पृष्ठ आयु 21–60 और आय ₹2 लाख तक बताता है; नागरिक चार्टर में अलग ऊपरी आयु, वर्तमान नियम जाँचें। ₹50,000 मूल ऋण, व्यवहार्यता पर ₹1 लाख तक, 50% सब्सिडी।"
    }
  },
  {
    "scheme": "kl-kaivalya",
    "id": "kl-kaivalya-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://employment.kerala.gov.in/en/kaivalya/",
    "section": "Published loan and subsidy terms",
    "checked": "2026-12-29",
    "summary": {
      "en": "Separate vocational guidance, capacity-building, exam coaching and interest-free enterprise loan; ₹50,000 basic loan, up to ₹1 lakh subject to viability, half subsidy. Loan recipient not eligible for unemployment assistance.",
      "ta": "தனி தொழில்நெறி, திறன், தேர்வு பயிற்சி மற்றும் வட்டியில்லா தொழில் கடன்; அடிப்படை ₹50,000, சாத்தியமெனில் ₹1 லட்சம், பாதி மானியம். கடன் பெற்றவர் வேலையின்மை உதவி பெறமுடியாது.",
      "hi": "अलग मार्गदर्शन, क्षमता निर्माण, परीक्षा कोचिंग व ब्याजमुक्त उद्यम ऋण; मूल ₹50,000, व्यवहार्यता पर ₹1 लाख, आधी सब्सिडी। ऋण लाभार्थी बेरोजगारी सहायता के पात्र नहीं।"
    }
  },
  {
    "scheme": "kl-kaivalya",
    "id": "kl-kaivalya-documents",
    "topics": [
      "documents"
    ],
    "url": "https://employment.kerala.gov.in/wp-content/uploads/2020/12/Kaivalya_Application_Form.pdf#page=1",
    "section": "Official Kaivalya personal details form pp. 1–2; department self-employment guidance",
    "checked": "2026-12-29",
    "summary": {
      "en": "Official Kaivalya application with applicant photograph attested by the Employment Officer; live registration details; Disability and income evidence as required by the exchange; form records annual family income and current disability pension or other assistance; Details of education, technical qualifications, skills training and desired self-employment project or joint venture; check exact supporting copies at the exchange; Official application asks for bank account details; do not enter account numbers or identity documents in JanMitra.",
      "ta": "அரசு கைவல்யா விண்ணப்பம், வேலைவாய்ப்பு அலுவலர் சான்றளிக்கும் விண்ணப்பதாரர் புகைப்படம்; நடப்பு பதிவு விவரம்; அலுவலகம் கோரும் மாற்றுத்திறன் மற்றும் வருமான ஆதாரம்; குடும்ப ஆண்டு வருமானம், பெறும் மாற்றுத்திறன் ஓய்வூதியம்/பிற உதவி விவரங்கள் படிவத்தில்; படிப்பு, தொழில்நுட்ப தகுதி, திறன் பயிற்சி, சுயதொழில் அல்லது கூட்டுத் தொழில் விவரம்; தேவையான நகல்களை அலுவலகத்தில் கேளுங்கள்; அரசுப் படிவத்தில் வங்கிக் கணக்கு விவரம் கேட்கப்படுகிறது; JanMitraவில் கணக்கு எண்கள் அல்லது அடையாள ஆவணங்களை அளிக்க வேண்டாம்.",
      "hi": "सरकारी कैवल्य आवेदन, रोजगार अधिकारी द्वारा सत्यापित आवेदक फोटो और लाइव पंजीकरण विवरण; कार्यालय के अनुसार दिव्यांगता और आय प्रमाण; फॉर्म में वार्षिक पारिवारिक आय और वर्तमान दिव्यांग पेंशन/अन्य सहायता दर्ज होती है; शिक्षा, तकनीकी योग्यता, कौशल प्रशिक्षण तथा स्वरोजगार या संयुक्त उद्यम का विवरण; आवश्यक प्रतियाँ कार्यालय से पूछें; सरकारी आवेदन में बैंक विवरण माँगा गया है; JanMitra में खाता संख्या या पहचान दस्तावेज न दें।"
    }
  },
  {
    "scheme": "kl-kaivalya",
    "id": "kl-kaivalya-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://employment.kerala.gov.in/en/kaivalya/",
    "section": "Application guidance; verify current intake",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ask Employment Exchange for applicable coaching or loan component; for loan download the official form. Confirm the current age limit, disability and family income proof, project viability and close-relative co-beneficiary route if necessary.",
      "ta": "பொருந்தும் பயிற்சி அல்லது கடன் பிரிவை வேலைவாய்ப்பு அலுவலகத்தில் கேட்டு, கடனுக்கான அரசு படிவத்தைப் பெறவும். நடப்பு வயது வரம்பு, மாற்றுத்திறன்/வருமானச் சான்று, தொழில் சாத்தியம், தேவைப்பட்டால் நெருங்கிய உறவினர் இணைப் பயனாளர் வழியை உறுதி செய்யவும்.",
      "hi": "रोजगार कार्यालय से लागू प्रशिक्षण या ऋण घटक पूछें; ऋण हेतु सरकारी फॉर्म लें। वर्तमान आयु, दिव्यांगता/आय प्रमाण, परियोजना व्यवहार्यता और जरूरत पर निकट संबंधी सह-लाभार्थी मार्ग जाँचें।"
    }
  },
  {
    "scheme": "kl-navajeevan",
    "id": "kl-navajeevan-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://spb.kerala.gov.in/sites/default/files/2026-01/ER%202025%20Volume1%20Eng%20final.pdf#page=424",
    "section": "Published scheme eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Registered senior applicants aged 50–65 can seek self-employment bank loan up to ₹50,000; 25% reimbursement subsidy capped at ₹12,500 in the Kerala Economic Review 2025. Current intake and full rules need confirmation.",
      "ta": "வேலைவாய்ப்பு பதிவு செய்த 50–65 வயதினர் சுயதொழில் வங்கிக் கடன் ₹50,000 வரை கோரலாம்; கேரள பொருளாதார ஆய்வு 2025 படி 25% மானியம் அதிகபட்சம் ₹12,500. நடப்பு விண்ணப்பம், முழு விதிகளை உறுதி செய்யவும்.",
      "hi": "पंजीकृत 50–65 वर्ष के वरिष्ठ स्वरोजगार हेतु बैंक ऋण ₹50,000 तक माँग सकते हैं; केरल आर्थिक समीक्षा 2025 में 25% सब्सिडी अधिकतम ₹12,500। वर्तमान आवेदन और पूरी शर्तें जाँचें।"
    }
  },
  {
    "scheme": "kl-navajeevan",
    "id": "kl-navajeevan-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://spb.kerala.gov.in/sites/default/files/2026-01/ER%202025%20Volume1%20Eng%20final.pdf#page=424",
    "section": "Published loan and subsidy terms",
    "checked": "2026-12-29",
    "summary": {
      "en": "Economic Review 2025 specifies bank loan up to ₹50,000 with 25% reimbursed, maximum subsidy ₹12,500, not an unconditional grant. Confirm current funding/intake.",
      "ta": "பொருளாதார ஆய்வு 2025: வங்கிக் கடன் ₹50,000 வரை, 25% மானியம் அதிகபட்சம் ₹12,500; நிபந்தனையற்ற பணமல்ல. நடப்பு நிதி/விண்ணப்பம் உறுதி செய்யவும்.",
      "hi": "आर्थिक समीक्षा 2025: बैंक ऋण ₹50,000 तक; 25% प्रतिपूर्ति अधिकतम ₹12,500, बिना शर्त अनुदान नहीं। वर्तमान निधि/आवेदन जाँचें।"
    }
  },
  {
    "scheme": "kl-navajeevan",
    "id": "kl-navajeevan-documents",
    "topics": [
      "documents"
    ],
    "url": "https://employment.kerala.gov.in/wp-content/uploads/2021/01/U1-Navajeevan-Application-Form-dtd-18-11-2020-NEW.pdf#page=1",
    "section": "Official form 1 pp. 1–3; form 2 project report; check current extra enclosures",
    "checked": "2026-12-29",
    "summary": {
      "en": "Official Navajeevan Form 1, photograph taken within the last six months, date of birth and Employment Exchange registration/renewal record; Village Officer income certificate (check the current individual-income rule with the exchange); Details of proposed self-employment, project report in Form 2, qualifications and relevant experience; The official form asks for Aadhaar, voter ID, ration card and bank account/IFSC information; provide only through the official office. Confirm which supporting copies are needed.",
      "ta": "அரசு நவஜீவன் படிவம் 1, கடந்த ஆறு மாதத்திற்குள் எடுத்த புகைப்படம், பிறந்த தேதி, வேலைவாய்ப்பு அலுவலக பதிவு/புதுப்பிப்பு; கிராம அலுவலரின் வருமானச் சான்று (தற்போதைய தனிநபர் வருமான விதியை அலுவலகத்தில் உறுதி செய்யவும்); திட்டமிட்ட சுயதொழில் விவரம், படிவம் 2 திட்ட அறிக்கை, கல்வி மற்றும் பொருந்தும் அனுபவம்; அரசுப் படிவத்தில் ஆதார், வாக்காளர் அட்டை, குடும்ப அட்டை, வங்கிக் கணக்கு/IFSC விவரங்கள் கேட்கப்படுகின்றன; அரசு அலுவலகத்தில் மட்டும் அளிக்கவும். தேவையான நகல்களை உறுதி செய்யவும்.",
      "hi": "आधिकारिक नवजीवन फॉर्म 1, पिछले छह माह की फोटो, जन्म तिथि और रोजगार कार्यालय पंजीकरण/नवीनीकरण रिकॉर्ड; ग्राम अधिकारी का आय प्रमाणपत्र (वर्तमान व्यक्तिगत आय नियम कार्यालय से जाँचें); प्रस्तावित स्वरोजगार, फॉर्म 2 परियोजना रिपोर्ट, योग्यता और संबंधित अनुभव; सरकारी फॉर्म में आधार, मतदाता पहचान, राशन कार्ड और बैंक खाता/IFSC की जानकारी माँगी गई है; केवल सरकारी कार्यालय में दें। आवश्यक प्रतियों की पुष्टि करें।"
    }
  },
  {
    "scheme": "kl-navajeevan",
    "id": "kl-navajeevan-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://employment.kerala.gov.in/wp-content/uploads/2021/01/U1-Navajeevan-Application-Form-dtd-18-11-2020-NEW.pdf#page=1",
    "section": "Application guidance; verify current intake",
    "checked": "2026-12-29",
    "summary": {
      "en": "Download the listed Navajeevan form and ask your registered Employment Exchange about current intake. Verify further eligibility, documents, project and lender sanction before considering the subsidy.",
      "ta": "பட்டியலிட்ட நவஜீவன் படிவம் பெற்று பதிவு செய்த அலுவலகத்தில் நடப்பு விண்ணப்பத்தை கேளுங்கள். மானியம் கருதும் முன் கூடுதல் தகுதி, ஆவணங்கள், திட்டம், வங்கி ஒப்புதலை உறுதிசெய்யவும்.",
      "hi": "नवजीवन फॉर्म डाउनलोड कर पंजीकृत रोजगार कार्यालय से वर्तमान आवेदन पूछें। सब्सिडी से पहले अतिरिक्त पात्रता, प्रमाण, परियोजना और बैंक स्वीकृति जाँचें।"
    }
  },
  {
    "scheme": "kl-kaivalya",
    "id": "kl-kaivalya-age-conflict",
    "topics": [
      "age",
      "status"
    ],
    "url": "https://employment.kerala.gov.in/%E0%B4%AA%E0%B5%97%E0%B4%B0%E0%B4%BE%E0%B4%B5%E0%B4%95%E0%B4%BE%E0%B4%B6-%E0%B4%B0%E0%B5%87%E0%B4%96/10/",
    "section": "Citizen charter page 10 versus department Kaivalya page",
    "checked": "2026-12-29",
    "summary": {
      "en": "The Malayalam charter lists ages 21–55 while the scheme page lists 21–60. Do not settle entitlement from the age alone; ask the Exchange which rule currently applies.",
      "ta": "மலையாள சாசனம் 21–55 எனவும் திட்டப் பக்கம் 21–60 எனவும் காட்டுகிறது. வயதால் மட்டும் தகுதி முடிவு செய்யாமல் தற்போதைய விதியை அலுவலகத்தில் உறுதிசெய்யவும்.",
      "hi": "मलयालम चार्टर 21–55 जबकि योजना पृष्ठ 21–60 बताता है। सिर्फ आयु से पात्रता तय न करें; कार्यालय से वर्तमान नियम पूछें।"
    }
  },
  {
    "scheme": "kl-navajeevan",
    "id": "kl-navajeevan-go",
    "topics": [
      "eligibility"
    ],
    "url": "https://employment.kerala.gov.in/wp-content/uploads/2021/03/navajeevan-GO.pdf#page=1",
    "section": "Government order 2020",
    "checked": "2026-12-29",
    "summary": {
      "en": "Government order approves a self-employment scheme for jobless registered applicants aged 50–65; detailed rules to be supplied separately. Do not infer a current income threshold.",
      "ta": "அரசாணை 50–65 வயது பதிவு செய்த வேலையற்றோருக்கான சுயதொழில் திட்டத்தை ஒப்புக்கொள்கிறது; விரிவான விதி தனியாக. நடப்பு வருமான வரம்பை ஊகிக்க வேண்டாம்.",
      "hi": "शासनादेश 50–65 वर्ष के पंजीकृत बेरोजगारों हेतु स्वरोजगार योजना स्वीकृत करता है; विस्तृत नियम अलग हैं। वर्तमान आय सीमा का अनुमान न लगाएँ।"
    }
  },
  {
    "scheme": "kl-kasp",
    "id": "kl-kasp-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://sha.kerala.gov.in/?page_id=1129",
    "section": "SHA FAQ",
    "checked": "2026-12-29",
    "summary": {
      "en": "Eligible recorded families can claim up to ₹5 lakh for approved hospital treatment under PMJAY-KASP; check the hospital KASP counter and package. Age or pre-existing illness alone does not bar coverage under this route.",
      "ta": "பதிவான தகுதி குடும்பம் PMJAY-KASP அங்கீகரித்த மருத்துவ சிகிச்சைக்கு ₹5 லட்சம் வரை கோரலாம்; மருத்துவமனை KASP மையத்தில் தொகுப்பை உறுதிசெய்யவும். வயது/ஏற்கெனவே உள்ள நோய் மட்டுமே தடையல்ல.",
      "hi": "दर्ज पात्र परिवार PMJAY-KASP में स्वीकृत अस्पताल उपचार हेतु ₹5 लाख तक दावा कर सकता है; अस्पताल KASP काउंटर पर पैकेज जाँचें। सिर्फ आयु/पूर्व रोग बाधा नहीं।"
    }
  },
  {
    "scheme": "kl-kasp",
    "id": "kl-kasp-list",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://sha.kerala.gov.in/?page_id=1129",
    "section": "Existing beneficiary list and new enrolment",
    "checked": "2026-12-29",
    "summary": {
      "en": "The FAQ describes RSBY/CHIS eligible households or approved SECC cases. A new card cannot be assumed available just from income; verify current household listing and any new announced enrolment route.",
      "ta": "FAQ RSBY/CHIS தகுதி குடும்பம் அல்லது ஒப்புதல் பெற்ற SECC வழியைக் குறிப்பிடுகிறது. வருமானத்தால் மட்டும் புதிய அட்டை கிடைக்கும் என ஊகிக்க முடியாது; நடப்பு குடும்பப் பதிவு/புதிய சேர்க்கை அறிவிப்பை உறுதி செய்யவும்.",
      "hi": "FAQ RSBY/CHIS पात्र परिवार या स्वीकृत SECC मामले बताता है। केवल आय से नया कार्ड उपलब्ध न मानें; वर्तमान सूची व नई नामांकन घोषणा जाँचें।"
    }
  },
  {
    "scheme": "kl-kasp",
    "id": "kl-kasp-epep-route",
    "topics": [
      "eligibility",
      "status",
      "apply"
    ],
    "url": "https://sha.kerala.gov.in/wp-content/uploads/2024/05/2205-EPEPKASP-guidelines.pdf#page=4",
    "section": "G.O.(Rt)2205/2022/H&FWD, 11 Sep 2022, annexure Steps 1 and 3",
    "checked": "2026-12-30",
    "summary": {
      "en": "The 11 September 2022 order directed health institutions and local government to register officially identified extremely poor families in e-health and KASP. If on that official roster, confirm current enrolment with the local body or health institution; income alone does not establish coverage.",
      "ta": "11 செப்டம்பர் 2022 அரசாணை, அரசு அடையாளம் கண்ட மிகுந்த வறுமை ஒழிப்புத் திட்டக் குடும்பங்களை e-health மற்றும் KASPல் பதிவு செய்ய உள்ளாட்சி மற்றும் சுகாதார நிறுவனங்களுக்கு அறிவுறுத்தியது. அந்த அதிகாரப்பூர்வ பட்டியலில் இருந்தால் நடப்பு பதிவை உள்ளாட்சி அல்லது சுகாதார நிறுவனத்தில் உறுதி செய்யவும்; வருமானம் மட்டும் தகுதியல்ல.",
      "hi": "11 सितंबर 2022 के आदेश ने स्थानीय निकाय व स्वास्थ्य संस्थानों को आधिकारिक रूप से चिह्नित अत्यंत गरीब परिवारों को ई-हेल्थ और KASP में दर्ज करने का निर्देश दिया। उस सूची में हों तो वर्तमान नामांकन स्थानीय निकाय या स्वास्थ्य संस्था से जाँचें; सिर्फ आय से कवरेज तय नहीं।"
    }
  },
  {
    "scheme": "kl-kasp",
    "id": "kl-kasp-docs",
    "topics": [
      "documents"
    ],
    "url": "https://sha.kerala.gov.in/wp-content/uploads/2023/10/SC.pdf#page=10",
    "section": "Schedule 4 beneficiary identification",
    "checked": "2026-12-29",
    "summary": {
      "en": "At the official identification point, Aadhaar or alternative accepted government ID and ration card or accepted family ID (such as RSBY card or government-certified members list) are checked against beneficiary records. Confirm current alternatives with the official operator.",
      "ta": "அரசு அடையாள மையத்தில் ஆதார் அல்லது ஏற்கப்படும் அரசு அடையாளம், குடும்ப அட்டை அல்லது ஏற்கப்படும் குடும்ப ஆவணம் (RSBY அட்டை அல்லது அரசு உறுதிப்படுத்திய உறுப்பினர் பட்டியல்) பதிவுடன் சரிபார்க்கப்படும். நடப்பு மாற்று ஆவணங்களை அலுவலரிடம் உறுதி செய்யவும்.",
      "hi": "आधिकारिक पहचान केंद्र पर आधार या स्वीकृत वैकल्पिक सरकारी ID और राशन कार्ड या स्वीकृत परिवार ID (जैसे RSBY कार्ड या सरकारी प्रमाणित सदस्य सूची) का रिकॉर्ड से मिलान होता है। वर्तमान विकल्प ऑपरेटर से जाँचें।"
    }
  },
  {
    "scheme": "kl-kasp",
    "id": "kl-kasp-apply",
    "topics": [
      "apply"
    ],
    "url": "https://sha.kerala.gov.in/wp-content/uploads/2023/10/SC.pdf#page=10",
    "section": "Schedule 4 approval flow",
    "checked": "2026-12-29",
    "summary": {
      "en": "The official operator searches beneficiary list, matches identity and family proof, submits for SHA approval and issues verification e-card if approved. Check the hospital help desk; JanMitra does not access the government list.",
      "ta": "அரசு அலுவலர் பயனாளர் பட்டியலைத் தேடி அடையாள/குடும்பச் சான்றை இணைத்து SHA ஒப்புதலுக்கு அளித்து ஒப்புதல் கிடைத்தால் மின்னட்டை வழங்குவார். மருத்துவ உதவி மையத்தை அணுகவும்; ஜன்மித்ராவுக்கு அரசு பட்டியல் அணுகல் இல்லை.",
      "hi": "ऑपरेटर लाभार्थी सूची खोजकर पहचान/परिवार प्रमाण का मिलान, SHA स्वीकृति और अनुमोदन पर ई-कार्ड देता है। अस्पताल सहायता केंद्र जाएँ; JanMitra सरकारी सूची नहीं देखता।"
    }
  },
  {
    "scheme": "ka-yuva-nidhi",
    "id": "ka-yn-elig",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://cdn.s3waas.gov.in/s386b122d4358357d834a87ce618a55de0/uploads/2026/06/17809193916774.pdf#page=1",
    "section": "Yuvanidhi eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Karnataka domicile, eligible degree/diploma passing cohort, at least six months unemployed; employed, self-employed and higher-education students are excluded. Current cohorts must be checked.",
      "ta": "கர்நாடக இருப்பிடம், தகுதியான பட்டம்/டிப்ளமோ தேர்ச்சி ஆண்டு, குறைந்தது ஆறு மாத வேலையின்மை; வேலை, சுயதொழில், உயர்கல்வி விலக்கு.",
      "hi": "कर्नाटक अधिवास, पात्र डिग्री/डिप्लोमा उत्तीर्ण वर्ष, कम से कम छह माह बेरोजगारी; नौकरी, स्वरोजगार व उच्च शिक्षा अपात्र।"
    }
  },
  {
    "scheme": "ka-yuva-nidhi",
    "id": "ka-yn-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://cdn.s3waas.gov.in/s386b122d4358357d834a87ce618a55de0/uploads/2026/06/17809193916774.pdf#page=1",
    "section": "Yuvanidhi benefit",
    "checked": "2026-12-29",
    "summary": {
      "en": "Graduates may receive ₹3,000 monthly and diploma holders ₹1,500, up to two years or until employment, whichever comes first.",
      "ta": "பட்டதாரி ₹3,000, டிப்ளமோ ₹1,500 மாதம்; இரண்டு ஆண்டுகள் அல்லது வேலை கிடைக்கும் வரை.",
      "hi": "डिग्री ₹3,000 और डिप्लोमा ₹1,500 मासिक; दो वर्ष या नौकरी मिलने तक।"
    }
  },
  {
    "scheme": "ka-yuva-nidhi",
    "id": "ka-yn-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://cdn.s3waas.gov.in/s386b122d4358357d834a87ce618a55de0/uploads/2026/06/17809193916774.pdf#page=1",
    "section": "Yuvanidhi application",
    "checked": "2026-12-29",
    "summary": {
      "en": "The government note lists SSLC/PUC marks cards, degree/diploma certificate and bank details for the Seva Sindhu application. Confirm complete current requirements before submitting.",
      "ta": "SSLC/PUC மதிப்பெண் அட்டை, பட்டம்/டிப்ளமோ சான்று, வங்கி விவரம் அரசு குறிப்பில் உள்ளன; நடப்பு முழுப் பட்டியலை உறுதிசெய்யவும்.",
      "hi": "सरकारी नोट में SSLC/PUC अंकपत्र, डिग्री/डिप्लोमा प्रमाणपत्र व बैंक विवरण हैं; पूरी वर्तमान सूची जाँचें।"
    }
  },
  {
    "scheme": "ka-anna-bhagya",
    "id": "ka-ab-elig",
    "topics": [
      "eligibility"
    ],
    "url": "https://bengaluruurban.nic.in/en/scheme/anna-bhagya/",
    "section": "Beneficiary and application",
    "checked": "2026-12-29",
    "summary": {
      "en": "Valid BPL/PHH and AAY ration-card households are the route; a missing card must be handled through the ration-card service. JanMitra cannot verify that official record.",
      "ta": "BPL/PHH, AAY அட்டை குடும்பங்களுக்கான வழி; அட்டை இல்லையெனில் குடும்ப அட்டை சேவை. JanMitra அரசு பதிவைச் சரிபார்க்காது.",
      "hi": "BPL/PHH व AAY परिवारों का मार्ग; कार्ड न हो तो राशन कार्ड सेवा। JanMitra सरकारी रिकॉर्ड नहीं जाँचता।"
    }
  },
  {
    "scheme": "ka-anna-bhagya",
    "id": "ka-ab-benefit",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://kla.kar.nic.in/council/houseproceedings/158/debates06032026.pdf#page=158",
    "section": "2026 budget statement and current district scheme page",
    "checked": "2026-12-29",
    "summary": {
      "en": "Additional food support has changed from DBT to rice, with a food-kit transition announced in 2026. Check current entitlements rather than assuming the old ₹170 payment or fixed rice quantity.",
      "ta": "கூடுதல் உணவு உதவி பணப் பரிமாற்றத்திலிருந்து அரிசியாக மாறியது; 2026 உணவுப் பொருள் தொகுப்பு அறிவிப்பு உள்ளது. பழைய ₹170 அல்லது குறிப்பிட்ட அரிசி அளவை உறுதி எனக் கருத வேண்டாம்.",
      "hi": "अतिरिक्त खाद्य सहायता DBT से चावल में बदली; 2026 में खाद्य किट की घोषणा हुई। पुराने ₹170 या निश्चित चावल मात्रा को वर्तमान न मानें।"
    }
  },
  {
    "scheme": "ka-anna-bhagya",
    "id": "ka-ab-docs",
    "topics": [
      "documents"
    ],
    "url": "https://bengaluruurban.nic.in/en/scheme/anna-bhagya/",
    "section": "New ration card documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "For a new card the district lists address/domicile proof, family-member Aadhaar and income certificate. Existing cardholders should check their current record; these are not repeat documents for each ration collection.",
      "ta": "புதிய அட்டைக்கு இருப்பிடச் சான்று, குடும்ப உறுப்பினர் ஆதார், வருமானச் சான்று; ஒவ்வொரு ரேஷன் பெறவும் இவை மீண்டும் தேவையெனக் கருத வேண்டாம்.",
      "hi": "नए कार्ड हेतु निवास प्रमाण, परिवार सदस्यों का आधार व आय प्रमाण; हर राशन उठान के लिए इन्हें फिर जरूरी न मानें।"
    }
  },
  {
    "scheme": "ka-anna-bhagya",
    "id": "ka-ab-apply",
    "topics": [
      "apply"
    ],
    "url": "https://www.ahara.karnataka.gov.in/Home/Home",
    "section": "Official ration services and grievance",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use Ahara for card status or official ration services; verify whether new applications are currently accepted rather than relying on rumours. Existing ration issues: 1967.",
      "ta": "ஆஹாராவில் அட்டை நிலை, அரசு சேவை; புதிய விண்ணப்பம் ஏற்கப்படுகிறதா உறுதி செய்யவும். ரேஷன் பிரச்சினை: 1967.",
      "hi": "आहारा से कार्ड स्थिति व सेवा; नए आवेदन स्वीकार होने की पुष्टि करें। राशन समस्या: 1967।"
    }
  },
  {
    "scheme": "ka-udyogini",
    "id": "ka-ud-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://bangalorerural.nic.in/en/karnataka-state-women-development-corporation/",
    "section": "KSWDC district description",
    "checked": "2026-12-29",
    "summary": {
      "en": "KSWDC assists women with bank-linked business subsidies and entrepreneurship development training following bank sanction; not an unconditional cash grant.",
      "ta": "வங்கி ஒப்புதலுக்குப் பின் பெண்களுக்கு தொழில் மானியம் மற்றும் தொழில்முனைவு பயிற்சி; நிபந்தனையற்ற பணம் அல்ல.",
      "hi": "बैंक स्वीकृति के बाद महिला उद्यम सब्सिडी व प्रशिक्षण; बिना शर्त नकद अनुदान नहीं।"
    }
  },
  {
    "scheme": "ka-udyogini",
    "id": "ka-ud-conflict",
    "topics": [
      "eligibility",
      "age",
      "income",
      "status"
    ],
    "url": "https://web.umang.gov.in/landing/scheme/detail/udyogini-scheme_us.html",
    "section": "UMANG versus Bangalore Rural KSWDC (2018)",
    "checked": "2026-12-29",
    "summary": {
      "en": "UMANG lists ages 18–55 and general family income below ₹1.5 lakh; the 2018 district page lists 18–45 and ₹40,000. Current KSWDC order must settle these and category-dependent subsidy amounts; no automatic eligibility.",
      "ta": "UMANG 18–55, பொது வருமானம் ₹1.5 லட்சத்திற்குக் கீழ்; 2018 மாவட்டப் பக்கம் 18–45, ₹40,000. நடப்பு KSWDC விதி உறுதி செய்ய வேண்டும்; தானியங்கி தகுதி இல்லை.",
      "hi": "UMANG आयु 18–55, सामान्य आय ₹1.5 लाख से कम; 2018 जिला पृष्ठ 18–45, ₹40,000। वर्तमान KSWDC नियम से पुष्टि; स्वतः पात्रता नहीं।"
    }
  },
  {
    "scheme": "ka-udyogini",
    "id": "ka-ud-docs",
    "topics": [
      "documents"
    ],
    "url": "https://web.umang.gov.in/landing/scheme/detail/udyogini-scheme_us.html",
    "section": "UMANG documents list",
    "checked": "2026-12-29",
    "summary": {
      "en": "Scheme-specific list includes photographs, ration/voter ID, income and applicable SC/ST certificate, activity training/experience certificate, DPR and capital-cost quotations. Confirm current prescribed checklist.",
      "ta": "புகைப்படம், குடும்ப/வாக்காளர் அட்டை, வருமானம், பொருந்தும் SC/ST சான்று, பயிற்சி/அனுபவம், திட்ட அறிக்கை, முதலீட்டு விலைப்புள்ளி; நடப்பு பட்டியல் உறுதி செய்யவும்.",
      "hi": "फोटो, राशन/मतदाता ID, आय व लागू SC/ST प्रमाण, प्रशिक्षण/अनुभव, DPR व पूंजीगत लागत कोटेशन; वर्तमान सूची जाँचें।"
    }
  },
  {
    "scheme": "ka-udyogini",
    "id": "ka-ud-apply",
    "topics": [
      "apply"
    ],
    "url": "https://bangalorerural.nic.in/en/karnataka-state-women-development-corporation/",
    "section": "District KSWDC bank sanction and EDP",
    "checked": "2026-12-29",
    "summary": {
      "en": "District Women and Child Development office can confirm the current application route and EDP requirement. Bank assessment and sanction precede subsidy; the old page does not establish a current application window.",
      "ta": "மாவட்ட அலுவலகம் நடப்பு விண்ணப்பம், EDP விதி உறுதி செய்யும். மானியத்திற்கு முன் வங்கி மதிப்பீடு, ஒப்புதல்; பழைய பக்கம் நடப்பு விண்ணப்பத்தை உறுதிப்படுத்தவில்லை.",
      "hi": "जिला कार्यालय वर्तमान आवेदन व EDP शर्त जाँचे। सब्सिडी से पहले बैंक मूल्यांकन व स्वीकृति; पुराना पृष्ठ वर्तमान आवेदन नहीं सिद्ध करता।"
    }
  },
  {
    "scheme": "ka-shakti",
    "id": "ka-shakti-docs",
    "topics": [
      "documents"
    ],
    "url": "https://cdn.s3waas.gov.in/s386b122d4358357d834a87ce618a55de0/uploads/2026/06/17809193916774.pdf#page=1",
    "section": "Shakti residency ID",
    "checked": "2026-12-29",
    "summary": {
      "en": "Carry original or DigiLocker accepted government photo ID showing Karnataka residence, such as Aadhaar, voter card or driving licence. Confirm operator requirements.",
      "ta": "கர்நாடக இருப்பிடம் உள்ள ஆதார், வாக்காளர் அட்டை, ஓட்டுநர் உரிமம் போன்ற அசல் அல்லது DigiLocker அரசு புகைப்பட அட்டை; கழக விதி உறுதி செய்யவும்.",
      "hi": "कर्नाटक निवास वाला आधार, मतदाता ID या ड्राइविंग लाइसेंस जैसा मूल या DigiLocker सरकारी फोटो ID; निगम नियम जाँचें।"
    }
  },
  {
    "scheme": "ka-shakti",
    "id": "ka-shakti-scope",
    "topics": [
      "eligibility",
      "benefit",
      "apply"
    ],
    "url": "https://cdn.s3waas.gov.in/s386b122d4358357d834a87ce618a55de0/uploads/2026/06/17809193916774.pdf#page=1",
    "section": "Shakti covered transport",
    "checked": "2026-12-29",
    "summary": {
      "en": "Karnataka residents covered by Shakti may travel free on eligible state-run city, ordinary and express/non-stop services within the state, not interstate or luxury buses. Present accepted residence ID to conductor.",
      "ta": "சக்தி தகுதி குடியிருப்போர் மாநிலத்திற்குள் நகர, சாதாரண, விரைவு அரசுப் பேருந்தில் இலவசப் பயணம்; மாநிலம் கடக்கும்/சொகுசுப் பேருந்து இல்லை. நடத்துநரிடம் இருப்பிட அட்டை காட்டவும்.",
      "hi": "शक्ति पात्र निवासी राज्य के भीतर पात्र सरकारी शहर, सामान्य व एक्सप्रेस बसों में नि:शुल्क यात्रा कर सकते हैं; अंतरराज्यीय/लग्जरी नहीं। कंडक्टर को निवास ID दिखाएँ।"
    }
  },
  {
    "scheme": "kl-old-age-pension",
    "id": "kl-old-age-pension-elig",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=2",
    "section": "Eligibility and category rules",
    "checked": "2026-12-29",
    "summary": {
      "en": "Age 60+, destitution, annual family income at most ₹1 lakh and continuous Kerala residence for at least three years; Check government/service pensions and permitted exceptions, tax status, land/vehicle/household asset limits, destitution and other pension rules.",
      "ta": "60+ வயது, ஆதரவற்ற நிலை, ஆண்டு குடும்ப வருமானம் ₹1 லட்சம் வரை, தொடர்ந்து மூன்று ஆண்டு கேரள வசிப்பு; அரசு/பணி ஓய்வூதியம், விதிவிலக்குகள், வரி, நிலம்/வாகனம்/வீட்டு சொத்து வரம்பு, ஆதரவற்ற நிலை மற்றும் பிற ஓய்வூதிய விதிகளை உறுதி செய்யவும்.",
      "hi": "60+ आयु, निराश्रित स्थिति, पारिवारिक आय ₹1 लाख तक व लगातार कम से कम तीन वर्ष केरल निवास; सरकारी/सेवा पेंशन व अपवाद, कर, भूमि/वाहन/आवास संपत्ति सीमा, निराश्रित स्थिति व अन्य पेंशन नियम जाँचें।"
    }
  },
  {
    "scheme": "kl-old-age-pension",
    "id": "kl-old-age-pension-official-form-enclosures",
    "topics": [
      "documents"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/Application%20form/IGNOAPS.pdf",
    "section": "Sevana official blank application, page 2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Indira Gandhi National Old Age Pension application form.; Medical certificate of physical infirmity where required by the form; the age proof and applicable destitution enquiry are distinct.; Copy of the ration card’s first page and the beneficiary details page; BPL proof where applicable.; Both sides of elector ID; Aadhaar copy for official verification.; Acceptable age evidence: school certificate, birth or religious institution record, or medical officer’s certified age proof; check accepted alternatives.; Village Officer income certificate; passport-size photograph taken in the last six months.; For bank disbursement only, bank passbook copy and branch/IFSC information in the official form.",
      "ta": "இந்திரா காந்தி தேசிய முதியோர் ஓய்வூதிய விண்ணப்பப் படிவம்.; படிவப்படி உடல் தளர்ச்சி மருத்துவச் சான்று பொருந்தினால்; வயது ஆதாரம், ஆதரவற்ற நிலை விசாரணை தனித்தனி.; குடும்ப அட்டையின் முதல் பக்கம் மற்றும் பயனாளர் விவரப் பக்க நகல்; பொருந்தினால் BPL ஆதாரம்.; வாக்காளர் அடையாள அட்டையின் இருபக்க நகல்; அரசு சரிபார்ப்புக்கு ஆதார் நகல்.; வயதுச் சான்று: பள்ளிச் சான்று, பிறப்பு அல்லது மத நிறுவனப் பதிவு, அல்லது மருத்துவ அலுவலர் உறுதிசெய்த வயது ஆதாரம்; மாற்றுச் சான்று உறுதி.; கிராம அலுவலர் வருமானச் சான்று; கடந்த ஆறு மாதங்களுக்குள் எடுத்த பாஸ்போர்ட் அளவு புகைப்படம்.; வங்கியில் வழங்கும் முறைக்கு மட்டும் கணக்குப் புத்தக நகல், கிளை/IFSC அரசு படிவத்தில்.",
      "hi": "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन आवेदन फॉर्म।; फॉर्म में शारीरिक दुर्बलता का चिकित्सा प्रमाण जहाँ लागू; आयु और निराश्रित स्थिति अलग सत्यापन।; राशन कार्ड का पहला और लाभार्थी विवरण वाला पृष्ठ; लागू हो तो BPL प्रमाण।; मतदाता कार्ड के दोनों पक्ष और आधिकारिक जाँच हेतु आधार की प्रति।; आयु प्रमाण: स्कूल प्रमाणपत्र, जन्म/धार्मिक संस्था का रिकॉर्ड या चिकित्सा अधिकारी का प्रमाण; स्वीकार विकल्प जाँचें।; ग्राम अधिकारी का आय प्रमाणपत्र और पिछले छह महीने का पासपोर्ट आकार फोटो।; बैंक भुगतान चुनने पर ही पासबुक की प्रति और आधिकारिक फॉर्म में शाखा/IFSC।"
    }
  },
  {
    "scheme": "kl-old-age-pension",
    "id": "kl-old-age-pension-docs",
    "topics": [
      "documents"
    ],
    "url": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
    "section": "Specific pension checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "Age proof: school record, birth certificate, driving licence or passport; Ration card or other permanent-residence evidence; Village Officer family income certificate; Aadhaar copy per e-filing requirements; Bank passbook, phone number and photo for e-filing verification",
      "ta": "வயதுச் சான்று: பள்ளிப் பதிவு, பிறப்புச் சான்று, ஓட்டுநர் உரிமம் அல்லது கடவுச்சீட்டு; குடும்ப அட்டை அல்லது நிரந்தர இருப்பிடச் சான்று; கிராம அலுவலர் குடும்ப வருமானச் சான்று; e-Filing விதிப்படி ஆதார் நகல்; e-Filing சரிபார்ப்புக்கு வங்கிப் புத்தகம், தொலைபேசி எண், புகைப்படம்",
      "hi": "आयु प्रमाण: स्कूल रिकॉर्ड, जन्म प्रमाण, ड्राइविंग लाइसेंस या पासपोर्ट; राशन कार्ड या अन्य स्थायी निवास प्रमाण; ग्राम अधिकारी का पारिवारिक आय प्रमाण; ई-फाइलिंग अनुसार आधार प्रति; ई-फाइलिंग सत्यापन हेतु बैंक पासबुक, मोबाइल व फोटो"
    }
  },
  {
    "scheme": "kl-old-age-pension",
    "id": "kl-old-age-pension-apply",
    "topics": [
      "apply"
    ],
    "url": "https://panachikkadpanchayat.lsgkerala.gov.in/en/node/133",
    "section": "Sevana e-filing steps",
    "checked": "2026-12-29",
    "summary": {
      "en": "Register or sign in on Sevana e-Filing. Select the correct pension category and local body for permanent residence. Submit the prescribed category documents to the local authority. Confirm current additional conditions and review; sanction is not guaranteed.",
      "ta": "சேவனா e-Filing தளத்தில் பதிவு/உள்நுழைந்து நிரந்தர வசிப்பிட உள்ளாட்சி, சரியான ஓய்வூதிய வகையைத் தேர்வு செய்யவும். குறிப்பிட்ட பிரிவு ஆவணங்களை உள்ளாட்சிக்கு அளித்து நடப்பு கூடுதல் நிபந்தனைகள், ஆய்வை உறுதி செய்யவும்; ஒப்புதல் உத்தரவாதம் இல்லை.",
      "hi": "सेवना ई-फाइलिंग में पंजीकरण/लॉगिन करें; स्थायी निवास का स्थानीय निकाय और सही पेंशन श्रेणी चुनें। श्रेणी के निर्धारित प्रमाण स्थानीय निकाय को दें; वर्तमान अतिरिक्त शर्तें व जाँच की पुष्टि करें; मंजूरी सुनिश्चित नहीं।"
    }
  },
  {
    "scheme": "kl-old-age-pension",
    "id": "kl-old-age-pension-benefit",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=2",
    "section": "Official listed monthly pension",
    "checked": "2026-12-29",
    "summary": {
      "en": "Sevana lists ₹2,000 per month for this pension from November 2025; verify current status and sanction with the local body.",
      "ta": "சேவனா நவம்பர் 2025 முதல் ₹2,000 மாதம் எனப் பட்டியலிடுகிறது; நடப்பு நிலை, ஒப்புதலை உள்ளாட்சியில் உறுதி செய்யவும்.",
      "hi": "सेवना में नवंबर 2025 से ₹2,000 मासिक सूचीबद्ध; वर्तमान स्थिति और मंजूरी स्थानीय निकाय से जाँचें।"
    }
  },
  {
    "scheme": "kl-widow-pension",
    "id": "kl-widow-pension-elig",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=6",
    "section": "Eligibility and category rules",
    "checked": "2026-12-29",
    "summary": {
      "en": "Widow not remarried; official routes also cover husband missing over seven years or women above 50 deserted over seven years. Annual family income at most ₹1 lakh. Sevana lists two years residence while Chempu lists three; confirm current rule.",
      "ta": "மறுமணம் செய்யாத விதவை; கணவர் ஏழு ஆண்டுகளுக்கு மேலாக காணவில்லை அல்லது 50 வயதுக்கு மேல் ஏழு ஆண்டுகளுக்கு மேலாக கைவிடப்பட்ட பெண் வழியும் உண்டு. வருமானம் ₹1 லட்சம் வரை. சேவனா இரண்டு ஆண்டு, செம்பு மூன்று ஆண்டு வசிப்பு என வேறுபடுகிறது.",
      "hi": "पुनर्विवाह न करने वाली विधवा; पति सात वर्ष से अधिक लापता या 50 से अधिक आयु में सात वर्ष से अधिक परित्यक्त महिला का मार्ग। आय ₹1 लाख तक। सेवना दो वर्ष, चेम्पु तीन वर्ष निवास बताता है; वर्तमान नियम जाँचें।"
    }
  },
  {
    "scheme": "kl-widow-pension",
    "id": "kl-widow-pension-official-form-enclosures",
    "topics": [
      "documents"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/Application%20form/IGNWPS.pdf",
    "section": "Sevana official blank application, page 2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Indira Gandhi National Widow Pension application form and non-remarriage certificate.; Husband’s death certificate for widow route; for qualifying missing/deserted-spouse cases, obtain the specific current certification from the local authority instead of assuming death proof.; Copy of the ration card’s first page and the beneficiary details page; BPL proof where applicable.; Both sides of elector ID; Aadhaar copy for official verification.; Acceptable age evidence: school certificate, birth or religious institution record, or medical officer’s certified age proof; check accepted alternatives.; Village Officer income certificate; passport-size photograph taken in the last six months.; For bank disbursement only, bank passbook copy and branch/IFSC information in the official form.",
      "ta": "இந்திரா காந்தி தேசிய விதவை ஓய்வூதிய படிவம் மற்றும் மறுமணம் செய்யவில்லை சான்று.; விதவை வழிக்கு கணவரின் இறப்புச் சான்று; காணாமல் போன அல்லது கைவிடப்பட்ட துணைவர் வழிக்கு உள்ளாட்சி அலுவலகத்திடம் உரிய நடப்பு சான்றை உறுதிசெய்யவும்.; குடும்ப அட்டையின் முதல் பக்கம் மற்றும் பயனாளர் விவரப் பக்க நகல்; பொருந்தினால் BPL ஆதாரம்.; வாக்காளர் அடையாள அட்டையின் இருபக்க நகல்; அரசு சரிபார்ப்புக்கு ஆதார் நகல்.; வயதுச் சான்று: பள்ளிச் சான்று, பிறப்பு அல்லது மத நிறுவனப் பதிவு, அல்லது மருத்துவ அலுவலர் உறுதிசெய்த வயது ஆதாரம்; மாற்றுச் சான்று உறுதி.; கிராம அலுவலர் வருமானச் சான்று; கடந்த ஆறு மாதங்களுக்குள் எடுத்த பாஸ்போர்ட் அளவு புகைப்படம்.; வங்கியில் வழங்கும் முறைக்கு மட்டும் கணக்குப் புத்தக நகல், கிளை/IFSC அரசு படிவத்தில்.",
      "hi": "इंदिरा गांधी राष्ट्रीय विधवा पेंशन फॉर्म तथा पुनर्विवाह न करने का प्रमाण।; विधवा मार्ग के लिए पति का मृत्यु प्रमाणपत्र; लापता/परित्यक्त पति की अलग पात्र स्थिति में स्थानीय निकाय से निर्धारित वर्तमान प्रमाण पूछें।; राशन कार्ड का पहला और लाभार्थी विवरण वाला पृष्ठ; लागू हो तो BPL प्रमाण।; मतदाता कार्ड के दोनों पक्ष और आधिकारिक जाँच हेतु आधार की प्रति।; आयु प्रमाण: स्कूल प्रमाणपत्र, जन्म/धार्मिक संस्था का रिकॉर्ड या चिकित्सा अधिकारी का प्रमाण; स्वीकार विकल्प जाँचें।; ग्राम अधिकारी का आय प्रमाणपत्र और पिछले छह महीने का पासपोर्ट आकार फोटो।; बैंक भुगतान चुनने पर ही पासबुक की प्रति और आधिकारिक फॉर्म में शाखा/IFSC।"
    }
  },
  {
    "scheme": "kl-widow-pension",
    "id": "kl-widow-pension-docs",
    "topics": [
      "documents"
    ],
    "url": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
    "section": "Specific pension checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "Husband’s death certificate for widow route; Village Officer certificate for the qualifying missing/deserted-spouse route, where applicable; verify non-remarriage evidence; Ration card or other permanent-residence evidence; Village Officer family income certificate; Aadhaar copy per e-filing requirements; Bank passbook, phone number and photo for e-filing verification",
      "ta": "விதவை வழிக்கு கணவர் இறப்புச் சான்று; பொருந்தும் காணாமல் போன/கைவிடப்பட்ட துணைவர் வழிக்கு கிராம அலுவலர் சான்று; மறுமணம் செய்யாத ஆதாரம் உறுதி; குடும்ப அட்டை அல்லது நிரந்தர இருப்பிடச் சான்று; கிராம அலுவலர் குடும்ப வருமானச் சான்று; e-Filing விதிப்படி ஆதார் நகல்; e-Filing சரிபார்ப்புக்கு வங்கிப் புத்தகம், தொலைபேசி எண், புகைப்படம்",
      "hi": "विधवा मार्ग हेतु पति का मृत्यु प्रमाण; लागू लापता/परित्यक्त पति मार्ग हेतु ग्राम अधिकारी प्रमाण; गैर-पुनर्विवाह प्रमाण जाँचें; राशन कार्ड या अन्य स्थायी निवास प्रमाण; ग्राम अधिकारी का पारिवारिक आय प्रमाण; ई-फाइलिंग अनुसार आधार प्रति; ई-फाइलिंग सत्यापन हेतु बैंक पासबुक, मोबाइल व फोटो"
    }
  },
  {
    "scheme": "kl-widow-pension",
    "id": "kl-widow-pension-apply",
    "topics": [
      "apply"
    ],
    "url": "https://panachikkadpanchayat.lsgkerala.gov.in/en/node/133",
    "section": "Sevana e-filing steps",
    "checked": "2026-12-29",
    "summary": {
      "en": "Register or sign in on Sevana e-Filing. Select the correct pension category and local body for permanent residence. Submit the prescribed category documents to the local authority. Confirm current additional conditions and review; sanction is not guaranteed.",
      "ta": "சேவனா e-Filing தளத்தில் பதிவு/உள்நுழைந்து நிரந்தர வசிப்பிட உள்ளாட்சி, சரியான ஓய்வூதிய வகையைத் தேர்வு செய்யவும். குறிப்பிட்ட பிரிவு ஆவணங்களை உள்ளாட்சிக்கு அளித்து நடப்பு கூடுதல் நிபந்தனைகள், ஆய்வை உறுதி செய்யவும்; ஒப்புதல் உத்தரவாதம் இல்லை.",
      "hi": "सेवना ई-फाइलिंग में पंजीकरण/लॉगिन करें; स्थायी निवास का स्थानीय निकाय और सही पेंशन श्रेणी चुनें। श्रेणी के निर्धारित प्रमाण स्थानीय निकाय को दें; वर्तमान अतिरिक्त शर्तें व जाँच की पुष्टि करें; मंजूरी सुनिश्चित नहीं।"
    }
  },
  {
    "scheme": "kl-widow-pension",
    "id": "kl-widow-pension-benefit",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=6",
    "section": "Official listed monthly pension",
    "checked": "2026-12-29",
    "summary": {
      "en": "Sevana lists ₹2,000 per month for this pension from November 2025; verify current status and sanction with the local body.",
      "ta": "சேவனா நவம்பர் 2025 முதல் ₹2,000 மாதம் எனப் பட்டியலிடுகிறது; நடப்பு நிலை, ஒப்புதலை உள்ளாட்சியில் உறுதி செய்யவும்.",
      "hi": "सेवना में नवंबर 2025 से ₹2,000 मासिक सूचीबद्ध; वर्तमान स्थिति और मंजूरी स्थानीय निकाय से जाँचें।"
    }
  },
  {
    "scheme": "kl-widow-pension",
    "id": "kl-widow-residence-conflict",
    "topics": [
      "status",
      "eligibility"
    ],
    "url": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
    "section": "Chempu widow criterion versus Sevana",
    "checked": "2026-12-29",
    "summary": {
      "en": "Chempu requires three years of residence, while Sevana FAQ says two. Confirm the prevailing order with local authority rather than deciding automatically. Check government/service pensions and permitted exceptions, tax status, land/vehicle/household asset limits, destitution and other pension rules.",
      "ta": "செம்பு மூன்று ஆண்டு, சேவனா இரண்டு ஆண்டு; நடப்பு அரசாணையை உள்ளாட்சியிடம் கேட்கவும். அரசு/பணி ஓய்வூதியம், விதிவிலக்குகள், வரி, நிலம்/வாகனம்/வீட்டு சொத்து வரம்பு, ஆதரவற்ற நிலை மற்றும் பிற ஓய்வூதிய விதிகளை உறுதி செய்யவும்.",
      "hi": "चेम्पु तीन वर्ष, सेवना दो वर्ष; मौजूदा आदेश स्थानीय निकाय से जाँचें। सरकारी/सेवा पेंशन व अपवाद, कर, भूमि/वाहन/आवास संपत्ति सीमा, निराश्रित स्थिति व अन्य पेंशन नियम जाँचें।"
    }
  },
  {
    "scheme": "kl-disability-pension",
    "id": "kl-disability-pension-elig",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/fAQsEng.aspx?pentypeid=3",
    "section": "Eligibility and category rules",
    "checked": "2026-12-29",
    "summary": {
      "en": "No age limit per Kerala Sevana; destitution, family income up to ₹1 lakh, medical certification and other pension limits apply. Do not infer disability from occupation. Check government/service pensions and permitted exceptions, tax status, land/vehicle/household asset limits, destitution and other pension rules.",
      "ta": "கேரள சேவனாவில் வயது வரம்பில்லை; ஆதரவற்ற நிலை, வருமானம் ₹1 லட்சம் வரை, மருத்துவச் சான்று, பிற ஓய்வூதிய வரம்புகள். தொழிலிலிருந்து மாற்றுத்திறனை ஊகிக்க வேண்டாம். அரசு/பணி ஓய்வூதியம், விதிவிலக்குகள், வரி, நிலம்/வாகனம்/வீட்டு சொத்து வரம்பு, ஆதரவற்ற நிலை மற்றும் பிற ஓய்வூதிய விதிகளை உறுதி செய்யவும்.",
      "hi": "केरल सेवना में आयु सीमा नहीं; निराश्रित स्थिति, आय ₹1 लाख तक, चिकित्सा प्रमाण व अन्य पेंशन सीमा। पेशे से दिव्यांगता न मानें। सरकारी/सेवा पेंशन व अपवाद, कर, भूमि/वाहन/आवास संपत्ति सीमा, निराश्रित स्थिति व अन्य पेंशन नियम जाँचें।"
    }
  },
  {
    "scheme": "kl-disability-pension",
    "id": "kl-disability-pension-official-form-enclosures",
    "topics": [
      "documents"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/Application%20form/IGNDPS.pdf",
    "section": "Sevana official blank application, page 2",
    "checked": "2026-12-29",
    "summary": {
      "en": "National Disability Pension application form; medical disability certificate (type and percentage), with medical officer and hospital details as prescribed. Confirm applicable Form V, VI or VII under RPwD Rules with the local office.; Copy of the ration card’s first page and the beneficiary details page; BPL proof where applicable.; Both sides of elector ID; Aadhaar copy for official verification.; Acceptable age evidence: school certificate, birth or religious institution record, or medical officer’s certified age proof; check accepted alternatives.; Village Officer income certificate; passport-size photograph taken in the last six months.; For bank disbursement only, bank passbook copy and branch/IFSC information in the official form.",
      "ta": "தேசிய மாற்றுத்திறன் ஓய்வூதியப் படிவம்; வகை/சதவீதம் குறிப்பிடும் மருத்துவ சான்று, அலுவலர் மற்றும் மருத்துவமனை விவரம் உரியபடி. RPwD விதிகளில் பொருந்தும் V, VI அல்லது VII படிவத்தை உள்ளாட்சி அலுவலகத்தில் உறுதி.; குடும்ப அட்டையின் முதல் பக்கம் மற்றும் பயனாளர் விவரப் பக்க நகல்; பொருந்தினால் BPL ஆதாரம்.; வாக்காளர் அடையாள அட்டையின் இருபக்க நகல்; அரசு சரிபார்ப்புக்கு ஆதார் நகல்.; வயதுச் சான்று: பள்ளிச் சான்று, பிறப்பு அல்லது மத நிறுவனப் பதிவு, அல்லது மருத்துவ அலுவலர் உறுதிசெய்த வயது ஆதாரம்; மாற்றுச் சான்று உறுதி.; கிராம அலுவலர் வருமானச் சான்று; கடந்த ஆறு மாதங்களுக்குள் எடுத்த பாஸ்போர்ட் அளவு புகைப்படம்.; வங்கியில் வழங்கும் முறைக்கு மட்டும் கணக்குப் புத்தக நகல், கிளை/IFSC அரசு படிவத்தில்.",
      "hi": "राष्ट्रीय दिव्यांगता पेंशन फॉर्म; प्रकार/प्रतिशत वाला चिकित्सा प्रमाण, अधिकारी और अस्पताल का विवरण। RPwD नियमों के लागू Form V, VI या VII की स्थानीय कार्यालय से पुष्टि।; राशन कार्ड का पहला और लाभार्थी विवरण वाला पृष्ठ; लागू हो तो BPL प्रमाण।; मतदाता कार्ड के दोनों पक्ष और आधिकारिक जाँच हेतु आधार की प्रति।; आयु प्रमाण: स्कूल प्रमाणपत्र, जन्म/धार्मिक संस्था का रिकॉर्ड या चिकित्सा अधिकारी का प्रमाण; स्वीकार विकल्प जाँचें।; ग्राम अधिकारी का आय प्रमाणपत्र और पिछले छह महीने का पासपोर्ट आकार फोटो।; बैंक भुगतान चुनने पर ही पासबुक की प्रति और आधिकारिक फॉर्म में शाखा/IFSC।"
    }
  },
  {
    "scheme": "kl-disability-pension",
    "id": "kl-disability-pension-docs",
    "topics": [
      "documents"
    ],
    "url": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
    "section": "Specific pension checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "Prescribed disability pension application; Applicable medical certificate Form V, VI or VII under RPwD Rules 2017; confirm accepted disability ID/UDID; Ration card or other permanent-residence evidence; Village Officer family income certificate; Aadhaar copy per e-filing requirements; Bank passbook, phone number and photo for e-filing verification",
      "ta": "உரிய மாற்றுத்திறன் ஓய்வூதியப் படிவம்; RPwD 2017 விதிப்படி மருத்துவ படிவம் V, VI அல்லது VII; ஏற்கப்படும் UDID/மாற்றுத்திறன் அடையாளம் உறுதி; குடும்ப அட்டை அல்லது நிரந்தர இருப்பிடச் சான்று; கிராம அலுவலர் குடும்ப வருமானச் சான்று; e-Filing விதிப்படி ஆதார் நகல்; e-Filing சரிபார்ப்புக்கு வங்கிப் புத்தகம், தொலைபேசி எண், புகைப்படம்",
      "hi": "निर्धारित दिव्यांग पेंशन आवेदन; RPwD नियम 2017 अनुसार चिकित्सा फॉर्म V, VI या VII; स्वीकृत UDID/दिव्यांग ID जाँचें; राशन कार्ड या अन्य स्थायी निवास प्रमाण; ग्राम अधिकारी का पारिवारिक आय प्रमाण; ई-फाइलिंग अनुसार आधार प्रति; ई-फाइलिंग सत्यापन हेतु बैंक पासबुक, मोबाइल व फोटो"
    }
  },
  {
    "scheme": "kl-disability-pension",
    "id": "kl-disability-pension-apply",
    "topics": [
      "apply"
    ],
    "url": "https://panachikkadpanchayat.lsgkerala.gov.in/en/node/133",
    "section": "Sevana e-filing steps",
    "checked": "2026-12-29",
    "summary": {
      "en": "Register or sign in on Sevana e-Filing. Select the correct pension category and local body for permanent residence. Submit the prescribed category documents to the local authority. Confirm current additional conditions and review; sanction is not guaranteed.",
      "ta": "சேவனா e-Filing தளத்தில் பதிவு/உள்நுழைந்து நிரந்தர வசிப்பிட உள்ளாட்சி, சரியான ஓய்வூதிய வகையைத் தேர்வு செய்யவும். குறிப்பிட்ட பிரிவு ஆவணங்களை உள்ளாட்சிக்கு அளித்து நடப்பு கூடுதல் நிபந்தனைகள், ஆய்வை உறுதி செய்யவும்; ஒப்புதல் உத்தரவாதம் இல்லை.",
      "hi": "सेवना ई-फाइलिंग में पंजीकरण/लॉगिन करें; स्थायी निवास का स्थानीय निकाय और सही पेंशन श्रेणी चुनें। श्रेणी के निर्धारित प्रमाण स्थानीय निकाय को दें; वर्तमान अतिरिक्त शर्तें व जाँच की पुष्टि करें; मंजूरी सुनिश्चित नहीं।"
    }
  },
  {
    "scheme": "kl-disability-pension",
    "id": "kl-disability-pension-benefit",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/fAQsEng.aspx?pentypeid=3",
    "section": "Official listed monthly pension",
    "checked": "2026-12-29",
    "summary": {
      "en": "Sevana lists ₹2,000 per month for this pension from November 2025; verify current status and sanction with the local body.",
      "ta": "சேவனா நவம்பர் 2025 முதல் ₹2,000 மாதம் எனப் பட்டியலிடுகிறது; நடப்பு நிலை, ஒப்புதலை உள்ளாட்சியில் உறுதி செய்யவும்.",
      "hi": "सेवना में नवंबर 2025 से ₹2,000 मासिक सूचीबद्ध; वर्तमान स्थिति और मंजूरी स्थानीय निकाय से जाँचें।"
    }
  },
  {
    "scheme": "kl-unmarried-women-pension",
    "id": "kl-unmarried-women-pension-elig",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
    "section": "Eligibility and category rules",
    "checked": "2026-12-29",
    "summary": {
      "en": "Age 50 or above, permanent Kerala residence, unmarried status and family income at most ₹1 lakh. Check government/service pensions and permitted exceptions, tax status, land/vehicle/household asset limits, destitution and other pension rules.",
      "ta": "50+ வயது, நிரந்தர கேரள வசிப்பு, திருமணமாகாத நிலை, வருமானம் ₹1 லட்சம் வரை. அரசு/பணி ஓய்வூதியம், விதிவிலக்குகள், வரி, நிலம்/வாகனம்/வீட்டு சொத்து வரம்பு, ஆதரவற்ற நிலை மற்றும் பிற ஓய்வூதிய விதிகளை உறுதி செய்யவும்.",
      "hi": "50+ आयु, स्थायी केरल निवास, अविवाहित स्थिति, आय ₹1 लाख तक। सरकारी/सेवा पेंशन व अपवाद, कर, भूमि/वाहन/आवास संपत्ति सीमा, निराश्रित स्थिति व अन्य पेंशन नियम जाँचें।"
    }
  },
  {
    "scheme": "kl-unmarried-women-pension",
    "id": "kl-unmarried-women-pension-official-form-enclosures",
    "topics": [
      "documents"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/Application%20form/UNWP.pdf",
    "section": "Sevana official blank application, page 2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Pension application form for unmarried women aged 50 or above; Village Officer unmarried-status certificate.; Copy of the ration card’s first page and the beneficiary details page; BPL proof where applicable.; Both sides of elector ID; Aadhaar copy for official verification.; Acceptable age evidence: school certificate, birth or religious institution record, or medical officer’s certified age proof; check accepted alternatives.; Village Officer income certificate; passport-size photograph taken in the last six months.; For bank disbursement only, bank passbook copy and branch/IFSC information in the official form.",
      "ta": "50 வயது மற்றும் அதற்கு மேற்பட்ட திருமணமாகாத பெண்களுக்கான ஓய்வூதியப் படிவம்; கிராம அலுவலர் திருமணமாகாத நிலைச் சான்று.; குடும்ப அட்டையின் முதல் பக்கம் மற்றும் பயனாளர் விவரப் பக்க நகல்; பொருந்தினால் BPL ஆதாரம்.; வாக்காளர் அடையாள அட்டையின் இருபக்க நகல்; அரசு சரிபார்ப்புக்கு ஆதார் நகல்.; வயதுச் சான்று: பள்ளிச் சான்று, பிறப்பு அல்லது மத நிறுவனப் பதிவு, அல்லது மருத்துவ அலுவலர் உறுதிசெய்த வயது ஆதாரம்; மாற்றுச் சான்று உறுதி.; கிராம அலுவலர் வருமானச் சான்று; கடந்த ஆறு மாதங்களுக்குள் எடுத்த பாஸ்போர்ட் அளவு புகைப்படம்.; வங்கியில் வழங்கும் முறைக்கு மட்டும் கணக்குப் புத்தக நகல், கிளை/IFSC அரசு படிவத்தில்.",
      "hi": "50 वर्ष या उससे अधिक अविवाहित महिलाओं का पेंशन आवेदन, ग्राम अधिकारी का अविवाहित स्थिति प्रमाण।; राशन कार्ड का पहला और लाभार्थी विवरण वाला पृष्ठ; लागू हो तो BPL प्रमाण।; मतदाता कार्ड के दोनों पक्ष और आधिकारिक जाँच हेतु आधार की प्रति।; आयु प्रमाण: स्कूल प्रमाणपत्र, जन्म/धार्मिक संस्था का रिकॉर्ड या चिकित्सा अधिकारी का प्रमाण; स्वीकार विकल्प जाँचें।; ग्राम अधिकारी का आय प्रमाणपत्र और पिछले छह महीने का पासपोर्ट आकार फोटो।; बैंक भुगतान चुनने पर ही पासबुक की प्रति और आधिकारिक फॉर्म में शाखा/IFSC।"
    }
  },
  {
    "scheme": "kl-unmarried-women-pension",
    "id": "kl-unmarried-women-pension-docs",
    "topics": [
      "documents"
    ],
    "url": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
    "section": "Specific pension checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "Village Officer unmarried-status certificate; Age proof: school record, birth certificate, driving licence or passport; Ration card or other permanent-residence evidence; Village Officer family income certificate; Aadhaar copy per e-filing requirements; Bank passbook, phone number and photo for e-filing verification",
      "ta": "திருமணமாகாத நிலைக்கான கிராம அலுவலர் சான்று; வயதுச் சான்று: பள்ளிப் பதிவு, பிறப்புச் சான்று, ஓட்டுநர் உரிமம் அல்லது கடவுச்சீட்டு; குடும்ப அட்டை அல்லது நிரந்தர இருப்பிடச் சான்று; கிராம அலுவலர் குடும்ப வருமானச் சான்று; e-Filing விதிப்படி ஆதார் நகல்; e-Filing சரிபார்ப்புக்கு வங்கிப் புத்தகம், தொலைபேசி எண், புகைப்படம்",
      "hi": "ग्राम अधिकारी का अविवाहित स्थिति प्रमाण; आयु प्रमाण: स्कूल रिकॉर्ड, जन्म प्रमाण, ड्राइविंग लाइसेंस या पासपोर्ट; राशन कार्ड या अन्य स्थायी निवास प्रमाण; ग्राम अधिकारी का पारिवारिक आय प्रमाण; ई-फाइलिंग अनुसार आधार प्रति; ई-फाइलिंग सत्यापन हेतु बैंक पासबुक, मोबाइल व फोटो"
    }
  },
  {
    "scheme": "kl-unmarried-women-pension",
    "id": "kl-unmarried-women-pension-apply",
    "topics": [
      "apply"
    ],
    "url": "https://panachikkadpanchayat.lsgkerala.gov.in/en/node/133",
    "section": "Sevana e-filing steps",
    "checked": "2026-12-29",
    "summary": {
      "en": "Register or sign in on Sevana e-Filing. Select the correct pension category and local body for permanent residence. Submit the prescribed category documents to the local authority. Confirm current additional conditions and review; sanction is not guaranteed.",
      "ta": "சேவனா e-Filing தளத்தில் பதிவு/உள்நுழைந்து நிரந்தர வசிப்பிட உள்ளாட்சி, சரியான ஓய்வூதிய வகையைத் தேர்வு செய்யவும். குறிப்பிட்ட பிரிவு ஆவணங்களை உள்ளாட்சிக்கு அளித்து நடப்பு கூடுதல் நிபந்தனைகள், ஆய்வை உறுதி செய்யவும்; ஒப்புதல் உத்தரவாதம் இல்லை.",
      "hi": "सेवना ई-फाइलिंग में पंजीकरण/लॉगिन करें; स्थायी निवास का स्थानीय निकाय और सही पेंशन श्रेणी चुनें। श्रेणी के निर्धारित प्रमाण स्थानीय निकाय को दें; वर्तमान अतिरिक्त शर्तें व जाँच की पुष्टि करें; मंजूरी सुनिश्चित नहीं।"
    }
  },
  {
    "scheme": "kl-unmarried-women-pension",
    "id": "kl-unmarried-women-pension-benefit",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=2",
    "section": "Official listed monthly pension",
    "checked": "2026-12-29",
    "summary": {
      "en": "Sevana pension table lists ₹2,000 monthly for unmarried women above 50; local authority verifies sanction and current status.",
      "ta": "50 வயதுக்கு மேற்பட்ட திருமணமாகாத பெண்களுக்கு சேவனா ₹2,000 மாதம் எனப் பட்டியலிடுகிறது; உள்ளாட்சி ஒப்புதலை உறுதி செய்யும்.",
      "hi": "सेवना सूची में 50 से अधिक अविवाहित महिलाओं हेतु ₹2,000 मासिक; स्थानीय निकाय मंजूरी जाँचेगा।"
    }
  },
  {
    "scheme": "kl-agricultural-labour-pension",
    "id": "kl-agricultural-labour-pension-elig",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=1",
    "section": "Eligibility and category rules",
    "checked": "2026-12-29",
    "summary": {
      "en": "Age 60+, family income at most ₹1 lakh, ten years in Kerala and ten years agricultural labour under landowners; plantation workers excluded. Check welfare fund membership and relieving certificate, not farmer occupation alone. Check government/service pensions and permitted exceptions, tax status, land/vehicle/household asset limits, destitution and other pension rules.",
      "ta": "60+ வயது, வருமானம் ₹1 லட்சம் வரை, கேரளாவில் 10 ஆண்டு வசிப்பு, நில உரிமையாளரிடம் 10 ஆண்டு விவசாய வேலை; தோட்டத் தொழிலாளர் விலக்கு. நலநிதி பதிவு/விடுவிப்புச் சான்று உறுதி. அரசு/பணி ஓய்வூதியம், விதிவிலக்குகள், வரி, நிலம்/வாகனம்/வீட்டு சொத்து வரம்பு, ஆதரவற்ற நிலை மற்றும் பிற ஓய்வூதிய விதிகளை உறுதி செய்யவும்.",
      "hi": "60+ आयु, आय ₹1 लाख तक, केरल में दस वर्ष निवास व भू-स्वामियों के तहत दस वर्ष कृषि मजदूरी; बागान मजदूर अपात्र। निधि सदस्यता/मुक्ति प्रमाण जाँचें। सरकारी/सेवा पेंशन व अपवाद, कर, भूमि/वाहन/आवास संपत्ति सीमा, निराश्रित स्थिति व अन्य पेंशन नियम जाँचें।"
    }
  },
  {
    "scheme": "kl-agricultural-labour-pension",
    "id": "kl-agricultural-labour-pension-official-form-enclosures",
    "topics": [
      "documents"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/Application%20form/ALP.pdf",
    "section": "Sevana official blank application, page 2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Agricultural Labour Pension application form with period of work and landowner particulars.; Agricultural Workers Welfare Fund registration record and certificate proving agricultural labour; obtain relieving certificate if required by the local authority.; Copy of the ration card’s first page and the beneficiary details page; BPL proof where applicable.; Both sides of elector ID; Aadhaar copy for official verification.; Acceptable age evidence: school certificate, birth or religious institution record, or medical officer’s certified age proof; check accepted alternatives.; Village Officer income certificate; passport-size photograph taken in the last six months.; For bank disbursement only, bank passbook copy and branch/IFSC information in the official form.",
      "ta": "விவசாயத் தொழிலாளர் ஓய்வூதியப் படிவம்; பணிபுரிந்த காலம் மற்றும் நில உரிமையாளர் விவரங்கள்.; விவசாயத் தொழிலாளர் நல நிதிப் பதிவு மற்றும் கூலி விவசாயத் தொழில் சான்று; உள்ளாட்சி கோரினால் விடுவிப்புச் சான்று.; குடும்ப அட்டையின் முதல் பக்கம் மற்றும் பயனாளர் விவரப் பக்க நகல்; பொருந்தினால் BPL ஆதாரம்.; வாக்காளர் அடையாள அட்டையின் இருபக்க நகல்; அரசு சரிபார்ப்புக்கு ஆதார் நகல்.; வயதுச் சான்று: பள்ளிச் சான்று, பிறப்பு அல்லது மத நிறுவனப் பதிவு, அல்லது மருத்துவ அலுவலர் உறுதிசெய்த வயது ஆதாரம்; மாற்றுச் சான்று உறுதி.; கிராம அலுவலர் வருமானச் சான்று; கடந்த ஆறு மாதங்களுக்குள் எடுத்த பாஸ்போர்ட் அளவு புகைப்படம்.; வங்கியில் வழங்கும் முறைக்கு மட்டும் கணக்குப் புத்தக நகல், கிளை/IFSC அரசு படிவத்தில்.",
      "hi": "कृषि श्रमिक पेंशन आवेदन; काम की अवधि और भूमिधर विवरण।; कृषि श्रमिक कल्याण निधि पंजीकरण और कृषि मजदूरी का प्रमाण; स्थानीय निकाय माँगे तो मुक्ति प्रमाणपत्र।; राशन कार्ड का पहला और लाभार्थी विवरण वाला पृष्ठ; लागू हो तो BPL प्रमाण।; मतदाता कार्ड के दोनों पक्ष और आधिकारिक जाँच हेतु आधार की प्रति।; आयु प्रमाण: स्कूल प्रमाणपत्र, जन्म/धार्मिक संस्था का रिकॉर्ड या चिकित्सा अधिकारी का प्रमाण; स्वीकार विकल्प जाँचें।; ग्राम अधिकारी का आय प्रमाणपत्र और पिछले छह महीने का पासपोर्ट आकार फोटो।; बैंक भुगतान चुनने पर ही पासबुक की प्रति और आधिकारिक फॉर्म में शाखा/IFSC।"
    }
  },
  {
    "scheme": "kl-agricultural-labour-pension",
    "id": "kl-agricultural-labour-pension-docs",
    "topics": [
      "documents"
    ],
    "url": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
    "section": "Specific pension checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "Agricultural Workers Welfare Fund Board relieving certificate; Annexure-25 self-declaration on tax, service pension and land, with applicable exemptions; Age proof: school record, birth certificate, driving licence or passport; Ration card or other permanent-residence evidence; Village Officer family income certificate; Aadhaar copy per e-filing requirements; Bank passbook, phone number and photo for e-filing verification",
      "ta": "விவசாயத் தொழிலாளர் நலநிதி வாரிய விடுவிப்புச் சான்று; வரி, பணி ஓய்வூதியம், நிலம் பற்றிய இணைப்பு-25 உறுதிமொழி, விதிவிலக்குகள்; வயதுச் சான்று: பள்ளிப் பதிவு, பிறப்புச் சான்று, ஓட்டுநர் உரிமம் அல்லது கடவுச்சீட்டு; குடும்ப அட்டை அல்லது நிரந்தர இருப்பிடச் சான்று; கிராம அலுவலர் குடும்ப வருமானச் சான்று; e-Filing விதிப்படி ஆதார் நகல்; e-Filing சரிபார்ப்புக்கு வங்கிப் புத்தகம், தொலைபேசி எண், புகைப்படம்",
      "hi": "कृषि मजदूर कल्याण निधि बोर्ड का मुक्ति प्रमाण; कर, सेवा पेंशन व भूमि पर अनुबंध-25 स्वघोषणा, लागू छूट; आयु प्रमाण: स्कूल रिकॉर्ड, जन्म प्रमाण, ड्राइविंग लाइसेंस या पासपोर्ट; राशन कार्ड या अन्य स्थायी निवास प्रमाण; ग्राम अधिकारी का पारिवारिक आय प्रमाण; ई-फाइलिंग अनुसार आधार प्रति; ई-फाइलिंग सत्यापन हेतु बैंक पासबुक, मोबाइल व फोटो"
    }
  },
  {
    "scheme": "kl-agricultural-labour-pension",
    "id": "kl-agricultural-labour-pension-apply",
    "topics": [
      "apply"
    ],
    "url": "https://panachikkadpanchayat.lsgkerala.gov.in/en/node/133",
    "section": "Sevana e-filing steps",
    "checked": "2026-12-29",
    "summary": {
      "en": "Register or sign in on Sevana e-Filing. Select the correct pension category and local body for permanent residence. Submit the prescribed category documents to the local authority. Confirm current additional conditions and review; sanction is not guaranteed.",
      "ta": "சேவனா e-Filing தளத்தில் பதிவு/உள்நுழைந்து நிரந்தர வசிப்பிட உள்ளாட்சி, சரியான ஓய்வூதிய வகையைத் தேர்வு செய்யவும். குறிப்பிட்ட பிரிவு ஆவணங்களை உள்ளாட்சிக்கு அளித்து நடப்பு கூடுதல் நிபந்தனைகள், ஆய்வை உறுதி செய்யவும்; ஒப்புதல் உத்தரவாதம் இல்லை.",
      "hi": "सेवना ई-फाइलिंग में पंजीकरण/लॉगिन करें; स्थायी निवास का स्थानीय निकाय और सही पेंशन श्रेणी चुनें। श्रेणी के निर्धारित प्रमाण स्थानीय निकाय को दें; वर्तमान अतिरिक्त शर्तें व जाँच की पुष्टि करें; मंजूरी सुनिश्चित नहीं।"
    }
  },
  {
    "scheme": "kl-agricultural-labour-pension",
    "id": "kl-agricultural-labour-pension-benefit",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=1",
    "section": "Official listed monthly pension",
    "checked": "2026-12-29",
    "summary": {
      "en": "Sevana lists ₹2,000 per month for this pension from November 2025; verify current status and sanction with the local body.",
      "ta": "சேவனா நவம்பர் 2025 முதல் ₹2,000 மாதம் எனப் பட்டியலிடுகிறது; நடப்பு நிலை, ஒப்புதலை உள்ளாட்சியில் உறுதி செய்யவும்.",
      "hi": "सेवना में नवंबर 2025 से ₹2,000 मासिक सूचीबद्ध; वर्तमान स्थिति और मंजूरी स्थानीय निकाय से जाँचें।"
    }
  },
  {
    "scheme": "atal-pension",
    "id": "apy-elig-detailed",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://pfrda.org.in/w/faqs/atal-pension-yojana",
    "section": "APY enrollment and eligibility FAQ",
    "checked": "2026-12-29",
    "summary": {
      "en": "New enrolment requires Indian citizenship, savings bank/post office account and age from 18 until the 40th birthday. Since 1 October 2022 current or former income-tax payers cannot open a new account. Earlier subscribers can continue.",
      "ta": "புதிய பதிவு இந்திய குடியுரிமை, சேமிப்புக் கணக்கு, 18 முதல் 40வது பிறந்தநாள் வரை; 1 அக்டோபர் 2022 முதல் வரி செலுத்தியவர் புதிய கணக்கு திறக்க முடியாது. பழைய சந்தாதாரர் தொடரலாம்.",
      "hi": "नया नामांकन भारतीय नागरिक, बचत खाता, 18 से 40वें जन्मदिन तक; 1 अक्टूबर 2022 से वर्तमान/पूर्व आयकरदाता नया खाता नहीं खोल सकते। पुराने सदस्य जारी रख सकते हैं।"
    }
  },
  {
    "scheme": "atal-pension",
    "id": "apy-docs-detailed",
    "topics": [
      "documents"
    ],
    "url": "https://pfrda.org.in/w/faqs/atal-pension-yojana",
    "section": "Savings account, Aadhaar and nomination",
    "checked": "2026-12-29",
    "summary": {
      "en": "Savings account is mandatory; submit APY enrollment with required KYC, nominee information and spouse details if applicable. Aadhaar is required under notified process; online e-APY uses Aadhaar and e-sign.",
      "ta": "சேமிப்புக் கணக்கு கட்டாயம்; KYC, நியமனதாரர், பொருந்தும் துணைவர் விவரம்; அறிவித்த ஆதார் நடைமுறை, e-APY ஆதார்/e-sign.",
      "hi": "बचत खाता जरूरी; KYC, नामित व्यक्ति व लागू जीवनसाथी विवरण; अधिसूचित आधार प्रक्रिया, ई-APY आधार व ई-साइन।"
    }
  },
  {
    "scheme": "atal-pension",
    "id": "apy-benefit-detailed",
    "topics": [
      "benefit"
    ],
    "url": "https://pfrda.org.in/w/faqs/atal-pension-yojana",
    "section": "Guaranteed minimum pension and frequency",
    "checked": "2026-12-29",
    "summary": {
      "en": "The chosen ₹1,000–₹5,000 monthly pension begins at age 60, based on regular contributions; monthly, quarterly or half-yearly auto-debit is available. Not an unconditional government payment.",
      "ta": "முறையான பங்களிப்பின் அடிப்படையில் 60 வயதிலிருந்து தேர்ந்த ₹1,000–₹5,000 மாத ஓய்வூதியம்; மாத/காலாண்டு/அரையாண்டு பிடித்தம். நிபந்தனையற்ற பணம் அல்ல.",
      "hi": "नियमित अंशदान पर 60 वर्ष से चुनी ₹1,000–₹5,000 मासिक पेंशन; मासिक/तिमाही/छमाही ऑटो-डेबिट। बिना शर्त भुगतान नहीं।"
    }
  },
  {
    "scheme": "atal-pension",
    "id": "apy-apply-detailed",
    "topics": [
      "apply"
    ],
    "url": "https://pfrda.org.in/w/faqs/atal-pension-yojana",
    "section": "Bank/post office or e-APY registration",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply through the bank/post office holding your account or the authorized e-APY route, choose pension and contribution frequency and confirm nominee and recurring debit mandate. Only proceed if affordable.",
      "ta": "சேமிப்புக் கணக்கு உள்ள வங்கி/அஞ்சலகம் அல்லது அரசு e-APY வழியில் பதிவு; ஓய்வூதியம், பங்களிப்பு இடைவெளி, நியமனதாரர், தொடர் பிடித்தம் உறுதி; செலுத்த இயன்றால் மட்டும்.",
      "hi": "बचत खाता वाली बैंक/डाकघर या अधिकृत ई-APY पर आवेदन, पेंशन व अंशदान अंतराल, नामित व्यक्ति व नियमित डेबिट पुष्टि; वहन योग्य हो तभी।"
    }
  },
  {
    "scheme": "pmay",
    "id": "pmay-u2-income",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://pmay-urban.gov.in/uploads/guidelines/66ebafc0d7996-Operational-Guidelines-of-PMAY-U-2.pdf#page=17",
    "section": "Section 3.1–3.3",
    "checked": "2026-12-29",
    "summary": {
      "en": "Urban households without a pucca home anywhere in India: EWS up to ₹3 lakh, LIG above ₹3 lakh to ₹6 lakh, MIG above ₹6 lakh to ₹9 lakh annually. State-approved EWS variation is possible.",
      "ta": "இந்தியாவில் எங்கும் உறுதியான வீடு இல்லாத நகர்ப்புற குடும்பம்: EWS ₹3 லட்சம் வரை, LIG ₹3–6 லட்சம், MIG ₹6–9 லட்சம் ஆண்டு வருமானம்; மாநில EWS மாற்றம் இருக்கலாம்.",
      "hi": "देश में कहीं पक्का मकान न रखने वाले शहरी परिवार: EWS ₹3 लाख तक, LIG ₹3–6 लाख, MIG ₹6–9 लाख वार्षिक; राज्य की स्वीकृत EWS भिन्नता संभव।"
    }
  },
  {
    "scheme": "pmay",
    "id": "pmay-u2-exclusions",
    "topics": [
      "eligibility"
    ],
    "url": "https://pmay-urban.gov.in/uploads/guidelines/66ebafc0d7996-Operational-Guidelines-of-PMAY-U-2.pdf#page=17",
    "section": "Section 3.2, 3.5, 3.7",
    "checked": "2026-12-29",
    "summary": {
      "en": "Applicants allocated a home under government housing programmes during the last 20 years are excluded. PMAY-G and PMAY-U coverage is jurisdiction-specific, not duplicate assistance.",
      "ta": "கடந்த 20 ஆண்டுகளில் அரசு வீட்டுத் திட்டத்தில் வீடு ஒதுக்கப்பட்டவர்களுக்கு விலக்கு. PMAY-G/PMAY-U வசிப்பிடத்திற்கேற்ப; இரட்டை உதவி இல்லை.",
      "hi": "पिछले 20 वर्षों में सरकारी आवास योजना से मकान आवंटित होने पर अपात्रता। PMAY-G/PMAY-U क्षेत्राधिकार के अनुसार; दोहरा लाभ नहीं।"
    }
  },
  {
    "scheme": "pmay",
    "id": "pmay-u2-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.pmaymis.gov.in/PMAYMIS2_2024/PDF/UserManual/BeneficairyApplication_for_SoP_27_12_24.pdf#page=18",
    "section": "Official applicant SOP, page 18: six document categories; category and BLC conditional",
    "checked": "2026-12-29",
    "summary": {
      "en": "Applicant Aadhaar details and date of birth (only on the official form).; Family members’ Aadhaar details and dates of birth (official form only).; Active Aadhaar-linked bank account; account, branch and IFSC details.; Income proof certificate.; Caste certificate only for SC, ST or OBC applicants.; Land ownership document only for BLC construction. Follow the current portal file-size limits.",
      "ta": "விண்ணப்பதாரரின் ஆதார் விவரம், பிறந்த தேதி (அரசுப் படிவத்தில் மட்டும்).; குடும்ப உறுப்பினர்களின் ஆதார் விவரம், பிறந்த தேதி (அரசுப் படிவத்தில் மட்டும்).; ஆதார் இணைக்கப்பட்ட செயலில் உள்ள வங்கிக் கணக்கு, கிளை, IFSC விவரம்.; வருமானச் சான்றிதழ்.; SC, ST அல்லது OBC விண்ணப்பதாரர்களுக்கு மட்டும் சமூகச் சான்றிதழ்.; BLC கட்டுமானப் பிரிவுக்கு மட்டும் நில உரிமை ஆவணம். நடப்புத் தளத்தின் கோப்பு அளவு விதிகளைப் பின்பற்றவும்.",
      "hi": "आवेदक का आधार विवरण और जन्म तिथि (केवल सरकारी फॉर्म में)।; परिवार के सदस्यों का आधार विवरण और जन्म तिथि (केवल सरकारी फॉर्म में)।; सक्रिय आधार-लिंक बैंक खाता, शाखा और IFSC विवरण।; आय प्रमाणपत्र।; केवल SC, ST या OBC आवेदकों के लिए जाति प्रमाणपत्र।; केवल BLC निर्माण के लिए भूमि स्वामित्व दस्तावेज़। वर्तमान पोर्टल की फाइल आकार सीमा देखें।"
    }
  },
  {
    "scheme": "pmay",
    "id": "pmay-u2-howto",
    "topics": [
      "apply"
    ],
    "url": "https://pmay-urban.gov.in/uploads/guidelines/AHP-SOP.pdf#page=21",
    "section": "AHP application flow",
    "checked": "2026-12-29",
    "summary": {
      "en": "Choose the applicable vertical before authenticating on the unified PMAY-U 2.0 portal. Complete eligibility check, family/housing/income and project details; submit and keep acknowledgement. A CSC or municipality can assist; sanction is separate.",
      "ta": "ஒருங்கிணைந்த தளத்தில் பிரிவைத் தேர்வு செய்து தகுதி/அங்கீகாரம், குடும்பம்/வீடு/வருமானம்/திட்ட விவரங்கள், சமர்ப்பிப்பு, ரசீது சேமிப்பு. CSC/நகராட்சி உதவலாம்; ஒப்புதல் தனி.",
      "hi": "एकीकृत पोर्टल में घटक चुनें, पात्रता/प्रमाणीकरण, परिवार/आवास/आय/परियोजना विवरण भरें, जमा कर रसीद रखें। CSC/नगर निकाय मदद कर सकते हैं; मंजूरी अलग है।"
    }
  },
  {
    "scheme": "pmjdy",
    "id": "jdy-account",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.pmjdy.gov.in/scheme",
    "section": "Scheme details",
    "checked": "2026-12-29",
    "summary": {
      "en": "The basic account route is for people without an existing bank account. Apply at a bank or Bank Mitra; this is an account, not a government cash grant.",
      "ta": "வங்கிக் கணக்கு இல்லாதவர்களுக்கு அடிப்படை கணக்கு; வங்கி/வங்கி மித்ரா மூலம். இது கணக்கு; இலவச பண உதவி அல்ல.",
      "hi": "बिना बैंक खाते वाले व्यक्ति के लिए मूल खाता; बैंक/बैंक मित्र से आवेदन। यह खाता है, नकद अनुदान नहीं।"
    }
  },
  {
    "scheme": "pmjdy",
    "id": "jdy-facilities",
    "topics": [
      "benefit"
    ],
    "url": "https://www.pmjdy.gov.in/scheme",
    "section": "Benefits",
    "checked": "2026-12-29",
    "summary": {
      "en": "No minimum balance; deposit interest and RuPay card. Eligible overdraft is up to ₹10,000; accident insurance varies with account/card conditions, not automatic cash.",
      "ta": "குறைந்தபட்ச இருப்பு தேவையில்லை; வட்டி மற்றும் RuPay அட்டை. தகுதியானவருக்கு ₹10,000 வரை ஓவர்டிராஃப்ட்; விபத்து காப்பீடு அட்டை விதிப்படி, இலவச பணம் அல்ல.",
      "hi": "न्यूनतम शेष नहीं; जमा ब्याज व RuPay कार्ड। पात्र ओवरड्राफ्ट ₹10,000 तक; दुर्घटना बीमा खाता/कार्ड शर्तों पर, स्वतः नकद नहीं।"
    }
  },
  {
    "scheme": "pmjdy",
    "id": "jdy-current-kyc",
    "topics": [
      "documents"
    ],
    "url": "https://www.rbi.org.in/commonman/Upload/English/Notification/PDFs/MD18KYCF6E92C82E1E1419D87323E3869BC9F13.pdf#page=24",
    "section": "RBI customer due diligence §16",
    "checked": "2026-12-29",
    "summary": {
      "en": "For normal account KYC, use accepted identity/address evidence or authorized KYC record with consent; PAN or Form 60 and bank-required additional documents. Ask the bank about current alternatives if you lack documents.",
      "ta": "வழக்கமான KYCக்கு ஏற்ற அடையாள/முகவரி சான்று அல்லது ஒப்புதலுடன் KYC பதிவு; PAN அல்லது Form 60, வங்கி கோரும் கூடுதல் சான்றுகள். இல்லாவிட்டால் மாற்று வழி வங்கியிடம் கேட்கவும்.",
      "hi": "सामान्य KYC में स्वीकृत पहचान/पता प्रमाण या सहमति सहित KYC रिकॉर्ड; PAN या फॉर्म 60 व बैंक के अतिरिक्त प्रमाण। दस्तावेज न हों तो बैंक से विकल्प पूछें।"
    }
  },
  {
    "scheme": "ayushman-bharat",
    "id": "pmjay-general-list",
    "topics": [
      "eligibility"
    ],
    "url": "https://nha.gov.in/img/resources/1623-NHA-IEC-Guidelines-3-01-21.pdf#page=18",
    "section": "General beneficiary criteria",
    "checked": "2026-12-29",
    "summary": {
      "en": "For ordinary PM-JAY (not the 70+ route), the SECC deprivation/occupation and approved state beneficiary lists determine access. Low income alone does not establish enrollment.",
      "ta": "பொது PM-JAY (70+ அல்ல) SECC வறுமை/தொழில் மற்றும் அங்கீகரிக்கப்பட்ட மாநில பயனாளர் பட்டியல் அடிப்படை; குறைந்த வருமானம் மட்டும் பதிவு அல்ல.",
      "hi": "सामान्य PM-JAY (70+ नहीं) में SECC वंचना/व्यवसाय व स्वीकृत राज्य लाभार्थी सूची आधार है; कम आय मात्र नामांकन नहीं।"
    }
  },
  {
    "scheme": "ayushman-bharat",
    "id": "pmjay-general-id",
    "topics": [
      "documents"
    ],
    "url": "https://nha.gov.in/img/pmjay-files/RFP_ISA_Vol_II.pdf#page=25",
    "section": "Section 9(c), general route",
    "checked": "2026-12-29",
    "summary": {
      "en": "For ordinary listed beneficiaries, the empanelled provider can verify identity using Aadhaar or accepted alternate valid ID; confirm state-specific household proof. This does not replace mandatory Aadhaar e-KYC for the separate 70+ route.",
      "ta": "பொதுப் பட்டியல் பயனாளிக்கு அங்கீகரிக்கப்பட்ட மருத்துவமனை ஆதார் அல்லது ஏற்ற மாற்றுச் சான்று; மாநில குடும்பச் சான்று உறுதி. தனி 70+ வழிக்கு ஆதார் e-KYC கட்டாயம்.",
      "hi": "सामान्य सूचीबद्ध लाभार्थी के लिए सूचीबद्ध अस्पताल आधार/स्वीकृत अन्य ID जाँच सकता है; राज्य का परिवार प्रमाण पूछें। अलग 70+ मार्ग में आधार ई-KYC अनिवार्य है।"
    }
  },
  {
    "scheme": "ayushman-bharat",
    "id": "pmjay-senior-eligibility",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf#page=1",
    "section": "Senior FAQ 1–4",
    "checked": "2026-12-29",
    "summary": {
      "en": "For the separate senior route, age 70+ as recorded in Aadhaar, regardless of income. Aadhaar-based e-KYC is required for a distinct senior card.",
      "ta": "தனி முதியோர் வழி: ஆதாரில் 70+ வயது, வருமான வரம்பில்லை. தனி முதியோர் அட்டைக்கு ஆதார் e-KYC தேவை.",
      "hi": "अलग वरिष्ठ मार्ग: आधार में 70+ आयु, आय सीमा नहीं। अलग वरिष्ठ कार्ड के लिए आधार ई-KYC आवश्यक।"
    }
  },
  {
    "scheme": "ayushman-bharat",
    "id": "pmjay-senior-apply",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf#page=1",
    "section": "Senior FAQ 5–10",
    "checked": "2026-12-29",
    "summary": {
      "en": "For 70+ only, Aadhaar is the listed enrollment document. Apply at the NHA beneficiary portal or Ayushman app; other 70+ family members can be added. No waiting period after enrollment, subject to covered treatment.",
      "ta": "70+ வழிக்கு ஆதார் மட்டும் பதிவு ஆவணம். NHA பயனாளர் தளம்/ஆயுஷ்மான் செயலியில் பதிவு; மற்ற 70+ குடும்ப உறுப்பினர் சேர்க்கலாம். பதிவுக்குப் பின் காத்திருப்பு இல்லை; பொருந்தும் சிகிச்சை மட்டும்.",
      "hi": "केवल 70+ मार्ग में नामांकन दस्तावेज आधार। NHA पोर्टल/आयुष्मान ऐप से आवेदन; अन्य 70+ परिवार सदस्य जोड़ सकते हैं। नामांकन बाद प्रतीक्षा नहीं; कवर उपचार लागू।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "pmkvy",
    "id": "pmkvy-stt-rpl",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://www.msde.gov.in/static/uploads/2024/04/PMKVY-4.0-Guidelines.pdf#page=12",
    "section": "Section 2, target group and age",
    "checked": "2026-12-29",
    "summary": {
      "en": "Short-term training/special projects target ages 15–45. Recognition of Prior Learning targets 18–59 with prior job-role experience. Confirm Indian nationality, valid Aadhaar and course-specific requirements.",
      "ta": "குறுகிய பயிற்சி/சிறப்புத் திட்டம் 15–45; முன் அனுபவ அங்கீகாரம் 18–59, வேலை அனுபவம் தேவை. இந்திய குடியுரிமை, ஆதார், பாடத் தகுதி உறுதி.",
      "hi": "लघु प्रशिक्षण/विशेष परियोजनाएँ 15–45; पूर्व कौशल मान्यता 18–59, कार्य अनुभव आवश्यक। भारतीय नागरिकता, आधार व पाठ्यक्रम शर्तें जाँचें।"
    }
  },
  {
    "scheme": "pmkvy",
    "id": "pmkvy-role-proof",
    "topics": [
      "documents"
    ],
    "url": "https://www.msde.gov.in/static/uploads/2024/04/PMKVY-4.0-Guidelines.pdf#page=12",
    "section": "Section 2, eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Valid Aadhaar and education or work-experience evidence as required by the chosen job role. Prior experience is required for RPL; there is no universal qualification document list.",
      "ta": "ஆதார் மற்றும் தேர்வு செய்த தொழில் பிரிவின் கல்வி/பணி அனுபவ சான்று. RPLக்கு முன் அனுபவம் தேவை; ஒரே பொதுப் பட்டியல் இல்லை.",
      "hi": "वैध आधार व चुनी भूमिका की शिक्षा/कार्य अनुभव के प्रमाण। RPL में पूर्व अनुभव आवश्यक; एक सार्वभौमिक योग्यता सूची नहीं।"
    }
  },
  {
    "scheme": "pmkvy",
    "id": "pmkvy-registration",
    "topics": [
      "apply"
    ],
    "url": "https://www.msde.gov.in/static/uploads/2024/02/PMKVY-4.0-Guidelines_final-copy.pdf#page=33",
    "section": "Skill Hubs §4.2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Skill India Digital manages enrollment through certification. Check active batches, role eligibility and training centre; complete the applicable assessment. A training place or job is not guaranteed.",
      "ta": "Skill India Digital பதிவு முதல் சான்றிதழ் வரை. நடப்பு தொகுதி, தொழில் தகுதி, மையம் சரிபார்த்து மதிப்பீடு முடிக்கவும்; பயிற்சி இடம்/வேலை உறுதி இல்லை.",
      "hi": "Skill India Digital नामांकन से प्रमाणन तक। सक्रिय बैच, भूमिका पात्रता व केंद्र जाँचकर मूल्यांकन पूरा करें; प्रशिक्षण स्थान/नौकरी सुनिश्चित नहीं।"
    }
  },
  {
    "scheme": "pmay",
    "id": "pmay-u2-current-manual",
    "topics": [
      "apply"
    ],
    "url": "https://www.mohua.gov.in/static/uploads/2026/12/0dd61888920ec43958e9eb0ebee8c5fc.pdf#page=10",
    "section": "December 2026 ministry handbook, seven-step application guide",
    "checked": "2026-12-29",
    "summary": {
      "en": "Current ministry guide: submit through unified portal or mobile app, read requirements, choose BLC/AHP/ISS, authenticate only with consent on the official portal, fill relevant details, review, submit and retain acknowledgement. CSC and ULB assistance is available.",
      "ta": "அமைச்சக நடப்பு வழிகாட்டி: ஒருங்கிணைந்த தளம்/செயலியில் விதிகள் படித்து BLC/AHP/ISS பிரிவு தேர்வு, அரசு தளத்தில் ஒப்புதலுடன் அடையாள சரிபார்ப்பு, விவரங்கள், மீள்பார்வு, சமர்ப்பிப்பு மற்றும் ரசீது. CSC/உள்ளாட்சி உதவி உண்டு.",
      "hi": "मंत्रालय का वर्तमान मार्गदर्शन: एकीकृत पोर्टल/ऐप, शर्तें पढ़ें, BLC/AHP/ISS चुनें, आधिकारिक पोर्टल पर सहमति सहित प्रमाणीकरण, विवरण भरें, जाँचें, जमा करें व रसीद रखें। CSC/नगर निकाय सहायता उपलब्ध।"
    }
  },
  {
    "scheme": "vetri-magalir-goats",
    "id": "vetri-goat-benefit",
    "topics": [
      "benefit",
      "age"
    ],
    "url": "https://tnahschemes.tn.gov.in/",
    "section": "Goat scheme card",
    "checked": "2026-12-29",
    "summary": {
      "en": "Five goats or sheep with full subsidy for eligible applicants aged 18–60 in selected rural blocks. This is a livestock benefit, not automatic cash.",
      "ta": "தேர்ந்தெடுக்கப்பட்ட கிராம வட்டாரங்களில் 18–60 வயது தகுதியானவருக்கு முழு மானியத்தில் ஐந்து ஆடு/செம்மறி; தானாக பண உதவி அல்ல.",
      "hi": "चयनित ग्रामीण ब्लॉकों में पात्र 18–60 आयु आवेदकों को पूर्ण अनुदान पर पाँच बकरी/भेड़; स्वतः नकद नहीं।"
    }
  },
  {
    "scheme": "vetri-magalir-goats",
    "id": "vetri-goat-amendment",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.stationeryprinting.tn.gov.in/extraordinary/2026/525_Ex_II_1_2026.pdf#page=1",
    "section": "G.O. 171, 10 Dec 2026, notification I",
    "checked": "2026-12-29",
    "summary": {
      "en": "December amendment identifies rural destitute widows, deserted women, transgender persons and persons with disabilities as target groups. Verify other portal conditions, including selected village.",
      "ta": "டிசம்பர் திருத்தம் கிராமப்புற ஆதரவற்ற விதவை, கைவிடப்பட்ட பெண்கள், திருநங்கை, மாற்றுத்திறனாளிகளை இலக்காகக் குறிப்பிடுகிறது; தேர்ந்தெடுத்த கிராமம் உள்ளிட்ட விதிகளை உறுதி செய்யவும்.",
      "hi": "दिसंबर संशोधन ग्रामीण निराश्रित विधवा, परित्यक्ता, ट्रांसजेंडर व दिव्यांग व्यक्तियों को लक्षित करता है; चयनित गांव सहित अन्य नियम जाँचें।"
    }
  },
  {
    "scheme": "vetri-magalir-goats",
    "id": "vetri-goat-assets",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tnahschemes.tn.gov.in/",
    "section": "Goat Eligibility Criteria modal",
    "checked": "2026-12-29",
    "summary": {
      "en": "Permanent resident of selected village, household income up to ₹2.5 lakh, no land except specified residential/government housing exceptions, no livestock except fewer than 100 poultry; no listed prior livelihood benefit or regular government-related employment.",
      "ta": "தேர்ந்தெடுத்த கிராமத்தில் நிரந்தர வசிப்பு, குடும்ப வருமானம் ₹2.5 லட்சம் வரை, குடியிருப்பு/அரசு வீட்டு விதிவிலக்கு தவிர நிலமில்லை, 100க்குக் குறைவான கோழி தவிர கால்நடை இல்லை; குறிப்பிடப்பட்ட முன் உதவி/நிரந்தர அரசு சார்ந்த வேலை இல்லை.",
      "hi": "चयनित गांव में स्थायी निवास, पारिवारिक आय ₹2.5 लाख तक, निर्दिष्ट आवास अपवाद को छोड़ भूमि नहीं, 100 से कम मुर्गियों को छोड़ पशु नहीं; निर्दिष्ट पूर्व लाभ/नियमित सरकारी-संबद्ध नौकरी नहीं।"
    }
  },
  {
    "scheme": "vetri-magalir-goats",
    "id": "vetri-goat-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.stationeryprinting.tn.gov.in/extraordinary/2026/493_Ex_II_1_2026.pdf#page=1",
    "section": "G.O. 149 notification I preamble",
    "checked": "2026-12-29",
    "summary": {
      "en": "Proof categories identified include age, income, land and livestock holdings, community and applicable widow/desertion/transgender/disability certificates. UDID 40%+ for relevant dependent-disability pathway; confirm exact uploads.",
      "ta": "வயது, வருமானம், நிலம்/கால்நடை, சமுதாயம், பொருந்தும் விதவை/கைவிடப்பட்டவர்/திருநங்கை/மாற்றுத்திறன் சான்றுகள். சார்ந்தவர் மாற்றுத்திறன் வழிக்கு 40%+ UDID; சரியான பதிவேற்றம் உறுதி.",
      "hi": "आयु, आय, भूमि/पशुधन, समुदाय और लागू विधवा/परित्यक्ता/ट्रांसजेंडर/दिव्यांगता प्रमाण। आश्रित दिव्यांगता मार्ग में 40%+ UDID; सटीक अपलोड जाँचें।"
    }
  },
  {
    "scheme": "vetri-magalir-goats",
    "id": "vetri-goat-apply",
    "topics": [
      "apply"
    ],
    "url": "https://tnahschemes.tn.gov.in/",
    "section": "Application workflow and goat conditions",
    "checked": "2026-12-29",
    "summary": {
      "en": "Start with family card and Aadhaar on the government portal or assisted block/district office. Documents and field conditions are checked, committee selects; selected beneficiaries maintain animals for two years and cooperate with veterinary care.",
      "ta": "அரசுத் தளம்/வட்டார அல்லது மாவட்ட உதவி மூலம் குடும்ப அட்டை, ஆதாருடன் தொடங்கவும். ஆவணம்/கள ஆய்வு, குழுத் தேர்வு; தேர்வானவர் இரண்டு ஆண்டுகள் கால்நடை பராமரிப்பு, மருத்துவ சேவைக்கு ஒத்துழைப்பு.",
      "hi": "सरकारी पोर्टल या ब्लॉक/जिला सहायता से परिवार कार्ड और आधार के साथ शुरुआत। दस्तावेज़/मैदानी जाँच और समिति चयन; चयनित लाभार्थी दो वर्ष पशु देखभाल व पशु चिकित्सा सहयोग करें।"
    }
  },
  {
    "scheme": "tn-free-milch-cow",
    "id": "milch-cow-benefit",
    "topics": [
      "benefit",
      "age",
      "eligibility"
    ],
    "url": "https://tnahschemes.tn.gov.in/",
    "section": "Cow scheme eligibility modal",
    "checked": "2026-12-29",
    "summary": {
      "en": "One free milch cow for eligible rural women or transgender applicants aged 18–60. BPL, SC/ST and women-headed households are prioritised, not guaranteed.",
      "ta": "18–60 வயது தகுதியான கிராமப்புற மகளிர்/திருநங்கைக்கு இலவச கறவை மாடு. BPL, SC/ST, பெண் தலைமை குடும்பங்களுக்கு முன்னுரிமை; உறுதி அல்ல.",
      "hi": "पात्र ग्रामीण महिला/ट्रांसजेंडर आवेदक आयु 18–60 को एक निःशुल्क दुधारू गाय। BPL, SC/ST, महिला-प्रधान परिवार प्राथमिकता; गारंटी नहीं।"
    }
  },
  {
    "scheme": "tn-free-milch-cow",
    "id": "milch-cow-amendment",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.stationeryprinting.tn.gov.in/extraordinary/2026/525_Ex_II_1_2026.pdf#page=2",
    "section": "G.O. 171, 10 Dec 2026, notification II",
    "checked": "2026-12-29",
    "summary": {
      "en": "The amended cow notification refers to rural women; the current portal also describes transgender applicants. Refer uncertain category cases to the department rather than inferring from gender.",
      "ta": "திருத்தப்பட்ட மாடு அறிவிப்பு கிராமப்புற மகளிரைக் குறிப்பிடுகிறது; நடப்பு தளத்தில் திருநங்கையும் குறிப்பிடப்படுகிறது. பாலினத்தை ஊகிக்காமல் பிரிவுச் சந்தேகத்தைத் துறையில் உறுதி செய்யவும்.",
      "hi": "संशोधित गाय अधिसूचना ग्रामीण महिलाओं को निर्दिष्ट करती है; वर्तमान पोर्टल ट्रांसजेंडर आवेदकों को भी बताता है। लिंग का अनुमान न लगाकर विभाग से श्रेणी स्पष्ट करें।"
    }
  },
  {
    "scheme": "tn-free-milch-cow",
    "id": "milch-cow-assets",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tnahschemes.tn.gov.in/",
    "section": "Cow Eligibility Criteria modal",
    "checked": "2026-12-29",
    "summary": {
      "en": "Family income at most ₹2.5 lakh, land no more than 2.5 acres, no household milch animal, no listed past livelihood benefit or regular government/salaried or elected local-body employment. Sufficient housing, fodder and water needed.",
      "ta": "குடும்ப வருமானம் ₹2.5 லட்சம் வரை, நிலம் 2.5 ஏக்கர் வரை, குடும்பத்தில் கறவை கால்நடை இல்லை; குறிப்பிடப்பட்ட முன் உதவி/நிரந்தர அரசு அல்லது உள்ளாட்சி ஊதிய/தேர்ந்தெடுக்கப்பட்ட பதவி இல்லை. கொட்டகை, தீவனம், நீர் தேவை.",
      "hi": "पारिवारिक आय ₹2.5 लाख तक, भूमि 2.5 एकड़ तक, परिवार में दुधारू पशु नहीं; निर्दिष्ट पूर्व लाभ/नियमित सरकारी अथवा वेतनभोगी/निर्वाचित स्थानीय निकाय पद नहीं। आवास, चारा और पानी चाहिए।"
    }
  },
  {
    "scheme": "tn-free-milch-cow",
    "id": "milch-cow-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.stationeryprinting.tn.gov.in/extraordinary/2026/493_Ex_II_1_2026.pdf#page=5",
    "section": "G.O. 149 notification II preamble",
    "checked": "2026-12-29",
    "summary": {
      "en": "Age, income, land and livestock-holding certificates; community and vulnerability certificates when applicable. Confirm the cow-specific 2.5-acre and no-milch-animal proofs; dependent disability priority needs applicable UDID.",
      "ta": "வயது, வருமானம், நிலம்/கால்நடை சான்றுகள்; பொருந்தும் சமுதாய/பாதிப்பு பிரிவுச் சான்றுகள். 2.5 ஏக்கர்/கறவை கால்நடை இல்லாத சான்று; சார்ந்தவர் மாற்றுத்திறன் முன்னுரிமைக்கு UDID.",
      "hi": "आयु, आय, भूमि/पशुधन प्रमाण; लागू समुदाय व संवेदनशील श्रेणी प्रमाण। गाय के लिए 2.5 एकड़/दुधारू पशु न होने का प्रमाण जाँचें; आश्रित दिव्यांगता प्राथमिकता हेतु UDID।"
    }
  },
  {
    "scheme": "tn-free-milch-cow",
    "id": "milch-cow-apply",
    "topics": [
      "apply"
    ],
    "url": "https://tnahschemes.tn.gov.in/",
    "section": "Cow application and monitoring",
    "checked": "2026-12-29",
    "summary": {
      "en": "Select Free Milch Cow in the official portal or seek assisted block/district enrollment. Verify field arrangements and committee decision, agree to post-distribution monitoring and veterinary services.",
      "ta": "அரசுத் தளத்தில் இலவச கறவை மாடு தேர்வு அல்லது வட்டார/மாவட்ட உதவி. கள ஏற்பாடுகள், குழுத் தேர்வு உறுதி; வழங்கிய பின் கண்காணிப்பு மற்றும் கால்நடை மருத்துவ சேவை ஒப்புதல்.",
      "hi": "सरकारी पोर्टल पर निःशुल्क दुधारू गाय चुनें या ब्लॉक/जिला सहायता लें। मैदानी व्यवस्था व समिति चयन की पुष्टि; वितरण बाद निगरानी व पशु चिकित्सा सहयोग।"
    }
  },
  {
    "scheme": "vetri-magalir-goats",
    "id": "vetri-goat-aadhaar",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.stationeryprinting.tn.gov.in/extraordinary/2026/493_Ex_II_1_2026.pdf#page=3",
    "section": "G.O.149 identity verification, adult exception",
    "checked": "2026-12-29",
    "summary": {
      "en": "If Aadhaar has not been assigned, the Gazette provides a checked enrolment ID (EID) plus one accepted photo identity document, and alternatives for authentication failure. Ask the official office; do not enter such identifiers into JanMitra.",
      "ta": "ஆதார் வழங்கப்படவில்லை என்றால் அரசு அறிவிப்பில் சரிபார்க்கப்பட்ட EID மற்றும் ஏற்ற புகைப்பட அடையாளச் சான்று; அங்கீகாரம் தோல்விக்கு மாற்று வழி. அரசு அலுவலகத்தில் கேளுங்கள்; ஜனமித்ராவில் எண்களை உள்ளிட வேண்டாம்.",
      "hi": "आधार न मिलने पर राजपत्र में सत्यापित EID व एक स्वीकृत फोटो पहचान, प्रमाणीकरण विफलता में विकल्प। सरकारी कार्यालय से पूछें; जनमित्र में नंबर न दें।"
    }
  },
  {
    "scheme": "tn-free-milch-cow",
    "id": "milch-cow-aadhaar",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.stationeryprinting.tn.gov.in/extraordinary/2026/493_Ex_II_1_2026.pdf#page=7",
    "section": "G.O.149 identity verification, adult exception",
    "checked": "2026-12-29",
    "summary": {
      "en": "If Aadhaar has not been assigned, the Gazette provides a checked enrolment ID (EID) plus one accepted photo identity document, and alternatives for authentication failure. Ask the official office; do not enter such identifiers into JanMitra.",
      "ta": "ஆதார் வழங்கப்படவில்லை என்றால் அரசு அறிவிப்பில் சரிபார்க்கப்பட்ட EID மற்றும் ஏற்ற புகைப்பட அடையாளச் சான்று; அங்கீகாரம் தோல்விக்கு மாற்று வழி. அரசு அலுவலகத்தில் கேளுங்கள்; ஜனமித்ராவில் எண்களை உள்ளிட வேண்டாம்.",
      "hi": "आधार न मिलने पर राजपत्र में सत्यापित EID व एक स्वीकृत फोटो पहचान, प्रमाणीकरण विफलता में विकल्प। सरकारी कार्यालय से पूछें; जनमित्र में नंबर न दें।"
    }
  },
  {
    "scheme": "vb-g-ram-g",
    "id": "vbgramg-transition",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.pib.gov.in/FaqDetails.aspx?ModuleId=4&NoteId=158511&lang=1&reg=6",
    "section": "FAQ commencement and transition",
    "checked": "2026-12-29",
    "summary": {
      "en": "From 1 July 2026 VB-G RAM G replaced MGNREGA nationally; existing verified job cards remain valid until the new card is issued, and current works can transition.",
      "ta": "1 ஜூலை 2026 முதல் நாடு முழுவதும் MGNREGAக்கு பதில் VB-G RAM G; புதிய அட்டை வரும் வரை சரிபார்த்த பழைய வேலை அட்டை செல்லும், நடப்பு வேலை மாற்றப்படும்.",
      "hi": "1 जुलाई 2026 से देशभर में MGNREGA की जगह VB-G RAM G; सत्यापित पुराने जॉब कार्ड नए कार्ड तक मान्य, चालू कार्य स्थानांतरित।"
    }
  },
  {
    "scheme": "vb-g-ram-g",
    "id": "vbgramg-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://ncs.gov.in/viksitBharatScheme",
    "section": "Eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ordinarily resident rural household, at least one adult aged 18+ willing to do unskilled manual work. No income, education or BPL threshold; not for urban areas.",
      "ta": "கிராமத்தில் வழக்கமாக வசிக்கும் குடும்பம், 18+ வயது திறன் தேவையற்ற உடல் உழைப்புக்கு விருப்பம். வருமானம்/கல்வி/BPL வரம்பில்லை; நகர்ப்புறம் அல்ல.",
      "hi": "सामान्य ग्रामीण निवासी परिवार, 18+ वयस्क अकुशल श्रम हेतु इच्छुक। आय, शिक्षा या BPL सीमा नहीं; शहरी क्षेत्र नहीं।"
    }
  },
  {
    "scheme": "vb-g-ram-g",
    "id": "vbgramg-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://www.pib.gov.in/FaqDetails.aspx?ModuleId=4&NoteId=158511&lang=1&reg=6",
    "section": "FAQs employment guarantee",
    "checked": "2026-12-29",
    "summary": {
      "en": "125 days of wage work per eligible household per financial year, not per person. Work within 15 days of demand; statutory unemployment allowance subject to rules if work not provided.",
      "ta": "தகுதியான குடும்பத்திற்கு நிதியாண்டில் 125 நாள் ஊதிய வேலை; நபருக்கு அல்ல. கோரிய 15 நாளில் வேலை; இல்லையெனில் விதிப்படி வேலையின்மை உதவி.",
      "hi": "प्रति पात्र परिवार वित्त वर्ष में 125 दिन मजदूरी कार्य, प्रति व्यक्ति नहीं। मांग के 15 दिन में काम; न मिलने पर नियम अनुसार बेरोजगारी भत्ता।"
    }
  },
  {
    "scheme": "vb-g-ram-g",
    "id": "vbgramg-documents",
    "topics": [
      "documents"
    ],
    "url": "https://ncs.gov.in/viksitBharatScheme",
    "section": "Required documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Household names, ages and address; residence proof and existing job card if applicable. Adult photos, bank/post-office details, Aadhaar if available or insurance details may be requested. Confirm local checklist.",
      "ta": "குடும்ப உறுப்பினர் பெயர், வயது, முகவரி; வசிப்பிடச் சான்று, பொருந்தினால் பழைய வேலை அட்டை. புகைப்படம், வங்கி/அஞ்சலக விவரம், இருந்தால் ஆதார், காப்பீடு விவரம் கேட்கப்படலாம். உள்ளாட்சி பட்டியல் உறுதி.",
      "hi": "परिवार के नाम, आयु, पता; निवास प्रमाण और लागू पुराना जॉब कार्ड। फोटो, बैंक/डाकघर विवरण, उपलब्ध आधार या बीमा विवरण मांगा जा सकता है। स्थानीय सूची जाँचें।"
    }
  },
  {
    "scheme": "vb-g-ram-g",
    "id": "vbgramg-apply",
    "topics": [
      "apply"
    ],
    "url": "https://www.pib.gov.in/FaqDetails.aspx?ModuleId=4&NoteId=158511&lang=1&reg=6",
    "section": "FAQs registration and work demand",
    "checked": "2026-12-29",
    "summary": {
      "en": "Register at Gram Panchayat; request work orally, in writing/Form 6 or approved digital channel, retain dated receipt. Track wages in official MIS. Registration alone is not a job allocation.",
      "ta": "ஊராட்சியில் பதிவு; வாய்மொழி/எழுத்து Form 6 அல்லது அனுமதித்த டிஜிட்டல் வழியில் வேலை கோரி தேதியிட்ட ரசீது வைத்துக்கொள்ளவும். ஊதியத்தை MISல் சரிபார்க்கவும்; பதிவு மட்டும் வேலை ஒதுக்கீடு அல்ல.",
      "hi": "ग्राम पंचायत में पंजीकरण; मौखिक, लिखित फॉर्म 6 या अधिकृत डिजिटल माध्यम से काम मांगें, दिनांकित रसीद रखें। आधिकारिक MIS में मजदूरी देखें; पंजीकरण मात्र काम का आवंटन नहीं।"
    }
  },
  {
    "scheme": "vb-g-ram-g",
    "id": "vbgramg-wages",
    "topics": [
      "benefit",
      "apply"
    ],
    "url": "https://www.pib.gov.in/FaqDetails.aspx?ModuleId=4&NoteId=158511&lang=1&reg=6",
    "section": "FAQs wage and seasonal pause",
    "checked": "2026-12-29",
    "summary": {
      "en": "Wages paid to individual bank/post office account within prescribed time; rate depends on official state notification. State may notify peak agriculture no-work periods. Verify actual records at local office.",
      "ta": "நியமிக்கப்பட்ட காலத்தில் தனிப்பட்ட வங்கி/அஞ்சலக கணக்கில் ஊதியம்; மாநில அரசு விகிதம் பொருந்தும். உச்ச விவசாய காலத்திற்கு வேலை நிறுத்த காலம் அறிவிக்கலாம்; உள்ளாட்சியில் பதிவு சரிபார்க்கவும்.",
      "hi": "निर्धारित समय में बैंक/डाकघर खाते में मजदूरी; राज्य की अधिसूचित दर लागू। कृषि व्यस्त अवधि में राज्य काम रोक सकता है; स्थानीय रिकॉर्ड जाँचें।"
    }
  },
  {
    "scheme": "vetri-magalir-goats",
    "id": "vetri-goat-district-window",
    "topics": [
      "benefit",
      "apply"
    ],
    "url": "https://chengalpattu.nic.in/animal-husbandry-and-veterinary-services/",
    "section": "Chengalpattu district first phase, Lathur Panchayat Union",
    "checked": "2026-12-29",
    "summary": {
      "en": "District notice specifies five goats/sheep valued ₹30,000, two-year insurance, ₹2,500 transport/feed and ₹2,000 incentive after proper one-year care; Lathur first phase. The 27 Nov–17 Dec 2026 intake ended; new window not confirmed.",
      "ta": "செங்கல்பட்டு லத்தூர் முதல் கட்டம்: ₹30,000 மதிப்பு ஐந்து ஆடுகள், இரண்டு ஆண்டு காப்பீடு, ₹2,500 போக்குவரத்து/தீவனம், ஒரு ஆண்டு நல்ல பராமரிப்புக்கு ₹2,000. 27 நவம்பர்–17 டிசம்பர் 2026 காலம் முடிந்தது; புதிய காலம் உறுதி இல்லை.",
      "hi": "चेंगलपट्टू लाथूर प्रथम चरण: ₹30,000 मूल्य पाँच बकरी/भेड़, दो वर्ष बीमा, ₹2,500 परिवहन/चारा, एक वर्ष उचित देखभाल पर ₹2,000 प्रोत्साहन। 27 नवंबर–17 दिसंबर 2026 आवेदन समाप्त; नई अवधि अपुष्ट।"
    }
  },
  {
    "scheme": "tn-free-milch-cow",
    "id": "milch-cow-district-window",
    "topics": [
      "benefit",
      "apply"
    ],
    "url": "https://chengalpattu.nic.in/animal-husbandry-and-veterinary-services/",
    "section": "Chengalpattu district first phase, Lathur Panchayat Union",
    "checked": "2026-12-29",
    "summary": {
      "en": "Chengalpattu notice specifies cow valued ₹50,000, two-year insurance and ₹3,000 transport/fodder in first-phase Lathur. Intake 27 Nov–17 Dec 2026 ended; check next official district notice.",
      "ta": "செங்கல்பட்டு லத்தூர் முதல் கட்டம்: ₹50,000 மதிப்பு மாடு, இரண்டாண்டு காப்பீடு, ₹3,000 போக்குவரத்து/தீவனம். 27 நவம்பர்–17 டிசம்பர் 2026 காலம் முடிந்தது; அடுத்த மாவட்ட அறிவிப்பு பார்க்கவும்.",
      "hi": "चेंगलपट्टू लाथूर प्रथम चरण: ₹50,000 मूल्य गाय, दो वर्ष बीमा, ₹3,000 परिवहन/चारा। 27 नवंबर–17 दिसंबर 2026 आवेदन समाप्त; अगली जिला सूचना देखें।"
    }
  },
  {
    "scheme": "pm-surya-ghar",
    "id": "surya-intake-dec18",
    "topics": [
      "apply",
      "eligibility"
    ],
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351419&lang=1&reg=3",
    "section": "18 December 2026 Ministry update",
    "checked": "2026-12-30",
    "summary": {
      "en": "Direct household (non-ULA) intake paused at 72 lakh active applications. States/UTs may submit sanctioned utility-led aggregation (ULA) allocations for weaker households (around 28 lakh sanctioned). No fresh direct slot confirmed; only the national portal can confirm availability. Installation milestones do not prove reopening.",
      "ta": "72 லட்ச நேரடி (non-ULA) விண்ணப்ப வரம்பில் புதிய பதிவு நிறுத்தப்பட்டது. பொருளாதாரத்தில் பின்தங்கிய குடும்பங்களுக்கான ஒப்புதல் பெற்ற ULA ஒதுக்கீடுகளை (சுமார் 28 லட்சம்) மாநிலங்கள்/யூனியன் பிரதேசங்கள் சமர்ப்பிக்கலாம். புதிய நேரடி இடம் உறுதி இல்லை; தேசிய தளம் மட்டும் கிடைப்பதை உறுதி செய்யும். நிறுவல் எண்ணிக்கை பதிவு திறந்ததற்குச் சான்றல்ல.",
      "hi": "72 लाख सक्रिय सीधे (गैर-ULA) आवेदन की सीमा पर नया पंजीकरण रुका। कमजोर परिवारों हेतु स्वीकृत ULA आवंटन (लगभग 28 लाख) राज्य/केंद्रशासित प्रदेश जमा कर सकते हैं। नया सीधा स्लॉट अपुष्ट है; उपलब्धता केवल राष्ट्रीय पोर्टल से जाँचें। स्थापना उपलब्धि से आवेदन खुलना सिद्ध नहीं।"
    },
    "preferredTopics": [
      "eligibility",
      "apply"
    ]
  },
  {
    "scheme": "pm-surya-ghar",
    "id": "surya-archiving",
    "topics": [
      "apply",
      "eligibility"
    ],
    "url": "https://mnre.gov.in/static/uploads/2026/12/489e528f9cdb91c1248287fe7312fee4.pdf#page=5",
    "section": "23 November 2026 OM summarized in MNRE updates",
    "checked": "2026-12-29",
    "summary": {
      "en": "For the specified non-ULA applications without JanSamarth bank loans, vendor selection within 15 days and installation within 45 days of selection are required to avoid archiving; batches on Dec 10, 20 and 30. Archived applicants can reapply only when slots reopen.",
      "ta": "JanSamarth வங்கிக் கடன் இல்லாத குறிப்பிட்ட non-ULA விண்ணப்பத்தில் 15 நாளில் நிறுவனம் தேர்வு, தேர்விலிருந்து 45 நாளில் நிறுவல் இல்லாவிட்டால் காப்பகப்படுத்தப்படும்; டிசம்பர் 10,20,30 கட்டங்கள். இடம் திறந்தால் மட்டும் மீண்டும் பதிவு.",
      "hi": "निर्दिष्ट गैर-ULA बिना JanSamarth ऋण आवेदन में 15 दिन में विक्रेता चयन, चयन से 45 दिन में स्थापना; नहीं तो 10,20,30 दिसंबर चरणों में संग्रहित। स्लॉट खुलने पर ही पुनः आवेदन।"
    }
  },
  {
    "scheme": "pm-surya-ghar",
    "id": "surya-deadline",
    "topics": [
      "apply"
    ],
    "url": "https://mnre.gov.in/static/uploads/2026/12/489e528f9cdb91c1248287fe7312fee4.pdf#page=5",
    "section": "National portal installation submission cutoff",
    "checked": "2026-12-29",
    "summary": {
      "en": "Installations must be completed and uploaded to the portal by 31 March 2027 for central financial assistance. This is an installation deadline, not a promise of fresh registration.",
      "ta": "ஒன்றிய மானியத்திற்கு 31 மார்ச் 2027க்குள் நிறுவலை முடித்து தளத்தில் சமர்ப்பிக்க வேண்டும். இது நிறுவல் காலக்கெடு; புதிய பதிவுக்கு உறுதியல்ல.",
      "hi": "केंद्रीय सहायता हेतु 31 मार्च 2027 तक स्थापना एवं पोर्टल पर विवरण जमा। यह स्थापना समयसीमा है, नया नामांकन सुनिश्चित नहीं।"
    }
  },
  {
    "scheme": "pm-surya-ghar",
    "id": "surya-consumer",
    "topics": [
      "eligibility"
    ],
    "url": "https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf#page=9",
    "section": "Residential consumer eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "A valid residential electricity consumer ID, eligible roof access and approved grid-connected system are required. Commercial or stand-alone off-grid systems do not receive the household CFA.",
      "ta": "செல்லுபடியாகும் வீட்டு மின் நுகர்வோர் எண், மேற்கூரை உரிமை/அனுமதி, விதிப்படி மின்கட்டமைப்பு இணைப்பு தேவை. வணிக அல்லது தனி மின்கட்டமைப்பில்லா அமைப்புக்கு வீட்டு மானியம் இல்லை.",
      "hi": "वैध घरेलू बिजली उपभोक्ता ID, पात्र छत उपयोग अधिकार और नियमानुसार ग्रिड जुड़ा सिस्टम आवश्यक। वाणिज्यिक या स्वतंत्र ऑफ-ग्रिड सिस्टम को घरेलू CFA नहीं।"
    }
  },
  {
    "scheme": "pm-surya-ghar",
    "id": "surya-standard-cfa",
    "topics": [
      "benefit"
    ],
    "url": "https://mnre.gov.in/static/uploads/2025/07/5307df6a2e5fa7bdf8a5efa80a5ab29c.pdf#page=9",
    "section": "Standard household central assistance",
    "checked": "2026-12-29",
    "summary": {
      "en": "Standard benchmark CFA is ₹30,000 for 1 kW, ₹60,000 for 2 kW and ₹78,000 for 3 kW or more; regional/state variations and installation verification apply. Costs and electricity savings vary; no universal free electricity guarantee.",
      "ta": "பொது அளவிலான ஒன்றிய மானியம் 1 kW ₹30,000, 2 kW ₹60,000, 3 kW அல்லது மேல் ₹78,000; மாநில/பகுதி மாறுபாடு, நிறுவல் சரிபார்ப்பு பொருந்தும். செலவு, மின் சேமிப்பு மாறும்; அனைவருக்கும் இலவச மின்சாரம் உறுதி அல்ல.",
      "hi": "सामान्य केंद्रीय CFA 1 kW ₹30,000, 2 kW ₹60,000, 3 kW या अधिक ₹78,000; क्षेत्र/राज्य भिन्नता व स्थापना जाँच लागू। लागत व बचत अलग; सभी को मुफ्त बिजली की गारंटी नहीं।"
    }
  },
  {
    "scheme": "pm-surya-ghar",
    "id": "surya-project-docs",
    "topics": [
      "documents"
    ],
    "url": "https://mnre.gov.in/static/uploads/2025/07/5307df6a2e5fa7bdf8a5efa80a5ab29c.pdf#page=12",
    "section": "After installation, portal and DISCOM steps",
    "checked": "2026-12-29",
    "summary": {
      "en": "Vendor supplies installed-system details and relevant documents; consumer uploads geo-tagged photos and system records. DISCOM inspects and completes metering/commissioning process.",
      "ta": "நிறுவனம் நிறுவல் விவரம், உரிய ஆவணங்களை அளிக்கும்; நுகர்வோர் நிலஅடையாள புகைப்படம், அமைப்பு பதிவு பதிவேற்றம். DISCOM ஆய்வு, மீட்டர்/செயல்படுத்தல்.",
      "hi": "विक्रेता स्थापना विवरण व संबंधित दस्तावेज़ देता है; उपभोक्ता जियो-टैग फोटो व सिस्टम रिकॉर्ड अपलोड करता है। DISCOM निरीक्षण, मीटर व कमीशनिंग।"
    }
  },
  {
    "scheme": "pm-surya-ghar",
    "id": "surya-bank-docs",
    "topics": [
      "documents"
    ],
    "url": "https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf#page=12",
    "section": "Consumer account proof",
    "checked": "2026-12-29",
    "summary": {
      "en": "For the subsidy claim submit consumer-owned account evidence: cancelled cheque, bank e-statement, passbook scan or other electronic proof; loan account details only if a loan was used. Never put these identifiers into JanMitra.",
      "ta": "மானியத்திற்கு நுகர்வோரின் கணக்குச் சான்று: ரத்து காசோலை, வங்கி e-statement, புத்தக நகல் அல்லது மின்னணு ஆதாரம்; கடன் பெற்றால் மட்டும் கடன் கணக்கு. ஜனமித்ராவில் எண்களை உள்ளிட வேண்டாம்.",
      "hi": "सब्सिडी दावे में उपभोक्ता के खाते का प्रमाण: रद्द चेक, बैंक ई-स्टेटमेंट, पासबुक स्कैन या अन्य इलेक्ट्रॉनिक प्रमाण; ऋण लिया हो तो ऋण खाता। जनमित्र में नंबर न दें।"
    }
  },
  {
    "scheme": "tn-solar-pumpset",
    "id": "tn-solar-pump-budget",
    "topics": [
      "benefit"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/budget_speech/Agri-BS-English-2026.pdf#page=56",
    "section": "2026–27 agriculture budget §49",
    "checked": "2026-12-29",
    "summary": {
      "en": "Tamil Nadu budget allocates ₹23.06 crore for 1,000 standalone solar pumps for farmers with a reliable water source but no electricity connection. Allocation is not proof of an open application or individual sanction.",
      "ta": "நீர் ஆதாரம், மின் இணைப்பு இல்லாத 1,000 விவசாயிகளுக்கு தனி சூரிய பம்பு ₹23.06 கோடி ஒதுக்கீடு. ஒதுக்கீடு நடப்பு விண்ணப்பம் அல்லது தனிநபர் ஒப்புதல் அல்ல.",
      "hi": "जल स्रोत लेकिन बिजली कनेक्शन न होने वाले 1,000 किसानों हेतु स्वतंत्र सौर पंपों पर ₹23.06 करोड़ आवंटित। आवंटन खुला आवेदन या व्यक्तिगत मंजूरी नहीं।"
    }
  },
  {
    "scheme": "tn-solar-pumpset",
    "id": "tn-solar-pump-rates",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=184",
    "section": "2026–27 Citizen Charter scheme 21",
    "checked": "2026-12-29",
    "summary": {
      "en": "2026–27 charter: 80% for SC/ST small/marginal farmers; 70% for other SC/ST and general small/marginal; 60% for other general farmers. Standalone AC/DC 3–15 HP, subsidy limited to 7.5 HP above that rating.",
      "ta": "2026–27 சாசனம்: SC/ST சிறு/குறு 80%, பிற SC/ST மற்றும் பொதுப் பிரிவு சிறு/குறு 70%, பிற பொதுப் பிரிவு 60%. தனி AC/DC 3–15 HP; 7.5 HPக்கு மேல் மானியம் 7.5 HP அளவிற்கு.",
      "hi": "2026–27 चार्टर: SC/ST लघु/सीमांत 80%, अन्य SC/ST व सामान्य लघु/सीमांत 70%, अन्य सामान्य 60%। स्वतंत्र AC/DC 3–15 HP; 7.5 HP से ऊपर सहायता 7.5 HP तक।"
    }
  },
  {
    "scheme": "tn-solar-pumpset",
    "id": "tn-solar-pump-water",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=184",
    "section": "Scheme 21 eligibility and project area",
    "checked": "2026-12-29",
    "summary": {
      "en": "All districts except Chennai; reliable irrigation water source without electricity connection. New well only in safe groundwater firka; existing diesel pump conversion may qualify in other areas under scheme rules.",
      "ta": "சென்னை தவிர மாவட்டங்கள்; மின் இணைப்பில்லாத நம்பகமான பாசன நீர் ஆதாரம். புதிய கிணறுக்கு பாதுகாப்பான நிலத்தடி நீர் குறுவட்டம்; பிற பகுதியில் ஏற்கெனவே உள்ள டீசல் பம்பு மாற்றம் விதிப்படி.",
      "hi": "चेन्नई छोड़ सभी जिले; बिना बिजली कनेक्शन विश्वसनीय सिंचाई जल स्रोत। नया कुआँ सुरक्षित भूजल फिरका में; अन्य क्षेत्र में मौजूदा डीजल पंप परिवर्तन नियमों अनुसार।"
    }
  },
  {
    "scheme": "tn-solar-pumpset",
    "id": "tn-solar-pump-docs",
    "topics": [
      "documents"
    ],
    "url": "https://pmkusum.mnre.gov.in/assets/pdf/PM%20KUSUM%20FAQs%20-%20Revised_%20April%20%28Brand%29.pdf#page=8",
    "section": "PM-KUSUM FAQ 20 / state implementing agency",
    "checked": "2026-12-29",
    "summary": {
      "en": "PM-KUSUM FAQ calls for identity and land records through the implementing agency. TN-specific verification covers water source, electricity connection, groundwater location and category for subsidy; exact current form not independently confirmed.",
      "ta": "PM-KUSUM கேள்வி பதில்: அடையாளம், நில ஆவணங்கள் மாநில செயலாக்கத் துறையில். தமிழகத்திற்கு நீர், மின் இணைப்பு, நிலத்தடி நீர் பகுதி, மானிய பிரிவு சரிபார்ப்பு; நடப்பு படிவம் உறுதி இல்லை.",
      "hi": "PM-KUSUM FAQ अनुसार राज्य एजेंसी में पहचान और भूमि दस्तावेज़। तमिलनाडु में जल स्रोत, बिजली कनेक्शन, भूजल क्षेत्र और सब्सिडी श्रेणी जाँच; वर्तमान फॉर्म अपुष्ट।"
    }
  },
  {
    "scheme": "tn-solar-pumpset",
    "id": "tn-solar-pump-apply",
    "topics": [
      "apply"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=185",
    "section": "Scheme 21 application route",
    "checked": "2026-12-29",
    "summary": {
      "en": "Charter lists pmkusum.tn.gov.in and block/Revenue Division/district Agricultural Engineering offices. Payment of assessed contribution is after official verification; direct portal check returned 503. Ask the office about current intake, do not pay unofficial agents.",
      "ta": "சாசனத்தில் pmkusum.tn.gov.in, வட்டார/வருவாய் கோட்ட/மாவட்ட வேளாண் பொறியியல் அலுவலகம். அரசு சரிபார்ப்புக்குப் பிறகு நிர்ணயித்த பங்கு; தளம் 503. நடப்பு விண்ணப்பத்தை அலுவலகத்தில் கேளுங்கள்; அங்கீகரிக்காதவருக்கு பணம் வேண்டாம்.",
      "hi": "चार्टर में pmkusum.tn.gov.in व ब्लॉक/राजस्व मंडल/जिला कृषि इंजीनियरिंग कार्यालय। आधिकारिक जाँच के बाद तय योगदान; पोर्टल 503। वर्तमान आवेदन कार्यालय से पूछें, अनधिकृत एजेंट को भुगतान न करें।"
    }
  },
  {
    "scheme": "od-subhadra",
    "id": "subhadra-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://wcd.odisha.gov.in/sites/default/files/2024-08/SUBHADRA%20Guideline-Eng_1.pdf#page=3",
    "section": "Guideline §3",
    "checked": "2026-12-29",
    "summary": {
      "en": "₹10,000 annually in two instalments, up to ₹50,000 over FY 2024–25 to 2028–29 if eligible each year.",
      "ta": "2024–25 முதல் 2028–29 வரை ஆண்டுதோறும் தகுதி இருந்தால் இரண்டு தவணைகளில் ₹10,000; மொத்தம் ₹50,000 வரை.",
      "hi": "2024–25 से 2028–29 तक प्रत्येक वर्ष पात्र होने पर दो किस्तों में ₹10,000; कुल ₹50,000 तक।"
    }
  },
  {
    "scheme": "od-subhadra",
    "id": "subhadra-age-income",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://wcd.odisha.gov.in/sites/default/files/2024-08/SUBHADRA%20Guideline-Eng_1.pdf#page=4",
    "section": "Guideline §5.1",
    "checked": "2026-12-29",
    "summary": {
      "en": "Odisha resident aged 21 to under 60 on applicable qualifying date. NFSA/SFSS household, or family income at most ₹2.5 lakh if no such card. Verify current cutoff.",
      "ta": "ஒடிசா வசிப்பவர்; உரிய தகுதி நாளில் 21 முதல் 60க்கு உட்பட்ட வயது. NFSA/SFSS குடும்பம் அல்லது அட்டை இல்லாவிட்டால் குடும்ப வருமானம் ₹2.5 லட்சம் வரை. நடப்பு தேதி உறுதி.",
      "hi": "ओडिशा निवासी; लागू कटऑफ पर 21 से 60 वर्ष से कम। NFSA/SFSS परिवार या कार्ड न होने पर पारिवारिक आय ₹2.5 लाख तक। वर्तमान कटऑफ जाँचें।"
    }
  },
  {
    "scheme": "od-subhadra",
    "id": "subhadra-exclusion",
    "topics": [
      "eligibility"
    ],
    "url": "https://wcd.odisha.gov.in/sites/default/files/2024-08/SUBHADRA%20Guideline-Eng_1.pdf#page=4",
    "section": "Guideline §5.2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Existing government financial assistance ≥₹1,500/month or ₹18,000/year excludes. Household tax, government employment/pension, elected office and other exclusions apply; honorarium workers may qualify.",
      "ta": "அரசு நிதியுதவி மாதம் ₹1,500 அல்லது ஆண்டுக்கு ₹18,000 முதல் விலக்கு. குடும்ப வரி, அரசு வேலை/ஓய்வூதியம், தேர்ந்தெடுக்கப்பட்ட பதவி உள்ளிட்ட விலக்குகள்; மதிப்பூதிய பணியாளர் தகுதி பெறலாம்.",
      "hi": "अन्य सरकारी सहायता ₹1,500/माह या ₹18,000/वर्ष से अपात्रता। परिवार में कर, सरकारी नौकरी/पेंशन, निर्वाचित पद आदि अपवर्जन; मानदेय कर्मी पात्र हो सकते हैं।"
    }
  },
  {
    "scheme": "od-subhadra",
    "id": "subhadra-docs",
    "topics": [
      "documents"
    ],
    "url": "https://wcd.odisha.gov.in/sites/default/files/2024-08/SUBHADRA%20Guideline-Eng_1.pdf#page=5",
    "section": "Guideline §6–7",
    "checked": "2026-12-29",
    "summary": {
      "en": "Own Aadhaar, Aadhaar-linked mobile, single-holder Aadhaar/DBT-enabled bank account; eligibility declaration and official undertakings. Correct mismatches first.",
      "ta": "சொந்த ஆதார், இணைந்த மொபைல், தனிநபர் ஆதார்/DBT வங்கிக் கணக்கு, தகுதி உறுதிமொழி. முரண்பாடுகளை முதலில் திருத்தவும்.",
      "hi": "स्वयं का आधार, उससे जुड़ा मोबाइल, एकल आधार/DBT सक्षम खाता, पात्रता घोषणा और वचनपत्र। पहले विसंगति सुधारें।"
    }
  },
  {
    "scheme": "od-subhadra",
    "id": "subhadra-apply",
    "topics": [
      "apply",
      "fee"
    ],
    "url": "https://wcd.odisha.gov.in/sites/default/files/2025-07/26139%20Dt.%2011.11.2024%20SOP%20Subhadra%20English.pdf#page=5",
    "section": "SOP §2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Obtain a free form from AWC/block/ULB or service centre. Take filled form, Aadhaar and linked mobile in person to CSC/Mo Seba Kendra; submission free. Current intake not confirmed.",
      "ta": "அங்கன்வாடி/வட்டாரம்/நகராட்சி அல்லது சேவை மையத்தில் இலவச படிவம். படிவம், ஆதார், இணைந்த மொபைலுடன் CSC/மோ சேபா மையத்தில் நேரில் இலவச சமர்ப்பிப்பு. நடப்பு விண்ணப்பம் உறுதி இல்லை.",
      "hi": "आंगनवाड़ी/ब्लॉक/नगर निकाय या सेवा केंद्र से मुफ्त फॉर्म। भरा फॉर्म, आधार, जुड़ा मोबाइल लेकर CSC/मो सेवा केंद्र में निःशुल्क जमा। वर्तमान आवेदन अपुष्ट।"
    }
  },
  {
    "scheme": "od-subhadra",
    "id": "subhadra-kyc",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://wcd.odisha.gov.in/sites/default/files/2025-07/26139%20Dt.%2011.11.2024%20SOP%20Subhadra%20English.pdf#page=8",
    "section": "SOP §4",
    "checked": "2026-12-29",
    "summary": {
      "en": "Biometric e-KYC may be required, including earlier OTP-only cases; recent eligible government-scheme biometric verification may suffice. Check official status after review.",
      "ta": "முன்பு OTP மட்டும் செய்தவர்களுக்கும் உயிர்முறை e-KYC தேவைப்படலாம்; பிற அரசு திட்டத்தின் அண்மை உரிய உயிர்முறை சரிபார்ப்பு போதலாம். பரிசீலனைக்குப் பின் அரசு நிலை பார்க்கவும்.",
      "hi": "पहले केवल OTP वालों को भी बायोमेट्रिक ई-केवाईसी चाहिए हो सकती है; हाल का मान्य सरकारी योजना बायोमेट्रिक सत्यापन पर्याप्त हो सकता है। समीक्षा बाद स्थिति देखें।"
    }
  },
  {
    "scheme": "wb-kanyashree",
    "id": "kanyashree-k1",
    "topics": [
      "benefit",
      "age",
      "eligibility"
    ],
    "url": "https://kanyashree.wb.gov.in/cash",
    "section": "Conditional Cash Transfer K1",
    "checked": "2026-12-29",
    "summary": {
      "en": "K1 ₹1,000 annually: unmarried girls 13 to under 18, usually Class VIII or above, in recognized education; institution verifies current birth-date band.",
      "ta": "K1 ஆண்டுக்கு ₹1,000; 13 முதல் 18க்கு உட்பட்ட திருமணமாகாத மாணவி, பொதுவாக 8ஆம் வகுப்பு மேல்; நடப்பு பிறந்த தேதி வரம்பை நிறுவனம் உறுதி செய்யும்.",
      "hi": "K1 ₹1,000 वार्षिक: 13 से 18 वर्ष से कम अविवाहित छात्रा, सामान्यतः कक्षा VIII या ऊपर; संस्था वर्तमान जन्मतिथि सीमा जाँचे।"
    }
  },
  {
    "scheme": "wb-kanyashree",
    "id": "kanyashree-k2",
    "topics": [
      "benefit",
      "age",
      "eligibility"
    ],
    "url": "https://wb.gov.in/duare_sarkar/Kanyashree.pdf#page=7",
    "section": "State SOP FAQ",
    "checked": "2026-12-29",
    "summary": {
      "en": "K2 ₹25,000 once for unmarried girls aged 18 to under 19 pursuing recognized education; confirm exact annual birth-date band with institution.",
      "ta": "K2 ஒருமுறை ₹25,000; 18 முதல் 19க்கு உட்பட்ட திருமணமாகாத அங்கீகரிக்கப்பட்ட கல்வி மாணவி; ஆண்டு பிறந்த தேதி வரம்பை நிறுவனத்தில் உறுதி.",
      "hi": "K2 एकमुश्त ₹25,000: 18 से 19 वर्ष से कम अविवाहित मान्य शिक्षा में छात्रा; वार्षिक जन्मतिथि सीमा संस्था से जाँचें।"
    }
  },
  {
    "scheme": "wb-kanyashree",
    "id": "kanyashree-income-conflict",
    "topics": [
      "income",
      "eligibility"
    ],
    "url": "https://cm.wb.gov.in/ncmo/publication/Administrative_Calender_Total_Book_2019.pdf#page=8",
    "section": "2019 administrative report; compare portal FAQ",
    "checked": "2026-12-29",
    "summary": {
      "en": "2019 state report says ₹1.2 lakh income ceiling was waived; portal FAQ still lists that ceiling with exceptions. Confirm current institutional rule; do not reject solely on income.",
      "ta": "2019 அரசு அறிக்கை ₹1.2 லட்சம் வரம்பு நீக்கப்பட்டதாக கூறுகிறது; தள FAQ இன்னும் விதிவிலக்குகளுடன் வரம்பை காட்டுகிறது. நடப்பு விதி உறுதி; வருமானத்தால் மட்டும் நிராகரிக்க வேண்டாம்.",
      "hi": "2019 सरकारी रिपोर्ट ₹1.2 लाख सीमा हटने की बात कहती है; पोर्टल FAQ अभी भी अपवादों सहित सीमा बताता है। वर्तमान नियम संस्था से पूछें; केवल आय पर नकारें नहीं।"
    }
  },
  {
    "scheme": "wb-kanyashree",
    "id": "kanyashree-docs",
    "topics": [
      "documents"
    ],
    "url": "https://wb.gov.in/duare_sarkar/Kanyashree.pdf#page=7",
    "section": "State SOP FAQ supporting documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Parent/guardian voter ID copy, applicant birth certificate, unmarried declaration, own bank passbook page and colour passport photo. Conditional disability certificate below Class VIII; institution confirms current form.",
      "ta": "பெற்றோர்/பாதுகாவலர் வாக்காளர் அட்டை நகல், பிறப்புச் சான்று, திருமணமாகாத உறுதி, சொந்த வங்கி புத்தகப் பக்கம், வண்ண பாஸ்போர்ட் படம். 8ஆம் வகுப்புக்குக் கீழே பொருந்தினால் மாற்றுத்திறன் சான்று; நடப்பு படிவம் உறுதி.",
      "hi": "अभिभावक मतदाता पहचान प्रति, जन्म प्रमाणपत्र, अविवाहित घोषणा, स्वयं की पासबुक पृष्ठ, रंगीन पासपोर्ट फोटो। कक्षा VIII से नीचे लागू विकलांगता प्रमाण; वर्तमान फॉर्म संस्था जाँचे।"
    }
  },
  {
    "scheme": "wb-kanyashree",
    "id": "kanyashree-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://wb.gov.in/duare_sarkar/Kanyashree.pdf#page=7",
    "section": "State SOP FAQ application",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply through school/college, guardian declaration for minors, self declaration for adults. Block verifies, district sanctions, benefit is paid to applicant account; current cycle not confirmed.",
      "ta": "பள்ளி/கல்லூரி வழி விண்ணப்பம்; சிறாருக்கு பாதுகாவலர், பெரியவருக்கு சொந்த உறுதி. வட்டாரம் சரிபார்ப்பு, மாவட்ட ஒப்புதல், மாணவி கணக்கில் உதவி; நடப்பு சுற்று உறுதி இல்லை.",
      "hi": "स्कूल/कॉलेज से आवेदन; नाबालिग हेतु अभिभावक, वयस्क हेतु स्वयं घोषणा। ब्लॉक सत्यापन, जिला मंजूरी, छात्रा खाते में राशि; वर्तमान चक्र अपुष्ट।"
    }
  },
  {
    "scheme": "wb-kanyashree",
    "id": "kanyashree-track",
    "topics": [
      "status"
    ],
    "url": "https://kanyashree.wb.gov.in/track-application-status",
    "section": "Official tracking page",
    "checked": "2026-12-29",
    "summary": {
      "en": "Track using official scheme type, applicant ID and date of birth. Enter these only on government portal, not JanMitra.",
      "ta": "அரசு தளத்தில் திட்ட வகை, விண்ணப்ப ID, பிறந்த தேதி மூலம் நிலை பார்க்கவும். JanMitra-வில் உள்ளிட வேண்டாம்.",
      "hi": "सरकारी पोर्टल पर योजना प्रकार, आवेदन ID और जन्मतिथि से स्थिति देखें; JanMitra में नहीं।"
    }
  },
  {
    "scheme": "assam-orunodoi",
    "id": "orunodoi-entitlement",
    "topics": [
      "benefit"
    ],
    "url": "https://finance.assam.gov.in/sites/default/files/swf1/dms46_orunodoi_3.0_guidelines.pdf#page=4",
    "section": "2024 notification §4.1",
    "checked": "2026-12-29",
    "summary": {
      "en": "The 3.0 order sets ₹1,250 monthly DBT to approved beneficiary; government may revise amount.",
      "ta": "3.0 ஆணை ஒப்புதல் பெற்றவருக்கு மாதம் ₹1,250 DBT; அரசு தொகையை மாற்றலாம்.",
      "hi": "3.0 आदेश में मंजूर लाभार्थी को ₹1,250 मासिक DBT; सरकार राशि बदल सकती है।"
    }
  },
  {
    "scheme": "assam-orunodoi",
    "id": "orunodoi-eligibility",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://finance.assam.gov.in/sites/default/files/swf1/dms46_orunodoi_3.0_guidelines.pdf#page=1",
    "section": "Notification §2.1–2.2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Permanent and current Assam resident, NFSA Aadhaar-seeded ration card and verified own savings account. Household nominates adult woman (18+), or household person with disability regardless of gender.",
      "ta": "அசாமில் நிரந்தரமாகவும் தற்போதும் வசிப்பவர்; NFSA ஆதார் இணைந்த குடும்ப அட்டை, சரிபார்த்த சொந்த சேமிப்பு கணக்கு. குடும்பம் 18+ பெண் அல்லது பாலினம் பாராமல் மாற்றுத்திறனாளியை நியமிக்கலாம்.",
      "hi": "स्थायी व वर्तमान असम निवासी; NFSA आधार-सीडेड राशन कार्ड, सत्यापित स्वयं का बचत खाता। परिवार 18+ महिला या किसी भी लिंग के दिव्यांग सदस्य को नामित करे।"
    }
  },
  {
    "scheme": "assam-orunodoi",
    "id": "orunodoi-inclusion",
    "topics": [
      "income",
      "eligibility"
    ],
    "url": "https://finance.assam.gov.in/sites/default/files/swf1/dms46_orunodoi_3.0_guidelines.pdf#page=2",
    "section": "Notification §2.3–2.5",
    "checked": "2026-12-29",
    "summary": {
      "en": "Inclusion includes widows, disability, AAY beneficiaries, destitution or household income below ₹2 lakh among listed categories. NFSA rules and district priority still apply.",
      "ta": "விதவை, மாற்றுத்திறன், AAY, ஆதரவின்மை அல்லது குடும்ப வருமானம் ₹2 லட்சத்திற்குக் கீழ் உள்ள பிரிவுகள் சேர்க்கை. NFSA விதி, மாவட்ட முன்னுரிமை பொருந்தும்.",
      "hi": "विधवा, दिव्यांगता, AAY, निराश्रय या परिवार आय ₹2 लाख से कम सहित श्रेणियाँ। NFSA और जिला प्राथमिकता नियम लागू।"
    }
  },
  {
    "scheme": "assam-orunodoi",
    "id": "orunodoi-exclusions",
    "topics": [
      "eligibility"
    ],
    "url": "https://finance.assam.gov.in/sites/default/files/swf1/dms46_orunodoi_3.0_guidelines.pdf#page=3",
    "section": "Notification §2.4",
    "checked": "2026-12-29",
    "summary": {
      "en": "Households with listed government employment/pension, professional or elected roles, income-tax-paying business, land beyond small/marginal, motorized four-wheelers, duplicate state aid, or NFSA income exclusion are barred.",
      "ta": "பட்டியலிட்ட அரசு வேலை/ஓய்வூதியம், தொழில்முறை/தேர்வு பதவி, வரி செலுத்தும் வணிகம், சிறு/குறு அளவை மீறும் நிலம், நான்கு சக்கர வாகனம், இரட்டை அரசு உதவி, NFSA வருமான விலக்கு உள்ள குடும்பம் தகுதி இல்லை.",
      "hi": "सूचीबद्ध सरकारी नौकरी/पेंशन, पेशेवर/निर्वाचित पद, आयकरदाता व्यवसाय, लघु/सीमांत से अधिक भूमि, चारपहिया, दोहरी राज्य सहायता या NFSA आय अपवर्जन वाले परिवार अपात्र।"
    }
  },
  {
    "scheme": "assam-orunodoi",
    "id": "orunodoi-docs",
    "topics": [
      "documents"
    ],
    "url": "https://finance.assam.gov.in/sites/default/files/swf1/dms46_orunodoi_3.0_guidelines.pdf#page=6",
    "section": "Notification §5.2.3",
    "checked": "2026-12-29",
    "summary": {
      "en": "Official detailed form records valid ration card, EPIC, Aadhaar, mobile and bank details, consent and signed declaration of inclusion/exclusion. District validates; ask local body for required copies.",
      "ta": "அரசு விரிவான படிவத்தில் குடும்ப அட்டை, EPIC, ஆதார், மொபைல், வங்கி விவரம், ஒப்புதல், சேர்க்கை/விலக்கு உறுதி. மாவட்டம் சரிபார்க்கும்; நகல்கள் உள்ளாட்சியில் உறுதி.",
      "hi": "सरकारी विस्तृत फॉर्म में राशन कार्ड, EPIC, आधार, मोबाइल, बैंक विवरण, सहमति व पात्रता वचनपत्र। जिला जाँच; जरूरी प्रतियाँ स्थानीय निकाय से पूछें।"
    }
  },
  {
    "scheme": "assam-orunodoi",
    "id": "orunodoi-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://finance.assam.gov.in/sites/default/files/swf1/dms46_orunodoi_3.0_guidelines.pdf#page=5",
    "section": "Notification §5.2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ask GP/VCDC/VDC/municipal ward for current selection; Sabha forwards target-based forms to DLMC. District verifies and digitizes before DBT; fresh intake not confirmed.",
      "ta": "ஊராட்சி/VCDC/VDC/நகர வார்டில் நடப்பு தேர்வு கேட்கவும். சபை ஒதுக்கீடு படிவங்களை DLMCக்கு அனுப்பும்; மாவட்ட சரிபார்ப்பு பின் DBT. புதிய விண்ணப்பம் உறுதி இல்லை.",
      "hi": "GP/VCDC/VDC/नगर वार्ड में वर्तमान चयन पूछें। सभा लक्ष्य के अनुसार फॉर्म DLMC भेजती है; जिला जाँच व डिजिटलीकरण बाद DBT। नया आवेदन अपुष्ट।"
    }
  },
  {
    "scheme": "vetri-laptop",
    "id": "vetri-laptop-rollout",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://dipr.tn.gov.in/dipr_api/v1/uploads/tn_govt_press_release/DIPR-PR_No.1008-Hon_ble_CM_Press_Release_-_Vetri_Laptop_Scheme-Date_07.11.2026_.pdf#page=1",
    "section": "DIPR release 1008, 7 Nov 2026",
    "checked": "2026-12-29",
    "summary": {
      "en": "Institution-led distribution: Tamil Nadu approved ₹2,000 crore for the 2026–27 rollout. No individual application deadline is announced in the release; confirm timing with college. Not cash.",
      "ta": "கல்வி நிறுவனம் வழி விநியோகம்: 2026–27 திட்டத்திற்கு ₹2,000 கோடி ஒப்புதல். தனி விண்ணப்ப காலக்கெடு அறிவிப்பில் இல்லை; கல்லூரியில் நேரம் உறுதி. பண உதவி அல்ல.",
      "hi": "संस्था के माध्यम से वितरण: 2026–27 हेतु ₹2,000 करोड़ स्वीकृत। व्यक्तिगत आवेदन की अंतिम तिथि घोषित नहीं; कॉलेज से समय पूछें। नकद नहीं।"
    }
  },
  {
    "scheme": "vetri-laptop",
    "id": "vetri-laptop-first-second",
    "topics": [
      "eligibility"
    ],
    "url": "https://dipr.tn.gov.in/dipr_api/v1/uploads/tn_govt_press_release/DIPR-PR_No.1008-Hon_ble_CM_Press_Release_-_Vetri_Laptop_Scheme-Date_07.11.2026_.pdf#page=1",
    "section": "Release 1008 first/second year",
    "checked": "2026-12-29",
    "summary": {
      "en": "Government and government-aided college first/second-year UG or diploma students in specified arts/science, engineering, polytechnic, ITI, medicine, veterinary, fisheries, agriculture and law courses.",
      "ta": "அரசு/அரசு உதவி பெறும் கல்லூரிகளில் குறிப்பிட்ட கலை/அறிவியல், பொறியியல், பாலிடெக்னிக், ITI, மருத்துவம், கால்நடை, மீன்வளம், வேளாண்மை, சட்டம் முதலிய முதலாம்/இரண்டாம் ஆண்டு UG/பட்டயம்.",
      "hi": "सरकारी/सरकारी सहायता प्राप्त संस्थानों के निर्दिष्ट कला/विज्ञान, इंजीनियरिंग, पॉलिटेक्निक, ITI, चिकित्सा, पशु चिकित्सा, मत्स्य, कृषि, विधि में प्रथम/द्वितीय वर्ष UG/डिप्लोमा।"
    }
  },
  {
    "scheme": "vetri-laptop",
    "id": "vetri-laptop-third-fourth",
    "topics": [
      "eligibility"
    ],
    "url": "https://dipr.tn.gov.in/dipr_api/v1/uploads/tn_govt_press_release/DIPR-PR_No.1008-Hon_ble_CM_Press_Release_-_Vetri_Laptop_Scheme-Date_07.11.2026_.pdf#page=1",
    "section": "Release 1008 professional courses",
    "checked": "2026-12-29",
    "summary": {
      "en": "Third/fourth-year professional-course students at government or aided colleges qualify under announced route only if they did not receive a laptop in 2025–26; private unaided colleges are not stated in this announcement.",
      "ta": "அரசு/உதவி பெறும் கல்லூரி 3/4 ஆம் ஆண்டு தொழில்முறை மாணவர் 2025–26ல் மடிக்கணினி பெறாதபோது அறிவிப்பில் உள்ளார்; தனியார் உதவியற்ற கல்லூரி குறிப்பிடப்படவில்லை.",
      "hi": "सरकारी/सहायता प्राप्त कॉलेज के तृतीय/चतुर्थ वर्ष व्यावसायिक छात्र तभी घोषित मार्ग में हैं जब 2025–26 में लैपटॉप नहीं मिला; निजी गैर-सहायता प्राप्त कॉलेज उल्लेखित नहीं।"
    }
  },
  {
    "scheme": "vetri-laptop",
    "id": "vetri-laptop-device",
    "topics": [
      "benefit"
    ],
    "url": "https://dipr.tn.gov.in/dipr_api/v1/uploads/tn_govt_press_release/DIPR-PR_No.1008-Hon_ble_CM_Press_Release_-_Vetri_Laptop_Scheme-Date_07.11.2026_.pdf#page=2",
    "section": "Release 1008 engineering specification",
    "checked": "2026-12-29",
    "summary": {
      "en": "Engineering students are to receive Intel Core i5 or equivalent laptops under announced specifications; ELCOT authorized to procure. Individual distribution date not specified.",
      "ta": "பொறியியல் மாணவர்களுக்கு Intel Core i5 அல்லது இணையான மடிக்கணினி; ELCOT கொள்முதல் அனுமதி. தனிப்பட்ட விநியோக தேதி இல்லை.",
      "hi": "इंजीनियरिंग छात्रों हेतु Intel Core i5 या समकक्ष लैपटॉप; ELCOT को खरीद अनुमति। व्यक्तिगत वितरण तिथि नहीं दी गई।"
    }
  },
  {
    "scheme": "vetri-laptop",
    "id": "vetri-laptop-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://dipr.tn.gov.in/dipr_api/v1/uploads/tn_govt_press_release/DIPR-PR_No.1008-Hon_ble_CM_Press_Release_-_Vetri_Laptop_Scheme-Date_07.11.2026_.pdf#page=1",
    "section": "Release 1008; no student form",
    "checked": "2026-12-29",
    "summary": {
      "en": "No student document checklist or new individual application form in release; college must confirm enrolment/course/year and prior-device status where applicable. Ask institution, do not upload documents to JanMitra.",
      "ta": "அறிவிப்பில் மாணவர் ஆவணப்பட்டியல்/புதிய தனி விண்ணப்பம் இல்லை; சேர்க்கை, படிப்பு, ஆண்டு, பொருந்தும் முந்தைய சாதன நிலையை கல்லூரி உறுதி செய்யும். JanMitraவில் ஆவணம் வேண்டாம்.",
      "hi": "घोषणा में छात्र दस्तावेज सूची या व्यक्तिगत फॉर्म नहीं; संस्था प्रवेश, पाठ्यक्रम, वर्ष और लागू पूर्व लैपटॉप स्थिति जाँचे। JanMitra में दस्तावेज न दें।"
    }
  },
  {
    "scheme": "pm-viksit-bharat-rozgar",
    "id": "pmvbry-first-timer",
    "topics": [
      "eligibility"
    ],
    "url": "https://pmvbry.epfindia.gov.in/wp-content/themes/epfo-child/assets/images/PMVBRY-Final.pdf#page=6",
    "section": "Guidelines §3.1.5",
    "checked": "2026-12-29",
    "summary": {
      "en": "Part A is for first-time EPF contributors joining EPF-covered establishment or exempt trust 1 Aug 2025–31 Jul 2027; prior contributors are re-joiners.",
      "ta": "பிரிவு A முதல் EPF பங்களிப்பவர்; 1 ஆகஸ்ட் 2025–31 ஜூலை 2027 EPF நிறுவனம்/விலக்கு அறக்கட்டளையில் சேர வேண்டும்; முன் பங்களிப்பவர் மறுசேர்க்கை.",
      "hi": "भाग A पहली बार EPF अंशदाता, 1 अगस्त 2025–31 जुलाई 2027 EPF संस्था/छूट प्राप्त ट्रस्ट में नियुक्ति; पूर्व अंशदाता पुनर्नियुक्त।"
    }
  },
  {
    "scheme": "pm-viksit-bharat-rozgar",
    "id": "pmvbry-wage",
    "topics": [
      "income",
      "eligibility"
    ],
    "url": "https://pmvbry.epfindia.gov.in/wp-content/themes/epfo-child/assets/images/PMVBRY-Final.pdf#page=10",
    "section": "Guidelines §6.1.1",
    "checked": "2026-12-29",
    "summary": {
      "en": "Part A gross joining wages up to ₹1 lakh/month; six continuous paid ECR months (seasonal industry exception: six within twelve with same employer).",
      "ta": "பிரிவு A சேர்ந்தபோது மொத்த மாத ஊதியம் ₹1 லட்சம் வரை; தொடர்ந்து ஆறு செலுத்திய ECR மாதங்கள் (பருவத் தொழில்: அதே நிறுவனத்தில் 12க்குள் ஆறு).",
      "hi": "भाग A नियुक्ति सकल वेतन ₹1 लाख/माह तक; छह लगातार भुगतान ECR माह (मौसमी उद्योग: समान नियोक्ता के साथ 12 में छह)।"
    }
  },
  {
    "scheme": "pm-viksit-bharat-rozgar",
    "id": "pmvbry-instalments",
    "topics": [
      "benefit"
    ],
    "url": "https://pmvbry.epfindia.gov.in/wp-content/themes/epfo-child/assets/images/PMVBRY-Final.pdf#page=11",
    "section": "Guidelines §6.1.1",
    "checked": "2026-12-29",
    "summary": {
      "en": "Up to ₹15,000, based on EPF wage: first up to ₹7,500 after six months; second after 12 paid ECR months within 18 months of joining plus financial literacy course; second held in savings instrument.",
      "ta": "EPF ஊதிய அடிப்படையில் ₹15,000 வரை; ஆறு மாதத்திற்குப் பின் முதல் ₹7,500 வரை; சேர்ந்த 18 மாதத்திற்குள் 12 செலுத்திய ECR மாதங்கள் மற்றும் நிதிக் கல்விக்குப் பின் இரண்டாம் தவணை சேமிப்பில்.",
      "hi": "EPF वेतन आधारित ₹15,000 तक; छह माह बाद पहली ₹7,500 तक; नियुक्ति से 18 माह में 12 भुगतान ECR माह व वित्तीय साक्षरता के बाद दूसरी बचत साधन में।"
    }
  },
  {
    "scheme": "pm-viksit-bharat-rozgar",
    "id": "pmvbry-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://pmvbry.epfindia.gov.in/wp-content/themes/epfo-child/assets/images/PMVBRY-Final.pdf#page=8",
    "section": "Guidelines §3.1.13, §3.1.5",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar-authenticated UAN through UMANG face authentication, employer employment and ECR contribution record. Complete official financial literacy course for second instalment.",
      "ta": "UMANG முக அங்கீகாரம் மூலம் ஆதார் உறுதிப்பட்ட UAN, நிறுவனம் வேலை/ ECR பங்களிப்பு பதிவு; இரண்டாம் தவணைக்கு அரசு நிதிக் கல்வி.",
      "hi": "UMANG चेहरा प्रमाणीकरण से आधार-प्रमाणित UAN, नियोक्ता नौकरी/ECR अंशदान रिकॉर्ड; दूसरी किस्त हेतु सरकारी वित्तीय साक्षरता।"
    }
  },
  {
    "scheme": "pm-viksit-bharat-rozgar",
    "id": "pmvbry-payment",
    "topics": [
      "status",
      "documents"
    ],
    "url": "https://pmvbry.epfindia.gov.in/wp-content/themes/epfo-child/assets/images/PMVBRY-Final.pdf#page=14",
    "section": "Guidelines §6.4",
    "checked": "2026-12-29",
    "summary": {
      "en": "Employee DBT to Aadhaar-seeded bank account; payment may be suspended until seeding. Guidelines specify disbursal within 45 days after conditions and paid ECR; no individual payment guarantee.",
      "ta": "ஆதார் இணைந்த வங்கிக்கு பணியாளர் DBT; இணைப்பு வரை நிறுத்தப்படலாம். நிபந்தனைகள், செலுத்திய ECR பின் 45 நாட்கள் என வழிகாட்டி; தனிப்பட்ட உறுதி இல்லை.",
      "hi": "आधार-सीडेड खाते में कर्मचारी DBT; सीडिंग तक भुगतान रुके। शर्तें व भुगतान ECR बाद 45 दिन का नियम; व्यक्तिगत गारंटी नहीं।"
    }
  },
  {
    "scheme": "pm-viksit-bharat-rozgar",
    "id": "pmvbry-employer",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://pmvbry.epfindia.gov.in/wp-content/themes/epfo-child/assets/images/PMVBRY-Final.pdf#page=12",
    "section": "Guidelines §6.2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Part B incentive up to ₹3,000 per eligible additional employee/month is paid to establishment subject to thresholds, not extra employee cash.",
      "ta": "பிரிவு B தகுதியுள்ள கூடுதல் ஊழியருக்கு மாதம் ₹3,000 வரை நிறுவனத்திற்கு, வரம்புகளுடன்; ஊழியருக்கு கூடுதல் பணம் அல்ல.",
      "hi": "भाग B पात्र अतिरिक्त कर्मचारी पर ₹3,000/माह तक संस्था को, सीमा शर्तों के साथ; कर्मचारी को अतिरिक्त नकद नहीं।"
    }
  },
  {
    "scheme": "national-apprenticeship-nats",
    "id": "nats-registration",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://nats.education.gov.in/student_register.php",
    "section": "Student registration checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "Passed-out student enrollment requires own valid email/mobile, Aadhaar for e-KYC, qualifying degree/provisional PDF under 1 MB, and APAAR ID.",
      "ta": "படிப்பு முடித்தவர் பதிவு: சொந்த செல்லுபடி மின்னஞ்சல்/மொபைல், Aadhaar e-KYC, 1 MBக்கு குறைவான பட்டம்/தற்காலிக சான்று PDF, APAAR.",
      "hi": "उत्तीर्ण छात्र पंजीकरण: स्वयं का मान्य ईमेल/मोबाइल, आधार e-KYC, 1 MB से कम डिग्री/प्रोविजनल PDF और APAAR।"
    }
  },
  {
    "scheme": "national-apprenticeship-nats",
    "id": "nats-apaar",
    "topics": [
      "documents"
    ],
    "url": "https://nats.education.gov.in/student_register.php",
    "section": "Student registration APAAR notes",
    "checked": "2026-12-29",
    "summary": {
      "en": "APAAR ID is mandatory on the NATS form. If college cannot be located in ABC portal, search affiliated university.",
      "ta": "NATS படிவத்தில் APAAR கட்டாயம். ABC தளத்தில் கல்லூரி தெரியாவிட்டால் இணைந்த பல்கலைக்கழகத்தை தேடவும்.",
      "hi": "NATS फॉर्म में APAAR अनिवार्य। ABC पोर्टल में कॉलेज न मिले तो संबद्ध विश्वविद्यालय खोजें।"
    }
  },
  {
    "scheme": "national-apprenticeship-nats",
    "id": "nats-verification",
    "topics": [
      "apply"
    ],
    "url": "https://nats.education.gov.in/student_register.php",
    "section": "Enrollment steps 1–2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Enroll and verify mobile/email; official portal sends activation information. Registering does not itself apply for a specific apprenticeship.",
      "ta": "பதிவு செய்து மொபைல்/மின்னஞ்சல் சரிபார்க்கவும்; அரசு தளம் செயலாக்க தகவல் அனுப்பும். பதிவு மட்டும் தனி பயிற்சிக்கான விண்ணப்பம் அல்ல.",
      "hi": "पंजीकरण व मोबाइल/ईमेल सत्यापन; सरकारी पोर्टल खाता सक्रियता जानकारी भेजता है। केवल पंजीकरण किसी प्रशिक्षुता का आवेदन नहीं।"
    }
  },
  {
    "scheme": "national-apprenticeship-nats",
    "id": "nats-apprentice-dbt",
    "topics": [
      "documents",
      "status"
    ],
    "url": "https://nats.education.gov.in/assets/manual/Guide_to_successful_DBT_beneficiary_registration.pdf#page=3",
    "section": "DBT beneficiary registration guide",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use student login to verify Aadhaar and update bank details; follow official beneficiary re-registration instructions for DBT. Do not share account data with JanMitra.",
      "ta": "மாணவர் உள்நுழைவில் ஆதார் சரிபார்த்து வங்கி விவரம் புதுப்பிக்கவும்; DBT அரசு மறுபதிவு விதி பின்பற்றவும். JanMitraவில் கணக்கு விவரம் வேண்டாம்.",
      "hi": "छात्र लॉगिन से आधार सत्यापन व बैंक विवरण अपडेट; DBT पुनःपंजीकरण निर्देश मानें। JanMitra पर खाता विवरण नहीं।"
    }
  },
  {
    "scheme": "pm-matru-vandana",
    "id": "pmmvy-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://wcd.gov.in/documents/uploaded/231220261136_Rkguye.pdf#page=27",
    "section": "2025–26 annual report §2.51–2.52",
    "checked": "2026-12-29",
    "summary": {
      "en": "First eligible living child ₹5,000 in ₹3,000 and ₹2,000 instalments; second child only if girl ₹6,000 once. Second-child route requires pregnancy registration.",
      "ta": "முதல் தகுதியுள்ள உயிருடன் பிறந்த குழந்தைக்கு ₹3,000/₹2,000 என ₹5,000; இரண்டாம் குழந்தை பெண் என்றால் ஒருமுறை ₹6,000. கர்ப்பப் பதிவு கட்டாயம்.",
      "hi": "पहले पात्र जीवित बच्चे हेतु ₹3,000 व ₹2,000 में ₹5,000; दूसरी बालिका हेतु ₹6,000 एक बार। दूसरे बच्चे हेतु गर्भ पंजीकरण जरूरी।"
    }
  },
  {
    "scheme": "pm-matru-vandana",
    "id": "pmmvy-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://wcd.gov.in/documents/uploaded/231220261136_Rkguye.pdf#page=27",
    "section": "Annual report §2.53",
    "checked": "2026-12-29",
    "summary": {
      "en": "One eligible category: SC/ST, 40%+ disability, BPL/NFSA, PMJAY, e-Shram, PM-KISAN woman farmer, job card, net family income below ₹8 lakh, or pregnant/lactating AWW/AWH/ASHA.",
      "ta": "ஒரு தகுதிப் பிரிவு: SC/ST, 40%+ மாற்றுத்திறன், BPL/NFSA, PMJAY, e-Shram, PM-KISAN பெண் விவசாயி, வேலை அட்டை, நிகர குடும்ப வருமானம் ₹8 லட்சத்திற்குக் கீழ், கர்ப்பிணி/பாலூட்டும் AWW/AWH/ASHA.",
      "hi": "एक पात्र श्रेणी: SC/ST, 40%+ दिव्यांगता, BPL/NFSA, PMJAY, e-Shram, PM-KISAN महिला किसान, जॉब कार्ड, शुद्ध पारिवारिक आय ₹8 लाख से कम या गर्भवती/धात्री AWW/AWH/ASHA।"
    }
  },
  {
    "scheme": "pm-matru-vandana",
    "id": "pmmvy-exclusions",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://wcd.gov.in/documents/uploaded/231220261136_Rkguye.pdf#page=27",
    "section": "Annual report §2.54",
    "checked": "2026-12-29",
    "summary": {
      "en": "Age at childbirth 18 years 7 months to 55 per annual report; regular central/state/PSU employees and recipients of equivalent statutory maternity benefits excluded.",
      "ta": "பிறப்பின்போது வயது 18 ஆண்டு 7 மாதம் முதல் 55 வரை என ஆண்டு அறிக்கை; வழக்கமான மத்திய/மாநில/PSU ஊழியர் மற்றும் இணையான சட்ட மகப்பேறு உதவி பெறுவோர் விலக்கு.",
      "hi": "प्रसव पर आयु 18 वर्ष 7 माह से 55 वर्ष रिपोर्ट अनुसार; नियमित केंद्र/राज्य/PSU कर्मी व समकक्ष वैधानिक मातृत्व लाभधारी अपात्र।"
    }
  },
  {
    "scheme": "pm-matru-vandana",
    "id": "pmmvy-milestones",
    "topics": [
      "apply",
      "eligibility"
    ],
    "url": "https://wcd.gov.in/documents/uploaded/231220261136_Rkguye.pdf#page=27",
    "section": "Annual report §§2.52, 2.55",
    "checked": "2026-12-29",
    "summary": {
      "en": "Register pregnancy early and confirm ANC requirements with AWC; ministry FAQs differ between one and two ANC checks, so ask current implementing officer. Register birth and complete vaccines due through 14 weeks.",
      "ta": "கர்ப்பத்தை விரைவில் பதிவு செய்து AWCயில் ANC தேவைகள் உறுதி; அமைச்சக FAQ ஒன்று/இரண்டு ANC என வேறுபடுகிறது. குழந்தை பிறப்பு பதிவு, 14 வாரம் வரையிலான தடுப்பூசிகள்.",
      "hi": "गर्भ जल्द पंजीकृत कर AWC से ANC शर्त पुष्टि; मंत्रालय FAQ में एक/दो ANC का अंतर है। जन्म पंजीकरण व 14 सप्ताह तक देय टीके।"
    }
  },
  {
    "scheme": "pm-matru-vandana",
    "id": "pmmvy-docs",
    "topics": [
      "documents"
    ],
    "url": "https://wcd.gov.in/women/pradhan-mantri-matru-vandana-yojna",
    "section": "Ministry FAQ documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Mother Aadhaar (husband Aadhaar not mandatory), Aadhaar-mapped bank/post account, mobile, one eligibility proof, MCP/RCHI record, LMP/ANC dates; birth and vaccination records for later claim.",
      "ta": "தாயின் ஆதார் (கணவர் ஆதார் கட்டாயமில்லை), ஆதார் இணைந்த வங்கி/அஞ்சல் கணக்கு, மொபைல், ஒரு தகுதிச் சான்று, MCP/RCHI, LMP/ANC தேதிகள்; பின் பிறப்பு/தடுப்பூசி சான்றுகள்.",
      "hi": "माँ का आधार (पति का आधार अनिवार्य नहीं), आधार-मैप बैंक/डाक खाता, मोबाइल, एक पात्रता प्रमाण, MCP/RCHI, LMP/ANC तिथि; बाद में जन्म व टीकाकरण रिकॉर्ड।"
    }
  },
  {
    "scheme": "pm-matru-vandana",
    "id": "pmmvy-deadline",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://wcd.gov.in/documents/uploaded/231220261136_Rkguye.pdf#page=27",
    "section": "Annual report §§2.55–2.58",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply within 270 days of childbirth subject to all conditions; use AWC/ASHA or citizen registration at pmmvy.wcd.gov.in. Second girl route requires pregnancy registration, not waiting until birth.",
      "ta": "பிறப்பிலிருந்து 270 நாளுக்குள் மற்ற நிபந்தனைகளுடன் விண்ணப்பம்; AWC/ASHA அல்லது pmmvy.wcd.gov.in. இரண்டாம் பெண் குழந்தைக்கு கர்ப்பப் பதிவு கட்டாயம்.",
      "hi": "जन्म से 270 दिन में सभी शर्तों सहित आवेदन; AWC/ASHA या pmmvy.wcd.gov.in। दूसरी बालिका हेतु गर्भ पंजीकरण जरूरी।"
    }
  },
  {
    "scheme": "tn-ignwps",
    "id": "tn-ignwps-eligibility",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://cra.tn.gov.in/about_schemes_t.php",
    "section": "Central-contribution pension eligibility row 2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Tamil Nadu implementation: destitute widow aged 40+ and BPL; not same route as state destitute widow pension starting age 18.",
      "ta": "தமிழகத்தில் ஆதரவற்ற விதவை 40+, வறுமைக்கோட்டுக்கு கீழ்; 18+ மாநில ஆதரவற்ற விதவை ஓய்வூதியம் வேறு.",
      "hi": "तमिलनाडु में निराश्रित विधवा 40+, BPL; 18+ राज्य विधवा पेंशन अलग।"
    }
  },
  {
    "scheme": "tn-ignwps",
    "id": "tn-ignwps-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://cra.tn.gov.in/about_schemes_t.php",
    "section": "Central/state contribution row 3",
    "checked": "2026-12-29",
    "summary": {
      "en": "Monthly ₹1,200 in Tamil Nadu (₹300 central and ₹900 state); individual approval required.",
      "ta": "தமிழகத்தில் மாதம் ₹1,200 (மத்திய ₹300, மாநில ₹900); தனி ஒப்புதல் தேவை.",
      "hi": "तमिलनाडु ₹1,200 मासिक (केंद्र ₹300, राज्य ₹900); व्यक्तिगत मंजूरी जरूरी।"
    }
  },
  {
    "scheme": "tn-ignwps",
    "id": "tn-ignwps-documents",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tnesevai.tn.gov.in/Citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai widow service row 84 (related state route)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Related state widow pension lists husband death and widow certificate, photo, Aadhaar/consent, address or ration proof, self-declaration, ID and bank passbook. Verify exact national IGNWPS route and BPL proof with revenue office; do not assume same form.",
      "ta": "மாநில விதவை வழியில் கணவர் இறப்பு/விதவைச் சான்று, படம், ஆதார்/ஒப்புதல், முகவரி/அட்டை, உறுதிமொழி, ID, வங்கி புத்தகம். தேசிய IGNWPS படிவம்/BPL சான்று வருவாய் அலுவலகத்தில் உறுதி.",
      "hi": "राज्य विधवा मार्ग में पति मृत्यु/विधवा प्रमाणपत्र, फोटो, आधार/सहमति, पता/राशन, घोषणा, ID, पासबुक। राष्ट्रीय IGNWPS फॉर्म/BPL प्रमाण राजस्व कार्यालय से पुष्टि।"
    }
  },
  {
    "scheme": "tn-igndaps",
    "id": "tn-igndaps-eligibility",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://cra.tn.gov.in/about_schemes_t.php",
    "section": "Central-contribution pension eligibility row 3",
    "checked": "2026-12-29",
    "summary": {
      "en": "Tamil Nadu implementation: age 18+, disability 80% or above and BPL; state DAPS threshold 40% is a separate scheme.",
      "ta": "தமிழகத்தில் வயது 18+, மாற்றுத்திறன் 80% அல்லது மேல், BPL; மாநில DAPS 40% வேறு.",
      "hi": "तमिलनाडु 18+, दिव्यांगता 80% या अधिक, BPL; राज्य DAPS 40% अलग।"
    }
  },
  {
    "scheme": "tn-igndaps",
    "id": "tn-igndaps-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://cra.tn.gov.in/about_schemes_t.php",
    "section": "Central/state contribution row 2",
    "checked": "2026-12-29",
    "summary": {
      "en": "₹1,500/month in Tamil Nadu (₹300 central and ₹1,200 state). Official benefit approval required.",
      "ta": "தமிழகத்தில் மாதம் ₹1,500 (மத்திய ₹300, மாநில ₹1,200). அரசு ஒப்புதல் தேவை.",
      "hi": "तमिलनाडु ₹1,500/माह (केंद्र ₹300, राज्य ₹1,200)। सरकारी मंजूरी जरूरी।"
    }
  },
  {
    "scheme": "tn-igndaps",
    "id": "tn-igndaps-documents",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tnesevai.tn.gov.in/Citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai state DAPS row 88 (related route)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Related disability pension service lists national disability ID, photo, Aadhaar/consent, ration/address proof, self declaration, bank passbook, optional other ID. Confirm exact IGNDAPS form, 80% evidence and BPL proof with revenue office.",
      "ta": "மாநில DAPS வழி தேசிய மாற்றுத்திறன் ID, படம், ஆதார்/ஒப்புதல், அட்டை/முகவரி, உறுதிமொழி, வங்கி புத்தகம், விருப்ப பிற ID. IGNDAPS படிவம், 80% சான்று, BPL உறுதி.",
      "hi": "संबंधित राज्य DAPS में राष्ट्रीय दिव्यांग ID, फोटो, आधार/सहमति, राशन/पता, घोषणा, पासबुक, वैकल्पिक ID। राष्ट्रीय IGNDAPS फॉर्म, 80% व BPL प्रमाण पुष्टि।"
    }
  },
  {
    "scheme": "tn-uzhavar-old-age-pension",
    "id": "uzhavar-oap-eligibility",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://cra.tn.gov.in/about_schemes_t.php",
    "section": "State pension eligibility row 3",
    "checked": "2026-12-29",
    "summary": {
      "en": "Destitute landless agricultural labourer aged 60+; immovable property at most ₹1 lakh, government-allotted free house excluded from valuation.",
      "ta": "ஆதரவற்ற நிலமற்ற விவசாயத் தொழிலாளர் 60+; அசையா சொத்து ₹1 லட்சம் வரை, அரசு இலவச வீடு மதிப்பில் சேராது.",
      "hi": "निराश्रित भूमिहीन कृषि मजदूर 60+; अचल संपत्ति ₹1 लाख तक, सरकारी मुफ्त आवास मूल्यांकन से बाहर।"
    }
  },
  {
    "scheme": "tn-uzhavar-old-age-pension",
    "id": "uzhavar-oap-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://cra.tn.gov.in/about_schemes_t.php",
    "section": "State contribution row 6",
    "checked": "2026-12-29",
    "summary": {
      "en": "State-funded Uzhavar old age pension ₹1,200 monthly following verification; do not confuse with membership-based education/accident assistance.",
      "ta": "சரிபார்ப்பு பின் மாநில உழவர் முதியோர் ஓய்வூதியம் மாதம் ₹1,200; கல்வி/விபத்து உறுப்பினர் உதவி வேறு.",
      "hi": "जाँच बाद राज्य उझावर वृद्धावस्था पेंशन ₹1,200 मासिक; सदस्यता शिक्षा/दुर्घटना सहायता अलग।"
    }
  },
  {
    "scheme": "tn-uzhavar-old-age-pension",
    "id": "uzhavar-oap-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tnesevai.tn.gov.in/Citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai CMUPT service row 87",
    "checked": "2026-12-29",
    "summary": {
      "en": "E-Sevai lists CMUPT card, photo, Aadhaar/consent, address/ration proof, self-declaration, bank passbook, other identity proof. Revenue office confirms age, landless/destitute and property evidence.",
      "ta": "e-Sevai: CMUPT அட்டை, படம், ஆதார்/ஒப்புதல், முகவரி/அட்டை, உறுதிமொழி, வங்கி புத்தகம், பிற ID; வயது, நிலமற்ற/ஆதரவற்ற, சொத்து சான்று வருவாய் அலுவலகம் உறுதி.",
      "hi": "ई-सेवा CMUPT कार्ड, फोटो, आधार/सहमति, पता/राशन, घोषणा, पासबुक, अन्य पहचान; आयु, भूमिहीन/निराश्रित, संपत्ति प्रमाण राजस्व कार्यालय जाँचे।"
    }
  },
  {
    "scheme": "tn-needs",
    "id": "needs-new-unit",
    "topics": [
      "eligibility"
    ],
    "url": "https://erode.nic.in/district-industries-centre/",
    "section": "DIC NEEDS eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "First-generation entrepreneurs starting a new manufacturing or service enterprise; not a trading-only activity. DIC and bank verify project and repayment.",
      "ta": "முதல் தலைமுறை புதிய உற்பத்தி/சேவை தொழில்; வணிகம் மட்டும் அல்ல. மாவட்ட தொழில் மையம், வங்கி திட்டம்/திருப்பிச் செலுத்துதல் சரிபார்க்கும்.",
      "hi": "पहली पीढ़ी के नए विनिर्माण/सेवा उद्यमी; केवल व्यापार नहीं। DIC और बैंक परियोजना/पुनर्भुगतान जाँचें।"
    }
  },
  {
    "scheme": "tn-needs",
    "id": "needs-current-age",
    "topics": [
      "age",
      "eligibility",
      "income"
    ],
    "url": "https://erode.nic.in/district-industries-centre/",
    "section": "DIC NEEDS current guidance",
    "checked": "2026-12-29",
    "summary": {
      "en": "District guidance 21–45 general, special categories up to 55; minimum class 12 or recognized degree/diploma/ITI/vocational training; no family income ceiling.",
      "ta": "மாவட்ட வழிகாட்டி பொதுப் பிரிவு 21–45, சிறப்புப் பிரிவு 55 வரை; 12ஆம் வகுப்பு அல்லது பட்டம்/பட்டயம்/ITI/தொழிற்பயிற்சி; குடும்ப வருமான வரம்பு இல்லை.",
      "hi": "जिला मार्गदर्शन सामान्य 21–45, विशेष 55 तक; 12वीं या मान्य डिग्री/डिप्लोमा/ITI/व्यावसायिक प्रशिक्षण; आय सीमा नहीं।"
    }
  },
  {
    "scheme": "tn-needs",
    "id": "needs-project",
    "topics": [
      "benefit"
    ],
    "url": "https://erode.nic.in/district-industries-centre/",
    "section": "DIC NEEDS finance",
    "checked": "2026-12-29",
    "summary": {
      "en": "District guidance project ₹10 lakh–₹5 crore, 25% eligible capital subsidy up to ₹75 lakh, 3% interest subvention; applicant share 10% general/5% special. Additional 10% for SC/ST/disability listed; confirm cap.",
      "ta": "மாவட்ட வழிகாட்டி ₹10 லட்சம்–₹5 கோடி திட்டம், 25% மூலதன மானியம் ₹75 லட்சம் வரை, 3% வட்டி உதவி; பொதுப் பங்கு 10%/சிறப்பு 5%. SC/ST/மாற்றுத்திறன் கூடுதல் 10% குறிப்பிடப்பட்டுள்ளது; வரம்பு உறுதி.",
      "hi": "जिला मार्गदर्शन ₹10 लाख–₹5 करोड़ परियोजना, 25% पूंजी सहायता ₹75 लाख तक, 3% ब्याज सहायता; स्वयं अंश सामान्य 10%/विशेष 5%। SC/ST/दिव्यांग अतिरिक्त 10% सूचीबद्ध; सीमा पुष्टि।"
    }
  },
  {
    "scheme": "tn-needs",
    "id": "needs-source-conflict",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://msmeonline.tn.gov.in/needs/pdf/check_your_eligibility.pdf",
    "section": "Older NEEDS portal eligibility PDF",
    "checked": "2026-12-29",
    "summary": {
      "en": "Older PDF lists 21–35/45 age, degree/diploma/ITI/vocational, 3 years TN residence and ₹5 lakh–₹1 crore project. District pages show revised limits; ask DIC for controlling order, not automatic rejection.",
      "ta": "பழைய PDF 21–35/45 வயது, பட்டம்/பட்டயம்/ITI, 3 ஆண்டு தமிழக வசிப்பு, ₹5 லட்சம்–₹1 கோடி. மாவட்டப் பக்கங்களில் மாற்றிய வரம்பு; நடப்பு ஆணையை DICயில் உறுதி, தானியங்கி நிராகரிப்பு இல்லை.",
      "hi": "पुराना PDF 21–35/45 आयु, डिग्री/डिप्लोमा/ITI, 3 वर्ष तमिलनाडु निवास, ₹5 लाख–₹1 करोड़। जिला पृष्ठ संशोधित सीमा बताते हैं; DIC से लागू आदेश पुष्टि।"
    }
  },
  {
    "scheme": "tn-needs",
    "id": "needs-docs",
    "topics": [
      "documents"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "Cuddalore MSME NEEDS row",
    "checked": "2026-12-29",
    "summary": {
      "en": "Transfer certificate/record sheet, HSC/diploma/ITI/degree evidence, ration card or Aadhaar/voter ID, project report, GST quotation, community and special category proof where applicable.",
      "ta": "TC/பதிவுத்தாள், HSC/பட்டயம்/ITI/பட்டச் சான்று, குடும்ப அட்டை அல்லது ஆதார்/வாக்காளர் ID, திட்ட அறிக்கை, GST விலைப்புள்ளி, பொருந்தும் சமூக/சிறப்புச் சான்று.",
      "hi": "TC/रिकॉर्ड शीट, HSC/डिप्लोमा/ITI/डिग्री, राशन या आधार/मतदाता ID, परियोजना रिपोर्ट, GST कोटेशन, लागू समुदाय/विशेष प्रमाण।"
    }
  },
  {
    "scheme": "tn-needs",
    "id": "needs-apply",
    "topics": [
      "apply"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "Cuddalore MSME NEEDS row",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use official NEEDS portal, confirm current intake and limits with DIC, then submit project and evidence; training, bank appraisal and sanction precede subsidy.",
      "ta": "NEEDS அரசு தளம்; நடப்பு விண்ணப்பம், வரம்பு DIC உறுதி; திட்டம், சான்று சமர்ப்பித்து பயிற்சி, வங்கி மதிப்பீடு/ஒப்புதல் பின் மானியம்.",
      "hi": "सरकारी NEEDS पोर्टल; DIC से वर्तमान आवेदन व सीमा पुष्टि, परियोजना व प्रमाण जमा; प्रशिक्षण, बैंक मूल्यांकन/मंजूरी बाद सहायता।"
    }
  },
  {
    "scheme": "tn-aabcs",
    "id": "aabcs-owner",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://chengalpattu.nic.in/annal-ambedkar-business-champions-scheme/",
    "section": "Chengalpattu scheme conditions",
    "checked": "2026-12-29",
    "summary": {
      "en": "Enterprise entirely SC/ST owned; new and expansion allowed, manufacturing/services and eligible trading above UYEGP threshold. New age up to 55, no minimum education; Erode lists expansion no upper age.",
      "ta": "முழு SC/ST உரிமையுள்ள புதிய/விரிவாக்க உற்பத்தி, சேவை, UYEGP அளவை மீறும் தகுதியான வணிகம். புதியதற்கு வயது 55 வரை, குறைந்த கல்வித் தகுதி இல்லை; ஈரோடு விரிவாக்கத்தில் உச்ச வயது இல்லை என்கிறது.",
      "hi": "पूर्ण SC/ST स्वामित्व; नया/विस्तार, विनिर्माण, सेवा, UYEGP सीमा से ऊपर पात्र व्यापार। नया 55 तक, शिक्षा न्यूनतम नहीं; ईरोड विस्तार हेतु अधिकतम आयु नहीं बताता।"
    }
  },
  {
    "scheme": "tn-aabcs",
    "id": "aabcs-caps",
    "topics": [
      "benefit"
    ],
    "url": "https://erode.nic.in/district-industries-centre/",
    "section": "Erode DIC AABCS sector caps",
    "checked": "2026-12-29",
    "summary": {
      "en": "Erode lists 35% with manufacturing cap ₹1 crore, service ₹75 lakh, trade ₹50 lakh. Chengalpattu lists ₹1.5 crore general cap; confirm current applicable GO with DIC, no guaranteed amount.",
      "ta": "ஈரோடு 35%: உற்பத்தி ₹1 கோடி, சேவை ₹75 லட்சம், வணிகம் ₹50 லட்சம். செங்கல்பட்டு பொதுவாக ₹1.5 கோடி என்கிறது; நடப்பு அரசாணை DICயில் உறுதி, தொகை உறுதி இல்லை.",
      "hi": "ईरोड 35%: विनिर्माण ₹1 करोड़, सेवा ₹75 लाख, व्यापार ₹50 लाख। चेंगलपट्टू सामान्य ₹1.5 करोड़ बताता; लागू आदेश DIC से पुष्टि, गारंटी नहीं।"
    }
  },
  {
    "scheme": "tn-aabcs",
    "id": "aabcs-interest",
    "topics": [
      "benefit"
    ],
    "url": "https://chengalpattu.nic.in/annal-ambedkar-business-champions-scheme/",
    "section": "Chengalpattu financing conditions",
    "checked": "2026-12-29",
    "summary": {
      "en": "6% interest subvention for machinery/equipment loan up to ten years; sanctioned working capital up to two years. Non-credit-linked projects may receive back-ended subsidy; lender assesses applicable terms.",
      "ta": "இயந்திர/கருவி கடனுக்கு 6% வட்டி உதவி 10 ஆண்டு வரை; அங்கீகரிக்கப்பட்ட நடைமுறை மூலதனத்திற்கு 2 ஆண்டு வரை. கடன் இல்லாத திட்டத்திற்கு பின்புற மானியம்; உரிய நிதி விதி உறுதி.",
      "hi": "मशीनरी/उपकरण ऋण पर 6% ब्याज सहायता 10 वर्ष तक; स्वीकृत कार्यशील पूंजी 2 वर्ष तक। बिना ऋण परियोजना में बाद में सब्सिडी; लागू शर्त पुष्टि।"
    }
  },
  {
    "scheme": "tn-aabcs",
    "id": "aabcs-docs",
    "topics": [
      "documents"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "Cuddalore AABCS row",
    "checked": "2026-12-29",
    "summary": {
      "en": "SC/ST community certificate, ration card or Aadhaar/voter ID, project report original and duplicate, GST vendor quotations. Confirm full ownership evidence with DIC; some AABCS portal PDF links wrongly describe NEEDS/UYEGP.",
      "ta": "SC/ST சமூகச் சான்று, குடும்ப அட்டை அல்லது ஆதார்/வாக்காளர் ID, திட்ட அறிக்கை அசல்/நகல், GST விலைப்புள்ளி. முழு உரிமை சான்று DIC உறுதி; சில AABCS PDFகள் தவறாக NEEDS/UYEGP பற்றி.",
      "hi": "SC/ST प्रमाणपत्र, राशन या आधार/मतदाता ID, परियोजना रिपोर्ट मूल/प्रति, GST कोटेशन। स्वामित्व प्रमाण DIC से पूछें; कुछ AABCS PDF गलत NEEDS/UYEGP बताते हैं।"
    }
  },
  {
    "scheme": "tn-aabcs",
    "id": "aabcs-status",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://msmeonline.tn.gov.in/aabcs/",
    "section": "FY 2026–27 scheme dashboard",
    "checked": "2026-12-29",
    "summary": {
      "en": "Dashboard shows FY 2026–27 activity and New Application link. Confirm current intake with DIC; online submit to AABCS only, district review and applicable training/finance before approval.",
      "ta": "2026–27 செயல்பாடு, புதிய விண்ணப்ப இணைப்பு தளத்தில். நடப்பு விண்ணப்பம் DIC உறுதி; AABCS தளத்தில் மட்டும், மாவட்ட ஆய்வு, பயிற்சி/நிதி பின் ஒப்புதல்.",
      "hi": "2026–27 डैशबोर्ड सक्रियता व नया आवेदन लिंक। वर्तमान आवेदन DIC से जाँचें; AABCS में ही ऑनलाइन जमा, जिला समीक्षा व प्रशिक्षण/वित्त के बाद मंजूरी।"
    }
  },
  {
    "scheme": "tn-kalaignar-kaivinai",
    "id": "kkt-eligibility",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://erode.nic.in/district-industries-centre/",
    "section": "Erode KKT eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Age 35+ with five years self-certified work experience in one of 25 identified artisan trades; no upper age, education or income limit listed.",
      "ta": "35+ வயது, 25 பட்டியல் கைவினைகளில் 5 ஆண்டு சுய உறுதி அனுபவம்; உச்ச வயது, கல்வி, வருமான வரம்பு இல்லை.",
      "hi": "35+ आयु, 25 सूचीबद्ध शिल्पों में पाँच वर्ष स्व-प्रमाणित अनुभव; अधिकतम आयु, शिक्षा, आय सीमा नहीं।"
    }
  },
  {
    "scheme": "tn-kalaignar-kaivinai",
    "id": "kkt-loan",
    "topics": [
      "benefit"
    ],
    "url": "https://erode.nic.in/district-industries-centre/",
    "section": "Erode KKT financial assistance",
    "checked": "2026-12-29",
    "summary": {
      "en": "Project up to ₹3 lakh; 25% of sanctioned loan capped at ₹50,000 subsidy, no promoter contribution or collateral listed. Remaining loan repayable; sanction not guaranteed.",
      "ta": "₹3 லட்சம் வரை திட்டம்; அனுமதிக்கப்பட்ட கடனில் 25% மானியம் ₹50,000 வரை, சொந்த பங்கு/பிணை இல்லை என்கிறது. மீதி கடன் திருப்பிச் செலுத்த வேண்டும்.",
      "hi": "₹3 लाख तक परियोजना; मंजूर ऋण पर 25% अधिकतम ₹50,000 सब्सिडी, स्वयं अंश/जमानत नहीं सूचीबद्ध। शेष ऋण चुकाना है।"
    }
  },
  {
    "scheme": "tn-kalaignar-kaivinai",
    "id": "kkt-docs",
    "topics": [
      "documents"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "Cuddalore KKT row",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar, ration card, community certificate, vendor GST quotation, bank passbook, welfare board registration if member; self-certify trade experience under district guidance.",
      "ta": "ஆதார், குடும்ப அட்டை, சமூகச் சான்று, GST விலைப்புள்ளி, வங்கி புத்தகம், நலவாரிய உறுப்பினரெனில் பதிவு அட்டை; தொழில் அனுபவ சுய உறுதி.",
      "hi": "आधार, राशन, समुदाय प्रमाण, GST कोटेशन, बैंक पासबुक, कल्याण बोर्ड सदस्य हो तो कार्ड; अनुभव स्व-प्रमाणन।"
    }
  },
  {
    "scheme": "tn-kalaignar-kaivinai",
    "id": "kkt-training",
    "topics": [
      "apply"
    ],
    "url": "https://erode.nic.in/district-industries-centre/",
    "section": "Erode KKT training",
    "checked": "2026-12-29",
    "summary": {
      "en": "Confirm trade and intake at DIC; use KKT portal, submit evidence and complete mandatory trade-specific skill/enterprise training.",
      "ta": "கைவினை/விண்ணப்பம் DIC உறுதி; KKT தளத்தில் சான்று, கட்டாய தொழிற்திறன்/தொழில்முனைவு பயிற்சி.",
      "hi": "शिल्प व आवेदन DIC से पुष्टि; KKT पोर्टल में प्रमाण व अनिवार्य शिल्प-कौशल/उद्यम प्रशिक्षण।"
    }
  },
  {
    "scheme": "tn-tabcedco-individual",
    "id": "tab-ils-eligibility",
    "topics": [
      "age",
      "income",
      "eligibility"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/LOAN/ELIGIBILITY",
    "section": "Loan eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC, TN resident, 18–60, family income <=₹5 lakh; one family loan and one scheme at a time.",
      "ta": "BC/MBC/DNC, தமிழகம், 18–60, குடும்ப வருமானம் ₹5 லட்சம் வரை; குடும்பத்திற்கு ஒரு கடன், ஒரு நேரத்தில் ஒரு திட்டம்.",
      "hi": "BC/MBC/DNC, तमिलनाडु निवासी, 18–60, आय ₹5 लाख तक; परिवार में एक ऋण और एक समय एक योजना।"
    }
  },
  {
    "scheme": "tn-tabcedco-individual",
    "id": "tab-ils-loan",
    "topics": [
      "benefit"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/SCHEME/ILS",
    "section": "ILS finance",
    "checked": "2026-12-29",
    "summary": {
      "en": "Repayable business loan up to ₹25 lakh, 7–8% interest by slab, 1.5–6 years repayment; 85% NBCFDC/10% TABCEDCO/5% applicant.",
      "ta": "திருப்பிச் செலுத்தும் தொழில் கடன் ₹25 லட்சம் வரை, 7–8% வட்டி, 1.5–6 ஆண்டு; 85% NBCFDC/10% TABCEDCO/5% மனுதாரர்.",
      "hi": "चुकाने योग्य व्यवसाय ऋण ₹25 लाख तक, स्लैब अनुसार 7–8%, 1.5–6 वर्ष; 85% NBCFDC/10% TABCEDCO/5% आवेदक।"
    }
  },
  {
    "scheme": "tn-tabcedco-individual",
    "id": "tab-ils-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/LOAN/ELIGIBILITY",
    "section": "Official documents list",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar, PAN, community, income, nativity, smart family card, photo, project scan and quotation; driving licence only transport, hypothecation/mortgage as bank requires.",
      "ta": "ஆதார், PAN, சமூக, வருமான, பூர்வீகம், குடும்ப அட்டை, படம், திட்ட நகல், விலைப்புள்ளி; போக்குவரத்திற்கு மட்டும் ஓட்டுநர் உரிமம், வங்கி கோரும் பிணை/அடமானம்.",
      "hi": "आधार, PAN, समुदाय, आय, मूल निवास, स्मार्ट परिवार कार्ड, फोटो, परियोजना व कोटेशन; परिवहन हेतु लाइसेंस, बैंक अनुसार बंधक दस्तावेज।"
    }
  },
  {
    "scheme": "tn-tabcedco-individual",
    "id": "tab-ils-project",
    "topics": [
      "documents"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/INFO/FAQ",
    "section": "FAQ 24",
    "checked": "2026-12-29",
    "summary": {
      "en": "Project report required for individual loan above ₹1 lakh. Check portal and lender documentation for smaller requests.",
      "ta": "₹1 லட்சத்துக்கு மேற்பட்ட தனிநபர் கடனுக்கு திட்ட அறிக்கை கட்டாயம்; குறைந்த கடனுக்கு தளம்/வங்கி உறுதி.",
      "hi": "₹1 लाख से अधिक व्यक्तिगत ऋण हेतु परियोजना रिपोर्ट जरूरी; कम ऋण हेतु पोर्टल/बैंक से पुष्टि।"
    }
  },
  {
    "scheme": "tn-tabcedco-individual",
    "id": "tab-ils-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/INFO/FAQ",
    "section": "FAQ 7, 13, 20–21",
    "checked": "2026-12-29",
    "summary": {
      "en": "Register once, choose ILS, retain beneficiary ID; FAQ says submit online only/e-Sevai assistance although eligibility page offers offline form. Confirm route with district; bank sanctions, not guaranteed.",
      "ta": "ஒருமுறை பதிவு, ILS தேர்வு, பயனாளர் ID பாதுகாப்பு; FAQ இணையம்/e-Sevai உதவி என்கிறது, தகுதி பக்கம் offline படிவமும் தருகிறது. மாவட்டத்தில் உறுதி; வங்கி ஒப்புதல் உறுதி இல்லை.",
      "hi": "एक बार पंजीकरण, ILS चुनें, ID रखें; FAQ केवल ऑनलाइन/e-Sevai बताता, पात्रता पृष्ठ ऑफलाइन फॉर्म भी देता। जिला से पुष्टि; बैंक मंजूरी गारंटी नहीं।"
    }
  },
  {
    "scheme": "tn-tabcedco-group",
    "id": "tab-gls-group",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/SCHEME/GLS",
    "section": "GLS group rules",
    "checked": "2026-12-29",
    "summary": {
      "en": "SHG up to 20 members, formed at least six months, at least 60% BC/MBC/DNC and Mahalir Thittam grading; other eligible communities may participate.",
      "ta": "சுய உதவிக் குழு 20 பேர் வரை, 6 மாதம் குறைந்தபட்சம், 60% BC/MBC/DNC மற்றும் மகளிர் திட்ட தரமதிப்பீடு; பிற தகுதி சமூகமும் சேரலாம்.",
      "hi": "SHG अधिकतम 20 सदस्य, कम से कम छह माह, 60% BC/MBC/DNC व महलिर थिट्टम ग्रेडिंग; अन्य पात्र समुदाय भी।"
    }
  },
  {
    "scheme": "tn-tabcedco-group",
    "id": "tab-gls-person",
    "topics": [
      "age",
      "income",
      "eligibility"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/LOAN/ELIGIBILITY",
    "section": "Eligibility criteria",
    "checked": "2026-12-29",
    "summary": {
      "en": "Beneficiary 18–60, family income <=₹5 lakh, one loan per family and one scheme at a time. Group composition is separate from individual eligibility.",
      "ta": "பயனாளர் 18–60, குடும்ப வருமானம் ₹5 லட்சம் வரை, குடும்பம் ஒரு கடன், ஒரு நேரம் ஒரு திட்டம். குழு அமைப்பு தனிநபர் தகுதியில் இருந்து வேறு.",
      "hi": "लाभार्थी 18–60, आय ₹5 लाख तक, एक परिवार एक ऋण, एक समय एक योजना। समूह रचना व्यक्तिगत पात्रता से अलग।"
    }
  },
  {
    "scheme": "tn-tabcedco-group",
    "id": "tab-gls-caps",
    "topics": [
      "benefit"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/SCHEME/GLS",
    "section": "GLS loan terms; compare FAQ 18",
    "checked": "2026-12-29",
    "summary": {
      "en": "₹1.25 lakh per member, 6% interest, 2.5-year repayment, zero beneficiary contribution listed. Scheme page group cap ₹15 lakh, FAQ ₹25 lakh; confirm exact sanction limit.",
      "ta": "உறுப்பினர் ₹1.25 லட்சம் வரை, 6% வட்டி, 2.5 ஆண்டு, பயனாளர் பங்கு 0%. திட்ட பக்கம் குழு ₹15 லட்சம், FAQ ₹25 லட்சம்; சரியான வரம்பு உறுதி.",
      "hi": "₹1.25 लाख प्रति सदस्य, 6%, 2.5 वर्ष, स्वयं अंश शून्य। योजना पृष्ठ समूह सीमा ₹15 लाख, FAQ ₹25 लाख; सटीक सीमा पुष्टि।"
    }
  },
  {
    "scheme": "tn-tabcedco-group",
    "id": "tab-gls-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/LOAN/ELIGIBILITY",
    "section": "Loan documents and GLS grading",
    "checked": "2026-12-29",
    "summary": {
      "en": "Member Aadhaar/PAN/community/income/nativity/family card/photo, group project and vendor quotations; group membership and grading verification required. Exact group form and bank security documents confirm with district.",
      "ta": "உறுப்பினர் ஆதார்/PAN/சமூக/வருமான/பூர்வீகம்/குடும்ப அட்டை/படம், குழு திட்டம்/விலைப்புள்ளி; உறுப்பினர்/தரமதிப்பீடு உறுதி. குழு படிவம், வங்கி பிணை மாவட்டத்தில் உறுதி.",
      "hi": "सदस्य आधार/PAN/समुदाय/आय/निवास/परिवार कार्ड/फोटो, समूह परियोजना/कोटेशन; सदस्यता व ग्रेडिंग जाँच। समूह फॉर्म व बैंक सुरक्षा जिला से पूछें।"
    }
  },
  {
    "scheme": "tn-tabcedco-group",
    "id": "tab-gls-apply",
    "topics": [
      "apply"
    ],
    "url": "https://www.tabcedco.tn.gov.in/ONLINE/",
    "section": "GLS online registration",
    "checked": "2026-12-29",
    "summary": {
      "en": "Team leader registers group and members through official portal; verify actual intake, grading and lender terms through district/cooperative bank.",
      "ta": "குழுத் தலைவர் அரசு தளத்தில் குழு/உறுப்பினர் பதிவு; நடப்பு விண்ணப்பம், தரமதிப்பீடு, கடன் விதி மாவட்டம்/கூட்டுறவு வங்கியில் உறுதி.",
      "hi": "समूह प्रमुख सरकारी पोर्टल पर समूह/सदस्य पंजीकृत करे; वर्तमान आवेदन, ग्रेडिंग, बैंक शर्त जिला/सहकारी बैंक से पुष्टि।"
    }
  },
  {
    "scheme": "tn-tabcedco-milch",
    "id": "tab-milk-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/SCHEME/MILCH",
    "section": "Milk producer society selection",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC with dairy knowledge, milk society member and union/federation recommendation. Also 18–60 and family income <=₹5 lakh under eligibility page.",
      "ta": "BC/MBC/DNC, பால் தொழில் அறிவு, பால் சங்க உறுப்பினர்/ஒன்றிய பரிந்துரை; தகுதி பக்கத்தில் 18–60, குடும்ப வருமானம் ₹5 லட்சம் வரை.",
      "hi": "BC/MBC/DNC, डेयरी ज्ञान, दुग्ध समिति सदस्य व संघ अनुशंसा; पात्रता पृष्ठ अनुसार 18–60 व आय ₹5 लाख तक।"
    }
  },
  {
    "scheme": "tn-tabcedco-milch",
    "id": "tab-milk-loan",
    "topics": [
      "benefit"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/SCHEME/MILCH",
    "section": "Milch loan finance",
    "checked": "2026-12-29",
    "summary": {
      "en": "Repayable loan up to ₹1.20 lakh for maximum two cows/buffaloes, 7% interest, three years, applicant share 5%. Not a free milch animal scheme.",
      "ta": "இரண்டு மாடு/எருமை வரை ₹1.20 லட்சம் திருப்பிச் செலுத்தும் கடன்; 7% வட்டி, 3 ஆண்டு, சொந்தப் பங்கு 5%. இலவச மாடு அல்ல.",
      "hi": "अधिकतम दो गाय/भैंस हेतु ₹1.20 लाख चुकाने योग्य ऋण; 7%, तीन वर्ष, 5% स्वयं अंश। मुफ्त पशु योजना नहीं।"
    }
  },
  {
    "scheme": "tn-tabcedco-milch",
    "id": "tab-milk-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/LOAN/ELIGIBILITY",
    "section": "Loan documents; milk society verification",
    "checked": "2026-12-29",
    "summary": {
      "en": "Milk society membership and recommendation, applicant Aadhaar/PAN/community/income/nativity/family card/photo, animal purchase quotation and lender security papers if required.",
      "ta": "பால் சங்க உறுப்பினர்/பரிந்துரை, ஆதார்/PAN/சமூக/வருமான/பூர்வீகம்/குடும்ப அட்டை/படம், கால்நடை விலைப்புள்ளி, தேவைப்பட்டால் பிணை.",
      "hi": "दुग्ध समिति सदस्यता/अनुशंसा, आधार/PAN/समुदाय/आय/निवास/परिवार कार्ड/फोटो, पशु खरीद कोटेशन, आवश्यक ऋण सुरक्षा।"
    }
  },
  {
    "scheme": "tn-tabcedco-milch",
    "id": "tab-milk-apply",
    "topics": [
      "apply"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/LOAN/SANCTION",
    "section": "Milch sub-channelizing agencies",
    "checked": "2026-12-29",
    "summary": {
      "en": "Start with milk producer society or union, then official TABCEDCO registration; confirm one-loan-per-family and repayment capacity before sanction.",
      "ta": "பால் உற்பத்தியாளர் சங்கம்/ஒன்றியம் முதல், பின் அரசு டாப்செட்கோ பதிவு; குடும்பத்திற்கு ஒரு கடன், திருப்பிச் செலுத்தும் திறன் உறுதி.",
      "hi": "दुग्ध समिति/संघ से शुरू, फिर सरकारी TABCEDCO पंजीकरण; परिवार में एक ऋण व चुकाने की क्षमता जाँच।"
    }
  },
  {
    "scheme": "tn-vetri-thozhil-munaivor",
    "id": "vetri-enterprise-eligibility",
    "topics": [
      "eligibility",
      "income",
      "age"
    ],
    "url": "https://tiruvallur.nic.in/departments/tahdco/",
    "section": "TAHDCO Vetri eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "SC/ST first-generation entrepreneurs, 18–55, annual family income <=₹3 lakh. Distinct from AABCS; TAHDCO verifies.",
      "ta": "SC/ST முதல் தலைமுறை தொழில்முனைவோர் 18–55, குடும்ப வருமானம் ₹3 லட்சம் வரை. AABCS வேறு; TAHDCO சரிபார்ப்பு.",
      "hi": "SC/ST प्रथम पीढ़ी उद्यमी 18–55, पारिवारिक आय ₹3 लाख तक। AABCS अलग; TAHDCO सत्यापन।"
    }
  },
  {
    "scheme": "tn-vetri-thozhil-munaivor",
    "id": "vetri-enterprise-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://tiruvallur.nic.in/departments/tahdco/",
    "section": "TAHDCO Vetri subsidy",
    "checked": "2026-12-29",
    "summary": {
      "en": "35% of project cost up to ₹3.5 lakh and 6% interest subsidy; subject to project and loan approval.",
      "ta": "திட்ட மதிப்பில் 35%, ₹3.5 லட்சம் வரை, 6% வட்டி மானியம்; திட்டம்/கடன் ஒப்புதலுக்கு உட்பட்டது.",
      "hi": "परियोजना लागत का 35% ₹3.5 लाख तक और 6% ब्याज सहायता; परियोजना/ऋण मंजूरी पर।"
    }
  },
  {
    "scheme": "tn-vetri-thozhil-munaivor",
    "id": "vetri-enterprise-status",
    "topics": [
      "status"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/eng-policy-note.pdf#page=106",
    "section": "Social Justice 2026–27 policy note p101",
    "checked": "2026-12-29",
    "summary": {
      "en": "₹75 crore allocated for FY 2026–27; allocation confirms programme, not individual application window or approval.",
      "ta": "2026–27க்கு ₹75 கோடி ஒதுக்கீடு; திட்டத்தை உறுதி செய்கிறது, தனிநபர் விண்ணப்ப காலம்/ஒப்புதல் அல்ல.",
      "hi": "2026–27 में ₹75 करोड़ आवंटन; कार्यक्रम की पुष्टि, व्यक्तिगत आवेदन अवधि/मंजूरी नहीं।"
    }
  },
  {
    "scheme": "tn-vetri-thozhil-munaivor",
    "id": "vetri-enterprise-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "TAHDCO Vetri row",
    "checked": "2026-12-29",
    "summary": {
      "en": "Community, income, nativity, ration and Aadhaar, photo, GST quotation and project report; licence with badge for vehicle projects only. Apply TAHDCO portal, district verifies.",
      "ta": "சமூக, வருமான, பூர்வீகம், குடும்ப அட்டை, ஆதார், படம், GST விலைப்புள்ளி, திட்ட அறிக்கை; வாகனத்திற்கு மட்டும் உரிமம்/பேட்ஜ். TAHDCO தளம், மாவட்ட சரிபார்ப்பு.",
      "hi": "समुदाय, आय, निवास, राशन, आधार, फोटो, GST कोटेशन, परियोजना रिपोर्ट; केवल वाहन हेतु लाइसेंस/बैज। TAHDCO पोर्टल, जिला सत्यापन।"
    }
  },
  {
    "scheme": "tn-mannin-magal",
    "checked": "2026-12-29",
    "id": "mannin-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/mannin-magal.pdf#page=3",
    "section": "GO Ms 80, 16 Oct 2026 Annex eligibility",
    "summary": {
      "en": "Landless SC/ST women agricultural labourers aged 18–55, annual family income up to ₹3 lakh. GO allows husband or male heir in families without women; authority must verify this exception.",
      "ta": "நிலமற்ற SC/ST பெண் விவசாயத் தொழிலாளர் 18–55, ஆண்டு குடும்ப வருமானம் ₹3 லட்சம் வரை. மகளிர் இல்லாத குடும்பத்தில் கணவர் அல்லது ஆண் வாரிசுக்கு அரசாணை அனுமதி; அதிகாரி உறுதி.",
      "hi": "भूमिहीन SC/ST महिला कृषि मजदूर 18–55, वार्षिक आय ₹3 लाख तक। महिला रहित परिवार में पति या पुरुष वारिस का अपवाद; अधिकारी जाँचें।"
    }
  },
  {
    "scheme": "tn-mannin-magal",
    "checked": "2026-12-29",
    "id": "mannin-subsidy",
    "topics": [
      "benefit"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/mannin-magal.pdf#page=3",
    "section": "GO Ms 80 Annex conditions",
    "summary": {
      "en": "Eligible project value is the lower of market and government guideline value; 50% subsidy capped ₹5 lakh. Full stamp duty and registration charge exemption. Applicant may use bank loan or own contribution.",
      "ta": "சந்தை மதிப்பு அல்லது அரசு வழிகாட்டி மதிப்பில் குறைவானது திட்ட மதிப்பு; 50% மானியம் ₹5 லட்சம் வரை. முத்திரை/பதிவு கட்டணம் முழு விலக்கு. வங்கி கடன் அல்லது சொந்த பங்கு.",
      "hi": "बाजार व सरकारी गाइडलाइन मूल्य में कम परियोजना मूल्य; 50% सहायता ₹5 लाख तक। स्टाम्प/पंजीकरण शुल्क पूरी छूट; बैंक ऋण या स्वयं अंश।"
    }
  },
  {
    "scheme": "tn-mannin-magal",
    "checked": "2026-12-29",
    "id": "mannin-land",
    "topics": [
      "eligibility"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/mannin-magal.pdf#page=3",
    "section": "GO Ms 80 Annex land conditions",
    "summary": {
      "en": "Applicant chooses land; non-SC/ST seller and no SC/ST registration of that land in preceding five years. Up to 2.5 acres wet or 5 acres dry land, no sale for ten years.",
      "ta": "மனுதாரர் நிலம் தேர்வு; விற்பவர் SC/ST அல்ல, கடந்த 5 ஆண்டில் SC/ST பெயரில் பதிவு இருக்கக்கூடாது. நஞ்சை 2.5 அல்லது புஞ்சை 5 ஏக்கர் வரை; 10 ஆண்டு விற்பனை தடை.",
      "hi": "आवेदक भूमि चुने; विक्रेता गैर-SC/ST, पिछले पाँच वर्ष उस भूमि का SC/ST नाम पंजीकरण न हो। सिंचित 2.5 या शुष्क 5 एकड़ तक; दस वर्ष बिक्री रोक।"
    }
  },
  {
    "scheme": "tn-mannin-magal",
    "checked": "2026-12-29",
    "id": "mannin-lien",
    "topics": [
      "apply",
      "documents",
      "status"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/mannin-magal.pdf#page=4",
    "section": "GO Ms 80 asset creation",
    "summary": {
      "en": "District TAHDCO manager informs registration office to place ten-year lien. Within 15 days of subsidy release manager verifies title registered to applicant and uploads lien and asset documents; not a promised application timeline.",
      "ta": "மாவட்ட TAHDCO மேலாளர் பதிவகத்தில் 10 ஆண்டு வில்லங்கம் ஏற்படுத்துவார். மானியம் விடுவித்த 15 நாளில் மனுதாரர் பெயர் பதிவு உறுதி, வில்லங்க/சொத்து ஆவண பதிவேற்றம்; விண்ணப்ப கால உறுதி அல்ல.",
      "hi": "जिला TAHDCO प्रबंधक पंजीकरण कार्यालय में दस वर्ष का lien स्थापित करे। सहायता जारी होने के 15 दिन में आवेदक के नाम पंजीकरण व lien/संपत्ति दस्तावेज अपलोड; आवेदन समय की गारंटी नहीं।"
    }
  },
  {
    "scheme": "tn-mannin-magal",
    "checked": "2026-12-29",
    "id": "mannin-budget",
    "topics": [
      "status",
      "benefit"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/eng-policy-note.pdf#page=106",
    "section": "Social Justice 2026–27 policy note p101",
    "summary": {
      "en": "FY 2026–27 allocation ₹20 crore and modern agricultural training; this is programme-level, not guaranteed individual approval or open intake.",
      "ta": "2026–27 ஒதுக்கீடு ₹20 கோடி, நவீன விவசாயப் பயிற்சி; திட்ட அளவு, தனிநபர் ஒப்புதல் அல்லது திறந்த விண்ணப்ப உறுதி அல்ல.",
      "hi": "2026–27 आवंटन ₹20 करोड़ और आधुनिक कृषि प्रशिक्षण; कार्यक्रम स्तर, व्यक्तिगत मंजूरी या खुला आवेदन निश्चित नहीं।"
    }
  },
  {
    "scheme": "tn-mannin-magal",
    "id": "mannin-applicant-docs",
    "topics": [
      "documents"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "Cuddalore applicant and seller checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "Applicant community, income, nativity, ration card, Aadhaar and photo; seller agreement, seller community certificate, passbook and ration card.",
      "ta": "மனுதாரர் சமூக/வருமான/பூர்வீகம்/குடும்ப அட்டை/ஆதார்/படம்; விற்பவர் ஒப்பந்தம், சமூகச் சான்று, வங்கி புத்தகம், குடும்ப அட்டை.",
      "hi": "आवेदक समुदाय/आय/निवास/राशन/आधार/फोटो; विक्रेता समझौता, समुदाय प्रमाण, पासबुक, राशन।"
    }
  },
  {
    "scheme": "tn-mannin-magal",
    "id": "mannin-land-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "Cuddalore land documentation",
    "checked": "2026-12-29",
    "summary": {
      "en": "Patta, chitta, A-register, FMB survey, adangal, encumbrance certificate, title papers and guideline valuation. Ask district TAHDCO before payment or agreement; use official portal.",
      "ta": "பட்டா, சிட்டா, A-register, FMB, அடங்கல், வில்லங்கச் சான்று, நில ஆவணம், வழிகாட்டி மதிப்பு. பணம்/ஒப்பந்தம் முன் மாவட்ட TAHDCO உறுதி; அரசு தளம்.",
      "hi": "पट्टा, चिट्टा, A-रजिस्टर, FMB, अडंगल, भारमुक्ति प्रमाण, शीर्षक, गाइडलाइन मूल्य। भुगतान/समझौते से पहले जिला TAHDCO पुष्टि; सरकारी पोर्टल।"
    }
  },
  {
    "scheme": "tn-adw-higher-special",
    "id": "adw-higher-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/higher-education-special",
    "section": "Eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "AD, ST or Christian AD students in recognised government/aided higher education and paid institutional hostels; parent or guardian income at most ₹2.5 lakh. Government hostel residents are not covered by this route.",
      "ta": "அரசு/உதவிபெறும் உயர்கல்வி நிறுவனத்தின் கட்டண விடுதியில் AD, ST, கிறிஸ்தவ AD மாணவர்கள்; பெற்றோர்/பாதுகாவலர் வருமானம் ₹2.5 லட்சம் வரை. அரசு விடுதி அல்ல.",
      "hi": "AD, ST या ईसाई AD छात्र, मान्यता प्राप्त सरकारी/सहायता प्राप्त उच्च शिक्षा के सशुल्क संस्थागत छात्रावास में; अभिभावक आय ₹2.5 लाख तक। सरकारी छात्रावास नहीं।"
    }
  },
  {
    "scheme": "tn-adw-higher-special",
    "id": "adw-higher-amount",
    "topics": [
      "benefit"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/eng-policy-note.pdf#page=17",
    "section": "2026–27 policy note pp11–12",
    "checked": "2026-12-29",
    "summary": {
      "en": "UG degree or diploma ₹7,500 annually; PG degree or PG professional ₹8,000. Directorate describes professional courses more broadly; confirm the applicable course tier with college.",
      "ta": "UG பட்டம்/டிப்ளமா ஆண்டுக்கு ₹7,500; PG/PG தொழில்முறை ₹8,000. துறைப் பக்கத்தில் தொழில்முறை படிப்பு பொதுவாக உள்ளது; கல்லூரியில் பிரிவை உறுதி.",
      "hi": "UG डिग्री/डिप्लोमा ₹7,500 सालाना; PG/PG व्यावसायिक ₹8,000। निदेशालय व्यावसायिक पाठ्यक्रम व्यापक बताता है; कॉलेज से श्रेणी जाँचें।"
    }
  },
  {
    "scheme": "tn-adw-higher-special",
    "id": "adw-higher-tribal",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/eng-policy-note.pdf#page=76",
    "section": "2026–27 tribal welfare p71",
    "checked": "2026-12-29",
    "summary": {
      "en": "Separate tribal policy section confirms paid hostel support: UG degree/diploma ₹7,500; PG and UG/PG professional courses ₹8,000, income within ₹2.5 lakh.",
      "ta": "பழங்குடியினர் தனிப் பிரிவு: கட்டண விடுதியில் UG/டிப்ளமா ₹7,500; PG, UG/PG தொழில்முறை ₹8,000; ₹2.5 லட்சம் வருமான வரம்பு.",
      "hi": "जनजातीय खंड में सशुल्क छात्रावास: UG/डिप्लोमा ₹7,500; PG और UG/PG व्यावसायिक ₹8,000; आय ₹2.5 लाख तक।"
    }
  },
  {
    "scheme": "tn-adw-higher-special",
    "id": "adw-higher-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/higher-education-special",
    "section": "Required documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Community certificate, hostel residence evidence, college bonafide, income certificate and bank details.",
      "ta": "சமூகச் சான்று, விடுதி வசிப்பு ஆதாரம், கல்லூரி பயிலும் சான்று, வருமானச் சான்று, வங்கிக் கணக்கு விவரம்.",
      "hi": "समुदाय प्रमाण, छात्रावास निवास प्रमाण, कॉलेज बोनाफाइड, आय प्रमाण और बैंक विवरण।"
    }
  },
  {
    "scheme": "tn-adw-higher-special",
    "id": "adw-higher-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/higher-education-special",
    "section": "How to apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use the official post-matric portal via the linked scheme page; ask college principal or district welfare officer about this cycle, paid-hostel status and course tier. No current closing date verified.",
      "ta": "துறைப் பக்க இணைப்பிலுள்ள போஸ்ட் மெட்ரிக் தளம்; நடப்பு காலம், கட்டண விடுதி, படிப்பு பிரிவை முதல்வர்/மாவட்ட நல அலுவலரிடம் உறுதி. கடைசி தேதி உறுதி இல்லை.",
      "hi": "योजना पृष्ठ के पोस्टमैट्रिक पोर्टल का उपयोग; कॉलेज प्रधानाचार्य/जिला कल्याण अधिकारी से अवधि, छात्रावास व पाठ्यक्रम श्रेणी जाँचें। अंतिम तिथि सत्यापित नहीं।"
    }
  },
  {
    "scheme": "tn-adw-law-internship",
    "id": "adw-law-final",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/eng-policy-note.pdf#page=18",
    "section": "2026–27 policy note p13",
    "checked": "2026-12-29",
    "summary": {
      "en": "Final year Government law college students from AD, ST or Christian AD communities receive ₹10,000 internship scholarship under the current policy note.",
      "ta": "நடப்பு கொள்கைக் குறிப்பில் அரசு சட்டக் கல்லூரி இறுதியாண்டு AD/ST/கிறிஸ்தவ AD மாணவர்களுக்கு ₹10,000 பயிற்சி உதவி.",
      "hi": "वर्तमान नीति में सरकारी विधि कॉलेज अंतिम वर्ष AD/ST/ईसाई AD छात्रों के लिए ₹10,000 इंटर्नशिप सहायता।"
    }
  },
  {
    "scheme": "tn-adw-law-internship",
    "id": "adw-law-judge",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/eng-policy-note.pdf#page=18",
    "section": "2026–27 policy note p13",
    "checked": "2026-12-29",
    "summary": {
      "en": "Separate High Court judges internship: 30 selected AD/ST/Christian AD graduates of TN government 3- or 5-year law courses completed in the preceding year; ₹10,000 and internship kit. Not automatic additional payment to all final-year students.",
      "ta": "தனி உயர் நீதிமன்ற நீதிபதி பயிற்சி: முந்தைய ஆண்டில் தமிழக அரசு 3/5 ஆண்டு சட்டப் படிப்பு முடித்த AD/ST/கிறிஸ்தவ AD தேர்வான 30 பேர்; ₹10,000 மற்றும் பயிற்சி உபகரணங்கள். அனைவருக்கும் கூடுதல் பணமல்ல.",
      "hi": "अलग हाईकोर्ट न्यायाधीश इंटर्नशिप: पिछले वर्ष TN सरकारी 3/5 वर्षीय विधि पाठ्यक्रम पूरा करने वाले 30 चयनित AD/ST/ईसाई AD स्नातक; ₹10,000 व किट। सभी अंतिम-वर्ष छात्रों को स्वतः अतिरिक्त राशि नहीं।"
    }
  },
  {
    "scheme": "tn-adw-law-internship",
    "id": "adw-law-conflict",
    "topics": [
      "status",
      "eligibility"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/law-internship",
    "section": "Directorate scheme page vs current policy",
    "checked": "2026-12-29",
    "summary": {
      "en": "Directorate page lists 15 selected High Court interns and AD/ST; the 2026–27 policy note lists 30 recent graduates and includes Christian AD. Confirm current selection notice with law college before applying.",
      "ta": "துறைப் பக்கம் 15 உயர் நீதிமன்ற பயிற்சியாளர், AD/ST என்கிறது; 2026–27 கொள்கை 30 சமீப பட்டதாரிகள், கிறிஸ்தவ AD உட்பட. நடப்பு தேர்வு அறிவிப்பை சட்டக் கல்லூரியில் உறுதி.",
      "hi": "निदेशालय पृष्ठ 15 हाईकोर्ट इंटर्न व AD/ST बताता है; 2026–27 नीति 30 हाल के स्नातक व ईसाई AD भी। कॉलेज से वर्तमान चयन सूचना जाँचें।"
    }
  },
  {
    "scheme": "tn-adw-law-internship",
    "id": "adw-law-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/law-internship",
    "section": "Required documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Community certificate, college bonafide, internship joining evidence and bank details; for graduate judge route ask about recent law completion proof and selection notice.",
      "ta": "சமூகச் சான்று, கல்லூரி பயிலும் சான்று, பயிற்சி சேர்ந்த ஆதாரம், வங்கி விவரம்; பட்டதாரி நீதிபதி பயிற்சிக்கு சட்டப் படிப்பு முடித்த ஆதாரம், தேர்வு அறிவிப்பு உறுதி.",
      "hi": "समुदाय प्रमाण, कॉलेज बोनाफाइड, इंटर्नशिप जॉइनिंग प्रमाण और बैंक विवरण; स्नातक न्यायाधीश मार्ग हेतु हाल का विधि पूर्णता प्रमाण और चयन सूचना जाँचें।"
    }
  },
  {
    "scheme": "tn-adw-law-internship",
    "id": "adw-law-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/law-internship",
    "section": "How to apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ask government law college principal about final-year or judge internship route; use linked post-matric portal. Current application closing date unverified.",
      "ta": "இறுதியாண்டு/நீதிபதி பயிற்சி வழியை அரசு சட்டக் கல்லூரி முதல்வரிடம் உறுதி; இணைக்கப்பட்ட போஸ்ட் மெட்ரிக் தளம். கடைசி தேதி உறுதி இல்லை.",
      "hi": "सरकारी विधि कॉलेज प्रधानाचार्य से अंतिम-वर्ष या न्यायाधीश इंटर्नशिप मार्ग जाँचें; लिंक किए पोस्टमैट्रिक पोर्टल का उपयोग। अंतिम तिथि अपुष्ट।"
    }
  },
  {
    "scheme": "tn-adw-skill-voucher",
    "id": "adw-skill-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/skill-voucher",
    "section": "Eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "AD/ST/Christian AD applicants who received post-matric scholarship and passed UG, PG or technical course with 60% or more marks. No income ceiling listed.",
      "ta": "போஸ்ட் மெட்ரிக் உதவித்தொகை பெற்ற AD/ST/கிறிஸ்தவ AD மாணவர் UG/PG/தொழில்நுட்பப் படிப்பில் 60% அல்லது மேல் தேர்ச்சி. வருமான உச்சவரம்பு இல்லை.",
      "hi": "पोस्टमैट्रिक छात्रवृत्ति प्राप्त AD/ST/ईसाई AD, UG/PG/तकनीकी पाठ्यक्रम में कम से कम 60% उत्तीर्ण। आय सीमा नहीं।"
    }
  },
  {
    "scheme": "tn-adw-skill-voucher",
    "id": "adw-skill-amount",
    "topics": [
      "benefit"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/skill-voucher",
    "section": "Voucher amounts",
    "checked": "2026-12-29",
    "summary": {
      "en": "One-time training voucher in ₹12,000, ₹15,000 or ₹25,000 categories; not a guaranteed unrestricted cash award. Confirm category with the institution.",
      "ta": "ஒருமுறை பயிற்சி வவுச்சர் ₹12,000/₹15,000/₹25,000 வகைகள்; கட்டுப்பாடற்ற பண உதவி உறுதி அல்ல. கல்லூரியில் வகையை உறுதி.",
      "hi": "एक बार प्रशिक्षण वाउचर ₹12,000/₹15,000/₹25,000 श्रेणियाँ; बिना शर्त नकद की गारंटी नहीं। संस्थान से श्रेणी जाँचें।"
    }
  },
  {
    "scheme": "tn-adw-skill-voucher",
    "id": "adw-skill-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/skill-voucher",
    "section": "Required documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Community certificate, final mark sheet or degree certificate, evidence of post-matric scholarship receipt and bank details.",
      "ta": "சமூகச் சான்று, இறுதி மதிப்பெண்/பட்டச் சான்று, போஸ்ட் மெட்ரிக் பயனாளர் ஆதாரம், வங்கி விவரம்.",
      "hi": "समुदाय प्रमाण, अंतिम अंकपत्र या डिग्री, पोस्टमैट्रिक लाभ का प्रमाण और बैंक विवरण।"
    }
  },
  {
    "scheme": "tn-adw-skill-voucher",
    "id": "adw-skill-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/skill-voucher",
    "section": "How to apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply via linked post-matric portal through college principal or university registrar. Confirm the current voucher category and intake; no deadline verified.",
      "ta": "கல்லூரி முதல்வர்/பல்கலை பதிவாளர் வழியாக இணைக்கப்பட்ட போஸ்ட் மெட்ரிக் தளம்; நடப்பு வவுச்சர் வகை, காலம் உறுதி. கடைசி தேதி உறுதி இல்லை.",
      "hi": "कॉलेज प्रधानाचार्य/विश्वविद्यालय रजिस्ट्रार के माध्यम से लिंक पोस्टमैट्रिक पोर्टल; वर्तमान श्रेणी व अवधि जाँचें। अंतिम तिथि अपुष्ट।"
    }
  },
  {
    "scheme": "tn-adw-phd",
    "id": "adw-phd-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/phd",
    "section": "Eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Directorate lists AD, ST and Christian AD scholars registered full-time at a recognised Tamil Nadu university; parent or guardian income up to ₹8 lakh.",
      "ta": "அங்கீகரிக்கப்பட்ட தமிழக பல்கலையில் முழுநேர பதிவு AD/ST/கிறிஸ்தவ AD ஆய்வாளர்; பெற்றோர்/பாதுகாவலர் வருமானம் ₹8 லட்சம் வரை.",
      "hi": "मान्यता प्राप्त TN विश्वविद्यालय में पूर्णकालिक पंजीकृत AD/ST/ईसाई AD शोधार्थी; अभिभावक आय ₹8 लाख तक।"
    }
  },
  {
    "scheme": "tn-adw-phd",
    "id": "adw-phd-amount",
    "topics": [
      "benefit"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/eng-policy-note.pdf#page=19",
    "section": "2026–27 policy note p14",
    "checked": "2026-12-29",
    "summary": {
      "en": "Annual incentive ₹1 lakh for 2,000 recipients across listed research disciplines. Policy note ADW chapter names Adi Dravidar, while the Directorate page includes ST and Christian AD; confirm current category instructions.",
      "ta": "பல்வேறு ஆய்வுப் பிரிவுகளில் 2,000 பேருக்கு ஆண்டுக்கு ₹1 லட்சம். கொள்கை ADW பகுதியில் ஆதிதிராவிடர்; துறைப் பக்கத்தில் ST/கிறிஸ்தவ AD உட்பட. நடப்பு விதியை உறுதி.",
      "hi": "विभिन्न शोध विषयों में 2,000 लाभार्थियों को ₹1 लाख सालाना। नीति ADW खंड में AD, निदेशालय में ST व ईसाई AD भी; वर्तमान श्रेणी निर्देश जाँचें।"
    }
  },
  {
    "scheme": "tn-adw-phd",
    "id": "adw-phd-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/phd",
    "section": "Required documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "PhD registration, community and income certificates, guide recommendation, bank details and Aadhaar. Submit these only on official route.",
      "ta": "முனைவர் பதிவு, சமூக/வருமானச் சான்று, வழிகாட்டி பரிந்துரை, வங்கி விவரம், ஆதார். அரசு வழியில் மட்டும் சமர்ப்பிக்கவும்.",
      "hi": "पीएचडी पंजीकरण, समुदाय व आय प्रमाण, गाइड अनुशंसा, बैंक विवरण और आधार; सरकारी मार्ग पर ही दें।"
    }
  },
  {
    "scheme": "tn-adw-phd",
    "id": "adw-phd-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tnadw.tn.gov.in/scholarships/phd",
    "section": "How to apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use the PhD portal linked by ADW (adwphdscholarship.in); check current notice and university/guide requirements. Published 2025–26 instructions do not establish a current deadline.",
      "ta": "ADW இணைத்த முனைவர் தளம் (adwphdscholarship.in); நடப்பு அறிவிப்பு, பல்கலை/வழிகாட்டி விதி உறுதி. 2025–26 வழிமுறை நடப்பு கடைசி தேதி அல்ல.",
      "hi": "ADW का लिंक पीएचडी पोर्टल (adwphdscholarship.in); वर्तमान सूचना व विश्वविद्यालय/गाइड नियम जाँचें। 2025–26 निर्देश वर्तमान अंतिम तिथि साबित नहीं करते।"
    }
  },
  {
    "scheme": "tn-disability-maintenance",
    "id": "tn-disability-maintenance-amount",
    "topics": [
      "benefit",
      "income"
    ],
    "url": "https://www.scd.tn.gov.in/pdf/wdap_e_pn_2025_26.pdf#page=63",
    "section": "2025–26 policy note §16.1",
    "checked": "2026-12-29",
    "summary": {
      "en": "State maintenance allowance ₹2,000 monthly based on medical certification, without an income ceiling. District scrutiny and DBT apply; not a guaranteed payment date for a new application.",
      "ta": "மருத்துவச் சான்றின் அடிப்படையில் மாதம் ₹2,000; வருமான உச்சவரம்பில்லை. மாவட்ட சரிபார்ப்பு மற்றும் DBT; புதிய விண்ணப்பத்திற்கு பணம் வரும் தேதி உறுதி அல்ல.",
      "hi": "चिकित्सा प्रमाण के आधार पर ₹2,000 मासिक, आय सीमा नहीं। जिला जाँच और DBT; नए आवेदन की भुगतान तिथि निश्चित नहीं।"
    }
  },
  {
    "scheme": "tn-disability-maintenance",
    "id": "tn-disability-maintenance-threshold",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.scd.tn.gov.in/pdf/wdap_e_pn_2025_26.pdf#page=64",
    "section": "2025–26 policy note Table 9",
    "checked": "2026-12-29",
    "summary": {
      "en": "State table: intellectual disability, autism, muscular dystrophy, leprosy, Parkinson’s, spinal cord injury and multiple sclerosis at 40% or more; severely affected category at 75% or more. Confirm actual category and certificate.",
      "ta": "மாநில அட்டவணை: அறிவுசார் குறைபாடு, ஆட்டிசம், தசைச்சிதைவு, தொழுநோய், பார்கின்சன், முதுகுத்தண்டு காயம், மல்டிபிள் ஸ்க்ளீரோசிஸ் 40% மேல் அல்லது சமம்; கடுமையான பிரிவு 75% மேல் அல்லது சமம். சான்று/வகை உறுதி.",
      "hi": "राज्य तालिका: बौद्धिक दिव्यांगता, ऑटिज्म, मस्कुलर डिस्ट्रॉफी, कुष्ठ, पार्किंसन, रीढ़ की चोट, मल्टीपल स्क्लेरोसिस ≥40%; गंभीर श्रेणी ≥75%। प्रमाण और श्रेणी जाँचें।"
    }
  },
  {
    "scheme": "tn-disability-maintenance",
    "id": "tn-disability-maintenance-conflict",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
    "section": "Erode rows 2–6 (updated 24 Dec 2026)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Erode uses more than 40% for intellectual disability, dystrophy, leprosy and autism, and more than 75% for severe locomotor disability/cerebral palsy; state policy uses inclusive thresholds. At exactly 40% or 75%, confirm with district rather than reject or promise.",
      "ta": "ஈரோடு பக்கம் அறிவுசார் குறைபாடு/தசைச்சிதைவு/தொழுநோய்/ஆட்டிசம் 40% விட அதிகம்; கடுமையான இயக்கக் குறைபாடு/மூளை முடக்குவாதம் 75% விட அதிகம். மாநில விதி சமத்தையும் சேர்க்கிறது. சரியாக 40/75% என்றால் மாவட்டத்தில் உறுதி.",
      "hi": "ईरोड पृष्ठ बौद्धिक दिव्यांगता/डिस्ट्रॉफी/कुष्ठ/ऑटिज्म >40%, गंभीर चलन दिव्यांगता/सेरेब्रल पाल्सी >75% लिखता है; राज्य में सीमा समावेशी है। ठीक 40/75% पर जिला पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-disability-maintenance",
    "id": "tn-disability-maintenance-overlap",
    "topics": [
      "eligibility"
    ],
    "url": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
    "section": "Erode rows 2–6",
    "checked": "2026-12-29",
    "summary": {
      "en": "District lists exclusion of revenue-department disability allowance for intellectual disability, dystrophy, leprosy and severe locomotor/CP categories. Autism row does not explicitly state it; ask officer about overlap, do not assume eligibility.",
      "ta": "அறிவுசார் குறைபாடு, தசைச்சிதைவு, தொழுநோய், கடுமையான இயக்க/CP பிரிவுக்கு வருவாய்த்துறை உதவி பெற்றிருக்கக் கூடாது என மாவட்டம் கூறுகிறது. ஆட்டிசம் வரிசையில் தெளிவில்லை; அலுவலரிடம் உறுதி.",
      "hi": "जिले में बौद्धिक, डिस्ट्रॉफी, कुष्ठ और गंभीर चलन/CP श्रेणी के लिए राजस्व दिव्यांग भत्ता नहीं होना चाहिए। ऑटिज्म पंक्ति स्पष्ट नहीं; अधिकारी से दोहरे लाभ की पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-disability-maintenance",
    "id": "tn-disability-maintenance-docs",
    "topics": [
      "documents"
    ],
    "url": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
    "section": "Erode category-specific checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "Intellectual disability: UDID, government doctor disability certificate, photo, Aadhaar, ration card, joint parent/person bank account. Other listed categories: disability ID, photo, Aadhaar, ration card and savings passbook.",
      "ta": "அறிவுசார் குறைபாடு: UDID, அரசு மருத்துவர் சான்று, படம், ஆதார், குடும்ப அட்டை, பெற்றோர்/மாற்றுத்திறனாளி இணை வங்கி கணக்கு. பிற பட்டியலிட்ட வகை: மாற்றுத்திறன் அட்டை, படம், ஆதார், குடும்ப அட்டை, சேமிப்பு கணக்குப் புத்தகம்.",
      "hi": "बौद्धिक दिव्यांगता: UDID, सरकारी चिकित्सक प्रमाण, फोटो, आधार, राशन कार्ड, अभिभावक/व्यक्ति संयुक्त बैंक खाता। अन्य सूचीबद्ध श्रेणियाँ: दिव्यांग ID, फोटो, आधार, राशन, बचत पासबुक।"
    }
  },
  {
    "scheme": "tn-disability-maintenance",
    "id": "tn-disability-maintenance-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://www.scd.tn.gov.in/pdf/wdap_e_pn_2025_26.pdf#page=63",
    "section": "2025–26 policy note §16.1",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use e-Sevai near your residence in the appropriate category. District Differently Abled Welfare Officer checks records and arranges eligible DBT. No current statewide closing date verified.",
      "ta": "அருகிலுள்ள இ-சேவை மையத்தில் பொருந்தும் பிரிவில் விண்ணப்பிக்கவும். மாவட்ட மாற்றுத்திறனாளிகள் நல அலுவலர் ஆவணங்களைப் பரிசீலித்து தகுதியான DBT ஏற்பாடு செய்கிறார். மாநில கடைசி தேதி உறுதி இல்லை.",
      "hi": "निवास के पास ई-सेवई में उचित श्रेणी चुनें; जिला दिव्यांग कल्याण अधिकारी प्रमाण जाँचकर पात्र DBT की व्यवस्था करें। राज्य की अंतिम तिथि सत्यापित नहीं।"
    }
  },
  {
    "scheme": "tn-high-support-caregiver",
    "id": "tn-high-support-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.scd.tn.gov.in/pdf/wdap_e_pn_2025_26.pdf#page=65",
    "section": "2025–26 policy note §16.2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Authorized assessment board must certify high support needs; assistance supports the person’s caregiver, not every person with a disability.",
      "ta": "அங்கீகரிக்கப்பட்ட மதிப்பீட்டுக் குழுவின் உயர் உதவித் தேவைச் சான்று அவசியம்; பராமரிப்பாளருக்கான உதவி, அனைவருக்கும் அல்ல.",
      "hi": "अधिकृत आकलन बोर्ड उच्च सहायता आवश्यकता प्रमाणित करे; सहायता देखभालकर्ता के लिए, सभी दिव्यांग व्यक्तियों हेतु नहीं।"
    }
  },
  {
    "scheme": "tn-high-support-caregiver",
    "id": "tn-high-support-amount",
    "topics": [
      "benefit"
    ],
    "url": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
    "section": "Erode row 7",
    "checked": "2026-12-29",
    "summary": {
      "en": "₹1,000 monthly assistance. District specifies severe disability, medical team recommendation for one helper and existing ₹2,000 disability maintenance allowance.",
      "ta": "மாதம் ₹1,000. கடுமையான மாற்றுத்திறன், ஒரு உதவியாளர் மருத்துவக் குழு பரிந்துரை, ஏற்கெனவே ₹2,000 பராமரிப்பு உதவி வேண்டும் என ஈரோடு கூறுகிறது.",
      "hi": "₹1,000 मासिक। ईरोड में गंभीर दिव्यांगता, एक सहायक हेतु चिकित्सा टीम की अनुशंसा और मौजूदा ₹2,000 रखरखाव भत्ता निर्दिष्ट है।"
    }
  },
  {
    "scheme": "tn-high-support-caregiver",
    "id": "tn-high-support-docs",
    "topics": [
      "documents"
    ],
    "url": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
    "section": "Erode row 7",
    "checked": "2026-12-29",
    "summary": {
      "en": "Disability ID, photo, Aadhaar, ration card, savings passbook. Confirm assessment recommendation and existing maintenance receipt with district; not a generic income certificate list.",
      "ta": "மாற்றுத்திறன் அட்டை, படம், ஆதார், குடும்ப அட்டை, சேமிப்பு வங்கி புத்தகம். மதிப்பீடு பரிந்துரை, பராமரிப்பு பெறும் ஆதாரத்தை மாவட்டத்தில் உறுதி.",
      "hi": "दिव्यांग ID, फोटो, आधार, राशन कार्ड, बचत पासबुक। आकलन अनुशंसा एवं मौजूदा भत्ता प्रमाण जिला कार्यालय में जाँचें।"
    }
  },
  {
    "scheme": "tn-high-support-caregiver",
    "id": "tn-high-support-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
    "section": "Erode row 7",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply offline through District Differently Abled Welfare Office. Erode lists no online application here; confirm your district’s route. No closing date verified.",
      "ta": "மாவட்ட மாற்றுத்திறனாளிகள் நல அலுவலகத்தில் நேரில் விண்ணப்பிக்கவும். ஈரோடு இணைய வழி குறிப்பிடவில்லை; உங்கள் மாவட்ட வழி உறுதி. கடைசி தேதி உறுதி இல்லை.",
      "hi": "जिला दिव्यांग कल्याण कार्यालय में ऑफलाइन आवेदन। ईरोड यहाँ ऑनलाइन मार्ग नहीं बताता; अपने जिले में पुष्टि करें। अंतिम तिथि अपुष्ट।"
    }
  },
  {
    "scheme": "tn-air-bed-support",
    "id": "tn-air-bed-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
    "section": "Erode row 38",
    "checked": "2026-12-29",
    "summary": {
      "en": "For a bedridden person with spinal cord injury, valid UDID and registration in Tamil Nadu Differently Abled Welfare Board are required. Not a general bed subsidy.",
      "ta": "படுத்த படுக்கையான முதுகுத்தண்டு காயமுற்றவர்; செல்லுபடியான UDID மற்றும் மாற்றுத்திறனாளிகள் நல வாரியப் பதிவு தேவை. பொதுவான படுக்கை மானியம் அல்ல.",
      "hi": "बिस्तर पर निर्भर रीढ़ की चोट वाला व्यक्ति, वैध UDID तथा तमिलनाडु दिव्यांग कल्याण बोर्ड पंजीकरण जरूरी। सामान्य बिस्तर सहायता नहीं।"
    }
  },
  {
    "scheme": "tn-air-bed-support",
    "id": "tn-air-bed-amount",
    "topics": [
      "benefit"
    ],
    "url": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
    "section": "Erode row 38",
    "checked": "2026-12-29",
    "summary": {
      "en": "₹6,000 financial support toward an air/Alpha bed mattress purchase; not a recurring monthly allowance.",
      "ta": "ஏர்/ஆல்பா படுக்கை மெத்தை வாங்க ₹6,000 உதவி; மாதாந்திர உதவி அல்ல.",
      "hi": "एयर/अल्फा गद्दा खरीदने के लिए ₹6,000; मासिक भत्ता नहीं।"
    }
  },
  {
    "scheme": "tn-air-bed-support",
    "id": "tn-air-bed-docs",
    "topics": [
      "documents"
    ],
    "url": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
    "section": "Erode row 38",
    "checked": "2026-12-29",
    "summary": {
      "en": "Copies of national disability ID/UDID, disability welfare board membership ID, ration card and Aadhaar. District may confirm medical eligibility; keep IDs off JanMitra.",
      "ta": "தேசிய மாற்றுத்திறன் அட்டை/UDID, நல வாரிய உறுப்பினர் அட்டை, குடும்ப அட்டை, ஆதார் நகல்கள். மாவட்டம் மருத்துவத் தகுதி உறுதி செய்யும்; JanMitraவில் எண்கள் வேண்டாம்.",
      "hi": "राष्ट्रीय दिव्यांग ID/UDID, कल्याण बोर्ड सदस्यता ID, राशन कार्ड और आधार की प्रतियाँ। जिला चिकित्सा पात्रता जाँचे; JanMitra पर ID न दें।"
    }
  },
  {
    "scheme": "tn-air-bed-support",
    "id": "tn-air-bed-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
    "section": "Erode row 38",
    "checked": "2026-12-29",
    "summary": {
      "en": "Obtain and submit prescribed form at district welfare office; Erode office 0424-2258986. No current state-wide deadline verified.",
      "ta": "மாவட்ட நல அலுவலகத்தில் படிவம் பெற்று சமர்ப்பிக்கவும்; ஈரோடு 0424-2258986. மாநில கடைசி தேதி உறுதி இல்லை.",
      "hi": "जिला कल्याण कार्यालय से फॉर्म लेकर जमा करें; ईरोड 0424-2258986। राज्य अंतिम तिथि सत्यापित नहीं।"
    }
  },
  {
    "scheme": "tn-disability-student-scholarship",
    "id": "tn-disability-student-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://cdn.s3waas.gov.in/s3a96b65a721e561e1e3de768ac819ffbb/uploads/2026/08/17863437172512.pdf",
    "section": "Cuddalore 7 Aug 2026 notice",
    "checked": "2026-12-29",
    "summary": {
      "en": "Students with certified disabilities studying from class 1 through PG and vocational courses; for students above class 9 the notice requires passing the preceding annual exam. District confirms course and certification.",
      "ta": "சான்றளிக்கப்பட்ட மாற்றுத்திறனுடன் 1 முதல் PG மற்றும் தொழிற்கல்வி மாணவர்கள்; 9ஆம் வகுப்புக்கு மேல் முந்தைய ஆண்டு இறுதித் தேர்வில் தேர்ச்சி வேண்டும் என அறிவிப்பு. படிப்பு/சான்று மாவட்டத்தில் உறுதி.",
      "hi": "प्रमाणित दिव्यांगता के साथ कक्षा 1 से PG व व्यावसायिक छात्र; कक्षा 9 से ऊपर पिछले वार्षिक परीक्षा में उत्तीर्ण होने की सूचना। जिला पाठ्यक्रम/प्रमाण जाँचे।"
    }
  },
  {
    "scheme": "tn-disability-student-scholarship",
    "id": "tn-disability-student-amount",
    "topics": [
      "benefit"
    ],
    "url": "https://cdn.s3waas.gov.in/s3a96b65a721e561e1e3de768ac819ffbb/uploads/2026/08/17863437172512.pdf",
    "section": "Cuddalore 2026–27 rates",
    "checked": "2026-12-29",
    "summary": {
      "en": "Annual rates: classes 1–5 ₹2,000; 6–8 ₹6,000; 9–12, ITI, diploma ₹8,000; UG ₹12,000; PG ₹14,000. Do not assume a different diploma/professional tier.",
      "ta": "ஆண்டுக்கு 1–5 ₹2,000; 6–8 ₹6,000; 9–12/ITI/டிப்ளமா ₹8,000; UG ₹12,000; PG ₹14,000. பிற தொழில்முறை வகையை ஊகிக்க வேண்டாம்.",
      "hi": "वार्षिक कक्षा 1–5 ₹2,000; 6–8 ₹6,000; 9–12/ITI/डिप्लोमा ₹8,000; UG ₹12,000; PG ₹14,000। अन्य व्यावसायिक श्रेणी न मानें।"
    }
  },
  {
    "scheme": "tn-disability-student-scholarship",
    "id": "tn-disability-student-docs",
    "topics": [
      "documents"
    ],
    "url": "https://cdn.s3waas.gov.in/s3a96b65a721e561e1e3de768ac819ffbb/uploads/2026/08/17863437172512.pdf",
    "section": "Cuddalore scholarship checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "National disability ID all pages with medical certificate, family card, current 2026–27 bonafide, bank passbook, Aadhaar and UDID; above class 9 previous annual pass marksheet.",
      "ta": "தேசிய மாற்றுத்திறன் அட்டை அனைத்து பக்கங்கள்/மருத்துவச் சான்று, குடும்ப அட்டை, 2026–27 பயிலும் சான்று, வங்கி புத்தகம், ஆதார், UDID; 9ஆம் வகுப்புக்கு மேல் முந்தைய ஆண்டு தேர்ச்சி மதிப்பெண்.",
      "hi": "दिव्यांग राष्ट्रीय ID सभी पृष्ठ व चिकित्सा प्रमाण, परिवार कार्ड, 2026–27 बोनाफाइड, बैंक पासबुक, आधार, UDID; कक्षा 9 से ऊपर पिछली वार्षिक परीक्षा उत्तीर्ण अंकपत्र।"
    }
  },
  {
    "scheme": "tn-disability-student-scholarship",
    "id": "tn-disability-student-deadline",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://cdn.s3waas.gov.in/s3a96b65a721e561e1e3de768ac819ffbb/uploads/2026/08/17863437172512.pdf",
    "section": "Cuddalore notice application",
    "checked": "2026-12-29",
    "summary": {
      "en": "Cuddalore students are asked to apply through e-Sevai centre or official online portal by 31 Jan 2027. This date is for Cuddalore scholarship, not a verified statewide deadline.",
      "ta": "கடலூரில் கல்வி உதவிக்கு இ-சேவை மையம்/அரசு தளத்தில் 31 ஜனவரி 2027க்குள் விண்ணப்பம். இது கடலூர் கல்வி உதவிக்கான தேதி; மாநிலம் முழுவதற்கும் உறுதி இல்லை.",
      "hi": "कुड्डालोर छात्रों को ई-सेवई केंद्र/सरकारी पोर्टल पर 31 जनवरी 2027 तक आवेदन। यह कुड्डालोर छात्रवृत्ति की तारीख, राज्यव्यापी पुष्टि नहीं।"
    }
  },
  {
    "scheme": "tn-disability-student-scholarship",
    "id": "tn-disability-student-contact",
    "topics": [
      "apply"
    ],
    "url": "https://cuddalore.nic.in/notice/students-with-disabilities-in-cuddalore-district-can-apply-for-educational-scholarships/",
    "section": "Cuddalore notice",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ask local district welfare office for your current cycle and requirements. Cuddalore contact room 112, collectorate, phone 04142 284415. Do not submit Aadhaar here.",
      "ta": "உங்கள் மாவட்ட நல அலுவலகத்தில் நடப்பு காலம்/விதியை உறுதி. கடலூர் அறை112 மாவட்ட ஆட்சியரகம், 04142 284415. இங்கு ஆதார் வேண்டாம்.",
      "hi": "अपने जिले के कल्याण कार्यालय से अवधि व नियम जाँचें। कुड्डालोर कक्ष112 कलेक्टरेट, 04142 284415। यहाँ आधार न दें।"
    }
  },
  {
    "scheme": "tn-visual-reader-allowance",
    "id": "tn-visual-reader-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.scd.tn.gov.in/pdf/schemes/pdf/READERS%20ALLOWANCE%20TO%20VISUALLY%20IMPAIRED%20PERSONS.pdf#page=1",
    "section": "Commissionerate scheme 11",
    "checked": "2026-12-29",
    "summary": {
      "en": "Visually impaired student from class 9 in a bona fide institution; must produce a certificate from the reader who reads lessons.",
      "ta": "9ஆம் வகுப்பு முதல் அங்கீகரிக்கப்பட்ட நிறுவனத்தில் பார்வை மாற்றுத்திறனாளி மாணவர்; பாடம் வாசிக்கும் வாசிப்பாளர் சான்று தேவை.",
      "hi": "कक्षा 9 से मान्य संस्थान में दृष्टिबाधित छात्र; पाठ पढ़ने वाले रीडर का प्रमाण जरूरी।"
    }
  },
  {
    "scheme": "tn-visual-reader-allowance",
    "id": "tn-visual-reader-amount",
    "topics": [
      "benefit"
    ],
    "url": "https://cdn.s3waas.gov.in/s3a96b65a721e561e1e3de768ac819ffbb/uploads/2026/08/17863437172512.pdf",
    "section": "Cuddalore 2026–27 reader rates",
    "checked": "2026-12-29",
    "summary": {
      "en": "Class 9–12, ITI and diploma ₹3,000 annually; UG ₹5,000; PG ₹6,000. Separate from educational scholarship.",
      "ta": "9–12/ITI/டிப்ளமா ஆண்டுக்கு ₹3,000; UG ₹5,000; PG ₹6,000. கல்வி உதவித்தொகையிலிருந்து தனி திட்டம்.",
      "hi": "कक्षा 9–12/ITI/डिप्लोमा ₹3,000 वार्षिक; UG ₹5,000; PG ₹6,000। शिक्षा छात्रवृत्ति से अलग।"
    }
  },
  {
    "scheme": "tn-visual-reader-allowance",
    "id": "tn-visual-reader-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.scd.tn.gov.in/pdf/schemes/pdf/READERS%20ALLOWANCE%20TO%20VISUALLY%20IMPAIRED%20PERSONS.pdf#page=1",
    "section": "Commissionerate scheme 11",
    "checked": "2026-12-29",
    "summary": {
      "en": "Reader certificate, head of institution certificate, national disability ID and marks from previous qualifying exam. Confirm any additional district form requirements.",
      "ta": "வாசிப்பாளர் சான்று, கல்வி நிறுவனத் தலைவர் சான்று, தேசிய மாற்றுத்திறன் அட்டை, முந்தைய தகுதித் தேர்வு மதிப்பெண். மாவட்ட கூடுதல் விதி உறுதி.",
      "hi": "रीडर प्रमाण, संस्थान प्रमुख प्रमाण, राष्ट्रीय दिव्यांग ID, पिछली अर्हता परीक्षा अंक। जिला फॉर्म की अन्य जरूरतें जाँचें।"
    }
  },
  {
    "scheme": "tn-visual-reader-allowance",
    "id": "tn-visual-reader-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://cdn.s3waas.gov.in/s3a96b65a721e561e1e3de768ac819ffbb/uploads/2026/08/17863437172512.pdf",
    "section": "Cuddalore reader application route",
    "checked": "2026-12-29",
    "summary": {
      "en": "Reader allowance requires separate prescribed form submitted in person to Cuddalore District Differently Abled Welfare Office. Jan 31 sentence applies to online education scholarship; verify reader form deadline separately.",
      "ta": "வாசிப்பாளர் உதவிக்கு தனிப் படிவம் கடலூர் மாவட்ட மாற்றுத்திறனாளிகள் நல அலுவலகத்தில் நேரில். ஜனவரி31 ஆன்லைன் கல்வி உதவிக்கான வரி; வாசிப்பாளர் கடைசி தேதியை தனியாக உறுதி.",
      "hi": "रीडर भत्ते का अलग फॉर्म कुड्डालोर जिला दिव्यांग कल्याण कार्यालय में सीधे दें। 31 जनवरी वाक्य ऑनलाइन शिक्षा छात्रवृत्ति के लिए; रीडर की तारीख अलग से जाँचें।"
    }
  },
  {
    "scheme": "tn-uzhavar-incapacity",
    "id": "uzh-incap-membership",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://cra.tn.gov.in/CM_UPT_t.php",
    "section": "CRA membership and benefits",
    "checked": "2026-12-29",
    "summary": {
      "en": "Registered main member aged 18–65, agricultural or allied worker, or qualifying cultivating tenant/small farmer: up to 2.5 acres wet or 5 acres dry, direct cultivation. Medical condition must prevent work temporarily.",
      "ta": "18–65 வயது பதிவு முதன்மை விவசாய/சார்ந்த தொழிலாளர் அல்லது நேரடியாக பயிரிடும் குத்தகை/சிறு விவசாயி: நன்செய் 2.5 அல்லது புன்செய் 5 ஏக்கர் வரை. மருத்துவக் காரணமாக தற்காலிக வேலை இயலாமை.",
      "hi": "18–65 पंजीकृत मुख्य कृषि/संबद्ध श्रमिक या पात्र स्वयं खेती करने वाला किरायेदार/छोटा किसान: अधिकतम 2.5 एकड़ सिंचित या 5 सूखी; चिकित्सा कारण से अस्थायी काम अक्षमता।"
    }
  },
  {
    "scheme": "tn-uzhavar-incapacity",
    "id": "uzh-incap-amount",
    "topics": [
      "benefit"
    ],
    "url": "https://cra.tn.gov.in/CM_UPT_t.php",
    "section": "CRA temporary incapacity row",
    "checked": "2026-12-29",
    "summary": {
      "en": "₹1,000 monthly during certified incapacity. This is not the ₹1,200 old age pension or a permanent guaranteed payment.",
      "ta": "சான்றளித்த இயலாமை காலத்தில் மாதம் ₹1,000. ₹1,200 முதியோர் ஓய்வூதியம் அல்லது நிரந்தர உறுதி அல்ல.",
      "hi": "प्रमाणित अक्षमता अवधि में ₹1,000 मासिक। ₹1,200 वृद्धावस्था पेंशन या स्थायी भुगतान नहीं।"
    }
  },
  {
    "scheme": "tn-uzhavar-incapacity",
    "id": "uzh-incap-health",
    "topics": [
      "eligibility"
    ],
    "url": "https://cra.tn.gov.in/CM_UPT_t.php",
    "section": "CRA current listed illnesses",
    "checked": "2026-12-29",
    "summary": {
      "en": "Covered categories include TB, cancer, HIV/AIDS, dialysis, limb fracture/joint dislocation, neurological or spinal cord conditions, heart disease, vision loss, liver/kidney disease, mental illness, sickle cell anaemia, thalassemia and haemophilia. Doctor confirms applicability.",
      "ta": "காசநோய், புற்றுநோய், HIV/AIDS, டயாலிசிஸ், கை/கால் முறிவு/மூட்டு விலகல், நரம்பு/முதுகுத்தண்டு நோய், இதயம், பார்வை இழப்பு, கல்லீரல்/சிறுநீரக நோய், மனநிலை பாதிப்பு, சிக்கில் செல், தலசீமியா, ஹீமோபிலியா. மருத்துவர் பொருந்துதலை உறுதி.",
      "hi": "टीबी, कैंसर, HIV/AIDS, डायलिसिस, अंग फ्रैक्चर/जोड़ खिसकना, तंत्रिका/रीढ़ रोग, हृदय, दृष्टि हानि, यकृत/गुर्दा, मानसिक रोग, सिकल सेल, थैलेसीमिया, हीमोफीलिया। डॉक्टर पात्रता जाँचे।"
    }
  },
  {
    "scheme": "tn-uzhavar-incapacity",
    "id": "uzh-incap-docs",
    "topics": [
      "documents"
    ],
    "url": "https://landreforms.tn.gov.in/DATA/Exe_Instruction.pdf#page=3",
    "section": "Executive instructions §2 and §3",
    "checked": "2026-12-29",
    "summary": {
      "en": "Government Medical Officer prescribed certificate and copy of CMUPT token/identity card. Private-treatment records may support the government doctor’s assessment; private certificate alone is not accepted under these instructions.",
      "ta": "அரசு மருத்துவ அலுவலரின் உரிய சான்று, CMUPT டோக்கன்/அட்டை நகல். தனியார் சிகிச்சை பதிவுகள் அரசு மருத்துவர் மதிப்பீட்டிற்கு உதவும்; தனியார் சான்று மட்டும் போதாது.",
      "hi": "सरकारी चिकित्सा अधिकारी का निर्धारित प्रमाण तथा CMUPT टोकन/ID की प्रति। निजी उपचार रिकॉर्ड सहायक हैं; निजी डॉक्टर का प्रमाण अकेले स्वीकार नहीं।"
    }
  },
  {
    "scheme": "tn-uzhavar-incapacity",
    "id": "uzh-incap-apply",
    "topics": [
      "apply"
    ],
    "url": "https://landreforms.tn.gov.in/DATA/Exe_Instruction.pdf#page=4",
    "section": "Executive instructions §3–4",
    "checked": "2026-12-29",
    "summary": {
      "en": "Submit the certified claim through VAO/Revenue Inspector or directly to Special Tahsildar (Social Security Scheme) in taluk. Tahsildar sanctions for the period certified by government doctor; avoid the back-office login.",
      "ta": "VAO/வருவாய் ஆய்வாளர் அல்லது வட்ட அலுவலக சமூகப் பாதுகாப்பு சிறப்பு வட்டாட்சியரிடம் சான்றுடன் மனு. அரசு மருத்துவர் கூறிய காலத்திற்கு வட்டாட்சியர் ஒப்புதல்; உள் தளத்தை பயன்படுத்த வேண்டாம்.",
      "hi": "VAO/राजस्व निरीक्षक या तालुक के विशेष तहसीलदार (सामाजिक सुरक्षा) को प्रमाण सहित दावा दें। सरकारी डॉक्टर की प्रमाणित अवधि हेतु मंजूरी; बैक-ऑफिस लॉगिन नहीं।"
    }
  },
  {
    "scheme": "tn-uzhavar-incapacity",
    "id": "uzh-incap-review",
    "topics": [
      "status"
    ],
    "url": "https://landreforms.tn.gov.in/DATA/Exe_Instruction.pdf#page=5",
    "section": "Executive instructions §5–6",
    "checked": "2026-12-29",
    "summary": {
      "en": "Medical Officer reviews ongoing cases at three-month intervals; payment can cease on recovery, noncompliance or death. Continued incapacity may require renewed certification. No generic deadline or automatic renewal promised.",
      "ta": "அரசு மருத்துவர் மூன்று மாத இடைவெளியில் பரிசீலிப்பார்; குணமடைதல்/மருத்துவ விதி பின்பற்றாமை/இறப்பில் உதவி நிறுத்தப்படலாம். தொடர்ந்த இயலாமைக்கு புதுச் சான்று தேவைப்படலாம்.",
      "hi": "सरकारी डॉक्टर हर तीन माह समीक्षा करे; सुधार, उपचार अनुपालन न होना या मृत्यु पर भुगतान रुक सकता है। जारी अक्षमता में नया प्रमाण लग सकता है।"
    }
  },
  {
    "scheme": "tn-uzhavar-dependent-education",
    "id": "uzh-edu-dependent",
    "topics": [
      "eligibility"
    ],
    "url": "https://cra.tn.gov.in/CM_UPT_t.php",
    "section": "CRA membership and dependent benefits",
    "checked": "2026-12-29",
    "summary": {
      "en": "Non-earning registered dependent of eligible main member; their education support is not available from occupation alone. Confirm family relationship and dependent registration with VAO.",
      "ta": "தகுதியான முதன்மை உறுப்பினரை சார்ந்த வருமானமில்லா பதிவு சார்பாளர்; தொழில் மட்டும் தகுதி அல்ல. உறவு/பதிவை VAOவிடம் உறுதி.",
      "hi": "पात्र मुख्य सदस्य का आय न कमाने वाला पंजीकृत आश्रित; केवल पेशा पर्याप्त नहीं। संबंध व आश्रित पंजीकरण VAO से जाँचें।"
    }
  },
  {
    "scheme": "tn-uzhavar-dependent-education",
    "id": "uzh-edu-amount",
    "topics": [
      "benefit"
    ],
    "url": "https://cra.tn.gov.in/CM_UPT_t.php",
    "section": "CRA dependent assistance row",
    "checked": "2026-12-29",
    "summary": {
      "en": "Annual ₹1,250–₹6,750 for eligible ITI/polytechnic through postgraduate professional courses; exact rate depends on course and other category. Confirm with taluk, not a flat ₹6,750 for everyone.",
      "ta": "ITI/பாலிடெக்னிக் முதல் முதுகலை தொழில்முறை வரை ஆண்டுக்கு ₹1,250–₹6,750; சரியான தொகை படிப்பு/வகை சார்ந்தது. வட்ட அலுவலகத்தில் உறுதி; அனைவருக்கும் ₹6,750 அல்ல.",
      "hi": "ITI/पॉलिटेक्निक से PG व्यावसायिक तक ₹1,250–₹6,750 वार्षिक; दर पाठ्यक्रम/श्रेणी पर निर्भर। सभी को ₹6,750 नहीं; तालुक से जाँचें।"
    }
  },
  {
    "scheme": "tn-uzhavar-dependent-education",
    "id": "uzh-edu-deadline",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://www.landreforms.tn.gov.in/GOs/GO_333.pdf#page=3",
    "section": "GO Ms 255 05 Aug 2014 table I",
    "checked": "2026-12-29",
    "summary": {
      "en": "File education claim within six months of commencement of the academic year under this GO. The start date varies by institution; confirm whether a later order applies.",
      "ta": "இந்த அரசாணைப்படி கல்வியாண்டு தொடங்கிய 6 மாதத்திற்குள் மனு. தொடக்க தேதி நிறுவனம் சார்ந்தது; பிந்தைய ஆணை உள்ளதா உறுதி.",
      "hi": "इस GO के अनुसार शैक्षणिक वर्ष शुरू होने के छह माह में दावा। आरंभ संस्थान पर निर्भर; नया आदेश लागू है या नहीं जाँचें।"
    }
  },
  {
    "scheme": "tn-uzhavar-dependent-education",
    "id": "uzh-edu-late",
    "topics": [
      "status"
    ],
    "url": "https://www.landreforms.tn.gov.in/GOs/GO_333.pdf#page=3",
    "section": "GO Ms 255 table II",
    "checked": "2026-12-29",
    "summary": {
      "en": "Reasoned late claims: RDO up to 3 months late, DRO over 3 to 6 months, Collector over 6 months to one year after regular time limit. Approval is discretionary, not an extension for everyone.",
      "ta": "நியாயமான தாமதத்தில் இயல்பு காலம் கடந்தபின் RDO 3 மாதம் வரை, DRO 3–6 மாதம், ஆட்சியர் 6 மாதம்–1 ஆண்டு; அனைவருக்கும் நீட்டிப்பு அல்ல.",
      "hi": "कारण सहित विलंबित दावा: सामान्य सीमा के बाद RDO 3 माह तक, DRO 3–6 माह, कलेक्टर 6 माह–1 वर्ष। स्वतः विस्तार नहीं।"
    }
  },
  {
    "scheme": "tn-uzhavar-dependent-education",
    "id": "uzh-edu-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
    "section": "e-Sevai service row 87 CMUPT (general)",
    "checked": "2026-12-29",
    "summary": {
      "en": "CMUPT general e-Sevai checklist lists member card, photo, Aadhaar/consent, ration or address proof, self-declaration, bank passbook, identity proof. Education-specific full list not published here: confirm course, dependent and hostel proof locally.",
      "ta": "CMUPT பொது இ-சேவை பட்டியல்: உறுப்பினர் அட்டை, படம், ஆதார்/ஒப்புதல், குடும்ப அட்டை/முகவரி, உறுதிமொழி, வங்கி புத்தகம், அடையாளம். கல்விக்கான முழுப் பட்டியல் இல்லை; படிப்பு, சார்பாளர்/விடுதி ஆதாரம் உறுதி.",
      "hi": "CMUPT सामान्य ई-सेवई: सदस्य कार्ड, फोटो, आधार/सहमति, राशन/पता, घोषणा, बैंक पासबुक, पहचान। शिक्षा की पूर्ण सूची यहाँ नहीं; पाठ्यक्रम, आश्रित/छात्रावास प्रमाण जाँचें।"
    }
  },
  {
    "scheme": "tn-uzhavar-dependent-education",
    "id": "uzh-edu-apply",
    "topics": [
      "apply"
    ],
    "url": "https://www.landreforms.tn.gov.in/GOs/GO_333.pdf#page=3",
    "section": "GO Ms 255 table I and II",
    "checked": "2026-12-29",
    "summary": {
      "en": "Submit education claim to VAO/RI/taluk; ask for the currently prescribed form, rate category and documents. The CMUPT back-office login is not a citizen application route.",
      "ta": "VAO/RI/வட்ட அலுவலகத்தில் கல்வி மனு; நடப்பு படிவம், தொகைப் பிரிவு, ஆவணங்களை உறுதி. CMUPT உள் நுழைவு குடிமக்கள் விண்ணப்பம் அல்ல.",
      "hi": "VAO/RI/तालुक में शिक्षा दावा; वर्तमान फॉर्म, दर श्रेणी और दस्तावेज जाँचें। CMUPT बैक-ऑफिस नागरिक आवेदन नहीं।"
    }
  },
  {
    "scheme": "tn-adw-funeral",
    "id": "adw-funeral-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/funeral-rites-assistance",
    "section": "Directorate eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Adi Dravidar, Tribal or converted Christian Adi Dravidar family facing bereavement; annual family income ₹72,000 or less, both rural and urban.",
      "ta": "ஆதிதிராவிடர்/பழங்குடியினர்/மதம் மாறிய கிறித்துவ ஆதிதிராவிடர் குடும்பத் துக்கம்; கிராமம்/நகரம் ஆண்டு குடும்ப வருமானம் ₹72,000 வரை.",
      "hi": "आदि द्रविड़, जनजातीय या धर्मांतरित ईसाई आदि द्रविड़ परिवार में मृत्यु; ग्रामीण/शहरी वार्षिक परिवार आय ₹72,000 तक।"
    }
  },
  {
    "scheme": "tn-adw-funeral",
    "id": "adw-funeral-amount",
    "topics": [
      "benefit"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/eng-policy-note.pdf#page=39",
    "section": "2026–27 policy note §6.5",
    "checked": "2026-12-29",
    "summary": {
      "en": "₹5,000 assistance toward funeral expenses confirmed in 2026–27 policy note; not a monthly grant.",
      "ta": "2026–27 கொள்கைக் குறிப்பில் ஈமச்சடங்கிற்கு ₹5,000; மாதாந்திர உதவி அல்ல.",
      "hi": "2026–27 नीति में अंतिम संस्कार हेतु ₹5,000; मासिक सहायता नहीं।"
    }
  },
  {
    "scheme": "tn-adw-funeral",
    "id": "adw-funeral-go105-2020",
    "topics": [
      "benefit",
      "income",
      "eligibility",
      "status"
    ],
    "preferredTopics": [
      "income"
    ],
    "url": "https://tnadw.tn.gov.in/uploads/downloads/doc_1794837864_6afb0d681d6ab.pdf#page=2",
    "section": "G.O. (Ms.) No.105, 19 October 2020, paragraphs 3–7, page 2",
    "checked": "2026-12-30",
    "summary": {
      "en": "The 2020 Government Order increased funeral aid from ₹2,500 to ₹5,000, and the deceased family’s annual income ceiling from ₹40,000 rural/₹60,000 urban to ₹72,000 for both. The current Directorate and 2026–27 policy note corroborate the newer amounts. Older district amounts are historical; local official verification remains necessary.",
      "ta": "19.10.2020 அரசாணை 105 ஈமச்சடங்கு உதவியை ₹2,500 இலிருந்து ₹5,000 ஆகவும் இறந்தவரின் குடும்ப ஆண்டு வருமான வரம்பை கிராமம் ₹40,000/நகரம் ₹60,000 இலிருந்து இரண்டுக்கும் ₹72,000 ஆகவும் உயர்த்தியது. தற்போதைய இயக்குநரகம் மற்றும் 2026–27 கொள்கைக் குறிப்பு இதை உறுதிப்படுத்துகின்றன. பழைய மாவட்டத் தொகை வரலாற்றுத் தகவல்; உள்ளூர் சரிபார்ப்பு தேவை.",
      "hi": "2020 के शासनादेश ने अंतिम संस्कार सहायता ₹2,500 से ₹5,000 और मृतक के परिवार की वार्षिक आय सीमा ग्रामीण ₹40,000/शहरी ₹60,000 से दोनों के लिए ₹72,000 की। वर्तमान निदेशालय व 2026–27 नीति नई राशि की पुष्टि करते हैं। पुरानी जिला राशि ऐतिहासिक है; स्थानीय आधिकारिक जाँच जरूरी है।"
    }
  },
  {
    "scheme": "tn-adw-funeral",
    "id": "adw-funeral-conflict",
    "topics": [
      "status"
    ],
    "url": "https://pudukkottai.nic.in/adi-dravidar-and-tribal-welfare/",
    "section": "District older scheme listing",
    "checked": "2026-12-29",
    "summary": {
      "en": "Some district pages still show ₹2,500 and lower rural/urban ceilings. Current Directorate and 2026–27 policy note specify ₹5,000; verify current district process and avoid assuming old rates.",
      "ta": "சில மாவட்டப் பக்கங்களில் ₹2,500, குறைந்த கிராம/நகர வரம்பு. நடப்பு துறை/2026–27 கொள்கை ₹5,000; மாவட்டச் செயல்முறை உறுதி.",
      "hi": "कुछ जिला पृष्ठ ₹2,500 व कम ग्रामीण/शहरी सीमा बताते हैं। वर्तमान निदेशालय व 2026–27 नीति ₹5,000; जिला प्रक्रिया पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-adw-funeral",
    "id": "adw-funeral-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/funeral-rites-assistance",
    "section": "Directorate Documents needed section; local form and timing must be checked",
    "checked": "2026-12-31",
    "summary": {
      "en": "The official Directorate checklist names the deceased’s death certificate, qualifying family community and income certificates, and the applicant’s Aadhaar and bank passbook. Confirm current local originals/copies, form and deadline with the relevant office. Providing these records does not guarantee sanction.",
      "ta": "அதிகாரப்பூர்வ இயக்குநரகப் பட்டியலில் இறந்தவரின் இறப்புச் சான்று, தகுதியான குடும்பத்தின் சமூக மற்றும் வருமானச் சான்றுகள், விண்ணப்பதாரரின் ஆதார் மற்றும் வங்கிப் புத்தகம் இடம்பெறுகின்றன. நடப்பு அசல்/நகல், படிவம் மற்றும் காலக்கெடுவை உள்ளூர் அலுவலகத்தில் உறுதி செய்யவும். ஆவணங்கள் அளிப்பது அனுமதியை உறுதி செய்யாது.",
      "hi": "निदेशालय की आधिकारिक सूची में मृतक का मृत्यु प्रमाण, पात्र परिवार के समुदाय और आय प्रमाण, आवेदक का आधार और बैंक पासबुक हैं। स्थानीय कार्यालय में वर्तमान मूल/प्रति, फॉर्म व समयसीमा की पुष्टि करें। दस्तावेज देना स्वीकृति की गारंटी नहीं है।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-adw-funeral",
    "id": "adw-funeral-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/funeral-rites-assistance",
    "section": "How to apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "Contact BDO/Panchayat Union, town panchayat Executive Officer, municipality/corporation Commissioner or district ADW officer according to location. No verified uniform deadline.",
      "ta": "இடத்திற்கேற்ப BDO/ஊராட்சி ஒன்றியம், பேரூராட்சி செயல் அலுவலர், நகராட்சி/மாநகராட்சி ஆணையர் அல்லது மாவட்ட ADW அலுவலர். பொதுக் கடைசி தேதி உறுதி இல்லை.",
      "hi": "स्थान के अनुसार BDO/पंचायत संघ, टाउन पंचायत अधिकारी, नगर/निगम आयुक्त या जिला ADW अधिकारी। समान अंतिम तिथि सत्यापित नहीं।"
    }
  },
  {
    "scheme": "tn-adw-occupational-tools",
    "id": "adw-tools-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/sewing-machines-ironing-boxes",
    "section": "Directorate eligibility and annual family income",
    "checked": "2026-12-30",
    "summary": {
      "en": "The Directorate describes livelihood tools for eligible Adi Dravidar, ST and converted Christian AD households below the poverty line. Tamil text specifies annual family income up to ₹1 lakh; verify the applicable current Government Order with the district.",
      "ta": "வறுமைக் கோட்டிற்குக் கீழ் வாழும் ஆதிதிராவிடர், பழங்குடியினர், கிறித்துவ ஆதிதிராவிடர் குடும்பங்களுக்கான வாழ்வாதாரக் கருவிகள். குடும்ப ஆண்டு வருமானம் ₹1 லட்சம் வரை என இயக்குநரகம் குறிப்பிடுகிறது; தற்போதைய அரசாணையை மாவட்ட அலுவலகத்தில் உறுதி செய்யவும்.",
      "hi": "गरीबी रेखा के नीचे आदि द्रविड़, अनुसूचित जनजाति और ईसाई धर्म अपनाने वाले आदि द्रविड़ परिवारों के लिए आजीविका उपकरण। राज्य निदेशालय वार्षिक पारिवारिक आय ₹1 लाख तक बताता है; वर्तमान सरकारी आदेश की जिला कार्यालय से पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-adw-occupational-tools",
    "id": "adw-tools-sewing",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/sewing-machines-ironing-boxes",
    "section": "Sewing machine component",
    "checked": "2026-12-29",
    "summary": {
      "en": "Sewing machine age 25–45, sewing training certificate compulsory; widow, person with disability or deserted woman given priority. Priority is not exclusive eligibility.",
      "ta": "தையல் இயந்திரம் வயது 25–45, பயிற்சிச் சான்று கட்டாயம்; விதவை/மாற்றுத்திறனாளி/கைவிடப்பட்ட பெண் முன்னுரிமை; முன்னுரிமை மட்டுமே.",
      "hi": "सिलाई मशीन आयु 25–45, प्रशिक्षण प्रमाण अनिवार्य; विधवा, दिव्यांग या परित्यक्ता महिला को प्राथमिकता, केवल इन्हीं तक सीमित नहीं।"
    }
  },
  {
    "scheme": "tn-adw-occupational-tools",
    "id": "adw-tools-ironing",
    "topics": [
      "eligibility",
      "age",
      "benefit"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/sewing-machines-ironing-boxes",
    "section": "Ironing box component",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ironing box age 25–60; page specifies no training or priority requirement. Free occupational tool, not cash payment.",
      "ta": "தேய்ப்பு பெட்டி வயது 25–60; துறைப் பக்கம் பயிற்சி/முன்னுரிமை குறிப்பிடவில்லை. இலவச கருவி; பண உதவி அல்ல.",
      "hi": "इस्त्री आयु 25–60; पृष्ठ प्रशिक्षण/प्राथमिकता निर्दिष्ट नहीं करता। मुफ्त उपकरण, नकद नहीं।"
    }
  },
  {
    "scheme": "tn-adw-occupational-tools",
    "id": "adw-tools-docs",
    "topics": [
      "documents",
      "eligibility"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/sewing-machines-ironing-boxes",
    "section": "Directorate documents and repeat-benefit conditions",
    "checked": "2026-12-30",
    "summary": {
      "en": "Directorate lists community certificate, income certificate and Aadhaar, plus training proof for the sewing-machine route. No duplicate free tool under another scheme; wait seven years after previous receipt. The page does not name a separate no-duplicate certificate; ask the district what proof it accepts.",
      "ta": "இயக்குநரகம் சமூகச் சான்றிதழ், வருமானச் சான்றிதழ், ஆதார் மற்றும் தையல் இயந்திரத்திற்கு பயிற்சிச் சான்றிதழ் குறிப்பிடுகிறது. வேறு திட்டத்தில் அதே இலவசக் கருவி பெற்றிருக்கக் கூடாது; முன்பு பெற்றிருந்தால் ஏழு ஆண்டுகள் காத்திருக்க வேண்டும். தனி மறுபயன் பெறாமை சான்றை பக்கம் குறிப்பிடவில்லை; ஏற்றுக்கொள்ளும் ஆதாரத்தை மாவட்டத்தில் கேட்கவும்.",
      "hi": "निदेशालय समुदाय प्रमाणपत्र, आय प्रमाणपत्र और आधार तथा सिलाई मशीन के लिए प्रशिक्षण प्रमाणपत्र बताता है। दूसरी योजना से वही मुफ्त उपकरण न लिया हो; पहले लाभ मिलने पर सात वर्ष प्रतीक्षा करें। अलग गैर-दोहराव प्रमाणपत्र का उल्लेख नहीं है; जिले से स्वीकार्य प्रमाण पूछें।"
    }
  },
  {
    "scheme": "tn-adw-occupational-tools",
    "id": "adw-tools-tenkasi-2020-variation",
    "topics": [
      "documents",
      "eligibility"
    ],
    "url": "https://tenkasi.nic.in/adw-welfare-programmes/",
    "section": "Free sewing and Iron box scheme; district page last updated December 2020",
    "checked": "2026-12-30",
    "summary": {
      "en": "Tenkasi’s older district guidance says income below ₹72,000 per year, age over 18 and a Puthirai Vannan community certificate for the iron box. These differ from the state Directorate’s limits. The current controlling order is not established; confirm with DADWO rather than applying the district conditions statewide.",
      "ta": "தென்காசியின் பழைய மாவட்ட வழிகாட்டுதலில் ஆண்டு வருமானம் ₹72,000-க்குக் கீழ், வயது 18-க்கு மேல், தேய்ப்புப் பெட்டிக்கு புதிரை வண்ணார் சமூகச் சான்றிதழ் குறிப்பிடப்பட்டுள்ளது. மாநில இயக்குநரக வரம்புகளுடன் வேறுபாடு உள்ளது; தற்போதைய அரசாணையை மாவட்ட அலுவலகத்தில் உறுதி செய்யவும். மாநிலம் முழுவதும் இதைப் பயன்படுத்த வேண்டாம்.",
      "hi": "तेनकासी की पुरानी जिला सूची वार्षिक आय ₹72,000 से कम, आयु 18 से अधिक और इस्त्री के लिए पुथिरै वन्नान समुदाय प्रमाणपत्र बताती है। राज्य निदेशालय की सीमाएँ अलग हैं; वर्तमान आदेश जिला कार्यालय से सत्यापित करें, जिला शर्तें पूरे राज्य पर लागू न करें।"
    }
  },
  {
    "scheme": "tn-adw-occupational-tools",
    "id": "adw-tools-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/sewing-machines-ironing-boxes",
    "section": "How to apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ask District Collector or District Adi Dravidar and Tribal Welfare Officer about current distribution and tool-specific form. No current application date or quantity verified.",
      "ta": "நடப்பு கருவி விநியோகம்/உரிய படிவம் குறித்து மாவட்ட ஆட்சியர் அல்லது DADWOவிடம் உறுதி. நடப்பு தேதி/எண்ணிக்கை உறுதி இல்லை.",
      "hi": "जिला कलेक्टर या जिला ADW अधिकारी से वर्तमान वितरण व औजार फॉर्म पूछें। तारीख/संख्या सत्यापित नहीं।"
    }
  },
  {
    "scheme": "tn-uwwb-accident",
    "id": "uwwb-accident-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP general and §§10–11",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ordinary board claim requires live registration at event; accident disability must occur arising out of/in course of employment. Separate construction worksite claim covers registered and unregistered construction workers; deceased in ESI/PF-covered establishment excluded per SOP.",
      "ta": "சாதாரண வாரிய மனுவில் நிகழ்வின்போது பதிவு நடப்பில்; விபத்து ஊனம் பணிசார்ந்ததாக வேண்டும். தனி கட்டுமான பணியிட மனு பதிவு உள்ள/இல்லாத கட்டுமானத் தொழிலாளருக்கு; ESI/PF நிறுவனத்தில் பணிபுரிந்த இறந்தவர் விலக்கு.",
      "hi": "सामान्य दावा घटना के समय सक्रिय पंजीकरण व कार्य-संबंधी दुर्घटना दिव्यांगता। अलग निर्माण कार्यस्थल दावा पंजीकृत/अपंजीकृत निर्माण श्रमिक हेतु; ESI/PF प्रतिष्ठान में मृतक अपवर्जित।"
    }
  },
  {
    "scheme": "tn-uwwb-accident",
    "id": "uwwb-accident-death-rates",
    "topics": [
      "benefit"
    ],
    "url": "https://labour.tn.gov.in/pdf/policy_note_lwsd_e_pn_2025_26.pdf#page=51",
    "section": "2025–26 labour policy Table 4",
    "checked": "2026-12-29",
    "summary": {
      "en": "Construction worksite accidental death ₹5 lakh incl unregistered; other accidental death construction/driver boards ₹2 lakh, manual and 17 boards ₹1.25 lakh, fire/match workers ₹2 lakh. Confirm board-specific current rate.",
      "ta": "கட்டுமான பணியிட விபத்து மரணம் ₹5 லட்சம் பதிவு இல்லாதவரும்; பிற விபத்து மரணம் கட்டுமான/ஓட்டுநர் ₹2 லட்சம், உடலுழைப்பு+17 வாரியம் ₹1.25 லட்சம், தீப்பெட்டி ₹2 லட்சம். நடப்பு வாரியத் தொகை உறுதி.",
      "hi": "निर्माण कार्यस्थल मृत्यु ₹5 लाख अपंजीकृत भी; अन्य दुर्घटना मृत्यु निर्माण/चालक ₹2 लाख, मैनुअल+17 बोर्ड ₹1.25 लाख, फायर/माचिस ₹2 लाख। वर्तमान दर जाँचें।"
    }
  },
  {
    "scheme": "tn-uwwb-accident",
    "id": "uwwb-accident-disability-rate",
    "topics": [
      "benefit"
    ],
    "url": "https://labour.tn.gov.in/pdf/policy_note_lwsd_e_pn_2025_26.pdf#page=51",
    "section": "2025–26 labour policy Table 4",
    "checked": "2026-12-29",
    "summary": {
      "en": "Accident disability assistance up to ₹1 lakh depending on extent across listed boards, not a flat award. SOP allows applicable artificial limb/wheelchair claim with disability claim.",
      "ta": "பட்டியலிட்ட வாரியங்களுக்கு விபத்து ஊனம் அளவுப்படி ₹1 லட்சம் வரை; ஒரே நிர்ணயத் தொகை அல்ல. பொருந்தினால் ஊன மனுவுடன் செயற்கை உறுப்பு/சக்கர நாற்காலி மனு.",
      "hi": "सूचीबद्ध बोर्ड में दुर्घटना दिव्यांगता की सीमा अनुसार ₹1 लाख तक; निश्चित राशि नहीं। लागू कृत्रिम अंग/व्हीलचेयर दावा साथ दें।"
    }
  },
  {
    "scheme": "tn-uwwb-accident",
    "id": "uwwb-accident-forms",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP section 10",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ordinary accident claim: construction Form C, drivers VIII, other manual VII. Intimation drivers VII or manual VI within three days for manual/driver boards; this is an accident notice deadline, not all claim deadlines.",
      "ta": "சாதாரண மனு கட்டுமான C, ஓட்டுநர் VIII, மற்ற உடலுழைப்பு VII. ஓட்டுநர் VII/உடலுழைப்பு VI விபத்து அறிக்கை 3 நாளில். இது அறிவிப்பு காலம்; எல்லா மனு கடைசி தேதி அல்ல.",
      "hi": "सामान्य दावा निर्माण C, चालक VIII, अन्य मैनुअल VII। चालक VII/मैनुअल VI दुर्घटना सूचना तीन दिन में। यह सूचना अवधि है, सभी दावा अंतिम तिथि नहीं।"
    }
  },
  {
    "scheme": "tn-uwwb-accident",
    "id": "uwwb-accident-death-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP section 10 death",
    "checked": "2026-12-29",
    "summary": {
      "en": "Death route: original death certificate, legal heir certificate if no nominee, valid/attested post-mortem report, jurisdiction police-inspector-attested FIR and accident intimation. Funeral claim accompanies death claim.",
      "ta": "மரண மனு: அசல் இறப்பு, நியமனதாரர் இல்லாவிட்டால் வாரிசு, உண்மை/சான்றொப்ப பிரேதப் பரிசோதனை, காவல் ஆய்வாளர் சான்றொப்ப FIR, விபத்து அறிக்கை. ஈமச்சடங்கு மனுவும் சேர்த்து.",
      "hi": "मृत्यु दावा: मूल मृत्यु प्रमाण, नामांकन न हो तो उत्तराधिकारी, सही/प्रमाणित पोस्टमार्टम, संबंधित पुलिस निरीक्षक प्रमाणित FIR और दुर्घटना सूचना। अंतिम संस्कार दावा साथ।"
    }
  },
  {
    "scheme": "tn-uwwb-accident",
    "id": "uwwb-accident-disability-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP section 10 disability",
    "checked": "2026-12-29",
    "summary": {
      "en": "Disability route: FIR/intimation, discharge summary and govt hospital Medical Officer at least Civil Assistant Surgeon disability certificate with percentage, registration number and seal. Confirm claimant for disability route with board; do not ask living worker for death certificate.",
      "ta": "ஊன மனு: FIR/விபத்து அறிக்கை, டிஸ்சார்ஜ் சுருக்கம், அரசு மருத்துவமனை குறைந்தது உதவி சிவில் சர்ஜன் சான்று சதவீதம்/பதிவு எண்/முத்திரையுடன். மனுதாரரை வாரியத்தில் உறுதி; உயிருடன் உள்ளவருக்கு இறப்புச் சான்று கேட்க வேண்டாம்.",
      "hi": "दिव्यांगता दावा: FIR/सूचना, डिस्चार्ज सारांश, सरकारी अस्पताल कम से कम सिविल सहायक सर्जन का प्रतिशत, पंजीकरण, मुहर सहित प्रमाण। दावेदार बोर्ड से जाँचें; जीवित श्रमिक के लिए मृत्यु प्रमाण नहीं।"
    }
  },
  {
    "scheme": "tn-uwwb-accident",
    "id": "uwwb-accident-worksite",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP section 11 worksite",
    "checked": "2026-12-29",
    "summary": {
      "en": "Construction worksite Form B1 and employer accident intimation Form B. Registered workers include board ID; family card, Aadhaar and passbook per checklist. Death documents only for death; disability certificate/discharge for disability.",
      "ta": "கட்டுமான பணியிட B1 மனு, முதலாளி B விபத்து அறிக்கை. பதிவு உறுப்பினருக்கு வாரிய அட்டை; குடும்ப அட்டை, ஆதார், வங்கி புத்தகம். மரணத்திற்கு மட்டும் இறப்பு ஆவணம்; ஊனத்திற்கு மருத்துவச் சான்று/டிஸ்சார்ஜ்.",
      "hi": "निर्माण कार्यस्थल B1 दावा, नियोक्ता B सूचना। पंजीकृत के लिए बोर्ड ID; राशन, आधार, पासबुक। मृत्यु के लिए मृत्यु दस्तावेज; दिव्यांगता के लिए चिकित्सा प्रमाण/डिस्चार्ज।"
    }
  },
  {
    "scheme": "tn-uwwb-accident",
    "id": "uwwb-accident-general",
    "topics": [
      "documents",
      "fee"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Claims SOP general",
    "checked": "2026-12-29",
    "summary": {
      "en": "General registered claims: all pages of board card, ration card, first/last transaction passbook page with preceding six months transactions and MICR, Aadhaar. Board states registration, renewal and claims free.",
      "ta": "பதிவு மனுக்களுக்கு வாரிய அட்டை அனைத்து பக்கங்கள், குடும்ப அட்டை, வங்கி முதல்/கடைசி பரிவர்த்தனை பக்கம் (6 மாதம், MICR), ஆதார். பதிவு/புதுப்பிப்பு/மனு கட்டணம் இல்லை.",
      "hi": "पंजीकृत दावे: बोर्ड कार्ड सभी पृष्ठ, राशन, पासबुक पहला/अंतिम लेनदेन पृष्ठ (6 माह, MICR), आधार। पंजीकरण, नवीनीकरण व दावा निःशुल्क।"
    }
  },
  {
    "scheme": "tn-uzhavar-dependent-education",
    "id": "uzh-edu-other-scholarship",
    "topics": [
      "eligibility"
    ],
    "url": "https://landreforms.tn.gov.in/UPT.html",
    "section": "Land Reforms scheme novel features",
    "checked": "2026-12-29",
    "summary": {
      "en": "Land Reforms scheme summary permits education assistance even if another scholarship is received and continues dependent support after main member death; confirm current dependent status with taluk.",
      "ta": "பிற உதவித்தொகை பெற்றாலும் கல்வி உதவி, முதன்மை உறுப்பினர் இறந்தபின்பும் சார்பாளர் உதவி தொடரும் என நிலச் சீர்திருத்தத் துறை குறிப்பிடுகிறது; பதிவு நிலை வட்டத்தில் உறுதி.",
      "hi": "भूमि सुधार योजना में अन्य छात्रवृत्ति के साथ शिक्षा सहायता तथा मुख्य सदस्य की मृत्यु के बाद आश्रित सहायता जारी रखने का उल्लेख; तालुक से पंजीकरण स्थिति जाँचें।"
    }
  },
  {
    "scheme": "tn-janani-suraksha",
    "id": "jsy-tn-membership",
    "topics": [
      "eligibility"
    ],
    "url": "https://nhm.tn.gov.in/jsy/",
    "section": "Tamil Nadu JSY beneficiary criteria",
    "checked": "2026-12-29",
    "summary": {
      "en": "Tamil Nadu JSY primarily supports pregnant women in BPL, Scheduled Caste and Scheduled Tribe categories. Institutional delivery must be in a government or accredited private facility. Confirm beneficiary category and facility with the health worker.",
      "ta": "தமிழ்நாட்டில் BPL, பட்டியல் சாதி, பழங்குடியின கர்ப்பிணிகளுக்கு JSY முக்கியமாக உதவுகிறது. அரசு அல்லது அங்கீகரிக்கப்பட்ட தனியார் மருத்துவமனையில் பிரசவம். பயனாளர் வகை மற்றும் மருத்துவமனையை சுகாதாரப் பணியாளரிடம் உறுதி செய்யவும்.",
      "hi": "तमिलनाडु JSY मुख्यतः BPL, अनुसूचित जाति और जनजाति की गर्भवती महिलाओं का समर्थन करता है। सरकारी या मान्य निजी संस्थान में प्रसव; श्रेणी और संस्थान स्वास्थ्यकर्मी से जाँचें।"
    }
  },
  {
    "scheme": "tn-janani-suraksha",
    "id": "jsy-tn-institution",
    "topics": [
      "benefit"
    ],
    "url": "https://nhm.tn.gov.in/jsy/",
    "section": "Tamil Nadu JSY cash assistance",
    "checked": "2026-12-29",
    "summary": {
      "en": "Eligible institutional deliveries: ₹700 in rural areas, ₹600 in urban areas. These are Tamil Nadu rates, not the higher rates of other states or the separate JSSK service package.",
      "ta": "தகுதியான மருத்துவமனைப் பிரசவத்திற்கு கிராமப்புறம் ₹700, நகர்ப்புறம் ₹600. இவை தமிழக விகிதங்கள்; பிற மாநில விகிதம் அல்லது JSSK இலவச சேவை அல்ல.",
      "hi": "पात्र संस्थागत प्रसव के लिए ग्रामीण क्षेत्र ₹700, शहरी क्षेत्र ₹600। ये तमिलनाडु दरें हैं, अन्य राज्यों की दरें या JSSK सेवा पैकेज नहीं।"
    }
  },
  {
    "scheme": "tn-janani-suraksha",
    "id": "jsy-tn-home",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://nhm.tn.gov.in/jsy/",
    "section": "Tamil Nadu JSY home-delivery assistance",
    "checked": "2026-12-29",
    "summary": {
      "en": "The state page separately lists ₹500 for eligible home deliveries. This is not an instruction to choose home delivery; verify the specific current eligibility with health staff.",
      "ta": "தகுதியான வீட்டுப் பிரசவத்துக்கு தனியாக ₹500 என மாநிலத் தளம் குறிப்பிடுகிறது. வீட்டில் பிரசவம் செய்ய பரிந்துரை அல்ல; நடப்பு தகுதியை சுகாதார ஊழியரிடம் உறுதி செய்யவும்.",
      "hi": "राज्य पृष्ठ पात्र गृह प्रसव के लिए अलग ₹500 बताता है। यह घर पर प्रसव की सलाह नहीं; वर्तमान विशिष्ट पात्रता स्वास्थ्यकर्मी से जाँचें।"
    }
  },
  {
    "scheme": "tn-janani-suraksha",
    "id": "jsy-tn-age-parity",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://nhm.tn.gov.in/jsy/",
    "section": "Tamil Nadu JSY state eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "The Tamil Nadu programme page states no restriction on age or number of births for the state scheme. Verify any conflicting older central guidance with the administering facility; do not infer a beneficiary from age or gender alone.",
      "ta": "தமிழகத் திட்டப் பக்கம் வயது அல்லது பிரசவ எண்ணிக்கைக்கு கட்டுப்பாடு இல்லை என்கிறது. முரண்படும் பழைய மத்திய வழிகாட்டுதலை மருத்துவமனையில் உறுதி செய்யவும்; வயது அல்லது பாலினம் மட்டும் தகுதி அல்ல.",
      "hi": "तमिलनाडु कार्यक्रम पृष्ठ राज्य योजना में उम्र या प्रसव संख्या की पाबंदी नहीं बताता। पुराने विरोधी केंद्रीय निर्देश संस्थान से जाँचें; केवल उम्र या लिंग से पात्रता न मानें।"
    }
  },
  {
    "scheme": "tn-janani-suraksha",
    "id": "jsy-tn-apply",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://nhm.tn.gov.in/jsy/",
    "section": "Tamil Nadu JSY service pathway",
    "checked": "2026-12-29",
    "summary": {
      "en": "Register pregnancy through the health worker or PHC, receive antenatal care and facility guidance, and ask the JSY contact to confirm the delivery and payment process. The state page does not publish a complete document checklist; ask which pregnancy, category and delivery records are required.",
      "ta": "சுகாதார ஊழியர்/PHC வழியாக கர்ப்பப் பதிவு, கர்ப்பகால பராமரிப்பு மற்றும் மருத்துவமனை வழிகாட்டுதல் பெறுங்கள். JSY பொறுப்பாளரிடம் பிரசவம், பணம் வழங்கும் நடைமுறையை உறுதி செய்யவும். முழு ஆவணப் பட்டியல் இல்லை; கர்ப்பம், வகை, பிரசவப் பதிவுகளைப் பற்றி கேளுங்கள்.",
      "hi": "स्वास्थ्यकर्मी/PHC से गर्भ पंजीकरण, प्रसवपूर्व देखभाल और संस्थान का मार्गदर्शन लें। JSY संपर्क से प्रसव व भुगतान प्रक्रिया जाँचें। पूर्ण दस्तावेज़ सूची प्रकाशित नहीं; गर्भ, श्रेणी, प्रसव रिकॉर्ड पूछें।"
    }
  },
  {
    "scheme": "tn-jssk",
    "id": "jssk-public-delivery",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://nhm.tn.gov.in/maternal-health/",
    "section": "NHM Tamil Nadu maternal health — JSSK",
    "checked": "2026-12-29",
    "summary": {
      "en": "JSSK provides free delivery including Caesarean section in public health institutions. It is a service entitlement, not a cash grant. No income threshold is stated for these public-facility entitlements.",
      "ta": "அரசு சுகாதார நிறுவனங்களில் சிசேரியன் உட்பட இலவச பிரசவச் சேவை JSSK வழங்குகிறது. இது சேவை உரிமை; பண உதவி அல்ல. இச்சேவைகளுக்கு வருமான உச்சவரம்பு குறிப்பிடப்படவில்லை.",
      "hi": "JSSK सार्वजनिक संस्थान में सी-सेक्शन सहित निःशुल्क प्रसव देता है। यह सेवा अधिकार है, नकद अनुदान नहीं। इन सेवाओं के लिए आय सीमा नहीं बताई गई।"
    }
  },
  {
    "scheme": "tn-jssk",
    "id": "jssk-maternal-services",
    "topics": [
      "benefit"
    ],
    "url": "https://nhm.gov.in/index4.php?lang=1&level=0&lid=171&linkid=150",
    "section": "National NHM — entitlements for pregnant women",
    "checked": "2026-12-29",
    "summary": {
      "en": "Covered public-facility services include medicines and consumables, diagnostics, blood when needed and diet during the institutional stay, with exemption from user charges.",
      "ta": "அரசு மருத்துவமனையில் மருந்துகள், நுகர்பொருட்கள், பரிசோதனை, தேவைப்படும் இரத்தம், அனுமதி கால உணவு; பயனர் கட்டணத்தில் விலக்கு.",
      "hi": "सार्वजनिक संस्थान में दवाएँ व उपभोग्य सामग्री, जाँच, जरूरत का रक्त, भर्ती के दौरान आहार तथा उपयोगकर्ता शुल्क से छूट शामिल हैं।"
    }
  },
  {
    "scheme": "tn-jssk",
    "id": "jssk-transport",
    "topics": [
      "benefit",
      "apply"
    ],
    "url": "https://nhm.gov.in/index4.php?lang=1&level=0&lid=171&linkid=150",
    "section": "National NHM — transport entitlements",
    "checked": "2026-12-29",
    "summary": {
      "en": "Covered transport includes home to facility, referral between facilities and drop back home after the prescribed maternal stay of 48 hours; contact the public facility for the local transport pathway.",
      "ta": "வீட்டிலிருந்து மருத்துவமனை, மருத்துவமனைகளிடையே பரிந்துரை போக்குவரத்து, தாய்க்கான நிர்ணயிக்கப்பட்ட 48 மணி தங்கலுக்குப் பின் வீடு திரும்புதல். உள்ளூர் வழியை அரசு மருத்துவமனையில் கேளுங்கள்.",
      "hi": "घर से संस्थान, संस्थानों के बीच रेफरल और निर्धारित 48 घंटे मातृ प्रवास के बाद घर वापसी का परिवहन शामिल है; स्थानीय मार्ग सार्वजनिक संस्थान से पूछें।"
    }
  },
  {
    "scheme": "tn-jssk",
    "id": "jssk-infant",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://nhm.gov.in/index1.php?lang=1&level=2&lid=218&sublinkid=822",
    "section": "National NHM Maternal Health — JSSK extended entitlements",
    "checked": "2026-12-29",
    "summary": {
      "en": "The entitlement expanded to sick infants up to one year of age, and antenatal and postnatal pregnancy complications. Confirm the applicable public-facility services with staff; do not assume that every private provider is included.",
      "ta": "நோயுற்ற ஒரு வயது வரை குழந்தைகள், கர்ப்பகால மற்றும் பிரசவத்திற்குப் பிந்தைய சிக்கல்களுக்கும் விரிவாக்கம் செய்யப்பட்டது. அரசு மருத்துவமனைச் சேவையை ஊழியரிடம் உறுதி செய்யுங்கள்; அனைத்து தனியார் நிறுவனங்களும் சேரும் என கருத வேண்டாம்.",
      "hi": "बीमार एक वर्ष तक के शिशुओं तथा प्रसवपूर्व और प्रसवोत्तर जटिलताओं तक अधिकार बढ़ाया गया। सार्वजनिक संस्थान से सेवाएँ जाँचें; सभी निजी प्रदाता शामिल न मानें।"
    }
  },
  {
    "scheme": "tn-jssk",
    "id": "jssk-provider",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://nhm.tn.gov.in/maternal-health/",
    "section": "NHM maternal-health service access",
    "checked": "2026-12-29",
    "summary": {
      "en": "Approach a public maternity facility or PHC for covered care and transport. No universal citizen application document list is published on this programme page; staff can confirm medical/registration records. Do not delay urgent care for scheme paperwork.",
      "ta": "அரசு மகப்பேறு மருத்துவமனை அல்லது PHC வழியாக சேவை, போக்குவரத்தை அணுகுங்கள். பொதுவான விண்ணப்ப ஆவணப் பட்டியல் இப்பக்கத்தில் இல்லை; மருத்துவப் பதிவை ஊழியரிடம் உறுதி செய்யுங்கள். அவசர சிகிச்சையை ஆவணத்துக்காக தாமதிக்க வேண்டாம்.",
      "hi": "सरकारी प्रसूति संस्थान या PHC से देखभाल व परिवहन लें। इस पृष्ठ पर सार्वभौमिक आवेदन दस्तावेज़ सूची नहीं; चिकित्सा/पंजीकरण रिकॉर्ड कर्मचारी से पूछें। जरूरी इलाज कागज़ों के लिए न टालें।"
    }
  },
  {
    "scheme": "tn-makkalai-thedi-maruthuvam",
    "id": "mtm-screening",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://nhm.tn.gov.in/makkal-thedi-maruthuvam/",
    "section": "NHM TN — screening pathway",
    "checked": "2026-12-29",
    "summary": {
      "en": "Women Health Volunteers conduct preliminary community screening for hypertension and diabetes and connect potential patients to the health team for assessment.",
      "ta": "மகளிர் சுகாதாரத் தன்னார்வலர்கள் ரத்த அழுத்தம் மற்றும் சர்க்கரை நோய்க்கான ஆரம்ப சமூகப் பரிசோதனை செய்து மருத்துவக் குழு மதிப்பீட்டுக்கு இணைக்கிறார்கள்.",
      "hi": "महिला स्वास्थ्य स्वयंसेवक उच्च रक्तचाप और मधुमेह की प्रारंभिक सामुदायिक स्क्रीनिंग कर स्वास्थ्य दल के आकलन से जोड़ते हैं।"
    }
  },
  {
    "scheme": "tn-makkalai-thedi-maruthuvam",
    "id": "mtm-medication",
    "topics": [
      "age",
      "eligibility",
      "benefit"
    ],
    "url": "https://nhm.tn.gov.in/makkal-thedi-maruthuvam/",
    "section": "NHM TN — doorstep NCD medicine delivery",
    "checked": "2026-12-29",
    "summary": {
      "en": "Eligible patients aged 45 years and above with hypertension or diabetes may receive prescribed medicine at the doorstep, subject to programme assessment. Age alone does not qualify someone.",
      "ta": "மருத்துவக் குழு மதிப்பீட்டின்படி தகுதியான 45 வயது மற்றும் அதற்கு மேற்பட்ட ரத்த அழுத்தம்/சர்க்கரை நோயாளிகளுக்கு பரிந்துரைத்த மருந்து வீட்டிற்கே வழங்கப்படும். வயது மட்டும் தகுதி அல்ல.",
      "hi": "कार्यक्रम आकलन के अनुसार पात्र 45 वर्ष या अधिक के उच्च रक्तचाप/मधुमेह रोगियों को निर्धारित दवा घर पर मिल सकती है। केवल उम्र पर्याप्त नहीं।"
    }
  },
  {
    "scheme": "tn-makkalai-thedi-maruthuvam",
    "id": "mtm-home-services",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://nhm.tn.gov.in/makkal-thedi-maruthuvam/",
    "section": "NHM TN — home-based clinical components",
    "checked": "2026-12-29",
    "summary": {
      "en": "Palliative care, home physiotherapy and CAPD support are additional clinically assessed components; a healthcare team determines applicability, not age or occupation matching.",
      "ta": "நோய்த்தணிப்பு, வீட்டு இயற்பயிற்சி சிகிச்சை, CAPD ஆதரவு ஆகியவை மருத்துவ மதிப்பீட்டின்படி; வயது அல்லது தொழில் மட்டும் அல்ல.",
      "hi": "पैलिएटिव देखभाल, घर की फिजियोथेरेपी और CAPD सहयोग अन्य चिकित्सीय आकलन आधारित घटक हैं; केवल उम्र या पेशे से नहीं।"
    }
  },
  {
    "scheme": "tn-makkalai-thedi-maruthuvam",
    "id": "mtm-access",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://nhm.tn.gov.in/makkal-thedi-maruthuvam/",
    "section": "NHM TN — health-worker delivery",
    "checked": "2026-12-29",
    "summary": {
      "en": "Contact the PHC or local health volunteer for assessment. The programme portal is used by health staff, not a citizen grant application. No universal document checklist is published; existing medical records may help, confirm with the team.",
      "ta": "மதிப்பீட்டுக்கு PHC அல்லது உள்ளூர் சுகாதாரத் தன்னார்வலரை அணுகுங்கள். திட்டத் தளம் சுகாதார ஊழியர்களுக்கானது, குடிமக்கள் நிதி விண்ணப்பம் அல்ல. பொதுப் பட்டியல் இல்லை; மருத்துவப் பதிவுகள் உதவலாம், குழுவிடம் கேளுங்கள்.",
      "hi": "आकलन के लिए PHC या स्थानीय स्वयंसेवक से संपर्क करें। कार्यक्रम पोर्टल स्वास्थ्यकर्मियों के लिए है, नागरिक अनुदान आवेदन नहीं। सार्वभौमिक सूची नहीं; चिकित्सा रिकॉर्ड सहायक हो सकते हैं, दल से पूछें।"
    }
  },
  {
    "scheme": "tn-padham-paadhukappom",
    "id": "padham-screen",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://nhm.tn.gov.in/padham-paadhukappom-thittam/",
    "section": "NHM TN — diabetic foot screening",
    "checked": "2026-12-29",
    "summary": {
      "en": "Launched 28 October 2024, the programme provides diabetic foot screening for people with diabetes; the official page lists 2,336 PHCs for screening. Clinical assessment determines referral.",
      "ta": "28 அக்டோபர் 2024 தொடங்கிய திட்டம் சர்க்கரை நோயாளிகளின் பாதப் பரிசோதனைக்கு; அதிகாரப்பூர்வப் பக்கம் 2,336 PHCகளைப் பட்டியலிடுகிறது. மருத்துவ மதிப்பீட்டின்படி பரிந்துரை.",
      "hi": "28 अक्टूबर 2024 शुरू कार्यक्रम मधुमेह रोगियों की पैर स्क्रीनिंग के लिए है; आधिकारिक पृष्ठ 2,336 PHC बताता है। चिकित्सीय आकलन से रेफरल तय होता है।"
    }
  },
  {
    "scheme": "tn-padham-paadhukappom",
    "id": "padham-referral",
    "topics": [
      "benefit",
      "apply"
    ],
    "url": "https://nhm.tn.gov.in/padham-paadhukappom-thittam/",
    "section": "NHM TN — secondary and tertiary pathways",
    "checked": "2026-12-29",
    "summary": {
      "en": "The programme page lists 101 DMS institutions and 36 medical college hospitals for specialist care, with 15 centres for advanced surgery. These are referral pathways, not guaranteed immediate surgery for every person.",
      "ta": "101 DMS மருத்துவமனைகள், 36 மருத்துவக் கல்லூரி மருத்துவமனைகள் சிறப்புச் சிகிச்சைக்கு; மேம்பட்ட அறுவைச் சிகிச்சைக்கு 15 மையங்கள். இவை பரிந்துரை வழிகள்; எல்லோருக்கும் உடனடி அறுவைச் சிகிச்சை உறுதி அல்ல.",
      "hi": "101 DMS संस्थान और 36 मेडिकल कॉलेज अस्पताल विशेषज्ञ देखभाल हेतु, 15 केंद्र उन्नत सर्जरी हेतु। ये रेफरल मार्ग हैं, हर व्यक्ति के लिए तत्काल सर्जरी की गारंटी नहीं।"
    }
  },
  {
    "scheme": "tn-padham-paadhukappom",
    "id": "padham-cmchis",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://nhm.tn.gov.in/padham-paadhukappom-thittam/",
    "section": "NHM TN — treatment and insurance packages",
    "checked": "2026-12-29",
    "summary": {
      "en": "The official programme describes wound care, footwear and rehabilitation pathways; 17 high-end CMCHIS packages are listed. Insurance enrolment and clinical/package requirements must be checked; not all surgeries are automatically free.",
      "ta": "புண் பராமரிப்பு, காலணி, மறுவாழ்வு வழிகள் மற்றும் 17 உயர் CMCHIS தொகுப்புகள் குறிப்பிடப்படுகின்றன. காப்பீடு, மருத்துவ/தொகுப்பு விதிகள் உறுதி செய்ய வேண்டும்; அனைத்து அறுவைச் சிகிச்சையும் தானாக இலவசம் அல்ல.",
      "hi": "आधिकारिक कार्यक्रम घाव देखभाल, जूते व पुनर्वास मार्ग और 17 उच्च CMCHIS पैकेज बताता है। बीमा व चिकित्सीय/पैकेज नियम जाँचें; हर सर्जरी स्वतः निःशुल्क नहीं।"
    }
  },
  {
    "scheme": "tn-padham-paadhukappom",
    "id": "padham-access",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://nhm.tn.gov.in/padham-paadhukappom-thittam/",
    "section": "NHM TN — screening and referral access",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ask a PHC or diabetes clinic for screening and referral. The programme page has no universal application checklist; confirm any existing medical records needed with the facility. Do not wait for scheme paperwork when care is urgent.",
      "ta": "PHC அல்லது சர்க்கரை நோய் மருத்துவமனையில் பரிசோதனை, பரிந்துரை கேளுங்கள். பொதுவான விண்ணப்ப ஆவணப் பட்டியல் இல்லை; மருத்துவப் பதிவுத் தேவையை உறுதி செய்யுங்கள். அவசர சிகிச்சையை ஆவணத்துக்காக தாமதிக்க வேண்டாம்.",
      "hi": "PHC या मधुमेह क्लिनिक से स्क्रीनिंग और रेफरल लें। सार्वभौमिक आवेदन सूची नहीं; चिकित्सा रिकॉर्ड संस्थान से जाँचें। जरूरी देखभाल कागज़ों के लिए न टालें।"
    }
  },
  {
    "scheme": "tn-muthulakshmi-maternity",
    "id": "mrmbs-amount",
    "topics": [
      "benefit"
    ],
    "url": "https://erode.nic.in/public-health-and-preventive-medicine/",
    "section": "Erode public health §3.1.1",
    "checked": "2026-12-29",
    "summary": {
      "en": "The district programme page lists ₹14,000 cash across three instalments plus two nutrition kits valued ₹2,000 each, total ₹18,000 assistance. This is not ₹18,000 cash or an extra independent PMMVY payment.",
      "ta": "மாவட்டத் திட்டப் பக்கம் 3 தவணைகளில் ₹14,000 பணம், தலா ₹2,000 மதிப்புள்ள 2 ஊட்டச்சத்து பெட்டிகள்; மொத்தம் ₹18,000 உதவி. ₹18,000 முழுப் பணம் அல்லது தனி கூடுதல் PMMVY பணம் அல்ல.",
      "hi": "जिला कार्यक्रम पृष्ठ तीन किस्तों में ₹14,000 नकद और ₹2,000 मूल्य की दो पोषण किट, कुल ₹18,000 सहायता बताता है। ₹18,000 पूरा नकद या अलग अतिरिक्त PMMVY भुगतान नहीं।"
    }
  },
  {
    "scheme": "tn-muthulakshmi-maternity",
    "id": "mrmbs-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://erode.nic.in/public-health-and-preventive-medicine/",
    "section": "Erode public health §3.1.1 beneficiary criteria",
    "checked": "2026-12-29",
    "summary": {
      "en": "The district page lists pregnant women aged 19 years or older in the eligible below-poverty-line category, certified by village or urban health nurse. Verify current conditions and beneficiary registration; age alone is insufficient. The district also identifies Farmers Social Security Scheme members and Sri Lankan refugee women as eligible groups, subject to conditions.",
      "ta": "மாவட்டப் பக்கம் 19 வயது மற்றும் மேற்பட்ட தகுதியான வறுமைக் கோட்டுக்குக் கீழ் உள்ள கர்ப்பிணிகளுக்கு கிராம/நகர சுகாதார செவிலியர் சான்றை குறிப்பிடுகிறது. நடப்பு விதி, பதிவை உறுதி செய்யுங்கள்; வயது மட்டும் போதாது. உழவர் சமூக பாதுகாப்புத் திட்ட உறுப்பினர்கள், இலங்கை அகதிப் பெண்களும் விதிகளுக்கு உட்பட்டு தகுதியானவர்கள் என மாவட்டம் குறிப்பிடுகிறது.",
      "hi": "जिला पृष्ठ पात्र गरीबी रेखा से नीचे 19 वर्ष या अधिक आयु की गर्भवती महिलाओं के लिए गाँव/शहरी स्वास्थ्य नर्स का प्रमाण बताता है। वर्तमान नियम और पंजीकरण जाँचें; केवल उम्र पर्याप्त नहीं। जिला किसान सामाजिक सुरक्षा योजना सदस्य और श्रीलंकाई शरणार्थी महिलाओं को भी शर्तों के अधीन पात्र समूह बताता है।"
    }
  },
  {
    "scheme": "tn-muthulakshmi-maternity",
    "id": "mrmbs-coordination",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://erode.nic.in/public-health-and-preventive-medicine/",
    "section": "Erode public health §3.1.1 co-branded programme",
    "checked": "2026-12-29",
    "summary": {
      "en": "The district describes coordination of MRMBS with PMMVY: first pregnancy through the co-branded programme, subsequent male child MRMBS and subsequent female child under co-branded provisions. Verify birth-order and current rules with the nurse; do not promise double payment.",
      "ta": "முதல் கர்ப்பத்திற்கு MRMBS–PMMVY ஒருங்கிணைப்பு, அடுத்த ஆண் குழந்தைக்கு MRMBS, அடுத்த பெண் குழந்தைக்கு ஒருங்கிணைந்த விதிகள் என மாவட்டம் விளக்குகிறது. குழந்தை வரிசை, நடப்பு விதிகளை செவிலியரிடம் உறுதி செய்யுங்கள்; இரட்டைப் பணம் உறுதி அல்ல.",
      "hi": "जिला पहले गर्भ में MRMBS–PMMVY समन्वय, अगले लड़के पर MRMBS और अगली लड़की पर समन्वित प्रावधान बताता है। जन्म क्रम और वर्तमान नियम नर्स से जाँचें; दोहरा भुगतान निश्चित नहीं।"
    }
  },
  {
    "scheme": "tn-muthulakshmi-maternity",
    "id": "mrmbs-register",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://picme3.tn.gov.in/api/react2/",
    "section": "Official PICME pregnancy registration",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use official PICME registration or contact the Village/Urban Health Nurse or PHC for the RCH ID and pregnancy record. Ask the nurse to check the current instalment milestones and required official records; never enter Aadhaar or bank numbers in JanMitra.",
      "ta": "RCH ID, கர்ப்பப் பதிவுக்கு அரசு PICME பதிவு அல்லது கிராம/நகர சுகாதார செவிலியர்/PHC அணுகவும். நடப்பு தவணை விதி, தேவைப்படும் பதிவுகளை செவிலியரிடம் உறுதி செய்யவும்; JanMitraவில் ஆதார்/வங்கி எண் தர வேண்டாம்.",
      "hi": "RCH ID व गर्भ रिकॉर्ड हेतु आधिकारिक PICME पंजीकरण या गाँव/शहरी स्वास्थ्य नर्स/PHC से संपर्क करें। वर्तमान किस्त और रिकॉर्ड नर्स से जाँचें; JanMitra में आधार या बैंक नंबर न भरें।"
    }
  },
  {
    "scheme": "tn-muthulakshmi-maternity",
    "id": "mrmbs-verification",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://erode.nic.in/public-health-and-preventive-medicine/",
    "section": "Erode public health §3.1.1 PICME processing",
    "checked": "2026-12-29",
    "summary": {
      "en": "The district page describes health-nurse poverty-status certification and one-time identity authentication through PICME processing. A complete current instalment-specific document list is not confirmed from this page; obtain the official checklist locally.",
      "ta": "சுகாதார செவிலியர் வறுமை நிலைச் சான்று, PICME வழியாக ஒருமுறை அடையாள உறுதிப்படுத்தல் என மாவட்டப் பக்கம் விளக்குகிறது. நடப்பு தவணை ஆவணங்களின் முழுப் பட்டியல் உறுதி இல்லை; அதிகாரப்பூர்வப் பட்டியலை உள்ளூரில் பெறுங்கள்.",
      "hi": "जिला पृष्ठ स्वास्थ्य नर्स गरीबी स्थिति प्रमाण और PICME में एक बार पहचान प्रमाणीकरण बताता है। वर्तमान किस्तों की पूर्ण दस्तावेज़ सूची पुष्टि नहीं; स्थानीय आधिकारिक सूची लें।"
    }
  },
  {
    "scheme": "tn-muthulakshmi-maternity",
    "id": "mrmbs-facility",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://erode.nic.in/public-health-and-preventive-medicine/",
    "section": "Erode public health §3.1.1 empanelled facility",
    "checked": "2026-12-29",
    "summary": {
      "en": "The district distinguishes approved private medical colleges (free delivery including Caesarean must be ensured and District Health Officer approves) from empanelled private hospitals whose deliveries qualify under MRMBS. Confirm facility and beneficiary conditions with the nurse; not every private hospital is included.",
      "ta": "அங்கீகரிக்கப்பட்ட தனியார் மருத்துவக் கல்லூரிக்கு இலவச பிரசவம்/சிசேரியன் உறுதி மற்றும் மாவட்ட சுகாதார அலுவலர் ஒப்புதல்; இணைந்த தனியார் மருத்துவமனைப் பிரசவங்களும் MRMBSக்கு தகுதி என மாவட்டம் வேறுபடுத்துகிறது. மருத்துவமனை மற்றும் பயனாளர் விதிகளை செவிலியரிடம் உறுதி செய்யவும்; அனைத்து தனியார் மருத்துவமனையும் சேராது.",
      "hi": "जिला स्वीकृत निजी मेडिकल कॉलेज (निःशुल्क प्रसव/सी-सेक्शन सुनिश्चित और जिला स्वास्थ्य अधिकारी की मंजूरी) तथा सूचीबद्ध निजी अस्पतालों के MRMBS पात्र प्रसव अलग बताता है। संस्थान और लाभार्थी शर्तें नर्स से जाँचें; सभी निजी अस्पताल शामिल नहीं।"
    }
  },
  {
    "scheme": "tn-samathuva-vettu-manai",
    "id": "svm-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/samathuva-vettu-manai-thittam",
    "section": "Directorate ADW eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Landless and houseless Adi Dravidar/SC or ST people; annual beneficiary income at most ₹1,00,000 (GO 7 of 19 January 2024), uniform across urban and rural areas. No own house or house site and no earlier government free-site benefit.",
      "ta": "நிலமும் வீடும் இல்லாத ஆதிதிராவிடர்/SC அல்லது ST; பயனாளர் ஆண்டு வருமானம் ₹1,00,000க்குள் (19.01.2024 அரசு ஆணை 7), நகர/கிராமம் ஒரே வரம்பு. சொந்த வீடு/மனை அல்லது முன்பு அரசு இலவச மனை பெற்றிருக்கக் கூடாது.",
      "hi": "भूमिहीन व बेघर आदि द्रविड़/SC या ST; सालाना लाभार्थी आय अधिकतम ₹1,00,000 (19 जनवरी 2024 GO 7), शहर/गाँव समान। अपना घर/प्लॉट या पहले सरकारी मुफ्त प्लॉट का लाभ नहीं।"
    }
  },
  {
    "scheme": "tn-samathuva-vettu-manai",
    "id": "svm-area",
    "topics": [
      "benefit"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/samathuva-vettu-manai-thittam",
    "section": "Directorate ADW house-site extent",
    "checked": "2026-12-29",
    "summary": {
      "en": "Free house site extent: one cent in municipal corporations, 1.5 cents in municipalities and two cents in rural areas. This is land patta assistance, not an unconditional cash grant.",
      "ta": "மாநகராட்சி 1 சென்ட், நகராட்சி 1.5 சென்ட், கிராமம் 2 சென்ட் இலவச மனை. இது வீட்டுமனைப் பட்டா உதவி; நிபந்தனையற்ற பண உதவி அல்ல.",
      "hi": "नगर निगम 1 सेंट, नगरपालिका 1.5 सेंट, ग्रामीण क्षेत्र 2 सेंट का मुफ्त प्लॉट। यह भूमि पट्टा सहायता है, बिना शर्त नकद अनुदान नहीं।"
    }
  },
  {
    "scheme": "tn-samathuva-vettu-manai",
    "id": "svm-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/samathuva-vettu-manai-thittam",
    "section": "Directorate ADW required documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Family ration card, community certificate, Aadhaar number of family head and income certificate. Provide these only to the official service, not JanMitra.",
      "ta": "குடும்ப அட்டை, சாதிச் சான்று, குடும்பத் தலைவரின் ஆதார் எண், வருமானச் சான்று. அரசு சேவைக்கு மட்டும்; JanMitraவில் இல்லை.",
      "hi": "परिवार राशन कार्ड, समुदाय प्रमाणपत्र, परिवार प्रमुख का आधार नंबर, आय प्रमाणपत्र। केवल आधिकारिक सेवा में दें, JanMitra में नहीं।"
    }
  },
  {
    "scheme": "tn-samathuva-vettu-manai",
    "id": "svm-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/samathuva-vettu-manai-thittam",
    "section": "Directorate ADW processing",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply on the official online portal when available, and ask district Adi Dravidar Welfare Office for the current application route. The directorate describes seniority-based processing and issue of house-site pattas to approved applicants; no date for universal intake is guaranteed.",
      "ta": "அரசு இணையத் தளம் கிடைக்கும்போது விண்ணப்பிக்கவும்; நடப்பு வழியை மாவட்ட ஆதிதிராவிடர் நல அலுவலகத்தில் உறுதி செய்யவும். முன்னுரிமை வரிசைப்படி பரிசீலித்து தகுதியானோருக்கு மனைப் பட்டா; பொதுவான விண்ணப்ப காலம் உறுதி இல்லை.",
      "hi": "आधिकारिक ऑनलाइन पोर्टल उपलब्ध होने पर आवेदन करें; जिला आदि द्रविड़ कार्यालय से वर्तमान मार्ग पूछें। वरिष्ठता क्रम से जाँच व पात्र को पट्टा; सार्वभौमिक आवेदन अवधि निश्चित नहीं।"
    }
  },
  {
    "scheme": "tn-samathuva-vettu-manai",
    "id": "svm-convergence",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/samathuva-vettu-manai-thittam",
    "section": "Directorate ADW 2026–27 first phase and convergence",
    "checked": "2026-12-29",
    "summary": {
      "en": "2026–27 initial statewide allocation is ₹6 crore. Eligible patta holders can receive priority consideration under Iniya Illam for construction; not automatic approval for both schemes. Habitation amenities are planned through converging schemes.",
      "ta": "2026–27 மாநில முதற்கட்ட ஒதுக்கீடு ₹6 கோடி. தகுதியான பட்டாதாரருக்கு இனிய இல்லம் வீடு கட்ட முன்னுரிமை பரிசீலனை; இரு திட்டமும் தானாக ஒப்புதல் அல்ல. குடியிருப்பு வசதிகள் ஒருங்கிணைந்த திட்டங்கள் வழியாக.",
      "hi": "2026–27 राज्य प्रथम चरण आवंटन ₹6 करोड़। पात्र पट्टाधारक को इनिया इल्लम घर निर्माण में प्राथमिकता मिल सकती है; दोनों में स्वतः मंजूरी नहीं। बस्ती सुविधाएँ समन्वित योजनाओं से।"
    }
  },
  {
    "scheme": "tn-iniya-illam",
    "id": "iniya-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/iniya-illam",
    "section": "Directorate ADW eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Applicant must be SC/ST, at least 18, named on the family ration card, with annual family income at most ₹3 lakh. Applicant must own an e-Patta site; no family member may own a pucca house. One application per ration card.",
      "ta": "விண்ணப்பதாரர் SC/ST, 18 வயது அல்லது மேல், குடும்ப அட்டையில் பெயர், ஆண்டு குடும்ப வருமானம் ₹3 லட்சத்துக்குள். தன் பெயரில் மின் பட்டா; குடும்பத்தில் கான்கிரீட் வீடு இருக்கக் கூடாது. ஒரு குடும்ப அட்டைக்கு ஒரு மனு.",
      "hi": "आवेदक SC/ST, 18+, परिवार राशन कार्ड में नाम, सालाना परिवार आय अधिकतम ₹3 लाख। स्वयं के नाम ई-पट्टा; किसी परिवार सदस्य का पक्का मकान नहीं। प्रति राशन कार्ड एक आवेदन।"
    }
  },
  {
    "scheme": "tn-iniya-illam",
    "id": "iniya-purpose",
    "topics": [
      "benefit"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/iniya-illam",
    "section": "Directorate ADW scheme purpose",
    "checked": "2026-12-29",
    "summary": {
      "en": "Iniya Illam supports housing for homeless Adi Dravidar and tribal families who already hold the required site e-Patta. It is distinct from Samathuva house-site allocation; the current directorate page does not specify a universal construction grant amount.",
      "ta": "தேவையான மின் பட்டா உள்ள வீடற்ற ஆதிதிராவிடர்/பழங்குடி குடும்பங்களுக்கு வீடு உதவி. சமத்துவ இலவச மனை திட்டத்திலிருந்து வேறு; நடப்பு அதிகாரப்பூர்வப் பக்கம் பொதுவான கட்டுமான நிதி தொகை குறிப்பிடவில்லை.",
      "hi": "आवश्यक ई-पट्टा वाले बेघर आदि द्रविड़/जनजातीय परिवारों को आवास सहायता। समत्व मुफ्त प्लॉट से अलग; वर्तमान पृष्ठ सर्वमान्य निर्माण अनुदान राशि नहीं बताता।"
    }
  },
  {
    "scheme": "tn-iniya-illam",
    "id": "iniya-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/iniya-illam",
    "section": "Directorate ADW documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Community certificate, income certificate, e-Patta number of the site in applicant’s name, family ration card and Aadhaar. These differ from a landless applicant’s free-site checklist.",
      "ta": "சாதிச் சான்று, வருமானச் சான்று, விண்ணப்பதாரர் பெயரில் மனையின் மின் பட்டா எண், குடும்ப அட்டை, ஆதார். நிலமற்றோரின் இலவச மனை பட்டியலிலிருந்து வேறுபடும்.",
      "hi": "समुदाय और आय प्रमाणपत्र, आवेदक के नाम साइट का ई-पट्टा नंबर, परिवार राशन कार्ड, आधार। भूमिहीन मुफ्त प्लॉट की सूची से अलग।"
    }
  },
  {
    "scheme": "tn-iniya-illam",
    "id": "iniya-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/iniya-illam",
    "section": "Directorate ADW how to apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "Follow the scheme’s official application route, complete KYC and requested fields, then submit on the government portal. Application number arrives by SMS and can be used for status. The reviewed page describes a link but no direct application control was visible; confirm the link with district office.",
      "ta": "அரசு விண்ணப்ப வழியில் KYC மற்றும் தேவையான விவரங்களைப் பூர்த்தி செய்து சமர்ப்பிக்கவும். SMS மூலம் விண்ணப்ப எண்; நிலை அறிய பயன்படுத்தலாம். ஆய்வு பக்கம் இணைப்பைச் சொல்கிறது ஆனால் நேரடி உரிய இணைப்பு தெரியவில்லை; மாவட்ட அலுவலகத்தில் உறுதி செய்யுங்கள்.",
      "hi": "सरकारी आवेदन मार्ग पर KYC व माँगे गए विवरण भरकर जमा करें। SMS में आवेदन नंबर, उससे स्थिति देखें। समीक्षा पृष्ठ लिंक बताता है पर सीधा नियंत्रण नहीं दिखा; जिला कार्यालय से पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-dharmambal-remarriage",
    "id": "dharm-widow",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.tnsocialwelfare.tn.gov.in/en/specilisationswoman-welfare/marriage-assistance-schemes",
    "section": "State department widow remarriage",
    "checked": "2026-12-29",
    "summary": {
      "en": "For a widow remarrying; no income ceiling or minimum education for basic assistance. Higher degree/diploma tier is separate. Do not qualify a widow solely on marital status without the other requirements.",
      "ta": "மறுமணம் செய்யும் விதவைக்கு; அடிப்படை உதவிக்கு வருமான உச்சவரம்போ குறைந்தபட்ச கல்வித்தகுதியோ இல்லை. பட்டம்/பட்டயத் தொகுப்பு தனி; மற்ற விதிகளையும் உறுதி செய்ய வேண்டும்.",
      "hi": "पुनर्विवाह करने वाली विधवा के लिए; मूल सहायता में आय सीमा या न्यूनतम शिक्षा नहीं। डिग्री/डिप्लोमा उच्च स्तर अलग; अन्य शर्तें भी जाँचें।"
    }
  },
  {
    "scheme": "tn-dharmambal-remarriage",
    "id": "dharm-age-conflict",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://chengalpattu.nic.in/departments/social-welfare/",
    "section": "Chengalpattu eligibility — conflicting age statements",
    "checked": "2026-12-29",
    "summary": {
      "en": "The district page lists bride minimum 20 years, groom no older than 40 and his first marriage, but also states bride 18 years later in the same list. Older official policy mentions bride 20 and groom below 40. Verify current exact ages with DSWO/e-Sevai, especially age 18–19 bride or groom 40.",
      "ta": "மாவட்ட பக்கம் மணமகள் குறைந்தது 20, மணமகன் 40க்கு மேல் இல்லை மற்றும் முதல் திருமணம் என்கிறது; அதே பட்டியலில் மணமகள் 18 என்றும் உள்ளது. பழைய அரசு விதி மணமகள்20, மணமகன்40க்குள். 18–19 மணமகள்/40 வயது மணமகன் என்றால் நடப்பு விதியை மாவட்ட நல அலுவலகம்/e-Sevaiயில் உறுதி செய்யவும்.",
      "hi": "जिला पृष्ठ वधू न्यूनतम 20, वर 40 से अधिक नहीं और पहला विवाह, पर उसी सूची में वधू 18 भी लिखता है। पुरानी नीति वधू20, वर40 से कम। वधू18–19 या वर40 हेतु वर्तमान नियम DSWO/e-Sevai से जाँचें।"
    }
  },
  {
    "scheme": "tn-dharmambal-remarriage",
    "id": "dharm-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://www.tnsocialwelfare.tn.gov.in/en/specilisationswoman-welfare/marriage-assistance-schemes",
    "section": "State department assistance tiers",
    "checked": "2026-12-29",
    "summary": {
      "en": "Basic ₹25,000: ₹15,000 ECS and ₹10,000 NSC. Degree/diploma ₹50,000: ₹30,000 ECS and ₹20,000 NSC. Both tiers also provide an 8-gram 22-carat gold coin. The total is not all cash.",
      "ta": "அடிப்படை ₹25,000: ECS ₹15,000, NSC ₹10,000. பட்டம்/பட்டயம் ₹50,000: ECS ₹30,000, NSC ₹20,000. இரண்டிலும் 8 கிராம் 22 காரட் தங்க நாணயம். முழுத் தொகையும் பணமாக அல்ல.",
      "hi": "मूल ₹25,000: ECS ₹15,000, NSC ₹10,000। डिग्री/डिप्लोमा ₹50,000: ECS ₹30,000, NSC ₹20,000। दोनों में 8 ग्राम 22 कैरेट सोने का सिक्का, पूरी राशि नकद नहीं।"
    }
  },
  {
    "scheme": "tn-dharmambal-remarriage",
    "id": "dharm-docs",
    "topics": [
      "documents"
    ],
    "url": "https://chengalpattu.nic.in/departments/social-welfare/",
    "section": "Chengalpattu widow remarriage documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Widow certificate, remarriage invitation, age proof of both spouses, groom’s first-marriage certificate, bride education proof when applicable, residence certificate, family ration card and Aadhaar cards of both spouses.",
      "ta": "விதவைச் சான்று, மறுமண அழைப்பிதழ், இருவரின் வயதுச் சான்று, மணமகனின் முதல் திருமணச் சான்று, பொருந்தினால் மணமகள் கல்விச் சான்று, வசிப்பிடச் சான்று, குடும்ப அட்டை, இருவரின் ஆதார்.",
      "hi": "विधवा प्रमाण, पुनर्विवाह निमंत्रण, दोनों की उम्र का प्रमाण, वर का पहला विवाह प्रमाण, लागू होने पर वधू की शिक्षा, निवास, राशन कार्ड और दोनों के आधार।"
    }
  },
  {
    "scheme": "tn-dharmambal-remarriage",
    "id": "dharm-deadline",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://chengalpattu.nic.in/departments/social-welfare/",
    "section": "Chengalpattu widow remarriage application",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply through e-Sevai with required records within six months after remarriage. Verify current age conditions and obtain acknowledgement; not the 40-day pre-marriage deadline of orphan/widow daughter schemes.",
      "ta": "மறுமணத்திற்கு பின் 6 மாதத்துக்குள் தேவையான ஆவணங்களுடன் e-Sevai மனு. நடப்பு வயது விதி உறுதி செய்து ரசீது பெறவும்; ஆதரவற்ற/விதவை மகள் திட்டத்தின் திருமணத்துக்கு முந்தைய 40 நாள் விதி அல்ல.",
      "hi": "पुनर्विवाह के बाद छह माह के भीतर e-Sevai में दस्तावेज़ दें। आयु नियम जाँचें और पावती लें; अनाथ/विधवा बेटी योजना की विवाह से पूर्व 40 दिन की सीमा नहीं।"
    }
  },
  {
    "scheme": "tn-maniammaiyar-widow-daughter",
    "id": "mani-eligibility",
    "topics": [
      "eligibility",
      "income",
      "age"
    ],
    "url": "https://tirupathur.nic.in/scheme/e-v-r-maniammaiyar-ninaivu-widow-daughter-marriage-assistance-scheme/",
    "section": "Tirupathur 3 Dec 2026 eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Annual family income at most ₹1,20,000; assistance for only one daughter of a widow; bride must be at least 18 at marriage, with no upper age limit.",
      "ta": "ஆண்டு குடும்ப வருமானம் ₹1,20,000க்குள்; விதவைத் தாயின் ஒரு மகளுக்கு மட்டும்; திருமண நாளில் மணமகள் 18 வயது நிறைவு, உச்ச வயது வரம்பு இல்லை.",
      "hi": "वार्षिक परिवार आय अधिकतम ₹1,20,000; विधवा की सिर्फ एक बेटी को सहायता; विवाह में वधू 18+, अधिकतम आयु नहीं।"
    }
  },
  {
    "scheme": "tn-maniammaiyar-widow-daughter",
    "id": "mani-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://tirupathur.nic.in/scheme/e-v-r-maniammaiyar-ninaivu-widow-daughter-marriage-assistance-scheme/",
    "section": "Tirupathur 3 Dec 2026 tiers",
    "checked": "2026-12-29",
    "summary": {
      "en": "Basic ₹25,000 and 8-gram 22-carat gold coin, without minimum education requirement. Degree or diploma holders qualify for the ₹50,000 tier plus the gold coin, subject to rules.",
      "ta": "அடிப்படை ₹25,000 மற்றும் 8 கிராம் 22 காரட் தங்க நாணயம், குறைந்தபட்ச கல்வித்தகுதி இல்லை. பட்டம்/பட்டயம் பெற்றவருக்கு விதிகளின்படி ₹50,000 மற்றும் தங்க நாணயம்.",
      "hi": "मूल ₹25,000 और 8 ग्राम 22 कैरेट स्वर्ण सिक्का, न्यूनतम शिक्षा नहीं। डिग्री/डिप्लोमा के लिए नियम अनुसार ₹50,000 व स्वर्ण सिक्का।"
    }
  },
  {
    "scheme": "tn-maniammaiyar-widow-daughter",
    "id": "mani-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tirupathur.nic.in/scheme/e-v-r-maniammaiyar-ninaivu-widow-daughter-marriage-assistance-scheme/",
    "section": "Tirupathur 3 Dec 2026 documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Tahsildar income certificate, widow certificate (not required if mother receives social-security widow pension), daughter age and education proof as applicable, residence certificate, family ration card, Aadhaar of widow mother and both spouses, wedding invitation.",
      "ta": "வட்டாட்சியர் வருமானச் சான்று, விதவைச் சான்று (சமூக பாதுகாப்பு விதவை ஓய்வூதியம் பெறும் தாய்க்கு தேவையில்லை), மகளின் வயது/பொருந்தும் கல்விச் சான்று, வசிப்பிடம், குடும்ப அட்டை, தாய்/மணமக்கள் ஆதார், திருமண அழைப்பிதழ்.",
      "hi": "तहसीलदार आय प्रमाण, विधवा प्रमाण (सामाजिक सुरक्षा विधवा पेंशन लेने पर नहीं), बेटी की उम्र व लागू शिक्षा, निवास, राशन कार्ड, विधवा माँ व दोनों के आधार, शादी निमंत्रण।"
    }
  },
  {
    "scheme": "tn-maniammaiyar-widow-daughter",
    "id": "mani-doc-conflict",
    "topics": [
      "documents"
    ],
    "url": "https://tnsocialwelfare.tn.gov.in/website-345/sites/default/files/2024-01/WWB.pdf#page=5",
    "section": "State SW e-Sevai certificate list item 15",
    "checked": "2026-12-29",
    "summary": {
      "en": "The state checklist also exempts widow pension beneficiaries from income certificate, while the newer Tirupathur page explicitly exempts widow certificate but lists income certificate. Confirm whether pension proof replaces both with e-Sevai; do not assume the older waiver.",
      "ta": "மாநிலப் பட்டியல் விதவை ஓய்வூதிய பயனாளிக்கு விதவை/வருமானச் சான்று இரண்டும் விலக்கு என்கிறது; புதிய திருப்பத்தூர் பக்கம் விதவைச் சான்று மட்டும் விலக்கு, வருமானச் சான்று பட்டியலில் உள்ளது. ஓய்வூதியச் சான்று இரண்டுக்கும் போதுமா e-Sevaiயில் உறுதி.",
      "hi": "राज्य सूची विधवा पेंशन लाभार्थी को विधवा व आय प्रमाण से छूट देती है; नई तिरुपत्तूर सूची स्पष्ट रूप से विधवा प्रमाण की छूट देती है पर आय प्रमाण सूचीबद्ध है। e-Sevai पर दोनों की जगह पेंशन प्रमाण की पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-maniammaiyar-widow-daughter",
    "id": "mani-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tirupathur.nic.in/scheme/e-v-r-maniammaiyar-ninaivu-widow-daughter-marriage-assistance-scheme/",
    "section": "Tirupathur 3 Dec 2026 application",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply at e-Sevai with required documents 40 days before the marriage. Confirm the date and current exception route with the District Social Welfare Officer if already late.",
      "ta": "திருமணத்திற்கு 40 நாட்கள் முன் உரிய சான்றுகளுடன் e-Sevai மனு. தாமதமாக இருந்தால் நடப்பு விதிவிலக்கு வழியை மாவட்ட சமூக நல அலுவலகத்தில் உறுதி செய்யுங்கள்.",
      "hi": "विवाह से 40 दिन पहले आवश्यक रिकॉर्ड के साथ e-Sevai आवेदन करें। देर होने पर वर्तमान अपवाद जिला समाज कल्याण अधिकारी से पूछें।"
    }
  },
  {
    "scheme": "tn-therasa-orphan-marriage",
    "id": "teresa-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://tirupathur.nic.in/scheme/annai-teresa-ninaivu-marriage-orphan-girl-marriage-assistance-scheme/",
    "section": "Tirupathur 3 Dec 2026",
    "checked": "2026-12-29",
    "summary": {
      "en": "Orphan applicant; no income ceiling; bride at least 18 on marriage date with no upper age limit. Basic assistance does not require minimum educational qualifications.",
      "ta": "ஆதரவற்ற விண்ணப்பதாரர்; வருமான வரம்பில்லை; திருமண நாளில் 18 வயது நிறைவு, உச்ச வயது வரம்பில்லை. அடிப்படைக்கு குறைந்தபட்ச கல்வித்தகுதி இல்லை.",
      "hi": "अनाथ आवेदक; आय सीमा नहीं; विवाह के दिन वधू 18+, अधिकतम आयु नहीं। मूल सहायता में न्यूनतम शिक्षा नहीं।"
    }
  },
  {
    "scheme": "tn-therasa-orphan-marriage",
    "id": "teresa-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://tirupathur.nic.in/scheme/annai-teresa-ninaivu-marriage-orphan-girl-marriage-assistance-scheme/",
    "section": "Tirupathur benefit tiers",
    "checked": "2026-12-29",
    "summary": {
      "en": "Basic ₹25,000 plus an 8-gram 22-carat gold coin; degree/diploma tier ₹50,000 plus the gold coin. Not the widow daughter assistance scheme.",
      "ta": "அடிப்படை ₹25,000 + 8 கிராம் 22 காரட் தங்க நாணயம்; பட்டம்/பட்டயம் ₹50,000 + தங்க நாணயம். விதவை மகள் திட்டம் அல்ல.",
      "hi": "मूल ₹25,000 व 8 ग्राम 22 कैरेट स्वर्ण सिक्का; डिग्री/डिप्लोमा ₹50,000 व स्वर्ण सिक्का। विधवा बेटी योजना नहीं।"
    }
  },
  {
    "scheme": "tn-therasa-orphan-marriage",
    "id": "teresa-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tirupathur.nic.in/scheme/annai-teresa-ninaivu-marriage-orphan-girl-marriage-assistance-scheme/",
    "section": "Tirupathur 3 Dec 2026 documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Both parents’ death certificates OR MLA/MP recommendation confirming orphan or destitute status; bride age and applicable educational qualification, residence certificate, ration card, Aadhaar cards of both spouses and wedding invitation.",
      "ta": "தாய்/தந்தை இருவரின் இறப்புச் சான்று அல்லது ஆதரவற்ற நிலையை உறுதிசெய்யும் MLA/MP பரிந்துரை; மணமகள் வயது/பொருந்தும் கல்வி, வசிப்பிடம், குடும்ப அட்டை, மணமக்கள் ஆதார், திருமண அழைப்பிதழ்.",
      "hi": "दोनों माता-पिता के मृत्यु प्रमाण या MLA/MP का अनाथ/निराश्रित स्थिति प्रमाण; वधू की आयु व लागू शिक्षा, निवास, राशन कार्ड, दोनों के आधार और विवाह निमंत्रण।"
    }
  },
  {
    "scheme": "tn-therasa-orphan-marriage",
    "id": "teresa-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tirupathur.nic.in/scheme/annai-teresa-ninaivu-marriage-orphan-girl-marriage-assistance-scheme/",
    "section": "Tirupathur 3 Dec 2026",
    "checked": "2026-12-29",
    "summary": {
      "en": "Submit at e-Sevai with required records 40 days before marriage. Check with District Social Welfare Officer if late; do not substitute inter-caste post-marriage timeline.",
      "ta": "திருமணத்திற்கு 40 நாட்கள் முன் உரிய ஆவணங்களுடன் e-Sevai மனு. தாமதமானால் மாவட்ட சமூக நல அலுவலகத்தில் கேளுங்கள்; கலப்புத் திருமண பிந்தைய காலவரம்பு இங்கு இல்லை.",
      "hi": "विवाह से 40 दिन पहले दस्तावेज़ों के साथ e-Sevai आवेदन। देर पर जिला समाज कल्याण अधिकारी से जाँचें; अंतरजातीय विवाह बाद की अवधि यहाँ नहीं।"
    }
  },
  {
    "scheme": "tn-intercaste-marriage",
    "id": "inter-marriage-eligibility",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://tirupathur.nic.in/scheme/dr-muthulakshmi-reddy-ninaivu-inter-caste-marriage-assistance-scheme/",
    "section": "Tirupathur 3 Dec 2026 categories",
    "checked": "2026-12-29",
    "summary": {
      "en": "Category I: one spouse SC/ST, the other a different community. Category II: one spouse Forward Community and the other BC/MBC. Both Tamil Nadu natives. No income ceiling. Bride 18 or older, with no upper limit.",
      "ta": "வகை I: ஒருவர் SC/ST, மற்றவர் வேறு சமூகம். வகை II: ஒருவர் முற்பட்ட சமூகம், மற்றவர் BC/MBC. இருவரும் தமிழகத்தைச் சேர்ந்தவர். வருமான வரம்பில்லை. மணமகள்18 வயது அல்லது மேல், உச்ச வரம்பில்லை.",
      "hi": "श्रेणी I: एक जीवनसाथी SC/ST, दूसरा अलग समुदाय। श्रेणी II: एक अग्रवर्ग, दूसरा BC/MBC। दोनों तमिलनाडु के मूल निवासी। आय सीमा नहीं। वधू 18+, अधिकतम नहीं।"
    }
  },
  {
    "scheme": "tn-intercaste-marriage",
    "id": "inter-marriage-benefit",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://tirupathur.nic.in/scheme/dr-muthulakshmi-reddy-ninaivu-inter-caste-marriage-assistance-scheme/",
    "section": "Tirupathur 3 Dec 2026 benefits",
    "checked": "2026-12-29",
    "summary": {
      "en": "District scheme I lists class 10 pass, ₹25,000 split into ₹15,000 cash and ₹10,000 NSC; degree/diploma scheme II ₹50,000 split ₹30,000 cash and ₹20,000 NSC; each includes 8-gram 22-carat gold. State page has conflicting minimum education wording; confirm basic tier with DSWO.",
      "ta": "மாவட்ட திட்டம் I 10ஆம் வகுப்பு தேர்ச்சி, ₹25,000: பணம் ₹15,000, NSC ₹10,000; பட்டம்/பட்டயம் II ₹50,000: பணம் ₹30,000, NSC ₹20,000; இரண்டிலும் 8 கிராம் 22 காரட் தங்கம். மாநிலப் பக்கத்தில் கல்வி விதி முரண்பாடு; அடிப்படை விதியை DSWO உறுதி.",
      "hi": "जिला स्तर I कक्षा 10 उत्तीर्ण, ₹25,000 में ₹15,000 नकद व ₹10,000 NSC; डिग्री/डिप्लोमा II ₹50,000 में ₹30,000 नकद व ₹20,000 NSC; दोनों में 8 ग्राम 22 कैरेट सोना। राज्य पृष्ठ की शिक्षा भाषा विरोधी; DSWO से मूल स्तर जाँचें।"
    }
  },
  {
    "scheme": "tn-intercaste-marriage",
    "id": "inter-marriage-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tirupathur.nic.in/scheme/dr-muthulakshmi-reddy-ninaivu-inter-caste-marriage-assistance-scheme/",
    "section": "Tirupathur 3 Dec 2026 documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Marriage registration, Tahsildar inter-caste marriage certificate, both community, age, education and nativity certificates (applicable), both Aadhaar cards, family ration card and marriage invitation as listed by district.",
      "ta": "திருமணப் பதிவு, வட்டாட்சியர் கலப்புத் திருமணச் சான்று, இருவரின் சாதி, வயது, பொருந்தும் கல்வி மற்றும் பிறப்பிடச் சான்று, இருவரின் ஆதார், குடும்ப அட்டை, திருமண அழைப்பிதழ்.",
      "hi": "विवाह पंजीकरण, तहसीलदार अंतरजातीय विवाह प्रमाण, दोनों के समुदाय, उम्र, लागू शिक्षा व मूल निवास प्रमाण, दोनों आधार, राशन कार्ड और विवाह निमंत्रण।"
    }
  },
  {
    "scheme": "tn-intercaste-marriage",
    "id": "inter-marriage-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tirupathur.nic.in/scheme/dr-muthulakshmi-reddy-ninaivu-inter-caste-marriage-assistance-scheme/",
    "section": "Tirupathur 3 Dec 2026 deadline",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply through e-Sevai within two years from marriage, with required records. Verify district checklist and keep receipt. This is not the pre-marriage deadline of widow daughter/orphan assistance.",
      "ta": "திருமணத்திலிருந்து 2 ஆண்டுகளுக்குள் e-Sevai வழியாக ஆவணங்களுடன் விண்ணப்பிக்கவும். மாவட்டப் பட்டியல் உறுதி, ரசீது பாதுகாப்பு. விதவை மகள்/ஆதரவற்ற திட்ட முன்திருமண காலவரம்பு அல்ல.",
      "hi": "विवाह से दो वर्षों के भीतर e-Sevai में रिकॉर्ड सहित आवेदन। जिला सूची जाँचें, पावती रखें। विधवा बेटी/अनाथ योजना की विवाह पूर्व सीमा नहीं।"
    }
  },
  {
    "scheme": "tn-girl-child-protection",
    "id": "girl-protect-deposit",
    "topics": [
      "benefit"
    ],
    "url": "https://chengalpattu.nic.in/departments/social-welfare/",
    "section": "Chengalpattu Girl Child Protection Scheme benefits",
    "checked": "2026-12-29",
    "summary": {
      "en": "Scheme I (only one girl child): ₹50,000 deposited in her name; Scheme II (only two girls): ₹25,000 each. Tamil Nadu Power Finance and Infrastructure Development Corporation deposit receipts issued to parents; not immediate cash.",
      "ta": "திட்டம் I (ஒரே பெண் குழந்தை): பெயரில் ₹50,000 வைப்பு. II (இரண்டு பெண் குழந்தைகள்): தலா ₹25,000 வைப்பு. தமிழ்நாடு மின் நிதி மற்றும் கட்டமைப்பு மேம்பாட்டு நிறுவன வைப்பு ரசீது பெற்றோருக்கு; உடனடி பணம் அல்ல.",
      "hi": "योजना I (एकमात्र बेटी): उसके नाम ₹50,000 जमा; II (दो बेटियाँ): प्रत्येक ₹25,000। तमिलनाडु पावर फाइनेंस एंड इंफ्रास्ट्रक्चर डेवलपमेंट कॉर्पोरेशन जमा रसीद माता-पिता को; तत्काल नकद नहीं।"
    }
  },
  {
    "scheme": "tn-girl-child-protection",
    "id": "girl-protect-family",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://chengalpattu.nic.in/departments/social-welfare/",
    "section": "Chengalpattu eligibility household",
    "checked": "2026-12-29",
    "summary": {
      "en": "Annual family income at most ₹1,20,000; family has only one or two girl children and no male child, including no later adoption of a boy. Confirm the applicable scheme; do not infer family structure.",
      "ta": "ஆண்டு குடும்ப வருமானம் ₹1,20,000க்குள்; ஒன்று/இரண்டு பெண் குழந்தைகள் மட்டும், ஆண் குழந்தை இல்லை; பிற்கால ஆண் குழந்தை தத்தெடுப்பும் அனுமதியில்லை. குடும்ப அமைப்பை ஊகிக்காமல் உறுதி செய்யவும்.",
      "hi": "सालाना परिवार आय अधिकतम ₹1,20,000; केवल एक या दो बेटियाँ और कोई बेटा नहीं, बाद में लड़का गोद लेने की भी अनुमति नहीं। परिवार संरचना का अनुमान न लगाएँ।"
    }
  },
  {
    "scheme": "tn-girl-child-protection",
    "id": "girl-protect-additional",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://tnsocialwelfare.tn.gov.in/sites/default/files/2025-05/SW_CITIZENS_CHARTER_2025_26_TAMIL.pdf#page=39",
    "section": "2025–26 State citizen charter p37 and department threshold; district conflict",
    "checked": "2026-12-30",
    "summary": {
      "en": "The state department and 2025–26 charter specify a parental family-planning certificate with an age limit of 40; a district page gives a conflicting limit. The district officer must resolve this. The charter lists 10 years of Tamil Nadu residence for parents or grandparents and extends the scheme to girls in Sri Lankan Tamil refugee camps. This is information about existing official conditions, not advice to undergo a medical procedure.",
      "ta": "மாநிலத் துறை மற்றும் 2025–26 மக்கள் சாசனத்தில் பெற்றோரின் குடும்ப நலச் சான்றுக்கு வயது வரம்பு 40; மாவட்டப் பக்கத்தில் முரண்பட்ட வரம்பு உள்ளது. மாவட்ட அலுவலரிடம் உறுதி தேவை. பெற்றோர் அல்லது அவர்களின் பெற்றோர் தமிழகத்தில் 10 ஆண்டுகள் வசித்திருக்க வேண்டும்; இலங்கைத் தமிழ் அகதிகள் முகாம் பெண் குழந்தைகளுக்கும் திட்டம் விரிவுபடுத்தப்பட்டுள்ளது. இது அரசு விதி விளக்கம்; மருத்துவச் செயல் பரிந்துரை அல்ல.",
      "hi": "राज्य विभाग और 2025–26 नागरिक चार्टर में अभिभावक के परिवार नियोजन प्रमाण हेतु 40 वर्ष की आयु सीमा है; जिला पृष्ठ अलग सीमा बताता है। जिला अधिकारी से पुष्टि करें। माता-पिता अथवा उनके माता-पिता का तमिलनाडु में 10 वर्ष निवास और श्रीलंकाई तमिल शरणार्थी शिविरों की बेटियों तक विस्तार बताया गया है। यह सरकारी शर्तों की जानकारी है, चिकित्सा प्रक्रिया की सलाह नहीं।"
    },
    "preferredTopics": [
      "eligibility",
      "age"
    ]
  },
  {
    "scheme": "tn-girl-child-protection",
    "id": "girl-protect-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnsocialwelfare.tn.gov.in/sites/default/files/2025-05/SW_CITIZENS_CHARTER_2025_26_TAMIL.pdf#page=39",
    "section": "2025–26 State citizen charter pp37–38, eight records",
    "checked": "2026-12-30",
    "summary": {
      "en": "Each girl's birth certificate from local authority; Parents' age proof (birth, school or government medical officer certificate); Sterilisation certificate for an already completed procedure from the relevant government or private hospital; Tahsildar family income certificate; No-male-child certificate from Social Welfare Extension Officer, village welfare officer or supervisor; Tahsildar office alternative in Chennai district only; Tahsildar residence certificate (parents/grandparents' 10-year Tamil Nadu residence); Tahsildar caste certificate; Parent or guardian Aadhaar proof; submit only through official service",
      "ta": "ஒவ்வொரு பெண் குழந்தையின் பிறப்புச் சான்று; பெற்றோரின் வயதுச் சான்று (பிறப்பு, பள்ளி அல்லது அரசு மருத்துவர் சான்று); சம்பந்தப்பட்ட அரசு அல்லது தனியார் மருத்துவமனையின் ஏற்கெனவே செய்த குடும்ப நல அறுவைச் சிகிச்சைச் சான்று; வட்டாட்சியர் குடும்ப வருமானச் சான்று; ஆண் குழந்தை இல்லை என்பதற்கான சமூக நல விரிவாக்க அலுவலர், ஊர் நல அலுவலர் அல்லது மேற்பார்வையாளர் சான்று; சென்னை மாவட்டத்தில் மட்டும் வட்டாட்சியர் அலுவலக மாற்று வழி; வட்டாட்சியர் இருப்பிடச் சான்று (பெற்றோர்/அவர்களின் பெற்றோர் தமிழகத்தில் 10 ஆண்டுகள் வசிப்பு); வட்டாட்சியர் சாதிச் சான்று; பெற்றோர் அல்லது காப்பாளர் ஆதார் சான்று; அரசு சேவையில் மட்டும் அளிக்கவும்",
      "hi": "प्रत्येक बालिका का स्थानीय प्राधिकरण जन्म प्रमाणपत्र; माता-पिता का आयु प्रमाण (जन्म, स्कूल या सरकारी चिकित्सक प्रमाण); संबंधित सरकारी या निजी अस्पताल से पहले हुई परिवार कल्याण प्रक्रिया का प्रमाण; तहसीलदार परिवार आय प्रमाणपत्र; कोई पुत्र न होने का प्रमाण समाज कल्याण विस्तार अधिकारी, ग्राम कल्याण अधिकारी या पर्यवेक्षक से; केवल चेन्नई जिले में तहसीलदार कार्यालय विकल्प; तहसीलदार निवास प्रमाण (माता-पिता/उनके माता-पिता का तमिलनाडु में 10 वर्ष निवास); तहसीलदार जाति प्रमाणपत्र; अभिभावक या संरक्षक आधार प्रमाण; केवल आधिकारिक सेवा में दें"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-girl-child-protection",
    "id": "girl-protect-timeline",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://chengalpattu.nic.in/departments/social-welfare/",
    "section": "Chengalpattu official e-Sevai timelines",
    "checked": "2026-12-29",
    "summary": {
      "en": "Scheme I: e-Sevai within three years of the only girl’s birth. Scheme II: within three years of the second girl’s birth. Confirm current records and conditions with district Social Welfare Officer; no blanket extension stated.",
      "ta": "திட்டம் I: ஒரே பெண் குழந்தை பிறந்த மூன்று ஆண்டுக்குள் e-Sevai. II: இரண்டாம் பெண் குழந்தை பிறந்த மூன்று ஆண்டுக்குள். மாவட்ட சமூக நல அலுவலகத்தில் ஆவணம்/விதி உறுதி; பொதுவான நீட்டிப்பு இல்லை.",
      "hi": "योजना I: एकमात्र बेटी के जन्म से तीन साल में e-Sevai। II: दूसरी बेटी के जन्म से तीन साल में। जिला समाज कल्याण कार्यालय से रिकॉर्ड व शर्तें जाँचें; सामान्य विस्तार नहीं बताया।"
    }
  },
  {
    "scheme": "tn-bc-premier-institution",
    "id": "bc-premier-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://coimbatore.nic.in/educational-scholarship-for-bc-mbc-dnc-students-in-central-educational-institutions-2026-27/",
    "section": "Coimbatore notice 18 Sep 2026",
    "checked": "2026-12-29",
    "summary": {
      "en": "Tamil Nadu BC/MBC/DNC students in UG or PG at IITs, IIMs, NITs, Central Universities and other central educational institutions inside or outside Tamil Nadu. Annual family income no more than ₹2.5 lakh. Students receiving other central or state educational scholarships are excluded.",
      "ta": "தமிழக BC/MBC/DNC மாணவர்கள் IIT,IIM,NIT, மத்தியப் பல்கலைக்கழகம் உள்ளிட்ட மத்திய கல்வி நிறுவனங்களில் UG/PG, தமிழகத்திலும் வெளியிலும். ஆண்டு குடும்ப வருமானம் ₹2.5 லட்சத்துக்குள். வேறு மத்திய/மாநில கல்வி உதவித்தொகை பெறுபவர் விலக்கு.",
      "hi": "तमिलनाडु BC/MBC/DNC विद्यार्थी IIT, IIM, NIT, केंद्रीय विश्वविद्यालय व अन्य केंद्रीय संस्थानों में UG/PG, राज्य के भीतर या बाहर। वार्षिक परिवार आय अधिकतम ₹2.5 लाख; अन्य केंद्रीय/राज्य छात्रवृत्ति लेने वाले अपात्र।"
    }
  },
  {
    "scheme": "tn-bc-premier-institution",
    "id": "bc-premier-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://coimbatore.nic.in/educational-scholarship-for-bc-mbc-dnc-students-in-central-educational-institutions-2026-27/",
    "section": "Coimbatore 2026–27 fee reimbursement",
    "checked": "2026-12-29",
    "summary": {
      "en": "Eligible tuition and compulsory fees reimbursed up to ₹2 lakh per year; the cap is not a flat cash award to every student.",
      "ta": "தகுதியான கல்விக் கட்டணம் மற்றும் கட்டாயக் கட்டணங்களுக்கு ஆண்டுக்கு அதிகபட்சம் ₹2 லட்சம். எல்லோருக்கும் முழுத் தொகை நேரடிப் பணம் அல்ல.",
      "hi": "पात्र शिक्षण और अनिवार्य शुल्क पर प्रति वर्ष अधिकतम ₹2 लाख; हर छात्र के लिए पूरी नकद राशि निश्चित नहीं।"
    }
  },
  {
    "scheme": "tn-bc-premier-institution",
    "id": "bc-premier-dates",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://coimbatore.nic.in/educational-scholarship-for-bc-mbc-dnc-students-in-central-educational-institutions-2026-27/",
    "section": "Coimbatore 2026–27 filing dates",
    "checked": "2026-12-29",
    "summary": {
      "en": "Renewal application deadline 31 Oct 2026 and fresh 30 Nov 2026 have passed as of 29 Dec. Even semester fee receipts for this notice are due 15 Jan 2027. That is not a fresh application reopening; confirm extensions separately.",
      "ta": "புதுப்பிப்பு 31 அக்டோபர் 2026, புதிய மனு 30 நவம்பர் 2026 முடிந்தன. இவ்வறிவிப்பின் இரட்டைப் பருவ கட்டண ரசீது 15 ஜனவரி 2027 வரை. புதிய மனு மறுதிறப்பு அல்ல; நீட்டிப்பு தனியாக உறுதி.",
      "hi": "नवीनीकरण 31 अक्टूबर 2026, नए आवेदन 30 नवंबर 2026 समाप्त। इस सूचना के सम सेमेस्टर शुल्क रसीद 15 जनवरी 2027 तक। नया आवेदन फिर खुला नहीं; विस्तार अलग जाँचें।"
    }
  },
  {
    "scheme": "tn-bc-premier-institution",
    "id": "bc-premier-apply",
    "topics": [
      "apply"
    ],
    "url": "https://coimbatore.nic.in/educational-scholarship-for-bc-mbc-dnc-students-in-central-educational-institutions-2026-27/",
    "section": "Coimbatore application source",
    "checked": "2026-12-29",
    "summary": {
      "en": "Obtain the current fresh/renewal form from Directorate of BC Welfare, Directorate of MBC/DNC Welfare, district BC welfare office or official BCW site. Ask the local officer whether a late or future intake is allowed; no current new application promised.",
      "ta": "நடப்பு புதிய/புதுப்பிப்பு படிவம் BC நல இயக்ககம், MBC/DNC இயக்ககம், மாவட்ட BC அலுவலகம் அல்லது அரசு BCW தளத்தில் பெறவும். தாமத/அடுத்த வாய்ப்பை உள்ளூர் அலுவலரிடம் கேளுங்கள்; புதிய மனு உறுதி இல்லை.",
      "hi": "वर्तमान नया/नवीनीकरण फॉर्म BC, MBC/DNC निदेशालय, जिला BC कार्यालय या BCW सरकारी साइट से लें। देर या अगली अवधि स्थानीय अधिकारी से पूछें।"
    }
  },
  {
    "scheme": "tn-tholkudi-fellowship",
    "id": "tholkudi-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tntribalwelfare.tn.gov.in/Pages/TholkudiFellowship.php",
    "section": "Tribal Welfare fellowship conditions",
    "checked": "2026-12-29",
    "summary": {
      "en": "UG, PG, PhD and postdoctoral researchers studying tribal-related subjects. Annual family income of parent, guardian or student must not exceed ₹8 lakh. Not a general scholarship based solely on tribal identity.",
      "ta": "பழங்குடியினர் சார்ந்த பாடங்களில் UG, PG, PhD, பிந்தைய முனைவர் ஆய்வாளர்கள்; பெற்றோர்/பாதுகாவலர்/மாணவர் குடும்ப ஆண்டு வருமானம் ₹8 லட்சத்துக்குள். பழங்குடி அடையாளம் மட்டும் அடிப்படை அல்ல.",
      "hi": "जनजातीय विषयों में UG, PG, PhD और पोस्टडॉक शोधकर्ता; माता-पिता/अभिभावक/विद्यार्थी की वार्षिक परिवार आय अधिकतम ₹8 लाख। केवल जनजातीय पहचान पर सामान्य छात्रवृत्ति नहीं।"
    }
  },
  {
    "scheme": "tn-tholkudi-fellowship",
    "id": "tholkudi-rate",
    "topics": [
      "benefit"
    ],
    "url": "https://tntribalwelfare.tn.gov.in/Pages/TholkudiFellowship.php",
    "section": "Tribal Welfare fellowship rates",
    "checked": "2026-12-29",
    "summary": {
      "en": "UG and PG fellowship ₹10,000 per month for six months. Doctoral and postdoctoral scholars ₹25,000 monthly for three years. Do not conflate duration or tiers.",
      "ta": "UG/PG மாதம் ₹10,000 ஆறு மாதம்; முனைவர் மற்றும் பிந்தைய முனைவர் ஆய்வாளர்களுக்கு மாதம் ₹25,000 மூன்று ஆண்டுகள். கால/தொகுப்பு வேறு.",
      "hi": "UG/PG ₹10,000 प्रति माह छह महीने; डॉक्टोरल और पोस्टडॉक ₹25,000 प्रति माह तीन साल। अवधि और स्तर अलग।"
    }
  },
  {
    "scheme": "tn-tholkudi-fellowship",
    "id": "tholkudi-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tntribalwelfare.tn.gov.in/Pages/TholkudiFellowship.php",
    "section": "Tribal Welfare required documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "The department page says documents are to be prescribed in applicable government guidelines, not a complete published checklist. Ask for current course/research and income evidence requirements; do not guess mandatory documents.",
      "ta": "பொருந்தும் அரசு வழிகாட்டுதலின்படி ஆவணங்கள் எனத் துறை குறிப்பிடுகிறது; முழுப் பட்டியல் இல்லை. நடப்பு பாடம்/ஆய்வு மற்றும் வருமான ஆதாரத் தேவையை கேட்கவும்; கட்டாய ஆவணத்தை ஊகிக்க வேண்டாம்.",
      "hi": "विभाग लागू सरकारी दिशानिर्देशों के अनुसार दस्तावेज़ बताता है; पूर्ण सूची नहीं। पाठ्यक्रम/शोध व आय प्रमाण की वर्तमान आवश्यकताएँ पूछें, अनुमान न लगाएँ।"
    }
  },
  {
    "scheme": "tn-tholkudi-fellowship",
    "id": "tholkudi-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tntribalwelfare.tn.gov.in/Pages/TholkudiFellowship.php",
    "section": "Tribal Welfare contact",
    "checked": "2026-12-29",
    "summary": {
      "en": "Contact Director of Tribal Welfare, Chennai 600005 or concerned District Adi Dravidar and Tribal Welfare Officer for current call, form and guideline. No verified current application deadline on this page.",
      "ta": "சென்னை 600005 பழங்குடியினர் நல இயக்குநர் அல்லது மாவட்ட ஆதிதிராவிடர்/பழங்குடி நல அலுவலரிடம் நடப்பு அழைப்பு, படிவம், வழிகாட்டுதல் கேளுங்கள். இப்பக்கத்தில் உறுதியான விண்ணப்ப முடிவு தேதி இல்லை.",
      "hi": "जनजातीय कल्याण निदेशक, चेन्नई 600005 या संबंधित जिला आदि द्रविड़ एवं जनजातीय अधिकारी से वर्तमान कॉल, फॉर्म, निर्देश पूछें। पृष्ठ पर वर्तमान अंतिम तारीख नहीं।"
    }
  },
  {
    "scheme": "tn-free-bicycle",
    "id": "bicycle-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://bcw.tn.gov.in/sub_page/9",
    "section": "Directorate BC Welfare bicycle eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Boys and girls of all communities studying Class XI in Tamil Nadu government, government-aided or partially aided schools. No parental income ceiling; free bus-pass recipients may also receive bicycles.",
      "ta": "அனைத்து சமூகங்களின் ஆண்/பெண் 11ஆம் வகுப்பு மாணவர்கள், தமிழக அரசு/அரசு உதவிபெறும்/பகுதி உதவிபெறும் பள்ளிகள். பெற்றோர் வருமான வரம்பில்லை; இலவச பேருந்து அட்டை பயனாளிக்கும் மிதிவண்டி பெறலாம்.",
      "hi": "तमिलनाडु सरकारी/सहायता प्राप्त/आंशिक सहायता स्कूल में कक्षा XI के सभी समुदायों के छात्र-छात्राएँ; अभिभावक आय सीमा नहीं। निःशुल्क बस पासधारक भी पात्र।"
    }
  },
  {
    "scheme": "tn-free-bicycle",
    "id": "bicycle-exclusion",
    "topics": [
      "eligibility"
    ],
    "url": "https://bcw.tn.gov.in/sub_page/9",
    "section": "Directorate BC Welfare exclusions",
    "checked": "2026-12-29",
    "summary": {
      "en": "Students in hostels inside their school premises and students at residential schools are excluded. Verify the institution and hostel status with the school; do not infer from age.",
      "ta": "பள்ளி வளாக விடுதியில் உள்ள மாணவர்கள் மற்றும் குடியிருப்புப் பள்ளி மாணவர்கள் விலக்கு. பள்ளி/விடுதி நிலையை பள்ளியில் உறுதி; வயது மட்டும் போதாது.",
      "hi": "स्कूल परिसर के छात्रावास और आवासीय स्कूल के विद्यार्थी अपात्र। संस्था और छात्रावास स्थिति स्कूल से जाँचें; केवल उम्र पर्याप्त नहीं।"
    }
  },
  {
    "scheme": "tn-free-bicycle",
    "id": "bicycle-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://bcw.tn.gov.in/sub_page/9",
    "section": "Directorate BC Welfare distribution",
    "checked": "2026-12-29",
    "summary": {
      "en": "Annual distribution of a bicycle in kind for eligible Class XI students, not an unconditional cash grant.",
      "ta": "தகுதியான 11ஆம் வகுப்பு மாணவர்களுக்கு ஆண்டுதோறும் மிதிவண்டி பொருளாக வழங்கல்; நிபந்தனையற்ற பணம் அல்ல.",
      "hi": "पात्र कक्षा XI विद्यार्थियों को वार्षिक साइकिल वितरण; बिना शर्त नकद राशि नहीं।"
    }
  },
  {
    "scheme": "tn-free-bicycle",
    "id": "bicycle-apply",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://bcw.tn.gov.in/sub_page/9",
    "section": "Directorate BC Welfare school route",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ask the school office to confirm Class XI enrollment, school category and residential-hostel exclusion and how its distribution list is prepared. The department page does not list a citizen application or exact document checklist.",
      "ta": "11ஆம் வகுப்பு பதிவு, பள்ளி வகை, விடுதி விலக்கு மற்றும் விநியோகப் பட்டியல் குறித்து பள்ளி அலுவலகத்தில் உறுதி செய்யுங்கள். தனி குடிமக்கள் மனு அல்லது முழு ஆவணப் பட்டியல் இல்லை.",
      "hi": "कक्षा XI नामांकन, स्कूल श्रेणी, छात्रावास अपवर्जन व वितरण सूची स्कूल कार्यालय से जाँचें। विभाग पृष्ठ नागरिक आवेदन या पूरी दस्तावेज़ सूची नहीं देता।"
    }
  },
  {
    "scheme": "tn-rural-girls-incentive",
    "id": "rural-girls-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.bcmbcmw.tn.gov.in/pdf/bcmbc_e_pn_2023_24.pdf#page=38",
    "section": "2023–24 state policy note section 8",
    "checked": "2026-12-29",
    "summary": {
      "en": "MBC/DNC girls studying Classes III–VI in rural areas; parental annual income limit raised from ₹72,000 to ₹1 lakh from 2021–22. Confirm current rural school status and any later revision; older district pages may still show ₹72,000.",
      "ta": "கிராமப்புற III–VI வகுப்புகளில் படிக்கும் MBC/DNC மாணவிகள்; 2021–22 முதல் பெற்றோர் ஆண்டு வருமான வரம்பு ₹72,000லிருந்து ₹1 லட்சம் உயர்வு. நடப்பு பள்ளி/புதிய திருத்தம் உறுதி; பழைய மாவட்டப் பக்கங்களில் ₹72,000 இருக்கலாம்.",
      "hi": "ग्रामीण कक्षा III–VI की MBC/DNC छात्राएँ; 2021–22 से अभिभावक आय सीमा ₹72,000 से ₹1 लाख। वर्तमान ग्रामीण स्कूल और बाद का संशोधन जाँचें; पुराने जिला पृष्ठ ₹72,000 बता सकते हैं।"
    }
  },
  {
    "scheme": "tn-rural-girls-incentive",
    "id": "rural-girls-rate",
    "topics": [
      "benefit"
    ],
    "url": "https://www.bcmbcmw.tn.gov.in/pdf/bcmbc_e_pn_2023_24.pdf#page=38",
    "section": "2023–24 state policy note",
    "checked": "2026-12-29",
    "summary": {
      "en": "₹500 per year for eligible students in Standards III to V; ₹1,000 per year in Standard VI. This is distinct from PM-YASASVI for Classes IX–X.",
      "ta": "III–V வகுப்பு ஆண்டுக்கு ₹500; VI வகுப்பு ஆண்டுக்கு ₹1,000. IX–X PM-YASASVI திட்டத்திலிருந்து வேறு.",
      "hi": "कक्षा III–V प्रति वर्ष ₹500; VI में ₹1,000। IX–X PM-YASASVI से अलग।"
    }
  },
  {
    "scheme": "tn-rural-girls-incentive",
    "id": "rural-girls-apply",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://tenkasi.nic.in/department-of-backward-classes-and-most-backward-classes-and-minorities-welfare/",
    "section": "District scheme description",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ask the school and District Backward Classes/MBC Welfare Office to confirm rural enrollment, category and current income proof. No full application document checklist or current window is specified in the linked scheme descriptions.",
      "ta": "கிராமப்புற பள்ளிப் பதிவு, சமூகம், நடப்பு வருமான ஆதாரம் பள்ளி மற்றும் மாவட்ட BC/MBC அலுவலகத்தில் உறுதி செய்யவும். இணைத்த திட்ட விவரங்களில் முழு மனு ஆவணம்/நடப்பு காலம் இல்லை.",
      "hi": "ग्रामीण नामांकन, समुदाय, वर्तमान आय प्रमाण स्कूल और जिला BC/MBC कार्यालय से जाँचें। संदर्भित कार्यक्रम विवरण में पूरी दस्तावेज़ सूची या वर्तमान अवधि नहीं।"
    }
  },
  {
    "scheme": "tn-rural-girls-incentive",
    "id": "rural-girls-purpose",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://www.bcmbcmw.tn.gov.in/pdf/bcmbc_e_pn_2023_24.pdf#page=38",
    "section": "State purpose",
    "checked": "2026-12-29",
    "summary": {
      "en": "The incentive is for reducing primary-school dropout among eligible rural MBC/DNC girl students, not general financial assistance for all women or older students.",
      "ta": "தகுதியான கிராம MBC/DNC மாணவிகளின் ஆரம்பப் பள்ளி இடைநிற்றலைக் குறைக்க உதவி; அனைத்து பெண்கள்/மூத்த மாணவருக்கான பொதுப் பண உதவி அல்ல.",
      "hi": "पात्र ग्रामीण MBC/DNC बालिकाओं के प्राथमिक शिक्षा ड्रॉपआउट कम करने हेतु; सभी महिलाओं या बड़ी छात्राओं का सामान्य अनुदान नहीं।"
    }
  },
  {
    "scheme": "tn-yasasvi-prematric-girls",
    "id": "yasasvi-girls-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "BCW current PM-YASASVI pre-matric",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC girls in Classes IX and X in government schools; parental annual income at most ₹2.5 lakh. The state page specifically describes this route for girls, not college students.",
      "ta": "அரசுப் பள்ளி IX–X BC/MBC/DNC மாணவிகள்; பெற்றோர் ஆண்டு வருமானம் ₹2.5 லட்சத்துக்குள். இது மாணவிகளுக்கான குறிப்பிட்ட வழி; கல்லூரி மாணவர் அல்ல.",
      "hi": "सरकारी स्कूल कक्षा IX–X की BC/MBC/DNC छात्राएँ; अभिभावक वार्षिक आय अधिकतम ₹2.5 लाख। यह बालिकाओं हेतु विशिष्ट मार्ग, कॉलेज छात्रों हेतु नहीं।"
    }
  },
  {
    "scheme": "tn-yasasvi-prematric-girls",
    "id": "yasasvi-girls-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "BCW current scheme amount",
    "checked": "2026-12-29",
    "summary": {
      "en": "Annual ₹4,000 scholarship deposited into eligible student bank account. Union and state funding ratio 60:40; not a monthly amount.",
      "ta": "தகுதியான மாணவியின் வங்கி கணக்கில் ஆண்டுக்கு ₹4,000 உதவித்தொகை. மத்திய/மாநில நிதி 60:40; மாதத் தொகை அல்ல.",
      "hi": "पात्र छात्रा के बैंक खाते में वार्षिक ₹4,000। केंद्र/राज्य निधि 60:40; मासिक राशि नहीं।"
    }
  },
  {
    "scheme": "tn-yasasvi-prematric-girls",
    "id": "yasasvi-girls-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "BCW pre-matric eligibility and DBT",
    "checked": "2026-12-29",
    "summary": {
      "en": "Current page lists school class, community, parental income and bank deposit route but no full pre-matric document checklist; confirm current records through school/BC welfare office. Do not reuse a college UMIS checklist automatically.",
      "ta": "பள்ளி வகுப்பு, சமூகம், பெற்றோர் வருமானம், வங்கிப் பதிவு வழி குறிப்பிடுகிறது; முழு பள்ளி ஆவணப் பட்டியல் இல்லை. பள்ளி/BC அலுவலகத்தில் உறுதி; கல்லூரி UMIS பட்டியலை இங்கு தானாகப் பயன்படுத்த வேண்டாம்.",
      "hi": "वर्तमान पृष्ठ कक्षा, समुदाय, अभिभावक आय और बैंक जमा बताता है, पूरी पूर्व-मैट्रिक सूची नहीं। स्कूल/BC कार्यालय से जाँचें; कॉलेज UMIS सूची स्वतः न लगाएँ।"
    }
  },
  {
    "scheme": "tn-yasasvi-prematric-girls",
    "id": "yasasvi-girls-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "BCW program access",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ask the head of the government school or District BC Welfare Office for student registration and the current school application cycle. No dated current pre-matric deadline is stated on this page.",
      "ta": "பள்ளி தலைமையாசிரியர் அல்லது மாவட்ட BC அலுவலகத்தில் மாணவர் பதிவு, நடப்பு பள்ளி விண்ணப்ப காலம் கேளுங்கள். இப்பக்கத்தில் நடப்பு முன்மெட்ரிக் முடிவு தேதி இல்லை.",
      "hi": "सरकारी स्कूल प्रधान या जिला BC कार्यालय से विद्यार्थी पंजीकरण व वर्तमान स्कूल अवधि पूछें। इस पृष्ठ पर वर्तमान पूर्व-मैट्रिक अंतिम तारीख नहीं।"
    }
  },
  {
    "scheme": "tn-mtc-free-student-pass",
    "id": "mtc-free-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://mtcbus.tn.gov.in/Home/students/14",
    "section": "MTC student free pass eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Classes I–XII in government-recognised schools, along with government ITIs, government Arts and Science colleges, and government polytechnics, in MTC service area. Confirm recognised institution and route; not every private college.",
      "ta": "அரசு அங்கீகாரம் பெற்ற பள்ளி I–XII, அரசு ITI, அரசு கலை/அறிவியல் கல்லூரி, அரசு பாலிடெக்னிக் MTC சேவைப் பகுதி. நிறுவனம் மற்றும் பாதை உறுதி; எல்லா தனியார் கல்லூரியும் அல்ல.",
      "hi": "सरकारी मान्यता स्कूल I–XII, सरकारी ITI, सरकारी कला-विज्ञान कॉलेज, सरकारी पॉलिटेक्निक MTC सेवा क्षेत्र में। संस्था व मार्ग जाँचें; हर निजी कॉलेज नहीं।"
    }
  },
  {
    "scheme": "tn-mtc-free-student-pass",
    "id": "mtc-free-route",
    "topics": [
      "benefit"
    ],
    "url": "https://mtcbus.tn.gov.in/Home/students/14",
    "section": "MTC covered travel",
    "checked": "2026-12-29",
    "summary": {
      "en": "Home to school/college and return all days during validity, ordinary/express/deluxe buses; not night service or air-conditioned buses. Not open-ended statewide free travel.",
      "ta": "செல்லுபடி நாள்களில் வீடு–பள்ளி/கல்லூரி சென்று வர சாதாரண/எக்ஸ்பிரஸ்/டீலக்ஸ் பேருந்து; இரவுச் சேவை/AC இல்லை. மாநிலம் முழுவதும் கட்டற்ற இலவசப் பயணம் அல்ல.",
      "hi": "वैधता में घर से स्कूल/कॉलेज व वापसी, साधारण/एक्सप्रेस/डीलक्स; रात या AC नहीं। पूरे राज्य में असीमित मुफ्त यात्रा नहीं।"
    }
  },
  {
    "scheme": "tn-mtc-free-student-pass",
    "id": "mtc-free-dates",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://mtcbus.tn.gov.in/Home/students/14",
    "section": "MTC annual pass period",
    "checked": "2026-12-29",
    "summary": {
      "en": "Published issue period 15 June–30 November; validity 15 June–30 April. Ask school or MTC about a late issue or next cycle; do not claim late issue is assured.",
      "ta": "அட்டை வழங்கும் காலம் ஜூன்15–நவம்பர்30; செல்லுபடி ஜூன்15–ஏப்ரல்30. தாமதம்/அடுத்த காலம் பள்ளி அல்லது MTCயில் உறுதி; தாமத அட்டை உறுதி அல்ல.",
      "hi": "जारी अवधि 15 जून–30 नवंबर; वैधता 15 जून–30 अप्रैल। देर या अगले चक्र के लिए स्कूल/MTC से पूछें, देर से जारी होने की गारंटी नहीं।"
    }
  },
  {
    "scheme": "tn-mtc-free-student-pass",
    "id": "mtc-free-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://mtcbus.tn.gov.in/asset/docs/schoolfreebuspass_instruction.pdf#page=1",
    "section": "MTC instructions to schools items 1–13",
    "checked": "2026-12-29",
    "summary": {
      "en": "School-issued application, student photo, full address and nearest home/school bus stops; school head certifies, submits electronic list and collects with delivery challan. Confirm current photo method with school; the website describes school-based online photography.",
      "ta": "பள்ளி வழங்கும் மனு, மாணவர் படம், முழு முகவரி, வீடு/பள்ளி அருகிலுள்ள பேருந்து நிறுத்தம்; தலைமையாசிரியர் உறுதி, மின்பட்டியல் சமர்ப்பிப்பு, டெலிவரி சலான் மூலம் அட்டை பெறுதல். நடப்பு புகைப்பட முறை பள்ளியில் உறுதி.",
      "hi": "स्कूल का आवेदन, विद्यार्थी फोटो, पूरा पता, घर/स्कूल के निकट बस स्टॉप; प्रधान प्रमाणित कर इलेक्ट्रॉनिक सूची जमा, डिलीवरी चालान से पास लेते हैं। वर्तमान फोटो प्रक्रिया स्कूल से जाँचें।"
    }
  },
  {
    "scheme": "tn-mtc-college-concession",
    "id": "mtc-college-benefit",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://mtcbus.tn.gov.in/Home/students/14",
    "section": "MTC student concession ticket",
    "checked": "2026-12-29",
    "summary": {
      "en": "50% point-to-point student concession ticket for eligible college students on MTC route. Verify enrollment and route with college concession-pass officer; it is not a free or statewide pass.",
      "ta": "MTC பாதையில் தகுதியான கல்லூரி மாணவருக்கு 50% குறிப்பிட்ட இடப் பயணச் சலுகை. கல்லூரி பொறுப்பாளரிடம் பதிவு/பாதை உறுதி; இலவசம் அல்லது மாநிலம் முழு அட்டை அல்ல.",
      "hi": "MTC मार्ग पर पात्र कॉलेज छात्र को 50% पॉइंट-टू-पॉइंट रियायत। कॉलेज अधिकारी से नामांकन/मार्ग जाँचें; मुफ्त या राज्यव्यापी पास नहीं।"
    }
  },
  {
    "scheme": "tn-mtc-college-concession",
    "id": "mtc-college-apply",
    "topics": [
      "apply"
    ],
    "url": "https://mtcbus.tn.gov.in/Home/students/14",
    "section": "MTC first month and renewals",
    "checked": "2026-12-29",
    "summary": {
      "en": "Institution handles application, registration and first monthly Point-to-Point card; later monthly cards are issued directly at MTC sales counters. Follow renewal date printed on student ID card.",
      "ta": "முதல் மாத விண்ணப்பம், பதிவு, Point-to-Point அட்டை கல்வி நிறுவனம் வழியாக; பிற மாத அட்டைகள் MTC விற்பனை நிலையத்தில். மாணவர் அட்டையில் உள்ள புதுப்பிப்பு தேதி பின்பற்றவும்.",
      "hi": "प्रथम माह आवेदन, पंजीकरण व पॉइंट-टू-पॉइंट कार्ड संस्था से; बाद के महीने कार्ड MTC बिक्री काउंटर से। छात्र ID पर मुद्रित नवीनीकरण तारीख देखें।"
    }
  },
  {
    "scheme": "tn-mtc-college-concession",
    "id": "mtc-college-dates",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://mtcbus.tn.gov.in/Home/students/14",
    "section": "MTC monthly issue period",
    "checked": "2026-12-29",
    "summary": {
      "en": "Concession tickets issued 1st–13th each month; validity 11th of month to 10th of the next. Confirm counter availability and route fare with MTC.",
      "ta": "மாதம் 1–13 அட்டை வழங்கல்; செல்லுபடி 11 முதல் அடுத்த மாதம்10 வரை. நிலைய நேரம், பாதைக் கட்டணம் MTCயில் உறுதி.",
      "hi": "हर महीने 1–13 रियायती टिकट जारी; वैधता 11 से अगले माह 10 तक। काउंटर उपलब्धता और मार्ग किराया MTC से जाँचें।"
    }
  },
  {
    "scheme": "tn-mtc-college-concession",
    "id": "mtc-college-docs",
    "topics": [
      "documents"
    ],
    "url": "https://mtcbus.tn.gov.in/Home/students/14",
    "section": "MTC registration and ID",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use the institution’s concession application and student ID for renewals. If ID is lost or address changes, contact the college concession officer. No complete extra certificate checklist on the public page.",
      "ta": "கல்லூரி சலுகை மனு, புதுப்பிப்புக்கு மாணவர் அடையாள அட்டை. அட்டை தொலைந்தால்/முகவரி மாறினால் பொறுப்பாளரிடம். கூடுதல் சான்றுகளின் முழுப் பட்டியல் இல்லை.",
      "hi": "संस्था रियायत आवेदन और नवीनीकरण हेतु छात्र ID। ID खोने या पता बदलने पर कॉलेज अधिकारी से संपर्क। अतिरिक्त प्रमाणों की पूर्ण सूची नहीं।"
    }
  },
  {
    "scheme": "tn-govt-polytechnic-waiver",
    "id": "poly-waiver-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://dte.tn.gov.in/schemes-polytechnic-students?s=2025",
    "section": "DoTE government polytechnic tuition scheme",
    "checked": "2026-12-29",
    "summary": {
      "en": "All students studying in Tamil Nadu government polytechnic colleges. It is institution-specific; do not assume government-aided or self-financing polytechnics are automatically included.",
      "ta": "தமிழக அரசு பாலிடெக்னிக் கல்லூரியில் படிக்கும் அனைத்து மாணவர்களுக்கும். அரசு உதவிபெறும்/சுயநிதி பாலிடெக்னிக்கில் தானாக கிடைக்கும் என ஊகிக்க வேண்டாம்.",
      "hi": "तमिलनाडु सरकारी पॉलिटेक्निक के सभी विद्यार्थी। संस्था-विशिष्ट; सरकारी सहायता प्राप्त या निजी स्वयं-वित्त संस्थान स्वतः शामिल न मानें।"
    }
  },
  {
    "scheme": "tn-govt-polytechnic-waiver",
    "id": "poly-waiver-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://dte.tn.gov.in/schemes-polytechnic-students?s=2025",
    "section": "DoTE tuition waiver and bus pass",
    "checked": "2026-12-29",
    "summary": {
      "en": "Tuition fee waiver of ₹2,500 per year plus a free bus pass for government polytechnic students. Not a general stipend or waiver of all fees.",
      "ta": "அரசு பாலிடெக்னிக் மாணவருக்கு ஆண்டுக்கு ₹2,500 கல்விக் கட்டண விலக்கு மற்றும் இலவச பேருந்து அட்டை. பொதுவான ஊக்கத்தொகை அல்லது எல்லாக் கட்டண விலக்கு அல்ல.",
      "hi": "सरकारी पॉलिटेक्निक विद्यार्थियों को प्रति वर्ष ₹2,500 शिक्षण शुल्क छूट और मुफ्त बस पास। सामान्य वजीफा या सभी फीस माफी नहीं।"
    }
  },
  {
    "scheme": "tn-govt-polytechnic-waiver",
    "id": "poly-waiver-docs",
    "topics": [
      "documents"
    ],
    "url": "https://dte.tn.gov.in/schemes-polytechnic-students?s=2025",
    "section": "DoTE source scope",
    "checked": "2026-12-29",
    "summary": {
      "en": "DoTE welfare page does not publish a complete separate waiver application checklist. Ask college about course enrollment/ID, fee record and bus-pass requirements. Do not reuse income/community proof from unrelated post-matric scholarship.",
      "ta": "DoTE பக்கம் தனி கட்டண விலக்கு முழு ஆவணப் பட்டியல் தரவில்லை. கல்லூரியில் படிப்பு பதிவு/ID, கட்டணப் பதிவு, பேருந்து அட்டைத் தேவை குறித்து கேளுங்கள். வேறு உதவித்தொகை வருமான/சமூகச் சான்றை இங்கு ஊகிக்க வேண்டாம்.",
      "hi": "DoTE पृष्ठ अलग शुल्क छूट की पूरी आवेदन सूची नहीं देता। कॉलेज से नामांकन/ID, शुल्क रिकॉर्ड और बस पास आवश्यकताएँ पूछें। असंबंधित छात्रवृत्ति के आय/समुदाय प्रमाण न मानें।"
    }
  },
  {
    "scheme": "tn-govt-polytechnic-waiver",
    "id": "poly-waiver-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://dte.tn.gov.in/schemes-polytechnic-students?s=2025",
    "section": "DoTE institution route",
    "checked": "2026-12-29",
    "summary": {
      "en": "Confirm government college enrollment using the official DoTE college directory, then ask the college office to apply the tuition waiver and arrange bus pass. No universal citizen portal deadline specified for this support.",
      "ta": "DoTE அரசு கல்லூரிப் பட்டியலில் பதிவை உறுதி செய்து கட்டண விலக்கு, பேருந்து அட்டை ஏற்பாடு கல்லூரி அலுவலகத்தில் கேளுங்கள். பொதுவான குடிமக்கள் தள விண்ணப்ப முடிவு தேதி இல்லை.",
      "hi": "आधिकारिक DoTE कॉलेज सूची में सरकारी संस्थान की पुष्टि कर शुल्क छूट और बस पास कॉलेज कार्यालय से लें। इसके लिए सार्वभौमिक नागरिक पोर्टल की अंतिम तारीख नहीं।"
    }
  },
  {
    "scheme": "tn-career-study-circle",
    "id": "study-circle-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://tamilnaducareerservices.tn.gov.in/vle/faq",
    "section": "Career Services FAQ — intended users",
    "checked": "2026-12-29",
    "summary": {
      "en": "Government competitive exam aspirants can use the state Virtual Learning Portal for preparation; district in-person coaching depends on announced schedules. No guaranteed job or exam eligibility.",
      "ta": "அரசுப் போட்டித்தேர்வுக்குத் தயாராகும் மாணவர்கள்/இளைஞர்கள் மாநில மெய்நிகர் கற்றல் தளத்தைப் பயன்படுத்தலாம்; மாவட்ட நேரடி பயிற்சி அட்டவணைக்கு உட்பட்டது. வேலை அல்லது தேர்வு தகுதி உறுதி இல்லை.",
      "hi": "सरकारी प्रतियोगी परीक्षा अभ्यर्थी राज्य वर्चुअल पोर्टल उपयोग कर सकते हैं; जिला प्रत्यक्ष कक्षा घोषित कार्यक्रम पर निर्भर। नौकरी या परीक्षा पात्रता की गारंटी नहीं।"
    }
  },
  {
    "scheme": "tn-career-study-circle",
    "id": "study-circle-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://tamilnaducareerservices.tn.gov.in/vle/faq",
    "section": "Career Services FAQ — learning resources",
    "checked": "2026-12-29",
    "summary": {
      "en": "Free virtual study resources in Tamil and English, mock tests and updates from Tamil Nadu Employment and Training Department. District study circle availability is confirmed separately.",
      "ta": "தமிழ்/ஆங்கிலத்தில் இலவச மெய்நிகர் பாடக்குறிப்பு, மாதிரித் தேர்வு, தமிழ்நாடு வேலைவாய்ப்பு மற்றும் பயிற்சித் துறை புதுப்பிப்புகள்; மாவட்ட பயிற்சி கிடைப்பது தனியாக உறுதி.",
      "hi": "तमिल/अंग्रेजी में मुफ्त वर्चुअल अध्ययन, मॉक टेस्ट व तमिलनाडु रोजगार प्रशिक्षण विभाग अपडेट। जिला स्टडी सर्किल उपलब्धता अलग जाँचें।"
    }
  },
  {
    "scheme": "tn-career-study-circle",
    "id": "study-circle-required",
    "topics": [
      "documents"
    ],
    "url": "https://tamilnaducareerservices.tn.gov.in/Registration/vle_candidate_register",
    "section": "Current candidate registration required fields",
    "checked": "2026-12-29",
    "summary": {
      "en": "Online registration asks for name, gender, date of birth, community/disability fields, mobile/email, district/address/PIN, education and username/password. Aadhaar number, ration-card number and employment-registration number are expressly optional; only enter official portal details there, not JanMitra.",
      "ta": "இணையப் பதிவு: பெயர், பாலினம், பிறந்த தேதி, சமூக/மாற்றுத்திறன் விவரம், கைபேசி/மின்னஞ்சல், மாவட்டம்/முகவரி/PIN, கல்வி, பயனர் பெயர்/கடவுச்சொல். ஆதார், குடும்ப அட்டை, வேலைவாய்ப்புப் பதிவு எண் விருப்பமானவை. JanMitraவில் தர வேண்டாம்.",
      "hi": "ऑनलाइन पंजीकरण: नाम, लिंग, जन्मतिथि, समुदाय/दिव्यांगता, मोबाइल/ईमेल, जिला/पता/PIN, शिक्षा, यूज़रनाम/पासवर्ड। आधार नंबर, राशन नंबर, रोजगार पंजीकरण नंबर स्पष्टतः वैकल्पिक। JanMitra में न दें।"
    }
  },
  {
    "scheme": "tn-career-study-circle",
    "id": "study-circle-apply",
    "topics": [
      "apply"
    ],
    "url": "https://tamilnaducareerservices.tn.gov.in/Registration/vle_candidate_register",
    "section": "Current candidate portal training preference",
    "checked": "2026-12-29",
    "summary": {
      "en": "Open Register as Candidate, complete the official form and choose one training category including competitive-exam coaching. Training preference can be changed after login. Existing registrants sign in; district in-person classes may require separate enrollment.",
      "ta": "Register as Candidate திறந்து அரசு படிவத்தைப் பூர்த்தி செய்து போட்டித்தேர்வு பயிற்சி உள்ளிட்ட ஒரு வகையைத் தேர்வு. உள்நுழைந்தபின் விருப்பத்தை மாற்றலாம். ஏற்கெனவே பதிவாளர் உள்நுழையவும்; மாவட்ட நேரடி வகுப்புக்கு தனிப்பதிவு இருக்கலாம்.",
      "hi": "Register as Candidate खोलें, सरकारी फॉर्म भरें, प्रतियोगी परीक्षा समेत एक प्रशिक्षण श्रेणी चुनें। लॉगिन बाद पसंद बदल सकते हैं। मौजूदा पंजीकृत लॉगिन करें; जिला प्रत्यक्ष कक्षा अलग नामांकन माँग सकती है।"
    }
  },
  {
    "scheme": "tn-career-study-circle",
    "id": "study-circle-video",
    "topics": [
      "apply"
    ],
    "url": "https://www.youtube.com/watch?v=OM-hMp2dzeA",
    "section": "Tamil Nadu Career Services Employment official registration tutorial 23 Apr 2025",
    "checked": "2026-12-29",
    "summary": {
      "en": "Original department channel demonstrates Virtual Learning Portal registration. The link is an official video source, not a fabricated animation or proof of current class availability. Follow current portal form if details differ.",
      "ta": "தமிழகத் துறை அசல் காணொளி மெய்நிகர் கற்றல் பதிவு முறையை விளக்குகிறது. அதிகாரப்பூர்வ காணொளி இணைப்பு; உருவாக்கப்பட்ட போலி வீடியோ அல்லது நடப்பு வகுப்பு உறுதி அல்ல. விவரங்கள் மாறினால் நடப்பு தளத்தைப் பின்பற்றவும்.",
      "hi": "विभाग का मूल चैनल वर्चुअल लर्निंग पोर्टल पंजीकरण दिखाता है। आधिकारिक वीडियो लिंक है, बनाया हुआ नकली वीडियो या वर्तमान कक्षा की गारंटी नहीं। बदलाव पर वर्तमान फॉर्म मानें।"
    }
  },
  {
    "scheme": "tn-iniya-illam",
    "id": "iniya-prior-benefit",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.tnadw.tn.gov.in/schemes/iniya-illam",
    "section": "Directorate alternate official detailed scheme page",
    "checked": "2026-12-29",
    "summary": {
      "en": "The detailed Directorate page additionally says the family must not have already benefited from another house-construction scheme. It lists priority for women-headed households, widows, persons with disabilities, seniors and extremely poor families. Verify current rules; priority not approval.",
      "ta": "விரிவான இயக்ககப் பக்கம் வேறு வீடு கட்டும் திட்டப் பயன் ஏற்கெனவே பெறக்கூடாது என்கிறது. பெண் தலைமைக் குடும்பம், விதவை, மாற்றுத்திறனாளி, முதியோர், மிகவும் வறிய குடும்பங்களுக்கு முன்னுரிமை. நடப்பு விதி உறுதி; முன்னுரிமை ஒப்புதல் அல்ல.",
      "hi": "विस्तृत निदेशालय पृष्ठ अन्य आवास निर्माण योजना का पूर्व लाभ नहीं कहता है। महिला-प्रधान, विधवा, दिव्यांग, वरिष्ठ व अत्यंत गरीब परिवार प्राथमिकता। नियम जाँचें; प्राथमिकता मंजूरी नहीं।"
    }
  },
  {
    "scheme": "tn-iniya-illam",
    "id": "iniya-details",
    "topics": [
      "benefit",
      "apply"
    ],
    "url": "https://www.tnadw.tn.gov.in/schemes/iniya-illam",
    "section": "Directorate detailed programme and application",
    "checked": "2026-12-29",
    "summary": {
      "en": "The detailed directorate page plans 5,000 concrete houses in 2026–27; one family registration obtains a family identification number, then community/income certificates and e-Patta details are uploaded. Do this only on the official government service; do not assume an individual grant amount.",
      "ta": "விரிவான பக்கத்தில் 2026–27ல் 5,000 கான்கிரீட் வீடுகள் திட்டமிடல்; ஒருமுறை குடும்பப் பதிவு மூலம் குடும்ப அடையாள எண், பின் சாதி/வருமானச் சான்று, மின் பட்டா விவரம் பதிவேற்றம். அரசு தளத்தில் மட்டும்; தனிநபர் மானியத் தொகையை ஊகிக்க வேண்டாம்.",
      "hi": "विस्तृत पृष्ठ 2026–27 में 5,000 पक्के घर की योजना बताता है; एक बार परिवार पंजीकरण से परिवार ID, फिर समुदाय/आय प्रमाण व ई-पट्टा विवरण अपलोड। केवल सरकारी सेवा पर; व्यक्तिगत अनुदान राशि न मानें।"
    }
  },
  {
    "scheme": "tn-innuyir-kaappom-48",
    "id": "nk48-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://docs.cmchistn.com/circular/G.O.%20%28D%29%20No.1110%20Innuyir%20Kappom-%20Nammai%20Kakkum%2048%20Extended%20the%20scheme%20under%20assurance%20mode%20for%20policy%20Year%202025-2027.pdf#page=1",
    "section": "GO(D)1110 paragraphs 1–3",
    "checked": "2026-12-29",
    "summary": {
      "en": "Road traffic accident victims within Tamil Nadu are covered in the first 48 hours, regardless of whether they hold CMCHIS card. Scheme covers approved care for the accident; do not infer from age, occupation or income.",
      "ta": "தமிழகத்தில் சாலை விபத்தில் பாதிக்கப்பட்டவருக்கு முதல் 48 மணிநேரத்தில் CMCHIS அட்டை இருந்தாலும் இல்லாவிட்டாலும் திட்டம் பொருந்தும். விபத்திற்கான அங்கீகரிக்கப்பட்ட சிகிச்சை; வயது/தொழில்/வருமானத்தை வைத்து ஊகிக்க வேண்டாம்.",
      "hi": "तमिलनाडु में सड़क दुर्घटना पीड़ितों को पहले 48 घंटे CMCHIS कार्ड हो या न हो शामिल। दुर्घटना के स्वीकृत इलाज हेतु; आयु, पेशा, आय से अनुमान नहीं।"
    }
  },
  {
    "scheme": "tn-innuyir-kaappom-48",
    "id": "nk48-cover",
    "topics": [
      "benefit"
    ],
    "url": "https://docs.cmchistn.com/circular/G.O.%20%28D%29%20No.1110%20Innuyir%20Kappom-%20Nammai%20Kakkum%2048%20Extended%20the%20scheme%20under%20assurance%20mode%20for%20policy%20Year%202025-2027.pdf#page=1",
    "section": "GO(D)1110 paragraph 3",
    "checked": "2026-12-29",
    "summary": {
      "en": "Cashless coverage up to ₹2 lakh per individual for the 101 designated damage-control treatment procedures at empanelled hospitals. A medical team assesses the applicable procedure; not ₹2 lakh cash or unlimited treatment.",
      "ta": "இணைந்த மருத்துவமனைகளில் நிர்ணயிக்கப்பட்ட 101 அவசர சிகிச்சை முறைகளுக்கு நபருக்கு அதிகபட்சம் ₹2 லட்சம் பணமில்லா சிகிச்சை. பொருந்தும் முறையை மருத்துவக் குழு தீர்மானிக்கும்; ₹2 லட்சம் பணம் அல்லது வரம்பில்லா சிகிச்சை அல்ல.",
      "hi": "सूचीबद्ध अस्पतालों में 101 निर्धारित उपचार प्रक्रियाओं के लिए प्रति व्यक्ति ₹2 लाख तक नकदरहित कवर। चिकित्सक उपयुक्त प्रक्रिया तय करता है; ₹2 लाख नकद या असीमित इलाज नहीं।"
    }
  },
  {
    "scheme": "tn-innuyir-kaappom-48",
    "id": "nk48-period",
    "topics": [
      "status"
    ],
    "url": "https://docs.cmchistn.com/circular/G.O.%20%28D%29%20No.1110%20Innuyir%20Kappom-%20Nammai%20Kakkum%2048%20Extended%20the%20scheme%20under%20assurance%20mode%20for%20policy%20Year%202025-2027.pdf#page=1",
    "section": "GO(D)1110 paragraphs 5–6",
    "checked": "2026-12-29",
    "summary": {
      "en": "Government order dated 7 October 2025 extended the assurance policy period from 11 January 2025 through 10 January 2027. This administrative policy period is not a patient application deadline. Check subsequent orders after 10 January 2027.",
      "ta": "7 அக்டோபர் 2025 அரசாணை 11 ஜனவரி 2025 முதல் 10 ஜனவரி 2027 வரை திட்டக் காப்புறுதி காலத்தை நீட்டித்தது. இது நோயாளர் விண்ணப்ப முடிவு தேதி அல்ல; 10 ஜனவரி 2027க்குப் பின் புதிய அரசாணை உறுதி.",
      "hi": "7 अक्टूबर 2025 आदेश ने आश्वासन अवधि 11 जनवरी 2025 से 10 जनवरी 2027 तक बढ़ाई। यह मरीज आवेदन अंतिम तारीख नहीं; उसके बाद नए आदेश जाँचें।"
    }
  },
  {
    "scheme": "tn-innuyir-kaappom-48",
    "id": "nk48-hospital",
    "topics": [
      "apply",
      "benefit"
    ],
    "url": "https://www.cmchistn.com/nk-48/hospitals",
    "section": "CMCHIS official NK-48 empanelled hospitals",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use the official NK-48 hospital list to identify participating government or private hospitals. Seek immediate emergency medical care rather than waiting for a scheme application or document collection.",
      "ta": "இணைந்த அரசு/தனியார் மருத்துவமனையை அரசு NK-48 பட்டியலில் கண்டறியுங்கள். திட்ட மனு அல்லது ஆவணத்துக்காக காத்திருக்காமல் உடனடி அவசர சிகிச்சை பெறுங்கள்.",
      "hi": "भाग लेने वाले सरकारी/निजी अस्पताल आधिकारिक NK-48 सूची से देखें। योजना आवेदन या कागज़ के लिए जरूरी आपात देखभाल न टालें।"
    }
  },
  {
    "scheme": "tn-innuyir-kaappom-48",
    "id": "nk48-docs",
    "topics": [
      "documents"
    ],
    "url": "https://docs.cmchistn.com/circular/G.O.%20%28D%29%20No.1110%20Innuyir%20Kappom-%20Nammai%20Kakkum%2048%20Extended%20the%20scheme%20under%20assurance%20mode%20for%20policy%20Year%202025-2027.pdf#page=1",
    "section": "GO(D)1110 eligibility and assurance",
    "checked": "2026-12-29",
    "summary": {
      "en": "CMCHIS insurance card is expressly not required for accident coverage. The policy extension is not a universal patient document checklist. Hospital can confirm needed incident/identity details without delaying urgent care; never ask for insurance credentials in JanMitra.",
      "ta": "விபத்து உதவிக்கு CMCHIS அட்டை கட்டாயமில்லை. நீட்டிப்பு அரசாணை முழு நோயாளர் ஆவணப் பட்டியல் அல்ல. அவசர சிகிச்சையைத் தாமதிக்காமல் சம்பவ/அடையாள விவரத்தை மருத்துவமனையில் உறுதி; JanMitraவில் காப்பீட்டு அடையாளம் கேட்க வேண்டாம்.",
      "hi": "दुर्घटना कवर के लिए CMCHIS कार्ड जरूरी नहीं। नीति विस्तार मरीज दस्तावेजों की पूरी सूची नहीं। जरूरी देखभाल बिना देरी अस्पताल घटना/पहचान विवरण जाँच सकता है; JanMitra में बीमा पहचान न माँगें।"
    }
  },
  {
    "scheme": "tn-vetri-illatharasi-home-garden",
    "id": "vetri-garden-eligibility",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://tnhorticulture.tn.gov.in/kit/public/page/about?lang=en",
    "section": "Horticulture official scheme overview",
    "checked": "2026-12-29",
    "summary": {
      "en": "Home gardening programme promotes vegetables, fruit and medicinal plants in urban apartments and rural homes; kits vary by type and allocation. Official portal lists components and each kit’s own contribution and limits. Do not infer an income or occupation restriction.",
      "ta": "நகர அடுக்குமாடி/கிராம வீட்டுத் தோட்டங்களில் காய்கறி, பழம், மூலிகை வளர்ப்பு; தொகுப்பு வகை/ஒதுக்கீடு வேறு. அரசு தளத்தில் ஒவ்வொரு தொகுப்பின் பங்களிப்பு/வரம்பு. வருமானம்/தொழில் கட்டுப்பாட்டை ஊகிக்க வேண்டாம்.",
      "hi": "शहरी अपार्टमेंट व ग्रामीण घरों में सब्ज़ी, फल, औषधीय पौधे उगाने की योजना; किट प्रकार व आवंटन अलग। पोर्टल पर किट योगदान/सीमा अलग; आय/पेशा पाबंदी न मानें।"
    }
  },
  {
    "scheme": "tn-vetri-illatharasi-home-garden",
    "id": "vetri-garden-roof",
    "topics": [
      "benefit"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=139",
    "section": "2026–27 citizen charter p134",
    "checked": "2026-12-29",
    "summary": {
      "en": "Rooftop kit comprises six vegetable seed types, grow bags, cocopeat blocks, bio-inputs and neem oil. Listed ₹750 per kit at 50% subsidy, maximum two per person. The 100 sq ft shade-net structure lists back-ended assistance ₹3,500 at 50%, maximum one.",
      "ta": "6 காய்கறி விதை வகை, வளர்ப்புப் பை, தென்னை நார் கட்டி, உயிர் இடுபொருள், வேப்பெண்ணெய் கொண்ட மாடித்தோட்டத்தளை. 50% மானியத்தில் ₹750/தளை, நபருக்கு அதிகபட்சம்2. 100 சதுர அடி நிழல்வலைக்கு 50% பின்நேற்பு ₹3,500, அதிகபட்சம்1.",
      "hi": "छह सब्ज़ी बीज, ग्रो बैग, कोकोपीट, जैव इनपुट व नीम तेल की छत किट। 50% सब्सिडी पर ₹750/किट, अधिकतम2। 100 वर्ग फुट शेडनेट 50% पीछे से ₹3,500, अधिकतम1।"
    }
  },
  {
    "scheme": "tn-vetri-illatharasi-home-garden",
    "id": "vetri-garden-hydro",
    "topics": [
      "benefit"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=140",
    "section": "2026–27 citizen charter p135",
    "checked": "2026-12-29",
    "summary": {
      "en": "Hydroponics and vertical gardening units each have 50% back-ended subsidy listed at ₹15,000 per unit, maximum one unit per beneficiary for the component. Confirm current contribution/approval before paying.",
      "ta": "நீரியல் மற்றும் செங்குத்துத் தோட்ட அலகிற்கு தலா 50% பின்நேற்பு ₹15,000/அலகு, ஒரு பயனாளிக்கு அந்த இனத்தில் அதிகபட்சம் ஒன்று. நடப்பு பங்களிப்பு/ஒப்புதலை பணம் செலுத்தும் முன் உறுதி.",
      "hi": "हाइड्रोपोनिक्स और वर्टिकल गार्डन प्रत्येक में 50% पीछे से ₹15,000/यूनिट, प्रति घटक लाभार्थी अधिकतम एक। भुगतान से पहले वर्तमान योगदान/मंजूरी जाँचें।"
    }
  },
  {
    "scheme": "tn-vetri-illatharasi-home-garden",
    "id": "vetri-garden-seeds",
    "topics": [
      "benefit"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=140",
    "section": "2026–27 citizen charter pp135–136",
    "checked": "2026-12-29",
    "summary": {
      "en": "Vegetable seed kit of six varieties ₹45 at 75% subsidy (one kit); fruit plant kit of 2–3 varieties ₹75 at 75% (one kit). Verify actual live price, allocation and availability on the portal.",
      "ta": "6 காய்கறி விதைத் தொகுப்பு 75% மானியத்தில் ₹45 (ஒன்று); 2–3 வகை பழச்செடித் தொகுப்பு 75% மானியத்தில் ₹75 (ஒன்று). நடப்பு விலை, ஒதுக்கீடு, இருப்பு அரசு தளத்தில் உறுதி.",
      "hi": "छह प्रकार सब्ज़ी बीज किट 75% पर ₹45 (एक); 2–3 फल पौधे किट 75% पर ₹75 (एक)। वर्तमान मूल्य, आवंटन व स्टॉक पोर्टल पर जाँचें।"
    }
  },
  {
    "scheme": "tn-vetri-illatharasi-home-garden",
    "id": "vetri-garden-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tnhorticulture.tn.gov.in/kit/public/page/about?lang=en",
    "section": "Official horticulture application steps",
    "checked": "2026-12-29",
    "summary": {
      "en": "Select the required kit on the portal, Aadhaar number, residential information and mobile number are requested by the government. Review kit and contribution, pay only on the official site, keep registration number. Block officer verifies and specifies collection place/time. JanMitra never handles payment or Aadhaar.",
      "ta": "அரசு தளத்தில் தொகுப்பு தேர்வு; ஆதார் எண், வசிப்பிடம், கைபேசி கேட்கப்படுகிறது. தொகுப்பு/பங்களிப்பு உறுதி, அரசு தளத்தில் மட்டும் பணம், பதிவு எண் பாதுகாப்பு. வட்டார அலுவலர் உறுதி செய்து பெறும் இடம்/நேரம் தெரிவிப்பார். JanMitra ஆதார்/பணம் பெறாது.",
      "hi": "सरकारी पोर्टल पर किट चुनें, आधार नंबर, निवास व मोबाइल माँगे जाते हैं। योगदान जाँचें, केवल सरकारी साइट पर भुगतान, पंजीकरण नंबर रखें। ब्लॉक अधिकारी जाँचकर वितरण स्थान/समय बताता है। JanMitra भुगतान/आधार नहीं लेता।"
    }
  },
  {
    "scheme": "tn-vetri-illatharasi-home-garden",
    "id": "vetri-garden-shade",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://tnhorticulture.tn.gov.in/kit/public/",
    "section": "Official portal kit-specific restriction",
    "checked": "2026-12-29",
    "summary": {
      "en": "Portal lists the shade-net structure only for recipients of rooftop or microgreens kit. Live kit quantity and stock may vary; no blanket guarantee of all seven types.",
      "ta": "அரசுத் தளம் நிழல்வலை அமைப்பை மாடித்தோட்டம் அல்லது தளிர் கீரை தொகுப்பு பெற்றவர்களுக்கு மட்டும் என்கிறது. நடப்பு இருப்பு/எண்ணிக்கை மாறலாம்; ஏழு வகையும் உறுதி அல்ல.",
      "hi": "पोर्टल शेडनेट केवल छत या माइक्रोग्रीन किट प्राप्तकर्ता के लिए बताता है। वर्तमान मात्रा/स्टॉक बदल सकता है; सातों प्रकार की गारंटी नहीं।"
    }
  },
  {
    "scheme": "tn-micro-irrigation",
    "id": "pdmc-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=86",
    "section": "2026–27 citizen charter horticulture p81",
    "checked": "2026-12-29",
    "summary": {
      "en": "General PDMC drip/sprinkler for suitable horticulture and agricultural crops: 100% eligible subsidy for small/marginal farmers up to 2 hectares; 75% for other farmers up to 5 hectares. Tamil Nadu bears GST on micro-irrigation components. Sanction and eligible cost limits still apply.",
      "ta": "பொது PDMC சொட்டு/தெளிப்பு நீர்ப்பாசனம்: சிறு/குறு விவசாயிக்கு 2 எக்டர் வரை 100%; இதர விவசாயிக்கு 5 எக்டர் வரை 75%. கருவிகளுக்கான GST தமிழக அரசு ஏற்கிறது. உரிய செலவு வரம்பு/ஒப்புதல் பொருந்தும்.",
      "hi": "सामान्य PDMC ड्रिप/स्प्रिंकलर: लघु/सीमांत किसान को 2 हेक्टेयर तक 100%; अन्य को 5 हेक्टेयर तक 75%। घटक GST तमिलनाडु सरकार वहन करती है। पात्र लागत व मंजूरी लागू।"
    }
  },
  {
    "scheme": "tn-micro-irrigation",
    "id": "pdmc-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=86",
    "section": "2026–27 citizen charter p81 eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Farmers with their own or shared pumping/irrigation facility on own or leased agricultural land. Small/marginal status, land extent and crop need verification. A 2025–26 charter specifies registered lease of seven years; verify current lease rules locally.",
      "ta": "சொந்த அல்லது பகிர்வு பாசன வசதியுடன் சொந்த/குத்தகை வேளாண் நிலம் வைத்த விவசாயிகள். சிறு/குறு நிலை, பரப்பு, பயிர் உறுதி. 2025–26 சாசனம் பதிவு குத்தகை 7 ஆண்டுகள் குறிப்பிடுகிறது; நடப்பு குத்தகை விதி உள்ளூரில் உறுதி.",
      "hi": "स्वयं या साझा पंप/सिंचाई सुविधा अपनी या पट्टे की कृषि भूमि पर रखने वाले किसान। लघु/सीमांत स्थिति, क्षेत्र व फसल जाँचें। 2025–26 चार्टर सात वर्ष पंजीकृत पट्टा बताता है; वर्तमान नियम स्थानीय स्तर पर जाँचें।"
    }
  },
  {
    "scheme": "tn-micro-irrigation",
    "id": "pdmc-fra",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=87",
    "section": "2026–27 citizen charter p82 special route",
    "checked": "2026-12-29",
    "summary": {
      "en": "Special Forest Rights Act patta (DA-JGUA) route lists 100% for small/marginal and 90% for other eligible FRA farmers. This is separate from the ordinary 75% rate.",
      "ta": "வன உரிமைச் சட்டப் பட்டா (DA-JGUA) சிறப்பு வழியில் சிறு/குறு 100%, இதர தகுதியான FRA விவசாயிக்கு 90%. பொது 75% விகிதத்திலிருந்து வேறு.",
      "hi": "विशेष वन अधिकार पट्टा DA-JGUA में लघु/सीमांत 100%, अन्य पात्र FRA किसान 90%। सामान्य 75% से अलग।"
    }
  },
  {
    "scheme": "tn-micro-irrigation",
    "id": "pdmc-extra-water",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=87",
    "section": "2026–27 citizen charter supplementary components",
    "checked": "2026-12-29",
    "summary": {
      "en": "Supplementary water management items, including water storage, permitted borewell/tubewell, delivery pipes and diesel/electric pumps, are listed at 50% subsidy for farmers who have installed micro-irrigation. Check component-specific terms, not a second guaranteed payment.",
      "ta": "நுண்ணீர்ப் பாசனம் அமைத்த விவசாயிகளுக்கு நீர் சேமிப்பு, அனுமதிக்கப்பட்ட ஆழ்துளை/குழாய்க் கிணறு, பாசனக் குழாய், டீசல்/மின் மோட்டார் போன்ற துணை இனங்களுக்கு 50% மானியம். தனித்தனி விதி உறுதி, இரண்டாம் உறுதியான பணம் அல்ல.",
      "hi": "सूक्ष्म सिंचाई स्थापित करने वाले किसान हेतु जल संचयन, अनुमत बोर/ट्यूबवेल, पाइप, डीजल/इलेक्ट्रिक पंप जैसे पूरक घटक 50% सब्सिडी। घटक नियम जाँचें, दूसरा भुगतान निश्चित नहीं।"
    }
  },
  {
    "scheme": "tn-micro-irrigation",
    "id": "pdmc-apply",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://tnhorticulture.tn.gov.in/",
    "section": "Horticulture public MIMIS application link",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use the official Micro Irrigation (MIMIS) link or local horticulture/agriculture office and confirm land or registered lease records, irrigation source, farmer category and crop. No full current general-application checklist is established by the charter; get exact list before purchase.",
      "ta": "அரசு நுண்ணீர்ப் பாசனம் MIMIS இணைப்பு அல்லது உள்ளூர் தோட்டக்கலை/வேளாண் அலுவலகம்; நில/பதிவு குத்தகை, நீர் மூலம், விவசாயி வகை, பயிர் உறுதி. சாசனம் முழு நடப்பு மனு ஆவணப் பட்டியல் தரவில்லை; வாங்குமுன் பெறுங்கள்.",
      "hi": "आधिकारिक MIMIS लिंक या स्थानीय बागवानी/कृषि कार्यालय से भूमि/पंजीकृत पट्टा, जल स्रोत, किसान श्रेणी व फसल जाँचें। चार्टर पूरी वर्तमान आवेदन सूची नहीं देता; खरीद से पहले लें।"
    }
  },
  {
    "scheme": "tn-farm-mechanisation",
    "id": "farm-mech-general",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=166",
    "section": "2026–27 citizen charter Agricultural Engineering p161–162",
    "checked": "2026-12-29",
    "summary": {
      "en": "For machinery, implements, value-addition machinery and solar dryers, small/marginal, SC/ST and women farmers get 50% or prescribed maximum, whichever lower; other farmers 40% or maximum, whichever lower. Machine-specific ceiling and approved manufacturer apply.",
      "ta": "இயந்திரம், கருவி, மதிப்புக்கூட்டல் இயந்திரம், சூரிய உலர்த்திக்குச் சிறு/குறு, SC/ST, பெண்விவசாயி 50% அல்லது நிர்ணய உச்சம் எது குறைவோ அது; இதர விவசாயி 40% அல்லது உச்சம். இயந்திரத் தனி வரம்பு/அங்கீகൃത தயாரிப்பாளர் விதி.",
      "hi": "मशीन, औजार, मूल्यवर्धन व सौर ड्रायर हेतु लघु/सीमांत, SC/ST व महिला किसानों को 50% या निर्धारित अधिकतम, कम जो हो; अन्य को 40% या अधिकतम। मशीन-विशिष्ट सीमा, स्वीकृत निर्माता लागू।"
    }
  },
  {
    "scheme": "tn-farm-mechanisation",
    "id": "farm-mech-special",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=167",
    "section": "2026–27 citizen charter Agricultural Engineering p162",
    "checked": "2026-12-29",
    "summary": {
      "en": "SC/ST small and marginal farmers receive an additional 20% state subsidy (70% total). General-category small/marginal farmers receive extra 10% (60% total) for specified paddy transplanter, power weeder and brush cutter. FRA-patta hill farmers have distinct 90% on specified tools. Verify the exact component.",
      "ta": "SC/ST சிறு/குறுவிவசாயிக்கு கூடுதல் 20%, மொத்தம்70%. பொது வகை சிறு/குறுவுக்கு குறிப்பிட்ட நெல் நடவு இயந்திரம், விசைக் களை எடுப்பான், தட்டை வெட்டும் கருவிக்கு கூடுதல்10%, மொத்தம்60%. FRA பட்டா மலைவாழ் விவசாயிக்கு குறிப்பிட்ட கருவி90%. உரிய இனம் உறுதி.",
      "hi": "SC/ST लघु/सीमांत को अतिरिक्त 20%, कुल70%। सामान्य लघु/सीमांत को निर्दिष्ट धान ट्रांसप्लांटर, पावर वीडर व ब्रश कटर पर अतिरिक्त10%, कुल60%। FRA पट्टा पहाड़ी किसानों हेतु निर्दिष्ट औजार90%। सही घटक जाँचें।"
    }
  },
  {
    "scheme": "tn-farm-mechanisation",
    "id": "farm-mech-budget",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/budget_speech/Agri-BS-English-2026.pdf#page=53",
    "section": "Agriculture budget 2026–27 p53",
    "checked": "2026-12-29",
    "summary": {
      "en": "Agricultural mechanisation 2026–27 budget ₹227.20 crore target 24,000 farmers, including power tillers, weeders, rotavators and tractors. Maximum solar dryer subsidy increased from ₹3.5 lakh to ₹4.4 lakh; women farmers receive priority, not automatic sanction.",
      "ta": "2026–27 வேளாண் இயந்திரமயமாக்கல் ஒதுக்கீடு ₹227.20 கோடி, இலக்கு 24,000 விவசாயி; பவர் டில்லர், களை எடுப்பான், ரோட்டவேட்டர், டிராக்டர். சூரிய உலர்த்தி உச்ச மானியம் ₹3.5 இலட்சத்திலிருந்து ₹4.4 இலட்சம்; பெண்களுக்கு முன்னுரிமை, தானியங்கு ஒப்புதல் அல்ல.",
      "hi": "2026–27 कृषि मशीनीकरण बजट ₹227.20 करोड़, लक्ष्य 24,000 किसान; पावर टिलर, वीडर, रोटावेटर व ट्रैक्टर शामिल। अधिकतम सौर ड्रायर सब्सिडी ₹3.5 से ₹4.4 लाख; महिला किसानों को प्राथमिकता, स्वतः मंजूरी नहीं।"
    }
  },
  {
    "scheme": "tn-farm-mechanisation",
    "id": "farm-mech-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=168",
    "section": "2026–27 citizen charter p163",
    "checked": "2026-12-29",
    "summary": {
      "en": "Individual applicants with own land can apply through Uzhavar app or https://mts.aed.tn.gov.in and select approved equipment. Contact Agricultural Engineering Assistant Engineer at block or district office; verify sanction before making a purchase.",
      "ta": "சொந்த நிலம் உள்ள தனிநபர் விவசாயி உழவர் செயலி அல்லது https://mts.aed.tn.gov.in வழியாக அங்கீகரிக்கப்பட்ட இயந்திரத்தைத் தேர்வு செய்ய விண்ணப்பம். வட்டாரம்/மாவட்ட வேளாண் பொறியியல் உதவிப் பொறியாளர் அணுகவும்; வாங்குவதற்கு முன் ஒப்புதல்.",
      "hi": "स्वयं की भूमि वाले व्यक्तिगत किसान Uzhavar ऐप या https://mts.aed.tn.gov.in पर स्वीकृत उपकरण हेतु आवेदन करें। ब्लॉक/जिला कृषि इंजीनियरिंग सहायक अभियंता से संपर्क; खरीद से पहले मंजूरी जाँचें।"
    }
  },
  {
    "scheme": "tn-farm-mechanisation",
    "id": "farm-mech-district-window",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://coimbatore.nic.in/agricultural-machinery-and-equipment-to-be-provided-at-subsidised-rates/",
    "section": "Coimbatore district notice 11 Sep 2026",
    "checked": "2026-12-29",
    "summary": {
      "en": "Coimbatore notice lists Uzhavar App upload windows 1–7 and 15–21 each month from September and computerized lottery based on machine targets. This is the local notice, not proof of the same dates in every district. Confirm current allocation before purchase.",
      "ta": "கோவை 11 செப் அறிவிப்பு: செப்டம்பர் முதல் மாதம்1–7 மற்றும்15–21 உழவர் செயலி ஆவணப் பதிவு; கருவி இலக்கின்படி கணினி குலுக்கல். இது மாவட்ட அறிவிப்பு; எல்லா மாவட்டத்திலும் இதே தேதி உறுதி அல்ல. நடப்பு ஒதுக்கீடு உறுதி.",
      "hi": "कोयंबटूर 11 सितंबर सूचना: सितंबर से हर माह 1–7 और 15–21 Uzhavar ऐप में दस्तावेज़, मशीन लक्ष्य अनुसार कंप्यूटर लॉटरी। स्थानीय सूचना; सभी जिलों की तारीख नहीं। वर्तमान आवंटन जाँचें।"
    }
  },
  {
    "scheme": "tn-farm-mechanisation",
    "id": "farm-mech-docs",
    "topics": [
      "documents"
    ],
    "url": "https://coimbatore.nic.in/agricultural-machinery-and-equipment-to-be-provided-at-subsidised-rates/",
    "section": "Coimbatore district 2026 required documents note",
    "checked": "2026-12-29",
    "summary": {
      "en": "District notice requires upload of applicable records but does not enumerate the full checklist. Confirm farmer registration, land ownership, special-category proof (if claiming higher subsidy), selected approved machine and official instructions with local AED; do not pay before sanction.",
      "ta": "மாவட்ட அறிவிப்பு உரிய ஆவணப் பதிவேற்றம் கோருகிறது; முழுப் பட்டியல் இல்லை. விவசாயிப் பதிவு, நில உரிமை, உயர்ந்த மானியத்துக்கு வகை ஆதாரம், அங்கீகரிக்கப்பட்ட இயந்திரம், அரசு விதி உள்ளூர் AEDயில் உறுதி; ஒப்புதலுக்கு முன் பணம் செலுத்த வேண்டாம்.",
      "hi": "जिला सूचना लागू रिकॉर्ड अपलोड माँगती है, पूरी सूची नहीं। किसान पंजीकरण, भूमि स्वामित्व, उच्च सब्सिडी श्रेणी प्रमाण, स्वीकृत मशीन व निर्देश स्थानीय AED से जाँचें; मंजूरी से पहले भुगतान नहीं।"
    }
  },
  {
    "scheme": "tn-st-prematric",
    "id": "st-pre-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Pages/PreMatric.php",
    "section": "Tribal Welfare official scheme eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Scheduled Tribe students in Classes IX–X at recognised schools. Parent or guardian annual income from all sources must not exceed ₹2.5 lakh; verify category and course, not age alone.",
      "ta": "அங்கீகரிக்கப்பட்ட பள்ளி IX–X பழங்குடியின மாணவர்; பெற்றோர்/பாதுகாவலர் அனைத்து மூல ஆண்டு வருமானம் ₹2.5 லட்சத்துக்குள். சமூகம்/வகுப்பு உறுதி, வயது மட்டும் அல்ல.",
      "hi": "मान्यता प्राप्त स्कूल IX–X के ST विद्यार्थी; अभिभावक सभी स्रोतों की वार्षिक आय अधिकतम ₹2.5 लाख। श्रेणी/कक्षा जाँचें, केवल आयु नहीं।"
    }
  },
  {
    "scheme": "tn-st-prematric",
    "id": "st-pre-base",
    "topics": [
      "benefit"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Pages/PreMatric.php",
    "section": "Tribal Welfare scheme page base rates",
    "checked": "2026-12-29",
    "summary": {
      "en": "Base rates shown: day scholar ₹225 per month and hosteller ₹525 per month, each for 10 months in a year. Centre/State share 75:25. Separate October 2026 state parity order concerns annual totals; do not double count the base and top-up.",
      "ta": "அடிப்படை: விடுதியில் தங்காதவர் மாதம் ₹225, விடுதி மாணவர் ₹525, ஆண்டில்10 மாதங்கள். மத்திய/மாநில பங்கு75:25. அக்டோபர் 2026 சமநிலை அரசாணை ஆண்டு தொகையைப் பற்றியது; அடிப்படை/கூடுதல் தொகையை இருமுறை கணக்கிட வேண்டாம்.",
      "hi": "आधार दर दिन छात्र ₹225 और छात्रावासी ₹525 प्रति माह, वर्ष में 10 माह। केंद्र/राज्य 75:25। अक्टूबर 2026 समता आदेश वार्षिक कुल से जुड़ा, आधार व पूरक दोहरा न जोड़ें।"
    }
  },
  {
    "scheme": "tn-st-prematric",
    "id": "st-pre-topup",
    "topics": [
      "benefit"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Documents/GO_Ms_No_77_dt_16_10_2026.pdf#page=3",
    "section": "GO(Ms)77 16 Oct 2026 p3",
    "checked": "2026-12-29",
    "summary": {
      "en": "Pre-matric parity order table: ST annual amount ₹6,250 hosteller/₹3,000 day scholar compared with SC ₹7,000/₹3,500. State difference ₹750/₹500 respectively. Confirm individual disbursement through school; not a second full scholarship.",
      "ta": "பிரி மெட்ரிக் சமநிலை அட்டவணை ST ஆண்டுத் தொகை விடுதி ₹6,250/விடுதியற்ற ₹3,000; SC ₹7,000/₹3,500. மாநில வேறுபாட்டு உதவி முறையே ₹750/₹500. தனிநபர் வழங்கலை பள்ளியில் உறுதி; இரண்டாம் முழு உதவித்தொகை அல்ல.",
      "hi": "पूर्व-मैट्रिक समता तालिका ST वार्षिक ₹6,250 छात्रावासी/₹3,000 दिन छात्र, SC ₹7,000/₹3,500; राज्य अंतर ₹750/₹500। व्यक्तिगत भुगतान स्कूल से जाँचें; दूसरा पूरा अनुदान नहीं।"
    }
  },
  {
    "scheme": "tn-st-prematric",
    "id": "st-pre-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Pages/PreMatric.php",
    "section": "Tribal Welfare required documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Community certificate, income certificate, bank passbook copy, Aadhaar card and Aadhaar-seeded bank details. Provide only through official school/government scholarship channel, not JanMitra.",
      "ta": "சாதிச் சான்று, வருமானச் சான்று, வங்கி புத்தக நகல், ஆதார் அட்டை, ஆதார் இணைந்த வங்கி விவரம். பள்ளி/அரசு உதவித்தொகை வழியில் மட்டும்; JanMitraவில் இல்லை.",
      "hi": "समुदाय प्रमाण, आय प्रमाण, बैंक पासबुक प्रति, आधार कार्ड व आधार जुड़ा बैंक विवरण। केवल स्कूल/सरकारी छात्रवृत्ति मार्ग में, JanMitra में नहीं।"
    }
  },
  {
    "scheme": "tn-st-prematric",
    "id": "st-pre-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Pages/PreMatric.php",
    "section": "Tribal Welfare contact route",
    "checked": "2026-12-29",
    "summary": {
      "en": "Contact headmaster, District Adi Dravidar and Tribal Welfare Officer or Tribal Welfare project officer for current pre-matric registration. No universal current filing end date shown on the department page.",
      "ta": "தலைமையாசிரியர், மாவட்ட ஆதிதிராவிடர்/பழங்குடி நல அலுவலர் அல்லது திட்ட அலுவலரிடம் நடப்பு பிரி மெட்ரிக் பதிவு கேளுங்கள். இப்பக்கத்தில் பொதுவான நடப்பு முடிவு தேதி இல்லை.",
      "hi": "प्रधानाध्यापक, जिला आदि द्रविड़/जनजातीय अधिकारी या परियोजना अधिकारी से वर्तमान पूर्व-मैट्रिक पंजीकरण पूछें। पृष्ठ पर सार्वभौमिक वर्तमान अंतिम तिथि नहीं।"
    }
  },
  {
    "scheme": "tn-st-girls-incentive",
    "id": "st-girls-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Pages/GirlsIncentive.php",
    "section": "Tribal Welfare current scheme eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "ST girls studying Classes III–VIII in government or aided schools; no income limit. Distinct from rural MBC/DNC girls incentive and class IX–X pre-matric scholarship.",
      "ta": "அரசு/அரசு உதவிபெறும் பள்ளி III–VIII ST மாணவிகள்; வருமான வரம்பில்லை. கிராம MBC/DNC மாணவி உதவி, IX–X பிரி மெட்ரிக் திட்டத்திலிருந்து வேறு.",
      "hi": "सरकारी/सहायता स्कूल III–VIII की ST बालिकाएँ; आय सीमा नहीं। ग्रामीण MBC/DNC बालिका और IX–X पूर्व-मैट्रिक से अलग।"
    }
  },
  {
    "scheme": "tn-st-girls-incentive",
    "id": "st-girls-rates",
    "topics": [
      "benefit"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Documents/GO/GO_No_69__Date_25_09_2013.pdf#page=2",
    "section": "GO(Ms)69 p2 linked by current department",
    "checked": "2026-12-29",
    "summary": {
      "en": "The linked 2013 government order provides annual ₹500 for Classes III–V, ₹1,000 for VI and ₹1,500 for VII–VIII. Current department page confirms the scheme but does not restate amounts; verify any later revision via school.",
      "ta": "நடப்பு துறை இணைத்த 2013 அரசாணை ஆண்டு III–V ₹500, VI ₹1,000, VII–VIII ₹1,500. துறைப் பக்கம் திட்டத்தை உறுதிசெய்கிறது, தொகையை மீண்டும் குறிப்பிடவில்லை; பிந்தைய திருத்தம் பள்ளியில் உறுதி.",
      "hi": "वर्तमान विभाग से जुड़े 2013 आदेश में वार्षिक III–V ₹500, VI ₹1,000, VII–VIII ₹1,500। वर्तमान पृष्ठ योजना पुष्टि करता है पर राशि नहीं दोहराता; बाद का संशोधन स्कूल से जाँचें।"
    }
  },
  {
    "scheme": "tn-st-girls-incentive",
    "id": "st-girls-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Pages/GirlsIncentive.php",
    "section": "Tribal Welfare published documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "Community certificate, school bonafide certificate, Aadhaar-seeded bank account or bank account details. No income certificate listed. Deposit goes to student or parent savings account; official submission only.",
      "ta": "சாதிச் சான்று, பள்ளி பயிலும் சான்று, ஆதார் இணைந்த வங்கி கணக்கு அல்லது வங்கி விவரம். வருமானச் சான்று பட்டியலில் இல்லை. மாணவி/பெற்றோர் சேமிப்புக் கணக்கில் தொகை; அரசு வழியில் மட்டும்.",
      "hi": "समुदाय प्रमाण, स्कूल बोनाफाइड, आधार जुड़ा बैंक खाता या बैंक विवरण। आय प्रमाण सूची में नहीं। छात्रा/अभिभावक बचत खाते में जमा; आधिकारिक जमा ही।"
    }
  },
  {
    "scheme": "tn-st-girls-incentive",
    "id": "st-girls-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Pages/GirlsIncentive.php",
    "section": "Tribal Welfare school contact",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply through school headmaster to District Adi Dravidar and Tribal Welfare Officer; contact Director of Tribal Welfare if needed. Ask school about annual processing; no specific current end date shown.",
      "ta": "தலைமையாசிரியர் மூலம் மாவட்ட ஆதிதிராவிடர் மற்றும் பழங்குடி நல அலுவலரிடம்; தேவைப்பட்டால் பழங்குடி நல இயக்குநர். ஆண்டு செயல்முறை பள்ளியில் உறுதி; நடப்பு முடிவு தேதி குறிப்பிடவில்லை.",
      "hi": "स्कूल प्रधान के माध्यम से जिला आदि द्रविड़ व जनजातीय अधिकारी को आवेदन; जरूरत पर जनजातीय निदेशक। वार्षिक प्रक्रिया स्कूल से पूछें; वर्तमान सटीक अंतिम तिथि नहीं।"
    }
  },
  {
    "scheme": "tn-tribal-scholarship",
    "id": "tribal-special-purpose",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Documents/GO_Ms_No_77_dt_16_10_2026.pdf#page=1",
    "section": "GO(Ms)77 dated 16 Oct 2026 paragraphs 1–3",
    "checked": "2026-12-29",
    "summary": {
      "en": "State special scholarship was introduced to equalise the gap between ST and Adi Dravidar/SC pre-matric and post-matric amounts, with the additional expenditure borne by Tamil Nadu. It is a top-up to applicable scholarship, not a flat new unrestricted student grant.",
      "ta": "பழங்குடியினர் மற்றும் ஆதிதிராவிடர் பிரி/போஸ்ட் மெட்ரிக் உதவித்தொகை வேறுபாட்டை சமப்படுத்த மாநில சிறப்புத் திட்டம்; கூடுதல் செலவு தமிழக அரசு ஏற்கிறது. பொருந்தும் உதவித்தொகைக்கான கூடுதல் தொகை; கட்டற்ற புதிய பொதுப் பணம் அல்ல.",
      "hi": "ST और आदि द्रविड़/SC पूर्व व उत्तर-मैट्रिक छात्रवृत्ति का अंतर बराबर करने हेतु राज्य विशेष योजना; अतिरिक्त खर्च तमिलनाडु वहन करता है। लागू छात्रवृत्ति का पूरक, सभी हेतु नया निश्चित अनुदान नहीं।"
    }
  },
  {
    "scheme": "tn-tribal-scholarship",
    "id": "tribal-special-post1",
    "topics": [
      "benefit"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Documents/GO_Ms_No_77_dt_16_10_2026.pdf#page=2",
    "section": "GO77 post-matric table groups 1–2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Annual maintenance difference (hosteller/day scholar): Group 1 ST ₹12,000/₹5,500, parity ₹13,500/₹7,000, supplement ₹1,500 each; Group 2 ST ₹8,200/₹5,300, parity ₹9,500/₹6,500, supplement ₹1,300/₹1,200. Confirm official course group.",
      "ta": "ஆண்டு விடுதி/விடுதியற்ற தொகை வித்தியாசம்: குழு1 ST ₹12,000/₹5,500, சமத் தொகை ₹13,500/₹7,000, கூடுதல் ₹1,500 தலா; குழு2 ST ₹8,200/₹5,300, சமத் தொகை ₹9,500/₹6,500, கூடுதல் ₹1,300/₹1,200. உரிய படிப்பு குழு உறுதி.",
      "hi": "वार्षिक छात्रावासी/दिन छात्र: समूह1 ST ₹12,000/₹5,500, समता ₹13,500/₹7,000, पूरक ₹1,500 दोनों; समूह2 ST ₹8,200/₹5,300, समता ₹9,500/₹6,500, पूरक ₹1,300/₹1,200। आधिकारिक पाठ्यक्रम समूह जाँचें।"
    }
  },
  {
    "scheme": "tn-tribal-scholarship",
    "id": "tribal-special-post2",
    "topics": [
      "benefit"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Documents/GO_Ms_No_77_dt_16_10_2026.pdf#page=2",
    "section": "GO77 post-matric table groups 3–4",
    "checked": "2026-12-29",
    "summary": {
      "en": "Group 3 ST annual ₹5,700 hosteller/₹3,000 day scholar, parity ₹6,000/₹3,000, difference ₹300/₹0. Group 4 ₹3,800/₹2,300, parity ₹4,000/₹2,500, difference ₹200 each. Do not assign course group based only on education level.",
      "ta": "குழு3 ST ஆண்டு விடுதி ₹5,700/விடுதியற்ற ₹3,000, சமம் ₹6,000/₹3,000, கூடுதல் ₹300/₹0. குழு4 ₹3,800/₹2,300, சமம் ₹4,000/₹2,500, கூடுதல் தலா ₹200. கல்வி நிலையை மட்டும் வைத்து குழுவை ஊகிக்க வேண்டாம்.",
      "hi": "समूह3 ST वार्षिक ₹5,700 छात्रावासी/₹3,000 दिन, समता ₹6,000/₹3,000, अंतर ₹300/₹0। समूह4 ₹3,800/₹2,300, समता ₹4,000/₹2,500, अंतर ₹200 दोनों। केवल शिक्षा स्तर से समूह न मानें।"
    }
  },
  {
    "scheme": "tn-tribal-scholarship",
    "id": "tribal-special-pre",
    "topics": [
      "benefit"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Documents/GO_Ms_No_77_dt_16_10_2026.pdf#page=3",
    "section": "GO77 pre-matric maintenance table",
    "checked": "2026-12-29",
    "summary": {
      "en": "Pre-matric annual maintenance ST ₹6,250 hosteller/₹3,000 day, parity ₹7,000/₹3,500, difference ₹750/₹500. Do not add parity target again on top of base annual amount.",
      "ta": "பிரி மெட்ரிக் ஆண்டு ST விடுதி ₹6,250/விடுதியற்ற ₹3,000, சமம் ₹7,000/₹3,500, கூடுதல் ₹750/₹500. அடிப்படை ஆண்டு தொகையுடன் சமத் தொகையை மீண்டும் சேர்க்க வேண்டாம்.",
      "hi": "पूर्व-मैट्रिक वार्षिक ST छात्रावासी ₹6,250/दिन ₹3,000, समता ₹7,000/₹3,500, अंतर ₹750/₹500। आधार में समता लक्ष्य दोहरा न जोड़ें।"
    }
  },
  {
    "scheme": "tn-tribal-scholarship",
    "id": "tribal-special-medical",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Documents/GO_Ms_No_77_dt_16_10_2026.pdf#page=2",
    "section": "GO77 medical scholarship paragraph",
    "checked": "2026-12-29",
    "summary": {
      "en": "The order specifically discusses additional medical education cost for three identified ST students beyond the central ₹6 lakh cap and funds the difference. This is not evidence of an unconditional extra medical grant to all applicants; confirm current individual course-fee sanction.",
      "ta": "மத்திய ₹6 லட்ச வரம்புக்கு மேலான மருத்துவக் கல்விச் செலவுக்காக அடையாளம் காணப்பட்ட 3 ST மாணவர்களின் வேறுபாட்டுத் தொகையை அரசாணை ஒப்பளிக்கிறது. அனைத்து மாணவருக்கும் நிபந்தனையற்ற கூடுதல் மருத்துவ உதவி அல்ல; உரிய கட்டண ஒப்புதல் உறுதி.",
      "hi": "आदेश केंद्रीय ₹6 लाख सीमा से ऊपर तीन पहचाने ST चिकित्सा विद्यार्थियों के अतिरिक्त शुल्क की पूर्ति बताता है। सभी आवेदकों को बिना शर्त अतिरिक्त चिकित्सा अनुदान नहीं; व्यक्तिगत शुल्क मंजूरी जाँचें।"
    }
  },
  {
    "scheme": "tn-tribal-scholarship",
    "id": "tribal-special-medical-current",
    "topics": [
      "benefit",
      "fee"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Pages/SpecialScholarship.php",
    "section": "Directorate, Tuition Fee (Medical) table",
    "checked": "2026-12-30",
    "summary": {
      "en": "For MBBS/MS/MD under the ST Post-Matric Scholarship, the Directorate describes an annual central tuition ceiling of ₹6 lakh and state funding of the gap to the management-quota fee prescribed by the Tamil Nadu Fee Fixation Committee. Confirm individual course and fee sanction; no automatic grant.",
      "ta": "பழங்குடியினர் போஸ்ட் மெட்ரிக் உதவித்தொகையின் MBBS/MS/MD படிப்புகளுக்கு ஆண்டுதோறும் மத்திய கல்விக் கட்டண வரம்பு ₹6 லட்சம்; தமிழகக் கட்டண நிர்ணயக் குழு நிர்ணயித்த நிர்வாக ஒதுக்கீட்டுக் கட்டணத்திற்கும் இதற்கும் உள்ள வித்தியாசத்தை மாநிலம் வழங்குவதாக இயக்ககம் தெரிவிக்கிறது. தனிப்பட்ட படிப்பு மற்றும் கட்டண ஒப்புதலை உறுதி செய்யவும்; தானாக உதவி கிடைக்காது.",
      "hi": "ST उत्तर-मैट्रिक छात्रवृत्ति के MBBS/MS/MD पाठ्यक्रमों में निदेशालय के अनुसार केंद्रीय वार्षिक शिक्षण शुल्क सीमा ₹6 लाख है; तमिलनाडु शुल्क निर्धारण समिति द्वारा निर्धारित प्रबंधन कोटा शुल्क और इस सीमा का अंतर राज्य देता है। व्यक्तिगत पाठ्यक्रम और शुल्क मंजूरी की पुष्टि करें; स्वतः अनुदान नहीं।"
    }
  },
  {
    "scheme": "tn-tribal-scholarship",
    "id": "tribal-special-docs",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Documents/GO_Ms_No_77_dt_16_10_2026.pdf#page=3",
    "section": "GO77 funding and existing scholarship data",
    "checked": "2026-12-29",
    "summary": {
      "en": "Administrative order uses existing scholarship application data and does not prescribe a separate citizen application or document checklist. Ask institution/Tribal Welfare about applicable pre/post-matric award and current top-up process; no new form or payment timing invented.",
      "ta": "அரசாணை ஏற்கெனவே உள்ள கல்வி உதவித்தொகை மனுத் தரவைப் பயன்படுத்துகிறது; தனி குடிமக்கள் மனு/ஆவணப் பட்டியல் இல்லை. கல்வி நிறுவனம்/பழங்குடி நல அலுவலகத்தில் பொருந்தும் பிரி/போஸ்ட் மெட்ரிக் மற்றும் கூடுதல் செயல்முறை உறுதி; புதிய படிவம்/காலம் ஊகிக்க வேண்டாம்.",
      "hi": "प्रशासनिक आदेश मौजूदा छात्रवृत्ति आवेदन डेटा पर आधारित है, अलग नागरिक फॉर्म या सूची नहीं। संस्था/जनजातीय कार्यालय से लागू पूर्व/उत्तर मैट्रिक व पूरक प्रक्रिया पूछें; नया फॉर्म/समय न गढ़ें।"
    }
  },
  {
    "scheme": "vidiyal-payanam",
    "id": "vidiyal-women",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://tnsocialwelfare.tn.gov.in/en/specilisationswomen-welfare/free-travel-for-women-in-government-buses",
    "section": "Social Welfare free travel page",
    "checked": "2026-12-29",
    "summary": {
      "en": "Women including working women and girls in higher education, and transgender passengers are described as eligible on covered ordinary-fare city buses of Tamil Nadu state transport corporations. No income ceiling stated. Do not assume all routes.",
      "ta": "உழைக்கும் மகளிர், உயர்கல்வி மாணவிகள், திருநங்கைகள் உள்ளிட்டோருக்கு தமிழக அரசு போக்குவரத்தின் திட்டத்தில் உள்ள சாதாரண நகரப் பேருந்துகளில் இலவசப் பயணம். வருமான வரம்பு குறிப்பிடவில்லை; எல்லா பாதையும் அல்ல.",
      "hi": "कामकाजी महिलाओं, उच्च शिक्षा छात्राओं व ट्रांसजेंडर यात्रियों को तमिलनाडु राज्य परिवहन की शामिल साधारण शहरी बसों में मुफ्त यात्रा। आय सीमा नहीं बताई; हर मार्ग नहीं।"
    }
  },
  {
    "scheme": "vidiyal-payanam",
    "id": "vidiyal-service",
    "topics": [
      "benefit"
    ],
    "url": "https://mtcbus.tn.gov.in/Home/facilities",
    "section": "MTC current facilities",
    "checked": "2026-12-29",
    "summary": {
      "en": "MTC confirms free travel on ordinary buses since 8 May 2021. Express/premium, AC, inter-city or other excluded services are not assumed to be free. Ask conductor whether the actual route is covered.",
      "ta": "MTC 8 மே 2021 முதல் சாதாரணப் பேருந்துகளில் இலவசப் பயணம் உறுதி. எக்ஸ்பிரஸ்/பிரீமியம், AC, நகரங்களுக்கு இடையேயான சேவைகள் தானாக இலவசம் அல்ல. அந்த பாதை பொருந்துமா நடத்துநரிடம் கேளுங்கள்.",
      "hi": "MTC 8 मई 2021 से साधारण बसों में मुफ्त यात्रा पुष्टि करता है। एक्सप्रेस/प्रीमियम, AC, अंतरशहरी सेवाएँ स्वतः मुफ्त नहीं। वास्तविक मार्ग चालक/कंडक्टर से जाँचें।"
    }
  },
  {
    "scheme": "vidiyal-payanam",
    "id": "vidiyal-name",
    "topics": [
      "status",
      "benefit"
    ],
    "url": "https://tamilnaducareerservices.tn.gov.in/Vle/download_master_course_material/260715685#page=2",
    "section": "July 2026 DET current affairs material",
    "checked": "2026-12-29",
    "summary": {
      "en": "Official Employment and Training Department July 2026 study material reports renaming to Magalir Payanam without changing existing benefits or eligibility; MTC facilities still calls it Vidiyal Payanam. Both names refer to the existing ordinary-fare service; no new blanket all-bus coverage promised.",
      "ta": "2026 ஜூலை வேலைவாய்ப்பு/பயிற்சித் துறை பாடக்குறிப்பு பெயர் மகளிர் பயணம் என மாற்றம், நடப்பு பயன்/தகுதி மாறவில்லை என்கிறது; MTC இன்னும் விடியல் பயணம் என்கிறது. இரு பெயரும் சாதாரணக் கட்டண சேவை; அனைத்து பேருந்துக்கும் புதிய உறுதி இல்லை.",
      "hi": "सरकारी रोजगार प्रशिक्षण जुलाई 2026 सामग्री नाम मगलिर पयनम, लाभ व पात्रता अपरिवर्तित बताती है; MTC अभी विडियल पयनम लिखता है। दोनों नाम साधारण किराया सेवा; सभी बसों का नया कवर नहीं।"
    }
  },
  {
    "scheme": "vidiyal-payanam",
    "id": "vidiyal-use",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://mtcbus.tn.gov.in/Home/facilities",
    "section": "MTC facility access",
    "checked": "2026-12-29",
    "summary": {
      "en": "Board a covered ordinary-fare service and ask conductor if in doubt. Facility page does not prescribe a separate grant application or universal document checklist for women’s fare. No need to share Aadhaar or bank details with JanMitra.",
      "ta": "திட்ட சாதாரண பேருந்தில் ஏறி சந்தேகம் இருந்தால் நடத்துநரிடம் கேளுங்கள். மகளிர் பயணத்துக்கு தனி நிதி மனு/பொதுவான ஆவணப் பட்டியல் இல்லை. JanMitraவில் ஆதார்/வங்கி விவரம் தேவையில்லை.",
      "hi": "शामिल साधारण बस में चढ़ें और संदेह पर कंडक्टर से पूछें। महिला किराया सुविधा हेतु अलग अनुदान आवेदन या सार्वभौमिक रिकॉर्ड सूची नहीं। JanMitra को आधार/बैंक विवरण न दें।"
    }
  },
  {
    "scheme": "tn-free-laptop",
    "id": "legacy-laptop-old",
    "topics": [
      "status",
      "eligibility"
    ],
    "url": "https://dte.tn.gov.in/schemes-polytechnic-students?s=2025",
    "section": "DoTE historical laptop section",
    "checked": "2026-12-29",
    "summary": {
      "en": "The DoTE page describes the older free laptop programme begun in 2011–12, with a subsequent 2013–14 rule for first-year government/government-aided polytechnic students. This historical record does not establish a separate active 2026–27 intake.",
      "ta": "DoTE பக்கம் 2011–12 தொடங்கிய பழைய இலவச மடிக்கணினித் திட்டம், 2013–14 முதல் அரசு/உதவிபெறும் பாலிடெக்னிக் முதலாம் ஆண்டு விதி குறிப்பிடுகிறது. பழைய பதிவு தனி நடப்பு 2026–27 மனுவை உறுதி செய்யவில்லை.",
      "hi": "DoTE पृष्ठ 2011–12 की पुरानी मुफ्त लैपटॉप योजना और 2013–14 से सरकारी/सहायता पॉलिटेक्निक प्रथम वर्ष नियम बताता है। यह ऐतिहासिक रिकॉर्ड अलग सक्रिय 2026–27 आवेदन सिद्ध नहीं करता।"
    }
  },
  {
    "scheme": "tn-free-laptop",
    "id": "legacy-laptop-distinct",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://elcotlaptop.tn.gov.in/",
    "section": "Official ELCOT current Vetri route",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use the separately listed 2026–27 Vetri Laptop scheme for current institution-led eligibility review. The historical programme must not be counted as a second eligible laptop award. Do not assume a new student application is open.",
      "ta": "நடப்பு கல்வி நிறுவனம் வழி தகுதிக்கு தனியாக உள்ள 2026–27 வெற்றி மடிக்கணினித் திட்டத்தைப் பாருங்கள். பழைய திட்டத்தை இரண்டாம் மடிக்கணினிப் பயனாகக் கணக்கிட வேண்டாம். புதிய மாணவர் மனு திறந்தது என ஊகிக்க வேண்டாம்.",
      "hi": "वर्तमान संस्था-आधारित पात्रता के लिए अलग 2026–27 वेट्री लैपटॉप योजना देखें। पुरानी योजना को दूसरा लैपटॉप लाभ न गिनें। नया छात्र आवेदन खुला न मानें।"
    }
  },
  {
    "scheme": "tn-free-laptop",
    "id": "legacy-laptop-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://dte.tn.gov.in/schemes-polytechnic-students?s=2025",
    "section": "DoTE older programme description",
    "checked": "2026-12-29",
    "summary": {
      "en": "Older distribution was free laptops in specified institutions for digital access; not a cash payment. No fresh historical programme allocation verified for 2026–27.",
      "ta": "குறிப்பிட்ட நிறுவனங்களில் டிஜிட்டல் அணுகலுக்கு பழைய இலவச மடிக்கணினி விநியோகம்; பண உதவி அல்ல. பழைய திட்டத்தின் தனி 2026–27 ஒதுக்கீடு உறுதி இல்லை.",
      "hi": "पुरानी योजना में निर्दिष्ट संस्थानों को डिजिटल पहुँच हेतु मुफ्त लैपटॉप वितरण, नकद नहीं। पुराने कार्यक्रम की अलग 2026–27 नई राशि/आवंटन पुष्टि नहीं।"
    }
  },
  {
    "scheme": "tn-free-laptop",
    "id": "legacy-laptop-docs",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://dte.tn.gov.in/schemes-polytechnic-students?s=2025",
    "section": "DoTE historical overview",
    "checked": "2026-12-29",
    "summary": {
      "en": "No current separate application or document checklist for the historical programme is confirmed. Ask your institution about current Vetri beneficiary list and official requirements; never pay an unofficial registration fee.",
      "ta": "பழைய திட்டத்திற்கு தனி நடப்பு மனு அல்லது ஆவணப் பட்டியல் உறுதி இல்லை. வெற்றி பயனாளர் பட்டியல், அரசு தேவைகளை கல்வி நிறுவனத்திடம் கேளுங்கள்; அதிகாரப்பூர்வமற்ற பதிவுக் கட்டணம் செலுத்த வேண்டாம்.",
      "hi": "पुराने कार्यक्रम की अलग वर्तमान आवेदन या दस्तावेज़ सूची पुष्टि नहीं। वर्तमान वेट्री लाभार्थी सूची व सरकारी आवश्यकताएँ संस्था से पूछें; अनधिकृत पंजीकरण शुल्क न दें।"
    }
  },
  {
    "scheme": "tg-mahalaxmi-bus",
    "id": "tg-bus-scope",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://bhoopalapally.telangana.gov.in/scheme/mahalaxmi-women-empowerment/",
    "section": "Free travel and beneficiary",
    "checked": "2026-12-29",
    "summary": {
      "en": "Telangana-resident women, girls and transgender people can ride covered TGRTC Palle Velugu and Express buses within the state without fare. This is not the LPG subsidy.",
      "ta": "தெலங்கானாவைச் சேர்ந்த பெண்கள், சிறுமிகள், திருநங்கைகள் மாநிலத்துக்குள் பல்லெ வெலுகு மற்றும் எக்ஸ்பிரஸ் பேருந்துகளில் இலவசமாகப் பயணிக்கலாம். இது எரிவாயு மானியம் அல்ல.",
      "hi": "तेलंगाना निवासी महिलाएँ, बालिकाएँ और ट्रांसजेंडर व्यक्ति राज्य के भीतर शामिल पल्ले वेलुगु और एक्सप्रेस बसों में निःशुल्क यात्रा कर सकते हैं। यह LPG सहायता नहीं है।"
    }
  },
  {
    "scheme": "tg-mahalaxmi-bus",
    "id": "tg-bus-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://bhoopalapally.telangana.gov.in/scheme/mahalaxmi-women-empowerment/",
    "section": "How to apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "No separate application is required for bus travel; show Aadhaar to the conductor for a zero-fare ticket. Confirm accepted alternatives with TGRTC.",
      "ta": "பேருந்துப் பயணத்துக்கு தனி மனு இல்லை; நடத்துநரிடம் ஆதாரைக் காட்டி இலவசச் சீட்டு பெறுங்கள். மாற்று அடையாளச் சான்றை TGRTC-யிடம் உறுதிசெய்யுங்கள்.",
      "hi": "बस यात्रा के लिए अलग आवेदन नहीं; कंडक्टर को आधार दिखाकर शून्य किराया टिकट लें। वैकल्पिक प्रमाण TGRTC से पूछें।"
    }
  },
  {
    "scheme": "py-disability-scholarship",
    "id": "py-sch-eligible",
    "topics": [
      "age",
      "eligibility",
      "income"
    ],
    "url": "https://socwelfare.py.gov.in/award-scholarship-differently-abled-person-students",
    "section": "Eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "The state scholarship covers students with disability of at least 40%, age five or older, and five years of residence. The published annual income limit is ₹75,000.",
      "ta": "மாநில உதவித்தொகைக்கு குறைந்தது 40% மாற்றுத்திறன், 5 வயது, 5 ஆண்டு இருப்பிடம் வேண்டும். வெளியிடப்பட்ட ஆண்டு வருமான வரம்பு ₹75,000.",
      "hi": "राज्य छात्रवृत्ति के लिए कम से कम 40% दिव्यांगता, पाँच वर्ष आयु व पाँच वर्ष निवास; प्रकाशित वार्षिक आय सीमा ₹75,000 है।"
    }
  },
  {
    "scheme": "py-disability-scholarship",
    "id": "py-sch-rates",
    "topics": [
      "benefit"
    ],
    "url": "https://socwelfare.py.gov.in/award-scholarship-differently-abled-person-students",
    "section": "Benefits",
    "checked": "2026-12-29",
    "summary": {
      "en": "The December 2025-updated page lists monthly day scholar rates from ₹400 to ₹980 and hostel rates ₹800 to ₹1,540 by class/course. The 2024–25 report gives older annual rates; confirm the applicable award with the department.",
      "ta": "டிசம்பர் 2025 புதுப்பித்த பக்கத்தில் வகுப்பு/படிப்புக்கு ஏற்ப மாதாந்திர நாள் மாணவர் ₹400–₹980, விடுதி மாணவர் ₹800–₹1,540. 2024–25 அறிக்கையில் பழைய ஆண்டு விகிதம் உள்ளது; நடப்பு தொகையைத் துறையிடம் உறுதிசெய்யுங்கள்.",
      "hi": "दिसंबर 2025 के पृष्ठ पर कक्षा/पाठ्यक्रम के अनुसार मासिक डे-स्कॉलर ₹400–₹980, छात्रावासी ₹800–₹1,540; 2024–25 रिपोर्ट में पुराने वार्षिक दर हैं। लागू राशि विभाग से पुष्टि करें।"
    }
  },
  {
    "scheme": "py-disability-scholarship",
    "id": "py-sch-docs",
    "topics": [
      "documents"
    ],
    "url": "https://socwelfare.py.gov.in/sites/default/files/citizen-charter.pdf#page=15",
    "section": "Charter §1.9",
    "checked": "2026-12-29",
    "summary": {
      "en": "The scholarship checklist includes student photo, medical, income and community certificates, Aadhaar, ration card, passbook, institutional bonafide and previous-year marks.",
      "ta": "மாணவர் புகைப்படம், மருத்துவம், வருமானம், சமூகச் சான்று, ஆதார், குடும்ப அட்டை, வங்கிப் புத்தகம், கல்வி நிறுவன பயிலும் சான்று மற்றும் முந்தைய ஆண்டு மதிப்பெண் தேவை.",
      "hi": "छात्र फोटो, चिकित्सा, आय व जाति प्रमाण, आधार, राशन कार्ड, पासबुक, संस्थान बोनाफाइड और पिछले वर्ष की अंकसूची सूचीबद्ध हैं।"
    }
  },
  {
    "scheme": "py-disability-scholarship",
    "id": "py-sch-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://socwelfare.py.gov.in/differently-abled-persons-download-forms",
    "section": "Fresh and renewal application forms",
    "checked": "2026-12-29",
    "summary": {
      "en": "Confirm the current academic cycle and fresh or renewal form with the institution or regional Social Welfare office; the scholarship is distinct from central NSP awards.",
      "ta": "நடப்பு கல்வியாண்டு, புதிய/புதுப்பிப்பு படிவத்தை கல்வி நிறுவனம் அல்லது பிராந்திய சமூக நல அலுவலகத்திடம் உறுதிசெய்யுங்கள்; இது மத்திய NSP உதவித்தொகை அல்ல.",
      "hi": "वर्तमान शैक्षणिक चक्र और नया या नवीनीकरण फॉर्म संस्था/क्षेत्रीय समाज कल्याण कार्यालय से पूछें; यह केंद्रीय NSP से अलग है।"
    }
  },
  {
    "scheme": "py-disability-aid",
    "id": "py-aid-eligible",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://socwelfare.py.gov.in/grant-financial-assistance-differently-abled-person",
    "section": "Eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "No age minimum is specified; five years of Puducherry residence and annual income up to ₹75,000 are listed. Orthopaedic, hearing and visual disabilities at 40% or more are listed; intellectual disability has a separately stated IQ criterion. Confirm any exemptions or revised rules with the office.",
      "ta": "குறைந்தபட்ச வயது இல்லை; புதுச்சேரியில் 5 ஆண்டு இருப்பிடம், ஆண்டு வருமானம் ₹75,000 வரை. உடல், செவித்திறன், பார்வை மாற்றுத்திறன் 40% முதல்; அறிவுசார் மாற்றுத்திறனுக்கு தனி IQ நிபந்தனை. விதிவிலக்கை அலுவலகத்தில் உறுதிசெய்யுங்கள்.",
      "hi": "न्यूनतम आयु नहीं; पुडुचेरी में पाँच वर्ष निवास, वार्षिक आय ₹75,000 तक। अस्थि, श्रवण व दृष्टि दिव्यांगता 40% से; बौद्धिक दिव्यांगता का अलग IQ मानदंड है। छूट विभाग से जाँचें।"
    }
  },
  {
    "scheme": "py-disability-aid",
    "id": "py-aid-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://socwelfare.py.gov.in/grant-financial-assistance-differently-abled-person",
    "section": "Benefits",
    "checked": "2026-12-29",
    "summary": {
      "en": "Monthly disability bands 40–65%, 66–85%, and 86–100% have ₹3,000, ₹3,500 and ₹4,500 respectively. Age bands 60–79 and 80+ have separate ₹3,700 and ₹4,800 rates; do not add the two scales.",
      "ta": "மாதம் 40–65%, 66–85%, 86–100% மாற்றுத்திறனுக்கு முறையே ₹3,000, ₹3,500, ₹4,500. வயது 60–79, 80+ பிரிவுக்கு ₹3,700, ₹4,800; இரு தொகைகளையும் கூட்ட வேண்டாம்.",
      "hi": "40–65%, 66–85%, 86–100% दिव्यांगता पर मासिक ₹3,000, ₹3,500, ₹4,500। 60–79 व 80+ आयु पर अलग ₹3,700, ₹4,800; दोनों दरें न जोड़ें।"
    }
  },
  {
    "scheme": "py-disability-aid",
    "id": "py-aid-docs",
    "topics": [
      "documents"
    ],
    "url": "https://socwelfare.py.gov.in/sites/default/files/citizen-charter.pdf#page=7",
    "section": "Citizen Charter §1.1",
    "checked": "2026-12-29",
    "summary": {
      "en": "Published documents: medical, residence, income, community certificates; Aadhaar, ration card, bank passbook and applicant photo.",
      "ta": "மருத்துவம், இருப்பிடம், வருமானம், சமூகச் சான்றுகள்; ஆதார், குடும்ப அட்டை, வங்கிப் புத்தகம், விண்ணப்பதாரர் புகைப்படம்.",
      "hi": "चिकित्सा, निवास, आय व जाति प्रमाण; आधार, राशन कार्ड, बैंक पासबुक और फोटो।"
    }
  },
  {
    "scheme": "py-disability-aid",
    "id": "py-aid-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://socwelfare.py.gov.in/sites/default/files/citizen-charter.pdf#page=7",
    "section": "Citizen Charter §1.1",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply to the disability section of Social Welfare or regional office. Selection takes place periodically subject to funds; no approval is guaranteed.",
      "ta": "சமூக நல மாற்றுத்திறனாளர் பிரிவு அல்லது பிராந்திய அலுவலகத்தில் விண்ணப்பிக்கவும். நிதி இருப்புக்கு ஏற்ப காலமுறைத் தேர்வு; அனுமதி உறுதி இல்லை.",
      "hi": "समाज कल्याण के दिव्यांग अनुभाग या क्षेत्रीय कार्यालय में आवेदन करें। चयन समय-समय पर निधि उपलब्धता पर होता है; मंजूरी निश्चित नहीं।"
    }
  },
  {
    "scheme": "py-old-age-pension",
    "id": "py-oap-routes",
    "topics": [
      "eligibility",
      "age"
    ],
    "url": "https://wcd.py.gov.in/old-age-persons-and-destitutes-pension",
    "section": "Eligibility categories",
    "checked": "2026-12-29",
    "summary": {
      "en": "The department lists older persons above 55, widows above 18, women deserted for seven consecutive years, unmarried women above 40 and transgender people above 21. Confirm exact age boundary and route with WCD.",
      "ta": "55 வயதுக்கு மேற்பட்ட முதியோர், 18 மேற்பட்ட விதவைகள், தொடர்ந்து 7 ஆண்டு கைவிடப்பட்ட பெண்கள், 40 மேற்பட்ட திருமணமாகாத பெண்கள், 21 மேற்பட்ட திருநங்கைகள். சரியான வயது எல்லையைத் துறையிடம் கேளுங்கள்.",
      "hi": "55 से अधिक वृद्ध, 18 से अधिक विधवा, लगातार सात वर्ष परित्यक्ता, 40 से अधिक अविवाहित महिला व 21 से अधिक ट्रांसजेंडर श्रेणियाँ हैं। सही आयु सीमा विभाग से जाँचें।"
    }
  },
  {
    "scheme": "py-old-age-pension",
    "id": "py-oap-benefit",
    "topics": [
      "benefit",
      "status"
    ],
    "url": "https://styandptg.py.gov.in/2026/JANUARY/EXTRAORDINARYPART-II/1/03-PART-II%20dated%2012-01-2026.pdf#page=2",
    "section": "Amendment Rule 7(1), 12 January 2026",
    "checked": "2026-12-29",
    "summary": {
      "en": "The January 2026 Gazette revises the three monthly rates from ₹2,000/2,500/3,500 to ₹2,500/3,000/4,000. Read with the department age bands: 55–59 and other categories, 60–79, and 80+ respectively; confirm the current sanction.",
      "ta": "ஜனவரி 2026 அரசிதழ் மாத விகிதங்களை ₹2,000/2,500/3,500 இலிருந்து ₹2,500/3,000/4,000 ஆக உயர்த்தியது. துறை வயதுப் பிரிவுகள் 55–59 மற்றும் பிற பிரிவுகள், 60–79, 80+ உடன் படிக்கவும்; நடப்பு அனுமதியை உறுதிசெய்யுங்கள்.",
      "hi": "जनवरी 2026 राजपत्र ने मासिक दर ₹2,000/2,500/3,500 से ₹2,500/3,000/4,000 की। विभाग की 55–59 व अन्य श्रेणियाँ, 60–79 और 80+ आयु के साथ पढ़ें; वर्तमान मंजूरी जाँचें।"
    }
  },
  {
    "scheme": "py-old-age-pension",
    "id": "py-oap-docs",
    "topics": [
      "documents",
      "income"
    ],
    "url": "https://wcd.py.gov.in/old-age-persons-and-destitutes-pension",
    "section": "Certificates to enclose",
    "checked": "2026-12-29",
    "summary": {
      "en": "The current department page lists ₹75,000 income certificate, residence and identification, certified age evidence and ration/ID card. Widow route needs spouse death certificate; deserted women have separate evidence and affidavit.",
      "ta": "துறைப் பக்கத்தில் ₹75,000 வருமானச் சான்று, இருப்பிடம், அடையாளம், சான்றொப்ப வயதுச் சான்று மற்றும் குடும்ப/அடையாள அட்டை. விதவைக்கு கணவர் இறப்புச் சான்று; கைவிடப்பட்ட பெண்களுக்கு தனிச் சான்றும் உறுதிமொழியும்.",
      "hi": "विभाग पृष्ठ ₹75,000 आय प्रमाण, निवास/पहचान, प्रमाणित आयु और राशन/पहचान कार्ड बताता है। विधवा के लिए पति मृत्यु प्रमाण; परित्यक्ता के अलग प्रमाण व शपथपत्र।"
    }
  },
  {
    "scheme": "py-old-age-pension",
    "id": "py-oap-apply",
    "topics": [
      "apply",
      "eligibility"
    ],
    "url": "https://wcd.py.gov.in/sites/default/files/oap-rules.pdf#page=4",
    "section": "Rules 4–5",
    "checked": "2026-12-29",
    "summary": {
      "en": "Form I is submitted to the relevant WCD office. Old rules also restrict overlapping government assistance; verify amendments and current requirements rather than treating age alone as eligibility.",
      "ta": "படிவம் I உரிய மகளிர் குழந்தைகள் மேம்பாட்டு அலுவலகத்தில் அளிக்கவும். பழைய விதியில் பிற அரசு உதவி சேர்த்து பெறக் கட்டுப்பாடு உள்ளது; திருத்தங்களை உறுதிசெய்யுங்கள்; வயது மட்டும் தகுதி அல்ல.",
      "hi": "फॉर्म I संबंधित महिला एवं बाल विकास कार्यालय को दें। पुराने नियम अन्य सरकारी सहायता पर रोक भी बताते हैं; संशोधन जाँचें, केवल आयु से पात्रता न मानें।"
    }
  },
  {
    "scheme": "sukanya-samriddhi",
    "id": "ssa-eligibility",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://www.indiapost.gov.in/VAS/DOP_PDFFiles/Savings%20Bank/Sukanya%20Samriddhi%20Account%20Scheme%202019%20English.pdf#page=2",
    "section": "Rule 3",
    "checked": "2026-12-29",
    "summary": {
      "en": "A parent or guardian opens one account in the name of a girl younger than 10; normally at most two girls per family. The multiple-birth exception needs the prescribed affidavit and birth certificates.",
      "ta": "10 வயது நிறைவடையாத பெண் குழந்தைக்கு பாதுகாவலர் ஒரு கணக்கு; குடும்பத்தில் பொதுவாக இரு பெண்களுக்கு மட்டும். பல குழந்தைப் பிறப்பு விதிவிலக்குக்கு உறுதிமொழி, பிறப்புச் சான்றுகள் வேண்டும்.",
      "hi": "10 वर्ष से कम बालिका के नाम अभिभावक एक खाता खोलता है; सामान्यतः परिवार में दो बालिकाएँ। बहु-जन्म अपवाद के लिए शपथपत्र और जन्म प्रमाण आवश्यक हैं।"
    }
  },
  {
    "scheme": "sukanya-samriddhi",
    "id": "ssa-balance",
    "topics": [
      "benefit",
      "fee"
    ],
    "url": "https://www.indiapost.gov.in/VAS/DOP_PDFFiles/Savings%20Bank/Sukanya%20Samriddhi%20Account%20Scheme%202019%20English.pdf#page=2",
    "section": "Rule 4",
    "checked": "2026-12-29",
    "summary": {
      "en": "Minimum annual deposit ₹250; maximum ₹1.5 lakh per financial year. Deposits can be made for 15 years. It is a savings account, not a government cash grant.",
      "ta": "ஆண்டு குறைந்தபட்ச வைப்பு ₹250, அதிகபட்சம் ₹1.5 லட்சம். 15 ஆண்டுகள் வரை வைக்கலாம். இது சேமிப்புக் கணக்கு; இலவச அரசு உதவித்தொகை அல்ல.",
      "hi": "न्यूनतम वार्षिक जमा ₹250, अधिकतम ₹1.5 लाख। 15 वर्ष तक जमा। यह बचत खाता है, सरकारी नकद अनुदान नहीं।"
    }
  },
  {
    "scheme": "sukanya-samriddhi",
    "id": "ssa-maturity",
    "topics": [
      "benefit"
    ],
    "url": "https://www.indiapost.gov.in/VAS/DOP_PDFFiles/Savings%20Bank/Sukanya%20Samriddhi%20Account%20Scheme%202019%20English.pdf#page=3",
    "section": "Rules 8–9",
    "checked": "2026-12-29",
    "summary": {
      "en": "Maturity is 21 years from opening. Education withdrawal is capped at 50% of the preceding financial-year balance subject to age 18 or passing class 10 and admission/fee evidence. Interest changes; check the current rate.",
      "ta": "கணக்கு தொடங்கி 21 ஆண்டில் முதிர்வு. 18 வயது அல்லது 10ஆம் வகுப்பு தேர்ச்சி, சேர்க்கை/கட்டணச் சான்றுடன் முந்தைய நிதியாண்டு இருப்பில் 50% வரை கல்விக்காக எடுக்கலாம். நடப்பு வட்டியைச் சரிபார்க்கவும்.",
      "hi": "खाता खुलने से 21 वर्ष में परिपक्वता। शिक्षा के लिए 18 वर्ष या दसवीं पास और प्रवेश/फीस प्रमाण पर पिछले वित्तीय वर्ष की शेष राशि का 50% तक निकासी। वर्तमान ब्याज दर जाँचें।"
    }
  },
  {
    "scheme": "sukanya-samriddhi",
    "id": "ssa-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.indiapost.gov.in/VAS/DOP_PDFFiles/Savings%20Bank/Sukanya%20Samriddhi%20Account%20Scheme%202019%20English.pdf#page=5",
    "section": "Form 1 and Rule 3",
    "checked": "2026-12-29",
    "summary": {
      "en": "For a new account, use Form 1 with the girl’s birth certificate and guardian identification/address KYC. Check the applicable multiple-birth affidavit if relevant.",
      "ta": "புதிய கணக்குக்கு படிவம் 1, பெண் குழந்தை பிறப்புச் சான்று, பாதுகாவலரின் அடையாள/முகவரி KYC; பல குழந்தைப் பிறப்பு விதிவிலக்குக்கு உறுதிமொழி தேவைப்படலாம்.",
      "hi": "नए खाते के लिए फॉर्म 1, बालिका जन्म प्रमाण और अभिभावक पहचान/पता KYC; बहु-जन्म अपवाद में शपथपत्र जाँचें।"
    }
  },
  {
    "scheme": "scholarship-nsp",
    "id": "nsp-scope",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://scholarships.gov.in/Students",
    "section": "Student portal",
    "checked": "2026-12-29",
    "summary": {
      "en": "NSP is a portal, not one scholarship. Eligibility and deadlines differ by scheme and academic year. For AY 2026–27 the portal allows one merit-based and one or more welfare schemes subject to their criteria.",
      "ta": "NSP ஒரு தளம்; தனி உதவித்தொகை அல்ல. திட்டம், கல்வியாண்டுக்கு தகுதி, காலக்கெடு வேறு. 2026–27ல் விதிகளுக்கு உட்பட்டு ஒரு திறமை சார்ந்த, ஒன்று அல்லது பல நலத்திட்ட உதவித்தொகைகளுக்கு விண்ணப்பிக்கலாம்.",
      "hi": "NSP एक पोर्टल है, एक छात्रवृत्ति नहीं। योजना/वर्ष के अनुसार पात्रता और समय सीमा अलग। 2026–27 में नियम अनुसार एक मेरिट और एक या अधिक कल्याण छात्रवृत्तियाँ संभव हैं।"
    }
  },
  {
    "scheme": "scholarship-nsp",
    "id": "nsp-otr",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://scholarships.gov.in/public/FAQ/OTR%20FAQ%20v1.4.pdf?v=1#page=3",
    "section": "OTR FAQ",
    "checked": "2026-12-29",
    "summary": {
      "en": "One-time registration uses Aadhaar or EID; guardian Aadhaar is possible for minors as prescribed. Use an active mobile number; follow the official face authentication requirements. An OTR alone is not a scholarship application.",
      "ta": "ஒருமுறை பதிவுக்கு ஆதார் அல்லது EID; சிறார்களுக்கு வழிமுறைப்படி பாதுகாவலர் ஆதார். செயலில் உள்ள கைப்பேசி எண், அரசு முக அங்கீகார வழிமுறையைப் பின்பற்றுங்கள். OTR மட்டும் விண்ணப்பமல்ல.",
      "hi": "एकबार पंजीकरण में आधार या EID; नाबालिग के लिए नियमानुसार अभिभावक आधार। सक्रिय मोबाइल नंबर और आधिकारिक फेस प्रमाणीकरण करें। OTR स्वयं छात्रवृत्ति आवेदन नहीं है।"
    }
  },
  {
    "scheme": "scholarship-nsp",
    "id": "nsp-application",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://scholarships.gov.in/Students",
    "section": "Fresh/Renewal login",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use the OTR number and password for the applicable fresh or renewal application. Check the exact scheme window, eligibility checklist and institution verification; do not reuse another scheme’s documents.",
      "ta": "சரியான புதிய/புதுப்பிப்பு மனுவுக்கு OTR எண், கடவுச்சொல்லைப் பயன்படுத்துங்கள். அந்தத் திட்டத்தின் காலக்கெடு, ஆவணப் பட்டியல், கல்வி நிறுவன சரிபார்ப்பைப் பாருங்கள். மற்ற திட்ட ஆவணங்களைப் பொதுவாகப் பயன்படுத்தாதீர்கள்.",
      "hi": "लागू नया/नवीनीकरण आवेदन OTR नंबर व पासवर्ड से करें। योजना की समय सीमा, पात्रता सूची और संस्थान सत्यापन जाँचें; दूसरी योजना के दस्तावेज न मानें।"
    }
  },
  {
    "scheme": "stand-up-india",
    "id": "supi-status",
    "topics": [
      "status"
    ],
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2334978&lang=1&reg=3",
    "section": "Cabinet decision 11 November 2026",
    "checked": "2026-12-29",
    "summary": {
      "en": "Cabinet approved continuation until 31 March 2031. This supersedes the earlier scheme-period end; confirm present bank intake before applying.",
      "ta": "31 மார்ச் 2031 வரை தொடர நவம்பர் 2026 அமைச்சரவை ஒப்புதல். முந்தைய காலக்கெடு மாற்றப்பட்டது; நடப்பு வங்கி விண்ணப்பத்தை உறுதிசெய்யவும்.",
      "hi": "नवंबर 2026 मंत्रिमंडल ने 31 मार्च 2031 तक जारी रखने की स्वीकृति दी। पुरानी अवधि समाप्ति अब लागू नहीं; वर्तमान बैंक आवेदन जाँचें।"
    }
  },
  {
    "scheme": "stand-up-india",
    "id": "supi-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2334978&lang=1&reg=3",
    "section": "Eligible borrowers/sectors",
    "checked": "2026-12-29",
    "summary": {
      "en": "New or first-time greenfield enterprise by women, SC or ST entrepreneurs; manufacturing, services, trading and allied agricultural enterprises are covered. Not every business qualifies.",
      "ta": "பெண்கள், SC/ST தொழில்முனைவோரின் புதிய தொழில்; உற்பத்தி, சேவை, வணிகம் மற்றும் வேளாண் சார்ந்த தொழில்கள். எல்லா வணிகமும் தகுதி பெறாது.",
      "hi": "महिला, SC या ST उद्यमियों का नया ग्रीनफील्ड उद्यम; विनिर्माण, सेवा, व्यापार और कृषि-संबद्ध गतिविधियाँ शामिल। हर व्यवसाय पात्र नहीं।"
    }
  },
  {
    "scheme": "stand-up-india",
    "id": "supi-loan",
    "topics": [
      "benefit"
    ],
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2334978&lang=1&reg=3",
    "section": "Quantum of support",
    "checked": "2026-12-29",
    "summary": {
      "en": "New Cabinet terms specify loans above ₹10 lakh and up to ₹1 crore, up to 85% of project cost. The 85% credit guarantee is for the loan, not a cash subsidy to the borrower.",
      "ta": "புதிய அமைச்சரவை விதியில் ₹10 லட்சத்துக்கு மேல் ₹1 கோடி வரை, திட்டச் செலவில் 85% வரை கடன். 85% கடன் உத்தரவாதமே தவிர இலவச மானியம் அல்ல.",
      "hi": "नई मंत्रिमंडल शर्तों में ₹10 लाख से अधिक से ₹1 करोड़, परियोजना लागत के 85% तक ऋण। 85% ऋण गारंटी है, नकद सब्सिडी नहीं।"
    }
  },
  {
    "scheme": "stand-up-india",
    "id": "supi-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://financialservices.gov.in/stand-india-scheme-supi",
    "section": "Bank and StandUpMitra guidance",
    "checked": "2026-12-29",
    "summary": {
      "en": "A participating lender or StandUpMitra guides the proposed enterprise and loan application; confirm the current category, ownership, project and KYC records the lender requires. No fixed current universal checklist established.",
      "ta": "புதிய தொழில், கடன் மனுவுக்கு பங்கேற்கும் வங்கி அல்லது StandUpMitra வழிகாட்டும். நடப்பு பிரிவு, உரிமை, தொழில் திட்டம், KYC சான்றுகளை வங்கியிடம் உறுதிசெய்யுங்கள். பொதுவான உறுதியான பட்டியல் இல்லை.",
      "hi": "भागीदार बैंक या StandUpMitra नए उद्यम व ऋण आवेदन में मार्गदर्शन देता है। श्रेणी, स्वामित्व, परियोजना और KYC रिकॉर्ड की वर्तमान सूची बैंक से पूछें; एक तय सार्वभौमिक सूची पुष्टि नहीं।"
    }
  },
  {
    "scheme": "tn-disability-pension",
    "id": "daps-current-gates",
    "topics": [
      "age",
      "eligibility",
      "income"
    ],
    "url": "https://cra.tn.gov.in/about_schemes_t.php",
    "section": "State pension table, row 1",
    "checked": "2026-12-29",
    "summary": {
      "en": "Age 18+, disability at least 40%. Unemployed persons are listed, as well as privately employed or self-employed persons with own annual income at most ₹3 lakh. The office confirms the applicable route.",
      "ta": "18 வயது முதல், 40% அல்லது மேல் மாற்றுத்திறன். வேலையில்லாதவர்கள் அல்லது தனியார்/சுயவேலை ஆண்டு தனிப்பட்ட வருமானம் ₹3 லட்சம் வரை. உரிய பிரிவை அலுவலகம் உறுதிசெய்யும்.",
      "hi": "18 वर्ष से, 40% या अधिक दिव्यांगता। बेरोजगार या निजी/स्वरोजगार में व्यक्तिगत वार्षिक आय ₹3 लाख तक। कार्यालय लागू मार्ग जाँचता है।"
    }
  },
  {
    "scheme": "tn-destitute-widow-pension",
    "id": "destitute-widow-gates",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://cra.tn.gov.in/about_schemes_t.php",
    "section": "State pension table, row 2",
    "checked": "2026-12-29",
    "summary": {
      "en": "The state route requires a destitute widow aged at least 18 and immovable asset value no greater than ₹1 lakh. Separate from the central widow pension. Confirm exemptions and official assessment.",
      "ta": "மாநில வழியில் 18 வயது முதல் ஆதரவற்ற விதவை, அசையாச் சொத்து ₹1 லட்சம் வரை வேண்டும். மத்திய விதவை ஓய்வூதியத்திலிருந்து வேறு. விதிவிலக்கை அலுவலகத்தில் உறுதிசெய்யுங்கள்.",
      "hi": "राज्य मार्ग में 18 वर्ष या अधिक निराश्रित विधवा और अचल संपत्ति ₹1 लाख तक। केंद्रीय विधवा पेंशन से अलग। छूट व आधिकारिक जाँच की पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-samathuva-vettu-manai",
    "id": "svm-one-family",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/samathuva-vettu-manai-thittam",
    "section": "Eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "The current directorate page also specifies annual family income at most ₹1 lakh, no own house or site and only one application per family.",
      "ta": "நடப்பு இயக்குநரகப் பக்கத்தில் குடும்ப ஆண்டு வருமானம் ₹1 லட்சம் வரை, சொந்த வீடு/மனை இல்லாத நிலை, குடும்பத்திற்கு ஒரு விண்ணப்பம் மட்டும்.",
      "hi": "मौजूदा निदेशालय पृष्ठ के अनुसार परिवार की वार्षिक आय ₹1 लाख तक, अपना मकान/भूखंड नहीं, परिवार में एक आवेदन।"
    }
  },
  {
    "scheme": "tn-adw-skill-voucher",
    "id": "adw-skill-course-admission",
    "topics": [
      "eligibility",
      "documents",
      "apply"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/skill-voucher-scheme",
    "section": "Eligibility and documents",
    "checked": "2026-12-29",
    "summary": {
      "en": "The separate government scheme page requires recognized skill-course admission and lists admission proof, income certificate, community certificate, Aadhaar and passbook. The detailed scholarship page has additional post-matric and marks rules; confirm both with the institution.",
      "ta": "தனி அரசு திட்டப் பக்கத்தில் அங்கீகரிக்கப்பட்ட திறன் பயிற்சிச் சேர்க்கை, சேர்க்கைச் சான்று, வருமானம், சமூகச் சான்று, ஆதார், வங்கிப் புத்தகம் உள்ளன. விரிவான உதவித்தொகைப் பக்கத்தின் முந்தைய உதவி மற்றும் மதிப்பெண் விதிகளையும் கல்வி நிறுவனத்திடம் உறுதிசெய்யுங்கள்.",
      "hi": "अलग सरकारी योजना पृष्ठ मान्यता प्राप्त कौशल पाठ्यक्रम में प्रवेश व प्रवेश प्रमाण, आय, जाति प्रमाण, आधार, पासबुक बताता है। विस्तृत छात्रवृत्ति पृष्ठ के पोस्ट-मैट्रिक और अंक नियम भी संस्था से जाँचें।"
    }
  },
  {
    "scheme": "tn-deserted-women-pension",
    "id": "deserted-current-gates",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://cra.tn.gov.in/about_schemes_t.php",
    "section": "State pension table, row 4",
    "checked": "2026-12-29",
    "summary": {
      "en": "Destitute women aged 30+ who are legally divorced, deserted at least five years, or have a legal separation certificate from court; immovable assets at most ₹1 lakh. Official assessment required.",
      "ta": "30 வயது முதல் ஆதரவற்ற பெண்கள்; சட்ட விவாகரத்து, குறைந்தது 5 ஆண்டு கைவிடப்பட்ட நிலை அல்லது நீதிமன்றச் சட்டப் பிரிவுச் சான்று; அசையாச் சொத்து ₹1 லட்சம் வரை. அரசு சரிபார்ப்பு தேவை.",
      "hi": "30 वर्ष या अधिक निराश्रित महिला; कानूनी तलाक, पाँच वर्ष परित्याग या अदालती अलगाव; अचल संपत्ति ₹1 लाख तक। आधिकारिक जाँच जरूरी।"
    }
  },
  {
    "scheme": "tn-unmarried-women-pension",
    "id": "unmarried-current-gates",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://cra.tn.gov.in/about_schemes_t.php",
    "section": "State pension table, row 5",
    "checked": "2026-12-29",
    "summary": {
      "en": "Destitute unmarried women aged 50+ with immovable assets at most ₹1 lakh. Official assessment required.",
      "ta": "50 வயது முதல் ஆதரவற்ற திருமணமாகாத பெண்கள்; அசையாச் சொத்து ₹1 லட்சம் வரை. அரசு சரிபார்ப்பு தேவை.",
      "hi": "50 वर्ष या अधिक निराश्रित अविवाहित महिला; अचल संपत्ति ₹1 लाख तक। आधिकारिक जाँच जरूरी।"
    }
  },
  {
    "scheme": "tn-disability-unemployment-assistance",
    "id": "disability-ua-extra-rules",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.employmentexchange.tn.gov.in/pdf/dept_books/Additional_syllabus_for_Departmental_exam.pdf#page=51",
    "section": "Conditions to avail assistance; GO1 31 January 2017",
    "checked": "2026-12-29",
    "summary": {
      "en": "The department training handbook says no current school/college enrollment or government/private/self-employment. Above age 45, the applicant must not receive disability pension and must give the prescribed affidavit. There is no general upper age limit.",
      "ta": "துறை கையேட்டின்படி தற்போதைய பள்ளி/கல்லூரி மாணவர் அல்ல, அரசு/தனியார்/சுயவேலை இல்லை. 45 வயதுக்கு மேல் மாற்றுத்திறன் ஓய்வூதியம் பெறக்கூடாது; உரிய உறுதிமொழி தேவை. பொதுவான அதிகபட்ச வயது இல்லை.",
      "hi": "विभाग की पुस्तिका में वर्तमान स्कूल/कॉलेज नामांकन व सरकारी/निजी/स्वरोजगार नहीं। 45 वर्ष से ऊपर दिव्यांगता पेंशन नहीं और निर्धारित शपथपत्र। सामान्य ऊपरी आयु सीमा नहीं।"
    }
  },
  {
    "scheme": "od-cm-kisan",
    "id": "odcmk-benefits",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://gajapati.odisha.gov.in/en/departments/agriculture",
    "section": "CM-KISAN",
    "checked": "2026-12-29",
    "summary": {
      "en": "Eligible Odisha small and marginal farmers receive ₹4,000 yearly in two crop seasons. Eligible landless agricultural households get ₹12,500 livelihood aid; it is separate from PM-KISAN.",
      "ta": "ஒடிசா தகுதியான சிறு குறு விவசாயிகளுக்கு இரண்டு பருவத்தில் ஆண்டுக்கு ₹4,000; தகுதியான நிலமற்ற விவசாயக் குடும்பங்களுக்கு ₹12,500 வாழ்வாதார உதவி. PM-KISAN தனித் திட்டம்.",
      "hi": "ओडिशा के पात्र छोटे/सीमांत किसानों को दो फसल मौसम में ₹4,000 वार्षिक; पात्र भूमिहीन कृषि परिवारों को ₹12,500 आजीविका सहायता। PM-KISAN अलग है।"
    }
  },
  {
    "scheme": "od-cm-kisan",
    "id": "odcmk-urban",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://cmkisan.odisha.gov.in/pdf/InclusionOfCm-Scheme.pdf#page=1",
    "section": "Government letter 6 February 2025",
    "checked": "2026-12-29",
    "summary": {
      "en": "The later government instruction includes eligible urban small and marginal farmers in addition to rural ones. Do not reject an urban small farmer based on the older SOP. Landless household eligibility remains a separate route.",
      "ta": "6 பிப்ரவரி 2025 அரசு ஆணை ஊரகத்துடன் தகுதியான நகரச் சிறு குறு விவசாயிகளையும் சேர்த்தது. பழைய வழிமுறையால் நகர விவசாயியை நிராகரிக்க வேண்டாம். நிலமற்ற குடும்பம் தனிப் பிரிவு.",
      "hi": "6 फरवरी 2025 के बाद पात्र शहरी छोटे/सीमांत किसान भी शामिल। पुराने SOP के कारण शहरी किसान को अस्वीकार न करें; भूमिहीन परिवार का अलग मार्ग है।"
    }
  },
  {
    "scheme": "od-cm-kisan",
    "id": "odcmk-docs",
    "topics": [
      "documents"
    ],
    "url": "https://gajapati.odisha.gov.in/en/departments/agriculture",
    "section": "CM-KISAN document list",
    "checked": "2026-12-29",
    "summary": {
      "en": "Current district guidance lists Aadhaar, ration card, passbook first page and mobile, AgriStack Farmer ID; cultivator land record and, where applicable, landless MGNREGA job card.",
      "ta": "மாவட்ட பட்டியல் ஆதார், குடும்ப அட்டை, வங்கிப் புத்தக முதல் பக்கம், கைப்பேசி, AgriStack விவசாயி ID; பயிரிடுபவருக்கு நிலப் பதிவு, நிலமற்றவருக்கு பொருந்தினால் MGNREGA வேலை அட்டை.",
      "hi": "वर्तमान जिला सूची आधार, राशन कार्ड, पासबुक प्रथम पृष्ठ, मोबाइल, AgriStack किसान ID; कृषक का भूमि रिकॉर्ड और भूमिहीन के लिए लागू MGNREGA जॉब कार्ड।"
    }
  },
  {
    "scheme": "od-cm-kisan",
    "id": "odcmk-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://cmkisan.odisha.gov.in/pdf/SOP-for-CM-KISAN.pdf#page=3",
    "section": "Registration, verification",
    "checked": "2026-12-29",
    "summary": {
      "en": "The CM-KISAN portal accepts farmer registration and grievances. Complete Krushak Odisha/AgriStack requirements, Aadhaar-linked bank and official verification; retain registration token. Confirm current eligibility category and deductions.",
      "ta": "CM-KISAN தளத்தில் பதிவு மற்றும் குறைதீர். Krushak Odisha/AgriStack தேவைகள், ஆதார் இணைத்த வங்கி, அரசு சரிபார்ப்பை முடித்து பதிவு எண்ணைப் பாதுகாக்கவும். பிரிவை உறுதிசெய்யுங்கள்.",
      "hi": "CM-KISAN पोर्टल पर पंजीकरण व शिकायत। Krushak Odisha/AgriStack, आधार-लिंक बैंक एवं आधिकारिक सत्यापन पूरा करें; टोकन रखें। पात्र श्रेणी जाँचें।"
    }
  },
  {
    "scheme": "od-krishi-vidya",
    "id": "odkvn-eligible",
    "topics": [
      "eligibility"
    ],
    "url": "https://agri.odisha.gov.in/sites/default/files/2025-03/6728a6c09079e1730717376.pdf#page=2",
    "section": "Guideline §4",
    "checked": "2026-12-29",
    "summary": {
      "en": "The applicant’s parent must be an eligible CM-KISAN cultivation or landless-support beneficiary at district verification. Merit admission to covered professional/technical course is needed; private institutions outside Odisha are excluded.",
      "ta": "மாவட்ட சரிபார்ப்பில் பெற்றோர் தகுதியான CM-KISAN பயிர் அல்லது நிலமற்ற உதவிப் பயனாளர் வேண்டும். பொருந்தும் தொழில்முறை/தொழில்நுட்ப படிப்பில் திறமை அடிப்படை சேர்க்கை; ஒடிசா வெளி தனியார் கல்வி நிறுவனம் இல்லை.",
      "hi": "जिला सत्यापन पर माता-पिता पात्र CM-KISAN खेती या भूमिहीन सहायता लाभार्थी हों। पात्र व्यावसायिक/तकनीकी पाठ्यक्रम में मेरिट प्रवेश; ओडिशा से बाहर निजी संस्थान नहीं।"
    }
  },
  {
    "scheme": "od-krishi-vidya",
    "id": "odkvn-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://agri.odisha.gov.in/sites/default/files/2025-03/6728a6c09079e1730717376.pdf#page=3",
    "section": "Guideline §5",
    "checked": "2026-12-29",
    "summary": {
      "en": "Covered government institution fees subject to admissibility exclude refundable deposits; private/self-financing fees are capped. Premier government institution actual recommended fees capped ₹1 lakh. Mess/hostel allowance ₹1,200/month for UG/PG/PhD and ₹1,000 for diploma/ITI for ten months.",
      "ta": "அரசு நிறுவன அனுமதிக்கப்பட்ட கட்டணம், திருப்பித் தரும் வைப்புத் தொகை தவிர; தனியார்/சுயநிதி கட்டண வரம்பு. முன்னணி அரசு நிறுவனம் பரிந்துரைத்த கட்டணம் ₹1 லட்சம் வரை. 10 மாதங்கள் UG/PG/PhD ₹1,200, பட்டயம்/ITI ₹1,000 விடுதி/உணவுப்படி.",
      "hi": "सरकारी संस्थान की अनुमत फीस, वापसी योग्य जमा नहीं; निजी/स्ववित्तपोषित फीस पर सीमा। प्रमुख सरकारी संस्थान अनुशंसित फीस ₹1 लाख तक। दस माह UG/PG/PhD ₹1,200 और डिप्लोमा/ITI ₹1,000 मेस/छात्रावास।"
    }
  },
  {
    "scheme": "od-krishi-vidya",
    "id": "odkvn-docs",
    "topics": [
      "documents",
      "eligibility"
    ],
    "url": "https://agri.odisha.gov.in/sites/default/files/2025-03/6728a6c09079e1730717376.pdf#page=4",
    "section": "Guideline §§6–7",
    "checked": "2026-12-29",
    "summary": {
      "en": "Parent beneficiary confirmation, admission/roll records and class 10 certificate for parent-name check; own Aadhaar-linked student bank account. Declare no other scholarship or opt to shift; one professional course only, with separate PhD fellowship adjustment.",
      "ta": "பெற்றோர் பயனாளர் உறுதி, சேர்க்கை/ரோல் பதிவு, பெற்றோர் பெயர் சரிபார்க்க 10ஆம் வகுப்புச் சான்று; மாணவரின் ஆதார் இணைத்த சொந்த வங்கிக் கணக்கு. பிற உதவித்தொகை இல்லை அல்லது மாற்றம், ஒரு தொழில்முறை படிப்பு மட்டும்; PhD உதவித்தொகை தனிக் கழிப்பு.",
      "hi": "अभिभावक लाभार्थी पुष्टि, प्रवेश/रोल रिकॉर्ड, नाम के लिए दसवीं प्रमाण; छात्र का स्वयं आधार-लिंक बैंक खाता। अन्य छात्रवृत्ति नहीं या बदलने की घोषणा; एक व्यावसायिक पाठ्यक्रम, PhD फेलोशिप का अलग समायोजन।"
    }
  },
  {
    "scheme": "od-krishi-vidya",
    "id": "odkvn-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://agri.odisha.gov.in/sites/default/files/2025-03/6728a6c09079e1730717376.pdf#page=5",
    "section": "Guideline §§8–10",
    "checked": "2026-12-29",
    "summary": {
      "en": "Only online verified application via Odisha State Scholarship portal. Institution and CDAO verify, then DBT. Guidelines plan July/August and November/December windows, subject to revision; check the current announcement.",
      "ta": "ஒடிசா உதவித்தொகைத் தளத்தில் சரிபார்த்த இணைய மனு மட்டும். கல்வி நிறுவனம், CDAO சரிபார்த்து வங்கியில் வரவு. ஜூலை/ஆகஸ்ட், நவம்பர்/டிசம்பர் திட்டமிடப்பட்ட காலம் மாற்றப்படலாம்; நடப்பு அறிவிப்பு பாருங்கள்.",
      "hi": "ओडिशा छात्रवृत्ति पोर्टल में केवल सत्यापित ऑनलाइन आवेदन। संस्थान व CDAO जाँच के बाद DBT। जुलाई/अगस्त और नवंबर/दिसंबर समय प्रस्तावित, बदल सकता है; वर्तमान सूचना देखें।"
    }
  },
  {
    "scheme": "ap-annadata",
    "id": "ap-annadata-support",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://tirupati.ap.gov.in/agriculture/",
    "section": "Annadatha Sukhibhava–PM KISAN",
    "checked": "2026-12-29",
    "summary": {
      "en": "For eligible landholder and ROFR cultivator families, the district lists ₹20,000 annually inclusive of ₹6,000 central PM-KISAN, not an extra ₹20,000 on top. Eligible landless cultivators have a separate state-funded ₹20,000 route.",
      "ta": "தகுதியான நிலஉடைமை, ROFR பயிரிடும் குடும்பங்களுக்கு ஆண்டு ₹20,000, மத்திய ₹6,000 PM-KISAN உட்பட. நிலமற்ற பயிரிடுவோருக்கு தனி மாநில ₹20,000 வழி.",
      "hi": "पात्र भूमिधर और ROFR कृषक परिवार को वार्षिक ₹20,000 में केंद्रीय ₹6,000 PM-KISAN शामिल। पात्र भूमिहीन कृषकों के लिए अलग राज्य-वित्तपोषित ₹20,000 मार्ग।"
    }
  },
  {
    "scheme": "ap-annadata",
    "id": "ap-annadata-docs",
    "topics": [
      "documents",
      "eligibility"
    ],
    "url": "https://tirupati.ap.gov.in/agriculture/",
    "section": "Agricultural credit / CCRC",
    "checked": "2026-12-29",
    "summary": {
      "en": "Crop Cultivator Rights Card (CCRC) is the tenant farmer’s 11-month crop-right record for scheme benefits. Landholder/ROFR evidence is a separate route; confirm the exact current checklist with agriculture officials.",
      "ta": "குத்தகை விவசாயிக்கு CCRC 11 மாத பயிர் உரிமைச் சான்று. நிலஉடைமை/ROFR தனி வழி; நடப்பு ஆவணங்களை வேளாண் அலுவலகத்தில் உறுதிசெய்யுங்கள்.",
      "hi": "किरायेदार कृषक का CCRC 11 माह का फसल अधिकार रिकॉर्ड है। भूमिधर/ROFR का अलग मार्ग; वर्तमान सूची कृषि कार्यालय से जाँचें।"
    }
  },
  {
    "scheme": "ap-annadata",
    "id": "ap-annadata-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://tirupati.ap.gov.in/agriculture/",
    "section": "District agriculture office",
    "checked": "2026-12-29",
    "summary": {
      "en": "Request verification of the correct landholder or landless cultivator record from the local agriculture office. The page does not confirm a current universal application window.",
      "ta": "உரிய நிலஉடைமை அல்லது நிலமற்ற பயிரிடுபவர் பதிவை உள்ளூர் வேளாண் அலுவலகத்தில் உறுதிசெய்யுங்கள். நடப்பு பொதுவான விண்ணப்ப காலம் பக்கத்தில் உறுதி இல்லை.",
      "hi": "स्थानीय कृषि कार्यालय से भूमिधर या भूमिहीन कृषक रिकॉर्ड जाँचें। पृष्ठ वर्तमान सार्वभौमिक आवेदन समय की पुष्टि नहीं करता।"
    }
  },
  {
    "scheme": "ap-jnanabhumi-postmatric",
    "id": "apjnb-eligibility",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://jnanabhumi.ap.gov.in/",
    "section": "Post Matric Scholarships, eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Official portal lists SC/ST/BC/EBC/Kapu/Minority and differently abled students in eligible ITI, polytechnic and higher courses, 75% attendance and family annual income at most ₹2.5 lakh. Management/spot quota, distance education and private/deemed universities are exclusions; PG restrictions and family land/asset/employment checks apply.",
      "ta": "அரசுத் தளத்தில் தகுதியான ITI, பட்டயம், உயர்கல்வியில் SC/ST/BC/EBC/Kapu/சிறுபான்மை/மாற்றுத்திறனாளர் மாணவர், 75% வருகை, குடும்ப ஆண்டு வருமானம் ₹2.5 லட்சம் வரை. மேலாண்மை/spot quota, தொலைக்கல்வி, தனியார்/deemed பல்கலைக்கழகம் விலக்கு; PG, நிலம்/சொத்து/பணி நிபந்தனை உண்டு.",
      "hi": "पात्र ITI, पॉलिटेक्निक व उच्च पाठ्यक्रम के SC/ST/BC/EBC/Kapu/अल्पसंख्यक/दिव्यांग छात्र, 75% उपस्थिति, पारिवारिक वार्षिक आय ₹2.5 लाख तक। प्रबंधन/स्पॉट कोटा, दूरस्थ व निजी/डीम्ड विश्वविद्यालय अपवर्जित; PG व भूमि/संपत्ति/रोजगार शर्तें।"
    }
  },
  {
    "scheme": "ap-jnanabhumi-postmatric",
    "id": "apjnb-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://jnanabhumi.ap.gov.in/",
    "section": "RTF and MTF",
    "checked": "2026-12-29",
    "summary": {
      "en": "RTF reimburses admissible fees. MTF listed yearly food/hostel assistance is ₹10,000 ITI, ₹15,000 polytechnic, ₹20,000 degree and above. The portal lists a 2024 order changing RTF disbursement; ask the institution for current payment route.",
      "ta": "RTF அனுமதிக்கப்பட்ட கட்டணத் திருப்பிச் செலுத்தல். MTF ஆண்டு உணவு/விடுதி: ITI ₹10,000, பட்டயம் ₹15,000, பட்டம் மற்றும் மேல் ₹20,000. 2024 RTF செலுத்தும் முறை மாற்ற ஆணை உள்ளது; நடப்பு வழி கல்வி நிறுவனத்தில் கேளுங்கள்.",
      "hi": "RTF अनुमत फीस प्रतिपूर्ति। MTF वार्षिक भोजन/छात्रावास सहायता ITI ₹10,000, पॉलिटेक्निक ₹15,000, डिग्री व ऊपर ₹20,000। 2024 RTF भुगतान परिवर्तन आदेश है; वर्तमान मार्ग संस्था से पूछें।"
    }
  },
  {
    "scheme": "ap-jnanabhumi-postmatric",
    "id": "apjnb-docs",
    "topics": [
      "documents"
    ],
    "url": "https://jnanabhumi.ap.gov.in/downloads/Jnanabhumi_Application.pdf#page=3",
    "section": "Fresh registration Form 3",
    "checked": "2026-12-29",
    "summary": {
      "en": "JSAF includes caste certificate, rice card or income certificate, mother/guardian bank records, student admission and local nativity details. The form and website give differing dry-land thresholds; confirm controlling rules rather than guessing.",
      "ta": "JSAFல் சமூகச் சான்று, அரிசி அட்டை அல்லது வருமானச் சான்று, தாய்/பாதுகாவலர் வங்கிப் பதிவு, சேர்க்கை, உள்ளூர் பிறப்பிடத் தகவல். படிவம், தளத்தில் உலர் நில வரம்பு வேறுபடுகிறது; உரிய விதியை உறுதிசெய்யுங்கள்.",
      "hi": "JSAF में जाति प्रमाण, चावल कार्ड या आय प्रमाण, माँ/अभिभावक बैंक रिकॉर्ड, प्रवेश व स्थानीय निवास जानकारी। सूखी भूमि सीमा फॉर्म व वेबसाइट में भिन्न है; लागू नियम जाँचें।"
    }
  },
  {
    "scheme": "ap-jnanabhumi-postmatric",
    "id": "apjnb-apply",
    "topics": [
      "apply"
    ],
    "url": "https://jnanabhumi.ap.gov.in/",
    "section": "Fresh and renewal workflow",
    "checked": "2026-12-29",
    "summary": {
      "en": "For fresh application give signed college JSAF, principal submits online, receive application ID then MeeSeva identity/biometric verification. Renewal uses institution records and college biometric verification. ST students are told to complete OTR first.",
      "ta": "புதிய மனுவுக்கு கையொப்ப JSAF கல்லூரியில் அளிக்கவும்; முதல்வர் இணையத்தில் சமர்ப்பித்து மனு எண் கிடைத்தபின் MeeSeva அடையாள/உயிர் அங்கீகாரம். புதுப்பிப்புக்கு கல்லூரி பதிவும் உயிர் அங்கீகாரமும். ST மாணவர்களுக்கு OTR முதலில்.",
      "hi": "नए आवेदन में हस्ताक्षरित JSAF कॉलेज को दें; प्रधानाचार्य ऑनलाइन जमा करता है, आवेदन ID के बाद MeeSeva पहचान/बायोमेट्रिक। नवीनीकरण में संस्था रिकॉर्ड व कॉलेज बायोमेट्रिक; ST छात्रों को पहले OTR।"
    }
  },
  {
    "scheme": "ap-deepam2",
    "id": "ap-deepam-benefit",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://westgodavari.ap.gov.in/civil-supplies/",
    "section": "Implementation of Deepam-2",
    "checked": "2026-12-29",
    "summary": {
      "en": "The district describes three free LPG refills for eligible LPG consumers holding rice cards, launched 1 November 2024. It is a refill benefit, not the central Ujjwala new-connection subsidy.",
      "ta": "1 நவம்பர் 2024 தொடங்கிய திட்டத்தில் அரிசி அட்டை உள்ள தகுதியான LPG நுகர்வோருக்கு மூன்று இலவச நிரப்புகள். இது நிரப்பு உதவி, மத்திய உஜ்வாலா புதிய இணைப்பு அல்ல.",
      "hi": "1 नवंबर 2024 से पात्र चावल कार्डधारी LPG उपभोक्ताओं को तीन निःशुल्क रीफिल। यह रीफिल सहायता है, केंद्रीय उज्ज्वला नया कनेक्शन नहीं।"
    }
  },
  {
    "scheme": "ap-deepam2",
    "id": "ap-deepam-docs",
    "topics": [
      "documents",
      "eligibility"
    ],
    "url": "https://westgodavari.ap.gov.in/civil-supplies/",
    "section": "Deepam-2 beneficiary identification",
    "checked": "2026-12-29",
    "summary": {
      "en": "The district guidance describes rice-card and LPG-consumer matching; verify your current rice card and connection record with the designated authority. A full current document list is not published on this page.",
      "ta": "மாவட்ட வழிகாட்டி அரிசி அட்டை மற்றும் LPG நுகர்வோர் பொருத்தத்தைச் சொல்கிறது. நடப்பு அட்டை, இணைப்பு பதிவைத் துறையில் உறுதிசெய்யுங்கள். முழு ஆவணப் பட்டியல் இப்பக்கத்தில் இல்லை.",
      "hi": "जिला मार्गदर्शन चावल कार्ड और LPG उपभोक्ता मिलान बताता है। वर्तमान कार्ड व कनेक्शन रिकॉर्ड अधिकारी से जाँचें। संपूर्ण वर्तमान दस्तावेज सूची इस पृष्ठ पर नहीं।"
    }
  },
  {
    "scheme": "ap-deepam2",
    "id": "ap-deepam-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://westgodavari.ap.gov.in/civil-supplies/",
    "section": "Civil Supplies department",
    "checked": "2026-12-29",
    "summary": {
      "en": "Contact Civil Supplies or authorized LPG distributor to check identified beneficiary status and current refill period. Do not assume a booking is available or invent payment/reimbursement timing.",
      "ta": "குடிமைப் பொருள் வழங்கல் துறை அல்லது அங்கீகரித்த LPG விநியோகஸ்தரிடம் பயனாளர் நிலை, நடப்பு நிரப்பு காலம் கேளுங்கள். முன்பதிவு அல்லது பணம் திரும்பும் காலம் ஊகிக்க வேண்டாம்.",
      "hi": "नागरिक आपूर्ति या अधिकृत LPG वितरक से लाभार्थी स्थिति व वर्तमान रीफिल अवधि पूछें। बुकिंग या भुगतान समय का अनुमान न लगाएँ।"
    }
  },
  {
    "scheme": "bihar-mvpy",
    "id": "mvpy-age-benefit",
    "topics": [
      "age",
      "benefit",
      "eligibility"
    ],
    "url": "https://www.sspmis.bihar.gov.in/aboutUs",
    "section": "Our Schemes: MVPY",
    "checked": "2026-12-29",
    "summary": {
      "en": "The state pension is ₹1,100 monthly, with minimum registration age 60. EPIC and Aadhaar, bank records and DBT consent are required.",
      "ta": "மாதம் ₹1,100 மாநில ஓய்வூதியம்; பதிவு வயது குறைந்தது 60. EPIC, ஆதார், வங்கிப் பதிவு மற்றும் DBT ஒப்புதல் தேவை.",
      "hi": "राज्य पेंशन ₹1,100 प्रति माह; पंजीकरण आयु कम से कम 60 वर्ष। EPIC, आधार, बैंक विवरण और DBT सहमति चाहिए।"
    }
  },
  {
    "scheme": "bihar-mvpy",
    "id": "mvpy-residence",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://www.sspmis.bihar.gov.in/Epic%20Verification%20Doc_1.pdf",
    "section": "EPIC verification instruction",
    "checked": "2026-12-29",
    "summary": {
      "en": "Bihar residence is checked by local authorities, with address declaration if Bihar districts differ in EPIC and Aadhaar. Prior pension exclusions must be confirmed; do not infer approval from age.",
      "ta": "பீகார் இருப்பிடத்தை உள்ளூர் அரசு சரிபார்க்கும்; EPIC மற்றும் ஆதார் பீகார் மாவட்டம் வேறுபட்டால் முகவரி உறுதிமொழி. பிற ஓய்வூதிய விலக்கு உறுதி தேவை.",
      "hi": "बिहार निवास स्थानीय अधिकारी जाँचते हैं; EPIC व आधार में बिहार जिले अलग हों तो पता घोषणा। अन्य पेंशन की अपात्रता भी जाँचें।"
    }
  },
  {
    "scheme": "bihar-mvpy",
    "id": "mvpy-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.sspmis.bihar.gov.in/RegisterNewBeneficiary.action",
    "section": "Uploads and consent",
    "checked": "2026-12-29",
    "summary": {
      "en": "Registration asks for PDFs of Aadhaar, voter identity and bank passbook (each up to 200 KB) and a JPG photo (30–50 KB). Use Bihar-linked bank branch information; confirm file limits on the form.",
      "ta": "ஆதார், வாக்காளர் அடையாளம், வங்கிப் புத்தகம் தலா 200 KB வரை PDF; 30–50 KB JPG படம். பீகாருடன் இணைந்த வங்கிக் கிளை விவரத்தைப் பயன்படுத்தவும்; நடப்பு வரம்பைப் பார்க்கவும்.",
      "hi": "आधार, मतदाता पहचान और पासबुक PDF, प्रत्येक अधिकतम 200 KB; 30–50 KB JPG फोटो। बिहार से जुड़े बैंक शाखा का विवरण दें; वर्तमान सीमा फॉर्म पर देखें।"
    }
  },
  {
    "scheme": "bihar-mvpy",
    "id": "mvpy-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://www.sspmis.bihar.gov.in/CheckMvpyAadharAuth",
    "section": "MVPY identity verification",
    "checked": "2026-12-29",
    "summary": {
      "en": "Enter district and block, verify EPIC and Aadhaar in the official workflow, then complete registration and retain the acknowledgement for local verification. JanMitra does not collect these identifiers.",
      "ta": "மாவட்டம், வட்டாரம் தேர்ந்தெடுத்து அரசுத் தளத்தில் EPIC, ஆதார் உறுதி செய்து பதிவு செய்யுங்கள்; உள்ளூர் சரிபார்ப்புக்கு ஒப்புகை பாதுகாக்கவும். JanMitra இந்த எண்களைப் பெறாது.",
      "hi": "जिला व प्रखंड चुनें, आधिकारिक प्रक्रिया में EPIC व आधार सत्यापन के बाद पंजीकरण पूरा करें; स्थानीय जाँच हेतु पावती रखें। JanMitra पहचान संख्या नहीं लेता।"
    }
  },
  {
    "scheme": "ga-laadli-laxmi",
    "id": "ga-ll-routes",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://goaprintingpress.gov.in/downloads/2526/2526-19-SI-OG.pdf#page=44",
    "section": "Gazette 7 Aug 2025, II",
    "checked": "2026-12-29",
    "summary": {
      "en": "Married women aged 18–45 generally need 15 years Goa residence, parental qualifying residence/birth route and combined parental income up to ₹3 lakh. Applicants born outside Goa also need seven continuous years of Goa education.",
      "ta": "18–45 வயது திருமணமான பெண்கள் பொதுவாக 15 ஆண்டு கோவா இருப்பு, பெற்றோரின் பொருந்தும் பிறப்பு/வசிப்பு நிபந்தனை மற்றும் பெற்றோர் மொத்த வருமானம் ₹3 லட்சம் வரை. வெளியே பிறந்தவருக்கு கோவாவில் தொடர்ச்சியாக 7 ஆண்டு கல்வியும் தேவை.",
      "hi": "18–45 वर्ष की विवाहित महिलाओं को सामान्यतः गोवा में 15 वर्ष निवास, माता-पिता की जन्म/निवास शर्त और संयुक्त अभिभावक आय ₹3 लाख तक चाहिए। गोवा से बाहर जन्म पर लगातार सात वर्ष गोवा में पढ़ाई भी चाहिए।"
    }
  },
  {
    "scheme": "ga-laadli-laxmi",
    "id": "ga-ll-exceptions",
    "topics": [
      "eligibility",
      "income",
      "status"
    ],
    "url": "https://goaprintingpress.gov.in/downloads/2526/2526-19-SI-OG.pdf#page=44",
    "section": "Gazette II(4),(6)",
    "checked": "2026-12-29",
    "summary": {
      "en": "Orphans and other exceptional cases go to committee; both parents deceased may waive parental income proof with death records. Certified Tillari rehabilitation may relax domicile periods. Do not automatically reject exceptions.",
      "ta": "அனாதை உள்ளிட்ட விதிவிலக்கு வழக்குகள் குழுவுக்கு; இரு பெற்றோரும் இறந்தால் இறப்புச் சான்றுடன் பெற்றோர் வருமானச் சான்று விலக்கு இருக்கலாம். Tillari மறுவாழ்வுச் சான்று இருப்புக் காலத்தைத் தளர்த்தலாம்.",
      "hi": "अनाथ व अन्य अपवाद समिति तय करती है; दोनों अभिभावक मृत होने पर मृत्यु प्रमाण से अभिभावक आय प्रमाण में छूट। प्रमाणित Tillari पुनर्वास में निवास अवधि की छूट संभव।"
    }
  },
  {
    "scheme": "ga-laadli-laxmi",
    "id": "ga-ll-benefit",
    "topics": [
      "benefit",
      "status",
      "apply"
    ],
    "url": "https://goaprintingpress.gov.in/downloads/2526/2526-19-SI-OG.pdf#page=44",
    "section": "Gazette III–IV",
    "checked": "2026-12-29",
    "summary": {
      "en": "One-time ₹1 lakh is transferred to an eligible beneficiary’s bank account, subject to official sanction and funding. Use the designated serial-numbered form within one year of applicable civil marriage registration.",
      "ta": "அரசு ஒப்புதல் மற்றும் நிதிக்கு உட்பட்டு ஒருமுறை ₹1 லட்சம் வங்கிக் கணக்கில். பொருந்தும் சட்டத் திருமணப் பதிவிலிருந்து ஓராண்டுக்குள் நியமிக்கப்பட்ட வரிசை எண் படிவத்தில் விண்ணப்பிக்கவும்.",
      "hi": "सरकारी स्वीकृति व बजट पर एक बार ₹1 लाख खाते में। लागू सिविल विवाह पंजीकरण से एक वर्ष के भीतर निर्धारित क्रमांकित प्रपत्र दें।"
    }
  },
  {
    "scheme": "ga-laadli-laxmi",
    "id": "ga-ll-docs",
    "topics": [
      "documents"
    ],
    "url": "https://goaprintingpress.gov.in/downloads/2526/2526-19-SI-OG.pdf#page=44",
    "section": "Gazette IV(1), Annexures I–II",
    "checked": "2026-12-29",
    "summary": {
      "en": "The gazette requests photographs, applicant birth and residence evidence, parent birth and residence records, parental income certificate, Aadhaar, marriage registration, declaration and savings passbook (IFSC/MICR). Exceptions use different proof.",
      "ta": "புகைப்படம், விண்ணப்பதாரர் பிறப்பு/இருப்பு, பெற்றோர் பிறப்பு/இருப்பு, பெற்றோர் வருமானம், ஆதார், திருமணப் பதிவு, உறுதிமொழி மற்றும் IFSC/MICR வங்கிப் புத்தகம் தேவை. விதிவிலக்குக்கு தனி ஆதாரம்.",
      "hi": "फोटो, आवेदिका जन्म/निवास, अभिभावक जन्म/निवास, अभिभावक आय प्रमाण, आधार, विवाह पंजीकरण, घोषणा और IFSC/MICR पासबुक। अपवाद में अलग प्रमाण।"
    }
  },
  {
    "scheme": "gj-ganga-swarupa",
    "id": "gj-gs-criteria",
    "topics": [
      "eligibility",
      "age",
      "income",
      "benefit"
    ],
    "url": "https://wcd.gujarat.gov.in/initiativedetails?id=231",
    "section": "WCD scheme table",
    "checked": "2026-12-29",
    "summary": {
      "en": "Department lists widows aged 18 or above, annual income limit ₹1.2 lakh rural or ₹1.5 lakh urban, ₹1,250 monthly paid to post account. Older district page gives an inconsistent upper age; confirm with Mamlatdar rather than exclude.",
      "ta": "துறை: 18 வயது முதல் விதவைகள், கிராம வருமானம் ₹1.2 லட்சம், நகரம் ₹1.5 லட்சம் வரை; அஞ்சல் கணக்கில் மாதம் ₹1,250. பழைய மாவட்டத் தளத்தில் வயது முரண்பாடு; மம்லதாரிடம் உறுதி செய்யுங்கள்.",
      "hi": "विभाग: 18 वर्ष या अधिक की विधवा, ग्रामीण वार्षिक सीमा ₹1.2 लाख, शहरी ₹1.5 लाख; डाक खाते में ₹1,250 मासिक। पुराने जिला पृष्ठ में ऊपरी आयु अलग है; मामलतदार से जाँचें।"
    }
  },
  {
    "scheme": "gj-ganga-swarupa",
    "id": "gj-gs-docs",
    "topics": [
      "documents"
    ],
    "url": "https://wcd.gujarat.gov.in/initiativedetails?id=231",
    "section": "WCD application evidence",
    "checked": "2026-12-29",
    "summary": {
      "en": "Department lists photograph, ration card, school leaving/birth evidence, income certificate, husband’s death proof, Aadhaar or voter card, electricity bill and widow certificate. Confirm which alternatives apply.",
      "ta": "புகைப்படம், குடும்ப அட்டை, பள்ளி விடுப்புச்/பிறப்புச் சான்று, வருமானச் சான்று, கணவர் இறப்புச் சான்று, ஆதார் அல்லது வாக்காளர் அட்டை, மின் ரசீது, விதவைச் சான்று. பொருந்தும் மாற்றுச் சான்று உறுதி.",
      "hi": "फोटो, राशन कार्ड, स्कूल छोड़ने/जन्म का प्रमाण, आय प्रमाण, पति मृत्यु प्रमाण, आधार या मतदाता कार्ड, बिजली बिल और विधवा प्रमाण। लागू विकल्प जाँचें।"
    }
  },
  {
    "scheme": "gj-ganga-swarupa",
    "id": "gj-gs-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://patan.nic.in/scheme/gujarat-ganga-swarupa-yojana/",
    "section": "District route",
    "checked": "2026-12-29",
    "summary": {
      "en": "Rural applicants may visit VCE; urban applicants can approach the Mamlatdar. Remarriage is excluded in the district guidance; Mamlatdar checks evidence and sanctions.",
      "ta": "கிராமத்தில் VCE; நகரத்தில் மம்லதார் அலுவலகம். மாவட்ட வழிகாட்டியில் மறுமணம் விலக்கு; மம்லதார் சான்றுகளைச் சரிபார்த்து ஒப்புதல் அளிப்பார்.",
      "hi": "ग्रामीण VCE और शहरी मामलतदार से संपर्क करें। जिला मार्गदर्शन में पुनर्विवाह अपात्र; मामलतदार प्रमाण जाँचकर मंजूरी देता है।"
    }
  },
  {
    "scheme": "haryana-old-age-samman",
    "id": "hr-oas-criteria",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://socialjusticehry.gov.in/old-age-samman-allowance-scheme/",
    "section": "Eligibility and exclusions",
    "checked": "2026-12-30",
    "summary": {
      "en": "Haryana domicile and residence, age at least 60, applicant plus spouse annual income at most ₹3 lakh. The department page retains older government-pension exclusion language; read the 8 July 2024 gazette exception for low pension/annuity and confirm actual pension status with SEWA.",
      "ta": "ஹரியானா குடியிருப்புத் தகுதி/வசிப்பு, 60 வயது முதல், விண்ணப்பதாரர் மற்றும் துணையின் ஆண்டு மொத்த வருமானம் ₹3 லட்சம் வரை. துறைப் பக்கத்தில் பழைய அரசு ஓய்வூதிய விலக்கு வாசகம் உள்ளது; குறைந்த ஓய்வூதியம்/வருடாந்திரத் தொகைக்கான 8 ஜூலை 2024 அரசிதழ் விதிவிலக்கைப் பார்த்து SEWAவில் உறுதிசெய்யவும்.",
      "hi": "हरियाणा अधिवास व निवास, आयु कम से कम 60, आवेदक व जीवनसाथी की संयुक्त वार्षिक आय ₹3 लाख तक। विभागीय पृष्ठ में पुराना सरकारी पेंशन अपवर्जन है; कम पेंशन/वार्षिकी का 8 जुलाई 2024 राजपत्र अपवाद देखें और SEWA से पुष्टि करें।"
    }
  },
  {
    "scheme": "haryana-old-age-samman",
    "id": "hr-oas-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://socialjusticehry.gov.in/old-age-samman-allowance-scheme/",
    "section": "Pension rates and disbursement",
    "checked": "2026-12-29",
    "summary": {
      "en": "The department states ₹3,200 monthly from 1 Nov 2025, paid directly via PFMS. Confirm any later government order.",
      "ta": "துறைப்படி 1 நவம்பர் 2025 முதல் மாதம் ₹3,200 PFMS மூலம் நேரடியாக. பிந்தைய அரசு ஆணை இருந்தால் உறுதிசெய்யுங்கள்.",
      "hi": "विभाग के अनुसार 1 नवंबर 2025 से ₹3,200 मासिक PFMS द्वारा सीधे। बाद का शासनादेश जाँचें।"
    }
  },
  {
    "scheme": "haryana-old-age-samman",
    "id": "hr-oas-apply",
    "topics": [
      "apply",
      "documents",
      "status"
    ],
    "url": "https://socialjusticehry.gov.in/old-age-samman-allowance-scheme/",
    "section": "Eligibility and notification 7 July 2022",
    "checked": "2026-12-29",
    "summary": {
      "en": "Contact district social welfare office to verify the proactive pension procedure and correct Family ID, residence, age, applicant/spouse income or pension records and bank details as requested. This page is not a complete document checklist.",
      "ta": "மாவட்ட சமூக நல அலுவலகத்தில் தானாக வழங்கும் ஓய்வூதிய நடைமுறையும் குடும்ப ID, இருப்பு, வயது, விண்ணப்பதாரர்/துணை வருமானம் அல்லது ஓய்வூதியம், வங்கிப் பதிவையும் தேவைக்கேற்ப உறுதிசெய்யுங்கள். முழு ஆவணப் பட்டியல் இல்லை.",
      "hi": "जिला समाज कल्याण कार्यालय में स्वतः पेंशन प्रक्रिया, Family ID, निवास, आयु, दंपति आय/पेंशन और बैंक रिकॉर्ड की पुष्टि करें। यह पृष्ठ पूरी दस्तावेज सूची नहीं है।"
    }
  },
  {
    "scheme": "uk-old-age-pension",
    "id": "uk-oap-criteria",
    "topics": [
      "eligibility",
      "age",
      "income",
      "benefit"
    ],
    "url": "https://socialwelfare.uk.gov.in/service/old-age-pension/",
    "section": "Benefits and eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Age at least 60, monthly applicant income no more than ₹4,000 from all sources OR BPL card, local open-meeting selection. Both spouses can qualify; state pension ₹1,500 monthly.",
      "ta": "60 வயது முதல்; எல்லா மூலத்திலிருந்தும் விண்ணப்பதாரர் மாத வருமானம் ₹4,000 வரை அல்லது BPL அட்டை; உள்ளூர் திறந்த கூட்ட தேர்வு. இரு துணையும் தகுதி பெறலாம்; மாதம் ₹1,500.",
      "hi": "60 वर्ष या अधिक; सभी स्रोतों से आवेदक की मासिक आय ₹4,000 तक या BPL कार्ड; खुली ग्राम सभा में चयन। दोनों पति-पत्नी पात्र हो सकते हैं; ₹1,500 मासिक।"
    }
  },
  {
    "scheme": "uk-old-age-pension",
    "id": "uk-oap-docs",
    "topics": [
      "documents"
    ],
    "url": "https://socialwelfare.uk.gov.in/service/old-age-pension/",
    "section": "Documents required",
    "checked": "2026-12-29",
    "summary": {
      "en": "Rural family register or urban ration card, income proof or BPL, local meeting proposal, photo certified by local authority, CBS bank passbook and Aadhaar.",
      "ta": "கிராம குடும்பப் பதிவேடு அல்லது நகர குடும்ப அட்டை, வருமானச் சான்று அல்லது BPL, உள்ளூர் கூட்டத் தீர்மானம், உள்ளூர் அதிகாரி உறுதிசெய்த படம், CBS வங்கிப் புத்தகம், ஆதார்.",
      "hi": "ग्रामीण परिवार रजिस्टर या शहरी राशन कार्ड, आय प्रमाण या BPL, स्थानीय बैठक प्रस्ताव, स्थानीय अधिकारी प्रमाणित फोटो, CBS पासबुक व आधार।"
    }
  },
  {
    "scheme": "uk-old-age-pension",
    "id": "uk-oap-apply",
    "topics": [
      "apply"
    ],
    "url": "https://socialwelfare.uk.gov.in/service/old-age-pension/",
    "section": "Application process",
    "checked": "2026-12-29",
    "summary": {
      "en": "Use the state pension portal, UMANG or Apni Sarkar; attach evidence and await local selection and departmental checks.",
      "ta": "மாநில ஓய்வூதியத் தளம், UMANG அல்லது Apni Sarkar வழியாக ஆதாரத்துடன் விண்ணப்பித்து உள்ளூர் தேர்வு, துறை சரிபார்ப்பு காத்திருக்கவும்.",
      "hi": "राज्य पेंशन पोर्टल, UMANG या Apni Sarkar में प्रमाण सहित आवेदन; स्थानीय चयन व विभागीय जाँच की प्रतीक्षा।"
    }
  },
  {
    "scheme": "ch-old-age-pension",
    "id": "ch-oap-context",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://chandigarhdistrict.nic.in/social-welfare/",
    "section": "Social welfare services",
    "checked": "2026-12-30",
    "summary": {
      "en": "Chandigarh district lists old-age pension separately from the senior citizen identity card. The administering department’s newer reviewed page provides age, residence and income guidance; use the distinct programme rather than another state’s rules.",
      "ta": "சண்டிகர் முதியோர் ஓய்வூதியம் மற்றும் முதியோர் அடையாள அட்டை தனி சேவைகள். நிர்வாகத் துறையின் புதிதாக ஆய்வு செய்த பக்கம் வயது, வசிப்பு, வருமான வழிகாட்டி தருகிறது; மற்ற மாநில விதி பயன்படுத்த வேண்டாம்.",
      "hi": "चंडीगढ़ वृद्धावस्था पेंशन और वरिष्ठ नागरिक पहचान अलग सेवाएँ हैं। विभाग के नए जाँचे पृष्ठ में आयु, निवास व आय निर्देश हैं; अन्य राज्य नियम न लगाएँ।"
    }
  },
  {
    "scheme": "ch-old-age-pension",
    "id": "ch-oap-docs",
    "topics": [
      "documents"
    ],
    "url": "https://serviceonline.gov.in/dbt/getServiceDesc.html?serviceId=15950001",
    "section": "ServicePlus document list",
    "checked": "2026-12-29",
    "summary": {
      "en": "Official listing identifies three years of residence evidence (accepted utility bill or ration card) and age evidence such as birth certificate. Verify full current upload requirements on the service itself.",
      "ta": "அரசுப் பட்டியலில் மூன்று ஆண்டு இருப்புச் சான்று (ஏற்கப்படும் மின்/தொலைபேசி ரசீது அல்லது குடும்ப அட்டை), பிறப்புச் சான்று போன்ற வயது ஆதாரம். முழு நடப்புப் பட்டியல் தளத்தில் உறுதி.",
      "hi": "सरकारी सूची में तीन साल निवास प्रमाण (मान्य बिल या राशन कार्ड) और जन्म प्रमाण जैसा आयु प्रमाण। पूरी वर्तमान सूची सेवा पर जाँचें।"
    }
  },
  {
    "scheme": "ch-old-age-pension",
    "id": "ch-oap-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://serviceonline.gov.in/dbt/getServiceDesc.html?serviceId=15950001",
    "section": "ServicePlus service listing",
    "checked": "2026-12-29",
    "summary": {
      "en": "Open Chandigarh Old Age Pension on ServicePlus; confirm the current requirements and submit only through the official service or designated office.",
      "ta": "ServicePlusல் சண்டிகர் முதியோர் ஓய்வூதியத்தைத் திறந்து நடப்பு விதியை உறுதி செய்து அரசுச் சேவை அல்லது நியமிக்கப்பட்ட அலுவலகம் வழியாக அளிக்கவும்.",
      "hi": "ServicePlus में चंडीगढ़ वृद्धावस्था पेंशन खोलें; वर्तमान शर्तें जाँचकर सरकारी सेवा या निर्धारित कार्यालय से आवेदन दें।"
    }
  },
  {
    "scheme": "jharkhand-maiyan-samman",
    "id": "jh-ms-gates",
    "topics": [
      "age",
      "eligibility"
    ],
    "url": "https://www.jharkhand.gov.in/Home/fileDownload?UpdFileName=D031DO009SD002706092024084629206#page=1",
    "section": "2024 amended form",
    "checked": "2026-12-29",
    "summary": {
      "en": "Form states Jharkhand resident women aged 18 to under 50 with ration card and individual Aadhaar-linked bank account. An economic survey still describes older age bands; confirm the controlling intake rule.",
      "ta": "2024 படிவத்தில் ஜார்க்கண்ட் பெண்கள் 18 முதல் 50 வயதுக்கு குறைவாக, குடும்ப அட்டை, சொந்த ஆதார் இணைத்த வங்கி. பொருளாதார ஆய்வில் பழைய வயது வரம்பு; நடப்பு விதி உறுதி.",
      "hi": "2024 फॉर्म में झारखंड निवासी महिला 18 से 50 से कम, राशन कार्ड व स्वयं का आधार-लिंक खाता। आर्थिक सर्वेक्षण पुरानी आयु बताता है; लागू नियम जाँचें।"
    }
  },
  {
    "scheme": "jharkhand-maiyan-samman",
    "id": "jh-ms-exclusion",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://www.jharkhand.gov.in/Home/fileDownload?UpdFileName=D031DO009SD002706092024084629206#page=1",
    "section": "Exclusion and declaration",
    "checked": "2026-12-29",
    "summary": {
      "en": "Excluded as stated: listed public employment/pension of woman, husband or unmarried applicant’s father; income-tax paying family, current/former MP/MLA family, other specified social security pension or applicant EPF account.",
      "ta": "படிவ விலக்கு: பெண்/கணவர்/திருமணமாகாதவரின் தந்தை பொருந்தும் அரசு பணி/ஓய்வூதியம், குடும்ப வருமானவரி, தற்போதைய/முன்னாள் MP/MLA குடும்பம், குறிப்பிட்ட பிற சமூக ஓய்வூதியம் அல்லது விண்ணப்பதாரர் EPF.",
      "hi": "फॉर्म की अपात्रता: महिला, पति या अविवाहित के पिता की निर्दिष्ट सरकारी नौकरी/पेंशन; करदाता परिवार, वर्तमान/पूर्व सांसद-विधायक परिवार, निर्दिष्ट अन्य सामाजिक पेंशन या आवेदिका EPF खाता।"
    }
  },
  {
    "scheme": "jharkhand-maiyan-samman",
    "id": "jh-ms-benefit",
    "topics": [
      "benefit"
    ],
    "url": "https://cm.jharkhand.gov.in/node/15691",
    "section": "Chief Minister statement 2026",
    "checked": "2026-12-29",
    "summary": {
      "en": "The later official statement confirms ₹2,500 monthly DBT, replacing the ₹1,000 amount printed in the earlier form.",
      "ta": "பிந்தைய அரசு அறிவிப்பு மாதம் ₹2,500 DBT உறுதி செய்கிறது; பழைய படிவத்தின் ₹1,000 அல்ல.",
      "hi": "बाद के सरकारी वक्तव्य में ₹2,500 मासिक DBT, पुराने फॉर्म के ₹1,000 की जगह।"
    }
  },
  {
    "scheme": "jharkhand-maiyan-samman",
    "id": "jh-ms-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.jharkhand.gov.in/Home/fileDownload?UpdFileName=D031DO009SD002706092024084629206#page=1",
    "section": "Attachments and acknowledgement",
    "checked": "2026-12-29",
    "summary": {
      "en": "Form lists signed declaration, Aadhaar, voter card, passbook and ration card; PAN optional. Confirm active enrolment at block/district office; collect receipt, await official approval.",
      "ta": "கையொப்ப உறுதிமொழி, ஆதார், வாக்காளர் அட்டை, வங்கிப் புத்தகம், குடும்ப அட்டை; PAN விருப்பம். நடப்பு பதிவை வட்டார/மாவட்ட அலுவலகத்தில் உறுதி செய்து ஒப்புகை பெறவும்.",
      "hi": "हस्ताक्षरित घोषणा, आधार, मतदाता कार्ड, पासबुक, राशन कार्ड; PAN वैकल्पिक। प्रखंड/जिला में नामांकन की पुष्टि, पावती और मंजूरी की प्रतीक्षा।"
    }
  },
  {
    "scheme": "mp-ladli-behna",
    "id": "mp-lb-gates",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://cmladlibahna.mp.gov.in/",
    "section": "Eligibility and ineligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "MP resident married women including widowed, divorced and deserted, age 21 to under 60 on January 1 of application year. Household self-declared yearly income not above ₹2.5 lakh; tax, listed public employment/pension, officials, land over five acres and non-tractor four wheeler exclusions apply.",
      "ta": "MP குடியிருப்பு திருமணமான பெண்கள் (விதவை, விவாகரத்து, கைவிடப்பட்டவர்), மனு ஆண்டின் ஜனவரி 1ல் 21 முதல் 60க்கு குறைவு. குடும்ப ஆண்டு வருமானம் ₹2.5 லட்சம் வரை; வரி, அரசு பணி/ஓய்வூதியம், பதவி, 5 ஏக்கருக்கு மேல் நிலம், டிராக்டர் அல்லாத நான்கு சக்கரம் விலக்கு.",
      "hi": "MP निवासी विवाहित, विधवा, तलाकशुदा, परित्यक्ता; आवेदन वर्ष 1 जनवरी को 21 से 60 से कम। परिवार आय ₹2.5 लाख तक; कर, निर्दिष्ट सरकारी नौकरी/पेंशन, पद, पाँच एकड़ से अधिक भूमि व गैर-ट्रैक्टर चार पहिया वाहन अपात्र।"
    }
  },
  {
    "scheme": "mp-ladli-behna",
    "id": "mp-lb-benefit",
    "topics": [
      "benefit",
      "eligibility"
    ],
    "url": "https://cmladlibahna.mp.gov.in/",
    "section": "Benefit and exclusions",
    "checked": "2026-12-29",
    "summary": {
      "en": "Current portal benefit ₹1,500 monthly through own DBT account, with top-up for qualifying social pension below ₹1,500. Portal separately retains ₹1,250 exclusion for other scheme payments; resolve overlap with official office.",
      "ta": "நடப்புத் தளத்தில் சொந்த DBT கணக்குக்கு மாதம் ₹1,500; தகுதியான சமூக ஓய்வூதியம் ₹1,500க்கு குறைவெனில் வித்தியாசம். பிற திட்ட ₹1,250 விலக்கு தனியாக உள்ளது; துறையில் உறுதி செய்யுங்கள்.",
      "hi": "वर्तमान लाभ ₹1,500 मासिक स्वयं के DBT खाते में; पात्र सामाजिक पेंशन कम होने पर अंतर। अन्य योजना भुगतान ₹1,250 की अलग अपात्रता भी पोर्टल पर है; अधिकारी से स्पष्ट करें।"
    }
  },
  {
    "scheme": "mp-ladli-behna",
    "id": "mp-lb-docs",
    "topics": [
      "documents"
    ],
    "url": "https://cmladlibahna.mp.gov.in/",
    "section": "Required records and preparation",
    "checked": "2026-12-29",
    "summary": {
      "en": "Samagra family and member ID, Aadhaar and Samagra-registered mobile; complete Aadhaar e-KYC and own non-joint DBT-enabled bank account.",
      "ta": "Samagra குடும்ப/உறுப்பினர் ID, ஆதார், Samagra கைப்பேசி; ஆதார் e-KYC, கூட்டு அல்லாத சொந்த DBT வங்கி.",
      "hi": "समग्र परिवार व सदस्य ID, आधार, समग्र मोबाइल; आधार e-KYC और स्वयं का गैर-संयुक्त DBT खाता।"
    }
  },
  {
    "scheme": "mp-ladli-behna",
    "id": "mp-lb-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://cmladlibahna.mp.gov.in/",
    "section": "Application and notices",
    "checked": "2026-12-29",
    "summary": {
      "en": "When intake is open, obtain form at ward, Gram Panchayat or camp; officer enters it free, captures live photo and issues acknowledgement. Check portal for application cycle, no current opening assumed.",
      "ta": "பதிவு திறந்தால் ஊராட்சி/வார்டு/முகாமில் படிவம்; அதிகாரி இலவசமாக பதிவிட்டு நேரடி படம், ஒப்புகை. நடப்பு விண்ணப்ப காலத்தைத் தளத்தில் பாருங்கள்.",
      "hi": "नामांकन खुला हो तो वार्ड/ग्राम पंचायत/शिविर से फॉर्म; अधिकारी मुफ्त प्रविष्टि, लाइव फोटो और पावती देता है। वर्तमान आवेदन अवधि पोर्टल पर देखें।"
    }
  },
  {
    "scheme": "mh-majhi-ladki-bahin",
    "id": "mh-lb-gates",
    "topics": [
      "eligibility",
      "age",
      "income",
      "benefit"
    ],
    "url": "https://www.womenchild.maharashtra.gov.in/sites/default/files/inline-files/2627_0.pdf#page=46",
    "section": "Department budget scheme summary",
    "checked": "2026-12-29",
    "summary": {
      "en": "Women aged 21–65 with qualifying Maharashtra residence and marital category; one unmarried woman per family may qualify. ₹1,500 monthly or qualifying top-up. Family income rule and employment, tax, pension and asset exclusions need verification.",
      "ta": "21–65 வயது பொருந்தும் மகாராஷ்டிர குடியிருப்பு, திருமணப் பிரிவு; குடும்பத்தில் ஒரு திருமணமாகாத பெண் தகுதி பெறலாம். மாதம் ₹1,500 அல்லது பொருந்தும் வித்தியாசத் தொகை; வருமானம், பணி, வரி, ஓய்வூதியம், சொத்து விலக்கு உறுதி.",
      "hi": "21–65 की पात्र महाराष्ट्र निवासी व वैवाहिक श्रेणी; परिवार में एक अविवाहित महिला पात्र हो सकती है। ₹1,500 मासिक या लागू अंतर; आय, नौकरी, कर, पेंशन और संपत्ति अपात्रता जाँचें।"
    }
  },
  {
    "scheme": "mh-majhi-ladki-bahin",
    "id": "mh-lb-proof",
    "topics": [
      "documents",
      "income"
    ],
    "url": "https://www.ladakibahin.maharashtra.gov.in/DOCUMENTS.pdf",
    "section": "Required document sheet",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar; Maharashtra domicile or accepted older ration/voter/birth/school proof; outside-state birth may use husband’s specified records. Yellow/orange ration card waives income certificate, white/no card needs evidence up to ₹2.5 lakh; newlywed marriage certificate plus husband ration card may substitute.",
      "ta": "ஆதார்; மகாராஷ்டிர குடியிருப்பு அல்லது ஏற்கப்படும் பழைய குடும்ப/வாக்காளர்/பிறப்பு/பள்ளி ஆதாரம்; வேறு மாநிலப் பிறப்புக்கு கணவர் பதிவுகள். மஞ்சள்/ஆரஞ்சு அட்டைக்கு வருமானச் சான்று விலக்கு; வெள்ளை/அட்டை இல்லையெனில் ₹2.5 லட்சம் வரை சான்று; புதுமணத்துக்கு திருமணச் சான்று+கணவர் அட்டை.",
      "hi": "आधार; महाराष्ट्र अधिवास या मान्य पुराने राशन/मतदाता/जन्म/स्कूल प्रमाण; बाहर जन्म पर पति के निर्दिष्ट रिकॉर्ड। पीला/नारंगी कार्ड में आय प्रमाण छूट, सफेद/न होने पर ₹2.5 लाख तक प्रमाण; नवविवाहिता में विवाह प्रमाण व पति राशन कार्ड।"
    }
  },
  {
    "scheme": "mh-majhi-ladki-bahin",
    "id": "mh-lb-apply",
    "topics": [
      "apply",
      "status",
      "documents"
    ],
    "url": "https://ladakibahin.maharashtra.gov.in/Working_Guidelines_for_MMLBY.pdf#page=3",
    "section": "Working guideline and assistance",
    "checked": "2026-12-29",
    "summary": {
      "en": "Prepare Aadhaar-linked bank details, declaration and photo. If current applications are accepted, use official portal or authorized Anganwadi/Setu/Aaple Sarkar help route; confirm fresh intake and e-KYC.",
      "ta": "ஆதார் இணைத்த வங்கிப் பதிவு, உறுதிமொழி, படம் தயாரிக்கவும். நடப்பு பதிவு திறந்தால் அரசு தளம் அல்லது அங்கன்வாடி/Setu/Aaple Sarkar உதவி; புதிய பதிவு மற்றும் e-KYC உறுதி.",
      "hi": "आधार-लिंक बैंक विवरण, हमीपत्र और फोटो रखें। नामांकन खुला हो तो सरकारी पोर्टल या अधिकृत आंगनवाड़ी/सेतु/आपले सरकार सहायता; नया आवेदन व e-KYC जाँचें।"
    }
  },
  {
    "scheme": "meghalaya-cm-scholarship",
    "id": "ml-cm-gates",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://megeducation.gov.in/edu_dept/notices_and_circulars/2025/CM%20Scholarship%20guidelines.pdf#page=2",
    "section": "Guidelines and 2026–27 advertisement",
    "checked": "2026-12-29",
    "summary": {
      "en": "Meghalaya permanent residents in recognized full-time regular Class XI through PhD courses inside or outside the state. Guideline sets ₹6,000 annually, subject to revised government rate, and allows other scholarship routes.",
      "ta": "மேகாலயா நிரந்தர குடியிருப்பாளர், மாநிலத்துள்/வெளி அங்கீகரிக்கப்பட்ட முழுநேர 11ஆம் வகுப்பு முதல் PhD. வழிகாட்டியில் ஆண்டு ₹6,000, திருத்தத்துக்கு உட்பட்டது; பிற உதவித்தொகை வழியும் அனுமதி.",
      "hi": "मेघालय स्थायी निवासी, राज्य में या बाहर मान्य नियमित पूर्णकालिक कक्षा XI से PhD। निर्देश में ₹6,000 वार्षिक, सरकारी संशोधन संभव; अन्य छात्रवृत्ति भी अनुमत।"
    }
  },
  {
    "scheme": "meghalaya-cm-scholarship",
    "id": "ml-cm-docs",
    "topics": [
      "documents"
    ],
    "url": "https://megeducation.gov.in/dhte/notices_and_circulars/2026/Chief%20Minister%20Scholarship%202026.pdf#page=1",
    "section": "2026–27 fresh and renewal lists",
    "checked": "2026-12-29",
    "summary": {
      "en": "Fresh: latest marksheet, bonafide certificate, photo, passbook or cancelled cheque, student/guardian accepted ID (MHIS, MGNREGA, EPIC or ration card). Renewal needs marksheet, current/new institute bonafide and photo; bank proof if details change.",
      "ta": "புதிய மனு: அண்மை மதிப்பெண், கல்வி நிறுவனச் சான்று, படம், வங்கிப் புத்தகம்/ரத்து காசோலை, மாணவர்/பாதுகாவலர் MHIS/MGNREGA/EPIC/குடும்ப அட்டை. புதுப்பிப்பு: மதிப்பெண், நடப்பு/புதிய நிறுவனச் சான்று, படம்; வங்கி மாறினால் ஆதாரம்.",
      "hi": "नया: अंतिम अंकपत्र, बोनाफाइड, फोटो, पासबुक/रद्द चेक, छात्र/अभिभावक MHIS, MGNREGA, EPIC या राशन कार्ड। नवीनीकरण: अंकपत्र, वर्तमान/नए संस्थान का बोनाफाइड, फोटो; बैंक बदले तो प्रमाण।"
    }
  },
  {
    "scheme": "meghalaya-cm-scholarship",
    "id": "ml-cm-window",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://www.megeducation.gov.in/dhte/pages/dhte_notice_board.html",
    "section": "2026–27 extension notice",
    "checked": "2026-12-29",
    "summary": {
      "en": "Fresh and renewal applications use Meghalaya One. Original advertisement listed 6 Nov 2026 deadline; official board subsequently lists an extension, so do not present original date as current or say intake open without the latest notice.",
      "ta": "புதிய/புதுப்பிப்பு Meghalaya One. முதலில் 6 நவம்பர் 2026 முடிவு; அரசு அறிவிப்புப் பலகையில் நீட்டிப்பு உள்ளது. பழைய நாளை நடப்பு நாளாகவோ பதிவு திறந்ததாகவோ சொல்ல வேண்டாம்.",
      "hi": "नया/नवीनीकरण Meghalaya One पर। मूल अंतिम तिथि 6 नवंबर 2026 थी; सरकारी बोर्ड पर बाद में विस्तार है। नवीन सूचना के बिना पुरानी तारीख वर्तमान या नामांकन खुला न कहें।"
    }
  },
  {
    "scheme": "punjab-aashirwad",
    "id": "pb-aa-gates",
    "topics": [
      "eligibility",
      "income",
      "age"
    ],
    "url": "https://faridkot.nic.in/department-of-social-justice-empowerment-minorities/",
    "section": "District norms",
    "checked": "2026-12-29",
    "summary": {
      "en": "Older district norms include girl age 18+, qualified community or vulnerable marriage route, Punjab domicile of parents/guardian, annual family income ≤₹32,790, maximum two daughters. Confirm current threshold and BPL handling with department.",
      "ta": "பழைய மாவட்ட விதி: பெண் 18+, பொருந்தும் சமூக/பாதுகாப்புப் பிரிவு, பெற்றோர்/பாதுகாவலர் பஞ்சாப் குடியிருப்பு, ஆண்டு குடும்ப வருமானம் ₹32,790 வரை, அதிகபட்சம் இரு மகள்கள். நடப்பு வரம்பு BPL விதி உறுதி.",
      "hi": "पुराने जिला नियम: लड़की 18+, पात्र समुदाय/वंचित विवाह श्रेणी, माता-पिता/अभिभावक पंजाब अधिवास, परिवार आय ₹32,790 तक, अधिकतम दो बेटियाँ। वर्तमान आय व BPL नियम जाँचें।"
    }
  },
  {
    "scheme": "punjab-aashirwad",
    "id": "pb-aa-benefit",
    "topics": [
      "benefit",
      "apply",
      "status"
    ],
    "url": "https://tarntaran.nic.in/punjab-government-increases-financial-assistance-under-ashirwad-scheme-from-rs-21000-to-rs-51000-deputy-commissioner/",
    "section": "2021 district rate revision",
    "checked": "2026-12-29",
    "summary": {
      "en": "District notice records increase from ₹21,000 to ₹51,000 and form submission in the 30 days before/after marriage; confirm applicable dates on current portal.",
      "ta": "மாவட்ட அறிவிப்பில் ₹21,000லிருந்து ₹51,000 உயர்வு, திருமணத்திற்கு முன்/பின் 30 நாள் படிவம். நடப்பு தேதியை அரசு தளத்தில் உறுதி.",
      "hi": "जिला सूचना में ₹21,000 से ₹51,000 और विवाह से पहले/बाद 30 दिन की आवेदन अवधि; वर्तमान तिथि पोर्टल पर जाँचें।"
    }
  },
  {
    "scheme": "punjab-aashirwad",
    "id": "pb-aa-proof",
    "topics": [
      "documents"
    ],
    "url": "https://punjab.gov.in/wp-content/uploads/2020/05/Aashirwad-Scheme.pdf#page=2",
    "section": "Form attachment checklist",
    "checked": "2026-12-29",
    "summary": {
      "en": "Residence, local official verification, bride birth date and income declaration/certificate are mandatory in the published form; BPL card listed optional there. Confirm current category, marriage and BPL evidence requirements before submission.",
      "ta": "இருப்புச் சான்று, உள்ளூர் அதிகாரி உறுதி, மணப்பெண் பிறந்த தேதி, வருமான உறுதி/சான்று படிவத்தில் கட்டாயம்; BPL விருப்பம் என அப்படிவம். நடப்பு பிரிவு/திருமணம்/BPL சான்று உறுதி.",
      "hi": "प्रकाशित फॉर्म में निवास, स्थानीय अधिकारी सत्यापन, वधू जन्मतिथि, आय घोषणा/प्रमाण अनिवार्य; BPL कार्ड वैकल्पिक लिखा है। वर्तमान श्रेणी, विवाह व BPL प्रमाण जाँचें।"
    }
  },
  {
    "scheme": "rj-palanhar",
    "id": "rj-pal-gates",
    "topics": [
      "eligibility",
      "age",
      "income"
    ],
    "url": "https://sje.rajasthan.gov.in/Misc/GuidlineofPalanharScheme.pdf#page=2",
    "section": "Published Palanhar guidelines",
    "checked": "2026-12-29",
    "summary": {
      "en": "Special care/protection child categories from birth up to 18 include orphan and specified vulnerable family situations; caregiver income and minimum Rajasthan residence are checked. Older guideline says ₹1.2 lakh yearly and three years’ residence; verify current category rules and benefit rate. Do not infer child eligibility from adult’s age.",
      "ta": "பிறப்பு முதல் 18 வயது சிறப்பு பராமரிப்புக் குழந்தை, அனாதை மற்றும் குறிப்பிட்ட குடும்ப நிலைகள்; பாதுகாவலர் வருமானம், ராஜஸ்தான் இருப்பு உறுதி. பழைய விதியில் ஆண்டு ₹1.2 லட்சம், 3 ஆண்டு இருப்பு; நடப்பு பிரிவு, தொகை உறுதி. பெரியவரின் வயதால் குழந்தை தகுதி முடிவு இல்லை.",
      "hi": "जन्म से 18 तक विशेष देखभाल श्रेणी, अनाथ व निर्दिष्ट परिवार स्थिति; पालक की आय व राजस्थान निवास जाँच। पुराने निर्देश में ₹1.2 लाख वार्षिक व तीन वर्ष निवास; वर्तमान श्रेणी व राशि जाँचें। वयस्क की आयु से बच्चे की पात्रता तय नहीं।"
    }
  },
  {
    "scheme": "rj-palanhar",
    "id": "rj-pal-proof",
    "topics": [
      "documents"
    ],
    "url": "https://sje.rajasthan.gov.in/siteadmin/Uploads/202402191521248425.pdf#page=2",
    "section": "Citizen and e-Mitra prerequisites",
    "checked": "2026-12-29",
    "summary": {
      "en": "Jan Aadhaar/Aadhaar, accepted residence proof, income or relevant card where applicable, care-category certificate; child study/Anganwadi evidence as applicable. Orphan route requires death and care proof. Upload only in official portal.",
      "ta": "Jan Aadhaar/ஆதார், ஏற்கும் இருப்பு, பொருந்தும் வருமானம்/அட்டை, பராமரிப்பு பிரிவுச் சான்று; குழந்தையின் பள்ளி/அங்கன்வாடி ஆதாரம். அனாதைக்கு இறப்பு, பராமரிப்புச் சான்று. அரசு தளத்தில் மட்டும்.",
      "hi": "जन आधार/आधार, मान्य निवास, लागू आय/कार्ड व देखभाल श्रेणी प्रमाण; बच्चे की स्कूल/आंगनवाड़ी प्रमाण। अनाथ के लिए मृत्यु व पालन प्रमाण। केवल सरकारी पोर्टल पर अपलोड करें।"
    }
  },
  {
    "scheme": "rj-palanhar",
    "id": "rj-pal-apply",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://sje.rajasthan.gov.in/siteadmin/Uploads/202402191521248425.pdf#page=2",
    "section": "Citizen, e-Mitra and renewal manual",
    "checked": "2026-12-29",
    "summary": {
      "en": "Apply through Rajasthan SSO Palanhaar service or e-Mitra. Create or renew enrolment, add caregiver and child records, official category proofs and save acknowledgement; follow objections and renewal requirements.",
      "ta": "ராஜஸ்தான் SSO Palanhaar அல்லது e-Mitra. புதிய/புதுப்பிப்பு, பாதுகாவலர், குழந்தை பதிவு, பிரிவுச் சான்று அளித்து ஒப்புகை; குறை திருத்தம், புதுப்பிப்பு விதி பின்பற்றவும்.",
      "hi": "राजस्थान SSO पालनहार या ई-मित्र से नया/नवीनीकरण, पालक-बच्चे रिकॉर्ड और श्रेणी प्रमाण दें, पावती रखें; आपत्ति व नवीनीकरण निर्देश अपनाएँ।"
    }
  },
  {
    "scheme": "tn-tabcedco-individual",
    "id": "tab-ils-screen",
    "topics": [
      "eligibility",
      "income",
      "age"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/LOAN/ELIGIBILITY",
    "section": "Current Eligibility Criteria",
    "checked": "2026-12-29",
    "summary": {
      "en": "Age 18–60, BC/MBC/DNC community, family income up to ₹5 lakh, one loan per family and one scheme at a time, income-generating activity. Bank decides sanction.",
      "ta": "18–60 வயது, BC/MBC/DNC, குடும்ப ஆண்டு வருமானம் ₹5 லட்சம் வரை, குடும்பத்திற்கு ஒரு கடன், ஒரே நேரத்தில் ஒரு திட்டம், வருமானத் தொழில். வங்கி ஒப்புதல் தேவை.",
      "hi": "18–60 वर्ष, BC/MBC/DNC, परिवार आय ₹5 लाख तक, परिवार में एक ऋण और एक समय एक योजना, आय अर्जक गतिविधि। बैंक मंजूरी आवश्यक।"
    }
  },
  {
    "scheme": "tn-tabcedco-group",
    "id": "tab-gls-screen",
    "topics": [
      "eligibility",
      "income",
      "age"
    ],
    "url": "https://www.tabcedco.tn.gov.in/WEB/EN/SCHEME/GLS",
    "section": "Group formation and grading",
    "checked": "2026-12-29",
    "summary": {
      "en": "SHG at most 20 members, age of group at least six months, at least 60% members BC/MBC/DNC; other communities may join qualifying groups. Project Officer grading and official loan sanction required.",
      "ta": "குழுவில் 20 பேர் வரை, குறைந்தது ஆறு மாதம், BC/MBC/DNC குறைந்தது 60%; பொருந்தும் குழுவில் பிற பிரிவும் சேரலாம். திட்ட அதிகாரி தரமதிப்பீடு, கடன் ஒப்புதல் தேவை.",
      "hi": "समूह अधिकतम 20, कम से कम छह माह पुराना, BC/MBC/DNC कम से कम 60%; पात्र समूह में अन्य वर्ग भी। परियोजना अधिकारी ग्रेडिंग व ऋण मंजूरी जरूरी।"
    }
  },
  {
    "scheme": "tn-tabcedco-milch",
    "id": "tab-milch-screen",
    "topics": [
      "eligibility",
      "income",
      "age"
    ],
    "url": "https://tabcedco.tn.gov.in/WEB/EN/SCHEME/MILCH",
    "section": "Membership and dairy knowledge",
    "checked": "2026-12-29",
    "summary": {
      "en": "Milk producers society members with basic dairy knowledge, recommended by the union/federation for up to two animals; general age, family income, community and one-loan limits apply.",
      "ta": "பால் சங்க உறுப்பினர், அடிப்படை பால் பண்ணை அறிவு, சங்கம்/இணையம் பரிந்துரை, இரண்டு கறவை மாடுகள் வரை; பொதுவான வயது, வருமானம், பிரிவு, ஒரே கடன் விதி.",
      "hi": "दुग्ध समिति सदस्य, बुनियादी डेयरी ज्ञान, संघ की सिफारिश पर अधिकतम दो पशु; सामान्य आयु, परिवार आय, वर्ग और एक ऋण शर्त लागू।"
    }
  },
  {
    "scheme": "tn-high-support-caregiver",
    "id": "tn-high-support-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.scd.tn.gov.in/pdf/wdap_e_pn_2025_26.pdf#page=65",
    "section": "Policy Note §16.2",
    "checked": "2026-12-29",
    "summary": {
      "en": "Caregiver assistance depends on official Assessment Board certification of high support needs. A self-reported disability percentage alone does not establish eligibility.",
      "ta": "அதிக உதவி தேவையென அரசு மதிப்பீட்டுக் குழு சான்று அவசியம். சுயமாகக் கூறும் மாற்றுத்திறன் சதவீதம் மட்டும் தகுதியை உறுதி செய்யாது.",
      "hi": "देखभाल सहायता के लिए उच्च सहायता आवश्यकता का आधिकारिक मूल्यांकन बोर्ड प्रमाण चाहिए; केवल स्वयं बताया दिव्यांगता प्रतिशत पर्याप्त नहीं।"
    }
  },
  {
    "scheme": "tn-uzhavar-incapacity",
    "id": "uz-incapacity-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://landreforms.tn.gov.in/DATA/Exe_Instruction.pdf#page=3",
    "section": "Prescribed medical evidence",
    "checked": "2026-12-29",
    "summary": {
      "en": "Screen the actual registered main member and ask about prescribed government medical certification of temporary incapacity. Do not collect a diagnosis or assume a private certificate is accepted.",
      "ta": "பதிவு பெற்ற முதன்மை உறுப்பினர், தற்காலிக வேலை இயலாமைக்கான அரசு மருத்துவச் சான்று உறுதி. நோய் விவரம் கேட்க வேண்டாம்; தனியார் சான்றை ஏற்றதாக கருத வேண்டாம்.",
      "hi": "पंजीकृत मुख्य सदस्य और अस्थायी कार्य असमर्थता हेतु सरकारी चिकित्सकीय प्रमाण जाँचें। निदान न पूछें, निजी प्रमाण स्वीकृत न मानें।"
    }
  },
  {
    "scheme": "tn-uzhavar-dependent-education",
    "id": "uz-dep-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://cra.tn.gov.in/CM_UPT_t.php",
    "section": "Education assistance",
    "checked": "2026-12-29",
    "summary": {
      "en": "Non-earning registered dependents in eligible courses; distinguish the student from the main agricultural worker. Official course and registration verification remain required.",
      "ta": "வருமானமற்ற பதிவு பெற்ற சார்ந்தவர் பொருந்தும் படிப்பில்; மாணவர் மற்றும் முதன்மை விவசாய உறுப்பினர் வேறு. அரசு படிப்பு மற்றும் பதிவு உறுதி தேவை.",
      "hi": "गैर-कमाऊ पंजीकृत आश्रित पात्र पाठ्यक्रम में; छात्र और मुख्य कृषि सदस्य अलग। सरकारी पाठ्यक्रम व पंजीकरण जाँच जरूरी।"
    }
  },
  {
    "scheme": "tn-adw-funeral",
    "id": "adw-funeral-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/funeral-rites-assistance",
    "section": "Eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Bereaved qualifying Adi Dravidar, Tribal or Christian Adi Dravidar family; household annual income at most ₹72,000 irrespective of rural/urban location. Local authority verifies the claim.",
      "ta": "இறப்பு ஏற்பட்ட தகுதியான ஆதிதிராவிடர், பழங்குடியினர் அல்லது கிறித்தவ ஆதிதிராவிடர் குடும்பம்; கிராமம்/நகரம் ஆண்டு குடும்ப வருமானம் ₹72,000 வரை. உள்ளூர் அதிகாரி உறுதி.",
      "hi": "शोकग्रस्त पात्र आदि द्रविड़, जनजाति या ईसाई आदि द्रविड़ परिवार; ग्रामीण/शहरी वार्षिक परिवार आय ₹72,000 तक। स्थानीय अधिकारी जाँचता है।"
    }
  },
  {
    "scheme": "tn-handloom-family-pension",
    "id": "weaver-family-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.tnhandlooms.tn.gov.in/english/schemeshandloom",
    "section": "Family Pension Scheme",
    "checked": "2026-12-29",
    "summary": {
      "en": "Nominee of enrolled weaver deceased before 60; benefit for ten years from death or until notional age 60, whichever is longer. Verify nominee, scheme membership and dates; do not use nominee age.",
      "ta": "60க்கு முன் இறந்த பதிவு பெற்ற நெசவாளரின் நியமனதாரர்; இறப்பிலிருந்து பத்து ஆண்டு அல்லது நெசவாளர் உயிருடன் இருந்தால் 60 வயது வரை, நீண்ட காலம். நியமனம், பதிவு, தேதி உறுதி; நியமனதாரர் வயதை பயன்படுத்த வேண்டாம்.",
      "hi": "60 से पहले मृत पंजीकृत बुनकर का नामित व्यक्ति; मृत्यु से दस साल या काल्पनिक आयु 60 तक, जो अधिक हो। नामांकन, सदस्यता, तारीख सत्यापित करें, नामित व्यक्ति की आयु नहीं।"
    }
  },
  {
    "scheme": "tn-mgr-handloom-scholarship",
    "id": "weaver-mgr-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.tnhandlooms.tn.gov.in/english/schemeshandloom",
    "section": "Dr MGR Handloom Weavers Welfare Trust",
    "checked": "2026-12-29",
    "summary": {
      "en": "Ward of handloom weaver pursuing higher studies, merit selection by official marks and limited awards. Preliminary screening does not declare rank, selection or scholarship entitlement.",
      "ta": "கைத்தறி நெசவாளரின் சார்ந்த உயர்கல்வி மாணவர்; அரசு மதிப்பெண், குறைந்த இடங்கள் மூலம் திறமை தேர்வு. ஆரம்ப மதிப்பீடு தரவரிசை, தேர்வு அல்லது உதவித்தொகை உறுதி அல்ல.",
      "hi": "हथकरघा बुनकर का उच्च शिक्षा आश्रित; सरकारी अंक व सीमित पुरस्कार पर मेधा चयन। प्रारंभिक जाँच रैंक, चयन या राशि की गारंटी नहीं।"
    }
  },
  {
    "scheme": "tn-yasasvi-prematric-girls",
    "id": "bc-yasasvi-girls-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "PM-YASASVI pre-matric",
    "checked": "2026-12-29",
    "summary": {
      "en": "State route describes BC/MBC/DNC girls in Class IX or X in government schools, parental income no more than ₹2.5 lakh. School registration and official checks remain.",
      "ta": "BC/MBC/DNC மாணவிகள் அரசு பள்ளியில் 9 அல்லது 10ஆம் வகுப்பு, பெற்றோர் வருமானம் ₹2.5 லட்சம் வரை. பள்ளி பதிவு மற்றும் அரசு சரிபார்ப்பு தேவை.",
      "hi": "सरकारी विद्यालय कक्षा IX या X की BC/MBC/DNC छात्रा, अभिभावक आय ₹2.5 लाख तक। विद्यालय पंजीकरण व सरकारी सत्यापन आवश्यक।"
    }
  },
  {
    "scheme": "magalir-urimai",
    "id": "kmut-doc-aadhaar",
    "topics": [
      "documents"
    ],
    "url": "https://www.stationeryprinting.tn.gov.in/extraordinary/2023/284_Ex_II_1_2023.pdf#page=1",
    "section": "Aadhaar notification",
    "checked": "2026-12-29",
    "summary": {
      "en": "Official Aadhaar authentication proof and permitted alternatives are in the notification; newer household intake checklist not established. Status and grievance service is distinct from fresh registration.",
      "ta": "ஆதார் அங்கீகாரம் மற்றும் அரசு மாற்று ஆதாரம் அறிவிப்பில்; புதிய குடும்ப மனுப் பட்டியல் உறுதி இல்லை. நிலை/குறைதீர் புதிய பதிவு அல்ல.",
      "hi": "अधिसूचना में आधार प्रमाणीकरण व अनुमत विकल्प; नए घरेलू नामांकन की सूची अपुष्ट। स्थिति/शिकायत नई रजिस्ट्रेशन नहीं।"
    }
  },
  {
    "scheme": "pm-kisan",
    "id": "kisan-doc-ownership",
    "topics": [
      "documents"
    ],
    "url": "https://pmkisan.gov.in/Documents/RevisedPM-KISANOperationalGuidelines%28English%29.pdf#page=8",
    "section": "Operational guidelines §§6,9",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar, verified land record and exclusion declaration, account and IFSC for official registration. Portal also exposes Farmer ID creation when required; e-KYC mandatory.",
      "ta": "அரசுப் பதிவுக்கு ஆதார், நிலப் பதிவு, விலக்கு உறுதிமொழி, வங்கி IFSC. தேவைப்பட்டால் Farmer ID உருவாக்கம்; e-KYC கட்டாயம்.",
      "hi": "सरकारी पंजीकरण में आधार, भूमि रिकॉर्ड, अपात्रता घोषणा, बैंक IFSC। जरूरत पर Farmer ID; e-KYC अनिवार्य।"
    }
  },
  {
    "scheme": "tn-aicte-tfw",
    "id": "tfw-doc-income",
    "topics": [
      "documents"
    ],
    "url": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1778630400023#page=12",
    "section": "TNEA 2026 fee waiver",
    "checked": "2026-12-29",
    "summary": {
      "en": "TNEA fee waiver requires parental annual income evidence at the prescribed ceiling and current counselling/admission records. Check the official current upload instructions, no generic mandatory list.",
      "ta": "TNEA கட்டணச் சலுகைக்கு உரிய பெற்றோர் ஆண்டு வருமானச் சான்று, கலந்தாய்வு/சேர்க்கை பதிவு. நடப்பு பதிவேற்ற வழிகாட்டி உறுதி; பொதுவான பட்டியல் அல்ல.",
      "hi": "TNEA शुल्क छूट में निर्धारित अभिभावक आय प्रमाण तथा काउंसलिंग/प्रवेश रिकॉर्ड। वर्तमान अपलोड निर्देश जाँचें; सामान्य अनिवार्य सूची नहीं।"
    }
  },
  {
    "scheme": "tn-govt-school-75-fee-waiver",
    "id": "tn-govt75-doc-study",
    "topics": [
      "documents"
    ],
    "url": "https://dte.tn.gov.in/reservation-scheme",
    "section": "DTE reservation criteria",
    "checked": "2026-12-29",
    "summary": {
      "en": "Government school study from Classes 6–12 and eligible engineering admission are checked; exact current certificate/upload list must be confirmed through TNEA.",
      "ta": "அரசு பள்ளியில் 6–12 படிப்பு, தகுதியான பொறியியல் சேர்க்கை உறுதி; நடப்பு சான்று/பதிவேற்றம் TNEAவில் கேளுங்கள்.",
      "hi": "कक्षा 6–12 सरकारी स्कूल अध्ययन और पात्र इंजीनियरिंग प्रवेश जाँच; वर्तमान प्रमाणपत्र सूची TNEA से जाँचें।"
    }
  },
  {
    "scheme": "tn-uwwb-spectacles",
    "id": "uwwb-spectacle-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "SOP 6",
    "checked": "2026-12-29",
    "summary": {
      "en": "Registered ophthalmologist certificate including registration number, numbered dated spectacle purchase receipt and employment verification, plus common claims documents. One-time assistance.",
      "ta": "பதிவு எண் கொண்ட கண் மருத்துவர் சான்று, எண்/தேதி ரசீது, பணிச் சரிபார்ப்பு, பொதுக் கோரிக்கை ஆவணம். ஒருமுறை உதவி.",
      "hi": "पंजीकृत नेत्र चिकित्सक प्रमाण, नंबर व तारीख वाला रसीद, रोजगार सत्यापन और सामान्य दावा दस्तावेज। एक बार सहायता।"
    }
  },
  {
    "scheme": "tn-uwwb-pension",
    "id": "uwwb-pension-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "SOP 7 and common uploads",
    "checked": "2026-12-29",
    "summary": {
      "en": "Regular pension after 60 uses board membership and common claim uploads. Government medical certificate belongs to the separate construction disability route only.",
      "ta": "60க்குப் பிறகு சாதாரண ஓய்வூதியம் வாரிய உறுப்பினர் மற்றும் பொதுக் கோரிக்கை ஆவணம். அரசு மருத்துவச் சான்று கட்டுமான முடக்க ஓய்வூதியத் தனி வழிக்கு மட்டும்.",
      "hi": "60 बाद सामान्य पेंशन में बोर्ड सदस्यता तथा सामान्य अपलोड। सरकारी चिकित्सा प्रमाण केवल अलग निर्माण दिव्यांग पेंशन में।"
    }
  },
  {
    "scheme": "tn-disability-bus-concession",
    "id": "tn-bus-udid-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tamilnaducareerservices.tn.gov.in/Vle/download_master_course_material/261015114#page=2",
    "section": "Employment department summary of 27 Oct 2026 GO",
    "checked": "2026-12-29",
    "summary": {
      "en": "Updated free-travel route requires benchmark disability of at least 40% and UDID. Eligible bus types, distances and attendant rules depend on the revised order; verify actual route.",
      "ta": "திருத்திய இலவசப் பயணத்திற்கு குறைந்தது 40% மாற்றுத்திறன் UDID. பஸ் வகை, தூரம், உதவியாளர் விதி திருத்த ஆணைக்கு உட்பட்டது; பாதை உறுதி.",
      "hi": "संशोधित निःशुल्क यात्रा में कम से कम 40% दिव्यांगता और UDID। बस प्रकार, दूरी व सहायक नियम संशोधित आदेश अनुसार; वास्तविक मार्ग जाँचें।"
    }
  },
  {
    "scheme": "tn-uwwb-family-pension",
    "id": "uwwb-family-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "SOP 8",
    "checked": "2026-12-29",
    "summary": {
      "en": "Form CCC, deceased construction pensioner payment order, death and legal heir certificate. Surviving spouse only, no other government pension; common claims records apply.",
      "ta": "CCC படிவம், இறந்த கட்டுமான ஓய்வூதிய ஆணை, இறப்பு/வாரிசுச் சான்று. துணைவர் மட்டும், பிற அரசு ஓய்வூதியம் இல்லை; பொதுக் கோரிக்கை ஆவணம்.",
      "hi": "फॉर्म CCC, मृत निर्माण पेंशनर भुगतान आदेश, मृत्यु व उत्तराधिकारी प्रमाण। केवल जीवनसाथी, अन्य सरकारी पेंशन नहीं; सामान्य अपलोड।"
    }
  },
  {
    "scheme": "tn-uwwb-funeral",
    "id": "uwwb-funeral-docs",
    "topics": [
      "documents"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "SOP 9",
    "checked": "2026-12-29",
    "summary": {
      "en": "Original death certificate, legal heir certificate when no valid nominee and employment verification. Minor claimant represented by guardian; forms D/X/IX by board.",
      "ta": "அசல் இறப்புச் சான்று, செல்லும் நியமனதாரர் இல்லையெனில் வாரிசுச் சான்று, பணிச் சரிபார்ப்பு. சிறுவருக்கு பாதுகாவலர்; வாரியப்படி D/X/IX.",
      "hi": "मूल मृत्यु प्रमाण, मान्य नामित व्यक्ति न होने पर उत्तराधिकारी प्रमाण, रोजगार सत्यापन। नाबालिग में अभिभावक; बोर्ड अनुसार D/X/IX।"
    }
  },
  {
    "scheme": "nps-traders-maandhan",
    "id": "trader-docs",
    "topics": [
      "documents"
    ],
    "url": "https://dtnbwed.cbwe.gov.in/images/upload/Schemes-and-Programmes-for-unorganised-sector-workers_68K8.pdf#page=17",
    "section": "Government worker education handbook p.17",
    "checked": "2026-12-29",
    "summary": {
      "en": "Aadhaar, savings account IFSC and mobile; turnover self-declaration, handbook lists GSTIN above ₹40 lakh turnover. Confirm current enrolment requirements with CSC.",
      "ta": "ஆதார், சேமிப்பு வங்கி IFSC, கைப்பேசி; விற்றுமுதல் உறுதிமொழி, ₹40 லட்சத்திற்கு மேல் GSTIN என வழிகாட்டி. நடப்பு பதிவு CSCல் உறுதி.",
      "hi": "आधार, बचत खाता IFSC, मोबाइल; कारोबार स्वघोषणा, मार्गदर्शिका में ₹40 लाख से अधिक GSTIN। वर्तमान CSC नामांकन जाँचें।"
    }
  },
  {
    "scheme": "tn-bc-ug-free",
    "id": "bc-ug-doc-course",
    "topics": [
      "documents"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "Post-matric scheme course table and How to Apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC, UMIS ID, Aadhaar-seeded bank, three-year government/aided degree admission. No income ceiling or first graduate eligibility condition. Ask institution for exact upload checklist.",
      "ta": "BC/MBC/DNC, UMIS ID, ஆதார் இணைத்த வங்கி, அரசு/உதவி மூன்றாண்டு பட்டப்படிப்பு. வருமானம், முதல் பட்டதாரி நிபந்தனை இல்லை. முழு ஆவணப் பட்டியல் நிறுவனத்தில் கேளுங்கள்.",
      "hi": "BC/MBC/DNC, UMIS ID, आधार-लिंक बैंक, तीन वर्षीय सरकारी/सहायता प्राप्त डिग्री प्रवेश। आय सीमा या प्रथम स्नातक शर्त नहीं। पूरी सूची संस्था से पूछें।"
    }
  },
  {
    "scheme": "tn-bc-polytechnic-free",
    "id": "bc-poly-doc-course",
    "topics": [
      "documents"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "Post-matric scheme course table and How to Apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC, UMIS and Aadhaar-seeded bank, three-year government/aided diploma, parental income up to ₹2.5 lakh and first graduate/diploma condition. Confirm acceptable certificates with institution.",
      "ta": "BC/MBC/DNC, UMIS, ஆதார் இணைத்த வங்கி, அரசு/உதவி மூன்றாண்டு பட்டயம், பெற்றோர் வருமானம் ₹2.5 லட்சம் வரை, முதல் பட்டதாரி/பட்டய நிபந்தனை. சான்றை நிறுவனத்தில் உறுதி.",
      "hi": "BC/MBC/DNC, UMIS, आधार-लिंक बैंक, तीन वर्षीय सरकारी/सहायता प्राप्त डिप्लोमा, अभिभावक आय ₹2.5 लाख तक और प्रथम स्नातक/डिप्लोमा शर्त। प्रमाण संस्था से जाँचें।"
    }
  },
  {
    "scheme": "tn-bc-professional-free",
    "id": "bc-prof-doc-course",
    "topics": [
      "documents"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "Post-matric scheme course table and How to Apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC, UMIS and Aadhaar bank, four-year eligible professional course, self-financing government-quota proof where relevant, parental income at most ₹2.5 lakh and first-graduate evidence. Confirm exact uploads.",
      "ta": "BC/MBC/DNC, UMIS, ஆதார் வங்கி, நான்காண்டு பொருந்தும் தொழில் படிப்பு, தேவைப்பட்டால் சுயநிதி அரசு ஒதுக்கீடு, பெற்றோர் வருமானம் ₹2.5 லட்சம் வரை, முதல் பட்டதாரி சான்று. பதிவேற்றப் பட்டியல் உறுதி.",
      "hi": "BC/MBC/DNC, UMIS, आधार बैंक, चार वर्षीय पात्र पेशेवर पाठ्यक्रम, लागू स्ववित्तपोषित सरकारी कोटा, अभिभावक आय ₹2.5 लाख तक व प्रथम स्नातक प्रमाण। अपलोड जाँचें।"
    }
  },
  {
    "scheme": "tn-bc-postmatric",
    "id": "bc-post-doc-course",
    "topics": [
      "documents"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "Post-matric scheme course table and How to Apply",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC, UMIS ID and Aadhaar-linked bank together with eligible institution and course; verify parental income and applicable non-first-graduate/other course classification. No universal complete list published here.",
      "ta": "BC/MBC/DNC, UMIS ID, ஆதார் வங்கி, பொருந்தும் நிறுவனம்/படிப்பு; பெற்றோர் வருமானம், முதல் பட்டதாரி அல்லாத/பிற படிப்புப் பிரிவு உறுதி. முழுப் பட்டியல் இங்கு இல்லை.",
      "hi": "BC/MBC/DNC, UMIS ID और आधार बैंक, पात्र संस्था व पाठ्यक्रम; अभिभावक आय तथा लागू गैर-प्रथम स्नातक/अन्य पाठ्यक्रम वर्ग जाँचें। पूरी सूची यहाँ नहीं।"
    }
  },
  {
    "scheme": "tn-uwwb-maternity",
    "id": "board-maternity-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "SOP 5",
    "checked": "2026-12-29",
    "summary": {
      "en": "Registered female worker only, first or second child condition; first instalment months 7–9, second 2–5 months after birth, pregnancy loss uses prescribed medical certificate. Confirm applicable period with board.",
      "ta": "பதிவு பெற்ற பெண் தொழிலாளர் மட்டும், முதல் அல்லது இரண்டாம் குழந்தை; கர்ப்பம் 7–9 மாதம் முதல் தவணை, பிறப்புக்குப் பின் 2–5 மாதம் இரண்டாம்; கர்ப்ப இழப்புக்கு உரிய மருத்துவச் சான்று. காலம் வாரியம் உறுதி.",
      "hi": "केवल पंजीकृत महिला श्रमिक, पहला/दूसरा बच्चा; पहली किस्त गर्भ 7–9 माह, दूसरी जन्म के 2–5 माह बाद, गर्भ हानि में निर्धारित चिकित्सा प्रमाण। समय बोर्ड से जाँचें।"
    }
  },
  {
    "scheme": "tn-uwwb-family-pension",
    "id": "board-family-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "SOP 8",
    "checked": "2026-12-29",
    "summary": {
      "en": "Only surviving spouse of a deceased Construction Workers Welfare Board pensioner, not already receiving any government pension, may submit Form CCC. Verify pensioner order and relationship.",
      "ta": "இறந்த கட்டுமான வாரிய ஓய்வூதியதாரரின் உயிருடன் உள்ள துணைவர் மட்டும், வேறு அரசு ஓய்வூதியம் பெறாமல் CCC படிவம். ஓய்வூதிய ஆணை, உறவு உறுதி.",
      "hi": "मृत निर्माण बोर्ड पेंशनर का जीवित जीवनसाथी ही, अन्य सरकारी पेंशन नहीं, फॉर्म CCC दे सकता है। पेंशन आदेश व संबंध जाँचें।"
    }
  },
  {
    "scheme": "tn-uwwb-funeral",
    "id": "board-funeral-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "SOP 9",
    "checked": "2026-12-29",
    "summary": {
      "en": "Registered deceased worker, nominee/legal heir or guardian for minor, natural-death/funeral claim; official board and cause/date verification required. Do not request private death details on JanMitra.",
      "ta": "பதிவு பெற்ற இறந்த தொழிலாளர், நியமனதாரர் அல்லது வாரிசு அல்லது சிறுவர் பாதுகாவலர், இயற்கை மரணம் அல்லது ஈமச்சடங்கு; வாரியமும் தேதி/காரணமும் அரசு உறுதி. JanMitraவில் தனிப்பட்ட இறப்பு விவரம் கேட்க வேண்டாம்.",
      "hi": "पंजीकृत मृत श्रमिक, नामित व्यक्ति या उत्तराधिकारी या नाबालिग संरक्षक, प्राकृतिक मृत्यु या अंत्येष्टि दावा; बोर्ड व कारण/तारीख सरकारी जाँच। JanMitra में निजी मृत्यु विवरण न दें।"
    }
  },
  {
    "scheme": "kl-widow-pension",
    "id": "kl-widow-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=6",
    "section": "Sevana widow pension criteria",
    "checked": "2026-12-29",
    "summary": {
      "en": "Widows, husbands missing over seven years, or women older than 50 deserted over seven years may qualify if not remarried; family income up to ₹1 lakh. Local authority verifies residence and exclusions.",
      "ta": "மறுமணம் செய்யாத விதவை, ஏழு ஆண்டுகளுக்கு மேல் கணவர் காணாதவர் அல்லது 50 வயதுக்கு மேல் ஏழு ஆண்டுகளுக்கு மேல் கைவிடப்பட்டவர்; குடும்ப வருமானம் ₹1 லட்சம் வரை. வசிப்பு மற்றும் விலக்குகளை உள்ளாட்சி உறுதி செய்யும்.",
      "hi": "पुनर्विवाह न करने वाली विधवा, सात वर्ष से अधिक लापता पति या 50 से अधिक आयु में सात वर्ष से अधिक परित्यक्त महिला; आय ₹1 लाख तक। निवास और अपवाद स्थानीय निकाय जाँचे।"
    }
  },
  {
    "scheme": "kl-disability-pension",
    "id": "kl-disability-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=3",
    "section": "Sevana disabled pension criteria",
    "checked": "2026-12-29",
    "summary": {
      "en": "No minimum age in Kerala route; disability proof, destitution and family income up to ₹1 lakh; official authority checks tax, assets, pension limits and exceptions.",
      "ta": "கேரள வழியில் குறைந்தபட்ச வயதில்லை; மாற்றுத்திறன் சான்று, ஆதரவற்ற நிலை, குடும்ப வருமானம் ₹1 லட்சம் வரை; வரி, சொத்து, பிற ஓய்வூதியம் அரசு உறுதி.",
      "hi": "केरल मार्ग में न्यूनतम आयु नहीं; दिव्यांगता प्रमाण, निराश्रित स्थिति और आय ₹1 लाख तक; कर, संपत्ति और पेंशन अपवाद आधिकारिक जाँच।"
    }
  },
  {
    "scheme": "kl-unmarried-women-pension",
    "id": "kl-unmarried-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.welfarepension.lsgkerala.gov.in/fAQsEng.aspx?pentypeid=5",
    "section": "Sevana unmarried women criteria",
    "checked": "2026-12-29",
    "summary": {
      "en": "Unmarried women aged at least 50, family income ≤₹1 lakh, no income tax; permanent residence and pension/asset exceptions require government verification. Unmarried mothers can apply.",
      "ta": "திருமணமாகாத 50 வயது அல்லது அதற்கு மேற்பட்ட பெண்கள்; குடும்ப வருமானம் ₹1 லட்சம் வரை, வருமான வரி இல்லை; நிரந்தர வசிப்பு, ஓய்வூதிய/சொத்து விதிவிலக்கு அரசு உறுதி. திருமணமாகாத தாய்மாரும் விண்ணப்பிக்கலாம்.",
      "hi": "अविवाहित महिला 50 वर्ष या अधिक, आय ₹1 लाख तक और आयकर नहीं; स्थायी निवास, पेंशन/संपत्ति अपवाद जाँचें। अविवाहित माताएँ भी आवेदन कर सकती हैं।"
    }
  },
  {
    "scheme": "kl-agricultural-labour-pension",
    "id": "kl-agri-labour-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=1",
    "section": "Sevana agricultural labour criteria",
    "checked": "2026-12-29",
    "summary": {
      "en": "Age 60+, family income ≤₹1 lakh, at least ten years continuous Kerala residence, ten years qualifying agricultural labour under landowners and Kerala Agricultural Workers Welfare Fund membership. Plantation route is different.",
      "ta": "60 வயதுக்கு மேல், குடும்ப வருமானம் ₹1 லட்சம் வரை, கேரளாவில் தொடர் 10 ஆண்டு வசிப்பு, நில உரிமையாளரிடம் 10 ஆண்டு விவசாயக் கூலி வேலை, கேரள விவசாயத் தொழிலாளர் நல நிதி உறுப்பினர். தோட்டத் தொழில் தனி வழி.",
      "hi": "आयु 60+, आय ₹1 लाख तक, केरल में लगातार दस वर्ष, भूमिधर के अधीन दस वर्ष कृषि मजदूरी और कृषि श्रमिक कल्याण निधि सदस्यता। बागान मार्ग अलग है।"
    }
  },
  {
    "scheme": "tn-vetri-thozhil-munaivor",
    "id": "vetri-enterprise-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://tahdco.com/schemes-and-services/vetri-thozhil-munaivor/",
    "section": "Eligibility and key facts",
    "checked": "2026-12-29",
    "summary": {
      "en": "SC/ST applicant age 18–55, family income threshold ₹3 lakh and new trade/business. Headline says up to ₹3 lakh but details say less than; TAHDCO must confirm exact boundary and project/first-generation conditions.",
      "ta": "ஆதிதிராவிடர்/பழங்குடியினர் 18–55 வயது, குடும்ப வருமான வரம்பு ₹3 லட்சம், புதிய தொழில். தலைப்பில் ₹3 லட்சம் வரை, விவரத்தில் குறைவாக என வேறுபாடு; TAHDCO உறுதி.",
      "hi": "SC/ST आवेदक 18–55 वर्ष, आय सीमा ₹3 लाख, नया व्यवसाय। शीर्षक में ₹3 लाख तक और विवरण में कम लिखा है; सीमा और परियोजना TAHDCO जाँचे।"
    }
  },
  {
    "scheme": "tn-bc-premier-institution",
    "id": "bc-premier-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "Scholarship conditions 1–8",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC Tamil Nadu native, enrolled UG/PG at IIT/IIM/IIIT/NIT/Central University, annual family income ≤₹2.5 lakh. Selection may use Class XII marks and institutional endorsement; official reimbursement, not guaranteed.",
      "ta": "BC/MBC/DNC, தமிழ்நாடு பூர்வீகம், IIT/IIM/IIIT/NIT/மத்திய பல்கலைக்கழக இளநிலை அல்லது முதுநிலை, குடும்ப வருமானம் ₹2.5 லட்சம் வரை. பிளஸ் டூ மதிப்பெண், நிறுவன ஒப்புதல் அடிப்படையில் தேர்வு.",
      "hi": "BC/MBC/DNC तमिलनाडु मूल निवासी, IIT/IIM/IIIT/NIT/केंद्रीय विश्वविद्यालय में UG/PG, पारिवारिक आय ₹2.5 लाख तक; बारहवीं अंक और संस्था की अनुशंसा से चयन।"
    }
  },
  {
    "scheme": "tn-adw-welfare-hostels",
    "id": "adw-hostel-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/hostel-admission",
    "section": "Eligibility and admission",
    "checked": "2026-12-29",
    "summary": {
      "en": "Class IV through college; parental income ≤₹2.5 lakh. Distance over 5 km unless girl, lost parents or residing with guardian due to parents working elsewhere. Community percentages allocate seats (85/10/5), not a blanket exclusion. Institution certificate, IDs and committee selection apply.",
      "ta": "நான்காம் வகுப்பு முதல் கல்லூரி வரை; பெற்றோர் வருமானம் ₹2.5 லட்சம் வரை; 5 கி.மீ.க்கு மேல், மாணவிகள், பெற்றோர் இழந்தோர் அல்லது பெற்றோர் வேறு இடத்தில் பணிபுரிவதால் பாதுகாவலருடன் வாழ்வோர் விலக்கு. சமூக இட ஒதுக்கீடு 85/10/5; குழு தேர்வு.",
      "hi": "कक्षा चार से कॉलेज, माता-पिता की आय ₹2.5 लाख तक; दूरी 5 किमी से अधिक, छात्राएँ, अनाथ या माता-पिता के अन्यत्र काम के कारण अभिभावक के साथ रहने वालों को छूट। समुदाय सीट अनुपात 85/10/5; समिति चयन।"
    }
  },
  {
    "scheme": "tn-adw-law-internship",
    "id": "adw-law-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://tahdco.com/assets/documents/goforms/eng-policy-note.pdf#page=18",
    "section": "2026–27 policy note p13",
    "checked": "2026-12-29",
    "summary": {
      "en": "Final-year TN government law students from AD/ST/Christian AD, or separately 30 selected graduates of prior-year 3/5-year government law courses for High Court judge internship; current college notice controls selection.",
      "ta": "தமிழ்நாடு அரசு சட்டக் கல்லூரி இறுதியாண்டு ஆதிதிராவிடர்/பழங்குடி/கிறித்தவ ஆதிதிராவிடர்; முந்தைய ஆண்டு 3/5 ஆண்டு சட்டப்படிப்பு முடித்த 30 தேர்ந்தெடுக்கப்பட்ட பட்டதாரிகளுக்கு தனி உயர்நீதிமன்றப் பயிற்சி. நடப்பு அறிவிப்பு உறுதி.",
      "hi": "तमिलनाडु सरकारी विधि कॉलेज के अंतिम वर्ष के AD/ST/ईसाई AD छात्र, या पिछले वर्ष के 3/5 वर्षीय विधि डिग्री के 30 चयनित उच्च न्यायालय प्रशिक्षु; वर्तमान सूचना की पुष्टि।"
    }
  },
  {
    "scheme": "tn-adw-phd",
    "id": "adw-phd-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnadw.tn.gov.in/downloads/phd-go-72-2024-guidelines.pdf",
    "section": "G.O.72 Annexure I pp4–6",
    "checked": "2026-12-29",
    "summary": {
      "en": "Full-time recognised TN PhD, AD/ST/Christian AD, family annual income ≤₹8 lakh, PG marks ≥55%; men ≤50 and women ≤55; within course duration or five years. No paid study or government employment. Concurrent awards cannot be retained; eligible scholar can choose one under refund procedure.",
      "ta": "அங்கீகரிக்கப்பட்ட தமிழக முழுநேர முனைவர் படிப்பு, ஆதிதிராவிடர்/பழங்குடி/கிறித்தவ ஆதிதிராவிடர், குடும்ப வருமானம் ₹8 லட்சம் வரை, முதுநிலை 55% குறையாமல்; ஆண் 50, பெண் 55 வரை; படிப்பு காலத்திற்குள் அதிகபட்சம் 5 ஆண்டு. ஊதியப் படிப்பு/அரசுப் பணி இல்லை. இரு உதவித்தொகை ஒரே நேரத்தில் இல்லை; உரிய திருப்பிச் செலுத்தல் வழி.",
      "hi": "मान्य तमिलनाडु पूर्णकालिक पीएचडी, AD/ST/ईसाई AD, आय ₹8 लाख तक, PG अंक ≥55%; पुरुष ≤50, महिला ≤55; अधिकतम पाँच वर्ष। वेतनयुक्त अध्ययन/सरकारी कर्मचारी नहीं। एक ही छात्रवृत्ति रखें, चयन और वापसी प्रक्रिया लागू।"
    }
  },
  {
    "scheme": "tn-tholkudi-fellowship",
    "id": "tholkudi-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Pages/TholkudiFellowship.php",
    "section": "Eligibility conditions",
    "checked": "2026-12-29",
    "summary": {
      "en": "UG/PG/PhD/postdoctoral tribal-related studies; family income of parent, guardian or student ≤₹8 lakh. No general tribal-community-only claim or fixed intake assumed.",
      "ta": "பழங்குடி தொடர்பான இளநிலை/முதுநிலை/முனைவர்/பிந்தைய ஆய்வு, பெற்றோர்/பாதுகாவலர்/மாணவர் குடும்ப வருமானம் ₹8 லட்சம் வரை. பொதுவான சமூக உதவித்தொகை அல்ல; நடப்பு காலம் உறுதி.",
      "hi": "जनजातीय विषय में UG/PG/पीएचडी/पोस्टडॉक्टरल अध्ययन, माता-पिता/अभिभावक/छात्र परिवार आय ₹8 लाख तक; सामान्य समुदाय छात्रवृत्ति नहीं, आवेदन अवधि जाँचें।"
    }
  },
  {
    "scheme": "tn-adw-overseas-scholarship",
    "id": "overseas-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.tnadw.tn.gov.in/downloads/overseas-go-ms-105.pdf",
    "section": "G.O.105 Annexure eligibility, age and income",
    "checked": "2026-12-29",
    "summary": {
      "en": "Overseas master’s or PhD offer at latest QS top 1000; age on 1 April selection year ≤35 for PG and ≤40 for PhD/research. Family income ≤₹12 lakh, with distinct ₹8 lakh slab; one award per family; official approval required.",
      "ta": "சமீபத்திய QS முதல் 1000 வெளிநாட்டு நிறுவனத்தில் முதுநிலை அல்லது முனைவர் சேர்க்கை; தேர்வு ஆண்டு ஏப்ரல் 1 வயது முதுநிலை 35 வரை, ஆய்வு 40 வரை. குடும்ப வருமானம் ₹12 லட்சம் வரை, ₹8 லட்சம் தனி அடுக்கு; குடும்பத்திற்கு ஒன்று.",
      "hi": "नवीनतम QS शीर्ष 1000 विदेश में मास्टर्स/पीएचडी प्रवेश; चयन वर्ष 1 अप्रैल आयु PG ≤35 और शोध ≤40। आय ₹12 लाख तक, ₹8 लाख अलग स्तर; परिवार में एक।"
    }
  },
  {
    "scheme": "sukanya-samriddhi",
    "id": "ssa-guardian-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.indiapost.gov.in/VAS/DOP_PDFFiles/Savings%20Bank/Sukanya%20Samriddhi%20Account%20Scheme%202019%20English.pdf",
    "section": "2019 Gazette paragraph 3 and Form 1",
    "checked": "2026-12-29",
    "summary": {
      "en": "Guardian opens account for resident Indian girl child under 10, one account for child and normally two girl children per family with documented first/second birth multiple-child exception. This is a savings account funded by deposits, not a cash grant.",
      "ta": "இந்தியாவில் வசிக்கும் பத்து வயதுக்குக் குறைவான பெண் குழந்தைக்கு பாதுகாவலர் கணக்கு திறக்கிறார்; குழந்தைக்கு ஒரு கணக்கு, குடும்பத்தில் பொதுவாக இரு பெண் குழந்தைகள்; முதல்/இரண்டாம் பிறப்பில் பல குழந்தைகளுக்கான ஆவண விலக்கு. இது சேமிப்புக் கணக்கு; இலவச நிதி அல்ல.",
      "hi": "निवासी भारतीय दस वर्ष से कम बच्ची के लिए अभिभावक खाता खोलता है; बच्ची का एक खाता, सामान्यतः परिवार में दो, पहले/दूसरे जन्म में बहु-जन्म के दस्तावेजी अपवाद। यह जमा आधारित बचत है, नकद अनुदान नहीं।"
    }
  },
  {
    "scheme": "py-disability-scholarship",
    "id": "py-student-disability-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://socwelfare.py.gov.in/award-scholarship-differently-abled-person-students",
    "section": "2025 scheme eligibility",
    "checked": "2026-12-29",
    "summary": {
      "en": "Puducherry state scholarship: five years residence, age five or older, certified disability at least 40%, income limit ₹75,000. Full-time recognized Class I–PG/professional route under scheme rules. Not central NSP scholarship.",
      "ta": "புதுச்சேரி மாநில உதவித்தொகை: ஐந்து ஆண்டு வசிப்பு, ஐந்து வயதுக்கு மேல், 40% அல்லது அதற்கு மேல் மாற்றுத்திறன், வருமானம் ₹75,000 வரை. அங்கீகரிக்கப்பட்ட முதல் வகுப்பு முதல் முதுநிலை படிப்பு. மத்திய NSP அல்ல.",
      "hi": "पुदुचेरी राज्य छात्रवृत्ति: पाँच वर्ष निवास, आयु पाँच वर्ष या अधिक, प्रमाणित 40% दिव्यांगता, आय ₹75,000 तक। मान्य कक्षा I से PG/व्यावसायिक पाठ्यक्रम। केंद्रीय NSP नहीं।"
    }
  },
  {
    "scheme": "py-disability-aid",
    "id": "py-disability-aid-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://socwelfare.py.gov.in/grant-financial-assistance-differently-abled-person",
    "section": "Eligibility and disability categories",
    "checked": "2026-12-29",
    "summary": {
      "en": "Five years UT residence, no age minimum. Certified orthopaedic/hearing/visual disability ≥40% or separate officially assessed intellectual disability category; listed income limit ₹75,000. Separate 2007 income-ceiling removal exists for intellectual disability; verify application with welfare office rather than assuming or denying exemption.",
      "ta": "ஐந்து ஆண்டு புதுச்சேரி வசிப்பு; வயது குறைந்தபட்சம் இல்லை. உடல்/காது/பார்வை 40% அல்லது அரசு மதிப்பிட்ட தனி அறிவுசார் மாற்றுத்திறன்; வருமானம் ₹75,000 வரை. 2007 தனி வருமான விலக்கு அலுவலகத்தில் உறுதி.",
      "hi": "पाँच वर्ष निवास, न्यूनतम आयु नहीं। प्रमाणित अस्थि/श्रवण/दृष्टि ≥40% या आधिकारिक बौद्धिक दिव्यांगता; आय ₹75,000 तक। 2007 अलग आय सीमा छूट की पुष्टि कल्याण कार्यालय से करें।"
    }
  },
  {
    "scheme": "kl-kaivalya",
    "id": "kaivalya-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://employment.kerala.gov.in/en/kaivalya/",
    "section": "Self Employment Ventures",
    "checked": "2026-12-29",
    "summary": {
      "en": "Loan component eligibility only: disability, Kerala Employment Exchange registration, family income up to ₹2 lakh, age 21–60 per scheme page (charter says maximum 55; official checks 56–60). Close relative co-beneficiary possible; committee verifies enterprise. Coaching is separate.",
      "ta": "கடன் பகுதிக்கு மட்டும்: மாற்றுத்திறன், கேரள வேலைவாய்ப்பு பதிவு, குடும்ப வருமானம் ₹2 லட்சம் வரை, திட்டப் பக்கம் 21–60 வயது, சாசனம் 55 வரை; 56–60 அலுவலக உறுதி. நெருங்கிய உறவினர் இணை பயனாளர் வழி, பயிற்சி தனி.",
      "hi": "केवल ऋण भाग: दिव्यांगता, केरल रोजगार पंजीकरण, आय ₹2 लाख तक, योजना 21–60 और चार्टर अधिकतम 55; 56–60 आधिकारिक जाँच। निकट संबंधी सह-लाभार्थी हो सकता है; कोचिंग अलग।"
    }
  },
  {
    "scheme": "tn-adw-occupational-tools",
    "id": "adw-tools-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://tnadw.tn.gov.in/schemes/sewing-machines-ironing-boxes",
    "section": "Sewing and ironing eligibility",
    "checked": "2026-12-30",
    "summary": {
      "en": "Common community and poverty criteria; Directorate specifies annual family income up to ₹1 lakh. Sewing ages 25–45 and training proof; ironing ages 25–60, no training requirement stated for ironing. No duplicate free tool from another scheme; repeat after seven years; confirm current order and proof with the district.",
      "ta": "பொதுச் சமூக மற்றும் வறுமைத் தகுதிகள்; இயக்குநரகம் குடும்ப ஆண்டு வருமானம் ₹1 லட்சம் வரை என்கிறது. தையல் வயது 25–45, பயிற்சிச் சான்று; தேய்ப்புப் பெட்டி வயது 25–60, பயிற்சிச் சான்று குறிப்பிடவில்லை. வேறு திட்டத்தில் அதே இலவசக் கருவி பெறாமல் இருக்க வேண்டும்; ஏழு ஆண்டுகளுக்குப் பிறகே மீண்டும் விண்ணப்பம். தற்போதைய அரசாணை மற்றும் ஆதாரத்தை மாவட்டத்தில் உறுதி செய்யவும்.",
      "hi": "सामुदायिक और गरीबी की शर्तें; निदेशालय वार्षिक पारिवारिक आय ₹1 लाख तक बताता है। सिलाई उम्र 25–45 और प्रशिक्षण प्रमाणपत्र; इस्त्री उम्र 25–60, प्रशिक्षण का उल्लेख नहीं। दूसरी योजना से वही मुफ्त उपकरण नहीं; सात वर्ष बाद पुनः आवेदन। वर्तमान आदेश व प्रमाण की जिले से पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-bc-welfare-hostels",
    "id": "bc-hostel-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://bcw.tn.gov.in/sub_page/7",
    "section": "School and college hostel criteria and special admissions",
    "checked": "2026-12-29",
    "summary": {
      "en": "Classes IV–XII or diploma/UG/PG, parental annual income ≤₹2 lakh, distance over 8 km except girls. Rescued bonded child labour students have unconditional admission; special refugee and disability allocations and plantation-worker documentation exemptions are official. No blanket community exclusion.",
      "ta": "4–12 வகுப்பு அல்லது டிப்ளோமா/இளநிலை/முதுநிலை, பெற்றோர் வருமானம் ₹2 லட்சம் வரை, 8 கி.மீ.க்கு மேல்; மாணவிகளுக்கு விலக்கு. மீட்கப்பட்ட கொத்தடிமைச் சிறுவர் நிபந்தனையின்றி சேர்க்கை; அகதி, மாற்றுத்திறன், தோட்டத் தொழிலாளர் ஆவண விலக்கு. சமூக முழு விலக்கு இல்லை.",
      "hi": "कक्षा 4–12 या डिप्लोमा/UG/PG, माता-पिता आय ₹2 लाख तक, 8 किमी से अधिक दूरी, छात्राएँ छूट। बचाए गए बंधुआ बाल श्रमिकों का बिना शर्त प्रवेश; शरणार्थी, दिव्यांग और बागान परिवार के दस्तावेजी विशेष नियम। समुदाय का पूर्ण बहिष्कार नहीं।"
    }
  },
  {
    "scheme": "tn-air-bed-support",
    "id": "tn-airbed-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
    "section": "Erode district disability scheme row 38",
    "checked": "2026-12-29",
    "summary": {
      "en": "Screen the person needing the air bed: confined to bed due to spinal cord injury, valid UDID and registered Tamil Nadu disability welfare board membership. ₹6,000 purchase support, not a monthly allowance. Official assessment required.",
      "ta": "காற்று மெத்தை தேவைப்படும் நபர் முதுகுத்தண்டு காயத்தால் படுக்கையில் இருக்க வேண்டும்; செல்லுபடியாகும் UDID மற்றும் தமிழ்நாடு மாற்றுத்திறனாளர் நல வாரிய பதிவு. ₹6,000 கொள்முதல் உதவி; மாதாந்திர உதவி அல்ல. அரசு உறுதி தேவை.",
      "hi": "एयर बेड की जरूरत वाला व्यक्ति रीढ़ की चोट के कारण बिस्तर पर निर्भर, वैध UDID और तमिलनाडु दिव्यांग कल्याण बोर्ड सदस्यता। ₹6,000 खरीद सहायता, मासिक भत्ता नहीं। आधिकारिक पुष्टि जरूरी।"
    }
  },
  {
    "scheme": "tn-bc-premier-institution",
    "id": "bc-premier-current-renewal-docs",
    "topics": [
      "documents",
      "apply",
      "eligibility"
    ],
    "url": "https://www.bcw.tn.gov.in/files/2026-2027-IIT-NIT-RenewalApplication.pdf",
    "section": "2026–27 renewal form, section E, pp4–5",
    "checked": "2026-12-29",
    "summary": {
      "en": "Renewal uses bank passbook first page, self-attested 2026–27 semester fee receipts and signed self-declared family income certificate; institution and student declarations, previous scholarship amount/date. Paid hostel receipts and certification if claiming hostel charges. Existing cycle dates still apply.",
      "ta": "புதுப்பிப்பு: வங்கி முதல் பக்கம், 2026–27 பருவ கட்டண ரசீது நகல், கையொப்ப குடும்ப வருமான உறுதிமொழி, நிறுவனம்/மாணவர் உறுதி, முந்தைய தொகை/தேதி. கட்டண விடுதி கோரினால் ரசீது/அதிகாரி உறுதி. நடப்பு காலவரம்பு மாறவில்லை.",
      "hi": "नवीनीकरण: पासबुक प्रथम पृष्ठ, 2026–27 सेमेस्टर शुल्क की स्वप्रमाणित रसीदें, हस्ताक्षरित पारिवारिक आय स्वघोषणा, संस्था/छात्र घोषणा, पिछली राशि/तारीख। छात्रावास दावा हो तो रसीद/प्रमाण। वर्तमान समय सीमा अपरिवर्तित।"
    }
  },
  {
    "scheme": "tn-bc-premier-institution",
    "id": "bc-premier-current-fresh-docs",
    "topics": [
      "documents",
      "apply",
      "eligibility"
    ],
    "url": "https://www.bcw.tn.gov.in/files/2026-2027-IIT-NIT-FreshApplication.pdf",
    "section": "2026–27 fresh form, sections A–E, p4",
    "checked": "2026-12-29",
    "summary": {
      "en": "Current fresh application: self-attested birth, community, nativity and income certificate after 1 April 2026; Aadhaar, entrance score, admission order, bonafide, institution ID, class XII marksheet, first page bank passbook/IFSC, fees for each semester and fee breakup if absent. Signed photo and official institution endorsement. No other scholarship/stipend/financial aid declaration.",
      "ta": "நடப்பு புதிய மனு: பிறப்பு, சாதி, பூர்வீகம், 1 ஏப்ரல் 2026க்கு பிந்தைய வருமானம்; ஆதார், நுழைவுத் தேர்வு, சேர்க்கை, Bonafide, ID, 12ஆம் வகுப்பு மதிப்பெண், வங்கி முதல் பக்கம்/IFSC, பருவ கட்டண ரசீதுகள், தேவையெனில் கட்டண பிரிப்பு. கையொப்ப படம், நிறுவனம் உறுதி, பிற உதவி இல்லை உறுதிமொழி.",
      "hi": "वर्तमान नया आवेदन: जन्म, समुदाय, मूल निवास, 1 अप्रैल 2026 के बाद आय, आधार, प्रवेश अंक/आदेश, बोनाफाइड, संस्था ID, 12वीं अंकपत्र, पासबुक प्रथम पृष्ठ/IFSC, सभी सेमेस्टर शुल्क और विवरण। हस्ताक्षरित फोटो, संस्था प्रमाण, अन्य सहायता न लेने की घोषणा।"
    }
  },
  {
    "scheme": "tn-bc-welfare-hostels",
    "id": "bc-hostel-official-form-index",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/21",
    "section": "Hostel Admission Form listing",
    "checked": "2026-12-29",
    "summary": {
      "en": "Official department lists its hostel admission form on this page. Direct PDF was unavailable at review; obtain the current form and exact enclosures from the warden or district BC welfare officer. No invented checklist.",
      "ta": "இத்தளத்தில் அரசு விடுதி சேர்க்கை படிவம் பட்டியலிட்டுள்ளது. ஆய்வில் PDF கிடைக்கவில்லை; தற்போதைய படிவம் மற்றும் உரிய ஆவணங்களை விடுதி காப்பாளர் அல்லது மாவட்ட BC அலுவலரிடம் பெறவும்.",
      "hi": "आधिकारिक विभाग इस पृष्ठ पर छात्रावास आवेदन सूचीबद्ध करता है। समीक्षा में PDF उपलब्ध नहीं; वर्तमान फॉर्म और सही संलग्नक वार्डन या जिला कार्यालय से लें।"
    }
  },
  {
    "scheme": "tn-uyegp",
    "id": "uyegp-online-photo-affidavit",
    "topics": [
      "documents"
    ],
    "url": "https://www.msmeonline.tn.gov.in/uyegp/pdf/guideline_tofill_application.pdf#page=4",
    "section": "Online filing guide p.4: affidavit and conditional training/registration details",
    "checked": "2026-12-29",
    "summary": {
      "en": "Online filing guide: applicant JPEG photo no more than 50 KB and family-income affidavit; confirm the current form and additional DIC enclosures.; If already registered at the Employment Exchange or trained, have those details ready; the official filing guide asks only if applicable.",
      "ta": "ஆன்லைன் படிவ வழிகாட்டி: 50 KB-க்கு மிகாத JPEG புகைப்படம், குடும்ப வருமான உறுதிமொழி; நடப்புப் படிவம் மற்றும் கூடுதல் DIC ஆவணம் உறுதி செய்யவும்.; வேலைவாய்ப்பு அலுவலகத்தில் பதிவு செய்திருந்தால் அல்லது பயிற்சி பெற்றிருந்தால் மட்டும் அந்த விவரங்களைத் தயாராக வைத்திருக்கவும்.",
      "hi": "ऑनलाइन गाइड: अधिकतम 50 KB JPEG फोटो और पारिवारिक आय शपथपत्र; वर्तमान फॉर्म व अतिरिक्त DIC संलग्नक की पुष्टि करें।; रोजगार कार्यालय पंजीकरण या प्रशिक्षण किया हो तो ही उसका विवरण तैयार रखें।"
    }
  },
  {
    "scheme": "tn-rural-girls-incentive",
    "id": "rural-girls-current-school",
    "topics": [
      "eligibility"
    ],
    "url": "https://ariyalur.nic.in/departments/bc-mbc-dnc-and-minorities-welfare/",
    "section": "Rural Girls’ Incentive Scheme",
    "checked": "2026-12-29",
    "summary": {
      "en": "MBC/DNC girls in classes III–VI of rural government or government-aided schools, parent income up to ₹1 lakh since 2021–22. Preference for widows/destitute women’s daughters, not a mandatory exclusion. Apply via school headmaster.",
      "ta": "கிராம அரசு/உதவிபெறும் பள்ளி 3–6 வகுப்பு MBC/DNC மாணவிகள், 2021–22 முதல் பெற்றோர் வருமானம் ₹1 லட்சம் வரை. விதவை/ஆதரவற்றவர் மகளுக்கு முன்னுரிமை மட்டுமே. தலைமை ஆசிரியர் வழி விண்ணப்பம்.",
      "hi": "ग्रामीण सरकारी/सहायता प्राप्त स्कूल में कक्षा 3–6 की MBC/DNC छात्रा, 2021–22 से अभिभावक आय ₹1 लाख तक। विधवा/निराश्रित की बेटी को प्राथमिकता, अनिवार्य शर्त नहीं। प्रधानाध्यापक से आवेदन।"
    }
  },
  {
    "scheme": "tn-bc-postmatric",
    "id": "bc-post-course-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/8",
    "section": "Post-matric college scholarship and table",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC ITI, polytechnic diploma, postgraduate, professional or PhD study; parent income at most ₹2.5 lakh. Government/aided or government-quota self-financing: college confirms exact other-course/non-first-graduate classification versus separate free education.",
      "ta": "BC/MBC/DNC ITI, பாலிடெக்னிக் டிப்ளமோ, முதுநிலை, தொழில்முறை அல்லது PhD; பெற்றோர் வருமானம் ₹2.5 லட்சம் வரை. அரசு/உதவி அல்லது சுயநிதி அரசு ஒதுக்கீடு: தனி இலவசக் கல்வியிலிருந்து மற்ற படிப்பு/முதல் பட்டதாரி அல்லாத பிரிவை கல்லூரி உறுதி.",
      "hi": "BC/MBC/DNC ITI, पॉलिटेक्निक डिप्लोमा, स्नातकोत्तर, व्यावसायिक या PhD; अभिभावक आय ₹2.5 लाख तक। सरकारी/सहायता प्राप्त या स्ववित्तपोषित सरकारी कोटा; कॉलेज अन्य पाठ्यक्रम/गैर-प्रथम स्नातक मार्ग बनाम निःशुल्क शिक्षा जाँचे।"
    }
  },
  {
    "scheme": "tn-needs",
    "id": "needs-current-screen",
    "topics": [
      "eligibility"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "DIC NEEDS row (current district criteria)",
    "checked": "2026-12-29",
    "summary": {
      "en": "First-generation new manufacturing/service enterprise, age 21–45 general and 21–55 special, Class 12/vocational/ITI/diploma qualification, ₹10 lakh–₹5 crore project. Older state PDF has differing age and project rules; confirm governing order and 3-year residency with DIC.",
      "ta": "முதல் தலைமுறை புதிய உற்பத்தி/சேவைத் தொழில், பொது வயது 21–45, சிறப்பு 21–55; 12 ஆம் வகுப்பு/தொழிற்பயிற்சி/ITI/டிப்ளமோ; திட்டம் ₹10 லட்சம்–₹5 கோடி. பழைய PDF வேறுபாடு; நடப்பு ஆணை, மூன்று ஆண்டு வசிப்பை DIC உறுதி.",
      "hi": "पहली पीढ़ी का नया विनिर्माण/सेवा उद्यम, सामान्य आयु 21–45, विशेष 21–55, 12वीं/व्यावसायिक/ITI/डिप्लोमा, ₹10 लाख–₹5 करोड़। पुराना राज्य PDF अलग है; लागू आदेश और तीन वर्ष निवास DIC जाँचे।"
    }
  },
  {
    "scheme": "tn-aabcs",
    "id": "aabcs-trade-route",
    "topics": [
      "eligibility"
    ],
    "url": "https://chengalpattu.nic.in/annal-ambedkar-business-champions-scheme/",
    "section": "AABCS ownership, expansion and trading rules",
    "checked": "2026-12-29",
    "summary": {
      "en": "Wholly SC/ST-owned new or expanding enterprise; manufacturing, services and trading above current UYEGP limit; new applicants up to 55. Expansion age treatment and subsidy ceiling differ between district sources; DIC must verify.",
      "ta": "முழுமையாக SC/ST உரிமை கொண்ட புதிய/விரிவாக்க நிறுவனம்; உற்பத்தி, சேவை, நடப்பு UYEGP வரம்புக்கு மேல் வணிகம்; புதியவர் 55 வரை. விரிவாக்க வயது மற்றும் மானிய உச்சம் மாவட்ட ஆதாரத்தில் வேறு; DIC உறுதி.",
      "hi": "पूर्ण SC/ST स्वामित्व वाला नया या विस्तार उद्यम; विनिर्माण, सेवा और वर्तमान UYEGP सीमा से अधिक व्यापार; नए आवेदक 55 तक। विस्तार आयु और सब्सिडी सीमा जिला स्रोतों में अलग; DIC जाँचे।"
    }
  },
  {
    "scheme": "tn-kalaignar-kaivinai",
    "id": "kkt-trades-exclusions",
    "topics": [
      "eligibility"
    ],
    "url": "https://cdn.s3waas.gov.in/s39778d5d219c5080b9a6a17bef029331c/uploads/2025/01/2025012184.pdf#page=6",
    "section": "District Industries Centre scheme 2024–25; 25 trades and exclusion rules",
    "checked": "2026-12-29",
    "summary": {
      "en": "KKT supports new/expanding artisans in 25 listed trades; one person per family and no prior subsidy above ₹1.5 lakh under NEEDS, AABCS, UYEGP or CM-ARISE. Official Erode current guidance adds five years experience, age 35+, project up to ₹3 lakh. DIC verifies.",
      "ta": "25 பட்டியலிட்ட கைவினைகளில் புதிய/விரிவாக்க தொழில்; குடும்பத்திற்கு ஒருவர், NEEDS/AABCS/UYEGP/CM-ARISE ₹1.5 லட்சத்திற்கு மேல் முந்தைய மானியம் இல்லை. நடப்பு ஈரோடு வழிகாட்டியில் ஐந்து ஆண்டு அனுபவம், 35+ வயது, ₹3 லட்சம் வரை திட்டம்; DIC உறுதி.",
      "hi": "25 सूचीबद्ध शिल्प में नया/विस्तार उद्यम; परिवार में एक, NEEDS/AABCS/UYEGP/CM-ARISE में ₹1.5 लाख से अधिक पूर्व सब्सिडी नहीं। वर्तमान ईरोड मार्गदर्शन पाँच वर्ष अनुभव, 35+ आयु, ₹3 लाख तक परियोजना; DIC जाँचे।"
    }
  },
  {
    "scheme": "tn-kalaignar-kaivinai",
    "id": "kkt-dic-form-documents",
    "topics": [
      "documents"
    ],
    "url": "https://cdn.s3waas.gov.in/s39778d5d219c5080b9a6a17bef029331c/uploads/2025/01/2025012184.pdf#page=6",
    "section": "DIC scheme booklet p.6 documents required",
    "checked": "2026-12-29",
    "summary": {
      "en": "Applicant passport-size photograph.; Aadhaar, PAN and ration card (official application only).; Project report and quotation in applicant name with GST number.; Bank passbook.; Welfare Board registration card only if already a member.",
      "ta": "விண்ணப்பதாரரின் பாஸ்போர்ட் அளவு புகைப்படம்.; ஆதார், PAN மற்றும் குடும்ப அட்டை (அரசு விண்ணப்பத்தில் மட்டும்).; திட்ட அறிக்கை, விண்ணப்பதாரர் பெயரில் GST எண் உள்ள விலைப்புள்ளி.; வங்கி கணக்குப் புத்தகம்.; நல வாரியத்தில் உறுப்பினராக இருந்தால் மட்டும் பதிவு அட்டை.",
      "hi": "आवेदक का पासपोर्ट आकार फोटो।; आधार, PAN और राशन कार्ड (केवल सरकारी आवेदन में)।; परियोजना रिपोर्ट और आवेदक के नाम GST संख्या वाला कोटेशन।; बैंक पासबुक।; कल्याण बोर्ड पंजीकरण कार्ड केवल पहले से सदस्य होने पर।"
    }
  },
  {
    "scheme": "tn-fisher-savings",
    "id": "marine-fisher-savings-criteria",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.fisheries.tn.gov.in/includes/assets/pdf/Start-A-Business/Welfare_Schemes.pdf#page=2",
    "section": "Fisheries welfare schemes pp.2–3: national marine fishermen savings",
    "checked": "2026-12-29",
    "summary": {
      "en": "Full-time active marine fisher age 18–60, BPL, functional cooperative/federation or registered body. Booklet describes ₹1,500 savings over nine months and ₹3,000 government contribution; current cycle and any amended exclusions must be verified.",
      "ta": "முழுநேர கடல் மீனவர் வயது 18–60, BPL, செயல்படும் கூட்டுறவு/கூட்டமைப்பு அல்லது பதிவு அமைப்பு. கையேட்டில் 9 மாதம் ₹1,500 சேமிப்பு, ₹3,000 அரசு பங்கு; நடப்பு சுழற்சி/திருத்திய விலக்குகள் உறுதி செய்யவும்.",
      "hi": "पूर्णकालिक समुद्री मछुआरा 18–60, BPL, सक्रिय सहकारी/संघ या पंजीकृत संस्था। पुस्तिका में नौ माह ₹1,500 बचत व ₹3,000 सरकारी योगदान; वर्तमान चक्र व संशोधित अपात्रता जाँचें।"
    }
  },
  {
    "scheme": "tn-fisherwomen-savings",
    "id": "marine-fisherwomen-savings-criteria",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.fisheries.tn.gov.in/includes/assets/pdf/Start-A-Business/Welfare_Schemes.pdf#page=3",
    "section": "Fisheries welfare schemes pp.3–4: state marine fisherwomen savings",
    "checked": "2026-12-29",
    "summary": {
      "en": "Full-time active marine fisherwoman age 18–60, BPL, functional registered fisher body membership. Booklet describes ₹1,500 savings in nine months and ₹3,000 state contribution; confirm latest prescribed cycle and payout.",
      "ta": "முழுநேர கடல் மீனவப் பெண் 18–60, BPL, செயல்படும் பதிவு அமைப்பு உறுப்பினர். கையேட்டில் 9 மாதம் ₹1,500 சேமிப்பு, ₹3,000 மாநில பங்கு; நடப்பு சுழற்சி/தொகை உறுதி.",
      "hi": "पूर्णकालिक समुद्री मछुआरिन 18–60, BPL, सक्रिय पंजीकृत संस्था सदस्य। पुस्तिका में नौ माह ₹1,500 बचत व ₹3,000 राज्य योगदान; वर्तमान चक्र/राशि जाँचें।"
    }
  },
  {
    "scheme": "tn-fishing-ban-relief",
    "id": "marine-ban-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.fisheries.tn.gov.in/includes/assets/pdf/Start-A-Business/Welfare_Schemes.pdf#page=4",
    "section": "Fisheries welfare schemes pp.4–5: fishing ban conditions",
    "checked": "2026-12-29",
    "summary": {
      "en": "Eligible marine fisherman family beneficiary must be full-time active fisher age 18–60, BPL and registered functional fisher body member. Published seasonal east Apr15–Jun14, west Jun1–Jul31; use current district rate/date rather than outdated booklet amount.",
      "ta": "தகுதி கடல் மீனவர் குடும்ப பயனாளர் முழுநேர மீனவர், வயது 18–60, BPL, செயல்படும் பதிவு அமைப்பு உறுப்பினர். கிழக்கு ஏப்15–ஜூன்14, மேற்கு ஜூன்1–ஜூலை31; பழைய தொகைக்கு பதில் நடப்பு மாவட்ட விவரம் உறுதி.",
      "hi": "पात्र समुद्री मछुआरा परिवार लाभार्थी पूर्णकालिक, आयु 18–60, BPL, सक्रिय पंजीकृत सदस्य। पूर्व तट 15 अप्रैल–14 जून, पश्चिम 1 जून–31 जुलाई; पुरानी राशि के बजाय वर्तमान जिला तिथि/राशि जाँचें।"
    }
  },
  {
    "scheme": "tn-fishing-lean-relief",
    "id": "marine-lean-eligibility",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.fisheries.tn.gov.in/includes/assets/pdf/Start-A-Business/Welfare_Schemes.pdf#page=5",
    "section": "Fisheries welfare schemes p.5: lean period conditions",
    "checked": "2026-12-29",
    "summary": {
      "en": "Full-time active marine fisher family beneficiary age 18–60, BPL and registered fisher body. Booklet lists lean season Thiruvallur–Ramanathapuram Oct–Dec, Thoothukudi/Tirunelveli Apr–Jun, Kanniyakumari Jan–Mar; confirm current district payment and timing.",
      "ta": "முழுநேர கடல் மீனவர் குடும்ப பயனாளர் வயது 18–60, BPL மற்றும் பதிவு அமைப்பு. கையேட்டில் திருவள்ளூர்–இராமநாதபுரம் அக்–டிச, தூத்துக்குடி/திருநெல்வேலி ஏப்–ஜூன், கன்னியாகுமரி ஜன–மார்; நடப்பு மாவட்ட தொகை/காலம் உறுதி.",
      "hi": "पूर्णकालिक समुद्री मछुआरा परिवार लाभार्थी 18–60, BPL, पंजीकृत मत्स्य संस्था। पुस्तिका में तिरुवल्लूर–रामनाथपुरम अक्टूबर–दिसंबर, तूतीकोरिन/तिरुनेलवेली अप्रैल–जून, कन्याकुमारी जनवरी–मार्च; वर्तमान समय/भुगतान जाँचें।"
    }
  },
  {
    "scheme": "national-apprenticeship-naps2",
    "id": "naps2-stipend-registration-age",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.msde.gov.in/offerings/schemes-and-services/details/national-apprenticeship-promotion-scheme-naps-YjM4ATMtQWa?persona=Business-owner",
    "section": "MSDE NAPS-2 eligibility and funding support",
    "checked": "2026-12-29",
    "summary": {
      "en": "Government partial stipend support has upper age 35 at registration, minimum 14 (18 for hazardous designated trades). Government departments and central/state PSUs, including public-sector banks, do not receive this support; check employer participation and contract. No general apprenticeship exclusion solely from the stipend rules.",
      "ta": "மத்திய அரசின் பகுதி ஊக்கத்தொகைக்கு பதிவில் அதிகபட்சம் 35; குறைந்தது 14 (ஆபத்தான அறிவிக்கப்பட்ட தொழிலுக்கு 18). அரசு துறை, பொதுத்துறை நிறுவனம், பொதுத்துறை வங்கிக்கு ஆதரவு இல்லை; பங்கேற்பு/ஒப்பந்தம் உறுதி. ஊக்கத்தொகை விதி மட்டும் அனைத்து பயிற்சிக்கும் விலக்கு அல்ல.",
      "hi": "सरकारी आंशिक स्टाइपेंड हेतु पंजीकरण पर अधिकतम 35, न्यूनतम 14 (खतरनाक निर्धारित व्यवसाय में 18)। सरकारी विभाग, केंद्रीय/राज्य PSU व सार्वजनिक बैंक हेतु समर्थन नहीं; भागीदारी/अनुबंध जाँचें। केवल स्टाइपेंड नियम से सामान्य अप्रेंटिसशिप अपात्र नहीं होती।"
    }
  },
  {
    "scheme": "tn-bc-sewing-machine",
    "id": "bc-sew-faq-exclusions",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.bcw.tn.gov.in/sub_page/64",
    "section": "FAQ 1: BC motorized sewing machine",
    "checked": "2026-12-29",
    "summary": {
      "en": "BC/MBC/DNC, knowledge of tailoring, 20–45, annual family income ≤₹1 lakh (scheme page says parental income). Widow/destitute widow priority, not female-only. Other welfare benefit exclusion and 7-year interval for repeat recipients; district confirms exact applicable rule.",
      "ta": "BC/MBC/DNC, தையல் அறிவு, 20–45, குடும்ப வருமானம் ₹1 லட்சம் வரை (திட்டப் பக்கத்தில் பெற்றோர் வருமானம்). விதவை/ஆதரவற்ற விதவைக்கு முன்னுரிமை, பெண் மட்டும் அல்ல. பிற நல உதவி விலக்கு, மீண்டும் பெற ஏழு ஆண்டு இடைவெளி; மாவட்ட உறுதி.",
      "hi": "BC/MBC/DNC, सिलाई ज्ञान, 20–45, परिवार आय ₹1 लाख तक (योजना पृष्ठ अभिभावक आय कहता है)। विधवा/निराश्रित विधवा प्राथमिकता, केवल महिला नहीं। अन्य लाभ अपात्रता और दोबारा लाभ में सात वर्ष अंतर; जिला पुष्टि।"
    }
  },
  {
    "scheme": "pm-matru-vandana",
    "id": "pmmvy-current-state-scope",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.wcd.gov.in/offerings/pradhan-mantri-matru-vandana-yojana",
    "section": "Current FAQ Q23–24 and Q43–44",
    "checked": "2026-12-29",
    "summary": {
      "en": "35 states/UTs except Telangana implement PMMVY; Odisha is now co-branded, older sources differ. Age at childbirth 18 years 7 months to 55, apply within 270 days of birth; second-child benefit requires pregnancy registration and a girl already born. Never infer fetal sex.",
      "ta": "தெலங்கானா தவிர 35 மாநிலம்/யூனியன் பிரதேசம்; ஒடிசா இணைத் திட்டம், பழைய ஆதாரம் வேறு. குழந்தை பிறக்கும்போது 18 ஆண்டு 7 மாதம் முதல் 55; பிறந்து 270 நாளுக்குள் மனு. இரண்டாம் குழந்தைக்கு கர்ப்பப் பதிவு, பெண் குழந்தை பிறந்திருக்க வேண்டும். கருவில் பாலினம் ஊகிக்க வேண்டாம்.",
      "hi": "तेलंगाना के अलावा 35 राज्य/UT; ओडिशा सह-ब्रांडेड, पुराने स्रोत अलग। प्रसव के समय 18 वर्ष 7 माह से 55, जन्म से 270 दिन में आवेदन; दूसरी संतान हेतु गर्भ पंजीकरण और जन्मी बेटी। भ्रूण लिंग अनुमान नहीं।"
    }
  },
  {
    "scheme": "tn-janani-suraksha",
    "id": "jsy-hps-facility-rules",
    "topics": [
      "eligibility"
    ],
    "url": "https://nhm.gov.in/images/pdf/programmes/jsy/imp-govt-orders/JSY_removal_of_conditionalities_13.5.13.pdf#page=2",
    "section": "2013 official removal of age/parity conditions, HPS facility and past home-delivery cash",
    "checked": "2026-12-29",
    "summary": {
      "en": "The 2013 national order removes age and parity restrictions: HPS institutional cash assistance is for BPL/SC/ST women in government or accredited private facilities; past home-delivery relief is BPL regardless of age/parity. Tamil Nadu govt-facility guideline is broader in wording; confirm the administering facility. Do not delay care.",
      "ta": "2013 தேசிய ஆணை வயது மற்றும் குழந்தை எண்ணிக்கை தடைகளை நீக்கியது: HPSல் அரசு/அங்கீகார தனியார் பிரசவத்திற்கு BPL/SC/ST, ஏற்கனவே வீட்டுப் பிரசவ நிதி BPLக்கு வயது/எண்ணிக்கை தடையின்றி. தமிழ்நாடு அரசு மருத்துவமனை வழிகாட்டியின் சொற்கள் பரந்தவை; மருத்துவமனை உறுதி. சிகிச்சை தாமதிக்க வேண்டாம்.",
      "hi": "2013 राष्ट्रीय आदेश ने उम्र और संतान संख्या रोक हटाई: HPS सरकारी/मान्यता प्राप्त निजी प्रसव हेतु BPL/SC/ST, पहले हुए घर प्रसव राहत BPL हेतु बिना आयु या संतान संख्या रोक। TN सरकारी केंद्र मार्गदर्शन भाषा में व्यापक; केंद्र से पुष्टि करें। उपचार में देर नहीं।"
    }
  },
  {
    "scheme": "tn-jssk",
    "id": "jssk-current-infant-public",
    "topics": [
      "eligibility"
    ],
    "url": "https://nhm.gov.in/nhm/nrhm/index1.php?lang=1&level=3&lid=308&sublinkid=842",
    "section": "National NHM JSSK public entitlement and 2014 expansion",
    "checked": "2026-12-29",
    "summary": {
      "en": "Public facility no-cost delivery, including caesarean; antenatal/postnatal complications and sick infant care through one year. No income category stated. Public facility and referral transport verify services. Never delay urgent care for scheme checks.",
      "ta": "அரசு மருத்துவமனையில் இலவசப் பிரசவம், சிசேரியன் உட்பட; கர்ப்பம்/பிரசவத்திற்குப் பின் சிக்கல், ஒரு வயது வரை நோயுற்ற சிசு சிகிச்சை. வருமான நிபந்தனை குறிப்பிடவில்லை. அரசு மருத்துவமனை/பரிந்துரை போக்குவரத்து சேவைகள் உறுதி; அவசர சிகிச்சை தாமதிக்க வேண்டாம்.",
      "hi": "सार्वजनिक केंद्र निःशुल्क प्रसव, सिजेरियन सहित; गर्भ/प्रसवोत्तर जटिलता और एक वर्ष तक बीमार शिशु देखभाल। आय वर्ग नियम नहीं। केंद्र व रेफरल परिवहन सेवाएँ जाँचें; तत्काल उपचार में देर नहीं।"
    }
  },
  {
    "scheme": "tn-annan-seer",
    "id": "annan-precise-tax-and-assets",
    "topics": [
      "eligibility",
      "income"
    ],
    "url": "https://tirupathur.nic.in/scheme/annan-seer-scheme/",
    "section": "Beneficiary, 1 December 2026, district page updated 4 December",
    "checked": "2026-12-30",
    "summary": {
      "en": "Bride family income ceiling ₹2.5 lakh. Income-tax return or professional-tax exclusions in the district page apply to families above ₹2.5 lakh, not every taxpayer. Personal four-wheeler, >5 wet or >10 dry acres, >3,600 yearly household electricity units, government employee/pensioner, elected representative except village panchayat council members, GST-paying business >₹50 lakh annual turnover and prior marriage assistance are exclusions.",
      "ta": "மணமகள் குடும்ப ஆண்டு வருமானம் ₹2.5 லட்சம் வரை. மாவட்டப் பக்கத்தின் வருமான வரி/தொழில் வரி விலக்கு ₹2.5 லட்சம் மேல் குடும்பங்களுக்கே; எல்லா வரி செலுத்துபவருக்கும் அல்ல. சொந்த நான்கு சக்கர வாகனம், 5 நன்செய்/10 புன்செய் ஏக்கருக்கு மேல், ஆண்டு 3,600 யூனிட் மேல், அரசு பணியாளர்/ஓய்வூதியர், ஊராட்சி மன்ற உறுப்பினர் தவிர பிரதிநிதி, ₹50 லட்சம் மேல் GST தொழில், முந்தைய திருமண உதவி விலக்குகள்.",
      "hi": "वधू परिवार की आय सीमा ₹2.5 लाख। जिला पृष्ठ में आयकर रिटर्न/पेशेवर कर रोक ₹2.5 लाख से अधिक आय वाले परिवार पर है, हर करदाता पर नहीं। निजी चारपहिया, >5 सिंचित या >10 शुष्क एकड़, >3,600 वार्षिक बिजली यूनिट, सरकारी कर्मचारी/पेंशनर, ग्राम पंचायत सदस्य को छोड़ निर्वाचित प्रतिनिधि, ₹50 लाख से अधिक GST कारोबार और पूर्व विवाह सहायता अपात्रता हैं।"
    }
  },
  {
    "scheme": "vetri-magalir-goats",
    "id": "vetri-goat-thoothukudi-window",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://thoothukudi.nic.in/notice/vetri-magalir-goat-rearing-scheme/",
    "section": "District notice 27 Nov–31 Dec 2026, current-year blocks",
    "checked": "2026-12-30",
    "summary": {
      "en": "Thoothukudi district webpage lists 31 December 2026 for current-year Kovilpatti, Ottapidaram, Kayathar, Vilathikulam and Pudur block allocations, but the linked collector PDF says 17 December 2026. Ask the department which date governs. Do not assume intake open or a statewide date.",
      "ta": "தூத்துக்குடி இணையப்பக்கம் கோவில்பட்டி, ஓட்டப்பிடாரம், கயத்தாறு, விளாத்திகுளம், புதூர் வட்டாரங்களுக்கு 31 டிசம்பர் 2026 எனக் காட்டுகிறது; இணைக்கப்பட்ட ஆட்சியர் PDF 17 டிசம்பர் என்கிறது. எந்த தேதி பொருந்தும் என துறையில் கேட்கவும்; விண்ணப்பம் திறந்திருப்பதாக அல்லது மாநிலத் தேதி என கருத வேண்டாம்.",
      "hi": "तूतीकोरिन जिला पृष्ठ कोविलपट्टी, ओट्टापिडारम, कायथार, विलाथिकुलम और पुदूर के लिए 31 दिसंबर 2026 दिखाता है, पर जुड़ा कलेक्टर PDF 17 दिसंबर कहता है। विभाग से सही तिथि पूछें; खुला आवेदन या पूरे राज्य की तिथि न मानें।"
    }
  },
  {
    "scheme": "vetri-magalir-goats",
    "id": "vetri-goat-district-eligibility-precise",
    "topics": [
      "eligibility",
      "income",
      "apply"
    ],
    "url": "https://cdn.s3waas.gov.in/s3019d385eb67632a7e958e23f24bd07d7/uploads/2026/11/17957732185343.pdf",
    "section": "Thoothukudi Collector press release, page 1",
    "checked": "2026-12-30",
    "summary": {
      "en": "District press release specifies ages 18–60, destitute widow/deserted woman/transgender/woman with disability or qualifying disabled family member. Excludes landholding family, income over ₹2.5 lakh, existing livestock, prior livestock grant, and over 100 poultry. Department portal residential exceptions and exact boundary need confirmation. Linked PDF gives 17 December; district webpage gives 31 December.",
      "ta": "மாவட்ட அறிவிப்பு வயது 18–60, ஆதரவற்ற விதவை/கைவிடப்பட்ட பெண்/திருநர்/மாற்றுத்திறன் பெண் அல்லது தகுதியான மாற்றுத்திறன் குடும்ப உறுப்பினர். நிலம், ₹2.5 லட்சம் மேல் வருமானம், கால்நடை, முந்தைய கால்நடை உதவி, 100க்கு மேல் கோழி விலக்கு. தளத்தில் குடியிருப்பு விதிவிலக்கு மற்றும் சரியான எண்ணிக்கை எல்லை உறுதி. PDF 17 டிசம்பர்; பக்கம் 31 டிசம்பர்.",
      "hi": "जिला विज्ञप्ति आयु 18–60, निराश्रित विधवा/परित्यक्ता/ट्रांसजेंडर/दिव्यांग महिला या पात्र दिव्यांग परिवार सदस्य। भूमि, ₹2.5 लाख से अधिक आय, मौजूदा पशुधन, पूर्व पशुधन लाभ, 100 से अधिक मुर्गियाँ अपात्र। आवास अपवाद और सटीक सीमा की पुष्टि। PDF 17 दिसंबर, पृष्ठ 31 दिसंबर।"
    }
  },
  {
    "scheme": "tn-free-milch-cow",
    "id": "milch-cow-kallakurichi-current-criteria",
    "topics": [
      "eligibility",
      "income",
      "apply"
    ],
    "url": "https://cdn.s3waas.gov.in/s3c7e1249ffc03eb9ded908c236bd1996d/uploads/2026/11/17956895274203.pdf",
    "section": "Kallakurichi district cow programme notification pages 1–2",
    "checked": "2026-12-30",
    "summary": {
      "en": "District notification for 2026–27 lists ages 18–60, eligible permanent resident selected village, land up to 2.5 acres, family income up to ₹2.5 lakh, fewer than 100 poultry and no existing specified livestock/milch cow, no previous listed livelihood benefit or excluded government/local body employment, monitoring/care undertaking. Confirm conflicting portal category wording and district availability.",
      "ta": "2026–27 மாவட்ட அறிவிப்பு வயது 18–60, தேர்ந்தெடுத்த கிராம நிரந்தர குடியிருப்பு, 2.5 ஏக்கர் வரை நிலம், ₹2.5 லட்சம் வரை குடும்ப வருமானம், 100க்கு குறைவான கோழி, குறிப்பிட்ட கால்நடை/கறவை மாடு இல்லை, முந்தைய பட்டியலிட்ட உதவி அல்லது விலக்கு அரசு/உள்ளாட்சி பணி இல்லை, பராமரிப்பு உறுதிமொழி. தளப் பிரிவு வேறுபாடு மற்றும் மாவட்ட வாய்ப்பை உறுதி.",
      "hi": "2026–27 जिला सूचना आयु 18–60, चयनित गांव स्थायी निवास, 2.5 एकड़ तक भूमि, ₹2.5 लाख तक परिवार आय, 100 से कम मुर्गियाँ और निर्दिष्ट मौजूदा पशुधन/दुधारू गाय नहीं, पूर्व सूचीबद्ध लाभ या अपवर्जित सरकारी/स्थानीय नौकरी नहीं, देखभाल वचन। पोर्टल श्रेणी व जिला उपलब्धता की पुष्टि।"
    }
  },
  {
    "scheme": "tn-uwwb-accident",
    "id": "uwwb-accident-route-distinction",
    "topics": [
      "eligibility",
      "documents"
    ],
    "url": "https://tnuwwb.tn.gov.in/claims/login",
    "section": "Sections 10–11, current claim instructions",
    "checked": "2026-12-30",
    "summary": {
      "en": "Ordinary registered board accident disability must arise out of or during employment. Form B1 construction worksite death/disability covers registered and unregistered construction workers. The ESI/PF establishment exclusion explicitly refers to the deceased in the construction worksite route. Disability requires medical certificate/discharge; death requires death records, nominee or legal heir. Confirm authorized applicant for living disability directly with board.",
      "ta": "பதிவு பெற்ற வாரிய விபத்து ஊனம் பணியின் காரணமாக அல்லது பணியின்போது. B1 கட்டுமான பணியிட மரணம்/ஊனம் பதிவு பெற்ற மற்றும் பெறாத கட்டுமான தொழிலாளர்களுக்கு. ESI/PF விலக்கு கட்டுமானப் பணியிடத்தில் இறந்தவருக்கு குறிப்பிடப்பட்டுள்ளது. ஊனம் மருத்துவ சான்று/டிஸ்சார்ஜ்; மரணம் இறப்பு ஆவணம், நியமனதாரர்/வாரிசு. உயிருடன் உள்ள ஊனமுற்றவரின் விண்ணப்பதாரர் வாரியத்தில் உறுதி.",
      "hi": "सामान्य पंजीकृत बोर्ड दुर्घटना दिव्यांगता काम से या काम के दौरान हो। B1 निर्माण कार्यस्थल मृत्यु/दिव्यांगता पंजीकृत और अपंजीकृत निर्माण श्रमिक दोनों। ESI/PF रोक स्पष्ट रूप से निर्माण कार्यस्थल मृतक के लिए है। दिव्यांगता हेतु चिकित्सा प्रमाण/डिस्चार्ज; मृत्यु हेतु मृत्यु अभिलेख, नामित/वारिस। जीवित दिव्यांगता के अधिकृत आवेदक की बोर्ड पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-maniammaiyar-widow-daughter",
    "id": "mani-income-source-difference",
    "topics": [
      "income",
      "eligibility"
    ],
    "url": "https://vellore.nic.in/district-social-welfare/",
    "section": "EVR Maniyammaiyar marriage assistance older district guidance",
    "checked": "2026-12-30",
    "summary": {
      "en": "Older Vellore district guidance gives ₹72,000 family annual income; newer Tirupathur page dated 3 Dec 2026 gives ₹1.2 lakh. Ask local DSWO to confirm current applicable rule and widow pension document exception. Do not assume automatic eligibility between the two limits.",
      "ta": "பழைய வேலூர் மாவட்ட வழிகாட்டலில் குடும்ப ஆண்டு வருமானம் ₹72,000; 3 டிசம்பர் 2026 திருப்பத்தூர் பக்கத்தில் ₹1.2 லட்சம். உள்ளூர் சமூக நலத்துறை அலுவலரிடம் நடப்பு விதி, விதவை ஓய்வூதிய ஆவண விதிவிலக்கை உறுதி செய்யவும். இரண்டு வரம்புகளுக்கு இடையில் தானாக தகுதி என கருத வேண்டாம்.",
      "hi": "पुरानी वेल्लोर जिला सूचना परिवार आय ₹72,000, नया 3 दिसंबर 2026 तिरुपथुर पृष्ठ ₹1.2 लाख। स्थानीय DSWO से वर्तमान नियम व विधवा पेंशन दस्तावेज अपवाद जाँचें। दोनों सीमाओं के बीच स्वतः पात्रता नहीं मानें।"
    }
  },
  {
    "scheme": "tn-therasa-orphan-marriage",
    "id": "teresa-prewedding-window-difference",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://tiruvannamalai.nic.in/social-welfare/",
    "section": "Orphan girl marriage assistance district process",
    "checked": "2026-12-30",
    "summary": {
      "en": "Tiruvannamalai describes application 40 days or one day in advance of marriage; Tirupathur current 3 Dec notice says 40 days before. Confirm late-before-marriage application with the local DSWO; no post-marriage promise.",
      "ta": "திருவண்ணாமலை திருமணத்திற்கு 40 நாட்கள் அல்லது ஒரு நாள் முன் விண்ணப்பம் என்கிறது; 3 டிசம்பர் திருப்பத்தூர் அறிவிப்பு 40 நாட்கள் முன் என்கிறது. திருமணத்திற்கு முன் தாமத விண்ணப்பம் உள்ளூர் சமூக நல அலுவலரிடம் உறுதி; திருமணத்திற்கு பின் உதவி உறுதி இல்லை.",
      "hi": "तिरुवन्नामलाई विवाह से 40 दिन या एक दिन पूर्व आवेदन बताता है; 3 दिसंबर तिरुपथुर सूचना 40 दिन पूर्व। विवाह पूर्व विलंब आवेदन स्थानीय DSWO से जाँचें; विवाह पश्चात लाभ का वादा नहीं।"
    }
  },
  {
    "scheme": "tn-ignwps",
    "id": "tn-ignwps-district-checklist-2026-review",
    "topics": [
      "documents"
    ],
    "url": "https://chennai.nic.in/oap-eligibility/",
    "section": "Chennai District pension service table, IGNWPS row; last updated 2 Oct 2021",
    "checked": "2026-12-30",
    "summary": {
      "en": "Photograph; Smart family or ration card; Aadhaar and voter ID (official office only); Bank passbook; BPL number from designated local authority; Husband’s death certificate; Widow certificate; Published Chennai list; confirm current district upload requirements.",
      "ta": "புகைப்படம்; ஸ்மார்ட் குடும்ப அட்டை அல்லது ரேஷன் அட்டை; ஆதார் மற்றும் வாக்காளர் அட்டை (அரசு அலுவலகத்தில் மட்டும்); வங்கி கணக்கு புத்தகம்; உள்ளூர் அதிகாரியிடம் BPL எண்; கணவர் இறப்புச் சான்று; விதவைச் சான்று; சென்னை வெளியிட்ட பட்டியல்; தற்போதைய மாவட்ட பதிவேற்றம் உறுதி.",
      "hi": "फोटो; स्मार्ट परिवार या राशन कार्ड; आधार और मतदाता पहचान (केवल सरकारी कार्यालय); बैंक पासबुक; स्थानीय अधिकारी से BPL नंबर; पति का मृत्यु प्रमाणपत्र; विधवा प्रमाणपत्र; चेन्नई प्रकाशित सूची; वर्तमान जिला अपलोड की पुष्टि करें।"
    }
  },
  {
    "scheme": "tn-igndaps",
    "id": "tn-igndaps-district-checklist-2026-review",
    "topics": [
      "documents"
    ],
    "url": "https://chennai.nic.in/oap-eligibility/",
    "section": "Chennai District pension service table, IGNDPS row; last updated 2 Oct 2021",
    "checked": "2026-12-30",
    "summary": {
      "en": "Photograph; Smart family or ration card; Aadhaar and voter ID (official office only); BPL number; Bank passbook; UDID or disability passbook; district lists both, confirm which current proof accepted; Published Chennai list; do not infer eligibility from old age/income wording.",
      "ta": "புகைப்படம்; ஸ்மார்ட் குடும்ப அட்டை அல்லது ரேஷன் அட்டை; ஆதார் மற்றும் வாக்காளர் அட்டை (அரசு அலுவலகத்தில் மட்டும்); BPL எண்; வங்கி கணக்கு புத்தகம்; UDID அல்லது மாற்றுத்திறன் புத்தகம்; தற்போது ஏற்கும் சான்றை உறுதி; சென்னை வெளியிட்ட பட்டியல்; பழைய வயது/வருமான விதியால் தகுதி ஊகிக்க வேண்டாம்.",
      "hi": "फोटो; स्मार्ट परिवार या राशन कार्ड; आधार और मतदाता पहचान (केवल सरकारी कार्यालय); BPL नंबर; बैंक पासबुक; UDID या दिव्यांगता पासबुक; वर्तमान स्वीकृत प्रमाण जाँचें; चेन्नई प्रकाशित सूची; पुराने आयु/आय नियम से पात्रता न मानें।"
    }
  },
  {
    "scheme": "tn-uzhavar-old-age-pension",
    "id": "tn-uzhavar-old-age-pension-district-checklist-2026-review",
    "topics": [
      "documents"
    ],
    "url": "https://tiruvarur.nic.in/revenue-department/",
    "section": "Revenue pension table CMUPT row; additional Chennai district published checklist",
    "checked": "2026-12-30",
    "summary": {
      "en": "Ration card or Aadhaar copy; Age proof; CMUPT membership card; Chennai district also lists photo, voter ID and bank passbook; ask current district for additional upload requirements",
      "ta": "குடும்ப அட்டை அல்லது ஆதார் நகல்; வயது சான்று; CMUPT உறுப்பினர் அட்டை; சென்னை பட்டியலில் புகைப்படம், வாக்காளர் அட்டை, வங்கி புத்தகமும் உள்ளன; நடப்பு மாவட்ட பதிவேற்றத்தை உறுதி",
      "hi": "राशन कार्ड या आधार प्रति; आयु प्रमाण; CMUPT सदस्य कार्ड; चेन्नई सूची में फोटो, मतदाता पहचान व बैंक पासबुक भी; वर्तमान जिला अपलोड जाँचें"
    }
  },
  {
    "scheme": "tn-uzhavar-dependent-education",
    "id": "tn-uzhavar-dependent-education-district-checklist-2026-review",
    "topics": [
      "documents"
    ],
    "url": "https://tiruvarur.nic.in/revenue-department/",
    "section": "Revenue Dept CMUPT Educational Assistance rows 1–6",
    "checked": "2026-12-30",
    "summary": {
      "en": "Application form; Registration token or certificate of the member; Bonafide certificate from the college or institution where the registered dependent is studying; Confirm current student, hostel/day-scholar and dependent proof at Special Tahsildar; district published list is not a current guarantee.",
      "ta": "விண்ணப்ப படிவம்; உறுப்பினர் பதிவு டோக்கன் அல்லது சான்று; பதிவு பெற்ற சார்ந்த மாணவர் பயிலும் கல்லூரி அல்லது கல்வி நிறுவன பயிலும் சான்று; தற்போதைய மாணவர்/விடுதி/சார்ந்தவர் சான்றை சிறப்பு வட்டாட்சியரிடம் உறுதி; மாவட்ட பட்டியல் இன்றைய உறுதி அல்ல.",
      "hi": "आवेदन प्रपत्र; सदस्य पंजीकरण टोकन या प्रमाणपत्र; पंजीकृत आश्रित विद्यार्थी के संस्थान/कॉलेज का बोनाफाइड प्रमाणपत्र; वर्तमान विद्यार्थी, छात्रावास और आश्रित प्रमाण विशेष तहसीलदार से जाँचें; प्रकाशित सूची वर्तमान गारंटी नहीं।"
    }
  },
  {
    "scheme": "tn-muthulakshmi-maternity",
    "id": "tn-muthulakshmi-maternity-district-checklist-2026-review",
    "topics": [
      "documents"
    ],
    "url": "https://perambalur.nic.in/department-of-public-health-and-preventive-medicine/",
    "section": "Perambalur district maternity scheme document row (older instalment description); verify current PICME requirements",
    "checked": "2026-12-30",
    "summary": {
      "en": "Phone number for official PICME registration; Mother and husband Aadhaar as listed on district page; confirm applicable current alternatives with VHN/UHN; Mother’s age proof; Aadhaar-seeded bank account evidence; RCH number from health nurse or self-registration; BPL or special-category certification; Exact current instalment/exception documents are not fully verified; ask nurse.",
      "ta": "அரசு PICME பதிவிற்கு தொலைபேசி எண்; மாவட்டப் பட்டியலில் தாய்/கணவர் ஆதார்; தற்போதைய மாற்று சான்றுகளை VHN/UHN இடம் உறுதி; தாயின் வயது சான்று; ஆதார் இணைக்கப்பட்ட வங்கி கணக்கு சான்று; செவிலியர் அல்லது சுய பதிவில் RCH எண்; BPL அல்லது சிறப்பு பிரிவு சான்று; நடப்பு தவணை/விதிவிலக்கு முழு ஆவணங்கள் உறுதி இல்லை; செவிலியரிடம் கேட்கவும்.",
      "hi": "सरकारी PICME पंजीकरण हेतु फोन नंबर; जिला सूची में माँ और पति का आधार; वर्तमान विकल्प VHN/UHN से जाँचें; माँ का आयु प्रमाण; आधार-संबद्ध बैंक खाते का प्रमाण; स्वास्थ्य नर्स या स्वयं पंजीकरण का RCH नंबर; BPL या विशेष श्रेणी प्रमाण; वर्तमान किश्त/अपवाद की पूरी दस्तावेज सूची पुष्ट नहीं; नर्स से पूछें।"
    }
  },
  {
    "scheme": "ga-laadli-laxmi",
    "id": "ga-ll-2026-deadline",
    "topics": [
      "eligibility",
      "apply",
      "status"
    ],
    "url": "https://www.goa.gov.in/wp-content/uploads/2026/10/State-Schemes.pdf#page=2",
    "section": "October 2026 WCD State Schemes, Laadli Laxmi conditions and application procedure",
    "checked": "2026-12-30",
    "summary": {
      "en": "October 2026 Goan scheme booklet supports one year after civil marriage registration, consistent with the 2025 Gazette; older 2024 charter stated six months. Contact WCD promptly where timing is close. The applicant must be a married woman aged 18–45 and the ordinary residence, parental and income conditions apply; alternate exception proof is reviewed by the committee.",
      "ta": "அக்டோபர் 2026 கோவா தொகுப்பு மற்றும் 2025 அரசிதழ் சட்டத் திருமணப் பதிவுக்குப் பின் ஓராண்டு; பழைய 2024 சாசனம் 6 மாதம். காலம் நெருங்கினால் உடனே WCD. 18–45 வயது திருமணமான பெண்; சாதாரண இருப்பு, பெற்றோர், வருமான விதிகள்; மாற்றுச் சான்று குழு ஆய்வு.",
      "hi": "अक्टूबर 2026 गोवा पुस्तिका व 2025 राजपत्र में सिविल विवाह के बाद एक वर्ष; पुराना 2024 चार्टर छह माह। समय निकट हो तो WCD से तुरंत पुष्टि। 18–45 विवाहित महिला; सामान्य निवास, अभिभावक व आय शर्त, अपवाद समिति जाँचती है।"
    }
  },
  {
    "scheme": "rj-palanhar",
    "id": "rj-pal-category-current-review",
    "topics": [
      "eligibility",
      "age",
      "income",
      "apply"
    ],
    "url": "https://sje.rajasthan.gov.in/schemes/Palanhar.html",
    "section": "SJE scheme description and linked amended orders; verify rates and category ceilings",
    "checked": "2026-12-30",
    "summary": {
      "en": "Palanhar supports children in care or specified vulnerable family categories, including orphans. The department describes ₹1.2 lakh annual caregiver household income cap, Anganwadi from age two, school from six, and support until eighteen. Some older category-specific orders use strict income below ₹1.2 lakh; at the boundary obtain officer confirmation. The annual renewal and category-specific child limits need official verification; current assistance amounts should not be inferred from the older page.",
      "ta": "பாலன்ஹார் அனாதை உள்ளிட்ட அரசு அங்கீகரிக்கும் பராமரிப்பு குடும்பக் குழந்தைகளுக்கு. துறை ஆண்டு பாதுகாவலர் குடும்ப வருமான வரம்பு ₹1.2 லட்சம்; 2 வயதில் அங்கன்வாடி, 6 வயதில் பள்ளி, 18 வரை உதவி. பழைய சில பிரிவு விதிகள் ₹1.2 லட்சத்திற்குக் கீழ்; சம வருமானம் அதிகாரி உறுதி. வருட புதுப்பிப்பு, பிரிவு குழந்தை எண்ணிக்கை, நடப்பு தொகை உறுதி.",
      "hi": "पालनहार अनाथ और मान्य देखभाल परिवार श्रेणी के बच्चों के लिए। विभाग वार्षिक पालक परिवार आय सीमा ₹1.2 लाख, दो वर्ष से आंगनवाड़ी, छह से स्कूल, अठारह तक सहायता बताता है। पुराने कुछ श्रेणी आदेशों में आय ₹1.2 लाख से कम; बराबर आय अधिकारी जाँचे। वार्षिक नवीनीकरण, श्रेणीवार बाल सीमा व वर्तमान राशि की पुष्टि।"
    }
  },
  {
    "scheme": "pm-vishwakarma",
    "id": "pm-vishwakarma-application-video-source",
    "topics": [
      "apply",
      "status"
    ],
    "url": "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=155216&lang=2&reg=3",
    "section": "PIB 16 September 2025 registration and official PM Vishwakarma channel reference",
    "checked": "2026-12-30",
    "summary": {
      "en": "The government explainer directs artisans to CSC-assisted biometric registration and links the official PM Vishwakarma video channel. Its Registration and Verification Process playlist has separate Tamil, English and Hindi walkthroughs. Refer to the current official scheme portal for registration availability; the video is guidance, not official acceptance.",
      "ta": "அரசு விளக்கம் கைவினைஞர்களை CSC உயிரளவியல் பதிவு வழிக்கு அறிவுறுத்தி அரசு விஸ்வகர்மா வீடியோ சேனலை இணைக்கிறது. Registration and Verification Process பட்டியலில் தமிழ், ஆங்கிலம், இந்தி வழிகாட்டிகள். தற்போதைய பதிவை அரசு தளத்தில் உறுதி; வீடியோ வழிகாட்டி மட்டுமே.",
      "hi": "सरकारी जानकारी CSC की सहायता से बायोमेट्रिक पंजीकरण बताती है और आधिकारिक PM विश्वकर्मा चैनल जोड़ती है। Registration and Verification Process सूची में तमिल, अंग्रेज़ी व हिंदी वीडियो हैं। वर्तमान पंजीकरण सरकारी पोर्टल पर जाँचें; वीडियो स्वीकृति नहीं।"
    }
  },
  {
    "scheme": "tn-unemployment-assistance",
    "id": "tn-unemployment-assistance-specific-application-checklist",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tiruvarur.nic.in/departments/district-employment-office/",
    "section": "Tiruvarur Employment Office general relief checklist, 7 May 2026; GO47 2023 identity alternatives",
    "checked": "2026-12-30",
    "summary": {
      "en": "Free relief application with photograph; Family income certificate from VAO/Revenue Inspector; confirm current state income limit; Original educational certificates and employment registration card; Nationalised-bank savings passbook in applicant name",
      "ta": "புகைப்படத்துடன் இலவச நிவாரண விண்ணப்பம்; VAO/வருவாய் ஆய்வாளர் குடும்ப வருமானச் சான்று; நடப்பு மாநில வரம்பு உறுதி; அசல் கல்விச் சான்றுகள், வேலைவாய்ப்புப் பதிவு அட்டை; விண்ணப்பதாரர் பெயரில் தேசியமய வங்கி சேமிப்புப் புத்தகம்",
      "hi": "फोटो सहित मुफ्त राहत आवेदन; VAO/राजस्व निरीक्षक परिवार आय प्रमाण; वर्तमान राज्य सीमा जाँचें; मूल शैक्षिक प्रमाणपत्र और रोजगार पंजीकरण कार्ड; आवेदक के नाम राष्ट्रीयकृत बैंक बचत पासबुक"
    }
  },
  {
    "scheme": "tn-disability-unemployment-assistance",
    "id": "tn-disability-unemployment-assistance-specific-application-checklist",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tiruvarur.nic.in/departments/district-employment-office/",
    "section": "Tiruvarur Employment Office disability relief checklist, 7 May 2026; state department 45+ affidavit rule",
    "checked": "2026-12-30",
    "summary": {
      "en": "Differently abled relief application; Disability priority certificate registered at Employment Office; confirm accepted current proof; Original educational certificates and employment registration card; Applicant’s nationalised-bank savings passbook",
      "ta": "மாற்றுத்திறனாளி நிவாரண விண்ணப்பம்; வேலைவாய்ப்பு அலுவலகத்தில் பதிவு செய்த மாற்றுத்திறன் முன்னுரிமைச் சான்று; நடப்பு ஏற்ற சான்று உறுதி; அசல் கல்விச் சான்றுகள், வேலைவாய்ப்புப் பதிவு அட்டை; விண்ணப்பதாரரின் தேசியமய வங்கி சேமிப்புப் புத்தகம்",
      "hi": "दिव्यांग राहत आवेदन; रोजगार कार्यालय में दर्ज दिव्यांगता प्राथमिकता प्रमाण; वर्तमान मान्य प्रमाण जाँचें; मूल शैक्षिक प्रमाणपत्र और रोजगार पंजीकरण कार्ड; आवेदक की राष्ट्रीयकृत बैंक बचत पासबुक"
    }
  },
  {
    "scheme": "tn-unemployment-assistance",
    "id": "tn-unemployment-aadhaar-alternatives",
    "topics": [
      "documents",
      "status"
    ],
    "url": "https://www.stationeryprinting.tn.gov.in/gazette/2023/16_II_1_2023.pdf#page=3",
    "section": "GO47 13 March 2023 identity and authentication exceptions",
    "checked": "2026-12-30",
    "summary": {
      "en": "While awaiting Aadhaar, bring enrolment slip and one listed alternate identity proof, such as photo bank/post-office passbook, ration card or voter ID. Official officer checks proof; fallback authentication exists. JanMitra never collects these identifiers.",
      "ta": "ஆதார் நிலுவையில் பதிவு சீட்டு, புகைப்பட வங்கி/அஞ்சல் புத்தகம், குடும்ப அட்டை அல்லது வாக்காளர் அட்டை போன்ற பட்டியலில் ஒன்று. அரசு அலுவலர் சரிபார்த்து மாற்று வழி வழங்குவார். JanMitra அடையாள எண்களைச் சேகரிக்காது.",
      "hi": "आधार लंबित हो तो नामांकन पर्ची और सूची में एक वैकल्पिक पहचान जैसे फोटो बैंक/डाक पासबुक, राशन या मतदाता कार्ड। सरकारी अधिकारी जाँचता है; वैकल्पिक प्रमाणीकरण उपलब्ध। JanMitra पहचान संख्या नहीं लेता।"
    }
  },
  {
    "scheme": "tn-disability-unemployment-assistance",
    "id": "tn-disability-unemployment-self-declaration",
    "topics": [
      "documents",
      "eligibility"
    ],
    "url": "https://tnvelaivaaippu.gov.in/pdf/dept_books/Additional_syllabus_for_Departmental_exam.pdf#page=51",
    "section": "Employment Department rule summary, GO1 31 Jan 2017",
    "checked": "2026-12-30",
    "summary": {
      "en": "Provide self-declaration of continuing unemployment; over age 45 also affirm that disability pension is not received. No general age or parental income cap; official office confirms attachments.",
      "ta": "தொடர்ந்து வேலையில்லாதவர் சுய உறுதிமொழி; 45 வயதுக்கு மேல் மாற்றுத்திறன் ஓய்வூதியம் பெறவில்லை என உறுதி. பொது வயது/பெற்றோர் வருமான வரம்பு இல்லை; அரசு அலுவலகம் உறுதி.",
      "hi": "बेरोजगारी की स्वघोषणा; 45 से अधिक पर दिव्यांग पेंशन नहीं मिलने का शपथपत्र। सामान्य आयु या अभिभावक आय सीमा नहीं; कार्यालय संलग्नक जाँचे।"
    }
  },
  {
    "scheme": "national-apprenticeship-nats",
    "id": "nats-enrollment-five-years",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://boatwr.education.gov.in/wp-content/uploads/2023/08/RE.pdf#page=1",
    "section": "Ministry of Education 12 June 2023 relaxation letter; 2024 NATS 2.0 eligibility",
    "checked": "2026-12-30",
    "summary": {
      "en": "The Ministry changed degree/diploma pass-out registration from three to five years from passing to joining apprenticeship. Individual advertisements may require a shorter date window or specific approved degree, discipline, mode, age or marks. Registration is not a selection.",
      "ta": "கல்வி அமைச்சகம் பட்டம்/பட்டயம் முடித்ததிலிருந்து பயிற்சியில் சேரும் காலத்தை 3லிருந்து 5 ஆண்டாக மாற்றியது. தனி அறிவிப்பில் குறுகிய காலம், படிப்பு, பாடப்பிரிவு, முறை, வயது, மதிப்பெண் விதி இருக்கலாம். பதிவு தேர்வு அல்ல.",
      "hi": "मंत्रालय ने योग्यता उत्तीर्ण से प्रशिक्षण में शामिल होने तक अवधि तीन से पाँच वर्ष की। अलग विज्ञापन में कम अवधि, मान्य डिग्री, विषय, मोड, आयु, अंक हो सकते हैं। पंजीकरण चयन नहीं।"
    }
  },
  {
    "scheme": "national-apprenticeship-nats",
    "id": "nats-enrollment-route-experience",
    "topics": [
      "eligibility",
      "apply"
    ],
    "url": "https://boatwr.education.gov.in/wp-content/uploads/2023/08/student_manual.pdf#page=8",
    "section": "NATS 2.0 Student Register instructions and eligibility questions",
    "checked": "2026-12-30",
    "summary": {
      "en": "The student register is for completed graduate/diploma general, technical or vocational streams; sandwich students contact their institution. It asks previous apprenticeship outside sandwich training and one year or more work experience. Relevant apprenticeship rules distinguish experience after qualifying; check current vacancy conditions.",
      "ta": "மாணவர் பதிவு பொதுப் பாடம், தொழில்நுட்பம் அல்லது தொழிற்கல்வி பட்டம்/பட்டயம் முடித்தவருக்கு; சாண்ட்விச் மாணவர் கல்வி நிறுவனத்தை அணுகவும். முந்தைய சாண்ட்விச் அல்லாத தொழிற்பயிற்சி, ஓராண்டு அனுபவம் கேட்கப்படும். படிப்பு முடிந்தபின் அனுபவம் முக்கியம்; அறிவிப்பின் நடப்பு விதி உறுதி.",
      "hi": "छात्र पंजीकरण सामान्य, तकनीकी या व्यावसायिक स्नातक/डिप्लोमा उत्तीर्ण के लिए; सैंडविच छात्र संस्थान से संपर्क करें। सैंडविच छोड़कर पूर्व अप्रेंटिसशिप और एक वर्ष अनुभव पूछे जाते हैं। योग्यता बाद अनुभव प्रासंगिक; वर्तमान रिक्ति नियम जाँचें।"
    }
  },
  {
    "scheme": "ch-old-age-pension",
    "id": "ch-oap-department-rules",
    "topics": [
      "eligibility",
      "income",
      "age",
      "benefit"
    ],
    "url": "https://chdsw.gov.in/index.php/scheme/old-age-pension",
    "section": "Administering department Old Age Pension eligibility and incentive",
    "checked": "2026-12-30",
    "summary": {
      "en": "The Chandigarh department lists age 60+, residence more than three years, and ₹1.5 lakh annually (same sentence says monthly family income; form records monthly income). Exactly three years is uncertain because the form says minimum three years. Tehsildar verifies residence, income including earning family members and other pension/property disclosures; no blanket property exclusion inferred. The UT department lists ₹1,000 monthly; national NSAP pension and top-up are separate routes. Confirm current official rule and sanction.",
      "ta": "சண்டிகர் துறை 60+, மூன்று ஆண்டுகளுக்கு மேல் வசிப்பு, ஆண்டு ₹1.5 லட்சம் என்கிறது (அதே வாக்கியத்தில் மாத வருமானம்; படிவத்தில் மாத வருமானம்). படிவம் குறைந்தது 3 ஆண்டு என்பதால் சரியாக 3 ஆண்டு அலுவலர் உறுதி. வட்டாட்சியர் இருப்பு, சம்பாதிக்கும் குடும்பத்தினர் வருமானம், பிற ஓய்வூதியம்/சொத்து விவரங்கள் ஆய்வு; சொத்து இருப்பதால் தானாக மறுப்பு இல்லை. UT துறை மாதம் ₹1,000; NSAP, கூடுதல் தொகை தனி வழி. நடப்பு விதி, ஒப்புதல் உறுதி.",
      "hi": "चंडीगढ़ विभाग आयु 60+, तीन वर्ष से अधिक निवास और ₹1.5 लाख वार्षिक बताता है (उसी वाक्य में मासिक आय; फॉर्म मासिक आय दर्ज करता है)। ठीक तीन वर्ष पर फॉर्म न्यूनतम तीन बताता है, अधिकारी पुष्टि। तहसीलदार निवास, कमाने वाले परिवार की आय, अन्य पेंशन/संपत्ति विवरण जाँचे; संपत्ति से स्वतः अस्वीकृति नहीं। UT विभाग ₹1,000 मासिक बताता है; NSAP व टॉप-अप अलग। वर्तमान नियम और स्वीकृति जाँचें।"
    }
  },
  {
    "scheme": "ch-old-age-pension",
    "id": "ch-oap-form-checklist",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://chdsw.gov.in/uploads/media/1602674701-Pension_Old.pdf#page=2",
    "section": "Official form p2, Sampark checklist and Tehsildar verification",
    "checked": "2026-12-30",
    "summary": {
      "en": "Completed application and signed self-undertaking; Two passport-size photographs; sign as specified on undertaking photograph, leave scanning photo unsigned; Official Aadhaar evidence and mobile number (only official office/portal); Residence proof covering three years: accepted passport, voter ID, ration card, electricity/telephone bill or residence certificate; Age proof: birth/school certificate, passport, PAN, senior citizen card or official PMO age assessment; Tehsildar verification of residence and family income; official form asks other pension/property disclosures; Bank passbook (ServicePlus listing); originals for Sampark verification/scanning.",
      "ta": "பூர்த்தி செய்த விண்ணப்பம், கையொப்ப சுய உறுதிமொழி; இரண்டு பாஸ்போர்ட் புகைப்படம்; உறுதிமொழி படத்தில் விதிப்படி கையொப்பம், ஸ்கேன் படத்தில் கையொப்பம் வேண்டாம்; அரசு ஆதார் சான்று, கைபேசி எண் (அரசு தளம்/அலுவலகத்தில் மட்டும்); மூன்று ஆண்டு வசிப்புச் சான்று: ஏற்கும் பாஸ்போர்ட், வாக்காளர் அட்டை, குடும்ப அட்டை, மின்/தொலைபேசி ரசீது அல்லது இருப்புச் சான்று; வயதுச் சான்று: பிறப்பு/பள்ளி, பாஸ்போர்ட், PAN, முதியோர் அட்டை அல்லது அரசு PMO வயது மதிப்பீடு; வட்டாட்சியர் இருப்பு மற்றும் குடும்ப வருமான உறுதி; அரசு படிவத்தில் பிற ஓய்வூதியம்/சொத்து விவரம்; வங்கி புத்தகம் (ServicePlus பட்டியல்); Samparkல் அசல் ஆவண சரிபார்ப்பு/ஸ்கேன்.",
      "hi": "भरा आवेदन व हस्ताक्षरित स्वघोषणा; दो पासपोर्ट फोटो; घोषणा फोटो पर निर्देश अनुसार हस्ताक्षर, स्कैन फोटो बिना हस्ताक्षर; सरकारी आधार प्रमाण और मोबाइल (केवल सरकारी कार्यालय/पोर्टल); तीन वर्ष निवास प्रमाण: मान्य पासपोर्ट, मतदाता कार्ड, राशन कार्ड, बिजली/फोन बिल या निवास प्रमाण; आयु प्रमाण: जन्म/स्कूल प्रमाण, पासपोर्ट, PAN, वरिष्ठ कार्ड या सरकारी PMO आयु निर्धारण; तहसीलदार से निवास व परिवार आय सत्यापन; सरकारी फॉर्म में अन्य पेंशन/संपत्ति विवरण; बैंक पासबुक (ServicePlus सूची); संपर्क केंद्र में मूल दस्तावेज जाँच/स्कैन।"
    }
  },
  {
    "scheme": "ch-old-age-pension",
    "id": "ch-oap-nsap-distinct",
    "topics": [
      "status",
      "benefit"
    ],
    "url": "https://sansad.in/getFile/debatestextmk/18/IV/11.03.2025.pdf?source=loksabhadocs#page=441",
    "section": "Lok Sabha reply 11 March 2025, Chandigarh UT and NSAP table",
    "checked": "2026-12-30",
    "summary": {
      "en": "UT Social Welfare pension listed ₹1,000 monthly. National NSAP beneficiaries have different central amounts/top-up; do not add both automatically or promise this as the current paid amount.",
      "ta": "UT சமூக நல ஓய்வூதியம் மாதம் ₹1,000. தேசிய NSAP பயனாளிகளுக்கு வேறு மத்திய தொகை/கூடுதல் உதவி; இரண்டையும் தானாகச் சேர்க்க அல்லது இன்றைய பணம் உறுதி சொல்ல வேண்டாம்.",
      "hi": "UT समाज कल्याण पेंशन ₹1,000 मासिक। राष्ट्रीय NSAP में अलग केंद्रीय राशि/टॉप-अप; दोनों स्वतः न जोड़ें या वर्तमान भुगतान का वादा न करें।"
    }
  },
  {
    "scheme": "ap-deepam2",
    "id": "ap-deepam-eluru-linkage",
    "topics": [
      "eligibility",
      "documents",
      "apply"
    ],
    "url": "https://eluru.ap.gov.in/%E0%B0%A6%E0%B1%80%E0%B0%AA%E0%B0%82-2-%E0%B0%AA%E0%B0%A7%E0%B0%95%E0%B0%82%E0%B0%AA%E0%B1%88-%E0%B0%97%E0%B1%8D%E0%B0%AF%E0%B0%BE%E0%B0%B8%E0%B1%8D-%E0%B0%A1%E0%B1%80%E0%B0%B2%E0%B0%B0%E0%B1%8D/",
    "section": "Eluru district Joint Collector press release 8 Nov 2024 — e-KYC and LPG linkage",
    "checked": "2026-12-30",
    "summary": {
      "en": "Andhra Pradesh district Civil Supplies identifies LPG consumers with rice cards for three free refills; Eluru 8 Nov 2024 explains Aadhaar/bank/LPG linkage and completed e-KYC, normal mobile booking and payment at delivery followed by eligible refund. Current refill cycle, records, refund and entitlement must be checked by the agency or Civil Supplies. Not a new LPG connection subsidy, no promised refund time.",
      "ta": "ஆந்திர மாவட்ட குடிமைப் பொருள் வழங்கல் துறை அரிசிக் குடும்ப அட்டை உள்ள LPG பயனாளிகளுக்கு மூன்று இலவச மறுநிரப்பு எனக் கூறுகிறது; ஏலூர் 8 நவம்பர் 2024 ஆதார்/வங்கி/LPG இணைப்பு, e-KYC, மொபைல் முன்பதிவு, விநியோகத்தில் செலுத்துதல் பின்னர் தகுதியான திருப்பிச் செலுத்தல். நடப்பு சுழற்சி/பதிவு/தொகையை எரிவாயு நிறுவனம் அல்லது துறை உறுதி. புதிய இணைப்பு மானியம் அல்ல; திருப்பும் நேரம் உறுதி இல்லை.",
      "hi": "आंध्र जिला आपूर्ति विभाग चावल राशन कार्ड वाले LPG उपभोक्ताओं के तीन मुफ्त रिफिल बताता है; एलुरु 8 नवंबर 2024 आधार/बैंक/LPG लिंक, e-KYC, मोबाइल बुकिंग और डिलीवरी पर भुगतान के बाद पात्र वापसी बताता है। वर्तमान चक्र, रिकॉर्ड, वापसी व पात्रता एजेंसी/आपूर्ति विभाग जाँचे। नया कनेक्शन अनुदान नहीं; वापसी समय की गारंटी नहीं।"
    }
  },
  {
    "scheme": "assam-orunodoi",
    "id": "oru-2026-active-guidance",
    "topics": [
      "status",
      "eligibility"
    ],
    "url": "https://kamrup.assam.gov.in/events/guardian-minister-smt-ajanta-neog-attends-launch-arunodoi-30-kamrup",
    "section": "Kamrup district 1 Aug 2026 launch, state budget allocation",
    "checked": "2026-12-30",
    "summary": {
      "en": "Kamrup district confirms Orunodoi 3.0 financial assistance was reaching selected beneficiaries under the 2026–27 budget. This is evidence of operation, not open applications or guaranteed payment. Use Finance 2024 notification and actual district selection/current instructions.",
      "ta": "காம்ரூப் மாவட்டம் 2026–27 நிதியில் தேர்ந்தெடுக்கப்பட்ட Orunodoi 3.0 பயனாளிகளுக்கு உதவி வழங்கப்படுவதாக உறுதி. திட்டம் செயல்படுவதற்கான ஆதாரம்; விண்ணப்பம் திறந்தது அல்லது பணம் உறுதி அல்ல. நிதித்துறை 2024 விதி, மாவட்ட நடப்பு தேர்வு உறுதி.",
      "hi": "कामरूप जिला 2026–27 बजट में चयनित लाभार्थियों को Orunodoi 3.0 सहायता मिलने की पुष्टि करता है। संचालन का प्रमाण है, खुला आवेदन या भुगतान गारंटी नहीं। वित्त 2024 सूचना व वर्तमान जिला चयन जाँचें।"
    }
  },
  {
    "scheme": "punjab-aashirwad",
    "id": "pb-aa-nic2026-rules",
    "topics": [
      "eligibility",
      "income",
      "age",
      "benefit"
    ],
    "url": "https://cdnbbsr.s3waas.gov.in/s3f8bf09f5fceaea80e1f864a1b48938bf/uploads/2026/11/2026111265.pdf#page=44",
    "section": "NIC Punjab Version 4.0 October 2026, Ashirwad portal eligibility, p44–45",
    "checked": "2026-12-30",
    "summary": {
      "en": "NIC Punjab October 2026 lists bride age 18+, permanent Punjab domicile and annual applicant income no more than ₹32,790. Older family-income forms differ at the exact boundary; official confirmation is required there. Older categories include SC, Christian, BC, economically disadvantaged brides, widows’ daughters, and SC widows/divorced women remarrying; the current department must confirm category, family benefit limit, any BPL rules and filing window. Historical 30-day timing must not be treated as current. The ₹51,000 aid is subject to official sanction.",
      "ta": "NIC பஞ்சாப் அக்டோபர் 2026: மணப்பெண் 18+, நிரந்தர பஞ்சாப் இருப்பு, ஆண்டு வருமானம் ₹32,790க்கு மிகாமல். பழைய குடும்ப வருமானப் படிவங்களில் சரியான வரம்பில் முரண்பாடு; அலுவலர் உறுதி தேவை. பழைய பிரிவுகள் SC, கிறிஸ்தவர், BC, பொருளாதாரத்தில் பின்தங்கிய மணப்பெண்கள், விதவையின் மகள், மறுமணம் செய்யும் SC விதவை/விவாகரத்தானவர்; நடப்பு பிரிவு, குடும்ப உதவி வரம்பு, BPL, விண்ணப்ப காலம் துறையில் உறுதி. பழைய 30 நாள் விதி நடப்பு எனக் கருத வேண்டாம். ₹51,000 அதிகாரப்பூர்வ ஒப்புதலுக்கு உட்பட்டது.",
      "hi": "NIC पंजाब अक्टूबर 2026: वधू 18+, स्थायी पंजाब निवास, वार्षिक आय ₹32,790 से अधिक नहीं। पुराने परिवार आय फॉर्म में ठीक सीमा पर अंतर है; अधिकारी पुष्टि। पुराने वर्ग SC, ईसाई, BC, आर्थिक रूप से कमजोर वधू, विधवा की बेटी, पुनर्विवाह करने वाली SC विधवा/तलाकशुदा महिला; वर्तमान श्रेणी, परिवार लाभ सीमा, BPL और आवेदन अवधि विभाग से जाँचें। पुरानी 30 दिन की अवधि वर्तमान न मानें। ₹51,000 सरकारी मंजूरी पर निर्भर है।"
    }
  },
  {
    "scheme": "punjab-aashirwad",
    "id": "pb-aa-form-conflict",
    "topics": [
      "income",
      "eligibility",
      "documents"
    ],
    "url": "https://punjab.gov.in/wp-content/uploads/2020/05/Aashirwad-Scheme.pdf#page=4",
    "section": "State application form p4; compare district-hosted Aug 2017 form",
    "checked": "2026-12-30",
    "summary": {
      "en": "Two published forms differ between less than and not more than ₹32,790; equal is referred for official verification. Historical family limit and timing cannot establish current rules.",
      "ta": "இரு அரசு படிவங்களில் ₹32,790க்கு கீழ் அல்லது மிகாமல் என வேறுபாடு; சரியான தொகைக்கு அதிகாரி உறுதி. பழைய குடும்ப வரம்பு, காலம் நடப்பு விதி அல்ல.",
      "hi": "दो सरकारी फॉर्म ₹32,790 से कम और अधिक नहीं में अलग हैं; ठीक सीमा पर अधिकारी पुष्टि। पुरानी परिवार सीमा व समय वर्तमान नियम नहीं।"
    }
  },
  {
    "scheme": "ka-anna-bhagya",
    "id": "ka-ab-roster-note",
    "topics": [
      "eligibility",
      "status"
    ],
    "url": "https://www.ahara.karnataka.gov.in/fcs_office_statistics/stat_ration_taken_details_anna.aspx",
    "section": "Current Food and Civil Supplies department Anna Bhagya ration distribution report, AAY note",
    "checked": "2026-12-30",
    "summary": {
      "en": "The department’s Anna Bhagya distribution report restricts its listed AAY eligibility to cards with at least four members. Do not infer entitlement from BPL/AAY labels alone, deny basic NFSA rations or promise an amount. Check the official current ration roster and applicable benefit.",
      "ta": "துறை அன்ன பாக்யா விநியோக அறிக்கையில் குறைந்தது நான்கு பேர் கொண்ட AAY அட்டைகள் எனக் குறிப்பு. BPL/AAY பெயரால் மட்டும் உதவி உறுதி, அடிப்படை NFSA மறுப்பு அல்லது தொகை வாக்குறுதி வேண்டாம். நடப்பு அரசு ரேஷன் பதிவும் பலனும் உறுதி.",
      "hi": "विभाग के अन्न भाग्य वितरण रिपोर्ट में कम से कम चार सदस्यों वाले AAY कार्ड की टिप्पणी है। केवल BPL/AAY से लाभ न मानें, मूल NFSA राशन न रोकें या राशि का वादा न करें। सरकारी वर्तमान राशन सूची व लाभ जाँचें।"
    },
    "preferredTopics": [
      "status",
      "eligibility"
    ]
  },
  {
    "scheme": "tn-uyegp",
    "id": "tn-uyegp-dic2025-checklist",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://cdn.s3waas.gov.in/s39778d5d219c5080b9a6a17bef029331c/uploads/2025/01/2025012184.pdf#page=1",
    "section": "District Industries Centre Scheme 2024–25, p1, Documents Required",
    "checked": "2026-12-30",
    "summary": {
      "en": "The 2024–25 DIC document list includes passport photo, applicant-name GST quotation, transfer certificate, community certificate, Aadhaar, ration card, notarized income affidavit and project report, with driving licence for auto/logistics vehicle loan and disability/ex-serviceman evidence if applicable. Confirm the current DIC checklist and whether the vehicle activity is currently accepted.",
      "ta": "2024–25 DIC ஆவணப் பட்டியல்: பாஸ்போர்ட் படம், விண்ணப்பதாரர் பெயர் GST விலைப்புள்ளி, மாற்றுச் சான்று, சமூகச் சான்று, ஆதார், குடும்ப அட்டை, நோட்டரி வருமான உறுதி, திட்ட அறிக்கை; ஆட்டோ/சரக்கு வாகனக் கடனுக்கு ஓட்டுநர் உரிமம், பொருந்தினால் மாற்றுத்திறன்/முன்னாள் படை சான்று. நடப்பு பட்டியல் மற்றும் வாகனத் தொழில் அனுமதி உறுதி.",
      "hi": "2024–25 DIC सूची: पासपोर्ट फोटो, आवेदक के नाम GST कोटेशन, ट्रांसफर व समुदाय प्रमाण, आधार, राशन कार्ड, नोटरी आय शपथपत्र, परियोजना रिपोर्ट; ऑटो/लॉजिस्टिक्स वाहन ऋण में ड्राइविंग लाइसेंस और लागू दिव्यांग/पूर्व सैनिक प्रमाण। वर्तमान सूची और वाहन गतिविधि स्वीकृति जाँचें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-aabcs",
    "id": "tn-aabcs-dic2025-checklist",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://cdn.s3waas.gov.in/s39778d5d219c5080b9a6a17bef029331c/uploads/2025/01/2025012184.pdf#page=4",
    "section": "District Industries Centre Scheme 2024–25, p4, Documents Required",
    "checked": "2026-12-30",
    "summary": {
      "en": "The 2024–25 DIC list specifies passport photo, applicant-name GST quotation, community certificate, Aadhaar, ration card, business premises land or rental agreement, project report and applicable disability/ex-serviceman proof. Confirm current entity/shareholding evidence with DIC.",
      "ta": "2024–25 DIC பட்டியல்: பாஸ்போர்ட் படம், விண்ணப்பதாரர் பெயர் GST விலைப்புள்ளி, சமூகச் சான்று, ஆதார், குடும்ப அட்டை, தொழில் இட நில ஆவணம்/வாடகை ஒப்பந்தம், திட்ட அறிக்கை, பொருந்தும் மாற்றுத்திறன்/முன்னாள் படை சான்று. நடப்பு நிறுவனப் பங்கு/உரிமை ஆவணம் DICயில் உறுதி.",
      "hi": "2024–25 DIC सूची: पासपोर्ट फोटो, आवेदक के नाम GST कोटेशन, समुदाय प्रमाण, आधार, राशन कार्ड, व्यवसाय भूमि या किराया समझौता, परियोजना रिपोर्ट और लागू दिव्यांग/पूर्व सैनिक प्रमाण। वर्तमान कंपनी/शेयरधारिता प्रमाण DIC से पुष्टि।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "pm-vishwakarma",
    "id": "pmv-current-registration-target",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159998&id=159998&lang=1&reg=1",
    "section": "PIB 16 September 2026, registration target and CSC-only route",
    "checked": "2026-12-30",
    "summary": {
      "en": "PIB confirmed the 30 lakh registration target was reached by 16 September 2026. The scheme runs through FY2027–28, but the announcement does not establish that new enrolment slots remain open. Check the official CSC for current intake or existing application status; no approval is guaranteed.",
      "ta": "16 செப்டம்பர் 2026 PIB: 30 லட்சம் பதிவு இலக்கு எட்டியது. திட்டம் 2027–28 வரை; புதிய பதிவு இடம் திறந்திருப்பதை இவ்வறிவிப்பு உறுதி செய்யவில்லை. நடப்பு பதிவு அல்லது பழைய மனு நிலையை அரசு CSC-ல் உறுதி; ஒப்புதல் உத்தரவாதமல்ல.",
      "hi": "16 सितंबर 2026 PIB: 30 लाख पंजीकरण लक्ष्य पूरा हुआ। योजना FY2027–28 तक है; सूचना नए स्लॉट खुले होने की पुष्टि नहीं करती। सरकारी CSC से नई अवधि या पुराने आवेदन की स्थिति जाँचें; मंजूरी निश्चित नहीं।"
    },
    "preferredTopics": [
      "status",
      "apply"
    ]
  },
  {
    "scheme": "pm-vishwakarma",
    "id": "pmv-registration-cap-committee",
    "topics": [
      "status",
      "eligibility"
    ],
    "url": "https://sansad.in/getFile/rsnew/Committee_site/Committee_File/ReportFile/17/215/333_2026_4_10.pdf?source=rajyasabha#page=75",
    "section": "Rajya Sabha Industry Committee 333rd report, paragraphs 3.30 and 3.33",
    "checked": "2026-12-30",
    "summary": {
      "en": "The committee describes the registration cap as fully used and recommends clear communication around pending applications. It does not enact a new registration rule or prove a current closure notice. Pre-screening only checks published criteria; confirm current intake and official verification.",
      "ta": "குழு பதிவு வரம்பு முழுவதும் பயன்படுத்தப்பட்டதாகவும், நிலுவை மனுக்களுக்கு தெளிவான தகவல் தேவை எனவும் கூறுகிறது. இது புதிய பதிவு விதியோ நடப்பு மூடல் அறிவிப்போ அல்ல. முன் தகுதி ஆய்வு வெளியிட்ட விதிகளை மட்டுமே பார்க்கும்; நடப்பு பதிவு, அரசு உறுதி தேவை.",
      "hi": "समिति ने पंजीकरण सीमा पूरी होने और लंबित आवेदनों पर स्पष्ट जानकारी की जरूरत बताई। यह नया पंजीकरण नियम या वर्तमान बंद होने की सूचना नहीं। प्रारंभिक जाँच केवल प्रकाशित मानदंड देखती है; वर्तमान अवधि और सरकारी सत्यापन जाँचें।"
    },
    "preferredTopics": [
      "status"
    ]
  },
  {
    "scheme": "tn-bc-sewing-machine",
    "id": "bc-sewing-cuddalore-checklist",
    "topics": [
      "documents"
    ],
    "preferredTopics": [
      "documents"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "Cuddalore BC/MBC/DNC Motorized Sewing Machines row — documents to prepare",
    "checked": "2026-12-30",
    "summary": {
      "en": "Official applicant Aadhaar and family ration card; Tailoring training certificate; Applicable income, BC/MBC/DNC community and nativity certificates; Two applicant photographs (Cuddalore district list); Confirm current district form, repeat-benefit and other welfare exclusions with BC Welfare Officer. This is not the Social Welfare Sathiyavani sewing scheme.",
      "ta": "அரசு விண்ணப்பதாரர் ஆதார், குடும்ப அட்டை; தையல் பயிற்சிச் சான்று; பொருந்தும் வருமானம், BC/MBC/DNC சமூக மற்றும் பிறப்பிடச் சான்றுகள்; விண்ணப்பதாரரின் இரண்டு புகைப்படங்கள் (கடலூர் பட்டியல்); நடப்பு மாவட்ட படிவம், மீண்டும் உதவி, பிற நலத்திட்ட விலக்கு BC அலுவலரில் உறுதி. இது சமூக நல Sathiyavani திட்டம் அல்ல.",
      "hi": "सरकारी आवेदक आधार और परिवार राशन कार्ड; सिलाई प्रशिक्षण प्रमाणपत्र; लागू आय, BC/MBC/DNC समुदाय और मूल निवास प्रमाण; आवेदक के दो फोटो (कडलूर सूची); वर्तमान जिला फॉर्म, दोबारा लाभ व अन्य कल्याण अपवर्जन BC अधिकारी से जाँचें। यह समाज कल्याण सत्यवाणी मशीन योजना नहीं है।"
    }
  },
  {
    "scheme": "tn-rural-girls-incentive",
    "id": "rural-girls-cuddalore-checklist",
    "topics": [
      "documents"
    ],
    "preferredTopics": [
      "documents"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "Cuddalore Educational Incentive Scheme for Rural Girl Students MBC/DNC row — documents to prepare",
    "checked": "2026-12-30",
    "summary": {
      "en": "Student Aadhaar through official school/department and family ration card; Applicable parental income certificate and MBC/DNC community certificate; Nativity certificate (Cuddalore district list); School must confirm rural government/aided enrollment in Class III–VI, maximum two girls per family rule and relevant priority case; confirm any extra current district proof.",
      "ta": "அரசு பள்ளி/துறையில் மாணவி ஆதார், குடும்ப அட்டை; பொருந்தும் பெற்றோர் வருமானம் மற்றும் MBC/DNC சமூகச் சான்று; பிறப்பிடச் சான்று (கடலூர் பட்டியல்); கிராம அரசு/உதவி பெறும் பள்ளி III–VI சேர்க்கை, குடும்பத்தில் அதிகபட்சம் இரண்டு பெண் குழந்தை விதி, பொருந்தும் முன்னுரிமை பள்ளியில் உறுதி; கூடுதல் மாவட்ட ஆவணம் கேளுங்கள்.",
      "hi": "सरकारी स्कूल/विभाग में छात्रा का आधार और परिवार राशन कार्ड; लागू अभिभावक आय और MBC/DNC समुदाय प्रमाण; मूल निवास प्रमाण (कडलूर सूची); ग्रामीण सरकारी/सहायता प्राप्त स्कूल कक्षा III–VI, परिवार में अधिकतम दो बेटियों की शर्त और लागू प्राथमिकता स्कूल से पुष्टि; अतिरिक्त जिला प्रमाण पूछें।"
    }
  },
  {
    "scheme": "tn-disability-bus-concession",
    "id": "dis-bus-cuddalore-checklist",
    "topics": [
      "documents"
    ],
    "preferredTopics": [
      "documents"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "Cuddalore Differently Abled Persons Free Bus Travel Concession row — documents to prepare",
    "checked": "2026-12-30",
    "summary": {
      "en": "UDID card and Aadhaar, family ration card for official verification (Cuddalore district list); Employment or study certificate for the applicable travel route; the Cuddalore list excludes visually impaired people from that particular requirement; Ask District Differently Abled Welfare Officer to confirm the latest disability, vehicle type, route, distance and escort rules and any proof for treatment/training. Do not infer free travel for every route.",
      "ta": "UDID அட்டை, ஆதார், குடும்ப அட்டை (கடலூர் அரசு சரிபார்ப்பு பட்டியல்); பொருந்தும் பயணத்திற்கு வேலை/படிப்புச் சான்று; கடலூர் பட்டியலில் பார்வை மாற்றுத்திறனாளிகளுக்கு இந்த குறிப்பிட்ட சான்று விலக்கு; நடப்பு மாற்றுத்திறன், பேருந்து வகை, பயண வழி, தூரம், துணைவர் மற்றும் சிகிச்சை/பயிற்சி ஆதாரம் மாவட்ட அலுவலரில் உறுதி. எல்லா வழிகளும் இலவசம் எனக் கருத வேண்டாம்.",
      "hi": "UDID कार्ड, आधार और परिवार राशन कार्ड (कडलूर सरकारी सूची); लागू यात्रा के लिए काम या अध्ययन प्रमाण; कडलूर सूची में दृष्टिबाधित व्यक्ति इस विशेष आवश्यकता से मुक्त; नवीनतम दिव्यांगता, बस प्रकार, मार्ग, दूरी, सहायक और उपचार/प्रशिक्षण प्रमाण जिला अधिकारी से पुष्टि। सभी मार्ग मुफ्त न मानें।"
    }
  },
  {
    "scheme": "tn-vetri-illatharasi-home-garden",
    "id": "garden-portal-terms-eligibility",
    "topics": [
      "eligibility",
      "apply",
      "status",
      "documents"
    ],
    "preferredTopics": [
      "eligibility",
      "status",
      "documents"
    ],
    "url": "https://tnhorticulture.tn.gov.in/kit/public/page/terms?lang=en",
    "section": "State Horticulture Development Scheme terms, residence, own identity, home-only use, shade-net prerequisite and block target",
    "checked": "2026-12-30",
    "summary": {
      "en": "Official terms require permanent Tamil Nadu residence, own Aadhaar and personal mobile (never enter them in JanMitra), and own-home use without sale, rent or transfer. Terms say previous application for terrace/microgreens; the portal home says recipients only. Application without receipt needs official review. Each kit per-Aadhaar limit and block quota must be checked on the official portal; registrations stop when the block target is reached. The department verifies each registration, and payment is not guaranteed allotment. Beneficiary contribution and platform fee are payable on the official portal; kit collection in person. No gender or income restriction is specified in the portal terms; do not infer one.",
      "ta": "அரசு விதி: தமிழ்நாடு நிரந்தர வசிப்பு, சொந்த ஆதார், கைபேசி (JanMitraவில் அளிக்க வேண்டாம்), சொந்த வீட்டுப் பயன்பாடு; விற்பனை, வாடகை, மாற்றம் கூடாது. நிழல்வலைக்கு முன் மாடித்தோட்டம்/மைக்ரோகிரீன்ஸ் விண்ணப்பம் என விதி; முகப்பு பெற்றவர் மட்டும். விண்ணப்பித்து பெறாதவர் அரசு உறுதி. ஆதார் ஒன்றுக்கான வரம்பு, வட்டார ஒதுக்கீடு அரசு தளத்தில் உறுதி; இலக்கு எட்டினால் பதிவு நிற்கும். துறை சரிபார்க்கும்; பணம் செலுத்தினால் ஒதுக்கீடு உறுதி அல்ல. அரசு தளத்தில் பங்களிப்பு/சேவைக் கட்டணம்; நேரில் பெறவும். இவ்விதிகளில் பாலினம் அல்லது வருமான வரம்பு இல்லை; ஊகிக்க வேண்டாம்.",
      "hi": "सरकारी शर्तें: तमिलनाडु स्थायी निवास, अपना आधार व निजी मोबाइल (JanMitra में नंबर न दें), अपने घर में उपयोग, बिक्री/किराया/हस्तांतरण नहीं। शर्त पहले छत/माइक्रोग्रीन्स आवेदन, मुखपृष्ठ प्राप्तकर्ता ही। आवेदन किया पर नहीं मिली तो अधिकारी पुष्टि। आधार-प्रति किट सीमा व ब्लॉक कोटा सरकारी पोर्टल पर जाँचें; लक्ष्य पूरा होने पर पंजीकरण बंद। विभाग सत्यापन करता है; भुगतान आवंटन की गारंटी नहीं। सरकारी पोर्टल पर अंशदान व मंच शुल्क; किट स्वयं लें। शर्तों में लिंग या आय सीमा नहीं बताई गई; अनुमान न लगाएँ।"
    }
  },
  {
    "scheme": "tn-vetri-illatharasi-home-garden",
    "id": "garden-portal-fee-collection",
    "topics": [
      "fee",
      "benefit",
      "apply",
      "status"
    ],
    "preferredTopics": [
      "fee",
      "apply"
    ],
    "url": "https://tnhorticulture.tn.gov.in/kit/public/page/terms?lang=en",
    "section": "Terms: contribution, platform fee and block approval; subsidy paid to supplier",
    "checked": "2026-12-30",
    "summary": {
      "en": "Beneficiary contribution and platform fee are payable on the official gateway; each registration is verified by the block, not guaranteed. Collect approved kits in person; subsidy goes to supplier, not the citizen as cash. Check kit-specific current cost, limit and allocation.",
      "ta": "பங்களிப்பு, இணைய சேவைக் கட்டணம் அரசு நுழைவாயிலில்; வட்டார ஆய்வு செய்யும், ஒதுக்கீடு உறுதி அல்ல. ஒப்புதல் கிட் நேரில்; மானியம் விற்பனையாளருக்கு, ரொக்கமாக அல்ல. தொகுப்பு விலை, வரம்பு, நடப்பு ஒதுக்கீடு உறுதி.",
      "hi": "अंशदान व मंच शुल्क सरकारी गेटवे पर; ब्लॉक सत्यापन, आवंटन निश्चित नहीं। मंजूर किट स्वयं लें; सब्सिडी आपूर्तिकर्ता को, नागरिक को नकद नहीं। किट कीमत, सीमा व वर्तमान आवंटन जाँचें।"
    }
  },
  {
    "scheme": "tn-vetri-illatharasi-home-garden",
    "id": "garden-portal-refund",
    "topics": [
      "fee",
      "status"
    ],
    "url": "https://tnhorticulture.tn.gov.in/kit/public/page/refund?lang=en",
    "section": "Department cancellation/refund policy",
    "checked": "2026-12-30",
    "summary": {
      "en": "The contribution for rejected/unapproved quantities is refundable under the official policy excluding non-refundable platform fees. Cancellation before approval is through block officer with registration and transaction references; after approval or issue, cancellation/refund is not allowed. Check policy before payment.",
      "ta": "நிராகரிக்கப்பட்ட/ஒப்புதல் இல்லாத அளவின் பங்களிப்பு அரசு விதிப்படி திரும்பும்; சேவைக் கட்டணம் திரும்பாது. ஒப்புதலுக்கு முன் பதிவெண்/பரிவர்த்தனை விவரத்துடன் வட்டார அலுவலர்; ஒப்புதல்/வழங்கலுக்குப் பின் ரத்து/பணத்திருப்பம் இல்லை. கட்டணத்திற்கு முன் விதி பாருங்கள்.",
      "hi": "अस्वीकृत/अमंजूर मात्रा का अंशदान सरकारी नीति के अनुसार वापस होता है, गैर-वापसी मंच शुल्क छोड़कर। मंजूरी पहले पंजीकरण/लेनदेन संदर्भ से ब्लॉक अधिकारी; मंजूरी/वितरण के बाद रद्द/रिफंड नहीं। भुगतान से पहले नीति पढ़ें।"
    }
  },
  {
    "scheme": "tn-vetri-illatharasi-home-garden",
    "id": "garden-shade-receipt-conflict",
    "topics": [
      "eligibility",
      "apply"
    ],
    "url": "https://tnhorticulture.tn.gov.in/kit/public/",
    "section": "Official application home, kit 7 (shade net); compare Terms & Conditions",
    "checked": "2026-12-30",
    "summary": {
      "en": "Kit 7 is labelled for terrace garden or microgreens kit recipients; the registration terms say a prior application. Do not treat pending application alone as verified access. Ask the block horticulture officer.",
      "ta": "தொகுப்பு 7 மாடித்தோட்டம்/மைக்ரோகிரீன்ஸ் பெற்றவர்களுக்கு என முகப்பு; விதி முன் விண்ணப்பம் என்கிறது. நிலுவை விண்ணப்பம் மட்டும் உறுதியான தகுதி அல்ல. வட்டார தோட்டக்கலை அலுவலர் உறுதி.",
      "hi": "मुखपृष्ठ किट 7 छत/माइक्रोग्रीन्स प्राप्तकर्ताओं की बताता है; पंजीकरण शर्त पहले आवेदन कहती है। लंबित आवेदन से पात्रता पुष्ट नहीं; ब्लॉक बागवानी अधिकारी से जाँचें।"
    }
  },
  {
    "scheme": "pm-fasal-bima",
    "id": "pmfby-eligibility-2026",
    "topics": [
      "eligibility"
    ],
    "url": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2304549&lang=1&reg=48",
    "section": "PIB 29 Aug 2026, inclusive coverage",
    "checked": "2026-12-30",
    "summary": {
      "en": "PIB 29 Aug 2026 confirms insurable interest, state-accepted land/tenure/sowing evidence, notified crop/area and enrolment timeframe. Insurer must verify specific crop, plot, season, premium, policy/duplicate status and current state rules; matching conditions does not mean the crop is insured or a claim is approved. Loan is not an eligibility requirement; opt-in/out and existing coverage should be checked with bank.",
      "ta": "29 ஆகஸ்ட் 2026 PIB: பயிரில் பொருளாதார இழப்பு உரிமை, மாநிலம் ஏற்கும் நில/குத்தகை/விதைப்பு ஆதாரம், அறிவிக்கப்பட்ட பயிர்/பகுதி, பதிவுக் காலம். பயிர், நிலம், பருவம், பிரீமியம், பாலிசி/இரட்டைப் பதிவு, நடப்பு விதி காப்பீட்டாளர் உறுதி; தகுதி பொருந்துவது காப்பீடு/கோரிக்கை ஒப்புதல் அல்ல. கடன் கட்டாயத் தகுதி இல்லை; வங்கியில் தேர்வு/பதிவு உறுதி.",
      "hi": "29 अगस्त 2026 PIB: आर्थिक बीमा हित, राज्य-मान्य भूमि/किराया/बुवाई प्रमाण, अधिसूचित फसल/क्षेत्र व नामांकन अवधि। बीमाकर्ता फसल, भूमि, मौसम, प्रीमियम, पॉलिसी/दोहरा आवेदन और वर्तमान राज्य नियम जाँचे। मानदंड का मेल बीमा या दावा मंजूरी नहीं। ऋण अनिवार्य नहीं; बैंक से विकल्प/मौजूदा कवरेज जाँचें।"
    },
    "preferredTopics": [
      "eligibility"
    ]
  },
  {
    "scheme": "pm-fasal-bima",
    "id": "pmfby-current-operation",
    "topics": [
      "status",
      "benefit"
    ],
    "url": "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2353221&lang=1&reg=48",
    "section": "PIB 22 Dec 2026, risk cover for notified crops/areas",
    "checked": "2026-12-30",
    "summary": {
      "en": "Voluntary crop insurance for farmers, including eligible tenant farmers and sharecroppers, with financial interest in a notified crop and area during the notified season. Farmer premium and electronic enrolment must be completed within applicable official timelines. 2026–27 programme continues; exact crop, area, premium, insurer and closing date depend on the state notification. This is not an unconditional cash grant or coverage for past losses.",
      "ta": "அறிவிக்கப்பட்ட பயிர், பகுதி, பருவத்தில் பொருளாதார இழப்பு ஏற்படக்கூடிய விவசாயி (தகுதியான குத்தகை, பங்குச் சாகுபடியாளரும்) விருப்பப் பயிர்க் காப்பீடு. அரசு காலத்திற்குள் விவசாயி பிரீமியம், இணையப் பதிவு. 2026–27 திட்டம் தொடர்கிறது; பயிர், பகுதி, பிரீமியம், காப்பீட்டாளர், கடைசி நாள் மாநில அறிவிப்பைப் பொறுத்தது. நிபந்தனையற்ற ரொக்கம்/பழைய இழப்புக்கான காப்பீடு அல்ல.",
      "hi": "अधिसूचित फसल, क्षेत्र व मौसम में आर्थिक हित वाले किसानों, पात्र किरायेदार व बटाईदारों सहित, के लिए स्वैच्छिक फसल बीमा। किसान प्रीमियम व इलेक्ट्रॉनिक पंजीकरण निर्धारित अवधि में। 2026–27 योजना जारी; फसल, क्षेत्र, प्रीमियम, बीमाकर्ता व अंतिम तिथि राज्य अधिसूचना पर। यह बिना शर्त नकद सहायता या पुरानी हानि का बीमा नहीं।"
    }
  },
  {
    "scheme": "pm-fasal-bima",
    "id": "pmfby-docs-guidelines",
    "topics": [
      "documents"
    ],
    "url": "https://pmfby.gov.in/pdf/Revised_Operational_Guidelines.pdf#page=79",
    "section": "Operational guidelines, section 35.10 enrolment evidence; confirm current state-specific notification",
    "checked": "2026-12-30",
    "summary": {
      "en": "Current notified crop, plot/land record and crop area; tenant/sharecropper: applicable state-accepted tenancy, cultivation or other proof (ownership is not universally required); Sowing certificate or self-declaration of intended crop as permitted by the current state notification; Official registration identity (Aadhaar or applicable enrolment proof under guidelines), mobile and bank passbook/IFSC; give numbers only to the official bank/CSC/portal; Current premium and enrolment receipt; verify crop, area, season, insurer and deadline. The detailed list and identity alternatives depend on state notification; no universal complete current checklist.",
      "ta": "நடப்பு அறிவித்த பயிர், நிலப் பதிவு/பரப்பு; குத்தகை/பங்குச் சாகுபடிக்கு மாநிலம் ஏற்கும் குத்தகை, சாகுபடி அல்லது பிற சான்று (நில உரிமை எல்லோருக்கும் கட்டாயமல்ல); நடப்பு மாநில அறிவிப்பின்படி விதைத்த சான்று அல்லது விதைக்க உள்ள பயிர் சுய உறுதி; அரசு பதிவுக்கான அடையாளம் (வழிகாட்டிப்படி ஆதார்/பொருந்தும் பதிவுச் சான்று), கைபேசி, வங்கி புத்தகம்/IFSC; எண்களை அரசு வங்கி/CSC/தளத்தில் மட்டும் அளிக்கவும்; நடப்பு பிரீமியம், பதிவுச் ரசீது; பயிர், பரப்பு, பருவம், காப்பீட்டாளர், கடைசி நாள் உறுதி. முழுப் பட்டியல், மாற்று ID மாநில அறிவிப்பைப் பொறுத்தது.",
      "hi": "वर्तमान अधिसूचित फसल, भूमि रिकॉर्ड/क्षेत्रफल; किरायेदार/बटाईदार के लिए राज्य-मान्य किराया, खेती या अन्य प्रमाण (सभी को स्वामित्व अनिवार्य नहीं); राज्य अधिसूचना के अनुसार बुवाई प्रमाण या प्रस्तावित फसल की स्वघोषणा; सरकारी पहचान (निर्देश अनुसार आधार/लागू नामांकन प्रमाण), मोबाइल व बैंक पासबुक/IFSC; नंबर केवल सरकारी बैंक/CSC/पोर्टल में दें; वर्तमान प्रीमियम व पंजीकरण रसीद; फसल, क्षेत्र, मौसम, बीमाकर्ता व अंतिम तिथि जाँचें। पूरा दस्तावेज सूची व पहचान विकल्प राज्य अधिसूचना पर निर्भर।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "pm-fasal-bima",
    "id": "pmfby-official-register",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://www.pmfby.gov.in/farmerRegistrationForm",
    "section": "Official farmer registration form, last updated Dec 25 2026",
    "checked": "2026-12-30",
    "summary": {
      "en": "Government farmer registration requests identity, state/location and bank information; farmer should only use the official portal or approved assisted route. No payment or ID is collected by JanMitra. Confirm current crop notification and insurer.",
      "ta": "அரசு விவசாயி பதிவில் அடையாளம், மாநிலம்/இடம், வங்கி விவரம் கேட்கப்படுகிறது; அரசு தளம் அல்லது அங்கீகரித்த உதவி வழி மட்டும். JanMitra பணம்/ID பெறாது. நடப்பு பயிர் அறிவிப்பு/காப்பீட்டாளர் உறுதி.",
      "hi": "सरकारी किसान पंजीकरण में पहचान, राज्य/स्थान व बैंक जानकारी माँगी जाती है; सरकारी पोर्टल या अधिकृत सहायता मार्ग ही। JanMitra भुगतान/ID नहीं लेता। वर्तमान फसल अधिसूचना व बीमाकर्ता जाँचें।"
    }
  },
  {
    "scheme": "pm-fasal-bima",
    "id": "pmfby-application-lms",
    "topics": [
      "apply"
    ],
    "url": "https://pmfby.gov.in/lms/",
    "section": "Official LMS farmer self-enrolment and Crop Insurance Mobile App tutorial catalogue",
    "checked": "2026-12-30",
    "summary": {
      "en": "Official LMS lists a Hindi NCIP farmer self-enrolment course and a step-by-step PMFBY mobile app tutorial. The course page may require registration/login; direct media playback has not been verified. Check current notification and apply via official Farmer Corner, not a training course as the actual submission.",
      "ta": "அரசு LMS-ல் இந்தி NCIP விவசாயி சுய பதிவு பாடம் மற்றும் PMFBY கைபேசி செயலி படிப்படியான வழிகாட்டி உள்ளது. பாடத்திற்கு பதிவு/உள்நுழைவு தேவைப்படலாம்; நேரடி வீடியோ இயக்கம் உறுதி இல்லை. நடப்பு அறிவிப்பு உறுதி செய்து அரசு Farmer Corner வழி உண்மையான விண்ணப்பம்; பயிற்சி பாடம் விண்ணப்பம் அல்ல.",
      "hi": "सरकारी LMS में हिन्दी NCIP किसान स्वयं-नामांकन पाठ्यक्रम और PMFBY मोबाइल ऐप चरणबद्ध ट्यूटोरियल है। पाठ्यक्रम में पंजीकरण/लॉगिन लग सकता है; प्रत्यक्ष वीडियो प्लेबैक पुष्ट नहीं। वर्तमान अधिसूचना जाँचें और सरकारी Farmer Corner से वास्तविक आवेदन करें, प्रशिक्षण को आवेदन न मानें।"
    }
  },
  {
    "scheme": "tn-micro-irrigation",
    "id": "pdmc-docs-krishnagiri",
    "topics": [
      "documents"
    ],
    "url": "https://krishnagiri.nic.in/scheme/pradhan-mantri-krishi-sinchayee-yojana/",
    "section": "Krishnagiri district PMKSY How To Apply checklist; confirm current district/component requirements",
    "checked": "2026-12-30",
    "summary": {
      "en": "Krishnagiri district published checklist: Chitta and Adangal (land/cultivation records), FMB sketch and Aadhaar.; Three passport-size photographs.; Soil and water test reports for cultivation-related components.; Small and marginal farmers: SF/MF certificate, if claiming that category.; Lessee: water and land lease documents (Krishnagiri checklist specifies registered seven-year lease). Confirm current district/component requirements with the officer before purchase.",
      "ta": "கிருஷ்ணகிரி மாவட்ட அரசு பட்டியல்: சிட்டா, அடங்கல், நில அளவை வரைபடம் (FMB), ஆதார்.; பாஸ்போர்ட் அளவு புகைப்படங்கள் மூன்று.; சாகுபடி தொடர்பான இனங்களுக்கு மண், நீர் பரிசோதனை அறிக்கை.; சிறு/குறு விவசாயி மானிய வகை கோரினால் சிறு/குறு விவசாயி சான்று.; குத்தகை விவசாயி: நீர் மற்றும் நிலக் குத்தகை ஆவணம் (கிருஷ்ணகிரி பட்டியலில் ஏழு ஆண்டு பதிவு குத்தகை). வாங்குமுன் இப்போதைய மாவட்ட/இன விதிகளை அலுவலரிடம் உறுதிசெய்யுங்கள்.",
      "hi": "कृष्णागिरि जिला प्रकाशित सूची: चिट्टा, अडंगल, भूमि माप नक्शा (FMB) और आधार।; तीन पासपोर्ट आकार के फोटो।; खेती संबंधी घटकों के लिए मिट्टी व जल परीक्षण रिपोर्ट।; लघु/सीमांत किसान श्रेणी का लाभ लेने के लिए SF/MF प्रमाणपत्र।; पट्टेदार: जल व भूमि पट्टा रिकॉर्ड (कृष्णागिरि सूची में सात वर्ष का पंजीकृत पट्टा)। खरीद से पहले वर्तमान जिला/घटक की शर्तें अधिकारी से जाँचें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-micro-irrigation",
    "id": "pdmc-docs-tiruvarur",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tiruvarur.nic.in/farmers-to-get-up-to-100-micro-irrigation-water-management-subsidies-in-our-district/",
    "section": "Tiruvarur district current notice, registration route",
    "checked": "2026-12-30",
    "summary": {
      "en": "Tiruvarur district notice directs eligible farmers with Chitta, Adangal and Aadhaar to their block Assistant Director of Agriculture. This is the district notice, not an exhaustive statewide checklist.",
      "ta": "திருவாரூர் மாவட்ட அறிவிப்பில் தகுதியான விவசாயி சிட்டா, அடங்கல், ஆதாருடன் வட்டார வேளாண்மை உதவி இயக்குநரை அணுக வேண்டும். மாநில முழுப் பட்டியல் எனக் கருத வேண்டாம்.",
      "hi": "तिरुवारूर जिला सूचना में पात्र किसान चिट्टा, अडंगल, आधार लेकर ब्लॉक सहायक कृषि निदेशक जाएँ। यह जिले की सूचना है, पूरे राज्य की पूर्ण सूची नहीं।"
    }
  },
  {
    "scheme": "pm-fasal-bima",
    "id": "pmfby-erode-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://erode.nic.in/departments/agriculture/",
    "section": "Erode district agriculture department: crop insurance registration",
    "checked": "2026-12-30",
    "summary": {
      "en": "Erode district guidance lists Aadhaar, Adangal/Chitta, bank passbook, registration form and proposal form; enrol at authorised cooperative/commercial banks or CSC. This is a Tamil Nadu district example, not a universal national list. Check current local crop notification and accepted tenancy proof.",
      "ta": "ஈரோடு மாவட்ட பயிர்க் காப்பீட்டுப் பதிவுக்கு ஆதார், அடங்கல்/சிட்டா, வங்கிப் புத்தகம், பதிவுப் படிவம், முன்மொழிவுப் படிவம். அங்கீகரித்த கூட்டுறவு/வணிக வங்கி அல்லது CSC. இது மாவட்ட உதாரணம்; நாடு முழுப் பட்டியல் அல்ல. நடப்பு பயிர் அறிவிப்பு, குத்தகை ஆதாரத்தை உறுதி செய்யுங்கள்.",
      "hi": "ईरोड जिला फसल बीमा नामांकन सूची में आधार, अडंगल/चिट्टा, बैंक पासबुक, पंजीकरण व प्रस्ताव फॉर्म हैं; अधिकृत सहकारी/वाणिज्यिक बैंक या CSC से आवेदन करें। यह तमिलनाडु जिले का उदाहरण है, राष्ट्रीय सूची नहीं। वर्तमान फसल अधिसूचना व पट्टा प्रमाण जाँचें।"
    }
  },
  {
    "scheme": "kl-sthree-suraksha",
    "id": "sthree-current-eligibility",
    "topics": [
      "eligibility",
      "benefit",
      "status"
    ],
    "url": "https://vengadpanchayat.lsgkerala.gov.in/en/page/sthree-suraksha-pension",
    "section": "Vengad Grama Panchayat official scheme page, updated 15 Dec 2026",
    "checked": "2026-12-30",
    "summary": {
      "en": "Official December 2026 panchayat page describes ₹1,000 monthly for women including trans women, aged 35–60, permanent Kerala residents with AAY yellow or PHH pink ration cards. Excludes other pensions and permanent/contract government employment. It does not define the exact age-60 cut-off.",
      "ta": "டிசம்பர் 2026 உள்ளாட்சி அரசு தகவல்: கேரள நிரந்தர வசிப்பவரான பெண்/திருநங்கை 35–60 வயது, AAY மஞ்சள்/PHH இளஞ்சிவப்பு அட்டை; மாதம் ₹1,000. பிற ஓய்வூதியம், அரசு நிரந்தர/ஒப்பந்த பணி விலக்கு. 60 வயது சரியான எல்லை தனியே விளக்கப்படவில்லை.",
      "hi": "दिसंबर 2026 पंचायत सूचना: केरल की स्थायी निवासी महिला/ट्रांस महिला आयु 35–60, AAY पीला/PHH गुलाबी कार्ड; ₹1,000 प्रति माह। अन्य पेंशन और सरकारी स्थायी/अनुबंध नौकरी अपवर्जित। ठीक 60 की सीमा अलग से स्पष्ट नहीं।"
    },
    "preferredTopics": [
      "eligibility",
      "status"
    ]
  },
  {
    "scheme": "kl-sthree-suraksha",
    "id": "sthree-gov-exclusions",
    "topics": [
      "eligibility"
    ],
    "url": "https://kerala.gov.in/articledetail/MTAwOTE0OTc4Ni4wNA%3D%3D/utttt",
    "section": "Kerala state scheme article updated 18 May 2026, exclusions and annual mustering",
    "checked": "2026-12-30",
    "summary": {
      "en": "State article excludes recipients of other welfare pensions including widow, unmarried women, disability, service, family or EPF pensions, and permanent or contract central/state government or government-owned institutional employees. Annual Aadhaar mustering is required; benefit cannot be inherited. Local body verifies current records.",
      "ta": "மாநில அரசு கட்டுரை: பிற நல ஓய்வூதியம் (விதவை, திருமணமாகாதோர், மாற்றுத்திறன், சேவை, குடும்ப, EPF), மத்திய/மாநில அரசு அல்லது அரசு நிறுவன நிரந்தர/ஒப்பந்த பணி விலக்கு. ஆண்டுதோறும் ஆதார் மஸ்டரிங்; வாரிசுக்கு மாற்றமில்லை. உள்ளாட்சி சரிபார்க்கும்.",
      "hi": "राज्य सूचना में अन्य कल्याण पेंशन (विधवा, अविवाहित महिला, दिव्यांग, सेवा, परिवार, EPF) और केंद्र/राज्य सरकार या सरकारी संस्थान की स्थायी/अनुबंध नौकरी अपवर्जित। वार्षिक आधार मस्टरिंग जरूरी; लाभ विरासत में नहीं जाता। स्थानीय निकाय सत्यापन करता है।"
    }
  },
  {
    "scheme": "kl-sthree-suraksha",
    "id": "sthree-documents",
    "topics": [
      "documents"
    ],
    "url": "https://kerala.gov.in/articledetail/MTAwOTE0OTc4Ni4wNA%3D%3D/utttt",
    "section": "Kerala state official scheme article age evidence, bank and declaration",
    "checked": "2026-12-30",
    "summary": {
      "en": "State article specifies one age proof (birth or school certificate, driving licence, passport; medical officer certificate if alternatives unavailable), bank account and IFSC, Aadhaar details and self-attested declaration. Yellow/pink ration card is an eligibility condition. Provide identifiers only to the official portal.",
      "ta": "மாநில அரசு: வயது சான்று ஒன்று (பிறப்பு/பள்ளி சான்று, ஓட்டுநர் உரிமம், கடவுச்சீட்டு; இல்லையெனில் மருத்துவர் சான்று), வங்கி கணக்கு/IFSC, ஆதார் விவரம், சுய சான்றளித்த உறுதிமொழி. மஞ்சள்/இளஞ்சிவப்பு அட்டை தகுதி நிபந்தனை. எண்கள் அரசு தளத்தில் மட்டும்.",
      "hi": "राज्य सूचना: एक आयु प्रमाण (जन्म/स्कूल प्रमाणपत्र, ड्राइविंग लाइसेंस, पासपोर्ट; विकल्प अनुपलब्ध हों तो चिकित्सा अधिकारी प्रमाणपत्र), बैंक खाता/IFSC, आधार विवरण व स्व-प्रमाणित घोषणा। पीला/गुलाबी राशन कार्ड पात्रता शर्त। नंबर केवल सरकारी पोर्टल में दें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "kl-sthree-suraksha",
    "id": "sthree-application",
    "topics": [
      "apply"
    ],
    "url": "https://cdn.ksmart.lsgkerala.gov.in/sthree_suraksha/Sthree_Suraksha_Citizen_Readme.pdf",
    "section": "Official K-SMART citizen guide pp2, 8–10: application and review",
    "checked": "2026-12-30",
    "summary": {
      "en": "Open K-SMART citizen portal, sign in and select Sthree Suraksha under new applications.; Choose the local body of permanent residence, validate Aadhaar and ration card, complete employment and bank details; upload age proof and photo.; Review eligibility answers and declaration, submit only through the official portal and save the acknowledgement. Local secretary verifies eligibility.",
      "ta": "K-SMART குடிமக்கள் தளத்தில் உள்நுழைந்து புதிய விண்ணப்பத்தில் Sthree Suraksha தேர்வு.; நிரந்தர வசிப்பிட உள்ளாட்சி தேர்வு, ஆதார்/குடும்ப அட்டை உறுதி, பணி/வங்கி விவரம்; வயது சான்று மற்றும் புகைப்படம் பதிவேற்றம்.; தகுதி பதில்கள்/உறுதிமொழி சரிபார்த்து அரசு தளத்தில் மட்டும் சமர்ப்பித்து ரசீது சேமிக்கவும். உள்ளாட்சி செயலர் உறுதி செய்வார்.",
      "hi": "K-SMART नागरिक पोर्टल में लॉगिन कर नए आवेदन में Sthree Suraksha चुनें।; स्थायी निवास का स्थानीय निकाय चुनें, आधार/राशन कार्ड सत्यापित करें, नौकरी/बैंक विवरण भरें; आयु प्रमाण व फोटो अपलोड करें।; पात्रता उत्तर व घोषणा जाँचें, केवल सरकारी पोर्टल पर जमा कर पावती रखें। स्थानीय सचिव सत्यापन करेंगे।"
    },
    "preferredTopics": [
      "apply"
    ]
  },
  {
    "scheme": "kl-sthree-suraksha",
    "id": "sthree-portal-checks",
    "topics": [
      "eligibility",
      "documents"
    ],
    "url": "https://cdn.ksmart.lsgkerala.gov.in/sthree_suraksha/Sthree_Suraksha_Citizen_Readme.pdf#page=9",
    "section": "Official K-SMART manual age proof/photo and daily wage, NPS checks",
    "checked": "2026-12-30",
    "summary": {
      "en": "Official form asks pension types including NPS, Kerala residence and government employment including daily wage. Upload age proof and photo; official confirmation is needed for daily wage conflict, and no ID values are sent by JanMitra.",
      "ta": "அரசு படிவத்தில் NPS உட்பட ஓய்வூதியம், கேரள வசிப்பு, அரசு தினக்கூலி பணியும் கேட்கப்படுகிறது. வயது சான்று, புகைப்படம் பதிவேற்றம். தினக்கூலி விதிக்கு அலுவலர் உறுதி; JanMitra அடையாள எண்களை அனுப்பாது.",
      "hi": "सरकारी फॉर्म NPS सहित पेंशन, केरल निवास व सरकारी दिहाड़ी सहित नौकरी पूछता है। आयु प्रमाण व फोटो अपलोड करें। दिहाड़ी शर्त अधिकारी से जाँचें; JanMitra पहचान नंबर नहीं भेजता।"
    }
  },
  {
    "scheme": "tn-nhis-employee-2026",
    "id": "nhis-employee-2026-claim-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.dcidmprd.karuvoolam.tn.gov.in/documents/45087/48262/G.O.Ms.No.122%2B-%2BNHIS%2B2026.pdf/defc39e5-b100-b071-f5c4-9f9571b512ea?download=true&t=1782732834624",
    "section": "G.O.122, Annexure I, clause 16(1)–(4), printed pp.24–25; hospitalization reimbursement checklist",
    "checked": "2026-12-30",
    "summary": {
      "en": "Reimbursement only: IFHRMS ID card and prescribed insurer/TPA claim form.; Original discharge summary, final hospital bill, numbered payment receipts and complete itemized hospital bill.; Copies of investigations and corresponding reports. Submit official documents only to the designated authorities; do not upload medical records to JanMitra.",
      "ta": "மருத்துவச் செலவு திரும்பப்பெற மட்டும்: IFHRMS அடையாள அட்டை, காப்பீட்டு நிறுவனம்/TPA கோரும் படிவம்.; மருத்துவமனை விடுவிப்பு சுருக்கம், இறுதி பில், எண்ணிடப்பட்ட பண ரசீதுகள், முழு செலவுப் பிரிவு பில் — அசல்.; பரிசோதனை மற்றும் அதற்கான அறிக்கைகளின் நகல்கள். அரசு அலுவலகத்தில் மட்டும் அளிக்கவும்; JanMitraவில் மருத்துவப் பதிவுகளை பதிவேற்ற வேண்டாம்.",
      "hi": "केवल प्रतिपूर्ति: IFHRMS पहचान कार्ड और बीमाकर्ता/TPA का निर्धारित दावा फॉर्म।; मूल डिस्चार्ज सारांश, अंतिम अस्पताल बिल, क्रमांकित भुगतान रसीदें और मदवार अस्पताल बिल।; जांचों और संबंधित रिपोर्ट की प्रतियां। केवल अधिकृत कार्यालय में जमा करें; JanMitra में मेडिकल रिकॉर्ड अपलोड न करें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-nhis-employee-2026",
    "id": "nhis-employee-2026-claim-route",
    "topics": [
      "apply"
    ],
    "url": "https://www.dcidmprd.karuvoolam.tn.gov.in/documents/45087/48262/G.O.Ms.No.122%2B-%2BNHIS%2B2026.pdf/defc39e5-b100-b071-f5c4-9f9571b512ea?download=true&t=1782732834624",
    "section": "G.O.122, Annexure I, clause 16(1)–(4), printed pp.24–25; hospitalization reimbursement checklist",
    "checked": "2026-12-30",
    "summary": {
      "en": "For eligible reimbursement, submit to the Drawing and Disbursing Officer (DDO) within 60 days of discharge, or 90 days for specified Annexure IA illnesses. DDO forwards to the Grievance Redressal Officer; eligible expense and emergency/non-network conditions are reviewed. This is not a universal reimbursement entitlement.",
      "ta": "தகுதியான மருத்துவச் செலவு திரும்பப்பெற, விடுவிப்பிலிருந்து 60 நாளுக்குள் DDOவிடம் சமர்ப்பிக்கவும்; இணைப்பு IA குறிப்பிட்ட நோய்களுக்கு 90 நாள். DDO குறைதீர்ப்பு அலுவலருக்கு அனுப்புவார்; உரிய செலவு, அவசர/வலையமைப்பிற்கு வெளியேயான சிகிச்சை நிபந்தனை சரிபார்க்கப்படும். அனைத்துச் செலவுக்கும் உறுதி இல்லை.",
      "hi": "पात्र प्रतिपूर्ति हेतु डिस्चार्ज से 60 दिन में DDO को दावा दें; Annexure IA की निर्दिष्ट बीमारियों के लिए 90 दिन। DDO शिकायत निवारण अधिकारी को भेजता है; पात्र खर्च और आपात/गैर-नेटवर्क शर्तें जांची जाती हैं। सभी खर्च की गारंटी नहीं।"
    },
    "preferredTopics": [
      "apply"
    ]
  },
  {
    "scheme": "tn-nhis-pensioner-2026",
    "id": "nhis-pensioner-2026-claim-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.karuvoolam.tn.gov.in/documents/45087/226865733/G.O%2B123%2B%26%2BAnnexure%2BA.pdf/dd3db5b1-603b-9def-0f5b-50c4c84fbfdb?t=1784195481365",
    "section": "G.O.123, Annexure I, clause 16(1)–(4), printed pp.29–30; hospitalization reimbursement checklist",
    "checked": "2026-12-30",
    "summary": {
      "en": "Reimbursement only: IFHRMS ID number and prescribed insurer/TPA claim form; give identifiers only to the official authority.; Original discharge summary, final hospital bill with charge details and numbered payment receipts.; Copies of investigations and corresponding reports. Submit official documents only to the designated authorities; do not upload medical records to JanMitra.",
      "ta": "மருத்துவச் செலவு திரும்பப்பெற மட்டும்: IFHRMS அடையாள எண், காப்பீட்டு நிறுவனம்/TPA கோரும் படிவம்; அடையாள எண்ணை அரசு அலுவலகத்தில் மட்டும் அளிக்கவும்.; மருத்துவமனை விடுவிப்பு சுருக்கம், கட்டண விவரத்துடன் இறுதி பில், எண்ணிடப்பட்ட பண ரசீதுகள் — அசல்.; பரிசோதனை மற்றும் அதற்கான அறிக்கைகளின் நகல்கள். அரசு அலுவலகத்தில் மட்டும் அளிக்கவும்; JanMitraவில் மருத்துவப் பதிவுகளை பதிவேற்ற வேண்டாம்.",
      "hi": "केवल प्रतिपूर्ति: IFHRMS पहचान नंबर और बीमाकर्ता/TPA का निर्धारित दावा फॉर्म; नंबर केवल अधिकृत अधिकारी को दें।; मूल डिस्चार्ज सारांश, शुल्क विवरण सहित अंतिम अस्पताल बिल तथा क्रमांकित भुगतान रसीदें।; जांचों और संबंधित रिपोर्ट की प्रतियां। केवल अधिकृत कार्यालय में जमा करें; JanMitra में मेडिकल रिकॉर्ड अपलोड न करें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-nhis-pensioner-2026",
    "id": "nhis-pensioner-2026-claim-route",
    "topics": [
      "apply"
    ],
    "url": "https://www.karuvoolam.tn.gov.in/documents/45087/226865733/G.O%2B123%2B%26%2BAnnexure%2BA.pdf/dd3db5b1-603b-9def-0f5b-50c4c84fbfdb?t=1784195481365",
    "section": "G.O.123, Annexure I, clause 16(1)–(4), printed pp.29–30; hospitalization reimbursement checklist",
    "checked": "2026-12-30",
    "summary": {
      "en": "For eligible reimbursement, submit to the Pension Disbursing Officer (TO/PPO) within 60 days of discharge, or 90 days for specified Annexure IA illnesses. The pension office verifies and uploads the claim. Eligible expense and emergency/non-network conditions are reviewed; no automatic approval.",
      "ta": "தகுதியான மருத்துவச் செலவு திரும்பப்பெற, விடுவிப்பிலிருந்து 60 நாளுக்குள் ஓய்வூதியம் வழங்கும் அலுவலரிடம் (TO/PPO) சமர்ப்பிக்கவும்; இணைப்பு IA குறிப்பிட்ட நோய்களுக்கு 90 நாள். அலுவலகம் சரிபார்த்து பதிவேற்றும். உரிய செலவு, அவசர/வலையமைப்பிற்கு வெளியேயான சிகிச்சை நிபந்தனை சரிபார்க்கப்படும்; தானியங்கி ஒப்புதல் இல்லை.",
      "hi": "पात्र प्रतिपूर्ति हेतु डिस्चार्ज से 60 दिन में पेंशन संवितरण अधिकारी (TO/PPO) को दावा दें; Annexure IA की निर्दिष्ट बीमारियों के लिए 90 दिन। पेंशन कार्यालय दावा जांचकर अपलोड करता है। पात्र खर्च और आपात/गैर-नेटवर्क शर्तें जांची जाती हैं; स्वतः मंजूरी नहीं।"
    },
    "preferredTopics": [
      "apply"
    ]
  },
  {
    "scheme": "rj-palanhar",
    "id": "rj-pal-docs-caregiver-child",
    "topics": [
      "documents"
    ],
    "url": "https://sje.rajasthan.gov.in/siteadmin/Uploads/202402061159256361.pdf",
    "section": "Rajasthan SJE Palanhar official required documents, pp.1–2; caregiver/child records and exemptions",
    "checked": "2026-12-30",
    "summary": {
      "en": "Caregiver Jan Aadhaar card.; Rajasthan domicile, ration card or voter ID to establish residency or three-year residence. The document list exempts BPL/Aastha/AAY, specified pensioners and PDS beneficiaries from this separate proof.; Evidence annual caregiver family income does not exceed ₹1.2 lakh. BPL/Aastha/AAY and listed pensioner/certificate categories have a separate-proof exemption; verify applicability, not automatic eligibility.; Child Aadhaar and linkage to caregiver Jan Aadhaar.; Applicable Anganwadi enrolment or school attendance certificate; school proof is not needed if Shala Darpan verification succeeds.",
      "ta": "பராமரிப்பாளர் ஜன் ஆதார் அட்டை.; ராஜஸ்தான் குடியிருப்பு அல்லது மூன்று ஆண்டு வசிப்பு சான்றுக்கு இருப்பிடச் சான்று, குடும்ப அட்டை அல்லது வாக்காளர் அட்டை. BPL/ஆஸ்தா/அந்தியோதய அட்டை, குறிப்பிட்ட ஓய்வூதியர், PDS பயனாளிக்கு தனி சான்று விலக்கு.; பராமரிப்பாளர் குடும்ப ஆண்டு வருமானம் ₹1.2 லட்சம் தாண்டாத சான்று; BPL/ஆஸ்தா/அந்தியோதய அட்டை, பட்டியலிட்ட ஓய்வூதியர்/சான்று வகைக்கு தனிச் சான்று விலக்கு. பொருந்துமா உறுதி; தானியங்கி தகுதி அல்ல.; குழந்தை ஆதார் மற்றும் பராமரிப்பாளரின் ஜன் ஆதார் இணைப்பு.; பொருந்தும் அங்கன்வாடி அல்லது பள்ளிப் படிப்பு சான்று; Shala Darpan சரிபார்ப்பு வெற்றி என்றால் பள்ளிச் சான்று தேவையில்லை.",
      "hi": "पालनहार का जन आधार कार्ड।; राजस्थान निवास या तीन वर्ष के निवास हेतु मूल निवास, राशन कार्ड या मतदाता पहचान। BPL/आस्था/AAY, निर्दिष्ट पेंशनधारक और PDS लाभार्थी को अलग प्रमाण से छूट।; पालनहार परिवार की सालाना आय ₹1.2 लाख से अधिक न होने का प्रमाण; BPL/आस्था/AAY तथा सूचीबद्ध पेंशन/प्रमाण श्रेणियों को अलग प्रमाण से छूट। लागू नियम जांचें; स्वतः पात्रता नहीं।; बच्चे का आधार और पालनहार के जन आधार से लिंक।; लागू आंगनवाड़ी पंजीकरण या स्कूल अध्ययन प्रमाण; शाला दर्पण सत्यापन होने पर स्कूल प्रमाण नहीं चाहिए।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "rj-palanhar",
    "id": "rj-pal-docs-category",
    "topics": [
      "documents"
    ],
    "url": "https://sje.rajasthan.gov.in/siteadmin/Uploads/202402061159256361.pdf",
    "section": "Rajasthan SJE Palanhar official required documents, pp.1–2; category-specific certificates",
    "checked": "2026-12-30",
    "summary": {
      "en": "Only the applicable child category: orphan parent death certificates; court sentence order for death/life imprisonment of parent.; Widowed or divorced/deserted mother: social security pension payment order (PPO); remarried widow: remarriage certificate.; Parent with HIV/AIDS: Rajasthan AIDS Control Society registration proof or green diary; leprosy or silicosis: authorized medical officer/board certificate.; Nata-related mother: Sub-Divisional Officer certificate from the prescribed joint rural/urban report; parent with disability: authorized board/officer disability certificate of 40% or more. Do not submit other categories’ documents.",
      "ta": "பொருந்தும் குழந்தை வகை மட்டும்: ஆதரவற்ற குழந்தைக்கு பெற்றோர் இறப்புச் சான்றுகள்; மரண தண்டனை/ஆயுள் தண்டனை பெற்ற பெற்றோருக்கு நீதிமன்ற தீர்ப்பு நகல்.; விதவை அல்லது விவாகரத்து/கைவிடப்பட்ட தாய்: சமூகப் பாதுகாப்பு ஓய்வூதிய PPO; மறுமணம் செய்த விதவை: மறுமணச் சான்று.; HIV/AIDS பெற்றோருக்கு ராஜஸ்தான் AIDS கட்டுப்பாட்டு சங்க பதிவு ஆதாரம்/பச்சை டைரி; தொழுநோய் அல்லது சிலிகோசிஸுக்கு அங்கீகரிக்கப்பட்ட மருத்துவ அலுவலர்/வாரியச் சான்று.; Nata வகை தாய்: கிராம/நகர இணை அறிக்கையின் அடிப்படையில் துணைக் கோட்ட அலுவலர் சான்று; மாற்றுத்திறன் பெற்றோருக்கு அங்கீகரிக்கப்பட்ட 40% அல்லது மேற்பட்ட மாற்றுத்திறன் சான்று. பிற வகை ஆவணம் தேவையில்லை.",
      "hi": "केवल लागू बाल श्रेणी: अनाथ के माता-पिता के मृत्यु प्रमाण; मृत्युदंड/आजीवन कारावास वाले अभिभावक के न्यायालय आदेश की प्रति।; विधवा या तलाकशुदा/परित्यक्ता मां: सामाजिक सुरक्षा पेंशन आदेश (PPO); पुनर्विवाहित विधवा: पुनर्विवाह प्रमाण।; HIV/AIDS वाले अभिभावक: राजस्थान एड्स नियंत्रण सोसायटी का पंजीकरण प्रमाण/ग्रीन डायरी; कुष्ठ या सिलिकोसिस के लिए अधिकृत चिकित्सा अधिकारी/बोर्ड का प्रमाण।; नाता श्रेणी की मां: निर्धारित ग्रामीण/शहरी संयुक्त रिपोर्ट के आधार पर उपखंड अधिकारी प्रमाण; दिव्यांग अभिभावक: अधिकृत अधिकारी/बोर्ड का 40% या अधिक दिव्यांगता प्रमाण। दूसरी श्रेणी का प्रमाण नहीं।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "haryana-old-age-samman",
    "id": "hr-oas-proactive-official",
    "topics": [
      "apply"
    ],
    "url": "https://sewa.haryana.gov.in/pro-active-service/",
    "section": "SEWA official proactive service, updated 20 Apr 2023",
    "checked": "2026-12-30",
    "summary": {
      "en": "Haryana’s official proactive service sends eligible senior-citizen records from CRID to SEWA automatically; staff collect photo and Aadhaar via mobile app at doorstep and issue pension ID. If missed, contact district SEWA/Family ID grievance route to correct records. Do not treat an old paper form or a CSC visit as mandatory for every person.",
      "ta": "ஹரியானா அதிகாரப்பூர்வ முன்முயற்சி சேவையில் CRID தகுதியான மூத்த குடிமக்கள் பதிவுகளை SEWAக்கு தானாக அனுப்புகிறது; பணியாளர் வீட்டிற்கு வந்து செயலியில் புகைப்படம், ஆதார் எடுத்து ஓய்வூதிய ID வழங்குகிறார். விடுபட்டால் மாவட்ட SEWA/Family ID குறைதீர்ப்பு வழியில் பதிவு திருத்தவும். பழைய காகிதப் படிவம் அல்லது CSC பயணம் எல்லோருக்கும் கட்டாயம் அல்ல.",
      "hi": "हरियाणा की आधिकारिक सक्रिय सेवा में CRID पात्र वरिष्ठ नागरिक का रिकॉर्ड स्वतः SEWA को भेजता है; कर्मचारी घर जाकर मोबाइल ऐप में फोटो और आधार लेकर पेंशन आईडी जारी करते हैं। छूटने पर जिला SEWA/परिवार पहचान पत्र शिकायत मार्ग से रिकॉर्ड सुधारें। पुराना कागजी फॉर्म या CSC जाना हर व्यक्ति के लिए आवश्यक नहीं।"
    },
    "preferredTopics": [
      "apply"
    ]
  },
  {
    "scheme": "ka-udyogini",
    "id": "ka-udyogini-2026-call",
    "topics": [
      "eligibility",
      "age",
      "income",
      "benefit"
    ],
    "url": "https://kswdc.karnataka.gov.in/uploads/30-11-2026_1793340751.pdf",
    "section": "FY 2026–27 corporation notice, Udyogini row (closed cycle)",
    "checked": "2026-12-30",
    "summary": {
      "en": "For the 2026–27 call only: ages 21–55; bank loan ₹50,000–₹3 lakh; annual income ceiling ₹2 lakh for SC/ST and ₹1.5 lakh for others. SC/ST subsidy 75% capped at ₹2 lakh; others 30% capped at ₹90,000. Bank and corporation approval required.",
      "ta": "2026–27 அறிவிப்பிற்கு மட்டும்: 21–55 வயது; வங்கிக் கடன் ₹50,000–₹3 லட்சம்; SC/ST வருமான உச்சவரம்பு ₹2 லட்சம், மற்றவர்களுக்கு ₹1.5 லட்சம். SC/ST மானியம் 75% அதிகபட்சம் ₹2 லட்சம்; மற்றவர்களுக்கு 30% அதிகபட்சம் ₹90,000. வங்கி, கழக ஒப்புதல் தேவை.",
      "hi": "केवल 2026–27 सूचना: आयु 21–55; बैंक ऋण ₹50,000–₹3 लाख; SC/ST आय सीमा ₹2 लाख, अन्य ₹1.5 लाख। SC/ST अनुदान 75%, अधिकतम ₹2 लाख; अन्य 30%, अधिकतम ₹90,000। बैंक और निगम की मंजूरी जरूरी।"
    },
    "preferredTopics": [
      "eligibility",
      "age",
      "income",
      "benefit"
    ]
  },
  {
    "scheme": "ka-udyogini",
    "id": "ka-udyogini-2026-status",
    "topics": [
      "status",
      "apply"
    ],
    "url": "https://kswdc.karnataka.gov.in/uploads/30-11-2026_1793340751.pdf",
    "section": "FY 2026–27 notice, deadline and official service centres",
    "checked": "2026-12-30",
    "summary": {
      "en": "The FY 2026–27 advertised application window ended 30 November 2026 at 5:30 pm. No later reopening verified. Check the corporation for a new call. Use approved service centres only for an active application window. Prior beneficiaries excluded from that call.",
      "ta": "2026–27 அறிவிக்கப்பட்ட விண்ணப்ப காலம் 30 நவம்பர் 2026 மாலை 5.30 மணிக்கு முடிந்தது. புதிய காலம் உறுதி இல்லை; கழகத்தில் கேளுங்கள். செயலில் இருக்கும் காலத்தில் மட்டும் அரசு சேவை மையம் வழி. அந்த காலத்தில் முன்பு பயன் பெற்றோருக்கு விலக்கு.",
      "hi": "2026–27 घोषित आवेदन अवधि 30 नवंबर 2026 शाम 5:30 बजे समाप्त हुई। बाद में खुलने की पुष्टि नहीं; निगम से पूछें। सक्रिय अवधि में ही अधिकृत सेवा केंद्र जाएँ। उस दौर में पूर्व लाभार्थी बाहर थे।"
    },
    "preferredTopics": [
      "status",
      "apply"
    ]
  },
  {
    "scheme": "ka-udyogini",
    "id": "ka-udyogini-standing-docs",
    "topics": [
      "documents"
    ],
    "url": "https://kswdc.karnataka.gov.in/21/udyogini/en",
    "section": "Standing KSWDC eligibility/documents, current-cycle additions separately",
    "checked": "2026-12-30",
    "summary": {
      "en": "Aadhaar, Karnataka residence evidence (one accepted alternative), Tahsildar income/caste evidence, activity project report and Aadhaar-seeded bank account. Confirm next-cycle enclosures.",
      "ta": "ஆதார், கர்நாடக இருப்புச் சான்று (ஏற்கும் ஒன்று), வட்டாட்சியர் வருமான/சாதிச் சான்று, தொழில் அறிக்கை, ஆதார் இணைத்த வங்கி. அடுத்த கால ஆவணங்கள் உறுதி.",
      "hi": "आधार, कर्नाटक निवास प्रमाण (एक विकल्प), तहसीलदार आय/जाति प्रमाण, परियोजना रिपोर्ट व आधार-लिंक बैंक खाता। अगले दौर के संलग्नक जाँचें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "od-krishi-vidya",
    "id": "od-kvny-myscheme-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.myscheme.gov.in/hi/schemes/kvny",
    "section": "Government myScheme KVNY checklist, application steps 3–8",
    "checked": "2026-12-30",
    "summary": {
      "en": "Student ID/Aadhaar, residence, applicable caste proof and photo; parent ration card and CM-KISAN beneficiary ID; student bank details, institute declaration, Class 10 certificate and last examination marksheet. Submit online at Odisha State Scholarship Portal; confirm institute verification.",
      "ta": "மாணவர் ஆதார், இருப்பிடம், பொருந்தும் சாதிச் சான்று, புகைப்படம்; பெற்றோர் குடும்ப அட்டை, CM-KISAN பயனாளர் ID; மாணவர் வங்கி, நிறுவன உறுதிமொழி, 10ஆம் வகுப்பு சான்று, கடைசி தேர்வு மதிப்பெண். ஒடிசா அரசு உதவித்தொகை தளத்தில் அளித்து நிறுவன உறுதி.",
      "hi": "छात्र आधार, निवास, लागू जाति प्रमाण और फोटो; अभिभावक राशन कार्ड व CM-KISAN ID; छात्र बैंक, संस्था घोषणा, दसवीं प्रमाण और अंतिम परीक्षा अंकपत्र। ओडिशा छात्रवृत्ति पोर्टल में आवेदन व संस्था की जाँच।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-bc-welfare-hostels",
    "id": "tn-hostel-gazette-id",
    "topics": [
      "documents"
    ],
    "url": "https://stationeryprinting.tn.gov.in/extraordinary/2026/278_Ex_II_1_2026.pdf#page=2",
    "section": "G.O.Ms.No.31, 10 June 2026, sections 1–4",
    "checked": "2026-12-30",
    "summary": {
      "en": "Official hostel identity verification: Aadhaar proof or authentication. If awaiting Aadhaar, enroll and present original enrolment slip together with one approved original ID (photo passbook, PAN, passport, voter ID, driving licence, official photo certificate or other state-approved proof). If facial/fingerprint verification fails, ask the official officer for OTP/TOTP when feasible, original Aadhaar letter QR verification otherwise, or the official exception mechanism. Do not share any ID numbers with JanMitra.",
      "ta": "அரசு விடுதி அடையாள உறுதி: ஆதார் சான்று அல்லது அங்கீகாரம். ஆதார் வராதவருக்கு பதிவு செய்து அசல் பதிவு ரசீது மற்றும் ஏற்கப்படும் ஒரு அசல் அடையாளம் (புகைப்பட வங்கிப் புத்தகம், PAN, பாஸ்போர்ட், வாக்காளர் அட்டை, ஓட்டுநர் உரிமம், அதிகாரி புகைப்படச் சான்று அல்லது அரசு ஏற்கும் ஆதாரம்). முகம்/கைரேகை உறுதி தோல்வியடைந்தால் அரசு அலுவலரிடம் இயன்றால் OTP/TOTP, இல்லையெனில் அசல் ஆதார் QR அல்லது அதிகாரப்பூர்வ விதிவிலக்கு முறையைக் கேளுங்கள். JanMitraவில் அடையாள எண்களை அளிக்க வேண்டாம்.",
      "hi": "सरकारी छात्रावास पहचान: आधार प्रमाण अथवा सत्यापन। आधार लंबित हो तो नामांकन कर मूल पर्ची और एक मान्य मूल पहचान (फोटो पासबुक, PAN, पासपोर्ट, मतदाता कार्ड, ड्राइविंग लाइसेंस, अधिकारी फोटो प्रमाण या राज्य-स्वीकृत प्रमाण) दें। चेहरा/फिंगरप्रिंट सत्यापन विफल हो तो अधिकारी से संभव हो पर OTP/TOTP, अन्यथा मूल आधार QR या आधिकारिक अपवाद प्रक्रिया पूछें। JanMitra में पहचान नंबर न दें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-farm-mechanisation",
    "id": "tn-smam-agrisnet-land-docs",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnagrisnet.tn.gov.in/people_app/goScheme/pending_ajax_list",
    "section": "Agrisnet SMAM agriculture component row 1",
    "checked": "2026-12-30",
    "summary": {
      "en": "For the SMAM agriculture component, Tamil Nadu Agrisnet lists Patta, Chitta and Adangal. Confirm current Uzhavar upload and any category-specific evidence with local Agricultural Engineering Department.",
      "ta": "வேளாண் இயந்திரமயமாக்கல் துணைத் திட்டத்திற்கு பட்டா, சிட்டா, அடங்கல். நடப்பு உழவர் பதிவேற்றம் மற்றும் சிறப்பு பிரிவுச் சான்றுகளை வட்டார வேளாண் பொறியியல் அலுவலகத்தில் உறுதி செய்யவும்.",
      "hi": "SMAM कृषि घटक हेतु पट्टा, चिट्टा और अडंगल; मौजूदा उझवर अपलोड और विशेष श्रेणी प्रमाण स्थानीय कृषि अभियांत्रिकी कार्यालय से जाँचें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "kl-widow-pension",
    "id": "kl-widow-local-checklist",
    "topics": [
      "documents"
    ],
    "url": "https://thirumaradypanchayat.lsgkerala.gov.in/en/page/how-apply",
    "section": "Thirumarady Panchayat 05 IGNWPS document list",
    "checked": "2026-12-30",
    "summary": {
      "en": "Widow route death proof; for applicable 50+ missing/deserted route ask for seven-year disappearance/abandonment evidence. Kerala residence certificate at least two years on application; income, Aadhaar, voter ID, ration card, age and non-remarriage; passbook only bank-payment route, EPF proof only pension below ₹4,000/month.",
      "ta": "விதவை வழிக்கு இறப்புச் சான்று; பொருந்தும் 50+ காணாமை/கைவிடல் வழிக்கு ஏழு ஆண்டு ஆதாரம். விண்ணப்பத்தில் கேரள இருப்பு இரண்டு ஆண்டு; வருமானம், ஆதார், வாக்காளர்/குடும்ப அட்டை, வயது, மறுமணம் இல்லை. வங்கி வழிக்கு மட்டும் புத்தகம்; ₹4,000க்கு கீழ் EPF ஓய்வூதியத்திற்கு மட்டும் EPF ஆதாரம்.",
      "hi": "विधवा मार्ग मृत्यु प्रमाण; लागू 50+ लापता/परित्यक्त मार्ग में सात वर्ष का प्रमाण। आवेदन में दो वर्ष केरल निवास, आय, आधार, मतदाता व राशन कार्ड, उम्र, पुनर्विवाह नहीं। बैंक भुगतान पर ही पासबुक, ₹4,000 से कम EPF पेंशन पर ही EPF प्रमाण।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "kl-widow-pension",
    "id": "kl-widow-keezz-docs",
    "topics": [
      "documents"
    ],
    "url": "https://keezhallurpanchayat.lsgkerala.gov.in/en/page/social-security-pension",
    "section": "Keezhallur Panchayat IGNWPS document list (not eligibility section)",
    "checked": "2026-12-30",
    "summary": {
      "en": "Corroborates two-year residence and conditional bank and EPF proof. Documents guide only; confirm eligibility against current state rules.",
      "ta": "இரண்டு ஆண்டு இருப்பு, நிபந்தனை வங்கி மற்றும் EPF சான்று உறுதிப்படுத்துகிறது. ஆவண வழிகாட்டி மட்டும்; நடப்பு மாநில தகுதி உறுதி.",
      "hi": "दो वर्ष निवास तथा सशर्त बैंक और EPF प्रमाण की पुष्टि। केवल दस्तावेज मार्गदर्शन; पात्रता राज्य नियम से जाँचें।"
    }
  },
  {
    "scheme": "tn-govt-school-75-fee-waiver",
    "id": "tn-tnea-75-upload-docs",
    "topics": [
      "documents"
    ],
    "url": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1780381408811#page=13",
    "section": "TNEA 2026 §§7.1,8–9",
    "checked": "2026-12-30",
    "summary": {
      "en": "Proof of government school years 6–12 is specific to 7.5% reservation. TNEA admission uploads include marksheets and transfer certificate; category, nativity, income and additional reservation certificates only when applicable. Current-year counselling/seat verification required.",
      "ta": "7.5% இடஒதுக்கீட்டுக்கு 6–12 அரசு பள்ளி விவரம் தனி ஆதாரம். TNEAக்கு மதிப்பெண்/மாற்றுச் சான்று; பொருந்தும் சமூக, பிறப்பிடம், வருமானம், தனிப் பிரிவு ஆவணங்கள் மட்டும். நடப்பு கலந்தாய்வு/இருக்கை உறுதி.",
      "hi": "7.5% आरक्षण हेतु कक्षा 6–12 सरकारी विद्यालय प्रमाण विशेष है। TNEA में अंकपत्र और स्थानांतरण प्रमाण; जाति, निवास, आय व अतिरिक्त आरक्षण प्रमाण केवल लागू होने पर। मौजूदा काउंसलिंग/सीट जाँचें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-aicte-tfw",
    "id": "tn-tnea-tfw-upload-docs",
    "topics": [
      "documents"
    ],
    "url": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1780381408811#page=13",
    "section": "TNEA 2026 §§7.3,8–9",
    "checked": "2026-12-30",
    "summary": {
      "en": "TFW-specific parental income below ₹8 lakh from all sources and TNEA admission documents including marksheets and transfer certificate. School history and first-generation graduate documents apply only to separate concessions. Counselling selects available TFW seat; verify new cycle.",
      "ta": "TFWக்கு அனைத்து மூல பெற்றோர் வருமானம் ₹8 லட்சத்திற்குக் கீழ், TNEA மதிப்பெண்/மாற்றுச் சான்றுகள். பள்ளி வரலாறு/முதல் பட்டதாரி ஆவணம் தனிச் சலுகைக்கு மட்டும். கலந்தாய்வில் TFW இருக்கை; புதிய காலம் உறுதி.",
      "hi": "TFW हेतु सभी स्रोतों से अभिभावक आय ₹8 लाख से कम और TNEA अंकपत्र/स्थानांतरण प्रमाण। स्कूल इतिहास व प्रथम स्नातक प्रमाण अलग रियायत हेतु। काउंसलिंग TFW सीट; नए दौर की पुष्टि।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "punjab-aashirwad",
    "id": "pb-aa-published-2017-attachment",
    "topics": [
      "documents"
    ],
    "url": "https://punjab.gov.in/wp-content/uploads/2019/04/Aashirwad-Scheme.pdf",
    "section": "Government attachment checklist (Aug 2017, older published list)",
    "checked": "2026-12-30",
    "summary": {
      "en": "Older department list specifies residence proof, designated local officer verification, bride date-of-birth evidence and family-income declaration or certificate; BPL card optional on that list. Confirm current portal identity, bank, category and marriage attachments; not a complete current checklist.",
      "ta": "பழைய துறைப் பட்டியல்: இருப்புச் சான்று, நியமித்த உள்ளூர் அதிகாரி உறுதி, மணப்பெண் பிறந்த தேதி ஆதாரம், குடும்ப வருமான உறுதிமொழி அல்லது சான்று; அந்தப் பட்டியலில் BPL விருப்பம். நடப்பு அடையாளம், வங்கி, பிரிவு, திருமணச் சான்று உறுதி; முழு நடப்பு பட்டியல் அல்ல.",
      "hi": "पुरानी विभाग सूची: निवास प्रमाण, निर्धारित स्थानीय अधिकारी सत्यापन, वधू की जन्मतिथि व परिवार आय घोषणा/प्रमाण; उसमें BPL वैकल्पिक। वर्तमान पहचान, बैंक, श्रेणी, विवाह संलग्नक जाँचें; पूर्ण वर्तमान सूची नहीं।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "pm-kisan",
    "id": "pm-kisan-new-farmer-route",
    "topics": [
      "apply"
    ],
    "url": "https://www.pmkisan.gov.in/RegistrationFormupdated.aspx",
    "section": "Official New Farmer Registration portal",
    "checked": "2026-12-30",
    "summary": {
      "en": "Choose New Farmer Registration on the official PM-KISAN portal or seek CSC assistance; complete government identity verification and required farmer/land and bank records only through official channels. State/UT checks eligibility and records. Use Know Your Status for progress; no registration is a payment guarantee.",
      "ta": "அரசு PM-KISAN தளத்தில் புதிய விவசாயிப் பதிவு அல்லது CSC உதவி; அரசு வழியில் மட்டும் அடையாளம், விவசாயி/நிலம் மற்றும் வங்கிப் பதிவு. மாநிலம்/UT தகுதி உறுதி. Know Your Status மூலம் நிலை பார்க்கவும்; பதிவு பணம் உறுதி அல்ல.",
      "hi": "सरकारी PM-KISAN में नया किसान पंजीकरण या CSC सहायता लें; पहचान, किसान/भूमि और बैंक रिकॉर्ड केवल सरकारी मार्ग पर दें। राज्य/UT पात्रता जाँचते हैं। Know Your Status में प्रगति देखें; पंजीकरण भुगतान की गारंटी नहीं।"
    }
  },
  {
    "scheme": "pmjjby",
    "id": "pmjjby-rule-entry-benefit",
    "topics": [
      "eligibility",
      "age",
      "benefit",
      "fee"
    ],
    "url": "https://www.financialservices.gov.in/pmjjby",
    "section": "Ministry of Finance current rules; annual premium and entry",
    "checked": "2026-12-30",
    "summary": {
      "en": "Participating bank/post office account holder entry ages 18–50, one enrolment. Renewable life insurance pays ₹2 lakh on covered death; published annual premium ₹436, with shorter-period premiums when eligible. Existing renewals may continue until age 55, subject to policy; no guarantee of claim.",
      "ta": "பங்கேற்கும் வங்கி/அஞ்சல் கணக்கு, சேர்க்கை 18–50, ஒரே பதிவு. புதுப்பிக்கும் உயிர் காப்பீட்டில் பொருந்தும் இறப்புக்கு ₹2 லட்சம்; ஆண்டு பிரீமியம் ₹436, பொருந்தினால் குறுகிய கால தொகை. ஏற்கெனவே உள்ளவர் 55 வயது வரை விதிப்படி புதுப்பிக்கலாம்; கோரிக்கை உறுதி அல்ல.",
      "hi": "भागीदार बैंक/डाक खाता, प्रवेश आयु 18–50, एक नामांकन। कवर्ड मृत्यु पर नवीकरणीय जीवन बीमा ₹2 लाख; प्रकाशित वार्षिक प्रीमियम ₹436, लागू कम अवधि का प्रीमियम। मौजूदा नवीकरण 55 तक शर्तों के अनुसार; दावा सुनिश्चित नहीं."
    }
  },
  {
    "scheme": "pmjjby",
    "id": "pmjjby-rule-apply",
    "topics": [
      "apply"
    ],
    "url": "https://jansuraksha.gov.in/Files/PMJJBY/ENGLISH/Rules.pdf#page=1",
    "section": "Official PMJJBY rules §§3–7",
    "checked": "2026-12-30",
    "summary": {
      "en": "Use the participating bank/post office consent and auto-debit form, keep acknowledgement and confirm renewal period 1 June–31 May. Fresh/rejoined cover excludes non-accidental death during the first 30 days. Do not duplicate enrolment or assume coverage until the insurer verifies.",
      "ta": "பங்கேற்கும் வங்கி/அஞ்சல் ஒப்புதல், தானியங்கி பிடித்தம் படிவம்; ரசீது பாதுகாப்பு, 1 ஜூன்–31 மே புதுப்பிப்பு உறுதி. புதிய/மீண்டும் சேர்ந்தவருக்கு முதல் 30 நாளில் விபத்தல்லாத இறப்பு கவர் இல்லை. இரட்டைப் பதிவு வேண்டாம்; காப்பீட்டாளர் உறுதி.",
      "hi": "भागीदार बैंक/डाक की सहमति व ऑटो-डेबिट फॉर्म दें, पावती रखें, 1 जून–31 मई नवीकरण जाँचें। नए/फिर जुड़े कवर में पहले 30 दिन गैर-दुर्घटना मृत्यु शामिल नहीं। दोहरा नामांकन न करें; बीमाकर्ता पुष्टि जरूरी।"
    }
  },
  {
    "scheme": "pmsby",
    "id": "pmsby-rule-entry-benefit",
    "topics": [
      "eligibility",
      "age",
      "benefit",
      "fee"
    ],
    "url": "https://www.financialservices.gov.in/pmsby",
    "section": "Ministry of Finance current PMSBY accident insurance rules",
    "checked": "2026-12-30",
    "summary": {
      "en": "Participating bank/post office account holders in published entry band 18–70; age-nearest-birthday cut-off and cover termination at 70 require bank verification. ₹20 annual premium; ₹2 lakh covered accidental death or specified total permanent disability, ₹1 lakh specified partial permanent disability. Not ordinary life insurance.",
      "ta": "பங்கேற்கும் வங்கி/அஞ்சல் கணக்கு, வெளியிட்ட 18–70 வயது; அருகிலுள்ள பிறந்த நாள் கணக்கு, 70ல் கவர் நிறுத்தம் வங்கியில் உறுதி. ஆண்டு ₹20; பொருந்தும் விபத்து இறப்பு/குறிப்பிட்ட முழு நிரந்தர மாற்றுத்திறன் ₹2 லட்சம்; குறிப்பிட்ட பகுதி நிரந்தர மாற்றுத்திறன் ₹1 லட்சம். சாதாரண உயிர் காப்பீடு அல்ல.",
      "hi": "भागीदार बैंक/डाक खाते के लिए प्रकाशित आयु 18–70; निकटतम जन्मदिन व 70 पर कवर समाप्ति बैंक से जाँचें। सालाना ₹20; कवर्ड दुर्घटना मृत्यु/निर्दिष्ट पूर्ण स्थायी दिव्यांगता ₹2 लाख, निर्दिष्ट आंशिक ₹1 लाख। सामान्य जीवन बीमा नहीं।"
    }
  },
  {
    "scheme": "pmsby",
    "id": "pmsby-rule-apply",
    "topics": [
      "apply"
    ],
    "url": "https://jansuraksha.gov.in/Files/PMSBY/ENGLISH/FAQ.pdf#page=1",
    "section": "Official PMSBY FAQ Q4–Q10",
    "checked": "2026-12-30",
    "summary": {
      "en": "Join via participating bank or post office with signed consent for annual auto-debit. Coverage year 1 June–31 May; delayed enrolment requires full annual premium and starts on debit date. Keep acknowledgement; one account per person, claim approval subject to insurer.",
      "ta": "பங்கேற்கும் வங்கி/அஞ்சலில் ஆண்டு தானியங்கி பிடித்த ஒப்புதல். கவர் 1 ஜூன்–31 மே; தாமதப் பதிவிற்கு முழு ஆண்டு தொகை, பிடித்த நாளில் கவர் தொடக்கம். ரசீது பாதுகாப்பு; ஒருவருக்கு ஒரு கணக்கு, காப்பீட்டாளர் கோரிக்கை உறுதி.",
      "hi": "भागीदार बैंक/डाक में वार्षिक ऑटो-डेबिट सहमति दें। कवर 1 जून–31 मई; देर से नामांकन पर पूरा प्रीमियम तथा डेबिट तारीख से कवर। पावती रखें; प्रति व्यक्ति एक खाता, दावा बीमाकर्ता जाँचे।"
    }
  },
  {
    "scheme": "tn-aicte-tfw",
    "id": "tn-tfw-admission-route",
    "topics": [
      "apply"
    ],
    "url": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1780381408811#page=13",
    "section": "TNEA 2026 §§7.3,8–10",
    "checked": "2026-12-30",
    "summary": {
      "en": "Register for the applicable TNEA admission year; upload the income proof and required admission records, select an available TFW engineering seat during counselling, confirm allotment and join the assigned institution. Tuition only; other charges remain, no course/college switch under the scheme.",
      "ta": "பொருந்தும் TNEA சேர்க்கைப் பதிவு; வருமானச் சான்று, சேர்க்கை ஆவணப் பதிவு; கலந்தாய்வில் கிடைக்கும் TFW பொறியியல் இருக்கை, ஒதுக்கீடு உறுதி செய்து சேரவும். கல்விக் கட்டணம் மட்டும்; மற்ற கட்டணங்கள், கல்லூரி/படிப்பு மாற்றம் இல்லை.",
      "hi": "लागू TNEA वर्ष में पंजीकरण, आय व प्रवेश प्रमाण अपलोड; काउंसलिंग में उपलब्ध TFW इंजीनियरिंग सीट चुनें, आवंटन पुष्टि व प्रवेश। सिर्फ ट्यूशन माफ; अन्य शुल्क व कॉलेज/कोर्स परिवर्तन नहीं।"
    }
  },
  {
    "scheme": "tn-govt-school-75-fee-waiver",
    "id": "tn-75-admission-route",
    "topics": [
      "apply"
    ],
    "url": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1780381408811#page=13",
    "section": "TNEA 2026 §§7.1,8–10",
    "checked": "2026-12-30",
    "summary": {
      "en": "Choose the 7.5% government-school reservation during TNEA registration. Provide eligible school-study proof for classes 6–12, complete official document verification, rank-based counselling and report to the allotted college. A reserved-seat admission is required for the engineering fee support.",
      "ta": "TNEA பதிவில் அரசு பள்ளி 7.5% இடஒதுக்கீடு தேர்வு. 6–12 தகுதியான பள்ளிப் படிப்பு ஆதாரம், அரசு ஆவண உறுதி, தரவரிசை கலந்தாய்வு, ஒதுக்கிய கல்லூரி சேர்க்கை. பொறியியல் கட்டண உதவிக்கு இடஒதுக்கீட்டு சேர்க்கை தேவை.",
      "hi": "TNEA पंजीकरण में 7.5% सरकारी स्कूल आरक्षण चुनें। पात्र कक्षा 6–12 विद्यालय प्रमाण, आधिकारिक प्रमाणपत्र सत्यापन, रैंक काउंसलिंग और आवंटित कॉलेज में प्रवेश। इंजीनियरिंग शुल्क सहायता के लिए आरक्षित सीट प्रवेश चाहिए।"
    }
  },
  {
    "scheme": "tn-girl-child-protection",
    "id": "girl-protect-maturity",
    "topics": [
      "benefit"
    ],
    "url": "https://tnsocialwelfare.tn.gov.in/website-345/en/specilisationschild-welfare/chief-ministers-girl-child-protection-scheme",
    "section": "Department: deposit renewal, education incentive and maturity",
    "checked": "2026-12-30",
    "summary": {
      "en": "Deposits renew every five years; at age 18 the amount with interest is payable subject to appearing for the Class X public examination. The education incentive is ₹1,800 annually from the sixth year of deposit.",
      "ta": "ஐந்து ஆண்டுக்கு ஒருமுறை வைப்பு புதுப்பிக்கப்படும்; 18 வயதில் வட்டியுடன் வழங்க 10ஆம் வகுப்பு பொதுத் தேர்வு எழுதியிருக்க வேண்டும். வைப்பு ஆறாம் ஆண்டிலிருந்து கல்விக்கு ஆண்டுக்கு ₹1,800.",
      "hi": "जमा हर पाँच वर्ष में नवीनीकृत; 18 वर्ष पर ब्याज सहित भुगतान दसवीं की बोर्ड परीक्षा में बैठने पर। जमा के छठे वर्ष से शिक्षा हेतु सालाना ₹1,800।"
    },
    "preferredTopics": [
      "benefit"
    ]
  },
  {
    "scheme": "pmjdy",
    "id": "jdy-bob-ovd",
    "topics": [
      "documents"
    ],
    "url": "https://bankofbaroda.bank.in/accounts/pradhan-mantri-jan-dhan-yojana",
    "section": "Bank of Baroda PMJDY Documents Required",
    "checked": "2026-12-30",
    "summary": {
      "en": "For Bank of Baroda PMJDY, Aadhaar may be provided; where its address differs, ask about current address self-certification. Without Aadhaar, use one applicable OVD: passport, driving licence, voter card, state-signed NREGA job card or NPR name/address letter. Verify bank-specific requirements.",
      "ta": "Bank of Baroda PMJDY: ஆதார் அளிக்கலாம்; முகவரி மாறினால் சுய உறுதிமொழி பற்றி கேட்கவும். ஆதார் இல்லையெனில் கடவுச்சீட்டு, ஓட்டுநர் உரிமம், வாக்காளர் அட்டை, மாநில கையொப்ப NREGA வேலை அட்டை அல்லது NPR பெயர்/முகவரிக் கடிதம் ஆகியவற்றில் ஒன்று. வங்கியில் உறுதி.",
      "hi": "बैंक ऑफ बड़ौदा PMJDY: आधार दे सकते हैं; अलग पता हो तो स्व-प्रमाणन पूछें। आधार बिना एक OVD: पासपोर्ट, लाइसेंस, वोटर कार्ड, राज्य हस्ताक्षरित NREGA जॉब कार्ड या NPR नाम-पता पत्र। बैंक से पुष्टि करें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "pmjdy",
    "id": "jdy-small-account",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://sbi.co.in/documents/53471/263971/Policy%2Bon%2BDepositors%2BRights18082025.pdf/d171eb0e-5674-0a8b-98b5-f86e4491373a?t=1755494798543#page=14",
    "section": "SBI Depositors Rights policy, small account p14",
    "checked": "2026-12-30",
    "summary": {
      "en": "If accepted OVD is unavailable, ask the bank about a restricted Small Account. SBI specifies self-attested photo and signature/thumb impression in front of an officer; initial 12-month validity, with a further 12 months on proof of applying for an OVD. Confirm bank requirements; do not upload ID to JanMitra.",
      "ta": "செல்லுபடி அடையாள ஆவணம் இல்லாவிட்டால் கட்டுப்பாடுள்ள Small Account பற்றி வங்கியில் கேட்கவும். SBI: சுய சான்றிட்ட படம், அலுவலர் முன் கையொப்பம்/கைரேகை; முதலில் 12 மாதம், ஆவணத்திற்கு விண்ணப்பித்த சான்றுடன் மேலும் 12 மாதம். வங்கியில் உறுதி; JanMitraவில் அடையாளம் பதிவேற்ற வேண்டாம்.",
      "hi": "OVD न हो तो सीमित Small Account पूछें। SBI: स्व-प्रमाणित फोटो और अधिकारी के सामने हस्ताक्षर/अंगूठा; पहले 12 महीने, OVD आवेदन प्रमाण पर और 12 महीने। बैंक से पुष्टि; JanMitra पर पहचान अपलोड न करें।"
    }
  },
  {
    "scheme": "kl-kasp",
    "id": "kl-kasp-add-members",
    "topics": [
      "apply",
      "documents",
      "status"
    ],
    "url": "https://sha.kerala.gov.in/?page_id=1129",
    "section": "SHA FAQ: adding family members and renewal",
    "checked": "2026-12-30",
    "summary": {
      "en": "For an already registered KASP household, an existing cardholder can ask a designated hospital counter to add family members. Bring Aadhaar cards or ration card for new ID cards. The SHA FAQ says valid existing cards need not be renewed. This is not automatic enrolment of a new household.",
      "ta": "ஏற்கெனவே KASPல் பதிவான குடும்பத்தில் உள்ள அட்டைதாரர் நியமிக்கப்பட்ட மருத்துவமனை மையத்தில் குடும்ப உறுப்பினர்களைச் சேர்க்கக் கேட்கலாம். புதிய அட்டைக்கு ஆதார் அட்டைகள் அல்லது குடும்ப அட்டை எடுத்துச் செல்லவும். செல்லுபடி அட்டையை புதுப்பிக்க தேவையில்லை என SHA FAQ கூறுகிறது. புதிய குடும்பத்தின் தானியங்கி சேர்க்கை அல்ல.",
      "hi": "पहले से दर्ज KASP परिवार का मौजूदा कार्डधारक निर्दिष्ट अस्पताल में सदस्यों को जोड़ने की जानकारी ले सकता है। नए ID के लिए आधार कार्ड या राशन कार्ड लें। SHA FAQ में वैध कार्ड का नवीनीकरण जरूरी नहीं। यह नए परिवार का स्वतः नामांकन नहीं है।"
    },
    "preferredTopics": [
      "apply"
    ]
  },
  {
    "scheme": "tn-janani-suraksha",
    "id": "jsy-tn-chennai-payment",
    "topics": [
      "documents"
    ],
    "url": "https://chennai.nic.in/departments/social-welfare-sw/",
    "section": "Chennai district Health and Family Welfare JSY row A",
    "checked": "2026-12-30",
    "summary": {
      "en": "Chennai district's public-hospital JSY payment row lists Aadhaar and a copy of the bank passbook. It is a district payment checklist, not a universal statewide eligibility condition. Confirm current requirements at the facility.",
      "ta": "சென்னை மாவட்ட அரசு மருத்துவமனை JSY பணம் வழங்கும் பட்டியலில் ஆதார் மற்றும் வங்கிப் புத்தக நகல் உள்ளது. இது மாவட்டப் பணம் வழங்கும் பட்டியல்; மாநிலம் முழுவதற்குமான தகுதி விதி அல்ல. மருத்துவமனையில் தற்போதைய தேவையை உறுதி செய்யவும்.",
      "hi": "चेन्नई जिला सार्वजनिक अस्पताल JSY भुगतान सूची में आधार और बैंक पासबुक प्रति है। यह जिला भुगतान सूची है, राज्यव्यापी पात्रता नियम नहीं। संस्थान से वर्तमान आवश्यकता पूछें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-janani-suraksha",
    "id": "jsy-tn-thanjavur-rch",
    "topics": [
      "documents"
    ],
    "url": "https://thanjavur.nic.in/municipal-corporation/",
    "section": "Thanjavur Corporation antenatal and JSY services",
    "checked": "2026-12-30",
    "summary": {
      "en": "Thanjavur Corporation's antenatal service list states that an RCH ID is required for JSY. Obtain the ID and confirm any alternatives with the local health worker; this local service listing is not a complete state checklist.",
      "ta": "தஞ்சாவூர் மாநகராட்சியின் கர்ப்பகால சேவைப் பட்டியலில் JSYக்கு RCH எண் தேவை என உள்ளது. உள்ளூர் சுகாதார ஊழியரிடம் எண்ணையும் மாற்று வழியையும் உறுதி செய்யவும்; இது முழு மாநில ஆவணப் பட்டியல் அல்ல.",
      "hi": "तंजावुर नगर निगम की प्रसवपूर्व सेवा सूची JSY के लिए RCH ID बताती है। स्थानीय स्वास्थ्यकर्मी से ID व विकल्प जाँचें; यह पूरी राज्य सूची नहीं।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-muthulakshmi-maternity",
    "id": "mrm-bs-erode-migrant-route",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://erode.nic.in/public-health-and-preventive-medicine/",
    "section": "Erode §3.1.1 migrant worker route",
    "checked": "2026-12-30",
    "summary": {
      "en": "Erode lists a special within-state migrant-worker route for eligible women at brick kilns, quarries, road or construction/infrastructure sites: register with VHN/UHN before 12 weeks; pregnancy certification from Hospital on Wheels or area PHC medical officer; local residence, recorded LMP and nationalised-bank savings account with RTGS facility. Confirm current conditions and instalment records with the nurse; district instalment descriptions differ.",
      "ta": "ஈரோடு மாவட்டப் பட்டியலில் தமிழகத்திற்குள் இடம்பெயர்ந்த செங்கல் சூளை, குவாரி, சாலை அல்லது கட்டுமானப் பணிப் பெண்களுக்கு சிறப்பு வழி: 12 வாரத்துக்குள் VHN/UHN பதிவு; நடமாடும் மருத்துவமனை அல்லது பகுதி PHC மருத்துவ அலுவலர் கர்ப்பச் சான்று; உள்ளூர் வசிப்பு, கடைசி மாதவிடாய் நாள் பதிவு, RTGS வசதியுள்ள தேசியமயமாக்கப்பட்ட வங்கி சேமிப்புக் கணக்கு. நடப்பு தவணை ஆவணங்களை செவிலியரிடம் உறுதி செய்யவும்; மாவட்ட விளக்கங்கள் மாறுபடுகின்றன.",
      "hi": "ईरोड जिले में राज्य के भीतर प्रवासी ईंट भट्ठा, खदान, सड़क/निर्माण कार्यस्थल की पात्र महिलाओं का विशेष मार्ग: 12 सप्ताह से पहले VHN/UHN पंजीकरण; मोबाइल अस्पताल या क्षेत्र PHC अधिकारी से गर्भावस्था प्रमाण; स्थानीय निवास, दर्ज LMP और RTGS वाला राष्ट्रीयकृत बैंक बचत खाता। वर्तमान किस्त रिकॉर्ड नर्स से जाँचें; जिला विवरण अलग हैं।"
    }
  },
  {
    "scheme": "ddu-gky",
    "id": "ddu-gky-2-guideline-scope",
    "topics": [
      "status"
    ],
    "url": "https://www.kaushal.rural.gov.in/assets/files/Deen%20Dayal%20Upadhyaya%20Grameen%20Kaushal%20Yojana.pdf#page=1",
    "section": "MoRD notification 02/2025, 5 May 2025",
    "checked": "2026-12-30",
    "summary": {
      "en": "DDU-GKY 2.0 guidelines apply from 1 April 2025. Projects approved and begun by 31 March 2025 remain under the 2016 guidance and applicable instructions. Confirm which project rules and current batch dates apply with the centre; registration is not a confirmed seat.",
      "ta": "DDU-GKY 2.0 விதிகள் 1 ஏப்ரல் 2025 முதல். 31 மார்ச் 2025க்குள் அனுமதித்து தொடங்கிய திட்டங்களுக்கு 2016 வழிகாட்டி மற்றும் பொருந்தும் அறிவுறுத்தல் தொடரும். எந்தத் திட்ட விதி, நடப்பு பயிற்சி தேதி என மையத்தில் உறுதி; பதிவு இட உறுதி அல்ல.",
      "hi": "DDU-GKY 2.0 नियम 1 अप्रैल 2025 से लागू हैं। 31 मार्च 2025 तक स्वीकृत और शुरू हुई परियोजनाएँ 2016 दिशानिर्देश व लागू निर्देशों में रहती हैं। केंद्र से परियोजना के नियम व वर्तमान बैच तारीख पूछें; पंजीकरण सीट की पुष्टि नहीं।"
    },
    "preferredTopics": [
      "status"
    ]
  },
  {
    "scheme": "ddu-gky",
    "id": "ddu-gky-2-deposit",
    "topics": [
      "fee",
      "benefit"
    ],
    "url": "https://www.kaushal.rural.gov.in/assets/files/Deen%20Dayal%20Upadhyaya%20Grameen%20Kaushal%20Yojana.pdf#page=42",
    "section": "DDU-GKY 2.0 §5.2.10, printed p37",
    "checked": "2026-12-30",
    "summary": {
      "en": "Training is publicly funded. Under 2.0, the implementing agency may collect a ₹250 security deposit from a selected trainee at batch commencement, to be refunded on completion and successful certification. Placement support after training requires placement evidence such as offer letter, salary slip, bank statement, PF or ESIC as applicable.",
      "ta": "அரசு நிதிப் பயிற்சி. 2.0 இல் தேர்வான பயிற்சியாளரிடம் தொடக்கத்தில் ₹250 வைப்புத்தொகை கேட்கலாம்; பயிற்சி முடித்து வெற்றிகரமாக சான்றிதழ் பெற்றால் திருப்பப்படும். பயிற்சிக்குப் பிந்தைய வேலைவாய்ப்பு உதவிக்கு பொருந்தும் பணி நியமனக் கடிதம், சம்பளச் சீட்டு, வங்கி அறிக்கை, PF அல்லது ESIC போன்ற சான்று தேவை.",
      "hi": "प्रशिक्षण सरकारी वित्तपोषित है। 2.0 में चुने गए प्रशिक्षु से बैच शुरू होने पर ₹250 सुरक्षा जमा लिया जा सकता है, प्रशिक्षण पूरा और प्रमाणन सफल होने पर वापसी होगी। प्रशिक्षण के बाद प्लेसमेंट सहायता के लिए लागू नियुक्ति पत्र, वेतन पर्ची, बैंक विवरण, PF या ESIC जैसे प्रमाण चाहिए।"
    },
    "preferredTopics": [
      "fee"
    ]
  },
  {
    "scheme": "ddu-gky",
    "id": "ddu-gky-app-registration",
    "topics": [
      "documents"
    ],
    "url": "https://www.kaushal.rural.gov.in/assets/files/DDUGKYWorkshop_v1.pdf#page=8",
    "section": "MoRD/NIC workshop: candidate registration prerequisites",
    "checked": "2026-12-30",
    "summary": {
      "en": "For the Kaushal Panjee app, keep Aadhaar authentication, mobile and email verification ready, plus your registration ID after registering. Never give Aadhaar/OTP to JanMitra. Ask the training centre for its current checklist (education and role proof, applicable special category/disability proof, photo, bank details, and whether parent or guardian consent is required if under 18). This is not a universal attachment list.",
      "ta": "Kaushal Panjee செயலிக்கு ஆதார் உறுதி, கைபேசி மற்றும் மின்னஞ்சல் உறுதிக்கு தயார்; பதிவுக்குப் பின் பதிவு எண். JanMitraவில் ஆதார் எண்/OTP அளிக்க வேண்டாம். பயிற்சி மையத்தில் நடப்பு பட்டியல் கேளுங்கள் (கல்வி/தொழில் சான்று, பொருந்தும் சிறப்புப் பிரிவு/மாற்றுத்திறன் சான்று, படம், வங்கி விவரம், 18க்கு கீழ் பெற்றோர்/பாதுகாவலர் ஒப்புதல் தேவையா). இது பொதுவான முழு இணைப்புப் பட்டியல் அல்ல.",
      "hi": "Kaushal Panjee ऐप हेतु आधार प्रमाणीकरण, मोबाइल व ईमेल सत्यापन तैयार रखें और पंजीकरण ID सुरक्षित रखें। JanMitra में आधार नंबर/OTP न दें। प्रशिक्षण केंद्र से वर्तमान सूची पूछें (शिक्षा/जॉब रोल, लागू विशेष वर्ग/दिव्यांगता प्रमाण, फोटो, बैंक विवरण और 18 से कम पर अभिभावक सहमति जरूरी है या नहीं)। यह सार्वभौमिक संलग्नक सूची नहीं।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "rseti",
    "id": "rseti-kaushal-panjee-enrolment",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://www.kaushal.rural.gov.in/assets/files/RSETI%20Workshop%20Technical%20Director%20Presentation.pdf#page=10",
    "section": "MoRD/NIC RSETI Unified Application 2.0, candidate registration p10",
    "checked": "2026-12-30",
    "summary": {
      "en": "MoRD/NIC Unified Application 2.0 uses the Kaushal Panjee Android app for RSETI candidate enrolment. Keep the registration ID after enrolment; ask the district institute about eKYC assistance and current course-specific proof.",
      "ta": "MoRD/NIC ஒருங்கிணைந்த செயலி 2.0 இல் RSETI விண்ணப்பதாரர் சேர்க்கைக்கு Kaushal Panjee Android செயலி பயன்படுகிறது. சேர்ந்த பின் பதிவு எண் பாதுகாக்கவும்; eKYC உதவி மற்றும் நடப்பு பாடச் சான்றுகளை மாவட்டப் பயிற்சி மையத்தில் கேளுங்கள்.",
      "hi": "MoRD/NIC एकीकृत ऐप 2.0 में RSETI उम्मीदवार का नामांकन Kaushal Panjee Android ऐप से होता है। नामांकन ID सुरक्षित रखें; eKYC सहायता और वर्तमान कोर्स प्रमाण जिला संस्थान से पूछें।"
    },
    "preferredTopics": [
      "documents",
      "apply"
    ]
  },
  {
    "scheme": "haryana-old-age-samman",
    "id": "hr-oas-pension-difference",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://cdnbbsr.s3waas.gov.in/s392bbd31f8e0e43a7da8a6295b251725f/uploads/2024/07/202407091260933721.pdf#page=1",
    "section": "Gazette No. 40/10/2024-4SW, 8 July 2024, amended exclusion",
    "checked": "2026-12-30",
    "summary": {
      "en": "The 8 July 2024 gazette substituted the exclusion: qualifying Government, local/statutory-body or Government-owned/controlled organization retirees whose monthly pension or annuity is below the prevailing Old Age Samman Allowance may receive only the difference, subject to all other eligibility conditions. Verify pension type, amount and current rate; never presume full allowance.",
      "ta": "8 ஜூலை 2024 அரசிதழ் விலக்கை மாற்றியது: அரசு, உள்ளாட்சி/சட்டப்பூர்வ அமைப்பு அல்லது அரசு சொந்த/கட்டுப்பாட்டு நிறுவன ஓய்வுபெற்றோரின் மாத ஓய்வூதியம்/வருடாந்திரத் தொகை நடைமுறை முதியோர் உதவிக்குக் குறைவாக இருந்தால், மற்ற தகுதிகளுக்கு உட்பட்டு வித்தியாசம் மட்டுமே கிடைக்கலாம். ஓய்வூதிய வகை, தொகை, நடப்பு விகிதத்தை உறுதிசெய்யவும்; முழு உதவியை ஊகிக்க வேண்டாம்.",
      "hi": "8 जुलाई 2024 राजपत्र ने अपवर्जन बदला: पात्र सरकारी, स्थानीय/वैधानिक निकाय या सरकार के स्वामित्व/नियंत्रण वाले संगठन के सेवानिवृत्त व्यक्ति की मासिक पेंशन/वार्षिकी प्रचलित वृद्धावस्था सम्मान भत्ते से कम हो तो अन्य पात्रता शर्तों के अधीन केवल अंतर मिल सकता है। पेंशन प्रकार, रकम व वर्तमान दर जाँचें; पूरा भत्ता न मानें।"
    },
    "preferredTopics": [
      "eligibility"
    ]
  },
  {
    "scheme": "haryana-old-age-samman",
    "id": "hr-oas-ppp-age-proof",
    "topics": [
      "documents"
    ],
    "url": "https://haryanaassembly.gov.in/wp-content/uploads/2023/04/q-71.pdf#page=2",
    "section": "2023 Haryana Assembly question 71, reply (c), CRID electronic proof",
    "checked": "2026-12-30",
    "summary": {
      "en": "For unresolved age in the Family ID (PPP), the 2023 Assembly reply lists electronic CRID proofs: birth certificate, school leaving certificate with school records naming the citizen, matric certificate, or voter ID issued by 2017. This is a PPP correction route; the proactive process does not require universal paper submissions.",
      "ta": "Family ID (PPP)ல் வயது உறுதியாகவில்லை என்றால் 2023 சட்டமன்ற பதிலில் CRID மின்னணுச் சான்றுகள்: பிறப்புச் சான்று, பெயருடன் பள்ளிப் பதிவும் பள்ளி விலகல் சான்றும், மெட்ரிக் சான்று அல்லது 2017க்குள் வழங்கப்பட்ட வாக்காளர் அட்டை. இது குடும்ப அடையாளத் திருத்த வழி; எல்லோருக்கும் காகிதச் சான்று கட்டாயமல்ல.",
      "hi": "Family ID (PPP) में आयु अपुष्ट हो तो 2023 विधानसभा उत्तर में CRID के इलेक्ट्रॉनिक प्रमाण हैं: जन्म प्रमाण, नाम वाले स्कूली रिकॉर्ड के साथ स्कूल छोड़ने का प्रमाण, मैट्रिक प्रमाण या 2017 तक जारी मतदाता पहचान पत्र। यह PPP सुधार का मार्ग है; सक्रिय सेवा में सभी को कागजी दस्तावेज नहीं देने पड़ते।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "haryana-old-age-samman",
    "id": "hr-oas-saral-correction",
    "topics": [
      "documents"
    ],
    "url": "https://cdnbbsr.s3waas.gov.in/s392bbd31f8e0e43a7da8a6295b251725f/uploads/2021/11/20250423543069203.pdf#page=2",
    "section": "SARAL Old Age Samman Allowance service sheet, p2; confirm proactive correction route",
    "checked": "2026-12-30",
    "summary": {
      "en": "The SARAL service sheet lists residence evidence issued at least 15 years earlier (ration card, voter ID or photo voter list), or self-declaration plus alternative proof verified by DSWO; Family ID and savings-bank/passbook details. It lists Aadhaar as optional, but SEWA's proactive doorstep process may collect Aadhaar/photo. Confirm which correction route applies; not a universal new application list.",
      "ta": "SARAL சேவைத் தாளில் குறைந்தது 15 ஆண்டுகளுக்கு முன் வழங்கிய இருப்பிடச் சான்று (குடும்ப அட்டை, வாக்காளர் அட்டை அல்லது படமுள்ள வாக்காளர் பட்டியல்), இல்லாவிட்டால் சுய உறுதிமொழி மற்றும் DSWO சரிபார்க்கும் மாற்றுச் சான்று; Family ID, சேமிப்பு வங்கி/புத்தக விவரம். அதில் ஆதார் விருப்பம் என்றாலும் SEWA வீட்டிற்கு வரும் சேவையில் ஆதார்/படம் பெறலாம். பொருந்தும் திருத்த வழியை உறுதிசெய்யவும்; எல்லோருக்கும் புதிய மனுப் பட்டியல் அல்ல.",
      "hi": "SARAL सेवा पत्र में कम से कम 15 साल पहले जारी निवास प्रमाण (राशन कार्ड, मतदाता पत्र या फोटो वाली मतदाता सूची), या स्वघोषणा व वैकल्पिक प्रमाण की DSWO जाँच; Family ID और बचत खाता/पासबुक विवरण हैं। इसमें आधार वैकल्पिक है, पर SEWA की सक्रिय घर-पर सेवा आधार/फोटो ले सकती है। लागू सुधार प्रक्रिया पूछें; सभी के लिए नई आवेदन सूची नहीं।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "haryana-old-age-samman",
    "id": "hr-oas-saral-age-proof",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://cdnbbsr.s3waas.gov.in/s392bbd31f8e0e43a7da8a6295b251725f/uploads/2021/11/20250423543069203.pdf#page=1",
    "section": "SARAL Old Age Samman Allowance service sheet p1, alternative age proofs and DSWO referral",
    "checked": "2026-12-30",
    "summary": {
      "en": "For the SARAL service-sheet route, age can be shown with a listed birth record, Class 5/8/10 school certificate, Haryana voter card or photo voter-list entry. If none is available, the sheet describes applying to the District Social Welfare Officer for referral to a two-doctor civil-hospital age assessment. Ask whether this route applies to your current PPP correction.",
      "ta": "SARAL சேவைப் பட்டியல் வழியில் வயதுச் சான்றாகப் பட்டியலிட்ட பிறப்புச் சான்று, 5/8/10ஆம் வகுப்புப் பள்ளிச் சான்று, ஹரியானா வாக்காளர் அட்டை அல்லது புகைப்பட வாக்காளர் பட்டியல் பதிவு ஆகியவற்றில் ஒன்றைப் பயன்படுத்தலாம். எதுவுமில்லையெனில் மாவட்ட சமூக நல அலுவலர் மூலம் மாவட்ட அரசு மருத்துவமனையின் இரண்டு மருத்துவர் குழு வயது மதிப்பீட்டுக்கு பரிந்துரை கேட்கலாம். நடப்பு PPP திருத்தத்திற்கு இந்த வழி பொருந்துமா உறுதி செய்யவும்.",
      "hi": "SARAL सेवा सूची के मार्ग में आयु हेतु सूचीबद्ध जन्म प्रमाण, कक्षा 5/8/10 स्कूल प्रमाणपत्र, हरियाणा मतदाता कार्ड या फोटो मतदाता सूची में प्रविष्टि में से एक इस्तेमाल करें। कोई न हो तो जिला समाज कल्याण अधिकारी से जिला सिविल अस्पताल के दो डॉक्टरों द्वारा आयु आकलन हेतु रेफरल माँगने की प्रक्रिया बताई गई है। वर्तमान PPP सुधार में यह मार्ग लागू है या नहीं जाँचें।"
    }
  },
  {
    "scheme": "tn-tabcedco-group",
    "id": "tab-gls-cuddalore-checklist",
    "topics": [
      "documents"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "Cuddalore District, TABCEDCO Group Loan Scheme row",
    "checked": "2026-12-30",
    "summary": {
      "en": "The Cuddalore District GLS row lists income, community and nativity certificates, Aadhaar, family ration card, two passport-size photos, bank passbook copy and project quotation. Also retain SHG membership/grading evidence and check state portal/lender requirements (including PAN and any applicable security); district list is not a universal group upload specification.",
      "ta": "கடலூர் மாவட்ட GLS பட்டியலில் வருமானம், சமூக, பூர்வீகச் சான்றுகள், ஆதார், குடும்ப அட்டை, இரண்டு பாஸ்போர்ட் அளவு படங்கள், வங்கிப் புத்தக நகல் மற்றும் திட்ட விலைப்புள்ளி. குழு உறுப்பினர்/தரமதிப்பீட்டுச் சான்றும் வைத்துக் கொண்டு மாநில தளம்/வங்கி தேவைகளை (PAN, பொருந்தும் பிணை உட்பட) உறுதிசெய்யவும்; மாவட்டப் பட்டியல் எல்லாக் குழுக்களுக்கும் ஒரே பதிவேற்றப் பட்டியல் அல்ல.",
      "hi": "कडलूर जिला GLS सूची में आय, समुदाय व मूल निवास प्रमाणपत्र, आधार, पारिवारिक राशन कार्ड, दो पासपोर्ट आकार फोटो, बैंक पासबुक प्रति और परियोजना कोटेशन हैं। SHG सदस्यता/ग्रेडिंग प्रमाण भी रखें और राज्य पोर्टल/ऋणदाता की शर्तें (PAN व लागू सुरक्षा) जाँचें; जिला सूची सभी समूह की सार्वभौमिक अपलोड सूची नहीं।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "pmkvy",
    "id": "pmkvy-sidh-batch-workflow",
    "topics": [
      "apply"
    ],
    "url": "https://support.nsdcindia.org/portal/en/kb/articles/candidate-registration-enrollment-process-on-skill-india-digital-portal-sid",
    "section": "NSDC SIDH candidate registration/enrollment, steps 1–20",
    "checked": "2026-12-30",
    "summary": {
      "en": "On Skill India Digital Hub, sign in/register as Learner; complete mobile OTP/PIN and Aadhaar e-KYC. Select PMKVY 4.0, job role and up to five available batch IDs; submit interest and profile. Check My Dashboard > Applications; accept the training centre's approved invite, then the centre enrols you. Showing interest is not admission.",
      "ta": "Skill India Digital Hubல் Learner ஆக பதிவு/உள்நுழைவு செய்து கைபேசி OTP/PIN, ஆதார் e-KYC முடிக்கவும். PMKVY 4.0, தொழில் பிரிவு, அதிகபட்சம் ஐந்து நடப்பு பயிற்சித் தொகுதி ID தேர்ந்து ஆர்வப் பதிவு/சுயவிவரம் அளிக்கவும். My Dashboard > Applications பார்த்து மையம் அங்கீகரித்த அழைப்பை ஏற்கவும்; மையம் சேர்க்கும். ஆர்வப் பதிவு மட்டும் சேர்க்கை அல்ல.",
      "hi": "Skill India Digital Hub पर Learner बनकर पंजीकरण/लॉगिन, मोबाइल OTP/PIN और आधार e-KYC पूरा करें। PMKVY 4.0, जॉब रोल और अधिकतम पाँच उपलब्ध बैच ID चुनकर रुचि व प्रोफाइल जमा करें। My Dashboard > Applications में केंद्र का स्वीकृत आमंत्रण स्वीकारें; फिर केंद्र नामांकन करता है। केवल रुचि देना प्रवेश नहीं।"
    },
    "preferredTopics": [
      "apply"
    ]
  },
  {
    "scheme": "pmkvy",
    "id": "pmkvy-sidh-ekyc",
    "topics": [
      "documents"
    ],
    "url": "https://support.nsdcindia.org/portal/en/kb/articles/sid-ekyc-biometric-authentication",
    "section": "NSDC SIDH biometric e-KYC user manual, official alternative to OTP workflow",
    "checked": "2026-12-30",
    "summary": {
      "en": "NSDC's SIDH support guide describes mobile OTP and Aadhaar-linked OTP for e-KYC; a separate official biometric e-KYC option requires a compatible configured reader. Use trained centre assistance if needed, and enter Aadhaar/OTP only on the official authorized process. Education and prior-experience evidence remain job-role specific, so no single complete attachment list applies.",
      "ta": "NSDC SIDH உதவி வழிகாட்டியில் கைபேசி OTP, ஆதாருடன் இணைந்த கைபேசி OTP மூலம் e-KYC; தனி அதிகாரப்பூர்வ உயிர்முறை e-KYC வழிக்கு பொருந்தும் அமைக்கப்பட்ட கருவி தேவை. தேவைப்பட்டால் அங்கீகரிக்கப்பட்ட பயிற்சி மைய உதவி பெறவும்; ஆதார்/OTP அரசு அங்கீகரித்த நடைமுறையில் மட்டும். கல்வி, முன் அனுபவச் சான்றுகள் தொழில் பிரிவைப் பொறுத்தது; ஒரே முழுப் பட்டியல் இல்லை.",
      "hi": "NSDC SIDH सहायता मार्ग में मोबाइल OTP और आधार से जुड़े मोबाइल OTP द्वारा e-KYC बताया गया है; अलग आधिकारिक बायोमीट्रिक e-KYC के लिए संगत कॉन्फ़िगर रीडर चाहिए। जरूरत पर अधिकृत प्रशिक्षण केंद्र से सहायता लें; आधार/OTP केवल आधिकारिक प्रक्रिया में दें। शिक्षा व अनुभव प्रमाण जॉब रोल पर निर्भर हैं; एक पूर्ण सूची सभी पर लागू नहीं।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-solar-pumpset",
    "id": "tn-solar-pump-aadhaar-alternatives",
    "topics": [
      "documents"
    ],
    "url": "https://stationeryprinting.tn.gov.in/extraordinary/2022/389_Ex_II_1.pdf#page=6",
    "section": "G.O.Ms.No.151 (11 July 2022), Notification III, §§1–3, 5–6; Gazette pp. 6–7",
    "checked": "2026-12-31",
    "summary": {
      "en": "For this Tamil Nadu scheme, G.O. 151 (11 Jul 2022) requires Aadhaar proof or authentication. If not assigned Aadhaar, enrol first and provide the enrolment slip plus one listed ID, e.g. photo bank/post-office passbook, ration card, voter ID, PAN, passport, MGNREGA card, Kisan photo passbook, driving licence or officer-issued photo certificate. Other department-specified ID is also allowed. For biometric failure ask the department about OTP/TOTP and its exception procedure. Use official channels only; never send ID numbers or OTP to JanMitra.",
      "ta": "இந்தத் தமிழ்நாடு திட்டத்திற்கு 11 ஜூலை 2022 அரசாணை 151: ஆதார் சான்று அல்லது சரிபார்ப்பு. ஆதார் இன்னும் கிடைக்காவிட்டால் பதிவு செய்து பதிவு ரசீதுடன் பட்டியலில் உள்ள ஒரு அடையாளம் அளிக்கவும்: புகைப்பட வங்கி/அஞ்சல் புத்தகம், குடும்ப அட்டை, வாக்காளர் அட்டை, PAN, பாஸ்போர்ட், MGNREGA அட்டை, விவசாயி புகைப்படப் புத்தகம், ஓட்டுநர் உரிமம் அல்லது அலுவலர் வழங்கிய புகைப்படச் சான்று போன்றவை. துறை குறிப்பிடும் பிற சான்றும் பொருந்தும். உயிர்முறை சரிபார்ப்பு தோல்விக்கு OTP/TOTP மற்றும் அதிகாரப்பூர்வ விதிவிலக்கு நடைமுறையைக் கேளுங்கள். JanMitraவில் அடையாள எண்/OTP அளிக்க வேண்டாம்.",
      "hi": "इस तमिलनाडु योजना में 11 जुलाई 2022 के शासनादेश 151 के तहत आधार प्रमाण या सत्यापन जरूरी है। आधार अभी जारी न हो तो नामांकन करके पर्ची और सूची की एक ID दें: फोटो बैंक/डाक पासबुक, राशन कार्ड, वोटर ID, PAN, पासपोर्ट, मनरेगा कार्ड, किसान फोटो पासबुक, ड्राइविंग लाइसेंस या अधिकारी का फोटो प्रमाण। विभाग द्वारा निर्दिष्ट अन्य प्रमाण भी स्वीकार्य है। बायोमेट्रिक विफलता पर विभाग से OTP/TOTP और आधिकारिक अपवाद प्रक्रिया पूछें। JanMitra में पहचान नंबर या OTP न दें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-farm-mechanisation",
    "id": "tn-farm-smam-aadhaar-alternatives",
    "topics": [
      "documents"
    ],
    "url": "https://stationeryprinting.tn.gov.in/extraordinary/2022/389_Ex_II_1.pdf#page=6",
    "section": "G.O.Ms.No.151 (11 July 2022), Notification III, §§1–3, 5–6; Gazette pp. 6–7",
    "checked": "2026-12-31",
    "summary": {
      "en": "For this Tamil Nadu scheme, G.O. 151 (11 Jul 2022) requires Aadhaar proof or authentication. If not assigned Aadhaar, enrol first and provide the enrolment slip plus one listed ID, e.g. photo bank/post-office passbook, ration card, voter ID, PAN, passport, MGNREGA card, Kisan photo passbook, driving licence or officer-issued photo certificate. Other department-specified ID is also allowed. For biometric failure ask the department about OTP/TOTP and its exception procedure. Use official channels only; never send ID numbers or OTP to JanMitra.",
      "ta": "இந்தத் தமிழ்நாடு திட்டத்திற்கு 11 ஜூலை 2022 அரசாணை 151: ஆதார் சான்று அல்லது சரிபார்ப்பு. ஆதார் இன்னும் கிடைக்காவிட்டால் பதிவு செய்து பதிவு ரசீதுடன் பட்டியலில் உள்ள ஒரு அடையாளம் அளிக்கவும்: புகைப்பட வங்கி/அஞ்சல் புத்தகம், குடும்ப அட்டை, வாக்காளர் அட்டை, PAN, பாஸ்போர்ட், MGNREGA அட்டை, விவசாயி புகைப்படப் புத்தகம், ஓட்டுநர் உரிமம் அல்லது அலுவலர் வழங்கிய புகைப்படச் சான்று போன்றவை. துறை குறிப்பிடும் பிற சான்றும் பொருந்தும். உயிர்முறை சரிபார்ப்பு தோல்விக்கு OTP/TOTP மற்றும் அதிகாரப்பூர்வ விதிவிலக்கு நடைமுறையைக் கேளுங்கள். JanMitraவில் அடையாள எண்/OTP அளிக்க வேண்டாம்.",
      "hi": "इस तमिलनाडु योजना में 11 जुलाई 2022 के शासनादेश 151 के तहत आधार प्रमाण या सत्यापन जरूरी है। आधार अभी जारी न हो तो नामांकन करके पर्ची और सूची की एक ID दें: फोटो बैंक/डाक पासबुक, राशन कार्ड, वोटर ID, PAN, पासपोर्ट, मनरेगा कार्ड, किसान फोटो पासबुक, ड्राइविंग लाइसेंस या अधिकारी का फोटो प्रमाण। विभाग द्वारा निर्दिष्ट अन्य प्रमाण भी स्वीकार्य है। बायोमेट्रिक विफलता पर विभाग से OTP/TOTP और आधिकारिक अपवाद प्रक्रिया पूछें। JanMitra में पहचान नंबर या OTP न दें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-micro-irrigation",
    "id": "tn-pdmc-aadhaar-alternatives",
    "topics": [
      "documents"
    ],
    "url": "https://stationeryprinting.tn.gov.in/extraordinary/2022/389_Ex_II_1.pdf#page=4",
    "section": "G.O.Ms.No.151 (11 July 2022), Notification II, §§1–3, 5–6; Gazette pp. 4–5",
    "checked": "2026-12-31",
    "summary": {
      "en": "For this Tamil Nadu scheme, G.O. 151 (11 Jul 2022) requires Aadhaar proof or authentication. If not assigned Aadhaar, enrol first and provide the enrolment slip plus one listed ID, e.g. photo bank/post-office passbook, ration card, voter ID, PAN, passport, MGNREGA card, Kisan photo passbook, driving licence or officer-issued photo certificate. Other department-specified ID is also allowed. For biometric failure ask the department about OTP/TOTP and its exception procedure. Use official channels only; never send ID numbers or OTP to JanMitra.",
      "ta": "இந்தத் தமிழ்நாடு திட்டத்திற்கு 11 ஜூலை 2022 அரசாணை 151: ஆதார் சான்று அல்லது சரிபார்ப்பு. ஆதார் இன்னும் கிடைக்காவிட்டால் பதிவு செய்து பதிவு ரசீதுடன் பட்டியலில் உள்ள ஒரு அடையாளம் அளிக்கவும்: புகைப்பட வங்கி/அஞ்சல் புத்தகம், குடும்ப அட்டை, வாக்காளர் அட்டை, PAN, பாஸ்போர்ட், MGNREGA அட்டை, விவசாயி புகைப்படப் புத்தகம், ஓட்டுநர் உரிமம் அல்லது அலுவலர் வழங்கிய புகைப்படச் சான்று போன்றவை. துறை குறிப்பிடும் பிற சான்றும் பொருந்தும். உயிர்முறை சரிபார்ப்பு தோல்விக்கு OTP/TOTP மற்றும் அதிகாரப்பூர்வ விதிவிலக்கு நடைமுறையைக் கேளுங்கள். JanMitraவில் அடையாள எண்/OTP அளிக்க வேண்டாம்.",
      "hi": "इस तमिलनाडु योजना में 11 जुलाई 2022 के शासनादेश 151 के तहत आधार प्रमाण या सत्यापन जरूरी है। आधार अभी जारी न हो तो नामांकन करके पर्ची और सूची की एक ID दें: फोटो बैंक/डाक पासबुक, राशन कार्ड, वोटर ID, PAN, पासपोर्ट, मनरेगा कार्ड, किसान फोटो पासबुक, ड्राइविंग लाइसेंस या अधिकारी का फोटो प्रमाण। विभाग द्वारा निर्दिष्ट अन्य प्रमाण भी स्वीकार्य है। बायोमेट्रिक विफलता पर विभाग से OTP/TOTP और आधिकारिक अपवाद प्रक्रिया पूछें। JanMitra में पहचान नंबर या OTP न दें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-bc-welfare-hostels",
    "id": "tn-bc-hostels-cuddalore-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://cuddalore.nic.in/new-page/",
    "section": "BC/MBC & Minorities Welfare, school and college hostel row (Cuddalore district-published checklist)",
    "checked": "2026-12-31",
    "summary": {
      "en": "Cuddalore district lists student and parent Aadhaar, family ration card, income, community and nativity certificates, school transfer certificate and a photograph for free school/college hostels. This is an offline district checklist, not a universal statewide requirement. Contact the district welfare office or warden; ask about the Gazette identity alternatives and local timing.",
      "ta": "கடலூர் மாவட்ட இலவசப் பள்ளி/கல்லூரி விடுதிப் பட்டியல்: மாணவர் மற்றும் பெற்றோர் ஆதார், குடும்ப அட்டை, வருமானம், சமூக மற்றும் பிறப்பிடச் சான்றுகள், பள்ளி மாற்றுச் சான்று, புகைப்படம். இது மாவட்ட நேரடி விண்ணப்பப் பட்டியல்; மாநிலம் முழுவதற்கான கட்டாயப் பட்டியல் அல்ல. மாவட்ட அலுவலர் அல்லது விடுதி காப்பாளரிடம் அரசிதழ் அடையாள மாற்று வழி மற்றும் ஆவண நேரத்தை உறுதி செய்யுங்கள்.",
      "hi": "कुड्डालोर जिले की मुफ्त स्कूल/कॉलेज छात्रावास सूची में छात्र तथा अभिभावक का आधार, राशन कार्ड, आय, समुदाय व मूल निवास प्रमाण, स्कूल स्थानांतरण प्रमाणपत्र और फोटो हैं। यह जिले की ऑफलाइन सूची है, पूरे राज्य की अनिवार्य सूची नहीं। जिला कल्याण अधिकारी या वार्डन से राजपत्र के पहचान विकल्प और समय पूछें."
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-bc-welfare-hostels",
    "id": "tn-bc-hostels-ariyalur-timing",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://ariyalur.nic.in/departments/bc-mbc-dnc-and-minorities-welfare/",
    "section": "Students Hostels, certificate submission after admission",
    "checked": "2026-12-31",
    "summary": {
      "en": "Ariyalur district guidance allows parental annual income and community certificates to be provided after hostel admission instead of with the initial form. Confirm your hostel’s application timing with its warden; a missing certificate at filing is not itself a reason to assume rejection.",
      "ta": "அரியலூர் மாவட்ட வழிகாட்டுதலின்படி பெற்றோரின் ஆண்டு வருமானம் மற்றும் சமூகச் சான்றுகளை ஆரம்ப விண்ணப்பத்துடன் இல்லாமல் விடுதியில் சேர்ந்த பிறகு அளிக்கலாம். உங்கள் விடுதி காப்பாளரிடம் தற்போதைய காலத்தை உறுதி செய்யுங்கள்; விண்ணப்பத்தில் சான்று இல்லாததால் மட்டும் நிராகரிப்பு என ஊகிக்க வேண்டாம்.",
      "hi": "अरियालुर जिले के मार्गदर्शन में अभिभावक की वार्षिक आय और समुदाय प्रमाणपत्र प्रारंभिक फॉर्म के साथ नहीं, प्रवेश के बाद दिए जा सकते हैं। अपने छात्रावास के वार्डन से वर्तमान समय की पुष्टि करें; फॉर्म के समय प्रमाण न होने को अपने आप अस्वीकृति न मानें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-bc-welfare-hostels",
    "id": "tn-bc-hostels-theni-plantation-exception",
    "topics": [
      "documents",
      "eligibility"
    ],
    "url": "https://bcw.tn.gov.in/sub_page/7",
    "section": "Hostels: children of plantation workers near Theni / Kerala border",
    "checked": "2026-12-31",
    "summary": {
      "en": "The Tamil Nadu BC Welfare Directorate exempts poor Tamil Nadu-born children of workers in plantations near the Kerala border adjoining Theni from income and community certificates for admission to Theni BC/MBC/DNC hostels. Their parents’ declaration is used. This specific exception is not a general exemption for all hostels.",
      "ta": "தேனி மாவட்டத்தை ஒட்டிய கேரள எல்லைத் தோட்டங்களில் பணிபுரியும் தொழிலாளர்களின் தமிழ்நாட்டில் பிறந்த ஏழைக் குழந்தைகளுக்கு தேனி BC/MBC/DNC விடுதி சேர்க்கையில் வருமானம், சமூகச் சான்றுகள் தேவையில்லை என மாநில பிற்படுத்தப்பட்டோர் நல இயக்குநரகம் கூறுகிறது. பெற்றோர் உறுதிமொழி பயன்படுத்தப்படும். இது எல்லா விடுதிகளுக்குமான பொது விதிவிலக்கல்ல.",
      "hi": "तमिलनाडु पिछड़ा वर्ग कल्याण निदेशालय के अनुसार थेनी के पास केरल सीमा के बागानों में काम करने वाले श्रमिकों के तमिलनाडु में जन्मे गरीब बच्चों के लिए थेनी BC/MBC/DNC छात्रावास प्रवेश में आय और समुदाय प्रमाणपत्र से छूट है। अभिभावक की घोषणा उपयोग होती है; यह सभी छात्रावासों के लिए सामान्य छूट नहीं है।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-bc-postmatric",
    "id": "tn-bc-postmatric-soel-2026-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://tndalu.ac.in/public/storage/cms/6af6a449ce914.pdf#page=1",
    "section": "TNDALU School of Excellence in Law circular 3218/SOEL/UG/S8/2026, 12 Nov 2026, fresh 2026–27",
    "checked": "2026-12-31",
    "summary": {
      "en": "TNDALU School of Excellence in Law’s fresh scholarship circular for its listed law programmes asks for updated income and community e-certificates, Aadhaar-linked bank account, Class 10 and 12 marksheets, UMIS and Aadhaar card. Its campus filing deadline of 30 November 2026 has passed. Confirm your institution’s current route; do not treat this one campus checklist as statewide or upload personal identifiers to JanMitra.",
      "ta": "TNDALU சட்ட சிறப்புப் பள்ளியின் பட்டியலிடப்பட்ட சட்டப் படிப்புகளுக்கான 2026–27 புதிய உதவித்தொகை சுற்றறிக்கை: புதுப்பித்த மின்னணு வருமானம் மற்றும் சமூகச் சான்றுகள், ஆதார் இணைந்த வங்கிக் கணக்கு, 10/12ஆம் வகுப்பு மதிப்பெண் சான்றுகள், UMIS, ஆதார் அட்டை. அந்த வளாகத்தின் 30 நவம்பர் 2026 கடைசித் தேதி கடந்தது. உங்கள் நிறுவனத்தின் தற்போதைய வழியை உறுதி செய்யுங்கள்; இந்த வளாகப் பட்டியல் மாநிலம் முழுவதற்கும் அல்ல; JanMitraவில் அடையாளங்களைப் பதிவேற்ற வேண்டாம்.",
      "hi": "TNDALU स्कूल ऑफ एक्सीलेंस इन लॉ के सूचीबद्ध विधि पाठ्यक्रमों की नई 2026–27 छात्रवृत्ति सूचना में अद्यतन आय और समुदाय ई-प्रमाणपत्र, आधार-युक्त बैंक खाता, कक्षा 10 व 12 अंकपत्र, UMIS और आधार कार्ड बताए गए हैं। उस परिसर की 30 नवंबर 2026 की समयसीमा बीत चुकी है। अपने संस्थान की वर्तमान प्रक्रिया जाँचें; यह पूरे राज्य की सूची नहीं है और JanMitra में पहचान विवरण न डालें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "tn-tribal-scholarship",
    "id": "tn-tribal-base-postmatric-checklist",
    "topics": [
      "documents"
    ],
    "url": "https://www.tntribalwelfare.tn.gov.in/Pages/PostMatric.php",
    "section": "Directorate Tribal Welfare: Required Documents for base ST Post-Matric Scholarship, not separate special top-up",
    "checked": "2026-12-31",
    "summary": {
      "en": "For the underlying ST Post-Matric Scholarship only, the Directorate lists community and income certificates, last-year marksheet, institution bonafide certificate, bank passbook copy and Aadhaar. The official route is the Postmatric Scholarship Portal. These documents are for the base award, not a verified separate special medical-fee top-up checklist; ask your institution about the individual top-up sanction.",
      "ta": "அடிப்படை ST பள்ளிக்குப் பிந்தைய உதவித்தொகைக்கு மட்டும் இயக்குநரகப் பட்டியல்: சமூக/வருமானச் சான்றுகள், முந்தைய ஆண்டு மதிப்பெண் சான்று, நிறுவன bonafide சான்று, வங்கிப் புத்தக நகல், ஆதார். அரசு Postmatric Scholarship Portal வழி. இவை அடிப்படை உதவிக்கானவை; சிறப்பு மருத்துவக் கட்டண கூடுதல் உதவிக்கான தனிச் சரிபார்க்கப்பட்ட பட்டியல் அல்ல; உங்கள் நிறுவனத்தில் தனி ஒப்புதலை உறுதி செய்யுங்கள்.",
      "hi": "केवल मूल ST पोस्ट-मैट्रिक छात्रवृत्ति के लिए निदेशालय ने समुदाय और आय प्रमाणपत्र, पिछले वर्ष का अंकपत्र, संस्थान का बोनाफाइड प्रमाण, बैंक पासबुक प्रति और आधार बताए हैं। आधिकारिक पोस्ट-मैट्रिक छात्रवृत्ति पोर्टल उपयोग करें। यह मूल पुरस्कार की सूची है, विशेष चिकित्सा शुल्क टॉप-अप की अलग सत्यापित सूची नहीं; संस्था से व्यक्तिगत मंजूरी पूछें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "day-nrlm-shg",
    "id": "day-nrlm-rbi-revised-credit-dec2026",
    "topics": [
      "apply",
      "documents"
    ],
    "url": "https://rbi.org.in/Scripts/NotificationUser.aspx?Id=13811&Mode=0",
    "section": "RBI/2026-27/352, 29 Dec 2026, paragraph 2(i), Appendix I and repealed circular list",
    "checked": "2026-12-31",
    "summary": {
      "en": "RBI issued a consolidated government-sponsored credit instruction on 29 December 2026, referring banks to revised ministry guidelines for DAY-NRLM in Appendix I and repealing its earlier 2025 master circular. The revised appendix could not be independently read during review. Confirm current SHG credit terms and bank-specific documents with the bank or livelihood mission; the previous circular is not proof of current rates or guaranteed credit.",
      "ta": "29 டிசம்பர் 2026 RBI புதிய அரசு ஆதரவு கடன் அறிவுறுத்தலில் DAY-NRLMக்கு இணைப்பு I இல் திருத்தப்பட்ட அமைச்சக விதிகளின்படி வங்கிகள் செயல்பட வேண்டும்; முந்தைய 2025 முக்கிய சுற்றறிக்கை ரத்து செய்யப்பட்டது. திருத்தப்பட்ட இணைப்பை ஆய்வில் தனியாகப் படிக்க இயலவில்லை. நடப்பு SHG கடன் விதிகள் மற்றும் வங்கி ஆவணங்களை வங்கி அல்லது வாழ்வாதார இயக்கத்திடம் உறுதிசெய்யுங்கள்; பழைய சுற்றறிக்கை நடப்பு வட்டி அல்லது உறுதியான கடனுக்குச் சான்றல்ல.",
      "hi": "29 दिसंबर 2026 के RBI सरकारी ऋण निर्देश में बैंकों को DAY-NRLM के संशोधित मंत्रालय दिशानिर्देश, परिशिष्ट I, अपनाने को कहा गया और 2025 का पुराना मास्टर सर्कुलर निरस्त हुआ। संशोधित परिशिष्ट स्वतंत्र रूप से पढ़ा नहीं जा सका। वर्तमान SHG ऋण शर्तें और बैंक-विशिष्ट दस्तावेज बैंक या आजीविका मिशन से जाँचें; पूर्व सर्कुलर वर्तमान ब्याज या निश्चित ऋण का प्रमाण नहीं है।"
    },
    "preferredTopics": [
      "apply",
      "documents"
    ]
  },
  {
    "scheme": "mudra",
    "id": "pmmy-bob-branch-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://bankofbaroda.bank.in/loans/pradhan-mantri-mudra-yojana",
    "section": "Bank of Baroda PMMY Documentation; branch lender-specific list",
    "checked": "2026-12-31",
    "summary": {
      "en": "Bank of Baroda's PMMY branch checklist: completed loan form, a permitted identity proof and address proof for each applicant, business identity/address records, recent photos, applicable community/minority proof, and evidence of the credit need such as supplier quotations. The bank may ask for further sanction-specific records. Other lenders may differ.",
      "ta": "பேங்க் ஆஃப் பரோடா PMMY கிளைப் பட்டியல்: பூர்த்தி செய்த கடன் படிவம், ஒவ்வொரு விண்ணப்பதாரருக்கும் ஏற்ற அடையாள/முகவரிச் சான்று, தொழில் அடையாளம்/முகவரி ஆவணங்கள், சமீபத்திய புகைப்படம், பொருந்தும் சமூக/சிறுபான்மைச் சான்று, கடன் தேவைக்கான விற்பனையாளர் விலைப்புள்ளி போன்ற ஆதாரம். ஒப்புதலுக்கான கூடுதல் ஆவணங்களை வங்கி கேட்கலாம்; பிற வங்கிகள் வேறுபடலாம்.",
      "hi": "बैंक ऑफ बड़ौदा की PMMY शाखा सूची: भरा हुआ ऋण फॉर्म, प्रत्येक आवेदक का स्वीकार्य पहचान व पता प्रमाण, व्यवसाय पहचान/पता दस्तावेज़, हाल की फोटो, लागू समुदाय/अल्पसंख्यक प्रमाण और ऋण आवश्यकता का प्रमाण जैसे आपूर्तिकर्ता कोटेशन। बैंक मंजूरी के लिए अतिरिक्त दस्तावेज़ माँग सकता है। अन्य ऋणदाताओं की सूची भिन्न हो सकती है."
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "mudra",
    "id": "pmmy-bob-digital-docs",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://bankofbaroda.bank.in/business-banking/msme-banking/loans-and-advances/digital-mudra-loan",
    "section": "Bank of Baroda Digital Mudra prerequisites; existing individual/sole-proprietor route",
    "checked": "2026-12-31",
    "summary": {
      "en": "Bank of Baroda's separate Digital Mudra route for existing individual/sole-proprietor businesses lists PAN, Udyam details, GST login if registered, registered mobile, digitally downloaded six-month bank statement, applicable business registration/KYC, associate concerns and existing loan details. The page lists optional email and valid mobile. This is a lender-specific digital route, not all PMMY loans.",
      "ta": "பேங்க் ஆஃப் பரோடாவின் தனி Digital Mudra வழி ஏற்கெனவே தொழில் செய்யும் தனிநபர்/தனி உரிமையாளர்களுக்கு: PAN, உதயம் பதிவு, இருந்தால் GST உள்நுழைவு, பதிவு செய்த கைபேசி, மின்னணுவாகப் பதிவிறக்கிய ஆறு மாத வங்கி அறிக்கை, பொருந்தும் தொழில் பதிவு/KYC, தொடர்புடைய நிறுவனங்கள் மற்றும் கடன் விவரம். செல்லுபடியாகும் கைபேசி மற்றும் விருப்ப மின்னஞ்சல். இந்த வங்கியின் மின்னணு வழி மட்டுமே; அனைத்து PMMY கடன்களுக்கும் அல்ல.",
      "hi": "बैंक ऑफ बड़ौदा का अलग डिजिटल मुद्रा मार्ग मौजूदा व्यक्तिगत/एकल स्वामित्व वाले व्यवसाय के लिए है: PAN, उद्यम विवरण, पंजीकृत होने पर GST लॉगिन, पंजीकृत मोबाइल, डिजिटल रूप से डाउनलोड छह महीने का बैंक स्टेटमेंट, लागू व्यवसाय पंजीकरण/KYC, संबद्ध कारोबार और मौजूदा ऋण विवरण। वैध मोबाइल और वैकल्पिक ईमेल। यह बैंक-विशिष्ट डिजिटल मार्ग है, सभी PMMY ऋणों का नियम नहीं।"
    },
    "preferredTopics": [
      "documents",
      "apply"
    ]
  },
  {
    "scheme": "kl-kesru",
    "id": "kl-kesru-registration-prerequisites",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://employment.kerala.gov.in/en/registration-renewal/",
    "section": "Kerala Employment Department: original certificates for registration/verification (prerequisite only)",
    "checked": "2026-12-31",
    "summary": {
      "en": "If Employment Exchange registration is not yet active, Kerala's registration/renewal page lists original residence and age proofs, education/experience certificates and marks, community proof where claiming reservation, medical disability proof where applicable, and marital-status proof where claiming the relevant preference. For online registration, produce originals within 90 days to retain registration-date seniority. These are registration prerequisites, not the full loan checklist.",
      "ta": "வேலைவாய்ப்பு அலுவலகப் பதிவு இன்னும் நடப்பில் இல்லையெனில் கேரள பதிவு/புதுப்பிப்பு வழிகாட்டியில் இருப்பிடம், வயது, கல்வி/அனுபவம் மற்றும் மதிப்பெண் சான்றுகளின் அசல்கள்; இடஒதுக்கீடு கோரினால் சமூகச் சான்று, பொருந்தினால் மாற்றுத்திறன் மருத்துவச் சான்று, அதற்கான முன்னுரிமை கோரினால் திருமண நிலைச் சான்று குறிப்பிடப்பட்டுள்ளது. இணையப் பதிவின் தேதியிலிருந்து பணிமூப்பு பெற 90 நாட்களுக்குள் அசல்களை அளிக்கவும். இவை பதிவிற்கானவை, முழுக் கடன் ஆவணப் பட்டியல் அல்ல.",
      "hi": "यदि रोजगार कार्यालय में पंजीकरण सक्रिय नहीं है, केरल की पंजीकरण/नवीनीकरण सूची में निवास और आयु के मूल प्रमाण, शिक्षा/अनुभव प्रमाण व अंकपत्र, आरक्षण दावा होने पर समुदाय प्रमाण, लागू होने पर दिव्यांगता मेडिकल प्रमाण और संबंधित प्राथमिकता हेतु वैवाहिक स्थिति प्रमाण हैं। ऑनलाइन पंजीकरण की तारीख से वरिष्ठता पाने के लिए 90 दिन में मूल दस्तावेज दिखाएँ। यह पंजीकरण की शर्त है, ऋण की पूरी सूची नहीं।"
    }
  },
  {
    "scheme": "kl-job-club",
    "id": "kl-job-club-registration-prerequisites",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://employment.kerala.gov.in/en/registration-renewal/",
    "section": "Kerala Employment Department: original certificates for registration/verification (prerequisite only)",
    "checked": "2026-12-31",
    "summary": {
      "en": "If Employment Exchange registration is not yet active, Kerala's registration/renewal page lists original residence and age proofs, education/experience certificates and marks, community proof where claiming reservation, medical disability proof where applicable, and marital-status proof where claiming the relevant preference. For online registration, produce originals within 90 days to retain registration-date seniority. These are registration prerequisites, not the full loan checklist.",
      "ta": "வேலைவாய்ப்பு அலுவலகப் பதிவு இன்னும் நடப்பில் இல்லையெனில் கேரள பதிவு/புதுப்பிப்பு வழிகாட்டியில் இருப்பிடம், வயது, கல்வி/அனுபவம் மற்றும் மதிப்பெண் சான்றுகளின் அசல்கள்; இடஒதுக்கீடு கோரினால் சமூகச் சான்று, பொருந்தினால் மாற்றுத்திறன் மருத்துவச் சான்று, அதற்கான முன்னுரிமை கோரினால் திருமண நிலைச் சான்று குறிப்பிடப்பட்டுள்ளது. இணையப் பதிவின் தேதியிலிருந்து பணிமூப்பு பெற 90 நாட்களுக்குள் அசல்களை அளிக்கவும். இவை பதிவிற்கானவை, முழுக் கடன் ஆவணப் பட்டியல் அல்ல.",
      "hi": "यदि रोजगार कार्यालय में पंजीकरण सक्रिय नहीं है, केरल की पंजीकरण/नवीनीकरण सूची में निवास और आयु के मूल प्रमाण, शिक्षा/अनुभव प्रमाण व अंकपत्र, आरक्षण दावा होने पर समुदाय प्रमाण, लागू होने पर दिव्यांगता मेडिकल प्रमाण और संबंधित प्राथमिकता हेतु वैवाहिक स्थिति प्रमाण हैं। ऑनलाइन पंजीकरण की तारीख से वरिष्ठता पाने के लिए 90 दिन में मूल दस्तावेज दिखाएँ। यह पंजीकरण की शर्त है, ऋण की पूरी सूची नहीं।"
    }
  },
  {
    "scheme": "kl-saranya",
    "id": "kl-saranya-registration-prerequisites",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://employment.kerala.gov.in/en/registration-renewal/",
    "section": "Kerala Employment Department: original certificates for registration/verification (prerequisite only)",
    "checked": "2026-12-31",
    "summary": {
      "en": "If Employment Exchange registration is not yet active, Kerala's registration/renewal page lists original residence and age proofs, education/experience certificates and marks, community proof where claiming reservation, medical disability proof where applicable, and marital-status proof where claiming the relevant preference. For online registration, produce originals within 90 days to retain registration-date seniority. These are registration prerequisites, not the full loan checklist.",
      "ta": "வேலைவாய்ப்பு அலுவலகப் பதிவு இன்னும் நடப்பில் இல்லையெனில் கேரள பதிவு/புதுப்பிப்பு வழிகாட்டியில் இருப்பிடம், வயது, கல்வி/அனுபவம் மற்றும் மதிப்பெண் சான்றுகளின் அசல்கள்; இடஒதுக்கீடு கோரினால் சமூகச் சான்று, பொருந்தினால் மாற்றுத்திறன் மருத்துவச் சான்று, அதற்கான முன்னுரிமை கோரினால் திருமண நிலைச் சான்று குறிப்பிடப்பட்டுள்ளது. இணையப் பதிவின் தேதியிலிருந்து பணிமூப்பு பெற 90 நாட்களுக்குள் அசல்களை அளிக்கவும். இவை பதிவிற்கானவை, முழுக் கடன் ஆவணப் பட்டியல் அல்ல.",
      "hi": "यदि रोजगार कार्यालय में पंजीकरण सक्रिय नहीं है, केरल की पंजीकरण/नवीनीकरण सूची में निवास और आयु के मूल प्रमाण, शिक्षा/अनुभव प्रमाण व अंकपत्र, आरक्षण दावा होने पर समुदाय प्रमाण, लागू होने पर दिव्यांगता मेडिकल प्रमाण और संबंधित प्राथमिकता हेतु वैवाहिक स्थिति प्रमाण हैं। ऑनलाइन पंजीकरण की तारीख से वरिष्ठता पाने के लिए 90 दिन में मूल दस्तावेज दिखाएँ। यह पंजीकरण की शर्त है, ऋण की पूरी सूची नहीं।"
    }
  },
  {
    "scheme": "kl-kaivalya",
    "id": "kl-kaivalya-registration-prerequisites",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://employment.kerala.gov.in/en/registration-renewal/",
    "section": "Kerala Employment Department: original certificates for registration/verification (prerequisite only)",
    "checked": "2026-12-31",
    "summary": {
      "en": "If Employment Exchange registration is not yet active, Kerala's registration/renewal page lists original residence and age proofs, education/experience certificates and marks, community proof where claiming reservation, medical disability proof where applicable, and marital-status proof where claiming the relevant preference. For online registration, produce originals within 90 days to retain registration-date seniority. These are registration prerequisites, not the full loan checklist.",
      "ta": "வேலைவாய்ப்பு அலுவலகப் பதிவு இன்னும் நடப்பில் இல்லையெனில் கேரள பதிவு/புதுப்பிப்பு வழிகாட்டியில் இருப்பிடம், வயது, கல்வி/அனுபவம் மற்றும் மதிப்பெண் சான்றுகளின் அசல்கள்; இடஒதுக்கீடு கோரினால் சமூகச் சான்று, பொருந்தினால் மாற்றுத்திறன் மருத்துவச் சான்று, அதற்கான முன்னுரிமை கோரினால் திருமண நிலைச் சான்று குறிப்பிடப்பட்டுள்ளது. இணையப் பதிவின் தேதியிலிருந்து பணிமூப்பு பெற 90 நாட்களுக்குள் அசல்களை அளிக்கவும். இவை பதிவிற்கானவை, முழுக் கடன் ஆவணப் பட்டியல் அல்ல.",
      "hi": "यदि रोजगार कार्यालय में पंजीकरण सक्रिय नहीं है, केरल की पंजीकरण/नवीनीकरण सूची में निवास और आयु के मूल प्रमाण, शिक्षा/अनुभव प्रमाण व अंकपत्र, आरक्षण दावा होने पर समुदाय प्रमाण, लागू होने पर दिव्यांगता मेडिकल प्रमाण और संबंधित प्राथमिकता हेतु वैवाहिक स्थिति प्रमाण हैं। ऑनलाइन पंजीकरण की तारीख से वरिष्ठता पाने के लिए 90 दिन में मूल दस्तावेज दिखाएँ। यह पंजीकरण की शर्त है, ऋण की पूरी सूची नहीं।"
    }
  },
  {
    "scheme": "kl-navajeevan",
    "id": "kl-navajeevan-registration-prerequisites",
    "topics": [
      "documents",
      "apply"
    ],
    "url": "https://employment.kerala.gov.in/en/registration-renewal/",
    "section": "Kerala Employment Department: original certificates for registration/verification (prerequisite only)",
    "checked": "2026-12-31",
    "summary": {
      "en": "If Employment Exchange registration is not yet active, Kerala's registration/renewal page lists original residence and age proofs, education/experience certificates and marks, community proof where claiming reservation, medical disability proof where applicable, and marital-status proof where claiming the relevant preference. For online registration, produce originals within 90 days to retain registration-date seniority. These are registration prerequisites, not the full loan checklist.",
      "ta": "வேலைவாய்ப்பு அலுவலகப் பதிவு இன்னும் நடப்பில் இல்லையெனில் கேரள பதிவு/புதுப்பிப்பு வழிகாட்டியில் இருப்பிடம், வயது, கல்வி/அனுபவம் மற்றும் மதிப்பெண் சான்றுகளின் அசல்கள்; இடஒதுக்கீடு கோரினால் சமூகச் சான்று, பொருந்தினால் மாற்றுத்திறன் மருத்துவச் சான்று, அதற்கான முன்னுரிமை கோரினால் திருமண நிலைச் சான்று குறிப்பிடப்பட்டுள்ளது. இணையப் பதிவின் தேதியிலிருந்து பணிமூப்பு பெற 90 நாட்களுக்குள் அசல்களை அளிக்கவும். இவை பதிவிற்கானவை, முழுக் கடன் ஆவணப் பட்டியல் அல்ல.",
      "hi": "यदि रोजगार कार्यालय में पंजीकरण सक्रिय नहीं है, केरल की पंजीकरण/नवीनीकरण सूची में निवास और आयु के मूल प्रमाण, शिक्षा/अनुभव प्रमाण व अंकपत्र, आरक्षण दावा होने पर समुदाय प्रमाण, लागू होने पर दिव्यांगता मेडिकल प्रमाण और संबंधित प्राथमिकता हेतु वैवाहिक स्थिति प्रमाण हैं। ऑनलाइन पंजीकरण की तारीख से वरिष्ठता पाने के लिए 90 दिन में मूल दस्तावेज दिखाएँ। यह पंजीकरण की शर्त है, ऋण की पूरी सूची नहीं।"
    }
  },
  {
    "scheme": "tamil-pudhalvan",
    "id": "tp-ooty-application",
    "topics": [
      "documents"
    ],
    "url": "https://gacooty.ac.in/wp-content/uploads/2024/06/Pudhumai-Penn-Tamil-Pudhalvan.pdf",
    "section": "Government Arts College Ooty joint scheme form, student and office sections (2024)",
    "checked": "2026-12-31",
    "summary": {
      "en": "Government Arts College Ooty’s joint application form asks for contact and parent/guardian details, date of birth, school history and school addresses, intended course and college, and the student’s signature. The office section records Aadhaar and linked bank/branch/IFSC details. This is a campus form, not a statewide enclosure list or a new eligibility rule.",
      "ta": "ஊட்டி அரசு கலைக் கல்லூரியின் இரு திட்டங்களுக்கான பொதுப் படிவத்தில் தொடர்பு, பெற்றோர்/பாதுகாவலர், பிறந்த தேதி, பள்ளிப் படிப்பு வரலாறு மற்றும் பள்ளி முகவரி, சேரும் பாடம்/கல்லூரி, மாணவர் கையொப்பம் கேட்கப்படுகிறது. அலுவலகப் பகுதியில் ஆதார் மற்றும் இணைக்கப்பட்ட வங்கி/கிளை/IFSC விவரங்கள் உள்ளன. இது கல்லூரிப் படிவம்; மாநில அளவிலான ஆவணப் பட்டியலோ புதிய தகுதி விதியோ அல்ல.",
      "hi": "ऊटी सरकारी कला कॉलेज के संयुक्त आवेदन में संपर्क, माता-पिता/अभिभावक, जन्मतिथि, स्कूल इतिहास व पते, पाठ्यक्रम/कॉलेज और छात्र के हस्ताक्षर मांगे जाते हैं। कार्यालय भाग में आधार और जुड़े बैंक/शाखा/IFSC का विवरण है। यह कॉलेज का फॉर्म है, राज्यव्यापी संलग्नक सूची या नया पात्रता नियम नहीं।"
    }
  },
  {
    "scheme": "tamil-pudhalvan",
    "id": "tp-cutn-umis-docs",
    "topics": [
      "documents"
    ],
    "url": "https://cutn.ac.in/wp-content/uploads/2025/08/UMIS-Circular-23082025.pdf#page=1",
    "section": "Central University of Tamil Nadu, 22 Aug 2025 UMIS circular, enrolment list and attendance",
    "checked": "2026-12-31",
    "summary": {
      "en": "CUTN’s campus UMIS circular lists the completed UMIS form, community and income certificates, bank passbook, Aadhaar and first-graduate certificate if applicable. The campus also asks for monthly attendance certification for these scheme beneficiaries. These are campus administrative requirements, not an income or community eligibility condition for either scheme. Confirm the current list at your own college.",
      "ta": "தமிழ்நாடு மத்தியப் பல்கலைக்கழக UMIS சுற்றறிக்கையில் நிரப்பிய UMIS படிவம், சமூக மற்றும் வருமானச் சான்றுகள், வங்கிப் புத்தகம், ஆதார், பொருந்தினால் முதல் பட்டதாரிச் சான்று உள்ளன. இத்திட்டப் பயனாளிகளுக்கு மாதாந்திர வருகைச் சான்றும் குறிப்பிடப்பட்டுள்ளது. இவை வளாக நிர்வாகத் தேவைகள்; திட்டத்தின் வருமான அல்லது சமூகத் தகுதி விதிகள் அல்ல. உங்கள் கல்லூரியின் தற்போதைய பட்டியலை உறுதி செய்யவும்.",
      "hi": "तमिलनाडु केंद्रीय विश्वविद्यालय के UMIS परिपत्र में भरा UMIS फॉर्म, समुदाय व आय प्रमाणपत्र, बैंक पासबुक, आधार और लागू होने पर प्रथम स्नातक प्रमाणपत्र हैं। इन योजनाओं के लाभार्थियों के लिए मासिक उपस्थिति प्रमाण भी बताया गया है। ये कॉलेज प्रशासन की मांगें हैं, योजना की आय या समुदाय पात्रता शर्तें नहीं। अपने कॉलेज की वर्तमान सूची जाँचें।"
    }
  },
  {
    "scheme": "pudhumai-penn",
    "id": "pp-ooty-application",
    "topics": [
      "documents"
    ],
    "url": "https://gacooty.ac.in/wp-content/uploads/2024/06/Pudhumai-Penn-Tamil-Pudhalvan.pdf",
    "section": "Government Arts College Ooty joint scheme form, student and office sections (2024)",
    "checked": "2026-12-31",
    "summary": {
      "en": "Government Arts College Ooty’s joint application form asks for contact and parent/guardian details, date of birth, school history and school addresses, intended course and college, and the student’s signature. The office section records Aadhaar and linked bank/branch/IFSC details. This is a campus form, not a statewide enclosure list or a new eligibility rule.",
      "ta": "ஊட்டி அரசு கலைக் கல்லூரியின் இரு திட்டங்களுக்கான பொதுப் படிவத்தில் தொடர்பு, பெற்றோர்/பாதுகாவலர், பிறந்த தேதி, பள்ளிப் படிப்பு வரலாறு மற்றும் பள்ளி முகவரி, சேரும் பாடம்/கல்லூரி, மாணவர் கையொப்பம் கேட்கப்படுகிறது. அலுவலகப் பகுதியில் ஆதார் மற்றும் இணைக்கப்பட்ட வங்கி/கிளை/IFSC விவரங்கள் உள்ளன. இது கல்லூரிப் படிவம்; மாநில அளவிலான ஆவணப் பட்டியலோ புதிய தகுதி விதியோ அல்ல.",
      "hi": "ऊटी सरकारी कला कॉलेज के संयुक्त आवेदन में संपर्क, माता-पिता/अभिभावक, जन्मतिथि, स्कूल इतिहास व पते, पाठ्यक्रम/कॉलेज और छात्र के हस्ताक्षर मांगे जाते हैं। कार्यालय भाग में आधार और जुड़े बैंक/शाखा/IFSC का विवरण है। यह कॉलेज का फॉर्म है, राज्यव्यापी संलग्नक सूची या नया पात्रता नियम नहीं।"
    }
  },
  {
    "scheme": "pudhumai-penn",
    "id": "pp-cutn-umis-docs",
    "topics": [
      "documents"
    ],
    "url": "https://cutn.ac.in/wp-content/uploads/2025/08/UMIS-Circular-23082025.pdf#page=1",
    "section": "Central University of Tamil Nadu, 22 Aug 2025 UMIS circular, enrolment list and attendance",
    "checked": "2026-12-31",
    "summary": {
      "en": "CUTN’s campus UMIS circular lists the completed UMIS form, community and income certificates, bank passbook, Aadhaar and first-graduate certificate if applicable. The campus also asks for monthly attendance certification for these scheme beneficiaries. These are campus administrative requirements, not an income or community eligibility condition for either scheme. Confirm the current list at your own college.",
      "ta": "தமிழ்நாடு மத்தியப் பல்கலைக்கழக UMIS சுற்றறிக்கையில் நிரப்பிய UMIS படிவம், சமூக மற்றும் வருமானச் சான்றுகள், வங்கிப் புத்தகம், ஆதார், பொருந்தினால் முதல் பட்டதாரிச் சான்று உள்ளன. இத்திட்டப் பயனாளிகளுக்கு மாதாந்திர வருகைச் சான்றும் குறிப்பிடப்பட்டுள்ளது. இவை வளாக நிர்வாகத் தேவைகள்; திட்டத்தின் வருமான அல்லது சமூகத் தகுதி விதிகள் அல்ல. உங்கள் கல்லூரியின் தற்போதைய பட்டியலை உறுதி செய்யவும்.",
      "hi": "तमिलनाडु केंद्रीय विश्वविद्यालय के UMIS परिपत्र में भरा UMIS फॉर्म, समुदाय व आय प्रमाणपत्र, बैंक पासबुक, आधार और लागू होने पर प्रथम स्नातक प्रमाणपत्र हैं। इन योजनाओं के लाभार्थियों के लिए मासिक उपस्थिति प्रमाण भी बताया गया है। ये कॉलेज प्रशासन की मांगें हैं, योजना की आय या समुदाय पात्रता शर्तें नहीं। अपने कॉलेज की वर्तमान सूची जाँचें।"
    }
  },
  {
    "scheme": "tn-bc-professional-free",
    "id": "bc-prof-drmcet-fresh2026",
    "topics": [
      "documents"
    ],
    "url": "https://drmcet.ac.in/wp-content/uploads/2026/09/BC-MBC-FRESH-SCHOLARSHIP-FORM-2026-2027.pdf#page=2",
    "section": "Dr MCET Pollachi 2026–27 fresh government-quota engineering scholarship form, checklist pp1–2; institution-specific",
    "checked": "2026-12-31",
    "summary": {
      "en": "Published fresh government-quota engineering checklist at Dr MCET (2026–27): TNEA allotment order, previous Class XII/diploma marks and certificates, online community and income certificates, earlier attendance certificate, Aadhaar matching Class X records, student bank passbook and Aadhaar-seeding proof, and mobile details. First-graduate certificate only for first-graduate students; government employee parent pay slip if applicable. Form also requests UMIS ID, student/HOD/nodal signatures and hosteller warden endorsement. This is the named college’s fresh route; other colleges and renewal lists must be confirmed.",
      "ta": "பொள்ளாச்சி Dr MCET 2026–27 அரசு ஒதுக்கீடு பொறியியல் புதிய விண்ணப்பப் பட்டியல்: TNEA ஒதுக்கீட்டு ஆணை, முந்தைய 12ஆம் வகுப்பு/டிப்ளமோ மதிப்பெண் மற்றும் சான்றுகள், இணையவழி சமூக/வருமானச் சான்றுகள், முந்தைய வருகைச் சான்று, 10ஆம் வகுப்புப் பதிவுடன் பொருந்தும் ஆதார், மாணவர் வங்கிப் புத்தகம் மற்றும் ஆதார் இணைப்புச் சான்று, கைபேசி விவரம். முதல் பட்டதாரிக்கு மட்டும் அதற்கான சான்று; பெற்றோர் அரசு ஊழியரெனில் ஊதியச் சீட்டு. UMIS எண், மாணவர்/துறைத் தலைவர்/பொறுப்பு அலுவலர் கையொப்பம், விடுதி மாணவருக்கு வார்டன் ஒப்புதல். இது குறிப்பிட்ட கல்லூரியின் புதிய விண்ணப்ப வழி; மற்ற கல்லூரி/புதுப்பிப்பு தேவைகளை உறுதி செய்யவும்.",
      "hi": "Dr MCET पोल्लाची 2026–27 सरकारी कोटा इंजीनियरिंग नए आवेदन की प्रकाशित सूची: TNEA आवंटन आदेश, पिछली बारहवीं/डिप्लोमा अंक व प्रमाण, ऑनलाइन समुदाय व आय प्रमाण, पिछली उपस्थिति प्रमाण, दसवीं के रिकॉर्ड से मेल खाता आधार, छात्र बैंक पासबुक व आधार-सीडिंग प्रमाण और मोबाइल विवरण। प्रथम स्नातक प्रमाण केवल संबंधित छात्र के लिए; सरकारी कर्मचारी अभिभावक की वेतन पर्ची लागू होने पर। UMIS ID, छात्र/HOD/नोडल हस्ताक्षर, छात्रावासी हेतु वार्डन अनुमोदन भी हैं। यह नामित कॉलेज का नया आवेदन मार्ग है; अन्य कॉलेज और नवीनीकरण की सूची जाँचें."
    }
  },
  {
    "scheme": "tn-bc-postmatric",
    "id": "bc-post-drmcet-fresh2026",
    "topics": [
      "documents"
    ],
    "url": "https://drmcet.ac.in/wp-content/uploads/2026/09/BC-MBC-FRESH-SCHOLARSHIP-FORM-2026-2027.pdf#page=2",
    "section": "Dr MCET Pollachi 2026–27 fresh government-quota engineering scholarship form, checklist pp1–2; institution-specific",
    "checked": "2026-12-31",
    "summary": {
      "en": "Published fresh government-quota engineering checklist at Dr MCET (2026–27): TNEA allotment order, previous Class XII/diploma marks and certificates, online community and income certificates, earlier attendance certificate, Aadhaar matching Class X records, student bank passbook and Aadhaar-seeding proof, and mobile details. First-graduate certificate only for first-graduate students; government employee parent pay slip if applicable. Form also requests UMIS ID, student/HOD/nodal signatures and hosteller warden endorsement. This is the named college’s fresh route; other colleges and renewal lists must be confirmed.",
      "ta": "பொள்ளாச்சி Dr MCET 2026–27 அரசு ஒதுக்கீடு பொறியியல் புதிய விண்ணப்பப் பட்டியல்: TNEA ஒதுக்கீட்டு ஆணை, முந்தைய 12ஆம் வகுப்பு/டிப்ளமோ மதிப்பெண் மற்றும் சான்றுகள், இணையவழி சமூக/வருமானச் சான்றுகள், முந்தைய வருகைச் சான்று, 10ஆம் வகுப்புப் பதிவுடன் பொருந்தும் ஆதார், மாணவர் வங்கிப் புத்தகம் மற்றும் ஆதார் இணைப்புச் சான்று, கைபேசி விவரம். முதல் பட்டதாரிக்கு மட்டும் அதற்கான சான்று; பெற்றோர் அரசு ஊழியரெனில் ஊதியச் சீட்டு. UMIS எண், மாணவர்/துறைத் தலைவர்/பொறுப்பு அலுவலர் கையொப்பம், விடுதி மாணவருக்கு வார்டன் ஒப்புதல். இது குறிப்பிட்ட கல்லூரியின் புதிய விண்ணப்ப வழி; மற்ற கல்லூரி/புதுப்பிப்பு தேவைகளை உறுதி செய்யவும்.",
      "hi": "Dr MCET पोल्लाची 2026–27 सरकारी कोटा इंजीनियरिंग नए आवेदन की प्रकाशित सूची: TNEA आवंटन आदेश, पिछली बारहवीं/डिप्लोमा अंक व प्रमाण, ऑनलाइन समुदाय व आय प्रमाण, पिछली उपस्थिति प्रमाण, दसवीं के रिकॉर्ड से मेल खाता आधार, छात्र बैंक पासबुक व आधार-सीडिंग प्रमाण और मोबाइल विवरण। प्रथम स्नातक प्रमाण केवल संबंधित छात्र के लिए; सरकारी कर्मचारी अभिभावक की वेतन पर्ची लागू होने पर। UMIS ID, छात्र/HOD/नोडल हस्ताक्षर, छात्रावासी हेतु वार्डन अनुमोदन भी हैं। यह नामित कॉलेज का नया आवेदन मार्ग है; अन्य कॉलेज और नवीनीकरण की सूची जाँचें."
    }
  },
  {
    "scheme": "tn-bc-ug-free",
    "id": "bc-ug-department-fresh-form",
    "topics": [
      "documents"
    ],
    "url": "https://bcmbcmw.tn.gov.in/forms/form-fresh-schship.pdf#page=3",
    "section": "Older Tamil Nadu BC Welfare department fresh scholarship form, pp2–4 and p6; administrative fields only",
    "checked": "2026-12-31",
    "summary": {
      "en": "The department’s older fresh application includes previous marks and attendance certificates, community documentation, student/parent declarations and hosteller warden endorsement. Do not use its outdated thresholds or infer an income/first-graduate restriction for the current three-year government/aided UG route. Confirm the current college form.",
      "ta": "துறையின் பழைய புதிய விண்ணப்பத்தில் முந்தைய மதிப்பெண் மற்றும் வருகைச் சான்றுகள், சமூகச் சான்று, மாணவர்/பெற்றோர் உறுதிமொழி, விடுதி மாணவருக்கு வார்டன் ஒப்புதல் உள்ளன. பழைய வரம்புகளையோ இன்றைய மூன்றாண்டு அரசு/அரசு உதவி UG படிப்புக்கு வருமானம்/முதல் பட்டதாரி தடையையோ பயன்படுத்த வேண்டாம். தற்போதைய கல்லூரிப் படிவத்தை உறுதி செய்யவும்.",
      "hi": "विभाग के पुराने नए आवेदन में पिछली अंक व उपस्थिति प्रमाणपत्र, समुदाय दस्तावेज, छात्र/अभिभावक घोषणा और छात्रावासी हेतु वार्डन अनुमोदन हैं। पुरानी सीमाएँ या वर्तमान तीन वर्षीय सरकारी/सहायता प्राप्त UG के लिए आय/प्रथम स्नातक प्रतिबंध न लगाएँ। कॉलेज का वर्तमान फॉर्म जाँचें।"
    }
  },
  {
    "scheme": "tn-bc-polytechnic-free",
    "id": "bc-poly-department-fresh-form",
    "topics": [
      "documents"
    ],
    "url": "https://bcmbcmw.tn.gov.in/forms/form-fresh-schship.pdf#page=3",
    "section": "Older Tamil Nadu BC Welfare department fresh scholarship form, pp2–4 and p6; administrative fields only",
    "checked": "2026-12-31",
    "summary": {
      "en": "The department’s older fresh application includes marks and attendance certificates, community and income proof, student/parent declarations, hosteller endorsement if applicable, and a first-graduate certificate format signed by the specified revenue officer for the relevant free-education route. Use current BC Welfare course rules rather than the old thresholds; confirm the current polytechnic form.",
      "ta": "துறையின் பழைய புதிய விண்ணப்பத்தில் மதிப்பெண் மற்றும் வருகைச் சான்றுகள், சமூக/வருமானச் சான்றுகள், மாணவர்/பெற்றோர் உறுதிமொழி, பொருந்தினால் வார்டன் ஒப்புதல், தொடர்புடைய இலவசக் கல்வி வழிக்கு குறிப்பிட்ட வருவாய் அலுவலர் கையொப்பமிட்ட முதல் பட்டதாரிச் சான்றுப் படிவம் உள்ளன. பழைய வரம்புக்கு பதில் தற்போதைய துறை விதியைப் பின்பற்றவும்; பாலிடெக்னிக் படிவத்தை உறுதி செய்யவும்.",
      "hi": "विभाग के पुराने नए आवेदन में अंक व उपस्थिति प्रमाण, समुदाय व आय प्रमाण, छात्र/अभिभावक घोषणा, लागू होने पर वार्डन अनुमोदन और संबंधित निशुल्क शिक्षा मार्ग के लिए निर्दिष्ट राजस्व अधिकारी द्वारा हस्ताक्षरित प्रथम स्नातक प्रमाण का प्रारूप है। पुरानी सीमाओं के बजाय वर्तमान विभागीय नियम मानें; पॉलिटेक्निक का वर्तमान फॉर्म जाँचें।"
    }
  },
  {
    "scheme": "ap-jnanabhumi-postmatric",
    "id": "ap-jnana-student-manual",
    "topics": [
      "documents"
    ],
    "url": "https://jnanabhumi.ap.gov.in/downloads/User_manual_Student_login_ver01.pdf#page=6",
    "section": "Official student login manual, fresh SAF and renewal; compare JSAF form",
    "checked": "2026-12-31",
    "summary": {
      "en": "The student login manual lists Aadhaar, first page of the student’s bank passbook, MeeSeva caste certificate number, white ration card or income certificate number, mobile and email for fresh admission. Keep the student copy of SAF; renewal uses college biometric processing. The separate JSAF form specifies the mother’s linked account for the applicable route. Confirm the current fee/maintenance assistance route with the college instead of treating these bank instructions as interchangeable.",
      "ta": "மாணவர் உள்நுழைவு கையேட்டில் புதிய சேர்க்கைக்கு ஆதார், மாணவரின் வங்கிப் புத்தக முதல் பக்கம், MeeSeva சமூகச் சான்று எண், வெள்ளை குடும்ப அட்டை அல்லது வருமானச் சான்று எண், கைபேசி, மின்னஞ்சல் குறிப்பிடப்பட்டுள்ளது. SAF மாணவர் நகலை வைத்திருக்கவும்; புதுப்பிப்புக்கு கல்லூரி உயிர்முறை சான்றளிப்பு. தனி JSAF படிவத்தில் பொருந்தும் வழிக்கு தாயின் இணைக்கப்பட்ட கணக்கு குறிப்பிடப்பட்டுள்ளது. இரண்டையும் ஒன்றாகக் கருதாமல் கல்லூரியில் நடப்பு உதவி வழியை உறுதி செய்யவும்.",
      "hi": "छात्र लॉगिन मैन्युअल में नए प्रवेश के लिए आधार, छात्र की बैंक पासबुक का पहला पन्ना, MeeSeva जाति प्रमाण संख्या, सफेद राशन कार्ड या आय प्रमाण संख्या, मोबाइल व ईमेल हैं। SAF की छात्र प्रति रखें; नवीनीकरण में कॉलेज बायोमेट्रिक प्रक्रिया है। अलग JSAF फॉर्म संबंधित मार्ग में मां का जुड़ा खाता बताता है। दोनों बैंक निर्देशों को समान न मानें; कॉलेज से वर्तमान सहायता मार्ग जाँचें।"
    }
  },
  {
    "scheme": "pm-fasal-bima",
    "id": "pmfby-salem-kharif-2026",
    "topics": [
      "documents"
    ],
    "url": "https://cdn.s3waas.gov.in/s3c81e728d9d4c2f636f067f89cc14862c/uploads/2026/07/17839245838118.pdf#page=2",
    "section": "Salem District PR441, 10 July 2026, Kharif notice p2",
    "checked": "2026-12-31",
    "summary": {
      "en": "Salem’s 2026 Kharif notice lists a current savings-account passbook copy, Aadhaar copy, crop-cultivation Adangal, application and proposal forms, and premium payment through bank/PACS/CSC. That July–August enrolment window has passed. For the next season or district, verify current crops, dates and accepted tenant/sharecropper proof instead of applying this historical list universally.",
      "ta": "சேலம் 2026 காரீப் அறிவிப்பில் நடப்பு சேமிப்புக் கணக்குப் புத்தக நகல், ஆதார் நகல், பயிர் சாகுபடி அடங்கல், விண்ணப்பம் மற்றும் முன்மொழிவுப் படிவம், வங்கி/PACS/CSC மூலம் பிரீமியம் செலுத்துதல் குறிப்பிடப்பட்டுள்ளது. ஜூலை–ஆகஸ்ட் பதிவு காலம் முடிந்தது. அடுத்த பருவம்/மாவட்டத்துக்கு நடப்பு பயிர், தேதி மற்றும் குத்தகை/பங்குச்சாகுபடி சான்றை உறுதி செய்யவும்.",
      "hi": "सेलम 2026 खरीफ सूचना में चालू बचत पासबुक की प्रति, आधार प्रति, फसल खेती अदंगल, आवेदन व प्रस्ताव फॉर्म और बैंक/PACS/CSC से प्रीमियम भुगतान हैं। जुलाई–अगस्त की नामांकन अवधि बीत चुकी है। अगले मौसम/जिले में वर्तमान फसल, तारीख व किरायेदार/बटाईदार प्रमाण की पुष्टि करें; इसे सार्वभौमिक सूची न मानें।"
    }
  },
  {
    "scheme": "assam-orunodoi",
    "id": "orunodoi-dhemaji-income-doc",
    "topics": [
      "documents"
    ],
    "url": "https://dhemaji.assam.gov.in/scheme-page/orunodoi",
    "section": "Dhemaji district Orunodoi 3.0 scheme page, local selection and undertaking",
    "checked": "2026-12-31",
    "summary": {
      "en": "Dhemaji district’s Orunodoi 3.0 page states that no income certificate is needed, and one undertaking is to be provided per household. Selection is through GP/VCDC/ULB. Do not add a generic income-certificate requirement; confirm the current local form and other required records.",
      "ta": "தேமாஜி மாவட்ட Orunodoi 3.0 பக்கத்தில் வருமானச் சான்று தேவையில்லை என்றும் ஒரு குடும்பத்திற்கு ஒரு உறுதிமொழி என்றும் குறிப்பிடப்பட்டுள்ளது. GP/VCDC/ULB வழியாக தேர்வு. பொதுவான வருமானச் சான்றை கட்டாயமாகச் சேர்க்க வேண்டாம்; நடப்பு உள்ளூர் படிவம் மற்றும் பிற பதிவுகளை உறுதி செய்யவும்.",
      "hi": "धेमाजी जिले के Orunodoi 3.0 पृष्ठ में आय प्रमाणपत्र आवश्यक नहीं बताया गया है और प्रति परिवार एक घोषणा है। चयन GP/VCDC/ULB के माध्यम से है। सामान्य आय प्रमाणपत्र की अनिवार्यता न जोड़ें; स्थानीय वर्तमान फॉर्म व अन्य दस्तावेज जाँचें।"
    }
  },
  {
    "scheme": "ayushman-bharat",
    "id": "pmjay-bis-family-proof",
    "topics": [
      "documents"
    ],
    "url": "https://sha.kerala.gov.in/wp-content/uploads/2023/06/GuidelinesonProcessofBeneficiaryIdentification_0.pdf#page=8",
    "section": "NHA Beneficiary Identification Guidelines, section C, printed p7; general listed family route only",
    "checked": "2026-12-31",
    "summary": {
      "en": "For the ordinary listed PM-JAY family route, the published beneficiary-identification guide asks for Aadhaar or a state-accepted government ID when Aadhaar is unavailable, plus a ration card or accepted family proof. The alternatives include a government-certified family-member list, RSBY card, PM letter or a state-specified record. Confirm the local accepted option; being on the beneficiary list must still be verified. This is not the separate 70+ Aadhaar-only e-KYC route or a hospital claim checklist.",
      "ta": "சாதாரண PM-JAY பட்டியலில் உள்ள குடும்பத்துக்கு வெளியிடப்பட்ட அடையாளச் சரிபார்ப்புக் கையேடு ஆதார் அல்லது ஆதார் இல்லாதபோது மாநிலம் ஏற்கும் அரசு அடையாளச் சான்று, மற்றும் குடும்ப அட்டை அல்லது ஏற்கப்படும் குடும்பச் சான்றைக் கேட்கிறது. அரசு சான்றளித்த குடும்ப உறுப்பினர் பட்டியல், RSBY அட்டை, PM கடிதம் அல்லது மாநிலம் குறிப்பிட்ட பதிவு மாற்று வழிகள். உள்ளூரில் ஏற்கப்படும் சான்றையும் பயனாளிப் பட்டியலையும் உறுதி செய்யவும். இது தனி 70+ ஆதார் e-KYC வழியோ மருத்துவமனை கோரிக்கைப் பட்டியலோ அல்ல.",
      "hi": "सामान्य सूचीबद्ध PM-JAY परिवार के पहचान निर्देश में आधार या आधार न होने पर राज्य-स्वीकृत सरकारी ID, तथा राशन कार्ड या वैकल्पिक परिवार प्रमाण शामिल हैं। सरकारी प्रमाणित सदस्य सूची, RSBY कार्ड, PM पत्र या राज्य द्वारा निर्धारित रिकॉर्ड विकल्प हैं। स्थानीय स्वीकृत प्रमाण और लाभार्थी सूची की पुष्टि करें। यह अलग 70+ आधार e-KYC मार्ग अथवा अस्पताल दावा सूची नहीं है।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "ka-yuva-nidhi",
    "id": "ka-yn-bengaluru-rural-docs",
    "topics": [
      "documents"
    ],
    "url": "https://bangalorerural.nic.in/en/district-skill-development-office-2/",
    "section": "Bengaluru Rural District Skill Development Office, Yuva Nidhi required documents; district scope",
    "checked": "2026-12-31",
    "summary": {
      "en": "Bengaluru Rural District Skill Development Office publishes this application list: Aadhaar, domicile or residence certificate, education certificates, annual income certificate, bank details, mobile number, passport-size photograph and signature. Treat the income certificate as a document listed by this district, not an independently verified income ceiling. For the applicable passing cohort, compare current Seva Sindhu instructions and the 2026 district note (SSLC/PUC, degree or diploma, bank details); confirm any differences.",
      "ta": "பெங்களூரு ஊரக மாவட்ட திறன் மேம்பாட்டு அலுவலகத்தின் விண்ணப்பப் பட்டியல்: ஆதார், இருப்பிடம் அல்லது வசிப்பிடச் சான்று, கல்விச் சான்றுகள், ஆண்டு வருமானச் சான்று, வங்கி விவரங்கள், கைபேசி எண், கடவுச்சீட்டு அளவுப் படம் மற்றும் கையொப்பம். வருமானச் சான்று இந்த மாவட்டப் பட்டியலில் உள்ள ஆவணம்; தனியாக உறுதிப்படுத்தப்பட்ட வருமானத் தகுதி வரம்பு அல்ல. சம்பந்தப்பட்ட தேர்ச்சி ஆண்டுக்கு நடப்பு Seva Sindhu அறிவுறுத்தலையும் 2026 மாவட்டக் குறிப்பையும் (SSLC/PUC, பட்டம் அல்லது டிப்ளமோ, வங்கி விவரம்) ஒப்பிட்டு உறுதி செய்யவும்.",
      "hi": "बेंगलुरु ग्रामीण जिला कौशल विकास कार्यालय की आवेदन सूची: आधार, निवास या अधिवास प्रमाण, शिक्षा प्रमाणपत्र, वार्षिक आय प्रमाणपत्र, बैंक विवरण, मोबाइल, पासपोर्ट आकार का फोटो और हस्ताक्षर। आय प्रमाणपत्र इस जिले की सूची का दस्तावेज है, स्वतंत्र रूप से सत्यापित आय पात्रता सीमा नहीं। लागू उत्तीर्ण वर्ष के लिए वर्तमान Seva Sindhu निर्देश और 2026 जिला नोट (SSLC/PUC, डिग्री या डिप्लोमा, बैंक विवरण) मिलाकर अंतर की पुष्टि करें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "ddu-gky",
    "id": "ddu-gky-ncs-admission-docs",
    "topics": [
      "documents"
    ],
    "url": "https://ncs.gov.in/deenDayalGrameenScheme",
    "section": "National Career Service, Documents to keep ready, updated 28 Sep 2026; conditional training admission list",
    "checked": "2026-12-31",
    "summary": {
      "en": "The official NCS DDU-GKY admission preparation list includes photo ID (Aadhaar or an alternative), age evidence such as birth or Class 10 certificate, passport-size photos, active mobile and bank/passbook details. Bring rural residence and applicable household evidence (eligible PDS card, MGNREGS work record or DAY-NRLM SHG membership, as relevant). Bring applicable caste/minority declaration, disability/UDID or other special-category evidence, job-role qualifications, and guardian consent if under 18. Confirm the centre’s additional form. These are alternatives and conditional items, not a demand for every certificate; verify the DDU-GKY 2.0 age-at-completion rule separately.",
      "ta": "அரசின் NCS DDU-GKY சேர்க்கை ஆயத்தப் பட்டியலில் ஆதார் அல்லது வேறு புகைப்பட அடையாளம், பிறப்புச் சான்று அல்லது 10ஆம் வகுப்புச் சான்று போன்ற வயதுச் சான்று, கடவுச்சீட்டு அளவுப் படங்கள், செயல்படும் கைபேசி, வங்கி/வங்கிப் புத்தக விவரங்கள் உள்ளன. கிராமப்புற வசிப்பிடமும் பொருந்தும் குடும்பச் சான்றும் (தகுந்த PDS அட்டை, MGNREGS வேலைப் பதிவு அல்லது DAY-NRLM சுயஉதவிக் குழு உறுப்பினர் சான்று) தேவை. பொருந்தும் சமூக/சிறுபான்மை உறுதிமொழி, மாற்றுத்திறனாளி/UDID அல்லது சிறப்புப் பிரிவுச் சான்று, பணிப் பயிற்சிக்கான கல்வித் தகுதி, 18 வயதுக்குக் கீழ் பாதுகாவலர் ஒப்புதல் ஆகியவற்றை எடுத்துச் செல்லவும். மையத்தின் கூடுதல் படிவத்தை உறுதி செய்யவும். அனைத்துச் சான்றுகளும் அனைவருக்கும் கட்டாயமில்லை; DDU-GKY 2.0 பயிற்சி முடிவு வயது விதியைத் தனியே உறுதி செய்யவும்.",
      "hi": "सरकारी NCS DDU-GKY प्रवेश तैयारी सूची में आधार या अन्य फोटो ID, जन्म या कक्षा 10 का आयु प्रमाण, पासपोर्ट आकार के फोटो, सक्रिय मोबाइल और बैंक/पासबुक विवरण हैं। ग्रामीण निवास और लागू परिवार प्रमाण (पात्र PDS कार्ड, MGNREGS कार्य रिकॉर्ड या DAY-NRLM SHG सदस्यता) लें। लागू जाति/अल्पसंख्यक घोषणा, दिव्यांगता/UDID या विशेष श्रेणी प्रमाण, कार्य-भूमिका की शैक्षिक योग्यता और 18 से कम आयु में अभिभावक सहमति लें। केंद्र का अतिरिक्त फॉर्म जाँचें। सभी प्रमाण सभी के लिए अनिवार्य नहीं हैं; DDU-GKY 2.0 की प्रशिक्षण समाप्ति आयु अलग से जाँचें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "pmjdy",
    "id": "jdy-official-account-form",
    "topics": [
      "documents"
    ],
    "url": "https://www.pmjdy.gov.in/files/forms/account-opening/English.pdf#page=1",
    "section": "Ministry of Finance PMJDY website linked paper account-opening form; old specimen, fields only",
    "checked": "2026-12-31",
    "summary": {
      "en": "The official PMJDY paper account-opening form records applicant and address/contact details, DOB, identification fields, occupation/income and household information, signature or thumb impression and optional nomination details. It has a photograph box (system capture or recent photo within six months). This is an older specimen: use the bank’s current KYC and account form, not the old overdraft terms or a demand for every ID field. The existing no-OVD Small Account option remains separate.",
      "ta": "அதிகாரப்பூர்வ PMJDY காகிதக் கணக்குத் தொடக்கப் படிவத்தில் விண்ணப்பதாரர், முகவரி/தொடர்பு, பிறந்த தேதி, அடையாள விவரம், தொழில்/வருமானம் மற்றும் குடும்பத் தகவல், கையொப்பம் அல்லது கைரேகை, விரும்பினால் நியமனதாரர் விவரம் உள்ளன. கணினியில் எடுக்கப்பட்ட அல்லது ஆறு மாதத்திற்குள் எடுத்த படம் இடம்பெறும். இது பழைய மாதிரிப் படிவம்; பழைய மிகைப்பற்று விதியையோ எல்லா அடையாளப் புலங்களையும் கட்டாயமாக்குவதையோ தவிர்த்து வங்கியின் நடப்பு KYC மற்றும் படிவத்தைக் கேட்கவும். அடையாள ஆவணம் இல்லாதவர்களின் Small Account வழி தனியானது.",
      "hi": "आधिकारिक PMJDY कागजी खाता फॉर्म में आवेदक, पता/संपर्क, जन्मतिथि, पहचान विवरण, पेशा/आय व परिवार की जानकारी, हस्ताक्षर या अंगूठा और वैकल्पिक नामांकन हैं। फोटो सिस्टम से लिया जा सकता है या छह महीने के भीतर का हो। यह पुराना नमूना है; पुरानी ओवरड्राफ्ट शर्तें या हर पहचान फील्ड अनिवार्य न मानें, बैंक का वर्तमान KYC और फॉर्म लें। OVD न होने पर Small Account का अलग विकल्प है।"
    }
  },
  {
    "scheme": "employees-state-insurance",
    "id": "esi-declaration-registration",
    "topics": [
      "documents"
    ],
    "url": "https://www.esic.gov.in/attachments/actfile/ec890b0f0333e87d22533a0d22194370.pdf#page=8",
    "section": "ESI General Regulations (as on 17 May 2023), regulations 11–15A, employer declaration/initial family registration",
    "checked": "2026-12-31",
    "summary": {
      "en": "For initial ESIC registration, the employer obtains the employee declaration (Form 1) with correct employee and family details and photos, plus signature/thumb impression. If the employee already has an ESIC identity card, use the existing record. This is employer-led insurance registration, not a separate citizen cash-benefit application. Benefit-specific claims and later family changes require different records.",
      "ta": "ஆரம்ப ESIC பதிவுக்கு பணியளிப்பவர் ஊழியர் உறுதிமொழிப் படிவம் 1, ஊழியர் மற்றும் குடும்பத்தினரின் சரியான விவரங்கள், படங்கள், கையொப்பம்/கைரேகையைப் பெறுகிறார். ஏற்கெனவே ESIC அடையாள அட்டை இருந்தால் அதே பதிவைப் பயன்படுத்தவும். இது பணியளிப்பவர் வழி காப்பீட்டுப் பதிவு; தனியான குடிமகன் பண உதவி விண்ணப்பம் அல்ல. தனிப்பட்ட பயன் கோரிக்கைகள் மற்றும் பின்னர் குடும்ப மாற்றங்களுக்கு வேறு பதிவுகள் தேவை.",
      "hi": "प्रारंभिक ESIC पंजीकरण में नियोक्ता कर्मचारी का घोषणा फॉर्म 1, कर्मचारी व परिवार के सही विवरण व फोटो तथा हस्ताक्षर/अंगूठा लेता है। पहले से ESIC पहचान कार्ड हो तो मौजूदा रिकॉर्ड इस्तेमाल करें। यह नियोक्ता द्वारा बीमा पंजीकरण है, अलग नागरिक नकद लाभ आवेदन नहीं। लाभ दावे और बाद में परिवार बदलाव के अलग रिकॉर्ड होते हैं।"
    }
  },
  {
    "scheme": "employees-state-insurance",
    "id": "esi-online-claims-no-routine-paper",
    "topics": [
      "documents"
    ],
    "url": "https://esic.gov.in/attachments/circularfile/ce164df395c1bdc7016d0643b8ba26d1.pdf#page=1",
    "section": "ESIC HQ 5 Nov 2024 cash-benefit claim circular; sickness and maternity online claims",
    "checked": "2026-12-31",
    "summary": {
      "en": "The ESIC headquarters circular directs branch offices not to routinely demand paper regulation certificates again for sickness and maternity cash-benefit claims submitted online. Staff may verify doubts with the issuing dispensary or office. Confirm required electronic benefit-specific records and bank details through the insured-person portal; do not delay urgent treatment or send records to JanMitra.",
      "ta": "ESIC தலைமை அலுவலகச் சுற்றறிக்கை இணையத்தில் சமர்ப்பித்த நோய் மற்றும் மகப்பேறு பணப் பயன் கோரிக்கைகளுக்கு விதிமுறைச் சான்றுகளின் காகித நகல்களை மீண்டும் வழக்கமாகக் கேட்க வேண்டாம் என அறிவுறுத்துகிறது. சந்தேகமெனில் வழங்கிய மருந்தகம் அல்லது அலுவலகம் மூலம் உறுதி செய்யலாம். பயனுக்குரிய மின்னணுப் பதிவுகளையும் வங்கி விவரங்களையும் காப்பீடு பெற்றோர் போர்ட்டலில் உறுதி செய்யவும்; அவசர சிகிச்சையைத் தாமதிக்கவோ JanMitra-க்கு பதிவுகளை அனுப்பவோ வேண்டாம்.",
      "hi": "ESIC मुख्यालय के परिपत्र के अनुसार ऑनलाइन जमा बीमारी और मातृत्व नकद लाभ दावों में नियम प्रमाणपत्रों की कागजी प्रतियाँ दोबारा नियमित रूप से न मांगें। संदेह पर जारी करने वाले चिकित्सालय/कार्यालय से पुष्टि हो सकती है। बीमित व्यक्ति पोर्टल पर लाभ-विशिष्ट इलेक्ट्रॉनिक रिकॉर्ड और बैंक विवरण जाँचें; आपात उपचार में देरी न करें और रिकॉर्ड JanMitra को न भेजें।"
    }
  },
  {
    "scheme": "scholarship-nsp",
    "id": "nsp-haryana-pms-2025-docs",
    "topics": [
      "documents"
    ],
    "url": "https://scholarships.gov.in/public/FAQ/FAQs_3099.pdf#page=1",
    "section": "NSP Haryana PMS-SC/OBC onboarding FAQ, AY 2025–26, Q8; not a universal NSP list",
    "checked": "2026-12-31",
    "summary": {
      "en": "An official NSP FAQ for Haryana PMS-SC/OBC onboarding in academic year 2025–26 lists Family ID (PPP), domicile, Aadhaar, income and caste certificates, Class 10 and latest marksheets, and institution-nodal-officer-verified fee structure. This is an example for the named Haryana scholarships and past cycle only; do not require Haryana PPP or category documents for unrelated NSP awards. Check the selected scheme’s current AY 2026–27 requirements.",
      "ta": "2025–26 கல்வியாண்டுக்கான ஹரியானா PMS-SC/OBC திட்டங்களை NSP-ல் சேர்ப்பது பற்றிய அதிகாரப்பூர்வ FAQ-ல் குடும்ப எண் PPP, இருப்பிடச் சான்று, ஆதார், வருமானம் மற்றும் சமூகச் சான்றுகள், 10ஆம் வகுப்பு மற்றும் கடைசி மதிப்பெண் பட்டியல், நிறுவனப் பொறுப்பு அலுவலர் உறுதி செய்த கட்டண விவரம் உள்ளன. இது அந்த ஹரியானா திட்டங்களின் கடந்த கல்வியாண்டு உதாரணம் மட்டுமே; பிற NSP உதவித்தொகைகளுக்கு PPP அல்லது சமூகச் சான்றைக் கட்டாயமாக்க வேண்டாம். தேர்ந்தெடுத்த திட்டத்தின் 2026–27 தேவையை உறுதி செய்யவும்.",
      "hi": "शैक्षणिक वर्ष 2025–26 के हरियाणा PMS-SC/OBC को NSP पर जोड़ने की आधिकारिक FAQ में परिवार ID PPP, अधिवास, आधार, आय और जाति प्रमाण, दसवीं व अंतिम परीक्षा की अंकतालिका, और संस्थान नोडल अधिकारी से सत्यापित शुल्क विवरण हैं। यह नामित हरियाणा छात्रवृत्तियों के पिछले वर्ष का उदाहरण मात्र है; अन्य NSP पुरस्कारों पर PPP या श्रेणी प्रमाण अनिवार्य न करें। चुनी योजना की 2026–27 की वर्तमान सूची देखें।"
    }
  },
  {
    "scheme": "ka-yuva-nidhi",
    "id": "ka-yn-kannada-2026-notice",
    "topics": [
      "documents"
    ],
    "url": "https://cdn.s3waas.gov.in/s36bc24fc1ab650b25b4114e93a98f1eba/uploads/2026/06/17804733636085.pdf#page=1",
    "section": "Kannada Yuvanidhi notice uploaded June 2026, Required documents section",
    "checked": "2026-12-31",
    "summary": {
      "en": "The Kannada application notice gives degree, postgraduate or diploma certificate or registration number; SSLC/PUC and other marks cards documenting six years of Karnataka study; Aadhaar, Aadhaar-seeded bank account, Aadhaar-linked phone and email. It also lists caste, income and residence records under other documents; confirm applicability rather than imposing an income ceiling. The notice describes a monthly online employment-status declaration separately from the initial document list.",
      "ta": "2026 கன்னட விண்ணப்ப அறிவிப்பில் பட்டம், முதுகலை அல்லது டிப்ளமோ சான்று அல்லது பதிவு எண்; கர்நாடகத்தில் ஆறு ஆண்டுகள் படித்ததற்கான SSLC/PUC மற்றும் பிற மதிப்பெண் பட்டியல்கள்; ஆதார், ஆதார் இணைத்த வங்கிக் கணக்கு, ஆதார் இணைத்த கைபேசி, மின்னஞ்சல் உள்ளன. பிற ஆவணங்களில் சமூக, வருமான, வசிப்பிடச் சான்றுகள் உள்ளன; பொருந்துவதை உறுதி செய்யவும், வருமான உச்சவரம்பாகக் கருத வேண்டாம். மாதாந்திர வேலை நிலை இணையவழிச் சுய உறுதிமொழி ஆரம்ப ஆவணப் பட்டியலிலிருந்து தனியானது.",
      "hi": "कन्नड़ आवेदन सूचना में डिग्री, स्नातकोत्तर या डिप्लोमा प्रमाणपत्र अथवा पंजीकरण संख्या; कर्नाटक में छह वर्ष की पढ़ाई के SSLC/PUC और अन्य अंकपत्र; आधार, आधार-सीडेड बैंक खाता, आधार-लिंक मोबाइल और ईमेल हैं। अन्य दस्तावेजों में जाति, आय और निवास प्रमाण भी हैं; लागू प्रमाण की पुष्टि करें, आय सीमा न मानें। मासिक ऑनलाइन रोजगार-स्थिति घोषणा प्रारंभिक दस्तावेजों से अलग है।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "mudra",
    "id": "pmmy-union-shishu-checklist",
    "topics": [
      "documents"
    ],
    "url": "https://www.unionbankofindia.bank.in/pdf/mudra-shishu-loan-application-form-bilingual-hindi.pdf#page=4",
    "section": "Union Bank of India PMMY Shishu form, published checklist p4 only",
    "checked": "2026-12-31",
    "summary": {
      "en": "Union Bank’s Shishu application checklist lists self-attested identity proof; accepted residence evidence such as a recent utility bill, voter card, passport, Aadhaar or attested bank record; two photographs taken within six months; item or machine quotation and supplier details; applicable business address, registration or licence proof; and category proof where applicable. Confirm the current Shishu form with this bank. Do not transfer the list automatically to Kishore, Tarun or Tarun Plus.",
      "ta": "Union Bank சிசு கடன் விண்ணப்பப் பட்டியலில் சுய சான்றிட்ட அடையாளம்; அண்மைய பயன்பாட்டுக் கட்டண ரசீது, வாக்காளர் அட்டை, கடவுச்சீட்டு, ஆதார் அல்லது வங்கி உறுதி செய்த பதிவு போன்ற ஏற்கப்படும் வசிப்பிடச் சான்று; ஆறு மாதத்திற்குள் எடுத்த இரண்டு படங்கள்; பொருள் அல்லது இயந்திர விலைப்புள்ளி மற்றும் விற்பனையாளர் விவரம்; பொருந்தும் தொழில் முகவரி, பதிவு அல்லது உரிமச் சான்று, சமூகப் பிரிவுச் சான்று உள்ளன. இந்த வங்கியின் நடப்பு சிசு படிவத்தை உறுதி செய்யவும்; கிஷோர், தருண் அல்லது தருண் பிளஸ் திட்டங்களுக்கு அப்படியே பயன்படுத்த வேண்டாம்.",
      "hi": "यूनियन बैंक के शिशु आवेदन में स्व-प्रमाणित पहचान; हाल का उपयोगिता बिल, वोटर कार्ड, पासपोर्ट, आधार या बैंक-प्रमाणित रिकॉर्ड जैसे स्वीकार्य निवास प्रमाण; छह महीने के भीतर के दो फोटो; मशीन या सामान का कोटेशन व आपूर्तिकर्ता विवरण; लागू व्यवसाय पता, पंजीकरण या लाइसेंस और श्रेणी प्रमाण हैं। इस बैंक से वर्तमान शिशु फॉर्म जाँचें। इसे किशोर, तरुण या तरुण प्लस पर स्वतः लागू न करें।"
    },
    "preferredTopics": [
      "documents"
    ]
  },
  {
    "scheme": "magalir-urimai",
    "id": "kmut-tambaram-2023-camp-checklist",
    "topics": [
      "documents"
    ],
    "url": "https://www.tnurbantree.tn.gov.in/tambaram/wp-content/uploads/sites/19/2023/07/PR-No.52-Kalaignar-Magalir-Urimai-Thittam-Press-Release-19.07.2023.pdf#page=1",
    "section": "Tambaram City Municipal Corporation press release 19 July 2023, historic camp verification list",
    "checked": "2026-12-31",
    "summary": {
      "en": "The July 2023 Tambaram camp notice asked applicants to bring Aadhaar, family card, electricity bill receipt and bank passbook; it specifically said not to obtain separate revenue income or land certificates for that application. That camp is over. Confirm the current camp’s instructions and accepted identity alternatives; this historical list is not a statewide requirement today.",
      "ta": "2023 ஜூலை தாம்பரம் முகாம் அறிவிப்பில் ஆதார், குடும்ப அட்டை, மின் கட்டண ரசீது, வங்கிப் புத்தகம் எடுத்துவரக் கூறப்பட்டது; அந்த விண்ணப்பத்துக்கு தனியாக வருவாய்த் துறை வருமானச் சான்று அல்லது நில ஆவணம் பெறத் தேவையில்லை என்றும் கூறியது. அந்த முகாம் முடிந்தது. நடப்பு முகாம் அறிவுறுத்தல்கள் மற்றும் அடையாள மாற்று வழிகளை உறுதி செய்யவும்; இது இன்றைய மாநில அளவிலான கட்டாயப் பட்டியல் அல்ல.",
      "hi": "जुलाई 2023 तांबरम शिविर सूचना में आधार, परिवार कार्ड, बिजली बिल रसीद और बैंक पासबुक लाने को कहा गया था; उस आवेदन के लिए अलग राजस्व आय या भूमि प्रमाणपत्र लेने की जरूरत नहीं बताई गई। वह शिविर समाप्त है। वर्तमान शिविर निर्देश व पहचान विकल्प देखें; पुरानी सूची आज की राज्यव्यापी अनिवार्यता नहीं है।"
    }
  },
  {
    "scheme": "tn-muthulakshmi-maternity",
    "id": "picme-registration-address-alternatives",
    "topics": [
      "documents"
    ],
    "url": "https://gccapp.chennaicorporation.gov.in/birth_death_tn/images/PICME_FAQ.pdf#page=2",
    "section": "Greater Chennai Corporation PICME FAQ pp2–4, older registration and maternity claim guidance",
    "checked": "2026-12-31",
    "summary": {
      "en": "The older official PICME FAQ distinguishes pregnancy registration (address proof and Aadhaar are not compulsory according to that FAQ) from applying for maternity benefit. For the payment claim its address-proof options include a photo bank passbook, voter ID, ration card, passport, driving licence, MGNREGS job card, CMCHIS card or another government photo ID. Confirm the present claim/instalment rules and Aadhaar alternatives with the nurse; do not delay antenatal registration or urgent care for paperwork.",
      "ta": "பழைய அதிகாரப்பூர்வ PICME FAQ கர்ப்பப் பதிவையும் மகப்பேறு உதவி விண்ணப்பத்தையும் வேறுபடுத்துகிறது; அதன்படி கர்ப்பப் பதிவுக்கு முகவரிச் சான்றும் ஆதாரும் கட்டாயமில்லை. உதவித்தொகை கோரிக்கைக்கு புகைப்பட வங்கிப் புத்தகம், வாக்காளர் அட்டை, குடும்ப அட்டை, கடவுச்சீட்டு, ஓட்டுநர் உரிமம், MGNREGS வேலை அட்டை, CMCHIS அட்டை அல்லது வேறு அரசு புகைப்பட அடையாளம் ஆகியவை முகவரிச் சான்று விருப்பங்கள். தற்போதைய கோரிக்கை/தவணை விதிகள் மற்றும் ஆதார் மாற்று வழிகளை செவிலியரிடம் உறுதி செய்யவும்; கர்ப்பப் பதிவையோ அவசர சிகிச்சையையோ தாமதிக்க வேண்டாம்.",
      "hi": "पुरानी सरकारी PICME FAQ गर्भावस्था पंजीकरण (उस FAQ के अनुसार पता प्रमाण और आधार अनिवार्य नहीं) को मातृत्व भुगतान आवेदन से अलग करती है। भुगतान हेतु पता प्रमाण के विकल्प फोटो बैंक पासबुक, वोटर ID, राशन कार्ड, पासपोर्ट, ड्राइविंग लाइसेंस, MGNREGS जॉब कार्ड, CMCHIS कार्ड या अन्य सरकारी फोटो ID हैं। नर्स से वर्तमान दावा/किस्त और आधार विकल्प पूछें; गर्भावस्था पंजीकरण या जरूरी उपचार में देरी न करें।"
    }
  },
  {
    "scheme": "tn-career-study-circle",
    "id": "tn-vle-optional-id-fields",
    "topics": [
      "documents"
    ],
    "url": "https://tamilnaducareerservices.tn.gov.in/Registration/vle_candidate_register",
    "section": "Official virtual learning candidate registration form, identity details",
    "checked": "2026-12-31",
    "summary": {
      "en": "The virtual-learning candidate registration form explicitly labels Aadhaar number, ration card number and employment registration number as optional. Personal/contact, educational and account fields are separate. Apply only through the government form and ask the district study circle about any additional batch-specific admission records; do not turn the optional ID fields into required uploads.",
      "ta": "மெய்நிகர் கற்றல் விண்ணப்பப் படிவத்தில் ஆதார் எண், குடும்ப அட்டை எண் மற்றும் வேலைவாய்ப்பு பதிவு எண் விருப்பப் புலங்கள் எனத் தெளிவாகக் குறிப்பிடப்பட்டுள்ளன. தனிப்பட்ட/தொடர்பு, கல்வி மற்றும் கணக்கு விவரங்கள் தனியானவை. அரசுப் படிவத்தில் மட்டும் பதிவு செய்யவும்; பயிற்சித் தொகுதிக்கான கூடுதல் ஆவணத்தை மாவட்டப் பயிற்சி மையத்தில் உறுதி செய்யவும். விருப்பப் புலங்களைக் கட்டாயப் பதிவேற்றமாக மாற்ற வேண்டாம்.",
      "hi": "वर्चुअल लर्निंग अभ्यर्थी फॉर्म में आधार नंबर, राशन कार्ड नंबर और रोजगार पंजीकरण संख्या स्पष्ट रूप से वैकल्पिक हैं। व्यक्तिगत/संपर्क, शिक्षा और खाता फील्ड अलग हैं। केवल सरकारी फॉर्म में पंजीकरण करें; बैच-विशिष्ट अतिरिक्त प्रमाण जिला अध्ययन केंद्र से पूछें। वैकल्पिक ID को अनिवार्य अपलोड न बनाएं।"
    }
  },
  {
    "scheme": "pmkvy",
    "id": "pmkvy-ncs-role-document-list",
    "topics": [
      "documents"
    ],
    "url": "https://ncs.gov.in/pmKaushalYojna",
    "section": "National Career Service PMKVY 4.0 documents to keep ready, 28 Sep 2026",
    "checked": "2026-12-31",
    "summary": {
      "en": "NCS lists Aadhaar (with approved special-project exceptions), active mobile, photo and date-of-birth proof if Aadhaar lacks it; job-role education and applicable licence, qualification or fitness records; bank details for payable candidate support; applicable category or disability certificate; and work proof, employer certificate, declaration or samples only for RPL. Confirm the selected course’s requirements; these are not all mandatory for every candidate.",
      "ta": "NCS பட்டியலில் ஆதார் (அங்கீகரிக்கப்பட்ட சிறப்புத் திட்ட விலக்கு இருந்தால் அதன்படி), கைபேசி, படம், ஆதாரில் பிறந்த தேதி இல்லை என்றால் வயதுச் சான்று; பணிப் பயிற்சிக்கான கல்வி, பொருந்தும் உரிமம்/தகுதி/உடற்தகுதிச் சான்று; வழங்கப்படும் உதவிக்கான வங்கி விவரம்; பொருந்தும் சமூக/மாற்றுத்திறனாளிச் சான்று; RPL வழிக்கு மட்டும் வேலைச் சான்று, பணியளிப்பவர் சான்று, உறுதிமொழி அல்லது வேலை மாதிரிகள் உள்ளன. தேர்ந்தெடுத்த பாடத்தின் தேவையை உறுதி செய்யவும்; அனைத்தும் அனைவருக்கும் கட்டாயமில்லை.",
      "hi": "NCS में आधार (स्वीकृत विशेष परियोजना छूट सहित), सक्रिय मोबाइल, फोटो, आधार में जन्मतिथि न होने पर प्रमाण; कार्य-भूमिका की शिक्षा व लागू लाइसेंस/योग्यता/फिटनेस; देय अभ्यर्थी सहायता के लिए बैंक विवरण; लागू श्रेणी/दिव्यांगता प्रमाण; केवल RPL हेतु कार्य प्रमाण, नियोक्ता पत्र, घोषणा या नमूने हैं। चयनित पाठ्यक्रम की जरूरत जाँचें; ये सभी के लिए अनिवार्य नहीं हैं।"
    }
  },
  {
    "scheme": "ka-anna-bhagya",
    "id": "ka-ab-preliminary-card",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://bengaluruurban.nic.in/en/scheme/anna-bhagya/",
    "section": "District programme page: qualifying ration cards",
    "checked": "2026-12-31",
    "summary": {
      "en": "PHH/BPL and AAY ration-card households are the preliminary route; the department confirms active membership and roster. For a new card use the official ration-card route. Supplemental nutrition support and allocation are not guaranteed.",
      "ta": "பி.எச்.எச் அல்லது பி.பி.எல், ஏ.ஏ.ஒய் குடும்ப அட்டை ஆரம்ப வழி; நடப்பு உறுப்பினர் மற்றும் பட்டியல் துறை உறுதி. புதிய அட்டைக்கு அரசு அட்டை வழி. கூடுதல் உணவு உதவி அல்லது ஒதுக்கீடு உறுதி இல்லை.",
      "hi": "PHH/BPL और AAY राशन कार्ड प्रारंभिक मार्ग हैं; विभाग सक्रिय सदस्यता और सूची जाँचे। नए कार्ड हेतु सरकारी कार्ड मार्ग। पूरक पोषण और आवंटन सुनिश्चित नहीं।"
    },
    "preferredTopics": [
      "eligibility"
    ]
  },
  {
    "scheme": "pm-surya-ghar",
    "id": "surya-cfa-expansion",
    "topics": [
      "eligibility",
      "benefit"
    ],
    "url": "https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf#page=8",
    "section": "MNRE household CAPEX guidelines §5(n–o)",
    "checked": "2026-12-31",
    "summary": {
      "en": "Earlier CFA is not a blanket exclusion: expansion of a subsidised grid-connected residential system can receive CFA only for remaining capacity up to the overall 3 kW ceiling, subject to DISCOM checks. No repeat subsidy on an unchanged or relocated subsidised system. Intake availability is separate.",
      "ta": "முன் மானியம் முழுமையான விலக்கு அல்ல; மின் கட்டமைப்புடன் இணைந்த வீட்டு அமைப்பு விரிவாக்கத்திற்கு மொத்தம் 3 கிலோவாட் வரம்பின் மீதித் திறனுக்கு மட்டும் மானியம், மின்வாரிய உறுதிக்கு உட்பட்டது. அதே அல்லது இடமாற்றிய மானிய அமைப்புக்கு மீண்டும் மானியம் இல்லை. விண்ணப்ப வாய்ப்பு தனி.",
      "hi": "पूर्व CFA पूर्ण अपवर्जन नहीं है; ग्रिड-सम्बद्ध घरेलू संयंत्र के विस्तार पर कुल 3 किलोवाट सीमा की शेष क्षमता तक CFA संभव, DISCOM जाँच के अधीन। उसी या स्थानांतरित सब्सिडी वाले संयंत्र पर दोबारा सब्सिडी नहीं। आवेदन उपलब्धता अलग है।"
    },
    "preferredTopics": [
      "eligibility",
      "benefit"
    ]
  }
];
