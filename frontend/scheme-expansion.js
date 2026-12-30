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
  ],
  "arunachal_pradesh": [
    "Arunachal Pradesh",
    "அருணாச்சலப் பிரதேசம்",
    "अरुणाचल प्रदेश"
  ],
  "chhattisgarh": [
    "Chhattisgarh",
    "சத்தீஸ்கர்",
    "छत्तीसगढ़"
  ],
  "karnataka": [
    "Karnataka",
    "கர்நாடகா",
    "कर्नाटक"
  ],
  "kerala": [
    "Kerala",
    "கேரளா",
    "केरल"
  ],
  "manipur": [
    "Manipur",
    "மணிப்பூர்",
    "मणिपुर"
  ],
  "mizoram": [
    "Mizoram",
    "மிசோரம்",
    "मिज़ोरम"
  ],
  "nagaland": [
    "Nagaland",
    "நாகாலாந்து",
    "नागालैंड"
  ],
  "odisha": [
    "Odisha",
    "ஒடிசா",
    "ओडिशा"
  ],
  "tamil_nadu": [
    "Tamil Nadu",
    "தமிழ்நாடு",
    "तमिलनाडु"
  ],
  "telangana": [
    "Telangana",
    "தெலங்கானா",
    "तेलंगाना"
  ],
  "west_bengal": [
    "West Bengal",
    "மேற்கு வங்காளம்",
    "पश्चिम बंगाल"
  ],
  "delhi": [
    "Delhi",
    "டெல்லி",
    "दिल्ली"
  ],
  "jammu_and_kashmir": [
    "Jammu and Kashmir",
    "ஜம்மு மற்றும் காஷ்மீர்",
    "जम्मू और कश्मीर"
  ],
  "ladakh": [
    "Ladakh",
    "லடாக்",
    "लद्दाख"
  ],
  "dadra_and_nagar_haveli_and_daman_and_diu": [
    "Dadra and Nagar Haveli and Daman and Diu",
    "தாத்ரா மற்றும் நகர் ஹவேலி மற்றும் டாமன் மற்றும் டையூ",
    "दादरा और नगर हवेली और दमन और दीव"
  ],
  "lakshadweep": [
    "Lakshadweep",
    "லட்சத்தீவு",
    "लक्षद्वीप"
  ],
  "andaman_and_nicobar_islands": [
    "Andaman and Nicobar Islands",
    "அந்தமான் மற்றும் நிக்கோபார் தீவுகள்",
    "अंडमान और निकोबार द्वीप समूह"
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
      "en": "Assam household support under Orunodoi 3.0: ₹1,250/month in the 2024 order, subject to NFSA, nomination, exclusions and district selection.",
      "ta": "NFSA, நியமனம், விலக்கு, மாவட்டத் தேர்வுக்கு உட்பட்ட அசாம் குடும்ப உதவி; 2024 ஆணையில் மாதம் ₹1,250.",
      "hi": "NFSA, नामांकन, अपवर्जन व जिला चयन पर असम परिवार सहायता; 2024 आदेश में ₹1,250/माह।"
    },
    "apply": {
      "en": [
        "Confirm current round with GP/VCDC/VDC or urban ward. Household nomination and exclusions checked.",
        "Selected households complete official detailed form with consent and undertaking. Local sabha forwards forms for district review.",
        "District validates records and approved nomination before DBT; no current intake or individual approval confirmed."
      ],
      "ta": [
        "ஊராட்சி/VCDC/VDC/நகர வார்டில் நடப்பு சுற்று உறுதி; நியமனம், விலக்கு சரிபார்ப்பு.",
        "தேர்வான குடும்பம் அரசு விரிவான படிவம், ஒப்புதல், உறுதி; சபை மாவட்ட பரிசீலனைக்கு அனுப்பும்.",
        "மாவட்டம் பதிவுகள், நியமனம் சரிபார்த்து DBT; நடப்பு விண்ணப்பம் அல்லது தனிநபர் ஒப்புதல் உறுதி இல்லை."
      ],
      "hi": [
        "GP/VCDC/VDC/नगर वार्ड में वर्तमान दौर जाँच; नामांकन व अपवर्जन जाँचें।",
        "चयनित परिवार सरकारी विस्तृत फॉर्म, सहमति व वचनपत्र भरें; सभा जिला समीक्षा को भेजे।",
        "जिला रिकॉर्ड व नामांकन जाँच बाद DBT; वर्तमान आवेदन या व्यक्तिगत मंजूरी अपुष्ट।"
      ]
    },
    "documents": {
      "en": [
        "Valid NFSA Aadhaar-seeded ration card",
        "Aadhaar, EPIC and mobile details for official detailed form",
        "Own KYC-verified savings account details",
        "Signed consent and inclusion/exclusion undertaking; confirm local copies"
      ],
      "ta": [
        "செல்லுபடியான NFSA ஆதார் இணைந்த குடும்ப அட்டை",
        "அரசு படிவத்திற்கு ஆதார், EPIC, மொபைல் விவரம்",
        "சொந்த KYC சரிபார்த்த சேமிப்பு கணக்கு விவரம்",
        "ஒப்புதல், சேர்க்கை/விலக்கு உறுதி; உள்ளூர் நகல்கள் உறுதி"
      ],
      "hi": [
        "वैध NFSA आधार-सीडेड राशन कार्ड",
        "सरकारी फॉर्म हेतु आधार, EPIC, मोबाइल",
        "स्वयं का KYC-सत्यापित बचत खाता",
        "हस्ताक्षरित सहमति व पात्रता वचनपत्र; स्थानीय प्रतियाँ जाँचें"
      ]
    },
    "verification": {
      "en": "Verify household selection and exclusions; gender alone does not qualify.",
      "ta": "குடும்பத் தேர்வு மற்றும் விலக்கு விதிகளைச் சரிபார்க்கவும்; பெண் என்பது மட்டும் தகுதி அல்ல.",
      "hi": "परिवार चयन और अपवर्जन जाँचें; केवल महिला होना पर्याप्त नहीं है।"
    },
    "criteria": {},
    "officialUrl": "https://dhemaji.assam.gov.in/scheme-page/orunodoi",
    "statusSourceUrl": "https://kamrup.assam.gov.in/events/guardian-minister-smt-ajanta-neog-attends-launch-arunodoi-30-kamrup",
    "aliases": [
      "arunodoi",
      "orunodoi",
      "অৰুণোদয়"
    ],
    "browseOnly": true,
    "verifiedOn": "2026-12-29",
    "documentsSourceUrl": "https://finance.assam.gov.in/sites/default/files/swf1/dms46_orunodoi_3.0_guidelines.pdf#page=6",
    "documentsSourceSection": "2024 notification §5.2.3",
    "documentsChecked": "2026-12-29",
    "documentEvidence": "partial"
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
    "browseOnly": false,
    "profileChecks": {"streetVendor":"yes"},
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
    "verifiedOn": "2026-12-29"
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
      "en": "Verify Haryana domicile, applicant/spouse combined annual income up to ₹3 lakh, and pension or annuity type and monthly amount with SEWA. Under the 8 July 2024 gazette, qualifying retirees with pension below the prevailing allowance may receive only the difference, not the full allowance; at or above the rate the exception gives no balance. No amount provided means official verification only.",
      "ta": "ஹரியானா குடியிருப்பு, விண்ணப்பதாரர்/துணை ஆண்டு மொத்த வருமானம் ₹3 லட்சம் வரை, ஓய்வூதியம்/வருடாந்திரத் தொகை வகை மற்றும் மாதத்தொகையை SEWAவில் உறுதி செய்யவும். 8 ஜூலை 2024 அரசிதழின்படி நடைமுறை உதவியைவிட குறைந்த ஓய்வூதியம் பெறும் தகுதியான ஓய்வுபெற்றோருக்கு வித்தியாசம் மட்டுமே; சமமாகவோ அதிகமாகவோ இருந்தால் இந்த விதிவிலக்கில் மீதித்தொகை இல்லை. தொகை தெரியாவிட்டால் அரசு சரிபார்ப்பு மட்டும்.",
      "hi": "हरियाणा अधिवास, आवेदक व जीवनसाथी की संयुक्त वार्षिक आय ₹3 लाख तक, पेंशन/वार्षिकी का प्रकार व मासिक राशि SEWA से जाँचें। 8 जुलाई 2024 राजपत्र के अनुसार प्रचलित भत्ते से कम पेंशन वाले पात्र सेवानिवृत्त व्यक्ति को केवल अंतर मिल सकता है; बराबर या अधिक पर इस अपवाद में शेष राशि नहीं। रकम नहीं बताई हो तो केवल आधिकारिक सत्यापन।"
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
  },
{
  "id": "tn-bc-ug-free",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://umis.tn.gov.in/",
  "statusSourceUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "documentsSourceUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "aliases": [],
  "name": {
    "en": "BC/MBC/DNC free education – three-year UG",
    "ta": "பிற்படுத்தப்பட்டோர் இலவசக் கல்வி – மூன்று ஆண்டு பட்டப்படிப்பு",
    "hi": "BC/MBC/DNC निःशुल्क शिक्षा – तीन वर्षीय स्नातक"
  },
  "description": {
    "en": "Notified fees for BC/MBC/DNC students in three-year undergraduate courses in government or aided colleges. The department states no income or first-graduate ceiling for this category.",
    "ta": "அரசு/அரசு உதவிபெறும் கல்லூரிகளில் மூன்று ஆண்டு பட்டப்படிப்பில் BC/MBC/DNC மாணவர்களுக்கான அறிவிக்கப்பட்ட கட்டண உதவி. இப்பிரிவிற்கு வருமானம் அல்லது முதல் பட்டதாரி கட்டுப்பாடு இல்லை.",
    "hi": "सरकारी या सहायता प्राप्त कॉलेज के तीन वर्षीय स्नातक पाठ्यक्रम में BC/MBC/DNC छात्रों के निर्धारित शुल्क; इस श्रेणी में आय या प्रथम स्नातक की सीमा नहीं है."
  },
  "apply": {
    "en": [
      "Confirm the current course and category with the institution scholarship officer. Use your UMIS ID on the official USSP, complete the scholarship details and request institutional verification. Check the current cycle before submitting."
    ],
    "ta": [
      "கல்லூரி உதவித்தொகை அலுவலரிடம் படிப்பு மற்றும் பிரிவை உறுதிசெய்யுங்கள். UMIS எண்ணுடன் அதிகாரப்பூர்வ USSP தளத்தில் விவரங்களை நிரப்பி கல்லூரி சரிபார்ப்பைப் பெறுங்கள். தற்போதைய விண்ணப்ப காலத்தைச் சரிபாருங்கள்."
    ],
    "hi": [
      "संस्थान के छात्रवृत्ति अधिकारी से पाठ्यक्रम और श्रेणी जाँचें। UMIS आईडी से आधिकारिक USSP पर विवरण भरें और संस्थान से सत्यापन कराएँ। वर्तमान आवेदन अवधि जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Prepare applicable community and course/enrolment records, UMIS ID and an Aadhaar-seeded bank account for the official scholarship portal; where income or first-graduate status is a rule, ask the institution for the certificate checklist."
    ],
    "ta": [
      "பொருந்தும் சமூகப் பிரிவு மற்றும் படிப்புச் சான்றுகள், UMIS எண், அதிகாரப்பூர்வ தளத்திற்கான ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கு ஆகியவற்றைத் தயார் செய்யுங்கள். வருமானம் அல்லது முதல் பட்டதாரி விதி இருந்தால் சான்றிதழ் பட்டியலைக் கல்லூரியில் கேளுங்கள்."
    ],
    "hi": [
      "लागू समुदाय और पाठ्यक्रम प्रमाण, UMIS आईडी तथा आधिकारिक पोर्टल के लिए आधार-युक्त बैंक खाता तैयार रखें। आय या प्रथम स्नातक नियम होने पर प्रमाणपत्र सूची संस्थान से पूछें।"
    ]
  },
  "verification": {
    "en": "community, three-year undergraduate course and eligible institution",
    "ta": "சமூகப் பிரிவு, மூன்று ஆண்டு பட்டப்படிப்பு, தகுதியான நிறுவனம்",
    "hi": "समुदाय, तीन वर्षीय स्नातक और पात्र संस्थान"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-bc-polytechnic-free",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://umis.tn.gov.in/",
  "statusSourceUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "documentsSourceUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "aliases": [],
  "name": {
    "en": "BC/MBC/DNC free education – polytechnic",
    "ta": "பிற்படுத்தப்பட்டோர் இலவசக் கல்வி – பாலிடெக்னிக்",
    "hi": "BC/MBC/DNC निःशुल्क शिक्षा – पॉलिटेक्निक"
  },
  "description": {
    "en": "For eligible BC/MBC/DNC students in three-year diploma programmes at government/aided polytechnics; parental income up to ₹2.5 lakh and first graduate/diploma family condition apply.",
    "ta": "அரசு/உதவிபெறும் பாலிடெக்னிக்கில் மூன்று ஆண்டு பட்டயப் படிப்பு; பெற்றோர் வருமானம் ₹2.5 லட்சம் வரை, குடும்பத்தில் முதல் பட்டதாரி/பட்டய விதி பொருந்தும்.",
    "hi": "सरकारी/सहायता प्राप्त पॉलिटेक्निक का तीन वर्षीय डिप्लोमा; अभिभावक आय ₹2.5 लाख तक और परिवार में प्रथम स्नातक/डिप्लोमा नियम लागू."
  },
  "apply": {
    "en": [
      "Confirm the current course and category with the institution scholarship officer. Use your UMIS ID on the official USSP, complete the scholarship details and request institutional verification. Check the current cycle before submitting."
    ],
    "ta": [
      "கல்லூரி உதவித்தொகை அலுவலரிடம் படிப்பு மற்றும் பிரிவை உறுதிசெய்யுங்கள். UMIS எண்ணுடன் அதிகாரப்பூர்வ USSP தளத்தில் விவரங்களை நிரப்பி கல்லூரி சரிபார்ப்பைப் பெறுங்கள். தற்போதைய விண்ணப்ப காலத்தைச் சரிபாருங்கள்."
    ],
    "hi": [
      "संस्थान के छात्रवृत्ति अधिकारी से पाठ्यक्रम और श्रेणी जाँचें। UMIS आईडी से आधिकारिक USSP पर विवरण भरें और संस्थान से सत्यापन कराएँ। वर्तमान आवेदन अवधि जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Prepare applicable community and course/enrolment records, UMIS ID and an Aadhaar-seeded bank account for the official scholarship portal; where income or first-graduate status is a rule, ask the institution for the certificate checklist."
    ],
    "ta": [
      "பொருந்தும் சமூகப் பிரிவு மற்றும் படிப்புச் சான்றுகள், UMIS எண், அதிகாரப்பூர்வ தளத்திற்கான ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கு ஆகியவற்றைத் தயார் செய்யுங்கள். வருமானம் அல்லது முதல் பட்டதாரி விதி இருந்தால் சான்றிதழ் பட்டியலைக் கல்லூரியில் கேளுங்கள்."
    ],
    "hi": [
      "लागू समुदाय और पाठ्यक्रम प्रमाण, UMIS आईडी तथा आधिकारिक पोर्टल के लिए आधार-युक्त बैंक खाता तैयार रखें। आय या प्रथम स्नातक नियम होने पर प्रमाणपत्र सूची संस्थान से पूछें।"
    ]
  },
  "verification": {
    "en": "community, income certificate, first graduate/diploma and institution",
    "ta": "சமூகப் பிரிவு, வருமானச் சான்று, முதல் பட்டதாரி/பட்டயம் மற்றும் நிறுவனம்",
    "hi": "समुदाय, आय प्रमाण, प्रथम स्नातक/डिप्लोमा और संस्थान"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-bc-professional-free",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://umis.tn.gov.in/",
  "statusSourceUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "documentsSourceUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "aliases": [],
  "name": {
    "en": "BC/MBC/DNC free education – professional UG",
    "ta": "பிற்படுத்தப்பட்டோர் இலவசக் கல்வி – தொழில்முறை பட்டப்படிப்பு",
    "hi": "BC/MBC/DNC निःशुल्क शिक्षा – व्यावसायिक स्नातक"
  },
  "description": {
    "en": "Eligible four-year professional undergraduate courses in government/aided colleges or government-quota self-financing seats; income up to ₹2.5 lakh and first-graduate family condition.",
    "ta": "அரசு/உதவிபெறும் கல்லூரி அல்லது சுயநிதி கல்லூரி அரசு ஒதுக்கீட்டில் நான்கு ஆண்டு தொழில்முறைப் படிப்பு; வருமானம் ₹2.5 லட்சம் வரை மற்றும் முதல் பட்டதாரி விதி.",
    "hi": "सरकारी/सहायता प्राप्त कॉलेज या स्ववित्तपोषित कॉलेज की सरकारी कोटा सीट में चार वर्षीय व्यावसायिक स्नातक; आय ₹2.5 लाख तक तथा प्रथम स्नातक नियम."
  },
  "apply": {
    "en": [
      "Confirm the current course and category with the institution scholarship officer. Use your UMIS ID on the official USSP, complete the scholarship details and request institutional verification. Check the current cycle before submitting."
    ],
    "ta": [
      "கல்லூரி உதவித்தொகை அலுவலரிடம் படிப்பு மற்றும் பிரிவை உறுதிசெய்யுங்கள். UMIS எண்ணுடன் அதிகாரப்பூர்வ USSP தளத்தில் விவரங்களை நிரப்பி கல்லூரி சரிபார்ப்பைப் பெறுங்கள். தற்போதைய விண்ணப்ப காலத்தைச் சரிபாருங்கள்."
    ],
    "hi": [
      "संस्थान के छात्रवृत्ति अधिकारी से पाठ्यक्रम और श्रेणी जाँचें। UMIS आईडी से आधिकारिक USSP पर विवरण भरें और संस्थान से सत्यापन कराएँ। वर्तमान आवेदन अवधि जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Prepare applicable community and course/enrolment records, UMIS ID and an Aadhaar-seeded bank account for the official scholarship portal; where income or first-graduate status is a rule, ask the institution for the certificate checklist."
    ],
    "ta": [
      "பொருந்தும் சமூகப் பிரிவு மற்றும் படிப்புச் சான்றுகள், UMIS எண், அதிகாரப்பூர்வ தளத்திற்கான ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கு ஆகியவற்றைத் தயார் செய்யுங்கள். வருமானம் அல்லது முதல் பட்டதாரி விதி இருந்தால் சான்றிதழ் பட்டியலைக் கல்லூரியில் கேளுங்கள்."
    ],
    "hi": [
      "लागू समुदाय और पाठ्यक्रम प्रमाण, UMIS आईडी तथा आधिकारिक पोर्टल के लिए आधार-युक्त बैंक खाता तैयार रखें। आय या प्रथम स्नातक नियम होने पर प्रमाणपत्र सूची संस्थान से पूछें।"
    ]
  },
  "verification": {
    "en": "community, income, first graduate, professional course, institution/quota",
    "ta": "சமூகப் பிரிவு, வருமானம், முதல் பட்டதாரி, தொழில்முறை படிப்பு, நிறுவனம்/ஒதுக்கீடு",
    "hi": "समुदाय, आय, प्रथम स्नातक, व्यावसायिक पाठ्यक्रम, संस्थान/कोटा"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-bc-postmatric",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ],
    "maxAnnualIncome": 250000
  },
  "browseOnly": true,
  "officialUrl": "https://umis.tn.gov.in/",
  "statusSourceUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "documentsSourceUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "aliases": [],
  "name": {
    "en": "BC/MBC/DNC post-matric scholarship",
    "ta": "பிற்படுத்தப்பட்டோர் பள்ளிக்குப் பிந்தைய உதவித்தொகை",
    "hi": "BC/MBC/DNC पोस्ट मैट्रिक छात्रवृत्ति"
  },
  "description": {
    "en": "Post-matric fee assistance for specified other courses and eligible institutions. The department lists an annual parental income ceiling of ₹2.5 lakh and distinguishes non-first-graduate categories.",
    "ta": "குறிப்பிட்ட பள்ளிக்குப் பிந்தைய படிப்புகள் மற்றும் தகுதியான நிறுவனங்களுக்கான கட்டண உதவி. பெற்றோர் ஆண்டு வருமானம் ₹2.5 லட்சம் வரை; முதல் பட்டதாரி அல்லாத பிரிவு விதிகளும் உள்ளன.",
    "hi": "निर्धारित पोस्ट मैट्रिक पाठ्यक्रमों और पात्र संस्थानों के लिए शुल्क सहायता; अभिभावक आय ₹2.5 लाख तक तथा गैर-प्रथम स्नातक वर्ग के नियम."
  },
  "apply": {
    "en": [
      "Confirm the current course and category with the institution scholarship officer. Use your UMIS ID on the official USSP, complete the scholarship details and request institutional verification. Check the current cycle before submitting."
    ],
    "ta": [
      "கல்லூரி உதவித்தொகை அலுவலரிடம் படிப்பு மற்றும் பிரிவை உறுதிசெய்யுங்கள். UMIS எண்ணுடன் அதிகாரப்பூர்வ USSP தளத்தில் விவரங்களை நிரப்பி கல்லூரி சரிபார்ப்பைப் பெறுங்கள். தற்போதைய விண்ணப்ப காலத்தைச் சரிபாருங்கள்."
    ],
    "hi": [
      "संस्थान के छात्रवृत्ति अधिकारी से पाठ्यक्रम और श्रेणी जाँचें। UMIS आईडी से आधिकारिक USSP पर विवरण भरें और संस्थान से सत्यापन कराएँ। वर्तमान आवेदन अवधि जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Prepare applicable community and course/enrolment records, UMIS ID and an Aadhaar-seeded bank account for the official scholarship portal; where income or first-graduate status is a rule, ask the institution for the certificate checklist."
    ],
    "ta": [
      "பொருந்தும் சமூகப் பிரிவு மற்றும் படிப்புச் சான்றுகள், UMIS எண், அதிகாரப்பூர்வ தளத்திற்கான ஆதார் இணைக்கப்பட்ட வங்கிக் கணக்கு ஆகியவற்றைத் தயார் செய்யுங்கள். வருமானம் அல்லது முதல் பட்டதாரி விதி இருந்தால் சான்றிதழ் பட்டியலைக் கல்லூரியில் கேளுங்கள்."
    ],
    "hi": [
      "लागू समुदाय और पाठ्यक्रम प्रमाण, UMIS आईडी तथा आधिकारिक पोर्टल के लिए आधार-युक्त बैंक खाता तैयार रखें। आय या प्रथम स्नातक नियम होने पर प्रमाणपत्र सूची संस्थान से पूछें।"
    ]
  },
  "verification": {
    "en": "community, exact course/category, institution and income",
    "ta": "சமூகப் பிரிவு, படிப்பு/வகை, நிறுவனம், வருமானம்",
    "hi": "समुदाय, पाठ्यक्रम/श्रेणी, संस्थान और आय"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-bc-premier-institution",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ],
    "maxAnnualIncome": 250000
  },
  "browseOnly": true,
  "officialUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "statusSourceUrl": "https://coimbatore.nic.in/educational-scholarship-for-bc-mbc-dnc-students-in-central-educational-institutions-2026-27/",
  "documentsSourceUrl": "https://cdn.s3waas.gov.in/s3a96b65a721e561e1e3de768ac819ffbb/uploads/2021/08/2021083130.pdf#page=3",
  "aliases": [],
  "name": {
    "en": "BC/MBC/DNC scholarship at premier institutions",
    "ta": "மத்திய உயர்கல்வி நிறுவனங்களில் BC/MBC/DNC உதவித்தொகை",
    "hi": "प्रमुख संस्थानों में BC/MBC/DNC छात्रवृत्ति"
  },
  "description": {
    "en": "Tamil Nadu BC/MBC/DNC students in UG or PG at IITs, IIMs, NITs, Central Universities and other central educational institutions inside or outside Tamil Nadu. Annual family income no more than ₹2.5 lakh. Students receiving other central or state educational scholarships are excluded. Eligible tuition and compulsory fees reimbursed up to ₹2 lakh per year; the cap is not a flat cash award to every student. Renewal application deadline 31 Oct 2026 and fresh 30 Nov 2026 have passed as of 29 Dec. Even semester fee receipts for this notice are due 15 Jan 2027. That is not a fresh application reopening; confirm extensions separately.",
    "ta": "தமிழக BC/MBC/DNC மாணவர்கள் IIT,IIM,NIT, மத்தியப் பல்கலைக்கழகம் உள்ளிட்ட மத்திய கல்வி நிறுவனங்களில் UG/PG, தமிழகத்திலும் வெளியிலும். ஆண்டு குடும்ப வருமானம் ₹2.5 லட்சத்துக்குள். வேறு மத்திய/மாநில கல்வி உதவித்தொகை பெறுபவர் விலக்கு. தகுதியான கல்விக் கட்டணம் மற்றும் கட்டாயக் கட்டணங்களுக்கு ஆண்டுக்கு அதிகபட்சம் ₹2 லட்சம். எல்லோருக்கும் முழுத் தொகை நேரடிப் பணம் அல்ல. புதுப்பிப்பு 31 அக்டோபர் 2026, புதிய மனு 30 நவம்பர் 2026 முடிந்தன. இவ்வறிவிப்பின் இரட்டைப் பருவ கட்டண ரசீது 15 ஜனவரி 2027 வரை. புதிய மனு மறுதிறப்பு அல்ல; நீட்டிப்பு தனியாக உறுதி.",
    "hi": "तमिलनाडु BC/MBC/DNC विद्यार्थी IIT, IIM, NIT, केंद्रीय विश्वविद्यालय व अन्य केंद्रीय संस्थानों में UG/PG, राज्य के भीतर या बाहर। वार्षिक परिवार आय अधिकतम ₹2.5 लाख; अन्य केंद्रीय/राज्य छात्रवृत्ति लेने वाले अपात्र। पात्र शिक्षण और अनिवार्य शुल्क पर प्रति वर्ष अधिकतम ₹2 लाख; हर छात्र के लिए पूरी नकद राशि निश्चित नहीं। नवीनीकरण 31 अक्टूबर 2026, नए आवेदन 30 नवंबर 2026 समाप्त। इस सूचना के सम सेमेस्टर शुल्क रसीद 15 जनवरी 2027 तक। नया आवेदन फिर खुला नहीं; विस्तार अलग जाँचें।"
  },
  "apply": {
    "en": [
      "Obtain the current fresh/renewal form from Directorate of BC Welfare, Directorate of MBC/DNC Welfare, district BC welfare office or official BCW site. Ask the local officer whether a late or future intake is allowed; no current new application promised.",
      "Download the prescribed form from the BC Welfare department, complete it through the institution with principal concurrence and submit enclosures to the Commissioner of BC Welfare, Chennai; confirm this cycle.",
      "Renewal application deadline 31 Oct 2026 and fresh 30 Nov 2026 have passed as of 29 Dec. Even semester fee receipts for this notice are due 15 Jan 2027. That is not a fresh application reopening; confirm extensions separately."
    ],
    "ta": [
      "நடப்பு புதிய/புதுப்பிப்பு படிவம் BC நல இயக்ககம், MBC/DNC இயக்ககம், மாவட்ட BC அலுவலகம் அல்லது அரசு BCW தளத்தில் பெறவும். தாமத/அடுத்த வாய்ப்பை உள்ளூர் அலுவலரிடம் கேளுங்கள்; புதிய மனு உறுதி இல்லை.",
      "பிற்படுத்தப்பட்டோர் நலத்துறை படிவத்தைப் பெற்று நிறுவனத் தலைவர் ஒப்புதலுடன் நிரப்பி இணைப்புகளுடன் சென்னை ஆணையரிடம் சமர்ப்பியுங்கள். நடப்பு ஆண்டை உறுதிசெய்யுங்கள்.",
      "புதுப்பிப்பு 31 அக்டோபர் 2026, புதிய மனு 30 நவம்பர் 2026 முடிந்தன. இவ்வறிவிப்பின் இரட்டைப் பருவ கட்டண ரசீது 15 ஜனவரி 2027 வரை. புதிய மனு மறுதிறப்பு அல்ல; நீட்டிப்பு தனியாக உறுதி."
    ],
    "hi": [
      "वर्तमान नया/नवीनीकरण फॉर्म BC, MBC/DNC निदेशालय, जिला BC कार्यालय या BCW सरकारी साइट से लें। देर या अगली अवधि स्थानीय अधिकारी से पूछें।",
      "BC कल्याण विभाग का निर्धारित फॉर्म लें, संस्थान प्रमुख की सहमति से भरें और संलग्नक चेन्नई के आयुक्त को भेजें; वर्तमान अवधि जाँचें.",
      "नवीनीकरण 31 अक्टूबर 2026, नए आवेदन 30 नवंबर 2026 समाप्त। इस सूचना के सम सेमेस्टर शुल्क रसीद 15 जनवरी 2027 तक। नया आवेदन फिर खुला नहीं; विस्तार अलग जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Older district Form-I specifies self-attested copies of birth, community, nativity and current-year income certificates; Aadhaar, institution ID, class XII marksheet, bank passbook first page and paid fee receipts. It is labelled 2021–22; request 2026–27 form and confirm the current list before submission.",
      "Older form requires institution confirmation of non-refundable fees; a paid hostel claimant lists monthly costs and attaches receipts with hostel authority certification. Verify whether the current form still requests hostel particulars; never send bank or identity numbers to JanMitra."
    ],
    "ta": [
      "பழைய மாவட்ட Form-I: சுயசான்றிட்ட பிறப்பு, சாதி, பூர்வீகம், நடப்பு ஆண்டிற்கான வருமானச் சான்று; ஆதார், கல்வி நிறுவன அடையாள அட்டை, 12ஆம் வகுப்பு மதிப்பெண், வங்கி முதல் பக்கம், கட்டண ரசீதுகள். 2021–22 படிவம்; 2026–27 படிவமும் நடப்பு பட்டியலும் உறுதி.",
      "பழைய படிவத்தில் திருப்பித் தரப்படாத கட்டணங்களுக்கு கல்வி நிறுவனம் உறுதி; கட்டண விடுதி பயனாளி மாதச் செலவு, ரசீது மற்றும் விடுதி அதிகாரி உறுதி. நடப்பு படிவத்தில் விடுதி விவரம் வேண்டுமா உறுதி; JanMitraவில் ஆதார்/வங்கி எண் தர வேண்டாம்."
    ],
    "hi": [
      "पुराने जिला Form-I में स्वप्रमाणित जन्म, समुदाय, मूल निवास, उस वर्ष का आय प्रमाण; आधार, संस्था ID, बारहवीं अंकपत्र, पासबुक प्रथम पृष्ठ, शुल्क रसीदें। फॉर्म 2021–22 का है; 2026–27 का फॉर्म व सूची लें।",
      "पुराने फॉर्म में गैर-वापसी शुल्क पर संस्था का सत्यापन; सशुल्क छात्रावास का मासिक खर्च, रसीदें और प्राधिकरण प्रमाण। वर्तमान फॉर्म में छात्रावास विवरण जाँचें; JanMitra को बैंक/पहचान नंबर न दें।"
    ]
  },
  "verification": {
    "en": "native residence, community, eligible institution/course and income",
    "ta": "பூர்வீகம், சமூகப் பிரிவு, நிறுவனம்/படிப்பு, வருமானம்",
    "hi": "मूल निवास, समुदाय, संस्थान/पाठ्यक्रम और आय"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-aicte-tfw",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://www.tneaonline.org/",
  "statusSourceUrl": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1778630400023",
  "documentsSourceUrl": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1778630400023",
  "aliases": ["aicte tfw", "tuition fee waiver", "aicte tuition fee waiver"],
  "name": {
    "en": "AICTE Tuition Fee Waiver (TNEA)",
    "ta": "AICTE கல்விக் கட்டண விலக்கு (TNEA)",
    "hi": "AICTE शिक्षण शुल्क माफी (TNEA)"
  },
  "description": {
    "en": "Eligible engineering seats in self-financing colleges or self-supporting courses at aided colleges; parental income below ₹8 lakh. Tuition only is waived, not other fees. Seats are limited.",
    "ta": "சுயநிதி அல்லது உதவிபெறும் கல்லூரியின் சுயநிதி பொறியியல் படிப்புகள்; பெற்றோர் வருமானம் ₹8 லட்சத்திற்குக் கீழ். கல்விக் கட்டணம் மட்டும் விலக்கு; இருக்கைகள் வரையறுக்கப்பட்டவை.",
    "hi": "स्ववित्तपोषित कॉलेज या सहायता प्राप्त कॉलेज के स्वसमर्थित इंजीनियरिंग पाठ्यक्रम; अभिभावक आय ₹8 लाख से कम। केवल शिक्षण शुल्क माफ, सीटें सीमित."
  },
  "apply": {
    "en": [
      "Follow the admission-year TNEA brochure, choose a TFW seat during counselling and submit the required income certificate. Confirm availability with TNEA and the institution; no course/institution change under this route."
    ],
    "ta": [
      "சேர்க்கை ஆண்டின் TNEA கையேட்டை பார்த்து கலந்தாய்வில் TFW இருக்கையைத் தேர்வு செய்து வருமானச் சான்றை சமர்ப்பியுங்கள். TNEA மற்றும் கல்லூரியில் இருக்கையை உறுதிசெய்யுங்கள்."
    ],
    "hi": [
      "प्रवेश वर्ष की TNEA पुस्तिका पढ़ें, काउंसलिंग में TFW सीट चुनें और आय प्रमाणपत्र दें। सीट की उपलब्धता जाँचें; इस मार्ग में पाठ्यक्रम/संस्थान परिवर्तन नहीं."
    ]
  },
  "documents": {
    "en": [
      "Income certificate and the admission-year TNEA documents; verify the current upload checklist."
    ],
    "ta": [
      "வருமானச் சான்று மற்றும் சேர்க்கை ஆண்டின் TNEA ஆவணங்கள்; பதிவேற்றப் பட்டியலை உறுதிசெய்யுங்கள்."
    ],
    "hi": [
      "आय प्रमाणपत्र और प्रवेश वर्ष के TNEA दस्तावेज़; वर्तमान अपलोड सूची जाँचें."
    ]
  },
  "verification": {
    "en": "eligible counselling seat, parental income certificate, institution and intake year",
    "ta": "கலந்தாய்வு இருக்கை, பெற்றோர் வருமானச் சான்று, நிறுவனம், சேர்க்கை ஆண்டு",
    "hi": "पात्र काउंसलिंग सीट, अभिभावक आय प्रमाण, संस्थान और प्रवेश वर्ष"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-govt-school-75-fee-waiver",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://www.tneaonline.org/",
  "statusSourceUrl": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1778630400023",
  "documentsSourceUrl": "https://static.tneaonline.org/docs/2_Information_Brochure_2026.pdf?t=1778630400023",
  "aliases": [],
  "name": {
    "en": "7.5% government-school reservation fee support",
    "ta": "அரசுப் பள்ளி 7.5% இடஒதுக்கீடு கட்டண உதவி",
    "hi": "सरकारी स्कूल 7.5% आरक्षण शुल्क सहायता"
  },
  "description": {
    "en": "Students admitted through the 7.5% government-school reservation may receive tuition, hostel and development fee support under the applicable counselling rules.",
    "ta": "அரசுப் பள்ளி 7.5% இடஒதுக்கீட்டில் சேர்ந்த மாணவர்களுக்கு கலந்தாய்வு விதிகளின்படி கல்வி, விடுதி, மேம்பாட்டுக் கட்டண உதவி.",
    "hi": "सरकारी स्कूल 7.5% आरक्षण से प्रवेश लेने वाले छात्रों को नियमों के अनुसार शिक्षण, हॉस्टल और विकास शुल्क सहायता."
  },
  "apply": {
    "en": [
      "Select the 7.5% government-school reservation in TNEA registration. Upload school history, complete verification and counselling, then report to the allotted college."
    ],
    "ta": [
      "TNEA பதிவில் அரசுப் பள்ளி 7.5% இடஒதுக்கீட்டைத் தேர்வு செய்து பள்ளிப் படிப்புப் பதிவேற்றி சரிபார்ப்பு/கலந்தாய்வை முடித்து ஒதுக்கிய கல்லூரியில் சேருங்கள்."
    ],
    "hi": [
      "TNEA पंजीकरण में सरकारी स्कूल 7.5% आरक्षण चुनें, स्कूल इतिहास अपलोड करें, सत्यापन/काउंसलिंग पूरी कर आवंटित कॉलेज जाएँ."
    ]
  },
  "documents": {
    "en": [
      "Proof of classes 6–12 in eligible government schools and current admission-year TNEA forms; confirm with the help desk."
    ],
    "ta": [
      "6–12 வகுப்பு தகுதியான அரசுப் பள்ளிப் படிப்புச் சான்று மற்றும் நடப்பு TNEA படிவங்கள்; உதவி மையத்தில் சரிபார்க்கவும்."
    ],
    "hi": [
      "कक्षा 6–12 के पात्र सरकारी स्कूल का प्रमाण और वर्तमान TNEA फॉर्म; हेल्प डेस्क से जाँचें."
    ]
  },
  "verification": {
    "en": "government-school history and reserved admission seat",
    "ta": "அரசுப் பள்ளிப் படிப்பு வரலாறு, இடஒதுக்கீட்டு சேர்க்கை",
    "hi": "सरकारी स्कूल इतिहास और आरक्षित प्रवेश सीट"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-adw-higher-special",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ],
    "maxAnnualIncome": 250000
  },
  "browseOnly": true,
  "officialUrl": "https://tnadw.tn.gov.in/scholarships/higher-education-special",
  "statusSourceUrl": "https://tnadw.tn.gov.in/scholarships/higher-education-special",
  "documentsSourceUrl": "https://tnadw.tn.gov.in/scholarships/higher-education-special",
  "aliases": [],
  "name": {
    "en": "ADW Higher Education Special Scholarship",
    "ta": "ஆதிதிராவிடர் நல உயர்கல்வி சிறப்பு உதவித்தொகை",
    "hi": "ADW उच्च शिक्षा विशेष छात्रवृत्ति"
  },
  "description": {
    "en": "Eligible AD/ST/Christian AD higher-education students in paid institutional hostels at government/aided institutions; parental income up to ₹2.5 lakh. Degree/polytechnic ₹7,500 and PG/professional ₹8,000 annually.",
    "ta": "அரசு/உதவிபெறும் நிறுவன கட்டண விடுதியில் தங்கும் தகுதியான AD/ST/கிறிஸ்தவ AD மாணவர்கள்; வருமானம் ₹2.5 லட்சம் வரை. பட்டம்/பாலிடெக்னிக் ₹7,500; PG/தொழில்முறை ₹8,000 ஆண்டுக்கு.",
    "hi": "सरकारी/सहायता प्राप्त संस्थान के सशुल्क छात्रावास में पात्र AD/ST/ईसाई AD छात्र; आय ₹2.5 लाख तक। डिग्री/पॉलिटेक्निक ₹7,500 और PG/व्यावसायिक ₹8,000 सालाना."
  },
  "apply": {
    "en": [
      "Confirm eligible paid hostel and course with college principal.",
      "Follow the official page to the post-matric portal; confirm the current intake and submit the scholarship details there."
    ],
    "ta": [
      "கட்டண விடுதி/படிப்பை முதல்வரிடம் உறுதி.",
      "துறைப் பக்கத்தின் போஸ்ட் மெட்ரிக் தளத்தில் நடப்பு காலம் உறுதி செய்து சமர்ப்பிக்கவும்."
    ],
    "hi": [
      "प्रधानाचार्य से सशुल्क छात्रावास व पाठ्यक्रम जाँचें।",
      "आधिकारिक पृष्ठ से पोस्टमैट्रिक पोर्टल खोलें; वर्तमान अवधि जाँचकर विवरण जमा करें।"
    ]
  },
  "documents": {
    "en": [
      "Community certificate",
      "Paid institutional hostel residence proof",
      "College bonafide certificate",
      "Parent/guardian income certificate",
      "Bank account details for official portal"
    ],
    "ta": [
      "சமூகச் சான்று",
      "கட்டண விடுதி வசிப்பு ஆதாரம்",
      "கல்லூரி பயிலும் சான்று",
      "பெற்றோர்/பாதுகாவலர் வருமானச் சான்று",
      "அரசு தளத்திற்கான வங்கிக் கணக்கு விவரம்"
    ],
    "hi": [
      "समुदाय प्रमाण",
      "सशुल्क छात्रावास निवास प्रमाण",
      "कॉलेज बोनाफाइड",
      "अभिभावक आय प्रमाण",
      "सरकारी पोर्टल हेतु बैंक विवरण"
    ]
  },
  "verification": {
    "en": "community, eligible hostel/institution and income",
    "ta": "சமூகப் பிரிவு, விடுதி/நிறுவனம், வருமானம்",
    "hi": "समुदाय, छात्रावास/संस्थान और आय"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-adw-law-internship",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://tnadw.tn.gov.in/scholarships/law-internship",
  "statusSourceUrl": "https://tnadw.tn.gov.in/scholarships/law-internship",
  "documentsSourceUrl": "https://tnadw.tn.gov.in/scholarships/law-internship",
  "aliases": [],
  "name": {
    "en": "ADW Law Internship Stipend",
    "ta": "ஆதிதிராவிடர் நல சட்டப் பயிற்சி உதவித்தொகை",
    "hi": "ADW विधि इंटर्नशिप वजीफा"
  },
  "description": {
    "en": "₹10,000 for eligible AD/ST/Christian AD final-year government law students. Current policy separately supports 30 selected recent law graduates for High Court internship; confirm selection notice.",
    "ta": "AD/ST/கிறிஸ்தவ AD அரசு சட்ட இறுதியாண்டுக்கு ₹10,000. நடப்பு கொள்கையில் தனியாக தேர்வான 30 சமீப பட்டதாரிகளுக்கு உயர் நீதிமன்ற பயிற்சி; அறிவிப்பு உறுதி.",
    "hi": "AD/ST/ईसाई AD सरकारी विधि अंतिम वर्ष ₹10,000। वर्तमान नीति में अलग 30 चयनित हाल के स्नातक हाईकोर्ट इंटर्नशिप; चयन सूचना जाँचें।"
  },
  "apply": {
    "en": [
      "Check the current internship selection notice with your government law college principal.",
      "Use the post-matric portal linked by ADW; submit the required internship evidence through the official route."
    ],
    "ta": [
      "அரசு சட்டக் கல்லூரி முதல்வரிடம் நடப்பு பயிற்சி தேர்வு அறிவிப்பை உறுதி.",
      "ADW இணைத்த போஸ்ட் மெட்ரிக் தளத்தில் பயிற்சி ஆதாரத்தை சமர்ப்பிக்கவும்."
    ],
    "hi": [
      "सरकारी विधि कॉलेज प्रधानाचार्य से वर्तमान इंटर्नशिप चयन सूचना जाँचें।",
      "ADW से जुड़े पोस्टमैट्रिक पोर्टल पर इंटर्नशिप प्रमाण जमा करें।"
    ]
  },
  "documents": {
    "en": [
      "Community certificate",
      "Government law college bonafide",
      "Internship joining proof",
      "Bank details; for separate graduate route confirm degree completion and selection proof with principal"
    ],
    "ta": [
      "சமூகச் சான்று",
      "அரசு சட்டக் கல்லூரி பயிலும் சான்று",
      "பயிற்சியில் சேர்ந்த ஆதாரம்",
      "வங்கி விவரம்; தனி பட்டதாரி பயிற்சிக்கு படிப்பு முடித்த/தேர்வு ஆதாரம் முதல்வரிடம் உறுதி"
    ],
    "hi": [
      "समुदाय प्रमाण",
      "सरकारी विधि कॉलेज बोनाफाइड",
      "इंटर्नशिप जॉइनिंग प्रमाण",
      "बैंक विवरण; अलग स्नातक मार्ग हेतु पूर्णता/चयन प्रमाण प्रधानाचार्य से जाँचें"
    ]
  },
  "verification": {
    "en": "community, final-year government law course or recent degree and judge internship selection",
    "ta": "சமூகம், அரசு சட்ட இறுதியாண்டு அல்லது சமீப பட்டம், நீதிபதி பயிற்சி தேர்வு",
    "hi": "समुदाय, सरकारी विधि अंतिम वर्ष या हाल की डिग्री व न्यायाधीश इंटर्नशिप चयन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-adw-skill-voucher",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://tnadw.tn.gov.in/scholarships/skill-voucher",
  "statusSourceUrl": "https://tnadw.tn.gov.in/scholarships/skill-voucher",
  "documentsSourceUrl": "https://tnadw.tn.gov.in/scholarships/skill-voucher",
  "aliases": [],
  "name": {
    "en": "ADW Skill Training Vouchers",
    "ta": "ஆதிதிராவிடர் நல திறன் பயிற்சி வவுச்சர்",
    "hi": "ADW कौशल प्रशिक्षण वाउचर"
  },
  "description": {
    "en": "Eligible AD/ST/Christian AD prior post-matric beneficiaries who passed UG/PG/technical studies with at least 60%; voucher amounts ₹12,000, ₹15,000 or ₹25,000 according to category. No income ceiling listed by the Directorate.",
    "ta": "UG/PG/தொழில்நுட்பப் படிப்பில் குறைந்தது 60% பெற்று தேர்ச்சி பெற்ற AD/ST/கிறிஸ்தவ AD முந்தைய போஸ்ட் மெட்ரிக் பயனாளிகள்; வகைக்கு ஏற்ப ₹12,000/₹15,000/₹25,000 பயிற்சி வவுச்சர்.",
    "hi": "AD/ST/ईसाई AD पूर्व पोस्ट मैट्रिक लाभार्थी जिन्होंने UG/PG/तकनीकी शिक्षा कम से कम 60% से उत्तीर्ण की; श्रेणी के अनुसार ₹12/15/25 हजार वाउचर."
  },
  "apply": {
    "en": [
      "Ask principal or registrar to confirm your final marks, post-matric receipt and voucher category.",
      "Use ADW’s linked post-matric portal during the confirmed intake."
    ],
    "ta": [
      "இறுதி மதிப்பெண், போஸ்ட் மெட்ரிக் ஆதாரம், வவுச்சர் வகையை முதல்வர்/பதிவாளரிடம் உறுதி.",
      "உறுதியான காலத்தில் ADW இணைத்த போஸ்ட் மெட்ரிக் தளம் பயன்படுத்தவும்."
    ],
    "hi": [
      "प्रधानाचार्य/रजिस्ट्रार से अंक, पोस्टमैट्रिक लाभ और वाउचर श्रेणी जाँचें।",
      "पुष्ट अवधि में ADW से जुड़े पोस्टमैट्रिक पोर्टल का उपयोग करें।"
    ]
  },
  "documents": {
    "en": [
      "Community certificate",
      "Final year mark sheet or degree certificate",
      "Post-matric scholarship beneficiary proof",
      "Bank account details"
    ],
    "ta": [
      "சமூகச் சான்று",
      "இறுதி மதிப்பெண்/பட்டச் சான்று",
      "போஸ்ட் மெட்ரிக் பயனாளர் ஆதாரம்",
      "வங்கி விவரம்"
    ],
    "hi": [
      "समुदाय प्रमाण",
      "अंतिम अंकपत्र या डिग्री",
      "पोस्टमैट्रिक लाभार्थी प्रमाण",
      "बैंक विवरण"
    ]
  },
  "verification": {
    "en": "community, completed course, marks and prior scholarship",
    "ta": "சமூகம், முடித்த படிப்பு, மதிப்பெண்கள், முந்தைய உதவித்தொகை",
    "hi": "समुदाय, पूर्ण पाठ्यक्रम, अंक और पूर्व छात्रवृत्ति"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-adw-phd",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ],
    "maxAnnualIncome": 800000
  },
  "browseOnly": true,
  "officialUrl": "https://tnadw.tn.gov.in/scholarships/phd",
  "statusSourceUrl": "https://tnadw.tn.gov.in/scholarships/phd",
  "documentsSourceUrl": "https://tnadw.tn.gov.in/scholarships/phd",
  "aliases": [],
  "name": {
    "en": "ADW Full-time PhD Incentive",
    "ta": "ஆதிதிராவிடர் நல முழுநேர முனைவர் உதவித்தொகை",
    "hi": "ADW पूर्णकालिक पीएचडी प्रोत्साहन"
  },
  "description": {
    "en": "Full-time PhD in a recognized Tamil Nadu university for eligible AD/ST/Christian AD scholars, parental income up to ₹8 lakh; ₹1 lakh per year for 2,000 beneficiaries.",
    "ta": "அங்கீகரிக்கப்பட்ட தமிழக பல்கலைக்கழக முழுநேர முனைவர் படிப்பில் தகுதியான AD/ST/கிறிஸ்தவ AD ஆய்வாளர்கள்; வருமானம் ₹8 லட்சம் வரை, 2,000 பயனாளிகளுக்கு ஆண்டுக்கு ₹1 லட்சம்.",
    "hi": "मान्यता प्राप्त तमिलनाडु विश्वविद्यालय में पूर्णकालिक पीएचडी करने वाले पात्र AD/ST/ईसाई AD शोधार्थी; आय ₹8 लाख तक, 2,000 लाभार्थियों को ₹1 लाख प्रति वर्ष."
  },
  "apply": {
    "en": [
      "Confirm current PhD scheme notice, eligible research discipline and university/guide verification.",
      "Open the PhD portal linked from the ADW page and apply during the announced cycle."
    ],
    "ta": [
      "நடப்பு முனைவர் அறிவிப்பு, ஆய்வுப் பிரிவு, பல்கலை/வழிகாட்டி சரிபார்ப்பு உறுதி.",
      "ADW பக்க முனைவர் தளத்தில் அறிவிக்கப்பட்ட காலத்தில் விண்ணப்பிக்கவும்."
    ],
    "hi": [
      "वर्तमान पीएचडी सूचना, शोध विषय और विश्वविद्यालय/गाइड सत्यापन जाँचें।",
      "ADW पृष्ठ से जुड़े पीएचडी पोर्टल पर घोषित अवधि में आवेदन करें।"
    ]
  },
  "documents": {
    "en": [
      "Full-time PhD registration certificate",
      "Community certificate",
      "Research guide recommendation letter",
      "Parent/guardian income certificate",
      "Bank details and Aadhaar for official application only"
    ],
    "ta": [
      "முழுநேர முனைவர் பதிவுச் சான்று",
      "சமூகச் சான்று",
      "ஆய்வு வழிகாட்டி பரிந்துரை",
      "பெற்றோர்/பாதுகாவலர் வருமானச் சான்று",
      "அரசு விண்ணப்பத்திற்கு மட்டும் வங்கி விவரம்/ஆதார்"
    ],
    "hi": [
      "पूर्णकालिक पीएचडी पंजीकरण",
      "समुदाय प्रमाण",
      "शोध गाइड अनुशंसा",
      "अभिभावक आय प्रमाण",
      "केवल सरकारी आवेदन हेतु बैंक विवरण व आधार"
    ]
  },
  "verification": {
    "en": "community, recognized full-time PhD, income and award selection",
    "ta": "சமூகம், அங்கீகரிக்கப்பட்ட முழுநேர முனைவர் படிப்பு, வருமானம், தேர்வு",
    "hi": "समुदाय, मान्यता प्राप्त पूर्णकालिक पीएचडी, आय और चयन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-cmchis",
  "state": "tamil_nadu",
  "category": "health",
  "criteria": {
    "maxAnnualIncome": 120000,
    "incomeStrict": true
  },
  "browseOnly": false,
  "officialUrl": "https://www.cmchistn.com/eligibility",
  "statusSourceUrl": "https://www.cmchistn.com/salient-features",
  "documentsSourceUrl": "https://www.cmchistn.com/eligibility",
  "aliases": [],
  "name": {
    "en": "Chief Minister’s Comprehensive Health Insurance Scheme",
    "ta": "முதலமைச்சரின் விரிவான மருத்துவக் காப்பீட்டுத் திட்டம்",
    "hi": "मुख्यमंत्री व्यापक स्वास्थ्य बीमा योजना"
  },
  "description": {
    "en": "Eligible Tamil Nadu families with annual family income below ₹1.2 lakh can receive approved treatment at empanelled hospitals, up to ₹5 lakh per family per year. Special categories have separate rules.",
    "ta": "ஆண்டு குடும்ப வருமானம் ₹1.2 லட்சத்திற்குக் கீழுள்ள தகுதியான தமிழகக் குடும்பங்கள் அங்கீகரிக்கப்பட்ட மருத்துவமனைகளில் ஆண்டுக்கு குடும்பத்திற்கு ₹5 லட்சம் வரை அங்கீகரிக்கப்பட்ட சிகிச்சை பெறலாம். சிறப்புப் பிரிவுகளுக்கு தனி விதிகள்.",
    "hi": "₹1.2 लाख से कम वार्षिक पारिवारिक आय वाले पात्र तमिलनाडु परिवारों को सूचीबद्ध अस्पतालों में प्रति परिवार ₹5 लाख/वर्ष तक अनुमोदित उपचार। विशेष वर्गों के अलग नियम."
  },
  "apply": {
    "en": [
      "Obtain income proof from the VAO, check the family ration card details, and visit the district Collectorate CMCHIS card centre for eligibility/enrolment. Use the official hospital list to check coverage."
    ],
    "ta": [
      "VAO மூலம் வருமானச் சான்று பெற்று குடும்ப அட்டை விவரங்களைச் சரிபார்த்து மாவட்ட ஆட்சியர் அலுவலக CMCHIS அட்டை மையத்தில் பதிவு/தகுதி கேளுங்கள். அதிகாரப்பூர்வ மருத்துவமனை பட்டியலைப் பாருங்கள்."
    ],
    "hi": [
      "VAO से आय प्रमाण लें, परिवार राशन कार्ड विवरण जाँचें और जिला कलेक्ट्रेट के CMCHIS कार्ड केंद्र पर पात्रता/नामांकन कराएँ। आधिकारिक अस्पताल सूची में कवरेज देखें."
    ]
  },
  "documents": {
    "en": [
      "Income certificate, family ration card listing family members and Aadhaar as prescribed on the official portal; never enter identity numbers here."
    ],
    "ta": [
      "வருமானச் சான்று, அனைத்து குடும்ப உறுப்பினர்களும் உள்ள குடும்ப அட்டை, அதிகாரப்பூர்வ தளத்தின்படி ஆதார்; இங்கு அடையாள எண்ணை உள்ளிட வேண்டாம்."
    ],
    "hi": [
      "आय प्रमाणपत्र, परिवार सदस्यों वाला राशन कार्ड और आधिकारिक पोर्टल के अनुसार आधार; यहाँ पहचान संख्या न डालें."
    ]
  },
  "verification": {
    "en": "family ration card, official income proof, enrolment and special-category exemptions",
    "ta": "குடும்ப அட்டை, வருமானச் சான்று, பதிவு, சிறப்புப் பிரிவு விதிகள்",
    "hi": "परिवार राशन कार्ड, आय प्रमाण, नामांकन और विशेष श्रेणी छूट"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-tholkudi-fellowship",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ],
    "maxAnnualIncome": 800000
  },
  "browseOnly": true,
  "officialUrl": "https://tntribalwelfare.tn.gov.in/Pages/TholkudiFellowship.php",
  "statusSourceUrl": "https://tntribalwelfare.tn.gov.in/Pages/TholkudiFellowship.php",
  "documentsSourceUrl": "https://tntribalwelfare.tn.gov.in/Pages/TholkudiFellowship.php",
  "aliases": [],
  "name": {
    "en": "Tholkudi Research Fellowship",
    "ta": "தொல்குடி ஆராய்ச்சி உதவித்தொகை",
    "hi": "थोलकुडी शोध फेलोशिप"
  },
  "description": {
    "en": "UG, PG, PhD and postdoctoral researchers studying tribal-related subjects. Annual family income of parent, guardian or student must not exceed ₹8 lakh. Not a general scholarship based solely on tribal identity. UG and PG fellowship ₹10,000 per month for six months. Doctoral and postdoctoral scholars ₹25,000 monthly for three years. Do not conflate duration or tiers.",
    "ta": "பழங்குடியினர் சார்ந்த பாடங்களில் UG, PG, PhD, பிந்தைய முனைவர் ஆய்வாளர்கள்; பெற்றோர்/பாதுகாவலர்/மாணவர் குடும்ப ஆண்டு வருமானம் ₹8 லட்சத்துக்குள். பழங்குடி அடையாளம் மட்டும் அடிப்படை அல்ல. UG/PG மாதம் ₹10,000 ஆறு மாதம்; முனைவர் மற்றும் பிந்தைய முனைவர் ஆய்வாளர்களுக்கு மாதம் ₹25,000 மூன்று ஆண்டுகள். கால/தொகுப்பு வேறு.",
    "hi": "जनजातीय विषयों में UG, PG, PhD और पोस्टडॉक शोधकर्ता; माता-पिता/अभिभावक/विद्यार्थी की वार्षिक परिवार आय अधिकतम ₹8 लाख। केवल जनजातीय पहचान पर सामान्य छात्रवृत्ति नहीं। UG/PG ₹10,000 प्रति माह छह महीने; डॉक्टोरल और पोस्टडॉक ₹25,000 प्रति माह तीन साल। अवधि और स्तर अलग।"
  },
  "apply": {
    "en": [
      "Contact Director of Tribal Welfare, Chennai 600005 or concerned District Adi Dravidar and Tribal Welfare Officer for current call, form and guideline. No verified current application deadline on this page.",
      "Check the currently announced fellowship intake with the Tribal Welfare Directorate or district ADTW office, confirm the eligible research topic and ask for the official form and submission procedure."
    ],
    "ta": [
      "சென்னை 600005 பழங்குடியினர் நல இயக்குநர் அல்லது மாவட்ட ஆதிதிராவிடர்/பழங்குடி நல அலுவலரிடம் நடப்பு அழைப்பு, படிவம், வழிகாட்டுதல் கேளுங்கள். இப்பக்கத்தில் உறுதியான விண்ணப்ப முடிவு தேதி இல்லை.",
      "பழங்குடியினர் நல இயக்குநரகம் அல்லது மாவட்ட அலுவலரிடம் நடப்பு விண்ணப்ப காலம், தகுதியான ஆய்வுத் தலைப்பு மற்றும் படிவம்/சமர்ப்பிக்கும் முறையை உறுதிசெய்யுங்கள்."
    ],
    "hi": [
      "जनजातीय कल्याण निदेशक, चेन्नई 600005 या संबंधित जिला आदि द्रविड़ एवं जनजातीय अधिकारी से वर्तमान कॉल, फॉर्म, निर्देश पूछें। पृष्ठ पर वर्तमान अंतिम तारीख नहीं।",
      "जनजातीय कल्याण निदेशालय या जिला अधिकारी से वर्तमान आवेदन अवधि, पात्र शोध विषय, आधिकारिक फॉर्म और जमा करने की प्रक्रिया जाँचें."
    ]
  },
  "documents": {
    "en": [
      "The department page says documents are to be prescribed in applicable government guidelines, not a complete published checklist. Ask for current course/research and income evidence requirements; do not guess mandatory documents."
    ],
    "ta": [
      "பொருந்தும் அரசு வழிகாட்டுதலின்படி ஆவணங்கள் எனத் துறை குறிப்பிடுகிறது; முழுப் பட்டியல் இல்லை. நடப்பு பாடம்/ஆய்வு மற்றும் வருமான ஆதாரத் தேவையை கேட்கவும்; கட்டாய ஆவணத்தை ஊகிக்க வேண்டாம்."
    ],
    "hi": [
      "विभाग लागू सरकारी दिशानिर्देशों के अनुसार दस्तावेज़ बताता है; पूर्ण सूची नहीं। पाठ्यक्रम/शोध व आय प्रमाण की वर्तमान आवश्यकताएँ पूछें, अनुमान न लगाएँ।"
    ]
  },
  "verification": {
    "en": "research topic, course, income and open intake",
    "ta": "ஆய்வுத் தலைப்பு, படிப்பு, வருமானம், விண்ணப்ப காலம்",
    "hi": "शोध विषय, पाठ्यक्रम, आय और आवेदन अवधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-twees",
  "state": "tamil_nadu",
  "category": "business",
  "criteria": {
    "minAge": 18,
    "maxAge": 55
  },
  "browseOnly": true,
  "officialUrl": "https://msmeonline.tn.gov.in/twees/",
  "statusSourceUrl": "https://msmeonline.tn.gov.in/twees/pdf/twees_faqs.pdf",
  "documentsSourceUrl": "https://msmeonline.tn.gov.in/twees/pdf/twees_faqs.pdf#page=2",
  "documentEvidence": "published",
  "aliases": [],
  "name": {
    "en": "Tamil Nadu Women Entrepreneurs Empowerment Scheme (TWEES)",
    "ta": "தமிழ்நாடு மகளிர் தொழில்முனைவோர் மேம்பாட்டுத் திட்டம் (TWEES)",
    "hi": "तमिलनाडु महिला उद्यमी सशक्तिकरण योजना (TWEES)"
  },
  "description": {
    "en": "Women and transgender women aged 18–55 domiciled in Tamil Nadu starting a qualifying new enterprise. Project cost up to ₹10 lakh; 5% own contribution, bank finance with 25% subsidy, subject to scheme rules. No income ceiling or minimum education in the FAQ.",
    "ta": "தமிழகத்தைச் சேர்ந்த 18–55 வயது பெண்கள் மற்றும் திருநங்கை பெண்கள் தகுதியான புதிய தொழில் தொடங்கும் திட்டம். திட்டச் செலவு ₹10 லட்சம் வரை; 5% சொந்த பங்கு, வங்கி நிதியில் 25% மானியம். FAQ படி வருமான/கல்வி குறைந்தபட்ச வரம்பில்லை.",
    "hi": "तमिलनाडु की 18–55 वर्ष की महिला तथा ट्रांसजेंडर महिला का पात्र नया उद्यम। परियोजना लागत ₹10 लाख तक; 5% स्वयं योगदान, बैंक वित्त में 25% सब्सिडी। FAQ में आय/न्यूनतम शिक्षा सीमा नहीं."
  },
  "apply": {
    "en": [
      "Register at the official TWEES portal and prepare your new enterprise project report. District Industries Centre interview → bank appraisal → mandatory EDP training → bank disbursement → subsidy, subject to approval. Confirm negative-list and previous subsidy rules before choosing activity."
    ],
    "ta": [
      "அதிகாரப்பூர்வ TWEES தளத்தில் பதிவு செய்து புதிய தொழில் திட்ட அறிக்கை தயாரிக்கவும். மாவட்ட தொழில் மைய நேர்காணல், வங்கி மதிப்பீடு, கட்டாய தொழில்முனைவோர் பயிற்சி, வங்கி நிதி, மானியம் என்ற வரிசை; தடைப்பட்ட தொழில் மற்றும் முன் மானிய விதியை சரிபார்க்கவும்."
    ],
    "hi": [
      "आधिकारिक TWEES पोर्टल पर पंजीकरण और परियोजना रिपोर्ट दें। जिला उद्योग केंद्र साक्षात्कार, बैंक समीक्षा, अनिवार्य EDP प्रशिक्षण, बैंक वितरण और सब्सिडी क्रम है; गतिविधि की निषिद्ध सूची और पूर्व सब्सिडी नियम जाँचें."
    ]
  },
  "documents": {
    "en": [
      "Aadhaar card (submit only on the official portal).",
      "Ration card.",
      "New enterprise project report.",
      "Community certificate (listed in official FAQ).",
      "Vendor quotation containing the vendor GST number.",
      "Colour passport-size photograph.",
      "Bank passbook.",
      "Affidavit.",
      "Education certificate (TC/SSLC/HSC/Diploma/Degree) — optional.",
      "Applicable disability, transgender, widow, destitute widow or BPL certificate — only special-category applicants."
    ],
    "ta": [
      "ஆதார் அட்டை (அரசு தளத்தில் மட்டும் அளிக்கவும்).",
      "குடும்ப அட்டை.",
      "புதிய தொழில் திட்ட அறிக்கை.",
      "சமூகச் சான்றிதழ் (அரசு FAQ பட்டியல்).",
      "விற்பனையாளரின் GST எண் கொண்ட விலைப்புள்ளி.",
      "வண்ண பாஸ்போர்ட் அளவு புகைப்படம்.",
      "வங்கிக் கணக்குப் புத்தகம்.",
      "உறுதிமொழிப் பத்திரம்.",
      "கல்விச் சான்று (TC/SSLC/HSC/Diploma/Degree) — விருப்பம்.",
      "பொருந்தும் மாற்றுத்திறனாளர், திருநங்கை, விதவை, ஆதரவற்ற விதவை அல்லது BPL சான்று — சிறப்புப் பிரிவினருக்கு மட்டும்."
    ],
    "hi": [
      "आधार कार्ड (केवल सरकारी पोर्टल पर दें)।",
      "राशन कार्ड।",
      "नए उद्यम की परियोजना रिपोर्ट।",
      "समुदाय प्रमाणपत्र (सरकारी FAQ में सूचीबद्ध)।",
      "विक्रेता का GST नंबर वाला कोटेशन।",
      "रंगीन पासपोर्ट आकार का फोटो।",
      "बैंक पासबुक।",
      "शपथपत्र।",
      "शैक्षणिक प्रमाणपत्र (TC/SSLC/HSC/Diploma/Degree) — वैकल्पिक।",
      "लागू दिव्यांग, ट्रांसजेंडर, विधवा, निराश्रित विधवा या BPL प्रमाणपत्र — केवल विशेष श्रेणी।"
    ]
  },
  "verification": {
    "en": "domicile, gender identity, new enterprise activities and subsidy exclusions",
    "ta": "பூர்வீகம், பாலின அடையாளம், புதிய தொழில், மானிய விலக்கு விதிகள்",
    "hi": "निवास, लिंग पहचान, नया उद्यम और सब्सिडी अपवर्जन"
  },
  "verifiedOn": "2026-12-28"
},
{
  "id": "tn-girl-child-protection",
  "state": "tamil_nadu",
  "category": "women",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://tnsocialwelfare.tn.gov.in/website-345/en/specilisationschild-welfare/chief-ministers-girl-child-protection-scheme",
  "statusSourceUrl": "https://tnsocialwelfare.tn.gov.in/sites/default/files/2025-05/SW_CITIZENS_CHARTER_2025_26_TAMIL.pdf#page=39",
  "documentsSourceUrl": "https://tnsocialwelfare.tn.gov.in/sites/default/files/2025-05/SW_CITIZENS_CHARTER_2025_26_TAMIL.pdf#page=39",
  "aliases": [],
  "name": {
    "en": "Chief Minister’s Girl Child Protection Scheme",
    "ta": "முதலமைச்சரின் பெண் குழந்தை பாதுகாப்புத் திட்டம்",
    "hi": "मुख्यमंत्री बालिका संरक्षण योजना"
  },
  "description": {
    "en": "Annual family income at most ₹1,20,000; family has only one or two girl children and no male child, including no later adoption of a boy. Confirm the applicable scheme; do not infer family structure. Scheme I (only one girl child): ₹50,000 deposited in her name; Scheme II (only two girls): ₹25,000 each. Tamil Nadu Power Finance and Infrastructure Development Corporation deposit receipts issued to parents; not immediate cash.",
    "ta": "ஆண்டு குடும்ப வருமானம் ₹1,20,000க்குள்; ஒன்று/இரண்டு பெண் குழந்தைகள் மட்டும், ஆண் குழந்தை இல்லை; பிற்கால ஆண் குழந்தை தத்தெடுப்பும் அனுமதியில்லை. குடும்ப அமைப்பை ஊகிக்காமல் உறுதி செய்யவும். திட்டம் I (ஒரே பெண் குழந்தை): பெயரில் ₹50,000 வைப்பு. II (இரண்டு பெண் குழந்தைகள்): தலா ₹25,000 வைப்பு. தமிழ்நாடு மின் நிதி மற்றும் கட்டமைப்பு மேம்பாட்டு நிறுவன வைப்பு ரசீது பெற்றோருக்கு; உடனடி பணம் அல்ல.",
    "hi": "सालाना परिवार आय अधिकतम ₹1,20,000; केवल एक या दो बेटियाँ और कोई बेटा नहीं, बाद में लड़का गोद लेने की भी अनुमति नहीं। परिवार संरचना का अनुमान न लगाएँ। योजना I (एकमात्र बेटी): उसके नाम ₹50,000 जमा; II (दो बेटियाँ): प्रत्येक ₹25,000। तमिलनाडु पावर फाइनेंस एंड इंफ्रास्ट्रक्चर डेवलपमेंट कॉर्पोरेशन जमा रसीद माता-पिता को; तत्काल नकद नहीं।"
  },
  "apply": {
    "en": [
      "Scheme I: e-Sevai within three years of the only girl’s birth. Scheme II: within three years of the second girl’s birth. Confirm current records and conditions with district Social Welfare Officer; no blanket extension stated.",
      "Ask the District Social Welfare Officer or e-Sevai centre for SWL-102/103, choose the correct one- or two-girl category, confirm current intake and prescribed certificate requirements; then submit through the official service."
    ],
    "ta": [
      "திட்டம் I: ஒரே பெண் குழந்தை பிறந்த மூன்று ஆண்டுக்குள் e-Sevai. II: இரண்டாம் பெண் குழந்தை பிறந்த மூன்று ஆண்டுக்குள். மாவட்ட சமூக நல அலுவலகத்தில் ஆவணம்/விதி உறுதி; பொதுவான நீட்டிப்பு இல்லை.",
      "மாவட்ட சமூக நல அலுவலர் அல்லது இ-சேவை மையத்தில் SWL-102/103 சேவையை கேட்டு ஒன்று/இரண்டு பெண் குழந்தை பிரிவைத் தேர்வு செய்து நடப்பு காலம் மற்றும் சான்றுப் பட்டியலை உறுதிசெய்து விண்ணப்பியுங்கள்."
    ],
    "hi": [
      "योजना I: एकमात्र बेटी के जन्म से तीन साल में e-Sevai। II: दूसरी बेटी के जन्म से तीन साल में। जिला समाज कल्याण कार्यालय से रिकॉर्ड व शर्तें जाँचें; सामान्य विस्तार नहीं बताया।",
      "जिला समाज कल्याण अधिकारी या ई-सेवई केंद्र से SWL-102/103 पूछें, एक/दो बालिका श्रेणी चुनें, वर्तमान अवधि और प्रमाणपत्र सूची जाँचकर आधिकारिक सेवा से आवेदन करें."
    ]
  },
  "documents": {
    "en": [
      "Each girl's birth certificate from local authority",
      "Parents' age proof (birth, school or government medical officer certificate)",
      "Sterilisation certificate for an already completed procedure from the relevant government or private hospital",
      "Tahsildar family income certificate",
      "No-male-child certificate from Social Welfare Extension Officer, village welfare officer or supervisor; Tahsildar office alternative in Chennai district only",
      "Tahsildar residence certificate (parents/grandparents' 10-year Tamil Nadu residence)",
      "Tahsildar caste certificate",
      "Parent or guardian Aadhaar proof; submit only through official service"
    ],
    "ta": [
      "ஒவ்வொரு பெண் குழந்தையின் பிறப்புச் சான்று",
      "பெற்றோரின் வயதுச் சான்று (பிறப்பு, பள்ளி அல்லது அரசு மருத்துவர் சான்று)",
      "சம்பந்தப்பட்ட அரசு அல்லது தனியார் மருத்துவமனையின் ஏற்கெனவே செய்த குடும்ப நல அறுவைச் சிகிச்சைச் சான்று",
      "வட்டாட்சியர் குடும்ப வருமானச் சான்று",
      "ஆண் குழந்தை இல்லை என்பதற்கான சமூக நல விரிவாக்க அலுவலர், ஊர் நல அலுவலர் அல்லது மேற்பார்வையாளர் சான்று; சென்னை மாவட்டத்தில் மட்டும் வட்டாட்சியர் அலுவலக மாற்று வழி",
      "வட்டாட்சியர் இருப்பிடச் சான்று (பெற்றோர்/அவர்களின் பெற்றோர் தமிழகத்தில் 10 ஆண்டுகள் வசிப்பு)",
      "வட்டாட்சியர் சாதிச் சான்று",
      "பெற்றோர் அல்லது காப்பாளர் ஆதார் சான்று; அரசு சேவையில் மட்டும் அளிக்கவும்"
    ],
    "hi": [
      "प्रत्येक बालिका का स्थानीय प्राधिकरण जन्म प्रमाणपत्र",
      "माता-पिता का आयु प्रमाण (जन्म, स्कूल या सरकारी चिकित्सक प्रमाण)",
      "संबंधित सरकारी या निजी अस्पताल से पहले हुई परिवार कल्याण प्रक्रिया का प्रमाण",
      "तहसीलदार परिवार आय प्रमाणपत्र",
      "कोई पुत्र न होने का प्रमाण समाज कल्याण विस्तार अधिकारी, ग्राम कल्याण अधिकारी या पर्यवेक्षक से; केवल चेन्नई जिले में तहसीलदार कार्यालय विकल्प",
      "तहसीलदार निवास प्रमाण (माता-पिता/उनके माता-पिता का तमिलनाडु में 10 वर्ष निवास)",
      "तहसीलदार जाति प्रमाणपत्र",
      "अभिभावक या संरक्षक आधार प्रमाण; केवल आधिकारिक सेवा में दें"
    ]
  },
  "verification": {
    "en": "The state department and 2025–26 charter specify a parental family-planning certificate with an age limit of 40; a district page gives a conflicting limit. The district officer must resolve this. The charter lists 10 years of Tamil Nadu residence for parents or grandparents and extends the scheme to girls in Sri Lankan Tamil refugee camps. This is information about existing official conditions, not advice to undergo a medical procedure.",
    "ta": "மாநிலத் துறை மற்றும் 2025–26 மக்கள் சாசனத்தில் பெற்றோரின் குடும்ப நலச் சான்றுக்கு வயது வரம்பு 40; மாவட்டப் பக்கத்தில் முரண்பட்ட வரம்பு உள்ளது. மாவட்ட அலுவலரிடம் உறுதி தேவை. பெற்றோர் அல்லது அவர்களின் பெற்றோர் தமிழகத்தில் 10 ஆண்டுகள் வசித்திருக்க வேண்டும்; இலங்கைத் தமிழ் அகதிகள் முகாம் பெண் குழந்தைகளுக்கும் திட்டம் விரிவுபடுத்தப்பட்டுள்ளது. இது அரசு விதி விளக்கம்; மருத்துவச் செயல் பரிந்துரை அல்ல.",
    "hi": "राज्य विभाग और 2025–26 नागरिक चार्टर में अभिभावक के परिवार नियोजन प्रमाण हेतु 40 वर्ष की आयु सीमा है; जिला पृष्ठ अलग सीमा बताता है। जिला अधिकारी से पुष्टि करें। माता-पिता अथवा उनके माता-पिता का तमिलनाडु में 10 वर्ष निवास और श्रीलंकाई तमिल शरणार्थी शिविरों की बेटियों तक विस्तार बताया गया है। यह सरकारी शर्तों की जानकारी है, चिकित्सा प्रक्रिया की सलाह नहीं।"
  },
  "verifiedOn": "2026-12-30"
},
{
  "id": "tn-bc-sewing-machine",
  "state": "tamil_nadu",
  "category": "employment",
  "criteria": {
    "minAge": 20,
    "maxAge": 45,
    "maxAnnualIncome": 100000
  },
  "browseOnly": true,
  "officialUrl": "https://bcw.tn.gov.in/sub_page/51",
  "statusSourceUrl": "https://bcw.tn.gov.in/sub_page/51",
  "documentsSourceUrl": "https://bcw.tn.gov.in/sub_page/51",
  "aliases": [],
  "name": {
    "en": "BC/MBC/DNC free sewing machine assistance",
    "ta": "BC/MBC/DNC இலவச தையல் இயந்திர உதவி",
    "hi": "BC/MBC/DNC निःशुल्क सिलाई मशीन सहायता"
  },
  "description": {
    "en": "Free motorized sewing machine for eligible BC/MBC/DNC applicants aged 20–45, annual parental income up to ₹1 lakh, tailoring knowledge and applicable previous-benefit rules; open to men and women.",
    "ta": "தகுதியான BC/MBC/DNC 20–45 வயதினர், பெற்றோர் ஆண்டு வருமானம் ₹1 லட்சம் வரை, தையல் அறிவு மற்றும் முந்தைய உதவி விதிப்படி இலவச மோட்டார் தையல் இயந்திரம். ஆண்/பெண் இருவருக்கும்.",
    "hi": "पात्र BC/MBC/DNC 20–45 वर्ष, अभिभावक आय ₹1 लाख तक, सिलाई ज्ञान और पूर्व लाभ नियम के अनुसार निःशुल्क मोटर सिलाई मशीन; पुरुष और महिला दोनों."
  },
  "apply": {
    "en": [
      "Contact the District BC/MBC Welfare Officer for the prescribed application, current selection/intake, proof of tailoring knowledge and prior-machine history; submit only through the official channel."
    ],
    "ta": [
      "மாவட்ட பிற்படுத்தப்பட்டோர்/மிகவும் பிற்படுத்தப்பட்டோர் நல அலுவலரிடம் படிவம், நடப்பு தேர்வு, தையல் அறிவுச் சான்று, முன்பு இயந்திரம் பெற்ற விவரம் ஆகியவற்றை உறுதிசெய்து விண்ணப்பியுங்கள்."
    ],
    "hi": [
      "जिला BC/MBC कल्याण अधिकारी से फॉर्म, वर्तमान चयन, सिलाई ज्ञान और पूर्व मशीन लाभ के प्रमाण पूछें; केवल आधिकारिक माध्यम से आवेदन करें."
    ]
  },
  "documents": {
    "en": [
      "Ask district officer for the current certificate checklist for age, income, community, tailoring skill and previous-benefit status."
    ],
    "ta": [
      "வயது, வருமானம், சமூகம், தையல் திறன், முன் உதவி நிலைக்கான ஆவணங்களை மாவட்ட அலுவலகத்தில் கேளுங்கள்."
    ],
    "hi": [
      "आयु, आय, समुदाय, सिलाई कौशल और पूर्व लाभ के वर्तमान प्रमाण जिला अधिकारी से पूछें."
    ]
  },
  "verification": {
    "en": "community, tailoring knowledge, income and prior machine benefit",
    "ta": "சமூகம், தையல் அறிவு, வருமானம், முன் இயந்திர உதவி",
    "hi": "समुदाय, सिलाई ज्ञान, आय और पूर्व मशीन लाभ"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-ignoaps",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 60
  },
  "browseOnly": false,
  "officialUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "statusSourceUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx",
  "aliases": [
    "old age pension",
    "முதியோர் உதவித்தொகை",
    "முதியோர் ஓய்வூதியம்"
  ],
  "name": {
    "en": "Indira Gandhi National Old Age Pension (Tamil Nadu)",
    "ta": "இந்திரா காந்தி தேசிய முதியோர் ஓய்வூதியம் (தமிழ்நாடு)",
    "hi": "इंदिरा गांधी राष्ट्रीय वृद्धावस्था पेंशन (तमिलनाडु)"
  },
  "description": {
    "en": "Tamil Nadu administers ₹1,200/month pension for destitute BPL residents aged 60 and above.",
    "ta": "வறுமைக்கோட்டிற்கு கீழுள்ள ஆதரவற்ற 60 வயது மற்றும் அதற்கு மேற்பட்ட தமிழக குடியிருப்பாளர்களுக்கு மாதம் ₹1,200 ஓய்வூதியம்.",
    "hi": "तमिलनाडु में 60 वर्ष या अधिक के निराश्रित BPL निवासियों के लिए ₹1,200 मासिक पेंशन."
  },
  "apply": {
    "en": [
      "Ask an authorized e-Sevai centre for IGNOAPS. Apply under the correct pension category with supporting documents. Keep the acknowledgment; Revenue officials verify the claim and the Special Tahsildar (Social Security) decides."
    ],
    "ta": [
      "அங்கீகரிக்கப்பட்ட இ-சேவை மையத்தில் இந்திரா காந்தி தேசிய முதியோர் ஓய்வூதியம் (தமிழ்நாடு) விண்ணப்பத்தை கேளுங்கள். பொருந்தும் ஆவணங்களுடன் பதிவு செய்து ஒப்புகை எண்ணைப் பாதுகாக்கவும். வருவாய்த்துறை சரிபார்ப்புக்குப் பிறகு சமூகப் பாதுகாப்பு சிறப்பு வட்டாட்சியர் முடிவு செய்வார்."
    ],
    "hi": [
      "अधिकृत ई-सेवई केंद्र पर IGNOAPS की सही श्रेणी में आवेदन और दस्तावेज़ दें। पावती रखें; राजस्व सत्यापन के बाद विशेष तहसीलदार (सामाजिक सुरक्षा) निर्णय लेते हैं."
    ]
  },
  "documents": {
    "en": [
      "Photograph, ration card/address proof, self-declaration, specified identity and account proof for the official application. Confirm accepted age and BPL/destitution proof with the centre."
    ],
    "ta": [
      "புகைப்படம், குடும்ப அட்டை/முகவரி, உறுதிமொழி, அதிகாரப்பூர்வ விண்ணப்பத்திற்கான உரிய அடையாள/வங்கிச் சான்று. வயது, வறுமைக்கோடு/ஆதரவற்ற நிலை சான்றை மையத்தில் கேளுங்கள்."
    ],
    "hi": [
      "फोटो, राशन कार्ड/पता, स्वघोषणा, आधिकारिक आवेदन हेतु निर्दिष्ट पहचान और खाता प्रमाण। आयु, BPL और निराश्रित स्थिति का स्वीकार्य प्रमाण केंद्र से पूछें."
    ]
  },
  "verification": {
    "en": "age, destitution, BPL status and local verification",
    "ta": "வயது, ஆதரவற்ற நிலை, வறுமைக்கோடு, உள்ளூர் சரிபார்ப்பு",
    "hi": "आयु, निराश्रित स्थिति, BPL और स्थानीय सत्यापन"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-ignwps",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 40,
    "gender": "female"
  },
  "browseOnly": true,
  "officialUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "statusSourceUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx",
  "aliases": [],
  "name": {
    "en": "Indira Gandhi National Widow Pension (Tamil Nadu)",
    "ta": "இந்திரா காந்தி தேசிய விதவை ஓய்வூதியம்",
    "hi": "इंदिरा गांधी राष्ट्रीय विधवा पेंशन (तमिलनाडु)"
  },
  "description": {
    "en": "₹1,200/month for eligible destitute BPL widows aged 40 and above.",
    "ta": "40 வயது மேற்பட்ட வறுமைக்கோட்டிற்கு கீழுள்ள தகுதியான ஆதரவற்ற விதவைகளுக்கு மாதம் ₹1,200.",
    "hi": "40 वर्ष या अधिक की पात्र निराश्रित BPL विधवाओं को ₹1,200 प्रतिमाह."
  },
  "apply": {
    "en": [
      "Ask an authorized e-Sevai centre for IGNWPS. Apply under the correct pension category with supporting documents. Keep the acknowledgment; Revenue officials verify the claim and the Special Tahsildar (Social Security) decides."
    ],
    "ta": [
      "அங்கீகரிக்கப்பட்ட இ-சேவை மையத்தில் இந்திரா காந்தி தேசிய விதவை ஓய்வூதியம் விண்ணப்பத்தை கேளுங்கள். பொருந்தும் ஆவணங்களுடன் பதிவு செய்து ஒப்புகை எண்ணைப் பாதுகாக்கவும். வருவாய்த்துறை சரிபார்ப்புக்குப் பிறகு சமூகப் பாதுகாப்பு சிறப்பு வட்டாட்சியர் முடிவு செய்வார்."
    ],
    "hi": [
      "अधिकृत ई-सेवई केंद्र पर IGNWPS की सही श्रेणी में आवेदन और दस्तावेज़ दें। पावती रखें; राजस्व सत्यापन के बाद विशेष तहसीलदार (सामाजिक सुरक्षा) निर्णय लेते हैं."
    ]
  },
  "documents": {
    "en": [
      "Photograph, ration card/address proof, self-declaration, specified identity and account proof for the official application. Confirm accepted widowhood, death and BPL/destitution evidence with the social-security office."
    ],
    "ta": [
      "புகைப்படம், குடும்ப அட்டை/முகவரி, உறுதிமொழி, அதிகாரப்பூர்வ விண்ணப்பத்திற்கான உரிய அடையாள/வங்கிச் சான்று. விதவை நிலை, இறப்பு மற்றும் வறுமைக்கோடு/ஆதரவற்ற நிலையைக் காட்டும் சான்றுகளைக் கேளுங்கள்."
    ],
    "hi": [
      "फोटो, राशन कार्ड/पता, स्वघोषणा, आधिकारिक आवेदन हेतु निर्दिष्ट पहचान और खाता प्रमाण। विधवा, मृत्यु तथा BPL/निराश्रित प्रमाण की सूची कार्यालय से लें."
    ]
  },
  "verification": {
    "en": "widow status, destitution and BPL",
    "ta": "விதவை, ஆதரவற்ற நிலை, வறுமைக்கோடு",
    "hi": "विधवा स्थिति, निराश्रित एवं BPL"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-igndaps",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 18
  },
  "browseOnly": true,
  "officialUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "statusSourceUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx",
  "aliases": [],
  "name": {
    "en": "Indira Gandhi National Disability Pension (Tamil Nadu)",
    "ta": "இந்திரா காந்தி தேசிய மாற்றுத்திறனாளி ஓய்வூதியம்",
    "hi": "इंदिरा गांधी राष्ट्रीय दिव्यांग पेंशन (तमिलनाडु)"
  },
  "description": {
    "en": "Eligible BPL persons aged 18+ with disability of at least 80% receive ₹1,500/month in Tamil Nadu.",
    "ta": "18 வயது மேற்பட்ட வறுமைக்கோட்டிற்கு கீழுள்ள 80% அல்லது அதற்கு மேற்பட்ட மாற்றுத்திறனாளிகளுக்கு மாதம் ₹1,500.",
    "hi": "18+ BPL व्यक्ति जिनकी दिव्यांगता कम से कम 80% है, तमिलनाडु में ₹1,500 प्रतिमाह."
  },
  "apply": {
    "en": [
      "Ask an authorized e-Sevai centre for IGNDAPS. Apply under the correct pension category with supporting documents. Keep the acknowledgment; Revenue officials verify the claim and the Special Tahsildar (Social Security) decides."
    ],
    "ta": [
      "அங்கீகரிக்கப்பட்ட இ-சேவை மையத்தில் இந்திரா காந்தி தேசிய மாற்றுத்திறனாளி ஓய்வூதியம் விண்ணப்பத்தை கேளுங்கள். பொருந்தும் ஆவணங்களுடன் பதிவு செய்து ஒப்புகை எண்ணைப் பாதுகாக்கவும். வருவாய்த்துறை சரிபார்ப்புக்குப் பிறகு சமூகப் பாதுகாப்பு சிறப்பு வட்டாட்சியர் முடிவு செய்வார்."
    ],
    "hi": [
      "अधिकृत ई-सेवई केंद्र पर IGNDAPS की सही श्रेणी में आवेदन और दस्तावेज़ दें। पावती रखें; राजस्व सत्यापन के बाद विशेष तहसीलदार (सामाजिक सुरक्षा) निर्णय लेते हैं."
    ]
  },
  "documents": {
    "en": [
      "Photograph, ration card/address proof, self-declaration, specified identity and account proof for the official application. Confirm the accepted disability certificate/ID and BPL evidence for this national pension."
    ],
    "ta": [
      "புகைப்படம், குடும்ப அட்டை/முகவரி, உறுதிமொழி, அதிகாரப்பூர்வ விண்ணப்பத்திற்கான உரிய அடையாள/வங்கிச் சான்று. இத்திட்டத்திற்கு ஏற்ற மாற்றுத்திறன் சான்று/அட்டை மற்றும் வறுமைக்கோடு ஆதாரத்தை உறுதிசெய்யுங்கள்."
    ],
    "hi": [
      "फोटो, राशन कार्ड/पता, स्वघोषणा, आधिकारिक आवेदन हेतु निर्दिष्ट पहचान और खाता प्रमाण। इस राष्ट्रीय पेंशन के लिए दिव्यांग प्रमाण/आईडी तथा BPL प्रमाण जाँचें."
    ]
  },
  "verification": {
    "en": "certified disability percentage and BPL",
    "ta": "மாற்றுத்திறன் சதவீதம் மற்றும் வறுமைக்கோடு",
    "hi": "प्रमाणित दिव्यांगता प्रतिशत एवं BPL"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-disability-pension",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 18
  },
  "browseOnly": true,
  "officialUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "statusSourceUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx",
  "aliases": [],
  "name": {
    "en": "Tamil Nadu Differently Abled Pension",
    "ta": "தமிழ்நாடு மாற்றுத்திறனாளிகள் ஓய்வூதியம்",
    "hi": "तमिलनाडु दिव्यांग पेंशन"
  },
  "description": {
    "en": "State pension ₹1,500/month; age 18+, certified disability ≥40%, unemployed or private/self-employed with annual income up to ₹3 lakh as per CRA rules.",
    "ta": "மாதம் ₹1,500; 18 வயது மேல், 40% அல்லது மேற்பட்ட மாற்றுத்திறன். வேலையற்றவர் அல்லது தனியார்/சுய தொழிலில் ஆண்டு வருமானம் ₹3 லட்சம் வரை.",
    "hi": "राज्य पेंशन ₹1,500/माह; 18+, प्रमाणित दिव्यांगता ≥40%; बेरोजगार या निजी/स्वरोजगार में वार्षिक आय ₹3 लाख तक."
  },
  "apply": {
    "en": [
      "Ask an authorized e-Sevai centre for Differently Abled Pension. Apply under the correct pension category with supporting documents. Keep the acknowledgment; Revenue officials verify the claim and the Special Tahsildar (Social Security) decides."
    ],
    "ta": [
      "அங்கீகரிக்கப்பட்ட இ-சேவை மையத்தில் தமிழ்நாடு மாற்றுத்திறனாளிகள் ஓய்வூதியம் விண்ணப்பத்தை கேளுங்கள். பொருந்தும் ஆவணங்களுடன் பதிவு செய்து ஒப்புகை எண்ணைப் பாதுகாக்கவும். வருவாய்த்துறை சரிபார்ப்புக்குப் பிறகு சமூகப் பாதுகாப்பு சிறப்பு வட்டாட்சியர் முடிவு செய்வார்."
    ],
    "hi": [
      "अधिकृत ई-सेवई केंद्र पर Differently Abled Pension की सही श्रेणी में आवेदन और दस्तावेज़ दें। पावती रखें; राजस्व सत्यापन के बाद विशेष तहसीलदार (सामाजिक सुरक्षा) निर्णय लेते हैं."
    ]
  },
  "documents": {
    "en": [
      "Photograph, ration card/address proof, self-declaration, specified identity and account proof for the official application. Disability identity card and employment/income evidence as applicable."
    ],
    "ta": [
      "புகைப்படம், குடும்ப அட்டை/முகவரி, உறுதிமொழி, அதிகாரப்பூர்வ விண்ணப்பத்திற்கான உரிய அடையாள/வங்கிச் சான்று. மாற்றுத்திறனாளர் அடையாள அட்டை, பொருந்தும் வேலை/வருமான ஆதாரம்."
    ],
    "hi": [
      "फोटो, राशन कार्ड/पता, स्वघोषणा, आधिकारिक आवेदन हेतु निर्दिष्ट पहचान और खाता प्रमाण। दिव्यांग पहचान कार्ड और लागू रोजगार/आय प्रमाण."
    ]
  },
  "verification": {
    "en": "disability, employment and applicable income rule",
    "ta": "மாற்றுத்திறன், வேலை மற்றும் வருமான விதி",
    "hi": "दिव्यांगता, रोजगार तथा आय नियम"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-destitute-widow-pension",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 18,
    "gender": "female"
  },
  "browseOnly": true,
  "officialUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "statusSourceUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx",
  "aliases": [],
  "name": {
    "en": "Destitute Widow Pension",
    "ta": "ஆதரவற்ற விதவை ஓய்வூதியம்",
    "hi": "निराश्रित विधवा पेंशन"
  },
  "description": {
    "en": "₹1,200/month state pension for destitute widows aged 18+, with immovable assets not above ₹1 lakh under CRA rules; government-allotted free housing is excluded from this asset test.",
    "ta": "ஆதரவற்ற விதவை 18 வயது மேல்; அசையாச் சொத்து ₹1 லட்சத்துக்கு மிகாமல் இருந்தால் மாதம் ₹1,200. அரசு இலவச வீடு சொத்து கணக்கில் இல்லை.",
    "hi": "18+ निराश्रित विधवा, अचल संपत्ति ₹1 लाख तक; राज्य पेंशन ₹1,200/माह। सरकारी निःशुल्क आवास संपत्ति गणना में शामिल नहीं."
  },
  "apply": {
    "en": [
      "Ask an authorized e-Sevai centre for DWPS. Apply under the correct pension category with supporting documents. Keep the acknowledgment; Revenue officials verify the claim and the Special Tahsildar (Social Security) decides."
    ],
    "ta": [
      "அங்கீகரிக்கப்பட்ட இ-சேவை மையத்தில் ஆதரவற்ற விதவை ஓய்வூதியம் விண்ணப்பத்தை கேளுங்கள். பொருந்தும் ஆவணங்களுடன் பதிவு செய்து ஒப்புகை எண்ணைப் பாதுகாக்கவும். வருவாய்த்துறை சரிபார்ப்புக்குப் பிறகு சமூகப் பாதுகாப்பு சிறப்பு வட்டாட்சியர் முடிவு செய்வார்."
    ],
    "hi": [
      "अधिकृत ई-सेवई केंद्र पर DWPS की सही श्रेणी में आवेदन और दस्तावेज़ दें। पावती रखें; राजस्व सत्यापन के बाद विशेष तहसीलदार (सामाजिक सुरक्षा) निर्णय लेते हैं."
    ]
  },
  "documents": {
    "en": [
      "Photograph, ration card/address proof, self-declaration, specified identity and account proof for the official application. Death/widow certificate and evidence of destitution and assets as prescribed."
    ],
    "ta": [
      "புகைப்படம், குடும்ப அட்டை/முகவரி, உறுதிமொழி, அதிகாரப்பூர்வ விண்ணப்பத்திற்கான உரிய அடையாள/வங்கிச் சான்று. மரண/விதவைச் சான்று, ஆதரவற்ற நிலை மற்றும் சொத்துச் சான்றுகள்."
    ],
    "hi": [
      "फोटो, राशन कार्ड/पता, स्वघोषणा, आधिकारिक आवेदन हेतु निर्दिष्ट पहचान और खाता प्रमाण। मृत्यु/विधवा प्रमाण तथा निराश्रित स्थिति और संपत्ति के प्रमाण."
    ]
  },
  "verification": {
    "en": "widow status, destitution and assets",
    "ta": "விதவை, ஆதரவற்ற நிலை, சொத்து",
    "hi": "विधवा स्थिति, निराश्रित और संपत्ति"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-uzhavar-old-age-pension",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 60
  },
  "browseOnly": true,
  "officialUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "statusSourceUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx",
  "aliases": [],
  "name": {
    "en": "Chief Minister’s Uzhavar Protection Old Age Pension",
    "ta": "முதலமைச்சரின் உழவர் பாதுகாப்பு முதியோர் ஓய்வூதியம்",
    "hi": "मुख्यमंत्री उझावर सुरक्षा वृद्धावस्था पेंशन"
  },
  "description": {
    "en": "State pension ₹1,200/month for eligible destitute landless agricultural labourers aged 60+, immovable assets up to ₹1 lakh under CRA rules.",
    "ta": "60 வயது மேற்பட்ட ஆதரவற்ற நிலமற்ற விவசாயத் தொழிலாளர்கள்; அசையாச் சொத்து ₹1 லட்சம் வரை; மாதம் ₹1,200.",
    "hi": "60+ निराश्रित भूमिहीन कृषि मजदूर, अचल संपत्ति ₹1 लाख तक; ₹1,200/माह राज्य पेंशन."
  },
  "apply": {
    "en": [
      "Ask an authorized e-Sevai centre for CMUPT OAP. Apply under the correct pension category with supporting documents. Keep the acknowledgment; Revenue officials verify the claim and the Special Tahsildar (Social Security) decides."
    ],
    "ta": [
      "அங்கீகரிக்கப்பட்ட இ-சேவை மையத்தில் முதலமைச்சரின் உழவர் பாதுகாப்பு முதியோர் ஓய்வூதியம் விண்ணப்பத்தை கேளுங்கள். பொருந்தும் ஆவணங்களுடன் பதிவு செய்து ஒப்புகை எண்ணைப் பாதுகாக்கவும். வருவாய்த்துறை சரிபார்ப்புக்குப் பிறகு சமூகப் பாதுகாப்பு சிறப்பு வட்டாட்சியர் முடிவு செய்வார்."
    ],
    "hi": [
      "अधिकृत ई-सेवई केंद्र पर CMUPT OAP की सही श्रेणी में आवेदन और दस्तावेज़ दें। पावती रखें; राजस्व सत्यापन के बाद विशेष तहसीलदार (सामाजिक सुरक्षा) निर्णय लेते हैं."
    ]
  },
  "documents": {
    "en": [
      "Photograph, ration card/address proof, self-declaration, specified identity and account proof for the official application. Uzhavar Protection membership card and proof of landless labourer status, destitution and assets."
    ],
    "ta": [
      "புகைப்படம், குடும்ப அட்டை/முகவரி, உறுதிமொழி, அதிகாரப்பூர்வ விண்ணப்பத்திற்கான உரிய அடையாள/வங்கிச் சான்று. உழவர் பாதுகாப்பு உறுப்பினர் அட்டை, நிலமற்ற தொழிலாளர்/ஆதரவற்ற நிலை/சொத்து ஆதாரம்."
    ],
    "hi": [
      "फोटो, राशन कार्ड/पता, स्वघोषणा, आधिकारिक आवेदन हेतु निर्दिष्ट पहचान और खाता प्रमाण। उझावर सुरक्षा सदस्यता कार्ड, भूमिहीन मजदूर, निराश्रित और संपत्ति प्रमाण."
    ]
  },
  "verification": {
    "en": "membership, landless labour status, age and assets",
    "ta": "உறுப்பினர், நிலமற்ற தொழிலாளர், வயது, சொத்து",
    "hi": "सदस्यता, भूमिहीन मजदूर, आयु और संपत्ति"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-deserted-women-pension",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 30,
    "gender": "female"
  },
  "browseOnly": true,
  "officialUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "statusSourceUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx",
  "aliases": [],
  "name": {
    "en": "Destitute Deserted Women Pension",
    "ta": "ஆதரவற்ற கணவரால் கைவிடப்பட்ட பெண்கள் ஓய்வூதியம்",
    "hi": "निराश्रित परित्यक्ता महिला पेंशन"
  },
  "description": {
    "en": "₹1,200/month for destitute women aged 30+, legally divorced, deserted for at least five years or legally separated through court; immovable assets ≤₹1 lakh, excluding government-allotted free housing.",
    "ta": "30 வயது மேல், சட்டப்பூர்வ விவாகரத்து அல்லது குறைந்தது 5 ஆண்டுகள் கைவிடப்பட்டவர் அல்லது நீதிமன்றப் பிரிவுச் சான்று உடைய ஆதரவற்ற பெண்கள்; அசையாச் சொத்து ₹1 லட்சம் வரை, மாதம் ₹1,200.",
    "hi": "30+ निराश्रित महिला, कानूनी तलाक/कम से कम 5 वर्ष परित्याग/अदालती पृथक्करण; अचल संपत्ति ₹1 लाख तक, ₹1,200/माह."
  },
  "apply": {
    "en": [
      "Ask an authorized e-Sevai centre for DDWPS. Apply under the correct pension category with supporting documents. Keep the acknowledgment; Revenue officials verify the claim and the Special Tahsildar (Social Security) decides."
    ],
    "ta": [
      "அங்கீகரிக்கப்பட்ட இ-சேவை மையத்தில் ஆதரவற்ற கணவரால் கைவிடப்பட்ட பெண்கள் ஓய்வூதியம் விண்ணப்பத்தை கேளுங்கள். பொருந்தும் ஆவணங்களுடன் பதிவு செய்து ஒப்புகை எண்ணைப் பாதுகாக்கவும். வருவாய்த்துறை சரிபார்ப்புக்குப் பிறகு சமூகப் பாதுகாப்பு சிறப்பு வட்டாட்சியர் முடிவு செய்வார்."
    ],
    "hi": [
      "अधिकृत ई-सेवई केंद्र पर DDWPS की सही श्रेणी में आवेदन और दस्तावेज़ दें। पावती रखें; राजस्व सत्यापन के बाद विशेष तहसीलदार (सामाजिक सुरक्षा) निर्णय लेते हैं."
    ]
  },
  "documents": {
    "en": [
      "Photograph, ration card/address proof, self-declaration, specified identity and account proof for the official application. Court order/separation or accepted desertion evidence, and prescribed asset/destitution proof."
    ],
    "ta": [
      "புகைப்படம், குடும்ப அட்டை/முகவரி, உறுதிமொழி, அதிகாரப்பூர்வ விண்ணப்பத்திற்கான உரிய அடையாள/வங்கிச் சான்று. நீதிமன்ற உத்தரவு/பிரிவு அல்லது கைவிடப்பட்ட நிலை ஆதாரம்; சொத்து/ஆதரவற்ற நிலை சான்று."
    ],
    "hi": [
      "फोटो, राशन कार्ड/पता, स्वघोषणा, आधिकारिक आवेदन हेतु निर्दिष्ट पहचान और खाता प्रमाण। अदालत आदेश/पृथक्करण या स्वीकार्य परित्याग प्रमाण, संपत्ति/निराश्रित प्रमाण."
    ]
  },
  "verification": {
    "en": "marital circumstances and duration, assets and destitution",
    "ta": "திருமண நிலை/காலம், சொத்து, ஆதரவற்ற நிலை",
    "hi": "वैवाहिक स्थिति/अवधि, संपत्ति और निराश्रित स्थिति"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-unmarried-women-pension",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 50,
    "gender": "female"
  },
  "browseOnly": true,
  "officialUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "statusSourceUrl": "https://cra.tn.gov.in/about_schemes_t.php",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/Pages/ServiceList.aspx",
  "aliases": [],
  "name": {
    "en": "Destitute Unmarried Women Pension",
    "ta": "ஆதரவற்ற திருமணமாகாத பெண்கள் ஓய்வூதியம்",
    "hi": "निराश्रित अविवाहित महिला पेंशन"
  },
  "description": {
    "en": "₹1,200/month state pension for destitute never-married women aged 50+, with immovable assets not above ₹1 lakh under CRA rules.",
    "ta": "50 வயது மேற்பட்ட ஆதரவற்ற திருமணமாகாத பெண்கள்; அசையாச் சொத்து ₹1 லட்சம் வரை; மாதம் ₹1,200.",
    "hi": "50+ निराश्रित अविवाहित महिला, अचल संपत्ति ₹1 लाख तक; राज्य पेंशन ₹1,200/माह."
  },
  "apply": {
    "en": [
      "Ask an authorized e-Sevai centre for UWPS. Apply under the correct pension category with supporting documents. Keep the acknowledgment; Revenue officials verify the claim and the Special Tahsildar (Social Security) decides."
    ],
    "ta": [
      "அங்கீகரிக்கப்பட்ட இ-சேவை மையத்தில் ஆதரவற்ற திருமணமாகாத பெண்கள் ஓய்வூதியம் விண்ணப்பத்தை கேளுங்கள். பொருந்தும் ஆவணங்களுடன் பதிவு செய்து ஒப்புகை எண்ணைப் பாதுகாக்கவும். வருவாய்த்துறை சரிபார்ப்புக்குப் பிறகு சமூகப் பாதுகாப்பு சிறப்பு வட்டாட்சியர் முடிவு செய்வார்."
    ],
    "hi": [
      "अधिकृत ई-सेवई केंद्र पर UWPS की सही श्रेणी में आवेदन और दस्तावेज़ दें। पावती रखें; राजस्व सत्यापन के बाद विशेष तहसीलदार (सामाजिक सुरक्षा) निर्णय लेते हैं."
    ]
  },
  "documents": {
    "en": [
      "Photograph, ration card/address proof, self-declaration, specified identity and account proof for the official application. Confirm proof of never-married and destitute status and immovable assets with the district social-security office."
    ],
    "ta": [
      "புகைப்படம், குடும்ப அட்டை/முகவரி, உறுதிமொழி, அதிகாரப்பூர்வ விண்ணப்பத்திற்கான உரிய அடையாள/வங்கிச் சான்று. திருமணமாகாத/ஆதரவற்ற நிலை மற்றும் சொத்து சான்றுப் பட்டியலை மாவட்ட அலுவலகத்தில் உறுதிசெய்யவும்."
    ],
    "hi": [
      "फोटो, राशन कार्ड/पता, स्वघोषणा, आधिकारिक आवेदन हेतु निर्दिष्ट पहचान और खाता प्रमाण। अविवाहित/निराश्रित स्थिति और अचल संपत्ति प्रमाण जिला कार्यालय से जाँचें."
    ]
  },
  "verification": {
    "en": "never married, age, destitution and assets",
    "ta": "திருமணமாகாத நிலை, வயது, ஆதரவற்ற நிலை, சொத்து",
    "hi": "अविवाहित, आयु, निराश्रित और संपत्ति"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-unemployment-assistance",
  "state": "tamil_nadu",
  "category": "employment",
  "criteria": {
    "occupation": [
      "unemployed"
    ],
    "maxAge": 45,
    "maxAnnualIncome": 72000
  },
  "browseOnly": false,
  "officialUrl": "https://www.employmentexchange.tn.gov.in/pdf/FAQ.pdf",
  "statusSourceUrl": "https://labour.tn.gov.in/pdf/policy_note_lwsd_e_pn_2025_26.pdf",
  "documentsSourceUrl": "https://www.employmentexchange.tn.gov.in/pdf/FAQ.pdf",
  "aliases": [],
  "name": {
    "en": "Tamil Nadu Unemployment Assistance",
    "ta": "தமிழ்நாடு வேலையின்மை உதவித்தொகை",
    "hi": "तमिलनाडु बेरोजगारी सहायता"
  },
  "description": {
    "en": "Educated unemployed people on the live District Employment register for at least five years; family income up to ₹72,000, age up to 40 (45 for SC/ST). Monthly ₹200–₹600 depending on qualification, paid quarterly for up to three years. District guidance excludes professional degrees.",
    "ta": "மாவட்ட வேலைவாய்ப்பு பதிவில் குறைந்தது 5 ஆண்டுகள் உள்ள கல்வியறிவு பெற்ற வேலையற்றோர்; குடும்ப வருமானம் ₹72,000 வரை, வயது 40 வரை (SC/ST 45). கல்வித் தகுதிக்கு ஏற்ப மாதம் ₹200–₹600, காலாண்டு வழங்கல், அதிகபட்சம் 3 ஆண்டுகள். மாவட்ட விதிப்படி தொழில்முறை பட்டதாரிகள் விலக்கு.",
    "hi": "जिला रोजगार पंजी में कम से कम पाँच वर्ष के शिक्षित बेरोजगार; पारिवारिक आय ₹72,000 तक, आयु 40 (SC/ST 45) तक। योग्यता के अनुसार ₹200–₹600/माह, त्रैमासिक भुगतान, अधिकतम 3 वर्ष। जिला नियम में व्यावसायिक डिग्रीधारक अपात्र हैं।"
  },
  "apply": {
    "en": [
      "Obtain the free prescribed form and enclosures from your District Employment and Career Guidance Centre. Verify live registration, age and income; submit there. Renew with the required annual self-declaration in years two and three."
    ],
    "ta": [
      "மாவட்ட வேலைவாய்ப்பு மற்றும் தொழில்நெறி வழிகாட்டும் மையத்திலிருந்து இலவச படிவம், இணைப்புகள் பெற்று பதிவு/வயது/வருமானம் சரிபார்த்து சமர்ப்பிக்கவும். 2,3வது ஆண்டில் ஆண்டு உறுதிமொழியைப் புதுப்பிக்கவும்."
    ],
    "hi": [
      "जिला रोजगार और करियर मार्गदर्शन केंद्र से निःशुल्क फॉर्म और संलग्नक लें। लाइव पंजीकरण, आयु और आय जाँचकर वहाँ जमा करें। दूसरे/तीसरे वर्ष वार्षिक स्वघोषणा नवीनीकरण करें."
    ]
  },
  "documents": {
    "en": [
      "Live employment registration, qualification and family income proof; confirm the prescribed form’s current enclosures and age-relaxation proof if applicable."
    ],
    "ta": [
      "நடப்பு வேலைவாய்ப்பு பதிவு, கல்வி/வருமானச் சான்று; பொருந்தும் வயது சலுகை ஆவணம், நடப்பு இணைப்புகள் கேளுங்கள்."
    ],
    "hi": [
      "लाइव रोजगार पंजीकरण, शिक्षा और आय प्रमाण; वर्तमान संलग्नक और लागू आयु छूट प्रमाण पूछें."
    ]
  },
  "verification": {
    "en": "five-year live register, qualification (district guidance excludes professional degrees), age by category and income certificate",
    "ta": "5 ஆண்டு பதிவு, தொழில்முறை பட்டம் விலக்கு உட்பட கல்வித் தகுதி, வகை வாரி வயது, வருமானச் சான்று",
    "hi": "पाँच वर्षीय लाइव पंजीकरण, शिक्षा, श्रेणीवार आयु और आय प्रमाण"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-disability-unemployment-assistance",
  "state": "tamil_nadu",
  "category": "employment",
  "criteria": {
    "occupation": [
      "unemployed"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://www.employmentexchange.tn.gov.in/pdf/FAQ.pdf",
  "statusSourceUrl": "https://labour.tn.gov.in/pdf/policy_note_lwsd_e_pn_2025_26.pdf",
  "documentsSourceUrl": "https://www.employmentexchange.tn.gov.in/pdf/FAQ.pdf",
  "aliases": [],
  "name": {
    "en": "Unemployment Assistance for Differently Abled Persons",
    "ta": "மாற்றுத்திறனாளிகளுக்கான வேலையின்மை உதவித்தொகை",
    "hi": "दिव्यांग व्यक्तियों के लिए बेरोजगारी सहायता"
  },
  "description": {
    "en": "Eligible differently abled registrants waiting at least one year; no age or income ceiling in the FAQ. ₹600/month for illiterate/SSLC, ₹750 HSC and ₹1,000 degree, up to ten years.",
    "ta": "வேலைவாய்ப்புப் பதிவில் ஓர் ஆண்டு காத்திருக்கும் தகுதியான மாற்றுத்திறனாளிகள்; FAQப்படி வயது/வருமான உச்சவரம்பில்லை. கல்விக்கேற்ப மாதம் ₹600, ₹750 அல்லது ₹1,000; 10 ஆண்டுகள் வரை.",
    "hi": "कम से कम एक वर्ष प्रतीक्षारत पात्र दिव्यांग पंजीकृत व्यक्ति; FAQ में आयु/आय सीमा नहीं। शिक्षा के अनुसार ₹600, ₹750 या ₹1,000/माह, अधिकतम दस वर्ष."
  },
  "apply": {
    "en": [
      "Contact District Employment Centre for the disability-specific allowance form; verify one-year registration and disability status, then submit required enclosures there."
    ],
    "ta": [
      "மாவட்ட வேலைவாய்ப்பு மையத்தில் மாற்றுத்திறனாளர் சிறப்பு உதவிப் படிவம் கேட்டு ஒரு ஆண்டு பதிவு மற்றும் மாற்றுத்திறன் ஆதாரத்துடன் சமர்ப்பிக்கவும்."
    ],
    "hi": [
      "जिला रोजगार केंद्र से दिव्यांग भत्ता फॉर्म लें; एक वर्ष का पंजीकरण और दिव्यांगता सत्यापित करके संलग्नक जमा करें."
    ]
  },
  "documents": {
    "en": [
      "Disability identity card, live employment registration card and qualification proof; confirm the current form checklist."
    ],
    "ta": [
      "மாற்றுத்திறனாளர் அட்டை, வேலைவாய்ப்பு பதிவு அட்டை, கல்விச் சான்று; படிவப் பட்டியல் கேளுங்கள்."
    ],
    "hi": [
      "दिव्यांग पहचान कार्ड, लाइव रोजगार पंजीकरण और योग्यता प्रमाण; वर्तमान सूची जाँचें."
    ]
  },
  "verification": {
    "en": "disability, one-year registration and qualification",
    "ta": "மாற்றுத்திறன், ஓர் ஆண்டு பதிவு, கல்வித் தகுதி",
    "hi": "दिव्यांगता, एक वर्ष पंजीकरण और योग्यता"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-free-bicycle",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://bcw.tn.gov.in/sub_page/9",
  "statusSourceUrl": "https://bcw.tn.gov.in/sub_page/9",
  "documentsSourceUrl": "https://bcw.tn.gov.in/sub_page/9",
  "aliases": [],
  "name": {
    "en": "Free Bicycle for Class XI Students",
    "ta": "11ஆம் வகுப்பு மாணவர்களுக்கு விலையில்லா மிதிவண்டி",
    "hi": "कक्षा XI के छात्रों को निःशुल्क साइकिल"
  },
  "description": {
    "en": "Boys and girls of all communities studying Class XI in Tamil Nadu government, government-aided or partially aided schools. No parental income ceiling; free bus-pass recipients may also receive bicycles. Students in hostels inside their school premises and students at residential schools are excluded. Verify the institution and hostel status with the school; do not infer from age.",
    "ta": "அனைத்து சமூகங்களின் ஆண்/பெண் 11ஆம் வகுப்பு மாணவர்கள், தமிழக அரசு/அரசு உதவிபெறும்/பகுதி உதவிபெறும் பள்ளிகள். பெற்றோர் வருமான வரம்பில்லை; இலவச பேருந்து அட்டை பயனாளிக்கும் மிதிவண்டி பெறலாம். பள்ளி வளாக விடுதியில் உள்ள மாணவர்கள் மற்றும் குடியிருப்புப் பள்ளி மாணவர்கள் விலக்கு. பள்ளி/விடுதி நிலையை பள்ளியில் உறுதி; வயது மட்டும் போதாது.",
    "hi": "तमिलनाडु सरकारी/सहायता प्राप्त/आंशिक सहायता स्कूल में कक्षा XI के सभी समुदायों के छात्र-छात्राएँ; अभिभावक आय सीमा नहीं। निःशुल्क बस पासधारक भी पात्र। स्कूल परिसर के छात्रावास और आवासीय स्कूल के विद्यार्थी अपात्र। संस्था और छात्रावास स्थिति स्कूल से जाँचें; केवल उम्र पर्याप्त नहीं।"
  },
  "apply": {
    "en": [
      "Ask the school office to confirm Class XI enrollment, school category and residential-hostel exclusion and how its distribution list is prepared. The department page does not list a citizen application or exact document checklist.",
      "Ask your school headmaster about the current class XI beneficiary list and distribution. The school verifies enrolment and eligible category; no universal direct online application is established."
    ],
    "ta": [
      "11ஆம் வகுப்பு பதிவு, பள்ளி வகை, விடுதி விலக்கு மற்றும் விநியோகப் பட்டியல் குறித்து பள்ளி அலுவலகத்தில் உறுதி செய்யுங்கள். தனி குடிமக்கள் மனு அல்லது முழு ஆவணப் பட்டியல் இல்லை.",
      "பள்ளித் தலைமையாசிரியரிடம் நடப்பு 11ஆம் வகுப்பு பயனாளிப் பட்டியல் மற்றும் விநியோகத்தை விசாரிக்கவும். பள்ளி சேர்க்கை/தகுதி சரிபார்க்கப்படும். நேரடி இணைய விண்ணப்பம் உறுதியாக இல்லை."
    ],
    "hi": [
      "कक्षा XI नामांकन, स्कूल श्रेणी, छात्रावास अपवर्जन व वितरण सूची स्कूल कार्यालय से जाँचें। विभाग पृष्ठ नागरिक आवेदन या पूरी दस्तावेज़ सूची नहीं देता।",
      "प्रधानाध्यापक से वर्तमान कक्षा XI लाभार्थी सूची और वितरण पूछें। स्कूल नामांकन/श्रेणी जाँचता है; सार्वभौमिक सीधा ऑनलाइन आवेदन स्थापित नहीं."
    ]
  },
  "documents": {
    "en": [
      "Ask the school office to confirm Class XI enrollment, school category and residential-hostel exclusion and how its distribution list is prepared. The department page does not list a citizen application or exact document checklist."
    ],
    "ta": [
      "11ஆம் வகுப்பு பதிவு, பள்ளி வகை, விடுதி விலக்கு மற்றும் விநியோகப் பட்டியல் குறித்து பள்ளி அலுவலகத்தில் உறுதி செய்யுங்கள். தனி குடிமக்கள் மனு அல்லது முழு ஆவணப் பட்டியல் இல்லை."
    ],
    "hi": [
      "कक्षा XI नामांकन, स्कूल श्रेणी, छात्रावास अपवर्जन व वितरण सूची स्कूल कार्यालय से जाँचें। विभाग पृष्ठ नागरिक आवेदन या पूरी दस्तावेज़ सूची नहीं देता।"
    ]
  },
  "verification": {
    "en": "class XI, school type and residential/hostel exclusion",
    "ta": "11ஆம் வகுப்பு, பள்ளி வகை, விடுதி விலக்கு",
    "hi": "कक्षा XI, स्कूल प्रकार और आवासीय/छात्रावास अपवर्जन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-rural-girls-incentive",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ],
    "gender": "female",
    "maxAnnualIncome": 100000
  },
  "browseOnly": true,
  "officialUrl": "https://bcmbcmw.tn.gov.in/welfschemes.htm",
  "statusSourceUrl": "https://www.bcmbcmw.tn.gov.in/pdf/bcmbc_e_pn_2023_24.pdf#page=38",
  "documentsSourceUrl": "https://tenkasi.nic.in/department-of-backward-classes-and-most-backward-classes-and-minorities-welfare/",
  "aliases": [],
  "name": {
    "en": "Rural Girls Education Incentive (MBC/DNC)",
    "ta": "கிராமப்புற MBC/DNC பெண் குழந்தைகள் கல்வி ஊக்கத்தொகை",
    "hi": "ग्रामीण MBC/DNC बालिका शिक्षा प्रोत्साहन"
  },
  "description": {
    "en": "MBC/DNC girls studying Classes III–VI in rural areas; parental annual income limit raised from ₹72,000 to ₹1 lakh from 2021–22. Confirm current rural school status and any later revision; older district pages may still show ₹72,000. ₹500 per year for eligible students in Standards III to V; ₹1,000 per year in Standard VI. This is distinct from PM-YASASVI for Classes IX–X.",
    "ta": "கிராமப்புற III–VI வகுப்புகளில் படிக்கும் MBC/DNC மாணவிகள்; 2021–22 முதல் பெற்றோர் ஆண்டு வருமான வரம்பு ₹72,000லிருந்து ₹1 லட்சம் உயர்வு. நடப்பு பள்ளி/புதிய திருத்தம் உறுதி; பழைய மாவட்டப் பக்கங்களில் ₹72,000 இருக்கலாம். III–V வகுப்பு ஆண்டுக்கு ₹500; VI வகுப்பு ஆண்டுக்கு ₹1,000. IX–X PM-YASASVI திட்டத்திலிருந்து வேறு.",
    "hi": "ग्रामीण कक्षा III–VI की MBC/DNC छात्राएँ; 2021–22 से अभिभावक आय सीमा ₹72,000 से ₹1 लाख। वर्तमान ग्रामीण स्कूल और बाद का संशोधन जाँचें; पुराने जिला पृष्ठ ₹72,000 बता सकते हैं। कक्षा III–V प्रति वर्ष ₹500; VI में ₹1,000। IX–X PM-YASASVI से अलग।"
  },
  "apply": {
    "en": [
      "Ask the school and District Backward Classes/MBC Welfare Office to confirm rural enrollment, category and current income proof. No full application document checklist or current window is specified in the linked scheme descriptions.",
      "A parent/guardian should ask the school headmaster about the current incentive cycle, verify school location and class, and complete the school’s submission process."
    ],
    "ta": [
      "கிராமப்புற பள்ளிப் பதிவு, சமூகம், நடப்பு வருமான ஆதாரம் பள்ளி மற்றும் மாவட்ட BC/MBC அலுவலகத்தில் உறுதி செய்யவும். இணைத்த திட்ட விவரங்களில் முழு மனு ஆவணம்/நடப்பு காலம் இல்லை.",
      "பெற்றோர்/பாதுகாவலர் தலைமையாசிரியரிடம் நடப்பு ஆண்டு ஊக்கத்தொகை, பள்ளி இடம்/வகுப்பு சரிபார்த்து பள்ளி வழி சமர்ப்பிக்கவும்."
    ],
    "hi": [
      "ग्रामीण नामांकन, समुदाय, वर्तमान आय प्रमाण स्कूल और जिला BC/MBC कार्यालय से जाँचें। संदर्भित कार्यक्रम विवरण में पूरी दस्तावेज़ सूची या वर्तमान अवधि नहीं।",
      "अभिभावक प्रधानाध्यापक से वर्तमान प्रोत्साहन अवधि पूछें, स्कूल स्थान/कक्षा जाँचें और स्कूल की जमा प्रक्रिया पूरी करें."
    ]
  },
  "documents": {
    "en": [
      "Ask the school and District Backward Classes/MBC Welfare Office to confirm rural enrollment, category and current income proof. No full application document checklist or current window is specified in the linked scheme descriptions."
    ],
    "ta": [
      "கிராமப்புற பள்ளிப் பதிவு, சமூகம், நடப்பு வருமான ஆதாரம் பள்ளி மற்றும் மாவட்ட BC/MBC அலுவலகத்தில் உறுதி செய்யவும். இணைத்த திட்ட விவரங்களில் முழு மனு ஆவணம்/நடப்பு காலம் இல்லை."
    ],
    "hi": [
      "ग्रामीण नामांकन, समुदाय, वर्तमान आय प्रमाण स्कूल और जिला BC/MBC कार्यालय से जाँचें। संदर्भित कार्यक्रम विवरण में पूरी दस्तावेज़ सूची या वर्तमान अवधि नहीं।"
    ]
  },
  "verification": {
    "en": "child’s class, community, income and eligible rural school",
    "ta": "குழந்தையின் வகுப்பு, சமூகப் பிரிவு, வருமானம், கிராமப்புறப் பள்ளி",
    "hi": "बालिका की कक्षा, समुदाय, आय और ग्रामीण स्कूल"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-mtc-free-student-pass",
  "state": "tamil_nadu",
  "category": "transport",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://mtcbus.tn.gov.in/Home/students/14",
  "statusSourceUrl": "https://mtcbus.tn.gov.in/Home/students/14",
  "documentsSourceUrl": "https://mtcbus.tn.gov.in/asset/docs/schoolfreebuspass_instruction.pdf#page=1",
  "aliases": [],
  "name": {
    "en": "MTC Chennai Free Student Bus Pass",
    "ta": "சென்னை MTC மாணவர் இலவச பேருந்து அட்டை",
    "hi": "चेन्नई MTC निःशुल्क छात्र बस पास"
  },
  "description": {
    "en": "Classes I–XII in government-recognised schools, along with government ITIs, government Arts and Science colleges, and government polytechnics, in MTC service area. Confirm recognised institution and route; not every private college. Home to school/college and return all days during validity, ordinary/express/deluxe buses; not night service or air-conditioned buses. Not open-ended statewide free travel. Published issue period 15 June–30 November; validity 15 June–30 April. Ask school or MTC about a late issue or next cycle; do not claim late issue is assured.",
    "ta": "அரசு அங்கீகாரம் பெற்ற பள்ளி I–XII, அரசு ITI, அரசு கலை/அறிவியல் கல்லூரி, அரசு பாலிடெக்னிக் MTC சேவைப் பகுதி. நிறுவனம் மற்றும் பாதை உறுதி; எல்லா தனியார் கல்லூரியும் அல்ல. செல்லுபடி நாள்களில் வீடு–பள்ளி/கல்லூரி சென்று வர சாதாரண/எக்ஸ்பிரஸ்/டீலக்ஸ் பேருந்து; இரவுச் சேவை/AC இல்லை. மாநிலம் முழுவதும் கட்டற்ற இலவசப் பயணம் அல்ல. அட்டை வழங்கும் காலம் ஜூன்15–நவம்பர்30; செல்லுபடி ஜூன்15–ஏப்ரல்30. தாமதம்/அடுத்த காலம் பள்ளி அல்லது MTCயில் உறுதி; தாமத அட்டை உறுதி அல்ல.",
    "hi": "सरकारी मान्यता स्कूल I–XII, सरकारी ITI, सरकारी कला-विज्ञान कॉलेज, सरकारी पॉलिटेक्निक MTC सेवा क्षेत्र में। संस्था व मार्ग जाँचें; हर निजी कॉलेज नहीं। वैधता में घर से स्कूल/कॉलेज व वापसी, साधारण/एक्सप्रेस/डीलक्स; रात या AC नहीं। पूरे राज्य में असीमित मुफ्त यात्रा नहीं। जारी अवधि 15 जून–30 नवंबर; वैधता 15 जून–30 अप्रैल। देर या अगले चक्र के लिए स्कूल/MTC से पूछें, देर से जारी होने की गारंटी नहीं।"
  },
  "apply": {
    "en": [
      "School-issued application, student photo, full address and nearest home/school bus stops; school head certifies, submits electronic list and collects with delivery challan. Confirm current photo method with school; the website describes school-based online photography.",
      "Ask the institution pass-in-charge when the next issue cycle opens. School obtains MTC forms and the designated agency takes photographs and issues passes on campus. December 22 is outside the annual issue period listed by MTC.",
      "Published issue period 15 June–30 November; validity 15 June–30 April. Ask school or MTC about a late issue or next cycle; do not claim late issue is assured."
    ],
    "ta": [
      "பள்ளி வழங்கும் மனு, மாணவர் படம், முழு முகவரி, வீடு/பள்ளி அருகிலுள்ள பேருந்து நிறுத்தம்; தலைமையாசிரியர் உறுதி, மின்பட்டியல் சமர்ப்பிப்பு, டெலிவரி சலான் மூலம் அட்டை பெறுதல். நடப்பு புகைப்பட முறை பள்ளியில் உறுதி.",
      "அடுத்த வழங்கல் காலத்தை நிறுவன பேருந்து அட்டை பொறுப்பாளரிடம் கேளுங்கள். பள்ளி MTC படிவம் பெற்று முகமை பள்ளியிலேயே புகைப்படம் எடுத்து அட்டை வழங்கும். டிசம்பர் 22 அறிவிக்கப்பட்ட வழங்கல் காலத்துக்கு வெளியே உள்ளது.",
      "அட்டை வழங்கும் காலம் ஜூன்15–நவம்பர்30; செல்லுபடி ஜூன்15–ஏப்ரல்30. தாமதம்/அடுத்த காலம் பள்ளி அல்லது MTCயில் உறுதி; தாமத அட்டை உறுதி அல்ல."
    ],
    "hi": [
      "स्कूल का आवेदन, विद्यार्थी फोटो, पूरा पता, घर/स्कूल के निकट बस स्टॉप; प्रधान प्रमाणित कर इलेक्ट्रॉनिक सूची जमा, डिलीवरी चालान से पास लेते हैं। वर्तमान फोटो प्रक्रिया स्कूल से जाँचें।",
      "अगली जारी अवधि संस्थान के पास प्रभारी से पूछें। स्कूल MTC फॉर्म लेता है और एजेंसी कैंपस में फोटो लेकर पास देती है। 22 दिसंबर सूचीबद्ध वार्षिक जारी अवधि के बाहर है.",
      "जारी अवधि 15 जून–30 नवंबर; वैधता 15 जून–30 अप्रैल। देर या अगले चक्र के लिए स्कूल/MTC से पूछें, देर से जारी होने की गारंटी नहीं।"
    ]
  },
  "documents": {
    "en": [
      "School-issued application form",
      "Student photo as directed by the school",
      "Residential address, PIN and nearest home/school bus stops",
      "School head certification; institution submits electronic list and collects using delivery challan"
    ],
    "ta": [
      "பள்ளி வழங்கும் விண்ணப்பப் படிவம்",
      "பள்ளி அறிவுறுத்தும் மாணவர் படம்",
      "முகவரி, PIN, வீடு/பள்ளிக்கு அருகிலுள்ள பேருந்து நிறுத்தம்",
      "தலைமையாசிரியர் சான்று; பள்ளி மின்பட்டியல் சமர்ப்பித்து டெலிவரி சலான் வழி பெறும்"
    ],
    "hi": [
      "स्कूल जारी आवेदन फॉर्म",
      "स्कूल के निर्देश अनुसार फोटो",
      "घर का पता, PIN, घर/स्कूल के निकट बस स्टॉप",
      "स्कूल प्रधान सत्यापन; संस्था इलेक्ट्रॉनिक सूची और डिलीवरी चालान उपयोग करे"
    ]
  },
  "verification": {
    "en": "Chennai MTC route, eligible institution type and annual pass issuance period",
    "ta": "சென்னை MTC வழி, கல்வி நிறுவன வகை, ஆண்டு வழங்கல் காலம்",
    "hi": "चेन्नई MTC मार्ग, पात्र संस्थान और वार्षिक जारी अवधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-mtc-college-concession",
  "state": "tamil_nadu",
  "category": "transport",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://mtcbus.tn.gov.in/Home/students/14",
  "statusSourceUrl": "https://mtcbus.tn.gov.in/Home/students/14",
  "documentsSourceUrl": "https://mtcbus.tn.gov.in/Home/students/14",
  "aliases": [],
  "name": {
    "en": "MTC Chennai 50% College Bus Concession",
    "ta": "சென்னை MTC கல்லூரி மாணவர் 50% பேருந்துச் சலுகை",
    "hi": "चेन्नई MTC 50% कॉलेज बस रियायत"
  },
  "description": {
    "en": "50% point-to-point student concession ticket for eligible college students on MTC route. Verify enrollment and route with college concession-pass officer; it is not a free or statewide pass. Concession tickets issued 1st–13th each month; validity 11th of month to 10th of the next. Confirm counter availability and route fare with MTC.",
    "ta": "MTC பாதையில் தகுதியான கல்லூரி மாணவருக்கு 50% குறிப்பிட்ட இடப் பயணச் சலுகை. கல்லூரி பொறுப்பாளரிடம் பதிவு/பாதை உறுதி; இலவசம் அல்லது மாநிலம் முழு அட்டை அல்ல. மாதம் 1–13 அட்டை வழங்கல்; செல்லுபடி 11 முதல் அடுத்த மாதம்10 வரை. நிலைய நேரம், பாதைக் கட்டணம் MTCயில் உறுதி.",
    "hi": "MTC मार्ग पर पात्र कॉलेज छात्र को 50% पॉइंट-टू-पॉइंट रियायत। कॉलेज अधिकारी से नामांकन/मार्ग जाँचें; मुफ्त या राज्यव्यापी पास नहीं। हर महीने 1–13 रियायती टिकट जारी; वैधता 11 से अगले माह 10 तक। काउंटर उपलब्धता और मार्ग किराया MTC से जाँचें।"
  },
  "apply": {
    "en": [
      "Institution handles application, registration and first monthly Point-to-Point card; later monthly cards are issued directly at MTC sales counters. Follow renewal date printed on student ID card.",
      "Obtain the first-month application and registration through the educational institution. Renew subsequent point-to-point cards directly at MTC sales counters on the dates shown on your student ID card."
    ],
    "ta": [
      "முதல் மாத விண்ணப்பம், பதிவு, Point-to-Point அட்டை கல்வி நிறுவனம் வழியாக; பிற மாத அட்டைகள் MTC விற்பனை நிலையத்தில். மாணவர் அட்டையில் உள்ள புதுப்பிப்பு தேதி பின்பற்றவும்.",
      "முதல் மாத விண்ணப்பம்/பதிவை கல்வி நிறுவனம் மூலம் பெறுங்கள். மாணவர் அடையாள அட்டையில் உள்ள தேதிப்படி அடுத்தடுத்த மாத MTC விற்பனை மையத்தில் புதுப்பிக்கவும்."
    ],
    "hi": [
      "प्रथम माह आवेदन, पंजीकरण व पॉइंट-टू-पॉइंट कार्ड संस्था से; बाद के महीने कार्ड MTC बिक्री काउंटर से। छात्र ID पर मुद्रित नवीनीकरण तारीख देखें।",
      "पहले माह का आवेदन/पंजीकरण संस्थान से लें। बाद के कार्ड MTC बिक्री काउंटर पर छात्र आईडी में दी गई तारीखों पर नवीनीकृत करें."
    ]
  },
  "documents": {
    "en": [
      "Use the institution’s concession application and student ID for renewals. If ID is lost or address changes, contact the college concession officer. No complete extra certificate checklist on the public page."
    ],
    "ta": [
      "கல்லூரி சலுகை மனு, புதுப்பிப்புக்கு மாணவர் அடையாள அட்டை. அட்டை தொலைந்தால்/முகவரி மாறினால் பொறுப்பாளரிடம். கூடுதல் சான்றுகளின் முழுப் பட்டியல் இல்லை."
    ],
    "hi": [
      "संस्था रियायत आवेदन और नवीनीकरण हेतु छात्र ID। ID खोने या पता बदलने पर कॉलेज अधिकारी से संपर्क। अतिरिक्त प्रमाणों की पूर्ण सूची नहीं।"
    ]
  },
  "verification": {
    "en": "eligible college, MTC route and monthly registration",
    "ta": "தகுதியான கல்லூரி, MTC வழி, மாதப் பதிவு",
    "hi": "पात्र कॉलेज, MTC मार्ग और मासिक पंजीकरण"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-govt-polytechnic-waiver",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://dte.tn.gov.in/schemes-polytechnic-students?s=2025",
  "statusSourceUrl": "https://dte.tn.gov.in/schemes-polytechnic-students?s=2025",
  "documentsSourceUrl": "https://dte.tn.gov.in/schemes-polytechnic-students?s=2025",
  "aliases": [],
  "name": {
    "en": "Government Polytechnic Tuition Fee Waiver and Free Bus Pass",
    "ta": "அரசு பாலிடெக்னிக் கல்விக் கட்டண விலக்கு மற்றும் இலவச பேருந்து அட்டை",
    "hi": "सरकारी पॉलिटेक्निक शुल्क माफी और निःशुल्क बस पास"
  },
  "description": {
    "en": "All students studying in Tamil Nadu government polytechnic colleges. It is institution-specific; do not assume government-aided or self-financing polytechnics are automatically included. Tuition fee waiver of ₹2,500 per year plus a free bus pass for government polytechnic students. Not a general stipend or waiver of all fees.",
    "ta": "தமிழக அரசு பாலிடெக்னிக் கல்லூரியில் படிக்கும் அனைத்து மாணவர்களுக்கும். அரசு உதவிபெறும்/சுயநிதி பாலிடெக்னிக்கில் தானாக கிடைக்கும் என ஊகிக்க வேண்டாம். அரசு பாலிடெக்னிக் மாணவருக்கு ஆண்டுக்கு ₹2,500 கல்விக் கட்டண விலக்கு மற்றும் இலவச பேருந்து அட்டை. பொதுவான ஊக்கத்தொகை அல்லது எல்லாக் கட்டண விலக்கு அல்ல.",
    "hi": "तमिलनाडु सरकारी पॉलिटेक्निक के सभी विद्यार्थी। संस्था-विशिष्ट; सरकारी सहायता प्राप्त या निजी स्वयं-वित्त संस्थान स्वतः शामिल न मानें। सरकारी पॉलिटेक्निक विद्यार्थियों को प्रति वर्ष ₹2,500 शिक्षण शुल्क छूट और मुफ्त बस पास। सामान्य वजीफा या सभी फीस माफी नहीं।"
  },
  "apply": {
    "en": [
      "Confirm government college enrollment using the official DoTE college directory, then ask the college office to apply the tuition waiver and arrange bus pass. No universal citizen portal deadline specified for this support.",
      "Contact your government polytechnic accounts/student welfare office to confirm the waiver on your fee assessment and register for the institution’s bus pass procedure."
    ],
    "ta": [
      "DoTE அரசு கல்லூரிப் பட்டியலில் பதிவை உறுதி செய்து கட்டண விலக்கு, பேருந்து அட்டை ஏற்பாடு கல்லூரி அலுவலகத்தில் கேளுங்கள். பொதுவான குடிமக்கள் தள விண்ணப்ப முடிவு தேதி இல்லை.",
      "அரசு பாலிடெக்னிக் கணக்கு/மாணவர் நல அலுவலகத்தில் கட்டண விலக்கை உறுதி செய்து கல்லூரி வழி பேருந்து அட்டைக்குப் பதிவு செய்யவும்."
    ],
    "hi": [
      "आधिकारिक DoTE कॉलेज सूची में सरकारी संस्थान की पुष्टि कर शुल्क छूट और बस पास कॉलेज कार्यालय से लें। इसके लिए सार्वभौमिक नागरिक पोर्टल की अंतिम तारीख नहीं।",
      "सरकारी पॉलिटेक्निक के लेखा/छात्र कल्याण कार्यालय से शुल्क माफी पुष्टि करें और संस्थान बस पास प्रक्रिया में पंजीकरण कराएँ."
    ]
  },
  "documents": {
    "en": [
      "DoTE welfare page does not publish a complete separate waiver application checklist. Ask college about course enrollment/ID, fee record and bus-pass requirements. Do not reuse income/community proof from unrelated post-matric scholarship."
    ],
    "ta": [
      "DoTE பக்கம் தனி கட்டண விலக்கு முழு ஆவணப் பட்டியல் தரவில்லை. கல்லூரியில் படிப்பு பதிவு/ID, கட்டணப் பதிவு, பேருந்து அட்டைத் தேவை குறித்து கேளுங்கள். வேறு உதவித்தொகை வருமான/சமூகச் சான்றை இங்கு ஊகிக்க வேண்டாம்."
    ],
    "hi": [
      "DoTE पृष्ठ अलग शुल्क छूट की पूरी आवेदन सूची नहीं देता। कॉलेज से नामांकन/ID, शुल्क रिकॉर्ड और बस पास आवश्यकताएँ पूछें। असंबंधित छात्रवृत्ति के आय/समुदाय प्रमाण न मानें।"
    ]
  },
  "verification": {
    "en": "government polytechnic enrolment",
    "ta": "அரசு பாலிடெக்னிக் படிப்பு",
    "hi": "सरकारी पॉलिटेक्निक नामांकन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-janani-suraksha",
  "state": "tamil_nadu",
  "category": "health",
  "criteria": {
    "gender": "female"
  },
  "browseOnly": true,
  "officialUrl": "https://nhm.tn.gov.in/jsy/",
  "statusSourceUrl": "https://nhm.tn.gov.in/jsy/",
  "documentsSourceUrl": "https://nhm.tn.gov.in/jsy/",
  "aliases": [],
  "name": {
    "en": "Janani Suraksha Yojana (Tamil Nadu)",
    "ta": "ஜனனி சுரக்ஷா யோஜனா (தமிழ்நாடு)",
    "hi": "जननी सुरक्षा योजना (तमिलनाडु)"
  },
  "description": {
    "en": "Eligible BPL/SC/ST pregnant women in Tamil Nadu: institutional delivery at a public/accredited facility ₹700 rural or ₹600 urban; eligibility for the separately listed ₹500 home-delivery benefit should be verified with the health worker, not taken as advice to deliver at home.",
    "ta": "தகுதியான BPL/SC/ST கர்ப்பிணிகளுக்கு அரசு/அங்கீகரிக்கப்பட்ட மருத்துவமனைப் பிரசவ உதவி கிராமம் ₹700, நகரம் ₹600. வீட்டுப் பிரசவத்திற்கான தனி ₹500 விதியை சுகாதாரப் பணியாளரிடம் உறுதி செய்யவும்; வீட்டுப் பிரசவத்திற்கான பரிந்துரை அல்ல.",
    "hi": "पात्र BPL/SC/ST गर्भवती महिलाओं को सरकारी/मान्य संस्थागत प्रसव पर ग्रामीण ₹700, शहरी ₹600। अलग ₹500 गृह-प्रसव लाभ की पात्रता स्वास्थ्यकर्मी से जाँचें; यह घर पर प्रसव की सलाह नहीं."
  },
  "apply": {
    "en": [
      "Register pregnancy with the health worker/PHC, attend antenatal care and use the recommended delivery facility. Ask the facility JSY contact to verify eligibility and payment steps after delivery."
    ],
    "ta": [
      "சுகாதாரப் பணியாளர்/ஆரம்ப சுகாதார நிலையத்தில் கர்ப்பப் பதிவு செய்து கர்ப்பகால பரிசோதனை மற்றும் பரிந்துரைத்த மருத்துவமனைப் பிரசவத்தைப் பின்பற்றுங்கள். தகுதி மற்றும் பணம் வழங்கும் முறையை JSY பொறுப்பாளரிடம் கேளுங்கள்."
    ],
    "hi": [
      "स्वास्थ्यकर्मी/PHC में गर्भ पंजीकरण करें, प्रसवपूर्व देखभाल लें और अनुशंसित संस्थान में प्रसव कराएँ। JSY संपर्क से पात्रता और भुगतान प्रक्रिया पूछें."
    ]
  },
  "documents": {
    "en": [
      "Register pregnancy through the health worker or PHC, receive antenatal care and facility guidance, and ask the JSY contact to confirm the delivery and payment process. The state page does not publish a complete document checklist; ask which pregnancy, category and delivery records are required."
    ],
    "ta": [
      "சுகாதார ஊழியர்/PHC வழியாக கர்ப்பப் பதிவு, கர்ப்பகால பராமரிப்பு மற்றும் மருத்துவமனை வழிகாட்டுதல் பெறுங்கள். JSY பொறுப்பாளரிடம் பிரசவம், பணம் வழங்கும் நடைமுறையை உறுதி செய்யவும். முழு ஆவணப் பட்டியல் இல்லை; கர்ப்பம், வகை, பிரசவப் பதிவுகளைப் பற்றி கேளுங்கள்."
    ],
    "hi": [
      "स्वास्थ्यकर्मी/PHC से गर्भ पंजीकरण, प्रसवपूर्व देखभाल और संस्थान का मार्गदर्शन लें। JSY संपर्क से प्रसव व भुगतान प्रक्रिया जाँचें। पूर्ण दस्तावेज़ सूची प्रकाशित नहीं; गर्भ, श्रेणी, प्रसव रिकॉर्ड पूछें।"
    ]
  },
  "verification": {
    "en": "pregnancy, beneficiary category and delivery verification",
    "ta": "கர்ப்பம், பயனாளர் வகை, பிரசவ சரிபார்ப்பு",
    "hi": "गर्भावस्था, लाभार्थी श्रेणी और प्रसव सत्यापन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-jssk",
  "state": "tamil_nadu",
  "category": "health",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://nhm.tn.gov.in/maternal-health/",
  "statusSourceUrl": "https://nhm.tn.gov.in/maternal-health/",
  "documentsSourceUrl": "https://nhm.tn.gov.in/wp-content/uploads/2026/Guidelines/RMNCH/1.SUMAN%20Framework_14.11.2019.pdf",
  "aliases": [],
  "name": {
    "en": "Janani Shishu Suraksha Karyakram (JSSK)",
    "ta": "ஜனனி சிசு சுரக்ஷா திட்டம் (JSSK)",
    "hi": "जननी शिशु सुरक्षा कार्यक्रम (JSSK)"
  },
  "description": {
    "en": "JSSK provides free delivery including Caesarean section in public health institutions. It is a service entitlement, not a cash grant. No income threshold is stated for these public-facility entitlements. The entitlement expanded to sick infants up to one year of age, and antenatal and postnatal pregnancy complications. Confirm the applicable public-facility services with staff; do not assume that every private provider is included.",
    "ta": "அரசு சுகாதார நிறுவனங்களில் சிசேரியன் உட்பட இலவச பிரசவச் சேவை JSSK வழங்குகிறது. இது சேவை உரிமை; பண உதவி அல்ல. இச்சேவைகளுக்கு வருமான உச்சவரம்பு குறிப்பிடப்படவில்லை. நோயுற்ற ஒரு வயது வரை குழந்தைகள், கர்ப்பகால மற்றும் பிரசவத்திற்குப் பிந்தைய சிக்கல்களுக்கும் விரிவாக்கம் செய்யப்பட்டது. அரசு மருத்துவமனைச் சேவையை ஊழியரிடம் உறுதி செய்யுங்கள்; அனைத்து தனியார் நிறுவனங்களும் சேரும் என கருத வேண்டாம்.",
    "hi": "JSSK सार्वजनिक संस्थान में सी-सेक्शन सहित निःशुल्क प्रसव देता है। यह सेवा अधिकार है, नकद अनुदान नहीं। इन सेवाओं के लिए आय सीमा नहीं बताई गई। बीमार एक वर्ष तक के शिशुओं तथा प्रसवपूर्व और प्रसवोत्तर जटिलताओं तक अधिकार बढ़ाया गया। सार्वजनिक संस्थान से सेवाएँ जाँचें; सभी निजी प्रदाता शामिल न मानें।"
  },
  "apply": {
    "en": [
      "Contact a government maternity facility or PHC to access the covered services and official transport route; ask the staff how to obtain the applicable newborn/infant care.",
      "Covered transport includes home to facility, referral between facilities and drop back home after the prescribed maternal stay of 48 hours; contact the public facility for the local transport pathway."
    ],
    "ta": [
      "அரசு மகப்பேறு மருத்துவமனை/ஆரம்ப சுகாதார நிலையத்தை அணுகி சேவைகள், அதிகாரப்பூர்வ போக்குவரத்து மற்றும் குழந்தை சிகிச்சை வழியை கேளுங்கள்.",
      "வீட்டிலிருந்து மருத்துவமனை, மருத்துவமனைகளிடையே பரிந்துரை போக்குவரத்து, தாய்க்கான நிர்ணயிக்கப்பட்ட 48 மணி தங்கலுக்குப் பின் வீடு திரும்புதல். உள்ளூர் வழியை அரசு மருத்துவமனையில் கேளுங்கள்."
    ],
    "hi": [
      "सरकारी प्रसूति संस्थान या PHC से कवर सेवाएँ और आधिकारिक परिवहन मार्ग लें; शिशु देखभाल प्रक्रिया कर्मचारियों से पूछें.",
      "घर से संस्थान, संस्थानों के बीच रेफरल और निर्धारित 48 घंटे मातृ प्रवास के बाद घर वापसी का परिवहन शामिल है; स्थानीय मार्ग सार्वजनिक संस्थान से पूछें।"
    ]
  },
  "documents": {
    "en": [
      "Approach a public maternity facility or PHC for covered care and transport. No universal citizen application document list is published on this programme page; staff can confirm medical/registration records. Do not delay urgent care for scheme paperwork."
    ],
    "ta": [
      "அரசு மகப்பேறு மருத்துவமனை அல்லது PHC வழியாக சேவை, போக்குவரத்தை அணுகுங்கள். பொதுவான விண்ணப்ப ஆவணப் பட்டியல் இப்பக்கத்தில் இல்லை; மருத்துவப் பதிவை ஊழியரிடம் உறுதி செய்யுங்கள். அவசர சிகிச்சையை ஆவணத்துக்காக தாமதிக்க வேண்டாம்."
    ],
    "hi": [
      "सरकारी प्रसूति संस्थान या PHC से देखभाल व परिवहन लें। इस पृष्ठ पर सार्वभौमिक आवेदन दस्तावेज़ सूची नहीं; चिकित्सा/पंजीकरण रिकॉर्ड कर्मचारी से पूछें। जरूरी इलाज कागज़ों के लिए न टालें।"
    ]
  },
  "verification": {
    "en": "pregnancy or eligible infant and covered public facility",
    "ta": "கர்ப்பம் அல்லது தகுதியான குழந்தை, அரசு மருத்துவமனை",
    "hi": "गर्भावस्था या पात्र शिशु तथा कवर सरकारी संस्थान"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-vetri-illatharasi-home-garden",
  "state": "tamil_nadu",
  "category": "agriculture",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://tnhorticulture.tn.gov.in/kit/public/",
  "statusSourceUrl": "https://tnhorticulture.tn.gov.in/kit/public/",
  "documentsSourceUrl": "https://tnhorticulture.tn.gov.in/kit/public/page/about?lang=en",
  "aliases": [],
  "name": {
    "en": "Vetri Illatharasi Home Garden",
    "ta": "வெற்றி இல்லத்தரசி வீட்டுத்தோட்டம்",
    "hi": "वेट्री इलथरसी गृह बागवानी"
  },
  "description": {
    "en": "Home gardening programme promotes vegetables, fruit and medicinal plants in urban apartments and rural homes; kits vary by type and allocation. Official portal lists components and each kit’s own contribution and limits. Do not infer an income or occupation restriction. Rooftop kit comprises six vegetable seed types, grow bags, cocopeat blocks, bio-inputs and neem oil. Listed ₹750 per kit at 50% subsidy, maximum two per person. The 100 sq ft shade-net structure lists back-ended assistance ₹3,500 at 50%, maximum one. Portal lists the shade-net structure only for recipients of rooftop or microgreens kit. Live kit quantity and stock may vary; no blanket guarantee of all seven types.",
    "ta": "நகர அடுக்குமாடி/கிராம வீட்டுத் தோட்டங்களில் காய்கறி, பழம், மூலிகை வளர்ப்பு; தொகுப்பு வகை/ஒதுக்கீடு வேறு. அரசு தளத்தில் ஒவ்வொரு தொகுப்பின் பங்களிப்பு/வரம்பு. வருமானம்/தொழில் கட்டுப்பாட்டை ஊகிக்க வேண்டாம். 6 காய்கறி விதை வகை, வளர்ப்புப் பை, தென்னை நார் கட்டி, உயிர் இடுபொருள், வேப்பெண்ணெய் கொண்ட மாடித்தோட்டத்தளை. 50% மானியத்தில் ₹750/தளை, நபருக்கு அதிகபட்சம்2. 100 சதுர அடி நிழல்வலைக்கு 50% பின்நேற்பு ₹3,500, அதிகபட்சம்1. அரசுத் தளம் நிழல்வலை அமைப்பை மாடித்தோட்டம் அல்லது தளிர் கீரை தொகுப்பு பெற்றவர்களுக்கு மட்டும் என்கிறது. நடப்பு இருப்பு/எண்ணிக்கை மாறலாம்; ஏழு வகையும் உறுதி அல்ல.",
    "hi": "शहरी अपार्टमेंट व ग्रामीण घरों में सब्ज़ी, फल, औषधीय पौधे उगाने की योजना; किट प्रकार व आवंटन अलग। पोर्टल पर किट योगदान/सीमा अलग; आय/पेशा पाबंदी न मानें। छह सब्ज़ी बीज, ग्रो बैग, कोकोपीट, जैव इनपुट व नीम तेल की छत किट। 50% सब्सिडी पर ₹750/किट, अधिकतम2। 100 वर्ग फुट शेडनेट 50% पीछे से ₹3,500, अधिकतम1। पोर्टल शेडनेट केवल छत या माइक्रोग्रीन किट प्राप्तकर्ता के लिए बताता है। वर्तमान मात्रा/स्टॉक बदल सकता है; सातों प्रकार की गारंटी नहीं।"
  },
  "apply": {
    "en": [
      "Open the official kit portal, select the available kit, check subsidy and contribution, fill its official beneficiary/address details, review and pay the listed contribution only if eligible. Save the reference and await block horticulture approval and collection instructions.",
      "Select the required kit on the portal, Aadhaar number, residential information and mobile number are requested by the government. Review kit and contribution, pay only on the official site, keep registration number. Block officer verifies and specifies collection place/time. JanMitra never handles payment or Aadhaar.",
      "Portal lists the shade-net structure only for recipients of rooftop or microgreens kit. Live kit quantity and stock may vary; no blanket guarantee of all seven types."
    ],
    "ta": [
      "அதிகாரப்பூர்வ கிட் தளத்தில் கிடைக்கும் தொகுப்பைத் தேர்வு செய்து மானியம்/பங்களிப்பு பார்த்து பயனாளர், முகவரி விவரம் நிரப்புங்கள். தகுதி இருந்தால் மட்டுமே அதிகாரப்பூர்வப் பங்களிப்பைச் செலுத்தி குறிப்பு எண்ணைப் பாதுகாத்து வட்டாரத் தோட்டக்கலை ஒப்புதல்/பெறுதல் வழியை எதிர்பார்க்கவும்.",
      "அரசு தளத்தில் தொகுப்பு தேர்வு; ஆதார் எண், வசிப்பிடம், கைபேசி கேட்கப்படுகிறது. தொகுப்பு/பங்களிப்பு உறுதி, அரசு தளத்தில் மட்டும் பணம், பதிவு எண் பாதுகாப்பு. வட்டார அலுவலர் உறுதி செய்து பெறும் இடம்/நேரம் தெரிவிப்பார். JanMitra ஆதார்/பணம் பெறாது.",
      "அரசுத் தளம் நிழல்வலை அமைப்பை மாடித்தோட்டம் அல்லது தளிர் கீரை தொகுப்பு பெற்றவர்களுக்கு மட்டும் என்கிறது. நடப்பு இருப்பு/எண்ணிக்கை மாறலாம்; ஏழு வகையும் உறுதி அல்ல."
    ],
    "hi": [
      "आधिकारिक किट पोर्टल पर उपलब्ध किट चुनें, सब्सिडी/अंशदान देखें, लाभार्थी-पता विवरण भरें। पात्र होने पर ही सूचीबद्ध अंशदान दें; संदर्भ रखें और ब्लॉक बागवानी अनुमोदन/वितरण निर्देश की प्रतीक्षा करें.",
      "सरकारी पोर्टल पर किट चुनें, आधार नंबर, निवास व मोबाइल माँगे जाते हैं। योगदान जाँचें, केवल सरकारी साइट पर भुगतान, पंजीकरण नंबर रखें। ब्लॉक अधिकारी जाँचकर वितरण स्थान/समय बताता है। JanMitra भुगतान/आधार नहीं लेता।",
      "पोर्टल शेडनेट केवल छत या माइक्रोग्रीन किट प्राप्तकर्ता के लिए बताता है। वर्तमान मात्रा/स्टॉक बदल सकता है; सातों प्रकार की गारंटी नहीं।"
    ]
  },
  "documents": {
    "en": [
      "Select the required kit on the portal, Aadhaar number, residential information and mobile number are requested by the government. Review kit and contribution, pay only on the official site, keep registration number. Block officer verifies and specifies collection place/time. JanMitra never handles payment or Aadhaar."
    ],
    "ta": [
      "அரசு தளத்தில் தொகுப்பு தேர்வு; ஆதார் எண், வசிப்பிடம், கைபேசி கேட்கப்படுகிறது. தொகுப்பு/பங்களிப்பு உறுதி, அரசு தளத்தில் மட்டும் பணம், பதிவு எண் பாதுகாப்பு. வட்டார அலுவலர் உறுதி செய்து பெறும் இடம்/நேரம் தெரிவிப்பார். JanMitra ஆதார்/பணம் பெறாது."
    ],
    "hi": [
      "सरकारी पोर्टल पर किट चुनें, आधार नंबर, निवास व मोबाइल माँगे जाते हैं। योगदान जाँचें, केवल सरकारी साइट पर भुगतान, पंजीकरण नंबर रखें। ब्लॉक अधिकारी जाँचकर वितरण स्थान/समय बताता है। JanMitra भुगतान/आधार नहीं लेता।"
    ]
  },
  "verification": {
    "en": "stock, district coverage, kit contribution and current eligibility",
    "ta": "இருப்பு, மாவட்டம், கிட் பங்களிப்பு, நடப்பு தகுதி",
    "hi": "स्टॉक, जिला कवरेज, किट अंशदान और पात्रता"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-disability-maintenance",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
  "statusSourceUrl": "https://www.scd.tn.gov.in/pdf/wdap_e_pn_2025_26.pdf#page=63",
  "documentsSourceUrl": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
  "aliases": [],
  "name": {
    "en": "Tamil Nadu Disability Maintenance Allowance",
    "ta": "தமிழ்நாடு மாற்றுத்திறனாளி பராமரிப்பு உதவித்தொகை",
    "hi": "तमिलनाडु दिव्यांग रखरखाव भत्ता"
  },
  "description": {
    "en": "₹2,000/month with medical certification; no income ceiling. State table uses ≥40% for named categories, ≥75% severe disability; Erode wording differs at the boundary. Confirm overlap and type with district.",
    "ta": "மாதம் ₹2,000; மருத்துவச் சான்று; வருமான வரம்பில்லை. மாநிலம் குறிப்பிட்ட பிரிவுக்கு ≥40%, கடுமைக்கு ≥75%; ஈரோடு வரம்பு சொற்றொடர் வேறுபடும். மாவட்டத்தில் உறுதி.",
    "hi": "₹2,000 मासिक, चिकित्सा प्रमाण, आय सीमा नहीं। राज्य में निर्दिष्ट श्रेणी ≥40%, गंभीर ≥75%; ईरोड में सीमा शब्द अलग। जिला पुष्टि।"
  },
  "apply": {
    "en": [
      "Check disability type, assessed percentage and overlap rules with district welfare office.",
      "Submit the correct category through e-Sevai; district officer verifies and arranges DBT if approved."
    ],
    "ta": [
      "வகை, மதிப்பீட்டுச் சதவீதம், இரட்டைப் பயன் விதியை மாவட்டத்தில் உறுதி.",
      "உரிய பிரிவில் இ-சேவை மூலம் விண்ணப்பிக்கவும்; மாவட்டம் சரிபார்த்து ஒப்புதல் கிடைத்தால் DBT."
    ],
    "hi": [
      "जिला कार्यालय से प्रकार, प्रतिशत और दोहरे लाभ नियम जाँचें।",
      "ई-सेवई में उचित श्रेणी जमा करें; जिला जाँच के बाद पात्र DBT।"
    ]
  },
  "documents": {
    "en": [
      "Disability identity card or UDID; intellectual disability route requires government doctor disability certificate",
      "Passport photo, Aadhaar and ration card",
      "For intellectual disability, parent/person joint bank passbook; other listed categories use savings passbook",
      "Ask officer about existing revenue disability allowance and exact certified threshold"
    ],
    "ta": [
      "மாற்றுத்திறன் அட்டை/UDID; அறிவுசார் குறைபாட்டிற்கு அரசு மருத்துவர் சான்று",
      "பாஸ்போர்ட் படம், ஆதார், குடும்ப அட்டை",
      "அறிவுசார் குறைபாட்டிற்கு பெற்றோர்/மாற்றுத்திறனாளி இணை வங்கி புத்தகம்; பிற பிரிவுக்கு சேமிப்பு புத்தகம்",
      "ஏற்கெனவே வருவாய்த்துறை உதவி, சான்று சதவீதம் மாவட்டத்தில் உறுதி"
    ],
    "hi": [
      "दिव्यांग ID/UDID; बौद्धिक श्रेणी के लिए सरकारी चिकित्सक प्रमाण",
      "पासपोर्ट फोटो, आधार, राशन",
      "बौद्धिक श्रेणी में अभिभावक/व्यक्ति संयुक्त पासबुक; अन्य सूचीबद्ध श्रेणियों में बचत पासबुक",
      "मौजूदा राजस्व भत्ता और सही प्रमाणित प्रतिशत अधिकारी से जाँचें"
    ]
  },
  "verification": {
    "en": "certified category/percentage and whether other allowances overlap",
    "ta": "சான்றளிக்கப்பட்ட மாற்றுத்திறன் வகை/சதவீதம், பிற உதவி விதிகள்",
    "hi": "प्रमाणित दिव्यांग श्रेणी/प्रतिशत और अन्य भत्ते"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-high-support-caregiver",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
  "statusSourceUrl": "https://www.scd.tn.gov.in/pdf/wdap_e_pn_2025_26.pdf#page=63",
  "documentsSourceUrl": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
  "aliases": [],
  "name": {
    "en": "High Support Needs Caregiver Allowance",
    "ta": "உயர் உதவி தேவைப்படும் மாற்றுத்திறனாளி பராமரிப்பாளர் உதவி",
    "hi": "उच्च सहायता आवश्यकता देखभालकर्ता भत्ता"
  },
  "description": {
    "en": "₹1,000/month for eligible caregiver of assessed high-support-needs person. Erode also specifies current ₹2,000 maintenance and medical recommendation for a helper.",
    "ta": "மதிப்பீடு செய்யப்பட்ட உயர் உதவித் தேவை பராமரிப்பாளருக்கு மாதம் ₹1,000. ஈரோடு நடப்பு ₹2,000 பராமரிப்பு, மருத்துவ உதவியாளர் பரிந்துரை குறிப்பிடுகிறது.",
    "hi": "आकलित उच्च सहायता आवश्यकता देखभालकर्ता हेतु ₹1,000 मासिक। ईरोड वर्तमान ₹2,000 रखरखाव व सहायक चिकित्सा अनुशंसा भी निर्दिष्ट करता है।"
  },
  "apply": {
    "en": [
      "Contact your District Differently Abled Welfare Officer for assessment and current eligibility.",
      "Submit prescribed form and evidence in person; Erode lists offline submission."
    ],
    "ta": [
      "மாவட்ட மாற்றுத்திறனாளிகள் நல அலுவலரை மதிப்பீடு/தகுதிக்காக அணுகவும்.",
      "உரிய படிவம்/ஆதாரத்தை நேரில் சமர்ப்பிக்கவும்; ஈரோட்டில் நேரடி வழி."
    ],
    "hi": [
      "आकलन व पात्रता हेतु जिला अधिकारी से संपर्क करें।",
      "फॉर्म व प्रमाण सीधे कार्यालय में दें; ईरोड में ऑफलाइन मार्ग।"
    ]
  },
  "documents": {
    "en": [
      "Disability ID and passport photograph",
      "Aadhaar and ration card; savings bank passbook",
      "Confirm medical team/assessment board recommendation for a helper and current maintenance allowance proof"
    ],
    "ta": [
      "மாற்றுத்திறன் அட்டை, படம்",
      "ஆதார், குடும்ப அட்டை, சேமிப்பு வங்கி புத்தகம்",
      "ஒரு உதவியாளர் மருத்துவ/மதிப்பீட்டுக் குழு பரிந்துரை, நடப்பு பராமரிப்பு உதவி ஆதாரம் உறுதி"
    ],
    "hi": [
      "दिव्यांग ID और फोटो",
      "आधार, राशन कार्ड, बचत पासबुक",
      "सहायक हेतु चिकित्सा/आकलन बोर्ड अनुशंसा तथा मौजूदा भत्ता प्रमाण की पुष्टि"
    ]
  },
  "verification": {
    "en": "high support assessment, care needs and district verification",
    "ta": "உயர் உதவி தேவை மதிப்பீடு, பராமரிப்பு, மாவட்ட சரிபார்ப்பு",
    "hi": "उच्च सहायता आकलन, देखभाल की जरूरत और जिला सत्यापन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-air-bed-support",
  "state": "tamil_nadu",
  "category": "health",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
  "statusSourceUrl": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
  "documentsSourceUrl": "https://erode.nic.in/department-for-welfare-of-the-differently-abled/",
  "aliases": [],
  "name": {
    "en": "Air Bed Assistance for Bedridden Spinal Cord Injury",
    "ta": "படுத்த படுக்கையான முதுகுத் தண்டு காயமுற்றோருக்கு ஏர் பெட் உதவி",
    "hi": "बिस्तर पर निर्भर रीढ़ की चोट के लिए एयर बेड सहायता"
  },
  "description": {
    "en": "District disability welfare guidance lists ₹6,000 assistance for eligible bedridden persons with spinal cord injury, valid UDID and disability welfare board membership.",
    "ta": "படுத்த படுக்கையான தகுதியான முதுகுத் தண்டு காயமுற்றவர்களுக்கு ₹6,000 உதவி; செல்லுபடியாகும் UDID மற்றும் மாற்றுத்திறனாளர் நல வாரிய உறுப்பினர் பதிவு தேவை.",
    "hi": "जिला दिव्यांग कल्याण मार्गदर्शन में बिस्तर पर निर्भर पात्र रीढ़ की चोट वाले व्यक्ति को ₹6,000 सहायता; वैध UDID और कल्याण बोर्ड सदस्यता."
  },
  "apply": {
    "en": [
      "Confirm spinal cord injury and bedridden status with your district welfare office.",
      "Collect and submit the prescribed air-bed assistance form at the district office."
    ],
    "ta": [
      "முதுகுத்தண்டு காயம் மற்றும் படுத்த படுக்கையான நிலையை அலுவலகத்தில் உறுதி.",
      "மாவட்ட அலுவலகத்தில் ஏர் பெட் உதவிப் படிவம் பெற்று சமர்ப்பிக்கவும்."
    ],
    "hi": [
      "जिला कार्यालय से रीढ़ की चोट व बिस्तर पर निर्भर स्थिति की पुष्टि।",
      "जिला कार्यालय में एयर बेड सहायता फॉर्म लेकर जमा करें।"
    ]
  },
  "documents": {
    "en": [
      "National disability identity card / UDID",
      "Differently Abled Welfare Board membership ID",
      "Ration card and Aadhaar copies"
    ],
    "ta": [
      "தேசிய மாற்றுத்திறன் அட்டை/UDID",
      "மாற்றுத்திறனாளிகள் நல வாரிய உறுப்பினர் அட்டை",
      "குடும்ப அட்டை, ஆதார் நகல்"
    ],
    "hi": [
      "राष्ट्रीय दिव्यांग ID/UDID",
      "दिव्यांग कल्याण बोर्ड सदस्यता ID",
      "राशन कार्ड और आधार प्रतियाँ"
    ]
  },
  "verification": {
    "en": "bedridden status, spinal cord injury, UDID and membership",
    "ta": "படுக்கை நிலை, முதுகுத் தண்டு காயம், UDID, உறுப்பினர்",
    "hi": "बिस्तर पर निर्भरता, रीढ़ की चोट, UDID और सदस्यता"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-innuyir-kaappom-48",
  "state": "tamil_nadu",
  "category": "health",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://www.cmchistn.com/services/nk48-article",
  "statusSourceUrl": "https://docs.cmchistn.com/circular/G.O.%20%28D%29%20No.1110%20Innuyir%20Kappom-%20Nammai%20Kakkum%2048%20Extended%20the%20scheme%20under%20assurance%20mode%20for%20policy%20Year%202025-2027.pdf#page=1",
  "documentsSourceUrl": "https://docs.cmchistn.com/circular/G.O.%20%28D%29%20No.1110%20Innuyir%20Kappom-%20Nammai%20Kakkum%2048%20Extended%20the%20scheme%20under%20assurance%20mode%20for%20policy%20Year%202025-2027.pdf#page=1",
  "aliases": [],
  "name": {
    "en": "Innuyir Kaappom – Nammai Kaakkum 48",
    "ta": "இன்னுயிர் காப்போம் – நம்மைக் காக்கும் 48",
    "hi": "इन्नुयिर काप्पोम – नम्मै काक्कुम 48"
  },
  "description": {
    "en": "Road traffic accident victims within Tamil Nadu are covered in the first 48 hours, regardless of whether they hold CMCHIS card. Scheme covers approved care for the accident; do not infer from age, occupation or income. Cashless coverage up to ₹2 lakh per individual for the 101 designated damage-control treatment procedures at empanelled hospitals. A medical team assesses the applicable procedure; not ₹2 lakh cash or unlimited treatment. Government order dated 7 October 2025 extended the assurance policy period from 11 January 2025 through 10 January 2027. This administrative policy period is not a patient application deadline. Check subsequent orders after 10 January 2027.",
    "ta": "தமிழகத்தில் சாலை விபத்தில் பாதிக்கப்பட்டவருக்கு முதல் 48 மணிநேரத்தில் CMCHIS அட்டை இருந்தாலும் இல்லாவிட்டாலும் திட்டம் பொருந்தும். விபத்திற்கான அங்கீகரிக்கப்பட்ட சிகிச்சை; வயது/தொழில்/வருமானத்தை வைத்து ஊகிக்க வேண்டாம். இணைந்த மருத்துவமனைகளில் நிர்ணயிக்கப்பட்ட 101 அவசர சிகிச்சை முறைகளுக்கு நபருக்கு அதிகபட்சம் ₹2 லட்சம் பணமில்லா சிகிச்சை. பொருந்தும் முறையை மருத்துவக் குழு தீர்மானிக்கும்; ₹2 லட்சம் பணம் அல்லது வரம்பில்லா சிகிச்சை அல்ல. 7 அக்டோபர் 2025 அரசாணை 11 ஜனவரி 2025 முதல் 10 ஜனவரி 2027 வரை திட்டக் காப்புறுதி காலத்தை நீட்டித்தது. இது நோயாளர் விண்ணப்ப முடிவு தேதி அல்ல; 10 ஜனவரி 2027க்குப் பின் புதிய அரசாணை உறுதி.",
    "hi": "तमिलनाडु में सड़क दुर्घटना पीड़ितों को पहले 48 घंटे CMCHIS कार्ड हो या न हो शामिल। दुर्घटना के स्वीकृत इलाज हेतु; आयु, पेशा, आय से अनुमान नहीं। सूचीबद्ध अस्पतालों में 101 निर्धारित उपचार प्रक्रियाओं के लिए प्रति व्यक्ति ₹2 लाख तक नकदरहित कवर। चिकित्सक उपयुक्त प्रक्रिया तय करता है; ₹2 लाख नकद या असीमित इलाज नहीं। 7 अक्टूबर 2025 आदेश ने आश्वासन अवधि 11 जनवरी 2025 से 10 जनवरी 2027 तक बढ़ाई। यह मरीज आवेदन अंतिम तारीख नहीं; उसके बाद नए आदेश जाँचें।"
  },
  "apply": {
    "en": [
      "In an emergency call 108 or seek immediate emergency care; do not delay for an application or documents. Ask the empanelled hospital’s scheme desk to process eligible treatment under the official scheme.",
      "Use the official NK-48 hospital list to identify participating government or private hospitals. Seek immediate emergency medical care rather than waiting for a scheme application or document collection.",
      "Government order dated 7 October 2025 extended the assurance policy period from 11 January 2025 through 10 January 2027. This administrative policy period is not a patient application deadline. Check subsequent orders after 10 January 2027."
    ],
    "ta": [
      "அவசரநிலையில் 108 அழைக்கவும் அல்லது உடனடி அவசர சிகிச்சையை நாடுங்கள்; ஆவணம்/விண்ணப்பத்திற்காக தாமதிக்க வேண்டாம். இணைந்த மருத்துவமனை திட்ட மையத்தில் உதவி உறுதிசெய்யுங்கள்.",
      "இணைந்த அரசு/தனியார் மருத்துவமனையை அரசு NK-48 பட்டியலில் கண்டறியுங்கள். திட்ட மனு அல்லது ஆவணத்துக்காக காத்திருக்காமல் உடனடி அவசர சிகிச்சை பெறுங்கள்.",
      "7 அக்டோபர் 2025 அரசாணை 11 ஜனவரி 2025 முதல் 10 ஜனவரி 2027 வரை திட்டக் காப்புறுதி காலத்தை நீட்டித்தது. இது நோயாளர் விண்ணப்ப முடிவு தேதி அல்ல; 10 ஜனவரி 2027க்குப் பின் புதிய அரசாணை உறுதி."
    ],
    "hi": [
      "आपात स्थिति में 108 पर कॉल करें या तत्काल आपात देखभाल लें; फॉर्म या दस्तावेज़ के लिए देरी न करें। सूचीबद्ध अस्पताल के योजना डेस्क से पात्र उपचार प्रक्रिया करवाएँ.",
      "भाग लेने वाले सरकारी/निजी अस्पताल आधिकारिक NK-48 सूची से देखें। योजना आवेदन या कागज़ के लिए जरूरी आपात देखभाल न टालें।",
      "7 अक्टूबर 2025 आदेश ने आश्वासन अवधि 11 जनवरी 2025 से 10 जनवरी 2027 तक बढ़ाई। यह मरीज आवेदन अंतिम तारीख नहीं; उसके बाद नए आदेश जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "CMCHIS insurance card is expressly not required for accident coverage. The policy extension is not a universal patient document checklist. Hospital can confirm needed incident/identity details without delaying urgent care; never ask for insurance credentials in JanMitra."
    ],
    "ta": [
      "விபத்து உதவிக்கு CMCHIS அட்டை கட்டாயமில்லை. நீட்டிப்பு அரசாணை முழு நோயாளர் ஆவணப் பட்டியல் அல்ல. அவசர சிகிச்சையைத் தாமதிக்காமல் சம்பவ/அடையாள விவரத்தை மருத்துவமனையில் உறுதி; JanMitraவில் காப்பீட்டு அடையாளம் கேட்க வேண்டாம்."
    ],
    "hi": [
      "दुर्घटना कवर के लिए CMCHIS कार्ड जरूरी नहीं। नीति विस्तार मरीज दस्तावेजों की पूरी सूची नहीं। जरूरी देखभाल बिना देरी अस्पताल घटना/पहचान विवरण जाँच सकता है; JanMitra में बीमा पहचान न माँगें।"
    ]
  },
  "verification": {
    "en": "road accident in Tamil Nadu, participating facility and treatment coverage",
    "ta": "தமிழக சாலை விபத்து, இணைந்த மருத்துவமனை, சிகிச்சை வரம்பு",
    "hi": "तमिलनाडु सड़क दुर्घटना, सहभागी अस्पताल और उपचार कवरेज"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-makkalai-thedi-maruthuvam",
  "state": "tamil_nadu",
  "category": "health",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://nhm.tn.gov.in/makkal-thedi-maruthuvam/",
  "statusSourceUrl": "https://nhm.tn.gov.in/makkal-thedi-maruthuvam/",
  "documentsSourceUrl": "https://nhm.tn.gov.in/makkal-thedi-maruthuvam/",
  "aliases": [
    "makkal thedi",
    "மக்கள் தேடி மருத்துவம்"
  ],
  "name": {
    "en": "Makkalai Thedi Maruthuvam",
    "ta": "மக்களைத் தேடி மருத்துவம்",
    "hi": "मक्कलाई थेडी मरुथुवम"
  },
  "description": {
    "en": "Doorstep health programme. Eligible hypertension/diabetes patients aged 45+ can receive medicine delivery; healthcare-team assessment determines home physiotherapy, palliative or CAPD services.",
    "ta": "வீட்டுக்கே மருத்துவச் சேவை. தகுதியான 45 வயது மேற்பட்ட ரத்த அழுத்தம்/சர்க்கரை நோயாளிகளுக்கு மருந்து வழங்கல்; வீட்டு இயற்பயிற்சி, நோய்த்தணிப்பு அல்லது CAPD சேவை மருத்துவக் குழு மதிப்பீட்டின்படி.",
    "hi": "घर तक स्वास्थ्य कार्यक्रम। पात्र 45+ उच्च रक्तचाप/मधुमेह रोगियों को दवा आपूर्ति; फिजियोथेरेपी, पैलिएटिव या CAPD के लिए स्वास्थ्य दल आकलन करता है."
  },
  "apply": {
    "en": [
      "Contact your local PHC or health volunteer and ask for an assessment under the programme. A healthcare professional determines appropriate services; age alone does not establish eligibility."
    ],
    "ta": [
      "அருகிலுள்ள ஆரம்ப சுகாதார நிலையம் அல்லது சுகாதார தன்னார்வலரை அணுகி இத்திட்ட மதிப்பீட்டைக் கேளுங்கள். மருத்துவ நிபுணர் தகுதியான சேவையைத் தீர்மானிப்பார்; வயது மட்டும் தகுதி அல்ல."
    ],
    "hi": [
      "स्थानीय PHC या स्वास्थ्य स्वयंसेवक से कार्यक्रम के अंतर्गत आकलन माँगें। स्वास्थ्य पेशेवर उचित सेवा तय करते हैं; केवल आयु पात्रता नहीं."
    ]
  },
  "documents": {
    "en": [
      "Contact the PHC or local health volunteer for assessment. The programme portal is used by health staff, not a citizen grant application. No universal document checklist is published; existing medical records may help, confirm with the team."
    ],
    "ta": [
      "மதிப்பீட்டுக்கு PHC அல்லது உள்ளூர் சுகாதாரத் தன்னார்வலரை அணுகுங்கள். திட்டத் தளம் சுகாதார ஊழியர்களுக்கானது, குடிமக்கள் நிதி விண்ணப்பம் அல்ல. பொதுப் பட்டியல் இல்லை; மருத்துவப் பதிவுகள் உதவலாம், குழுவிடம் கேளுங்கள்."
    ],
    "hi": [
      "आकलन के लिए PHC या स्थानीय स्वयंसेवक से संपर्क करें। कार्यक्रम पोर्टल स्वास्थ्यकर्मियों के लिए है, नागरिक अनुदान आवेदन नहीं। सार्वभौमिक सूची नहीं; चिकित्सा रिकॉर्ड सहायक हो सकते हैं, दल से पूछें।"
    ]
  },
  "verification": {
    "en": "clinical condition, age where relevant, locality and professional assessment",
    "ta": "மருத்துவ நிலை, பொருந்தும் வயது, பகுதி, நிபுணர் மதிப்பீடு",
    "hi": "चिकित्सीय स्थिति, लागू आयु, स्थान और पेशेवर आकलन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-padham-paadhukappom",
  "state": "tamil_nadu",
  "category": "health",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://nhm.tn.gov.in/padham-paadhukappom-thittam/",
  "statusSourceUrl": "https://nhm.tn.gov.in/padham-paadhukappom-thittam/",
  "documentsSourceUrl": "https://nhm.tn.gov.in/padham-paadhukappom-thittam/",
  "aliases": [],
  "name": {
    "en": "Padham Paadhukappom Thittam",
    "ta": "பாதம் பாதுகாப்போம் திட்டம்",
    "hi": "पाधम पाधुकाप्पोम योजना"
  },
  "description": {
    "en": "Diabetic foot screening, referral and clinical care for people with diabetes. NHM lists specialist referral and tertiary government hospital treatment pathways; not a blanket cash subsidy.",
    "ta": "சர்க்கரை நோயாளிகளுக்கு பாத பரிசோதனை, பரிந்துரை மற்றும் சிகிச்சை. NHM சிறப்பு மருத்துவப் பரிந்துரை, அரசு உயர் மருத்துவமனை சிகிச்சையை விவரிக்கிறது; பொதுவான பண உதவியல்ல.",
    "hi": "मधुमेह रोगियों के लिए पैर स्क्रीनिंग, रेफरल और क्लिनिकल देखभाल। NHM विशेषज्ञ रेफरल व सरकारी उच्च अस्पताल उपचार का मार्ग बताता है; सार्वभौमिक नकद सहायता नहीं."
  },
  "apply": {
    "en": [
      "Ask your PHC or diabetes clinic for foot screening and referral under the programme. Follow clinician assessment; if urgent symptoms are present, seek timely medical care rather than waiting for scheme paperwork."
    ],
    "ta": [
      "உங்கள் PHC அல்லது சர்க்கரை நோய் மருத்துவமனையில் பாதப் பரிசோதனை மற்றும் பரிந்துரை கேளுங்கள். மருத்துவ ஆலோசனையைப் பின்பற்றுங்கள்; அவசர அறிகுறி இருந்தால் திட்ட ஆவணத்திற்காக காத்திருக்காமல் சிகிச்சை பெறுங்கள்."
    ],
    "hi": [
      "PHC या मधुमेह क्लिनिक में पैर स्क्रीनिंग और रेफरल पूछें। चिकित्सकीय आकलन का पालन करें; आपात लक्षण में कागज़ी कार्रवाई की प्रतीक्षा न करें."
    ]
  },
  "documents": {
    "en": [
      "Ask a PHC or diabetes clinic for screening and referral. The programme page has no universal application checklist; confirm any existing medical records needed with the facility. Do not wait for scheme paperwork when care is urgent."
    ],
    "ta": [
      "PHC அல்லது சர்க்கரை நோய் மருத்துவமனையில் பரிசோதனை, பரிந்துரை கேளுங்கள். பொதுவான விண்ணப்ப ஆவணப் பட்டியல் இல்லை; மருத்துவப் பதிவுத் தேவையை உறுதி செய்யுங்கள். அவசர சிகிச்சையை ஆவணத்துக்காக தாமதிக்க வேண்டாம்."
    ],
    "hi": [
      "PHC या मधुमेह क्लिनिक से स्क्रीनिंग और रेफरल लें। सार्वभौमिक आवेदन सूची नहीं; चिकित्सा रिकॉर्ड संस्थान से जाँचें। जरूरी देखभाल कागज़ों के लिए न टालें।"
    ]
  },
  "verification": {
    "en": "diabetes, clinical screening and referral",
    "ta": "சர்க்கரை நோய், மருத்துவப் பரிசோதனை, பரிந்துரை",
    "hi": "मधुमेह, क्लिनिकल स्क्रीनिंग और रेफरल"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-fishing-ban-relief",
  "state": "tamil_nadu",
  "category": "agriculture",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://kanniyakumari.nic.in/welfare-assistance-schemes-for-fishermen-p-r-no-32/",
  "statusSourceUrl": "https://kanniyakumari.nic.in/welfare-assistance-schemes-for-fishermen-p-r-no-32/",
  "documentsSourceUrl": "https://tnesevai.tn.gov.in/Citizen/Pages/ServiceList.aspx",
  "aliases": [],
  "name": {
    "en": "Tamil Nadu Fishing Ban Relief",
    "ta": "தமிழ்நாடு மீன்பிடித் தடைக்கால நிவாரணம்",
    "hi": "तमिलनाडु मछली पकड़ने पर प्रतिबंध राहत"
  },
  "description": {
    "en": "2026 Kanniyakumari district disbursement confirms ₹8,000 per eligible marine fishing family. Seasonal east coast ban April 15–June 14; west coast June 1–July 31. December is outside that seasonal period; confirm upcoming cycle and eligibility.",
    "ta": "2026 கன்னியாகுமரி மாவட்ட வழங்கல் தகுதியான கடல் மீனவர் குடும்பத்திற்கு ₹8,000 என உறுதிப்படுத்துகிறது. கிழக்கு கரை ஏப்ரல் 15–ஜூன் 14; மேற்கு கரை ஜூன் 1–ஜூலை 31. அடுத்த காலம்/தகுதியை உறுதிசெய்யுங்கள்.",
    "hi": "2026 कन्याकुमारी जिला वितरण पात्र समुद्री मछुआरा परिवार को ₹8,000 पुष्टि करता है। पूर्वी तट 15 अप्रैल–14 जून, पश्चिमी तट 1 जून–31 जुलाई; अगली अवधि और पात्रता जाँचें."
  },
  "apply": {
    "en": [
      "Contact the local fisheries cooperative and Assistant Director of Fisheries. Verify active marine fishing/membership records and current seasonal registration; use e-Sevai ADF-203 if directed."
    ],
    "ta": [
      "உள்ளூர் மீனவர் கூட்டுறவு மற்றும் மீன்வள உதவி இயக்குநரை அணுகி கடல் மீன்பிடி/உறுப்பினர் பதிவு, நடப்பு காலப் பதிவை சரிபார்க்கவும்; அறிவுறுத்தப்பட்டால் இ-சேவை ADF-203."
    ],
    "hi": [
      "स्थानीय मछुआरा सहकारी और सहायक मत्स्य निदेशक से सक्रिय समुद्री मत्स्य/सदस्यता और वर्तमान मौसमी पंजीकरण जाँचें; निर्देश मिलने पर ई-सेवई ADF-203."
    ]
  },
  "documents": {
    "en": [
      "Official e-Sevai list includes photo, smart ration card, first bank passbook page, cooperative passbook with photo, voter card, biometric ID, Aadhaar and differing address proof. Confirm current fee and checklist. Never enter IDs here."
    ],
    "ta": [
      "இ-சேவை பட்டியலில் புகைப்படம், ஸ்மார்ட் குடும்ப அட்டை, வங்கி முதல் பக்கம், புகைப்படத்துடன் கூட்டுறவு புத்தகம், வாக்காளர்/பயோமெட்ரிக் அட்டை, ஆதார், மாறுபட்ட முகவரிச் சான்று. நடப்பு கட்டணம்/பட்டியல் கேளுங்கள்; இங்கு அடையாள எண்கள் வேண்டாம்."
    ],
    "hi": [
      "ई-सेवई सूची में फोटो, स्मार्ट राशन कार्ड, बैंक पासबुक प्रथम पृष्ठ, फोटोयुक्त सहकारी पासबुक, मतदाता/बायोमेट्रिक ID, आधार, अलग पता प्रमाण। वर्तमान शुल्क और सूची जाँचें; यहाँ ID न डालें."
    ]
  },
  "verification": {
    "en": "active marine fisher, cooperative membership and season",
    "ta": "செயலில் உள்ள கடல் மீனவர், கூட்டுறவு உறுப்பினர், தடைக்காலம்",
    "hi": "सक्रिय समुद्री मछुआरा, सहकारी सदस्यता और मौसम"
  },
  "verifiedOn": "2026-12-22"
},
{
  "id": "tn-uzhavar-incapacity",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://cra.tn.gov.in/CM_UPT_t.php",
  "statusSourceUrl": "https://cra.tn.gov.in/CM_UPT_t.php",
  "documentsSourceUrl": "https://landreforms.tn.gov.in/DATA/Exe_Instruction.pdf#page=3",
  "aliases": [],
  "name": {
    "en": "CM Uzhavar Protection Temporary Incapacity Assistance",
    "ta": "முதலமைச்சரின் உழவர் பாதுகாப்பு தற்காலிக இயலாமை உதவி",
    "hi": "मुख्यमंत्री उझावर सुरक्षा अस्थायी अक्षमता सहायता"
  },
  "description": {
    "en": "Registered eligible agricultural/allied labourers or qualified small cultivators temporarily unable to work due to a covered documented condition may receive ₹1,000/month; confirm membership, incapacity and relevant rules.",
    "ta": "பதிவுசெய்யப்பட்ட தகுதியான விவசாய/சார்ந்த தொழிலாளர்கள் அல்லது தகுதி சிறு விவசாயிகள் அங்கீகரிக்கப்பட்ட மருத்துவ காரணமாக தற்காலிகமாக வேலை செய்ய முடியாவிட்டால் மாதம் ₹1,000; உறுப்பினர்/இயலாமை விதிகள் பொருந்தும்.",
    "hi": "पंजीकृत पात्र कृषि/संबद्ध मजदूर या पात्र छोटे कृषक, कवर प्रमाणित रोग/चोट से अस्थायी रूप से काम न कर पाने पर ₹1,000/माह; सदस्यता और अक्षमता नियम जाँचें."
  },
  "apply": {
    "en": [
      "Take membership proof and medical records to Government Medical Officer for prescribed certificate.",
      "Submit claim and certificate through VAO/RI or directly to Special Tahsildar for Social Security.",
      "Confirm sanction period and later review; only approved certified period is covered."
    ],
    "ta": [
      "உறுப்பினர் ஆதாரம், மருத்துவப் பதிவுடன் அரசு மருத்துவ அலுவலரிடம் உரிய சான்று பெறவும்.",
      "VAO/RI அல்லது சமூகப் பாதுகாப்பு சிறப்பு வட்டாட்சியரிடம் மனு, சான்று சமர்ப்பிக்கவும்.",
      "ஒப்புதல் காலம், பிந்தைய பரிசீலனை உறுதி; சான்றளித்த ஒப்புதல் காலம் மட்டுமே."
    ],
    "hi": [
      "सदस्य प्रमाण और चिकित्सा रिकॉर्ड से सरकारी डॉक्टर का निर्धारित प्रमाण लें।",
      "VAO/RI या सामाजिक सुरक्षा विशेष तहसीलदार को दावा और प्रमाण दें।",
      "मंजूरी अवधि और बाद की समीक्षा की पुष्टि; केवल प्रमाणित पात्र अवधि।"
    ]
  },
  "documents": {
    "en": [
      "CMUPT membership token/identity card copy",
      "Prescribed certificate from Government Medical Officer with period of incapacity",
      "Private-treatment medical records if applicable, for government doctor review",
      "Ask VAO about any additional payment identity/account evidence; do not share it in JanMitra"
    ],
    "ta": [
      "CMUPT உறுப்பினர் டோக்கன்/அட்டை நகல்",
      "இயலாமை காலம் குறிப்பிட்ட அரசு மருத்துவ அலுவலர் சான்று",
      "தனியார் சிகிச்சை பதிவுகள் பொருந்தினால் அரசு மருத்துவர் மதிப்பீட்டிற்கு",
      "கூடுதல் வங்கி/அடையாள ஆதாரத்தை VAOவிடம் உறுதி; இங்கு பகிர வேண்டாம்"
    ],
    "hi": [
      "CMUPT सदस्य टोकन/ID प्रति",
      "अक्षमता अवधि सहित सरकारी चिकित्सा अधिकारी प्रमाण",
      "निजी उपचार रिकॉर्ड लागू हो तो सरकारी डॉक्टर समीक्षा हेतु",
      "अतिरिक्त खाता/पहचान प्रमाण VAO से जाँचें; JanMitra में न दें"
    ]
  },
  "verification": {
    "en": "registered main member, occupation/cultivation and documented temporary incapacity",
    "ta": "பதிவு உறுப்பினர், தொழில்/பயிரிடுதல், மருத்துவ இயலாமை",
    "hi": "पंजीकृत सदस्य, पेशा/खेती और प्रमाणित अस्थायी अक्षमता"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-uzhavar-dependent-education",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://cra.tn.gov.in/CM_UPT_t.php",
  "statusSourceUrl": "https://cra.tn.gov.in/CM_UPT_t.php",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
  "aliases": [],
  "name": {
    "en": "CM Uzhavar Protection Dependent Education Assistance",
    "ta": "முதலமைச்சரின் உழவர் பாதுகாப்பு சார்பாளர் கல்வி உதவி",
    "hi": "मुख्यमंत्री उझावर सुरक्षा आश्रित शिक्षा सहायता"
  },
  "description": {
    "en": "Eligible registered dependants of Uzhavar Protection members in ITI/polytechnic through PG professional studies may receive course-specific assistance of ₹1,250–₹6,750/year. Department rules allow assistance even with other scholarships.",
    "ta": "உழவர் பாதுகாப்பு உறுப்பினர்களின் பதிவு சார்பாளர்கள் ITI/பாலிடெக்னிக் முதல் தொழில்முறை முதுகலை வரை படிப்புக்கு ஏற்ப ஆண்டுக்கு ₹1,250–₹6,750 உதவி; பிற உதவித்தொகை பெற்றாலும் விதிப்படி கிடைக்கலாம்.",
    "hi": "उझावर सुरक्षा सदस्यों के पंजीकृत पात्र आश्रितों को ITI/पॉलिटेक्निक से PG व्यावसायिक शिक्षा तक पाठ्यक्रम अनुसार ₹1,250–₹6,750/वर्ष; अन्य छात्रवृत्ति होने पर भी विभागीय नियमों के तहत सहायता संभव."
  },
  "apply": {
    "en": [
      "Verify main member and dependent status, course and current rate with VAO.",
      "File the education claim with VAO/RI/taluk within six months of academic year start as prescribed in GO 255; ask about late claim process if needed."
    ],
    "ta": [
      "முதன்மை/சார்பாளர் பதிவு, படிப்பு, நடப்பு தொகை VAO உறுதி.",
      "GO255ப்படி கல்வியாண்டு தொடங்கிய 6 மாதத்தில் VAO/RI/வட்டத்தில் மனு; தேவைப்பட்டால் தாமத மனு வழி கேளுங்கள்."
    ],
    "hi": [
      "VAO से मुख्य/आश्रित पंजीकरण, पाठ्यक्रम, दर जाँचें।",
      "GO 255 अनुसार शैक्षणिक वर्ष शुरू होने के छह माह में VAO/RI/तालुक में दावा; विलंब प्रक्रिया पूछें।"
    ]
  },
  "documents": {
    "en": [
      "CMUPT member card and registered dependent relationship/course proof as confirmed by VAO",
      "General CMUPT service: applicant photo, Aadhaar and consent, ration/address proof, self-declaration, bank passbook and ID",
      "Ask for education-specific current bonafide/course, hostel and dependent records; complete list not verified"
    ],
    "ta": [
      "CMUPT அட்டை; பதிவு சார்பாளர் உறவு/படிப்பு ஆதாரம் VAO உறுதி",
      "பொது CMUPT சேவை: படம், ஆதார்/ஒப்புதல், குடும்ப அட்டை/முகவரி, உறுதிமொழி, வங்கி புத்தகம், அடையாளம்",
      "கல்விக்கான நடப்பு பயிலும்/படிப்பு, விடுதி, சார்பாளர் ஆதாரப் பட்டியல் உறுதி"
    ],
    "hi": [
      "CMUPT कार्ड, पंजीकृत आश्रित संबंध/पाठ्यक्रम प्रमाण VAO से जाँचें",
      "सामान्य CMUPT सेवा: फोटो, आधार/सहमति, राशन/पता, घोषणा, बैंक पासबुक और ID",
      "शिक्षा हेतु वर्तमान बोनाफाइड/पाठ्यक्रम, छात्रावास व आश्रित रिकॉर्ड सूची जाँचें"
    ]
  },
  "verification": {
    "en": "Uzhavar registered member and dependent relationship/course",
    "ta": "உழவர் பதிவு உறுப்பினர், சார்பாளர் உறவு/படிப்பு",
    "hi": "उझावर पंजीकृत सदस्य और आश्रित संबंध/पाठ्यक्रम"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-disability-student-scholarship",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://cuddalore.nic.in/notice/students-with-disabilities-in-cuddalore-district-can-apply-for-educational-scholarships/",
  "statusSourceUrl": "https://cdn.s3waas.gov.in/s3a96b65a721e561e1e3de768ac819ffbb/uploads/2026/08/17863437172512.pdf",
  "documentsSourceUrl": "https://cdn.s3waas.gov.in/s3a96b65a721e561e1e3de768ac819ffbb/uploads/2026/08/17863437172512.pdf",
  "aliases": [],
  "name": {
    "en": "Tamil Nadu State Scholarship for Students with Disabilities",
    "ta": "மாற்றுத்திறனாளி மாணவர்களுக்கான மாநில கல்வி உதவித்தொகை",
    "hi": "तमिलनाडु दिव्यांग छात्र राज्य छात्रवृत्ति"
  },
  "description": {
    "en": "Annual scholarship classes 1–5 ₹2,000, 6–8 ₹6,000, 9–12/ITI/diploma ₹8,000, UG ₹12,000, PG ₹14,000. Cuddalore e-Sevai intake by 31 Jan 2027; other districts confirm.",
    "ta": "ஆண்டு உதவி 1–5 ₹2,000; 6–8 ₹6,000; 9–12/ITI/டிப்ளமா ₹8,000; UG ₹12,000; PG ₹14,000. கடலூர் இ-சேவை 31 ஜனவரி 2027; பிற மாவட்டம் உறுதி.",
    "hi": "वार्षिक कक्षा 1–5 ₹2,000; 6–8 ₹6,000; 9–12/ITI/डिप्लोमा ₹8,000; UG ₹12,000; PG ₹14,000। कुड्डालोर ई-सेवई 31 जनवरी 2027; अन्य जिला पुष्टि।"
  },
  "apply": {
    "en": [
      "Confirm class/course and district intake with the institution or district office.",
      "Cuddalore: apply by 31 Jan 2027 through e-Sevai centre or the state portal linked in notice; other districts confirm dates."
    ],
    "ta": [
      "படிப்பு/மாவட்ட நடப்பு காலத்தை நிறுவனம்/அலுவலகத்தில் உறுதி.",
      "கடலூர்: 31 ஜனவரி 2027க்குள் இ-சேவை/அறிவிப்பின் அரசு தளம்; பிற மாவட்ட தேதி உறுதி."
    ],
    "hi": [
      "संस्थान/जिला कार्यालय से श्रेणी और आवेदन अवधि जाँचें।",
      "कुड्डालोर: 31 जनवरी 2027 तक ई-सेवई/सूचना के सरकारी पोर्टल; अन्य जिले तारीख जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "National disability ID all pages with medical certificate and UDID",
      "2026–27 institution bonafide certificate",
      "Previous annual pass marksheet for students above class 9",
      "Family card, Aadhaar and bank passbook for official application"
    ],
    "ta": [
      "தேசிய மாற்றுத்திறன் அட்டை அனைத்து பக்கங்கள், மருத்துவச் சான்று, UDID",
      "2026–27 பயிலும் சான்று",
      "9ஆம் வகுப்புக்கு மேல் முந்தைய ஆண்டு தேர்ச்சி மதிப்பெண்",
      "அரசு விண்ணப்பத்திற்கான குடும்ப அட்டை, ஆதார், வங்கி புத்தகம்"
    ],
    "hi": [
      "राष्ट्रीय दिव्यांग ID सभी पृष्ठ, चिकित्सा प्रमाण, UDID",
      "2026–27 संस्था बोनाफाइड",
      "कक्षा 9 से ऊपर पिछली वार्षिक उत्तीर्ण अंकतालिका",
      "सरकारी आवेदन हेतु परिवार कार्ड, आधार, बैंक पासबुक"
    ]
  },
  "verification": {
    "en": "certified disability, class/course, district and current application period",
    "ta": "மாற்றுத்திறன், வகுப்பு/படிப்பு, மாவட்டம், நடப்பு விண்ணப்ப காலம்",
    "hi": "प्रमाणित दिव्यांगता, कक्षा/पाठ्यक्रम, जिला एवं आवेदन अवधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-visual-reader-allowance",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://cuddalore.nic.in/notice/students-with-disabilities-in-cuddalore-district-can-apply-for-educational-scholarships/",
  "statusSourceUrl": "https://cdn.s3waas.gov.in/s3a96b65a721e561e1e3de768ac819ffbb/uploads/2026/08/17863437172512.pdf",
  "documentsSourceUrl": "https://www.scd.tn.gov.in/pdf/schemes/pdf/READERS%20ALLOWANCE%20TO%20VISUALLY%20IMPAIRED%20PERSONS.pdf#page=1",
  "aliases": [],
  "name": {
    "en": "Reader Allowance for Students with Visual Impairment",
    "ta": "பார்வை மாற்றுத்திறனாளி மாணவர் வாசிப்பாளர் உதவித்தொகை",
    "hi": "दृष्टिबाधित छात्रों के लिए रीडर भत्ता"
  },
  "description": {
    "en": "Visually impaired students from class 9: 9–12/ITI/diploma ₹3,000, UG ₹5,000, PG ₹6,000 annually. Separate reader certificate and district office form; confirm reader deadline.",
    "ta": "பார்வை மாற்றுத்திறன் 9ஆம் வகுப்பு முதல்: 9–12/ITI/டிப்ளமா ₹3,000, UG ₹5,000, PG ₹6,000 ஆண்டு. தனி வாசிப்பாளர் சான்று/மாவட்ட படிவம்; கடைசி தேதி உறுதி.",
    "hi": "दृष्टिबाधित छात्र कक्षा 9 से: 9–12/ITI/डिप्लोमा ₹3,000, UG ₹5,000, PG ₹6,000 वार्षिक। अलग रीडर प्रमाण व जिला फॉर्म; अंतिम तिथि जाँचें।"
  },
  "apply": {
    "en": [
      "Collect reader allowance form from District Differently Abled Welfare Office and confirm separate deadline.",
      "Cuddalore: submit the completed reader form and supporting certificates in person at district office."
    ],
    "ta": [
      "மாவட்ட மாற்றுத்திறனாளிகள் நல அலுவலகத்தில் வாசிப்பாளர் படிவம் பெற்று தனி கடைசி தேதி உறுதி.",
      "கடலூர்: வாசிப்பாளர் படிவம்/சான்றுகளை மாவட்ட அலுவலகத்தில் நேரில் சமர்ப்பிக்கவும்."
    ],
    "hi": [
      "जिला कार्यालय से रीडर भत्ता फॉर्म लें और अलग अंतिम तिथि जाँचें।",
      "कुड्डालोर: पूरा रीडर फॉर्म व प्रमाण जिला कार्यालय में सीधे दें।"
    ]
  },
  "documents": {
    "en": [
      "Certificate from the person who reads lessons",
      "Certificate from head of institution",
      "National disability identity card; marks from previous qualifying exam"
    ],
    "ta": [
      "பாடம் வாசிக்கும் வாசிப்பாளரின் சான்று",
      "கல்வி நிறுவனத் தலைவர் சான்று",
      "தேசிய மாற்றுத்திறன் அட்டை, முந்தைய தகுதித் தேர்வு மதிப்பெண்"
    ],
    "hi": [
      "पाठ पढ़ने वाले रीडर का प्रमाण",
      "संस्थान प्रमुख प्रमाण",
      "राष्ट्रीय दिव्यांग ID, पिछली अर्हता परीक्षा अंक"
    ]
  },
  "verification": {
    "en": "visual disability, class/course and district application cycle",
    "ta": "பார்வை மாற்றுத்திறன், படிப்பு, மாவட்ட விண்ணப்ப காலம்",
    "hi": "दृष्टिबाधिता, कक्षा/पाठ्यक्रम और जिला आवेदन अवधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-samathuva-vettu-manai",
  "state": "tamil_nadu",
  "category": "housing",
  "criteria": {
    "maxAnnualIncome": 100000
  },
  "browseOnly": true,
  "officialUrl": "https://tnadw.tn.gov.in/schemes/samathuva-vettu-manai-thittam",
  "statusSourceUrl": "https://tnadw.tn.gov.in/schemes/samathuva-vettu-manai-thittam",
  "documentsSourceUrl": "https://tnadw.tn.gov.in/schemes/samathuva-vettu-manai-thittam",
  "aliases": [
    "samathuva house site",
    "free house site patta"
  ],
  "name": {
    "en": "Samathuva Vettu Manai Thittam",
    "ta": "சமத்துவ வீட்டு மனைத் திட்டம்",
    "hi": "समत्व आवासीय भूमि योजना"
  },
  "description": {
    "en": "Landless and houseless Adi Dravidar/SC or ST people; annual beneficiary income at most ₹1,00,000 (GO 7 of 19 January 2024), uniform across urban and rural areas. No own house or house site and no earlier government free-site benefit. Free house site extent: one cent in municipal corporations, 1.5 cents in municipalities and two cents in rural areas. This is land patta assistance, not an unconditional cash grant.",
    "ta": "நிலமும் வீடும் இல்லாத ஆதிதிராவிடர்/SC அல்லது ST; பயனாளர் ஆண்டு வருமானம் ₹1,00,000க்குள் (19.01.2024 அரசு ஆணை 7), நகர/கிராமம் ஒரே வரம்பு. சொந்த வீடு/மனை அல்லது முன்பு அரசு இலவச மனை பெற்றிருக்கக் கூடாது. மாநகராட்சி 1 சென்ட், நகராட்சி 1.5 சென்ட், கிராமம் 2 சென்ட் இலவச மனை. இது வீட்டுமனைப் பட்டா உதவி; நிபந்தனையற்ற பண உதவி அல்ல.",
    "hi": "भूमिहीन व बेघर आदि द्रविड़/SC या ST; सालाना लाभार्थी आय अधिकतम ₹1,00,000 (19 जनवरी 2024 GO 7), शहर/गाँव समान। अपना घर/प्लॉट या पहले सरकारी मुफ्त प्लॉट का लाभ नहीं। नगर निगम 1 सेंट, नगरपालिका 1.5 सेंट, ग्रामीण क्षेत्र 2 सेंट का मुफ्त प्लॉट। यह भूमि पट्टा सहायता है, बिना शर्त नकद अनुदान नहीं।"
  },
  "apply": {
    "en": [
      "Apply on the official online portal when available, and ask district Adi Dravidar Welfare Office for the current application route. The directorate describes seniority-based processing and issue of house-site pattas to approved applicants; no date for universal intake is guaranteed.",
      "Open the department scheme page; confirm the current district application route.",
      "Register your family on the official portal, submit community and income evidence, select free house-site application."
    ],
    "ta": [
      "அரசு இணையத் தளம் கிடைக்கும்போது விண்ணப்பிக்கவும்; நடப்பு வழியை மாவட்ட ஆதிதிராவிடர் நல அலுவலகத்தில் உறுதி செய்யவும். முன்னுரிமை வரிசைப்படி பரிசீலித்து தகுதியானோருக்கு மனைப் பட்டா; பொதுவான விண்ணப்ப காலம் உறுதி இல்லை.",
      "துறைத் திட்டப் பக்கத்தைத் திறந்து மாவட்ட விண்ணப்ப வழியை உறுதிப்படுத்தவும்.",
      "அரசு தளத்தில் குடும்பத்தைப் பதிவு செய்து சமூக மற்றும் வருமானச் சான்றுகளை வழங்கி இலவச வீட்டுமனைக்கு விண்ணப்பிக்கவும்."
    ],
    "hi": [
      "आधिकारिक ऑनलाइन पोर्टल उपलब्ध होने पर आवेदन करें; जिला आदि द्रविड़ कार्यालय से वर्तमान मार्ग पूछें। वरिष्ठता क्रम से जाँच व पात्र को पट्टा; सार्वभौमिक आवेदन अवधि निश्चित नहीं।",
      "विभाग की योजना खोलकर जिले की वर्तमान आवेदन प्रक्रिया पूछें।",
      "सरकारी पोर्टल पर परिवार पंजीकृत करें, समुदाय और आय प्रमाण देकर मुफ्त भूखंड का आवेदन करें।"
    ]
  },
  "documents": {
    "en": [
      "Family ration card",
      "Community certificate",
      "Income certificate",
      "Aadhaar number of head of family (official portal only)"
    ],
    "ta": [
      "குடும்ப அட்டை",
      "சாதிச் சான்று",
      "வருமானச் சான்று",
      "குடும்பத் தலைவரின் ஆதார் எண் (அரசு தளத்தில் மட்டும்)"
    ],
    "hi": [
      "परिवार राशन कार्ड",
      "समुदाय प्रमाणपत्र",
      "आय प्रमाणपत्र",
      "परिवार प्रमुख का आधार नंबर (केवल सरकारी पोर्टल)"
    ]
  },
  "verification": {
    "en": "SC/ST community, landless and homeless status, no earlier free plot, district intake",
    "ta": "ஆதிதிராவிடர்/பழங்குடியினர் பிரிவு, வீடு/நிலம் இல்லாமை, முன் இலவச மனை பெறாதது, மாவட்ட விண்ணப்பம்",
    "hi": "SC/ST समुदाय, बेघर व भूमिहीन स्थिति, पूर्व मुफ्त भूखंड नहीं, जिला आवेदन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-iniya-illam",
  "state": "tamil_nadu",
  "category": "housing",
  "criteria": {
    "maxAnnualIncome": 300000
  },
  "browseOnly": true,
  "officialUrl": "https://tnadw.tn.gov.in/schemes/iniya-illam",
  "statusSourceUrl": "https://tnadw.tn.gov.in/schemes/iniya-illam",
  "documentsSourceUrl": "https://tnadw.tn.gov.in/schemes/iniya-illam",
  "aliases": [
    "iniya illam"
  ],
  "name": {
    "en": "Iniya Illam – Adi Dravidar Housing",
    "ta": "இனிய இல்லம் – ஆதிதிராவிடர் வீட்டு வசதி",
    "hi": "इनिया इल्लम – आदि द्रविड़ आवास"
  },
  "description": {
    "en": "Applicant must be SC/ST, at least 18, named on the family ration card, with annual family income at most ₹3 lakh. Applicant must own an e-Patta site; no family member may own a pucca house. One application per ration card. Iniya Illam supports housing for homeless Adi Dravidar and tribal families who already hold the required site e-Patta. It is distinct from Samathuva house-site allocation; the current directorate page does not specify a universal construction grant amount. The detailed Directorate page additionally says the family must not have already benefited from another house-construction scheme. It lists priority for women-headed households, widows, persons with disabilities, seniors and extremely poor families. Verify current rules; priority not approval.",
    "ta": "விண்ணப்பதாரர் SC/ST, 18 வயது அல்லது மேல், குடும்ப அட்டையில் பெயர், ஆண்டு குடும்ப வருமானம் ₹3 லட்சத்துக்குள். தன் பெயரில் மின் பட்டா; குடும்பத்தில் கான்கிரீட் வீடு இருக்கக் கூடாது. ஒரு குடும்ப அட்டைக்கு ஒரு மனு. தேவையான மின் பட்டா உள்ள வீடற்ற ஆதிதிராவிடர்/பழங்குடி குடும்பங்களுக்கு வீடு உதவி. சமத்துவ இலவச மனை திட்டத்திலிருந்து வேறு; நடப்பு அதிகாரப்பூர்வப் பக்கம் பொதுவான கட்டுமான நிதி தொகை குறிப்பிடவில்லை. விரிவான இயக்ககப் பக்கம் வேறு வீடு கட்டும் திட்டப் பயன் ஏற்கெனவே பெறக்கூடாது என்கிறது. பெண் தலைமைக் குடும்பம், விதவை, மாற்றுத்திறனாளி, முதியோர், மிகவும் வறிய குடும்பங்களுக்கு முன்னுரிமை. நடப்பு விதி உறுதி; முன்னுரிமை ஒப்புதல் அல்ல.",
    "hi": "आवेदक SC/ST, 18+, परिवार राशन कार्ड में नाम, सालाना परिवार आय अधिकतम ₹3 लाख। स्वयं के नाम ई-पट्टा; किसी परिवार सदस्य का पक्का मकान नहीं। प्रति राशन कार्ड एक आवेदन। आवश्यक ई-पट्टा वाले बेघर आदि द्रविड़/जनजातीय परिवारों को आवास सहायता। समत्व मुफ्त प्लॉट से अलग; वर्तमान पृष्ठ सर्वमान्य निर्माण अनुदान राशि नहीं बताता। विस्तृत निदेशालय पृष्ठ अन्य आवास निर्माण योजना का पूर्व लाभ नहीं कहता है। महिला-प्रधान, विधवा, दिव्यांग, वरिष्ठ व अत्यंत गरीब परिवार प्राथमिकता। नियम जाँचें; प्राथमिकता मंजूरी नहीं।"
  },
  "apply": {
    "en": [
      "Follow the scheme’s official application route, complete KYC and requested fields, then submit on the government portal. Application number arrives by SMS and can be used for status. The reviewed page describes a link but no direct application control was visible; confirm the link with district office.",
      "Confirm district intake on the department page.",
      "Register family on the official scheme portal; submit community certificate, income certificate and e-patta details for housing consideration.",
      "The detailed directorate page plans 5,000 concrete houses in 2026–27; one family registration obtains a family identification number, then community/income certificates and e-Patta details are uploaded. Do this only on the official government service; do not assume an individual grant amount."
    ],
    "ta": [
      "அரசு விண்ணப்ப வழியில் KYC மற்றும் தேவையான விவரங்களைப் பூர்த்தி செய்து சமர்ப்பிக்கவும். SMS மூலம் விண்ணப்ப எண்; நிலை அறிய பயன்படுத்தலாம். ஆய்வு பக்கம் இணைப்பைச் சொல்கிறது ஆனால் நேரடி உரிய இணைப்பு தெரியவில்லை; மாவட்ட அலுவலகத்தில் உறுதி செய்யுங்கள்.",
      "துறைத் தளத்தில் மாவட்ட விண்ணப்ப நிலை கேளுங்கள்.",
      "அரசுத் திட்டத் தளத்தில் குடும்பத்தைப் பதிவு செய்து சமூக, வருமானச் சான்று மற்றும் மின் பட்டா விவரங்களைச் சமர்ப்பிக்கவும்.",
      "விரிவான பக்கத்தில் 2026–27ல் 5,000 கான்கிரீட் வீடுகள் திட்டமிடல்; ஒருமுறை குடும்பப் பதிவு மூலம் குடும்ப அடையாள எண், பின் சாதி/வருமானச் சான்று, மின் பட்டா விவரம் பதிவேற்றம். அரசு தளத்தில் மட்டும்; தனிநபர் மானியத் தொகையை ஊகிக்க வேண்டாம்."
    ],
    "hi": [
      "सरकारी आवेदन मार्ग पर KYC व माँगे गए विवरण भरकर जमा करें। SMS में आवेदन नंबर, उससे स्थिति देखें। समीक्षा पृष्ठ लिंक बताता है पर सीधा नियंत्रण नहीं दिखा; जिला कार्यालय से पुष्टि करें।",
      "विभाग पृष्ठ पर जिले का आवेदन समय जाँचें।",
      "आधिकारिक पोर्टल पर परिवार पंजीकरण करें, समुदाय, आय प्रमाण और ई-पट्टा विवरण जमा करें।",
      "विस्तृत पृष्ठ 2026–27 में 5,000 पक्के घर की योजना बताता है; एक बार परिवार पंजीकरण से परिवार ID, फिर समुदाय/आय प्रमाण व ई-पट्टा विवरण अपलोड। केवल सरकारी सेवा पर; व्यक्तिगत अनुदान राशि न मानें।"
    ]
  },
  "documents": {
    "en": [
      "Community certificate",
      "Income certificate",
      "E-patta number of the site in applicant’s name",
      "Family ration card",
      "Aadhaar (official application only)"
    ],
    "ta": [
      "சாதிச் சான்று",
      "வருமானச் சான்று",
      "விண்ணப்பதாரர் பெயரில் மனையின் மின் பட்டா எண்",
      "குடும்ப அட்டை",
      "ஆதார் (அரசு விண்ணப்பத்தில் மட்டும்)"
    ],
    "hi": [
      "समुदाय प्रमाणपत्र",
      "आय प्रमाणपत्र",
      "आवेदक के नाम प्लॉट का ई-पट्टा नंबर",
      "राशन कार्ड",
      "आधार (केवल सरकारी आवेदन)"
    ]
  },
  "verification": {
    "en": "Adi Dravidar community, homelessness, e-patta, no prior housing benefit, district selection",
    "ta": "ஆதிதிராவிடர் பிரிவு, வீடற்ற நிலை, மின் பட்டா, முந்தைய வீட்டுத் திட்டப் பயன் இல்லை, மாவட்டத் தேர்வு",
    "hi": "आदि द्रविड़ समुदाय, बेघर स्थिति, ई-पट्टा, पूर्व आवास लाभ नहीं, जिला चयन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-fisher-savings",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 18,
    "maxAge": 60
  },
  "browseOnly": true,
  "officialUrl": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
  "statusSourceUrl": "https://www.fisheries.tn.gov.in/includes/assets/pdf/Start-A-Business/Welfare_Schemes.pdf",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
  "aliases": [
    "fishermen savings"
  ],
  "name": {
    "en": "National Fishermen Savings-cum-Relief",
    "ta": "தேசிய மீனவர் சேமிப்பு நிவாரணத் திட்டம்",
    "hi": "राष्ट्रीय मछुआरा बचत-सह-राहत"
  },
  "description": {
    "en": "Seasonal savings and relief for active low-income marine fishers aged 18–60 with recognized cooperative membership. Confirm current contribution and payout with the district fisheries office.",
    "ta": "18–60 வயது குறைந்த வருமானமுள்ள கடல் மீனவர்களுக்கு அங்கீகரிக்கப்பட்ட கூட்டுறவு உறுப்பினர் அடிப்படையில் சேமிப்பு மற்றும் பருவ நிவாரணம். தற்போதைய பங்கு, உதவித்தொகையை மீன்வள அலுவலகத்தில் கேளுங்கள்.",
    "hi": "18–60 वर्ष के सक्रिय कम आय वाले समुद्री मछुआरों के लिए सहकारी सदस्यता आधारित मौसमी बचत और राहत। वर्तमान योगदान और भुगतान जिला मत्स्य कार्यालय से जाँचें."
  },
  "apply": {
    "en": [
      "Confirm the appropriate seasonal registration with the cooperative and Assistant Director of Fisheries. Request e-Sevai service ADF-201.",
      "Submit the official application and confirm the current payment schedule with the fisheries office."
    ],
    "ta": [
      "கூட்டுறவு மற்றும் மீன்வள உதவி இயக்குநரிடம் பருவப் பதிவை உறுதி செய்து இ-சேவை ADF-201 கேளுங்கள்.",
      "அரசு விண்ணப்பத்தைச் சமர்ப்பித்து நடப்பு பணம் வழங்கும் காலத்தை மீன்வள அலுவலகத்தில் கேளுங்கள்."
    ],
    "hi": [
      "सहकारी व सहायक मत्स्य निदेशक से मौसमी पंजीकरण पूछें; ई-सेवई सेवा ADF-201 माँगें।",
      "सरकारी आवेदन देकर वर्तमान भुगतान समय कार्यालय से जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Cooperative membership/passbook and photo",
      "Smart ration card and address/identity proof",
      "Bank passbook for official transfer; ask the fisheries office for the current checklist"
    ],
    "ta": [
      "கூட்டுறவு உறுப்பினர் புத்தகம் மற்றும் படம்",
      "ஸ்மார்ட் குடும்ப அட்டை மற்றும் முகவரி/அடையாளச் சான்று",
      "அரசு பணப்பரிமாற்றத்துக்கான வங்கிப் புத்தகம்; நடப்பு பட்டியலை மீன்வள அலுவலகத்தில் கேளுங்கள்"
    ],
    "hi": [
      "सहकारी सदस्यता पुस्तिका और फोटो",
      "स्मार्ट राशन कार्ड एवं पता/पहचान प्रमाण",
      "सरकारी भुगतान के लिए बैंक पासबुक; वर्तमान सूची मत्स्य कार्यालय से जाँचें"
    ]
  },
  "verification": {
    "en": "active marine fishing, BPL, cooperative membership, savings contribution and seasonal intake",
    "ta": "கடல் மீன்பிடி, வறுமைக்கோட்டுக்கீழ் நிலை, கூட்டுறவு உறுப்பினர், சேமிப்பு பங்கு, காலப் பதிவு",
    "hi": "सक्रिय समुद्री मत्स्य कार्य, BPL, सहकारी सदस्यता, बचत अंश व अवधि"
  },
  "verifiedOn": "2026-12-23"
},
{
  "id": "tn-fisherwomen-savings",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 18,
    "maxAge": 60,
    "gender": "female"
  },
  "browseOnly": true,
  "officialUrl": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
  "statusSourceUrl": "https://www.fisheries.tn.gov.in/includes/assets/pdf/Start-A-Business/Welfare_Schemes.pdf",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
  "aliases": [
    "fisherwomen savings"
  ],
  "name": {
    "en": "Tamil Nadu Marine Fisherwomen Savings-cum-Relief",
    "ta": "தமிழ்நாடு கடல் மீனவ மகளிர் சேமிப்பு நிவாரணம்",
    "hi": "तमिलनाडु समुद्री मछुआरा महिला बचत-राहत"
  },
  "description": {
    "en": "State seasonal savings-relief for active marine fisherwomen aged 18–60, BPL and registered fisher body membership. Ask for the current contribution and relief cycle; not fishing-ban assistance.",
    "ta": "18–60 வயது கடல் மீனவ மகளிருக்கு வறுமைக்கோட்டுக்கீழ் நிலை மற்றும் மீனவர் சங்க உறுப்பினர் அடிப்படையிலான மாநில சேமிப்பு நிவாரணம். நடப்பு பங்கு, நிவாரண காலத்தைக் கேளுங்கள்; மீன்பிடித் தடைக்கால உதவி அல்ல.",
    "hi": "18–60 वर्ष की सक्रिय BPL समुद्री मछुआरा महिलाओं के लिए राज्य बचत-राहत, पंजीकृत मछुआरा निकाय सदस्यता जरूरी। वर्तमान योगदान और राहत चक्र पूछें; प्रतिबंध राहत से अलग."
  },
  "apply": {
    "en": [
      "Confirm the appropriate seasonal registration with the cooperative and Assistant Director of Fisheries. Request e-Sevai service ADF-202.",
      "Submit the official application and confirm the current payment schedule with the fisheries office."
    ],
    "ta": [
      "கூட்டுறவு மற்றும் மீன்வள உதவி இயக்குநரிடம் பருவப் பதிவை உறுதி செய்து இ-சேவை ADF-202 கேளுங்கள்.",
      "அரசு விண்ணப்பத்தைச் சமர்ப்பித்து நடப்பு பணம் வழங்கும் காலத்தை மீன்வள அலுவலகத்தில் கேளுங்கள்."
    ],
    "hi": [
      "सहकारी व सहायक मत्स्य निदेशक से मौसमी पंजीकरण पूछें; ई-सेवई सेवा ADF-202 माँगें।",
      "सरकारी आवेदन देकर वर्तमान भुगतान समय कार्यालय से जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Cooperative membership/passbook and photo",
      "Smart ration card and address/identity proof",
      "Bank passbook for official transfer; ask the fisheries office for the current checklist"
    ],
    "ta": [
      "கூட்டுறவு உறுப்பினர் புத்தகம் மற்றும் படம்",
      "ஸ்மார்ட் குடும்ப அட்டை மற்றும் முகவரி/அடையாளச் சான்று",
      "அரசு பணப்பரிமாற்றத்துக்கான வங்கிப் புத்தகம்; நடப்பு பட்டியலை மீன்வள அலுவலகத்தில் கேளுங்கள்"
    ],
    "hi": [
      "सहकारी सदस्यता पुस्तिका और फोटो",
      "स्मार्ट राशन कार्ड एवं पता/पहचान प्रमाण",
      "सरकारी भुगतान के लिए बैंक पासबुक; वर्तमान सूची मत्स्य कार्यालय से जाँचें"
    ]
  },
  "verification": {
    "en": "female marine fisher, BPL, cooperative membership, savings and cycle",
    "ta": "கடல் மீனவ மகளிர், வறுமைக்கோட்டுக்கீழ் நிலை, கூட்டுறவு, சேமிப்பு மற்றும் காலம்",
    "hi": "समुद्री मछुआरा महिला, BPL, सदस्यता, बचत व अवधि"
  },
  "verifiedOn": "2026-12-23"
},
{
  "id": "tn-fishing-lean-relief",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 18,
    "maxAge": 60
  },
  "browseOnly": true,
  "officialUrl": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
  "statusSourceUrl": "https://www.fisheries.tn.gov.in/includes/assets/pdf/Start-A-Business/Welfare_Schemes.pdf",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
  "aliases": [
    "fishing lean period"
  ],
  "name": {
    "en": "Marine Fishing Lean Period Special Allowance",
    "ta": "கடல் மீன்பிடி குறைவு கால சிறப்பு நிவாரணம்",
    "hi": "समुद्री मत्स्य मंद अवधि विशेष सहायता"
  },
  "description": {
    "en": "Separate seasonal allowance for active marine fishing families. The department lists BPL status, age 18–60 and cooperative membership; the season and payment depend on district and current rules.",
    "ta": "செயலில் உள்ள கடல் மீனவர் குடும்பங்களுக்கு தனி பருவ உதவி. துறை வழிகாட்டியில் வறுமைக்கோட்டுக்கீழ் நிலை, 18–60 வயது மற்றும் கூட்டுறவு உறுப்பினர் தேவை; காலமும் தொகையும் மாவட்டம் மற்றும் நடப்பு விதிகள்படி.",
    "hi": "सक्रिय समुद्री मछुआरा परिवारों हेतु अलग मौसमी भत्ता। विभाग के अनुसार BPL, 18–60 उम्र और सहकारी सदस्यता; अवधि व राशि जिले और वर्तमान नियम पर निर्भर."
  },
  "apply": {
    "en": [
      "Confirm the appropriate seasonal registration with the cooperative and Assistant Director of Fisheries. Request e-Sevai service ADF-204.",
      "Submit the official application and confirm the current payment schedule with the fisheries office."
    ],
    "ta": [
      "கூட்டுறவு மற்றும் மீன்வள உதவி இயக்குநரிடம் பருவப் பதிவை உறுதி செய்து இ-சேவை ADF-204 கேளுங்கள்.",
      "அரசு விண்ணப்பத்தைச் சமர்ப்பித்து நடப்பு பணம் வழங்கும் காலத்தை மீன்வள அலுவலகத்தில் கேளுங்கள்."
    ],
    "hi": [
      "सहकारी व सहायक मत्स्य निदेशक से मौसमी पंजीकरण पूछें; ई-सेवई सेवा ADF-204 माँगें।",
      "सरकारी आवेदन देकर वर्तमान भुगतान समय कार्यालय से जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Cooperative membership/passbook and photo",
      "Smart ration card and address/identity proof",
      "Bank passbook for official transfer; ask the fisheries office for the current checklist"
    ],
    "ta": [
      "கூட்டுறவு உறுப்பினர் புத்தகம் மற்றும் படம்",
      "ஸ்மார்ட் குடும்ப அட்டை மற்றும் முகவரி/அடையாளச் சான்று",
      "அரசு பணப்பரிமாற்றத்துக்கான வங்கிப் புத்தகம்; நடப்பு பட்டியலை மீன்வள அலுவலகத்தில் கேளுங்கள்"
    ],
    "hi": [
      "सहकारी सदस्यता पुस्तिका और फोटो",
      "स्मार्ट राशन कार्ड एवं पता/पहचान प्रमाण",
      "सरकारी भुगतान के लिए बैंक पासबुक; वर्तमान सूची मत्स्य कार्यालय से जाँचें"
    ]
  },
  "verification": {
    "en": "active marine fishery, BPL, cooperative membership, district lean season",
    "ta": "கடல் மீன்பிடி, வறுமைக்கோட்டுக்கீழ் நிலை, கூட்டுறவு, மாவட்ட மீன்பிடி குறைவு காலம்",
    "hi": "सक्रिय मत्स्य कार्य, BPL, सहकारी सदस्यता, जिला मंद अवधि"
  },
  "verifiedOn": "2026-12-23"
},
{
  "id": "tn-uwwb-higher-education",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "statusSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "documentsSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "aliases": [
    "worker higher education",
    "labour scholarship"
  ],
  "name": {
    "en": "Unorganised Workers Board Higher Education Assistance",
    "ta": "அமைப்புசாரா தொழிலாளர் வாரிய உயர் கல்வி உதவி",
    "hi": "असंगठित श्रमिक बोर्ड उच्च शिक्षा सहायता"
  },
  "description": {
    "en": "Higher-education help for children of registered welfare-board members. At most two children; claim during the academic year. Amount depends on the course and board; parent membership must be verified.",
    "ta": "பதிவு பெற்ற நலவாரிய உறுப்பினர்களின் குழந்தைகளுக்கு உயர் கல்வி உதவி. அதிகபட்சம் இரு குழந்தைகள்; கல்வியாண்டுக்குள் கோர வேண்டும். தொகை படிப்பு, வாரியத்தைப் பொறுத்தது; பெற்றோர் பதிவு உறுதிசெய்யவும்.",
    "hi": "पंजीकृत कल्याण बोर्ड सदस्यों के बच्चों के लिए उच्च शिक्षा सहायता। अधिकतम दो बच्चे; शैक्षणिक वर्ष में आवेदन। राशि पाठ्यक्रम व बोर्ड पर निर्भर, अभिभावक सदस्यता जाँचें."
  },
  "apply": {
    "en": [
      "Registered parent logs into the official claims portal.",
      "Select higher education assistance: construction Form EE, drivers XIII, other manual workers XII. Submit before the academic year ends."
    ],
    "ta": [
      "பதிவுபெற்ற பெற்றோர் அரசு கோரிக்கை தளத்தில் உள்நுழையவும்.",
      "உயர்கல்வி உதவி தேர்வு: கட்டுமானம் EE, ஓட்டுநர் XIII, பிற உடலுழைப்பு XII. கல்வியாண்டு முடிவதற்குள் சமர்ப்பிக்கவும்."
    ],
    "hi": [
      "पंजीकृत अभिभावक सरकारी दावा पोर्टल में प्रवेश करें।",
      "उच्च शिक्षा सहायता चुनें: निर्माण EE, चालक XIII, अन्य श्रमिक XII। शैक्षणिक वर्ष समाप्त होने से पहले जमा करें."
    ]
  },
  "documents": {
    "en": [
      "Current-year college bonafide with course and duration",
      "Hostel certificate if applicable",
      "Student ID evidence for official portal",
      "Worker employment verification",
      "Original board member card (all pages) and family card",
      "Bank passbook first page and last transaction page showing transactions in the last six months and MICR",
      "Official Aadhaar proof; provide only on the government portal"
    ],
    "ta": [
      "நடப்பு ஆண்டு படிப்பு/காலத்துடன் கல்விச் சான்று",
      "பொருந்தினால் விடுதிச் சான்று",
      "அரசுத் தளத்திற்கான மாணவர் அடையாளச் சான்று",
      "தொழிலாளர் பணிச் சரிபார்ப்புச் சான்று",
      "வாரிய உறுப்பினர் அட்டை அசல் (அனைத்து பக்கங்கள்) மற்றும் குடும்ப அட்டை",
      "வங்கிக் கணக்குப் புத்தக முதல் பக்கம், கடந்த ஆறு மாத பரிவர்த்தனை மற்றும் MICR உள்ள இறுதிப் பக்கம்",
      "அரசுத் தளத்தில் மட்டும் ஆதார் சான்று"
    ],
    "hi": [
      "वर्तमान वर्ष का पाठ्यक्रम-अवधि सहित बोनाफाइड",
      "लागू हो तो छात्रावास प्रमाण",
      "सरकारी पोर्टल हेतु छात्र पहचान",
      "श्रमिक रोजगार सत्यापन",
      "मूल बोर्ड सदस्यता कार्ड (सभी पृष्ठ) और राशन कार्ड",
      "बैंक पासबुक का पहला और अंतिम लेनदेन पृष्ठ, पिछले छह माह के लेनदेन और MICR सहित",
      "आधार प्रमाण केवल सरकारी पोर्टल पर"
    ]
  },
  "verification": {
    "en": "registered parent, course, board, number of children, academic-year deadline",
    "ta": "பதிவுபெற்ற பெற்றோர், படிப்பு, வாரியம், குழந்தைகள் எண்ணிக்கை, கல்வியாண்டு கடைசி நாள்",
    "hi": "पंजीकृत अभिभावक, पाठ्यक्रम, बोर्ड, बच्चों की संख्या, शैक्षणिक अवधि"
  },
  "verifiedOn": "2026-12-28"
},
{
  "id": "tn-uwwb-maternity",
  "state": "tamil_nadu",
  "category": "women",
  "criteria": {
    "gender": "female"
  },
  "browseOnly": true,
  "officialUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "statusSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "documentsSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "aliases": [
    "worker maternity"
  ],
  "name": {
    "en": "Unorganised Workers Board Maternity Assistance",
    "ta": "அமைப்புசாரா தொழிலாளர் வாரிய மகப்பேறு உதவி",
    "hi": "असंगठित श्रमिक बोर्ड मातृत्व सहायता"
  },
  "description": {
    "en": "For registered women workers, subject to pregnancy and child-number rules. The claims portal describes first and second instalment application periods. Confirm current amount and eligibility with the board.",
    "ta": "பதிவு பெற்ற பெண் தொழிலாளர்களுக்கு கர்ப்பம் மற்றும் குழந்தை எண்ணிக்கை விதிகளின்படி மகப்பேறு உதவி. முதல், இரண்டாம் தவணை விண்ணப்ப காலங்கள் உள்ளன. தற்போதைய தொகை மற்றும் தகுதியை வாரியத்தில் கேளுங்கள்.",
    "hi": "पंजीकृत महिला श्रमिकों के लिए गर्भावस्था और बच्चों की संख्या के नियमों के अनुसार मातृत्व सहायता। पोर्टल पर दो किस्तों की दावा अवधि है। वर्तमान राशि और पात्रता बोर्ड से पूछें."
  },
  "apply": {
    "en": [
      "Log in to the official board claims portal and choose maternity.",
      "First claim during months 7–9 of pregnancy; second 2–5 months after birth. Use form G (construction), XV (drivers) or XIV (other manual workers)."
    ],
    "ta": [
      "அரசு வாரிய கோரிக்கை தளத்தில் மகப்பேறு உதவியைத் தேர்வு செய்யவும்.",
      "கர்ப்பத்தின் 7–9 மாதங்களில் முதல் கோரிக்கை; பிறப்புக்குப் பின் 2–5 மாதங்களில் இரண்டாம் கோரிக்கை. கட்டுமானம் G, ஓட்டுநர் XV, மற்றவை XIV."
    ],
    "hi": [
      "सरकारी बोर्ड दावा पोर्टल में मातृत्व चुनें।",
      "गर्भावस्था के 7–9 महीने में पहला, जन्म के 2–5 महीने बाद दूसरा दावा; निर्माण G, चालक XV, अन्य XIV."
    ]
  },
  "documents": {
    "en": [
      "Government doctor pregnancy certificate for first claim",
      "Birth certificate for second claim",
      "Employment verification",
      "If applicable, government doctor certificate for pregnancy loss",
      "Original board member card (all pages) and family card",
      "Bank passbook first page and last transaction page showing transactions in the last six months and MICR",
      "Official Aadhaar proof; provide only on the government portal"
    ],
    "ta": [
      "முதல் கோரிக்கைக்கு அரசு மருத்துவர் கர்ப்பச் சான்று",
      "இரண்டாம் கோரிக்கைக்கு பிறப்புச் சான்று",
      "பணிச் சரிபார்ப்புச் சான்று",
      "பொருந்தினால் கர்ப்ப இழப்புக்கான அரசு மருத்துவர் சான்று",
      "வாரிய உறுப்பினர் அட்டை அசல் (அனைத்து பக்கங்கள்) மற்றும் குடும்ப அட்டை",
      "வங்கிக் கணக்குப் புத்தக முதல் பக்கம், கடந்த ஆறு மாத பரிவர்த்தனை மற்றும் MICR உள்ள இறுதிப் பக்கம்",
      "அரசுத் தளத்தில் மட்டும் ஆதார் சான்று"
    ],
    "hi": [
      "पहले दावे हेतु सरकारी डॉक्टर गर्भ प्रमाण",
      "दूसरे हेतु जन्म प्रमाण",
      "रोजगार सत्यापन",
      "लागू हो तो गर्भ हानि का सरकारी चिकित्सा प्रमाण",
      "मूल बोर्ड सदस्यता कार्ड (सभी पृष्ठ) और राशन कार्ड",
      "बैंक पासबुक का पहला और अंतिम लेनदेन पृष्ठ, पिछले छह माह के लेनदेन और MICR सहित",
      "आधार प्रमाण केवल सरकारी पोर्टल पर"
    ]
  },
  "verification": {
    "en": "registered woman worker, maternity circumstances and child-number condition",
    "ta": "பதிவு பெற்ற பெண் தொழிலாளர், மகப்பேறு நிலை, குழந்தை எண்ணிக்கை",
    "hi": "पंजीकृत महिला श्रमिक, मातृत्व स्थिति और बच्चे की संख्या"
  },
  "verifiedOn": "2026-12-28"
},
{
  "id": "tn-uwwb-spectacles",
  "state": "tamil_nadu",
  "category": "health",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "statusSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "documentsSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "aliases": [
    "worker spectacles"
  ],
  "name": {
    "en": "Unorganised Workers Board Spectacles Assistance",
    "ta": "அமைப்புசாரா தொழிலாளர் வாரிய கண்கண்ணாடி உதவி",
    "hi": "असंगठित श्रमिक बोर्ड चश्मा सहायता"
  },
  "description": {
    "en": "Registered welfare-board members can claim spectacles assistance once, with a registered eye specialist prescription and purchase receipt. Confirm current amount with the board.",
    "ta": "பதிவு பெற்ற நலவாரிய உறுப்பினர் கண் மருத்துவர் பரிந்துரை மற்றும் வாங்கிய ரசீதுடன் ஒருமுறை கண்கண்ணாடி உதவி பெறலாம். நடப்பு தொகையை வாரியத்தில் கேளுங்கள்.",
    "hi": "पंजीकृत कल्याण बोर्ड सदस्य नेत्र चिकित्सक की पर्ची और खरीद रसीद के साथ एक बार चश्मा सहायता माँग सकते हैं। वर्तमान राशि बोर्ड से पूछें."
  },
  "apply": {
    "en": [
      "Open the official claims portal and select spectacles assistance.",
      "Use Form K for construction/drivers or XVI for other manual workers; submit prescription and numbered invoice."
    ],
    "ta": [
      "அரசு கோரிக்கை தளத்தில் கண்கண்ணாடி உதவியைத் தேர்ந்தெடுக்கவும்.",
      "கட்டுமானம்/ஓட்டுநர் K அல்லது பிற உடலுழைப்பு XVI படிவம்; பரிந்துரை மற்றும் எண் உள்ள ரசீதைச் சமர்ப்பிக்கவும்."
    ],
    "hi": [
      "सरकारी दावा पोर्टल में चश्मा सहायता चुनें।",
      "निर्माण/चालक K या अन्य श्रमिक XVI फॉर्म; डॉक्टर पर्ची व क्रमांक वाली रसीद जमा करें।"
    ]
  },
  "documents": {
    "en": [
      "Registered ophthalmologist prescription with registration number",
      "Dated numbered spectacle purchase receipt",
      "Worker employment verification",
      "Original board member card (all pages) and family card",
      "Bank passbook first page and last transaction page showing transactions in the last six months and MICR",
      "Official Aadhaar proof; provide only on the government portal"
    ],
    "ta": [
      "பதிவு எண் உள்ள கண் மருத்துவர் பரிந்துரை",
      "தேதி, எண் உள்ள கண்கண்ணாடி வாங்கிய ரசீது",
      "பணிச் சரிபார்ப்புச் சான்று",
      "வாரிய உறுப்பினர் அட்டை அசல் (அனைத்து பக்கங்கள்) மற்றும் குடும்ப அட்டை",
      "வங்கிக் கணக்குப் புத்தக முதல் பக்கம், கடந்த ஆறு மாத பரிவர்த்தனை மற்றும் MICR உள்ள இறுதிப் பக்கம்",
      "அரசுத் தளத்தில் மட்டும் ஆதார் சான்று"
    ],
    "hi": [
      "पंजीकरण संख्या सहित नेत्र चिकित्सक पर्ची",
      "दिनांक और क्रमांक वाली चश्मा खरीद रसीद",
      "रोजगार सत्यापन",
      "मूल बोर्ड सदस्यता कार्ड (सभी पृष्ठ) और राशन कार्ड",
      "बैंक पासबुक का पहला और अंतिम लेनदेन पृष्ठ, पिछले छह माह के लेनदेन और MICR सहित",
      "आधार प्रमाण केवल सरकारी पोर्टल पर"
    ]
  },
  "verification": {
    "en": "live board membership, prescription and no previous spectacles claim",
    "ta": "நடப்பு வாரிய உறுப்பினர், மருத்துவர் பரிந்துரை, முந்தைய கண்கண்ணாடி உதவி இல்லை",
    "hi": "सक्रिय बोर्ड सदस्यता, पर्ची और पिछला चश्मा लाभ नहीं"
  },
  "verifiedOn": "2026-12-28"
},
{
  "id": "tn-uwwb-pension",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {
    "minAge": 60
  },
  "browseOnly": true,
  "officialUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "statusSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "documentsSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "aliases": [
    "labour board pension"
  ],
  "name": {
    "en": "Unorganised Workers Welfare Board Old-Age Pension",
    "ta": "அமைப்புசாரா தொழிலாளர் நலவாரிய ஓய்வூதியம்",
    "hi": "असंगठित श्रमिक कल्याण बोर्ड वृद्धावस्था पेंशन"
  },
  "description": {
    "en": "Registered welfare-board workers aged 60 or older can request the board pension. Board membership and pension rules must be checked; this is not the general social security old-age pension.",
    "ta": "60 வயது நிறைந்த பதிவுபெற்ற நலவாரிய தொழிலாளர்கள் வாரிய ஓய்வூதியம் கோரலாம். உறுப்பினர் மற்றும் ஓய்வூதிய விதிகளை உறுதிசெய்யவும்; இது பொதுச் சமூகப் பாதுகாப்பு ஓய்வூதியம் அல்ல.",
    "hi": "60 वर्ष या अधिक आयु के पंजीकृत श्रमिक बोर्ड पेंशन का दावा कर सकते हैं। सदस्यता और पेंशन नियम जाँचें; यह सामान्य सामाजिक वृद्धावस्था पेंशन नहीं है."
  },
  "apply": {
    "en": [
      "Log in to the board claims portal after completing age 60.",
      "Select ordinary pension: construction Form CC, drivers IX or other manual workers VIII. Ask the board about the current document list."
    ],
    "ta": [
      "60 வயது நிறைந்த பின் வாரிய கோரிக்கை தளத்தில் உள்நுழையவும்.",
      "சாதாரண ஓய்வூதியம்: கட்டுமானம் CC, ஓட்டுநர் IX, மற்றவை VIII. தற்போதைய ஆவணப் பட்டியலை வாரியத்தில் கேளுங்கள்."
    ],
    "hi": [
      "60 वर्ष पूरे होने के बाद बोर्ड दावा पोर्टल में प्रवेश करें।",
      "सामान्य पेंशन चुनें: निर्माण CC, चालक IX, अन्य VIII। बोर्ड से वर्तमान दस्तावेज सूची पूछें."
    ]
  },
  "documents": {
    "en": [
      "Board registration details and age evidence; confirm required pension-specific documents in the portal. The disability pension has a separate medical certificate rule.",
      "Original board member card (all pages) and family card",
      "Bank passbook first page and last transaction page showing transactions in the last six months and MICR",
      "Official Aadhaar proof; provide only on the government portal"
    ],
    "ta": [
      "வாரியப் பதிவு மற்றும் வயதுச் சான்று; ஓய்வூதிய ஆவணப் பட்டியலைத் தளத்தில் உறுதிசெய்யவும். முடக்க ஓய்வூதியத்துக்கு தனி மருத்துவச் சான்று விதி உள்ளது.",
      "வாரிய உறுப்பினர் அட்டை அசல் (அனைத்து பக்கங்கள்) மற்றும் குடும்ப அட்டை",
      "வங்கிக் கணக்குப் புத்தக முதல் பக்கம், கடந்த ஆறு மாத பரிவர்த்தனை மற்றும் MICR உள்ள இறுதிப் பக்கம்",
      "அரசுத் தளத்தில் மட்டும் ஆதார் சான்று"
    ],
    "hi": [
      "बोर्ड पंजीकरण व आयु प्रमाण; पेंशन की सूची पोर्टल पर जाँचें। दिव्यांग पेंशन का अलग चिकित्सा प्रमाण नियम है।",
      "मूल बोर्ड सदस्यता कार्ड (सभी पृष्ठ) और राशन कार्ड",
      "बैंक पासबुक का पहला और अंतिम लेनदेन पृष्ठ, पिछले छह माह के लेनदेन और MICR सहित",
      "आधार प्रमाण केवल सरकारी पोर्टल पर"
    ]
  },
  "verification": {
    "en": "registered board member, age 60 and current pension conditions",
    "ta": "பதிவுபெற்ற வாரிய உறுப்பினர், 60 வயது, நடப்பு ஓய்வூதிய விதிகள்",
    "hi": "पंजीकृत सदस्य, 60 आयु और वर्तमान पेंशन शर्तें"
  },
  "verifiedOn": "2026-12-28"
},
{
  "id": "tn-needs",
  "state": "tamil_nadu",
  "category": "business",
  "criteria": {
    "minAge": 21,
    "maxAge": 55
  },
  "browseOnly": true,
  "officialUrl": "https://msmeonline.tn.gov.in/needs/",
  "statusSourceUrl": "https://erode.nic.in/district-industries-centre/",
  "documentsSourceUrl": "https://cuddalore.nic.in/new-page/",
  "aliases": [
    "needs scheme",
    "first generation entrepreneur"
  ],
  "name": {
    "en": "New Entrepreneur-cum-Enterprise Development Scheme (NEEDS)",
    "ta": "புதிய தொழில்முனைவோர் மற்றும் தொழில் நிறுவன மேம்பாட்டுத் திட்டம் (NEEDS)",
    "hi": "नव उद्यमी एवं उद्यम विकास योजना (NEEDS)"
  },
  "description": {
    "en": "First-generation entrepreneurs starting a manufacturing or service enterprise. Current district guidance describes 25% capital support up to ₹75 lakh, with age/education relaxations. Older portal PDFs differ; confirm current project and age limits at the District Industries Centre.",
    "ta": "முதல் தலைமுறை உற்பத்தி அல்லது சேவைத் தொழில் தொடங்குவோருக்கு உதவி. தற்போதைய மாவட்ட வழிகாட்டியில் 25% மூலதன மானியம் ₹75 லட்சம் வரை; வயது/கல்வி விதிகள் உள்ளன. பழைய தள PDF வேறுபடுகிறது; மாவட்ட தொழில் மையத்தில் தற்போதைய வரம்பை உறுதி செய்யவும்.",
    "hi": "पहली पीढ़ी के विनिर्माण या सेवा उद्यमियों हेतु सहायता। जिला मार्गदर्शन में 25% पूंजी सहायता ₹75 लाख तक और आयु/शिक्षा नियम हैं। पुराने पोर्टल PDF में अंतर है; जिला उद्योग केंद्र से वर्तमान सीमा जाँचें."
  },
  "apply": {
    "en": [
      "Ask the District Industries Centre to confirm the current NEEDS order and enterprise eligibility.",
      "Prepare a project report and quotations; select New Application on NEEDS portal.",
      "Submit the required documents, attend prescribed training and bank appraisal."
    ],
    "ta": [
      "NEEDS நடப்பு அரசாணை மற்றும் தொழில் தகுதியை மாவட்ட தொழில் மையத்தில் கேளுங்கள்.",
      "திட்ட அறிக்கை, விலைப்புள்ளிகளைத் தயாரித்து NEEDS தளத்தில் புதிய விண்ணப்பத்தைத் தேர்வு செய்யவும்.",
      "தேவையான ஆவணங்கள், பயிற்சி மற்றும் வங்கி மதிப்பீட்டை நிறைவேற்றவும்."
    ],
    "hi": [
      "जिला उद्योग केंद्र से वर्तमान NEEDS आदेश और उद्यम पात्रता पूछें।",
      "परियोजना रिपोर्ट व कोटेशन तैयार कर NEEDS पोर्टल पर नया आवेदन चुनें।",
      "दस्तावेज देकर निर्धारित प्रशिक्षण और बैंक मूल्यांकन पूरा करें।"
    ]
  },
  "documents": {
    "en": [
      "Educational qualification and transfer certificate",
      "Residence evidence",
      "Project report and GST quotations",
      "Applicable community/special-category evidence",
      "Land or lease agreement if requested"
    ],
    "ta": [
      "கல்வித் தகுதி மற்றும் மாற்றுச் சான்று",
      "இருப்பிடச் சான்று",
      "திட்ட அறிக்கை மற்றும் GST விலைப்புள்ளிகள்",
      "பொருந்தும் சமூக/சிறப்புப் பிரிவு சான்று",
      "தேவைப்பட்டால் நில/குத்தகை ஆவணம்"
    ],
    "hi": [
      "शैक्षिक योग्यता व स्थानांतरण प्रमाण",
      "निवास प्रमाण",
      "परियोजना रिपोर्ट व GST कोटेशन",
      "लागू समुदाय/विशेष श्रेणी प्रमाण",
      "आवश्यक हो तो भूमि या लीज दस्तावेज"
    ]
  },
  "verification": {
    "en": "first-generation entrepreneur, manufacturing/service activity, current qualification and project limits",
    "ta": "முதல் தலைமுறை தொழில்முனைவோர், உற்பத்தி/சேவை, நடப்பு கல்வி மற்றும் திட்ட வரம்பு",
    "hi": "पहली पीढ़ी उद्यमी, विनिर्माण/सेवा, वर्तमान योग्यता व परियोजना सीमा"
  },
  "verifiedOn": "2026-12-23"
},
{
  "id": "tn-aabcs",
  "state": "tamil_nadu",
  "category": "business",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://msmeonline.tn.gov.in/aabcs/",
  "statusSourceUrl": "https://erode.nic.in/district-industries-centre/",
  "documentsSourceUrl": "https://cuddalore.nic.in/new-page/",
  "aliases": [
    "aabcs",
    "ambedkar business"
  ],
  "name": {
    "en": "Annal Ambedkar Business Champions Scheme (AABCS)",
    "ta": "அண்ணல் அம்பேத்கர் தொழில் முன்னோடிகள் திட்டம் (AABCS)",
    "hi": "अन्नल आंबेडकर बिजनेस चैंपियंस योजना (AABCS)"
  },
  "description": {
    "en": "SC/ST entrepreneurs can seek capital subsidy and interest support for eligible manufacturing, service or trading enterprises. Erode district lists 35% capital subsidy with sector-specific limits; confirm the latest ceilings and new/expansion conditions. The FY 2026–27 dashboard confirms operation.",
    "ta": "ஆதிதிராவிடர்/பழங்குடியினர் தகுதியான உற்பத்தி, சேவை அல்லது வணிகத் தொழிலுக்கு மூலதன/வட்டி மானியம் பெறலாம். ஈரோடு மாவட்ட வழிகாட்டியில் 35% மானியம் மற்றும் துறைவாரி வரம்புகள்; நடப்பு வரம்பு, புதிய/விரிவாக்க விதியை கேளுங்கள். 2026–27 தளம் செயல்பாட்டைக் காட்டுகிறது.",
    "hi": "SC/ST उद्यमियों के पात्र विनिर्माण, सेवा या व्यापार उद्यमों हेतु पूंजी व ब्याज सहायता। ईरोड के अनुसार 35% सहायता, क्षेत्रवार सीमा; वर्तमान सीमा एवं नए/विस्तार नियम जाँचें। 2026–27 डैशबोर्ड संचालन दर्शाता है."
  },
  "apply": {
    "en": [
      "Choose the AABCS scheme on the official MSME portal, not NEEDS.",
      "Prepare the business plan and community proof; submit New Application.",
      "DIC checks eligibility and financing, then applicable training/subsidy steps."
    ],
    "ta": [
      "அரசு MSME தளத்தில் NEEDS அல்ல, AABCS தேர்வு செய்யுங்கள்.",
      "தொழில் திட்டம், சமூகச் சான்று தயாரித்து புதிய விண்ணப்பம் சமர்ப்பிக்கவும்.",
      "மாவட்ட தொழில் மையம் தகுதி, நிதியைச் சரிபார்த்து பயிற்சி/மானியம் வழிகாட்டும்."
    ],
    "hi": [
      "MSME पोर्टल में NEEDS के बजाय AABCS चुनें।",
      "व्यवसाय योजना और समुदाय प्रमाण तैयार कर नया आवेदन जमा करें।",
      "जिला उद्योग केंद्र पात्रता, वित्त, प्रशिक्षण व सब्सिडी प्रक्रिया जाँचेगा।"
    ]
  },
  "documents": {
    "en": [
      "SC/ST community certificate",
      "Residence/official identity proof",
      "Project report",
      "Vendor quotations with GST"
    ],
    "ta": [
      "ஆதிதிராவிடர்/பழங்குடியினர் சமூகச் சான்று",
      "இருப்பிட/அரசு அடையாள சான்று",
      "திட்ட அறிக்கை",
      "GST உடன் விலைப்புள்ளி"
    ],
    "hi": [
      "SC/ST समुदाय प्रमाण",
      "निवास/सरकारी पहचान प्रमाण",
      "परियोजना रिपोर्ट",
      "GST सहित विक्रेता कोटेशन"
    ]
  },
  "verification": {
    "en": "SC/ST community, current new/expansion age conditions and project sector",
    "ta": "ஆதிதிராவிடர்/பழங்குடியினர், புதிய/விரிவாக்க வயது விதி, தொழில் வகை",
    "hi": "SC/ST समुदाय, नया/विस्तार आयु नियम, उद्यम क्षेत्र"
  },
  "verifiedOn": "2026-12-23"
},
{
  "id": "tn-kalaignar-kaivinai",
  "state": "tamil_nadu",
  "category": "business",
  "criteria": {
    "minAge": 35
  },
  "browseOnly": true,
  "officialUrl": "https://msmeonline.tn.gov.in/kkt/",
  "statusSourceUrl": "https://erode.nic.in/district-industries-centre/",
  "documentsSourceUrl": "https://cuddalore.nic.in/new-page/",
  "aliases": [
    "kkt",
    "artisan loan",
    "kaivinai"
  ],
  "name": {
    "en": "Kalaignar Kaivinai Thittam (KKT)",
    "ta": "கலைஞர் கைவினைத் திட்டம் (KKT)",
    "hi": "कलैग्नर काइविनै योजना (KKT)"
  },
  "description": {
    "en": "Supports artisans in 25 listed trades, such as tailoring, pottery and carving. District guidance: age from 35, five years of work experience, project up to ₹3 lakh; 25% of sanctioned loan up to ₹50,000. Verify eligibility and current intake.",
    "ta": "தையல், மண்பாண்டம், சிற்பம் உள்ளிட்ட 25 கைவினைத் தொழில்களுக்கு உதவி. மாவட்ட வழிகாட்டிப்படி 35 வயது முதல், 5 ஆண்டு அனுபவம், ₹3 லட்சம் வரை திட்டம்; அனுமதிக்கப்பட்ட கடனில் 25%, அதிகபட்சம் ₹50,000. நடப்பு தகுதி/விண்ணப்பத்தை உறுதி செய்யவும்.",
    "hi": "सिलाई, मिट्टी के बर्तन, नक्काशी सहित 25 सूचीबद्ध कारीगर कार्यों हेतु सहायता। जिला मार्गदर्शन: उम्र 35 से, पाँच वर्ष अनुभव, ₹3 लाख तक परियोजना; स्वीकृत ऋण का 25% अधिकतम ₹50,000। वर्तमान आवेदन जाँचें."
  },
  "apply": {
    "en": [
      "Ask DIC whether your trade is in the KKT list and confirm age and experience.",
      "Use the KKT application portal; submit trade details, quotations and documents.",
      "Complete the prescribed trade-specific skill and enterprise training before financing stages."
    ],
    "ta": [
      "உங்கள் கைவினை KKT பட்டியலில் உள்ளதா, வயது/அனுபவ விதி என்ன என்று மாவட்ட தொழில் மையத்தில் கேளுங்கள்.",
      "KKT தளத்தில் தொழில் விவரம், விலைப்புள்ளி, ஆவணங்களைச் சமர்ப்பிக்கவும்.",
      "நிதி பெறும் முன் உரிய தொழிற்திறன் மற்றும் தொழில்முனைவு பயிற்சியை முடிக்கவும்."
    ],
    "hi": [
      "DIC से पूछें आपका काम KKT सूची में है और आयु/अनुभव नियम जाँचें।",
      "KKT पोर्टल में कारोबार विवरण, कोटेशन और दस्तावेज जमा करें।",
      "वित्त चरण से पहले निर्धारित कौशल व उद्यम प्रशिक्षण पूरा करें।"
    ]
  },
  "documents": {
    "en": [
      "Identity and ration card for government portal",
      "GST quotation",
      "Bank account evidence",
      "Welfare board card if registered; trade experience declaration"
    ],
    "ta": [
      "அரசு தளத்திற்கான அடையாள மற்றும் குடும்ப அட்டை",
      "GST விலைப்புள்ளி",
      "வங்கி ஆதாரம்",
      "பதிவு இருந்தால் நலவாரிய அட்டை; தொழில் அனுபவ உறுதிமொழி"
    ],
    "hi": [
      "सरकारी पोर्टल हेतु पहचान व राशन कार्ड",
      "GST कोटेशन",
      "बैंक खाते का प्रमाण",
      "पंजीकृत हों तो कल्याण बोर्ड कार्ड; अनुभव घोषणा"
    ]
  },
  "verification": {
    "en": "listed artisanal trade, experience and age, previous subsidy and application cycle",
    "ta": "பட்டியலிடப்பட்ட கைவினை, அனுபவம், வயது, முன் மானியம் மற்றும் விண்ணப்பம்",
    "hi": "सूचीबद्ध शिल्प, अनुभव, आयु, पूर्व सब्सिडी और आवेदन अवधि"
  },
  "verifiedOn": "2026-12-23"
},
{
  "id": "tn-vetri-thozhil-munaivor",
  "state": "tamil_nadu",
  "category": "business",
  "criteria": {
    "minAge": 18,
    "maxAge": 55,
    "maxAnnualIncome": 300000
  },
  "browseOnly": true,
  "officialUrl": "https://newscheme.tahdco.com/",
  "statusSourceUrl": "https://www.tahdco.com/",
  "documentsSourceUrl": "https://cuddalore.nic.in/new-page/",
  "aliases": [
    "vetri entrepreneur",
    "tahdco business"
  ],
  "name": {
    "en": "Vetri Thozhil Munaivor Thittam",
    "ta": "வெற்றி தொழில்முனைவோர் திட்டம்",
    "hi": "वेट्री तोझिल मुनैवर योजना"
  },
  "description": {
    "en": "TAHDCO assistance for first-time SC/ST entrepreneurs aged 18–55 with family income within ₹3 lakh; the source describes 35% subsidy capped at ₹3.5 lakh. Confirm the exact income boundary and current eligibility with TAHDCO.",
    "ta": "18–55 வயது ஆதிதிராவிடர்/பழங்குடியினர் முதல் தலைமுறை தொழில்முனைவோருக்கு, ₹3 லட்சம் குடும்ப வருமான வரம்புக்குள் TAHDCO உதவி; 35% மானியம் அதிகபட்சம் ₹3.5 லட்சம். சரியான வருமான எல்லையை TAHDCOவில் உறுதி செய்யவும்.",
    "hi": "18–55 वर्ष के पहली बार SC/ST उद्यमियों के लिए TAHDCO सहायता, ₹3 लाख पारिवारिक आय सीमा; 35% सब्सिडी अधिकतम ₹3.5 लाख। सटीक आय सीमा और वर्तमान पात्रता TAHDCO से पूछें."
  },
  "apply": {
    "en": [
      "Open TAHDCO online welfare scheme portal and choose Vetri Thozhil Munaivor.",
      "Prepare business project report with quotations and community, income and residence evidence.",
      "Submit on the government portal and follow the district TAHDCO office verification."
    ],
    "ta": [
      "TAHDCO அரசு திட்டத் தளத்தில் வெற்றி தொழில்முனைவோர் திட்டத்தைத் தேர்வு செய்யுங்கள்.",
      "திட்ட அறிக்கை, விலைப்புள்ளி, சமூக, வருமான, இருப்பிடச் சான்றுகளைத் தயாரிக்கவும்.",
      "அரசு தளத்தில் சமர்ப்பித்து மாவட்ட TAHDCO சரிபார்ப்பைப் பின்பற்றவும்."
    ],
    "hi": [
      "TAHDCO पोर्टल पर वेट्री तोझिल मुनैवर चुनें।",
      "व्यवसाय रिपोर्ट, कोटेशन, समुदाय, आय व निवास प्रमाण तैयार करें।",
      "सरकारी पोर्टल पर जमा कर जिला TAHDCO सत्यापन पूरा करें।"
    ]
  },
  "documents": {
    "en": [
      "Community and income certificates",
      "Residence and ration card evidence",
      "Project report and GST quotation",
      "Official ID and photo; driving licence/badge for vehicle projects if required"
    ],
    "ta": [
      "சமூக மற்றும் வருமானச் சான்றுகள்",
      "இருப்பிடச் சான்று மற்றும் குடும்ப அட்டை",
      "திட்ட அறிக்கை, GST விலைப்புள்ளி",
      "அரசு அடையாளம்/படம்; வாகனத் திட்டத்திற்கு தேவையான ஓட்டுநர் உரிமம்"
    ],
    "hi": [
      "समुदाय व आय प्रमाणपत्र",
      "निवास व राशन कार्ड प्रमाण",
      "परियोजना रिपोर्ट, GST कोटेशन",
      "सरकारी पहचान, फोटो; वाहन योजना के लिए जरूरी लाइसेंस"
    ]
  },
  "verification": {
    "en": "SC/ST community, first-generation enterprise, current income cutoff and project approval",
    "ta": "ஆதிதிராவிடர்/பழங்குடியினர், முதல் தலைமுறை தொழில், வருமான எல்லை, திட்ட ஒப்புதல்",
    "hi": "SC/ST समुदाय, प्रथम पीढ़ी उद्यम, वर्तमान आय सीमा व परियोजना स्वीकृति"
  },
  "verifiedOn": "2026-12-23"
},
{
  "id": "tn-mannin-magal",
  "state": "tamil_nadu",
  "category": "agriculture",
  "criteria": {
    "minAge": 18,
    "maxAge": 55,
    "gender": "female",
    "maxAnnualIncome": 300000
  },
  "browseOnly": true,
  "officialUrl": "https://newscheme.tahdco.com/",
  "statusSourceUrl": "https://www.tahdco.com/goforms",
  "documentsSourceUrl": "https://cuddalore.nic.in/new-page/",
  "aliases": [
    "mannin magal",
    "land purchase women"
  ],
  "name": {
    "en": "Mannin Magal Thittam",
    "ta": "மண்ணின் மகள் திட்டம்",
    "hi": "मन्निन मगल योजना"
  },
  "description": {
    "en": "Land-purchase support for eligible SC/ST women agricultural labourers aged 18–55 with family income up to ₹3 lakh. District rules include seller eligibility, land size and a ten-year transfer restriction. Confirm current grant and land requirements before committing.",
    "ta": "18–55 வயது ஆதிதிராவிடர்/பழங்குடியினர் பெண் விவசாயத் தொழிலாளர்களுக்கு ₹3 லட்சம் வரை குடும்ப வருமானத்தில் நிலம் வாங்க உதவி. விற்பவர் தகுதி, நில அளவு, 10 ஆண்டு விற்பனைத் தடை உள்ளிட்ட விதிகள் உள்ளன; நிலம் வாங்க முன் அதிகாரப்பூர்வமாக உறுதி செய்யவும்.",
    "hi": "18–55 वर्ष की पात्र SC/ST महिला कृषि मजदूरों को ₹3 लाख तक पारिवारिक आय पर भूमि खरीद सहायता। विक्रेता, भूमि आकार व दस वर्ष हस्तांतरण रोक के नियम हैं। खरीद से पहले वर्तमान अनुदान और शर्तें जाँचें."
  },
  "apply": {
    "en": [
      "Choose Mannin Magal on the TAHDCO scheme portal.",
      "Ask district TAHDCO for confirmation of eligible agricultural land and seller before payment or agreement.",
      "Prepare applicant and seller records, land title and valuation papers for official verification, then submit."
    ],
    "ta": [
      "TAHDCO தளத்தில் மண்ணின் மகள் திட்டத்தைத் தேர்ந்தெடுக்கவும்.",
      "பணம் செலுத்தும் முன் நிலம் மற்றும் விற்பவர் தகுதியை மாவட்ட TAHDCOவில் உறுதிசெய்யவும்.",
      "மனுதாரர்/விற்பவர் ஆவணங்கள், நில உரிமை, மதிப்புச் சான்றுகளைத் தயாரித்து அரசு சரிபார்ப்புக்கு சமர்ப்பிக்கவும்."
    ],
    "hi": [
      "TAHDCO पोर्टल पर मन्निन मगल चुनें।",
      "भुगतान या समझौते से पहले पात्र जमीन व विक्रेता जिला TAHDCO से जाँचें।",
      "आवेदक और विक्रेता के प्रमाण, भूमि अधिकार व मूल्यांकन दस्तावेज तैयार कर सरकारी सत्यापन हेतु जमा करें।"
    ]
  },
  "documents": {
    "en": [
      "Applicant community, income and nativity certificates",
      "Seller agreement and applicable seller evidence",
      "Patta, chitta, adangal, encumbrance certificate and land survey/valuation records",
      "Official identity/ration evidence"
    ],
    "ta": [
      "மனுதாரர் சமூக, வருமான, பூர்வீகச் சான்றுகள்",
      "விற்பவர் ஒப்பந்தம் மற்றும் பொருந்தும் விற்பவர் சான்று",
      "பட்டா, சிட்டா, அடங்கல், வில்லங்கச் சான்று, நில அளவு/மதிப்பு ஆவணங்கள்",
      "அரசு அடையாள/குடும்ப அட்டை"
    ],
    "hi": [
      "आवेदक समुदाय, आय व मूल निवास प्रमाण",
      "विक्रेता समझौता एवं लागू प्रमाण",
      "पट्टा, चिट्टा, अडंगल, भारमुक्ति, भूमि सर्वे व मूल्यांकन",
      "सरकारी पहचान/राशन प्रमाण"
    ]
  },
  "verification": {
    "en": "SC/ST woman agricultural labourer, land and seller rules, income and approvals",
    "ta": "ஆதிதிராவிடர்/பழங்குடியினர் பெண் விவசாயத் தொழிலாளர், நில/விற்பவர் விதி, வருமானம், ஒப்புதல்",
    "hi": "SC/ST महिला कृषि मजदूर, भूमि/विक्रेता नियम, आय एवं स्वीकृति"
  },
  "verifiedOn": "2026-12-23"
},
{
  "id": "tn-disability-bus-concession",
  "state": "tamil_nadu",
  "category": "transport",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://www.scd.tn.gov.in/social_sec_schemes.php",
  "statusSourceUrl": "https://www.scd.tn.gov.in/social_sec_schemes.php",
  "documentsSourceUrl": "https://www.scd.tn.gov.in/social_sec_schemes.php",
  "aliases": [
    "disability bus pass",
    "free travel disability"
  ],
  "name": {
    "en": "Bus Travel Concession for Persons with Disabilities",
    "ta": "மாற்றுத்திறனாளிகளுக்கான பேருந்து பயணச் சலுகை",
    "hi": "दिव्यांग व्यक्तियों हेतु बस यात्रा रियायत"
  },
  "description": {
    "en": "Free or reduced-fare journeys on eligible state buses, depending on disability category, distance and purpose. The department describes specific free journeys and separate 75% fare concession; check the required pass and escort rules.",
    "ta": "மாற்றுத்திறன் வகை, பயண தூரம் மற்றும் காரணத்தைப் பொறுத்து தகுதியான அரசு பேருந்துகளில் இலவச/குறைந்த கட்டணப் பயணம். குறிப்பிட்ட இலவச பயணங்கள் மற்றும் தனி 75% கட்டணச் சலுகை; பயண அட்டை, துணையாளர் விதிகளை உறுதி செய்யவும்.",
    "hi": "दिव्यांगता श्रेणी, दूरी और उद्देश्य के अनुसार पात्र सरकारी बसों में मुफ्त या रियायती यात्रा। विभाग कुछ मुफ्त यात्राओं और अलग 75% किराया छूट का विवरण देता है। पास और सहायक नियम पूछें."
  },
  "apply": {
    "en": [
      "Contact the District Differently Abled Welfare Officer for the pass appropriate to disability, journey and escort.",
      "Take the relevant identity and purpose evidence; verify the accepted bus service and pass with the operator."
    ],
    "ta": [
      "மாற்றுத்திறன், பயணம், துணையாளர் விதிக்கான பயண அட்டையை மாவட்ட மாற்றுத்திறனாளிகள் நல அலுவலரிடம் கேளுங்கள்.",
      "பொருந்தும் அடையாளம் மற்றும் பயண நோக்கச் சான்றுடன் அரசு பேருந்து சேவை/அட்டை விதியை உறுதி செய்யவும்."
    ],
    "hi": [
      "दिव्यांगता, यात्रा एवं सहायक के अनुसार पास के लिए जिला दिव्यांग कल्याण अधिकारी से पूछें।",
      "प्रासंगिक पहचान और यात्रा उद्देश्य प्रमाण लेकर बस सेवा तथा पास नियम जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Disability identity certificate/card",
      "Institution or employer bonafide if required for the journey",
      "Government doctor certificate for applicable escort concession"
    ],
    "ta": [
      "மாற்றுத்திறனாளர் அடையாளச் சான்று/அட்டை",
      "பயணத்திற்குத் தேவையானால் கல்வி அல்லது பணிச் சான்று",
      "பொருந்தும் துணையாளர் சலுகைக்கு அரசு மருத்துவர் சான்று"
    ],
    "hi": [
      "दिव्यांग पहचान प्रमाण/कार्ड",
      "यात्रा हेतु आवश्यक संस्था या रोजगार बोनाफाइड",
      "लागू सहायक रियायत के लिए सरकारी डॉक्टर प्रमाण"
    ]
  },
  "verification": {
    "en": "certified disability category, journey purpose, service, distance and escort requirement",
    "ta": "மாற்றுத்திறன் வகை, பயண நோக்கம், சேவை, தூரம், துணையாளர் தேவை",
    "hi": "प्रमाणित दिव्यांगता श्रेणी, यात्रा उद्देश्य, सेवा, दूरी व सहायक"
  },
  "verifiedOn": "2026-12-23"
},
{
  "id": "tn-career-study-circle",
  "state": "tamil_nadu",
  "category": "employment",
  "criteria": {
    "occupation": [
      "student",
      "unemployed"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://tamilnaducareerservices.tn.gov.in/Registration/vle_candidate_register",
  "statusSourceUrl": "https://tamilnaducareerservices.tn.gov.in/vle/faq",
  "documentsSourceUrl": "https://tamilnaducareerservices.tn.gov.in/Registration/vle_candidate_register",
  "aliases": [
    "study circle",
    "tnpsc coaching",
    "free competitive exam coaching"
  ],
  "name": {
    "en": "Tamil Nadu Free Competitive Exam Coaching (Study Circle)",
    "ta": "தமிழ்நாடு போட்டித்தேர்வு இலவச பயிற்சி (தன்னார்வ பயிலும் வட்டம்)",
    "hi": "तमिलनाडु मुफ्त प्रतियोगी परीक्षा कोचिंग (स्टडी सर्कल)"
  },
  "description": {
    "en": "Government competitive exam aspirants can use the state Virtual Learning Portal for preparation; district in-person coaching depends on announced schedules. No guaranteed job or exam eligibility. Free virtual study resources in Tamil and English, mock tests and updates from Tamil Nadu Employment and Training Department. District study circle availability is confirmed separately.",
    "ta": "அரசுப் போட்டித்தேர்வுக்குத் தயாராகும் மாணவர்கள்/இளைஞர்கள் மாநில மெய்நிகர் கற்றல் தளத்தைப் பயன்படுத்தலாம்; மாவட்ட நேரடி பயிற்சி அட்டவணைக்கு உட்பட்டது. வேலை அல்லது தேர்வு தகுதி உறுதி இல்லை. தமிழ்/ஆங்கிலத்தில் இலவச மெய்நிகர் பாடக்குறிப்பு, மாதிரித் தேர்வு, தமிழ்நாடு வேலைவாய்ப்பு மற்றும் பயிற்சித் துறை புதுப்பிப்புகள்; மாவட்ட பயிற்சி கிடைப்பது தனியாக உறுதி.",
    "hi": "सरकारी प्रतियोगी परीक्षा अभ्यर्थी राज्य वर्चुअल पोर्टल उपयोग कर सकते हैं; जिला प्रत्यक्ष कक्षा घोषित कार्यक्रम पर निर्भर। नौकरी या परीक्षा पात्रता की गारंटी नहीं। तमिल/अंग्रेजी में मुफ्त वर्चुअल अध्ययन, मॉक टेस्ट व तमिलनाडु रोजगार प्रशिक्षण विभाग अपडेट। जिला स्टडी सर्किल उपलब्धता अलग जाँचें।"
  },
  "apply": {
    "en": [
      "Open Register as Candidate, complete the official form and choose one training category including competitive-exam coaching. Training preference can be changed after login. Existing registrants sign in; district in-person classes may require separate enrollment.",
      "Register on the official virtual-learning portal and choose a competitive exam coaching category.",
      "Use available Tamil/English study materials and mock tests; ask your district employment centre about current in-person classes."
    ],
    "ta": [
      "Register as Candidate திறந்து அரசு படிவத்தைப் பூர்த்தி செய்து போட்டித்தேர்வு பயிற்சி உள்ளிட்ட ஒரு வகையைத் தேர்வு. உள்நுழைந்தபின் விருப்பத்தை மாற்றலாம். ஏற்கெனவே பதிவாளர் உள்நுழையவும்; மாவட்ட நேரடி வகுப்புக்கு தனிப்பதிவு இருக்கலாம்.",
      "அரசு மெய்நிகர் கற்றல் தளத்தில் பதிவு செய்து போட்டித்தேர்வு பயிற்சிப் பிரிவைத் தேர்வு செய்யவும்.",
      "தமிழ்/ஆங்கிலப் பாடக்குறிப்புகள், மாதிரித் தேர்வுகளைப் பயன்படுத்துங்கள்; நேரடி பயிற்சியை மாவட்ட வேலைவாய்ப்பு மையத்தில் கேளுங்கள்."
    ],
    "hi": [
      "Register as Candidate खोलें, सरकारी फॉर्म भरें, प्रतियोगी परीक्षा समेत एक प्रशिक्षण श्रेणी चुनें। लॉगिन बाद पसंद बदल सकते हैं। मौजूदा पंजीकृत लॉगिन करें; जिला प्रत्यक्ष कक्षा अलग नामांकन माँग सकती है।",
      "सरकारी वर्चुअल लर्निंग पोर्टल पर पंजीकरण कर प्रतियोगी परीक्षा श्रेणी चुनें।",
      "तमिल/अंग्रेजी अध्ययन सामग्री व मॉक टेस्ट लें; जिला रोजगार केंद्र से वर्तमान कक्षाएँ पूछें।"
    ]
  },
  "documents": {
    "en": [
      "Official candidate registration: personal details and educational qualification",
      "Mobile, email, district/address/PIN and username/password (government portal only)",
      "Optional: Aadhaar, ration card and employment registration number; no universal document uploads shown",
      "Confirm district-specific coaching documents with that office"
    ],
    "ta": [
      "அரசு விண்ணப்பதாரர் பதிவு: தனிப்பட்ட விவரம், கல்வித் தகுதி",
      "கைபேசி, மின்னஞ்சல், மாவட்டம்/முகவரி/PIN, பயனர் பெயர்/கடவுச்சொல் (அரசு தளத்தில் மட்டும்)",
      "விருப்பம்: ஆதார், குடும்ப அட்டை, வேலைவாய்ப்புப் பதிவு எண்; பொதுவான ஆவணப் பதிவேற்றம் காட்டவில்லை",
      "மாவட்ட பயிற்சி ஆவணங்களை அலுவலகத்தில் உறுதி"
    ],
    "hi": [
      "सरकारी उम्मीदवार पंजीकरण: व्यक्तिगत विवरण, शैक्षिक योग्यता",
      "मोबाइल, ईमेल, जिला/पता/PIN, यूज़रनाम/पासवर्ड (केवल सरकारी पोर्टल)",
      "वैकल्पिक: आधार, राशन, रोजगार पंजीकरण नंबर; सार्वभौमिक अपलोड नहीं दिखा",
      "जिला कोचिंग दस्तावेज कार्यालय से जाँचें"
    ]
  },
  "verification": {
    "en": "exam preparation interest and current course/class availability",
    "ta": "போட்டித்தேர்வு ஆர்வம் மற்றும் நடப்பு பயிற்சி கிடைப்பது",
    "hi": "परीक्षा तैयारी रुचि और वर्तमान कक्षा उपलब्धता"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-adw-funeral",
  "state": "tamil_nadu",
  "category": "social",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://tnadw.tn.gov.in/schemes/funeral-rites-assistance",
  "statusSourceUrl": "https://tnadw.tn.gov.in/schemes/funeral-rites-assistance",
  "documentsSourceUrl": "https://tnadw.tn.gov.in/schemes/funeral-rites-assistance",
  "aliases": [
    "adw funeral assistance",
    "ஈமச்சடங்கு உதவி"
  ],
  "name": {
    "en": "Adi Dravidar and Tribal Funeral Assistance",
    "ta": "ஆதிதிராவிடர் மற்றும் பழங்குடியினர் ஈமச்சடங்கு உதவி",
    "hi": "आदि द्रविड़ और जनजातीय अंत्येष्टि सहायता"
  },
  "description": {
    "en": "₹5,000 toward funeral costs for qualifying Adi Dravidar, Tribal and converted Christian Adi Dravidar families. Annual family income must not exceed ₹72,000.",
    "ta": "தகுதியுள்ள ஆதிதிராவிடர், பழங்குடியினர் மற்றும் மதம் மாறிய கிறித்துவ ஆதிதிராவிடர் குடும்பங்களுக்கு ஈமச்சடங்கு செலவுக்கு ரூ.5,000; ஆண்டு குடும்ப வருமானம் ரூ.72,000 வரை.",
    "hi": "पात्र आदि द्रविड़, जनजातीय व ईसाई धर्मांतरित आदि द्रविड़ परिवारों को अंत्येष्टि हेतु ₹5,000; वार्षिक पारिवारिक आय अधिकतम ₹72,000।"
  },
  "apply": {
    "en": [
      "Contact local BDO or town/municipal/corporation office or DADWO for form and current process.",
      "Confirm applicable deadline and documents, then submit through instructed official route."
    ],
    "ta": [
      "உள்ளூர் BDO அல்லது பேரூராட்சி/நகராட்சி/மாநகராட்சி அலுவலகம்/DADWOவில் படிவம் கேளுங்கள்.",
      "பொருந்தும் கடைசி தேதி/ஆவணம் உறுதி செய்து அரசு வழியில் சமர்ப்பிக்கவும்."
    ],
    "hi": [
      "स्थानीय BDO या नगर निकाय/DADWO से फॉर्म और वर्तमान प्रक्रिया पूछें।",
      "लागू अंतिम तिथि व दस्तावेज जाँचकर सरकारी मार्ग पर जमा करें।"
    ]
  },
  "documents": {
    "en": [
      "Ask the administering office which proof of death/bereavement is required",
      "Ask for prescribed community and annual family income proof; full checklist not published"
    ],
    "ta": [
      "இறப்பு/துக்க நிகழ்வு ஆதாரம் எது தேவை அலுவலகத்தில் கேளுங்கள்",
      "சமூகப் பிரிவு, குடும்ப ஆண்டு வருமான ஆதாரம் எது தேவை உறுதி; முழுப் பட்டியல் இல்லை"
    ],
    "hi": [
      "मृत्यु के लिए कौन सा प्रमाण चाहिए, कार्यालय से पूछें",
      "समुदाय और वार्षिक आय का निर्धारित प्रमाण पूछें; पूर्ण सूची प्रकाशित नहीं"
    ]
  },
  "verification": {
    "en": "bereavement, qualifying community, family income and local claim deadline",
    "ta": "குடும்பத்தில் இறப்பு, சமூகத் தகுதி, குடும்ப வருமானம், உள்ளூர் காலவரம்பு",
    "hi": "परिवार में मृत्यु, पात्र समुदाय, पारिवारिक आय और स्थानीय समय सीमा"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-adw-occupational-tools",
  "state": "tamil_nadu",
  "category": "business",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://tnadw.tn.gov.in/schemes/sewing-machines-ironing-boxes",
  "statusSourceUrl": "https://tnadw.tn.gov.in/schemes/sewing-machines-ironing-boxes",
  "documentsSourceUrl": "https://tnadw.tn.gov.in/schemes/sewing-machines-ironing-boxes",
  "aliases": [
    "adw sewing machine",
    "free ironing box",
    "இலவச தேய்ப்பு பெட்டி"
  ],
  "name": {
    "en": "ADW Free Sewing Machines and Ironing Boxes",
    "ta": "ஆதிதிராவிடர் நல இலவச தையல் இயந்திரம் மற்றும் தேய்ப்பு பெட்டி",
    "hi": "आदि द्रविड़ कल्याण मुफ्त सिलाई मशीन और इस्त्री"
  },
  "description": {
    "en": "Tools for eligible low-income Adi Dravidar, Tribal and converted Christian Adi Dravidar people. The department lists ₹1 lakh income; sewing ages 25–45 and ironing ages 25–60. Confirm applicable income period and current intake.",
    "ta": "குறைந்த வருமானமுள்ள தகுதியான ஆதிதிராவிடர், பழங்குடியினர் மற்றும் மதம் மாறிய கிறித்துவ ஆதிதிராவிடர்களுக்கு தொழில் கருவிகள். வருமானம் ரூ.1 லட்சம் எனத் துறை குறிப்பிடுகிறது; தையல் 25–45 வயது, தேய்ப்பு 25–60 வயது. வருமானக் காலம், விண்ணப்ப நிலையை உறுதிசெய்யவும்.",
    "hi": "पात्र कम आय वाले आदि द्रविड़, जनजातीय और धर्मांतरित ईसाई आदि द्रविड़ लोगों को औजार। विभाग ₹1 लाख आय बताता है; सिलाई आयु 25–45, इस्त्री 25–60। आय अवधि व वर्तमान आवेदन की पुष्टि करें।"
  },
  "apply": {
    "en": [
      "Contact DADWO or District Collector and choose sewing (25–45) or ironing (25–60) component.",
      "Submit the correct certificate for the selected tool and verify current distribution."
    ],
    "ta": [
      "DADWO/மாவட்ட ஆட்சியரிடம் தையல் 25–45 அல்லது தேய்ப்பு 25–60 பிரிவை உறுதி.",
      "தேர்ந்தெடுத்த கருவிக்கான உரிய சான்று சமர்ப்பித்து நடப்பு விநியோகம் உறுதி."
    ],
    "hi": [
      "DADWO/कलेक्टर से सिलाई 25–45 या इस्त्री 25–60 श्रेणी जाँचें।",
      "चुने औजार का सही प्रमाण जमा करें और वितरण जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Sewing machine only: sewing training certificate",
      "For requested tool, certificate of not receiving same free tool under another scheme",
      "If previous receipt: confirm seven-year interval and current age/community/income documentation with district"
    ],
    "ta": [
      "தையல் இயந்திரத்திற்கு மட்டும் தையல் பயிற்சிச் சான்று",
      "கோரிய கருவியை வேறு திட்டத்தில் இலவசமாக பெறாத சான்று",
      "முன்பு பெற்றிருந்தால் ஏழு ஆண்டு இடைவெளி; வயது/சமூகம்/வருமான ஆவணம் உறுதி"
    ],
    "hi": [
      "केवल सिलाई मशीन हेतु प्रशिक्षण प्रमाण",
      "माँगे औजार का अन्य योजना से मुफ्त लाभ न लेने का प्रमाण",
      "पहले मिला हो तो सात वर्ष अंतर; आयु/समुदाय/आय प्रमाण जिला पुष्टि"
    ]
  },
  "verification": {
    "en": "community, income, age, chosen tool, training and prior receipt",
    "ta": "இனம், வருமானம், வயது, கருவி, பயிற்சி, முன்பு பெற்ற விவரம்",
    "hi": "समुदाय, आय, आयु, चुना औजार, प्रशिक्षण, पूर्व लाभ"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-uwwb-family-pension",
  "state": "tamil_nadu",
  "category": "social",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "statusSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "documentsSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "aliases": [
    "construction worker family pension",
    "கட்டுமான குடும்ப ஓய்வூதியம்"
  ],
  "name": {
    "en": "Construction Workers Board Family Pension",
    "ta": "கட்டுமானத் தொழிலாளர் வாரிய குடும்ப ஓய்வூதியம்",
    "hi": "निर्माण श्रमिक बोर्ड पारिवारिक पेंशन"
  },
  "description": {
    "en": "Surviving spouse of a deceased construction-board pensioner may claim a family pension if not already receiving a government pension. Confirm the current amount with the board.",
    "ta": "இறந்த கட்டுமான வாரிய ஓய்வூதியதாரரின் கணவர் அல்லது மனைவி ஏற்கனவே அரசு ஓய்வூதியம் பெறாவிட்டால் குடும்ப ஓய்வூதியம் கோரலாம். தொகையை வாரியத்தில் உறுதிசெய்யவும்.",
    "hi": "दिवंगत निर्माण बोर्ड पेंशनर का जीवनसाथी, यदि सरकारी पेंशन नहीं ले रहा, पारिवारिक पेंशन मांग सकता है। राशि बोर्ड से जाँचें।"
  },
  "apply": {
    "en": [
      "Select the construction family pension claim on the official portal (Form CCC).",
      "The surviving spouse submits the pension and death records for board review."
    ],
    "ta": [
      "அரசுக் கோரிக்கை தளத்தில் கட்டுமான குடும்ப ஓய்வூதியம் (படிவம் CCC) தேர்வு செய்யுங்கள்.",
      "உயிருடன் உள்ள துணைவர் ஓய்வூதிய, இறப்புச் சான்றுகளை வாரியப் பரிசீலனைக்கு சமர்ப்பிக்கவும்."
    ],
    "hi": [
      "सरकारी दावा पोर्टल में निर्माण पारिवारिक पेंशन (फॉर्म CCC) चुनें।",
      "जीवित जीवनसाथी पेंशन और मृत्यु के रिकॉर्ड बोर्ड की जाँच हेतु जमा करे।"
    ]
  },
  "documents": {
    "en": [
      "Deceased pensioner’s pension payment order",
      "Death certificate",
      "Legal heir certificate",
      "Original board member card (all pages) and family card",
      "Bank passbook first page and last transaction page showing transactions in the last six months and MICR",
      "Official Aadhaar proof; provide only on the government portal"
    ],
    "ta": [
      "இறந்தவரின் ஓய்வூதிய வழங்கல் ஆணை",
      "இறப்புச் சான்று",
      "வாரிசுச் சான்று",
      "வாரிய உறுப்பினர் அட்டை அசல் (அனைத்து பக்கங்கள்) மற்றும் குடும்ப அட்டை",
      "வங்கிக் கணக்குப் புத்தக முதல் பக்கம், கடந்த ஆறு மாத பரிவர்த்தனை மற்றும் MICR உள்ள இறுதிப் பக்கம்",
      "அரசுத் தளத்தில் மட்டும் ஆதார் சான்று"
    ],
    "hi": [
      "दिवंगत का पेंशन भुगतान आदेश",
      "मृत्यु प्रमाणपत्र",
      "कानूनी उत्तराधिकारी प्रमाणपत्र",
      "मूल बोर्ड सदस्यता कार्ड (सभी पृष्ठ) और राशन कार्ड",
      "बैंक पासबुक का पहला और अंतिम लेनदेन पृष्ठ, पिछले छह माह के लेनदेन और MICR सहित",
      "आधार प्रमाण केवल सरकारी पोर्टल पर"
    ]
  },
  "verification": {
    "en": "spouse, deceased member’s pension, board and other government pension",
    "ta": "துணைவர் உறவு, இறந்தவரின் ஓய்வூதியம், வாரியம், பிற அரசு ஓய்வூதியம்",
    "hi": "जीवनसाथी, दिवंगत सदस्य की पेंशन, बोर्ड और अन्य सरकारी पेंशन"
  },
  "verifiedOn": "2026-12-28"
},
{
  "id": "tn-uwwb-funeral",
  "state": "tamil_nadu",
  "category": "social",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "statusSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "documentsSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "aliases": [
    "worker natural death assistance",
    "தொழிலாளர் இயற்கை மரணம்"
  ],
  "name": {
    "en": "Unorganised Workers Board Natural Death and Funeral Assistance",
    "ta": "அமைப்புசாரா தொழிலாளர் வாரிய இயற்கை மரணம் மற்றும் ஈமச்சடங்கு உதவி",
    "hi": "असंगठित श्रमिक बोर्ड प्राकृतिक मृत्यु व अंत्येष्टि सहायता"
  },
  "description": {
    "en": "Death and funeral claim for a registered worker’s nominee or legal heir; a guardian can claim for a minor. Benefit depends on the relevant board.",
    "ta": "பதிவு பெற்ற தொழிலாளரின் இயற்கை மரணம் மற்றும் ஈமச்சடங்கிற்கு நியமனதாரர் அல்லது வாரிசு கோரலாம்; சிறுவருக்கு பாதுகாவலர் கோரலாம். தொகை வாரியத்தைப் பொறுத்தது.",
    "hi": "पंजीकृत श्रमिक की प्राकृतिक मृत्यु व अंत्येष्टि के लिए नामित व्यक्ति या उत्तराधिकारी दावा कर सकता है; नाबालिग के लिए अभिभावक। राशि बोर्ड पर निर्भर है।"
  },
  "apply": {
    "en": [
      "Choose natural death/funeral claim in the official portal: construction Form D, driver X, other manual workers IX.",
      "Nominee or legal heir submits the claim stating cause of death; confirm claim deadline with the board."
    ],
    "ta": [
      "அரசு தளத்தில் இயற்கை மரணம்/ஈமச்சடங்கு கோரிக்கை: கட்டுமானம் D, ஓட்டுநர் X, இதர உடலுழைப்பு IX.",
      "நியமனதாரர் அல்லது வாரிசு இறப்புக் காரணத்துடன் கோரவும்; கடைசி நாளை வாரியத்தில் உறுதிசெய்யவும்."
    ],
    "hi": [
      "पोर्टल पर प्राकृतिक मृत्यु/अंत्येष्टि दावा चुनें: निर्माण D, चालक X, अन्य श्रमिक IX।",
      "नामित व्यक्ति या उत्तराधिकारी मृत्यु का कारण बताकर दावा करे; समय सीमा बोर्ड से जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Death certificate",
      "Legal heir certificate if no valid nominee",
      "Employment verification certificate",
      "Original board member card (all pages) and family card",
      "Bank passbook first page and last transaction page showing transactions in the last six months and MICR",
      "Official Aadhaar proof; provide only on the government portal"
    ],
    "ta": [
      "இறப்புச் சான்று",
      "செல்லத்தக்க நியமனதாரர் இல்லாவிட்டால் வாரிசுச் சான்று",
      "பணிச் சரிபார்ப்புச் சான்று",
      "வாரிய உறுப்பினர் அட்டை அசல் (அனைத்து பக்கங்கள்) மற்றும் குடும்ப அட்டை",
      "வங்கிக் கணக்குப் புத்தக முதல் பக்கம், கடந்த ஆறு மாத பரிவர்த்தனை மற்றும் MICR உள்ள இறுதிப் பக்கம்",
      "அரசுத் தளத்தில் மட்டும் ஆதார் சான்று"
    ],
    "hi": [
      "मृत्यु प्रमाणपत्र",
      "मान्य नामांकन न होने पर उत्तराधिकारी प्रमाण",
      "रोजगार सत्यापन प्रमाण",
      "मूल बोर्ड सदस्यता कार्ड (सभी पृष्ठ) और राशन कार्ड",
      "बैंक पासबुक का पहला और अंतिम लेनदेन पृष्ठ, पिछले छह माह के लेनदेन और MICR सहित",
      "आधार प्रमाण केवल सरकारी पोर्टल पर"
    ]
  },
  "verification": {
    "en": "board registration, nominee/heir, death cause and claim timing",
    "ta": "வாரியப் பதிவு, நியமனதாரர்/வாரிசு, இறப்புக் காரணம், காலவரம்பு",
    "hi": "बोर्ड पंजीकरण, नामित व्यक्ति/उत्तराधिकारी, मृत्यु का कारण व समय"
  },
  "verifiedOn": "2026-12-28"
},
{
  "id": "tn-uwwb-accident",
  "state": "tamil_nadu",
  "category": "social",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "statusSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "documentsSourceUrl": "https://tnuwwb.tn.gov.in/claims/login",
  "aliases": [
    "worker accident disability assistance",
    "தொழிலாளர் விபத்து ஊன உதவி"
  ],
  "name": {
    "en": "Unorganised Workers Board Accident Assistance",
    "ta": "அமைப்புசாரா தொழிலாளர் வாரிய விபத்து உதவி",
    "hi": "असंगठित श्रमिक बोर्ड दुर्घटना सहायता"
  },
  "description": {
    "en": "Board claim for accidental death or qualifying work-related disability, with applicable wheelchair or artificial limb support. Rules differ by board and worksite claim type; confirm the amount.",
    "ta": "விபத்து மரணம் அல்லது தகுதியுள்ள பணி சார்ந்த விபத்து ஊனத்திற்கு வாரிய உதவி; பொருந்தினால் சக்கர நாற்காலி, செயற்கை உறுப்பு உதவி. வாரியம், பணியிடக் கோரிக்கைக்கு விதிகள் வேறுபடும்.",
    "hi": "दुर्घटना में मृत्यु या पात्र कार्य-संबंधी दिव्यांगता हेतु बोर्ड दावा; लागू होने पर व्हीलचेयर/कृत्रिम अंग सहायता। बोर्ड व कार्यस्थल के नियम अलग हैं।"
  },
  "apply": {
    "en": [
      "Notify relevant board promptly; manual/driver accident intimation within three days.",
      "Choose ordinary construction C, driver VIII, manual VII or construction worksite B1, and confirm claimant/eligibility.",
      "Use official claims portal, upload only applicable death or disability evidence and include funeral or assistive-device claim where applicable."
    ],
    "ta": [
      "உரிய வாரியத்திற்கு உடனே தெரிவிக்கவும்; உடலுழைப்பு/ஓட்டுநர் விபத்து அறிக்கை 3 நாட்களில்.",
      "சாதாரண கட்டுமான C, ஓட்டுநர் VIII, உடலுழைப்பு VII அல்லது பணியிட B1 தேர்வு; மனுதாரர்/தகுதி உறுதி.",
      "அரசு மனுத் தளத்தில் பொருந்தும் மரண/ஊன ஆவணங்கள் மட்டும்; ஈமச்சடங்கு/உதவிக் கருவி மனு பொருந்தினால் சேர்க்கவும்."
    ],
    "hi": [
      "बोर्ड को तत्काल सूचना; मैनुअल/चालक दुर्घटना सूचना तीन दिन में।",
      "सामान्य निर्माण C, चालक VIII, मैनुअल VII या निर्माण कार्यस्थल B1; दावेदार/पात्रता पुष्टि।",
      "सरकारी दावा पोर्टल में लागू मृत्यु/दिव्यांगता प्रमाण ही; अंतिम संस्कार या सहायक उपकरण दावा लागू हो तो जोड़ें।"
    ]
  },
  "documents": {
    "en": [
      "Accident intimation: drivers Form VII, manual Form VI; construction worksite employer Form B. Confirm applicable board.",
      "FIR attested by jurisdiction police inspector",
      "Death only: original death certificate, legal heir if no nominee, attested post-mortem (chemical analysis report if pending in worksite case)",
      "Disability only: govt hospital Civil Assistant Surgeon or above certificate with percentage, seal and registration number; discharge summary",
      "Registered route: board ID all pages, family card, Aadhaar, bank passbook first/last transaction pages with six months transactions and MICR; unregistered worksite uses route-specific checklist"
    ],
    "ta": [
      "விபத்து அறிக்கை: ஓட்டுநர் VII, உடலுழைப்பு VI; கட்டுமான பணியிட முதலாளி B. வாரியம் உறுதி.",
      "சம்பந்தப்பட்ட காவல் ஆய்வாளர் சான்றொப்ப FIR",
      "மரணத்திற்கு மட்டும் இறப்புச் சான்று, நியமனதாரர் இல்லையெனில் வாரிசு, சான்றொப்ப பிரேத பரிசோதனை (பணியிடத்தில் தேங்கியிருந்தால் இரசாயன அறிக்கை)",
      "ஊனத்திற்கு மட்டும் அரசு மருத்துவமனை உதவி சிவில் சர்ஜன் அல்லது மேல் சான்று சதவீதம்/முத்திரை/பதிவு எண்; டிஸ்சார்ஜ் அறிக்கை",
      "பதிவு வழி: வாரிய அட்டை அனைத்துப் பக்கம், குடும்ப அட்டை, ஆதார், வங்கி முதல்/கடைசி பக்கம் 6 மாதம் மற்றும் MICR; பதிவு இல்லா பணியிடத்திற்கு தனிப் பட்டியல்"
    ],
    "hi": [
      "दुर्घटना सूचना: चालक VII, मैनुअल VI; निर्माण कार्यस्थल नियोक्ता B। बोर्ड पुष्टि",
      "संबंधित पुलिस निरीक्षक प्रमाणित FIR",
      "केवल मृत्यु: मूल मृत्यु प्रमाण, नामांकन न हो उत्तराधिकारी, प्रमाणित पोस्टमार्टम (कार्यस्थल मामले में लंबित रासायनिक रिपोर्ट)",
      "केवल दिव्यांगता: सरकारी अस्पताल सिविल सहायक सर्जन या उच्च प्रमाण प्रतिशत/मुहर/पंजीकरण; डिस्चार्ज",
      "पंजीकृत: बोर्ड ID सभी पृष्ठ, परिवार कार्ड, आधार, पासबुक पहला/अंतिम पृष्ठ छह माह लेनदेन व MICR; अपंजीकृत कार्यस्थल हेतु अलग सूची"
    ]
  },
  "verification": {
    "en": "accident type, board eligibility, workplace link and intimation deadline",
    "ta": "விபத்து வகை, வாரியத் தகுதி, பணி தொடர்பு, அறிவிப்பு காலவரம்பு",
    "hi": "दुर्घटना प्रकार, बोर्ड पात्रता, कार्य से संबंध और सूचना समय"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-micro-irrigation",
  "state": "tamil_nadu",
  "category": "agriculture",
  "criteria": {
    "occupation": [
      "farmer"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://www.tnhorticulture.tn.gov.in/",
  "statusSourceUrl": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/citizen_charter/5--CC-Agriculture-2026-27-TAM-WEB.pdf#page=86",
  "documentsSourceUrl": "https://tnhorticulture.tn.gov.in/",
  "aliases": [
    "mimis",
    "drip irrigation",
    "நுண்ணீர் பாசனம்"
  ],
  "name": {
    "en": "Per Drop More Crop: Tamil Nadu Micro Irrigation",
    "ta": "ஒரு துளி அதிக பயிர்: தமிழ்நாடு நுண்ணீர் பாசனம்",
    "hi": "प्रति बूंद अधिक फसल: तमिलनाडु सूक्ष्म सिंचाई"
  },
  "description": {
    "en": "Farmers with their own or shared pumping/irrigation facility on own or leased agricultural land. Small/marginal status, land extent and crop need verification. A 2025–26 charter specifies registered lease of seven years; verify current lease rules locally. General PDMC drip/sprinkler for suitable horticulture and agricultural crops: 100% eligible subsidy for small/marginal farmers up to 2 hectares; 75% for other farmers up to 5 hectares. Tamil Nadu bears GST on micro-irrigation components. Sanction and eligible cost limits still apply.",
    "ta": "சொந்த அல்லது பகிர்வு பாசன வசதியுடன் சொந்த/குத்தகை வேளாண் நிலம் வைத்த விவசாயிகள். சிறு/குறு நிலை, பரப்பு, பயிர் உறுதி. 2025–26 சாசனம் பதிவு குத்தகை 7 ஆண்டுகள் குறிப்பிடுகிறது; நடப்பு குத்தகை விதி உள்ளூரில் உறுதி. பொது PDMC சொட்டு/தெளிப்பு நீர்ப்பாசனம்: சிறு/குறு விவசாயிக்கு 2 எக்டர் வரை 100%; இதர விவசாயிக்கு 5 எக்டர் வரை 75%. கருவிகளுக்கான GST தமிழக அரசு ஏற்கிறது. உரிய செலவு வரம்பு/ஒப்புதல் பொருந்தும்.",
    "hi": "स्वयं या साझा पंप/सिंचाई सुविधा अपनी या पट्टे की कृषि भूमि पर रखने वाले किसान। लघु/सीमांत स्थिति, क्षेत्र व फसल जाँचें। 2025–26 चार्टर सात वर्ष पंजीकृत पट्टा बताता है; वर्तमान नियम स्थानीय स्तर पर जाँचें। सामान्य PDMC ड्रिप/स्प्रिंकलर: लघु/सीमांत किसान को 2 हेक्टेयर तक 100%; अन्य को 5 हेक्टेयर तक 75%। घटक GST तमिलनाडु सरकार वहन करती है। पात्र लागत व मंजूरी लागू।"
  },
  "apply": {
    "en": [
      "Open the department site and choose the MIMIS micro-irrigation application.",
      "Ask the block agriculture or horticulture officer about crop, water source and current subsidy allocation before applying.",
      "Use the official Micro Irrigation (MIMIS) link or local horticulture/agriculture office and confirm land or registered lease records, irrigation source, farmer category and crop. No full current general-application checklist is established by the charter; get exact list before purchase."
    ],
    "ta": [
      "துறை இணையதளத்தில் MIMIS நுண்ணீர் பாசன விண்ணப்பத்தைத் தேர்வு செய்யுங்கள்.",
      "பயிர், நீர் வசதி, நடப்பு மானிய ஒதுக்கீடு குறித்து வட்டார வேளாண் அல்லது தோட்டக்கலை அலுவலரிடம் உறுதிசெய்யுங்கள்.",
      "அரசு நுண்ணீர்ப் பாசனம் MIMIS இணைப்பு அல்லது உள்ளூர் தோட்டக்கலை/வேளாண் அலுவலகம்; நில/பதிவு குத்தகை, நீர் மூலம், விவசாயி வகை, பயிர் உறுதி. சாசனம் முழு நடப்பு மனு ஆவணப் பட்டியல் தரவில்லை; வாங்குமுன் பெறுங்கள்."
    ],
    "hi": [
      "विभाग की वेबसाइट से MIMIS सूक्ष्म सिंचाई आवेदन चुनें।",
      "आवेदन से पहले फसल, जल स्रोत और वर्तमान आवंटन ब्लॉक कृषि या उद्यान अधिकारी से जाँचें।",
      "आधिकारिक MIMIS लिंक या स्थानीय बागवानी/कृषि कार्यालय से भूमि/पंजीकृत पट्टा, जल स्रोत, किसान श्रेणी व फसल जाँचें। चार्टर पूरी वर्तमान आवेदन सूची नहीं देता; खरीद से पहले लें।"
    ]
  },
  "documents": {
    "en": [
      "Use the official Micro Irrigation (MIMIS) link or local horticulture/agriculture office and confirm land or registered lease records, irrigation source, farmer category and crop. No full current general-application checklist is established by the charter; get exact list before purchase."
    ],
    "ta": [
      "அரசு நுண்ணீர்ப் பாசனம் MIMIS இணைப்பு அல்லது உள்ளூர் தோட்டக்கலை/வேளாண் அலுவலகம்; நில/பதிவு குத்தகை, நீர் மூலம், விவசாயி வகை, பயிர் உறுதி. சாசனம் முழு நடப்பு மனு ஆவணப் பட்டியல் தரவில்லை; வாங்குமுன் பெறுங்கள்."
    ],
    "hi": [
      "आधिकारिक MIMIS लिंक या स्थानीय बागवानी/कृषि कार्यालय से भूमि/पंजीकृत पट्टा, जल स्रोत, किसान श्रेणी व फसल जाँचें। चार्टर पूरी वर्तमान आवेदन सूची नहीं देता; खरीद से पहले लें।"
    ]
  },
  "verification": {
    "en": "district, land/lease, water source, area, farmer category and current funding",
    "ta": "மாவட்டம், நிலம்/குத்தகை, நீர் வசதி, பரப்பு, விவசாயி வகை மற்றும் நடப்பு நிதி",
    "hi": "जिला, भूमि/पट्टा, जल स्रोत, क्षेत्रफल, किसान श्रेणी और वर्तमान निधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-tabcedco-individual",
  "state": "tamil_nadu",
  "category": "business",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://www.tabcedco.tn.gov.in/ONLINE/",
  "statusSourceUrl": "https://www.tabcedco.tn.gov.in/WEB/EN/SCHEME/ILS",
  "documentsSourceUrl": "https://www.tabcedco.tn.gov.in/WEB/EN/LOAN/ELIGIBILITY",
  "aliases": [
    "tabcedco individual loan",
    "தனிநபர் கடன்"
  ],
  "name": {
    "en": "TABCEDCO Individual Business Loan",
    "ta": "டாப்செட்கோ தனிநபர் தொழில் கடன்",
    "hi": "TABCEDCO व्यक्तिगत व्यवसाय ऋण"
  },
  "description": {
    "en": "Repayable business credit up to ₹25 lakh for BC/MBC/DNC residents, aged 18–60, annual family income at most ₹5 lakh. Published rates are 7–8% with 5% applicant contribution; sanction depends on lender assessment. Only one loan per family and one scheme at a time.",
    "ta": "BC/MBC/DNC பிரிவினருக்கு திருப்பிச் செலுத்த வேண்டிய தொழில் கடன் ரூ.25 லட்சம் வரை; வயது 18–60, ஆண்டு குடும்ப வருமானம் ரூ.5 லட்சம் வரை. வட்டி 7–8%, சொந்தப் பங்கு 5%; கடன் நிறுவன முடிவைப் பொறுத்தது. குடும்பத்திற்கு ஒரு கடன், ஒரே நேரத்தில் ஒரு திட்டம்.",
    "hi": "BC/MBC/DNC निवासियों को ₹25 लाख तक चुकाने योग्य व्यवसाय ऋण; आयु 18–60, वार्षिक पारिवारिक आय ₹5 लाख तक। प्रकाशित ब्याज 7–8%, स्वयं अंश 5%; मंजूरी ऋणदाता पर निर्भर। परिवार को एक ऋण, एक समय एक योजना।"
  },
  "apply": {
    "en": [
      "Register once at the official TABCEDCO portal and select Individual Loan Scheme.",
      "For requests above ₹1 lakh prepare a project report; submit via the official channel and track sanction. Ask a cooperative bank about security and repayment before accepting."
    ],
    "ta": [
      "அரசு டாப்செட்கோ தளத்தில் ஒருமுறை பதிவு செய்து தனிநபர் கடன் திட்டத்தைத் தேர்வு செய்யவும்.",
      "ரூ.1 லட்சத்துக்கு மேல் திட்ட அறிக்கை தயாரித்து அரசுத் தளத்தில் விண்ணப்பிக்கவும்; கடன் ஏற்கும் முன் பிணை, தவணை விவரங்களை கூட்டுறவு வங்கியில் கேளுங்கள்."
    ],
    "hi": [
      "सरकारी TABCEDCO पोर्टल पर एक बार पंजीकरण कर व्यक्तिगत ऋण चुनें।",
      "₹1 लाख से ऊपर परियोजना रिपोर्ट तैयार कर आधिकारिक माध्यम से आवेदन करें; स्वीकार करने से पहले सहकारी बैंक से सुरक्षा व पुनर्भुगतान पूछें।"
    ]
  },
  "documents": {
    "en": [
      "Identity, PAN, community, income, nativity and family card evidence for official portal only",
      "Project report for requests over ₹1 lakh; equipment quotation if relevant",
      "Photo and lender security records as applicable"
    ],
    "ta": [
      "அரசுத் தளத்திற்கு மட்டும் அடையாளம், PAN, சமூக, வருமான, இருப்பிடம், குடும்ப அட்டைச் சான்றுகள்",
      "ரூ.1 லட்சத்திற்கு மேல் திட்ட அறிக்கை; பொருந்தினால் விலைப்புள்ளி",
      "புகைப்படம், வங்கி கோரும் பிணை ஆவணங்கள்"
    ],
    "hi": [
      "केवल आधिकारिक पोर्टल के लिए पहचान, PAN, समुदाय, आय, मूल निवास व परिवार कार्ड प्रमाण",
      "₹1 लाख से ऊपर परियोजना रिपोर्ट; प्रासंगिक कोटेशन",
      "फोटो और ऋणदाता के आवश्यक सुरक्षा दस्तावेज"
    ]
  },
  "verification": {
    "en": "community, income, age, family loan history, project and lender sanction",
    "ta": "இனம், வருமானம், வயது, குடும்பக் கடன், தொழில் திட்டம், வங்கி ஒப்புதல்",
    "hi": "समुदाय, आय, आयु, पूर्व पारिवारिक ऋण, परियोजना व बैंक मंजूरी"
  },
  "verifiedOn": "2026-12-24"
},
{
  "id": "tn-tabcedco-group",
  "state": "tamil_nadu",
  "category": "business",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://www.tabcedco.tn.gov.in/ONLINE/",
  "statusSourceUrl": "https://www.tabcedco.tn.gov.in/WEB/EN/SCHEME/GLS",
  "documentsSourceUrl": "https://www.tabcedco.tn.gov.in/WEB/EN/LOAN/ELIGIBILITY",
  "aliases": [
    "tabcedco shg loan",
    "சுய உதவிக்குழு கடன்"
  ],
  "name": {
    "en": "TABCEDCO Self-Help Group Business Loan",
    "ta": "டாப்செட்கோ சுய உதவிக்குழு தொழில் கடன்",
    "hi": "TABCEDCO स्वयं सहायता समूह व्यवसाय ऋण"
  },
  "description": {
    "en": "Group business credit for self-help groups of up to 20 members, formed at least six months ago, with at least 60% BC/MBC/DNC membership and grading by Mahalir Thittam. Up to ₹1.25 lakh per member at published 6% interest. Official scheme page says ₹15 lakh group cap but FAQ says ₹25 lakh; confirm before applying.",
    "ta": "ஆறு மாதமாவது இயங்கும் அதிகபட்சம் 20 உறுப்பினர்கள் கொண்ட சுய உதவிக் குழு; குறைந்தது 60% BC/MBC/DNC, மகளிர் திட்ட தரமதிப்பீடு தேவை. நபருக்கு ரூ.1.25 லட்சம் வரை, அறிவித்த வட்டி 6%. குழு உச்சவரம்பு திட்டப் பக்கத்தில் ரூ.15 லட்சம், FAQ-இல் ரூ.25 லட்சம்; உறுதிசெய்து விண்ணப்பிக்கவும்.",
    "hi": "कम से कम छह महीने पुराने अधिकतम 20 सदस्य वाले समूह, 60% BC/MBC/DNC सदस्यता और महलिर थिट्टम ग्रेडिंग आवश्यक। प्रति सदस्य ₹1.25 लाख तक, प्रकाशित ब्याज 6%। समूह सीमा योजना पेज पर ₹15 लाख, FAQ में ₹25 लाख; आवेदन से पहले पुष्टि करें।"
  },
  "apply": {
    "en": [
      "Group leader registers the SHG and members on the official Group Loan Scheme portal.",
      "Confirm grading, member ages/incomes and final group ceiling with the district officer or cooperative bank before submitting a joint business request."
    ],
    "ta": [
      "குழுத் தலைவர் அரசுக் குழுக் கடன் தளத்தில் குழு, உறுப்பினர்களைப் பதிவு செய்யவும்.",
      "தரமதிப்பீடு, உறுப்பினர் வயது/வருமானம், குழு கடன் வரம்பு குறித்து மாவட்ட அலுவலர் அல்லது வங்கியில் உறுதிசெய்து விண்ணப்பிக்கவும்."
    ],
    "hi": [
      "समूह प्रमुख सरकारी समूह ऋण पोर्टल में समूह और सदस्य पंजीकृत करे।",
      "ग्रेडिंग, सदस्य आयु/आय और अंतिम समूह सीमा जिला अधिकारी या सहकारी बैंक से जाँचकर आवेदन करें।"
    ]
  },
  "documents": {
    "en": [
      "Group membership and Mahalir Thittam grading evidence (confirm exact form)",
      "Official portal member identity, income and community documents as applicable",
      "Business proposal and quotation; verify complete group checklist with district officer"
    ],
    "ta": [
      "குழு உறுப்பினர், மகளிர் திட்ட தரமதிப்பீடு சான்று (படிவத்தை உறுதிசெய்யவும்)",
      "அரசுத் தளத்திற்கு உறுப்பினர் அடையாளம், வருமானம், பொருந்தும் சமூகச் சான்றுகள்",
      "தொழில் யோசனை, விலைப்புள்ளி; முழுப் பட்டியலை மாவட்ட அலுவலரிடம் கேளுங்கள்"
    ],
    "hi": [
      "समूह सदस्यता व महलिर थिट्टम ग्रेडिंग प्रमाण (सटीक प्रपत्र जाँचें)",
      "सरकारी पोर्टल के सदस्य पहचान, आय और लागू समुदाय प्रमाण",
      "व्यवसाय प्रस्ताव और कोटेशन; पूरी सूची जिला अधिकारी से पूछें"
    ]
  },
  "verification": {
    "en": "group age, size, composition, grading, member income/age and current group ceiling",
    "ta": "குழு காலம், அளவு, சமூக விகிதம், தரமதிப்பீடு, வருமானம்/வயது, நடப்பு கடன் வரம்பு",
    "hi": "समूह अवधि, आकार, संरचना, ग्रेडिंग, सदस्य आय/आयु व वर्तमान ऋण सीमा"
  },
  "verifiedOn": "2026-12-24"
},
{
  "id": "tn-tabcedco-milch",
  "state": "tamil_nadu",
  "category": "agriculture",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://www.tabcedco.tn.gov.in/ONLINE/",
  "statusSourceUrl": "https://www.tabcedco.tn.gov.in/WEB/EN/SCHEME/MILCH",
  "documentsSourceUrl": "https://www.tabcedco.tn.gov.in/WEB/EN/LOAN/ELIGIBILITY",
  "aliases": [
    "tabcedco aavin loan",
    "கறவை கால்நடை கடன்"
  ],
  "name": {
    "en": "TABCEDCO Aavin Milch Animal Loan",
    "ta": "டாப்செட்கோ ஆவின் கறவை கால்நடை கடன்",
    "hi": "TABCEDCO आविन दुधारू पशु ऋण"
  },
  "description": {
    "en": "Repayable dairy loan up to ₹1.20 lakh for up to two cows/buffaloes, published 7% interest over three years and 5% applicant share. BC/MBC/DNC, age 18–60 and family income up to ₹5 lakh; milk society membership, dairy knowledge and recommendation required. Not a free cow scheme.",
    "ta": "இரண்டு கறவை மாடு/எருமை வரை வாங்க ரூ.1.20 லட்சம் திருப்பிச் செலுத்தும் கடன்; வட்டி 7%, மூன்று ஆண்டுகள், சொந்தப் பங்கு 5%. BC/MBC/DNC, 18–60 வயது, குடும்ப வருமானம் ரூ.5 லட்சம் வரை; பால் சங்க உறுப்பினர், அனுபவம், பரிந்துரை தேவை. இலவச மாடு திட்டம் அல்ல.",
    "hi": "दो गाय/भैंस तक ₹1.20 लाख का चुकाने योग्य डेयरी ऋण; 7% ब्याज, तीन वर्ष, स्वयं अंश 5%। BC/MBC/DNC, आयु 18–60, पारिवारिक आय ₹5 लाख तक; दुग्ध समिति सदस्यता, ज्ञान व अनुशंसा जरूरी। मुफ्त गाय योजना नहीं।"
  },
  "apply": {
    "en": [
      "Ask your milk producers cooperative society or union for beneficiary recommendation.",
      "Register and choose Milch Animal Loan on official TABCEDCO portal; confirm price, repayment and security with the union/bank before committing."
    ],
    "ta": [
      "பால் உற்பத்தியாளர் கூட்டுறவுச் சங்கம்/ஒன்றியத்தில் பயனாளி பரிந்துரை பெறவும்.",
      "அரசு டாப்செட்கோ தளத்தில் பதிவு செய்து கறவை கால்நடை கடனைத் தேர்வு செய்யவும்; விலை, தவணை, பிணையை உறுதிசெய்யவும்."
    ],
    "hi": [
      "दुग्ध उत्पादक सहकारी समिति/संघ से लाभार्थी अनुशंसा लें।",
      "सरकारी TABCEDCO पोर्टल में पंजीकरण कर दुधारू पशु ऋण चुनें; कीमत, किस्त और सुरक्षा संघ/बैंक से जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Milk society membership and union recommendation",
      "Official applicant identity, community, income, nativity and family card evidence",
      "Animal purchase quotation and any security papers required by lender"
    ],
    "ta": [
      "பால் சங்க உறுப்பினர் மற்றும் ஒன்றிய பரிந்துரை",
      "அரசு விண்ணப்பதாரர் அடையாளம், சமூக, வருமான, இருப்பிடம், குடும்ப அட்டைச் சான்றுகள்",
      "கால்நடை வாங்க விலைப்புள்ளி, வங்கி கோரும் பிணை ஆவணங்கள்"
    ],
    "hi": [
      "दुग्ध समिति सदस्यता और संघ की अनुशंसा",
      "आधिकारिक आवेदक पहचान, समुदाय, आय, निवास व परिवार कार्ड प्रमाण",
      "पशु खरीद कोटेशन और आवश्यक ऋण सुरक्षा दस्तावेज"
    ]
  },
  "verification": {
    "en": "milk society membership, recommendation, community, age, income, family loan and repayment",
    "ta": "பால் சங்க உறுப்பினர், பரிந்துரை, இனம், வயது, வருமானம், குடும்பக் கடன், திருப்பிச் செலுத்துதல்",
    "hi": "दुग्ध समिति सदस्यता, अनुशंसा, समुदाय, आयु, आय, परिवार ऋण और पुनर्भुगतान"
  },
  "verifiedOn": "2026-12-24"
},
{
  "id": "tn-bc-welfare-hostels",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://bcw.tn.gov.in/sub_page/7",
  "statusSourceUrl": "https://bcw.tn.gov.in/sub_page/7",
  "documentsSourceUrl": "https://bcw.tn.gov.in/sub_page/7",
  "aliases": [
    "bc hostel",
    "mbc hostel",
    "பிற்படுத்தப்பட்டோர் நல விடுதி"
  ],
  "name": {
    "en": "Backward Classes Welfare School and College Hostels",
    "ta": "பிற்படுத்தப்பட்டோர் நல பள்ளி மற்றும் கல்லூரி விடுதிகள்",
    "hi": "पिछड़ा वर्ग कल्याण स्कूल व कॉलेज छात्रावास"
  },
  "description": {
    "en": "Free lodging and meals in welfare hostels for school classes 4–12 and diploma/UG/PG students. Parental income up to ₹2 lakh and residence more than 8 km from institution; distance rule waived for girls. Reserved admission categories and availability apply.",
    "ta": "4–12 வகுப்பு மற்றும் டிப்ளமோ/இளங்கலை/முதுகலை மாணவர்களுக்கு நல விடுதிகளில் இலவச உணவு, தங்குமிடம். பெற்றோர் ஆண்டு வருமானம் ரூ.2 லட்சம் வரை; கல்வி நிலையத்திலிருந்து 8 கி.மீ.க்கு மேல் (மாணவிகளுக்கு தூர விதி இல்லை). இடஒதுக்கீடு, காலியிடம் பொருந்தும்.",
    "hi": "कक्षा 4–12 और डिप्लोमा/स्नातक/स्नातकोत्तर छात्रों को मुफ्त भोजन व आवास। अभिभावक आय ₹2 लाख तक; संस्थान से 8 किमी से अधिक दूरी (छात्राओं के लिए छूट)। आरक्षण व सीट उपलब्धता लागू।"
  },
  "apply": {
    "en": [
      "Contact hostel warden/matron or District Backward Classes and Minorities Welfare Officer for suitable school or college hostel.",
      "Confirm current vacancies and obtain the current admission form from the department."
    ],
    "ta": [
      "உரிய பள்ளி/கல்லூரி விடுதிக்கு காப்பாளர் அல்லது மாவட்ட பிற்படுத்தப்பட்டோர் மற்றும் சிறுபான்மையினர் நல அலுவலரை அணுகுங்கள்.",
      "நடப்பு காலியிடம் மற்றும் சேர்க்கை விண்ணப்பத்தை துறையில் உறுதிசெய்யவும்."
    ],
    "hi": [
      "उचित स्कूल/कॉलेज छात्रावास हेतु वार्डन या जिला पिछड़ा वर्ग एवं अल्पसंख्यक कल्याण अधिकारी से संपर्क करें।",
      "वर्तमान रिक्त स्थान और आवेदन पत्र विभाग से प्राप्त करें।"
    ]
  },
  "documents": {
    "en": [
      "Confirm community and parental income evidence, student admission and residence/distance records with the warden. The official overview does not give one universal checklist."
    ],
    "ta": [
      "சமூக, பெற்றோர் வருமான, படிப்பு, இருப்பிடம்/தூரச் சான்றுகளை காப்பாளரிடம் உறுதிசெய்யவும்; ஒரே பொதுப் பட்டியல் வெளியிடப்படவில்லை."
    ],
    "hi": [
      "वार्डन से समुदाय व अभिभावक आय, शिक्षा प्रवेश और निवास/दूरी प्रमाण की पुष्टि करें; एक सार्वभौमिक सूची प्रकाशित नहीं है।"
    ]
  },
  "verification": {
    "en": "course, parent income, community allocation, distance exception and hostel vacancies",
    "ta": "படிப்பு, பெற்றோர் வருமானம், சமூக இடஒதுக்கீடு, தூர விலக்கு, காலியிடம்",
    "hi": "पाठ्यक्रम, अभिभावक आय, आरक्षण, दूरी में छूट व सीट उपलब्धता"
  },
  "verifiedOn": "2026-12-24"
},
{
  "id": "tn-adw-welfare-hostels",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://nallosai.tn.gov.in/",
  "statusSourceUrl": "https://tnadw.tn.gov.in/hostels",
  "documentsSourceUrl": "https://nallosai.tn.gov.in/",
  "aliases": [
    "nallosai hostel",
    "social justice hostel",
    "ஆதிதிராவிடர் நல விடுதி"
  ],
  "name": {
    "en": "Nallosai: Adi Dravidar and Tribal Welfare Hostels",
    "ta": "நல்லோசை: ஆதிதிராவிடர் மற்றும் பழங்குடியினர் நல விடுதிகள்",
    "hi": "नल्लोसाई: आदि द्रविड़ और जनजातीय कल्याण छात्रावास"
  },
  "description": {
    "en": "Free boarding and accommodation for qualifying students from class 4 to college. Parents’ annual income up to ₹2.5 lakh, home-to-school distance over 5 km except girls. Community criteria and available places must be confirmed through the department.",
    "ta": "4ஆம் வகுப்பு முதல் கல்லூரி வரை தகுதியுள்ள மாணவர்களுக்கு இலவச உணவு, தங்குமிடம். பெற்றோர் வருமானம் ஆண்டுக்கு ரூ.2.5 லட்சம் வரை; வீட்டிலிருந்து பள்ளி 5 கி.மீ.க்கு மேல் (மாணவிகளுக்கு விலக்கு). சமூகத் தகுதி, காலியிடத்தை துறையில் உறுதிசெய்யவும்.",
    "hi": "कक्षा 4 से कॉलेज तक पात्र छात्रों को मुफ्त भोजन और आवास। अभिभावक की वार्षिक आय ₹2.5 लाख तक; स्कूल से घर की दूरी 5 किमी से अधिक, छात्राओं को छूट। समुदाय व सीट उपलब्धता विभाग से जाँचें।"
  },
  "apply": {
    "en": [
      "Open Nallosai, select Student and apply for hostel admission online.",
      "Portal FAQ asks students to visit the hostel warden for face verification within ten days after submitting. Check application status online; confirm dates and available seats."
    ],
    "ta": [
      "நல்லோசை தளத்தில் மாணவர் சேர்க்கையைத் தேர்ந்தெடுத்து இணையவழியில் விண்ணப்பிக்கவும்.",
      "தள FAQ படி சமர்ப்பித்த பத்து நாட்களுக்குள் முகச் சரிபார்ப்புக்கு விடுதிக் காப்பாளரை அணுகவும்; விண்ணப்ப நிலை, காலியிடத்தை தளத்தில் பாருங்கள்."
    ],
    "hi": [
      "नल्लोसाई में छात्र चुनकर ऑनलाइन छात्रावास आवेदन करें।",
      "पोर्टल FAQ के अनुसार जमा करने के दस दिनों के भीतर चेहरे की पुष्टि हेतु वार्डन से मिलें। ऑनलाइन स्थिति, तारीख और सीट जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Aadhaar e-KYC and OTP only on official portal; never enter them in JanMitra",
      "EMIS school ID or UMIS college ID; newly admitted first-year/lateral-entry college students may have an exception",
      "Online income and community certificates; FAQ notes an ST community-certificate exception"
    ],
    "ta": [
      "ஆதார் e-KYC, OTP அரசுத் தளத்தில் மட்டும்; JanMitra-வில் வேண்டாம்",
      "பள்ளி EMIS அல்லது கல்லூரி UMIS; முதலாமாண்டு/நேரடி இரண்டாமாண்டுக்கு விதிவிலக்கு இருக்கலாம்",
      "இணைய வருமான மற்றும் சமூகச் சான்றுகள்; ST மாணவர்களுக்கு சமூகச் சான்று விலக்கு FAQ-இல் உள்ளது"
    ],
    "hi": [
      "आधार e-KYC/OTP केवल सरकारी पोर्टल में; JanMitra में नहीं",
      "विद्यालय EMIS या कॉलेज UMIS; नए प्रथम वर्ष/लेटरल प्रवेश में छूट संभव",
      "ऑनलाइन आय और समुदाय प्रमाण; FAQ में ST समुदाय प्रमाण की छूट है"
    ]
  },
  "verification": {
    "en": "student level, community, income, distance and available hostel place",
    "ta": "படிப்பு, சமூகத் தகுதி, வருமானம், தூரம், காலியிடம்",
    "hi": "छात्र स्तर, समुदाय, आय, दूरी, उपलब्ध सीट"
  },
  "verifiedOn": "2026-12-24"
},
{
  "id": "tn-yasasvi-prematric-girls",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "statusSourceUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "documentsSourceUrl": "https://www.bcw.tn.gov.in/sub_page/8",
  "aliases": [
    "pm yasasvi pre matric tamil nadu",
    "முன் மெட்ரிக் மாணவிகள் உதவி"
  ],
  "name": {
    "en": "PM-YASASVI Pre-Matric Scholarship for Tamil Nadu Girls",
    "ta": "PM-YASASVI தமிழ்நாடு முன் மெட்ரிக் மாணவிகள் உதவித்தொகை",
    "hi": "PM-YASASVI तमिलनाडु छात्राओं की प्री-मैट्रिक छात्रवृत्ति"
  },
  "description": {
    "en": "BC/MBC/DNC girls in Classes IX and X in government schools; parental annual income at most ₹2.5 lakh. The state page specifically describes this route for girls, not college students. Annual ₹4,000 scholarship deposited into eligible student bank account. Union and state funding ratio 60:40; not a monthly amount.",
    "ta": "அரசுப் பள்ளி IX–X BC/MBC/DNC மாணவிகள்; பெற்றோர் ஆண்டு வருமானம் ₹2.5 லட்சத்துக்குள். இது மாணவிகளுக்கான குறிப்பிட்ட வழி; கல்லூரி மாணவர் அல்ல. தகுதியான மாணவியின் வங்கி கணக்கில் ஆண்டுக்கு ₹4,000 உதவித்தொகை. மத்திய/மாநில நிதி 60:40; மாதத் தொகை அல்ல.",
    "hi": "सरकारी स्कूल कक्षा IX–X की BC/MBC/DNC छात्राएँ; अभिभावक वार्षिक आय अधिकतम ₹2.5 लाख। यह बालिकाओं हेतु विशिष्ट मार्ग, कॉलेज छात्रों हेतु नहीं। पात्र छात्रा के बैंक खाते में वार्षिक ₹4,000। केंद्र/राज्य निधि 60:40; मासिक राशि नहीं।"
  },
  "apply": {
    "en": [
      "Ask the head of the government school or District BC Welfare Office for student registration and the current school application cycle. No dated current pre-matric deadline is stated on this page.",
      "Ask school headteacher or district Backward Classes Welfare office about the current PM-YASASVI pre-matric application.",
      "Confirm school and class eligibility, income, community and application deadline; follow the school’s official submission process."
    ],
    "ta": [
      "பள்ளி தலைமையாசிரியர் அல்லது மாவட்ட BC அலுவலகத்தில் மாணவர் பதிவு, நடப்பு பள்ளி விண்ணப்ப காலம் கேளுங்கள். இப்பக்கத்தில் நடப்பு முன்மெட்ரிக் முடிவு தேதி இல்லை.",
      "பள்ளித் தலைமையாசிரியர் அல்லது மாவட்ட பிற்படுத்தப்பட்டோர் நல அலுவலகத்தில் நடப்பு முன் மெட்ரிக் PM-YASASVI விண்ணப்பத்தை கேளுங்கள்.",
      "பள்ளி, வகுப்பு, வருமானம், இனம் மற்றும் காலவரம்பை உறுதிசெய்து பள்ளியின் அரசு முறையில் விண்ணப்பிக்கவும்."
    ],
    "hi": [
      "सरकारी स्कूल प्रधान या जिला BC कार्यालय से विद्यार्थी पंजीकरण व वर्तमान स्कूल अवधि पूछें। इस पृष्ठ पर वर्तमान पूर्व-मैट्रिक अंतिम तारीख नहीं।",
      "विद्यालय प्रधानाचार्य या जिला पिछड़ा वर्ग कार्यालय से वर्तमान PM-YASASVI प्री-मैट्रिक आवेदन पूछें।",
      "विद्यालय, कक्षा, आय, समुदाय व समय सीमा की पुष्टि करके आधिकारिक स्कूल प्रक्रिया अपनाएँ।"
    ]
  },
  "documents": {
    "en": [
      "Current page lists school class, community, parental income and bank deposit route but no full pre-matric document checklist; confirm current records through school/BC welfare office. Do not reuse a college UMIS checklist automatically."
    ],
    "ta": [
      "பள்ளி வகுப்பு, சமூகம், பெற்றோர் வருமானம், வங்கிப் பதிவு வழி குறிப்பிடுகிறது; முழு பள்ளி ஆவணப் பட்டியல் இல்லை. பள்ளி/BC அலுவலகத்தில் உறுதி; கல்லூரி UMIS பட்டியலை இங்கு தானாகப் பயன்படுத்த வேண்டாம்."
    ],
    "hi": [
      "वर्तमान पृष्ठ कक्षा, समुदाय, अभिभावक आय और बैंक जमा बताता है, पूरी पूर्व-मैट्रिक सूची नहीं। स्कूल/BC कार्यालय से जाँचें; कॉलेज UMIS सूची स्वतः न लगाएँ।"
    ]
  },
  "verification": {
    "en": "girl student, government school class 9–10, community, parental income and current submission period",
    "ta": "மாணவி, அரசுப் பள்ளி 9–10, இனம், பெற்றோர் வருமானம், நடப்பு விண்ணப்பக் காலம்",
    "hi": "छात्रा, सरकारी स्कूल कक्षा 9–10, समुदाय, अभिभावक आय और वर्तमान आवेदन अवधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-st-prematric",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://www.tntribalwelfare.tn.gov.in/Pages/PreMatric.php",
  "statusSourceUrl": "https://www.tntribalwelfare.tn.gov.in/Pages/PreMatric.php",
  "documentsSourceUrl": "https://www.tntribalwelfare.tn.gov.in/Pages/PreMatric.php",
  "aliases": [
    "st pre matric scholarship",
    "பழங்குடியினர் முன் மெட்ரிக்"
  ],
  "name": {
    "en": "Scheduled Tribe Pre-Matric Scholarship (Tamil Nadu)",
    "ta": "தமிழ்நாடு பழங்குடியினர் முன் மெட்ரிக் உதவித்தொகை",
    "hi": "तमिलनाडु अनुसूचित जनजाति प्री-मैट्रिक छात्रवृत्ति"
  },
  "description": {
    "en": "For ST students in classes 9–10 at recognized schools, with parental income up to ₹2.5 lakh annually. Department lists monthly day-scholar and hosteller assistance for ten months and a June 2026 government order; check current rates alongside the state special scholarship enhancement. Pre-matric parity order table: ST annual amount ₹6,250 hosteller/₹3,000 day scholar compared with SC ₹7,000/₹3,500. State difference ₹750/₹500 respectively. Confirm individual disbursement through school; not a second full scholarship.",
    "ta": "அங்கீகரிக்கப்பட்ட பள்ளிகளில் 9–10 வகுப்பு பழங்குடியின மாணவர்களுக்கு; பெற்றோர் ஆண்டு வருமானம் ரூ.2.5 லட்சம் வரை. பத்து மாத உதவி மற்றும் ஜூன் 2026 அரசாணையைத் துறை பட்டியலிடுகிறது; மாநில சிறப்பு உதவி உயர்வுடன் நடப்புத் தொகையை உறுதிசெய்யவும். பிரி மெட்ரிக் சமநிலை அட்டவணை ST ஆண்டுத் தொகை விடுதி ₹6,250/விடுதியற்ற ₹3,000; SC ₹7,000/₹3,500. மாநில வேறுபாட்டு உதவி முறையே ₹750/₹500. தனிநபர் வழங்கலை பள்ளியில் உறுதி; இரண்டாம் முழு உதவித்தொகை அல்ல.",
    "hi": "मान्यता प्राप्त स्कूल में कक्षा 9–10 के ST विद्यार्थी, अभिभावक आय ₹2.5 लाख तक। विभाग दस माह की सहायता और जून 2026 का आदेश बताता है; राज्य विशेष छात्रवृत्ति वृद्धि सहित वर्तमान राशि जाँचें। पूर्व-मैट्रिक समता तालिका ST वार्षिक ₹6,250 छात्रावासी/₹3,000 दिन छात्र, SC ₹7,000/₹3,500; राज्य अंतर ₹750/₹500। व्यक्तिगत भुगतान स्कूल से जाँचें; दूसरा पूरा अनुदान नहीं।"
  },
  "apply": {
    "en": [
      "Take the community and income certificates to the headmaster.",
      "Confirm day-scholar or hostel status, this year’s rates and application process with the school or District Tribal Welfare Officer.",
      "Contact headmaster, District Adi Dravidar and Tribal Welfare Officer or Tribal Welfare project officer for current pre-matric registration. No universal current filing end date shown on the department page."
    ],
    "ta": [
      "சமூக, வருமானச் சான்றுகளை தலைமையாசிரியரிடம் கொடுக்கவும்.",
      "விடுதி/நாள் மாணவர் நிலை, நடப்புத் தொகை மற்றும் விண்ணப்ப முறையை பள்ளி அல்லது மாவட்ட பழங்குடியினர் நல அலுவலரிடம் உறுதிசெய்யவும்.",
      "தலைமையாசிரியர், மாவட்ட ஆதிதிராவிடர்/பழங்குடி நல அலுவலர் அல்லது திட்ட அலுவலரிடம் நடப்பு பிரி மெட்ரிக் பதிவு கேளுங்கள். இப்பக்கத்தில் பொதுவான நடப்பு முடிவு தேதி இல்லை."
    ],
    "hi": [
      "समुदाय और आय प्रमाण प्रधानाध्यापक को दें।",
      "डे-स्कॉलर या छात्रावासी स्थिति, वर्तमान राशि और आवेदन प्रक्रिया स्कूल या जिला जनजातीय अधिकारी से जाँचें।",
      "प्रधानाध्यापक, जिला आदि द्रविड़/जनजातीय अधिकारी या परियोजना अधिकारी से वर्तमान पूर्व-मैट्रिक पंजीकरण पूछें। पृष्ठ पर सार्वभौमिक वर्तमान अंतिम तिथि नहीं।"
    ]
  },
  "documents": {
    "en": [
      "Scheduled Tribe (ST) community certificate",
      "Income certificate",
      "Bank passbook copy",
      "Aadhaar card",
      "Aadhaar-seeded bank details (official channel only)"
    ],
    "ta": [
      "பழங்குடியினர் (ST) சாதிச் சான்று",
      "வருமானச் சான்று",
      "வங்கி புத்தக நகல்",
      "ஆதார் அட்டை",
      "ஆதார் இணைந்த வங்கி விவரம் (அரசு வழியில் மட்டும்)"
    ],
    "hi": [
      "अनुसूचित जनजाति (ST) का प्रमाणपत्र",
      "आय प्रमाणपत्र",
      "बैंक पासबुक प्रति",
      "आधार कार्ड",
      "आधार जुड़ा बैंक विवरण (केवल सरकारी माध्यम)"
    ]
  },
  "verification": {
    "en": "ST status, school class, recognition, income, hostel status and annual cycle",
    "ta": "ST சமூகத் தகுதி, வகுப்பு, பள்ளி அங்கீகாரம், வருமானம், விடுதி நிலை, நடப்பு ஆண்டு",
    "hi": "ST समुदाय, कक्षा, मान्यता, आय, छात्रावास और वार्षिक अवधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-st-girls-incentive",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://www.tntribalwelfare.tn.gov.in/Pages/GirlsIncentive.php",
  "statusSourceUrl": "https://www.tntribalwelfare.tn.gov.in/Pages/GirlsIncentive.php",
  "documentsSourceUrl": "https://www.tntribalwelfare.tn.gov.in/Pages/GirlsIncentive.php",
  "aliases": [
    "tribal girls incentive",
    "பழங்குடியினர் மாணவிகள் ஊக்கத்தொகை"
  ],
  "name": {
    "en": "Special Education Incentive for ST Girls (Classes 3–8)",
    "ta": "பழங்குடியினர் மாணவிகள் சிறப்புக் கல்வி ஊக்கத்தொகை (3–8 வகுப்பு)",
    "hi": "ST छात्राओं का विशेष शिक्षा प्रोत्साहन (कक्षा 3–8)"
  },
  "description": {
    "en": "Annual incentive for Scheduled Tribe girls studying in classes 3–8 at a government or aided school. The department lists no income ceiling; confirm the annual payment amount in the current cycle. The linked 2013 government order provides annual ₹500 for Classes III–V, ₹1,000 for VI and ₹1,500 for VII–VIII. Current department page confirms the scheme but does not restate amounts; verify any later revision via school.",
    "ta": "அரசு அல்லது அரசு உதவிபெறும் பள்ளிகளில் 3–8 வகுப்பு பழங்குடியினர் மாணவிகளுக்கு ஆண்டு ஊக்கத்தொகை. வருமான உச்சவரம்பு இல்லை எனத் துறை குறிப்பிடுகிறது; நடப்பாண்டுத் தொகையை உறுதிசெய்யவும். நடப்பு துறை இணைத்த 2013 அரசாணை ஆண்டு III–V ₹500, VI ₹1,000, VII–VIII ₹1,500. துறைப் பக்கம் திட்டத்தை உறுதிசெய்கிறது, தொகையை மீண்டும் குறிப்பிடவில்லை; பிந்தைய திருத்தம் பள்ளியில் உறுதி.",
    "hi": "सरकारी या सहायता प्राप्त विद्यालय में कक्षा 3–8 की ST छात्राओं को वार्षिक प्रोत्साहन; विभाग के अनुसार आय सीमा नहीं। वर्तमान भुगतान राशि की पुष्टि करें। वर्तमान विभाग से जुड़े 2013 आदेश में वार्षिक III–V ₹500, VI ₹1,000, VII–VIII ₹1,500। वर्तमान पृष्ठ योजना पुष्टि करता है पर राशि नहीं दोहराता; बाद का संशोधन स्कूल से जाँचें।"
  },
  "apply": {
    "en": [
      "Parent or guardian contacts the school headmaster with the student’s evidence.",
      "The school coordinates with the District Adi Dravidar and Tribal Welfare Officer; verify the year’s process and transfer status.",
      "Apply through school headmaster to District Adi Dravidar and Tribal Welfare Officer; contact Director of Tribal Welfare if needed. Ask school about annual processing; no specific current end date shown."
    ],
    "ta": [
      "பெற்றோர்/பாதுகாவலர் மாணவியின் சான்றுகளுடன் தலைமையாசிரியரை அணுகவும்.",
      "பள்ளி மாவட்ட ஆதிதிராவிடர் மற்றும் பழங்குடியினர் நல அலுவலருடன் ஒருங்கிணைக்கும்; நடப்பு முறை மற்றும் தொகை நிலையை உறுதிசெய்யவும்.",
      "தலைமையாசிரியர் மூலம் மாவட்ட ஆதிதிராவிடர் மற்றும் பழங்குடி நல அலுவலரிடம்; தேவைப்பட்டால் பழங்குடி நல இயக்குநர். ஆண்டு செயல்முறை பள்ளியில் உறுதி; நடப்பு முடிவு தேதி குறிப்பிடவில்லை."
    ],
    "hi": [
      "अभिभावक छात्रा के प्रमाण लेकर प्रधानाध्यापक से संपर्क करें।",
      "स्कूल जिला आदि द्रविड़ व जनजातीय अधिकारी से समन्वय करता है; वर्तमान प्रक्रिया व भुगतान स्थिति जाँचें।",
      "स्कूल प्रधान के माध्यम से जिला आदि द्रविड़ व जनजातीय अधिकारी को आवेदन; जरूरत पर जनजातीय निदेशक। वार्षिक प्रक्रिया स्कूल से पूछें; वर्तमान सटीक अंतिम तिथि नहीं।"
    ]
  },
  "documents": {
    "en": [
      "Scheduled Tribe (ST) community certificate",
      "School bonafide certificate",
      "Aadhaar-seeded bank account or bank account details (official channel only)"
    ],
    "ta": [
      "பழங்குடியினர் (ST) சாதிச் சான்று",
      "பள்ளி பயிலும் சான்று",
      "ஆதார் இணைந்த வங்கி கணக்கு அல்லது வங்கி விவரம் (அரசு வழியில் மட்டும்)"
    ],
    "hi": [
      "अनुसूचित जनजाति (ST) का प्रमाणपत्र",
      "स्कूल बोनाफाइड प्रमाणपत्र",
      "आधार जुड़ा बैंक खाता या बैंक विवरण (केवल सरकारी माध्यम)"
    ]
  },
  "verification": {
    "en": "ST community, girl student, class 3–8, government/aided school and annual cycle",
    "ta": "ST இனம், மாணவி, 3–8 வகுப்பு, அரசு/உதவிபெறும் பள்ளி, நடப்பு ஆண்டு",
    "hi": "ST समुदाय, छात्रा, कक्षा 3–8, सरकारी/सहायता प्राप्त विद्यालय और वार्षिक अवधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-adw-overseas-scholarship",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://www.tntribalwelfare.tn.gov.in/Pages/OverseasScholarship.php",
  "statusSourceUrl": "https://www.tntribalwelfare.tn.gov.in/Pages/OverseasScholarship.php",
  "documentsSourceUrl": "https://www.tntribalwelfare.tn.gov.in/Pages/OverseasScholarship.php",
  "aliases": [
    "adw overseas scholarship",
    "tribal overseas scholarship",
    "வெளிநாட்டு உயர்கல்வி உதவித்தொகை"
  ],
  "name": {
    "en": "ADW/ST Overseas Higher Education Scholarship",
    "ta": "ஆதிதிராவிடர்/பழங்குடியினர் வெளிநாட்டு உயர்கல்வி உதவித்தொகை",
    "hi": "आदि द्रविड़/ST विदेशी उच्च शिक्षा छात्रवृत्ति"
  },
  "description": {
    "en": "For qualifying Adi Dravidar, ST and Christian Adi Dravidar students admitted to postgraduate/doctoral studies at an overseas institution ranked within the latest QS top 1,000. Department lists up to ₹36 lakh yearly for family income ≤₹8 lakh and ₹24 lakh for income above ₹8 lakh up to ₹12 lakh; one recipient per family. Verify selection and intake.",
    "ta": "சமீப QS முதல் 1,000 இடத்திலுள்ள வெளிநாட்டு கல்வி நிறுவனத்தில் முதுகலை/முனைவர் படிப்பில் சேர்க்கை பெற்ற தகுதியுள்ள ஆதிதிராவிடர், ST, கிறித்துவ ஆதிதிராவிடர் மாணவர்களுக்கு. குடும்ப வருமானம் ரூ.8 லட்சம் வரை ஆண்டுக்கு ரூ.36 லட்சம் வரை; ரூ.8–12 லட்சம் பிரிவில் ரூ.24 லட்சம் வரை; ஒரு குடும்பத்தில் ஒருவர். தேர்வு, விண்ணப்பக் காலம் உறுதிசெய்யவும்.",
    "hi": "नवीनतम QS शीर्ष 1,000 में विदेशी संस्थान में स्नातकोत्तर/पीएचडी प्रवेश वाले पात्र आदि द्रविड़, ST और ईसाई आदि द्रविड़ छात्र। वार्षिक पारिवारिक आय ₹8 लाख तक ₹36 लाख तक, ₹8 लाख से अधिक व ₹12 लाख तक ₹24 लाख तक; एक परिवार में एक लाभार्थी। चयन व समय की पुष्टि करें।"
  },
  "apply": {
    "en": [
      "After securing admission, verify the university’s latest QS rank and the course’s eligibility.",
      "Contact the Commissioner of ADW or Director of Tribal Welfare for the current scholarship form and submission period; never assume funds are awarded before official sanction."
    ],
    "ta": [
      "சேர்க்கை பெற்றபின் கல்வி நிறுவன சமீப QS தரவரிசை மற்றும் படிப்புத் தகுதியை உறுதிசெய்யவும்.",
      "ஆதிதிராவிடர் நல ஆணையர் அல்லது பழங்குடியினர் நல இயக்குநரிடம் நடப்பு விண்ணப்பம் மற்றும் காலவரம்பைக் கேளுங்கள்; அரசு ஒப்புதல் வரும் வரை நிதி உறுதி அல்ல."
    ],
    "hi": [
      "प्रवेश मिलने पर संस्थान की नवीनतम QS रैंक और पाठ्यक्रम पात्रता जाँचें।",
      "आदि द्रविड़ कल्याण आयुक्त या जनजातीय कल्याण निदेशक से वर्तमान प्रपत्र और आवेदन अवधि पूछें; मंजूरी से पहले राशि निश्चित नहीं।"
    ]
  },
  "documents": {
    "en": [
      "Admission/offer letter and current QS ranking evidence",
      "Community and income certificates",
      "Passport and bank evidence only via official application"
    ],
    "ta": [
      "சேர்க்கை கடிதம், சமீப QS தரவரிசைச் சான்று",
      "சமூக, வருமானச் சான்றுகள்",
      "கடவுச்சீட்டு, வங்கிச் சான்று அரசு விண்ணப்பத்தில் மட்டும்"
    ],
    "hi": [
      "प्रवेश पत्र व नवीनतम QS रैंक प्रमाण",
      "समुदाय और आय प्रमाण",
      "पासपोर्ट व बैंक प्रमाण केवल सरकारी आवेदन में"
    ]
  },
  "verification": {
    "en": "community, overseas PG/PhD admission, QS rank, family income, previous family recipient and window",
    "ta": "இனம், வெளிநாட்டு முதுகலை/முனைவர் சேர்க்கை, QS தரவரிசை, குடும்ப வருமானம், முன் குடும்பப் பயனாளி, காலவரம்பு",
    "hi": "समुदाय, विदेशी PG/पीएचडी प्रवेश, QS रैंक, पारिवारिक आय, पूर्व लाभार्थी और अवधि"
  },
  "verifiedOn": "2026-12-24"
},
{
  "id": "tn-dharmambal-remarriage",
  "state": "tamil_nadu",
  "category": "women",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://www.tnsocialwelfare.tn.gov.in/en/specilisationswoman-welfare/marriage-assistance-schemes",
  "statusSourceUrl": "https://chengalpattu.nic.in/departments/social-welfare/",
  "documentsSourceUrl": "https://chengalpattu.nic.in/departments/social-welfare/",
  "aliases": [
    "dharmambal remarriage",
    "widow remarriage",
    "விதவை மறுமணம்"
  ],
  "name": {
    "en": "Dharmambal Ammaiyar Widow Remarriage Assistance",
    "ta": "தர்மாம்பாள் அம்மையார் விதவை மறுமண உதவி",
    "hi": "धर्माम्बाल अम्मैयार विधवा पुनर्विवाह सहायता"
  },
  "description": {
    "en": "The district page lists bride minimum 20 years, groom no older than 40 and his first marriage, but also states bride 18 years later in the same list. Older official policy mentions bride 20 and groom below 40. Verify current exact ages with DSWO/e-Sevai, especially age 18–19 bride or groom 40. Basic ₹25,000: ₹15,000 ECS and ₹10,000 NSC. Degree/diploma ₹50,000: ₹30,000 ECS and ₹20,000 NSC. Both tiers also provide an 8-gram 22-carat gold coin. The total is not all cash.",
    "ta": "மாவட்ட பக்கம் மணமகள் குறைந்தது 20, மணமகன் 40க்கு மேல் இல்லை மற்றும் முதல் திருமணம் என்கிறது; அதே பட்டியலில் மணமகள் 18 என்றும் உள்ளது. பழைய அரசு விதி மணமகள்20, மணமகன்40க்குள். 18–19 மணமகள்/40 வயது மணமகன் என்றால் நடப்பு விதியை மாவட்ட நல அலுவலகம்/e-Sevaiயில் உறுதி செய்யவும். அடிப்படை ₹25,000: ECS ₹15,000, NSC ₹10,000. பட்டம்/பட்டயம் ₹50,000: ECS ₹30,000, NSC ₹20,000. இரண்டிலும் 8 கிராம் 22 காரட் தங்க நாணயம். முழுத் தொகையும் பணமாக அல்ல.",
    "hi": "जिला पृष्ठ वधू न्यूनतम 20, वर 40 से अधिक नहीं और पहला विवाह, पर उसी सूची में वधू 18 भी लिखता है। पुरानी नीति वधू20, वर40 से कम। वधू18–19 या वर40 हेतु वर्तमान नियम DSWO/e-Sevai से जाँचें। मूल ₹25,000: ECS ₹15,000, NSC ₹10,000। डिग्री/डिप्लोमा ₹50,000: ECS ₹30,000, NSC ₹20,000। दोनों में 8 ग्राम 22 कैरेट सोने का सिक्का, पूरी राशि नकद नहीं।"
  },
  "apply": {
    "en": [
      "Apply through e-Sevai (SWL-105) with required records within six months after remarriage. Verify current age conditions and obtain acknowledgement; not the 40-day pre-marriage deadline of orphan/widow daughter schemes.",
      "Ask the district Social Welfare Officer or e-Sevai centre about SWL-105, the current eligibility and filing deadline.",
      "Provide the case-specific evidence using the official process and keep the acknowledgement; approval requires department verification."
    ],
    "ta": [
      "மறுமணத்திற்கு பின் 6 மாதத்துக்குள் தேவையான ஆவணங்களுடன் e-Sevai மனு. நடப்பு வயது விதி உறுதி செய்து ரசீது பெறவும்; ஆதரவற்ற/விதவை மகள் திட்டத்தின் திருமணத்துக்கு முந்தைய 40 நாள் விதி அல்ல.",
      "மாவட்ட சமூக நல அலுவலர் அல்லது இ-சேவை மையத்தில் SWL-105 திட்டத்தின் தற்போதைய தகுதி, விண்ணப்பக் காலம் பற்றிக் கேளுங்கள்.",
      "அரசு நடைமுறையில் குறிப்பிட்ட சான்றுகளைச் சமர்ப்பித்து ஒப்புகைச் சீட்டை வைத்துக்கொள்ளுங்கள்; துறை சரிபார்த்த பின்னரே ஒப்புதல்."
    ],
    "hi": [
      "पुनर्विवाह के बाद छह माह के भीतर e-Sevai में दस्तावेज़ दें। आयु नियम जाँचें और पावती लें; अनाथ/विधवा बेटी योजना की विवाह से पूर्व 40 दिन की सीमा नहीं।",
      "जिला समाज कल्याण अधिकारी या ई-सेवा केंद्र से SWL-105, वर्तमान पात्रता और आवेदन की समय सीमा पूछें।",
      "आधिकारिक प्रक्रिया से मामले के प्रमाण जमा करें और पावती रखें; विभाग की जाँच के बाद मंजूरी होगी।"
    ]
  },
  "documents": {
    "en": [
      "Widow certificate",
      "Remarriage invitation",
      "Age proof for bride and groom",
      "Certificate confirming groom’s first marriage",
      "Bride’s education certificate for applicable tier; confirm with e-Sevai",
      "Residence certificate and family ration card",
      "Aadhaar cards of bride and groom (official application only)"
    ],
    "ta": [
      "விதவைச் சான்றிதழ்",
      "மறுமண அழைப்பிதழ்",
      "மணமகள் மற்றும் மணமகனின் வயதுச் சான்று",
      "மணமகனுக்கு இது முதல் திருமணம் என்பதற்கான சான்று",
      "பொருந்தும் உதவித் தொகைப் பிரிவிற்கு மணமகளின் கல்விச் சான்று; இ-சேவையில் உறுதி செய்யவும்",
      "இருப்பிடச் சான்றிதழ் மற்றும் குடும்ப அட்டை",
      "மணமகள் மற்றும் மணமகனின் ஆதார் அட்டைகள் (அரசு விண்ணப்பத்தில் மட்டும்)"
    ],
    "hi": [
      "विधवा प्रमाणपत्र",
      "पुनर्विवाह निमंत्रण",
      "वर-वधू का आयु प्रमाण",
      "वर के प्रथम विवाह का प्रमाणपत्र",
      "लागू सहायता श्रेणी के लिए वधू का शिक्षा प्रमाण; ई-सेवा से पुष्टि करें",
      "निवास प्रमाणपत्र और परिवार राशन कार्ड",
      "वर-वधू के आधार कार्ड (केवल सरकारी आवेदन)"
    ]
  },
  "verification": {
    "en": "widowhood, remarriage, education and filing deadline",
    "ta": "விதவை நிலை, மறுமணம், கல்வி, விண்ணப்ப காலம்",
    "hi": "विधवा स्थिति, पुनर्विवाह, शिक्षा और आवेदन अवधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-maniammaiyar-widow-daughter",
  "state": "tamil_nadu",
  "category": "women",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://www.tnsocialwelfare.tn.gov.in/en/specilisationswoman-welfare/marriage-assistance-schemes",
  "statusSourceUrl": "https://tirupathur.nic.in/scheme/e-v-r-maniammaiyar-ninaivu-widow-daughter-marriage-assistance-scheme/",
  "documentsSourceUrl": "https://tirupathur.nic.in/scheme/e-v-r-maniammaiyar-ninaivu-widow-daughter-marriage-assistance-scheme/",
  "aliases": [
    "maniammaiyar",
    "widow daughter marriage",
    "விதவை மகள் திருமணம்"
  ],
  "name": {
    "en": "EVR Maniammaiyar Marriage Assistance for Daughters of Poor Widows",
    "ta": "ஈ.வெ.ரா. மணியம்மையார் ஏழை விதவைகளின் மகள் திருமண உதவி",
    "hi": "ईवीआर मणिअम्मैयार गरीब विधवा की बेटी विवाह सहायता"
  },
  "description": {
    "en": "Annual family income at most ₹1,20,000; assistance for only one daughter of a widow; bride must be at least 18 at marriage, with no upper age limit. Basic ₹25,000 and 8-gram 22-carat gold coin, without minimum education requirement. Degree or diploma holders qualify for the ₹50,000 tier plus the gold coin, subject to rules.",
    "ta": "ஆண்டு குடும்ப வருமானம் ₹1,20,000க்குள்; விதவைத் தாயின் ஒரு மகளுக்கு மட்டும்; திருமண நாளில் மணமகள் 18 வயது நிறைவு, உச்ச வயது வரம்பு இல்லை. அடிப்படை ₹25,000 மற்றும் 8 கிராம் 22 காரட் தங்க நாணயம், குறைந்தபட்ச கல்வித்தகுதி இல்லை. பட்டம்/பட்டயம் பெற்றவருக்கு விதிகளின்படி ₹50,000 மற்றும் தங்க நாணயம்.",
    "hi": "वार्षिक परिवार आय अधिकतम ₹1,20,000; विधवा की सिर्फ एक बेटी को सहायता; विवाह में वधू 18+, अधिकतम आयु नहीं। मूल ₹25,000 और 8 ग्राम 22 कैरेट स्वर्ण सिक्का, न्यूनतम शिक्षा नहीं। डिग्री/डिप्लोमा के लिए नियम अनुसार ₹50,000 व स्वर्ण सिक्का।"
  },
  "apply": {
    "en": [
      "Apply at e-Sevai (SWL-107) with required documents 40 days before the marriage. Confirm the date and current exception route with the District Social Welfare Officer if already late.",
      "Ask the district Social Welfare Officer or e-Sevai centre about SWL-107, the current eligibility and filing deadline.",
      "Provide the case-specific evidence using the official process and keep the acknowledgement; approval requires department verification."
    ],
    "ta": [
      "திருமணத்திற்கு 40 நாட்கள் முன் உரிய சான்றுகளுடன் e-Sevai மனு. தாமதமாக இருந்தால் நடப்பு விதிவிலக்கு வழியை மாவட்ட சமூக நல அலுவலகத்தில் உறுதி செய்யுங்கள்.",
      "மாவட்ட சமூக நல அலுவலர் அல்லது இ-சேவை மையத்தில் SWL-107 திட்டத்தின் தற்போதைய தகுதி, விண்ணப்பக் காலம் பற்றிக் கேளுங்கள்.",
      "அரசு நடைமுறையில் குறிப்பிட்ட சான்றுகளைச் சமர்ப்பித்து ஒப்புகைச் சீட்டை வைத்துக்கொள்ளுங்கள்; துறை சரிபார்த்த பின்னரே ஒப்புதல்."
    ],
    "hi": [
      "विवाह से 40 दिन पहले आवश्यक रिकॉर्ड के साथ e-Sevai आवेदन करें। देर होने पर वर्तमान अपवाद जिला समाज कल्याण अधिकारी से पूछें।",
      "जिला समाज कल्याण अधिकारी या ई-सेवा केंद्र से SWL-107, वर्तमान पात्रता और आवेदन की समय सीमा पूछें।",
      "आधिकारिक प्रक्रिया से मामले के प्रमाण जमा करें और पावती रखें; विभाग की जाँच के बाद मंजूरी होगी।"
    ]
  },
  "documents": {
    "en": [
      "Family income certificate from Tahsildar",
      "Mother’s widow certificate (exempt if she receives social security widow pension)",
      "Daughter’s age proof",
      "Daughter’s education certificate for applicable tier",
      "Residence certificate and family ration card",
      "Aadhaar cards of widow mother, bride and groom",
      "Wedding invitation",
      "The state checklist also exempts widow pension beneficiaries from income certificate, while the newer Tirupathur page explicitly exempts widow certificate but lists income certificate. Confirm whether pension proof replaces both with e-Sevai; do not assume the older waiver."
    ],
    "ta": [
      "வட்டாட்சியர் வழங்கும் குடும்ப வருமானச் சான்று",
      "தாயின் விதவைச் சான்று (சமூகப் பாதுகாப்பு விதவை ஓய்வூதியம் பெறுபவருக்கு விலக்கு)",
      "மகளின் வயதுச் சான்று",
      "பொருந்தும் உதவிப் பிரிவிற்கு மகளின் கல்விச் சான்று",
      "இருப்பிடச் சான்றிதழ் மற்றும் குடும்ப அட்டை",
      "விதவைத் தாய், மணமகள், மணமகனின் ஆதார் அட்டைகள்",
      "திருமண அழைப்பிதழ்",
      "மாநிலப் பட்டியல் விதவை ஓய்வூதிய பயனாளிக்கு விதவை/வருமானச் சான்று இரண்டும் விலக்கு என்கிறது; புதிய திருப்பத்தூர் பக்கம் விதவைச் சான்று மட்டும் விலக்கு, வருமானச் சான்று பட்டியலில் உள்ளது. ஓய்வூதியச் சான்று இரண்டுக்கும் போதுமா e-Sevaiயில் உறுதி."
    ],
    "hi": [
      "तहसीलदार का परिवार आय प्रमाणपत्र",
      "माता का विधवा प्रमाणपत्र (सामाजिक सुरक्षा विधवा पेंशन मिलने पर छूट)",
      "बेटी का आयु प्रमाण",
      "लागू श्रेणी के लिए बेटी का शिक्षा प्रमाण",
      "निवास प्रमाणपत्र और परिवार राशन कार्ड",
      "विधवा माता, वर और वधू के आधार कार्ड",
      "विवाह निमंत्रण",
      "राज्य सूची विधवा पेंशन लाभार्थी को विधवा व आय प्रमाण से छूट देती है; नई तिरुपत्तूर सूची स्पष्ट रूप से विधवा प्रमाण की छूट देती है पर आय प्रमाण सूचीबद्ध है। e-Sevai पर दोनों की जगह पेंशन प्रमाण की पुष्टि करें।"
    ]
  },
  "verification": {
    "en": "mother's widowhood, relationship, income, education and window",
    "ta": "தாயின் விதவை நிலை, உறவு, வருமானம், கல்வி, காலம்",
    "hi": "माँ की विधवा स्थिति, संबंध, आय, शिक्षा और अवधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-therasa-orphan-marriage",
  "state": "tamil_nadu",
  "category": "women",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://www.tnsocialwelfare.tn.gov.in/en/specilisationswoman-welfare/marriage-assistance-schemes",
  "statusSourceUrl": "https://tirupathur.nic.in/scheme/annai-teresa-ninaivu-marriage-orphan-girl-marriage-assistance-scheme/",
  "documentsSourceUrl": "https://tirupathur.nic.in/scheme/annai-teresa-ninaivu-marriage-orphan-girl-marriage-assistance-scheme/",
  "aliases": [
    "annai therasa",
    "orphan girl marriage",
    "அன்னை தெரசா திருமண உதவி"
  ],
  "name": {
    "en": "Annai Therasa Marriage Assistance for Orphan Girls",
    "ta": "அன்னை தெரசா ஆதரவற்ற பெண்கள் திருமண உதவி",
    "hi": "अन्नई टेरेसा अनाथ बालिका विवाह सहायता"
  },
  "description": {
    "en": "Orphan applicant; no income ceiling; bride at least 18 on marriage date with no upper age limit. Basic assistance does not require minimum educational qualifications. Basic ₹25,000 plus an 8-gram 22-carat gold coin; degree/diploma tier ₹50,000 plus the gold coin. Not the widow daughter assistance scheme.",
    "ta": "ஆதரவற்ற விண்ணப்பதாரர்; வருமான வரம்பில்லை; திருமண நாளில் 18 வயது நிறைவு, உச்ச வயது வரம்பில்லை. அடிப்படைக்கு குறைந்தபட்ச கல்வித்தகுதி இல்லை. அடிப்படை ₹25,000 + 8 கிராம் 22 காரட் தங்க நாணயம்; பட்டம்/பட்டயம் ₹50,000 + தங்க நாணயம். விதவை மகள் திட்டம் அல்ல.",
    "hi": "अनाथ आवेदक; आय सीमा नहीं; विवाह के दिन वधू 18+, अधिकतम आयु नहीं। मूल सहायता में न्यूनतम शिक्षा नहीं। मूल ₹25,000 व 8 ग्राम 22 कैरेट स्वर्ण सिक्का; डिग्री/डिप्लोमा ₹50,000 व स्वर्ण सिक्का। विधवा बेटी योजना नहीं।"
  },
  "apply": {
    "en": [
      "Submit at e-Sevai (SWL-104) with required records 40 days before marriage. Check with District Social Welfare Officer if late; do not substitute inter-caste post-marriage timeline.",
      "Ask the district Social Welfare Officer or e-Sevai centre about SWL-104, the current eligibility and filing deadline.",
      "Provide the case-specific evidence using the official process and keep the acknowledgement; approval requires department verification."
    ],
    "ta": [
      "திருமணத்திற்கு 40 நாட்கள் முன் உரிய ஆவணங்களுடன் e-Sevai மனு. தாமதமானால் மாவட்ட சமூக நல அலுவலகத்தில் கேளுங்கள்; கலப்புத் திருமண பிந்தைய காலவரம்பு இங்கு இல்லை.",
      "மாவட்ட சமூக நல அலுவலர் அல்லது இ-சேவை மையத்தில் SWL-104 திட்டத்தின் தற்போதைய தகுதி, விண்ணப்பக் காலம் பற்றிக் கேளுங்கள்.",
      "அரசு நடைமுறையில் குறிப்பிட்ட சான்றுகளைச் சமர்ப்பித்து ஒப்புகைச் சீட்டை வைத்துக்கொள்ளுங்கள்; துறை சரிபார்த்த பின்னரே ஒப்புதல்."
    ],
    "hi": [
      "विवाह से 40 दिन पहले दस्तावेज़ों के साथ e-Sevai आवेदन। देर पर जिला समाज कल्याण अधिकारी से जाँचें; अंतरजातीय विवाह बाद की अवधि यहाँ नहीं।",
      "जिला समाज कल्याण अधिकारी या ई-सेवा केंद्र से SWL-104, वर्तमान पात्रता और आवेदन की समय सीमा पूछें।",
      "आधिकारिक प्रक्रिया से मामले के प्रमाण जमा करें और पावती रखें; विभाग की जाँच के बाद मंजूरी होगी।"
    ]
  },
  "documents": {
    "en": [
      "Both parents’ death certificates OR MLA/MP recommendation certifying orphan or destitute status",
      "Bride’s age proof",
      "Bride’s education certificate for applicable tier",
      "Residence certificate and family ration card",
      "Aadhaar cards of bride and groom (official application only)",
      "Wedding invitation"
    ],
    "ta": [
      "இரு பெற்றோரின் இறப்புச் சான்றுகள் அல்லது ஆதரவற்ற நிலையை உறுதி செய்யும் MLA/MP பரிந்துரை",
      "மணமகளின் வயதுச் சான்று",
      "பொருந்தும் உதவிப் பிரிவிற்கு மணமகளின் கல்விச் சான்று",
      "இருப்பிடச் சான்றிதழ் மற்றும் குடும்ப அட்டை",
      "மணமகள் மற்றும் மணமகனின் ஆதார் அட்டைகள் (அரசு விண்ணப்பத்தில் மட்டும்)",
      "திருமண அழைப்பிதழ்"
    ],
    "hi": [
      "दोनों माता-पिता के मृत्यु प्रमाणपत्र या अनाथ/निराश्रित स्थिति की MLA/MP अनुशंसा",
      "वधू का आयु प्रमाण",
      "लागू श्रेणी के लिए वधू का शिक्षा प्रमाण",
      "निवास प्रमाणपत्र और परिवार राशन कार्ड",
      "वर-वधू के आधार कार्ड (केवल सरकारी आवेदन)",
      "विवाह निमंत्रण"
    ]
  },
  "verification": {
    "en": "orphan status, legal marriage age, marriage, education and filing window",
    "ta": "ஆதரவற்ற நிலை, சட்டபூர்வ வயது, திருமணம், கல்வி, காலம்",
    "hi": "अनाथ स्थिति, कानूनी आयु, विवाह, शिक्षा और अवधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-intercaste-marriage",
  "state": "tamil_nadu",
  "category": "women",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://www.tnsocialwelfare.tn.gov.in/en/specilisationswoman-welfare/marriage-assistance-schemes",
  "statusSourceUrl": "https://tirupathur.nic.in/scheme/dr-muthulakshmi-reddy-ninaivu-inter-caste-marriage-assistance-scheme/",
  "documentsSourceUrl": "https://tirupathur.nic.in/scheme/dr-muthulakshmi-reddy-ninaivu-inter-caste-marriage-assistance-scheme/",
  "aliases": [
    "intercaste marriage",
    "inter caste marriage",
    "கலப்புத் திருமணம்"
  ],
  "name": {
    "en": "Dr Muthulakshmi Reddy Inter-caste Marriage Assistance",
    "ta": "டாக்டர் முத்துலட்சுமி ரெட்டி கலப்புத் திருமண உதவி",
    "hi": "डॉ मुथुलक्ष्मी रेड्डी अंतरजातीय विवाह सहायता"
  },
  "description": {
    "en": "Category I: one spouse SC/ST, the other a different community. Category II: one spouse Forward Community and the other BC/MBC. Both Tamil Nadu natives. No income ceiling. Bride 18 or older, with no upper limit. District scheme I lists class 10 pass, ₹25,000 split into ₹15,000 cash and ₹10,000 NSC; degree/diploma scheme II ₹50,000 split ₹30,000 cash and ₹20,000 NSC; each includes 8-gram 22-carat gold. State page has conflicting education wording on the minimum qualification; confirm basic tier with DSWO.",
    "ta": "வகை I: ஒருவர் SC/ST, மற்றவர் வேறு சமூகம். வகை II: ஒருவர் முற்பட்ட சமூகம், மற்றவர் BC/MBC. இருவரும் தமிழகத்தைச் சேர்ந்தவர். வருமான வரம்பில்லை. மணமகள்18 வயது அல்லது மேல், உச்ச வரம்பில்லை. மாவட்ட திட்டம் I 10ஆம் வகுப்பு தேர்ச்சி, ₹25,000: பணம் ₹15,000, NSC ₹10,000; பட்டம்/பட்டயம் II ₹50,000: பணம் ₹30,000, NSC ₹20,000; இரண்டிலும் 8 கிராம் 22 காரட் தங்கம். மாநிலப் பக்கத்தில் கல்வி விதி முரண்பாடு; அடிப்படை விதியை DSWO உறுதி.",
    "hi": "श्रेणी I: एक जीवनसाथी SC/ST, दूसरा अलग समुदाय। श्रेणी II: एक अग्रवर्ग, दूसरा BC/MBC। दोनों तमिलनाडु के मूल निवासी। आय सीमा नहीं। वधू 18+, अधिकतम नहीं। जिला स्तर I कक्षा 10 उत्तीर्ण, ₹25,000 में ₹15,000 नकद व ₹10,000 NSC; डिग्री/डिप्लोमा II ₹50,000 में ₹30,000 नकद व ₹20,000 NSC; दोनों में 8 ग्राम 22 कैरेट सोना। राज्य पृष्ठ की शिक्षा भाषा विरोधी; DSWO से मूल स्तर जाँचें।"
  },
  "apply": {
    "en": [
      "Apply through e-Sevai (SWL-106) within two years from marriage, with required records. Verify district checklist and keep receipt. This is not the pre-marriage deadline of widow daughter/orphan assistance.",
      "Ask the district Social Welfare Officer or e-Sevai centre about SWL-106, the current eligibility and filing deadline.",
      "Provide the case-specific evidence using the official process and keep the acknowledgement; approval requires department verification."
    ],
    "ta": [
      "திருமணத்திலிருந்து 2 ஆண்டுகளுக்குள் e-Sevai வழியாக ஆவணங்களுடன் விண்ணப்பிக்கவும். மாவட்டப் பட்டியல் உறுதி, ரசீது பாதுகாப்பு. விதவை மகள்/ஆதரவற்ற திட்ட முன்திருமண காலவரம்பு அல்ல.",
      "மாவட்ட சமூக நல அலுவலர் அல்லது இ-சேவை மையத்தில் SWL-106 திட்டத்தின் தற்போதைய தகுதி, விண்ணப்பக் காலம் பற்றிக் கேளுங்கள்.",
      "அரசு நடைமுறையில் குறிப்பிட்ட சான்றுகளைச் சமர்ப்பித்து ஒப்புகைச் சீட்டை வைத்துக்கொள்ளுங்கள்; துறை சரிபார்த்த பின்னரே ஒப்புதல்."
    ],
    "hi": [
      "विवाह से दो वर्षों के भीतर e-Sevai में रिकॉर्ड सहित आवेदन। जिला सूची जाँचें, पावती रखें। विधवा बेटी/अनाथ योजना की विवाह पूर्व सीमा नहीं।",
      "जिला समाज कल्याण अधिकारी या ई-सेवा केंद्र से SWL-106, वर्तमान पात्रता और आवेदन की समय सीमा पूछें।",
      "आधिकारिक प्रक्रिया से मामले के प्रमाण जमा करें और पावती रखें; विभाग की जाँच के बाद मंजूरी होगी।"
    ]
  },
  "documents": {
    "en": [
      "Marriage registration certificate",
      "Inter-caste marriage certificate from Tahsildar",
      "Community certificates for both spouses",
      "Age proof for both spouses",
      "Educational certificates for both spouses",
      "Nativity certificates for both spouses",
      "Aadhaar cards of bride and groom (official application only)",
      "Family ration card",
      "Wedding invitation"
    ],
    "ta": [
      "திருமணப் பதிவுச் சான்றிதழ்",
      "வட்டாட்சியர் வழங்கும் கலப்புத் திருமணச் சான்று",
      "இருவரின் சமூகச் சான்றிதழ்கள்",
      "இருவரின் வயதுச் சான்றுகள்",
      "இருவரின் கல்விச் சான்றிதழ்கள்",
      "இருவரின் பூர்வீகச் சான்றிதழ்கள்",
      "மணமகள் மற்றும் மணமகனின் ஆதார் அட்டைகள் (அரசு விண்ணப்பத்தில் மட்டும்)",
      "குடும்ப அட்டை",
      "திருமண அழைப்பிதழ்"
    ],
    "hi": [
      "विवाह पंजीकरण प्रमाणपत्र",
      "तहसीलदार का अंतरजातीय विवाह प्रमाणपत्र",
      "दोनों के जाति/समुदाय प्रमाणपत्र",
      "दोनों का आयु प्रमाण",
      "दोनों के शिक्षा प्रमाणपत्र",
      "दोनों के मूल निवास प्रमाणपत्र",
      "वर-वधू के आधार कार्ड (केवल सरकारी आवेदन)",
      "परिवार राशन कार्ड",
      "विवाह निमंत्रण"
    ]
  },
  "verification": {
    "en": "both spouses' communities, legally registered marriage, age, education and timing",
    "ta": "இருவரின் சமூகம், சட்டபூர்வ திருமணப் பதிவு, வயது, கல்வி, காலம்",
    "hi": "दोनों के समुदाय, वैध विवाह पंजीकरण, आयु, शिक्षा और अवधि"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-muthulakshmi-maternity",
  "state": "tamil_nadu",
  "category": "health",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://picme3.tn.gov.in/api/react2/",
  "statusSourceUrl": "https://erode.nic.in/public-health-and-preventive-medicine/",
  "documentsSourceUrl": "https://erode.nic.in/public-health-and-preventive-medicine/",
  "aliases": [
    "mrmbs",
    "muthulakshmi reddy maternity",
    "picme maternity",
    "முத்துலட்சுமி ரெட்டி மகப்பேறு",
    "मुथुलक्ष्मी रेड्डी मातृत्व सहायता योजना",
    "मुथुलक्ष्मी रेड्डी मातृत्व",
    "मुथुलक्ष्मी रेड्डी प्रसूति सहायता",
    "மகப்பேறு நிதியுதவி"
  ],
  "name": {
    "en": "Dr Muthulakshmi Reddy Maternity Benefit Scheme (PICME)",
    "ta": "டாக்டர் முத்துலட்சுமி ரெட்டி மகப்பேறு நிதியுதவித் திட்டம்",
    "hi": "डॉ मुथुलक्ष्मी रेड्डी मातृत्व सहायता योजना (PICME)"
  },
  "description": {
    "en": "The district programme page lists ₹14,000 cash across three instalments plus two nutrition kits valued ₹2,000 each, total ₹18,000 assistance. This is not ₹18,000 cash or an extra independent PMMVY payment.",
    "ta": "மாவட்டத் திட்டப் பக்கம் 3 தவணைகளில் ₹14,000 பணம், தலா ₹2,000 மதிப்புள்ள 2 ஊட்டச்சத்து பெட்டிகள்; மொத்தம் ₹18,000 உதவி. ₹18,000 முழுப் பணம் அல்லது தனி கூடுதல் PMMVY பணம் அல்ல.",
    "hi": "जिला कार्यक्रम पृष्ठ तीन किस्तों में ₹14,000 नकद और ₹2,000 मूल्य की दो पोषण किट, कुल ₹18,000 सहायता बताता है। ₹18,000 पूरा नकद या अलग अतिरिक्त PMMVY भुगतान नहीं।"
  },
  "apply": {
    "en": [
      "Use official PICME self-registration for an RCH ID or visit the village/urban health nurse or PHC.",
      "Open the MRMBS/PMMVY application on PICME and ask the nurse to check the current instalment conditions and records.",
      "The district page lists pregnant women aged 19 years or older in the eligible below-poverty-line category, certified by village or urban health nurse. Verify current conditions and beneficiary registration; age alone is insufficient."
    ],
    "ta": [
      "RCH ID பெற PICME அரசு தளத்தில் சுய கர்ப்பப் பதிவு செய்யவும் அல்லது கிராம/நகர சுகாதார செவிலியர், ஆரம்ப சுகாதார நிலையத்தை அணுகவும்.",
      "PICME MRMBS/PMMVY விண்ணப்பத்தைத் திறந்து நடப்பு தவணை விதிகள், பதிவுகளை செவிலியரிடம் உறுதிசெய்யவும்.",
      "மாவட்டப் பக்கம் 19 வயது மற்றும் மேற்பட்ட தகுதியான வறுமைக் கோட்டுக்குக் கீழ் உள்ள கர்ப்பிணிகளுக்கு கிராம/நகர சுகாதார செவிலியர் சான்றை குறிப்பிடுகிறது. நடப்பு விதி, பதிவை உறுதி செய்யுங்கள்; வயது மட்டும் போதாது."
    ],
    "hi": [
      "RCH ID के लिए आधिकारिक PICME स्व-पंजीकरण या गाँव/शहरी स्वास्थ्य नर्स/PHC से संपर्क करें।",
      "PICME पर MRMBS/PMMVY आवेदन खोलें और वर्तमान किस्त शर्तें व रिकॉर्ड नर्स से जाँचें।",
      "जिला पृष्ठ पात्र गरीबी रेखा से नीचे 19 वर्ष या अधिक आयु की गर्भवती महिलाओं के लिए गाँव/शहरी स्वास्थ्य नर्स का प्रमाण बताता है। वर्तमान नियम और पंजीकरण जाँचें; केवल उम्र पर्याप्त नहीं।"
    ]
  },
  "documents": {
    "en": [
      "The district page describes health-nurse poverty-status certification and one-time identity authentication through PICME processing. A complete current instalment-specific document list is not confirmed from this page; obtain the official checklist locally."
    ],
    "ta": [
      "சுகாதார செவிலியர் வறுமை நிலைச் சான்று, PICME வழியாக ஒருமுறை அடையாள உறுதிப்படுத்தல் என மாவட்டப் பக்கம் விளக்குகிறது. நடப்பு தவணை ஆவணங்களின் முழுப் பட்டியல் உறுதி இல்லை; அதிகாரப்பூர்வப் பட்டியலை உள்ளூரில் பெறுங்கள்."
    ],
    "hi": [
      "जिला पृष्ठ स्वास्थ्य नर्स गरीबी स्थिति प्रमाण और PICME में एक बार पहचान प्रमाणीकरण बताता है। वर्तमान किस्तों की पूर्ण दस्तावेज़ सूची पुष्टि नहीं; स्थानीय आधिकारिक सूची लें।"
    ]
  },
  "verification": {
    "en": "pregnancy registration, current health department rules and instalment milestones",
    "ta": "கர்ப்பப் பதிவு, நடப்பு துறை விதிகள், தவணை நிலைகள்",
    "hi": "गर्भावस्था पंजीकरण, विभाग के वर्तमान नियम और किस्त चरण"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-farm-mechanisation",
  "state": "tamil_nadu",
  "category": "agriculture",
  "criteria": {
    "occupation": [
      "farmer"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://www.tnagrisnet.tn.gov.in/home/schemes/en?dept=E",
  "statusSourceUrl": "https://coimbatore.nic.in/agricultural-machinery-and-equipment-to-be-provided-at-subsidised-rates/",
  "documentsSourceUrl": "https://coimbatore.nic.in/agricultural-machinery-and-equipment-to-be-provided-at-subsidised-rates/",
  "aliases": [
    "farm mechanization",
    "agricultural machinery subsidy",
    "வேளாண் இயந்திர மானியம்"
  ],
  "name": {
    "en": "Tamil Nadu Agricultural Mechanisation Subsidy 2026–27",
    "ta": "தமிழ்நாடு வேளாண் இயந்திர மானியம் 2026–27",
    "hi": "तमिलनाडु कृषि यंत्रीकरण सब्सिडी 2026–27"
  },
  "description": {
    "en": "For machinery, implements, value-addition machinery and solar dryers, small/marginal, SC/ST and women farmers get 50% or prescribed maximum, whichever lower; other farmers 40% or maximum, whichever lower. Machine-specific ceiling and approved manufacturer apply. Agricultural mechanisation 2026–27 budget ₹227.20 crore target 24,000 farmers, including power tillers, weeders, rotavators and tractors. Maximum solar dryer subsidy increased from ₹3.5 lakh to ₹4.4 lakh; women farmers receive priority, not automatic sanction. Coimbatore notice lists Uzhavar App upload windows 1–7 and 15–21 each month from September and computerized lottery based on machine targets. This is the local notice, not proof of the same dates in every district. Confirm current allocation before purchase.",
    "ta": "இயந்திரம், கருவி, மதிப்புக்கூட்டல் இயந்திரம், சூரிய உலர்த்திக்குச் சிறு/குறு, SC/ST, பெண்விவசாயி 50% அல்லது நிர்ணய உச்சம் எது குறைவோ அது; இதர விவசாயி 40% அல்லது உச்சம். இயந்திரத் தனி வரம்பு/அங்கீகൃത தயாரிப்பாளர் விதி. 2026–27 வேளாண் இயந்திரமயமாக்கல் ஒதுக்கீடு ₹227.20 கோடி, இலக்கு 24,000 விவசாயி; பவர் டில்லர், களை எடுப்பான், ரோட்டவேட்டர், டிராக்டர். சூரிய உலர்த்தி உச்ச மானியம் ₹3.5 இலட்சத்திலிருந்து ₹4.4 இலட்சம்; பெண்களுக்கு முன்னுரிமை, தானியங்கு ஒப்புதல் அல்ல. கோவை 11 செப் அறிவிப்பு: செப்டம்பர் முதல் மாதம்1–7 மற்றும்15–21 உழவர் செயலி ஆவணப் பதிவு; கருவி இலக்கின்படி கணினி குலுக்கல். இது மாவட்ட அறிவிப்பு; எல்லா மாவட்டத்திலும் இதே தேதி உறுதி அல்ல. நடப்பு ஒதுக்கீடு உறுதி.",
    "hi": "मशीन, औजार, मूल्यवर्धन व सौर ड्रायर हेतु लघु/सीमांत, SC/ST व महिला किसानों को 50% या निर्धारित अधिकतम, कम जो हो; अन्य को 40% या अधिकतम। मशीन-विशिष्ट सीमा, स्वीकृत निर्माता लागू। 2026–27 कृषि मशीनीकरण बजट ₹227.20 करोड़, लक्ष्य 24,000 किसान; पावर टिलर, वीडर, रोटावेटर व ट्रैक्टर शामिल। अधिकतम सौर ड्रायर सब्सिडी ₹3.5 से ₹4.4 लाख; महिला किसानों को प्राथमिकता, स्वतः मंजूरी नहीं। कोयंबटूर 11 सितंबर सूचना: सितंबर से हर माह 1–7 और 15–21 Uzhavar ऐप में दस्तावेज़, मशीन लक्ष्य अनुसार कंप्यूटर लॉटरी। स्थानीय सूचना; सभी जिलों की तारीख नहीं। वर्तमान आवंटन जाँचें।"
  },
  "apply": {
    "en": [
      "Select Agricultural Engineering or relevant mechanisation component in Agrisnet 2026–27 schemes.",
      "Consult the block Agricultural Engineering office about pre-approval, approved machines, allocation and the official registration process before making a purchase.",
      "Individual applicants with own land can apply through Uzhavar app or https://mts.aed.tn.gov.in and select approved equipment. Contact Agricultural Engineering Assistant Engineer at block or district office; verify sanction before making a purchase.",
      "Coimbatore notice lists Uzhavar App upload windows 1–7 and 15–21 each month from September and computerized lottery based on machine targets. This is the local notice, not proof of the same dates in every district. Confirm current allocation before purchase."
    ],
    "ta": [
      "Agrisnet 2026–27 திட்டங்களில் வேளாண் பொறியியல் அல்லது பொருத்தமான இயந்திரப் பிரிவைத் தேர்ந்தெடுக்கவும்.",
      "வாங்குவதற்கு முன் வட்டார வேளாண் பொறியியல் அலுவலகத்தில் முன்ஒப்புதல், அங்கீகரிக்கப்பட்ட இயந்திரம், ஒதுக்கீடு மற்றும் அரசு பதிவு முறையை உறுதிசெய்யவும்.",
      "சொந்த நிலம் உள்ள தனிநபர் விவசாயி உழவர் செயலி அல்லது https://mts.aed.tn.gov.in வழியாக அங்கீகரிக்கப்பட்ட இயந்திரத்தைத் தேர்வு செய்ய விண்ணப்பம். வட்டாரம்/மாவட்ட வேளாண் பொறியியல் உதவிப் பொறியாளர் அணுகவும்; வாங்குவதற்கு முன் ஒப்புதல்.",
      "கோவை 11 செப் அறிவிப்பு: செப்டம்பர் முதல் மாதம்1–7 மற்றும்15–21 உழவர் செயலி ஆவணப் பதிவு; கருவி இலக்கின்படி கணினி குலுக்கல். இது மாவட்ட அறிவிப்பு; எல்லா மாவட்டத்திலும் இதே தேதி உறுதி அல்ல. நடப்பு ஒதுக்கீடு உறுதி."
    ],
    "hi": [
      "Agrisnet 2026–27 में कृषि अभियांत्रिकी या संबंधित यंत्रीकरण घटक चुनें।",
      "खरीद से पहले खंड कृषि अभियांत्रिकी कार्यालय से पूर्व स्वीकृति, मान्य उपकरण, आवंटन व पंजीकरण जाँचें।",
      "स्वयं की भूमि वाले व्यक्तिगत किसान Uzhavar ऐप या https://mts.aed.tn.gov.in पर स्वीकृत उपकरण हेतु आवेदन करें। ब्लॉक/जिला कृषि इंजीनियरिंग सहायक अभियंता से संपर्क; खरीद से पहले मंजूरी जाँचें।",
      "कोयंबटूर 11 सितंबर सूचना: सितंबर से हर माह 1–7 और 15–21 Uzhavar ऐप में दस्तावेज़, मशीन लक्ष्य अनुसार कंप्यूटर लॉटरी। स्थानीय सूचना; सभी जिलों की तारीख नहीं। वर्तमान आवंटन जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "District notice requires upload of applicable records but does not enumerate the full checklist. Confirm farmer registration, land ownership, special-category proof (if claiming higher subsidy), selected approved machine and official instructions with local AED; do not pay before sanction."
    ],
    "ta": [
      "மாவட்ட அறிவிப்பு உரிய ஆவணப் பதிவேற்றம் கோருகிறது; முழுப் பட்டியல் இல்லை. விவசாயிப் பதிவு, நில உரிமை, உயர்ந்த மானியத்துக்கு வகை ஆதாரம், அங்கீகரிக்கப்பட்ட இயந்திரம், அரசு விதி உள்ளூர் AEDயில் உறுதி; ஒப்புதலுக்கு முன் பணம் செலுத்த வேண்டாம்."
    ],
    "hi": [
      "जिला सूचना लागू रिकॉर्ड अपलोड माँगती है, पूरी सूची नहीं। किसान पंजीकरण, भूमि स्वामित्व, उच्च सब्सिडी श्रेणी प्रमाण, स्वीकृत मशीन व निर्देश स्थानीय AED से जाँचें; मंजूरी से पहले भुगतान नहीं।"
    ]
  },
  "verification": {
    "en": "landholding, eligible machine, farmer category, allocation and approval",
    "ta": "நிலம், தகுதியான இயந்திரம், விவசாயி பிரிவு, ஒதுக்கீடு, ஒப்புதல்",
    "hi": "भूमि, पात्र मशीन, किसान श्रेणी, आवंटन और स्वीकृति"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "pm-shram-yogi-maandhan",
  "state": "central",
  "category": "finance",
  "criteria": {
    "minAge": 18,
    "maxAge": 40,
    "occupation": [
      "worker",
      "self_employed",
      "farmer",
      "private-employee"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://maandhan.in/",
  "statusSourceUrl": "https://www.labour.gov.in/static/uploads/2025/07/cdc13db52c1398b561576094a81b7b7d.pdf#page=4",
  "documentsSourceUrl": "https://www.labour.gov.in/static/uploads/2025/07/cdc13db52c1398b561576094a81b7b7d.pdf#page=4",
  "aliases": [
    "pm sym",
    "shram yogi",
    "shram yogi maandhan"
  ],
  "name": {
    "en": "PM Shram Yogi Maan-dhan (PM-SYM)",
    "ta": "பிரதம மந்திரி ஷ்ரம் யோகி மான்தன் (PM-SYM)",
    "hi": "प्रधानमंत्री श्रम योगी मानधन (PM-SYM)"
  },
  "description": {
    "en": "Voluntary contributory pension for eligible unorganised workers, ₹3,000 monthly from age 60. Entry age 18–40; individual monthly income up to ₹15,000, no income tax and no EPFO/ESIC/government-funded NPS membership. Contributions depend on entry age.",
    "ta": "தகுதியான அமைப்புசாரா தொழிலாளர்களுக்கு விருப்பப் பங்களிப்பு ஓய்வூதியம்; 60 வயதுக்குப் பின் மாதம் ₹3,000. சேரும் வயது 18–40; தனிநபர் மாத வருமானம் ₹15,000 வரை; வருமானவரி செலுத்தாதவர்; EPFO/ESIC/அரசு NPS உறுப்பினர் அல்ல.",
    "hi": "पात्र असंगठित कामगारों की स्वैच्छिक अंशदायी पेंशन, 60 वर्ष के बाद ₹3,000 मासिक। प्रवेश आयु 18–40, व्यक्तिगत मासिक आय ₹15,000 तक, आयकरदाता या EPFO/ESIC/सरकारी NPS सदस्य नहीं।"
  },
  "apply": {
    "en": [
      "Visit an authorised CSC with the official documents, confirm eligibility and age-based contribution, complete the mandate and retain the pension card. Alternatively use the official Maandhan portal."
    ],
    "ta": [
      "அங்கீகரிக்கப்பட்ட CSC மையத்தில் ஆவணங்களுடன் தகுதி, வயதுக்கேற்ற பங்களிப்பை உறுதிசெய்து வங்கி அனுமதி கொடுத்து ஓய்வூதிய அட்டையைப் பெறுங்கள். அல்லது அரசு மான்தன் தளத்தைப் பயன்படுத்துங்கள்."
    ],
    "hi": [
      "अधिकृत CSC पर दस्तावेज़ लेकर पात्रता और आयु-आधारित योगदान जाँचें, ऑटो-डेबिट अनुमति दें और पेंशन कार्ड रखें। आधिकारिक मानधन पोर्टल भी उपयोग करें।"
    ]
  },
  "documents": {
    "en": [
      "Aadhaar card for official enrolment",
      "Savings or Jan-Dhan account proof for official mandate"
    ],
    "ta": [
      "அரசு பதிவுக்கு ஆதார் அட்டை",
      "சேமிப்பு அல்லது ஜன் தன வங்கிக் கணக்குச் சான்று"
    ],
    "hi": [
      "आधिकारिक नामांकन हेतु आधार कार्ड",
      "ऑटो-डेबिट हेतु बचत या जनधन खाता प्रमाण"
    ]
  },
  "verification": {
    "en": "unorganised work, monthly individual earnings, income tax and social-security exclusions; age-based contribution and official records",
    "ta": "அமைப்புசாரா தொழில், தனிநபர் மாத வருமானம், வருமானவரி, சமூகப் பாதுகாப்பு விலக்குகள், பங்களிப்பு",
    "hi": "असंगठित काम, व्यक्तिगत मासिक आय, आयकर और सामाजिक सुरक्षा अपवर्जन, योगदान"
  },
  "verifiedOn": "2026-12-28",
  "profileChecks": {
    "informalWorker": "yes",
    "monthlyIncome15k": "yes",
    "incomeTaxpayer": "no"
  }
},
{
  "id": "e-shram-registration",
  "state": "central",
  "category": "employment",
  "criteria": {
    "minAge": 16,
    "maxAge": 59,
    "occupation": [
      "worker",
      "self_employed",
      "farmer",
      "private-employee"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://eshram.gov.in/",
  "statusSourceUrl": "https://eshram.gov.in/faqs",
  "documentsSourceUrl": "https://eshram.gov.in/faqs",
  "aliases": [
    "e shram",
    "eshram",
    "e shram card",
    "இ ஷ்ரம்"
  ],
  "name": {
    "en": "e-Shram unorganised worker registration",
    "ta": "இ-ஷ்ரம் அமைப்புசாரா தொழிலாளர் பதிவு",
    "hi": "ई-श्रम असंगठित कामगार पंजीकरण"
  },
  "description": {
    "en": "National worker registration for eligible unorganised workers ages 16–59. It links workers to welfare services; registration itself is not guaranteed cash. EPFO/ESIC/government-funded NPS members and income taxpayers are excluded.",
    "ta": "16–59 வயது தகுதியான அமைப்புசாரா தொழிலாளர்களுக்கான தேசியப் பதிவு. நலத்திட்டங்களை அணுக உதவும்; பதிவு செய்தாலே பணம் கிடைக்கும் என்று பொருளல்ல. EPFO/ESIC/அரசு NPS உறுப்பினர்கள் மற்றும் வருமானவரி செலுத்துவோர் தகுதியற்றவர்கள்.",
    "hi": "16–59 वर्ष के पात्र असंगठित कामगारों का राष्ट्रीय पंजीकरण। यह कल्याण सेवाओं से जोड़ता है; पंजीकरण स्वयं नकद लाभ की गारंटी नहीं है। EPFO/ESIC/सरकारी NPS सदस्य और आयकरदाता पात्र नहीं।"
  },
  "apply": {
    "en": [
      "Register on official e-Shram or at a CSC, verify official identity and occupation, and retain the worker card. Registration is free; each linked benefit has its own rules."
    ],
    "ta": [
      "அரசு இ-ஷ்ரம் தளம் அல்லது CSC மையத்தில் பதிவு செய்து அடையாளம், தொழிலை உறுதிசெய்து தொழிலாளர் அட்டையைப் பாதுகாக்கவும். பதிவு இலவசம்; இணைக்கப்பட்ட திட்டங்களுக்கு தனி விதிகள் உண்டு."
    ],
    "hi": [
      "आधिकारिक ई-श्रम या CSC पर पंजीकरण करें, पहचान और पेशा सत्यापित करके श्रमिक कार्ड रखें। पंजीकरण मुफ्त है; जुड़ी योजनाओं के अलग नियम हैं।"
    ]
  },
  "documents": {
    "en": [
      "Aadhaar and Aadhaar-linked mobile for self-registration; CSC can assist if needed",
      "If requested on the official portal for a linked benefit, have savings account and IFSC details ready; do not provide them to JanMitra."
    ],
    "ta": [
      "சுய பதிவுக்கு ஆதார் மற்றும் இணைக்கப்பட்ட கைபேசி; தேவைப்பட்டால் CSC உதவி",
      "இணைக்கப்பட்ட நலத்திட்டத்திற்கு அரசு தளம் கேட்டால் சேமிப்பு கணக்கு மற்றும் IFSC தயாராக வைத்திருங்கள்; ஜன்மித்ராவில் தர வேண்டாம்."
    ],
    "hi": [
      "स्व-पंजीकरण के लिए आधार और उससे जुड़ा मोबाइल; जरूरत पर CSC सहायता",
      "संबद्ध लाभ के लिए आधिकारिक पोर्टल माँगे तो बचत खाता और IFSC तैयार रखें; जनमित्र में न दें।"
    ]
  },
  "verification": {
    "en": "unorganised work and no EPFO/ESIC/government-funded NPS; not an income taxpayer; registration records",
    "ta": "அமைப்புசாரா பணி மற்றும் EPFO/ESIC/அரசு NPS உறுப்பினர் அல்லாத நிலை; வருமானவரி செலுத்தாதவர்; பதிவுகள்",
    "hi": "असंगठित काम और EPFO/ESIC/सरकारी NPS सदस्यता नहीं; आयकरदाता नहीं; पंजीकरण रिकॉर्ड"
  },
  "verifiedOn": "2026-12-28",
  "profileChecks": {
    "informalWorker": "yes",
    "incomeTaxpayer": "no"
  }
},
{
  "id": "tn-nhis-employee-2026",
  "state": "tamil_nadu",
  "category": "health",
  "criteria": {
    "occupation": [
      "government-employee"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://www.karuvoolam.tn.gov.in/web/tnta/nhis",
  "statusSourceUrl": "https://www.dcidmprd.karuvoolam.tn.gov.in/documents/45087/48262/G.O.Ms.No.122%2B-%2BNHIS%2B2026.pdf/defc39e5-b100-b071-f5c4-9f9571b512ea?download=true&t=1782732834624",
  "documentsSourceUrl": "https://www.dcidmprd.karuvoolam.tn.gov.in/documents/45087/48262/G.O.Ms.No.122%2B-%2BNHIS%2B2026.pdf/defc39e5-b100-b071-f5c4-9f9571b512ea?download=true&t=1782732834624",
  "aliases": [
    "nhis employees",
    "tn employee insurance",
    "government employee health insurance"
  ],
  "name": {
    "en": "New Health Insurance Scheme 2026 – TN employees",
    "ta": "புதிய மருத்துவக் காப்பீட்டுத் திட்டம் 2026 – தமிழக அரசு ஊழியர்கள்",
    "hi": "नई स्वास्थ्य बीमा योजना 2026 – तमिलनाडु सरकारी कर्मचारी"
  },
  "description": {
    "en": "Health insurance for covered Tamil Nadu government employees and eligible family members under Finance G.O.122 of 24 June 2026. Cashless approved treatments at empanelled hospitals, subject to the scheme; enrolment is compulsory for covered staff.",
    "ta": "24 ஜூன் 2026 நிதித்துறை அரசாணை 122-ன்படி தகுதியான தமிழக அரசு ஊழியர்கள் மற்றும் குடும்பத்தினருக்கு மருத்துவக் காப்பீடு. பட்டியலிடப்பட்ட மருத்துவமனைகளில் அங்கீகரிக்கப்பட்ட சிகிச்சை; உரிய ஊழியர்களுக்கு பதிவு கட்டாயம்.",
    "hi": "24 जून 2026 के वित्त शासनादेश 122 के अनुसार पात्र तमिलनाडु सरकारी कर्मचारियों और परिवार के लिए स्वास्थ्य बीमा। सूचीबद्ध अस्पतालों में अनुमोदित नकदरहित इलाज; पात्र स्टाफ का नामांकन अनिवार्य।"
  },
  "apply": {
    "en": [
      "Ask your Drawing and Disbursing Officer to verify inclusion and eligible family records. Obtain the NHIS card or Annexure III certificate if pending; use the official hospital and procedure list."
    ],
    "ta": [
      "ஊதியம் வழங்கும் அலுவலரிடம் சேர்க்கை மற்றும் குடும்ப விவரத்தை உறுதிசெய்யுங்கள். NHIS அட்டை அல்லது அட்டை வராதபோது இணைப்பு III சான்றைப் பெற்று அரசு மருத்துவமனை, சிகிச்சைப் பட்டியலைப் பாருங்கள்."
    ],
    "hi": [
      "आहरण एवं संवितरण अधिकारी से समावेशन और पात्र परिवार रिकॉर्ड की पुष्टि करें। NHIS कार्ड या लंबित होने पर Annexure III प्रमाण लें; सरकारी अस्पताल व प्रक्रिया सूची देखें।"
    ]
  },
  "documents": {
    "en": [
      "NHIS employee ID card or official Annexure III certificate issued in lieu of card",
      "Department-verified eligible family member details; hospital-specific treatment records if required"
    ],
    "ta": [
      "NHIS ஊழியர் அட்டை அல்லது இணைப்பு III மாற்றுச் சான்று",
      "துறை உறுதிசெய்த குடும்ப விவரங்கள்; தேவைப்பட்டால் மருத்துவப் பதிவுகள்"
    ],
    "hi": [
      "NHIS कर्मचारी कार्ड या आधिकारिक Annexure III प्रमाणपत्र",
      "विभाग द्वारा सत्यापित परिवार विवरण; आवश्यक उपचार रिकॉर्ड"
    ]
  },
  "verification": {
    "en": "covered Tamil Nadu employing organisation, eligible family records and procedure/hospital approval",
    "ta": "தகுதியான தமிழக அரசு நிறுவனம், குடும்பப் பதிவுகள், மருத்துவமனை/சிகிச்சை ஒப்புதல்",
    "hi": "पात्र तमिलनाडु संस्था, परिवार रिकॉर्ड, अस्पताल/उपचार अनुमोदन"
  },
  "verifiedOn": "2026-12-28",
  "profileChecks": {
    "tnStateEmployee": "yes"
  }
},
{
  "id": "tn-nhis-pensioner-2026",
  "state": "tamil_nadu",
  "category": "health",
  "criteria": {
    "occupation": [
      "senior_citizen"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://www.karuvoolam.tn.gov.in/web/tnta/nhis",
  "statusSourceUrl": "https://www.karuvoolam.tn.gov.in/documents/45087/226865733/G.O%2B123%2B%26%2BAnnexure%2BA.pdf/dd3db5b1-603b-9def-0f5b-50c4c84fbfdb?t=1784195481365",
  "documentsSourceUrl": "https://www.karuvoolam.tn.gov.in/documents/45087/226865733/G.O%2B123%2B%26%2BAnnexure%2BA.pdf/dd3db5b1-603b-9def-0f5b-50c4c84fbfdb?t=1784195481365",
  "aliases": [
    "nhis pensioner",
    "tn pensioner health insurance"
  ],
  "name": {
    "en": "New Health Insurance Scheme 2026 – TN pensioners",
    "ta": "புதிய மருத்துவக் காப்பீட்டுத் திட்டம் 2026 – தமிழக ஓய்வூதியர்கள்",
    "hi": "नई स्वास्थ्य बीमा योजना 2026 – तमिलनाडु पेंशनभोगी"
  },
  "description": {
    "en": "Health insurance for qualifying Tamil Nadu treasury-paid pensioners/family pensioners and specified CPS/TAPS retirees under Finance G.O.123. The scheme block is 1 July 2026–30 June 2031; specified exclusions and subscription routes apply. Not every senior citizen qualifies.",
    "ta": "நிதித்துறை அரசாணை 123-ன்படி தகுதியான தமிழக கருவூல ஓய்வூதியர்/குடும்ப ஓய்வூதியர் மற்றும் குறிப்பிட்ட CPS/TAPS ஓய்வுபெற்றோர் காப்பீடு. 1 ஜூலை 2026–30 ஜூன் 2031 காலம்; விலக்குகளும் சந்தா விதிகளும் உண்டு. எல்லா முதியோருக்கும் அல்ல.",
    "hi": "वित्त शासनादेश 123 के तहत पात्र तमिलनाडु कोषागार पेंशन/परिवार पेंशन और निर्दिष्ट CPS/TAPS सेवानिवृत्त लोगों के लिए बीमा। 1 जुलाई 2026–30 जून 2031 की अवधि; अपवर्जन और सदस्यता नियम लागू। हर वरिष्ठ नागरिक पात्र नहीं।"
  },
  "apply": {
    "en": [
      "Contact the paying treasury or pension office to confirm cover and subscription. Use the pensioner NHIS card or official certificate; check the option form for CPS/TAPS cases and use the listed hospital."
    ],
    "ta": [
      "ஓய்வூதியம் வழங்கும் கருவூலம் அல்லது அலுவலகத்தில் காப்பீடு, சந்தாவை உறுதிசெய்யுங்கள். ஓய்வூதியர் NHIS அட்டை அல்லது அரசு சான்று; CPS/TAPS-க்கு விருப்பப் படிவம் மற்றும் மருத்துவமனை பட்டியலைப் பாருங்கள்."
    ],
    "hi": [
      "पेंशन देने वाले कोषागार/कार्यालय से कवरेज और सदस्यता पुष्टि करें। पेंशनभोगी NHIS कार्ड/आधिकारिक प्रमाण लें; CPS/TAPS के विकल्प फ़ॉर्म और सूचीबद्ध अस्पताल देखें।"
    ]
  },
  "documents": {
    "en": [
      "Pensioner NHIS card or official substitute certificate",
      "Treasury pension or eligible CPS/TAPS retirement evidence; option form where applicable"
    ],
    "ta": [
      "ஓய்வூதியர் NHIS அட்டை அல்லது அரசு மாற்றுச் சான்று",
      "கருவூல ஓய்வூதியம் அல்லது தகுதியான CPS/TAPS ஓய்வு ஆதாரம்; பொருந்தினால் விருப்பப் படிவம்"
    ],
    "hi": [
      "पेंशनभोगी NHIS कार्ड या आधिकारिक विकल्प प्रमाण",
      "कोषागार पेंशन या पात्र CPS/TAPS सेवानिवृत्ति प्रमाण; लागू विकल्प फ़ॉर्म"
    ]
  },
  "verification": {
    "en": "qualifying treasury pension or covered CPS/TAPS retirement, excluded pension categories and applicable subscription",
    "ta": "தகுதியான கருவூல ஓய்வூதியம் அல்லது CPS/TAPS ஓய்வு, விலக்குகள், சந்தா",
    "hi": "पात्र कोषागार पेंशन या CPS/TAPS सेवानिवृत्ति, अपवर्जन, सदस्यता"
  },
  "verifiedOn": "2026-12-28",
  "profileChecks": {
    "tnStatePensioner": "yes"
  }
},
{
  "id": "employees-state-insurance",
  "state": "central",
  "category": "health",
  "criteria": {
    "occupation": [
      "private-employee",
      "worker"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://www.esic.gov.in/",
  "statusSourceUrl": "https://esic.gov.in/attachments/publicationfile/6f07d59519cd08df9f2dfd9f5da8ac03.pdf#page=3",
  "documentsSourceUrl": "https://esic.gov.in/attachments/publicationfile/6f07d59519cd08df9f2dfd9f5da8ac03.pdf#page=3",
  "aliases": [
    "esi insurance",
    "esic",
    "employee state insurance"
  ],
  "name": {
    "en": "Employees’ State Insurance (ESI) – insured worker route",
    "ta": "தொழிலாளர் அரசு காப்பீடு (ESI) – பதிவுசெய்த ஊழியர்",
    "hi": "कर्मचारी राज्य बीमा (ESI) – बीमित कर्मचारी"
  },
  "description": {
    "en": "Medical and qualifying sickness, maternity and employment-injury benefits for employees insured through covered employers. Standard wage ceiling ₹21,000/month (₹25,000 for persons with disabilities); contribution-period and establishment rules apply. This route checks existing insured status.",
    "ta": "காப்பீட்டில் உள்ள ஊழியர்களுக்கு மருத்துவம், தகுதியான நோய், மகப்பேறு, பணிக்காயம் உதவி. பொதுவான ஊதிய வரம்பு மாதம் ₹21,000 (மாற்றுத்திறனாளிக்கு ₹25,000); பங்களிப்பு காலம், நிறுவன விதிகள் பொருந்தும். இந்தப் பிரிவு ஏற்கெனவே பதிவு செய்யப்பட்டோருக்கு.",
    "hi": "कवर्ड नियोक्ता से बीमित कर्मचारियों के लिए चिकित्सा और पात्र बीमारी, मातृत्व व कार्यस्थल चोट लाभ। सामान्य वेतन सीमा ₹21,000/माह (दिव्यांग के लिए ₹25,000); योगदान-अवधि और संस्था नियम लागू। यह मौजूदा बीमित कर्मचारी मार्ग है।"
  },
  "apply": {
    "en": [
      "Ask HR or the employer to confirm ESIC registration and insurance number; check the assigned dispensary and benefit-specific conditions with ESIC. Do not enter insurance numbers here."
    ],
    "ta": [
      "HR அல்லது முதலாளியிடம் ESIC பதிவை உறுதிசெய்து ஒதுக்கப்பட்ட மருத்துவ நிலையம் மற்றும் குறிப்பிட்ட பயன் விதிகளை ESIC-ல் பாருங்கள். இங்கு காப்பீட்டு எண்ணை உள்ளிட வேண்டாம்."
    ],
    "hi": [
      "HR या नियोक्ता से ESIC पंजीकरण और बीमा संख्या की पुष्टि करें; आवंटित औषधालय और लाभ की अलग शर्तें ESIC में जाँचें। यहाँ बीमा संख्या न दें।"
    ]
  },
  "documents": {
    "en": [
      "Employer-provided ESI insurance number or e-Pehchan card for the official service",
      "Benefit-specific medical or employer records as requested by ESIC"
    ],
    "ta": [
      "அதிகாரப்பூர்வ சேவைக்கு முதலாளி வழங்கும் ESI எண் அல்லது e-Pehchan அட்டை",
      "ESIC கேட்கும் பயன் சார்ந்த மருத்துவ அல்லது பணிப்பதிவுகள்"
    ],
    "hi": [
      "सरकारी सेवा के लिए नियोक्ता प्रदत्त ESI नंबर या e-Pehchan कार्ड",
      "ESIC द्वारा माँगे गए लाभ-विशिष्ट चिकित्सा/नियोक्ता रिकॉर्ड"
    ]
  },
  "verification": {
    "en": "actual ESIC insurer records, contribution period, employer coverage and benefit-specific rules",
    "ta": "ESIC பதிவுகள், பங்களிப்பு காலம், நிறுவன காப்பீடு, பயன் சார்ந்த விதிகள்",
    "hi": "ESIC रिकॉर्ड, योगदान अवधि, नियोक्ता कवरेज और लाभ शर्तें"
  },
  "verifiedOn": "2026-12-28",
  "profileChecks": {
    "esiInsured": "yes"
  }
},
{
  "id": "nps-traders-maandhan",
  "state": "central",
  "category": "finance",
  "criteria": {
    "minAge": 18,
    "maxAge": 40,
    "occupation": [
      "business",
      "self_employed",
      "entrepreneur"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://maandhan.in/",
  "statusSourceUrl": "https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=156",
  "documentsSourceUrl": "https://www.labour.gov.in/static/uploads/2026/06/4b7ec0e8206aa4860576d6f75b432e97.pdf#page=156",
  "aliases": [
    "nps traders",
    "trader pension",
    "karam yogi trader"
  ],
  "name": {
    "en": "National Pension Scheme for Traders and Self-Employed",
    "ta": "வணிகர்கள் மற்றும் சுயதொழிலாளர்களுக்கான தேசிய ஓய்வூதியத் திட்டம்",
    "hi": "व्यापारियों और स्वरोजगार वालों की राष्ट्रीय पेंशन योजना"
  },
  "description": {
    "en": "Voluntary contributory pension of ₹3,000 monthly after age 60 for qualifying traders, shopkeepers and self-employed persons entering at age 18–40, turnover up to ₹1.5 crore; no EPFO/ESIC/NPS/PM-SYM membership or income tax payer.",
    "ta": "தகுதியான வணிகர், கடைக்காரர், சுயதொழிலாளருக்கு 60 வயதுக்குப் பின் மாதம் ₹3,000 பங்களிப்பு ஓய்வூதியம்; சேரும் வயது 18–40, ஆண்டு விற்றுமுதல் ₹1.5 கோடி வரை; EPFO/ESIC/NPS/PM-SYM உறுப்பினர் அல்லது வருமானவரி செலுத்துபவர் அல்ல.",
    "hi": "पात्र व्यापारी, दुकानदार और स्वरोजगार वाले के लिए 60 वर्ष के बाद ₹3,000 मासिक अंशदायी पेंशन; प्रवेश आयु 18–40, कारोबार ₹1.5 करोड़ तक; EPFO/ESIC/NPS/PM-SYM सदस्य या आयकरदाता नहीं।"
  },
  "apply": {
    "en": [
      "Visit the official Maandhan portal or CSC; confirm the trader route, exclusions and age-based contribution before enrolling."
    ],
    "ta": [
      "அரசு மான்தன் தளம் அல்லது CSC மையத்தில் வணிகர் பிரிவு, விலக்குகள், வயதுக்கேற்ற பங்களிப்பை உறுதிசெய்து பதிவு செய்யுங்கள்."
    ],
    "hi": [
      "आधिकारिक मानधन या CSC पर व्यापारी मार्ग, अपवर्जन और आयु-आधारित योगदान जाँचकर नामांकन करें।"
    ]
  },
  "documents": {
    "en": [
      "Identity and savings/Jan-Dhan account proof for official enrolment; confirm the trader-specific turnover declaration with CSC."
    ],
    "ta": [
      "அரசு பதிவுக்கு அடையாளச் சான்று, சேமிப்பு/ஜன் தன் கணக்குச் சான்று; விற்றுமுதல் உறுதிமொழியை CSC-ல் கேளுங்கள்."
    ],
    "hi": [
      "सरकारी नामांकन के लिए पहचान और बचत/जनधन खाता प्रमाण; कारोबार घोषणा CSC से पुष्टि करें।"
    ]
  },
  "verification": {
    "en": "qualifying trader work, annual turnover, exclusions including PM-SYM and income tax, official enrollment and contribution",
    "ta": "தகுதியான வணிகம், ஆண்டு விற்றுமுதல், PM-SYM மற்றும் வருமானவரி விலக்குகள், அரசு பதிவு, பங்களிப்பு",
    "hi": "पात्र कारोबार, वार्षिक कारोबार सीमा, PM-SYM व आयकर अपवर्जन और नामांकन"
  },
  "verifiedOn": "2026-12-28",
  "profileChecks": {
    "traderEligible": "yes"
  }
},
{
  "id": "tn-handloom-savings-security",
  "state": "tamil_nadu",
  "category": "finance",
  "criteria": {},
  "browseOnly": false,
  "officialUrl": "https://www.tnesevai.tn.gov.in/",
  "statusSourceUrl": "https://tnhandlooms.tn.gov.in/english/schemeshandloom",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
  "documentEvidence": "published",
  "documentsChecked": "2026-12-29",
  "documentsSourceSection": "e-Sevai service list row 33; page last updated 10 Apr 2023",
  "aliases": [
    "handloom weaver savings"
  ],
  "name": {
    "en": "TN Co-operative Handloom Weavers Savings and Security",
    "ta": "தமிழ்நாடு கூட்டுறவு கைத்தறி நெசவாளர் சேமிப்பு பாதுகாப்பு",
    "hi": "तमिलनाडु सहकारी हथकरघा बुनकर बचत एवं सुरक्षा"
  },
  "description": {
    "en": "For enrolled handloom cooperative members: 8 paise per rupee of wages from the weaver and matching state contribution, 6.5% interest as listed. The department records the subscription term reduced to 20 years in 2023; confirm current rates.",
    "ta": "கூட்டுறவு கைத்தறி உறுப்பினரின் ஊதிய ரூபாய்க்கு 8 பைசா பங்கு மற்றும் அதே அளவு அரசு பங்கு, பட்டியலில் 6.5% வட்டி. 2023 இல் சந்தா காலம் 20 ஆண்டாக குறைக்கப்பட்டது; நடப்பு விகிதம் உறுதி செய்யவும்.",
    "hi": "सहकारी हथकरघा सदस्य के हर रुपये के वेतन पर 8 पैसे योगदान और राज्य का समान योगदान, सूची में 6.5% ब्याज। 2023 में अवधि 20 वर्ष की गई; वर्तमान दर जाँचें."
  },
  "apply": {
    "en": [
      "Ask the handloom cooperative or district Handlooms office to confirm membership and the correct service.",
      "Use the official e-Sevai operator service (listed row 33); carry the published documents, confirm current intake and charges."
    ],
    "ta": [
      "கூட்டுறவு அல்லது மாவட்ட கைத்தறி அலுவலகத்தில் உறுப்பினர் தகுதியையும் சரியான சேவையையும் உறுதி செய்யவும்.",
      "அரசு e-Sevai சேவை மூலம் விண்ணப்பிக்கவும்; பட்டியலிட்ட ஆவணங்களைக் கொண்டு சென்று நடப்பு காலம் மற்றும் கட்டணத்தை உறுதி செய்யவும்।"
    ],
    "hi": [
      "सहकारी या जिला हथकरघा कार्यालय से सदस्यता और सही सेवा की पुष्टि करें।",
      "आधिकारिक e-Sevai ऑपरेटर सेवा से आवेदन करें; सूचीबद्ध दस्तावेज़ ले जाएँ और वर्तमान अवधि व शुल्क जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Aadhaar card (official service only)",
      "Applicant photograph",
      "Bank passbook first page",
      "Society membership ID",
      "Ration card",
      "Voter ID",
      "Other supporting document if requested by the operator"
    ],
    "ta": [
      "ஆதார் அட்டை (அரசு சேவையில் மட்டும்)",
      "விண்ணப்பதாரர் புகைப்படம்",
      "வங்கிப் புத்தக முதல் பக்கம்",
      "கூட்டுறவுச் சங்க உறுப்பினர் அட்டை",
      "குடும்ப அட்டை",
      "வாக்காளர் அட்டை",
      "அலுவலர் கோரும் பிற ஆதார ஆவணம்"
    ],
    "hi": [
      "आधार कार्ड (केवल सरकारी सेवा)",
      "आवेदक फोटो",
      "बैंक पासबुक का पहला पृष्ठ",
      "सहकारी समिति सदस्य पहचान पत्र",
      "राशन कार्ड",
      "मतदाता पहचान पत्र",
      "ऑपरेटर द्वारा मांगा अन्य दस्तावेज़"
    ]
  },
  "verification": {
    "en": "Cooperative enrollment and applicable contribution/claim terms",
    "ta": "கூட்டுறவு பதிவு, பங்களிப்பு/கோரிக்கை விதிகள்",
    "hi": "सहकारी सदस्यता और योगदान/दावा शर्तें"
  },
  "verifiedOn": "2026-12-29",
  "profileChecks": {
    "handloomCoopMember": "yes"
  }
},
{
  "id": "tn-handloom-old-age-pension",
  "state": "tamil_nadu",
  "category": "social",
  "criteria": {
    "minAge": 60
  },
  "browseOnly": false,
  "officialUrl": "https://www.tnesevai.tn.gov.in/",
  "statusSourceUrl": "https://tnhandlooms.tn.gov.in/english/schemeshandloom",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
  "documentEvidence": "published",
  "documentsChecked": "2026-12-29",
  "documentsSourceSection": "e-Sevai service list row 34; page last updated 10 Apr 2023",
  "aliases": [
    "handloom weaver pension"
  ],
  "name": {
    "en": "TN Co-operative Handloom Weavers Old-Age Pension",
    "ta": "தமிழ்நாடு கூட்டுறவு கைத்தறி நெசவாளர் முதியோர் ஓய்வூதியம்",
    "hi": "तमिलनाडु सहकारी हथकरघा बुनकर वृद्धावस्था पेंशन"
  },
  "description": {
    "en": "At age 60, enrolled Savings and Security Scheme members may receive old-age pension. The department reports an increase to ₹1,200 monthly from 1 August 2023; confirm current rate and claim conditions.",
    "ta": "சேமிப்பு பாதுகாப்புத் திட்டத்தில் பதிவு பெற்ற உறுப்பினர்கள் 60 வயதில் முதியோர் ஓய்வூதியம் பெறலாம். 1 ஆகஸ்ட் 2023 முதல் மாதம் ₹1,200 என துறை குறிப்பிடுகிறது; நடப்பு விதி உறுதி செய்யவும்.",
    "hi": "बचत एवं सुरक्षा योजना में पंजीकृत सदस्य 60 वर्ष पर वृद्धावस्था पेंशन पा सकते हैं। विभाग ने 1 अगस्त 2023 से ₹1,200 मासिक बताया है; वर्तमान दर और दावा शर्तें जाँचें."
  },
  "apply": {
    "en": [
      "Ask the handloom cooperative or district Handlooms office to confirm membership and the correct service.",
      "Use the official e-Sevai operator service (listed row 34); carry the published documents, confirm current intake and charges."
    ],
    "ta": [
      "கூட்டுறவு அல்லது மாவட்ட கைத்தறி அலுவலகத்தில் உறுப்பினர் தகுதியையும் சரியான சேவையையும் உறுதி செய்யவும்.",
      "அரசு e-Sevai சேவை மூலம் விண்ணப்பிக்கவும்; பட்டியலிட்ட ஆவணங்களைக் கொண்டு சென்று நடப்பு காலம் மற்றும் கட்டணத்தை உறுதி செய்யவும்।"
    ],
    "hi": [
      "सहकारी या जिला हथकरघा कार्यालय से सदस्यता और सही सेवा की पुष्टि करें।",
      "आधिकारिक e-Sevai ऑपरेटर सेवा से आवेदन करें; सूचीबद्ध दस्तावेज़ ले जाएँ और वर्तमान अवधि व शुल्क जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Aadhaar card (official service only)",
      "Applicant photograph",
      "Bank passbook first page",
      "Member passbook and any additional documents specified by the operator",
      "Society membership ID",
      "Old-age pension scheme member admission order copy",
      "Ration card",
      "Voter ID"
    ],
    "ta": [
      "ஆதார் அட்டை (அரசு சேவையில் மட்டும்)",
      "விண்ணப்பதாரர் புகைப்படம்",
      "வங்கிப் புத்தக முதல் பக்கம்",
      "உறுப்பினர் கணக்குப் புத்தகம் மற்றும் அலுவலர் குறிப்பிடும் பிற ஆவணங்கள்",
      "கூட்டுறவுச் சங்க உறுப்பினர் அட்டை",
      "முதியோர் ஓய்வூதியத் திட்ட உறுப்பினர் சேர்க்கை ஆணை நகல்",
      "குடும்ப அட்டை",
      "வாக்காளர் அட்டை"
    ],
    "hi": [
      "आधार कार्ड (केवल सरकारी सेवा)",
      "आवेदक फोटो",
      "बैंक पासबुक का पहला पृष्ठ",
      "सदस्य पासबुक तथा ऑपरेटर द्वारा बताए अन्य दस्तावेज़",
      "सहकारी समिति सदस्य पहचान पत्र",
      "वृद्धावस्था पेंशन सदस्य प्रवेश आदेश प्रति",
      "राशन कार्ड",
      "मतदाता पहचान पत्र"
    ]
  },
  "verification": {
    "en": "Savings and Security Scheme enrollment, age, member admission and current entitlement",
    "ta": "சேமிப்பு பாதுகாப்புத் திட்ட உறுப்பினர் பதிவு, வயது, சேர்க்கை ஆணை மற்றும் நடப்பு தகுதி",
    "hi": "बचत सुरक्षा योजना सदस्यता, आयु, प्रवेश आदेश और मौजूदा पात्रता"
  },
  "verifiedOn": "2026-12-29",
  "profileChecks": {
    "handloomSavingsMember": "yes"
  }
},
{
  "id": "tn-handloom-family-pension",
  "state": "tamil_nadu",
  "category": "social",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://www.tnesevai.tn.gov.in/",
  "statusSourceUrl": "https://tnhandlooms.tn.gov.in/english/schemeshandloom",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
  "documentEvidence": "published",
  "documentsChecked": "2026-12-29",
  "documentsSourceSection": "e-Sevai service list row 35; page last updated 10 Apr 2023",
  "aliases": [
    "handloom family pension"
  ],
  "name": {
    "en": "TN Co-operative Handloom Weavers Family Pension",
    "ta": "தமிழ்நாடு கூட்டுறவு கைத்தறி நெசவாளர் குடும்ப ஓய்வூதியம்",
    "hi": "तमिलनाडु सहकारी हथकरघा बुनकर परिवार पेंशन"
  },
  "description": {
    "en": "Nominee of a qualifying enrolled weaver who died before age 60. Pension period is ten years or until the weaver would have reached 60, whichever is more beneficial; the department lists ₹1,200 monthly from August 2023. Confirm current terms.",
    "ta": "60 வயதுக்கு முன் இறந்த தகுதியான பதிவு பெற்ற நெசவாளரின் நியமனதாரருக்கு, பத்து ஆண்டுகள் அல்லது நெசவாளர் 60 வயதை எய்தியிருக்கும் காலம் இவற்றில் அதிகப் பயன் தரும் காலம்; 2023 ஆகஸ்ட் முதல் ₹1,200 மாத ஓய்வூதியம் என துறை கூறுகிறது. நடப்பு விதிகளை உறுதி செய்யவும்.",
    "hi": "60 वर्ष से पहले दिवंगत पात्र पंजीकृत बुनकर के नामित व्यक्ति को दस वर्ष या बुनकर के 60 वर्ष का होने तक, जो अधिक लाभकारी हो; विभाग में अगस्त 2023 से ₹1,200 मासिक सूचीबद्ध। वर्तमान शर्तें जाँचें."
  },
  "apply": {
    "en": [
      "Ask the handloom cooperative or district Handlooms office to confirm membership and the correct service.",
      "Use the official e-Sevai operator service (listed row 35); carry the published documents, confirm current intake and charges."
    ],
    "ta": [
      "கூட்டுறவு அல்லது மாவட்ட கைத்தறி அலுவலகத்தில் உறுப்பினர் தகுதியையும் சரியான சேவையையும் உறுதி செய்யவும்.",
      "அரசு e-Sevai சேவை மூலம் விண்ணப்பிக்கவும்; பட்டியலிட்ட ஆவணங்களைக் கொண்டு சென்று நடப்பு காலம் மற்றும் கட்டணத்தை உறுதி செய்யவும்।"
    ],
    "hi": [
      "सहकारी या जिला हथकरघा कार्यालय से सदस्यता और सही सेवा की पुष्टि करें।",
      "आधिकारिक e-Sevai ऑपरेटर सेवा से आवेदन करें; सूचीबद्ध दस्तावेज़ ले जाएँ और वर्तमान अवधि व शुल्क जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Aadhaar card (official service only)",
      "Applicant photograph",
      "Bank passbook first page",
      "Death certificate of weaver",
      "Legal heir certificate",
      "Member passbook and any additional documents specified by the operator",
      "Society membership ID",
      "Ration card",
      "Voter ID",
      "Family pension scheme member admission order copy",
      "Nominee death certificate if applicable; confirm why required"
    ],
    "ta": [
      "ஆதார் அட்டை (அரசு சேவையில் மட்டும்)",
      "விண்ணப்பதாரர் புகைப்படம்",
      "வங்கிப் புத்தக முதல் பக்கம்",
      "நெசவாளரின் இறப்புச் சான்று",
      "வாரிசுச் சான்று",
      "உறுப்பினர் கணக்குப் புத்தகம் மற்றும் அலுவலர் குறிப்பிடும் பிற ஆவணங்கள்",
      "கூட்டுறவுச் சங்க உறுப்பினர் அட்டை",
      "குடும்ப அட்டை",
      "வாக்காளர் அட்டை",
      "குடும்ப ஓய்வூதியத் திட்ட சேர்க்கை ஆணை நகல்",
      "நியமனதாரர் இறப்புச் சான்று பொருந்தினால்; தேவையை உறுதி செய்யவும்"
    ],
    "hi": [
      "आधार कार्ड (केवल सरकारी सेवा)",
      "आवेदक फोटो",
      "बैंक पासबुक का पहला पृष्ठ",
      "बुनकर का मृत्यु प्रमाणपत्र",
      "कानूनी उत्तराधिकारी प्रमाणपत्र",
      "सदस्य पासबुक तथा ऑपरेटर द्वारा बताए अन्य दस्तावेज़",
      "सहकारी समिति सदस्य पहचान पत्र",
      "राशन कार्ड",
      "मतदाता पहचान पत्र",
      "परिवार पेंशन सदस्य प्रवेश आदेश प्रति",
      "नामित व्यक्ति का मृत्यु प्रमाण यदि लागू; आवश्यकता की पुष्टि करें"
    ]
  },
  "verification": {
    "en": "Nomination, enrollment, deceased weaver age/event and current entitlement",
    "ta": "நியமனம், பதிவு, இறந்த நெசவாளரின் வயது/நிகழ்வு மற்றும் நடப்பு தகுதி",
    "hi": "नामांकन, सदस्यता, दिवंगत बुनकर की आयु/घटना और मौजूदा पात्रता"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-mgr-handloom-scholarship",
  "state": "tamil_nadu",
  "category": "education",
  "criteria": {
    "occupation": [
      "student"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://www.tnesevai.tn.gov.in/",
  "statusSourceUrl": "https://tnhandlooms.tn.gov.in/english/schemeshandloom",
  "documentsSourceUrl": "https://www.tnesevai.tn.gov.in/citizen/Pages/ServiceList.aspx",
  "documentEvidence": "published",
  "documentsChecked": "2026-12-29",
  "documentsSourceSection": "e-Sevai service list row 32; page last updated 10 Apr 2023",
  "aliases": [
    "mgr handloom scholarship"
  ],
  "name": {
    "en": "Dr MGR Handloom Weavers Welfare Trust Scholarship",
    "ta": "டாக்டர் எம்.ஜி.ஆர் கைத்தறி நெசவாளர் நல அறக்கட்டளை உதவித்தொகை",
    "hi": "डॉ. एमजीआर हथकरघा बुनकर कल्याण ट्रस्ट छात्रवृत्ति"
  },
  "description": {
    "en": "The department describes support for wards of weavers pursuing higher studies, including merit selection in Classes 10 and 12. Listed annual assistance ranges from ₹1,000 to ₹7,500 by discipline and marks; verify the current selection and window.",
    "ta": "நெசவாளர்களின் குழந்தைகள் உயர்கல்வி படிக்க, 10 மற்றும் 12ஆம் வகுப்பு தரவரிசை உள்ளிட்ட தேர்வின் அடிப்படையில் உதவி. படிப்பு மற்றும் மதிப்பெண்ணின் அடிப்படையில் ஆண்டுக்கு ₹1,000 முதல் ₹7,500 வரை என துறை குறிப்பிடுகிறது; நடப்பு தேர்வு, காலத்தை உறுதி செய்யவும்.",
    "hi": "बुनकरों के उच्च शिक्षा वाले बच्चों को दसवीं/बारहवीं की मेरिट सहित चयन पर सहायता। पाठ्यक्रम और अंकों के अनुसार वार्षिक ₹1,000–₹7,500 सूचीबद्ध; वर्तमान चयन और अवधि जाँचें."
  },
  "apply": {
    "en": [
      "Ask the handloom cooperative or district Handlooms office to confirm membership and the correct service.",
      "Use the official e-Sevai operator service (listed row 32); carry the published documents, confirm current intake and charges."
    ],
    "ta": [
      "கூட்டுறவு அல்லது மாவட்ட கைத்தறி அலுவலகத்தில் உறுப்பினர் தகுதியையும் சரியான சேவையையும் உறுதி செய்யவும்.",
      "அரசு e-Sevai சேவை மூலம் விண்ணப்பிக்கவும்; பட்டியலிட்ட ஆவணங்களைக் கொண்டு சென்று நடப்பு காலம் மற்றும் கட்டணத்தை உறுதி செய்யவும்।"
    ],
    "hi": [
      "सहकारी या जिला हथकरघा कार्यालय से सदस्यता और सही सेवा की पुष्टि करें।",
      "आधिकारिक e-Sevai ऑपरेटर सेवा से आवेदन करें; सूचीबद्ध दस्तावेज़ ले जाएँ और वर्तमान अवधि व शुल्क जाँचें।"
    ]
  },
  "documents": {
    "en": [
      "Aadhaar card (official service only)",
      "Applicant photograph",
      "Bank passbook first page",
      "Bonafide certificate",
      "Marksheet",
      "Member ID and other specified documents"
    ],
    "ta": [
      "ஆதார் அட்டை (அரசு சேவையில் மட்டும்)",
      "விண்ணப்பதாரர் புகைப்படம்",
      "வங்கிப் புத்தக முதல் பக்கம்",
      "படிப்புச் சான்று",
      "மதிப்பெண் பட்டியல்",
      "உறுப்பினர் அட்டை மற்றும் குறிப்பிட்ட பிற ஆவணங்கள்"
    ],
    "hi": [
      "आधार कार्ड (केवल सरकारी सेवा)",
      "आवेदक फोटो",
      "बैंक पासबुक का पहला पृष्ठ",
      "बोनाफाइड प्रमाणपत्र",
      "अंकतालिका",
      "सदस्य ID और निर्दिष्ट अन्य दस्तावेज़"
    ]
  },
  "verification": {
    "en": "Weaver parent membership, marks/discipline and current scholarship selection",
    "ta": "பெற்றோர் நெசவாளர் உறுப்பினர் பதிவு, மதிப்பெண்/படிப்பு மற்றும் நடப்பு தேர்வு",
    "hi": "बुनकर अभिभावक सदस्यता, अंक/विषय और वर्तमान चयन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "pm-vishwakarma",
  "state": "central",
  "category": "business",
  "criteria": {
    "minAge": 18
  },
  "browseOnly": false,
  "officialUrl": "https://pmvishwakarma.gov.in/",
  "statusSourceUrl": "https://www.pib.gov.in/PressNoteDetails.aspx?ModuleId=3&NoteId=159998&id=159998&lang=1&reg=1",
  "documentsSourceUrl": "https://ncs.gov.in/pmVishwakarmaScheme",
  "documentEvidence": "published",
  "documentsChecked": "2026-12-29",
  "documentsSourceSection": "Documents to keep ready (National Career Service)",
  "aliases": [
    "vishwakarma",
    "artisan toolkit"
  ],
  "name": {
    "en": "PM Vishwakarma Artisan Support",
    "ta": "PM விஸ்வகர்மா கைவினைஞர் உதவி",
    "hi": "पीएम विश्वकर्मा कारीगर सहायता"
  },
  "description": {
    "en": "Training, eligible toolkit e-voucher up to ₹15,000, ₹500/day training stipend and concessional loans in ₹1 lakh and ₹2 lakh tranches for eligible traditional artisans. Official program runs FY2023–24 to 2027–28; the 30 lakh registration target was achieved by Sep 2026. Check fresh intake with CSC; matching criteria is not a registration guarantee.",
    "ta": "தகுதியான பாரம்பரிய கைவினைஞர்களுக்கு பயிற்சி, ₹15,000 வரை கருவி மின்னணு வவுச்சர், பயிற்சி நாளுக்கு ₹500, ₹1 லட்சம் மற்றும் ₹2 லட்சம் கடன் தவணைகள். 2023–24 முதல் 2027–28 வரை திட்டம்; செப்டம்பர் 2026க்குள் 30 லட்சம் பதிவு இலக்கு எட்டியது. புதிய பதிவு CSC-ல் உறுதி; தகுதி பொருந்துவது பதிவுக்கு உத்தரவாதமல்ல.",
    "hi": "पात्र पारंपरिक कारीगरों के लिए प्रशिक्षण, ₹15,000 तक टूलकिट ई-वाउचर, प्रशिक्षण पर ₹500 प्रतिदिन और ₹1 लाख व ₹2 लाख ऋण किस्तें। योजना FY2023–24 से 2027–28 तक; सितंबर 2026 तक 30 लाख पंजीकरण का लक्ष्य पूरा हुआ। CSC से नया पंजीकरण जाँचें; मानदंड का मेल पंजीकरण की गारंटी नहीं।"
  },
  "documents": {
    "en": [
      "Aadhaar card or number — official CSC only",
      "Active mobile number",
      "Bank account details and IFSC or passbook",
      "Ration card; if unavailable, family Aadhaar details as required by official guidance",
      "Additional loan-stage KYC only if the portal or lender requests it; do not upload documents to JanMitra"
    ],
    "ta": [
      "ஆதார் அட்டை/எண் — அரசு CSC-ல் மட்டும்",
      "செயலில் உள்ள கைபேசி எண்",
      "வங்கிக் கணக்கு விவரம் மற்றும் IFSC அல்லது கணக்குப் புத்தகம்",
      "குடும்ப அட்டை; இல்லையெனில் அரசின் வழிகாட்டிப்படி குடும்ப உறுப்பினர்களின் ஆதார் விவரம்",
      "கடன் கட்டத்தில் தளம் அல்லது வங்கி கேட்டால் கூடுதல் KYC; JanMitra-வில் பதிவேற்ற வேண்டாம்"
    ],
    "hi": [
      "आधार कार्ड/नंबर — केवल सरकारी CSC",
      "सक्रिय मोबाइल नंबर",
      "बैंक खाता विवरण और IFSC या पासबुक",
      "राशन कार्ड; न होने पर सरकारी निर्देश के अनुसार परिवार के आधार विवरण",
      "ऋण चरण में पोर्टल या बैंक मांगे तभी अतिरिक्त KYC; JanMitra पर अपलोड न करें"
    ]
  },
  "apply": {
    "en": [
      "Ask the official CSC whether fresh applications are being accepted or an existing application is pending. If accepted, complete Aadhaar-based biometric authentication there.",
      "Enter trade, family, bank and other required details on the government portal.",
      "Local body, district committee and screening committee verify; approved artisans receive ID, then training and benefit applications."
    ],
    "ta": [
      "புதிய விண்ணப்பம் ஏற்கப்படுகிறதா அல்லது ஏற்கெனவே உள்ள மனு நிலுவையில் உள்ளதா என அரசு CSC-ல் கேளுங்கள். ஏற்றால் அங்கே ஆதார் உயிரளவியல் சரிபார்ப்பு செய்யவும்.",
      "அரசு தளத்தில் தொழில், குடும்பம், வங்கி, தேவையான விவரங்களை அளிக்கவும்.",
      "உள்ளாட்சி, மாவட்டக் குழு, இறுதித் தேர்வுக் குழு சரிபார்க்கும்; ஒப்புதல் பெற்றால் அடையாள அட்டை, பிறகு பயிற்சி மற்றும் பயன் விண்ணப்பம்."
    ],
    "hi": [
      "सरकारी CSC से पूछें कि नए आवेदन स्वीकार हैं या पुराना आवेदन लंबित है। स्वीकार होने पर वहीं आधार बायोमेट्रिक सत्यापन करें।",
      "सरकारी पोर्टल में व्यापार, परिवार, बैंक व आवश्यक विवरण दें।",
      "स्थानीय निकाय, जिला समिति व स्क्रीनिंग समिति सत्यापित करती है; स्वीकृति पर ID, फिर प्रशिक्षण व लाभ के आवेदन।"
    ]
  },
  "verification": {
    "en": "Current approved trade, family enrollment/government service exclusion, prior credit restrictions and CSC official checks",
    "ta": "தகுதியான தற்போதைய தொழில், குடும்பப் பதிவு/அரசுப் பணி விலக்கு, முந்தைய கடன் விதி மற்றும் CSC சரிபார்ப்பு",
    "hi": "वर्तमान पात्र व्यापार, परिवार पंजीकरण/सरकारी सेवा अपवर्जन, पूर्व ऋण प्रतिबंध और CSC सत्यापन"
  },
  "verifiedOn": "2026-12-30",
  "profileChecks": {
    "pmvTrade": "yes",
    "pmvFamilyClear": "yes",
    "pmvLoanClear": "yes"
  }
},
{
  "id": "pm-employment-generation",
  "state": "central",
  "category": "business",
  "criteria": {
    "minAge": 18
  },
  "browseOnly": false,
  "officialUrl": "https://pmegp.msme.gov.in/",
  "statusSourceUrl": "https://ncs.gov.in/pmEmploymentGeneration",
  "documentsSourceUrl": "https://ncs.gov.in/pmEmploymentGeneration",
  "documentEvidence": "published",
  "documentsChecked": "2026-12-29",
  "documentsSourceSection": "Documents to keep ready (National Career Service)",
  "aliases": [
    "pmegp",
    "prime minister employment generation"
  ],
  "name": {
    "en": "Prime Minister’s Employment Generation Programme (PMEGP)",
    "ta": "பிரதமரின் வேலைவாய்ப்பு உருவாக்கும் திட்டம் (PMEGP)",
    "hi": "प्रधानमंत्री रोजगार सृजन कार्यक्रम (PMEGP)"
  },
  "description": {
    "en": "Bank-linked subsidy for qualifying new non-farm microenterprises, not upfront free cash. No income ceiling. Above ₹10 lakh manufacturing or ₹5 lakh service/business, at least Class VIII is required. Verify activity, bank and current allocation.",
    "ta": "தகுதியான புதிய விவசாயமல்லாத சிறுதொழிலுக்கு வங்கி சார்ந்த மானியம்; முன்கூட்டிய இலவசப் பணம் அல்ல. வருமான வரம்பில்லை. உற்பத்தி ₹10 லட்சத்துக்கு மேல் அல்லது சேவை/வணிகம் ₹5 லட்சத்துக்கு மேல் குறைந்தபட்சம் 8ஆம் வகுப்பு தேவை. தொழில், வங்கி, நடப்பு ஒதுக்கீட்டை உறுதி செய்யவும்.",
    "hi": "पात्र नए गैर-कृषि सूक्ष्म उद्यम को बैंक-सम्बद्ध सब्सिडी, अग्रिम मुफ्त नकद नहीं। आय सीमा नहीं। विनिर्माण ₹10 लाख या सेवा/व्यापार ₹5 लाख से ऊपर कम से कम आठवीं पास। गतिविधि, बैंक और आवंटन जाँचें।"
  },
  "documents": {
    "en": [
      "Passport-size photo, Aadhaar and PAN",
      "Mobile, email and address proof",
      "Detailed Project Report and proposed financing-bank details",
      "Shed or rental/lease documents and machinery quotations/licences where applicable",
      "Class VIII education proof when project exceeds the prescribed threshold",
      "Applicable special-category or rural-area proof only if claiming that benefit",
      "EDP certificate, if already completed; Udyam registration before physical verification and subsidy adjustment"
    ],
    "ta": [
      "பாஸ்போர்ட் புகைப்படம், ஆதார், PAN",
      "கைபேசி, மின்னஞ்சல், முகவரிச் சான்று",
      "விரிவான திட்ட அறிக்கை மற்றும் திட்ட வங்கி விவரம்",
      "பொருந்தும் பணிமனை/வாடகை ஆவணங்கள், இயந்திர விலைப்புள்ளி/உரிமம்",
      "திட்ட மதிப்பு வரம்பை மீறினால் 8ஆம் வகுப்புச் சான்று",
      "சிறப்புப் பிரிவு அல்லது ஊரக மானியம் கோரும்போது பொருந்தும் சான்று",
      "EDP முடிந்திருந்தால் சான்று; நேரடி சரிபார்ப்பு மற்றும் மானிய சரிசெய்தலுக்கு முன் Udyam பதிவு"
    ],
    "hi": [
      "पासपोर्ट फोटो, आधार और PAN",
      "मोबाइल, ईमेल और पता प्रमाण",
      "विस्तृत परियोजना रिपोर्ट व प्रस्तावित बैंक विवरण",
      "लागू शेड/किराया दस्तावेज़ व मशीनरी कोटेशन/लाइसेंस",
      "निर्धारित परियोजना सीमा से अधिक पर आठवीं का प्रमाण",
      "विशेष श्रेणी या ग्रामीण लाभ लेने पर लागू प्रमाण",
      "EDP पूरा हो तो प्रमाणपत्र; भौतिक सत्यापन व सब्सिडी समायोजन से पहले Udyam पंजीकरण"
    ]
  },
  "apply": {
    "en": [
      "Register on the PMEGP 2.0 portal, select the new application route and validate Aadhaar.",
      "Fill unit, activity, project cost, bank choices and submit the project report and required documents.",
      "Agency and lender independently review; complete EDP and contribution where required. Subsidy follows scheme rules, not guaranteed cash."
    ],
    "ta": [
      "PMEGP 2.0 தளத்தில் புதிய விண்ணப்பத்தைத் தேர்ந்து ஆதார் உறுதி செய்யவும்.",
      "தொழில், திட்ட மதிப்பு, வங்கி மற்றும் திட்ட அறிக்கையை சமர்ப்பிக்கவும்.",
      "நிறுவனமும் வங்கியும் மதிப்பீடு செய்யும்; EDP, சொந்த பங்கு பொருந்தினால் நிறைவேற்றவும். மானியம் திட்ட விதிக்கு உட்பட்டது."
    ],
    "hi": [
      "PMEGP 2.0 पोर्टल में नया आवेदन चुनकर आधार सत्यापित करें।",
      "उद्यम, गतिविधि, लागत, बैंक और परियोजना दस्तावेज जमा करें।",
      "एजेंसी व बैंक अलग समीक्षा करते हैं; आवश्यक EDP और योगदान पूरा करें। सब्सिडी नियमों पर निर्भर है।"
    ]
  },
  "verification": {
    "en": "New viable eligible non-farm unit, capital expenditure, family limit, no earlier subsidy, project/education and bank conditions",
    "ta": "புதிய தகுதியான விவசாயமல்லாத தொழில், மூலதனச் செலவு, குடும்ப வரம்பு, முந்தைய மானியமின்றி, படிப்பு மற்றும் வங்கி விதி",
    "hi": "नया पात्र गैर-कृषि उद्यम, पूंजीगत खर्च, परिवार सीमा, पूर्व सब्सिडी न होना, शिक्षा व बैंक शर्तें"
  },
  "verifiedOn": "2026-12-29",
  "profileChecks": {
    "newEnterprise": "yes",
    "pmegpBasic": "yes"
  }
},
{
  "id": "national-apprenticeship-naps2",
  "state": "central",
  "category": "employment",
  "criteria": {
    "minAge": 14,
    "occupation": [
      "student",
      "unemployed"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://www.apprenticeshipindia.gov.in/",
  "statusSourceUrl": "https://ncs.gov.in/naps2",
  "documentsSourceUrl": "https://ncs.gov.in/naps2",
  "documentEvidence": "published",
  "documentsChecked": "2026-12-29",
  "documentsSourceSection": "Documents to keep ready (National Career Service)",
  "aliases": [
    "naps 2.0",
    "apprenticeship india"
  ],
  "name": {
    "en": "National Apprenticeship Promotion Scheme 2.0 (NAPS)",
    "ta": "தேசிய தொழிற்பயிற்சி ஊக்குவிப்பு திட்டம் NAPS 2.0",
    "hi": "राष्ट्रीय अप्रेंटिसशिप प्रोत्साहन योजना NAPS 2.0"
  },
  "description": {
    "en": "Workplace apprenticeship; minimum age 14 (18 for hazardous trades), qualification and vacancy vary. Government share is 25% of eligible stipend up to ₹1,500/month, not an extra guarantee. Actual employer stipend and selection depend on contract.",
    "ta": "பணியிட தொழிற்பயிற்சி; குறைந்தபட்ச வயது 14 (ஆபத்தான தொழிலுக்கு 18), கல்வித் தகுதி மற்றும் காலியிடம் மாறும். தகுதியான உதவித்தொகையின் 25%, மாதம் ₹1,500 வரை அரசு பங்கு; கூடுதல் தொகைக்கு உத்தரவாதம் இல்லை. ஒப்பந்தம் சார்ந்தது.",
    "hi": "कार्यस्थल अप्रेंटिसशिप; न्यूनतम आयु 14 (खतरनाक ट्रेड 18), योग्यता व रिक्ति अलग। पात्र स्टाइपेंड का 25%, अधिकतम ₹1,500 मासिक सरकारी हिस्सा, अतिरिक्त गारंटी नहीं। वास्तविक चयन और भुगतान अनुबंध पर निर्भर।"
  },
  "documents": {
    "en": [
      "Aadhaar or accepted ID and linked mobile",
      "Aadhaar-seeded DBT bank details and passbook/cancelled cheque",
      "Photo and birth-date proof",
      "Applicable school, ITI, vocational, diploma or degree certificates and marksheets",
      "Category, disability, residence or fitness proof only where vacancy requires"
    ],
    "ta": [
      "ஆதார் அல்லது ஏற்ற அடையாளம், இணைக்கப்பட்ட கைபேசி",
      "DBT ஆதார் இணைந்த வங்கி விவரம், புத்தகம்/ரத்து காசோலை",
      "புகைப்படம், பிறந்த தேதி சான்று",
      "பொருந்தும் பள்ளி, ITI, தொழிற்பயிற்சி, பட்டயம் அல்லது பட்டச் சான்றுகள்/மதிப்பெண்கள்",
      "காலியிட நிபந்தனை இருந்தால் சமூக, மாற்றுத்திறன், இருப்பிடம், உடற்தகுதிச் சான்று"
    ],
    "hi": [
      "आधार या स्वीकार्य ID और लिंक मोबाइल",
      "आधार-सीडेड DBT बैंक विवरण, पासबुक/रद्द चेक",
      "फोटो और जन्मतिथि प्रमाण",
      "लागू स्कूल, ITI, व्यावसायिक, डिप्लोमा या डिग्री प्रमाणपत्र व अंकतालिकाएँ",
      "श्रेणी, दिव्यांगता, निवास या फिटनेस प्रमाण केवल रिक्ति की शर्त होने पर"
    ]
  },
  "apply": {
    "en": [
      "Register as a candidate on Apprenticeship India and upload qualifying certificates.",
      "Search trade-specific vacancies, apply and complete employer selection.",
      "Accept the approved apprenticeship contract before starting training."
    ],
    "ta": [
      "Apprenticeship India தளத்தில் பதிவு செய்து தகுதிச் சான்றுகளை அளிக்கவும்.",
      "தொழில் சார்ந்த காலியிடங்களைத் தேடி விண்ணப்பித்து நிறுவனத் தேர்வை முடிக்கவும்.",
      "பயிற்சிக்கு முன் அங்கீகரிக்கப்பட்ட ஒப்பந்தத்தை ஏற்கவும்."
    ],
    "hi": [
      "Apprenticeship India पर उम्मीदवार पंजीकरण कर योग्यता प्रमाण दें।",
      "ट्रेड-विशिष्ट रिक्तियाँ खोजें, आवेदन करें और नियोक्ता चयन पूरा करें।",
      "प्रशिक्षण शुरू होने से पहले स्वीकृत अप्रेंटिसशिप अनुबंध स्वीकार करें।"
    ]
  },
  "verification": {
    "en": "Specific employer vacancy, trade age/education, residency, no same/similar prior apprenticeship and contract",
    "ta": "நிறுவன காலியிடம், தொழில் வயது/கல்வி, வசிப்பிடம், அதே பயிற்சி முன் முடிக்காதது மற்றும் ஒப்பந்தம்",
    "hi": "विशिष्ट नियोक्ता रिक्ति, ट्रेड आयु/शिक्षा, निवास, पहले समान प्रशिक्षण न होना व अनुबंध"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "ddu-gky",
  "state": "central",
  "category": "employment",
  "criteria": {
    "minAge": 15,
    "maxAge": 45,
    "occupation": [
      "unemployed"
    ],
    "residence": "rural"
  },
  "browseOnly": false,
  "officialUrl": "https://ncs.gov.in/deenDayalGrameenScheme",
  "statusSourceUrl": "https://www.kaushal.rural.gov.in/assets/files/Deen%20Dayal%20Upadhyaya%20Grameen%20Kaushal%20Yojana.pdf#page=25",
  "documentsSourceUrl": "https://www.kaushal.rural.gov.in/assets/files/Deen%20Dayal%20Upadhyaya%20Grameen%20Kaushal%20Yojana.pdf#page=25",
  "documentEvidence": "partial",
  "documentsSourceSection": "DDU-GKY 2.0 §3.1 household evidence examples; MoRD/NIC workshop candidate registration; confirm actual training-centre checklist",
  "documentsChecked": "2026-12-30",
  "aliases": [
    "ddu gky",
    "rural placement training",
    "deen dayal grameen"
  ],
  "name": {
    "en": "DDU-GKY Rural Youth Skill Training",
    "ta": "DDU-GKY கிராமப்புற இளைஞர் திறன் பயிற்சி",
    "hi": "DDU-GKY ग्रामीण युवा कौशल प्रशिक्षण"
  },
  "description": {
    "en": "The DDU-GKY 2.0 guidelines target poor rural youth aged 15–35; women and specified groups (PVTGs, persons with disabilities, transgender people and other notified special groups) may qualify up to age 45. For 2.0 projects, the applicant must be at least 18 when training ends. Check household eligibility, the course and seat availability; no job or cash is guaranteed.",
    "ta": "DDU-GKY 2.0 விதிப்படி ஏழைக் கிராமப்புற இளைஞர்களுக்கு 15–35 வயது; பெண்கள், குறிப்பிட்ட பாதிக்கப்படக்கூடிய பழங்குடியினர் (PVTG), மாற்றுத்திறனாளிகள், திருநர்கள் மற்றும் அறிவிக்கப்பட்ட பிற சிறப்புப் பிரிவுகளுக்கு 45 வரை வாய்ப்பு. 2.0 திட்டப் பயிற்சி முடியும்போது 18 வயது நிறைந்திருக்க வேண்டும். குடும்பத் தகுதி, பாடம், இடம் உறுதி; வேலை அல்லது பணம் உத்தரவாதமில்லை.",
    "hi": "DDU-GKY 2.0 में ग्रामीण गरीब युवाओं की सामान्य आयु 15–35 है; महिलाओं, PVTG, दिव्यांग, ट्रांसजेंडर और अन्य अधिसूचित विशेष समूहों को 45 तक छूट मिल सकती है। 2.0 परियोजना में प्रशिक्षण पूरा होने तक 18 वर्ष होना जरूरी है। परिवार की पात्रता, कोर्स और सीट जाँचें; नौकरी या नकद की गारंटी नहीं।"
  },
  "documents": {
    "en": [
      "Age and rural residence evidence; the training centre must verify date of birth against the training completion date (18 by completion for 2.0).",
      "Confirm household status through Participatory Identification of Poor (PIP) or BPL list, or an applicable AAY/BPL PDS card, RSBY card naming the youth, NRLM family SHG membership or SECC 2011 automatic inclusion.",
      "If using MGNREGA household eligibility, confirm evidence of at least 15 days of work by any family member in the previous financial year.",
      "For the Kaushal Panjee app, keep Aadhaar authentication, mobile and email verification ready, plus your registration ID after registering. Never give Aadhaar/OTP to JanMitra.",
      "Ask the training centre for its current checklist (education and role proof, applicable special category/disability proof, photo, bank details, and whether parent or guardian consent is required if under 18). This is not a universal attachment list."
    ],
    "ta": [
      "வயது, கிராமப்புற வசிப்பிடச் சான்று; பயிற்சி முடியும் தேதியுடன் பிறந்த தேதியைப் பயிற்சி மையம் உறுதி செய்யும் (2.0 இல் முடிவில் 18 வயது).",
      "PIP ஏழைக் குடும்ப அடையாளம் அல்லது BPL பட்டியல், பொருந்தும் AAY/BPL குடும்ப அட்டை, இளைஞர் பெயருள்ள RSBY அட்டை, NRLM குடும்பக் குழு உறுப்பினர் அல்லது SECC 2011 தானியக்க சேர்க்கை மூலம் குடும்பத் தகுதி உறுதி.",
      "MGNREGA குடும்பத் தகுதிக்கு முந்தைய நிதியாண்டில் குடும்ப உறுப்பினர் ஒருவர் குறைந்தது 15 நாட்கள் பணிபுரிந்த ஆதாரத்தை உறுதி.",
      "Kaushal Panjee செயலிக்கு ஆதார் உறுதி, கைபேசி மற்றும் மின்னஞ்சல் உறுதிக்கு தயார்; பதிவுக்குப் பின் பதிவு எண். JanMitraவில் ஆதார் எண்/OTP அளிக்க வேண்டாம்.",
      "பயிற்சி மையத்தில் நடப்பு பட்டியல் கேளுங்கள் (கல்வி/தொழில் சான்று, பொருந்தும் சிறப்புப் பிரிவு/மாற்றுத்திறன் சான்று, படம், வங்கி விவரம், 18க்கு கீழ் பெற்றோர்/பாதுகாவலர் ஒப்புதல் தேவையா). இது பொதுவான முழு இணைப்புப் பட்டியல் அல்ல."
    ],
    "hi": [
      "आयु व ग्रामीण निवास प्रमाण; प्रशिक्षण केंद्र जन्मतिथि और प्रशिक्षण समाप्ति की तारीख जाँचेगा (2.0 में समाप्ति तक 18 वर्ष)।",
      "परिवार की पात्रता PIP पहचान या BPL सूची, लागू AAY/BPL PDS कार्ड, युवा का नाम वाला RSBY कार्ड, NRLM परिवार SHG सदस्यता या SECC 2011 स्वतः समावेशन से जाँचें।",
      "MGNREGA परिवार मार्ग में पिछले वित्त वर्ष में परिवार के किसी सदस्य के कम से कम 15 दिन के काम का प्रमाण जाँचें।",
      "Kaushal Panjee ऐप हेतु आधार प्रमाणीकरण, मोबाइल व ईमेल सत्यापन तैयार रखें और पंजीकरण ID सुरक्षित रखें। JanMitra में आधार नंबर/OTP न दें।",
      "प्रशिक्षण केंद्र से वर्तमान सूची पूछें (शिक्षा/जॉब रोल, लागू विशेष वर्ग/दिव्यांगता प्रमाण, फोटो, बैंक विवरण और 18 से कम पर अभिभावक सहमति जरूरी है या नहीं)। यह सार्वभौमिक संलग्नक सूची नहीं।"
    ]
  },
  "apply": {
    "en": [
      "Register in the official Kaushal Panjee app using Aadhaar Face RD, mobile and email authentication as shown in the MoRD/NIC workshop; ask the rural livelihood mission or block office for help if needed. Keep your registration ID.",
      "Select DDU-GKY and complete the profile. Ask the authorised centre whether the batch uses the 2.0 guidelines or the older 2016 project rules, and confirm that you will be 18 by the end of training under 2.0.",
      "Confirm approved district, course, household proof and seats; the centre performs final checks. Under 2.0, a selected trainee may be asked for a refundable ₹250 deposit at batch commencement, returned upon successful completion and certification. Ask for official instructions and receipt."
    ],
    "ta": [
      "MoRD/NIC பயிற்சி வழிகாட்டியில் உள்ள அதிகாரப்பூர்வ Kaushal Panjee செயலியில் Aadhaar Face RD, கைபேசி, மின்னஞ்சல் உறுதி வழியாக பதிவு. உதவிக்கு ஊரக வாழ்வாதார இயக்கம்/வட்ட அலுவலகம். பதிவு எண் பாதுகாக்கவும்.",
      "DDU-GKY தேர்ந்து சுயவிவரம் பூர்த்தி செய்யவும். 2.0 அல்லது பழைய 2016 திட்ட விதி எந்தப் பயிற்சிக்குப் பொருந்தும் என அங்கீகரித்த மையத்திடம் கேளுங்கள்; 2.0 பயிற்சி முடிவில் 18 வயது நிறைவடையுமா உறுதி.",
      "அனுமதித்த மாவட்டம், பாடம், குடும்ப ஆதாரம், இடம் உறுதி; மையம் இறுதி சரிபார்ப்பு செய்யும். 2.0 இல் தேர்வான பயிற்சியாளரிடம் தொடக்கத்தில் ₹250 திரும்பப்பெறும் வைப்புத்தொகை கேட்கலாம்; வெற்றிகரமாக முடித்து சான்றிதழ் பெற்றால் திருப்பப்படும். அதிகாரப்பூர்வ அறிவுரை, ரசீது கேளுங்கள்."
    ],
    "hi": [
      "MoRD/NIC कार्यशाला के अनुसार आधिकारिक Kaushal Panjee ऐप में Aadhaar Face RD, मोबाइल और ईमेल से प्रमाणीकरण कर पंजीकरण करें। सहायता के लिए ग्रामीण आजीविका मिशन/ब्लॉक कार्यालय जाएँ। ID सुरक्षित रखें।",
      "DDU-GKY चुनकर प्रोफाइल पूरी करें। अधिकृत केंद्र से पूछें कि बैच में 2.0 या पुरानी 2016 परियोजना के नियम लागू हैं; 2.0 में प्रशिक्षण समाप्ति तक 18 वर्ष की पुष्टि करें।",
      "स्वीकृत जिला, कोर्स, परिवार प्रमाण और सीट जाँचें; अंतिम जाँच केंद्र करेगा। 2.0 में चयनित प्रशिक्षु से बैच आरंभ पर ₹250 वापसी योग्य जमा लिया जा सकता है, सफल प्रशिक्षण और प्रमाणन पर वापस मिलता है। आधिकारिक निर्देश व रसीद लें।"
    ]
  },
  "verification": {
    "en": "Centre verifies poor rural household status, normal age 15–35 or qualifying 45-year maximum, age 18 at training completion for 2.0, course education and active batch. Confirm the project guideline version; JanMitra cannot determine completion-date age or official admission.",
    "ta": "ஏழைக் கிராமப்புற குடும்ப நிலை, வழக்கமான 15–35 அல்லது தகுதியான 45 வயது உச்சம், 2.0 பயிற்சி முடிவில் 18 வயது, பாடக் கல்வி, நடப்பு பயிற்சி ஆகியவற்றை மையம் உறுதி. திட்டத்தின் விதிப் பதிப்பு உறுதி செய்யுங்கள்; முடிவுத் தேதி வயது அல்லது அரசு சேர்க்கையை JanMitra தீர்மானிக்காது.",
    "hi": "केंद्र ग्रामीण गरीब परिवार की स्थिति, सामान्य आयु 15–35 या पात्र 45 वर्ष सीमा, 2.0 में प्रशिक्षण समाप्ति पर 18 वर्ष, कोर्स शिक्षा व सक्रिय बैच जाँचेगा। परियोजना में लागू नियम संस्करण की पुष्टि करें; JanMitra समाप्ति-तिथि आयु या आधिकारिक प्रवेश तय नहीं कर सकता।"
  },
  "verifiedOn": "2026-12-30"
},
{
  "id": "rseti",
  "state": "central",
  "category": "employment",
  "criteria": {
    "minAge": 18,
    "maxAge": 50,
    "occupation": [
      "unemployed"
    ],
    "residence": "rural"
  },
  "browseOnly": false,
  "officialUrl": "https://ncs.gov.in/ruralSelfEmploymentScheme",
  "statusSourceUrl": "https://ncs.gov.in/ruralSelfEmploymentScheme",
  "documentsSourceUrl": "https://ncs.gov.in/ruralSelfEmploymentScheme",
  "documentEvidence": "partial",
  "documentsSourceSection": "NCS preparation guidance plus MoRD/NIC Unified Application 2.0 candidate enrolment; confirm institute-specific proof",
  "documentsChecked": "2026-12-30",
  "aliases": [
    "rseti",
    "rural self employment training"
  ],
  "name": {
    "en": "Rural Self Employment Training Institutes (RSETI)",
    "ta": "ஊரக சுயதொழில் பயிற்சி நிறுவனங்கள் (RSETI)",
    "hi": "ग्रामीण स्वरोजगार प्रशिक्षण संस्थान (RSETI)"
  },
  "description": {
    "en": "Free district-level skills and entrepreneurship courses for rural unemployed or underemployed persons, normally aged 18–50. Older local guidance may show 45; confirm course and seats. Training does not guarantee a loan, job or grant.",
    "ta": "கிராமப்புற வேலையற்ற அல்லது குறைவான வேலை உள்ளவர்களுக்கு இலவச மாவட்ட திறன்/தொழில்முனைவு பயிற்சி; வழக்கமாக 18–50 வயது. பழைய உள்ளூர் விதியில் 45 இருக்கலாம்; பாடம், இடம் உறுதி செய்யவும். கடன், வேலை அல்லது மானியம் உத்தரவாதமல்ல.",
    "hi": "ग्रामीण बेरोजगार या अल्परोजगार व्यक्तियों के लिए नि:शुल्क जिला कौशल/उद्यमिता प्रशिक्षण, सामान्य आयु 18–50। पुरानी स्थानीय जानकारी 45 दर्शा सकती है; कोर्स और सीट जाँचें। ऋण, नौकरी या अनुदान की गारंटी नहीं।"
  },
  "documents": {
    "en": [
      "Aadhaar, photo and age proof",
      "Mobile number and bank passbook",
      "Rural residence proof such as ration card, domicile or MGNREGS card",
      "Applicable rural-poor/SHG proof or category/disability certificate",
      "Course-specific education proof and planned livelihood details when asked",
      "MoRD/NIC Unified Application 2.0 uses the Kaushal Panjee Android app for RSETI candidate enrolment. Keep the registration ID after enrolment; ask the district institute about eKYC assistance and current course-specific proof."
    ],
    "ta": [
      "ஆதார், புகைப்படம், வயதுச் சான்று",
      "கைபேசி எண் மற்றும் வங்கிப் புத்தகம்",
      "ரேஷன் அட்டை, வசிப்பிடச் சான்று அல்லது MGNREGS அட்டை போன்ற கிராமப்புற ஆதாரம்",
      "பொருந்தும் ஏழைக் குடும்ப/SHG அல்லது பிரிவு/மாற்றுத்திறன் சான்று",
      "கேட்கப்பட்ட பாடக் கல்விச் சான்று மற்றும் திட்டமிட்ட வாழ்வாதார விவரம்",
      "MoRD/NIC ஒருங்கிணைந்த செயலி 2.0 இல் RSETI விண்ணப்பதாரர் சேர்க்கைக்கு Kaushal Panjee Android செயலி பயன்படுகிறது. சேர்ந்த பின் பதிவு எண் பாதுகாக்கவும்; eKYC உதவி மற்றும் நடப்பு பாடச் சான்றுகளை மாவட்டப் பயிற்சி மையத்தில் கேளுங்கள்."
    ],
    "hi": [
      "आधार, फोटो और आयु प्रमाण",
      "मोबाइल नंबर और बैंक पासबुक",
      "राशन कार्ड, निवास या MGNREGS कार्ड जैसा ग्रामीण निवास प्रमाण",
      "लागू ग्रामीण गरीबी/SHG या श्रेणी/दिव्यांगता प्रमाण",
      "कोर्स की शिक्षा और माँगी गई प्रस्तावित आजीविका जानकारी",
      "MoRD/NIC एकीकृत ऐप 2.0 में RSETI उम्मीदवार का नामांकन Kaushal Panjee Android ऐप से होता है। नामांकन ID सुरक्षित रखें; eKYC सहायता और वर्तमान कोर्स प्रमाण जिला संस्थान से पूछें।"
    ]
  },
  "apply": {
    "en": [
      "Register interest via Kaushal Panjee/UMANG or contact your district RSETI or lead bank.",
      "Select a livelihood trade and attend counselling.",
      "Submit relevant proofs and complete the institute's course-specific assessment.",
      "MoRD/NIC Unified Application 2.0 uses the Kaushal Panjee Android app for RSETI candidate enrolment. Keep the registration ID after enrolment; ask the district institute about eKYC assistance and current course-specific proof."
    ],
    "ta": [
      "Kaushal Panjee/UMANG வழியாக பதிவு செய்யவும் அல்லது மாவட்ட RSETI/முன்னோடி வங்கியை அணுகவும்.",
      "வாழ்வாதாரத் தொழிலைத் தேர்ந்தெடுத்து ஆலோசனையில் கலந்து கொள்ளவும்.",
      "பொருந்தும் சான்றுகளை அளித்து பாடத்திற்கான மதிப்பீட்டை முடிக்கவும்.",
      "MoRD/NIC ஒருங்கிணைந்த செயலி 2.0 இல் RSETI விண்ணப்பதாரர் சேர்க்கைக்கு Kaushal Panjee Android செயலி பயன்படுகிறது. சேர்ந்த பின் பதிவு எண் பாதுகாக்கவும்; eKYC உதவி மற்றும் நடப்பு பாடச் சான்றுகளை மாவட்டப் பயிற்சி மையத்தில் கேளுங்கள்."
    ],
    "hi": [
      "Kaushal Panjee/UMANG से रुचि दर्ज करें या जिला RSETI/लीड बैंक से संपर्क करें।",
      "आजीविका ट्रेड चुनें और काउंसलिंग में जाएँ।",
      "प्रमाण देकर संस्थान का कोर्स-विशिष्ट चयन पूरा करें।",
      "MoRD/NIC एकीकृत ऐप 2.0 में RSETI उम्मीदवार का नामांकन Kaushal Panjee Android ऐप से होता है। नामांकन ID सुरक्षित रखें; eKYC सहायता और वर्तमान कोर्स प्रमाण जिला संस्थान से पूछें।"
    ]
  },
  "verification": {
    "en": "Rural residence, current institute age limit, livelihood interest, course and available seats",
    "ta": "கிராமப்புற வசிப்பிடம், நிறுவன நடப்பு வயது வரம்பு, வாழ்வாதார ஆர்வம், பாடம் மற்றும் இடங்கள்",
    "hi": "ग्रामीण निवास, संस्थान की वर्तमान आयु सीमा, आजीविका रुचि, कोर्स और सीट"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "day-nrlm-shg",
  "state": "central",
  "category": "business",
  "criteria": {
    "gender": "female",
    "residence": "rural"
  },
  "browseOnly": false,
  "officialUrl": "https://ncs.gov.in/deenDayalAntyodayScheme",
  "statusSourceUrl": "https://ncs.gov.in/deenDayalAntyodayScheme",
  "documentsSourceUrl": "https://ncs.gov.in/deenDayalAntyodayScheme",
  "documentEvidence": "partial",
  "documentsSourceSection": "Official NCS application guidance; confirm training provider or bank requirements",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "day nrlm",
    "rural women shg",
    "rural livelihood mission"
  ],
  "name": {
    "en": "DAY-NRLM Rural Women’s SHG Livelihood Support",
    "ta": "DAY-NRLM ஊரக மகளிர் சுயஉதவிக் குழு வாழ்வாதார உதவி",
    "hi": "DAY-NRLM ग्रामीण महिला SHG आजीविका सहायता"
  },
  "description": {
    "en": "Rural women from poor or vulnerable households can be mobilised into Self-Help Groups for savings, training and group credit. Revolving and community funds are assessed for eligible groups, not automatic cash per person. Other special-group routes exist.",
    "ta": "ஏழை அல்லது பாதிக்கப்படக்கூடிய கிராமப்புறக் குடும்பப் பெண்கள் சுயஉதவிக் குழுவில் சேர்ந்து சேமிப்பு, பயிற்சி மற்றும் குழுக் கடன் பெறலாம். சுழற்சி/சமூக நிதி தகுதியான குழுவுக்கே மதிப்பிடப்படும்; தனிநபர் தானியக்கப் பணமல்ல. பிற சிறப்புப் பிரிவு வழிகளும் உள்ளன.",
    "hi": "गरीब या कमजोर ग्रामीण परिवारों की महिलाएँ बचत, प्रशिक्षण और समूह ऋण हेतु SHG में जुड़ सकती हैं। रिवॉल्विंग/सामुदायिक निधि पात्र समूहों के लिए है, प्रति व्यक्ति स्वतः नकद नहीं। अन्य विशेष समूह मार्ग भी हैं।"
  },
  "documents": {
    "en": [
      "Accepted ID, rural residence and household/ration record",
      "Photo and contact information; applicable bank/post office details",
      "Existing group membership details if joining an eligible group",
      "For SHG bank account: group resolution, member list, minutes and office-bearer KYC",
      "For group financing: fund/loan application, bank/passbook, group savings/repayment records and livelihood plan as applicable"
    ],
    "ta": [
      "ஏற்கப்படும் அடையாளம், கிராமப்புற வசிப்பிடம் மற்றும் குடும்ப/ரேஷன் ஆவணம்",
      "புகைப்படம், தொடர்பு மற்றும் பொருந்தும் வங்கி/அஞ்சல் கணக்கு விவரம்",
      "குழுவில் இருந்தால் உறுப்பினர் விவரம்",
      "குழு வங்கி கணக்கிற்கு தீர்மானம், உறுப்பினர் பட்டியல், கூட்டக் குறிப்புகள் மற்றும் நிர்வாகி KYC",
      "குழு நிதிக்கு விண்ணப்பம், வங்கி/புத்தகம், சேமிப்பு/திருப்பிச் செலுத்தும் பதிவு மற்றும் பொருந்தும் வாழ்வாதாரத் திட்டம்"
    ],
    "hi": [
      "स्वीकृत पहचान, ग्रामीण निवास और परिवार/राशन रिकॉर्ड",
      "फोटो व संपर्क; लागू बैंक/डाक खाता विवरण",
      "समूह में होने पर सदस्यता विवरण",
      "SHG खाता हेतु समूह प्रस्ताव, सदस्य सूची, बैठक विवरण और पदाधिकारी KYC",
      "समूह वित्त हेतु आवेदन, बैंक/पासबुक, बचत/चुकौती रिकॉर्ड और लागू आजीविका योजना"
    ]
  },
  "apply": {
    "en": [
      "Contact the nearest women’s SHG, Village Organisation, Gram Panchayat or Block/District Rural Livelihood Mission.",
      "Have household eligibility checked; join/form a group and complete membership and bank steps.",
      "Group members save and keep records; eligible group applications are assessed by mission/federation/bank."
    ],
    "ta": [
      "அருகிலுள்ள மகளிர் குழு, கிராம அமைப்பு, ஊராட்சி அல்லது வட்ட/மாவட்ட ஊரக வாழ்வாதார இயக்கத்தை அணுகவும்.",
      "குடும்பத் தகுதியை உறுதி செய்து குழுவில் சேர்ந்து உறுப்பினர்/வங்கி நடைமுறை முடிக்கவும்.",
      "குழு சேமித்து பதிவுகளை வைத்திருக்கும்; தகுதியான குழு விண்ணப்பம் இயக்கம்/கூட்டமைப்பு/வங்கியால் மதிப்பிடப்படும்."
    ],
    "hi": [
      "नज़दीकी महिला SHG, ग्राम संगठन, पंचायत या ब्लॉक/जिला ग्रामीण आजीविका मिशन से संपर्क करें।",
      "परिवार पात्रता जाँचकर समूह में जुड़ें और सदस्यता/बैंक प्रक्रिया पूरी करें।",
      "समूह बचत व रिकॉर्ड रखता है; मिशन/संघ/बैंक पात्र समूह आवेदन का आकलन करता है।"
    ]
  },
  "verification": {
    "en": "Ordinary rural women's SHG route, poor/vulnerable household verification, group and local mission/bank conditions",
    "ta": "சாதாரண ஊரக மகளிர் குழு வழி; ஏழை/பாதிப்புள்ள குடும்பச் சான்று, குழு மற்றும் உள்ளூர் இயக்க/வங்கி விதிகள்",
    "hi": "सामान्य ग्रामीण महिला SHG मार्ग, गरीब/कमजोर परिवार सत्यापन, समूह और स्थानीय मिशन/बैंक नियम"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "tn-annan-seer",
  "state": "tamil_nadu",
  "category": "women",
  "criteria": {
    "minAge": 18,
    "gender": "female",
    "maxAnnualIncome": 250000
  },
  "browseOnly": true,
  "officialUrl": "https://tirupathur.nic.in/scheme/annan-seer-scheme/",
  "statusSourceUrl": "https://tirupathur.nic.in/scheme/annan-seer-scheme/",
  "documentsSourceUrl": "https://chengalpattu.nic.in/departments/social-welfare/",
  "documentEvidence": "partial",
  "documentsSourceSection": "Application process; Gazette GO 29 exception handling",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "annan seer",
    "annan seer thittam",
    "அண்ணன் சீர்"
  ],
  "name": {
    "en": "Annan Seer marriage assistance",
    "ta": "அண்ணன் சீர் திருமண உதவி",
    "hi": "अन्नन सीर विवाह सहायता"
  },
  "description": {
    "en": "Eligible brides receive an 8-gram 22-karat gold coin and silk saree. Special published application window: marriages 5 October 2026–15 January 2027 can apply through 15 January 2027. Marriage-specific exclusions and verification apply.",
    "ta": "தகுதியான மணமகளுக்கு 8 கிராம் 22 காரட் தங்க நாணயம் மற்றும் பட்டுப்புடவை. சிறப்பு விண்ணப்ப வாய்ப்பு: 5 அக்டோபர் 2026–15 ஜனவரி 2027 திருமணங்களுக்கு 15 ஜனவரி 2027 வரை. திருமணம் சார்ந்த விலக்கு/சரிபார்ப்பு உண்டு.",
    "hi": "पात्र वधू को 8 ग्राम 22 कैरेट सोने का सिक्का और रेशमी साड़ी। विशेष प्रकाशित आवेदन अवधि: 5 अक्टूबर 2026–15 जनवरी 2027 के विवाह हेतु 15 जनवरी 2027 तक। विवाह संबंधी अपवर्जन व सत्यापन लागू।"
  },
  "documents": {
    "en": [
      "Active family ration card listing bride",
      "Aadhaar proof/authentication; Gazette GO 29 has exceptions when waiting for Aadhaar or authentication fails",
      "Marriage invitation upload after preliminary eligibility check",
      "Marriage registration in Tamil Nadu within 15 days of marriage; confirm additional current proofs at e-Sevai"
    ],
    "ta": [
      "மணமகள் பெயர் உள்ள நடப்பு குடும்ப அட்டை",
      "ஆதார் சான்று/சரிபார்ப்பு; ஆதார் நிலுவை அல்லது சரிபார்ப்பு தோல்விக்கு அரசிதழ் அரசாணை 29 விதிவிலக்கு",
      "முதற்கட்ட தகுதி சரிபார்ப்புக்குப் பின் திருமண அழைப்பிதழ் பதிவேற்றம்",
      "திருமணத்திற்கு 15 நாட்களில் தமிழக திருமணப் பதிவு; கூடுதல் நடப்பு சான்றுகளை இ-சேவையில் உறுதிசெய்யவும்"
    ],
    "hi": [
      "वधू का नाम वाला सक्रिय परिवार राशन कार्ड",
      "आधार प्रमाण/प्रमाणीकरण; आधार लंबित या असफल पर राजपत्र GO 29 में अपवाद",
      "प्रारंभिक पात्रता जाँच के बाद विवाह निमंत्रण अपलोड",
      "विवाह के 15 दिन में तमिलनाडु में पंजीकरण; अतिरिक्त प्रमाण ई-सेवा से जाँचें"
    ]
  },
  "apply": {
    "en": [
      "Check marriage date and complete exclusions on the district official page.",
      "Use a government e-Sevai centre or tnesevai.tn.gov.in; enter identity details only there.",
      "Upload invitation if eligible and register marriage within 15 days in Tamil Nadu. If rejected, check official appeal mechanism."
    ],
    "ta": [
      "திருமணத் தேதியையும் முழு விலக்கு விதிகளையும் மாவட்ட தளத்தில் பார்க்கவும்.",
      "அரசு இ-சேவை மையம் அல்லது tnesevai.tn.gov.in வழி; அடையாள விவரத்தை அங்கு மட்டும் அளிக்கவும்.",
      "தகுதியானால் அழைப்பிதழைப் பதிவேற்றி 15 நாட்களில் தமிழகத்தில் திருமணத்தை பதிவு செய்யவும்; நிராகரிக்கப்பட்டால் அரசு மேல்முறையீடு வழியைப் பார்க்கவும்."
    ],
    "hi": [
      "जिला पृष्ठ पर विवाह तारीख व पूरी अपवर्जन सूची देखें।",
      "सरकारी ई-सेवा केंद्र या tnesevai.tn.gov.in पर ही पहचान विवरण दें।",
      "पात्र हों तो निमंत्रण अपलोड और 15 दिन में तमिलनाडु विवाह पंजीकरण करें; अस्वीकृति पर सरकारी अपील सुविधा देखें।"
    ]
  },
  "verification": {
    "en": "Marriage date, both legal ages, active PDS card, income, household exclusions, no prior marriage assistance and official verification",
    "ta": "திருமணத் தேதி, இருவரின் சட்ட வயது, நடப்பு குடும்ப அட்டை, வருமானம், குடும்ப விலக்குகள், முன் திருமண உதவி இல்லாமை மற்றும் அரசு சரிபார்ப்பு",
    "hi": "विवाह तारीख, दोनों की कानूनी आयु, सक्रिय राशन कार्ड, आय, परिवार अपवर्जन, पूर्व विवाह सहायता नहीं और आधिकारिक सत्यापन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "kl-kesru",
  "state": "kerala",
  "category": "employment",
  "criteria": {
    "minAge": 21,
    "maxAge": 50,
    "occupation": [
      "unemployed"
    ],
    "maxAnnualIncome": 100000
  },
  "browseOnly": false,
  "officialUrl": "https://employment.kerala.gov.in/en/kesru/",
  "statusSourceUrl": "https://employment.kerala.gov.in/en/kesru/",
  "documentsSourceUrl": "https://employment.kerala.gov.in/en/kesru/",
  "documentEvidence": "partial",
  "documentsSourceSection": "Department application guidance; confirm current enclosures",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "kesru",
    "kerala registered unemployed self employment"
  ],
  "name": {
    "en": "Kerala KESRU self-employment loan",
    "ta": "கேரளா KESRU சுயதொழில் கடன்",
    "hi": "केरल KESRU स्वरोजगार ऋण"
  },
  "description": {
    "en": "Bank loan up to ₹1 lakh for live-registered unemployed residents aged 21–50, family income at most ₹1 lakh; 20% government subsidy. Students excluded. Sanction depends on project and bank assessment.",
    "ta": "வேலைவாய்ப்பு பதிவில் உள்ள 21–50 வயது வேலையற்றோருக்கு, குடும்ப ஆண்டு வருமானம் ₹1 லட்சம் வரை, வங்கிக் கடன் ₹1 லட்சம் வரை; 20% அரசு மானியம். மாணவர்கள் விலக்கு; தொழில் மற்றும் வங்கி மதிப்பீடு தேவை.",
    "hi": "लाइव रोजगार पंजीकृत 21–50 वर्ष बेरोजगार, पारिवारिक आय ₹1 लाख तक, बैंक ऋण ₹1 लाख तक; 20% सरकारी सब्सिडी। विद्यार्थी अपात्र; परियोजना व बैंक मूल्यांकन आवश्यक।"
  },
  "documents": {
    "en": [
      "Free KESRU form from registered Employment Exchange",
      "Detailed proposed business/project report",
      "Family income certificate from Village Officer",
      "Live Employment Exchange registration record; confirm age, qualification and spouse/parent guarantor proof at the exchange"
    ],
    "ta": [
      "பதிவு செய்த வேலைவாய்ப்பு அலுவலகத்தில் இலவச KESRU படிவம்",
      "முன்மொழியப்பட்ட தொழில் திட்ட அறிக்கை",
      "கிராம அலுவலர் குடும்ப வருமானச் சான்று",
      "நடப்பு வேலைவாய்ப்பு பதிவு; வயது, கல்வி, துணை/பெற்றோர் உத்தரவாத ஆவணத்தை அலுவலகத்தில் உறுதிசெய்யவும்"
    ],
    "hi": [
      "पंजीकृत रोजगार कार्यालय से निःशुल्क KESRU फॉर्म",
      "प्रस्तावित व्यवसाय की विस्तृत परियोजना रिपोर्ट",
      "ग्राम अधिकारी का पारिवारिक आय प्रमाण",
      "लाइव रोजगार पंजीकरण; आयु, योग्यता और जीवनसाथी/अभिभावक गारंटर प्रमाण कार्यालय से जाँचें"
    ]
  },
  "apply": {
    "en": [
      "Collect and submit the prescribed form with project and income certificate at the Employment Exchange where registered.",
      "Eligible applications go to district scrutiny and District Committee for bank sanction; confirm current intake."
    ],
    "ta": [
      "பதிவு செய்த வேலைவாய்ப்பு அலுவலகத்தில் படிவம், தொழில் அறிக்கை, வருமானச் சான்றைச் சமர்ப்பிக்கவும்.",
      "தகுதியான விண்ணப்பம் மாவட்ட ஆய்வு மற்றும் குழுவிற்கு வங்கி ஒப்புதலுக்குச் செல்லும்; நடப்பு சேர்க்கையை உறுதி செய்யவும்."
    ],
    "hi": [
      "जहाँ पंजीकृत हैं वहाँ फॉर्म, परियोजना रिपोर्ट और आय प्रमाण जमा करें।",
      "पात्र आवेदन जिला जाँच व समिति के माध्यम से बैंक स्वीकृति हेतु जाते हैं; वर्तमान आवेदन की पुष्टि करें।"
    ]
  },
  "verification": {
    "en": "Live registration, non-student status, project-suitable qualification, guarantor and bank approval",
    "ta": "நடப்பு பதிவு, மாணவர் அல்ல, திட்டத்திற்கான கல்வி, உத்தரவாதம் மற்றும் வங்கி ஒப்புதல்",
    "hi": "लाइव पंजीकरण, गैर-विद्यार्थी स्थिति, परियोजना योग्यता, गारंटर और बैंक स्वीकृति"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "kl-job-club",
  "state": "kerala",
  "category": "employment",
  "criteria": {
    "minAge": 21,
    "maxAge": 50,
    "occupation": [
      "unemployed"
    ],
    "maxAnnualIncome": 100000
  },
  "browseOnly": false,
  "officialUrl": "https://employment.kerala.gov.in/en/mpsc-jc/",
  "statusSourceUrl": "https://employment.kerala.gov.in/en/mpsc-jc/",
  "documentsSourceUrl": "https://employment.kerala.gov.in/en/mpsc-jc/",
  "documentEvidence": "partial",
  "documentsSourceSection": "Department application guidance; confirm current enclosures",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "mpsc jc",
    "job club",
    "multi purpose service centre"
  ],
  "name": {
    "en": "Kerala MPSC/JC group self-employment",
    "ta": "கேரளா MPSC/JC குழு சுயதொழில்",
    "hi": "केरल MPSC/JC समूह स्वरोजगार"
  },
  "description": {
    "en": "Group venture for 2–5 eligible registered unemployed members. Bank loan up to ₹10 lakh; subsidy 25% capped at ₹2 lakh; own contribution 10%. Normal age 21–45 with published category relaxation.",
    "ta": "2–5 தகுதியான பதிவு செய்த வேலையற்றோர் குழுத் தொழில். வங்கிக் கடன் ₹10 லட்சம் வரை; மானியம் 25%, அதிகபட்சம் ₹2 லட்சம்; தனிப்பங்களிப்பு 10%. வழக்கமான வயது 21–45; பிரிவு சலுகை உண்டு.",
    "hi": "2–5 पात्र पंजीकृत बेरोजगार सदस्यों का समूह उद्यम। बैंक ऋण ₹10 लाख तक; 25% सब्सिडी अधिकतम ₹2 लाख; 10% अंशदान। सामान्य आयु 21–45, निर्दिष्ट श्रेणी छूट।"
  },
  "documents": {
    "en": [
      "Prescribed group application from registered Employment Exchange",
      "Detailed group project report",
      "Village Officer family income certificate",
      "Signed partnership agreement of 2–5 members, with team leader and member particulars",
      "Confirm skill, age/category proof and bank joint-account requirements"
    ],
    "ta": [
      "பதிவு செய்த வேலைவாய்ப்பு அலுவலக குழு விண்ணப்பம்",
      "விரிவான குழு தொழில் திட்ட அறிக்கை",
      "கிராம அலுவலர் குடும்ப வருமானச் சான்று",
      "2–5 உறுப்பினர்கள் கையொப்பமிட்ட கூட்டாண்மை ஒப்பந்தம் மற்றும் குழுத் தலைவர்/உறுப்பினர் விவரம்",
      "திறன், வயது/பிரிவு சான்று மற்றும் வங்கி கூட்டு கணக்கு விதிகளை உறுதிசெய்யவும்"
    ],
    "hi": [
      "पंजीकृत रोजगार कार्यालय का समूह आवेदन",
      "विस्तृत समूह परियोजना रिपोर्ट",
      "ग्राम अधिकारी परिवार आय प्रमाण",
      "2–5 सदस्यों का हस्ताक्षरित साझेदारी समझौता व नेता/सदस्य विवरण",
      "कौशल, आयु/श्रेणी प्रमाण व बैंक संयुक्त खाता नियम जाँचें"
    ]
  },
  "apply": {
    "en": [
      "Form a group of 2–5 eligible registrants, appoint leader and agree partnership; submit free form, report and income certificate at Employment Exchange.",
      "District scrutiny and committee decide bank sanction; if sanctioned, joint loan account and 10% project contribution are required."
    ],
    "ta": [
      "2–5 தகுதியான பதிவாளர்கள் குழு, தலைவர் மற்றும் கூட்டாண்மை அமைத்து இலவசப் படிவம், அறிக்கை, வருமானச் சான்றை அலுவலகத்தில் அளிக்கவும்.",
      "மாவட்ட ஆய்வு/குழு வங்கி ஒப்புதலை முடிவு செய்யும்; ஒப்புதல் கிடைத்தால் கூட்டு கடன் கணக்கு மற்றும் 10% திட்டப் பங்களிப்பு தேவை."
    ],
    "hi": [
      "2–5 पात्र पंजीकृत व्यक्ति समूह, नेता और साझेदारी तय करके फॉर्म, रिपोर्ट व आय प्रमाण रोजगार कार्यालय में दें।",
      "जिला जाँच/समिति बैंक स्वीकृति तय करती है; स्वीकृति पर संयुक्त ऋण खाता व 10% परियोजना अंशदान आवश्यक।"
    ]
  },
  "verification": {
    "en": "Regular age 21–45, OBC upper relaxation 3 years or SC/ST/PH 5 years; each member's registration and qualifications; income, partnership, lender assessment",
    "ta": "வயது 21–45, OBCக்கு 3 அல்லது SC/ST/மாற்றுத்திறனாளிக்கு 5 ஆண்டு சலுகை; அனைத்து உறுப்பினர்களின் பதிவு, கல்வி, வருமானம், கூட்டாண்மை மற்றும் வங்கி மதிப்பீடு",
    "hi": "सामान्य आयु 21–45; OBC 3 या SC/ST/दिव्यांग 5 वर्ष छूट; हर सदस्य का पंजीकरण, योग्यता, आय, साझेदारी व ऋणदाता मूल्यांकन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "kl-saranya",
  "state": "kerala",
  "category": "employment",
  "criteria": {
    "minAge": 18,
    "maxAge": 55,
    "occupation": [
      "unemployed"
    ],
    "gender": "female",
    "maxAnnualIncome": 100000
  },
  "browseOnly": true,
  "officialUrl": "https://employment.kerala.gov.in/en/saranya/",
  "statusSourceUrl": "https://employment.kerala.gov.in/en/saranya/",
  "documentsSourceUrl": "https://employment.kerala.gov.in/en/saranya/",
  "documentEvidence": "partial",
  "documentsSourceSection": "Department application guidance; confirm current enclosures",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "saranya",
    "saranya self employment",
    "kerala destitute women"
  ],
  "name": {
    "en": "Kerala Saranya women’s self-employment",
    "ta": "கேரளா சரண்யா மகளிர் சுயதொழில்",
    "hi": "केरल सरन्या महिला स्वरोजगार"
  },
  "description": {
    "en": "For specified unemployed women in difficult circumstances with live Employment Exchange registration; family income up to ₹1 lakh. Normal age 18–55, unmarried women must have completed 30. Interest-free loan up to ₹50,000 with 50% subsidy capped ₹25,000; higher amount has separate terms.",
    "ta": "குறிப்பிட்ட நலிவுற்ற வேலையற்ற பெண்கள் நடப்பு வேலைவாய்ப்பு பதிவு, குடும்ப வருமானம் ₹1 லட்சம் வரை. பொதுவாக வயது 18–55, திருமணமாகாத பெண்களுக்கு 30 நிறைவு. வட்டியில்லா கடன் ₹50,000 வரை, 50% மானியம் அதிகபட்சம் ₹25,000; அதிகத் தொகைக்கு தனி விதி.",
    "hi": "निर्दिष्ट कठिन परिस्थिति की बेरोजगार महिलाएँ लाइव रोजगार पंजीकरण, पारिवारिक आय ₹1 लाख तक। सामान्य आयु 18–55, अविवाहित महिला 30 पूरी। ब्याजमुक्त ऋण ₹50,000 तक, 50% सब्सिडी अधिकतम ₹25,000; अधिक राशि की अलग शर्तें।"
  },
  "documents": {
    "en": [
      "Free Saranya form, live Employment Exchange registration and detailed project report",
      "Village Officer family income certificate",
      "Applicable marital-status proof: widow/not remarried, divorced/not remarried, deserted husband missing 7 years (Tahsildar), unmarried age 30+ as on 1 April, or specified ST unmarried mother community certificate",
      "For disability or spouse-bedridden route, ask exchange for the specific prescribed proof; confirm exact current enclosures"
    ],
    "ta": [
      "இலவச சரண்யா படிவம், நடப்பு வேலைவாய்ப்பு பதிவு, விரிவான தொழில் அறிக்கை",
      "கிராம அலுவலர் குடும்ப வருமானச் சான்று",
      "பொருந்தும் திருமண நிலைச் சான்று: மறுமணம் செய்யாத விதவை/விவாகரத்து, 7 ஆண்டு கணவர் காணாமல் போனவர் (தாசில்தார்), ஏப்ரல் 1-இல் 30 நிறைவான திருமணமாகாதவர், அல்லது ST திருமணமாகாத தாயின் சமூகச் சான்று",
      "மாற்றுத்திறன் அல்லது படுக்கையிலுள்ள கணவர் வழிக்கு குறிப்பிட்ட சான்று/நடப்பு இணைப்புகளை அலுவலகத்தில் உறுதிசெய்யவும்"
    ],
    "hi": [
      "निःशुल्क सरन्या फॉर्म, लाइव रोजगार पंजीकरण व विस्तृत परियोजना रिपोर्ट",
      "ग्राम अधिकारी पारिवारिक आय प्रमाण",
      "लागू वैवाहिक स्थिति: विधवा/तलाकशुदा और पुनर्विवाह न किया, पति 7 वर्ष लापता (तहसीलदार), 1 अप्रैल को 30 पूरी अविवाहित, या ST अविवाहित माँ का समुदाय प्रमाण",
      "दिव्यांग या बिस्तर पर आश्रित पति वाले मार्ग हेतु विशेष प्रमाण व वर्तमान संलग्नक कार्यालय से जाँचें"
    ]
  },
  "apply": {
    "en": [
      "Ask the registered Employment Exchange which Saranya category applies, collect free form and required certificates.",
      "Submit project and family income proof for district scrutiny and committee sanction; do not treat subsidy as guaranteed cash."
    ],
    "ta": [
      "பதிவு செய்த அலுவலகத்தில் பொருந்தும் சரண்யா பிரிவு, இலவசப் படிவம், சான்றுகளை உறுதிசெய்யவும்.",
      "தொழில் மற்றும் வருமானச் சான்றை மாவட்ட ஆய்வு/குழு ஒப்புதலுக்குச் சமர்ப்பிக்கவும்; மானியம் உறுதியான பணமல்ல."
    ],
    "hi": [
      "पंजीकृत कार्यालय से लागू सरन्या श्रेणी, फॉर्म व प्रमाण पूछें।",
      "परियोजना व आय प्रमाण जिला जाँच/समिति स्वीकृति हेतु दें; सब्सिडी निश्चित नकद नहीं।"
    ]
  },
  "verification": {
    "en": "Widow/divorced/deserted/eligible unmarried woman/ST unmarried mother/disability or bedridden spouse route; age and category evidence, live registration, committee sanction",
    "ta": "விதவை/விவாகரத்து/கைவிடப்பட்டவர்/தகுதி திருமணமாகாதவர்/ST திருமணமாகாத தாய்/மாற்றுத்திறன் அல்லது படுக்கையிலுள்ள கணவர்; வயது, பிரிவு, பதிவு மற்றும் ஒப்புதல்",
    "hi": "विधवा/तलाक/परित्यक्ता/पात्र अविवाहित/ST अविवाहित माँ/दिव्यांग या बिस्तर पर पति मार्ग; आयु, श्रेणी, पंजीकरण व स्वीकृति"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "kl-kaivalya",
  "state": "kerala",
  "category": "employment",
  "criteria": {
    "minAge": 21,
    "maxAge": 60,
    "maxAnnualIncome": 200000
  },
  "browseOnly": true,
  "officialUrl": "https://employment.kerala.gov.in/en/kaivalya/",
  "statusSourceUrl": "https://employment.kerala.gov.in/en/kaivalya/",
  "documentsSourceUrl": "https://employment.kerala.gov.in/en/kaivalya/",
  "documentEvidence": "partial",
  "documentsSourceSection": "Department application guidance; confirm current enclosures",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "kaivalya",
    "kerala disability self employment"
  ],
  "name": {
    "en": "Kerala Kaivalya disability employment support",
    "ta": "கேரளா கைவல்யா மாற்றுத்திறனாளர் வேலைவாய்ப்பு உதவி",
    "hi": "केरल कैवल्य दिव्यांग रोजगार सहायता"
  },
  "description": {
    "en": "Vocational guidance, training, exam coaching and interest-free self-employment loan for registered persons with disabilities. Department scheme page lists age 21–60 and income up to ₹2 lakh for loan; citizen charter lists a different upper age, so confirm current rule. ₹50,000 basic loan, up to ₹1 lakh based on viability, 50% subsidy.",
    "ta": "மாற்றுத்திறனாளர் பதிவாளர்களுக்கு வழிகாட்டல், திறன்/தேர்வுப் பயிற்சி, வட்டியில்லா சுயதொழில் கடன். துறை பக்கத்தில் கடனுக்கு 21–60 வயது, வருமானம் ₹2 லட்சம் வரை; குடிமக்கள் சாசனத்தில் வேறு உச்ச வயது இருப்பதால் தற்போதைய விதியை உறுதி செய்யவும். ₹50,000 அடிப்படைக் கடன்; தொழில் சாத்தியமெனில் ₹1 லட்சம், 50% மானியம்.",
    "hi": "पंजीकृत दिव्यांगों हेतु मार्गदर्शन, प्रशिक्षण, परीक्षा कोचिंग व ब्याजमुक्त स्वरोजगार ऋण। विभाग योजना पृष्ठ आयु 21–60 और आय ₹2 लाख तक बताता है; नागरिक चार्टर में अलग ऊपरी आयु, वर्तमान नियम जाँचें। ₹50,000 मूल ऋण, व्यवहार्यता पर ₹1 लाख तक, 50% सब्सिडी।"
  },
  "documents": {
    "en": [
      "Kaivalya application (department website or Employment Exchange)",
      "Live employment registration, disability and income eligibility proof as the current form specifies",
      "Proposed self-employment project and co-beneficiary details if needed; ask the exchange for exact current checklist"
    ],
    "ta": [
      "கைவல்யா விண்ணப்பம் (துறை தளம் அல்லது வேலைவாய்ப்பு அலுவலகம்)",
      "நடப்பு பதிவு, மாற்றுத்திறன், வருமானத் தகுதி சான்றுகள் தற்போதைய படிவப்படி",
      "சுயதொழில் திட்டம், தேவைப்பட்டால் இணைப் பயனாளர் விவரம்; சரியான நடப்பு பட்டியலை அலுவலகத்தில் கேளுங்கள்"
    ],
    "hi": [
      "कैवल्य आवेदन (विभाग वेबसाइट या रोजगार कार्यालय)",
      "लाइव रोजगार पंजीकरण, दिव्यांगता और आय पात्रता प्रमाण वर्तमान फॉर्म अनुसार",
      "प्रस्तावित परियोजना व जरूरत पर सह-लाभार्थी विवरण; सटीक सूची कार्यालय से पूछें"
    ]
  },
  "apply": {
    "en": [
      "Ask Employment Exchange for applicable coaching or loan component; for loan download the official form.",
      "Confirm the current age limit, disability and family income proof, project viability and close-relative co-beneficiary route if necessary."
    ],
    "ta": [
      "பொருந்தும் பயிற்சி அல்லது கடன் பிரிவை வேலைவாய்ப்பு அலுவலகத்தில் கேட்டு, கடனுக்கான அரசு படிவத்தைப் பெறவும்.",
      "நடப்பு வயது வரம்பு, மாற்றுத்திறன்/வருமானச் சான்று, தொழில் சாத்தியம், தேவைப்பட்டால் நெருங்கிய உறவினர் இணைப் பயனாளர் வழியை உறுதி செய்யவும்."
    ],
    "hi": [
      "रोजगार कार्यालय से लागू प्रशिक्षण या ऋण घटक पूछें; ऋण हेतु सरकारी फॉर्म लें।",
      "वर्तमान आयु, दिव्यांगता/आय प्रमाण, परियोजना व्यवहार्यता और जरूरत पर निकट संबंधी सह-लाभार्थी मार्ग जाँचें।"
    ]
  },
  "verification": {
    "en": "Disability registration and current loan age rule (official pages differ), family income, project viability and co-beneficiary conditions",
    "ta": "மாற்றுத்திறன் பதிவு, நடப்பு வயது விதி (அரசு பக்கங்கள் வேறுபடும்), வருமானம், தொழில் சாத்தியம், இணைப் பயனாளர் விதி",
    "hi": "दिव्यांगता पंजीकरण, वर्तमान आयु नियम (आधिकारिक पृष्ठ अलग), आय, परियोजना व्यवहार्यता व सह-लाभार्थी शर्तें"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "kl-navajeevan",
  "state": "kerala",
  "category": "employment",
  "criteria": {
    "minAge": 50,
    "maxAge": 65,
    "occupation": [
      "unemployed",
      "senior_citizen"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://spb.kerala.gov.in/sites/default/files/2026-01/ER%202025%20Volume1%20Eng%20final.pdf#page=424",
  "statusSourceUrl": "https://spb.kerala.gov.in/sites/default/files/2026-01/ER%202025%20Volume1%20Eng%20final.pdf#page=424",
  "documentsSourceUrl": "https://employment.kerala.gov.in/wp-content/uploads/2021/01/U1-Navajeevan-Application-Form-dtd-18-11-2020-NEW.pdf#page=1",
  "documentEvidence": "partial",
  "documentsSourceSection": "Department application guidance; confirm current enclosures",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "navajeevan",
    "kerala senior self employment"
  ],
  "name": {
    "en": "Kerala Navajeevan senior self-employment",
    "ta": "கேரளா நவஜீவன் மூத்தோர் சுயதொழில்",
    "hi": "केरल नवजीवन वरिष्ठ स्वरोजगार"
  },
  "description": {
    "en": "Registered senior applicants aged 50–65 can seek self-employment bank loan up to ₹50,000; 25% reimbursement subsidy capped at ₹12,500 in the Kerala Economic Review 2025. Current intake and full rules need confirmation.",
    "ta": "வேலைவாய்ப்பு பதிவு செய்த 50–65 வயதினர் சுயதொழில் வங்கிக் கடன் ₹50,000 வரை கோரலாம்; கேரள பொருளாதார ஆய்வு 2025 படி 25% மானியம் அதிகபட்சம் ₹12,500. நடப்பு விண்ணப்பம், முழு விதிகளை உறுதி செய்யவும்.",
    "hi": "पंजीकृत 50–65 वर्ष के वरिष्ठ स्वरोजगार हेतु बैंक ऋण ₹50,000 तक माँग सकते हैं; केरल आर्थिक समीक्षा 2025 में 25% सब्सिडी अधिकतम ₹12,500। वर्तमान आवेदन और पूरी शर्तें जाँचें।"
  },
  "documents": {
    "en": [
      "Department Navajeevan application form",
      "Live Employment Exchange registration and age verification",
      "Confirm project, family/individual income rules, current bank records and prescribed enclosures with the Employment Exchange; full list not confirmed"
    ],
    "ta": [
      "துறை நவஜீவன் விண்ணப்பம்",
      "நடப்பு வேலைவாய்ப்பு பதிவு மற்றும் வயது உறுதிப்படுத்தல்",
      "தொழில், குடும்ப/தனிநபர் வருமான விதி, வங்கி விவரம், நடப்பு இணைப்புகளை அலுவலகத்தில் உறுதிசெய்யவும்; முழுப் பட்டியல் உறுதியில்லை"
    ],
    "hi": [
      "विभाग नवजीवन आवेदन फॉर्म",
      "लाइव रोजगार पंजीकरण और आयु सत्यापन",
      "परियोजना, परिवार/व्यक्तिगत आय नियम, बैंक विवरण और वर्तमान संलग्नक कार्यालय से जाँचें; पूरी सूची अपुष्ट"
    ]
  },
  "apply": {
    "en": [
      "Download the listed Navajeevan form and ask your registered Employment Exchange about current intake.",
      "Verify further eligibility, documents, project and lender sanction before considering the subsidy."
    ],
    "ta": [
      "பட்டியலிட்ட நவஜீவன் படிவம் பெற்று பதிவு செய்த அலுவலகத்தில் நடப்பு விண்ணப்பத்தை கேளுங்கள்.",
      "மானியம் கருதும் முன் கூடுதல் தகுதி, ஆவணங்கள், திட்டம், வங்கி ஒப்புதலை உறுதிசெய்யவும்."
    ],
    "hi": [
      "नवजीवन फॉर्म डाउनलोड कर पंजीकृत रोजगार कार्यालय से वर्तमान आवेदन पूछें।",
      "सब्सिडी से पहले अतिरिक्त पात्रता, प्रमाण, परियोजना और बैंक स्वीकृति जाँचें।"
    ]
  },
  "verification": {
    "en": "Live registration, unemployed status, current income and sanction rules, lender approval",
    "ta": "நடப்பு பதிவு, வேலையற்ற நிலை, நடப்பு வருமானம்/ஒப்புதல் விதிகள், வங்கி ஒப்புதல்",
    "hi": "लाइव पंजीकरण, बेरोजगार स्थिति, वर्तमान आय/स्वीकृति नियम और बैंक स्वीकृति"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "ka-yuva-nidhi",
  "state": "karnataka",
  "category": "employment",
  "criteria": {
    "occupation": [
      "unemployed"
    ]
  },
  "browseOnly": false,
  "officialUrl": "https://sevaone.karnataka.gov.in/",
  "statusSourceUrl": "https://cdn.s3waas.gov.in/s386b122d4358357d834a87ce618a55de0/uploads/2026/06/17809193916774.pdf#page=1",
  "documentsSourceUrl": "https://cdn.s3waas.gov.in/s386b122d4358357d834a87ce618a55de0/uploads/2026/06/17809193916774.pdf#page=1",
  "documentEvidence": "partial",
  "documentsSourceSection": "2026 district guarantee scheme note, Yuvanidhi application requirements",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "yuva nidhi",
    "yuvanidhi"
  ],
  "name": {
    "en": "Karnataka Yuva Nidhi",
    "ta": "கர்நாடகா யுவ நிதி",
    "hi": "कर्नाटक युवा निधि"
  },
  "description": {
    "en": "Unemployment allowance for eligible degree and diploma graduates: ₹3,000 or ₹1,500 monthly respectively, for up to two years or until employed. Passing cohort and six months of unemployment must be verified.",
    "ta": "தகுதியான பட்டம்/டிப்ளமோ முடித்த வேலையற்றோருக்கு முறையே ₹3,000/₹1,500 மாதம், அதிகபட்சம் இரண்டு ஆண்டுகள் அல்லது வேலை கிடைக்கும் வரை. தேர்ச்சி ஆண்டு மற்றும் ஆறு மாத வேலையின்மை உறுதி தேவை.",
    "hi": "पात्र बेरोजगार डिग्री/डिप्लोमा धारकों को क्रमशः ₹3,000/₹1,500 मासिक, अधिकतम दो वर्ष या नौकरी मिलने तक। उत्तीर्ण वर्ष व छह माह बेरोजगारी सत्यापित करें।"
  },
  "documents": {
    "en": [
      "SSLC/PUC marks cards",
      "Degree or diploma completion certificate",
      "Bank account details; confirm current domicile and unemployment declaration requirements at Seva Sindhu"
    ],
    "ta": [
      "SSLC/PUC மதிப்பெண் அட்டைகள்",
      "பட்டம் அல்லது டிப்ளமோ நிறைவுச் சான்று",
      "வங்கி விவரம்; இருப்பிடம் மற்றும் வேலையின்மை உறுதிமொழி விதிகளை சேவா சிந்துவில் உறுதி செய்யவும்"
    ],
    "hi": [
      "SSLC/PUC अंकपत्र",
      "डिग्री या डिप्लोमा पूर्णता प्रमाणपत्र",
      "बैंक विवरण; निवास व बेरोजगारी घोषणा की मौजूदा शर्तें सेवा सिंधु पर जाँचें"
    ]
  },
  "apply": {
    "en": [
      "Check the eligible passing year, six months without employment, and current intake with Seva Sindhu or the district skill office.",
      "Apply on the official portal with qualification and bank details if the service accepts applications. Do not claim while employed, self-employed or pursuing higher education."
    ],
    "ta": [
      "தகுதியான தேர்ச்சி ஆண்டு, ஆறு மாத வேலையின்மை, நடப்பு விண்ணப்பத்தை சேவா சிந்து அல்லது மாவட்ட திறன் அலுவலகத்தில் உறுதி செய்யவும்.",
      "அரசு தளம் விண்ணப்பம் ஏற்றால் கல்வி, வங்கி ஆதாரம் அளிக்கவும். வேலை, சுயதொழில் அல்லது உயர்கல்வியில் இருந்தால் கோர வேண்டாம்."
    ],
    "hi": [
      "पात्र उत्तीर्ण वर्ष, छह माह बेरोजगारी व वर्तमान आवेदन सेवा सिंधु या जिला कौशल कार्यालय से जाँचें।",
      "सेवा आवेदन स्वीकार करे तो योग्यता व बैंक विवरण आधिकारिक पोर्टल पर दें। नौकरी, स्वरोजगार या उच्च शिक्षा में दावा न करें।"
    ]
  },
  "verification": {
    "en": "Karnataka domicile, eligible passing cohort, six months unemployed, no employment/self-employment or higher study and official verification",
    "ta": "கர்நாடக இருப்பிடம், தகுதியான தேர்ச்சி ஆண்டு, ஆறு மாத வேலையின்மை, வேலை/சுயதொழில்/உயர்கல்வி இல்லாமை, அரசு சரிபார்ப்பு",
    "hi": "कर्नाटक अधिवास, पात्र उत्तीर्ण वर्ष, छह माह बेरोजगारी, नौकरी/स्वरोजगार/उच्च शिक्षा नहीं और आधिकारिक सत्यापन"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "ka-anna-bhagya",
  "state": "karnataka",
  "category": "social",
  "criteria": {},
  "browseOnly": true,
  "officialUrl": "https://ahara.karnataka.gov.in/",
  "statusSourceUrl": "https://bengaluruurban.nic.in/en/scheme/anna-bhagya/",
  "documentsSourceUrl": "https://bengaluruurban.nic.in/en/scheme/anna-bhagya/",
  "documentEvidence": "partial",
  "documentsSourceSection": "Bengaluru Urban district: new ration card requirements (not a separate scheme document list)",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "anna bhagya",
    "annabhagya"
  ],
  "name": {
    "en": "Karnataka Anna Bhagya food support",
    "ta": "கர்நாடகா அன்ன பாக்யா உணவு உதவி",
    "hi": "कर्नाटक अन्न भाग्य खाद्य सहायता"
  },
  "description": {
    "en": "State food support for valid PHH/BPL and AAY ration-card households. The form of state top-up has changed over time; check the current allocation at the fair-price shop.",
    "ta": "செல்லுபடியாகும் PHH/BPL, AAY குடும்ப அட்டை குடும்பங்களுக்கு உணவு உதவி. மாநில கூடுதல் வழங்கல் மாறியுள்ளது; தற்போதைய ஒதுக்கீட்டை நியாயவிலைக் கடையில் உறுதி செய்யவும்.",
    "hi": "वैध PHH/BPL और AAY राशन कार्ड परिवारों को खाद्य सहायता। राज्य की अतिरिक्त आपूर्ति बदली है; वर्तमान आवंटन उचित मूल्य दुकान से जाँचें।"
  },
  "documents": {
    "en": [
      "Existing valid PHH/BPL or AAY ration card; check linked member record",
      "For a new ration card only: Karnataka residence/address proof",
      "For a new ration card only: family members’ Aadhaar and valid income certificate per district guidance; confirm fresh intake"
    ],
    "ta": [
      "செல்லுபடியாகும் PHH/BPL அல்லது AAY குடும்ப அட்டை; உறுப்பினர் பதிவைச் சரிபார்க்கவும்",
      "புதிய குடும்ப அட்டைக்கு மட்டும்: கர்நாடக இருப்பிட/முகவரி சான்று",
      "புதிய அட்டைக்கு மட்டும்: குடும்ப உறுப்பினர்கள் ஆதார், வருமானச் சான்று; புதிய விண்ணப்பம் உறுதி செய்யவும்"
    ],
    "hi": [
      "वैध PHH/BPL या AAY राशन कार्ड; सदस्य रिकॉर्ड जाँचें",
      "केवल नए राशन कार्ड हेतु: कर्नाटक निवास/पता प्रमाण",
      "केवल नए कार्ड हेतु: परिवार सदस्यों का आधार व आय प्रमाण; नया आवेदन खुला है या नहीं जाँचें"
    ]
  },
  "apply": {
    "en": [
      "Check existing PHH/AAY card and current allocation via Ahara or the ration shop; do not assume an income figure alone qualifies.",
      "If no qualifying card, check official new-card intake at Seva Sindhu/Karnataka One. For existing ration problems use 1967."
    ],
    "ta": [
      "ஆஹாரா அல்லது நியாயவிலைக் கடையில் PHH/AAY அட்டை, நடப்பு ஒதுக்கீடு உறுதி செய்யவும்; வருமானத்தால் மட்டும் தகுதி இல்லை.",
      "தகுதி அட்டை இல்லையெனில் சேவா சிந்து/கர்நாடகா ஒன் மையத்தில் புதிய அட்டை விண்ணப்பம் உறுதி செய்யவும். ரேஷன் பிரச்சினைக்கு 1967."
    ],
    "hi": [
      "आहारा या राशन दुकान से PHH/AAY कार्ड व आवंटन जाँचें; केवल आय से पात्रता न मानें।",
      "पात्र कार्ड नहीं तो सेवा सिंधु/कर्नाटक वन से नया कार्ड आवेदन जाँचें। राशन समस्या हेतु 1967।"
    ]
  },
  "verification": {
    "en": "Valid PHH or AAY card, current ration allocation and official household record; not a guaranteed new card",
    "ta": "செல்லுபடியாகும் PHH/AAY அட்டை, நடப்பு ஒதுக்கீடு, அரசு குடும்ப பதிவு; புதிய அட்டை உத்தரவாதம் இல்லை",
    "hi": "वैध PHH/AAY कार्ड, वर्तमान आवंटन व आधिकारिक पारिवारिक रिकॉर्ड; नया कार्ड सुनिश्चित नहीं"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "ka-udyogini",
  "state": "karnataka",
  "category": "business",
  "criteria": {
    "gender": "female"
  },
  "browseOnly": true,
  "officialUrl": "https://bangalorerural.nic.in/en/karnataka-state-women-development-corporation/",
  "statusSourceUrl": "https://web.umang.gov.in/landing/scheme/detail/udyogini-scheme_us.html",
  "documentsSourceUrl": "https://web.umang.gov.in/landing/scheme/detail/udyogini-scheme_us.html",
  "documentEvidence": "partial",
  "documentsSourceSection": "UMANG scheme checklist; old district and newer portal criteria conflict",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "udyogini",
    "women business subsidy karnataka"
  ],
  "name": {
    "en": "Karnataka Udyogini enterprise support",
    "ta": "கர்நாடகா உத்யோகினி தொழில் உதவி",
    "hi": "कर्नाटक उद्योगिनी उद्यम सहायता"
  },
  "description": {
    "en": "Bank-linked subsidy and entrepreneurship training for eligible women. Official sources differ on age, income and general-category subsidy; current KSWDC rules and bank approval are required.",
    "ta": "தகுதியான பெண்களுக்கு வங்கிக் கடன் மானியம், தொழில் பயிற்சி. வயது, வருமானம், பொதுப்பிரிவு மானியத்தில் அரசு ஆதாரங்கள் வேறுபடுகின்றன; நடப்பு KSWDC விதி மற்றும் வங்கி ஒப்புதல் தேவை.",
    "hi": "पात्र महिलाओं के लिए बैंक ऋण सब्सिडी व उद्यम प्रशिक्षण। आधिकारिक स्रोतों में आयु, आय व सामान्य श्रेणी सब्सिडी अलग हैं; वर्तमान KSWDC नियम व बैंक स्वीकृति जरूरी।"
  },
  "documents": {
    "en": [
      "Three passport photographs and ration card or voter ID",
      "Family annual income certificate; community certificate for SC/ST where applicable",
      "Business DPR, training/experience certificate and machinery/equipment quotations"
    ],
    "ta": [
      "மூன்று புகைப்படம், குடும்ப அட்டை அல்லது வாக்காளர் அட்டை",
      "குடும்ப ஆண்டு வருமானச் சான்று; SC/ST பொருந்தினால் சமூகச் சான்று",
      "தொழில் திட்ட அறிக்கை, பயிற்சி/அனுபவச் சான்று, இயந்திர விலைப்புள்ளி"
    ],
    "hi": [
      "तीन पासपोर्ट फोटो, राशन कार्ड या मतदाता ID",
      "पारिवारिक वार्षिक आय प्रमाण; SC/ST हेतु जाति प्रमाण",
      "व्यवसाय DPR, प्रशिक्षण/अनुभव प्रमाण व मशीनरी कोटेशन"
    ]
  },
  "apply": {
    "en": [
      "Ask district Women and Child Development/KSWDC office for current category, age, income and subsidy rules and intake.",
      "Prepare activity proposal and documents; proceed with bank assessment and prescribed EDP training if selected."
    ],
    "ta": [
      "மாவட்ட மகளிர் குழந்தைகள் மேம்பாடு/KSWDC அலுவலகத்தில் நடப்பு பிரிவு, வயது, வருமானம், மானியம் மற்றும் விண்ணப்பம் உறுதி செய்யவும்.",
      "தொழில் திட்டம், ஆவணங்களைத் தயார் செய்து தேர்வானால் வங்கி மதிப்பீடு, தொழில் பயிற்சி முடிக்கவும்."
    ],
    "hi": [
      "जिला महिला एवं बाल विकास/KSWDC कार्यालय से वर्तमान श्रेणी, आयु, आय, सब्सिडी व आवेदन जाँचें।",
      "प्रस्ताव व प्रमाण तैयार करें; चयन पर बैंक मूल्यांकन और EDP प्रशिक्षण पूरा करें।"
    ]
  },
  "verification": {
    "en": "Do not resolve conflicting official thresholds automatically; bank sanction, category and current corporation rules",
    "ta": "மாறுபட்ட அரசு வரம்புகளை தானாகத் தீர்மானிக்க வேண்டாம்; வங்கி ஒப்புதல், பிரிவு, நடப்பு கழக விதி",
    "hi": "विरोधी आधिकारिक सीमाएँ स्वतः तय न करें; बैंक स्वीकृति, श्रेणी और वर्तमान निगम नियम"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "kl-old-age-pension",
  "state": "kerala",
  "category": "social",
  "criteria": {
    "minAge": 60,
    "maxAnnualIncome": 100000
  },
  "browseOnly": false,
  "officialUrl": "https://welfarepension.lsgkerala.gov.in/",
  "statusSourceUrl": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=2",
  "documentsSourceUrl": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
  "documentEvidence": "partial",
  "documentsSourceSection": "Chempu category-specific e-filing checklist; confirm current local-body enclosures",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "kerala old age pension",
    "kerala ignoaps"
  ],
  "name": {
    "en": "Kerala old age pension (IGNOAPS)",
    "ta": "கேரளா முதியோர் ஓய்வூதியம்",
    "hi": "केरल वृद्धावस्था पेंशन"
  },
  "description": {
    "en": "Sevana lists ₹2,000/month for qualifying destitute residents aged 60+; family income up to ₹1 lakh and residence/asset restrictions apply.",
    "ta": "தகுதியான 60+ ஆதரவற்றோருக்கு ₹2,000 மாதம்; குடும்ப வருமானம் ₹1 லட்சம் வரை, இருப்பிடம்/சொத்து விதிகள் பொருந்தும்.",
    "hi": "पात्र निराश्रित 60+ को ₹2,000 मासिक; परिवार आय ₹1 लाख तक व निवास/संपत्ति नियम लागू।"
  },
  "documents": {
    "en": [
      "Age proof: school record, birth certificate, driving licence or passport",
      "Ration card or other permanent-residence evidence",
      "Village Officer family income certificate",
      "Aadhaar copy per e-filing requirements",
      "Bank passbook, phone number and photo for e-filing verification"
    ],
    "ta": [
      "வயதுச் சான்று: பள்ளிப் பதிவு, பிறப்புச் சான்று, ஓட்டுநர் உரிமம் அல்லது கடவுச்சீட்டு",
      "குடும்ப அட்டை அல்லது நிரந்தர இருப்பிடச் சான்று",
      "கிராம அலுவலர் குடும்ப வருமானச் சான்று",
      "e-Filing விதிப்படி ஆதார் நகல்",
      "e-Filing சரிபார்ப்புக்கு வங்கிப் புத்தகம், தொலைபேசி எண், புகைப்படம்"
    ],
    "hi": [
      "आयु प्रमाण: स्कूल रिकॉर्ड, जन्म प्रमाण, ड्राइविंग लाइसेंस या पासपोर्ट",
      "राशन कार्ड या अन्य स्थायी निवास प्रमाण",
      "ग्राम अधिकारी का पारिवारिक आय प्रमाण",
      "ई-फाइलिंग अनुसार आधार प्रति",
      "ई-फाइलिंग सत्यापन हेतु बैंक पासबुक, मोबाइल व फोटो"
    ]
  },
  "apply": {
    "en": [
      "Register or sign in on Sevana e-Filing. Select the correct pension category and local body for permanent residence.",
      "Submit the prescribed category documents to the local authority. Confirm current additional conditions and review; sanction is not guaranteed."
    ],
    "ta": [
      "சேவனா e-Filing தளத்தில் பதிவு/உள்நுழைந்து நிரந்தர வசிப்பிட உள்ளாட்சி, சரியான ஓய்வூதிய வகையைத் தேர்வு செய்யவும்.",
      "குறிப்பிட்ட பிரிவு ஆவணங்களை உள்ளாட்சிக்கு அளித்து நடப்பு கூடுதல் நிபந்தனைகள், ஆய்வை உறுதி செய்யவும்; ஒப்புதல் உத்தரவாதம் இல்லை."
    ],
    "hi": [
      "सेवना ई-फाइलिंग में पंजीकरण/लॉगिन करें; स्थायी निवास का स्थानीय निकाय और सही पेंशन श्रेणी चुनें।",
      "श्रेणी के निर्धारित प्रमाण स्थानीय निकाय को दें; वर्तमान अतिरिक्त शर्तें व जाँच की पुष्टि करें; मंजूरी सुनिश्चित नहीं।"
    ]
  },
  "verification": {
    "en": "Age 60+, destitution, annual family income at most ₹1 lakh and continuous Kerala residence for at least three years; Check government/service pensions and permitted exceptions, tax status, land/vehicle/household asset limits, destitution and other pension rules.",
    "ta": "60+ வயது, ஆதரவற்ற நிலை, ஆண்டு குடும்ப வருமானம் ₹1 லட்சம் வரை, தொடர்ந்து மூன்று ஆண்டு கேரள வசிப்பு; அரசு/பணி ஓய்வூதியம், விதிவிலக்குகள், வரி, நிலம்/வாகனம்/வீட்டு சொத்து வரம்பு, ஆதரவற்ற நிலை மற்றும் பிற ஓய்வூதிய விதிகளை உறுதி செய்யவும்.",
    "hi": "60+ आयु, निराश्रित स्थिति, पारिवारिक आय ₹1 लाख तक व लगातार कम से कम तीन वर्ष केरल निवास; सरकारी/सेवा पेंशन व अपवाद, कर, भूमि/वाहन/आवास संपत्ति सीमा, निराश्रित स्थिति व अन्य पेंशन नियम जाँचें।"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "kl-widow-pension",
  "state": "kerala",
  "category": "women",
  "criteria": {
    "gender": "female",
    "maxAnnualIncome": 100000
  },
  "browseOnly": true,
  "officialUrl": "https://welfarepension.lsgkerala.gov.in/",
  "statusSourceUrl": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=6",
  "documentsSourceUrl": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
  "documentEvidence": "partial",
  "documentsSourceSection": "Chempu category-specific e-filing checklist; confirm current local-body enclosures",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "kerala widow pension",
    "kerala ignwps"
  ],
  "name": {
    "en": "Kerala widow pension (IGNWPS)",
    "ta": "கேரளா விதவை ஓய்வூதியம்",
    "hi": "केरल विधवा पेंशन"
  },
  "description": {
    "en": "₹2,000 monthly listed for eligible widows or other specified long-term missing/deserted-spouse cases, subject to income and status verification.",
    "ta": "தகுதியான விதவை அல்லது குறிப்பிட்ட நீண்டகால காணாமல் போன/கைவிடப்பட்ட துணைவர் நிலைக்கு ₹2,000 மாதம்; வருமானம், நிலை உறுதி தேவை.",
    "hi": "पात्र विधवा या निर्दिष्ट लंबे समय से लापता/परित्यक्त पति मामलों में ₹2,000 मासिक; आय व स्थिति सत्यापन जरूरी।"
  },
  "documents": {
    "en": [
      "Husband’s death certificate for widow route",
      "Village Officer certificate for the qualifying missing/deserted-spouse route, where applicable; verify non-remarriage evidence",
      "Ration card or other permanent-residence evidence",
      "Village Officer family income certificate",
      "Aadhaar copy per e-filing requirements",
      "Bank passbook, phone number and photo for e-filing verification"
    ],
    "ta": [
      "விதவை வழிக்கு கணவர் இறப்புச் சான்று",
      "பொருந்தும் காணாமல் போன/கைவிடப்பட்ட துணைவர் வழிக்கு கிராம அலுவலர் சான்று; மறுமணம் செய்யாத ஆதாரம் உறுதி",
      "குடும்ப அட்டை அல்லது நிரந்தர இருப்பிடச் சான்று",
      "கிராம அலுவலர் குடும்ப வருமானச் சான்று",
      "e-Filing விதிப்படி ஆதார் நகல்",
      "e-Filing சரிபார்ப்புக்கு வங்கிப் புத்தகம், தொலைபேசி எண், புகைப்படம்"
    ],
    "hi": [
      "विधवा मार्ग हेतु पति का मृत्यु प्रमाण",
      "लागू लापता/परित्यक्त पति मार्ग हेतु ग्राम अधिकारी प्रमाण; गैर-पुनर्विवाह प्रमाण जाँचें",
      "राशन कार्ड या अन्य स्थायी निवास प्रमाण",
      "ग्राम अधिकारी का पारिवारिक आय प्रमाण",
      "ई-फाइलिंग अनुसार आधार प्रति",
      "ई-फाइलिंग सत्यापन हेतु बैंक पासबुक, मोबाइल व फोटो"
    ]
  },
  "apply": {
    "en": [
      "Register or sign in on Sevana e-Filing. Select the correct pension category and local body for permanent residence.",
      "Submit the prescribed category documents to the local authority. Confirm current additional conditions and review; sanction is not guaranteed."
    ],
    "ta": [
      "சேவனா e-Filing தளத்தில் பதிவு/உள்நுழைந்து நிரந்தர வசிப்பிட உள்ளாட்சி, சரியான ஓய்வூதிய வகையைத் தேர்வு செய்யவும்.",
      "குறிப்பிட்ட பிரிவு ஆவணங்களை உள்ளாட்சிக்கு அளித்து நடப்பு கூடுதல் நிபந்தனைகள், ஆய்வை உறுதி செய்யவும்; ஒப்புதல் உத்தரவாதம் இல்லை."
    ],
    "hi": [
      "सेवना ई-फाइलिंग में पंजीकरण/लॉगिन करें; स्थायी निवास का स्थानीय निकाय और सही पेंशन श्रेणी चुनें।",
      "श्रेणी के निर्धारित प्रमाण स्थानीय निकाय को दें; वर्तमान अतिरिक्त शर्तें व जाँच की पुष्टि करें; मंजूरी सुनिश्चित नहीं।"
    ]
  },
  "verification": {
    "en": "Widow not remarried; official routes also cover husband missing over seven years or women above 50 deserted over seven years. Annual family income at most ₹1 lakh. Sevana lists two years residence while Chempu lists three; confirm current rule.",
    "ta": "மறுமணம் செய்யாத விதவை; கணவர் ஏழு ஆண்டுகளுக்கு மேலாக காணவில்லை அல்லது 50 வயதுக்கு மேல் ஏழு ஆண்டுகளுக்கு மேலாக கைவிடப்பட்ட பெண் வழியும் உண்டு. வருமானம் ₹1 லட்சம் வரை. சேவனா இரண்டு ஆண்டு, செம்பு மூன்று ஆண்டு வசிப்பு என வேறுபடுகிறது.",
    "hi": "पुनर्विवाह न करने वाली विधवा; पति सात वर्ष से अधिक लापता या 50 से अधिक आयु में सात वर्ष से अधिक परित्यक्त महिला का मार्ग। आय ₹1 लाख तक। सेवना दो वर्ष, चेम्पु तीन वर्ष निवास बताता है; वर्तमान नियम जाँचें।"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "kl-disability-pension",
  "state": "kerala",
  "category": "health",
  "criteria": {
    "maxAnnualIncome": 100000
  },
  "browseOnly": true,
  "officialUrl": "https://welfarepension.lsgkerala.gov.in/",
  "statusSourceUrl": "https://welfarepension.lsgkerala.gov.in/fAQsEng.aspx?pentypeid=3",
  "documentsSourceUrl": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
  "documentEvidence": "partial",
  "documentsSourceSection": "Chempu category-specific e-filing checklist; confirm current local-body enclosures",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "kerala disability pension",
    "kerala igndps"
  ],
  "name": {
    "en": "Kerala disability pension (IGNDPS)",
    "ta": "கேரளா மாற்றுத்திறனாளி ஓய்வூதியம்",
    "hi": "केरल दिव्यांगता पेंशन"
  },
  "description": {
    "en": "₹2,000 per month listed for qualifying persons with disabilities. Kerala FAQ states no age limit, but official disability, income and other pension rules apply.",
    "ta": "தகுதியான மாற்றுத்திறனாளிக்கு ₹2,000 மாதம். கேரள FAQ வயது வரம்பில்லை என்கிறது; அரசு மாற்றுத்திறன், வருமானம், பிற ஓய்வூதிய விதிகள் பொருந்தும்.",
    "hi": "पात्र दिव्यांग व्यक्ति हेतु ₹2,000 मासिक। केरल FAQ में आयु सीमा नहीं, लेकिन दिव्यांगता, आय एवं अन्य पेंशन नियम लागू।"
  },
  "documents": {
    "en": [
      "Prescribed disability pension application",
      "Applicable medical certificate Form V, VI or VII under RPwD Rules 2017; confirm accepted disability ID/UDID",
      "Ration card or other permanent-residence evidence",
      "Village Officer family income certificate",
      "Aadhaar copy per e-filing requirements",
      "Bank passbook, phone number and photo for e-filing verification"
    ],
    "ta": [
      "உரிய மாற்றுத்திறன் ஓய்வூதியப் படிவம்",
      "RPwD 2017 விதிப்படி மருத்துவ படிவம் V, VI அல்லது VII; ஏற்கப்படும் UDID/மாற்றுத்திறன் அடையாளம் உறுதி",
      "குடும்ப அட்டை அல்லது நிரந்தர இருப்பிடச் சான்று",
      "கிராம அலுவலர் குடும்ப வருமானச் சான்று",
      "e-Filing விதிப்படி ஆதார் நகல்",
      "e-Filing சரிபார்ப்புக்கு வங்கிப் புத்தகம், தொலைபேசி எண், புகைப்படம்"
    ],
    "hi": [
      "निर्धारित दिव्यांग पेंशन आवेदन",
      "RPwD नियम 2017 अनुसार चिकित्सा फॉर्म V, VI या VII; स्वीकृत UDID/दिव्यांग ID जाँचें",
      "राशन कार्ड या अन्य स्थायी निवास प्रमाण",
      "ग्राम अधिकारी का पारिवारिक आय प्रमाण",
      "ई-फाइलिंग अनुसार आधार प्रति",
      "ई-फाइलिंग सत्यापन हेतु बैंक पासबुक, मोबाइल व फोटो"
    ]
  },
  "apply": {
    "en": [
      "Register or sign in on Sevana e-Filing. Select the correct pension category and local body for permanent residence.",
      "Submit the prescribed category documents to the local authority. Confirm current additional conditions and review; sanction is not guaranteed."
    ],
    "ta": [
      "சேவனா e-Filing தளத்தில் பதிவு/உள்நுழைந்து நிரந்தர வசிப்பிட உள்ளாட்சி, சரியான ஓய்வூதிய வகையைத் தேர்வு செய்யவும்.",
      "குறிப்பிட்ட பிரிவு ஆவணங்களை உள்ளாட்சிக்கு அளித்து நடப்பு கூடுதல் நிபந்தனைகள், ஆய்வை உறுதி செய்யவும்; ஒப்புதல் உத்தரவாதம் இல்லை."
    ],
    "hi": [
      "सेवना ई-फाइलिंग में पंजीकरण/लॉगिन करें; स्थायी निवास का स्थानीय निकाय और सही पेंशन श्रेणी चुनें।",
      "श्रेणी के निर्धारित प्रमाण स्थानीय निकाय को दें; वर्तमान अतिरिक्त शर्तें व जाँच की पुष्टि करें; मंजूरी सुनिश्चित नहीं।"
    ]
  },
  "verification": {
    "en": "No age limit per Kerala Sevana; destitution, family income up to ₹1 lakh, medical certification and other pension limits apply. Do not infer disability from occupation. Check government/service pensions and permitted exceptions, tax status, land/vehicle/household asset limits, destitution and other pension rules.",
    "ta": "கேரள சேவனாவில் வயது வரம்பில்லை; ஆதரவற்ற நிலை, வருமானம் ₹1 லட்சம் வரை, மருத்துவச் சான்று, பிற ஓய்வூதிய வரம்புகள். தொழிலிலிருந்து மாற்றுத்திறனை ஊகிக்க வேண்டாம். அரசு/பணி ஓய்வூதியம், விதிவிலக்குகள், வரி, நிலம்/வாகனம்/வீட்டு சொத்து வரம்பு, ஆதரவற்ற நிலை மற்றும் பிற ஓய்வூதிய விதிகளை உறுதி செய்யவும்.",
    "hi": "केरल सेवना में आयु सीमा नहीं; निराश्रित स्थिति, आय ₹1 लाख तक, चिकित्सा प्रमाण व अन्य पेंशन सीमा। पेशे से दिव्यांगता न मानें। सरकारी/सेवा पेंशन व अपवाद, कर, भूमि/वाहन/आवास संपत्ति सीमा, निराश्रित स्थिति व अन्य पेंशन नियम जाँचें।"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "kl-unmarried-women-pension",
  "state": "kerala",
  "category": "women",
  "criteria": {
    "gender": "female",
    "minAge": 50,
    "maxAnnualIncome": 100000
  },
  "browseOnly": true,
  "officialUrl": "https://welfarepension.lsgkerala.gov.in/",
  "statusSourceUrl": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
  "documentsSourceUrl": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
  "documentEvidence": "partial",
  "documentsSourceSection": "Chempu category-specific e-filing checklist; confirm current local-body enclosures",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "kerala unmarried women pension",
    "kerala unmarried pension"
  ],
  "name": {
    "en": "Kerala unmarried women pension (50+)",
    "ta": "கேரளா 50+ திருமணமாகாத பெண்கள் ஓய்வூதியம்",
    "hi": "केरल अविवाहित महिला पेंशन (50+)"
  },
  "description": {
    "en": "₹2,000 monthly listed in Sevana for qualifying unmarried Kerala women aged 50+, with family income up to ₹1 lakh and other restrictions.",
    "ta": "தகுதியான கேரள 50+ திருமணமாகாத பெண்களுக்கு சேவனாவில் ₹2,000 மாதம்; வருமானம் ₹1 லட்சம் வரை மற்றும் பிற விதிகள்.",
    "hi": "पात्र 50+ अविवाहित केरल महिलाओं हेतु सेवना में ₹2,000 मासिक; आय ₹1 लाख तक व अन्य शर्तें।"
  },
  "documents": {
    "en": [
      "Village Officer unmarried-status certificate",
      "Age proof: school record, birth certificate, driving licence or passport",
      "Ration card or other permanent-residence evidence",
      "Village Officer family income certificate",
      "Aadhaar copy per e-filing requirements",
      "Bank passbook, phone number and photo for e-filing verification"
    ],
    "ta": [
      "திருமணமாகாத நிலைக்கான கிராம அலுவலர் சான்று",
      "வயதுச் சான்று: பள்ளிப் பதிவு, பிறப்புச் சான்று, ஓட்டுநர் உரிமம் அல்லது கடவுச்சீட்டு",
      "குடும்ப அட்டை அல்லது நிரந்தர இருப்பிடச் சான்று",
      "கிராம அலுவலர் குடும்ப வருமானச் சான்று",
      "e-Filing விதிப்படி ஆதார் நகல்",
      "e-Filing சரிபார்ப்புக்கு வங்கிப் புத்தகம், தொலைபேசி எண், புகைப்படம்"
    ],
    "hi": [
      "ग्राम अधिकारी का अविवाहित स्थिति प्रमाण",
      "आयु प्रमाण: स्कूल रिकॉर्ड, जन्म प्रमाण, ड्राइविंग लाइसेंस या पासपोर्ट",
      "राशन कार्ड या अन्य स्थायी निवास प्रमाण",
      "ग्राम अधिकारी का पारिवारिक आय प्रमाण",
      "ई-फाइलिंग अनुसार आधार प्रति",
      "ई-फाइलिंग सत्यापन हेतु बैंक पासबुक, मोबाइल व फोटो"
    ]
  },
  "apply": {
    "en": [
      "Register or sign in on Sevana e-Filing. Select the correct pension category and local body for permanent residence.",
      "Submit the prescribed category documents to the local authority. Confirm current additional conditions and review; sanction is not guaranteed."
    ],
    "ta": [
      "சேவனா e-Filing தளத்தில் பதிவு/உள்நுழைந்து நிரந்தர வசிப்பிட உள்ளாட்சி, சரியான ஓய்வூதிய வகையைத் தேர்வு செய்யவும்.",
      "குறிப்பிட்ட பிரிவு ஆவணங்களை உள்ளாட்சிக்கு அளித்து நடப்பு கூடுதல் நிபந்தனைகள், ஆய்வை உறுதி செய்யவும்; ஒப்புதல் உத்தரவாதம் இல்லை."
    ],
    "hi": [
      "सेवना ई-फाइलिंग में पंजीकरण/लॉगिन करें; स्थायी निवास का स्थानीय निकाय और सही पेंशन श्रेणी चुनें।",
      "श्रेणी के निर्धारित प्रमाण स्थानीय निकाय को दें; वर्तमान अतिरिक्त शर्तें व जाँच की पुष्टि करें; मंजूरी सुनिश्चित नहीं।"
    ]
  },
  "verification": {
    "en": "Age 50 or above, permanent Kerala residence, unmarried status and family income at most ₹1 lakh. Check government/service pensions and permitted exceptions, tax status, land/vehicle/household asset limits, destitution and other pension rules.",
    "ta": "50+ வயது, நிரந்தர கேரள வசிப்பு, திருமணமாகாத நிலை, வருமானம் ₹1 லட்சம் வரை. அரசு/பணி ஓய்வூதியம், விதிவிலக்குகள், வரி, நிலம்/வாகனம்/வீட்டு சொத்து வரம்பு, ஆதரவற்ற நிலை மற்றும் பிற ஓய்வூதிய விதிகளை உறுதி செய்யவும்.",
    "hi": "50+ आयु, स्थायी केरल निवास, अविवाहित स्थिति, आय ₹1 लाख तक। सरकारी/सेवा पेंशन व अपवाद, कर, भूमि/वाहन/आवास संपत्ति सीमा, निराश्रित स्थिति व अन्य पेंशन नियम जाँचें।"
  },
  "verifiedOn": "2026-12-29"
},
{
  "id": "kl-agricultural-labour-pension",
  "state": "kerala",
  "category": "social",
  "criteria": {
    "minAge": 60,
    "maxAnnualIncome": 100000
  },
  "browseOnly": true,
  "officialUrl": "https://welfarepension.lsgkerala.gov.in/",
  "statusSourceUrl": "https://welfarepension.lsgkerala.gov.in/FAQsEng.aspx?pentypeid=1",
  "documentsSourceUrl": "https://chempupanchayat.lsgkerala.gov.in/en/node/116",
  "documentEvidence": "partial",
  "documentsSourceSection": "Chempu category-specific e-filing checklist; confirm current local-body enclosures",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "kerala agricultural labour pension",
    "kerala agricultural worker pension"
  ],
  "name": {
    "en": "Kerala agricultural labour pension",
    "ta": "கேரளா விவசாயத் தொழிலாளர் ஓய்வூதியம்",
    "hi": "केरल कृषि मजदूर पेंशन"
  },
  "description": {
    "en": "₹2,000 monthly listed for eligible agricultural labourers aged 60+, with work history, Kerala residence, welfare fund and household conditions. Not a pension for every farmer.",
    "ta": "தகுதியான 60+ விவசாயத் தொழிலாளிக்கு ₹2,000 மாதம்; பணி வரலாறு, கேரள வசிப்பு, நலநிதி மற்றும் குடும்ப விதிகள். ஒவ்வொரு விவசாயிக்கும் அல்ல.",
    "hi": "पात्र 60+ कृषि मजदूर हेतु ₹2,000 मासिक; कार्य इतिहास, केरल निवास, कल्याण निधि व परिवार नियम। प्रत्येक किसान हेतु नहीं।"
  },
  "documents": {
    "en": [
      "Agricultural Workers Welfare Fund Board relieving certificate",
      "Annexure-25 self-declaration on tax, service pension and land, with applicable exemptions",
      "Age proof: school record, birth certificate, driving licence or passport",
      "Ration card or other permanent-residence evidence",
      "Village Officer family income certificate",
      "Aadhaar copy per e-filing requirements",
      "Bank passbook, phone number and photo for e-filing verification"
    ],
    "ta": [
      "விவசாயத் தொழிலாளர் நலநிதி வாரிய விடுவிப்புச் சான்று",
      "வரி, பணி ஓய்வூதியம், நிலம் பற்றிய இணைப்பு-25 உறுதிமொழி, விதிவிலக்குகள்",
      "வயதுச் சான்று: பள்ளிப் பதிவு, பிறப்புச் சான்று, ஓட்டுநர் உரிமம் அல்லது கடவுச்சீட்டு",
      "குடும்ப அட்டை அல்லது நிரந்தர இருப்பிடச் சான்று",
      "கிராம அலுவலர் குடும்ப வருமானச் சான்று",
      "e-Filing விதிப்படி ஆதார் நகல்",
      "e-Filing சரிபார்ப்புக்கு வங்கிப் புத்தகம், தொலைபேசி எண், புகைப்படம்"
    ],
    "hi": [
      "कृषि मजदूर कल्याण निधि बोर्ड का मुक्ति प्रमाण",
      "कर, सेवा पेंशन व भूमि पर अनुबंध-25 स्वघोषणा, लागू छूट",
      "आयु प्रमाण: स्कूल रिकॉर्ड, जन्म प्रमाण, ड्राइविंग लाइसेंस या पासपोर्ट",
      "राशन कार्ड या अन्य स्थायी निवास प्रमाण",
      "ग्राम अधिकारी का पारिवारिक आय प्रमाण",
      "ई-फाइलिंग अनुसार आधार प्रति",
      "ई-फाइलिंग सत्यापन हेतु बैंक पासबुक, मोबाइल व फोटो"
    ]
  },
  "apply": {
    "en": [
      "Register or sign in on Sevana e-Filing. Select the correct pension category and local body for permanent residence.",
      "Submit the prescribed category documents to the local authority. Confirm current additional conditions and review; sanction is not guaranteed."
    ],
    "ta": [
      "சேவனா e-Filing தளத்தில் பதிவு/உள்நுழைந்து நிரந்தர வசிப்பிட உள்ளாட்சி, சரியான ஓய்வூதிய வகையைத் தேர்வு செய்யவும்.",
      "குறிப்பிட்ட பிரிவு ஆவணங்களை உள்ளாட்சிக்கு அளித்து நடப்பு கூடுதல் நிபந்தனைகள், ஆய்வை உறுதி செய்யவும்; ஒப்புதல் உத்தரவாதம் இல்லை."
    ],
    "hi": [
      "सेवना ई-फाइलिंग में पंजीकरण/लॉगिन करें; स्थायी निवास का स्थानीय निकाय और सही पेंशन श्रेणी चुनें।",
      "श्रेणी के निर्धारित प्रमाण स्थानीय निकाय को दें; वर्तमान अतिरिक्त शर्तें व जाँच की पुष्टि करें; मंजूरी सुनिश्चित नहीं।"
    ]
  },
  "verification": {
    "en": "Age 60+, family income at most ₹1 lakh, ten years in Kerala and ten years agricultural labour under landowners; plantation workers excluded. Check welfare fund membership and relieving certificate, not farmer occupation alone. Check government/service pensions and permitted exceptions, tax status, land/vehicle/household asset limits, destitution and other pension rules.",
    "ta": "60+ வயது, வருமானம் ₹1 லட்சம் வரை, கேரளாவில் 10 ஆண்டு வசிப்பு, நில உரிமையாளரிடம் 10 ஆண்டு விவசாய வேலை; தோட்டத் தொழிலாளர் விலக்கு. நலநிதி பதிவு/விடுவிப்புச் சான்று உறுதி. அரசு/பணி ஓய்வூதியம், விதிவிலக்குகள், வரி, நிலம்/வாகனம்/வீட்டு சொத்து வரம்பு, ஆதரவற்ற நிலை மற்றும் பிற ஓய்வூதிய விதிகளை உறுதி செய்யவும்.",
    "hi": "60+ आयु, आय ₹1 लाख तक, केरल में दस वर्ष निवास व भू-स्वामियों के तहत दस वर्ष कृषि मजदूरी; बागान मजदूर अपात्र। निधि सदस्यता/मुक्ति प्रमाण जाँचें। सरकारी/सेवा पेंशन व अपवाद, कर, भूमि/वाहन/आवास संपत्ति सीमा, निराश्रित स्थिति व अन्य पेंशन नियम जाँचें।"
  },
  "verifiedOn": "2026-12-29"
}
,
{
  "id": "vb-g-ram-g",
  "state": "central",
  "category": "employment",
  "criteria": {
    "minAge": 18,
    "residence": "rural"
  },
  "browseOnly": false,
  "officialUrl": "https://ncs.gov.in/viksitBharatScheme",
  "statusSourceUrl": "https://www.pib.gov.in/FaqDetails.aspx?ModuleId=4&NoteId=158511&lang=1&reg=6",
  "documentsSourceUrl": "https://ncs.gov.in/viksitBharatScheme",
  "documentEvidence": "partial",
  "documentsSourceSection": "NCS Required documents and PIB household registration FAQ; local checklist varies",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "vb g ram g",
    "viksit bharat gramin rozgar",
    "mgnrega",
    "nrega",
    "100 days work",
    "125 days work",
    "நூறு நாள் வேலை",
    "125 நாள் வேலை",
    "मनरेगा"
  ],
  "name": {
    "en": "VB-G RAM G Rural Wage Employment Guarantee",
    "ta": "VB-G RAM G ஊரக வேலை உறுதித் திட்டம்",
    "hi": "VB-G RAM G ग्रामीण मजदूरी रोजगार गारंटी"
  },
  "description": {
    "en": "From 1 July 2026, statutory 125 days of unskilled wage employment per eligible rural household in a financial year, replacing MGNREGA. Adult members must volunteer for work; wages and work availability follow official rules.",
    "ta": "1 ஜூலை 2026 முதல் MGNREGAக்கு பதில் தகுதியான கிராமக் குடும்பத்திற்கு நிதியாண்டில் 125 நாள் திறன் தேவையற்ற ஊதிய வேலை. 18+ உறுப்பினர் வேலை விருப்பம் தெரிவிக்க வேண்டும்; அரசு விதிப்படி.",
    "hi": "1 जुलाई 2026 से MGNREGA की जगह पात्र ग्रामीण परिवार को वित्त वर्ष में 125 दिन अकुशल मजदूरी कार्य की वैधानिक गारंटी। वयस्क काम हेतु इच्छुक हों; आधिकारिक नियम लागू।"
  },
  "documents": {
    "en": [
      "Names, ages and residential address of household members; residence proof for Gram Panchayat",
      "Existing e-KYC verified MGNREGA job card if held (remains valid during transition)",
      "Adult-member photos, bank/post-office details, Aadhaar if available and insurance details where requested; confirm local checklist"
    ],
    "ta": [
      "குடும்ப உறுப்பினர் பெயர், வயது, வசிப்பிட முகவரி; ஊராட்சிக்கு வசிப்பிட சான்று",
      "இருந்தால் e-KYC சரிபார்த்த பழைய MGNREGA வேலை அட்டை; மாற்றக் காலத்தில் செல்லும்",
      "கேட்கப்பட்டால் பெரியோர் புகைப்படம், வங்கி/அஞ்சலக விவரம், இருந்தால் ஆதார், காப்பீடு; உள்ளாட்சி பட்டியல் உறுதி"
    ],
    "hi": [
      "परिवार के नाम, आयु व निवास पता; ग्राम पंचायत के लिए निवास प्रमाण",
      "यदि है तो e-KYC सत्यापित पुराना MGNREGA जॉब कार्ड; संक्रमण में मान्य",
      "यदि मांगे जाएँ वयस्क फोटो, बैंक/डाकघर विवरण, उपलब्ध आधार व बीमा विवरण; स्थानीय सूची जाँचें"
    ]
  },
  "apply": {
    "en": [
      "Register at the Gram Panchayat with household details or use a still-valid verified old card.",
      "Demand work orally, in writing on Form 6, or through authorised digital route. Keep the dated receipt.",
      "Check work allocation and attendance; official MIS tracks wages and local office handles grievances."
    ],
    "ta": [
      "ஊராட்சியில் குடும்ப விவரங்களுடன் பதிவு அல்லது சரிபார்த்த செல்லுபடியான பழைய அட்டை பயன்படுத்தவும்.",
      "வாய்மொழி/எழுத்து Form 6/அனுமதித்த டிஜிட்டல் வழியில் வேலை கோரி தேதியிட்ட ரசீது வைத்துக்கொள்ளவும்.",
      "வேலை ஒதுக்கீடு, வருகை சரிபார்க்கவும்; அரசு MIS ஊதியம், உள்ளாட்சி குறைதீர்."
    ],
    "hi": [
      "ग्राम पंचायत में परिवार विवरण से पंजीकरण या मान्य सत्यापित पुराना कार्ड उपयोग करें।",
      "मौखिक, लिखित फॉर्म 6 या अधिकृत डिजिटल माध्यम से काम मांगें; दिनांकित रसीद रखें।",
      "काम आवंटन व हाजिरी जाँचें; आधिकारिक MIS मजदूरी व स्थानीय कार्यालय शिकायत।"
    ]
  },
  "verification": {
    "en": "Adult rural resident willing to undertake unskilled manual work; confirm household registration, remaining household days, demand and current local work availability. No income or occupation threshold.",
    "ta": "18+ கிராமவாசி திறன் தேவையற்ற உடல் வேலைக்கு விருப்பம்; குடும்பப் பதிவு, மீதமுள்ள வேலை நாட்கள், கோரிக்கை, உள்ளூர் வேலை உறுதி. வருமான/தொழில் வரம்பில்லை.",
    "hi": "वयस्क ग्रामीण निवासी अकुशल श्रम हेतु इच्छुक; परिवार पंजीकरण, शेष दिन, मांग व स्थानीय कार्य की पुष्टि। आय/व्यवसाय सीमा नहीं।"
  },
  "verifiedOn": "2026-12-29"
}
,
{
  "id": "tn-solar-pumpset",
  "state": "tamil_nadu",
  "category": "agriculture",
  "criteria": {
    "occupation": [
      "farmer"
    ]
  },
  "browseOnly": true,
  "officialUrl": "https://pmkusum.tn.gov.in/",
  "statusSourceUrl": "https://tnhorticulture.tn.gov.in/tnhorticulture/site_assets/site-pdfs/budget_speech/Agri-BS-English-2026.pdf#page=56",
  "documentsSourceUrl": "https://pmkusum.mnre.gov.in/assets/pdf/PM%20KUSUM%20FAQs%20-%20Revised_%20April%20%28Brand%29.pdf#page=8",
  "documentEvidence": "partial",
  "documentsSourceSection": "PM-KUSUM FAQ 20 and TN Charter scheme 21; exact local documents unconfirmed",
  "documentsChecked": "2026-12-29",
  "aliases": [
    "tn solar pumpset",
    "pm kusum tamil nadu",
    "solar powered pumpsets",
    "சூரிய சக்தி பம்புசெட்",
    "सौर पंप तमिलनाडु"
  ],
  "name": {
    "en": "Tamil Nadu Solar Powered Pumpsets Scheme (PM-KUSUM route)",
    "ta": "தமிழ்நாடு சூரியசக்தி பம்புசெட் திட்டம் (PM-KUSUM)",
    "hi": "तमिलनाडु सौर पंपसेट योजना (PM-KUSUM मार्ग)"
  },
  "description": {
    "en": "2026–27 state allocation for standalone 3–15 HP solar irrigation pumps for farmers with a reliable water source and no electric connection; subsidy 60–80% by category, capped at 7.5 HP equivalent above that size. All districts except Chennai. Fresh local intake unconfirmed.",
    "ta": "2026–27 நம்பகமான நீர் ஆதாரம், மின் இணைப்பு இல்லாத விவசாயிகளுக்கு 3–15 HP தனி சூரிய பம்பு; பிரிவுப்படி 60–80%, 7.5 HPக்கு மேல் அதே அளவு மானியம். சென்னை தவிர. நடப்பு விண்ணப்ப காலம் உறுதி இல்லை.",
    "hi": "2026–27 में विश्वसनीय जल स्रोत बिना बिजली कनेक्शन वाले किसान के लिए 3–15 HP स्वतंत्र सौर पंप; श्रेणी अनुसार 60–80%, 7.5 HP से ऊपर उसी स्तर की सब्सिडी। चेन्नई छोड़ जिले। नया आवेदन अपुष्ट।"
  },
  "documents": {
    "en": [
      "Identity and agricultural land records for the State Implementing Agency",
      "Proof of irrigation water source, current electricity connection status and safe-firka location or diesel-conversion eligibility; confirm exact local evidence",
      "Small/marginal farmer and SC/ST category proof only where claiming corresponding subsidy; department undertaking and assessed contribution if applicable"
    ],
    "ta": [
      "மாநில செயலாக்கத்துறைக்கு அடையாளம் மற்றும் விவசாய நில ஆவணங்கள்",
      "பாசன நீர் ஆதாரம், மின் இணைப்பு நிலை, பாதுகாப்பான குறுவட்டம் அல்லது டீசல் மாற்றத் தகுதி சான்று; சரியான உள்ளூர் ஆதாரம் உறுதி",
      "உரிய மானியம் கோரினால் சிறு/குறு விவசாயி, SC/ST சான்று; துறை உறுதிமொழி மற்றும் பொருந்தும் பங்களிப்பு"
    ],
    "hi": [
      "राज्य कार्यान्वयन एजेंसी हेतु पहचान और कृषि भूमि दस्तावेज़",
      "सिंचाई जल स्रोत, बिजली कनेक्शन स्थिति, सुरक्षित फिरका या डीजल परिवर्तन पात्रता का प्रमाण; स्थानीय दस्तावेज़ पुष्टि",
      "संबंधित सब्सिडी हेतु लघु/सीमांत किसान व SC/ST प्रमाण; विभागीय वचनपत्र और लागू योगदान"
    ]
  },
  "apply": {
    "en": [
      "Check current intake with Block/Revenue Division/District Agricultural Engineering office. Official charter lists pmkusum.tn.gov.in but direct portal check returned 503.",
      "Confirm eligible district, water source, electrical status, groundwater classification, pump size, category and documents. Do not pay an unofficial agent.",
      "Submit through official state route if intake available; department verifies and sanctions eligible capacity and contribution. No individual sanction or open slot is established."
    ],
    "ta": [
      "வட்டார/வருவாய் கோட்ட/மாவட்ட வேளாண் பொறியியல் அலுவலகத்தில் நடப்பு விண்ணப்பம் உறுதி. சாசனத்தில் pmkusum.tn.gov.in; நேரடி சோதனை 503.",
      "மாவட்டம், நீர், மின் இணைப்பு, நிலத்தடி நீர் வகை, பம்பு அளவு, பிரிவு, சான்று உறுதி. அங்கீகரிக்காதவருக்கு பணம் வேண்டாம்.",
      "விண்ணப்பம் திறந்தால் அரசு மாநில வழி; துறை தகுதி திறன் மற்றும் பங்களிப்பு சரிபார்த்து ஒப்புதல். தனிநபர் ஒப்புதல்/இடம் உறுதி இல்லை."
    ],
    "hi": [
      "ब्लॉक/राजस्व मंडल/जिला कृषि इंजीनियरिंग कार्यालय से वर्तमान आवेदन जाँचें। चार्टर में pmkusum.tn.gov.in; प्रत्यक्ष जाँच 503।",
      "जिला, जल स्रोत, बिजली स्थिति, भूजल श्रेणी, पंप आकार, श्रेणी और प्रमाण पुष्टि। अनधिकृत एजेंट को भुगतान न करें।",
      "आवेदन खुला हो तो सरकारी राज्य मार्ग; विभाग पात्र क्षमता और योगदान तय करता है। व्यक्तिगत मंजूरी या खुला स्लॉट पुष्ट नहीं।"
    ]
  },
  "verification": {
    "en": "Current district allocation and intake, reliable irrigation source with no electricity connection, eligible safe firka or permitted diesel conversion, category, pump size and contribution.",
    "ta": "நடப்பு மாவட்ட ஒதுக்கீடு, விண்ணப்ப காலம், மின் இணைப்பில்லாத நம்பக நீர், பாதுகாப்பான குறுவட்டம் அல்லது அனுமதிக்கப்பட்ட டீசல் மாற்றம், பிரிவு, அளவு, பங்கு.",
    "hi": "वर्तमान जिला आवंटन/आवेदन, बिना बिजली विश्वसनीय सिंचाई स्रोत, सुरक्षित फिरका या अनुमत डीजल परिवर्तन, श्रेणी, पंप आकार और योगदान।"
  },
  "verifiedOn": "2026-12-29"
}
,
{
  "id": "pm-fasal-bima",
  "state": "central",
  "category": "agriculture",
  "criteria": {},
  "browseOnly": false,
  "officialUrl": "https://www.pmfby.gov.in/",
  "statusSourceUrl": "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=2353221&lang=1&reg=48",
  "documentsSourceUrl": "https://pmfby.gov.in/pdf/Revised_Operational_Guidelines.pdf#page=79",
  "documentEvidence": "partial",
  "documentsChecked": "2026-12-30",
  "documentsSourceSection": "Central operational documentation and 2026 official eligibility/registration; state-specific requirements and notified window must be checked",
  "aliases": [
    "pmfby",
    "fasal bima",
    "crop insurance",
    "பயிர் காப்பீடு",
    "फसल बीमा"
  ],
  "name": {
    "en": "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
    "ta": "பிரதமர் பயிர்க் காப்பீட்டுத் திட்டம் (PMFBY)",
    "hi": "प्रधानमंत्री फसल बीमा योजना (PMFBY)"
  },
  "description": {
    "en": "Voluntary crop insurance for farmers, including eligible tenant farmers and sharecroppers, with financial interest in a notified crop and area during the notified season. Farmer premium and electronic enrolment must be completed within applicable official timelines. 2026–27 programme continues; exact crop, area, premium, insurer and closing date depend on the state notification. This is not an unconditional cash grant or coverage for past losses.",
    "ta": "அறிவிக்கப்பட்ட பயிர், பகுதி, பருவத்தில் பொருளாதார இழப்பு ஏற்படக்கூடிய விவசாயி (தகுதியான குத்தகை, பங்குச் சாகுபடியாளரும்) விருப்பப் பயிர்க் காப்பீடு. அரசு காலத்திற்குள் விவசாயி பிரீமியம், இணையப் பதிவு. 2026–27 திட்டம் தொடர்கிறது; பயிர், பகுதி, பிரீமியம், காப்பீட்டாளர், கடைசி நாள் மாநில அறிவிப்பைப் பொறுத்தது. நிபந்தனையற்ற ரொக்கம்/பழைய இழப்புக்கான காப்பீடு அல்ல.",
    "hi": "अधिसूचित फसल, क्षेत्र व मौसम में आर्थिक हित वाले किसानों, पात्र किरायेदार व बटाईदारों सहित, के लिए स्वैच्छिक फसल बीमा। किसान प्रीमियम व इलेक्ट्रॉनिक पंजीकरण निर्धारित अवधि में। 2026–27 योजना जारी; फसल, क्षेत्र, प्रीमियम, बीमाकर्ता व अंतिम तिथि राज्य अधिसूचना पर। यह बिना शर्त नकद सहायता या पुरानी हानि का बीमा नहीं।"
  },
  "documents": {
    "en": [
      "Current notified crop, plot/land record and crop area; tenant/sharecropper: applicable state-accepted tenancy, cultivation or other proof (ownership is not universally required)",
      "Sowing certificate or self-declaration of intended crop as permitted by the current state notification",
      "Official registration identity (Aadhaar or applicable enrolment proof under guidelines), mobile and bank passbook/IFSC; give numbers only to the official bank/CSC/portal",
      "Current premium and enrolment receipt; verify crop, area, season, insurer and deadline. The detailed list and identity alternatives depend on state notification; no universal complete current checklist."
    ],
    "ta": [
      "நடப்பு அறிவித்த பயிர், நிலப் பதிவு/பரப்பு; குத்தகை/பங்குச் சாகுபடிக்கு மாநிலம் ஏற்கும் குத்தகை, சாகுபடி அல்லது பிற சான்று (நில உரிமை எல்லோருக்கும் கட்டாயமல்ல)",
      "நடப்பு மாநில அறிவிப்பின்படி விதைத்த சான்று அல்லது விதைக்க உள்ள பயிர் சுய உறுதி",
      "அரசு பதிவுக்கான அடையாளம் (வழிகாட்டிப்படி ஆதார்/பொருந்தும் பதிவுச் சான்று), கைபேசி, வங்கி புத்தகம்/IFSC; எண்களை அரசு வங்கி/CSC/தளத்தில் மட்டும் அளிக்கவும்",
      "நடப்பு பிரீமியம், பதிவுச் ரசீது; பயிர், பரப்பு, பருவம், காப்பீட்டாளர், கடைசி நாள் உறுதி. முழுப் பட்டியல், மாற்று ID மாநில அறிவிப்பைப் பொறுத்தது."
    ],
    "hi": [
      "वर्तमान अधिसूचित फसल, भूमि रिकॉर्ड/क्षेत्रफल; किरायेदार/बटाईदार के लिए राज्य-मान्य किराया, खेती या अन्य प्रमाण (सभी को स्वामित्व अनिवार्य नहीं)",
      "राज्य अधिसूचना के अनुसार बुवाई प्रमाण या प्रस्तावित फसल की स्वघोषणा",
      "सरकारी पहचान (निर्देश अनुसार आधार/लागू नामांकन प्रमाण), मोबाइल व बैंक पासबुक/IFSC; नंबर केवल सरकारी बैंक/CSC/पोर्टल में दें",
      "वर्तमान प्रीमियम व पंजीकरण रसीद; फसल, क्षेत्र, मौसम, बीमाकर्ता व अंतिम तिथि जाँचें। पूरा दस्तावेज सूची व पहचान विकल्प राज्य अधिसूचना पर निर्भर।"
    ]
  },
  "apply": {
    "en": [
      "Open official PMFBY Farmer Corner; check notified crop, village/insurance unit, season, current enrolment cut-off and premium. Ask local agriculture officer if unsure.",
      "Eligible farmers can apply through farmer portal/app, authorised CSC, bank or authorised intermediary. Loanee farmers should check existing bank enrolment/opt-out before duplicating a proposal.",
      "Submit required official documents and premium only through authorised channel; retain acknowledgement/policy number and check acceptance. Crop loss intimation and claim conditions are separate. KRPH helpline 14447."
    ],
    "ta": [
      "அரசு PMFBY விவசாயி தளத்தில் அறிவிக்கப்பட்ட பயிர், கிராமம்/காப்பீட்டு அலகு, பருவம், பதிவு கடைசி நாள், பிரீமியம் உறுதி; தெரியாவிட்டால் உள்ளூர் வேளாண் அலுவலரிடம் கேளுங்கள்.",
      "அரசு தளம்/செயலி, அங்கீகரித்த CSC, வங்கி அல்லது இடைத்தரகர் மூலம் விண்ணப்பம். கடன் விவசாயி இரட்டைப் பதிவு செய்வதற்கு முன் வங்கி பதிவு/விலகல் உறுதி.",
      "அரசு அங்கீகரித்த வழியில் மட்டும் ஆவணம்/பிரீமியம்; ஒப்புகை/பாலிசி எண் பாதுகாத்து ஏற்றதா உறுதி. பயிர் இழப்பு அறிவிப்பு/கோரிக்கை வேறு. KRPH 14447."
    ],
    "hi": [
      "सरकारी PMFBY Farmer Corner में अधिसूचित फसल, गाँव/बीमा इकाई, मौसम, अंतिम तिथि व प्रीमियम जाँचें; स्थानीय कृषि अधिकारी से पूछें।",
      "सरकारी पोर्टल/ऐप, अधिकृत CSC, बैंक या मध्यस्थ से आवेदन। ऋणी किसान दोहरा प्रस्ताव देने से पहले बैंक पंजीकरण/ऑप्ट-आउट जाँचें।",
      "दस्तावेज और प्रीमियम केवल अधिकृत मार्ग में दें; पावती/पॉलिसी नंबर रखें व स्वीकृति जाँचें। फसल हानि सूचना व दावा अलग। KRPH 14447।"
    ]
  },
  "verification": {
    "en": "PIB 29 Aug 2026 confirms insurable interest, state-accepted land/tenure/sowing evidence, notified crop/area and enrolment timeframe. Insurer must verify specific crop, plot, season, premium, policy/duplicate status and current state rules; matching conditions does not mean the crop is insured or a claim is approved. Loan is not an eligibility requirement; opt-in/out and existing coverage should be checked with bank.",
    "ta": "29 ஆகஸ்ட் 2026 PIB: பயிரில் பொருளாதார இழப்பு உரிமை, மாநிலம் ஏற்கும் நில/குத்தகை/விதைப்பு ஆதாரம், அறிவிக்கப்பட்ட பயிர்/பகுதி, பதிவுக் காலம். பயிர், நிலம், பருவம், பிரீமியம், பாலிசி/இரட்டைப் பதிவு, நடப்பு விதி காப்பீட்டாளர் உறுதி; தகுதி பொருந்துவது காப்பீடு/கோரிக்கை ஒப்புதல் அல்ல. கடன் கட்டாயத் தகுதி இல்லை; வங்கியில் தேர்வு/பதிவு உறுதி.",
    "hi": "29 अगस्त 2026 PIB: आर्थिक बीमा हित, राज्य-मान्य भूमि/किराया/बुवाई प्रमाण, अधिसूचित फसल/क्षेत्र व नामांकन अवधि। बीमाकर्ता फसल, भूमि, मौसम, प्रीमियम, पॉलिसी/दोहरा आवेदन और वर्तमान राज्य नियम जाँचे। मानदंड का मेल बीमा या दावा मंजूरी नहीं। ऋण अनिवार्य नहीं; बैंक से विकल्प/मौजूदा कवरेज जाँचें।"
  },
  "verifiedOn": "2026-12-30"
},
{
  "id": "kl-sthree-suraksha",
  "state": "kerala",
  "category": "women",
  "criteria": {},
  "browseOnly": false,
  "officialUrl": "https://ksmart.lsgkerala.gov.in/",
  "statusSourceUrl": "https://vengadpanchayat.lsgkerala.gov.in/en/page/sthree-suraksha-pension",
  "documentsSourceUrl": "https://kerala.gov.in/articledetail/MTAwOTE0OTc4Ni4wNA%3D%3D/utttt",
  "documentEvidence": "published",
  "documentsChecked": "2026-12-30",
  "documentsSourceSection": "Kerala government official scheme notice, age and declaration records; complementary K-SMART manual pp2 and 8–9",
  "aliases": [
    "sthree suraksha",
    "stree suraksha",
    "kerala women safety pension",
    "kerala women security pension",
    "கேரள பெண்கள் பாதுகாப்பு",
    "केरल महिला सुरक्षा"
  ],
  "name": {
    "en": "Sthree Suraksha Pension (Kerala)",
    "ta": "ஸ்த்ரீ சுரக்ஷா பெண்கள் பாதுகாப்பு உதவி (கேரளா)",
    "hi": "स्त्री सुरक्षा पेंशन (केरल)"
  },
  "description": {
    "en": "₹1,000 per month for eligible permanent Kerala residents who are women (including trans women), ages 35–60, with AAY yellow or PHH pink ration cards and no excluded pension or government employment. Official checks apply at the exact age-60 boundary and for daily-wage government jobs.",
    "ta": "கேரள நிரந்தர வசிப்பு, பெண் (திருநங்கை உட்பட), 35–60 வயது, AAY மஞ்சள் அல்லது PHH இளஞ்சிவப்பு குடும்ப அட்டை, விலக்கப்பட்ட ஓய்வூதியம்/அரசுப் பணி இல்லாத தகுதியானவர்களுக்கு மாதம் ₹1,000. சரியாக 60 வயது, அரசுத் தினக்கூலி பணிக்கு அரசு உறுதி தேவை.",
    "hi": "केरल की स्थायी निवासी पात्र महिलाएँ (ट्रांस महिलाएँ सहित), आयु 35–60, AAY पीला या PHH गुलाबी राशन कार्ड तथा अपवर्जित पेंशन/सरकारी नौकरी नहीं: ₹1,000 प्रति माह। ठीक 60 वर्ष और सरकारी दिहाड़ी काम का सरकारी सत्यापन आवश्यक।"
  },
  "documents": {
    "en": [
      "AAY yellow or PHH pink ration card details and Aadhaar information for official validation. Do not enter identifiers into JanMitra.",
      "One age proof: birth certificate, school certificate, driving licence or passport. If unavailable, medical officer age certificate is allowed by the state portal.",
      "Bank account and IFSC details for the official portal; applicant photo for upload.",
      "Self-attested declaration/affidavit. Annual Aadhaar-based mustering is required after approval. Confirm any extra documents requested by the local body."
    ],
    "ta": [
      "AAY மஞ்சள் அல்லது PHH இளஞ்சிவப்பு குடும்ப அட்டை, அரசு சரிபார்ப்புக்கு ஆதார் விவரம். JanMitraவில் எண்களை அளிக்க வேண்டாம்.",
      "வயது சான்று ஒன்று: பிறப்புச் சான்று, பள்ளிச் சான்று, ஓட்டுநர் உரிமம் அல்லது கடவுச்சீட்டு. இல்லையெனில் மருத்துவர் வயதுச் சான்றை மாநிலத் தளம் அனுமதிக்கிறது.",
      "அரசு தளத்திற்கு வங்கி கணக்கு, IFSC விவரம்; பதிவேற்ற விண்ணப்பதாரர் புகைப்படம்.",
      "சுய சான்றளித்த உறுதிமொழி. ஒப்புதலுக்குப் பிறகு ஆண்டுதோறும் ஆதார் மஸ்டரிங். உள்ளாட்சி கூடுதல் ஆவணம் கேட்டால் உறுதி."
    ],
    "hi": [
      "AAY पीला या PHH गुलाबी राशन कार्ड व सरकारी सत्यापन के लिए आधार विवरण। पहचान नंबर JanMitra में न दें।",
      "एक आयु प्रमाण: जन्म प्रमाणपत्र, स्कूल प्रमाणपत्र, ड्राइविंग लाइसेंस या पासपोर्ट। अनुपलब्ध होने पर राज्य पोर्टल चिकित्सा अधिकारी का आयु प्रमाण स्वीकार करता है।",
      "सरकारी पोर्टल के लिए बैंक खाता व IFSC विवरण; अपलोड हेतु आवेदक का फोटो।",
      "स्व-प्रमाणित घोषणा/शपथपत्र। मंजूरी के बाद वार्षिक आधार मस्टरिंग अनिवार्य। स्थानीय निकाय से अतिरिक्त कागज जाँचें।"
    ]
  },
  "apply": {
    "en": [
      "Open K-SMART citizen portal, sign in and select Sthree Suraksha under new applications.",
      "Choose the local body of permanent residence, validate Aadhaar and ration card, complete employment and bank details; upload age proof and photo.",
      "Review eligibility answers and declaration, submit only through the official portal and save the acknowledgement. Local secretary verifies eligibility."
    ],
    "ta": [
      "K-SMART குடிமக்கள் தளத்தில் உள்நுழைந்து புதிய விண்ணப்பத்தில் Sthree Suraksha தேர்வு.",
      "நிரந்தர வசிப்பிட உள்ளாட்சி தேர்வு, ஆதார்/குடும்ப அட்டை உறுதி, பணி/வங்கி விவரம்; வயது சான்று மற்றும் புகைப்படம் பதிவேற்றம்.",
      "தகுதி பதில்கள்/உறுதிமொழி சரிபார்த்து அரசு தளத்தில் மட்டும் சமர்ப்பித்து ரசீது சேமிக்கவும். உள்ளாட்சி செயலர் உறுதி செய்வார்."
    ],
    "hi": [
      "K-SMART नागरिक पोर्टल में लॉगिन कर नए आवेदन में Sthree Suraksha चुनें।",
      "स्थायी निवास का स्थानीय निकाय चुनें, आधार/राशन कार्ड सत्यापित करें, नौकरी/बैंक विवरण भरें; आयु प्रमाण व फोटो अपलोड करें।",
      "पात्रता उत्तर व घोषणा जाँचें, केवल सरकारी पोर्टल पर जमा कर पावती रखें। स्थानीय सचिव सत्यापन करेंगे।"
    ]
  },
  "verification": {
    "en": "Local body verifies permanent residence, ration card, age (exact 60 requires official confirmation), other pensions and welfare benefits, and employment. State portal excludes permanent/contract government jobs; K-SMART form also asks daily-wage government jobs, so that case needs official review. Annual Aadhaar mustering; no automatic payment or approval.",
    "ta": "உள்ளாட்சி நிரந்தர வசிப்பு, அட்டை, வயது (60 சரியாக இருந்தால் அரசு உறுதி), பிற ஓய்வூதியம்/நல உதவி, பணி உறுதி செய்யும். அரசு நிரந்தர/ஒப்பந்த பணியை மாநிலத் தளம் விலக்குகிறது; K-SMART தினக்கூலி அரசுப் பணியும் கேட்கிறது, எனவே அலுவலர் உறுதி. ஆண்டுதோறும் ஆதார் மஸ்டரிங்; தானியங்கி பணம்/அனுமதி இல்லை.",
    "hi": "स्थानीय निकाय स्थायी निवास, कार्ड, आयु (ठीक 60 पर पुष्टि), अन्य पेंशन/कल्याण लाभ व नौकरी जाँचे। राज्य पोर्टल सरकारी स्थायी/अनुबंध नौकरी को बाहर करता है; K-SMART सरकारी दिहाड़ी भी पूछता है, इस स्थिति में अधिकारी जाँच। वार्षिक आधार मस्टरिंग; स्वतः भुगतान/मंजूरी नहीं।"
  },
  "verifiedOn": "2026-12-30"
}
];
