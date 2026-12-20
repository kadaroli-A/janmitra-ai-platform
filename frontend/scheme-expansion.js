// Public official-source records reviewed for JanMitra. Presence is not an
// eligibility determination or a claim that fresh intake is open.
const SCHEME_STATE_LABELS = {
  "andhra_pradesh": [
    "Andhra Pradesh",
    "ஆந்திரப் பிரதேசம்",
    "आंध्र प्रदेश"
  ],
  "puducherry": [
    "Puducherry",
    "புதுச்சேரி",
    "पुडुचेरी"
  ],
  "assam": [
    "Assam",
    "அசாம்",
    "असम"
  ],
  "bihar": [
    "Bihar",
    "பீகார்",
    "बिहार"
  ],
  "haryana": [
    "Haryana",
    "ஹரியானா",
    "हरियाणा"
  ],
  "jharkhand": [
    "Jharkhand",
    "ஜார்க்கண்ட்",
    "झारखंड"
  ],
  "meghalaya": [
    "Meghalaya",
    "மேகாலயா",
    "मेघालय"
  ],
  "punjab": [
    "Punjab",
    "பஞ்சாப்",
    "पंजाब"
  ],
  "uttarakhand": [
    "Uttarakhand",
    "உத்தராகண்ட்",
    "उत्तराखंड"
  ],
  "maharashtra": [
    "Maharashtra",
    "மகாராஷ்டிரா",
    "महाराष्ट्र"
  ],
  "gujarat": [
    "Gujarat",
    "குஜராத்",
    "गुजरात"
  ],
  "rajasthan": [
    "Rajasthan",
    "ராஜஸ்தான்",
    "राजस्थान"
  ],
  "madhya_pradesh": [
    "Madhya Pradesh",
    "மத்தியப் பிரதேசம்",
    "मध्य प्रदेश"
  ],
  "goa": [
    "Goa",
    "கோவா",
    "गोवा"
  ],
  "chandigarh": [
    "Chandigarh",
    "சண்டிகர்",
    "चंडीगढ़"
  ],
  "uttar_pradesh": [
    "Uttar Pradesh",
    "உத்தரப் பிரதேசம்",
    "उत्तर प्रदेश"
  ],
  "tripura": [
    "Tripura",
    "திரிபுரா",
    "त्रिपुरा"
  ],
  "sikkim": [
    "Sikkim",
    "சிக்கிம்",
    "सिक्किम"
  ],
  "himachal_pradesh": [
    "Himachal Pradesh",
    "இமாச்சலப் பிரதேசம்",
    "हिमाचल प्रदेश"
  ]
};

