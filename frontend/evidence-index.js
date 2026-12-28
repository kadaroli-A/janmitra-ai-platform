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
  }
];