const SCHEME_EXPANSION = [
  {
    "id": "ap-annadata",
    "state": "andhra_pradesh",
    "category": "agriculture",
    "criteria": {
      "occupation": [
        "farmer"
      ]
    },
    "browseOnly": false,
    "officialUrl": "https://tirupati.ap.gov.in/agriculture/",
    "statusSourceUrl": "https://eluru.ap.gov.in/%E0%B0%85%E0%B0%A8%E0%B1%8D%E0%B0%A8%E0%B0%A6%E0%B0%BE%E0%B0%A4-%E0%B0%B8%E0%B1%81%E0%B0%96%E0%B1%80%E0%B0%AD%E0%B0%B5-%E0%B0%AA%E0%B1%80%E0%B0%8E%E0%B0%82-%E0%B0%95%E0%B0%BF%E0%B0%B8/",
    "aliases": [
      "annadata sukhibhava",
      "annadatha sukhibhava",
      "அன்னதாதா சுகீபவா"
    ],
    "name": {
      "en": "Annadata Sukhibhava (Andhra Pradesh)",
      "ta": "அன்னதாதா சுகீபவா (ஆந்திரப் பிரதேசம்)",
      "hi": "अन्नदाता सुखीभव (आंध्र प्रदेश)"
    },
    "description": {
      "en": "Andhra Pradesh's farmer income support is coordinated with PM-KISAN. State rules and records determine the route for landholders and other eligible cultivators.",
      "ta": "ஆந்திராவின் விவசாய நிதியுதவி PM-KISAN உடன் இணைந்து செயல்படுகிறது. நிலமுள்ளவர்கள் மற்றும் தகுதியுள்ள மற்ற விவசாயிகளுக்கு மாநில விதிகளும் பதிவுகளும் பொருந்தும்.",
      "hi": "आंध्र प्रदेश की किसान आय सहायता पीएम-किसान के साथ संचालित है। भूमि धारकों और अन्य पात्र किसानों का रास्ता राज्य के नियम और रिकॉर्ड तय करते हैं।"
    },
    "apply": {
      "en": [
        "Ask the local Agriculture Department or Rythu Seva Kendra to check the farmer record and explain the registration or correction route for your category. A local verification request is not an approval."
      ],
      "ta": [
        "உங்கள் விவசாயப் பதிவைச் சரிபார்த்து, உங்கள் பிரிவுக்கான பதிவு அல்லது திருத்த வழியைச் சொல்ல உள்ளூர் வேளாண்மை அலுவலகம் அல்லது விவசாயச் சேவை மையத்தைக் கேளுங்கள். அது உதவித்தொகை ஒப்புதல் அல்ல."
      ],
      "hi": [
        "स्थानीय कृषि कार्यालय या रैतू सेवा केंद्र से किसान रिकॉर्ड और अपनी श्रेणी का पंजीकरण या सुधार तरीका पूछें। स्थानीय सत्यापन अनुरोध मंज़ूरी नहीं है।"
      ]
    },
    "documents": {
      "en": [
        "Current district guidance describes eligible cultivator categories, not a universal checklist. Ask the agriculture office what land, cultivation or tenancy evidence and payment records apply to your category."
      ],
      "ta": [
        "மாவட்ட வழிகாட்டியில் விவசாயப் பிரிவுகள் உள்ளன; எல்லாருக்குமான ஆவணப் பட்டியல் இல்லை. நிலம், பயிரிடுதல் அல்லது குத்தகைச் சான்று மற்றும் பணப்பரிமாற்றப் பதிவுகளில் எவை தேவை என்று கேளுங்கள்."
      ],
      "hi": [
        "जिले की जानकारी में किसान श्रेणियाँ हैं, सर्वमान्य दस्तावेज़ सूची नहीं। कृषि कार्यालय से अपनी श्रेणी की भूमि, खेती/पट्टे और भुगतान संबंधी प्रमाणों की पुष्टि करें।"
      ]
    },
    "verification": {
      "en": "cultivation or land records, farmer category and exclusions",
      "ta": "பயிரிடுதல் அல்லது நிலப் பதிவுகள், விவசாயப் பிரிவு மற்றும் விலக்கு விதிகள்",
      "hi": "खेती या भूमि रिकॉर्ड, किसान श्रेणी और अपवर्जन"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "ap-jnanabhumi-postmatric",
    "state": "andhra_pradesh",
    "category": "education",
    "criteria": {
      "occupation": [
        "student"
      ]
    },
    "browseOnly": false,
    "officialUrl": "https://jnanabhumi.ap.gov.in/",
    "statusSourceUrl": "https://tirupati.ap.gov.in/tribal-welfare-department/",
    "aliases": [
      "jnanabhumi",
      "jnana bhumi",
      "ஞானபூமி",
      "ज्ञानभूमि"
    ],
    "name": {
      "en": "Andhra Pradesh Post-Matric Scholarships (JnanaBhumi)",
      "ta": "ஆந்திரப் பிரதேசப் பள்ளிக்குப் பிந்தைய உதவித்தொகை (ஞானபூமி)",
      "hi": "आंध्र प्रदेश पोस्ट-मैट्रिक छात्रवृत्ति (ज्ञानभूमि)"
    },
    "description": {
      "en": "Andhra Pradesh offers tuition or maintenance support through JnanaBhumi to eligible post-matric students. Admission, course, community and family criteria apply.",
      "ta": "ஆந்திராவில் தகுதியுள்ள மாணவர்களுக்கு ஞானபூமி மூலம் கல்விக் கட்டணம் அல்லது பராமரிப்பு உதவி கிடைக்கலாம். சேர்க்கை, படிப்பு, சமூகப் பிரிவு மற்றும் குடும்ப விதிகள் பொருந்தும்.",
      "hi": "आंध्र प्रदेश में पात्र पोस्ट-मैट्रिक छात्रों को ज्ञानभूमि से शुल्क या निर्वाह सहायता मिलती है। प्रवेश, पाठ्यक्रम, समुदाय और परिवार की शर्तें लागू हैं।"
    },
    "apply": {
      "en": [
        "For a fresh application, get the scholarship form from the college and submit it there. The college enters it in JnanaBhumi. Follow the college's verification instructions; check the current renewal or fresh application window."
      ],
      "ta": [
        "புதிய விண்ணப்பத்துக்குக் கல்லூரியில் படிவம் வாங்கி அங்கேயே சமர்ப்பிக்கவும். கல்லூரி ஞானபூமியில் பதிவு செய்யும். சரிபார்க்கும் முறையையும் புதிய அல்லது புதுப்பிப்பு விண்ணப்ப காலத்தையும் கல்லூரியிடம் கேளுங்கள்."
      ],
      "hi": [
        "नए आवेदन के लिए कॉलेज से फॉर्म लेकर वहीं जमा करें। कॉलेज उसे ज्ञानभूमि में दर्ज करता है। सत्यापन के निर्देश और नया या नवीनीकरण आवेदन कब खुलेगा, कॉलेज से पूछें।"
      ]
    },
    "documents": {
      "en": [
        "The portal materials list Aadhaar and student bank details, with admission and applicable income/community evidence. Follow the college’s current checklist and provide records only through authorized channels."
      ],
      "ta": [
        "தள வழிகாட்டியில் ஆதார், மாணவரின் வங்கி விவரம், சேர்க்கை மற்றும் பொருந்தும் வருமானம்/சமூகச் சான்றுகள் குறிப்பிடப்படுகின்றன. கல்லூரியின் தற்போதைய பட்டியலைப் பின்பற்றுங்கள்."
      ],
      "hi": [
        "पोर्टल सामग्री में आधार, छात्र के बैंक विवरण, प्रवेश तथा लागू आय/समुदाय प्रमाण हैं। कॉलेज की वर्तमान सूची मानें और दस्तावेज़ केवल अधिकृत माध्यम से दें।"
      ]
    },
    "verification": {
      "en": "community, household rules, admission and the current academic-year window",
      "ta": "சமூகப் பிரிவு, குடும்ப விதிகள், சேர்க்கை மற்றும் நடப்புக் கல்வியாண்டு விண்ணப்ப காலம்",
      "hi": "समुदाय, परिवार की शर्तें, प्रवेश और चालू शैक्षणिक वर्ष की आवेदन अवधि"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "ap-deepam2",
    "state": "andhra_pradesh",
    "category": "housing",
    "criteria": {},
    "browseOnly": true,
    "officialUrl": "https://westgodavari.ap.gov.in/civil-supplies/",
    "statusSourceUrl": "https://westgodavari.ap.gov.in/civil-supplies/",
    "aliases": [
      "deepam 2",
      "deepam 2.0",
      "தீபம் 2"
    ],
    "name": {
      "en": "Deepam 2.0 LPG Refill Benefit",
      "ta": "தீபம் 2.0 சமையல் எரிவாயு நிரப்புச் சலுகை",
      "hi": "दीपम 2.0 एलपीजी रिफिल लाभ"
    },
    "description": {
      "en": "Andhra Pradesh's Civil Supplies Department provides LPG refill benefits to identified households with rice cards and LPG connections. This is not the central Ujjwala connection scheme.",
      "ta": "அரிசி குடும்ப அட்டையும் LPG இணைப்பும் உள்ள அடையாளம் காணப்பட்ட குடும்பங்களுக்கு ஆந்திர உணவுப்பொருள் வழங்கல் துறை எரிவாயு நிரப்புச் சலுகை வழங்குகிறது. இது மத்திய உஜ்வலா இணைப்புத் திட்டம் அல்ல.",
      "hi": "आंध्र प्रदेश का नागरिक आपूर्ति विभाग चावल राशन कार्ड और एलपीजी कनेक्शन वाले चिन्हित परिवारों को रिफिल लाभ देता है। यह केंद्रीय उज्ज्वला कनेक्शन योजना नहीं है।"
    },
    "apply": {
      "en": [
        "Before booking, ask your LPG distributor or Civil Supplies office whether the household is on the benefit list and how to claim the current refill. Use that office for corrections if the records do not match."
      ],
      "ta": [
        "முன்பதிவுக்கு முன் குடும்பம் பயனாளர் பட்டியலில் உள்ளதா, தற்போதைய நிரப்புச் சலுகையை எப்படிப் பெறுவது என்று LPG விநியோகஸ்தர் அல்லது வழங்கல் அலுவலகத்தில் கேளுங்கள். பொருந்தாத பதிவுகளை அங்கே திருத்துங்கள்."
      ],
      "hi": [
        "बुकिंग से पहले एलपीजी वितरक या नागरिक आपूर्ति कार्यालय से लाभ सूची में नाम और वर्तमान रिफिल पाने की प्रक्रिया पूछें। रिकॉर्ड गलत हों तो वहीं सुधार करवाएँ।"
      ]
    },
    "documents": {
      "en": [
        "Check the household’s rice card and LPG consumer record. Ask the distributor whether the current process requires additional identity, linkage or bank information; the district page does not give a complete checklist."
      ],
      "ta": [
        "குடும்பத்தின் அரிசி அட்டை மற்றும் LPG நுகர்வோர் பதிவைச் சரிபார்க்கவும். கூடுதல் அடையாளம், இணைப்பு அல்லது வங்கித் தகவல் வேண்டுமா என்று விநியோகஸ்தரிடம் கேளுங்கள்; மாவட்டத் தளத்தில் முழுப் பட்டியல் இல்லை."
      ],
      "hi": [
        "परिवार का चावल कार्ड और एलपीजी उपभोक्ता रिकॉर्ड जाँचें। अतिरिक्त पहचान, लिंकिंग या बैंक जानकारी की जरूरत वितरक से पूछें; जिले के पेज पर पूरी सूची नहीं है।"
      ]
    },
    "verification": {
      "en": "rice-card and LPG records",
      "ta": "அரிசி அட்டை மற்றும் LPG பதிவுகள்",
      "hi": "चावल कार्ड और एलपीजी रिकॉर्ड"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "assam-orunodoi",
    "state": "assam",
    "category": "women",
    "name": {
      "en": "Assam Orunodoi 3.0",
      "ta": "அசாம் ஒருநோதோய் 3.0",
      "hi": "असम ओरुनोदोई 3.0"
    },
    "description": {
      "en": "Direct income support to eligible Assam households through selected women beneficiaries.",
      "ta": "தேர்வான பெண்கள் வழியாகத் தகுதியுள்ள அசாம் குடும்பங்களுக்கு நேரடி நிதியுதவி.",
      "hi": "चयनित महिला लाभार्थियों के माध्यम से पात्र असम परिवारों को सीधी सहायता।"
    },
    "apply": {
      "en": [
        "Ask your Gaon Panchayat, VCDC or urban local body about selection and the current participation round. A district then checks the beneficiary list."
      ],
      "ta": [
        "தேர்வு மற்றும் தற்போதைய சுற்று குறித்து கிராம ஊராட்சி, VCDC அல்லது நகர உள்ளாட்சி அலுவலகத்தில் கேளுங்கள். பயனாளர் பட்டியலை மாவட்டம் சரிபார்க்கும்."
      ],
      "hi": [
        "चयन और मौजूदा दौर की जानकारी ग्राम पंचायत, VCDC या नगर निकाय से लें। जिला लाभार्थी सूची की जाँच करता है।"
      ]
    },
    "documents": {
      "en": [
        "Confirm which household, ration-card and bank records the local selection process requires before submitting documents."
      ],
      "ta": [
        "உள்ளூர்த் தேர்வுக்கு எந்தக் குடும்ப, குடும்ப அட்டை, வங்கிப் பதிவுகள் தேவை என்பதைச் சமர்ப்பிக்கும் முன் உறுதிசெய்யுங்கள்."
      ],
      "hi": [
        "दस्तावेज़ जमा करने से पहले स्थानीय चयन के लिए परिवार, राशन कार्ड और बैंक के कौन-से रिकॉर्ड चाहिए, पूछें।"
      ]
    },
    "verification": {
      "en": "Verify household selection and exclusions; gender alone does not qualify.",
      "ta": "குடும்பத் தேர்வு மற்றும் விலக்கு விதிகளைச் சரிபார்க்கவும்; பெண் என்பது மட்டும் தகுதி அல்ல.",
      "hi": "परिवार चयन और अपवर्जन जाँचें; केवल महिला होना पर्याप्त नहीं है।"
    },
    "criteria": {
      "gender": "female"
    },
    "officialUrl": "https://lakhimpur.assam.gov.in/scheme-page/orunodoi",
    "statusSourceUrl": "https://kamrup.assam.gov.in/events/guardian-minister-smt-ajanta-neog-attends-launch-arunodoi-30-kamrup",
    "aliases": [
      "arunodoi",
      "orunodoi",
      "অৰুণোদয়"
    ],
    "browseOnly": false,
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "bihar-mvpy",
    "state": "bihar",
    "category": "social",
    "name": {
      "en": "Bihar Mukhyamantri Vridhjan Pension Yojana",
      "ta": "பீகார் முதலமைச்சர் முதியோர் ஓய்வூதியத் திட்டம்",
      "hi": "बिहार मुख्यमंत्री वृद्धजन पेंशन योजना"
    },
    "description": {
      "en": "State old-age pension for qualifying Bihar residents from age 60.",
      "ta": "தகுதியுள்ள 60 வயது முதல் பீகார் குடியிருப்பாளர்களுக்கான மாநில ஓய்வூதியம்.",
      "hi": "60 वर्ष से पात्र बिहार निवासियों के लिए राज्य वृद्धजन पेंशन।"
    },
    "apply": {
      "en": [
        "Open MVPY registration in the official SSPMIS portal and follow Aadhaar verification and the registration form."
      ],
      "ta": [
        "அதிகாரப்பூர்வ SSPMIS தளத்தில் MVPY பதிவைத் திறந்து ஆதார் சரிபார்ப்பையும் படிவத்தையும் முடிக்கவும்."
      ],
      "hi": [
        "आधिकारिक SSPMIS पर MVPY पंजीकरण खोलें, आधार सत्यापन करें और आवेदन भरें।"
      ]
    },
    "documents": {
      "en": [
        "The form requests Aadhaar, EPIC voter details, bank details, uploaded documents and a photograph. Follow its current checklist."
      ],
      "ta": [
        "படிவத்தில் ஆதார், EPIC வாக்காளர் விவரம், வங்கி விவரம், ஆவணப் பதிவேற்றம் மற்றும் புகைப்படம் கேட்கப்படுகிறது. தற்போதைய பட்டியலைப் பின்பற்றுங்கள்."
      ],
      "hi": [
        "फॉर्म में आधार, मतदाता पहचान EPIC, बैंक विवरण, दस्तावेज़ और फोटो माँगे जाते हैं। मौजूदा सूची देखें।"
      ]
    },
    "verification": {
      "en": "Verify Bihar residence, EPIC identity and restrictions on existing pensions.",
      "ta": "பீகார் இருப்பிடம், EPIC அடையாளம் மற்றும் ஏற்கெனவே பெறும் ஓய்வூதியத்துக்கான கட்டுப்பாடுகளை உறுதிசெய்யுங்கள்.",
      "hi": "बिहार निवास, EPIC पहचान और पहले से मिल रही पेंशन से जुड़ी शर्तें जाँचें।"
    },
    "criteria": {
      "minAge": 60
    },
    "officialUrl": "https://www.sspmis.bihar.gov.in/RegisterNewBeneficiary.action",
    "statusSourceUrl": "https://www.sspmis.bihar.gov.in/MVPY_Scheme_Doc.pdf#page=1",
    "aliases": [
      "bihar old age pension",
      "एमवीपीवाई",
      "mvpy"
    ],
    "browseOnly": false,
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "pm-svanidhi",
    "state": "central",
    "category": "business",
    "criteria": {},
    "browseOnly": true,
    "officialUrl": "https://pmsvanidhi.mohua.gov.in/",
    "statusSourceUrl": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2267102&lang=1&reg=3",
    "aliases": [
      "svanidhi",
      "street vendor loan",
      "சுவநிதி",
      "स्वनिधि"
    ],
    "name": {
      "en": "PM SVANidhi Street Vendor Loan",
      "ta": "PM ஸ்வநிதி தெருவோர வியாபாரிக் கடன்",
      "hi": "पीएम स्वनिधि पथ विक्रेता ऋण"
    },
    "description": {
      "en": "Central working-capital lending for eligible street vendors, not a grant or a general small-business loan. Restructured lending is scheduled through March 2030.",
      "ta": "தகுதியுள்ள தெருவோர வியாபாரிகளுக்கான மத்திய நடைமுறை மூலதனக் கடன். இது மானியமோ பொதுச் சிறுதொழில் கடனோ அல்ல. மாற்றியமைக்கப்பட்ட கடன் காலம் மார்ச் 2030 வரை.",
      "hi": "पात्र पथ विक्रेताओं के लिए केंद्र का कार्यशील पूंजी ऋण। यह अनुदान या सामान्य लघु-व्यवसाय ऋण नहीं है। पुनर्गठित ऋण अवधि मार्च 2030 तक है।"
    },
    "apply": {
      "en": [
        "Use the official PM SVANidhi portal or ask your Urban Local Body for help. If you do not have vending proof, ask the local body about the official recommendation process before applying."
      ],
      "ta": [
        "PM ஸ்வநிதி அரசு தளத்தைப் பயன்படுத்துங்கள் அல்லது நகர உள்ளாட்சியிடம் உதவி கேளுங்கள். விற்பனைச் சான்று இல்லையெனில் விண்ணப்பிக்கும் முன் அதிகாரப்பூர்வ பரிந்துரையை எப்படிப் பெறுவது என்று கேளுங்கள்."
      ],
      "hi": [
        "आधिकारिक पीएम स्वनिधि पोर्टल या अपने शहरी निकाय से मदद लें। विक्रय प्रमाण न होने पर आवेदन से पहले आधिकारिक अनुशंसा प्रक्रिया पूछें।"
      ]
    },
    "documents": {
      "en": [
        "The ministry identifies a valid Certificate of Vending or Letter of Recommendation as the application route. Check any remaining identity and lender documents on the official portal."
      ],
      "ta": [
        "அமைச்சக வழிகாட்டியின்படி செல்லுபடியாகும் தெருவோர விற்பனைச் சான்று அல்லது பரிந்துரைக் கடிதம் விண்ணப்ப வழிக்கு தேவை. கூடுதல் அடையாளம் மற்றும் கடன் ஆவணங்களை அரசு தளத்தில் பார்க்கவும்."
      ],
      "hi": [
        "मंत्रालय के अनुसार मान्य विक्रय प्रमाणपत्र या अनुशंसा पत्र आवेदन का आधार है। बाकी पहचान और ऋणदाता दस्तावेज़ आधिकारिक पोर्टल पर जाँचें।"
      ]
    },
    "verification": {
      "en": "street vending and local body certification",
      "ta": "தெருவோர விற்பனை மற்றும் உள்ளாட்சிச் சான்று",
      "hi": "पथ विक्रय और स्थानीय निकाय का प्रमाण"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "national-apprenticeship-nats",
    "state": "central",
    "category": "employment",
    "criteria": {},
    "browseOnly": true,
    "officialUrl": "https://nats.education.gov.in/",
    "statusSourceUrl": "https://www.bopter.gov.in/mysite/assets/others/announcement/Notice_to_apprentices_undergoing_training.pdf#page=1",
    "aliases": [
      "nats",
      "nats 2",
      "apprenticeship training scheme",
      "பயிற்சியாளர் திட்டம்"
    ],
    "name": {
      "en": "National Apprenticeship Training Scheme (NATS)",
      "ta": "தேசிய தொழிற்பயிற்சித் திட்டம் (NATS)",
      "hi": "राष्ट्रीय प्रशिक्षुता प्रशिक्षण योजना (NATS)"
    },
    "description": {
      "en": "NATS connects people with eligible completed qualifications to apprenticeship opportunities. Each vacancy sets its own qualification, completion-date and other conditions.",
      "ta": "தகுதியான படிப்பை முடித்தவர்களைப் பயிற்சி வாய்ப்புகளுடன் NATS இணைக்கிறது. ஒவ்வொரு பணிவாய்ப்பும் படிப்பு, முடித்த தேதி மற்றும் மற்ற விதிகளைத் தனியாகக் குறிப்பிடுகிறது.",
      "hi": "NATS पात्र योग्यता पूरी कर चुके उम्मीदवारों को प्रशिक्षुता अवसरों से जोड़ता है। हर रिक्ति की योग्यता, उत्तीर्ण तिथि और अन्य शर्तें अलग हैं।"
    },
    "apply": {
      "en": [
        "Register in the official NATS 2.0 student dashboard and apply only to current advertisements whose requirements you meet. Registering alone does not submit a vacancy application."
      ],
      "ta": [
        "அரசு NATS 2.0 மாணவர் தளத்தில் பதிவு செய்யுங்கள். தகுதி பொருந்தும் நடப்பு அறிவிப்புகளுக்கு மட்டும் விண்ணப்பியுங்கள். தளப் பதிவு மட்டும் பணிவாய்ப்பு விண்ணப்பம் அல்ல."
      ],
      "hi": [
        "NATS 2.0 के आधिकारिक छात्र डैशबोर्ड में पंजीकरण करें और केवल उन मौजूदा विज्ञापनों में आवेदन करें जिनकी शर्तें पूरी हों। पंजीकरण अपने आप आवेदन नहीं है।"
      ]
    },
    "documents": {
      "en": [
        "Follow the vacancy checklist. Official notices list education certificates/marksheets, photo, Aadhaar and bank information, with additional ID requirements shown on the official dashboard."
      ],
      "ta": [
        "அறிவிப்பின் ஆவணப் பட்டியலைப் பின்பற்றுங்கள். அரசு அறிவிப்புகளில் கல்விச் சான்று/மதிப்பெண் பட்டியல், படம், ஆதார், வங்கி விவரங்கள் உள்ளன; கூடுதல் அடையாளத் தேவைகளை தளத்தில் உறுதி செய்யுங்கள்."
      ],
      "hi": [
        "रिक्ति की दस्तावेज़ सूची मानें। सरकारी सूचनाओं में शिक्षा प्रमाणपत्र/अंकपत्र, फोटो, आधार और बैंक विवरण हैं; अतिरिक्त पहचान शर्तें पोर्टल पर जाँचें।"
      ]
    },
    "verification": {
      "en": "qualification already completed, apprenticeship record and vacancy window",
      "ta": "படிப்பை முடித்த நிலை, முந்தைய பயிற்சிப் பதிவு மற்றும் விண்ணப்ப காலம்",
      "hi": "पूरी की गई योग्यता, प्रशिक्षुता रिकॉर्ड और आवेदन अवधि"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "pm-matru-vandana",
    "state": "central",
    "category": "women",
    "criteria": {},
    "browseOnly": true,
    "officialUrl": "https://wcd.gov.in/offerings/pradhan-mantri-matru-vandana-yojana",
    "statusSourceUrl": "https://spniwcd.wcd.gov.in/pradhan-mantri-matru-vandana-yojna/faqs",
    "aliases": [
      "pmmvy",
      "matru vandana",
      "மாத்ரு வந்தனா",
      "मातृ वंदना"
    ],
    "name": {
      "en": "Pradhan Mantri Matru Vandana Yojana (PMMVY)",
      "ta": "பிரதம மந்திரி மாத்ரு வந்தனா திட்டம்",
      "hi": "प्रधानमंत्री मातृ वंदना योजना (PMMVY)"
    },
    "description": {
      "en": "A central maternity benefit for eligible women, depending on the child’s birth order and scheme conditions. The second-child route is for a girl child subject to current rules.",
      "ta": "தகுதியுள்ள பெண்களுக்கான மத்திய மகப்பேறு உதவி. குழந்தையின் பிறப்பு வரிசையும் திட்ட நிபந்தனைகளும் பொருந்தும். நடப்பு விதிகளுக்கு உட்பட்டு இரண்டாவது குழந்தை பெண்ணாக இருந்தால் தனி வழி உள்ளது.",
      "hi": "पात्र महिलाओं के लिए केंद्र का मातृत्व लाभ; बच्चे का जन्म क्रम और अन्य शर्तें लागू हैं। दूसरे बच्चे के लिए वर्तमान नियमों के तहत बालिका होने पर लाभ का रास्ता है।"
    },
    "apply": {
      "en": [
        "Ask an Anganwadi or ASHA worker to confirm the route and time limits, or use the PMMVY portal linked by the ministry. Check pregnancy registration requirements before waiting until after birth."
      ],
      "ta": [
        "அங்கன்வாடி அல்லது ஆஷா பணியாளரிடம் வழி, காலவரம்பை உறுதி செய்யுங்கள் அல்லது அமைச்சகம் இணைத்துள்ள PMMVY தளத்தைப் பயன்படுத்துங்கள். பிறப்புக்குப் பிறகு வரை காத்திருக்காமல் கர்ப்பப் பதிவு விதியைக் கேளுங்கள்."
      ],
      "hi": [
        "आंगनवाड़ी या आशा कार्यकर्ता से प्रक्रिया और समय सीमा पूछें या मंत्रालय का PMMVY पोर्टल इस्तेमाल करें। जन्म तक इंतज़ार करने से पहले गर्भावस्था पंजीकरण के नियम जाँचें।"
      ]
    },
    "documents": {
      "en": [
        "The ministry lists the mother’s Aadhaar, Aadhaar-mapped bank/post-office account, eligibility proof and MCP/RCHI card. Birth and immunization records can be needed for later claims."
      ],
      "ta": [
        "அமைச்சகம் தாயின் ஆதார், ஆதாருடன் இணைந்த வங்கி/அஞ்சல் கணக்கு, தகுதிச் சான்று மற்றும் MCP/RCHI அட்டையைக் குறிப்பிடுகிறது. பின்னர் பிறப்பு மற்றும் தடுப்பூசிப் பதிவுகள் தேவைப்படலாம்."
      ],
      "hi": [
        "मंत्रालय माता का आधार, आधार से जुड़ा बैंक/डाक खाता, पात्रता प्रमाण और MCP/RCHI कार्ड बताता है। बाद के दावों में जन्म और टीकाकरण रिकॉर्ड लग सकते हैं।"
      ]
    },
    "verification": {
      "en": "pregnancy/child milestones, birth-order route, eligibility group and deadline",
      "ta": "கர்ப்பம்/குழந்தை தொடர்பான நிபந்தனைகள், பிறப்பு வரிசை, தகுதிப் பிரிவு மற்றும் காலவரம்பு",
      "hi": "गर्भावस्था और बच्चे के चरण, जन्म क्रम, पात्रता समूह और समय सीमा"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "ch-old-age-pension",
    "state": "chandigarh",
    "category": "social",
    "name": {
      "en": "Chandigarh Old Age Pension",
      "ta": "சண்டிகர் முதியோர் ஓய்வூதியம்",
      "hi": "चंडीगढ़ वृद्धावस्था पेंशन"
    },
    "description": {
      "en": "Chandigarh Administration’s old-age pension service. Check current age, residence and any additional eligibility rules with the department.",
      "ta": "சண்டிகர் நிர்வாகத்தின் முதியோர் ஓய்வூதியச் சேவை. தற்போதைய வயது, வசிப்பிடம் மற்றும் பிற தகுதி விதிகளைத் துறையுடன் உறுதிசெய்யுங்கள்.",
      "hi": "चंडीगढ़ प्रशासन की वृद्धावस्था पेंशन सेवा। आयु, निवास और अन्य वर्तमान पात्रता नियम विभाग से सत्यापित करें।"
    },
    "apply": {
      "en": [
        "Open the official ServicePlus entry and register or sign in to use the online service.",
        "Select Chandigarh's Old Age Pension service, attach the listed proof and follow the portal’s instructions."
      ],
      "ta": [
        "அதிகாரப்பூர்வ ServicePlus சேவைப் பக்கத்தைத் திறந்து பதிவு செய்யுங்கள் அல்லது உள்நுழையுங்கள்.",
        "சண்டிகர் முதியோர் ஓய்வூதியச் சேவையைத் தேர்ந்தெடுத்து கேட்கப்பட்ட சான்றுகளை இணைத்து தளத்தின் வழிமுறைகளைப் பின்பற்றுங்கள்."
      ],
      "hi": [
        "आधिकारिक सर्विसप्लस पृष्ठ खोलकर पंजीकरण करें या लॉग इन करें।",
        "चंडीगढ़ की वृद्धावस्था पेंशन सेवा चुनें, सूचीबद्ध प्रमाण जोड़ें और पोर्टल के निर्देशों का पालन करें।"
      ]
    },
    "documents": {
      "en": [
        "Aadhaar and age proof such as a birth certificate.",
        "Proof of three years’ residence, for example an accepted utility bill or ration card.",
        "Bank passbook."
      ],
      "ta": [
        "ஆதார் மற்றும் பிறப்புச் சான்று போன்ற வயதுச் சான்று.",
        "மூன்று ஆண்டுகளுக்கான வசிப்பிடச் சான்று, உதாரணமாக ஏற்கப்படும் மின் கட்டண ரசீது அல்லது குடும்ப அட்டை.",
        "வங்கிக் கணக்குப் புத்தகம்."
      ],
      "hi": [
        "आधार और जन्म प्रमाणपत्र जैसा आयु प्रमाण।",
        "तीन वर्षों के निवास का प्रमाण, जैसे मान्य बिजली बिल या राशन कार्ड।",
        "बैंक पासबुक।"
      ]
    },
    "criteria": {},
    "officialUrl": "https://serviceonline.gov.in/dbt/getServiceDesc.html?serviceId=15950001",
    "statusSourceUrl": "https://serviceonline.gov.in/dbt/getServiceDesc.html?serviceId=15950001",
    "aliases": [
      "chandigarh senior pension",
      "chandigarh old age pension"
    ],
    "browseOnly": true,
    "verification": {
      "en": "The service lists application proofs but not the complete current eligibility conditions.",
      "ta": "சேவைப் பக்கத்தில் விண்ணப்ப ஆவணங்கள் உள்ளன; முழுமையான தற்போதைய தகுதி விதிகள் இல்லை.",
      "hi": "सेवा पृष्ठ पर आवेदन प्रमाण हैं, लेकिन पूर्ण वर्तमान पात्रता नियम नहीं हैं।"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "ga-laadli-laxmi",
    "state": "goa",
    "category": "women",
    "name": {
      "en": "Goa Laadli Laxmi Scheme",
      "ta": "கோவா லாட்லி லட்சுமி திட்டம்",
      "hi": "गोवा लाडली लक्ष्मी योजना"
    },
    "description": {
      "en": "Goa’s financial assistance scheme for women who meet the scheme’s residence, family and civil marriage conditions. The Directorate’s charter explains the permitted application period.",
      "ta": "வசிப்பிடம், குடும்பம் மற்றும் சட்டப்பூர்வ திருமணப் பதிவு விதிகளைப் பூர்த்தி செய்யும் பெண்களுக்கான கோவா நிதியுதவி. விண்ணப்பக் காலத்தை இயக்குநரகத்தின் குடிமக்கள் சாசனத்தில் பாருங்கள்.",
      "hi": "गोवा में निवास, परिवार और सिविल विवाह की शर्तें पूरी करने वाली महिलाओं के लिए वित्तीय सहायता। आवेदन अवधि निदेशालय के नागरिक चार्टर में दी गई है।"
    },
    "apply": {
      "en": [
        "Check the latest form and eligibility with the Directorate of Women and Child Development.",
        "The charter directs applicants to submit to the Directorate within one year of civil marriage registration; confirm the date for your case."
      ],
      "ta": [
        "மகளிர் மற்றும் குழந்தைகள் மேம்பாட்டு இயக்குநரகத்தில் தற்போதைய படிவத்தையும் தகுதி விதிகளையும் சரிபாருங்கள்.",
        "திருமணப் பதிவு செய்த நாளிலிருந்து ஒரு ஆண்டுக்குள் இயக்குநரகத்தில் விண்ணப்பிக்க சாசனம் கூறுகிறது; உங்கள் கடைசித் தேதியை உறுதிசெய்யுங்கள்."
      ],
      "hi": [
        "महिला एवं बाल विकास निदेशालय से नवीनतम प्रपत्र और पात्रता जाँचें।",
        "चार्टर के अनुसार सिविल विवाह पंजीकरण के एक वर्ष के भीतर निदेशालय में आवेदन दें; अपने मामले की अंतिम तिथि की पुष्टि करें।"
      ]
    },
    "documents": {
      "en": [
        "Applicant birth and Goa residence proofs; parents’ birth and residence proofs, as required by the charter.",
        "Parents’ income certificate, civil marriage registration certificate and applicant's savings passbook with IFSC/MICR. Check permitted substitutes and attestation in the charter."
      ],
      "ta": [
        "விண்ணப்பதாரரின் பிறப்பு மற்றும் கோவா வசிப்பிடச் சான்றுகள்; சாசனத்தில் கூறியபடி பெற்றோரின் பிறப்பு, வசிப்பிடச் சான்றுகள்.",
        "பெற்றோரின் வருமானச் சான்று, திருமணப் பதிவுச் சான்று மற்றும் IFSC/MICR உள்ள விண்ணப்பதாரரின் சேமிப்புக் கணக்குப் புத்தகம். மாற்றுச் சான்றுகளையும் சான்றொப்ப விதிகளையும் சாசனத்தில் பாருங்கள்."
      ],
      "hi": [
        "आवेदिका के जन्म और गोवा निवास का प्रमाण; चार्टर के अनुसार माता-पिता के जन्म और निवास के प्रमाण।",
        "माता-पिता का आय प्रमाणपत्र, सिविल विवाह पंजीकरण प्रमाणपत्र और आवेदिका की आईएफएससी/एमआईसीआर सहित बचत पासबुक। मान्य विकल्प और सत्यापन नियम चार्टर में देखें।"
      ]
    },
    "criteria": {},
    "officialUrl": "https://www.goa.gov.in/wp-content/uploads/2026/10/Citizen-Charter-DWCD.pdf#page=26",
    "statusSourceUrl": "https://www.goa.gov.in/wp-content/uploads/2026/10/Citizen-Charter-DWCD.pdf#page=27",
    "aliases": [
      "goa laadli laxmi",
      "goa ladli lakshmi"
    ],
    "browseOnly": true,
    "verification": {
      "en": "Marital status, civil registration date, family income and residence history are not determined by a basic profile.",
      "ta": "திருமண நிலை, சட்டப்பூர்வப் பதிவு தேதி, குடும்ப வருமானம் மற்றும் வசிப்பிட வரலாற்றை அடிப்படை விவரங்களால் முடிவு செய்ய முடியாது.",
      "hi": "वैवाहिक स्थिति, पंजीकरण तिथि, पारिवारिक आय और निवास इतिहास बुनियादी प्रोफ़ाइल से तय नहीं होते।"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "gj-ganga-swarupa",
    "state": "gujarat",
    "category": "women",
    "name": {
      "en": "Ganga Swarupa Pension Scheme",
      "ta": "கங்கா ஸ்வரூபா ஓய்வூதியத் திட்டம்",
      "hi": "गंगा स्वरूपा पेंशन योजना"
    },
    "description": {
      "en": "Monthly support for eligible widowed women aged 18 or older in Gujarat. Different income limits apply to rural and urban applicants.",
      "ta": "குஜராத்தில் 18 வயது அல்லது அதற்கு மேற்பட்ட தகுதியுடைய கணவரை இழந்த பெண்களுக்கு மாதாந்திர உதவி. கிராமம், நகரத்திற்கு வெவ்வேறு வருமான வரம்புகள் உள்ளன.",
      "hi": "गुजरात में 18 वर्ष या अधिक आयु की पात्र विधवा महिलाओं के लिए मासिक सहायता। ग्रामीण और शहरी आवेदकों की आय सीमा अलग है।"
    },
    "apply": {
      "en": [
        "Check the current form and accepted evidence on the Gujarat Women and Child Development department page.",
        "Submit the filled form and supporting evidence to the taluka Mamlatdar for verification."
      ],
      "ta": [
        "குஜராத் மகளிர் மற்றும் குழந்தைகள் மேம்பாட்டுத் தளத்தில் நடப்புப் படிவத்தையும் ஏற்கப்படும் சான்றுகளையும் பாருங்கள்.",
        "பூர்த்தியான படிவம் மற்றும் ஆவணங்களை தாலுகா மாம்லதார் அலுவலகத்தில் சரிபார்ப்புக்காக அளியுங்கள்."
      ],
      "hi": [
        "गुजरात महिला एवं बाल विकास विभाग के पृष्ठ पर वर्तमान प्रपत्र और मान्य प्रमाण देखें।",
        "भरा प्रपत्र व प्रमाण सत्यापन के लिए तालुका मामलतदार को दें।"
      ]
    },
    "documents": {
      "en": [
        "Applicant photo, ration card copy, and identity and age proof; consult the department for accepted alternatives.",
        "Income proof, husband’s death certificate and widowhood proof, plus address evidence from the official list."
      ],
      "ta": [
        "விண்ணப்பதாரர் புகைப்படம், குடும்ப அட்டை நகல், அடையாளம் மற்றும் வயதுச் சான்றுகள்; ஏற்கப்படும் மாற்றுச் சான்றுகளைத் துறையிடம் கேளுங்கள்.",
        "வருமானச் சான்று, கணவரின் இறப்புச் சான்று, விதவைச் சான்று மற்றும் அதிகாரப்பூர்வ பட்டியலில் உள்ள முகவரிச் சான்று."
      ],
      "hi": [
        "आवेदिका का फोटो, राशन कार्ड की प्रति, पहचान और आयु प्रमाण; मान्य विकल्प विभाग से पूछें।",
        "आय प्रमाण, पति का मृत्यु प्रमाणपत्र, विधवा होने का प्रमाण और आधिकारिक सूची के अनुसार पते का प्रमाण।"
      ]
    },
    "criteria": {
      "gender": "female",
      "minAge": 18
    },
    "officialUrl": "https://wcd.gujarat.gov.in/initiativedetails?id=231",
    "statusSourceUrl": "https://wcd.gujarat.gov.in/initiativedetails?id=231",
    "aliases": [
      "ganga swarupa",
      "ganga swaroopa pension",
      "widow pension gujarat"
    ],
    "browseOnly": true,
    "verification": {
      "en": "Verify widowhood, the applicable rural/urban income limit and other requirements with the department.",
      "ta": "விதவை நிலை, கிராம/நகர வருமான வரம்பு மற்றும் பிற நிபந்தனைகளைத் துறையுடன் உறுதிசெய்யுங்கள்.",
      "hi": "विधवा स्थिति, लागू ग्रामीण/शहरी आय सीमा और अन्य शर्तें विभाग से सत्यापित करें।"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "haryana-old-age-samman",
    "state": "haryana",
    "category": "social",
    "name": {
      "en": "Haryana Old Age Samman Allowance Scheme",
      "ta": "ஹரியானா முதியோர் சம்மான் உதவித்தொகை",
      "hi": "हरियाणा वृद्धावस्था सम्मान भत्ता योजना"
    },
    "description": {
      "en": "Allowance for qualifying Haryana residents aged 60 and above.",
      "ta": "தகுதியுள்ள 60 வயது மற்றும் அதற்கு மேற்பட்ட ஹரியானா குடியிருப்பாளர்களுக்கான உதவித்தொகை.",
      "hi": "60 वर्ष या अधिक आयु के पात्र हरियाणा निवासियों के लिए भत्ता।"
    },
    "apply": {
      "en": [
        "The department lists this as a proactive service. Ask the district Social Welfare Office to check your Family ID records and current process."
      ],
      "ta": [
        "இது தானாகத் தொடங்கும் சேவை எனத் துறை குறிப்பிடுகிறது. குடும்ப அடையாளப் பதிவையும் தற்போதைய நடைமுறையையும் மாவட்ட சமூக நல அலுவலகத்தில் கேளுங்கள்."
      ],
      "hi": [
        "विभाग इसे सक्रिय रूप से दी जाने वाली सेवा बताता है। परिवार पहचान और मौजूदा प्रक्रिया जिला समाज कल्याण कार्यालय से जाँचें।"
      ]
    },
    "documents": {
      "en": [
        "Confirm which Family ID, age, residence, household-income and bank records need correction or supporting proof at the district office."
      ],
      "ta": [
        "குடும்ப அடையாளம், வயது, இருப்பிடம், குடும்ப வருமானம், வங்கிப் பதிவுகளில் எதற்குச் சான்று அல்லது திருத்தம் தேவை என்று மாவட்ட அலுவலகத்தில் கேளுங்கள்."
      ],
      "hi": [
        "जिला कार्यालय से पूछें कि परिवार पहचान, आयु, निवास, पारिवारिक आय और बैंक विवरण में किसके प्रमाण या सुधार की ज़रूरत है।"
      ]
    },
    "verification": {
      "en": "Verify Haryana domicile, combined applicant/spouse income and pension exclusions.",
      "ta": "ஹரியானா குடியிருப்புத் தகுதி, விண்ணப்பதாரர் மற்றும் துணையின் மொத்த வருமானம், பிற ஓய்வூதிய விலக்குகளைச் சரிபார்க்கவும்.",
      "hi": "हरियाणा अधिवास, आवेदक व जीवनसाथी की संयुक्त आय और अन्य पेंशन से जुड़ी अपात्रता जाँचें।"
    },
    "criteria": {
      "minAge": 60
    },
    "officialUrl": "https://socialjusticehry.gov.in/old-age-samman-allowance-scheme/",
    "statusSourceUrl": "https://socialjusticehry.gov.in/services-under-rts/",
    "aliases": [
      "haryana old age pension",
      "हरियाणा बुढ़ापा पेंशन"
    ],
    "browseOnly": false,
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "jharkhand-maiyan-samman",
    "state": "jharkhand",
    "category": "women",
    "name": {
      "en": "Jharkhand Mukhyamantri Maiyan Samman Yojana",
      "ta": "ஜார்க்கண்ட் முதலமைச்சர் மையா சம்மான் திட்டம்",
      "hi": "झारखंड मुख्यमंत्री मंईयां सम्मान योजना"
    },
    "description": {
      "en": "State cash assistance for women who meet Jharkhand’s income-support scheme rules.",
      "ta": "ஜார்க்கண்ட் நிதியுதவித் திட்ட விதிகளைப் பூர்த்திசெய்யும் பெண்களுக்கான மாநில உதவி.",
      "hi": "झारखंड की योजना की शर्तें पूरी करने वाली महिलाओं के लिए राज्य की आर्थिक सहायता।"
    },
    "apply": {
      "en": [
        "Check the district’s most recent official notice and ask the local authorised office which enrollment and verification route is operating now."
      ],
      "ta": [
        "மாவட்டத்தின் அண்மைய அதிகாரப்பூர்வ அறிவிப்பைப் பார்த்து தற்போது எந்தப் பதிவு மற்றும் சரிபார்ப்பு வழி செயல்படுகிறது என்று அங்கீகரிக்கப்பட்ட உள்ளூர் அலுவலகத்தில் கேளுங்கள்."
      ],
      "hi": [
        "ज़िले की ताज़ा सरकारी सूचना देखें और अधिकृत स्थानीय कार्यालय से वर्तमान नामांकन व सत्यापन प्रक्रिया पूछें।"
      ]
    },
    "documents": {
      "en": [
        "Use the district’s current form to confirm required identity, ration-card and bank documents before submission."
      ],
      "ta": [
        "அடையாளம், குடும்ப அட்டை மற்றும் வங்கி ஆவணங்கள் என்ன தேவை என்பதைச் சமர்ப்பிக்கும் முன் மாவட்டத்தின் தற்போதைய படிவத்தில் உறுதிசெய்யுங்கள்."
      ],
      "hi": [
        "जमा करने से पहले ज़िले के वर्तमान फॉर्म से पहचान, राशन कार्ड और बैंक के आवश्यक दस्तावेज़ जाँचें।"
      ]
    },
    "verification": {
      "en": "Verify current age, household and exclusion rules as well as the application window.",
      "ta": "தற்போதைய வயது, குடும்பம், விலக்கு விதிகள் மற்றும் விண்ணப்பக் காலத்தைச் சரிபார்க்கவும்.",
      "hi": "मौजूदा आयु, परिवार और अपवर्जन शर्तें तथा आवेदन अवधि जाँचें।"
    },
    "criteria": {
      "gender": "female"
    },
    "officialUrl": "https://dumka.nic.in/notice/important-guidelines-and-forms-related-to-mukhyamantri-maiya-samman-yojna/",
    "statusSourceUrl": "https://web.umang.gov.in/landing/scheme/detail/jmmsy.html",
    "aliases": [
      "maiya samman",
      "mainyan samman",
      "मईया सम्मान"
    ],
    "browseOnly": false,
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "mp-ladli-behna",
    "state": "madhya_pradesh",
    "category": "women",
    "name": {
      "en": "Mukhyamantri Ladli Behna Yojana",
      "ta": "முதலமைச்சர் லாட்லி பெஹ்னா திட்டம்",
      "hi": "मुख्यमंत्री लाड़ली बहना योजना"
    },
    "description": {
      "en": "Monthly direct financial support for eligible women in Madhya Pradesh. Marital status, income, exclusions and the scheme's age cut-off date must be checked.",
      "ta": "மத்தியப் பிரதேசத்தில் தகுதியுள்ள பெண்களுக்கு மாதாந்திர நேரடி நிதியுதவி. திருமண நிலை, வருமானம், விலக்குகள் மற்றும் வயதைக் கணக்கிடும் தேதியைச் சரிபார்க்க வேண்டும்.",
      "hi": "मध्य प्रदेश की पात्र महिलाओं के लिए मासिक प्रत्यक्ष आर्थिक सहायता। वैवाहिक स्थिति, आय, अपवर्जन और आयु की गणना की तारीख की पुष्टि करें।"
    },
    "apply": {
      "en": [
        "Ask the Gram Panchayat or ward office whether applications are currently being accepted and where the camp is.",
        "When intake is announced, take the form and documents to the designated camp, panchayat or ward office. Staff enter the application and give an acknowledgement.",
        "Use the official portal to check application and payment status."
      ],
      "ta": [
        "தற்போது விண்ணப்பம் பெறப்படுகிறதா, முகாம் எங்கே என ஊராட்சி அல்லது வார்டு அலுவலகத்தில் கேளுங்கள்.",
        "விண்ணப்பம் பெறும்போது படிவம் மற்றும் ஆவணங்களுடன் முகாம், ஊராட்சி அல்லது வார்டு அலுவலகத்திற்குச் செல்லுங்கள். பதிவுக்கான ஒப்புகைச் சீட்டை வாங்குங்கள்.",
        "விண்ணப்பம் மற்றும் பணப் பரிமாற்ற நிலையை அதிகாரப்பூர்வ தளத்தில் பாருங்கள்."
      ],
      "hi": [
        "ग्राम पंचायत या वार्ड कार्यालय से पूछें कि आवेदन अभी लिए जा रहे हैं या नहीं और शिविर कहाँ लगेगा।",
        "पंजीकरण की घोषणा होने पर प्रपत्र और दस्तावेज़ निर्धारित शिविर, पंचायत या वार्ड कार्यालय ले जाएँ। आवेदन की पावती लें।",
        "आधिकारिक पोर्टल पर आवेदन और भुगतान की स्थिति देखें।"
      ]
    },
    "documents": {
      "en": [
        "Samagra family/member ID and Aadhaar; complete Samagra Aadhaar e-KYC.",
        "A mobile number recorded in Samagra and your own Aadhaar-linked bank account with DBT enabled."
      ],
      "ta": [
        "சமக்ரா குடும்ப/உறுப்பினர் எண், ஆதார்; சமக்ரா ஆதார் e-KYC நிறைவு செய்யுங்கள்.",
        "சமக்ராவில் பதிவான மொபைல் எண் மற்றும் DBT செயல்படுத்திய, ஆதார் இணைந்த சொந்த வங்கிக் கணக்கு."
      ],
      "hi": [
        "समग्र परिवार/सदस्य आईडी व आधार; समग्र आधार ई-केवाईसी पूरी करें।",
        "समग्र में दर्ज मोबाइल नंबर और अपना आधार-लिंक, डीबीटी-सक्षम बैंक खाता।"
      ]
    },
    "criteria": {
      "gender": "female",
      "minAge": 21,
      "maxAge": 60
    },
    "officialUrl": "https://cmladlibahna.mp.gov.in/",
    "statusSourceUrl": "https://newsonair.gov.in/mp-cm-mohan-yadav-to-release-43rd-instalment-of-ladli-behna-scheme-in-singrauli/",
    "aliases": [
      "ladli behna",
      "ladli bahna",
      "laadli behna"
    ],
    "browseOnly": false,
    "verification": {
      "en": "Verify eligible marital status, family exclusions and the age of 21 to under 60 measured on January 1 of the application year. A current intake window is not confirmed.",
      "ta": "விண்ணப்ப ஆண்டின் ஜனவரி 1 அன்று 21 வயது முடிந்து 60க்கு உட்பட்டவரா, திருமண நிலை மற்றும் குடும்ப விலக்குகள் பொருந்துமா எனச் சரிபாருங்கள். தற்போதைய விண்ணப்பக் காலம் உறுதிசெய்யப்படவில்லை.",
      "hi": "आवेदन वर्ष की 1 जनवरी को 21 वर्ष पूरे और 60 वर्ष से कम आयु, पात्र वैवाहिक स्थिति तथा पारिवारिक अपवर्जन जाँचें। वर्तमान पंजीकरण अवधि सत्यापित नहीं है।"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "mh-majhi-ladki-bahin",
    "state": "maharashtra",
    "category": "women",
    "name": {
      "en": "Mukhyamantri Majhi Ladki Bahin Yojana",
      "ta": "முதலமைச்சர் மாஜி லாட்கி பஹின் திட்டம்",
      "hi": "मुख्यमंत्री माझी लाडकी बहीण योजना"
    },
    "description": {
      "en": "Maharashtra's direct financial assistance scheme for eligible women aged 21–65. Income, family and other conditions apply.",
      "ta": "21–65 வயதுடைய தகுதியுள்ள பெண்களுக்கான மகாராஷ்டிரா நேரடி நிதியுதவி. வருமானம், குடும்ப நிலை மற்றும் பிற விதிகள் பொருந்தும்.",
      "hi": "21–65 वर्ष की पात्र महिलाओं को महाराष्ट्र की प्रत्यक्ष आर्थिक सहायता। आय, पारिवारिक स्थिति और अन्य शर्तें लागू हैं।"
    },
    "apply": {
      "en": [
        "Check the official portal or contact the district Women and Child Development office to confirm whether applications are currently accepted.",
        "Follow the published registration/e-KYC instructions, and retain the acknowledgement."
      ],
      "ta": [
        "விண்ணப்பம் பெறப்படுகிறதா என அதிகாரப்பூர்வ தளம் அல்லது மாவட்ட மகளிர் மற்றும் குழந்தைகள் மேம்பாட்டு அலுவலகத்தில் சரிபாருங்கள்.",
        "அதிகாரப்பூர்வ பதிவு/e-KYC வழிமுறையைப் பின்பற்றி ஒப்புகையை வைத்துக்கொள்ளுங்கள்."
      ],
      "hi": [
        "आधिकारिक पोर्टल या जिला महिला एवं बाल विकास कार्यालय से वर्तमान आवेदन स्थिति की पुष्टि करें।",
        "प्रकाशित पंजीकरण/ई-केवाईसी निर्देशों का पालन करें और पावती रखें।"
      ]
    },
    "documents": {
      "en": [
        "Aadhaar; domicile certificate or a department-listed substitute.",
        "Income certificate or qualifying ration card, as applicable.",
        "Aadhaar-linked bank details, applicant photo and undertaking."
      ],
      "ta": [
        "ஆதார்; மாநில வசிப்பிடச் சான்று அல்லது துறை ஏற்கும் மாற்றுச் சான்று.",
        "பொருந்தும்படி வருமானச் சான்று அல்லது அங்கீகரிக்கப்பட்ட குடும்ப அட்டை.",
        "ஆதார் இணைந்த வங்கிக் கணக்கு விவரம், விண்ணப்பதாரர் புகைப்படம் மற்றும் உறுதிமொழி."
      ],
      "hi": [
        "आधार; अधिवास प्रमाणपत्र या विभाग द्वारा स्वीकार वैकल्पिक प्रमाण।",
        "लागू होने पर आय प्रमाणपत्र या पात्र राशन कार्ड।",
        "आधार-लिंक बैंक विवरण, आवेदिका की फोटो और हमीपत्र।"
      ]
    },
    "criteria": {
      "minAge": 21,
      "maxAge": 65,
      "gender": "female"
    },
    "officialUrl": "https://pune.gov.in/en/scheme/mukhyamantri-majhi-ladki-bahin-yojana/",
    "statusSourceUrl": "https://tribal.maharashtra.gov.in/Site/Upload/GR/Budget-2026-27.pdf#page=9",
    "aliases": [
      "ladki bahin",
      "ladaki bahin",
      "ladki behen"
    ],
    "browseOnly": false,
    "verification": {
      "en": "Verify residence, family income and marital/family conditions with the department; a current intake window is not confirmed.",
      "ta": "வசிப்பிடம், குடும்ப வருமானம், திருமண/குடும்ப நிபந்தனைகளைத் துறையுடன் உறுதிசெய்யுங்கள். தற்போதைய விண்ணப்பக் காலம் உறுதிசெய்யப்படவில்லை.",
      "hi": "अधिवास, पारिवारिक आय और वैवाहिक/पारिवारिक शर्तें विभाग से सत्यापित करें। वर्तमान आवेदन अवधि की पुष्टि नहीं है।"
    },
    "documentsSourceUrl": "https://ladakibahin.maharashtra.gov.in/DOCUMENTS.pdf#page=1",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "meghalaya-cm-scholarship",
    "state": "meghalaya",
    "category": "education",
    "name": {
      "en": "Meghalaya Chief Minister’s Scholarship Scheme",
      "ta": "மேகாலயா முதலமைச்சர் கல்வி உதவித்தொகைத் திட்டம்",
      "hi": "मेघालय मुख्यमंत्री छात्रवृत्ति योजना"
    },
    "description": {
      "en": "Scholarship for eligible permanent residents pursuing regular studies from Class XI onward in covered institutions.",
      "ta": "உள்ளடக்கப்பட்ட கல்வி நிறுவனங்களில் 11ஆம் வகுப்பு முதல் முறையாகப் படிக்கும் தகுதியுள்ள நிரந்தரக் குடியிருப்பாளர்களுக்கான உதவித்தொகை.",
      "hi": "मान्य संस्थानों में कक्षा 11 से नियमित पढ़ाई करने वाले पात्र स्थायी निवासियों के लिए छात्रवृत्ति।"
    },
    "apply": {
      "en": [
        "Use Meghalaya One after the Education Department announces the next window. Check the department’s notice before assuming the 2026–27 window is still open."
      ],
      "ta": [
        "கல்வித்துறை அடுத்த விண்ணப்பக் காலத்தை அறிவித்ததும் Meghalaya One பயன்படுத்துங்கள். 2026–27 விண்ணப்பம் இன்னும் திறந்திருப்பதாகக் கருதாமல் அறிவிப்பைப் பாருங்கள்."
      ],
      "hi": [
        "शिक्षा विभाग की अगली आवेदन अवधि घोषित होने पर Meghalaya One का उपयोग करें। 2026–27 की अवधि खुली मानने से पहले सूचना जाँचें।"
      ]
    },
    "documents": {
      "en": [
        "The education notice lists institutional bonafide proof, a recent photo and accepted identity proof. Check the appropriate fresh or renewal checklist for the next window."
      ],
      "ta": [
        "கல்வித்துறை அறிவிப்பில் கல்வி நிறுவனச் சான்று, அண்மைப் புகைப்படம், அங்கீகரிக்கப்பட்ட அடையாளச் சான்று உள்ளன. புதிய விண்ணப்பம் அல்லது புதுப்பிப்புக்கான பட்டியலை அடுத்த அறிவிப்பில் பாருங்கள்."
      ],
      "hi": [
        "शिक्षा सूचना में संस्थान प्रमाणपत्र, हाल का फोटो और मान्य पहचान प्रमाण हैं। अगले दौर की नए या नवीनीकरण आवेदन की सूची देखें।"
      ]
    },
    "verification": {
      "en": "Verify permanent residence, regular enrollment, course category and next application window.",
      "ta": "நிரந்தரக் குடியிருப்பு, முறையான சேர்க்கை, பாடப்பிரிவு மற்றும் அடுத்த விண்ணப்பக் காலத்தை உறுதிசெய்யவும்.",
      "hi": "स्थायी निवास, नियमित दाखिला, पाठ्यक्रम और अगली आवेदन अवधि जाँचें।"
    },
    "criteria": {
      "occupation": [
        "student"
      ]
    },
    "officialUrl": "https://meghalaya.gov.in/meghalaya/index.php/node/51994",
    "statusSourceUrl": "https://megeducation.gov.in/dhte/notices_and_circulars/2026/Chief%20Minister%20Scholarship%202026.pdf#page=1",
    "aliases": [
      "meghalaya cmss",
      "cm scholarship meghalaya"
    ],
    "browseOnly": true,
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "py-disability-scholarship",
    "state": "puducherry",
    "category": "education",
    "criteria": {
      "occupation": [
        "student"
      ]
    },
    "browseOnly": true,
    "officialUrl": "https://socwelfare.py.gov.in/award-scholarship-differently-abled-person-students",
    "statusSourceUrl": "https://dswservices.py.gov.in/Application/OnlineSchemeSelection",
    "aliases": [
      "puducherry disability scholarship",
      "புதுச்சேரி மாற்றுத்திறனாளி உதவித்தொகை"
    ],
    "name": {
      "en": "Puducherry Scholarship for Students with Disabilities",
      "ta": "புதுச்சேரி மாற்றுத்திறனாளி மாணவர் உதவித்தொகை",
      "hi": "पुडुचेरी दिव्यांग छात्र छात्रवृत्ति"
    },
    "description": {
      "en": "A Puducherry scholarship for eligible students with disabilities. The department checks course, disability, income and residence. It is not a match for every student.",
      "ta": "தகுதியுள்ள மாற்றுத்திறனாளி மாணவர்களுக்கான புதுச்சேரி உதவித்தொகை. படிப்பு, மாற்றுத்திறன், வருமானம், இருப்பிடம் ஆகியவற்றைத் துறை சரிபார்க்கும். எல்லா மாணவருக்கும் பொருந்தாது.",
      "hi": "पुडुचेरी में पात्र दिव्यांग छात्रों की छात्रवृत्ति। विभाग पाठ्यक्रम, दिव्यांगता, आय और निवास जाँचता है। यह सभी छात्रों के लिए नहीं है।"
    },
    "apply": {
      "en": [
        "Select the scholarship in the Directorate’s official application service. Check with the institution or regional office whether you need a fresh or renewal form and the current academic-year deadline."
      ],
      "ta": [
        "இயக்குநரகத்தின் அரசு விண்ணப்ப சேவையில் உதவித்தொகையைத் தேர்வு செய்யுங்கள். புதிய அல்லது புதுப்பிப்பு படிவம் எது, இக்கல்வியாண்டின் கடைசித் தேதி என்ன என்று கல்வி நிறுவனம் அல்லது அலுவலகத்திடம் கேளுங்கள்."
      ],
      "hi": [
        "निदेशालय की आधिकारिक आवेदन सेवा में छात्रवृत्ति चुनें। संस्था या क्षेत्रीय कार्यालय से नया या नवीनीकरण फॉर्म और चालू वर्ष की अंतिम तिथि पूछें।"
      ]
    },
    "documents": {
      "en": [
        "Use the official scholarship form’s current checklist for disability, enrollment, income and residence evidence. The online service also describes family photograph and upload formats."
      ],
      "ta": [
        "மாற்றுத்திறன், சேர்க்கை, வருமானம், இருப்பிடச் சான்றுகளுக்கு அரசு படிவத்தின் நடப்புப் பட்டியலைப் பாருங்கள். குடும்பப் புகைப்படம் மற்றும் பதிவேற்ற வடிவங்கள் குறித்து இணைய சேவையில் உள்ளது."
      ],
      "hi": [
        "दिव्यांगता, नामांकन, आय और निवास प्रमाण के लिए वर्तमान आधिकारिक फॉर्म की सूची देखें। ऑनलाइन सेवा पारिवारिक फोटो और अपलोड प्रारूप भी बताती है।"
      ]
    },
    "verification": {
      "en": "disability status, institution, income and residence",
      "ta": "மாற்றுத்திறன் நிலை, கல்வி நிறுவனம், வருமானம் மற்றும் இருப்பிடம்",
      "hi": "दिव्यांगता, संस्थान, आय और निवास"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "py-disability-aid",
    "state": "puducherry",
    "category": "social",
    "criteria": {},
    "browseOnly": true,
    "officialUrl": "https://socwelfare.py.gov.in/grant-financial-assistance-differently-abled-person",
    "statusSourceUrl": "https://dswservices.py.gov.in/Application/OnlineSchemeSelection",
    "aliases": [
      "puducherry disability grant",
      "புதுச்சேரி மாற்றுத்திறனாளி நிதியுதவி"
    ],
    "name": {
      "en": "Puducherry Financial Assistance for Persons with Disabilities",
      "ta": "புதுச்சேரி மாற்றுத்திறனாளிகளுக்கான நிதியுதவி",
      "hi": "पुडुचेरी दिव्यांगजन वित्तीय सहायता"
    },
    "description": {
      "en": "Puducherry offers monthly assistance under the Directorate of Social Welfare programme. Disability percentage, income and residence requirements apply.",
      "ta": "புதுச்சேரி சமூக நல இயக்குநரகத் திட்டத்தில் மாதாந்திர நிதியுதவி உள்ளது. மாற்றுத்திறன் சதவீதம், வருமானம் மற்றும் இருப்பிட நிபந்தனைகள் பொருந்தும்.",
      "hi": "पुडुचेरी समाज कल्याण निदेशालय मासिक सहायता देता है। दिव्यांगता प्रतिशत, आय और निवास की शर्तें लागू हैं।"
    },
    "apply": {
      "en": [
        "Open the Directorate’s Online Application and select Grant of Financial Assistance. Confirm the instructions and use the official account or the regional Social Welfare office."
      ],
      "ta": [
        "சமூக நல இயக்குநரகத்தின் ஆன்லைன் விண்ணப்பத்தில் நிதியுதவித் திட்டத்தைத் தேர்வு செய்யுங்கள். வழிமுறைகளைப் பார்த்து அரசு கணக்கு அல்லது பிராந்திய சமூக நல அலுவலகத்தைப் பயன்படுத்துங்கள்."
      ],
      "hi": [
        "निदेशालय के Online Application में वित्तीय सहायता चुनें। निर्देश देखकर सरकारी पोर्टल या क्षेत्रीय समाज कल्याण कार्यालय से आवेदन करें।"
      ]
    },
    "documents": {
      "en": [
        "The portal asks for a recent family photograph and separate documents. Use its current checklist for disability, income and residence evidence; ask the regional office if an alternative is needed."
      ],
      "ta": [
        "தளம் அண்மைய குடும்பப் புகைப்படத்தையும் தனித்தனி ஆவணங்களையும் கேட்கிறது. மாற்றுத்திறன், வருமானம், இருப்பிடச் சான்றுகளுக்குத் தளத்தின் நடப்புப் பட்டியலைப் பாருங்கள்."
      ],
      "hi": [
        "पोर्टल हाल का पारिवारिक फोटो और अलग दस्तावेज़ माँगता है। दिव्यांगता, आय और निवास प्रमाण की वर्तमान सूची देखें; विकल्प के लिए क्षेत्रीय कार्यालय से पूछें।"
      ]
    },
    "verification": {
      "en": "disability certification, income and residence",
      "ta": "மாற்றுத்திறன் சான்று, வருமானம் மற்றும் இருப்பிடம்",
      "hi": "दिव्यांगता प्रमाण, आय और निवास"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "py-old-age-pension",
    "state": "puducherry",
    "category": "social",
    "criteria": {
      "minAge": 55,
      "occupation": [
        "senior_citizen"
      ]
    },
    "browseOnly": false,
    "officialUrl": "https://wcd.py.gov.in/old-age-persons-and-destitutes-pension",
    "statusSourceUrl": "https://styandptg.py.gov.in/2026/JANUARY/EXTRAORDINARYPART-II/1/03-PART-II%20dated%2012-01-2026.pdf#page=2",
    "aliases": [
      "puducherry pension",
      "pondicherry old age pension",
      "புதுச்சேரி முதியோர் ஓய்வூதியம்"
    ],
    "name": {
      "en": "Puducherry Old Age and Destitute Pension",
      "ta": "புதுச்சேரி முதியோர் மற்றும் ஆதரவற்றோர் ஓய்வூதியம்",
      "hi": "पुडुचेरी वृद्धावस्था और निराश्रित पेंशन"
    },
    "description": {
      "en": "Puducherry provides pension assistance under separate routes for eligible older residents and certain other groups. The department checks category, age, residence and income under the rules.",
      "ta": "தகுதியுள்ள முதியோர்களுக்கும் வேறு குறிப்பிட்ட பிரிவினருக்கும் புதுச்சேரி தனித்தனி வழிகளில் ஓய்வூதிய உதவி வழங்குகிறது. பிரிவு, வயது, இருப்பிடம் மற்றும் வருமானத்தைத் துறை சரிபார்க்கும்.",
      "hi": "पुडुचेरी पात्र वृद्ध निवासियों और कुछ अन्य समूहों को अलग-अलग रास्तों से पेंशन देता है। विभाग श्रेणी, आयु, निवास और आय की जाँच करता है।"
    },
    "apply": {
      "en": [
        "Obtain Form I from the Women and Child Development department and confirm the appropriate local office. The Puducherry region lists the Old Age Pension Section; other regions have their own offices."
      ],
      "ta": [
        "மகளிர் மற்றும் குழந்தைகள் மேம்பாட்டுத் துறையிலிருந்து படிவம் I பெற்று, எந்த அலுவலகத்தில் சமர்ப்பிக்க வேண்டும் என உறுதி செய்யுங்கள். புதுச்சேரிப் பகுதியில் முதியோர் ஓய்வூதியப் பிரிவு உள்ளது; மற்ற பகுதிகளுக்கு தனி அலுவலகங்கள் உள்ளன."
      ],
      "hi": [
        "महिला और बाल विकास विभाग से फॉर्म I लें और सही स्थानीय कार्यालय की पुष्टि करें। पुडुचेरी क्षेत्र में वृद्धावस्था पेंशन अनुभाग है; अन्य क्षेत्रों के अपने कार्यालय हैं।"
      ]
    },
    "documents": {
      "en": [
        "For the older-person route, confirm proof of age, income and residence. Other categories require different evidence, such as a spouse’s death certificate for a widow or a declaration where required."
      ],
      "ta": [
        "முதியோர் பிரிவுக்கு வயது, வருமானம், இருப்பிடச் சான்றுகளை உறுதி செய்யுங்கள். மற்ற பிரிவுகளுக்கு விதவை விண்ணப்பத்தில் கணவரின் இறப்புச் சான்று அல்லது தேவையான உறுதிமொழி போன்ற வேறு ஆவணங்கள் இருக்கலாம்."
      ],
      "hi": [
        "वृद्ध श्रेणी के लिए आयु, आय और निवास प्रमाण की पुष्टि करें। अन्य श्रेणियों के लिए विधवा के पति का मृत्यु प्रमाणपत्र या आवश्यक घोषणा जैसे अलग प्रमाण लग सकते हैं।"
      ]
    },
    "verification": {
      "en": "age route, residence, income, and pension overlap restrictions",
      "ta": "வயதுப் பிரிவு, இருப்பிடம், வருமானம் மற்றும் வேறு ஓய்வூதியம் பெறுவதற்கான விதிகள்",
      "hi": "आयु श्रेणी, निवास, आय और दूसरी पेंशन से संबंधित शर्तें"
    },
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "punjab-aashirwad",
    "state": "punjab",
    "category": "women",
    "name": {
      "en": "Punjab Aashirwad Scheme",
      "ta": "பஞ்சாப் ஆஷீர்வாத் திட்டம்",
      "hi": "पंजाब आशीर्वाद योजना"
    },
    "description": {
      "en": "Marriage assistance for eligible Punjab families under the scheme’s income and category rules.",
      "ta": "வருமானம் மற்றும் பிரிவு நிபந்தனைகளைப் பூர்த்தி செய்யும் பஞ்சாப் குடும்பங்களுக்கான திருமண உதவி.",
      "hi": "आय और श्रेणी की शर्तें पूरी करने वाले पंजाब परिवारों को विवाह सहायता।"
    },
    "apply": {
      "en": [
        "Open the official Punjab service information; follow the Aashirwad online application and track your application in the portal."
      ],
      "ta": [
        "அதிகாரப்பூர்வ பஞ்சாப் சேவைத் தகவலைத் திறந்து ஆஷீர்வாத் விண்ணப்ப வழியைப் பின்பற்றி, தளத்திலேயே நிலையைப் பாருங்கள்."
      ],
      "hi": [
        "पंजाब की आधिकारिक सेवा जानकारी खोलें, आशीर्वाद ऑनलाइन आवेदन भरें और पोर्टल पर स्थिति देखें।"
      ]
    },
    "documents": {
      "en": [
        "Check the official form for income declaration or proof, category and marriage-related evidence applicable to you."
      ],
      "ta": [
        "பொருந்தும் வருமான அறிவிப்பு அல்லது சான்று, பிரிவு மற்றும் திருமணச் சான்றுகளை அதிகாரப்பூர்வப் படிவத்தில் பார்க்கவும்."
      ],
      "hi": [
        "लागू आय घोषणा या प्रमाण, श्रेणी और विवाह संबंधी दस्तावेज़ सरकारी फॉर्म में देखें।"
      ]
    },
    "verification": {
      "en": "Confirm income, eligible category, marriage date and filing window with the department.",
      "ta": "வருமானம், பிரிவு, திருமணத் தேதி மற்றும் விண்ணப்ப காலத்தைத் துறையில் உறுதிசெய்யவும்.",
      "hi": "विभाग से आय, पात्र श्रेणी, विवाह की तारीख और आवेदन अवधि की पुष्टि करें।"
    },
    "criteria": {},
    "officialUrl": "https://punjab.gov.in/aashirwad-scheme/",
    "statusSourceUrl": "https://cms.neva.gov.in/NeVA/PB/FileStructures/Notices/d439a677-7215-46f4-a19d-5a85d7d1115d.pdf#page=44",
    "aliases": [
      "punjab shagun scheme",
      "ashirwad",
      "आशीर्वाद"
    ],
    "browseOnly": true,
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "rj-palanhar",
    "state": "rajasthan",
    "category": "social",
    "name": {
      "en": "Palanhar Yojana",
      "ta": "பாலன்ஹார் குழந்தைப் பராமரிப்புத் திட்டம்",
      "hi": "पालनहार योजना"
    },
    "description": {
      "en": "Supports eligible children who need special care and protection and live with a relative or caregiver in Rajasthan. The caregiver applies for the child.",
      "ta": "ராஜஸ்தானில் உறவினர் அல்லது பாதுகாவலருடன் வாழும், சிறப்புப் பாதுகாப்பு தேவைப்படும் தகுதியுள்ள குழந்தைகளுக்கு நிதியுதவி. பாதுகாவலர் குழந்தைக்காக விண்ணப்பிக்கிறார்.",
      "hi": "राजस्थान में रिश्तेदार या संरक्षक के साथ रहने वाले देखभाल और संरक्षण की आवश्यकता वाले पात्र बच्चों को सहायता। संरक्षक बच्चे के लिए आवेदन करता है।"
    },
    "apply": {
      "en": [
        "Sign in to Rajasthan SSO and open the Palanhar Yojana service, or ask the scheme office for help.",
        "Enter caregiver and child details, upload the category-specific documents, and save the application number."
      ],
      "ta": [
        "ராஜஸ்தான் SSO தளத்தில் உள்நுழைந்து பாலன்ஹார் திட்டச் சேவையைத் திறக்கவும் அல்லது திட்ட அலுவலக உதவியைப் பெறவும்.",
        "பாதுகாவலர், குழந்தை விவரங்களை நிரப்பி, பிரிவுக்குரிய ஆவணங்களைச் சமர்ப்பித்து, விண்ணப்ப எண்ணைச் சேமிக்கவும்."
      ],
      "hi": [
        "राजस्थान एसएसओ में लॉग इन करके पालनहार योजना सेवा खोलें या योजना कार्यालय से सहायता लें।",
        "पालनहार और बच्चे की जानकारी दर्ज करें, श्रेणी के अनुसार दस्तावेज़ अपलोड करें और आवेदन संख्या सुरक्षित रखें।"
      ]
    },
    "documents": {
      "en": [
        "Child's Aadhaar and Anganwadi registration or school attendance certificate, as applicable.",
        "Residence proof; caregiver income evidence where applicable; evidence for the child's eligibility category, such as parents’ death certificates for an orphan.",
        "Confirm the household identifier and current upload list with the SSO service."
      ],
      "ta": [
        "குழந்தையின் ஆதார் மற்றும் பொருந்தும்படி அங்கன்வாடி பதிவு அல்லது பள்ளிப் படிப்புச் சான்று.",
        "வசிப்பிடச் சான்று; பொருந்தினால் பாதுகாவலரின் வருமானச் சான்று; குழந்தையின் தகுதிப் பிரிவுக்கான சான்று, உதாரணமாக பெற்றோரற்ற குழந்தைக்கு பெற்றோரின் இறப்புச் சான்று.",
        "குடும்ப அடையாள எண்ணையும் நடப்பு ஆவணப் பட்டியலையும் SSO சேவையில் சரிபாருங்கள்."
      ],
      "hi": [
        "बच्चे का आधार और लागू आंगनवाड़ी पंजीकरण या विद्यालय अध्ययन प्रमाण।",
        "निवास प्रमाण, लागू होने पर संरक्षक का आय प्रमाण और बच्चे की पात्र श्रेणी का प्रमाण, जैसे अनाथ के लिए माता-पिता के मृत्यु प्रमाणपत्र।",
        "परिवार की पहचान और वर्तमान दस्तावेज़ सूची एसएसओ सेवा में जाँचें।"
      ]
    },
    "criteria": {},
    "officialUrl": "https://sje.rajasthan.gov.in/Uploads/Palanhar%20Citizen%20guidline%20for%20WEB.pdf#page=1",
    "statusSourceUrl": "https://finance.rajasthan.gov.in/docs/budget/statebudget/2026-2027/Sargarbhit.pdf#page=72",
    "aliases": [
      "palanhar",
      "पालनहार"
    ],
    "browseOnly": true,
    "verification": {
      "en": "The child's care category and the caregiver's criteria must be verified; an adult profile cannot establish the child's eligibility.",
      "ta": "குழந்தையின் பராமரிப்புப் பிரிவையும் பாதுகாவலருக்கான நிபந்தனைகளையும் சரிபார்க்க வேண்டும்; பெரியவரின் விவரங்களால் குழந்தையின் தகுதியை முடிவு செய்ய முடியாது.",
      "hi": "बच्चे की देखभाल श्रेणी और संरक्षक की शर्तें जाँचें; वयस्क प्रोफ़ाइल से बच्चे की पात्रता तय नहीं होती।"
    },
    "documentsSourceUrl": "https://sje.rajasthan.gov.in/Misc/GuidlineofPalanharScheme.pdf#page=1",
    "verifiedOn": "2026-12-20"
  },
  {
    "id": "uk-old-age-pension",
    "state": "uttarakhand",
    "category": "social",
    "name": {
      "en": "Uttarakhand Old Age Pension Scheme",
      "ta": "உத்தராகண்ட் முதியோர் ஓய்வூதியத் திட்டம்",
      "hi": "उत्तराखंड वृद्धावस्था पेंशन योजना"
    },
    "description": {
      "en": "Monthly pension for eligible Uttarakhand residents aged 60 and above.",
      "ta": "தகுதியுள்ள 60 வயது மற்றும் அதற்கு மேற்பட்ட உத்தராகண்ட் குடியிருப்பாளர்களுக்கான மாதாந்திர ஓய்வூதியம்.",
      "hi": "पात्र उत्तराखंड निवासियों को 60 वर्ष की आयु से मासिक पेंशन।"
    },
    "apply": {
      "en": [
        "Apply through the state pension portal linked by the Social Welfare Department."
      ],
      "ta": [
        "சமூக நலத்துறை இணைத்துள்ள மாநில ஓய்வூதியத் தளத்தில் விண்ணப்பிக்கவும்."
      ],
      "hi": [
        "समाज कल्याण विभाग द्वारा दिए गए राज्य पेंशन पोर्टल से आवेदन करें।"
      ]
    },
    "documents": {
      "en": [
        "For rural applicants, prepare the panchayat family register; for urban applicants, a ration card. Prepare an income certificate or BPL card and check the department’s complete list."
      ],
      "ta": [
        "கிராமப்புறத்துக்கு ஊராட்சி குடும்பப் பதிவேடு; நகர்ப்புறத்துக்கு குடும்ப அட்டை. வருமானச் சான்று அல்லது BPL அட்டையுடன் துறையின் முழுப் பட்டியலைப் பார்க்கவும்."
      ],
      "hi": [
        "ग्रामीण क्षेत्र में पंचायत परिवार रजिस्टर, शहरी क्षेत्र में राशन कार्ड। आय प्रमाणपत्र या BPL कार्ड रखें और विभाग की पूरी सूची देखें।"
      ]
    },
    "verification": {
      "en": "Verify income or BPL status and official supporting records.",
      "ta": "வருமானம் அல்லது BPL நிலை மற்றும் சான்றுகளைச் சரிபார்க்கவும்.",
      "hi": "आय या BPL स्थिति और प्रमाणों की जाँच कराएँ।"
    },
    "criteria": {
      "minAge": 60
    },
    "officialUrl": "https://socialwelfare.uk.gov.in/service/old-age-pension/",
    "statusSourceUrl": "https://ssp.uk.gov.in",
    "aliases": [
      "uttarakhand vridhavastha pension",
      "உத்தராகண்ட் முதியோர் பென்ஷன்"
    ],
    "browseOnly": false,
    "verifiedOn": "2026-12-20"
  }
];
