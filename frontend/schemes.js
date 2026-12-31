/* JanMitra AI: sample directory of government schemes.
   Use an official source and localized summary for each scheme.
   Cards use local decorative icons by ID, not external images.
   Where the form cannot check a requirement, direct users to the official source. */

const VERIFIED_SCHEMES = {
        "tn-uyegp": {
            "id": "tn-uyegp",
            "name": {
                "en": "Unemployed Youth Employment Generation Programme (UYEGP)",
                "ta": "வேலையில்லா இளைஞர் வேலைவாய்ப்பு உருவாக்கும் திட்டம்",
                "hi": "बेरोजगार युवा रोजगार सृजन कार्यक्रम (UYEGP)"
            },
            "description": {
                "en": "Bank-linked assistance for eligible unemployed youth starting a trading business, with a project up to ₹15 lakh. District guidance: class 8 pass, age 18–45 (relaxation to 55 for special categories) and annual family income within ₹8 lakh. Verify the boundary and residence rules with DIC.",
                "ta": "தகுதியான வேலையில்லாத இளைஞர்களுக்கு ₹15 லட்சம் வரை வணிகத் திட்ட வங்கிக் கடன் உதவி. மாவட்ட வழிகாட்டிப்படி 8ஆம் வகுப்பு தேர்ச்சி, 18–45 வயது (சிறப்புப் பிரிவுக்கு 55 வரை), குடும்ப ஆண்டு வருமானம் ₹8 லட்சம் வரை. வருமான எல்லை, வசிப்பிட விதியை மாவட்ட தொழில் மையத்தில் உறுதி செய்யுங்கள்.",
                "hi": "पात्र बेरोजगार युवाओं को ₹15 लाख तक व्यापार परियोजना हेतु बैंक ऋण सहायता। जिला नियम: कक्षा 8 उत्तीर्ण, उम्र 18–45 (विशेष श्रेणी 55 तक), वार्षिक पारिवारिक आय ₹8 लाख तक। सटीक आय सीमा और निवास नियम जिला उद्योग केंद्र से जाँचें।"
            },
            "criteria": {
                "state": "tamil_nadu",
                "minAge": 18,
                "maxAge": 55,
                "maxAnnualIncome": 800000,
                "occupation": [
                    "unemployed"
                ]
            },
            "category": "employment",
            "verify": [
                "uyegp"
            ],
            "aliases": [
                "uyegp",
                "வேலையில்லா இளைஞர்"
            ],
            "officialUrl": "https://msmeonline.tn.gov.in/uyegp/",
            "statusSourceUrl": "https://erode.nic.in/district-industries-centre/",
            "verifiedOn": "2026-12-23"
        },
        "tg-mahalaxmi-bus": {
            "id": "tg-mahalaxmi-bus",
            "name": {
                "en": "Mahalaxmi free bus travel (Telangana)",
                "ta": "மகாலட்சுமி இலவசப் பேருந்துப் பயணம் (தெலங்கானா)",
                "hi": "महालक्ष्मी निःशुल्क बस यात्रा (तेलंगाना)"
            },
            "description": {
                "en": "Free travel on specified state-run bus services within Telangana for Telangana-resident women, girls and transgender people. This guide covers bus travel, not the separate LPG benefit.",
                "ta": "தெலங்கானாவைச் சேர்ந்த பெண்கள், சிறுமிகள் மற்றும் திருநங்கைகளுக்கு மாநிலத்துக்குள் குறிப்பிட்ட அரசுப் பேருந்துகளில் இலவசப் பயணம். இது பேருந்துக்கான வழிகாட்டி; சமையல் எரிவாயுச் சலுகைக்கானது அல்ல.",
                "hi": "तेलंगाना निवासी महिलाओं, लड़कियों और ट्रांसजेंडर लोगों के लिए तय सरकारी बसों में राज्य के भीतर निःशुल्क यात्रा। यह गाइड केवल बस यात्रा के लिए है, LPG लाभ के लिए नहीं।"
            },
            "criteria": {
                "state": "telangana",
                "gender": "female"
            },
            "category": "transport",
            "verify": [
                "residency"
            ],
            "aliases": [
                "telangana free bus",
                "mahalaxmi free bus",
                "maha lakshmi bus",
                "மகாலட்சுமி பேருந்து"
            ],
            "officialUrl": "https://bhoopalapally.telangana.gov.in/scheme/mahalaxmi-women-empowerment/",
            "verifiedOn": "2026-12-20"
        },
        "ka-shakti": {
            "id": "ka-shakti",
            "name": {
                "en": "Shakti free bus travel (Karnataka)",
                "ta": "சக்தி இலவசப் பேருந்துப் பயணம் (கர்நாடகா)",
                "hi": "शक्ति निःशुल्क बस यात्रा (कर्नाटक)"
            },
            "description": {
                "en": "Karnataka offers free travel to eligible state residents on covered government buses in the state. Luxury services are excluded; the rules also cover eligible transgender residents.",
                "ta": "கர்நாடகாவில் தகுதியுள்ள மாநிலக் குடியிருப்போருக்குக் குறிப்பிட்ட அரசுப் பேருந்துகளில் இலவசப் பயணம். சொகுசுப் பேருந்துகள் சேராது; தகுதியுள்ள திருநங்கைகளும் திட்டத்தில் உள்ளனர்.",
                "hi": "कर्नाटक में पात्र राज्य निवासियों को चुनी हुई सरकारी बसों में निःशुल्क यात्रा मिलती है। लग्जरी बसें शामिल नहीं हैं; पात्र ट्रांसजेंडर निवासी भी शामिल हैं।"
            },
            "criteria": {
                "state": "karnataka",
                "gender": "female"
            },
            "category": "transport",
            "verify": [
                "residency"
            ],
            "aliases": [
                "shakti free bus",
                "karnataka free bus",
                "சக்தி பேருந்து"
            ],
            "officialUrl": "https://www.nitiforstates.gov.in/public-assets/Policy/policy_files/SSSNAR000324.pdf",
            "verifiedOn": "2026-12-20"
        },
        "od-subhadra": {
            "id": "od-subhadra",
            "name": {
                "en": "SUBHADRA (Odisha)",
                "ta": "சுபத்ரா மகளிர் நிதியுதவி (ஒடிசா)",
                "hi": "सुभद्रा (ओडिशा)"
            },
            "description": {
                "en": "Odisha direct financial support for women who meet the scheme's age, economic and exclusion rules. The qualifying date and application intake must be checked officially.",
                "ta": "வயது, பொருளாதாரத் தகுதி மற்றும் விலக்கு விதிகளைப் பூர்த்தி செய்யும் பெண்களுக்கு ஒடிசா நிதியுதவி. வயது கணக்கிடப்படும் தேதியையும் விண்ணப்ப நிலவரத்தையும் அரசு வழியில் உறுதிப்படுத்துங்கள்.",
                "hi": "योजना की आयु, आर्थिक और अपवर्जन शर्तें पूरी करने वाली महिलाओं के लिए ओडिशा की आर्थिक सहायता। आयु की कटऑफ तारीख और आवेदन की स्थिति आधिकारिक तौर पर जाँचें।"
            },
            "criteria": {
                "state": "odisha",
                "gender": "female",
                "minAge": 21,
                "maxAge": 59
            },
            "category": "women",
            "verify": [
                "subhadra"
            ],
            "aliases": [
                "subhadra",
                "சுபத்ரா",
                "सुभद्रा"
            ],
            "officialUrl": "https://wcd.odisha.gov.in/node/184943",
            "verifiedOn": "2026-12-20"
        },
        "wb-kanyashree": {
            "id": "wb-kanyashree",
            "name": {
                "en": "Kanyashree Prakalpa (K1/K2)",
                "ta": "கன்யாஸ்ரீ கல்வி உதவி (மேற்கு வங்கம்)",
                "hi": "कन्याश्री प्रकल्प (K1/K2)"
            },
            "description": {
                "en": "West Bengal education support for eligible unmarried girls. K1 and K2 have different age bands; the institution checks age, schooling, unmarried status and other applicable rules.",
                "ta": "மேற்கு வங்கத்தில் தகுதியுள்ள திருமணமாகாத மாணவிகளுக்கான கல்வி உதவி. K1, K2 வயது வரம்புகள் வேறு; வயது, படிப்பு, திருமண நிலை மற்றும் மற்ற விதிகளைக் கல்வி நிறுவனம் சரிபார்க்கும்.",
                "hi": "पश्चिम बंगाल की पात्र अविवाहित छात्राओं के लिए शिक्षा सहायता। K1 और K2 की आयु सीमाएँ अलग हैं। संस्था आयु, पढ़ाई, वैवाहिक स्थिति और अन्य नियमों की जाँच करती है।"
            },
            "criteria": {
                "state": "west_bengal",
                "minAge": 13,
                "maxAge": 18,
                "occupation": [
                    "student"
                ],
                "gender": "female"
            },
            "category": "education",
            "verify": [
                "kanyashree"
            ],
            "aliases": [
                "kanyashree",
                "கன்யாஸ்ரீ",
                "कन्याश्री"
            ],
            "officialUrl": "https://purbamedinipur.gov.in/kanyashree/",
            "verifiedOn": "2026-12-20"
        },
        "od-cm-kisan": {
            "id": "od-cm-kisan",
            "name": {
                "en": "CM-KISAN (Odisha)",
                "ta": "முதலமைச்சர் கிசான் (ஒடிசா)",
                "hi": "सीएम-किसान (ओडिशा)"
            },
            "description": {
                "en": "Odisha's programme supports eligible small and marginal farmers and certain landless agricultural households. It is separate from the central PM-KISAN programme.",
                "ta": "ஒடிசாவில் தகுதியுள்ள சிறு, குறு விவசாயிகளுக்கும் குறிப்பிட்ட நிலமற்ற விவசாயக் குடும்பங்களுக்கும் உதவும் திட்டம். மத்திய PM-KISAN திட்டம் வேறு.",
                "hi": "ओडिशा की योजना पात्र छोटे और सीमांत किसानों तथा कुछ भूमिहीन कृषि परिवारों को सहायता देती है। यह केंद्र की पीएम-किसान योजना से अलग है।"
            },
            "criteria": {
                "state": "odisha",
                "occupation": [
                    "farmer"
                ]
            },
            "category": "agriculture",
            "verify": [
                "farmerRecord"
            ],
            "aliases": [
                "odisha cm kisan",
                "cm-kisan odisha",
                "ஒடிசா கிசான்",
                "cm kisan",
                "cm-kisan"
            ],
            "officialUrl": "https://cmkisan.odisha.gov.in/",
            "verifiedOn": "2026-12-20"
        },
        "od-krishi-vidya": {
            "id": "od-krishi-vidya",
            "name": {
                "en": "Krishi Vidya Nidhi Scholarship (Odisha)",
                "ta": "கிருஷி வித்யா நிதி கல்வி உதவி (ஒடிசா)",
                "hi": "कृषि विद्या निधि छात्रवृत्ति (ओडिशा)"
            },
            "description": {
                "en": "Scholarship route for children of eligible CM-KISAN beneficiaries studying in covered courses. Being an Odisha student alone is not enough.",
                "ta": "CM-KISAN திட்டத்தின் தகுதியுள்ள பயனாளிகளின் பிள்ளைகள் அங்கீகரிக்கப்பட்ட படிப்புகளில் பயிலும்போது உதவும் திட்டம். ஒடிசாவில் மாணவராக இருப்பது மட்டும் போதாது.",
                "hi": "पात्र सीएम-किसान लाभार्थियों के बच्चों के लिए तय पाठ्यक्रमों की छात्रवृत्ति। केवल ओडिशा का छात्र होना पर्याप्त नहीं है।"
            },
            "criteria": {
                "state": "odisha",
                "occupation": [
                    "student"
                ]
            },
            "category": "education",
            "verify": [
                "farmerScholarship"
            ],
            "aliases": [
                "krishi vidya nidhi",
                "கிருஷி வித்யா நிதி"
            ],
            "officialUrl": "https://agri.odisha.gov.in/en/schemes-agriculture/agriculture/cm-kisan",
            "verifiedOn": "2026-12-20"
        },
        "kl-kasp": {
            "id": "kl-kasp",
            "name": {
                "en": "Karunya Arogya Suraksha Padhathi (KASP)",
                "ta": "காருண்யா மருத்துவப் பாதுகாப்புத் திட்டம் (கேரளா)",
                "hi": "कारुण्य आरोग्य सुरक्षा पद्धति (केरल)"
            },
            "description": {
                "en": "Kerala's hospitalisation coverage for eligible families. This listing is for browsing: living in Kerala does not confirm the family is on the beneficiary list.",
                "ta": "தகுதியுள்ள குடும்பங்களுக்கான கேரள மருத்துவமனைச் சிகிச்சைப் பாதுகாப்பு. இது பொதுத் தேடலுக்கான பதிவு; கேரளாவில் வசிப்பதால் மட்டும் குடும்பத் தகுதி உறுதியாகாது.",
                "hi": "पात्र परिवारों के लिए केरल की अस्पताल उपचार योजना। यह खोज के लिए है; केवल केरल में रहने से लाभार्थी सूची में नाम की पुष्टि नहीं होती।"
            },
            "criteria": {
                "state": "kerala"
            },
            "category": "health",
            "verify": [
                "kasp"
            ],
            "aliases": [
                "kerala kasp",
                "karunya arogya",
                "காருண்யா"
            ],
            "officialUrl": "https://sha.kerala.gov.in/?lang=en",
            "verifiedOn": "2026-12-20",
            "discoveryOnly": true,
            "browseOnly": true
        },
    "vetri-laptop": {
        "id": "vetri-laptop",
        "name": {
            "en": "Vetri Laptop Scheme (2026–27)",
            "ta": "வெற்றி மடிக்கணினித் திட்டம் (2026–27)",
            "hi": "वेट्री लैपटॉप योजना (2026–27)"
        },
        "description": {
            "en": "The announced 2026–27 rollout covers first- and second-year students in specified courses at government and government-aided institutions. It also includes third- and fourth-year students in professional courses at those institutions who did not benefit in 2025–26. Ask your college about coverage and distribution; the announcement does not open student applications.",
            "ta": "2026–27 அறிவிப்பு குறிப்பிட்ட படிப்புகளில் அரசு மற்றும் அரசு உதவி பெறும் கல்வி நிறுவனங்களின் முதலாம், இரண்டாம் ஆண்டு மாணவர்களை உள்ளடக்குகிறது. 2025–26ல் மடிக்கணினி பெறாத அதே வகை நிறுவனங்களின் மூன்றாம், நான்காம் ஆண்டு தொழில்முறைப் படிப்பு மாணவர்களும் இதில் இடம்பெறுகிறார்கள். உங்கள் கல்லூரியிடம் தகுதியையும் விநியோக நிலவரத்தையும் கேளுங்கள்; இது விண்ணப்ப அறிவிப்பு அல்ல.",
            "hi": "2026–27 की घोषणा में तय पाठ्यक्रमों के सरकारी और सरकारी सहायता प्राप्त संस्थानों के पहले और दूसरे वर्ष के विद्यार्थी शामिल हैं। उन संस्थानों के व्यावसायिक पाठ्यक्रमों के तीसरे और चौथे वर्ष के विद्यार्थी भी शामिल हैं, यदि उन्हें 2025–26 में लाभ नहीं मिला। कवरेज और वितरण अपने कॉलेज से पूछें; यह आवेदन की सूचना नहीं है।"
        },
        "criteria": {
            "state": "tamil_nadu",
            "occupation": [
                "student"
            ]
        },
        "verify": [
            "institution"
        ],
        "aliases": [
            "vetri laptop",
            "vettri laptop",
            "vetri madikanini thittam",
            "வெற்றி மடிக்கணினி",
            "வெற்றி மடிக்கணினி திட்டம்"
        ],
        "officialUrl": "https://dipr.tn.gov.in/dipr_api/v1/uploads/tn_govt_press_release/DIPR-PR_No.1008-Hon_ble_CM_Press_Release_-_Vetri_Laptop_Scheme-Date_07.11.2026_.pdf",
        "catalogAdded": true,
        "sourceDate": "2026-11-07"
    },
    "magalir-urimai": {
        "id": "magalir-urimai",
        "name": {
            "en": "Kalaignar Magalir Urimai Thogai",
            "ta": "கலைஞர் மகளிர் உரிமைத் தொகை",
            "hi": "कलैञर मगलिर उरिमै तोगै"
        },
        "description": {
            "en": "Tamil Nadu income support for eligible women heads of households. Being a woman alone does not establish eligibility. Verify household rules and the current application window with an official channel.",
            "ta": "தகுதியுள்ள குடும்பத் தலைவிகளுக்கான தமிழ்நாட்டின் நிதியுதவி. பெண் என்பதால் மட்டும் தகுதி உறுதியாகாது. குடும்ப விதிகளையும் தற்போதைய விண்ணப்ப காலத்தையும் அரசு வழியில் சரிபார்க்கவும்.",
            "hi": "पात्र महिला परिवार प्रमुखों के लिए तमिलनाडु की आर्थिक सहायता। सिर्फ महिला होना पात्रता की पुष्टि नहीं करता। परिवार की शर्तें और मौजूदा आवेदन अवधि आधिकारिक माध्यम से जाँचें।"
        },
        "criteria": {
            "state": "tamil_nadu",
            "gender": "female"
        },
        "verify": [
            "household",
            "exclusions"
        ],
        "aliases": [
            "magalir uthavithogai",
            "magalir urimai thogai",
            "magalir udhavi thogai",
            "magalir uthavi thogai",
            "kmut",
            "மகளிர் உதவித்தொகை",
            "மகளிர் உரிமைத்தொகை",
            "மகளிர் உரிமை தொகை",
            "மகளிர் உரிமைத் தொகை"
        ],
        "officialUrl": "https://www.tnbudget.tn.gov.in/tnweb_files/BS_2025_26_ENG_FINAL.pdf#page=24",
        "catalogAdded": true
    },
    "tn-first-graduate": {
        "id": "tn-first-graduate",
        "name": {
            "en": "Tamil Nadu First Graduate Tuition Fee Concession",
            "ta": "முதல் பட்டதாரி கல்விக் கட்டணச் சலுகை",
            "hi": "तमिलनाडु प्रथम स्नातक शिक्षण शुल्क रियायत"
        },
        "description": {
            "en": "A tuition fee concession for qualifying first-generation students admitted to covered professional courses through single-window counselling. Check the admission route and documents with DOTE or your college.",
            "ta": "ஒற்றைச் சாளரக் கலந்தாய்வு மூலம் பொருந்தும் தொழில்முறைப் படிப்பில் சேர்ந்த தகுதியுள்ள முதல் தலைமுறை மாணவர்களுக்கான கல்விக் கட்டணச் சலுகை. சேர்க்கை முறையையும் ஆவணங்களையும் கல்லூரியில் உறுதிசெய்யுங்கள்.",
            "hi": "एकल-खिड़की काउंसलिंग से मान्य व्यावसायिक पाठ्यक्रमों में दाखिला लेने वाले पात्र प्रथम-पीढ़ी के विद्यार्थियों की शिक्षण शुल्क रियायत। दाखिले और दस्तावेज़ों की पुष्टि कॉलेज से करें।"
        },
        "criteria": {
            "state": "tamil_nadu",
            "occupation": [
                "student"
            ]
        },
        "verify": [
            "sourceRules"
        ],
        "verification": {
            "en": "eligible professional counselling seat, family and sibling concession history, digitally signed certificate and joint declaration",
            "ta": "பொருந்தும் தொழில்முறை கலந்தாய்வு இருக்கை, குடும்பம் மற்றும் சகோதரர்/சகோதரி சலுகை வரலாறு, மின்னணுச் சான்று மற்றும் கூட்டு உறுதிமொழி",
            "hi": "पात्र व्यावसायिक काउंसलिंग सीट, परिवार और भाई-बहन की रियायत स्थिति, डिजिटल प्रमाणपत्र और संयुक्त घोषणा"
        },
        "aliases": [
            "first graduate",
            "first graduate concession",
            "முதல் பட்டதாரி"
        ],
        "officialUrl": "https://www.dte.tn.gov.in/schemes-engineering-students",
        "catalogAdded": true
    },
    "tn-postmatric-adw": {
        "id": "tn-postmatric-adw",
        "name": {
            "en": "Tamil Nadu Adi Dravidar Welfare Post-Matric Scholarships",
            "ta": "ஆதிதிராவிடர் நலப் பள்ளிப்படிப்புக்குப் பிந்தைய உதவித்தொகை",
            "hi": "तमिलनाडु आदि द्रविड़ कल्याण पोस्ट-मैट्रिक छात्रवृत्तियाँ"
        },
        "description": {
            "en": "The department lists post-matric scholarship tracks. Confirm your community, course, income rules and the application route for the specific track.",
            "ta": "பள்ளிப்படிப்புக்குப் பிந்தைய உதவித்தொகை வகைகளைத் துறை பட்டியலிடுகிறது. பொருந்தும் திட்டத்தின் சமுதாயம், படிப்பு, வருமான விதிகளையும் விண்ணப்ப முறையையும் உறுதிசெய்யுங்கள்.",
            "hi": "विभाग पोस्ट-मैट्रिक छात्रवृत्तियों के विकल्प बताता है। संबंधित विकल्प में समुदाय, पाठ्यक्रम, आय और आवेदन की शर्तें जाँचें।"
        },
        "criteria": {
            "state": "tamil_nadu",
            "occupation": [
                "student"
            ]
        },
        "verify": [
            "scholarship"
        ],
        "aliases": [
            "adw scholarship",
            "post matric scholarship",
            "ஆதிதிராவிடர் உதவித்தொகை"
        ],
        "officialUrl": "https://tnadw.tn.gov.in/scholarships",
        "catalogAdded": true,
        "browseOnly": true
    },
    "thozhi-hostel": {
        "id": "thozhi-hostel",
        "name": {
            "en": "Thozhi Working Women’s Hostels",
            "ta": "தோழி பணிபுரியும் மகளிர் விடுதி",
            "hi": "तोज़ी कामकाजी महिला छात्रावास"
        },
        "description": {
            "en": "Accommodation for working women. Check the Thozhi booking portal for locations, current terms and room availability.",
            "ta": "பணிபுரியும் மகளிருக்கான தங்குமிடம். இடங்கள், தற்போதைய விதிகள் மற்றும் அறை இருப்பைத் தோழி முன்பதிவுத் தளத்தில் பாருங்கள்.",
            "hi": "कामकाजी महिलाओं के लिए आवास। स्थान, मौजूदा शर्तों और कमरों की उपलब्धता के लिए तोज़ी बुकिंग पोर्टल देखें।"
        },
        "criteria": {
            "minAge": 18,
            "state": "tamil_nadu",
            "gender": "female"
        },
        "verify": [
            "institution"
        ],
        "aliases": [
            "thozhi",
            "thozhi hostel",
            "தோழி விடுதி"
        ],
        "officialUrl": "https://tnsocialwelfare.tn.gov.in/en/state-resource-centre-for-women/working-women-hostels",
        "catalogAdded": true
    },
    "vidiyal-payanam": {
        "id": "vidiyal-payanam",
        "name": {
            "en": "Magalir Vidiyal Payanam",
            "ta": "மகளிர் விடியல் பயணம்",
            "hi": "मगलिर विडियल पयनम"
        },
        "description": {
            "en": "Free travel for women on covered ordinary-fare town buses. It does not cover every bus; ask the conductor whether the service is included.",
            "ta": "திட்டத்தில் உள்ள சாதாரணக் கட்டண நகரப் பேருந்துகளில் மகளிருக்குக் கட்டணமில்லாப் பயணம். எல்லாப் பேருந்துகளுக்கும் பொருந்தாது; நடத்துநரிடம் கேளுங்கள்.",
            "hi": "शामिल साधारण किराये वाली शहरी बसों में महिलाओं के लिए निःशुल्क यात्रा। यह हर बस पर लागू नहीं है; कंडक्टर से पूछें।"
        },
        "criteria": {
            "state": "tamil_nadu",
            "gender": "female"
        },
        "verify": [],
        "aliases": [
            "vidiyal payanam",
            "விடியல் பயணம்",
            "women free bus"
        ],
        "officialUrl": "https://www.tnbudget.tn.gov.in/tnweb_files/BS_2025_26_ENG_FINAL.pdf#page=24",
        "catalogAdded": true,
        "browseOnly": true
    },
    "vetri-magalir-goats": {
        "id": "vetri-magalir-goats",
        "name": {
            "en": "Vetri Magalir Goat Rearing Scheme",
            "ta": "வெற்றி மகளிர் ஆடு வளர்ப்புத் திட்டம்",
            "hi": "वेट्री मगलिर बकरी पालन योजना"
        },
        "description": {
            "en": "Support for eligible rural applicants in specified groups, including destitute widows, deserted women, transgender persons and persons with disabilities. Check the Animal Husbandry portal for complete rules.",
            "ta": "கிராமப்புறங்களில் உள்ள ஆதரவற்ற விதவைகள், கைவிடப்பட்ட பெண்கள், திருநங்கைகள் மற்றும் மாற்றுத்திறனாளிகள் உள்ளிட்ட குறிப்பிட்ட பிரிவினருக்கான உதவி. முழு விதிகளையும் கால்நடைப் பராமரிப்புத் துறை தளத்தில் பாருங்கள்.",
            "hi": "ग्रामीण क्षेत्रों में पात्र समूहों के लिए सहायता, जिनमें निराश्रित विधवाएँ, परित्यक्त महिलाएँ, ट्रांसजेंडर व्यक्ति और दिव्यांग व्यक्ति शामिल हैं। पूरी शर्तें पशुपालन पोर्टल पर देखें।"
        },
        "criteria": {
            "state": "tamil_nadu"
        },
        "verify": [
            "household"
        ],
        "aliases": [
            "vetri magalir goat",
            "goat rearing",
            "வெற்றி மகளிர் ஆடு",
            "ஆடு வளர்ப்பு"
        ],
        "officialUrl": "https://tnahschemes.tn.gov.in/",
        "catalogAdded": true,
        "browseOnly": true
    },
    "tn-free-milch-cow": {
        "id": "tn-free-milch-cow",
        "name": {
            "en": "Free Milch Cow Scheme for Rural Women",
            "ta": "கிராமப்புற மகளிருக்கான இலவச கறவை மாடு திட்டம்",
            "hi": "ग्रामीण महिलाओं के लिए निःशुल्क दुधारू गाय योजना"
        },
        "description": {
            "en": "Eligible rural women can check the state Animal Husbandry portal. Priority groups include BPL, SC/ST and women-headed households; priority is not a guarantee.",
            "ta": "கிராமப்புற மகளிர் கால்நடைப் பராமரிப்புத் துறை தளத்தில் தகுதியைச் சரிபார்க்கலாம். வறுமைக் கோட்டுக்குக் கீழ் உள்ளோர், SC/ST மற்றும் பெண் தலைமை குடும்பங்களுக்கு முன்னுரிமை உண்டு; அது உறுதியான ஒதுக்கீடு அல்ல.",
            "hi": "ग्रामीण महिलाएँ राज्य पशुपालन पोर्टल पर पात्रता की शर्तें देखें। बीपीएल, एससी/एसटी और महिला-प्रधान परिवारों को प्राथमिकता है; यह चयन की गारंटी नहीं है।"
        },
        "criteria": {
            "state": "tamil_nadu",
            "gender": "female"
        },
        "verify": [
            "household"
        ],
        "aliases": [
            "free milch cow",
            "free cow rural women",
            "இலவச கறவை மாடு"
        ],
        "officialUrl": "https://tnahschemes.tn.gov.in/",
        "catalogAdded": true
    },
    "pm-kisan": {
        id: "pm-kisan",
        name: {
            en: "PM-Kisan Samman Nidhi",
            hi: "पीएम-किसान सम्मान निधि",
            ta: "பிஎம்-கிசான் சம்மான் நிதி"
        },
        description: {
            en: "Financial assistance of ₹6,000 per year to farmer families in three equal installments.",
            hi: "किसान परिवारों को तीन समान किस्तों में प्रति वर्ष ₹6,000 की वित्तीय सहायता।",
            ta: "விவசாய குடும்பங்களுக்கு ஆண்டுதோறும் ₹6,000 மூன்று சம தவணைகளில் நிதி உதவி."
        },
        criteria: {
            minAge: 18,
            occupation: ["farmer"],
            gender: "any",
            exclusions: ["government_employee", "income_tax_payer", "professional"]
        },
        requiredDocuments: {
            en: ["Aadhaar Card", "Land Ownership Proof", "Bank Account Passbook", "Passport-size Photographs"],
            hi: ["आधार कार्ड", "भूमि स्वामित्व प्रमाण", "बैंक खाता पासबुक", "पासपोर्ट साइज फोटो"],
            ta: ["ஆதார் அட்டை", "நில உரிமை ஆவணம்", "வங்கிக் கணக்கு பாஸ்புக்", "பாஸ்போர்ட் அளவு புகைப்படங்கள்"]
        },
        officialUrl: "https://pmkisan.gov.in"
    },

    "pm-kisan-maandhan": {
        id: "pm-kisan-maandhan",
        name: {
            en: "PM-Kisan Maandhan Yojana",
            hi: "पीएम-किसान मानधन योजना",
            ta: "பிஎம்-கிசான் மான்தன் யோஜனா"
        },
        description: {
            en: "Pension scheme for small and marginal farmers. Monthly pension of ₹3,000 after age 60.",
            hi: "छोटे और सीमांत किसानों के लिए पेंशन योजना। 60 वर्ष की आयु के बाद ₹3,000 मासिक पेंशन।",
            ta: "சிறு மற்றும் குறு விவசாயிகளுக்கான ஓய்வூதியத் திட்டம். 60 வயதுக்குப் பிறகு மாதம் ₹3,000 ஓய்வூதியம்."
        },
        criteria: {
            minAge: 18,
            maxAge: 40,
            occupation: ["farmer"],
            gender: "any"
        },
        officialUrl: "https://maandhan.in"
    },

    "pmay": {
        id: "pmay",
        name: {
            en: "Pradhan Mantri Awas Yojana – Urban 2.0",
            hi: "प्रधानमंत्री आवास योजना – शहरी 2.0",
            ta: "பிரதான மந்திரி ஆவாஸ் யோஜனா – நகர்ப்புறம் 2.0"
        },
        description: {
            en: "Affordable housing for economically weaker sections and lower-income groups.",
            hi: "आर्थिक रूप से कमजोर वर्गों और निम्न-आय समूहों के लिए किफायती आवास।",
            ta: "பொருளாதாரத்தில் பின்தங்கிய மற்றும் குறைந்த வருமானம் கொண்ட பிரிவினருக்கு மலிவுக் குடியிருப்பு."
        },
        criteria: {
            occupation: ["any"],
            gender: "any",
            incomeLimit: true
        },
        officialUrl: "https://pmay-urban.gov.in/pmay-u-2.0-guidelines"
    },

    "pmjdy": {
        id: "pmjdy",
        name: {
            en: "Pradhan Mantri Jan Dhan Yojana",
            hi: "प्रधानमंत्री जन धन योजना",
            ta: "பிரதான மந்திரி ஜன் தன் யோஜனா"
        },
        description: {
            en: "Financial inclusion scheme providing bank accounts, insurance, and pension access to all citizens.",
            hi: "सभी नागरिकों को बैंक खाता, बीमा और पेंशन की सुविधा प्रदान करने वाली वित्तीय समावेशन योजना।",
            ta: "அனைத்து குடிமக்களுக்கும் வங்கிக் கணக்கு, காப்பீடு மற்றும் ஓய்வூதிய வசதி அளிக்கும் நிதி ஒருங்கிணைப்புத் திட்டம்."
        },
        criteria: {
            minAge: 10,
            occupation: ["any"],
            gender: "any"
        },
        officialUrl: "https://pmjdy.gov.in"
    },

    "pmjjby": {
        id: "pmjjby",
        name: {
            en: "Pradhan Mantri Jeevan Jyoti Bima Yojana",
            hi: "प्रधानमंत्री जीवन ज्योति बीमा योजना",
            ta: "பிரதான மந்திரி ஜீவன் ஜோதி பீமா யோஜனா"
        },
        description: {
            en: "Life insurance scheme with ₹2 lakh coverage at ₹436 annual premium.",
            hi: "₹436 वार्षिक प्रीमियम पर ₹2 लाख कवरेज वाली जीवन बीमा योजना।",
            ta: "₹436 ஆண்டு பிரீமியத்தில் ₹2 லட்சம் காப்பீடு வழங்கும் ஆயுள் காப்பீட்டுத் திட்டம்."
        },
        criteria: {
            minAge: 18,
            maxAge: 50,
            occupation: ["any"],
            gender: "any"
        },
        officialUrl: "https://jansuraksha.gov.in"
    },

    "pmsby": {
        id: "pmsby",
        name: {
            en: "Pradhan Mantri Suraksha Bima Yojana",
            hi: "प्रधानमंत्री सुरक्षा बीमा योजना",
            ta: "பிரதான மந்திரி சுரக்ஷா பீமா யோஜனா"
        },
        description: {
            en: "Accidental death and disability insurance at just ₹20 per year.",
            hi: "केवल ₹20 प्रति वर्ष में दुर्घटना मृत्यु और विकलांगता बीमा।",
            ta: "ஆண்டுக்கு வெறும் ₹20-ல் விபத்து மரணம் மற்றும் ஊனமுற்ற நிலைக்கு காப்பீடு."
        },
        criteria: {
            minAge: 18,
            maxAge: 70,
            occupation: ["any"],
            gender: "any"
        },
        officialUrl: "https://jansuraksha.gov.in"
    },

    "mudra": {
        id: "mudra",
        name: {
            en: "Pradhan Mantri MUDRA Yojana",
            hi: "प्रधानमंत्री मुद्रा योजना",
            ta: "பிரதான மந்திரி முத்ரா யோஜனா"
        },
        description: {
            en: "Collateral-free microenterprise credit up to ₹10 lakh; Tarun Plus up to ₹20 lakh only for borrowers who repaid a Tarun loan. Lender appraisal required.",
            hi: "सूक्ष्म उद्यम के लिए बिना जमानत ₹10 लाख तक ऋण; तरुण ऋण चुका चुके आवेदकों को ही तरुण प्लस ₹20 लाख तक। ऋणदाता का मूल्यांकन आवश्यक।",
            ta: "சிறுதொழிலுக்கு பிணையமில்லா ₹10 லட்சம் வரை கடன்; தருண் கடனைத் திருப்பிச் செலுத்தியவர்களுக்கு மட்டும் தருண் பிளஸ் ₹20 லட்சம் வரை. கடன் நிறுவன மதிப்பீடு அவசியம்."
        },
        criteria: {
            minAge: 18,
            occupation: ["business", "entrepreneur", "self_employed"],
            gender: "any"
        },
        verify: ["businessLoan"],
        officialUrl: "https://mudra.org.in"
    },

    "ujjwala": {
        id: "ujjwala",
        name: {
            en: "Pradhan Mantri Ujjwala Yojana",
            hi: "प्रधानमंत्री उज्ज्वला योजना",
            ta: "பிரதான மந்திரி உஜ்வலா யோஜனா"
        },
        description: {
            en: "Deposit-free LPG connection for adult women from eligible poor households without another LPG connection; official verification required.",
            hi: "पात्र गरीब परिवार की वयस्क महिला को जमा-मुक्त LPG कनेक्शन, यदि परिवार में अन्य LPG कनेक्शन नहीं है; आधिकारिक सत्यापन आवश्यक।",
            ta: "வேறு LPG இணைப்பில்லாத தகுதியான ஏழைக் குடும்பத்தின் பெரிய வயதுப் பெண்ணுக்கு பிணையமில்லா LPG இணைப்பு; அரசு சரிபார்ப்பு அவசியம்."
        },
        criteria: {
            minAge: 18,
            occupation: ["any"],
            gender: "female"
        },
        verify: ["household", "sourceRules"],
        verification: {
            en: "Prescribed poor-household deprivation declaration and no LPG connection in any household member's name; verify with distributor",
            ta: "நிர்ணயிக்கப்பட்ட வறுமை அறிவிப்பும் குடும்ப உறுப்பினர் எவரின் பெயரிலும் LPG இணைப்பு இல்லாததும்; விநியோகஸ்தரிடம் உறுதி செய்யவும்",
            hi: "निर्धारित वंचना घोषणा और परिवार के किसी सदस्य के नाम LPG कनेक्शन न होना; वितरक से पुष्टि करें"
        },
        officialUrl: "https://pmuy.gov.in/Ujjwala2.html"
    },

    "scholarship-nsp": {
        id: "scholarship-nsp",
        name: {
            en: "National Scholarship Portal Schemes",
            hi: "राष्ट्रीय छात्रवृत्ति पोर्टल योजनाएं",
            ta: "தேசிய உதவித்தொகை போர்டல் திட்டங்கள்"
        },
        description: {
            en: "Various scholarships for students from pre-matric to post-doctoral levels based on merit and economic background.",
            hi: "प्री-मैट्रिक से पोस्ट-डॉक्टोरल स्तर तक के छात्रों के लिए योग्यता और आर्थिक पृष्ठभूमि के आधार पर विभिन्न छात्रवृत्तियां।",
            ta: "தகுதி மற்றும் பொருளாதார பின்னணியின் அடிப்படையில் முன்-மெட்ரிக் முதல் முனைவர் பட்ட நிலை வரை மாணவர்களுக்கான பல்வேறு உதவித்தொகைகள்."
        },
        criteria: {
            occupation: ["student"],
            gender: "any"
        },
        requiredDocuments: {
            en: ["Aadhaar Card", "School/College Enrollment Certificate", "Income Certificate", "Bank Account Passbook", "Caste Certificate (if applicable)", "Passport-size Photographs"],
            hi: ["आधार कार्ड", "स्कूल/कॉलेज नामांकन प्रमाण पत्र", "आय प्रमाण पत्र", "बैंक खाता पासबुक", "जाति प्रमाण पत्र (यदि लागू हो)", "पासपोर्ट साइज फोटो"],
            ta: ["ஆதார் அட்டை", "பள்ளி/கல்லூரி சேர்க்கை சான்றிதழ்", "வருமானச் சான்றிதழ்", "வங்கிக் கணக்கு பாஸ்புக்", "சாதிச் சான்றிதழ் (பொருந்தினால்)", "பாஸ்போர்ட் அளவு புகைப்படங்கள்"]
        },
        verify: ["scholarship"],
        officialUrl: "https://scholarships.gov.in"
    },

    "ayushman-bharat": {
        id: "ayushman-bharat",
        name: {
            en: "Ayushman Bharat (PM-JAY)",
            hi: "आयुष्मान भारत (PM-JAY)",
            ta: "ஆயுஷ்மான் பாரத் (PM-JAY)"
        },
        description: {
            en: "Health insurance coverage up to ₹5 lakh per family per year for secondary and tertiary hospitalization.",
            hi: "माध्यमिक और तृतीयक अस्पताल में भर्ती के लिए प्रति परिवार प्रति वर्ष ₹5 लाख तक का स्वास्थ्य बीमा कवरेज।",
            ta: "இரண்டாம் நிலை மற்றும் மூன்றாம் நிலை மருத்துவமனை சிகிச்சைக்கு ஒவ்வொரு குடும்பத்திற்கும் ஆண்டுக்கு ₹5 லட்சம் வரை மருத்துவக் காப்பீடு."
        },
        criteria: {
            occupation: ["any"],
            gender: "any",
            bpl: true
        },
        verify: ["pmjay"],
        officialUrl: "https://pmjay.gov.in"
    },

    "pmkvy": {
        id: "pmkvy",
        name: {
            en: "Pradhan Mantri Kaushal Vikas Yojana (PMKVY)",
            hi: "प्रधानमंत्री कौशल विकास योजना (PMKVY)",
            ta: "பிரதான மந்திரி கௌஷல் விகாஸ் யோஜனா (PMKVY)"
        },
        description: {
            en: "Free skill training and certification for Indian youth to improve employability.",
            hi: "भारतीय युवाओं की रोजगार क्षमता बढ़ाने के लिए मुफ्त कौशल प्रशिक्षण और प्रमाणन।",
            ta: "இந்திய இளைஞர்களின் வேலைவாய்ப்பை மேம்படுத்த இலவச திறன் பயிற்சி மற்றும் சான்றிதழ்."
        },
        criteria: {
            minAge: 15,
            maxAge: 45,
            occupation: ["student", "unemployed", "worker", "any"],
            gender: "any"
        },
        officialUrl: "https://pmkvyofficial.org"
    },

    "sukanya-samriddhi": {
        id: "sukanya-samriddhi",
        name: {
            en: "Sukanya Samriddhi Yojana",
            hi: "सुकन्या समृद्धि योजना",
            ta: "சுகன்யா சம்ருத்தி யோஜனா"
        },
        description: {
            en: "Savings scheme for the girl child with attractive interest rates and tax benefits. Account can be opened for girls under 10.",
            hi: "आकर्षक ब्याज दर और कर लाभ के साथ बालिकाओं के लिए बचत योजना। 10 वर्ष से कम उम्र की बालिकाओं के लिए खाता खोला जा सकता है।",
            ta: "கவர்ச்சிகரமான வட்டி விகிதங்கள் மற்றும் வரிச் சலுகைகளுடன் பெண் குழந்தைக்கான சேமிப்புத் திட்டம். 10 வயதுக்குட்பட்ட பெண்களுக்கு கணக்கு தொடங்கலாம்."
        },
        criteria: {},
        browseOnly: true,
        verify: ["childAccount"],
        officialUrl: "https://www.indiapost.gov.in/VAS/Pages/News/IP_24102024_Ebook_SB_English.pdf#page=22"
    },

    "atal-pension": {
        id: "atal-pension",
        name: {
            en: "Atal Pension Yojana (APY)",
            hi: "अटल पेंशन योजना (APY)",
            ta: "அடல் ஓய்வூதியத் திட்டம் (APY)"
        },
        description: {
            en: "Guaranteed pension of ₹1,000 to ₹5,000 per month after age 60 for unorganized sector workers.",
            hi: "असंगठित क्षेत्र के श्रमिकों के लिए 60 वर्ष की आयु के बाद ₹1,000 से ₹5,000 प्रति माह की गारंटीकृत पेंशन।",
            ta: "அமைப்புசாரா தொழிலாளர்களுக்கு 60 வயதுக்குப் பிறகு மாதம் ₹1,000 முதல் ₹5,000 வரை உத்தரவாதமான ஓய்வூதியம்."
        },
        criteria: {
            minAge: 18,
            maxAge: 40,
            occupation: ["worker", "self_employed", "any"],
            gender: "any"
        },
        officialUrl: "https://npscra.nsdl.co.in/scheme-details.php"
    },

    "stand-up-india": {
        id: "stand-up-india",
        name: {
            en: "Stand-Up India Scheme",
            hi: "स्टैंड-अप इंडिया योजना",
            ta: "ஸ்டான்ட்-அப் இந்தியா திட்டம்"
        },
        description: {
            en: "Bank loans from ₹10 lakh to ₹1 crore for SC/ST and women entrepreneurs.",
            hi: "अनुसूचित जाति/जनजाति और महिला उद्यमियों के लिए ₹10 लाख से ₹1 करोड़ तक का बैंक ऋण।",
            ta: "SC/ST மற்றும் பெண் தொழில்முனைவோருக்கு ₹10 லட்சம் முதல் ₹1 கோடி வரை வங்கிக் கடன்."
        },
        criteria: {
            minAge: 18,
            occupation: ["entrepreneur", "business", "self_employed"],
            gender: "any"
        },
        verify: ["enterprise"],
        sourceDate: "2026-11-11",
        catalogAdded: true,
        officialUrl: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2334978&lang=1&reg=3"
    },

    "tn-free-laptop": {
        id: "tn-free-laptop",
        name: {
            en: "Tamil Nadu Free Laptop Scheme",
            hi: "तमिलनाडु मुफ्त लैपटॉप योजना",
            ta: "தமிழ்நாடு இலவச லேப்டாப் திட்டம்"
        },
        description: {
            en: "Tamil Nadu’s “The World in Your Hands” programme distributes laptops to students in higher education. Check with your institution about coverage and distribution.",
            hi: "तमिलनाडु की “द वर्ल्ड इन योर हैंड्स” योजना उच्च शिक्षा के छात्रों को लैपटॉप देती है। अपने संस्थान से पात्रता और वितरण की जानकारी लें।",
            ta: "தமிழ்நாட்டின் “உலகம் உங்கள் கையில்” திட்டம் உயர்கல்வி மாணவர்களுக்கு மடிக்கணினி வழங்குகிறது. உங்கள் கல்வி நிறுவனத்தில் பயனாளர் பட்டியல் மற்றும் விநியோகம் பற்றி விசாரிக்கவும்."
        },
        criteria: {
            occupation: ["student"],
            gender: "any",
            state: "tamil_nadu"
        },
        requiredDocuments: { en: [], hi: [], ta: [] },
        discoveryOnly: true, // Previous laptop program; the 2026–27 Vetri rollout appears in personalized results.
        officialUrl: "https://elcotlaptop.tn.gov.in/"
    },
    "tn-tribal-scholarship": {
        "name": {
            "en": "Tamil Nadu Special Scholarship for Tribal Students",
            "ta": "பழங்குடியினருக்கான சிறப்புக் கல்வி உதவித்தொகை",
            "hi": "तमिलनाडु जनजातीय विद्यार्थियों के लिए विशेष छात्रवृत्ति"
        },
        "description": {
            "en": "Tamil Nadu issued a new government order on this special scholarship on 16 October 2026. Check covered courses, requirements and the application route with Tribal Welfare.",
            "ta": "இந்தச் சிறப்புக் கல்வி உதவித்தொகைக்கான அரசாணை 16 அக்டோபர் 2026 அன்று வெளியானது. எந்தப் படிப்புகளுக்குப் பொருந்தும், எப்படி விண்ணப்பிப்பது என்பதைப் பழங்குடியினர் நலத்துறையிடம் சரிபார்க்கவும்.",
            "hi": "इस विशेष छात्रवृत्ति पर तमिलनाडु ने 16 अक्टूबर 2026 को सरकारी आदेश जारी किया। पाठ्यक्रम, शर्तें और आवेदन प्रक्रिया जनजातीय कल्याण विभाग से जाँचें।"
        },
        "criteria": {
            "occupation": [
                "student"
            ],
            "state": "tamil_nadu"
        },
        "verify": [
            "tribalStudy"
        ],
        "aliases": [
            "tribal scholarship",
            "special tribal scholarship",
            "பழங்குடியினர் உதவித்தொகை"
        ],
        "officialUrl": "https://www.tntribalwelfare.tn.gov.in/Documents/GO_Ms_No_77_dt_16_10_2026.pdf",
        "sourceDate": "2026-10-16",
        "id": "tn-tribal-scholarship",
        "catalogAdded": true,
        "browseOnly": true
    },
    "tamil-pudhalvan": {
        "name": {
            "en": "Tamil Pudhalvan",
            "ta": "தமிழ் புதல்வன்",
            "hi": "तमिल पुधलवन"
        },
        "description": {
            "en": "Tamil Nadu higher-education support for eligible students. Check school history, course and institution requirements on the department site.",
            "ta": "தகுதியுள்ள மாணவர்களுக்கு தமிழ்நாடு அரசின் உயர்கல்வி உதவித்தொகை. பள்ளிப் படிப்பு, பாடநெறி, கல்வி நிறுவன நிபந்தனைகளைத் துறை தளத்தில் பாருங்கள்.",
            "hi": "पात्र विद्यार्थियों के लिए तमिलनाडु की उच्च शिक्षा सहायता। स्कूल, पाठ्यक्रम और संस्था की शर्तें विभाग की वेबसाइट पर देखें।"
        },
        "criteria": {
            "occupation": [
                "student"
            ],
            "state": "tamil_nadu", "gender": "male"
        },
        "verify": [
            "schoolHistory"
        ],
        "aliases": [
            "tamil pudhalvan",
            "tamil puthalvan",
            "தமிழ்ப்புதல்வன்"
        ],
        "officialUrl": "https://www.tnsocialwelfare.tn.gov.in/ta/node/6710",
        "id": "tamil-pudhalvan",
        "catalogAdded": true
    },
    "pudhumai-penn": {
        "name": {
            "en": "Pudhumai Penn",
            "ta": "புதுமைப் பெண்",
            "hi": "पुधुमै पेण"
        },
        "description": {
            "en": "Tamil Nadu higher-education assistance for eligible women students. Check school history and course requirements on the department site.",
            "ta": "தகுதியுள்ள மாணவிகளுக்கான தமிழ்நாடு அரசின் உயர்கல்வி உதவி. பள்ளிப் படிப்பு, பாடநெறி நிபந்தனைகளைத் துறை தளத்தில் பாருங்கள்.",
            "hi": "पात्र छात्राओं के लिए तमिलनाडु की उच्च शिक्षा सहायता। स्कूल और पाठ्यक्रम की शर्तें विभाग की वेबसाइट पर देखें।"
        },
        "criteria": {
            "occupation": [
                "student"
            ],
            "state": "tamil_nadu",
            "gender": "female"
        },
        "verify": [
            "schoolHistory"
        ],
        "aliases": [
            "pudhumai penn",
            "puthumai pen",
            "புதுமை பெண்"
        ],
        "officialUrl": "https://tnsocialwelfare.tn.gov.in/en/node/6675",
        "id": "pudhumai-penn",
        "catalogAdded": true
    },
    "pm-surya-ghar": {
        "name": {
            "en": "PM Surya Ghar: Muft Bijli Yojana",
            "ta": "பிஎம் சூர்யா கர் மின் திட்டம்",
            "hi": "पीएम सूर्य घर: मुफ्त बिजली योजना"
        },
        "description": {
            "en": "Central assistance for rooftop solar installations for eligible households. The Ministry reported a pause in new applications on 18 December 2026. Current slot availability could not be independently confirmed. Check the national portal; JanMitra does not verify your electricity account or roof.",
            "ta": "தகுதியுள்ள வீடுகளில் மேற்கூரை சூரிய மின் அமைப்புக்கான ஒன்றிய அரசு உதவி. 18 டிசம்பர் 2026 அன்று புதிய விண்ணப்பங்கள் நிறுத்தப்பட்டதாக அமைச்சகம் தெரிவித்தது. தற்போதைய விண்ணப்ப இடங்களைத் தனியாக உறுதிசெய்ய முடியவில்லை. தேசிய தளத்தைப் பாருங்கள்; மின் இணைப்பு மற்றும் மேற்கூரைத் தகுதியை JanMitra சரிபார்க்காது.",
            "hi": "पात्र घरों में छत पर सौर पैनल लगाने के लिए केंद्रीय सहायता। 18 दिसंबर 2026 को मंत्रालय ने नए आवेदन रोकने की सूचना दी। वर्तमान स्लॉट की स्वतंत्र पुष्टि नहीं हो सकी। राष्ट्रीय पोर्टल देखें; JanMitra बिजली कनेक्शन या छत की पात्रता नहीं जाँचता।"
        },
        "criteria": {},
        "verify": [
            "solarHome"
        ],
        "aliases": [
            "pm surya ghar",
            "surya ghar",
            "rooftop solar",
            "சூர்யா கர்"
        ],
        "officialUrl": "https://pmsuryaghar.gov.in/",
        "statusSourceUrl": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2351419&lang=1&reg=3",
        "sourceDate": "2026-12-18",
        "id": "pm-surya-ghar",
        "catalogAdded": true,
        "browseOnly": true
    },
    "pm-viksit-bharat-rozgar": {
        "name": {
            "en": "PM Viksit Bharat Rozgar Yojana",
            "ta": "பிஎம் விக்சித் பாரத் வேலைவாய்ப்புத் திட்டம்",
            "hi": "पीएम विकसित भारत रोजगार योजना"
        },
        "description": {
            "en": "EPFO employment incentives, including a route for qualifying first-time employees. Check official joining dates, wages and EPF contributions.",
            "ta": "முதல்முறை வேலைக்குச் சேரும் தகுதியுள்ள ஊழியர்களுக்கும் உதவி வழங்கும் EPFO திட்டம். சேர்ந்த தேதி, ஊதியம், EPF பங்களிப்பைப் பற்றிய அதிகாரப்பூர்வ விதிகளைப் பாருங்கள்.",
            "hi": "ईपीएफओ रोजगार प्रोत्साहन, जिसमें पात्र पहली बार नौकरी करने वाले कर्मचारी शामिल हैं। नौकरी की तारीख, वेतन और ईपीएफ अंशदान की शर्तें देखें।"
        },
        "criteria": {},
        "verify": [
            "epf"
        ],
        "aliases": [
            "pmvbry",
            "viksit bharat rozgar",
            "विकसित भारत रोजगार"
        ],
        "officialUrl": "https://pmvbry.epfindia.gov.in/",
        "id": "pm-viksit-bharat-rozgar",
        "catalogAdded": true,
        "browseOnly": true
    }

};

// Scheme name aliases for fuzzy matching
// New records share one source for display, assessment, and guides.
for (const item of SCHEME_EXPANSION) {
    if (Object.hasOwn(VERIFIED_SCHEMES, item.id)) throw new Error('Duplicate scheme: ' + item.id);
    VERIFIED_SCHEMES[item.id] = {
        id: item.id,
        name: item.name,
        description: item.description,
        category: item.category,
        criteria: { ...item.criteria, ...(item.state === 'central' ? {} : { state: item.state }) },
        browseOnly: item.browseOnly,
        profileChecks: item.profileChecks,
        verify: ['sourceRules'],
        verification: item.verification,
        aliases: item.aliases,
        officialUrl: item.officialUrl,
        statusSourceUrl: item.statusSourceUrl,
        verifiedOn: item.verifiedOn
    };
}

// Source-verified employment and enterprise screening, not official approval.
Object.assign(VERIFIED_SCHEMES['pm-viksit-bharat-rozgar'],{
    criteria:{occupation:['private-employee']},browseOnly:false,verifiedOn:'2026-12-28',
    description:{en:'Part A provides a qualifying first-time EPF contributor up to ₹15,000 in two instalments, subject to joining between 1 August 2025 and 31 July 2027, gross joining wage up to ₹1 lakh and contribution requirements. Part B is an employer incentive, not employee cash.',ta:'பிரிவு A முதல் EPF பங்களிப்பவருக்கு இரண்டு தவணையில் ₹15,000 வரை. 1 ஆகஸ்ட் 2025–31 ஜூலை 2027 சேர்க்கை, மொத்த மாத ஊதியம் ₹1 லட்சம் வரை, பங்களிப்பு விதிகள் பொருந்தும். பிரிவு B முதலாளிக்கான ஊக்கத்தொகை.',hi:'भाग A पात्र प्रथम EPF अंशदाता को दो किस्तों में ₹15,000 तक देता है। 1 अगस्त 2025–31 जुलाई 2027 नियुक्ति, सकल मासिक वेतन ₹1 लाख तक और अंशदान की शर्तें लागू। भाग B नियोक्ता का प्रोत्साहन है।'},
    profileChecks:{firstEpfJob:'yes',epfJoiningWage:'yes',epfSixMonths:'yes'},
    verification:{en:'Part A: first-ever EPF contributor, joining 1 Aug 2025–31 Jul 2027, gross monthly joining wages up to ₹1 lakh, required contribution months and UAN face authentication; second instalment requires 12 months and financial literacy.',ta:'பிரிவு A: முதல் EPF பங்களிப்பு, 1 ஆகஸ்ட் 2025–31 ஜூலை 2027 சேர்க்கை, சேர்ந்தபோது மொத்த மாத ஊதியம் ₹1 லட்சம் வரை, பங்களிப்பு மாதங்கள், UAN முக அங்கீகாரம்; இரண்டாம் தவணைக்கு 12 மாதமும் நிதிக் கல்வியும்.',hi:'भाग A: प्रथम EPF अंशदाता, 1 अगस्त 2025–31 जुलाई 2027 नियुक्ति, प्रारंभिक सकल मासिक वेतन ₹1 लाख तक, आवश्यक अंशदान और UAN चेहरा प्रमाणीकरण; दूसरी किस्त हेतु 12 माह और वित्तीय साक्षरता।'},
    statusSourceUrl:'https://pmvbry.epfindia.gov.in/wp-content/themes/epfo-child/assets/images/PMVBRY-Final.pdf#page=10'
});
Object.assign(VERIFIED_SCHEMES['tn-twees'],{
    criteria:{...VERIFIED_SCHEMES['tn-twees'].criteria,occupation:['self_employed','business','entrepreneur','homemaker','unemployed'],gender:'female'},
    browseOnly:false,profileChecks:{newEnterprise:'yes'},verifiedOn:'2026-12-28'
});

Object.assign(VERIFIED_SCHEMES['tn-uwwb-pension'],{
    criteria:{...VERIFIED_SCHEMES['tn-uwwb-pension'].criteria,occupation:['farmer','worker','self_employed','private-employee','senior_citizen','business','homemaker','unemployed']},
    browseOnly:false,profileChecks:{boardMembership:'yes'},verifiedOn:'2026-12-28'
});
Object.assign(VERIFIED_SCHEMES['tn-uwwb-spectacles'],{
    criteria:{...VERIFIED_SCHEMES['tn-uwwb-spectacles'].criteria,occupation:['farmer','worker','self_employed','private-employee','senior_citizen','business','homemaker','unemployed']},
    browseOnly:false,profileChecks:{boardMembership:'yes',boardSpectacles:'yes'},verifiedOn:'2026-12-28'
});
Object.assign(VERIFIED_SCHEMES['tn-uwwb-higher-education'],{
    browseOnly:false,profileChecks:{parentBoardEducation:'yes'},verifiedOn:'2026-12-28'
});

// Check uncollected official conditions instead of claiming qualification based on age alone.
const ADDITIONAL_RULE_EVIDENCE={
  "pmjdy": {
    "officialUrl": "https://www.pmjdy.gov.in/scheme-detail.aspx",
    "verify": [
      "sourceRules"
    ],
    "verification": {
      "en": "A person without another bank account; confirm accepted KYC with the bank",
      "ta": "வேறு வங்கிக் கணக்கு இல்லாதவர்; வங்கி ஏற்கும் KYC ஆவணங்களை உறுதி செய்யவும்",
      "hi": "अन्य बैंक खाता न होना; बैंक से KYC की पुष्टि करें"
    }
  },
  "pmjjby": {
    "officialUrl": "https://jansuraksha.gov.in/Files/PMJJBY/English/Rules.pdf",
    "verify": [
      "sourceRules"
    ],
    "verification": {
      "en": "Participating bank/post office account, one enrolment and auto-debit consent",
      "ta": "பங்கேற்கும் வங்கி/அஞ்சலகக் கணக்கு, ஒரே பதிவு மற்றும் தானியங்கிப் பிடித்த ஒப்புதல்",
      "hi": "भागीदार बैंक/डाकघर खाता, एक नामांकन और ऑटो-डेबिट सहमति"
    }
  },
  "pmsby": {
    "officialUrl": "https://jansuraksha.gov.in/Files/PMSBY/English/Rules.pdf",
    "verify": [
      "sourceRules"
    ],
    "verification": {
      "en": "Eligible account, one enrolment and premium auto-debit consent",
      "ta": "தகுதியான கணக்கு, ஒரே பதிவு மற்றும் காப்பீட்டுக் கட்டணம் தானியங்கிப் பிடித்த ஒப்புதல்",
      "hi": "पात्र खाता, एक नामांकन और प्रीमियम ऑटो-डेबिट सहमति"
    }
  },
  "pmkvy": {
    "officialUrl": "https://www.msde.gov.in/offerings/schemes-and-services/details/pradhan-mantri-kaushal-vikas-yojana-4-0-pmkvy-4-0-2021-ITO3ATMtQWa",
    "verify": [
      "sourceRules"
    ],
    "verification": {
      "en": "Indian nationality, valid Aadhaar, job-role eligibility and prior experience for RPL where required",
      "ta": "இந்திய குடியுரிமை, செல்லுபடியான ஆதார், வேலைப் பிரிவு தகுதி மற்றும் RPL-க்கு தேவையான முன் அனுபவம்",
      "hi": "भारतीय नागरिकता, वैध आधार, जॉब रोल की पात्रता और RPL का लागू पूर्व अनुभव"
    }
  },
  "atal-pension": {
    "officialUrl": "https://pfrda.org.in/w/faqs/atal-pension-yojana",
    "verify": [
      "sourceRules"
    ],
    "verification": {
      "en": "Indian citizenship, savings account and no current or previous income-tax payer status for new enrolment",
      "ta": "இந்திய குடியுரிமை, சேமிப்புக் கணக்கு, புதிய பதிவிற்கு தற்போதோ முன்போ வருமானவரி செலுத்தாத நிலை",
      "hi": "भारतीय नागरिकता, बचत खाता और नए नामांकन के लिए वर्तमान या पूर्व आयकरदाता न होना"
    }
  },
  "pm-kisan-maandhan": {
    "officialUrl": "https://pmkisan.gov.in/Documents/PMKMYFAQs.pdf",
    "verify": [
      "sourceRules"
    ],
    "verification": {
      "en": "Cultivable land up to 2 hectares in records at the required date, exclusions and existing social-security scheme membership",
      "ta": "உரிய தேதியில் பதிவில் உள்ள 2 ஹெக்டேர் வரை விவசாய நிலம், விலக்கு விதிகள் மற்றும் ஏற்கெனவே உள்ள சமூகப் பாதுகாப்புத் திட்ட உறுப்பினர் நிலை",
      "hi": "निर्धारित तिथि के अभिलेख में 2 हेक्टेयर तक कृषि भूमि, अपवर्जन और वर्तमान सामाजिक सुरक्षा सदस्यता"
    }
  }
};
for(const [id, evidence] of Object.entries(ADDITIONAL_RULE_EVIDENCE)) Object.assign(VERIFIED_SCHEMES[id],evidence);

// The same scheme includes short-term training and the separate RPL age band.
// Eligibility remains subject to the selected official course and active intake.
Object.assign(VERIFIED_SCHEMES.pmkvy, {
    criteria:{...VERIFIED_SCHEMES.pmkvy.criteria,maxAge:59},
    verification:{en:'Short-term and special project ages 15–45; RPL ages 18–59 with prior experience. Confirm citizenship, Aadhaar, course eligibility and active batch.',ta:'குறுகிய/சிறப்பு பயிற்சி 15–45; RPL 18–59, முன் அனுபவம் தேவை. குடியுரிமை, ஆதார், பாடத் தகுதி, நடப்பு தொகுதி உறுதி.',hi:'लघु व विशेष प्रशिक्षण 15–45; RPL 18–59 और पूर्व अनुभव। नागरिकता, आधार, पाठ्यक्रम पात्रता और सक्रिय बैच की पुष्टि करें।'}
});
Object.assign(VERIFIED_SCHEMES.pmjdy,{officialUrl:'https://www.pmjdy.gov.in/scheme'});

// Updated rural livestock terms from the department portal and December Gazette.
Object.assign(VERIFIED_SCHEMES['vetri-magalir-goats'],{
    criteria:{state:'tamil_nadu',minAge:18,maxAge:60,residence:'rural',maxAnnualIncome:250000},
    statusSourceUrl:'https://chengalpattu.nic.in/animal-husbandry-and-veterinary-services/',verifiedOn:'2026-12-29'
});
Object.assign(VERIFIED_SCHEMES['tn-free-milch-cow'],{
    criteria:{state:'tamil_nadu',gender:'female',minAge:18,maxAge:60,residence:'rural',maxAnnualIncome:250000},
    discoveryOnly:true,
    verification:{en:'No household milch animal; up to 2.5 acres; no excluded previous benefit or regular government/local-body employment; adequate care. Official portal also describes transgender applications; confirm category with the department. Priority is not approval.',ta:'குடும்பத்தில் கறவை கால்நடை இல்லை; 2.5 ஏக்கர் வரை; விலக்கப்பட்ட முன் உதவி/அரசு அல்லது உள்ளாட்சி பணி இல்லை; பராமரிப்பு வசதி. தளத்தில் திருநங்கை விண்ணப்பமும் உள்ளது; துறையில் உறுதி. முன்னுரிமை ஒப்புதல் அல்ல.',hi:'परिवार में दुधारू पशु नहीं; 2.5 एकड़ तक; अपवर्जित पूर्व लाभ या सरकारी/स्थानीय निकाय नौकरी नहीं; पर्याप्त देखभाल। पोर्टल ट्रांसजेंडर आवेदन भी बताता है; विभाग से पुष्टि। प्राथमिकता मंजूरी नहीं।'},
    statusSourceUrl:'https://chengalpattu.nic.in/animal-husbandry-and-veterinary-services/',verifiedOn:'2026-12-29'
});
Object.assign(VERIFIED_SCHEMES['tn-free-milch-cow'],{description:{"en": "One free milch cow for eligible rural women and transgender applicants identified by the portal, aged 18–60. Priority for BPL, SC/ST and women-headed households; confirm category and selection with the department.", "ta": "18–60 வயது தகுதியான கிராமப்புற மகளிர் மற்றும் தளத்தில் குறிப்பிடப்பட்ட திருநங்கைக்கு கறவை மாடு. BPL, SC/ST, பெண் தலைமை குடும்பம் முன்னுரிமை; துறையில் பிரிவு மற்றும் தேர்வு உறுதி.", "hi": "18–60 आयु की पात्र ग्रामीण महिलाओं और पोर्टल में वर्णित ट्रांसजेंडर आवेदकों को एक दुधारू गाय। BPL, SC/ST, महिला-प्रधान परिवार प्राथमिकता; विभाग से श्रेणी व चयन की पुष्टि।"}});

const SCHEME_ALIASES = {
    "pm kisan": "pm-kisan",
    "pmkisan": "pm-kisan",
    "pm-kisan": "pm-kisan",
    "kisan samman": "pm-kisan",
    "kisan nidhi": "pm-kisan",
    "farmer scheme": "pm-kisan",
    "pm-kisan-maandhan": "pm-kisan-maandhan",
    "kisan maandhan": "pm-kisan-maandhan",
    "kisan pension": "pm-kisan-maandhan",
    "farmer pension": "pm-kisan-maandhan",
    "awas yojana": "pmay",
    "pmay": "pmay",
    "housing scheme": "pmay",
    "jan dhan": "pmjdy",
    "jandhan": "pmjdy",
    "pmjdy": "pmjdy",
    "bank account": "pmjdy",
    "jeevan jyoti": "pmjjby",
    "life insurance": "pmjjby",
    "pmjjby": "pmjjby",
    "suraksha bima": "pmsby",
    "accident insurance": "pmsby",
    "pmsby": "pmsby",
    "mudra": "mudra",
    "mudra loan": "mudra",
    "business loan": "mudra",
    "ujjwala": "ujjwala",
    "lpg scheme": "ujjwala",
    "gas connection": "ujjwala",
    "scholarship": "scholarship-nsp",
    "student scholarship": "scholarship-nsp",
    "nsp": "scholarship-nsp",
    "ayushman": "ayushman-bharat",
    "ayushman bharat": "ayushman-bharat",
    "pmjay": "ayushman-bharat",
    "health insurance": "ayushman-bharat",
    "kaushal vikas": "pmkvy",
    "skill development": "pmkvy",
    "pmkvy": "pmkvy",
    "skill training": "pmkvy",
    "sukanya": "sukanya-samriddhi",
    "sukanya samriddhi": "sukanya-samriddhi",
    "girl child scheme": "sukanya-samriddhi",
    "atal pension": "atal-pension",
    "apy": "atal-pension",
    "pension scheme": "atal-pension",
    "stand up india": "stand-up-india",
    "standup india": "stand-up-india",
    "sc st loan": "stand-up-india",
    "women entrepreneur": "stand-up-india",
    "tamil nadu laptop": "tn-free-laptop",
    "tn laptop": "tn-free-laptop",
    "free laptop": "tn-free-laptop",
    "laptop scheme": "tn-free-laptop",
    "tn-tribal-scholarship": "tn-tribal-scholarship",
    "tribal scholarship": "tn-tribal-scholarship",
    "special tribal scholarship": "tn-tribal-scholarship",
    "பழங்குடியினர் உதவித்தொகை": "tn-tribal-scholarship",
    "tamil-pudhalvan": "tamil-pudhalvan",
    "tamil pudhalvan": "tamil-pudhalvan",
    "tamil puthalvan": "tamil-pudhalvan",
    "தமிழ்ப்புதல்வன்": "tamil-pudhalvan",
    "pudhumai-penn": "pudhumai-penn",
    "pudhumai penn": "pudhumai-penn",
    "puthumai pen": "pudhumai-penn",
    "புதுமை பெண்": "pudhumai-penn",
    "pm-surya-ghar": "pm-surya-ghar",
    "pm surya ghar": "pm-surya-ghar",
    "surya ghar": "pm-surya-ghar",
    "rooftop solar": "pm-surya-ghar",
    "சூர்யா கர்": "pm-surya-ghar",
    "pm-viksit-bharat-rozgar": "pm-viksit-bharat-rozgar",
    "pmvbry": "pm-viksit-bharat-rozgar",
    "viksit bharat rozgar": "pm-viksit-bharat-rozgar",
    "विकसित भारत रोजगार": "pm-viksit-bharat-rozgar"
};

/**
 * Find a scheme by fuzzy name matching
 */
function findSchemeMatches(input) {
    if (!input || typeof input !== 'string') return [];
    const normalizedInput = input.toLowerCase().trim();
    if (Object.hasOwn(VERIFIED_SCHEMES, normalizedInput))
        return [VERIFIED_SCHEMES[normalizedInput]];
    const normalize = value => value.normalize('NFKC').toLowerCase()
        .replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
    const aliases = Object.entries(SCHEME_ALIASES).concat(
        Object.entries(VERIFIED_SCHEMES).flatMap(([id, scheme]) =>
            [...Object.values(scheme.name), ...(scheme.aliases || [])].map(name => [name, id]))
    ).map(([name, id]) => [normalize(name), id]).filter(([name])=>name);
    const query = ' ' + normalize(normalizedInput) + ' ';
    const spans=[];
    for (const [alias,id] of aliases) {
        const needle=' '+alias+' ';
        let start=query.indexOf(needle);
        while(start!==-1) {
            spans.push({id,start,end:start+needle.length});
            start=query.indexOf(needle,start+1);
        }
    }
    // A nested shorter alias (e.g. PM-KISAN in PM-KISAN Maandhan)
    // must not look like a second scheme. Disjoint named schemes remain
    // distinct, so we never pick the longer of two unrelated mentions.
    const specific=spans.filter(a=>!spans.some(b=>a.start>=b.start&&a.end<=b.end&&
        (a.start>b.start||a.end<b.end)));
    return [...new Set(specific.sort((a,b)=>a.start-b.start||b.end-a.end).map(x=>x.id))]
        .map(id=>VERIFIED_SCHEMES[id]).filter(Boolean);
}

function findSchemeByName(input) {
    const matches=findSchemeMatches(input);
    return matches.length===1 ? matches[0] : null;
}

/**
 * Check if a scheme name looks like it could be a government scheme but isn't verified
 */
function isPotentialScam(input) {
    if (!input) return false;
    const lower = input.toLowerCase();
    
    const schemePatterns = [
        /yojana/i, /scheme/i, /mission/i, /abhiyan/i,
        /pradhan mantri/i, /pm[\s-]/i, /sarkar/i, /government/i,
        /sarkari/i, /free money/i, /subsidy/i, /grant/i,
        /திட்டம்/i, /योजना/i, /அரசு/i, /सरकारी/i
    ];

    const looksLikeScheme = schemePatterns.some(p => p.test(lower));

    if (looksLikeScheme && !findSchemeMatches(lower).length) {
        return true;
    }

    return false;
}

/**
 * Get relevant schemes based on user profile
 */
function getRelevantSchemes(userProfile) {
    return Object.values(VERIFIED_SCHEMES)
        .map(scheme => ({ scheme, assessment: checkEligibility(userProfile, scheme, 'en') }))
        .filter(({ assessment }) => assessment.profile_match)
        .sort((a, b) => b.assessment.match_fields.length - a.assessment.match_fields.length)
        .slice(0, 5)
        .map(({ scheme }) => scheme);
}

// Official-source refresh: preserve rule verification instead of treating age alone as eligibility.
Object.assign(VERIFIED_SCHEMES['od-subhadra'], {
    officialUrl:'https://wcd.odisha.gov.in/en/node/184943', verifiedOn:'2026-12-29',
    description:{en:'₹10,000 annually in two instalments for eligible Odisha women, subject to qualifying date, economic conditions, household exclusions and official verification.',ta:'தகுதியுள்ள ஒடிசா பெண்களுக்கு ஆண்டுக்கு ₹10,000 இரண்டு தவணைகளில்; தகுதி தேதி, பொருளாதார விதிகள், குடும்ப விலக்குகள் மற்றும் அரசு சரிபார்ப்பு பொருந்தும்.',hi:'पात्र ओडिशा महिलाओं को दो किस्तों में ₹10,000 वार्षिक; कटऑफ, आर्थिक शर्तें, परिवार अपवर्जन और सरकारी सत्यापन लागू।'}
});
Object.assign(VERIFIED_SCHEMES['wb-kanyashree'], {
    officialUrl:'https://kanyashree.wb.gov.in/', verifiedOn:'2026-12-29',
    description:{en:'K1 annual ₹1,000 and K2 one-time ₹25,000 for qualifying unmarried West Bengal students. Institution verifies age band, education, unmarried status and current income rule.',ta:'தகுதியுள்ள திருமணமாகாத மேற்கு வங்க மாணவிகளுக்கு K1 ஆண்டு ₹1,000, K2 ஒருமுறை ₹25,000. வயது, கல்வி, திருமண நிலை, நடப்பு வருமான விதி நிறுவனம் உறுதி.',hi:'पात्र अविवाहित पश्चिम बंगाल छात्राओं को K1 वार्षिक ₹1,000, K2 एकमुश्त ₹25,000। संस्था आयु, शिक्षा, वैवाहिक स्थिति और वर्तमान आय नियम जाँचे।'}
});

// Current October 2026 Mannin Magal order: limited male-heir exception is not an automatic match.
delete VERIFIED_SCHEMES['tn-mannin-magal'].criteria.gender;
Object.assign(VERIFIED_SCHEMES['tn-mannin-magal'], {
    verifiedOn:'2026-12-29',statusSourceUrl:'https://tahdco.com/assets/documents/goforms/mannin-magal.pdf',
    description:{en:'Land purchase support primarily for landless SC/ST women agricultural labourers aged 18–55, family income up to ₹3 lakh. GO 80 (16 October 2026) provides a limited husband/male heir exception for families without women; official verification required. 50% of lower market/guideline land value up to ₹5 lakh, with seller/history and ten-year lien conditions.',ta:'நிலமற்ற SC/ST பெண் விவசாயத் தொழிலாளர்கள் 18–55, குடும்ப வருமானம் ₹3 லட்சம் வரை. அரசாணை 80 (16.10.2026) மகளிர் இல்லாத குடும்பத்தில் கணவர்/ஆண் வாரிசுக்கு வரையறுக்கப்பட்ட விதிவிலக்கு; அரசு சரிபார்ப்பு. சந்தை/வழிகாட்டி மதிப்பில் குறைவானதில் 50% ₹5 லட்சம் வரை; விற்பவர்/நில வரலாறு மற்றும் 10 ஆண்டு வில்லங்கம்.',hi:'भूमिहीन SC/ST महिला कृषि मजदूर 18–55, परिवार आय ₹3 लाख तक। GO 80 (16 अक्टूबर 2026) महिला रहित परिवार में पति/पुरुष वारिस का सीमित अपवाद; सरकारी जाँच जरूरी। बाजार/गाइडलाइन में कम मूल्य का 50% ₹5 लाख तक; विक्रेता/भूमि इतिहास और दस वर्ष lien की शर्तें।'}
});

Object.assign(VERIFIED_SCHEMES["tn-tribal-scholarship"], {
  "description": {
    "en": "Tamil Nadu issued a new government order on this special scholarship on 16 October 2026. Check covered courses, requirements and the application route with Tribal Welfare. State special scholarship was introduced to equalise the gap between ST and Adi Dravidar/SC pre-matric and post-matric amounts, with the additional expenditure borne by Tamil Nadu. It is a top-up to applicable scholarship, not a flat new unrestricted student grant.",
    "ta": "இந்தச் சிறப்புக் கல்வி உதவித்தொகைக்கான அரசாணை 16 அக்டோபர் 2026 அன்று வெளியானது. எந்தப் படிப்புகளுக்குப் பொருந்தும், எப்படி விண்ணப்பிப்பது என்பதைப் பழங்குடியினர் நலத்துறையிடம் சரிபார்க்கவும். பழங்குடியினர் மற்றும் ஆதிதிராவிடர் பிரி/போஸ்ட் மெட்ரிக் உதவித்தொகை வேறுபாட்டை சமப்படுத்த மாநில சிறப்புத் திட்டம்; கூடுதல் செலவு தமிழக அரசு ஏற்கிறது. பொருந்தும் உதவித்தொகைக்கான கூடுதல் தொகை; கட்டற்ற புதிய பொதுப் பணம் அல்ல.",
    "hi": "इस विशेष छात्रवृत्ति पर तमिलनाडु ने 16 अक्टूबर 2026 को सरकारी आदेश जारी किया। पाठ्यक्रम, शर्तें और आवेदन प्रक्रिया जनजातीय कल्याण विभाग से जाँचें। ST और आदि द्रविड़/SC पूर्व व उत्तर-मैट्रिक छात्रवृत्ति का अंतर बराबर करने हेतु राज्य विशेष योजना; अतिरिक्त खर्च तमिलनाडु वहन करता है। लागू छात्रवृत्ति का पूरक, सभी हेतु नया निश्चित अनुदान नहीं।"
  },
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://www.tntribalwelfare.tn.gov.in/Documents/GO_Ms_No_77_dt_16_10_2026.pdf#page=1"
});

Object.assign(VERIFIED_SCHEMES["tn-free-laptop"], {
  "description": {
    "en": "Tamil Nadu’s “The World in Your Hands” programme distributes laptops to students in higher education. Check with your institution about coverage and distribution. The DoTE page describes the older free laptop programme begun in 2011–12, with a subsequent 2013–14 rule for first-year government/government-aided polytechnic students. This historical record does not establish a separate active 2026–27 intake.",
    "ta": "தமிழ்நாட்டின் “உலகம் உங்கள் கையில்” திட்டம் உயர்கல்வி மாணவர்களுக்கு மடிக்கணினி வழங்குகிறது. உங்கள் கல்வி நிறுவனத்தில் பயனாளர் பட்டியல் மற்றும் விநியோகம் பற்றி விசாரிக்கவும். DoTE பக்கம் 2011–12 தொடங்கிய பழைய இலவச மடிக்கணினித் திட்டம், 2013–14 முதல் அரசு/உதவிபெறும் பாலிடெக்னிக் முதலாம் ஆண்டு விதி குறிப்பிடுகிறது. பழைய பதிவு தனி நடப்பு 2026–27 மனுவை உறுதி செய்யவில்லை.",
    "hi": "तमिलनाडु की “द वर्ल्ड इन योर हैंड्स” योजना उच्च शिक्षा के छात्रों को लैपटॉप देती है। अपने संस्थान से पात्रता और वितरण की जानकारी लें। DoTE पृष्ठ 2011–12 की पुरानी मुफ्त लैपटॉप योजना और 2013–14 से सरकारी/सहायता पॉलिटेक्निक प्रथम वर्ष नियम बताता है। यह ऐतिहासिक रिकॉर्ड अलग सक्रिय 2026–27 आवेदन सिद्ध नहीं करता।"
  },
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://dte.tn.gov.in/schemes-polytechnic-students?s=2025"
});

Object.assign(VERIFIED_SCHEMES["vidiyal-payanam"], {
  "description": {
    "en": "Free travel for women on covered ordinary-fare town buses. It does not cover every bus; ask the conductor whether the service is included. Official Employment and Training Department July 2026 study material reports renaming to Magalir Payanam without changing existing benefits or eligibility; MTC facilities still calls it Vidiyal Payanam. Both names refer to the existing ordinary-fare service; no new blanket all-bus coverage promised.",
    "ta": "திட்டத்தில் உள்ள சாதாரணக் கட்டண நகரப் பேருந்துகளில் மகளிருக்குக் கட்டணமில்லாப் பயணம். எல்லாப் பேருந்துகளுக்கும் பொருந்தாது; நடத்துநரிடம் கேளுங்கள். 2026 ஜூலை வேலைவாய்ப்பு/பயிற்சித் துறை பாடக்குறிப்பு பெயர் மகளிர் பயணம் என மாற்றம், நடப்பு பயன்/தகுதி மாறவில்லை என்கிறது; MTC இன்னும் விடியல் பயணம் என்கிறது. இரு பெயரும் சாதாரணக் கட்டண சேவை; அனைத்து பேருந்துக்கும் புதிய உறுதி இல்லை.",
    "hi": "शामिल साधारण किराये वाली शहरी बसों में महिलाओं के लिए निःशुल्क यात्रा। यह हर बस पर लागू नहीं है; कंडक्टर से पूछें। सरकारी रोजगार प्रशिक्षण जुलाई 2026 सामग्री नाम मगलिर पयनम, लाभ व पात्रता अपरिवर्तित बताती है; MTC अभी विडियल पयनम लिखता है। दोनों नाम साधारण किराया सेवा; सभी बसों का नया कवर नहीं।"
  },
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://tamilnaducareerservices.tn.gov.in/Vle/download_master_course_material/260715685#page=2",
  "aliases": [
    "vidiyal payanam",
    "விடியல் பயணம்",
    "women free bus",
    "magalir payanam",
    "மகளிர் பயணம்"
  ]
});

// Reviewed official-source updates, 29 December 2026.
Object.assign(VERIFIED_SCHEMES["tg-mahalaxmi-bus"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://bhoopalapally.telangana.gov.in/scheme/mahalaxmi-women-empowerment/"
});
Object.assign(VERIFIED_SCHEMES["py-disability-scholarship"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://socwelfare.py.gov.in/differently-abled-persons-download-forms"
});
Object.assign(VERIFIED_SCHEMES["py-disability-aid"], {
  "verifiedOn": "2026-12-29"
});
Object.assign(VERIFIED_SCHEMES["py-old-age-pension"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://styandptg.py.gov.in/2026/JANUARY/EXTRAORDINARYPART-II/1/03-PART-II%20dated%2012-01-2026.pdf#page=2"
});
Object.assign(VERIFIED_SCHEMES["sukanya-samriddhi"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://www.indiapost.gov.in/VAS/DOP_PDFFiles/Savings%20Bank/Sukanya%20Samriddhi%20Account%20Scheme%202019%20English.pdf#page=2"
});
Object.assign(VERIFIED_SCHEMES["scholarship-nsp"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://scholarships.gov.in/Students"
});
Object.assign(VERIFIED_SCHEMES["stand-up-india"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2334978&lang=1&reg=3",
  "description": {
    "en": "Cabinet approved continuation to March 2031 for new enterprises by women, SC and ST entrepreneurs; loans above ₹10 lakh to ₹1 crore, up to 85% of project cost. Confirm current intake with a participating bank.",
    "ta": "மார்ச் 2031 வரை தொடர ஒப்புதல்; பெண்கள், SC/ST புதிய தொழிலுக்கு ₹10 லட்சத்துக்கு மேல் ₹1 கோடி வரை, திட்டச் செலவில் 85% வரை கடன். நடப்பு விண்ணப்பத்தை வங்கியில் உறுதிசெய்யுங்கள்.",
    "hi": "मार्च 2031 तक जारी; महिला, SC/ST के नए उद्यम हेतु ₹10 लाख से अधिक से ₹1 करोड़, परियोजना लागत के 85% तक ऋण। वर्तमान आवेदन बैंक से जाँचें।"
  }
});

// Scheme-specific, intentionally session-only self-reported rules (reviewed 2026-12-29).
const SCOPED_RULE_FIELDS = {
  "scopeClassXI": {
    "label": {
      "en": "Class XI",
      "ta": "11ஆம் வகுப்பு",
      "hi": "कक्षा XI"
    },
    "q": {
      "en": "Are you studying in Class XI now?",
      "ta": "இப்போது 11ஆம் வகுப்பு படிக்கிறீர்களா?",
      "hi": "क्या आप अभी कक्षा XI में पढ़ रहे हैं?"
    },
    "scoped": true
  },
  "scopeBicycleSchool": {
    "label": {
      "en": "Eligible school",
      "ta": "தகுதியான பள்ளி",
      "hi": "पात्र स्कूल"
    },
    "q": {
      "en": "Is your school a Tamil Nadu government, government-aided or partially aided school?",
      "ta": "உங்கள் பள்ளி தமிழக அரசு, அரசு உதவி அல்லது பகுதி அரசு உதவிப் பள்ளியா?",
      "hi": "क्या आपका स्कूल तमिलनाडु का सरकारी, सहायता प्राप्त या आंशिक सहायता प्राप्त स्कूल है?"
    },
    "scoped": true
  },
  "scopeResidentialSchool": {
    "label": {
      "en": "Residential school/hostel",
      "ta": "உறைவிடப் பள்ளி/விடுதி",
      "hi": "आवासीय स्कूल/छात्रावास"
    },
    "q": {
      "en": "Do you stay in a hostel on school premises or attend a residential school?",
      "ta": "பள்ளி வளாக விடுதியில் தங்குகிறீர்களா அல்லது உறைவிடப் பள்ளியில் படிக்கிறீர்களா?",
      "hi": "क्या आप स्कूल परिसर के छात्रावास में रहते हैं या आवासीय स्कूल में पढ़ते हैं?"
    },
    "scoped": true
  },
  "scopeGovtPoly": {
    "label": {
      "en": "Government polytechnic",
      "ta": "அரசு பாலிடெக்னிக்",
      "hi": "सरकारी पॉलिटेक्निक"
    },
    "q": {
      "en": "Are you enrolled at a Tamil Nadu government polytechnic college (not an aided or private college)?",
      "ta": "தமிழக அரசு பாலிடெக்னிக் கல்லூரியில் படிக்கிறீர்களா? அரசு உதவி/தனியார் கல்லூரி அல்ல.",
      "hi": "क्या आप तमिलनाडु के सरकारी पॉलिटेक्निक में पढ़ते हैं, सहायता प्राप्त या निजी में नहीं?"
    },
    "scoped": true
  },
  "scopeST": {
    "label": {
      "en": "Scheduled Tribe community",
      "ta": "பழங்குடியினர் (ST) பிரிவு",
      "hi": "अनुसूचित जनजाति"
    },
    "q": {
      "en": "Do you belong to the Scheduled Tribe (ST) community?",
      "ta": "நீங்கள் பழங்குடியினர் (ST) பிரிவைச் சேர்ந்தவரா?",
      "hi": "क्या आप अनुसूचित जनजाति (ST) वर्ग से हैं?"
    },
    "scoped": true
  },
  "scopeIXtoX": {
    "label": {
      "en": "Class IX or X",
      "ta": "9 அல்லது 10ஆம் வகுப்பு",
      "hi": "कक्षा IX या X"
    },
    "q": {
      "en": "Are you studying Class IX or X at a recognized school?",
      "ta": "அங்கீகரிக்கப்பட்ட பள்ளியில் 9 அல்லது 10ஆம் வகுப்பு படிக்கிறீர்களா?",
      "hi": "क्या आप मान्यता प्राप्त स्कूल में कक्षा IX या X में पढ़ते हैं?"
    },
    "scoped": true
  },
  "scopeIIItoVIII": {
    "label": {
      "en": "Classes III–VIII",
      "ta": "3 முதல் 8ஆம் வகுப்பு",
      "hi": "कक्षा III–VIII"
    },
    "q": {
      "en": "Are you studying in Classes III to VIII now?",
      "ta": "இப்போது 3 முதல் 8ஆம் வகுப்புக்குள் படிக்கிறீர்களா?",
      "hi": "क्या आप अभी कक्षा III से VIII में पढ़ते हैं?"
    },
    "scoped": true
  },
  "scopeGovtAidedSchool": {
    "label": {
      "en": "Government/aided school",
      "ta": "அரசு/அரசு உதவிப் பள்ளி",
      "hi": "सरकारी/सहायता प्राप्त स्कूल"
    },
    "q": {
      "en": "Is your school government or government-aided?",
      "ta": "உங்கள் பள்ளி அரசு அல்லது அரசு உதவிப் பள்ளியா?",
      "hi": "क्या आपका स्कूल सरकारी या सरकारी सहायता प्राप्त है?"
    },
    "scoped": true
  },
  "scopeWidow": {
    "label": {
      "en": "Widow",
      "ta": "விதவை",
      "hi": "विधवा"
    },
    "q": {
      "en": "Are you a widow?",
      "ta": "நீங்கள் விதவையா?",
      "hi": "क्या आप विधवा हैं?"
    },
    "scoped": true
  },
  "scopeDestitute": {
    "label": {
      "en": "Destitution",
      "ta": "ஆதரவற்ற நிலை",
      "hi": "निराश्रित स्थिति"
    },
    "q": {
      "en": "Are you without sufficient support or means of livelihood (destitute)?",
      "ta": "போதிய ஆதரவு அல்லது வாழ்வாதாரம் இல்லாத ஆதரவற்ற நிலையிலா இருக்கிறீர்கள்?",
      "hi": "क्या आप पर्याप्त सहायता या आजीविका के साधन के बिना निराश्रित हैं?"
    },
    "scoped": true
  },
  "scopeBPL": {
    "label": {
      "en": "BPL status",
      "ta": "வறுமைக்கோட்டுக்குக் கீழ்",
      "hi": "गरीबी रेखा से नीचे"
    },
    "q": {
      "en": "Are you officially listed as below the poverty line (BPL)?",
      "ta": "அரசுப் பதிவில் வறுமைக்கோட்டுக்குக் கீழ் (BPL) உள்ளீர்களா?",
      "hi": "क्या आप आधिकारिक रूप से गरीबी रेखा से नीचे (BPL) सूचीबद्ध हैं?"
    },
    "scoped": true
  },
  "scopeDisability80": {
    "label": {
      "en": "Certified disability 80%+",
      "ta": "80% அல்லது மேல் மாற்றுத்திறன்",
      "hi": "प्रमाणित दिव्यांगता 80%+"
    },
    "q": {
      "en": "Does your disability certificate show 80% or more?",
      "ta": "மாற்றுத்திறன் சான்றில் 80% அல்லது அதற்கு மேல் உள்ளதா?",
      "hi": "क्या आपके दिव्यांगता प्रमाणपत्र में 80% या अधिक है?"
    },
    "scoped": true
  },
  "scopeAssets1L": {
    "label": {
      "en": "Immovable assets up to ₹1 lakh",
      "ta": "அசையாச் சொத்து ₹1 லட்சம் வரை",
      "hi": "अचल संपत्ति ₹1 लाख तक"
    },
    "q": {
      "en": "Is the value of your immovable property ₹1 lakh or less?",
      "ta": "உங்கள் அசையாச் சொத்து மதிப்பு ₹1 லட்சம் அல்லது அதற்குக் குறைவா?",
      "hi": "क्या आपकी अचल संपत्ति का मूल्य ₹1 लाख या कम है?"
    },
    "scoped": true
  },
  "scopeSCST": {
    "label": {
      "en": "SC/ST community",
      "ta": "SC/ST சமூகப் பிரிவு",
      "hi": "SC/ST वर्ग"
    },
    "q": {
      "en": "Do you belong to a Scheduled Caste (Adi Dravidar) or Scheduled Tribe community?",
      "ta": "நீங்கள் ஆதிதிராவிடர் (SC) அல்லது பழங்குடியினர் (ST) பிரிவைச் சேர்ந்தவரா?",
      "hi": "क्या आप अनुसूचित जाति (SC) या अनुसूचित जनजाति (ST) से हैं?"
    },
    "scoped": true
  },
  "scopeHasHouseSite": {
    "label": {
      "en": "Own house or house site",
      "ta": "சொந்த வீடு அல்லது வீட்டுமனை",
      "hi": "अपना मकान या आवासीय भूखंड"
    },
    "q": {
      "en": "Do you own a house or a residential house site?",
      "ta": "உங்களுக்குச் சொந்த வீடு அல்லது வீட்டுமனை உள்ளதா?",
      "hi": "क्या आपके पास अपना मकान या आवासीय भूखंड है?"
    },
    "scoped": true
  },
  "scopePriorPlot": {
    "label": {
      "en": "Previous free house site",
      "ta": "முந்தைய இலவச வீட்டுமனை",
      "hi": "पहले निःशुल्क आवासीय भूखंड"
    },
    "q": {
      "en": "Have you already received a government free house site?",
      "ta": "ஏற்கெனவே அரசின் இலவச வீட்டுமனை பெற்றுள்ளீர்களா?",
      "hi": "क्या पहले सरकारी निःशुल्क आवासीय भूखंड मिला है?"
    },
    "scoped": true
  },
  "scopeAnotherFamilyApplication": {
    "label": {
      "en": "Family application",
      "ta": "குடும்பத்தின் மற்ற விண்ணப்பம்",
      "hi": "परिवार का दूसरा आवेदन"
    },
    "q": {
      "en": "Has another person in your family already applied for this same scheme?",
      "ta": "உங்கள் குடும்பத்தில் வேறு ஒருவர் இதே திட்டத்திற்கு ஏற்கெனவே விண்ணப்பித்துள்ளாரா?",
      "hi": "क्या परिवार में किसी और ने इसी योजना के लिए आवेदन किया है?"
    },
    "scoped": true
  },
  "scopeRationNamed": {
    "label": {
      "en": "Name on family ration card",
      "ta": "குடும்ப அட்டையில் பெயர்",
      "hi": "राशन कार्ड में नाम"
    },
    "q": {
      "en": "Is your name on your family ration card?",
      "ta": "உங்கள் குடும்ப அட்டையில் உங்கள் பெயர் உள்ளதா?",
      "hi": "क्या आपका नाम पारिवारिक राशन कार्ड में है?"
    },
    "scoped": true
  },
  "scopeEPatta": {
    "label": {
      "en": "e-Patta in your name",
      "ta": "உங்கள் பெயரில் இ-பட்டா",
      "hi": "आपके नाम ई-पट्टा"
    },
    "q": {
      "en": "Is the e-Patta for the house site registered in your own name?",
      "ta": "வீட்டுமனையின் இ-பட்டா உங்கள் பெயரில் உள்ளதா?",
      "hi": "क्या आवासीय भूखंड का ई-पट्टा आपके अपने नाम है?"
    },
    "scoped": true
  },
  "scopePuccaHouse": {
    "label": {
      "en": "Family owns pucca house",
      "ta": "குடும்பத்தில் சொந்த கான்கிரீட் வீடு",
      "hi": "परिवार का पक्का मकान"
    },
    "q": {
      "en": "Does anyone in your family own a pucca (permanent) house?",
      "ta": "உங்கள் குடும்பத்தில் யாருக்காவது சொந்த நிரந்தர (கான்கிரீட்) வீடு உள்ளதா?",
      "hi": "क्या आपके परिवार में किसी के पास पक्का मकान है?"
    },
    "scoped": true
  },
  "scopePriorHousing": {
    "label": {
      "en": "Previous housing assistance",
      "ta": "முந்தைய வீடு கட்டும் உதவி",
      "hi": "पहले आवास सहायता"
    },
    "q": {
      "en": "Has your family already benefited from another government house-construction scheme?",
      "ta": "உங்கள் குடும்பம் ஏற்கெனவே வேறு அரசின் வீடு கட்டும் திட்டத்தில் பயன் பெற்றதா?",
      "hi": "क्या आपके परिवार ने पहले किसी अन्य सरकारी मकान निर्माण योजना का लाभ लिया है?"
    },
    "scoped": true
  },
  "scopeRationOtherApplication": {
    "label": {
      "en": "Another application on same ration card",
      "ta": "அதே குடும்ப அட்டையில் மற்ற விண்ணப்பம்",
      "hi": "उसी राशन कार्ड पर दूसरा आवेदन"
    },
    "q": {
      "en": "Has someone else on your ration card already applied for this scheme?",
      "ta": "உங்கள் குடும்ப அட்டையில் உள்ள வேறு ஒருவர் இதே திட்டத்திற்கு விண்ணப்பித்துள்ளாரா?",
      "hi": "क्या उसी राशन कार्ड पर किसी और ने इस योजना के लिए आवेदन किया है?"
    },
    "scoped": true
  },
  "scopeADWCommunity": {
    "label": {
      "en": "AD/ST/Christian AD community",
      "ta": "ஆதி திராவிடர்/ST/கிறிஸ்தவ ஆதி திராவிடர்",
      "hi": "AD/ST/ईसाई AD वर्ग"
    },
    "q": {
      "en": "Do you belong to Adi Dravidar, Scheduled Tribe or Christian Adi Dravidar community?",
      "ta": "ஆதிதிராவிடர், பழங்குடியினர் அல்லது கிறிஸ்தவ ஆதிதிராவிடர் பிரிவைச் சேர்ந்தவரா?",
      "hi": "क्या आप आदि द्रविड़, अनुसूचित जनजाति या ईसाई आदि द्रविड़ समुदाय से हैं?"
    },
    "scoped": true
  },
  "scopeADWHigherInstitution": {
    "label": {
      "en": "Recognized government/aided higher education",
      "ta": "அங்கீகரிக்கப்பட்ட அரசு/உதவி உயர்கல்வி",
      "hi": "मान्यता प्राप्त सरकारी/सहायता प्राप्त उच्च शिक्षा"
    },
    "q": {
      "en": "Are you in a recognized government or government-aided higher education institution?",
      "ta": "அங்கீகரிக்கப்பட்ட அரசு அல்லது அரசு உதவி உயர்கல்வி நிறுவனத்தில் படிக்கிறீர்களா?",
      "hi": "क्या आप मान्यता प्राप्त सरकारी या सरकारी सहायता प्राप्त उच्च शिक्षण संस्थान में पढ़ते हैं?"
    },
    "scoped": true
  },
  "scopePaidInstitutionHostel": {
    "label": {
      "en": "Paid institution hostel",
      "ta": "கட்டண கல்வி நிறுவன விடுதி",
      "hi": "सशुल्क संस्थागत छात्रावास"
    },
    "q": {
      "en": "Are you staying in a paid hostel attached to your institution, rather than a free government hostel?",
      "ta": "இலவச அரசு விடுதி அல்லாமல் கல்வி நிறுவனத்தின் கட்டண விடுதியில் தங்குகிறீர்களா?",
      "hi": "क्या आप निःशुल्क सरकारी छात्रावास की बजाय संस्थान के सशुल्क छात्रावास में रहते हैं?"
    },
    "scoped": true
  }
};
const SCOPED_RULE_SCHEMES = {
  "tn-free-bicycle": {
    "scopeClassXI": "yes",
    "scopeBicycleSchool": "yes",
    "scopeResidentialSchool": "no"
  },
  "tn-govt-polytechnic-waiver": {
    "scopeGovtPoly": "yes"
  },
  "tn-st-prematric": {
    "scopeST": "yes",
    "scopeIXtoX": "yes",
    "parentIncomeAtMost250k": "yes"
  },
  "tn-st-girls-incentive": {
    "scopeST": "yes",
    "scopeIIItoVIII": "yes",
    "scopeGovtAidedSchool": "yes"
  },
  "tn-ignwps": {
    "scopeWidow": "yes",
    "scopeDestitute": "yes",
    "scopeBPL": "yes"
  },
  "tn-igndaps": {
    "scopeDisability80": "yes",
    "scopeBPL": "yes"
  },
  "tn-destitute-widow-pension": {
    "scopeWidow": "yes",
    "scopeDestitute": "yes",
    "scopeAssets1L": "yes"
  },
  "tn-samathuva-vettu-manai": {
    "scopeSCST": "yes",
    "scopeHasHouseSite": "no",
    "scopePriorPlot": "no",
    "scopeAnotherFamilyApplication": "no"
  },
  "tn-iniya-illam": {
    "scopeSCST": "yes",
    "scopeRationNamed": "yes",
    "scopeEPatta": "yes",
    "scopePuccaHouse": "no",
    "scopePriorHousing": "no",
    "scopeRationOtherApplication": "no"
  },
  "tn-adw-higher-special": {
    "scopeADWCommunity": "yes",
    "scopeADWHigherInstitution": "yes",
    "scopePaidInstitutionHostel": "yes",
    "parentIncomeAtMost250k": "yes"
  }
};
for(const [id,checks] of Object.entries(SCOPED_RULE_SCHEMES)){const scheme=VERIFIED_SCHEMES[id];Object.assign(scheme,{browseOnly:false,scopedScreening:true,profileChecks:{...scheme.profileChecks,...checks},verifiedOn:"2026-12-29"});}
VERIFIED_SCHEMES["tn-st-girls-incentive"].criteria.gender="female";
VERIFIED_SCHEMES["tn-iniya-illam"].criteria.minAge=18;
// Parent/guardian income is not interchangeable with the general family-income input.
delete VERIFIED_SCHEMES["tn-adw-higher-special"].criteria.maxAnnualIncome;

Object.assign(SCOPED_RULE_FIELDS,{
  "scopeBusIdentity": {
    "label": {
      "en": "Woman or transgender passenger",
      "ta": "பெண் அல்லது திருநங்கை பயணி",
      "hi": "महिला या ट्रांसजेंडर यात्री"
    },
    "q": {
      "en": "Are you a woman or transgender passenger?",
      "ta": "நீங்கள் பெண் அல்லது திருநங்கை பயணியா?",
      "hi": "क्या आप महिला या ट्रांसजेंडर यात्री हैं?"
    },
    "scoped": true
  },
  "scopeOrdinaryBus": {
    "label": {
      "en": "Covered ordinary-fare bus",
      "ta": "பொருந்தும் சாதாரண கட்டணப் பேருந்து",
      "hi": "शामिल साधारण किराया बस"
    },
    "q": {
      "en": "Will you travel on an ordinary-fare city bus operated by a Tamil Nadu state transport corporation?",
      "ta": "தமிழக அரசுப் போக்குவரத்துக் கழகத்தின் சாதாரண கட்டண நகரப் பேருந்தில் பயணிக்கிறீர்களா?",
      "hi": "क्या आप तमिलनाडु राज्य परिवहन की साधारण किराया शहरी बस में यात्रा करेंगे?"
    },
    "scoped": true
  },
  "scopeMTCFreeInstitution": {
    "label": {
      "en": "Eligible school or government college",
      "ta": "தகுதியான பள்ளி அல்லது அரசு கல்லூரி",
      "hi": "पात्र स्कूल या सरकारी कॉलेज"
    },
    "q": {
      "en": "Are you in Class I–XII at a recognized school, or at a government ITI, arts and science college or polytechnic?",
      "ta": "அங்கீகரித்த பள்ளியில் 1–12ஆம் வகுப்பு அல்லது அரசு ITI, கலை அறிவியல் கல்லூரி அல்லது பாலிடெக்னிக்கில் படிக்கிறீர்களா?",
      "hi": "क्या आप मान्यता प्राप्त स्कूल की कक्षा I–XII, या सरकारी ITI, कला-विज्ञान कॉलेज या पॉलिटेक्निक में पढ़ते हैं?"
    },
    "scoped": true
  },
  "scopeMTCRoute": {
    "label": {
      "en": "Chennai MTC route",
      "ta": "சென்னை MTC வழித்தடம்",
      "hi": "चेन्नई MTC मार्ग"
    },
    "q": {
      "en": "Is your residence-to-institution commute on a Chennai MTC bus route?",
      "ta": "வீட்டிலிருந்து கல்வி நிறுவனத்துக்கான பயணம் சென்னை MTC பேருந்து வழித்தடத்திலா?",
      "hi": "क्या घर से संस्थान का आपका मार्ग चेन्नई MTC बस का है?"
    },
    "scoped": true
  },
  "scopeMTCCollege": {
    "label": {
      "en": "College enrollment",
      "ta": "கல்லூரிப் படிப்பு",
      "hi": "कॉलेज नामांकन"
    },
    "q": {
      "en": "Are you enrolled at a college that confirms participation in the MTC student concession pass programme?",
      "ta": "MTC மாணவர் சலுகைச் சீட்டுத் திட்டத்தில் பங்கேற்பதை உறுதிசெய்யும் கல்லூரியில் படிக்கிறீர்களா?",
      "hi": "क्या आप MTC छात्र रियायत पास कार्यक्रम में भाग लेने की पुष्टि करने वाले कॉलेज में पढ़ते हैं?"
    },
    "scoped": true
  },
  "scopePostMatricBeneficiary": {
    "label": {
      "en": "Post-matric scholarship beneficiary",
      "ta": "பத்தாம் வகுப்புக்குப் பிந்தைய உதவித்தொகை பயனாளர்",
      "hi": "पोस्ट-मैट्रिक छात्रवृत्ति लाभार्थी"
    },
    "q": {
      "en": "Did you receive the post-matric scholarship?",
      "ta": "பத்தாம் வகுப்புக்குப் பிந்தைய உதவித்தொகையைப் பெற்றீர்களா?",
      "hi": "क्या आपने पोस्ट-मैट्रिक छात्रवृत्ति प्राप्त की है?"
    },
    "scoped": true
  },
  "scopeHigherPassed60": {
    "label": {
      "en": "UG/PG/technical course passed with 60%+",
      "ta": "UG/PG/தொழில்நுட்பப் படிப்பில் 60%+ தேர்ச்சி",
      "hi": "UG/PG/तकनीकी पाठ्यक्रम में 60%+"
    },
    "q": {
      "en": "Have you passed a UG, PG or technical course with at least 60% marks?",
      "ta": "UG, PG அல்லது தொழில்நுட்பப் படிப்பில் குறைந்தது 60% மதிப்பெண்களுடன் தேர்ச்சி பெற்றுள்ளீர்களா?",
      "hi": "क्या आपने UG, PG या तकनीकी पाठ्यक्रम कम से कम 60% अंकों से उत्तीर्ण किया है?"
    },
    "scoped": true
  },
  "scopeSkillAdmission": {
    "label": {
      "en": "Recognized skill-course admission",
      "ta": "அங்கீகார திறன் பயிற்சி சேர்க்கை",
      "hi": "मान्यता प्राप्त कौशल पाठ्यक्रम में प्रवेश"
    },
    "q": {
      "en": "Have you been admitted to a recognized skill development course?",
      "ta": "அங்கீகரிக்கப்பட்ட திறன் மேம்பாட்டுப் பயிற்சியில் சேர்ந்துள்ளீர்களா?",
      "hi": "क्या आपने मान्यता प्राप्त कौशल विकास पाठ्यक्रम में प्रवेश लिया है?"
    },
    "scoped": true
  },
  "scopeVisualDisability": {
    "label": {
      "en": "Certified visual disability",
      "ta": "சான்றளிக்கப்பட்ட பார்வை மாற்றுத்திறன்",
      "hi": "प्रमाणित दृष्टि दिव्यांगता"
    },
    "q": {
      "en": "Do you have certified visual impairment?",
      "ta": "சான்றளிக்கப்பட்ட பார்வை மாற்றுத்திறன் உள்ளதா?",
      "hi": "क्या आपकी दृष्टि दिव्यांगता प्रमाणित है?"
    },
    "scoped": true
  },
  "scopeIXAbove": {
    "label": {
      "en": "Class IX or higher",
      "ta": "9ஆம் வகுப்பு அல்லது மேல்",
      "hi": "कक्षा IX या ऊपर"
    },
    "q": {
      "en": "Are you studying Class IX or above in a recognized institution?",
      "ta": "அங்கீகரிக்கப்பட்ட கல்வி நிறுவனத்தில் 9ஆம் வகுப்பு அல்லது அதற்கு மேல் படிக்கிறீர்களா?",
      "hi": "क्या आप मान्यता प्राप्त संस्थान में कक्षा IX या ऊपर पढ़ते हैं?"
    },
    "scoped": true
  },
  "scopeReaderCertificate": {
    "label": {
      "en": "Reader certificate",
      "ta": "வாசிப்பவரின் சான்று",
      "hi": "रीडर का प्रमाणपत्र"
    },
    "q": {
      "en": "Can you provide a certificate from the person who reads your lessons?",
      "ta": "உங்கள் பாடங்களைப் படித்துக் காட்டும் நபரின் சான்றை வழங்க முடியுமா?",
      "hi": "क्या आप पाठ पढ़कर सुनाने वाले व्यक्ति का प्रमाणपत्र दे सकते हैं?"
    },
    "scoped": true
  },
  "scopeDisability40": {
    "label": {
      "en": "Certified disability 40%+",
      "ta": "40% அல்லது மேல் மாற்றுத்திறன்",
      "hi": "प्रमाणित दिव्यांगता 40%+"
    },
    "q": {
      "en": "Does your disability certificate show 40% or more?",
      "ta": "மாற்றுத்திறன் சான்றில் 40% அல்லது அதற்கு மேல் உள்ளதா?",
      "hi": "क्या दिव्यांगता प्रमाणपत्र में 40% या अधिक है?"
    },
    "scoped": true
  },
  "scopeDapsEmployment": {
    "label": {
      "en": "Current employment",
      "ta": "தற்போதைய வேலை நிலை",
      "hi": "वर्तमान रोजगार"
    },
    "q": {
      "en": "Which describes your current employment: unemployed, private employee, self-employed or other?",
      "ta": "உங்கள் வேலை நிலை எது? வேலையில்லாதவர், தனியார் ஊழியர், சுயதொழில் அல்லது பிற வேலை?",
      "hi": "आपका वर्तमान रोजगार कौन-सा है: बेरोजगार, निजी कर्मचारी, स्वरोजगार या अन्य?"
    },
    "scoped": true,
    "options": {
      "unemployed": {
        "en": "Unemployed",
        "ta": "வேலையில்லாதவர்",
        "hi": "बेरोजगार"
      },
      "private": {
        "en": "Private employee",
        "ta": "தனியார் ஊழியர்",
        "hi": "निजी कर्मचारी"
      },
      "self": {
        "en": "Self-employed",
        "ta": "சுயதொழில்",
        "hi": "स्वरोजगार"
      },
      "other": {
        "en": "Other employment",
        "ta": "பிற வேலை",
        "hi": "अन्य रोजगार"
      }
    }
  },
  "scopeOwnIncome300k": {
    "label": {
      "en": "Own annual income up to ₹3 lakh",
      "ta": "தனிப்பட்ட ஆண்டு வருமானம் ₹3 லட்சம் வரை",
      "hi": "व्यक्तिगत वार्षिक आय ₹3 लाख तक"
    },
    "q": {
      "en": "Is your own annual income ₹3 lakh or less? Do not use family income.",
      "ta": "உங்கள் தனிப்பட்ட ஆண்டு வருமானம் ₹3 லட்சம் அல்லது குறைவா? குடும்ப வருமானம் அல்ல.",
      "hi": "क्या आपकी व्यक्तिगत सालाना आय ₹3 लाख या कम है? परिवार की आय नहीं।"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "vidiyal-payanam": {
    "scopeBusIdentity": "yes",
    "scopeOrdinaryBus": "yes"
  },
  "tn-mtc-free-student-pass": {
    "scopeMTCFreeInstitution": "yes",
    "scopeMTCRoute": "yes"
  },
  "tn-mtc-college-concession": {
    "scopeMTCCollege": "yes",
    "scopeMTCRoute": "yes"
  },
  "tn-adw-skill-voucher": {
    "scopeADWCommunity": "yes",
    "scopePostMatricBeneficiary": "yes",
    "scopeHigherPassed60": "yes",
    "scopeSkillAdmission": "yes"
  },
  "tn-visual-reader-allowance": {
    "scopeVisualDisability": "yes",
    "scopeIXAbove": "yes",
    "scopeReaderCertificate": "yes"
  },
  "tn-disability-pension": {
    "scopeDisability40": "yes"
  }
});
for(const id of [
  "vidiyal-payanam",
  "tn-mtc-free-student-pass",
  "tn-mtc-college-concession",
  "tn-adw-skill-voucher",
  "tn-visual-reader-allowance",
  "tn-disability-pension"
]){const s=VERIFIED_SCHEMES[id];Object.assign(s,{browseOnly:false,scopedScreening:true,profileChecks:{...s.profileChecks,...SCOPED_RULE_SCHEMES[id]},verifiedOn:"2026-12-29"});}
// Bus use is a service-area condition, not a blanket gender or state-residency restriction.
VERIFIED_SCHEMES["vidiyal-payanam"].scopedServiceArea=true;delete VERIFIED_SCHEMES["vidiyal-payanam"].criteria.gender;
VERIFIED_SCHEMES["vidiyal-payanam"].verify=["sourceRules"];VERIFIED_SCHEMES["vidiyal-payanam"].verification={
  "en": "covered ordinary-fare bus and current transport rules",
  "ta": "சாதாரண கட்டண பேருந்து மற்றும் நடப்பு போக்குவரத்து விதிகள்",
  "hi": "शामिल साधारण किराया बस और वर्तमान परिवहन नियम"
};
// A recent graduate claiming a skill voucher need not change primary occupation.
delete VERIFIED_SCHEMES["tn-adw-skill-voucher"].criteria.occupation;

// Second screening batch; official verification is still required.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeDesertionRoute": {
    "label": {
      "en": "Divorce/separation/desertion",
      "ta": "விவாகரத்து/சட்டப் பிரிவு/கைவிடப்பட்ட நிலை",
      "hi": "तलाक/कानूनी अलगाव/परित्याग"
    },
    "q": {
      "en": "Are you legally divorced, have a court separation certificate, or have been deserted by your husband for at least five years?",
      "ta": "சட்டப்படி விவாகரத்து, நீதிமன்ற சட்டப்பிரிவு சான்று அல்லது கணவரால் குறைந்தது ஐந்து ஆண்டுகள் கைவிடப்பட்ட நிலை உள்ளதா?",
      "hi": "क्या कानूनी तलाक, अदालत से अलगाव प्रमाण या पति द्वारा कम से कम पाँच वर्ष से परित्याग हुआ है?"
    },
    "scoped": true
  },
  "scopeUnmarried": {
    "label": {
      "en": "Unmarried",
      "ta": "திருமணமாகாதவர்",
      "hi": "अविवाहित"
    },
    "q": {
      "en": "Have you never been married?",
      "ta": "நீங்கள் இதுவரை திருமணம் செய்யாதவரா?",
      "hi": "क्या आपने कभी विवाह नहीं किया है?"
    },
    "scoped": true
  },
  "scopeLandlessAgriculturalLabour": {
    "label": {
      "en": "Landless agricultural labour",
      "ta": "நிலமற்ற விவசாயத் தொழிலாளர்",
      "hi": "भूमिहीन कृषि मजदूर"
    },
    "q": {
      "en": "Are you a landless agricultural labourer?",
      "ta": "நீங்கள் நிலமற்ற விவசாயத் தொழிலாளரா?",
      "hi": "क्या आप भूमिहीन कृषि मजदूर हैं?"
    },
    "scoped": true
  },
  "scopeUzhavarAssets": {
    "label": {
      "en": "Immovable property up to ₹1 lakh",
      "ta": "அசையாச் சொத்து ₹1 லட்சம் வரை",
      "hi": "अचल संपत्ति ₹1 लाख तक"
    },
    "q": {
      "en": "Is the value of your immovable property ₹1 lakh or less, excluding a qualifying government-allotted free house?",
      "ta": "விதிப்படி விலக்கப்படும் அரசு இலவச வீட்டைத் தவிர்த்து உங்கள் அசையாச் சொத்து மதிப்பு ₹1 லட்சம் அல்லது குறைவா?",
      "hi": "क्या पात्र सरकारी आवंटित निःशुल्क मकान छोड़कर आपकी अचल संपत्ति ₹1 लाख या कम है?"
    },
    "scoped": true
  },
  "scopeCertifiedDisability": {
    "label": {
      "en": "Disability certification",
      "ta": "மாற்றுத்திறன் சான்று",
      "hi": "दिव्यांगता प्रमाण"
    },
    "q": {
      "en": "Do you have an official disability certificate?",
      "ta": "அரசு மாற்றுத்திறன் சான்று உள்ளதா?",
      "hi": "क्या आपके पास आधिकारिक दिव्यांगता प्रमाणपत्र है?"
    },
    "scoped": true
  },
  "scopeEmploymentRegister1y": {
    "label": {
      "en": "One year in live employment register",
      "ta": "ஓராண்டு வேலைவாய்ப்பு உயிர்ப்புப் பதிவு",
      "hi": "रोजगार की सक्रिय सूची में एक वर्ष"
    },
    "q": {
      "en": "Have you been on the live Tamil Nadu employment exchange register for at least one year?",
      "ta": "தமிழ்நாடு வேலைவாய்ப்பு அலுவலக உயிர்ப்புப் பதிவில் குறைந்தது ஓராண்டு இருந்துள்ளீர்களா?",
      "hi": "क्या आप तमिलनाडु रोजगार कार्यालय की सक्रिय सूची में कम से कम एक वर्ष से हैं?"
    },
    "scoped": true
  },
  "scopePostMatricStudy": {
    "label": {
      "en": "Recognized post-Class X studies",
      "ta": "அங்கீகரிக்கப்பட்ட 10ஆம் வகுப்புக்குப் பிந்தைய படிப்பு",
      "hi": "मान्यता प्राप्त दसवीं के बाद की पढ़ाई"
    },
    "q": {
      "en": "Are you studying after Class X in a recognized educational institution?",
      "ta": "10ஆம் வகுப்புக்குப் பிறகு அங்கீகரிக்கப்பட்ட கல்வி நிறுவனத்தில் படிக்கிறீர்களா?",
      "hi": "क्या आप दसवीं के बाद मान्यता प्राप्त संस्थान में पढ़ रहे हैं?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-deserted-women-pension": {
    "scopeDestitute": "yes",
    "scopeDesertionRoute": "yes",
    "scopeAssets1L": "yes"
  },
  "tn-unmarried-women-pension": {
    "scopeDestitute": "yes",
    "scopeUnmarried": "yes",
    "scopeAssets1L": "yes"
  },
  "tn-uzhavar-old-age-pension": {
    "scopeDestitute": "yes",
    "scopeLandlessAgriculturalLabour": "yes",
    "scopeUzhavarAssets": "yes"
  },
  "tn-disability-unemployment-assistance": {
    "scopeCertifiedDisability": "yes",
    "scopeEmploymentRegister1y": "yes"
  },
  "tn-postmatric-adw": {
    "scopeADWCommunity": "yes",
    "scopePostMatricStudy": "yes",
    "parentIncomeAtMost250k": "yes"
  }
});
for(const id of ["tn-deserted-women-pension", "tn-unmarried-women-pension", "tn-uzhavar-old-age-pension", "tn-disability-unemployment-assistance", "tn-postmatric-adw"]){const s=VERIFIED_SCHEMES[id];Object.assign(s,{browseOnly:false,scopedScreening:true,profileChecks:{...s.profileChecks,...SCOPED_RULE_SCHEMES[id]},verifiedOn:"2026-12-29"});}

Object.assign(SCOPED_RULE_FIELDS,{
  "scopeCurrentlyStudent": {
    "label": {
      "en": "Current school/college student",
      "ta": "தற்போதைய பள்ளி/கல்லூரி மாணவர்",
      "hi": "वर्तमान स्कूल/कॉलेज छात्र"
    },
    "q": {
      "en": "Are you currently a bona fide school or college student?",
      "ta": "தற்போது பள்ளி அல்லது கல்லூரியில் முறையாகப் படிக்கிறீர்களா?",
      "hi": "क्या आप अभी किसी स्कूल या कॉलेज के नियमित छात्र हैं?"
    },
    "scoped": true
  },
  "scopeCurrentlyEmployed": {
    "label": {
      "en": "Current employment",
      "ta": "தற்போதைய வேலை",
      "hi": "वर्तमान रोजगार"
    },
    "q": {
      "en": "Are you currently employed in government, private work or self-employment?",
      "ta": "தற்போது அரசு, தனியார் வேலை அல்லது சுயதொழில் செய்கிறீர்களா?",
      "hi": "क्या आप वर्तमान में सरकारी, निजी नौकरी या स्वरोजगार में हैं?"
    },
    "scoped": true
  },
  "scopeAgeOver45": {
    "label": {
      "en": "Age above 45",
      "ta": "45 வயதுக்கு மேல்",
      "hi": "45 वर्ष से ऊपर"
    },
    "q": {
      "en": "Are you above 45 years of age?",
      "ta": "45 வயதுக்கு மேற்பட்டவரா?",
      "hi": "क्या आपकी उम्र 45 वर्ष से अधिक है?"
    },
    "scoped": true
  },
  "scopeDisabilityPensionNow": {
    "label": {
      "en": "Currently receive disability pension",
      "ta": "தற்போது மாற்றுத்திறன் ஓய்வூதியம்",
      "hi": "वर्तमान दिव्यांगता पेंशन"
    },
    "q": {
      "en": "Do you currently receive a differently abled pension?",
      "ta": "தற்போது மாற்றுத்திறனாளர் ஓய்வூதியம் பெறுகிறீர்களா?",
      "hi": "क्या आपको वर्तमान में दिव्यांगता पेंशन मिलती है?"
    },
    "scoped": true
  }
});
Object.assign(VERIFIED_SCHEMES["tn-disability-unemployment-assistance"].profileChecks,{scopeCurrentlyStudent:"no",scopeCurrentlyEmployed:"no"});
Object.assign(SCOPED_RULE_SCHEMES["tn-disability-unemployment-assistance"],{scopeCurrentlyStudent:"no",scopeCurrentlyEmployed:"no"});

Object.assign(VERIFIED_SCHEMES["od-cm-kisan"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://gajapati.odisha.gov.in/en/departments/agriculture"
});
Object.assign(VERIFIED_SCHEMES["od-krishi-vidya"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://agri.odisha.gov.in/sites/default/files/2025-03/6728a6c09079e1730717376.pdf#page=5"
});
Object.assign(VERIFIED_SCHEMES["ap-annadata"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://tirupati.ap.gov.in/agriculture/"
});
Object.assign(VERIFIED_SCHEMES["ap-jnanabhumi-postmatric"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://jnanabhumi.ap.gov.in/"
});
Object.assign(VERIFIED_SCHEMES["ap-deepam2"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://westgodavari.ap.gov.in/civil-supplies/"
});
Object.assign(VERIFIED_SCHEMES["tn-postmatric-adw"],{verify:["scholarship","sourceRules"],verification:{en:"official community/course and separate post-matric track, parental income certificate, current institution and intake",ta:"அரசு சமூக/படிப்பு மற்றும் தனி பிந்தைய உதவித்தொகைப் பிரிவு, பெற்றோர் வருமானச் சான்று, நடப்பு நிறுவனம் மற்றும் காலம்",hi:"आधिकारिक वर्ग/पाठ्यक्रम व अलग पोस्ट-मैट्रिक मार्ग, अभिभावक आय प्रमाण, वर्तमान संस्था व आवेदन अवधि"}});

// Criterion labels describe the rule, not a positive answer to an exclusion question.
SCOPED_RULE_FIELDS["scopeResidentialSchool"].label={"en": "No school-campus hostel/residential school", "ta": "பள்ளி வளாக விடுதி/உறைவிடப் பள்ளி இல்லை", "hi": "स्कूल परिसर छात्रावास/आवासीय स्कूल नहीं"};
SCOPED_RULE_FIELDS["scopeHasHouseSite"].label={"en": "No own house or house site", "ta": "சொந்த வீடு அல்லது வீட்டுமனை இல்லை", "hi": "अपना मकान या भूखंड नहीं"};
SCOPED_RULE_FIELDS["scopePriorPlot"].label={"en": "No previous free house site", "ta": "முந்தைய இலவச வீட்டுமனை இல்லை", "hi": "पहले निःशुल्क घर का भूखंड नहीं"};
SCOPED_RULE_FIELDS["scopeAnotherFamilyApplication"].label={"en": "No other family application", "ta": "வேறு குடும்ப விண்ணப்பம் இல்லை", "hi": "परिवार का दूसरा आवेदन नहीं"};
SCOPED_RULE_FIELDS["scopePuccaHouse"].label={"en": "Family has no pucca house", "ta": "குடும்பத்தில் நிரந்தர வீடு இல்லை", "hi": "परिवार का पक्का मकान नहीं"};
SCOPED_RULE_FIELDS["scopePriorHousing"].label={"en": "No previous house-construction benefit", "ta": "முந்தைய வீடு கட்டும் உதவி இல்லை", "hi": "पहले मकान निर्माण सहायता नहीं"};
SCOPED_RULE_FIELDS["scopeRationOtherApplication"].label={"en": "No second application on ration card", "ta": "குடும்ப அட்டையில் இரண்டாம் மனு இல்லை", "hi": "राशन कार्ड पर दूसरा आवेदन नहीं"};
SCOPED_RULE_FIELDS["scopeCurrentlyStudent"].label={"en": "Not currently a school/college student", "ta": "தற்போது பள்ளி/கல்லூரி மாணவர் அல்ல", "hi": "वर्तमान स्कूल/कॉलेज छात्र नहीं"};
SCOPED_RULE_FIELDS["scopeCurrentlyEmployed"].label={"en": "Not currently employed", "ta": "தற்போது வேலையில் இல்லை", "hi": "वर्तमान में रोजगार नहीं"};
SCOPED_RULE_FIELDS["scopeDisabilityPensionNow"].label={"en": "No disability pension (above age 45)", "ta": "45 வயதுக்கு மேல் மாற்றுத்திறன் ஓய்வூதியம் இல்லை", "hi": "45 से अधिक आयु पर दिव्यांगता पेंशन नहीं"};

Object.assign(VERIFIED_SCHEMES["bihar-mvpy"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://www.sspmis.bihar.gov.in/aboutUs"
});
Object.assign(VERIFIED_SCHEMES["ga-laadli-laxmi"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://goaprintingpress.gov.in/downloads/2526/2526-19-SI-OG.pdf#page=44"
});
Object.assign(VERIFIED_SCHEMES["gj-ganga-swarupa"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://wcd.gujarat.gov.in/initiativedetails?id=231"
});
Object.assign(VERIFIED_SCHEMES["haryana-old-age-samman"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://socialjusticehry.gov.in/old-age-samman-allowance-scheme/"
});
Object.assign(VERIFIED_SCHEMES["uk-old-age-pension"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://socialwelfare.uk.gov.in/service/old-age-pension/"
});

Object.assign(VERIFIED_SCHEMES["ch-old-age-pension"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://chandigarhdistrict.nic.in/social-welfare/"
});
Object.assign(VERIFIED_SCHEMES["jharkhand-maiyan-samman"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://cm.jharkhand.gov.in/node/15691"
});
Object.assign(VERIFIED_SCHEMES["mp-ladli-behna"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://cmladlibahna.mp.gov.in/"
});
Object.assign(VERIFIED_SCHEMES["mh-majhi-ladki-bahin"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://www.womenchild.maharashtra.gov.in/sites/default/files/inline-files/2627_0.pdf#page=46"
});
Object.assign(VERIFIED_SCHEMES["meghalaya-cm-scholarship"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://www.megeducation.gov.in/dhte/pages/dhte_notice_board.html"
});
Object.assign(VERIFIED_SCHEMES["punjab-aashirwad"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://tarntaran.nic.in/punjab-government-increases-financial-assistance-under-ashirwad-scheme-from-rs-21000-to-rs-51000-deputy-commissioner/"
});
Object.assign(VERIFIED_SCHEMES["rj-palanhar"], {
  "verifiedOn": "2026-12-29",
  "statusSourceUrl": "https://sje.rajasthan.gov.in/siteadmin/Uploads/202402191521248425.pdf#page=2"
});

// Third verified screening batch: eligibility screening only, official loan/caregiver approval remains mandatory.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeTabFamilyLoanClear": {
    "label": {
      "en": "One loan per family",
      "ta": "குடும்பத்திற்கு ஒரு கடன்",
      "hi": "परिवार में एक ऋण"
    },
    "q": {
      "en": "Is this the only TABCEDCO loan sought by your family, with no other family member receiving one?",
      "ta": "குடும்பத்தில் மற்றொருவர் TABCEDCO கடன் பெறாமல், இந்தக் கடன் மட்டும் கோருகிறீர்களா?",
      "hi": "क्या परिवार में कोई अन्य सदस्य TABCEDCO ऋण नहीं ले रहा और केवल यही ऋण माँगा जा रहा है?"
    },
    "scoped": true
  },
  "scopeTabOneScheme": {
    "label": {
      "en": "One loan scheme at a time",
      "ta": "ஒரு நேரத்தில் ஒரு கடன் திட்டம்",
      "hi": "एक समय में एक ऋण योजना"
    },
    "q": {
      "en": "Are you applying under only this TABCEDCO loan scheme, not another scheme at the same time?",
      "ta": "ஒரே நேரத்தில் வேறு TABCEDCO கடன் திட்டத்தில் இல்லாமல் இந்தத் திட்டத்தில் மட்டும் விண்ணப்பிக்கிறீர்களா?",
      "hi": "क्या आप एक ही समय में दूसरी TABCEDCO ऋण योजना के बजाय केवल इस योजना में आवेदन कर रहे हैं?"
    },
    "scoped": true
  },
  "scopeTabIncomeActivity": {
    "label": {
      "en": "Income-generating activity",
      "ta": "வருமானம் தரும் தொழில்",
      "hi": "आय अर्जक गतिविधि"
    },
    "q": {
      "en": "Do you plan to use this loan for an income-generating trade or business?",
      "ta": "வருமானம் தரும் தொழில் அல்லது வணிகத்துக்கு இந்தக் கடனைப் பயன்படுத்தத் திட்டமிடுகிறீர்களா?",
      "hi": "क्या आप इस ऋण का उपयोग आय अर्जक काम या व्यवसाय में करेंगे?"
    },
    "scoped": true
  },
  "scopeTabSHG": {
    "label": {
      "en": "Self-help group membership",
      "ta": "சுய உதவிக்குழு உறுப்பினர்",
      "hi": "स्वयं सहायता समूह सदस्य"
    },
    "q": {
      "en": "Are you applying as a member of a self-help group?",
      "ta": "சுய உதவிக்குழு உறுப்பினராக விண்ணப்பிக்கிறீர்களா?",
      "hi": "क्या आप स्वयं सहायता समूह के सदस्य के रूप में आवेदन कर रहे हैं?"
    },
    "scoped": true
  },
  "scopeTabSHGSize": {
    "label": {
      "en": "Group has at most 20 members",
      "ta": "குழுவில் 20 பேர் வரை",
      "hi": "समूह में अधिकतम 20 सदस्य"
    },
    "q": {
      "en": "Does your self-help group have 20 or fewer members?",
      "ta": "உங்கள் சுய உதவிக்குழுவில் 20 அல்லது அதற்குக் குறைவான உறுப்பினர்கள் உள்ளனரா?",
      "hi": "क्या आपके स्वयं सहायता समूह में 20 या कम सदस्य हैं?"
    },
    "scoped": true
  },
  "scopeTabSHGAge": {
    "label": {
      "en": "Group at least six months old",
      "ta": "குழு குறைந்தது ஆறு மாதம்",
      "hi": "समूह कम से कम छह माह पुराना"
    },
    "q": {
      "en": "Has your self-help group existed for at least six months?",
      "ta": "உங்கள் சுய உதவிக்குழு தொடங்கி குறைந்தது ஆறு மாதங்கள் ஆகிவிட்டதா?",
      "hi": "क्या आपके स्वयं सहायता समूह को बने कम से कम छह महीने हुए हैं?"
    },
    "scoped": true
  },
  "scopeTabSHGShare": {
    "label": {
      "en": "At least 60% BC/MBC/DNC membership",
      "ta": "குழுவில் குறைந்தது 60% BC/MBC/DNC",
      "hi": "समूह में कम से कम 60% BC/MBC/DNC"
    },
    "q": {
      "en": "Do at least 60 percent of your group members belong to BC, MBC or DNC communities?",
      "ta": "குழு உறுப்பினர்களில் குறைந்தது 60 சதவீதம் BC, MBC அல்லது DNC பிரிவைச் சேர்ந்தவர்களா?",
      "hi": "क्या समूह के कम से कम 60 प्रतिशत सदस्य BC, MBC या DNC वर्ग से हैं?"
    },
    "scoped": true
  },
  "scopeTabMilkMember": {
    "label": {
      "en": "Milk producers society member",
      "ta": "பால் உற்பத்தியாளர் சங்க உறுப்பினர்",
      "hi": "दुग्ध उत्पादक समिति सदस्य"
    },
    "q": {
      "en": "Are you a member of a Tamil Nadu milk producers society?",
      "ta": "தமிழ்நாடு பால் உற்பத்தியாளர் கூட்டுறவுச் சங்க உறுப்பினரா?",
      "hi": "क्या आप तमिलनाडु दुग्ध उत्पादक समिति के सदस्य हैं?"
    },
    "scoped": true
  },
  "scopeTabDairySkill": {
    "label": {
      "en": "Basic dairy knowledge",
      "ta": "அடிப்படை பால் பண்ணை அறிவு",
      "hi": "डेयरी का बुनियादी ज्ञान"
    },
    "q": {
      "en": "Do you have basic dairy farming knowledge and plan to buy at most two milch animals?",
      "ta": "பால் பண்ணை அடிப்படை அறிவும் அதிகபட்சம் இரண்டு கறவை மாடுகள் வாங்கும் திட்டமும் உள்ளதா?",
      "hi": "क्या आपको डेयरी का बुनियादी ज्ञान है और अधिकतम दो दुधारू पशु खरीदने की योजना है?"
    },
    "scoped": true
  },
  "scopeHighSupportCertificate": {
    "label": {
      "en": "Certified high support need",
      "ta": "அதிக உதவி தேவை சான்று",
      "hi": "उच्च सहायता आवश्यकता का प्रमाण"
    },
    "q": {
      "en": "Has the official Assessment Board certified the person needing care as having high support needs?",
      "ta": "பராமரிப்பு தேவைப்படும் நபருக்கு அதிக உதவி தேவை என அரசு மதிப்பீட்டுக் குழு சான்றளித்துள்ளதா?",
      "hi": "क्या आधिकारिक मूल्यांकन बोर्ड ने देखभाल वाले व्यक्ति की उच्च सहायता आवश्यकता प्रमाणित की है?"
    },
    "scoped": true
  },
  "scopeHighSupportCare": {
    "label": {
      "en": "Caregiver assistance route",
      "ta": "பராமரிப்பாளர் உதவி வழி",
      "hi": "देखभालकर्ता सहायता मार्ग"
    },
    "q": {
      "en": "Are you seeking assistance for a caregiver supporting this person?",
      "ta": "இந்த நபருக்கு உதவும் பராமரிப்பாளருக்கான உதவி கோருகிறீர்களா?",
      "hi": "क्या आप इस व्यक्ति की देखभाल करने वाले के लिए सहायता चाहते हैं?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-tabcedco-individual": {
    "scopeTabFamilyLoanClear": "yes",
    "scopeTabOneScheme": "yes",
    "bcCommunity": "yes",
    "scopeTabIncomeActivity": "yes"
  },
  "tn-tabcedco-group": {
    "scopeTabFamilyLoanClear": "yes",
    "scopeTabOneScheme": "yes",
    "scopeTabSHG": "yes",
    "scopeTabSHGSize": "yes",
    "scopeTabSHGAge": "yes",
    "scopeTabSHGShare": "yes",
    "scopeTabIncomeActivity": "yes"
  },
  "tn-tabcedco-milch": {
    "scopeTabFamilyLoanClear": "yes",
    "scopeTabOneScheme": "yes",
    "bcCommunity": "yes",
    "scopeTabMilkMember": "yes",
    "scopeTabDairySkill": "yes"
  },
  "tn-high-support-caregiver": {
    "scopeHighSupportCertificate": "yes",
    "scopeHighSupportCare": "yes"
  }
});
for(const id of ["tn-tabcedco-individual", "tn-tabcedco-group", "tn-tabcedco-milch", "tn-high-support-caregiver"]){const s=VERIFIED_SCHEMES[id];Object.assign(s,{browseOnly:false,scopedScreening:true,profileChecks:{...s.profileChecks,...SCOPED_RULE_SCHEMES[id]},verifiedOn:"2026-12-29"});if(id.startsWith("tn-tabcedco"))s.criteria={state:"tamil_nadu",minAge:18,maxAge:60,maxAnnualIncome:500000};}

// Fourth screening batch: subject-specific household, student, parent and deceased member facts.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeUzhavarMainMember": {
    "label": {
      "en": "Registered main CMUPT member",
      "ta": "CMUPT முதன்மை உறுப்பினர் பதிவு",
      "hi": "CMUPT मुख्य सदस्य पंजीकरण"
    },
    "q": {
      "en": "Are you a currently registered main member of the Chief Minister's Uzhavar Protection Scheme?",
      "ta": "முதலமைச்சர் உழவர் பாதுகாப்புத் திட்டத்தில் தற்போது முதன்மை உறுப்பினராகப் பதிவு பெற்றுள்ளீர்களா?",
      "hi": "क्या आप मुख्यमंत्री उझवर सुरक्षा योजना के वर्तमान पंजीकृत मुख्य सदस्य हैं?"
    },
    "scoped": true
  },
  "scopeUzhavarMedIncapacity": {
    "label": {
      "en": "Government-certified temporary work incapacity",
      "ta": "அரசுச் சான்றுள்ள தற்காலிக வேலை இயலாமை",
      "hi": "सरकारी प्रमाणित अस्थायी कार्य असमर्थता"
    },
    "q": {
      "en": "Has a government medical officer certified that a covered condition temporarily prevents you from working?",
      "ta": "திட்டத்தில் பொருந்தும் உடல்நிலையால் தற்காலிகமாக வேலை செய்ய இயலாது என அரசு மருத்துவர் சான்றளித்தாரா?",
      "hi": "क्या सरकारी चिकित्सक ने प्रमाणित किया है कि योजना में शामिल स्वास्थ्य स्थिति के कारण आप अस्थायी रूप से काम नहीं कर सकते?"
    },
    "scoped": true
  },
  "scopeUzhavarDependent": {
    "label": {
      "en": "Registered non-earning CMUPT dependent",
      "ta": "வருமானமற்ற CMUPT சார்ந்தவர் பதிவு",
      "hi": "CMUPT पंजीकृत गैर-कमाऊ आश्रित"
    },
    "q": {
      "en": "Are you registered as a non-earning dependent of a qualifying Uzhavar Protection Scheme main member?",
      "ta": "தகுதியான உழவர் பாதுகாப்புத் திட்ட முதன்மை உறுப்பினரின் வருமானமற்ற சார்ந்தவராகப் பதிவு பெற்றுள்ளீர்களா?",
      "hi": "क्या आप पात्र उझवर सुरक्षा योजना मुख्य सदस्य के गैर-कमाऊ पंजीकृत आश्रित हैं?"
    },
    "scoped": true
  },
  "scopeUzhavarStudy": {
    "label": {
      "en": "Covered vocational or higher course",
      "ta": "திட்டத்திற்கு பொருந்தும் தொழில் அல்லது உயர்கல்வி",
      "hi": "पात्र व्यावसायिक या उच्च शिक्षा"
    },
    "q": {
      "en": "Are you enrolled in an eligible ITI, polytechnic or higher professional course covered by Uzhavar education assistance?",
      "ta": "உழவர் கல்வி உதவிக்குப் பொருந்தும் ITI, பல்தொழில் அல்லது உயர்தொழில்முறை படிப்பில் சேர்ந்துள்ளீர்களா?",
      "hi": "क्या आप उझवर शिक्षा सहायता में शामिल ITI, पॉलिटेक्निक या उच्च व्यावसायिक पाठ्यक्रम में पढ़ रहे हैं?"
    },
    "scoped": true
  },
  "scopeADWFuneralCommunity": {
    "label": {
      "en": "Bereaved family's qualifying AD/ST/Christian AD community",
      "ta": "இறப்பு ஏற்பட்ட குடும்பத்தின் பொருந்தும் AD/ST/கிறிஸ்தவ AD பிரிவு",
      "hi": "शोकग्रस्त परिवार का पात्र AD/ST/ईसाई AD वर्ग"
    },
    "q": {
      "en": "Does the bereaved family belong to Adi Dravidar, Scheduled Tribe or Christian Adi Dravidar community?",
      "ta": "இறப்பு ஏற்பட்ட குடும்பம் ஆதிதிராவிடர், பழங்குடியினர் அல்லது கிறிஸ்தவ ஆதிதிராவிடர் பிரிவைச் சேர்ந்ததா?",
      "hi": "क्या शोकग्रस्त परिवार आदि द्रविड़, अनुसूचित जनजाति या ईसाई आदि द्रविड़ समुदाय से है?"
    },
    "scoped": true
  },
  "scopeADWFuneral": {
    "label": {
      "en": "Funeral support for bereaved family",
      "ta": "இறப்பு ஏற்பட்ட குடும்பத்தின் இறுதிச்சடங்கு உதவி",
      "hi": "शोकग्रस्त परिवार की अंतिम संस्कार सहायता"
    },
    "q": {
      "en": "Has your family suffered a bereavement for which you are seeking funeral support?",
      "ta": "குடும்பத்தில் ஏற்பட்ட இறப்புக்கான இறுதிச்சடங்கு உதவி கோருகிறீர்களா?",
      "hi": "क्या आपके परिवार में मृत्यु हुई है जिसके अंतिम संस्कार के लिए आप सहायता चाहते हैं?"
    },
    "scoped": true
  },
  "scopeWeaverDeceasedMember": {
    "label": {
      "en": "Deceased weaver enrolled in family pension scheme",
      "ta": "இறந்த நெசவாளர் குடும்ப ஓய்வூதிய உறுப்பினர்",
      "hi": "मृत बुनकर परिवार पेंशन योजना सदस्य"
    },
    "q": {
      "en": "Was the deceased handloom weaver enrolled in the Tamil Nadu cooperative handloom family pension scheme?",
      "ta": "இறந்த கைத்தறி நெசவாளர் தமிழ்நாடு கூட்டுறவு கைத்தறி குடும்ப ஓய்வூதியத் திட்டத்தில் உறுப்பினராக இருந்தாரா?",
      "hi": "क्या मृत हथकरघा बुनकर तमिलनाडु सहकारी हथकरघा परिवार पेंशन योजना में पंजीकृत थे?"
    },
    "scoped": true
  },
  "scopeWeaverDeathUnder60": {
    "label": {
      "en": "Weaver died before age 60",
      "ta": "நெசவாளர் 60 வயதுக்கு முன் இறந்தார்",
      "hi": "बुनकर की मृत्यु 60 वर्ष से पहले"
    },
    "q": {
      "en": "Did the enrolled weaver die before turning 60?",
      "ta": "உறுப்பினராக இருந்த நெசவாளர் 60 வயது நிறைவடையும் முன் இறந்தாரா?",
      "hi": "क्या पंजीकृत बुनकर की मृत्यु 60 वर्ष पूरे होने से पहले हुई?"
    },
    "scoped": true
  },
  "scopeWeaverNominee": {
    "label": {
      "en": "Registered nominee of deceased weaver",
      "ta": "இறந்த நெசவாளரின் பதிவு செய்யப்பட்ட நியமனதாரர்",
      "hi": "मृत बुनकर का पंजीकृत नामित व्यक्ति"
    },
    "q": {
      "en": "Are you the registered nominee of that deceased weaver?",
      "ta": "அந்த இறந்த நெசவாளரின் பதிவு செய்யப்பட்ட நியமனதாரர் நீங்களா?",
      "hi": "क्या आप उस मृत बुनकर के पंजीकृत नामित व्यक्ति हैं?"
    },
    "scoped": true
  },
  "scopeWeaverPeriod": {
    "label": {
      "en": "Within family pension period",
      "ta": "குடும்ப ஓய்வூதியக் காலத்திற்குள்",
      "hi": "परिवार पेंशन अवधि के भीतर"
    },
    "q": {
      "en": "Is it less than ten years since the weaver died, or would the weaver still be under 60 if alive?",
      "ta": "நெசவாளர் இறந்து பத்து ஆண்டுகளுக்கு குறைவாக உள்ளதா, அல்லது உயிருடன் இருந்தால் இன்னும் 60 வயதுக்கு குறைவாக இருப்பாரா?",
      "hi": "क्या बुनकर की मृत्यु को दस वर्ष से कम हुए हैं, या वे जीवित होते तो अभी 60 से कम आयु के होते?"
    },
    "scoped": true
  },
  "scopeWeaverWard": {
    "label": {
      "en": "Ward of a handloom weaver",
      "ta": "கைத்தறி நெசவாளரின் வாரிசு மாணவர்",
      "hi": "हथकरघा बुनकर का आश्रित छात्र"
    },
    "q": {
      "en": "Are you the child or ward of a handloom weaver?",
      "ta": "கைத்தறி நெசவாளரின் மகன், மகள் அல்லது சார்ந்த மாணவரா?",
      "hi": "क्या आप हथकरघा बुनकर की संतान या आश्रित छात्र हैं?"
    },
    "scoped": true
  },
  "scopeWeaverHigherStudy": {
    "label": {
      "en": "Higher studies for merit scholarship",
      "ta": "திறமை உதவித்தொகைக்கான உயர்கல்வி",
      "hi": "मेधा छात्रवृत्ति हेतु उच्च शिक्षा"
    },
    "q": {
      "en": "Are you pursuing higher studies and applying using your Class 10, Class 12 or relevant undergraduate marks?",
      "ta": "உயர்கல்வி பயின்று 10, 12ஆம் வகுப்பு அல்லது பொருந்தும் இளநிலை மதிப்பெண் அடிப்படையில் விண்ணப்பிக்கிறீர்களா?",
      "hi": "क्या आप उच्च शिक्षा में हैं और दसवीं, बारहवीं या लागू स्नातक अंकों के आधार पर आवेदन कर रहे हैं?"
    },
    "scoped": true
  },
  "scopeCurrentGovtSchool": {
    "label": {
      "en": "Currently in government school",
      "ta": "தற்போது அரசு பள்ளியில்",
      "hi": "वर्तमान में सरकारी स्कूल"
    },
    "q": {
      "en": "Are you currently studying in a government school, rather than a private or aided school?",
      "ta": "தனியார் அல்லது அரசு உதவி பெறும் பள்ளி அல்லாமல் தற்போது அரசு பள்ளியில் படிக்கிறீர்களா?",
      "hi": "क्या आप अभी निजी या सहायता प्राप्त विद्यालय के बजाय सरकारी विद्यालय में पढ़ रहे हैं?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-uzhavar-incapacity": {
    "scopeUzhavarMainMember": "yes",
    "scopeUzhavarMedIncapacity": "yes"
  },
  "tn-uzhavar-dependent-education": {
    "scopeUzhavarDependent": "yes",
    "scopeUzhavarStudy": "yes"
  },
  "tn-adw-funeral": {
    "scopeADWFuneralCommunity": "yes",
    "scopeADWFuneral": "yes"
  },
  "tn-handloom-family-pension": {
    "scopeWeaverDeceasedMember": "yes",
    "scopeWeaverDeathUnder60": "yes",
    "scopeWeaverNominee": "yes",
    "scopeWeaverPeriod": "yes"
  },
  "tn-mgr-handloom-scholarship": {
    "scopeWeaverWard": "yes",
    "scopeWeaverHigherStudy": "yes"
  },
  "tn-yasasvi-prematric-girls": {
    "bcCommunity": "yes",
    "scopeIXtoX": "yes",
    "scopeCurrentGovtSchool": "yes",
    "parentIncomeAtMost250k": "yes"
  }
});
for(const [id,criteria] of Object.entries({"tn-uzhavar-incapacity": {"state": "tamil_nadu", "minAge": 18, "maxAge": 65}, "tn-uzhavar-dependent-education": {"state": "tamil_nadu"}, "tn-adw-funeral": {"state": "tamil_nadu", "maxAnnualIncome": 72000}, "tn-handloom-family-pension": {"state": "tamil_nadu"}, "tn-mgr-handloom-scholarship": {"state": "tamil_nadu"}, "tn-yasasvi-prematric-girls": {"state": "tamil_nadu", "gender": "female"}})){const s=VERIFIED_SCHEMES[id];Object.assign(s,{criteria,browseOnly:false,scopedScreening:true,profileChecks:{...s.profileChecks,...SCOPED_RULE_SCHEMES[id]},verifiedOn:"2026-12-29"});}

// Board claim screening; no automatic approval.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeBoardMaternityChild": {
    "label": {
      "en": "First or second child condition",
      "ta": "முதல் அல்லது இரண்டாம் குழந்தை நிபந்தனை",
      "hi": "पहले या दूसरे बच्चे की शर्त"
    },
    "q": {
      "en": "Is this a claim for your first or second child, or a pregnancy-loss claim before having two children?",
      "ta": "இது முதல் அல்லது இரண்டாம் குழந்தைக்கான கோரிக்கையா, அல்லது இரண்டு குழந்தைகள் பெறுவதற்கு முன் ஏற்பட்ட கர்ப்ப இழப்புக்கான கோரிக்கையா?",
      "hi": "क्या यह पहले या दूसरे बच्चे का दावा है, या दो बच्चे होने से पहले गर्भ हानि का दावा है?"
    },
    "scoped": true
  },
  "scopeBoardMaternityWindow": {
    "label": {
      "en": "Correct claim stage",
      "ta": "சரியான கோரிக்கை நிலை",
      "hi": "सही दावा चरण"
    },
    "q": {
      "en": "Are you applying for the first instalment in pregnancy months 7 to 9, the second 2 to 5 months after birth, or a pregnancy-loss route confirmed by the board?",
      "ta": "கர்ப்பத்தின் 7 முதல் 9 மாதத்தில் முதல் தவணை, பிறப்புக்குப் பின் 2 முதல் 5 மாதத்தில் இரண்டாம் தவணை அல்லது வாரியம் உறுதிசெய்த கர்ப்ப இழப்பு வழியில் விண்ணப்பிக்கிறீர்களா?",
      "hi": "क्या आप गर्भ के 7 से 9 महीने में पहली किस्त, जन्म के 2 से 5 महीने बाद दूसरी किस्त या बोर्ड द्वारा पुष्टि किए गर्भ हानि मार्ग में आवेदन कर रहे हैं?"
    },
    "scoped": true
  },
  "scopeBoardConstructionSpouse": {
    "label": {
      "en": "Spouse of deceased construction-board pensioner",
      "ta": "இறந்த கட்டுமான வாரிய ஓய்வூதியதாரரின் துணைவர்",
      "hi": "मृत निर्माण बोर्ड पेंशनर का जीवनसाथी"
    },
    "q": {
      "en": "Are you the surviving spouse of a deceased Tamil Nadu Construction Workers Welfare Board pensioner?",
      "ta": "இறந்த தமிழ்நாடு கட்டுமானத் தொழிலாளர் வாரிய ஓய்வூதியதாரரின் உயிருடன் உள்ள துணைவர் நீங்களா?",
      "hi": "क्या आप मृत तमिलनाडु निर्माण श्रमिक कल्याण बोर्ड पेंशनर के जीवित जीवनसाथी हैं?"
    },
    "scoped": true
  },
  "scopeBoardOtherGovtPension": {
    "label": {
      "en": "No other government pension",
      "ta": "பிற அரசு ஓய்வூதியம் இல்லை",
      "hi": "अन्य सरकारी पेंशन नहीं"
    },
    "q": {
      "en": "Are you already receiving a pension from any government scheme?",
      "ta": "நீங்கள் ஏற்கெனவே அரசு திட்டத்தில் ஓய்வூதியம் பெறுகிறீர்களா?",
      "hi": "क्या आप पहले से किसी सरकारी योजना से पेंशन ले रहे हैं?"
    },
    "scoped": true
  },
  "scopeBoardDeceasedRegistered": {
    "label": {
      "en": "Deceased worker registered with board",
      "ta": "இறந்த தொழிலாளர் வாரிய உறுப்பினர்",
      "hi": "मृत श्रमिक बोर्ड में पंजीकृत"
    },
    "q": {
      "en": "Was the deceased worker registered with an applicable Tamil Nadu Unorganised Workers Welfare Board?",
      "ta": "இறந்த தொழிலாளர் பொருந்தும் தமிழ்நாடு அமைப்புசாரா தொழிலாளர் வாரியத்தில் பதிவு பெற்றிருந்தாரா?",
      "hi": "क्या मृत श्रमिक लागू तमिलनाडु असंगठित श्रमिक कल्याण बोर्ड में पंजीकृत थे?"
    },
    "scoped": true
  },
  "scopeBoardHeirNominee": {
    "label": {
      "en": "Nominee, legal heir or minor’s guardian",
      "ta": "நியமனதாரர், வாரிசு அல்லது சிறுவர் பாதுகாவலர்",
      "hi": "नामित व्यक्ति, उत्तराधिकारी या नाबालिग का संरक्षक"
    },
    "q": {
      "en": "Are you the deceased worker’s nominee, legal heir, or the guardian applying for a minor nominee or heir?",
      "ta": "இறந்த தொழிலாளரின் நியமனதாரர், வாரிசு அல்லது சிறுவர் நியமனதாரர் அல்லது வாரிசுக்காக விண்ணப்பிக்கும் பாதுகாவலரா?",
      "hi": "क्या आप मृत श्रमिक के नामित व्यक्ति, उत्तराधिकारी या नाबालिग नामित व्यक्ति या उत्तराधिकारी के संरक्षक हैं?"
    },
    "scoped": true
  },
  "scopeBoardNaturalDeath": {
    "label": {
      "en": "Natural death and funeral claim route",
      "ta": "இயற்கை மரணம் மற்றும் ஈமச்சடங்கு கோரிக்கை",
      "hi": "प्राकृतिक मृत्यु और अंत्येष्टि दावा"
    },
    "q": {
      "en": "Are you seeking natural-death or funeral assistance for this deceased registered worker?",
      "ta": "இறந்த பதிவு பெற்ற தொழிலாளருக்கான இயற்கை மரணம் அல்லது ஈமச்சடங்கு உதவி கோருகிறீர்களா?",
      "hi": "क्या आप इस मृत पंजीकृत श्रमिक के लिए प्राकृतिक मृत्यु या अंत्येष्टि सहायता चाहते हैं?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-uwwb-maternity": {
    "boardMembership": "yes",
    "scopeBoardMaternityChild": "yes",
    "scopeBoardMaternityWindow": "yes"
  },
  "tn-uwwb-family-pension": {
    "scopeBoardConstructionSpouse": "yes",
    "scopeBoardOtherGovtPension": "no"
  },
  "tn-uwwb-funeral": {
    "scopeBoardDeceasedRegistered": "yes",
    "scopeBoardHeirNominee": "yes",
    "scopeBoardNaturalDeath": "yes"
  }
});
for(const id of ["tn-uwwb-maternity", "tn-uwwb-family-pension", "tn-uwwb-funeral"]){const s=VERIFIED_SCHEMES[id];Object.assign(s,{browseOnly:false,scopedScreening:true,profileChecks:{...s.profileChecks,...SCOPED_RULE_SCHEMES[id]},verifiedOn:"2026-12-29"});}

// Verified regional pension and education/business screening. Official decisions remain external.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeKeralaTax": {
    "label": {
      "en": "Not an income-tax payer",
      "ta": "வருமான வரி செலுத்தாதவர்",
      "hi": "आयकरदाता नहीं"
    },
    "q": {
      "en": "Do you pay income tax?",
      "ta": "நீங்கள் வருமான வரி செலுத்துகிறீர்களா?",
      "hi": "क्या आप आयकर देते हैं?"
    },
    "scoped": true
  },
  "scopeKeralaWidowRoute": {
    "label": {
      "en": "Widow or specified missing/deserted spouse",
      "ta": "விதவை அல்லது குறிப்பிட்ட துணைவர் நிலை",
      "hi": "विधवा या निर्धारित लापता/परित्यक्त पति"
    },
    "q": {
      "en": "Are you a widow, or has your husband been missing over seven years, or are you over 50 and deserted by your husband over seven years ago?",
      "ta": "நீங்கள் விதவையா, அல்லது கணவர் ஏழு ஆண்டுகளுக்கு மேல் காணவில்லையா, அல்லது 50 வயதுக்கு மேல் இருந்து கணவர் ஏழு ஆண்டுகளுக்கு மேல் கைவிட்டாரா?",
      "hi": "क्या आप विधवा हैं, या पति सात साल से अधिक लापता हैं, या आपकी उम्र 50 से अधिक है और पति ने सात साल से अधिक पहले छोड़ दिया है?"
    },
    "scoped": true
  },
  "scopeKeralaRemarried": {
    "label": {
      "en": "Not remarried",
      "ta": "மறுமணம் செய்யாதவர்",
      "hi": "पुनर्विवाह नहीं"
    },
    "q": {
      "en": "Have you remarried?",
      "ta": "நீங்கள் மறுமணம் செய்துள்ளீர்களா?",
      "hi": "क्या आपने पुनर्विवाह किया है?"
    },
    "scoped": true
  },
  "scopeKeralaDisabilityDoc": {
    "label": {
      "en": "Official disability proof",
      "ta": "அரசு மாற்றுத்திறன் சான்று",
      "hi": "आधिकारिक दिव्यांगता प्रमाण"
    },
    "q": {
      "en": "Do you have a medical disability certificate or a Kerala Social Security Mission disability ID?",
      "ta": "மருத்துவ மாற்றுத்திறன் சான்று அல்லது கேரள சமூக பாதுகாப்பு மிஷன் மாற்றுத்திறன் அடையாள அட்டை உள்ளதா?",
      "hi": "क्या आपके पास चिकित्सा दिव्यांगता प्रमाणपत्र या केरल सोशल सिक्योरिटी मिशन का दिव्यांगता पहचान पत्र है?"
    },
    "scoped": true
  },
  "scopeKeralaResidence10": {
    "label": {
      "en": "Ten years of continuous Kerala residence",
      "ta": "தொடர்ந்து பத்து ஆண்டு கேரள வசிப்பு",
      "hi": "केरल में लगातार दस वर्ष निवास"
    },
    "q": {
      "en": "Have you lived continuously in Kerala for at least ten years?",
      "ta": "நீங்கள் கேரளாவில் தொடர்ந்து குறைந்தது பத்து ஆண்டுகள் வசித்துள்ளீர்களா?",
      "hi": "क्या आप केरल में लगातार कम से कम दस वर्ष रहे हैं?"
    },
    "scoped": true
  },
  "scopeKeralaFarmWork10": {
    "label": {
      "en": "Ten years of qualifying agricultural labour",
      "ta": "பத்து ஆண்டு விவசாயக் கூலி வேலை",
      "hi": "दस वर्ष पात्र कृषि मजदूरी"
    },
    "q": {
      "en": "Have you worked for a landowner as an agricultural labourer for at least ten years, outside plantation employment?",
      "ta": "தோட்டத் தொழில் அல்லாமல் நில உரிமையாளரிடம் விவசாயக் கூலியாக குறைந்தது பத்து ஆண்டுகள் பணியாற்றியுள்ளீர்களா?",
      "hi": "क्या आपने बागान रोजगार के अलावा किसी भूमिधर के यहाँ कम से कम दस वर्ष कृषि मजदूरी की है?"
    },
    "scoped": true
  },
  "scopeKeralaFarmFund": {
    "label": {
      "en": "Agricultural Workers Welfare Fund membership",
      "ta": "விவசாயத் தொழிலாளர் நல நிதி உறுப்பினர்",
      "hi": "कृषि श्रमिक कल्याण निधि सदस्यता"
    },
    "q": {
      "en": "Are you a member of the Kerala Agricultural Workers Welfare Fund?",
      "ta": "கேரள விவசாயத் தொழிலாளர் நல நிதியில் உறுப்பினரா?",
      "hi": "क्या आप केरल कृषि श्रमिक कल्याण निधि के सदस्य हैं?"
    },
    "scoped": true
  },
  "scopeVetriBusiness": {
    "label": {
      "en": "Planning a business",
      "ta": "தொழில் தொடங்கும் திட்டம்",
      "hi": "व्यवसाय शुरू करने की योजना"
    },
    "q": {
      "en": "Are you planning to start a trade or business with TAHDCO assistance?",
      "ta": "TAHDCO உதவியுடன் தொழில் தொடங்கத் திட்டமிட்டுள்ளீர்களா?",
      "hi": "क्या आप TAHDCO सहायता से व्यवसाय शुरू करने की योजना बना रहे हैं?"
    },
    "scoped": true
  },
  "scopePremierNative": {
    "label": {
      "en": "Tamil Nadu native",
      "ta": "தமிழ்நாட்டைப் பூர்வீகமாகக் கொண்டவர்",
      "hi": "तमिलनाडु के मूल निवासी"
    },
    "q": {
      "en": "Are you a native of Tamil Nadu?",
      "ta": "நீங்கள் தமிழ்நாட்டைப் பூர்வீகமாகக் கொண்டவரா?",
      "hi": "क्या आप तमिलनाडु के मूल निवासी हैं?"
    },
    "scoped": true
  },
  "scopePremierOtherScholarship": {
    "label": {
      "en": "No other government education scholarship",
      "ta": "பிற அரசு கல்வி உதவித்தொகை இல்லை",
      "hi": "अन्य सरकारी शिक्षा छात्रवृत्ति नहीं"
    },
    "q": {
      "en": "Are you receiving another scholarship, stipend or financial assistance for your studies from any institution or agency?",
      "ta": "உங்கள் படிப்பிற்காக வேறு நிறுவனம் அல்லது அமைப்பிலிருந்து கல்வி உதவித்தொகை, ஊக்கத்தொகை அல்லது நிதியுதவி பெறுகிறீர்களா?",
      "hi": "क्या आप अपनी पढ़ाई के लिए किसी अन्य संस्था या एजेंसी से छात्रवृत्ति, वजीफा या आर्थिक सहायता ले रहे हैं?"
    },
    "scoped": true
  },
  "scopePremierUGPG": {
    "label": {
      "en": "UG or PG in listed central institution",
      "ta": "குறிப்பிட்ட மத்திய நிறுவனத்தில் இளநிலை அல்லது முதுநிலை",
      "hi": "सूचीबद्ध केंद्रीय संस्थान में UG या PG"
    },
    "q": {
      "en": "Are you studying UG or PG at an IIT, IIM, IIIT, NIT, Central University or another listed Central Government institution?",
      "ta": "IIT, IIM, IIIT, NIT, மத்திய பல்கலைக்கழகம் அல்லது பட்டியலிடப்பட்ட மத்திய அரசு நிறுவனத்தில் இளநிலை அல்லது முதுநிலை படிக்கிறீர்களா?",
      "hi": "क्या आप IIT, IIM, IIIT, NIT, केंद्रीय विश्वविद्यालय या सूचीबद्ध अन्य केंद्रीय सरकारी संस्थान में UG या PG पढ़ रहे हैं?"
    },
    "scoped": true
  },
  "scopeHostelClassIVCollege": {
    "label": {
      "en": "Class IV through college",
      "ta": "நான்காம் வகுப்பு முதல் கல்லூரி வரை",
      "hi": "कक्षा चार से कॉलेज तक"
    },
    "q": {
      "en": "Are you studying in Class IV or above, through college?",
      "ta": "நான்காம் வகுப்பு முதல் கல்லூரி வரையிலான படிப்பில் உள்ளீர்களா?",
      "hi": "क्या आप कक्षा चार से कॉलेज स्तर तक पढ़ रहे हैं?"
    },
    "scoped": true
  },
  "scopeADWHostelDistance": {
    "label": {
      "en": "Distance over 5 km or official exemption",
      "ta": "5 கி.மீ.க்கு மேல் அல்லது அரசு விலக்கு",
      "hi": "5 किमी से अधिक दूरी या अधिकृत छूट"
    },
    "q": {
      "en": "Is your home more than 5 km from your institution, or are you a girl student, have lost your parents, or live with a guardian because your parents work elsewhere?",
      "ta": "வீடு கல்வி நிறுவனத்திலிருந்து 5 கி.மீ.க்கு மேல் உள்ளதா, அல்லது மாணவியா, பெற்றோரை இழந்தவரா, அல்லது பெற்றோர் வேறிடத்தில் பணிபுரிவதால் பாதுகாவலருடன் வாழ்கிறீர்களா?",
      "hi": "क्या घर संस्थान से 5 किमी से अधिक दूर है, या आप छात्रा हैं, माता-पिता नहीं रहे, या माता-पिता अन्य जगह काम करते हैं और आप अभिभावक के साथ रहते हैं?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "kl-widow-pension": {
    "scopeKeralaWidowRoute": "yes",
    "scopeKeralaRemarried": "no",
    "scopeKeralaTax": "no"
  },
  "kl-disability-pension": {
    "scopeKeralaDisabilityDoc": "yes",
    "scopeDestitute": "yes",
    "scopeKeralaTax": "no"
  },
  "kl-unmarried-women-pension": {
    "scopeUnmarried": "yes",
    "scopeKeralaTax": "no"
  },
  "kl-agricultural-labour-pension": {
    "scopeKeralaResidence10": "yes",
    "scopeKeralaFarmWork10": "yes",
    "scopeKeralaFarmFund": "yes",
    "scopeKeralaTax": "no"
  },
  "tn-vetri-thozhil-munaivor": {
    "scopeSCST": "yes",
    "scopeVetriBusiness": "yes"
  },
  "tn-bc-premier-institution": {
    "bcCommunity": "yes",
    "scopePremierNative": "yes",
    "scopePremierUGPG": "yes",
    "scopePremierOtherScholarship": "no"
  },
  "tn-adw-welfare-hostels": {
    "scopeHostelClassIVCollege": "yes",
    "parentIncomeAtMost250k": "yes"
  }
});
for(const id of ["kl-widow-pension", "kl-disability-pension", "kl-unmarried-women-pension", "kl-agricultural-labour-pension", "tn-vetri-thozhil-munaivor", "tn-bc-premier-institution", "tn-adw-welfare-hostels"]){const s=VERIFIED_SCHEMES[id];Object.assign(s,{browseOnly:false,scopedScreening:true,profileChecks:{...s.profileChecks,...SCOPED_RULE_SCHEMES[id]},verifiedOn:"2026-12-29"});}
VERIFIED_SCHEMES["tn-adw-welfare-hostels"].criteria={state:"tamil_nadu"};
VERIFIED_SCHEMES["tn-adw-welfare-hostels"].description={"en": "Class IV through college, parental income up to ₹2.5 lakh. Over 5 km distance except girl students, students who lost parents or live with a guardian because parents work elsewhere; official community allocation and vacancies apply.", "ta": "நான்காம் வகுப்பு முதல் கல்லூரி வரை; பெற்றோர் வருமானம் ₹2.5 லட்சம் வரை. 5 கி.மீ.க்கு மேல்; மாணவிகள், பெற்றோர் இழந்தோர், பெற்றோர் வேறிடத்தில் பணிபுரிவதால் பாதுகாவலருடன் வாழ்வோருக்கு விலக்கு. அரசு இட ஒதுக்கீடு, காலியிடம் பொருந்தும்.", "hi": "कक्षा चार से कॉलेज, माता-पिता की आय ₹2.5 लाख तक। दूरी 5 किमी से अधिक; छात्राएँ, माता-पिता खो चुके या उनके अन्यत्र काम के कारण अभिभावक के साथ रहने वालों को छूट। आधिकारिक सीट आवंटन व रिक्तियाँ लागू।"};

// Additional higher education and child savings screening.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeLawRoute": {
    "label": {
      "en": "Final-year Government law or selected recent graduate route",
      "ta": "அரசு சட்டக் கல்லூரி இறுதியாண்டு அல்லது தேர்ந்தெடுக்கப்பட்ட பட்டதாரி வழி",
      "hi": "सरकारी विधि अंतिम वर्ष या चयनित हालिया स्नातक"
    },
    "q": {
      "en": "Are you in the final year of a Tamil Nadu Government law college, or did you complete its 3 or 5 year law degree last year and were selected for a High Court judge internship?",
      "ta": "தமிழ்நாடு அரசு சட்டக் கல்லூரியின் இறுதி ஆண்டில் படிக்கிறீர்களா, அல்லது கடந்த ஆண்டு அதன் 3 அல்லது 5 ஆண்டு சட்டப் பட்டம் முடித்து உயர்நீதிமன்ற நீதிபதி பயிற்சிக்குத் தேர்வாகியுள்ளீர்களா?",
      "hi": "क्या आप तमिलनाडु सरकारी विधि कॉलेज के अंतिम वर्ष में हैं, या पिछले वर्ष 3 या 5 वर्षीय विधि डिग्री पूरी कर उच्च न्यायालय न्यायाधीश इंटर्नशिप के लिए चयनित हुए हैं?"
    },
    "scoped": true
  },
  "scopePhdFullTime": {
    "label": {
      "en": "Full-time PhD in recognised TN institution",
      "ta": "அங்கீகரிக்கப்பட்ட தமிழக நிறுவனத்தில் முழுநேர முனைவர் படிப்பு",
      "hi": "मान्य तमिलनाडु संस्थान में पूर्णकालिक पीएचडी"
    },
    "q": {
      "en": "Are you registered for a full-time PhD in a recognized Tamil Nadu educational institution?",
      "ta": "தமிழ்நாட்டின் அங்கீகரிக்கப்பட்ட கல்வி நிறுவனத்தில் முழுநேர முனைவர் படிப்பில் பதிவு பெற்றுள்ளீர்களா?",
      "hi": "क्या आप मान्य तमिलनाडु शिक्षण संस्थान में पूर्णकालिक पीएचडी के लिए पंजीकृत हैं?"
    },
    "scoped": true
  },
  "scopePhdPG55": {
    "label": {
      "en": "At least 55% in master’s degree",
      "ta": "முதுநிலைப் படிப்பில் குறைந்தது 55%",
      "hi": "स्नातकोत्तर में कम से कम 55 प्रतिशत"
    },
    "q": {
      "en": "Did you pass your postgraduate degree with at least 55 percent marks?",
      "ta": "முதுநிலைப் பட்டப்படிப்பில் குறைந்தது 55 சதவீத மதிப்பெண் பெற்றீர்களா?",
      "hi": "क्या आपने स्नातकोत्तर डिग्री कम से कम 55 प्रतिशत अंकों के साथ उत्तीर्ण की?"
    },
    "scoped": true
  },
  "scopePhdPaidStudy": {
    "label": {
      "en": "No paid course or government employment",
      "ta": "ஊதியப் படிப்பு அல்லது அரசுப் பணி இல்லை",
      "hi": "वेतनयुक्त अध्ययन या सरकारी सेवा नहीं"
    },
    "q": {
      "en": "Are you studying with a salary or stipend from the institution, or employed as a government employee even on unpaid leave?",
      "ta": "கல்வி நிறுவனத்தில் ஊதியம் அல்லது ஊக்கத்தொகையுடன் படிக்கிறீர்களா, அல்லது சம்பளமில்லா விடுப்பில் இருந்தாலும் அரசு ஊழியரா?",
      "hi": "क्या आप संस्थान से वेतन या वजीफा लेकर अध्ययन कर रहे हैं, या अवैतनिक अवकाश पर भी सरकारी कर्मचारी हैं?"
    },
    "scoped": true
  },
  "scopePhdStudyPeriod": {
    "label": {
      "en": "Within course duration, at most five years",
      "ta": "படிப்பு காலத்திற்குள் அதிகபட்சம் ஐந்து ஆண்டுகள்",
      "hi": "पाठ्यक्रम अवधि में अधिकतम पाँच वर्ष"
    },
    "q": {
      "en": "Is your PhD still within the university-approved course duration and no more than five years?",
      "ta": "உங்கள் முனைவர் படிப்பு பல்கலைக்கழக அனுமதி காலத்திற்குள்ளும் அதிகபட்சம் ஐந்து ஆண்டுகளுக்குள்ளும் உள்ளதா?",
      "hi": "क्या आपकी पीएचडी विश्वविद्यालय द्वारा अनुमोदित अवधि में और अधिकतम पाँच वर्ष के भीतर है?"
    },
    "scoped": true
  },
  "scopePhdAgeRule": {
    "label": {
      "en": "Published age condition",
      "ta": "வெளியிடப்பட்ட வயது நிபந்தனை",
      "hi": "प्रकाशित आयु शर्त"
    },
    "q": {
      "en": "Do you meet the published age limit, up to 50 for men or 55 for women? If another category, confirm with ADW and choose not sure.",
      "ta": "ஆண்களுக்கு 50 வரை, பெண்களுக்கு 55 வரை என்ற வயது வரம்பு பொருந்துகிறதா? மற்ற பிரிவெனில் ADWவில் உறுதி செய்து தெரியவில்லை எனத் தேர்வு செய்யுங்கள்.",
      "hi": "क्या आप प्रकाशित आयु सीमा, पुरुषों के लिए 50 या महिलाओं के लिए 55 तक, पूरी करते हैं? अन्य श्रेणी हो तो विभाग से पूछें और निश्चित नहीं चुनें।"
    },
    "scoped": true
  },
  "scopeTribalResearch": {
    "label": {
      "en": "Research or higher studies in tribal subjects",
      "ta": "பழங்குடி தொடர்பான ஆய்வு அல்லது உயர்கல்வி",
      "hi": "जनजातीय विषय में शोध या उच्च अध्ययन"
    },
    "q": {
      "en": "Are you pursuing UG, PG, PhD or postdoctoral research in a tribal-related subject?",
      "ta": "பழங்குடி தொடர்பான பாடத்தில் இளநிலை, முதுநிலை, முனைவர் அல்லது முனைவருக்குப் பிந்தைய ஆய்வு செய்கிறீர்களா?",
      "hi": "क्या आप जनजातीय विषय में UG, PG, पीएचडी या पोस्टडॉक्टरल शोध कर रहे हैं?"
    },
    "scoped": true
  },
  "scopeOverseasOffer": {
    "label": {
      "en": "Overseas master’s or PhD offer",
      "ta": "வெளிநாட்டு முதுநிலை அல்லது முனைவர் சேர்க்கை",
      "hi": "विदेशी मास्टर्स या पीएचडी प्रवेश"
    },
    "q": {
      "en": "Have you received an offer or admission for a master’s or PhD course abroad?",
      "ta": "வெளிநாட்டில் முதுநிலை அல்லது முனைவர் படிப்புக்கான சேர்க்கைக் கடிதம் கிடைத்துள்ளதா?",
      "hi": "क्या आपको विदेश में मास्टर्स या पीएचडी का प्रस्ताव या प्रवेश मिला है?"
    },
    "scoped": true
  },
  "scopeOverseasQS": {
    "label": {
      "en": "University in latest QS top 1000",
      "ta": "சமீபத்திய QS தரவரிசை முதல் 1000",
      "hi": "नवीनतम QS शीर्ष 1000 विश्वविद्यालय"
    },
    "q": {
      "en": "Is your foreign university in the latest QS global top 1000 ranking?",
      "ta": "உங்கள் வெளிநாட்டுப் பல்கலைக்கழகம் சமீபத்திய QS உலகத் தரவரிசையில் முதல் 1000 இடங்களுக்குள் உள்ளதா?",
      "hi": "क्या आपका विदेशी विश्वविद्यालय नवीनतम QS विश्व शीर्ष 1000 में है?"
    },
    "scoped": true
  },
  "scopeOverseasAge": {
    "label": {
      "en": "Age on April 1 of selection year",
      "ta": "தேர்வு ஆண்டின் ஏப்ரல் 1 வயது",
      "hi": "चयन वर्ष की 1 अप्रैल को आयु"
    },
    "q": {
      "en": "On April 1 of your selection year, are you 35 or younger for a master’s course, or 40 or younger for PhD or research?",
      "ta": "தேர்வு ஆண்டின் ஏப்ரல் 1 அன்று முதுநிலைக்கு 35 வயது அல்லது அதற்குக் குறைவா, அல்லது முனைவர் ஆய்வுக்கு 40 வயது அல்லது குறைவா?",
      "hi": "चयन वर्ष की 1 अप्रैल को मास्टर्स के लिए 35 या कम, या पीएचडी/शोध के लिए 40 या कम आयु है?"
    },
    "scoped": true
  },
  "scopeSSAGuardian": {
    "label": {
      "en": "Parent or legal guardian",
      "ta": "பெற்றோர் அல்லது சட்டப்பூர்வ பாதுகாவலர்",
      "hi": "माता-पिता या कानूनी अभिभावक"
    },
    "q": {
      "en": "Are you the girl child’s parent or legal guardian opening the account?",
      "ta": "கணக்கைத் திறக்கும் பெண் குழந்தையின் பெற்றோர் அல்லது சட்டப்பூர்வ பாதுகாவலரா?",
      "hi": "क्या आप खाता खोलने वाले बच्ची के माता-पिता या कानूनी अभिभावक हैं?"
    },
    "scoped": true
  },
  "scopeSSAChildUnder10": {
    "label": {
      "en": "Girl child under ten",
      "ta": "பத்து வயதுக்குக் குறைவான பெண் குழந்தை",
      "hi": "दस वर्ष से कम आयु की बच्ची"
    },
    "q": {
      "en": "Is the girl child under ten years old on the account-opening date?",
      "ta": "கணக்கு திறக்கும் நாளில் பெண் குழந்தையின் வயது பத்துக்கு குறைவா?",
      "hi": "क्या खाता खोलने की तारीख को बच्ची दस वर्ष से कम आयु की है?"
    },
    "scoped": true
  },
  "scopeSSAExisting": {
    "label": {
      "en": "No existing SSA for the same child",
      "ta": "அதே குழந்தைக்கு ஏற்கெனவே SSA இல்லை",
      "hi": "उसी बच्ची के नाम मौजूदा SSA नहीं"
    },
    "q": {
      "en": "Does this girl child already have a Sukanya Samriddhi account?",
      "ta": "இந்தப் பெண் குழந்தைக்கு ஏற்கெனவே சுகன்யா சம்ரித்தி கணக்கு உள்ளதா?",
      "hi": "क्या इस बच्ची का पहले से सुकन्या समृद्धि खाता है?"
    },
    "scoped": true
  },
  "scopeSSAFamilyLimit": {
    "label": {
      "en": "Family account limit or multiple-birth exception",
      "ta": "குடும்ப கணக்கு வரம்பு அல்லது பல குழந்தைப் பிறப்பு விலக்கு",
      "hi": "परिवार खाता सीमा या बहु-जन्म छूट"
    },
    "q": {
      "en": "Would this be at most the second eligible girl child’s account in the family, or does the official multiple-birth exception apply?",
      "ta": "இது குடும்பத்தின் அதிகபட்ச இரண்டாவது பெண் குழந்தைக் கணக்கா, அல்லது பல குழந்தைப் பிறப்புக்கான அரசு விலக்கு பொருந்துகிறதா?",
      "hi": "क्या यह परिवार में अधिकतम दूसरी पात्र बच्ची का खाता होगा, या आधिकारिक बहु-जन्म अपवाद लागू है?"
    },
    "scoped": true
  },
  "scopeSSAResident": {
    "label": {
      "en": "Resident Indian citizen, guardian and child",
      "ta": "பாதுகாவலரும் குழந்தையும் இந்தியாவில் வசிக்கும் குடிமக்கள்",
      "hi": "अभिभावक और बच्ची निवासी भारतीय नागरिक"
    },
    "q": {
      "en": "Are both you and the girl child resident citizens of India?",
      "ta": "நீங்களும் பெண் குழந்தையும் இந்தியாவில் வசிக்கும் இந்தியக் குடிமக்களா?",
      "hi": "क्या आप और बच्ची दोनों भारत के निवासी नागरिक हैं?"
    },
    "scoped": true
  },
  "scopeOverseasFamilyAward": {
    "label": {
      "en": "Only one overseas scholarship recipient per family",
      "ta": "குடும்பத்தில் ஒருவருக்கு மட்டுமே வெளிநாட்டு உதவித்தொகை",
      "hi": "परिवार में केवल एक विदेशी छात्रवृत्ति लाभार्थी"
    },
    "q": {
      "en": "Has another person in your family already received this overseas scholarship?",
      "ta": "உங்கள் குடும்பத்தில் வேறொருவர் இந்த வெளிநாட்டு கல்வி உதவித்தொகையை ஏற்கெனவே பெற்றுள்ளாரா?",
      "hi": "क्या आपके परिवार में किसी अन्य व्यक्ति को यह विदेशी छात्रवृत्ति पहले मिल चुकी है?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-adw-law-internship": {
    "scopeADWCommunity": "yes",
    "scopeLawRoute": "yes"
  },
  "tn-adw-phd": {
    "scopeADWCommunity": "yes",
    "scopePhdFullTime": "yes",
    "scopePhdPG55": "yes",
    "scopePhdPaidStudy": "no",
    "scopePhdStudyPeriod": "yes"
  },
  "tn-tholkudi-fellowship": {
    "scopeTribalResearch": "yes"
  },
  "tn-adw-overseas-scholarship": {
    "scopeADWCommunity": "yes",
    "scopeOverseasOffer": "yes",
    "scopeOverseasQS": "yes",
    "scopeOverseasAge": "yes",
    "scopeOverseasFamilyAward": "no"
  },
  "sukanya-samriddhi": {
    "scopeSSAGuardian": "yes",
    "scopeSSAChildUnder10": "yes",
    "scopeSSAExisting": "no",
    "scopeSSAFamilyLimit": "yes",
    "scopeSSAResident": "yes"
  }
});
for(const id of ["tn-adw-law-internship", "tn-adw-phd", "tn-tholkudi-fellowship", "tn-adw-overseas-scholarship", "sukanya-samriddhi"]){const s=VERIFIED_SCHEMES[id];Object.assign(s,{browseOnly:false,scopedScreening:true,profileChecks:{...s.profileChecks,...SCOPED_RULE_SCHEMES[id]},verify:[...new Set([...(s.verify||[]),"sourceRules"])],verifiedOn:"2026-12-29"});}
for(const id of ["tn-adw-law-internship","tn-adw-phd","tn-tholkudi-fellowship","tn-adw-overseas-scholarship"]){delete VERIFIED_SCHEMES[id].criteria.occupation;}
VERIFIED_SCHEMES["tn-adw-overseas-scholarship"].criteria.maxAnnualIncome=1200000;

// Disability, livelihood tools and hostel routes; avoid universal eligibility assumptions.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopePYResidence5": {
    "label": {
      "en": "Five years of Puducherry residence",
      "ta": "புதுச்சேரியில் ஐந்து ஆண்டு வசிப்பு",
      "hi": "पुदुचेरी में पाँच वर्ष निवास"
    },
    "q": {
      "en": "Have you lived in the Union Territory of Puducherry for at least five years?",
      "ta": "புதுச்சேரி ஒன்றியப் பிரதேசத்தில் குறைந்தது ஐந்து ஆண்டுகள் வசித்துள்ளீர்களா?",
      "hi": "क्या आप पुदुचेरी केंद्र शासित प्रदेश में कम से कम पाँच वर्ष रहे हैं?"
    },
    "scoped": true
  },
  "scopePYStudentIncome": {
    "label": {
      "en": "Income not over ₹75,000",
      "ta": "வருமானம் ₹75,000க்கு மிகாமல்",
      "hi": "आय ₹75,000 से अधिक नहीं"
    },
    "q": {
      "en": "Is your parents’ or guardian’s annual income within the published ₹75,000 limit?",
      "ta": "உங்கள் பெற்றோர் அல்லது பாதுகாவலரின் ஆண்டு வருமானம் வெளியிடப்பட்ட ₹75,000 வரம்புக்குள் உள்ளதா?",
      "hi": "क्या आपके माता-पिता या अभिभावक की सालाना आय प्रकाशित ₹75,000 सीमा के अंदर है?"
    },
    "scoped": true
  },
  "scopePYDisabilityStudy": {
    "label": {
      "en": "Recognized full-time Class I through PG course",
      "ta": "அங்கீகரிக்கப்பட்ட முழுநேர முதல் வகுப்பு முதல் முதுநிலை படிப்பு",
      "hi": "मान्य पूर्णकालिक कक्षा एक से PG पाठ्यक्रम"
    },
    "q": {
      "en": "Are you a full-time student in a recognized course from Class I through postgraduate or professional studies?",
      "ta": "அங்கீகரிக்கப்பட்ட முதல் வகுப்பு முதல் முதுநிலை அல்லது தொழில்முறை படிப்பு வரை முழுநேர மாணவரா?",
      "hi": "क्या आप मान्य कक्षा एक से स्नातकोत्तर या व्यावसायिक पाठ्यक्रम के पूर्णकालिक छात्र हैं?"
    },
    "scoped": true
  },
  "scopePYDisabilityAidProof": {
    "label": {
      "en": "Covered disability certified by authority",
      "ta": "அரசால் உறுதிசெய்யப்பட்ட பொருந்தும் மாற்றுத்திறன்",
      "hi": "अधिकृत प्रमाणित पात्र दिव्यांगता"
    },
    "q": {
      "en": "Does your official certificate show at least 40 percent orthopaedic, hearing or visual disability, or the separately eligible intellectual disability category?",
      "ta": "அரசு சான்றில் குறைந்தது 40 சதவீத உடல், செவித்திறன் அல்லது பார்வை மாற்றுத்திறன் அல்லது தனியாகத் தகுதியான அறிவுசார் மாற்றுத்திறன் உள்ளதா?",
      "hi": "क्या आपके आधिकारिक प्रमाणपत्र में कम से कम 40 प्रतिशत अस्थि, श्रवण या दृष्टि दिव्यांगता, या अलग पात्र बौद्धिक दिव्यांगता श्रेणी है?"
    },
    "scoped": true
  },
  "scopePYAidIncome": {
    "label": {
      "en": "Income within ₹75,000 or confirmed exemption",
      "ta": "வருமானம் ₹75,000 வரை அல்லது உறுதிசெய்த விலக்கு",
      "hi": "आय ₹75,000 तक या पुष्ट छूट"
    },
    "q": {
      "en": "Is your annual income within ₹75,000, or has the Puducherry welfare office confirmed an income-limit exemption for you?",
      "ta": "உங்கள் ஆண்டு வருமானம் ₹75,000 வரை உள்ளதா, அல்லது புதுச்சேரி நல அலுவலகம் வருமான வரம்பு விலக்கை உறுதிசெய்துள்ளதா?",
      "hi": "क्या आपकी सालाना आय ₹75,000 तक है, या पुदुचेरी कल्याण कार्यालय ने आय सीमा से छूट की पुष्टि की है?"
    },
    "scoped": true
  },
  "scopeKeralaExchange": {
    "label": {
      "en": "Kerala Employment Exchange registration",
      "ta": "கேரள வேலைவாய்ப்பு அலுவலகப் பதிவு",
      "hi": "केरल रोजगार कार्यालय पंजीकरण"
    },
    "q": {
      "en": "Are you registered with a Kerala Employment Exchange?",
      "ta": "கேரள வேலைவாய்ப்பு அலுவலகத்தில் பதிவு பெற்றுள்ளீர்களா?",
      "hi": "क्या आप केरल रोजगार कार्यालय में पंजीकृत हैं?"
    },
    "scoped": true
  },
  "scopeKaivalyaLoan": {
    "label": {
      "en": "Seeking Kaivalya self-employment loan",
      "ta": "கைவல்யா சுயதொழில் கடன் கோரிக்கை",
      "hi": "कैवल्य स्वरोजगार ऋण आवेदन"
    },
    "q": {
      "en": "Are you seeking Kaivalya self-employment loan assistance? For training or coaching alone, use official guidance below.",
      "ta": "கைவல்யா சுயதொழில் கடன் உதவி கோருகிறீர்களா? பயிற்சி அல்லது தேர்வு பயிற்சிக்கு கீழுள்ள அரசு வழிகாட்டியைப் பாருங்கள்.",
      "hi": "क्या आप कैवल्य स्वरोजगार ऋण चाहते हैं? केवल प्रशिक्षण या कोचिंग के लिए नीचे आधिकारिक मार्गदर्शन देखें।"
    },
    "scoped": true
  },
  "scopeADWToolLivelihood": {
    "label": {
      "en": "Seeking tool for livelihood",
      "ta": "வாழ்வாதாரத்திற்கான கருவி",
      "hi": "आजीविका के लिए उपकरण"
    },
    "q": {
      "en": "Are you seeking a free occupational tool for self-employment or vocational livelihood?",
      "ta": "சுயதொழில் அல்லது தொழிற்பணி வாழ்வாதாரத்திற்காக இலவச கருவி கோருகிறீர்களா?",
      "hi": "क्या आप स्वरोजगार या व्यावसायिक आजीविका के लिए निःशुल्क उपकरण चाहते हैं?"
    },
    "scoped": true
  },
  "scopeADWToolIncome": {
    "label": {
      "en": "Published ₹1 lakh income and poverty condition",
      "ta": "₹1 லட்சம் வருமானம் மற்றும் வறுமை நிபந்தனை",
      "hi": "₹1 लाख आय और गरीबी की शर्त"
    },
    "q": {
      "en": "Do you meet ADW’s published ₹1 lakh income limit and below-poverty-line condition? If unsure, ask the district office.",
      "ta": "ADW வெளியிட்ட ₹1 லட்சம் வருமான வரம்பும் வறுமைக்கோட்டுக்குக் கீழான நிபந்தனையும் உங்களுக்குப் பொருந்துமா? தெரியவில்லை எனில் மாவட்ட அலுவலகத்தில் கேளுங்கள்.",
      "hi": "क्या आप ADW की प्रकाशित ₹1 लाख आय सीमा और गरीबी रेखा से नीचे की शर्त पूरी करते हैं? अनिश्चित हों तो जिला कार्यालय से पूछें।"
    },
    "scoped": true
  },
  "scopeADWToolChoice": {
    "label": {
      "en": "Requested tool",
      "ta": "கோரப்படும் கருவி",
      "hi": "माँगा गया उपकरण"
    },
    "q": {
      "en": "Which occupational tool are you requesting?",
      "ta": "எந்த தொழிற்கருவியைக் கோருகிறீர்கள்?",
      "hi": "आप कौन-सा व्यावसायिक उपकरण चाहते हैं?"
    },
    "scoped": true,
    "options": {
      "sewing": {
        "en": "Sewing machine",
        "ta": "தையல் இயந்திரம்",
        "hi": "सिलाई मशीन"
      },
      "ironing": {
        "en": "Ironing box",
        "ta": "தேய்ப்பு பெட்டி",
        "hi": "इस्त्री"
      },
      "none": {
        "en": "Neither",
        "ta": "இரண்டும் இல்லை",
        "hi": "दोनों नहीं"
      }
    }
  },
  "scopeADWToolOther": {
    "label": {
      "en": "No same free tool from another programme",
      "ta": "வேறு திட்டத்தில் அதே இலவச கருவி பெறவில்லை",
      "hi": "अन्य योजना से वही मुफ्त उपकरण नहीं"
    },
    "q": {
      "en": "Have you already received this same free tool under another government scheme?",
      "ta": "வேறு அரசு திட்டத்தில் இதே இலவச கருவியை ஏற்கெனவே பெற்றுள்ளீர்களா?",
      "hi": "क्या आपको दूसरी सरकारी योजना से यही मुफ्त उपकरण पहले मिला है?"
    },
    "scoped": true
  },
  "scopeADWToolRepeat": {
    "label": {
      "en": "New claim or seven-year repeat interval",
      "ta": "முதல் கோரிக்கை அல்லது ஏழு ஆண்டு இடைவெளி",
      "hi": "पहला दावा या सात साल का अंतर"
    },
    "q": {
      "en": "Is this your first claim for this tool under ADW, or has it been at least seven years since you received it?",
      "ta": "ADW இல் இந்தக் கருவிக்கான முதல் கோரிக்கையா, அல்லது பெற்றதிலிருந்து குறைந்தது ஏழு ஆண்டுகள் கடந்துவிட்டதா?",
      "hi": "क्या ADW से इस उपकरण का पहला दावा है, या इसे प्राप्त किए कम से कम सात साल हुए हैं?"
    },
    "scoped": true
  },
  "scopeADWSewingTraining": {
    "label": {
      "en": "Sewing training certificate",
      "ta": "தையல் பயிற்சி சான்றிதழ்",
      "hi": "सिलाई प्रशिक्षण प्रमाणपत्र"
    },
    "q": {
      "en": "Do you have a sewing training certificate?",
      "ta": "தையல் பயிற்சிச் சான்றிதழ் உள்ளதா?",
      "hi": "क्या आपके पास सिलाई प्रशिक्षण प्रमाणपत्र है?"
    },
    "scoped": true
  },
  "scopeBCHostelSeek": {
    "label": {
      "en": "Seeking a BC welfare hostel place",
      "ta": "பிற்படுத்தப்பட்டோர் நல விடுதி இடம் கோருதல்",
      "hi": "पिछड़ा वर्ग कल्याण छात्रावास में प्रवेश"
    },
    "q": {
      "en": "Are you seeking admission to a Tamil Nadu BC, MBC or DNC welfare school or college hostel?",
      "ta": "தமிழ்நாடு BC, MBC அல்லது DNC நல பள்ளி அல்லது கல்லூரி விடுதியில் சேர்க்கை கோருகிறீர்களா?",
      "hi": "क्या आप तमिलनाडु BC, MBC या DNC कल्याण स्कूल या कॉलेज छात्रावास में प्रवेश चाहते हैं?"
    },
    "scoped": true
  },
  "scopeBCHostelRescued": {
    "label": {
      "en": "Hostel admission route identified",
      "ta": "விடுதி சேர்க்கை வழி கண்டறியப்பட்டது",
      "hi": "छात्रावास प्रवेश मार्ग पहचाना गया"
    },
    "q": {
      "en": "Are you a student officially rescued from bonded child labour and seeking the special unconditional hostel admission route?",
      "ta": "கொத்தடிமை சிறுவர் தொழிலிலிருந்து அரசால் மீட்கப்பட்ட மாணவராக நிபந்தனையற்ற சிறப்பு விடுதி சேர்க்கை கோருகிறீர்களா?",
      "hi": "क्या आप आधिकारिक रूप से बंधुआ बाल श्रम से बचाए गए छात्र हैं और विशेष बिना शर्त छात्रावास प्रवेश की माँग कर रहे हैं?"
    },
    "scoped": true
  },
  "scopeBCHostelCourse": {
    "label": {
      "en": "Class IV–XII, diploma, UG or PG",
      "ta": "4–12 வகுப்பு, டிப்ளோமா, இளநிலை அல்லது முதுநிலை",
      "hi": "कक्षा 4–12, डिप्लोमा, UG या PG"
    },
    "q": {
      "en": "Are you studying Class IV to XII, diploma, undergraduate or postgraduate courses?",
      "ta": "4 முதல் 12 வகுப்பு, டிப்ளோமா, இளநிலை அல்லது முதுநிலை படிக்கிறீர்களா?",
      "hi": "क्या आप कक्षा चार से बारह, डिप्लोमा, स्नातक या स्नातकोत्तर पढ़ रहे हैं?"
    },
    "scoped": true
  },
  "scopeBCHostelIncome": {
    "label": {
      "en": "Parental annual income ≤₹2 lakh",
      "ta": "பெற்றோரின் ஆண்டு வருமானம் ₹2 லட்சம் வரை",
      "hi": "माता-पिता की सालाना आय ₹2 लाख तक"
    },
    "q": {
      "en": "Is your parents’ annual income ₹2 lakh or less?",
      "ta": "பெற்றோரின் ஆண்டு வருமானம் ₹2 லட்சம் அல்லது அதற்குக் குறைவா?",
      "hi": "क्या आपके माता-पिता की सालाना आय ₹2 लाख या कम है?"
    },
    "scoped": true
  },
  "scopeBCHostelDistance": {
    "label": {
      "en": "Distance over 8 km or girl-student exemption",
      "ta": "8 கி.மீ.க்கு மேல் அல்லது மாணவி விலக்கு",
      "hi": "8 किमी से अधिक या छात्रा छूट"
    },
    "q": {
      "en": "Is your home more than 8 km from the institution, or are you a girl student?",
      "ta": "வீடு கல்வி நிறுவனத்திலிருந்து 8 கி.மீ.க்கு மேல் உள்ளதா, அல்லது மாணவியா?",
      "hi": "क्या आपका घर संस्था से 8 किमी से अधिक दूर है, या आप छात्रा हैं?"
    },
    "scoped": true
  },
  "scopeAirBedSpinal": {
    "label": {
      "en": "Bedridden due to spinal cord injury",
      "ta": "முதுகுத்தண்டு காயத்தால் படுக்கையில் உள்ளவர்",
      "hi": "रीढ़ की चोट के कारण बिस्तर पर निर्भर"
    },
    "q": {
      "en": "Is the person needing the air bed bedridden because of spinal cord injury?",
      "ta": "காற்று மெத்தை தேவைப்படும் நபர் முதுகுத்தண்டு காயத்தால் படுக்கையிலேயே உள்ளாரா?",
      "hi": "क्या एयर बेड की जरूरत वाला व्यक्ति रीढ़ की चोट के कारण बिस्तर पर निर्भर है?"
    },
    "scoped": true
  },
  "scopeAirBedUDID": {
    "label": {
      "en": "Valid UDID for beneficiary",
      "ta": "பயனாளியின் செல்லுபடியாகும் UDID",
      "hi": "लाभार्थी का वैध UDID"
    },
    "q": {
      "en": "Does the person needing the air bed have a valid disability ID or UDID?",
      "ta": "காற்று மெத்தை தேவைப்படும் நபரிடம் செல்லுபடியாகும் மாற்றுத்திறன் அடையாள அட்டை அல்லது UDID உள்ளதா?",
      "hi": "क्या एयर बेड की जरूरत वाले व्यक्ति के पास वैध दिव्यांगता पहचान या UDID है?"
    },
    "scoped": true
  },
  "scopeAirBedBoard": {
    "label": {
      "en": "Disability Welfare Board membership for beneficiary",
      "ta": "பயனாளியின் மாற்றுத்திறனாளர் நல வாரிய உறுப்பினர் பதிவு",
      "hi": "लाभार्थी की दिव्यांग कल्याण बोर्ड सदस्यता"
    },
    "q": {
      "en": "Is that person registered with the Tamil Nadu Differently Abled Welfare Board?",
      "ta": "அந்த நபர் தமிழ்நாடு மாற்றுத்திறனாளர் நல வாரியத்தில் பதிவு செய்துள்ளாரா?",
      "hi": "क्या वह व्यक्ति तमिलनाडु दिव्यांग कल्याण बोर्ड में पंजीकृत है?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "py-disability-scholarship": {
    "scopeDisability40": "yes",
    "scopePYResidence5": "yes",
    "scopePYStudentIncome": "yes",
    "scopePYDisabilityStudy": "yes"
  },
  "py-disability-aid": {
    "scopePYDisabilityAidProof": "yes",
    "scopePYResidence5": "yes",
    "scopePYAidIncome": "yes"
  },
  "kl-kaivalya": {
    "scopeCertifiedDisability": "yes",
    "scopeKeralaExchange": "yes",
    "scopeKaivalyaLoan": "yes"
  },
  "tn-adw-occupational-tools": {
    "scopeADWCommunity": "yes",
    "scopeADWToolLivelihood": "yes",
    "scopeADWToolIncome": "yes"
  },
  "tn-bc-welfare-hostels": {
    "scopeBCHostelSeek": "yes"
  },
  "tn-air-bed-support": {
    "scopeAirBedSpinal": "yes",
    "scopeAirBedUDID": "yes",
    "scopeAirBedBoard": "yes"
  }
});
for(const id of ["py-disability-scholarship", "py-disability-aid", "kl-kaivalya", "tn-adw-occupational-tools", "tn-bc-welfare-hostels", "tn-air-bed-support"]){const s=VERIFIED_SCHEMES[id];Object.assign(s,{browseOnly:false,scopedScreening:true,profileChecks:{...s.profileChecks,...SCOPED_RULE_SCHEMES[id]},verifiedOn:"2026-12-29"});}
VERIFIED_SCHEMES["py-disability-scholarship"].criteria={state:"puducherry",minAge:5};
VERIFIED_SCHEMES["tn-adw-occupational-tools"].criteria={state:"tamil_nadu",minAge:25,maxAge:60};
VERIFIED_SCHEMES["tn-bc-welfare-hostels"].criteria={state:"tamil_nadu"};
VERIFIED_SCHEMES["kl-kaivalya"].description={"en": "Vocational guidance, training and coaching plus a self-employment loan. This screening checks the loan route only. Scheme page age 21–60 and family income ≤₹2 lakh; charter age ceiling 55 differs. Ask Employment Exchange about coaching, current loan age rule and official sanction. Loan ₹50,000 basic, up to ₹1 lakh subject to viability, 50% subsidy.", "ta": "தொழில் வழிகாட்டல், பயிற்சி, தேர்வு பயிற்சி மற்றும் சுயதொழில் கடன். இந்த சரிபார்ப்பு கடனுக்கு மட்டும். திட்டப் பக்கம் 21–60 வயது, குடும்ப வருமானம் ₹2 லட்சம் வரை; குடிமக்கள் சாசனம் 55 வரை. பயிற்சி மற்றும் கடன் விதியை வேலைவாய்ப்பு அலுவலகத்தில் உறுதி செய்யுங்கள். ₹50,000 அடிப்படை கடன், சாத்தியமெனில் ₹1 லட்சம் வரை, 50% மானியம்.", "hi": "व्यावसायिक मार्गदर्शन, प्रशिक्षण, कोचिंग और स्वरोजगार ऋण। यहाँ केवल ऋण मार्ग की जाँच है। योजना 21–60 वर्ष, आय ₹2 लाख तक; नागरिक चार्टर में अधिकतम 55 अलग है। प्रशिक्षण और वर्तमान ऋण नियम रोजगार कार्यालय से जाँचें। मूल ऋण ₹50,000, व्यवहार्यता पर ₹1 लाख तक, 50% सब्सिडी।"};

// Verified rural education and enterprise screening; final decisions remain official.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeMBCDNC": {
    "label": {
      "en": "MBC/DNC community",
      "ta": "MBC/DNC சமூகப் பிரிவு",
      "hi": "MBC/DNC वर्ग"
    },
    "q": {
      "en": "Does the girl student belong to MBC or DNC?",
      "ta": "மாணவி MBC அல்லது DNC பிரிவைச் சேர்ந்தவரா?",
      "hi": "क्या छात्रा MBC या DNC वर्ग की है?"
    },
    "scoped": true
  },
  "scopeRuralGirlsGrade3to6": {
    "label": {
      "en": "Class III–VI",
      "ta": "3 முதல் 6 வகுப்பு",
      "hi": "कक्षा 3 से 6"
    },
    "q": {
      "en": "Is the girl student in class 3, 4, 5 or 6?",
      "ta": "மாணவி 3, 4, 5 அல்லது 6 ஆம் வகுப்பில் படிக்கிறாரா?",
      "hi": "क्या छात्रा कक्षा 3, 4, 5 या 6 में है?"
    },
    "scoped": true
  },
  "scopeRuralGovtSchool": {
    "label": {
      "en": "Rural government or aided school",
      "ta": "கிராமப்புற அரசு அல்லது உதவிபெறும் பள்ளி",
      "hi": "ग्रामीण सरकारी या सहायता प्राप्त स्कूल"
    },
    "q": {
      "en": "Is her school government or government-aided, in a rural area?",
      "ta": "அவர் படிக்கும் பள்ளி கிராமப்புற அரசு அல்லது அரசு உதவி பெறும் பள்ளியா?",
      "hi": "क्या उसका स्कूल ग्रामीण क्षेत्र में सरकारी या सरकारी सहायता प्राप्त है?"
    },
    "scoped": true
  },
  "scopeParentIncome100k": {
    "label": {
      "en": "Parents’ income up to ₹1 lakh",
      "ta": "பெற்றோர் ஆண்டு வருமானம் ₹1 லட்சம் வரை",
      "hi": "अभिभावक आय ₹1 लाख तक"
    },
    "q": {
      "en": "Is her parents’ annual income ₹1 lakh or less?",
      "ta": "அவரது பெற்றோரின் ஆண்டு வருமானம் ஒரு லட்சம் ரூபாய் அல்லது குறைவா?",
      "hi": "क्या उसके माता-पिता की सालाना आय एक लाख रुपये या कम है?"
    },
    "scoped": true
  },
  "scopeBCPostCourse": {
    "label": {
      "en": "Covered post-matric course",
      "ta": "திட்டத்தில் உள்ள மேல்படிப்பு",
      "hi": "योजना में शामिल उच्च अध्ययन"
    },
    "q": {
      "en": "Are you studying ITI, polytechnic diploma, postgraduate, professional or PhD courses?",
      "ta": "ITI, பாலிடெக்னிக் டிப்ளமோ, முதுநிலை, தொழில்முறை அல்லது PhD படிக்கிறீர்களா?",
      "hi": "क्या आप ITI, पॉलिटेक्निक डिप्लोमा, स्नातकोत्तर, व्यावसायिक या PhD पाठ्यक्रम में हैं?"
    },
    "scoped": true
  },
  "scopeBCPostInstitution": {
    "label": {
      "en": "Eligible institution/quota",
      "ta": "தகுதியான நிறுவனம் அல்லது அரசு ஒதுக்கீடு",
      "hi": "पात्र संस्था या सरकारी कोटा"
    },
    "q": {
      "en": "Are you in a government or aided institution, or a government-quota seat at a self-financing institution?",
      "ta": "அரசு, அரசு உதவிபெறும் நிறுவனத்தில் அல்லது சுயநிதி நிறுவனத்தில் அரசு ஒதுக்கீட்டு இடத்தில் படிக்கிறீர்களா?",
      "hi": "क्या आप सरकारी, सरकारी सहायता प्राप्त संस्था या स्ववित्तपोषित संस्था की सरकारी कोटा सीट में पढ़ते हैं?"
    },
    "scoped": true
  },
  "scopeNEEDSFirstGeneration": {
    "label": {
      "en": "First-generation entrepreneur",
      "ta": "முதல் தலைமுறை தொழில்முனைவோர்",
      "hi": "पहली पीढ़ी के उद्यमी"
    },
    "q": {
      "en": "Are you a first-generation entrepreneur?",
      "ta": "நீங்கள் முதல் தலைமுறை தொழில்முனைவோரா?",
      "hi": "क्या आप पहली पीढ़ी के उद्यमी हैं?"
    },
    "scoped": true
  },
  "scopeNEEDSNewProject": {
    "label": {
      "en": "First new manufacturing/service project",
      "ta": "முதல் புதிய உற்பத்தி அல்லது சேவைத் தொழில்",
      "hi": "पहली नई विनिर्माण या सेवा परियोजना"
    },
    "q": {
      "en": "Is this your first new manufacturing or service enterprise, not a trading-only business?",
      "ta": "இது உங்கள் முதல் புதிய உற்பத்தி அல்லது சேவைத் தொழிலா, வெறும் வியாபாரம் அல்லவா?",
      "hi": "क्या यह आपका पहला नया विनिर्माण या सेवा उद्यम है, केवल व्यापार नहीं?"
    },
    "scoped": true
  },
  "scopeNEEDSEducation": {
    "label": {
      "en": "Class 12 or recognized training/qualification",
      "ta": "12 ஆம் வகுப்பு அல்லது அங்கீகரிக்கப்பட்ட பயிற்சி",
      "hi": "12वीं या मान्यता प्राप्त योग्यता"
    },
    "q": {
      "en": "Have you passed class 12 or a recognized degree, diploma, ITI or vocational course?",
      "ta": "12 ஆம் வகுப்பு அல்லது அங்கீகரிக்கப்பட்ட பட்டம், டிப்ளமோ, ITI அல்லது தொழிற்பயிற்சி முடித்துள்ளீர்களா?",
      "hi": "क्या आपने 12वीं या मान्यता प्राप्त डिग्री, डिप्लोमा, ITI या व्यावसायिक प्रशिक्षण पूरा किया है?"
    },
    "scoped": true
  },
  "scopeNEEDSResidence3": {
    "label": {
      "en": "Tamil Nadu residence at least 3 years",
      "ta": "தமிழ்நாட்டில் குறைந்தது மூன்று ஆண்டு வசிப்பு",
      "hi": "तमिलनाडु में कम से कम तीन वर्ष निवास"
    },
    "q": {
      "en": "Have you lived in Tamil Nadu for at least three years?",
      "ta": "தமிழ்நாட்டில் குறைந்தது மூன்று ஆண்டுகளாக வசிக்கிறீர்களா?",
      "hi": "क्या आप कम से कम तीन साल से तमिलनाडु में रह रहे हैं?"
    },
    "scoped": true
  },
  "scopeNEEDSProject10L5Cr": {
    "label": {
      "en": "Current district project range",
      "ta": "நடப்பு மாவட்ட வழிகாட்டி திட்ட மதிப்பு",
      "hi": "वर्तमान जिला मार्गदर्शन परियोजना सीमा"
    },
    "q": {
      "en": "Is your project cost between ₹10 lakh and ₹5 crore under the current district guidance?",
      "ta": "நடப்பு மாவட்ட வழிகாட்டிப்படி திட்ட மதிப்பு பத்து லட்சம் முதல் ஐந்து கோடி ரூபாய்க்குள் உள்ளதா?",
      "hi": "क्या वर्तमान जिला मार्गदर्शन के अनुसार परियोजना लागत दस लाख से पाँच करोड़ रुपये के बीच है?"
    },
    "scoped": true
  },
  "scopeNEEDSSpecialCategory": {
    "label": {
      "en": "Special age-relaxation category",
      "ta": "சிறப்புப் பிரிவு வயது சலுகை",
      "hi": "विशेष आयु छूट वर्ग"
    },
    "q": {
      "en": "Do you belong to an official special category: woman, SC/ST, BC/MBC, minority, ex-serviceman, transgender or person with a disability?",
      "ta": "பெண், SC/ST, BC/MBC, சிறுபான்மையினர், முன்னாள் படைவீரர், திருநங்கை அல்லது மாற்றுத்திறனாளர் சிறப்புப் பிரிவில் உள்ளீர்களா?",
      "hi": "क्या आप महिला, SC/ST, BC/MBC, अल्पसंख्यक, पूर्व सैनिक, ट्रांसजेंडर या दिव्यांग विशेष वर्ग में आते हैं?"
    },
    "scoped": true
  },
  "scopeAABCSFullOwnership": {
    "label": {
      "en": "Enterprise wholly SC/ST-owned",
      "ta": "முழுமையாக SC/ST உரிமையுள்ள நிறுவனம்",
      "hi": "उद्यम पूर्णतः SC/ST स्वामित्व वाला"
    },
    "q": {
      "en": "Will the enterprise be fully owned by SC/ST persons?",
      "ta": "நிறுவனம் முழுமையாக SC அல்லது ST நபர்களுக்குச் சொந்தமானதா?",
      "hi": "क्या उद्यम पूरी तरह SC या ST व्यक्तियों के स्वामित्व में होगा?"
    },
    "scoped": true
  },
  "scopeAABCSRoute": {
    "label": {
      "en": "New or expansion enterprise",
      "ta": "புதிய நிறுவனம் அல்லது விரிவாக்கம்",
      "hi": "नया उद्यम या विस्तार"
    },
    "q": {
      "en": "Are you starting a new enterprise or expanding an existing enterprise?",
      "ta": "புதிய தொழில் தொடங்குகிறீர்களா அல்லது தற்போதைய தொழிலை விரிவாக்குகிறீர்களா?",
      "hi": "क्या आप नया उद्यम शुरू कर रहे हैं या मौजूदा उद्यम का विस्तार कर रहे हैं?"
    },
    "scoped": true,
    "options": {
      "new": {
        "en": "New enterprise",
        "ta": "புதிய தொழில்",
        "hi": "नया उद्यम"
      },
      "expansion": {
        "en": "Expansion",
        "ta": "விரிவாக்கம்",
        "hi": "विस्तार"
      },
      "none": {
        "en": "Neither",
        "ta": "இரண்டும் இல்லை",
        "hi": "दोनों नहीं"
      }
    }
  },
  "scopeAABCSActivity": {
    "label": {
      "en": "Enterprise activity",
      "ta": "தொழில் வகை",
      "hi": "उद्यम गतिविधि"
    },
    "q": {
      "en": "Which activity will the enterprise perform?",
      "ta": "நிறுவனத்தின் தொழில் வகை என்ன?",
      "hi": "उद्यम किस प्रकार की गतिविधि करेगा?"
    },
    "scoped": true,
    "options": {
      "manufacturing": {
        "en": "Manufacturing",
        "ta": "உற்பத்தி",
        "hi": "विनिर्माण"
      },
      "service": {
        "en": "Service",
        "ta": "சேவை",
        "hi": "सेवा"
      },
      "trade": {
        "en": "Trading",
        "ta": "வணிகம்",
        "hi": "व्यापार"
      },
      "other": {
        "en": "Direct agriculture or other",
        "ta": "நேரடி விவசாயம் அல்லது பிற",
        "hi": "प्रत्यक्ष कृषि या अन्य"
      }
    }
  },
  "scopeAABCSTradeThreshold": {
    "label": {
      "en": "Trading project above UYEGP limit",
      "ta": "UYEGP வரம்புக்கு மேற்பட்ட வணிகத் திட்டம்",
      "hi": "UYEGP सीमा से अधिक व्यापार परियोजना"
    },
    "q": {
      "en": "Is your trading project above the current UYEGP project limit of ₹15 lakh?",
      "ta": "உங்கள் வணிகத் திட்ட மதிப்பு நடப்பு UYEGP வரம்பான பதினைந்து லட்சம் ரூபாயை விட அதிகமா?",
      "hi": "क्या आपकी व्यापार परियोजना वर्तमान UYEGP सीमा पंद्रह लाख रुपये से अधिक है?"
    },
    "scoped": true
  },
  "scopeKKTTrade": {
    "label": {
      "en": "Recognized KKT artisan trade",
      "ta": "KKT அங்கீகரித்த கைவினைத் தொழில்",
      "hi": "KKT मान्यता प्राप्त कारीगर कार्य"
    },
    "q": {
      "en": "Which of these traditional trades do you work in?",
      "ta": "இந்தக் கைவினைத் தொழில்களில் எதைச் செய்கிறீர்கள்?",
      "hi": "इन पारंपरिक कामों में आप कौन-सा काम करते हैं?"
    },
    "scoped": true,
    "options": {
      "carpentry": {
        "en": "Carpentry",
        "ta": "தச்சு வேலை",
        "hi": "बढ़ईगीरी"
      },
      "metal": {
        "en": "Metal and tool work",
        "ta": "உலோக மற்றும் கருவி வேலை",
        "hi": "धातु और औजार कार्य"
      },
      "masonry": {
        "en": "Masonry",
        "ta": "கொத்தனார் வேலை",
        "hi": "राजमिस्त्री कार्य"
      },
      "painting": {
        "en": "Painting",
        "ta": "வண்ணம் பூசுதல்",
        "hi": "रंगाई"
      },
      "glass": {
        "en": "Glasswork",
        "ta": "கண்ணாடி வேலை",
        "hi": "काँच का काम"
      },
      "stucco": {
        "en": "Stucco work",
        "ta": "சுதை வேலை",
        "hi": "स्टुको कार्य"
      },
      "boat": {
        "en": "Boat making",
        "ta": "படகு தயாரித்தல்",
        "hi": "नाव बनाना"
      },
      "lock": {
        "en": "Lock making",
        "ta": "பூட்டு தயாரித்தல்",
        "hi": "ताला बनाना"
      },
      "sculpture": {
        "en": "Sculpting or stone carving",
        "ta": "சிற்பம் அல்லது கல் செதுக்குதல்",
        "hi": "मूर्तिकला या पत्थर तराशी"
      },
      "pottery": {
        "en": "Pottery and terracotta",
        "ta": "மண்பாண்டம் மற்றும் சுடுமண் வேலை",
        "hi": "मिट्टी के बर्तन और टेराकोटा"
      },
      "basket": {
        "en": "Basket, mat, broom or rope making",
        "ta": "கூடை, பாய், துடைப்பம் அல்லது கயிறு தயாரித்தல்",
        "hi": "टोकरी, चटाई, झाड़ू या रस्सी बनाना"
      },
      "toy": {
        "en": "Doll or toy making",
        "ta": "பொம்மை தயாரித்தல்",
        "hi": "गुड़िया या खिलौने बनाना"
      },
      "garland": {
        "en": "Garland making",
        "ta": "மாலை கட்டுதல்",
        "hi": "माला बनाना"
      },
      "fishnet": {
        "en": "Fishnet making",
        "ta": "மீன்பிடி வலை தயாரித்தல்",
        "hi": "मछली पकड़ने का जाल बनाना"
      },
      "tailoring": {
        "en": "Tailoring",
        "ta": "தையல்",
        "hi": "सिलाई"
      },
      "jewel": {
        "en": "Jewellery making",
        "ta": "நகை தயாரித்தல்",
        "hi": "आभूषण बनाना"
      },
      "hair": {
        "en": "Hair designing and grooming",
        "ta": "முடி அலங்காரம்",
        "hi": "बाल सजाना और संवारना"
      },
      "laundry": {
        "en": "Washing, ironing and laundry",
        "ta": "துணி துவைத்தல் மற்றும் தேய்த்தல்",
        "hi": "धुलाई और इस्त्री"
      },
      "leather": {
        "en": "Leather crafts and footwear",
        "ta": "தோல் கைவினை மற்றும் காலணி",
        "hi": "चमड़ा शिल्प और जूते"
      },
      "instrument": {
        "en": "Traditional musical instruments",
        "ta": "பாரம்பரிய இசைக்கருவி தயாரித்தல்",
        "hi": "पारंपरिक वाद्ययंत्र बनाना"
      },
      "weaving": {
        "en": "Weaving and embroidery",
        "ta": "நெசவு மற்றும் எம்பிராய்டரி",
        "hi": "बुनाई और कढ़ाई"
      },
      "printing": {
        "en": "Traditional textile printing",
        "ta": "பாரம்பரிய துணி அச்சிடுதல்",
        "hi": "पारंपरिक वस्त्र छपाई"
      },
      "beads": {
        "en": "Beadwork",
        "ta": "மணி வேலை",
        "hi": "मनके का काम"
      },
      "bamboo": {
        "en": "Bamboo, cane, jute and palm-leaf work",
        "ta": "மூங்கில், பிரம்பு, சணல் மற்றும் ஓலை வேலை",
        "hi": "बाँस, बेंत, जूट और ताड़ पत्ते का काम"
      },
      "tribal": {
        "en": "Tribal natural harvests and crafts",
        "ta": "பழங்குடி இயற்கை விளைபொருட்கள் மற்றும் கைவினை",
        "hi": "जनजातीय प्राकृतिक उपज और शिल्प"
      },
      "none": {
        "en": "None of these",
        "ta": "இவற்றில் எதுவும் இல்லை",
        "hi": "इनमें से कोई नहीं"
      }
    }
  },
  "scopeKKTExperience5": {
    "label": {
      "en": "At least five years of trade experience",
      "ta": "குறைந்தது ஐந்து ஆண்டுகள் தொழில் அனுபவம்",
      "hi": "कम से कम पाँच वर्ष का अनुभव"
    },
    "q": {
      "en": "Do you have at least five years of experience in your trade?",
      "ta": "உங்கள் தொழிலில் குறைந்தது ஐந்து ஆண்டு அனுபவம் உள்ளதா?",
      "hi": "क्या आपको अपने काम में कम से कम पाँच साल का अनुभव है?"
    },
    "scoped": true
  },
  "scopeKKTFamily": {
    "label": {
      "en": "One recipient per family",
      "ta": "ஒரு குடும்பத்திற்கு ஒரு பயனாளர்",
      "hi": "एक परिवार में एक लाभार्थी"
    },
    "q": {
      "en": "Is this the only KKT application or beneficiary in your family?",
      "ta": "உங்கள் குடும்பத்தில் KKT உதவி கோரும் ஒரே நபர் நீங்கள்தானா?",
      "hi": "क्या आपके परिवार में KKT के आप ही एकमात्र आवेदक या लाभार्थी हैं?"
    },
    "scoped": true
  },
  "scopeKKTPriorSubsidy": {
    "label": {
      "en": "No disqualifying previous subsidy",
      "ta": "தகுதி நீக்கும் முந்தைய மானியம் இல்லை",
      "hi": "अपात्र करने वाली पूर्व सब्सिडी नहीं"
    },
    "q": {
      "en": "Have you received more than ₹1.5 lakh subsidy under NEEDS, AABCS, UYEGP or CM-ARISE?",
      "ta": "NEEDS, AABCS, UYEGP அல்லது CM-ARISE திட்டத்தில் ஒன்றரை லட்சம் ரூபாய்க்கு மேல் மானியம் பெற்றிருக்கிறீர்களா?",
      "hi": "क्या NEEDS, AABCS, UYEGP या CM-ARISE में डेढ़ लाख रुपये से अधिक सब्सिडी ली है?"
    },
    "scoped": true
  },
  "scopeKKTProjectCost": {
    "label": {
      "en": "Project cost at most ₹3 lakh",
      "ta": "திட்ட மதிப்பு ₹3 லட்சம் வரை",
      "hi": "परियोजना लागत ₹3 लाख तक"
    },
    "q": {
      "en": "Is your KKT project cost ₹3 lakh or less?",
      "ta": "KKT திட்ட மதிப்பு மூன்று லட்சம் ரூபாய் அல்லது குறைவா?",
      "hi": "क्या आपकी KKT परियोजना लागत तीन लाख रुपये या कम है?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-rural-girls-incentive": {
    "scopeMBCDNC": "yes",
    "scopeRuralGirlsGrade3to6": "yes",
    "scopeRuralGovtSchool": "yes",
    "scopeParentIncome100k": "yes"
  },
  "tn-bc-postmatric": {
    "bcCommunity": "yes",
    "parentIncomeAtMost250k": "yes",
    "scopeBCPostCourse": "yes",
    "scopeBCPostInstitution": "yes"
  },
  "tn-needs": {
    "scopeNEEDSFirstGeneration": "yes",
    "scopeNEEDSNewProject": "yes",
    "scopeNEEDSEducation": "yes",
    "scopeNEEDSResidence3": "yes",
    "scopeNEEDSProject10L5Cr": "yes"
  },
  "tn-aabcs": {
    "scopeSCST": "yes",
    "scopeAABCSFullOwnership": "yes"
  },
  "tn-kalaignar-kaivinai": {
    "scopeKKTExperience5": "yes",
    "scopeKKTFamily": "yes",
    "scopeKKTPriorSubsidy": "no",
    "scopeKKTProjectCost": "yes"
  }
});
Object.assign(VERIFIED_SCHEMES["tn-rural-girls-incentive"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu", "gender": "female", "occupation": ["student"]},profileChecks:SCOPED_RULE_SCHEMES["tn-rural-girls-incentive"],verify:["sourceRules"],verification:{"en": "Rural government/aided school enrolment, MBC/DNC and parent income proof; school confirms current intake, preference for girls of widows or destitute women.", "ta": "கிராமப்புற அரசு/உதவிப் பள்ளிச் சேர்க்கை, MBC/DNC மற்றும் பெற்றோர் வருமானச் சான்று; நடப்பு சேர்க்கை, விதவை/ஆதரவற்றவர் மகள்களுக்கு முன்னுரிமை பள்ளி உறுதி.", "hi": "ग्रामीण सरकारी/सहायता प्राप्त स्कूल नामांकन, MBC/DNC और अभिभावक आय प्रमाण; वर्तमान आवेदन और विधवा/निराश्रित की बेटियों की प्राथमिकता स्कूल से जाँचें।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-bc-postmatric"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu", "occupation": ["student"]},profileChecks:SCOPED_RULE_SCHEMES["tn-bc-postmatric"],verify:["sourceRules"],verification:{"en": "College/USSP must confirm the exact other-course/non-first-graduate classification versus free-education route, government quota, current intake and bank/UMIS records.", "ta": "மற்ற படிப்பு/முதல் பட்டதாரி அல்லாத பிரிவு அல்லது இலவசக் கல்வி வழி, அரசு ஒதுக்கீடு, நடப்பு சேர்க்கை, வங்கி/UMIS பதிவுகளை கல்லூரி/USSP உறுதி செய்ய வேண்டும்.", "hi": "कॉलेज/USSP अन्य पाठ्यक्रम या गैर-प्रथम-स्नातक मार्ग बनाम निःशुल्क शिक्षा, सरकारी कोटा, वर्तमान आवेदन और बैंक/UMIS रिकॉर्ड की पुष्टि करे।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-needs"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu", "minAge": 21, "maxAge": 55},profileChecks:SCOPED_RULE_SCHEMES["tn-needs"],verify:["sourceRules"],verification:{"en": "District DIC current guidance uses 21–45/general, 21–55/special, class 12 or recognized training, ₹10 lakh–₹5 crore; older state PDFs differ. DIC must confirm controlling order, disqualifications, project viability, training and contribution.", "ta": "மாவட்ட நடப்பு வழிகாட்டியில் பொது 21–45, சிறப்பு 21–55, 12 ஆம் வகுப்பு அல்லது அங்கீகரிக்கப்பட்ட பயிற்சி, ₹10 லட்சம்–₹5 கோடி; பழைய அரசு PDF வேறுபடுகிறது. நடப்பு ஆணை, விலக்குகள், திட்ட சாத்தியம், பயிற்சி, முதலீட்டை DIC உறுதி செய்யும்.", "hi": "वर्तमान जिला मार्गदर्शन सामान्य 21–45, विशेष 21–55, 12वीं या मान्यता प्राप्त प्रशिक्षण, ₹10 लाख–₹5 करोड़; पुराने सरकारी PDF अलग हैं। DIC लागू आदेश, अपात्रता, परियोजना व्यवहार्यता, प्रशिक्षण और योगदान जाँचे।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-aabcs"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-aabcs"],verify:["sourceRules"],verification:{"en": "DIC verifies SC/ST ownership, new/expansion age rules (district sources differ on expansion), eligible activity, trading threshold, current sector-specific cap and project costs; no sanction promised.", "ta": "SC/ST உரிமை, புதிய/விரிவாக்க வயது விதி (விரிவாக்கத்தில் மாவட்ட ஆதாரங்கள் வேறு), தொழில் வகை, வணிக வரம்பு, நடப்பு மானிய உச்சம் மற்றும் திட்டச் செலவு DIC உறுதி. ஒப்புதல் உத்தரவாதமில்லை.", "hi": "DIC SC/ST स्वामित्व, नया/विस्तार आयु नियम (विस्तार पर जिला स्रोत अलग), पात्र गतिविधि, व्यापार सीमा, वर्तमान सब्सिडी सीमा और लागत जाँचे। मंजूरी की गारंटी नहीं।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-kalaignar-kaivinai"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu", "minAge": 35},profileChecks:SCOPED_RULE_SCHEMES["tn-kalaignar-kaivinai"],verify:["sourceRules"],verification:{"en": "DIC verifies trade classification, self-certified experience, one recipient per family, earlier subsidy exclusions, current project and mandatory training; funding approval remains official.", "ta": "தொழில் வகை, சுயச்சான்றளித்த அனுபவம், குடும்பத்திற்கு ஒரே பயனாளர், முந்தைய மானிய விலக்கு, நடப்பு திட்டம் மற்றும் கட்டாயப் பயிற்சி DIC உறுதி. நிதி ஒப்புதல் அரசு சார்ந்தது.", "hi": "DIC कार्य वर्ग, स्व-प्रमाणित अनुभव, परिवार में एक लाभार्थी, पूर्व सब्सिडी अपात्रता, वर्तमान परियोजना और अनिवार्य प्रशिक्षण जाँचे। वित्तीय मंजूरी आधिकारिक है।"},verifiedOn:"2026-12-29"});

// Tamil Nadu marine fisheries and age-at-registration NAPS-2 stipend support.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeMarineActive": {
    "label": {
      "en": "Full-time active marine fishing",
      "ta": "முழுநேர கடல் மீன்பிடித் தொழில்",
      "hi": "पूर्णकालिक सक्रिय समुद्री मत्स्य कार्य"
    },
    "q": {
      "en": "Are you a full-time active marine fisher?",
      "ta": "நீங்கள் முழுநேர கடல் மீன்பிடித் தொழிலில் ஈடுபடுகிறீர்களா?",
      "hi": "क्या आप पूर्णकालिक सक्रिय समुद्री मछुआरे हैं?"
    },
    "scoped": true
  },
  "scopeMarineCoop": {
    "label": {
      "en": "Registered fisher body membership",
      "ta": "பதிவுசெய்த மீனவர் அமைப்பு உறுப்பினர்",
      "hi": "पंजीकृत मछुआरा संगठन सदस्यता"
    },
    "q": {
      "en": "Are you a member of a registered, functioning local fisher cooperative, federation or other fisher body?",
      "ta": "பதிவுசெய்து செயல்படும் உள்ளூர் மீனவர் கூட்டுறவு, கூட்டமைப்பு அல்லது மீனவர் அமைப்பில் உறுப்பினரா?",
      "hi": "क्या आप पंजीकृत सक्रिय स्थानीय मत्स्य सहकारी समिति, संघ या अन्य मछुआरा संस्था के सदस्य हैं?"
    },
    "scoped": true
  },
  "scopeMarineSavings": {
    "label": {
      "en": "Seasonal prescribed savings contribution",
      "ta": "உரிய பருவ சேமிப்புப் பங்களிப்பு",
      "hi": "मौसमी निर्धारित बचत अंशदान"
    },
    "q": {
      "en": "Can you meet the required seasonal savings contribution, or have you already met it for this cycle?",
      "ta": "இந்தப் பருவத்திற்கான உரிய சேமிப்புப் பங்களிப்பை செலுத்த முடியுமா அல்லது ஏற்கனவே செலுத்தியுள்ளீர்களா?",
      "hi": "क्या आप इस मौसम का निर्धारित बचत अंशदान पूरा कर सकते हैं या कर चुके हैं?"
    },
    "scoped": true
  },
  "scopeMarineFamilyActive": {
    "label": {
      "en": "Active full-time marine fishing family beneficiary",
      "ta": "குடும்பத்தின் முழுநேர கடல் மீனவர் பயனாளர்",
      "hi": "परिवार का पूर्णकालिक सक्रिय समुद्री मछुआरा लाभार्थी"
    },
    "q": {
      "en": "Is the intended beneficiary in your family a full-time active marine fisher?",
      "ta": "உங்கள் குடும்பத்தில் உதவி பெற வேண்டியவர் முழுநேர கடல் மீன்பிடித் தொழிலில் உள்ளாரா?",
      "hi": "क्या आपके परिवार में इच्छित लाभार्थी पूर्णकालिक सक्रिय समुद्री मछुआरा है?"
    },
    "scoped": true
  },
  "scopeMarineFamilyAge": {
    "label": {
      "en": "Marine fisher beneficiary aged 18–60",
      "ta": "கடல் மீனவர் பயனாளர் வயது 18 முதல் 60",
      "hi": "समुद्री मछुआरा लाभार्थी 18–60 वर्ष"
    },
    "q": {
      "en": "Is that marine fisher aged 18 to 60 years?",
      "ta": "அந்த கடல் மீனவர் வயது பதினெட்டு முதல் அறுபது ஆண்டுகளுக்குள் உள்ளதா?",
      "hi": "क्या उस समुद्री मछुआरे की उम्र 18 से 60 वर्ष के बीच है?"
    },
    "scoped": true
  },
  "scopeMarineFamilyCoop": {
    "label": {
      "en": "Beneficiary’s recognized fisher membership",
      "ta": "பயனாளியின் மீனவர் அமைப்பு உறுப்பினர்",
      "hi": "लाभार्थी की मान्यता प्राप्त मछुआरा सदस्यता"
    },
    "q": {
      "en": "Is that fisher a member of a registered, functioning fisher cooperative, federation or other fisher body?",
      "ta": "அந்த மீனவர் பதிவுசெய்து செயல்படும் கூட்டுறவு, கூட்டமைப்பு அல்லது மீனவர் அமைப்பில் உறுப்பினரா?",
      "hi": "क्या वह मछुआरा पंजीकृत सक्रिय मत्स्य सहकारी समिति, संघ या अन्य मछुआरा संस्था का सदस्य है?"
    },
    "scoped": true
  },
  "scopeMarineFamilyBPL": {
    "label": {
      "en": "Beneficiary’s BPL status",
      "ta": "பயனாளியின் வறுமைக்கோட்டுக்குக் கீழான நிலை",
      "hi": "लाभार्थी की BPL स्थिति"
    },
    "q": {
      "en": "Is that fishing family officially below the poverty line (BPL)?",
      "ta": "அந்த மீனவர் குடும்பம் அரசுப் பதிவில் வறுமைக்கோட்டுக்குக் கீழ் உள்ளதா?",
      "hi": "क्या वह मछुआरा परिवार आधिकारिक गरीबी रेखा से नीचे है?"
    },
    "scoped": true
  },
  "scopeNAPSNonGovtEmployer": {
    "label": {
      "en": "Employer outside government/public sector",
      "ta": "அரசு அல்லது பொதுத்துறை அல்லாத பயிற்சி நிறுவனம்",
      "hi": "सरकारी या सार्वजनिक क्षेत्र से बाहर नियोक्ता"
    },
    "q": {
      "en": "Is the apprenticeship with a non-government, non-public-sector establishment, rather than a government department, PSU or public-sector bank?",
      "ta": "பயிற்சி அரசு துறை, பொதுத்துறை நிறுவனம் அல்லது பொதுத்துறை வங்கி அல்லாத நிறுவனத்திலா?",
      "hi": "क्या अप्रेंटिसशिप सरकारी विभाग, PSU या सार्वजनिक बैंक के बजाय गैर-सरकारी, गैर-सार्वजनिक क्षेत्र की संस्था में है?"
    },
    "scoped": true
  },
  "scopeNAPSRegAge": {
    "label": {
      "en": "Age at NAPS registration",
      "ta": "NAPS பதிவின்போது வயது",
      "hi": "NAPS पंजीकरण के समय आयु"
    },
    "q": {
      "en": "What was, or will be, your age when registering for this apprenticeship?",
      "ta": "இந்தப் பயிற்சிக்கு பதிவு செய்யும் போது உங்கள் வயது என்ன?",
      "hi": "इस अप्रेंटिसशिप के पंजीकरण के समय आपकी उम्र कितनी है या होगी?"
    },
    "scoped": true,
    "options": {
      "under14": {
        "en": "Under 14",
        "ta": "14க்கு கீழ்",
        "hi": "14 से कम"
      },
      "14to17": {
        "en": "14–17",
        "ta": "14 முதல் 17",
        "hi": "14 से 17"
      },
      "18to35": {
        "en": "18–35",
        "ta": "18 முதல் 35",
        "hi": "18 से 35"
      },
      "over35": {
        "en": "Over 35",
        "ta": "35க்கு மேல்",
        "hi": "35 से अधिक"
      }
    }
  },
  "scopeNAPSHazardous": {
    "label": {
      "en": "Hazardous designated trade",
      "ta": "ஆபத்தான அறிவிக்கப்பட்ட தொழில்",
      "hi": "खतरनाक अधिसूचित व्यवसाय"
    },
    "q": {
      "en": "Is this a designated hazardous-industry trade?",
      "ta": "இது அறிவிக்கப்பட்ட ஆபத்தான தொழில்துறையைச் சேர்ந்த பயிற்சியா?",
      "hi": "क्या यह अधिसूचित खतरनाक उद्योग का निर्धारित व्यवसाय है?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-fisher-savings": {
    "scopeMarineActive": "yes",
    "scopeMarineCoop": "yes",
    "scopeBPL": "yes",
    "scopeMarineSavings": "yes"
  },
  "tn-fisherwomen-savings": {
    "scopeMarineActive": "yes",
    "scopeMarineCoop": "yes",
    "scopeBPL": "yes",
    "scopeMarineSavings": "yes"
  },
  "tn-fishing-ban-relief": {
    "scopeMarineFamilyActive": "yes",
    "scopeMarineFamilyAge": "yes",
    "scopeMarineFamilyCoop": "yes",
    "scopeMarineFamilyBPL": "yes"
  },
  "tn-fishing-lean-relief": {
    "scopeMarineFamilyActive": "yes",
    "scopeMarineFamilyAge": "yes",
    "scopeMarineFamilyCoop": "yes",
    "scopeMarineFamilyBPL": "yes"
  },
  "national-apprenticeship-naps2": {
    "scopeNAPSNonGovtEmployer": "yes"
  }
});
Object.assign(VERIFIED_SCHEMES["tn-fisher-savings"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu", "minAge": 18, "maxAge": 60},profileChecks:SCOPED_RULE_SCHEMES["tn-fisher-savings"],verify:["sourceRules"],verification:{"en": "Assistant Director verifies current enrolment, BPL and cooperative records, contribution schedule, current benefit and any vehicle/household employment exclusions.", "ta": "உதவி இயக்குநர் நடப்பு பதிவு, BPL/கூட்டுறவு, சேமிப்பு காலம், நடப்பு நிதி மற்றும் படகு/குடும்ப வேலை விலக்குகளை உறுதி செய்ய வேண்டும்.", "hi": "सहायक निदेशक वर्तमान नामांकन, BPL/सहकारी रिकॉर्ड, अंशदान, वर्तमान लाभ तथा नाव/पारिवारिक रोजगार अपात्रता जाँचे।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-fisherwomen-savings"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu", "gender": "female", "minAge": 18, "maxAge": 60},profileChecks:SCOPED_RULE_SCHEMES["tn-fisherwomen-savings"],verify:["sourceRules"],verification:{"en": "Assistant Director verifies marine fisherwoman enrolment, BPL, society records and the prescribed savings cycle; not the separate ban relief.", "ta": "உதவி இயக்குநர் கடல் மீனவப் பெண் பதிவு, BPL, கூட்டுறவு மற்றும் உரிய சேமிப்புச் சுழற்சி உறுதி; தனி மீன்பிடித் தடைக்கால உதவி அல்ல.", "hi": "सहायक निदेशक समुद्री मछुआरिन नामांकन, BPL, सहकारी रिकॉर्ड और निर्धारित बचत चक्र जाँचे; अलग प्रतिबंध सहायता नहीं।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-fishing-ban-relief"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-fishing-ban-relief"],verify:["sourceRules"],verification:{"en": "Assistant Director verifies eligible fishing family/ration card, coastal zone, announced ban dates and latest benefit; not a claim that the current intake is open.", "ta": "உதவி இயக்குநர் தகுதி மீனவர் குடும்ப அட்டை, கடற்கரைப் பகுதி, அறிவிக்கப்பட்ட தடைக்காலம், நடப்பு தொகை உறுதி; இப்போது விண்ணப்பம் திறந்துள்ளது என்ற கூற்று அல்ல.", "hi": "सहायक निदेशक पात्र मछुआरा परिवार/राशन कार्ड, समुद्री क्षेत्र, घोषित प्रतिबंध अवधि और वर्तमान राशि जाँचे; आवेदन अभी खुला होने का दावा नहीं।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-fishing-lean-relief"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-fishing-lean-relief"],verify:["sourceRules"],verification:{"en": "Assistant Director verifies qualifying marine fishing family, district lean season, BPL, membership and latest payment; lean relief is separate from ban and savings schemes.", "ta": "உதவி இயக்குநர் கடல் மீனவர் குடும்பத் தகுதி, மாவட்ட மீன்பிடி குறைவான பருவம், BPL, உறுப்பினர், நடப்பு தொகை உறுதி; தடைக்காலம்/சேமிப்பிலிருந்து தனி உதவி.", "hi": "सहायक निदेशक पात्र समुद्री मछुआरा परिवार, जिले का मंद मछली पकड़ने का मौसम, BPL, सदस्यता और वर्तमान भुगतान जाँचे; प्रतिबंध और बचत से अलग मदद।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["national-apprenticeship-naps2"],{browseOnly:false,scopedScreening:true,criteria:{},profileChecks:SCOPED_RULE_SCHEMES["national-apprenticeship-naps2"],verify:["sourceRules"],verification:{"en": "Checks NAPS-2 Central government partial stipend support only, not whether a person can undertake any apprenticeship. The portal/employer must verify trade qualification, contract, current participation and DBT; government/PSU/public-sector bank employers do not receive this support.", "ta": "NAPS-2 மத்திய அரசின் பகுதி பயிற்சி ஊக்கத்தொகைக்கு மட்டும் சரிபார்ப்பு; அனைத்து பயிற்சிக்கும் தகுதி அல்ல. தொழில் தகுதி, ஒப்பந்தம், நடப்பு பங்கேற்பு, DBT அரசு தளம்/நிறுவனம் உறுதி. அரசு, பொதுத்துறை அல்லது பொதுத்துறை வங்கிக்கு இந்த ஆதரவு இல்லை.", "hi": "केवल NAPS-2 केंद्र सरकार के आंशिक स्टाइपेंड समर्थन की जाँच है, किसी भी अप्रेंटिसशिप की सामान्य पात्रता नहीं। पोर्टल/नियोक्ता योग्यता, अनुबंध, भागीदारी और DBT जाँचे; सरकारी/PSU/सार्वजनिक बैंक हेतु यह सहायता नहीं।"},verifiedOn:"2026-12-29"});
VERIFIED_SCHEMES["national-apprenticeship-naps2"].description={"en": "Workplace apprenticeship. This check concerns NAPS-2 government partial stipend support only: age 14–35 at registration (18 minimum for hazardous designated trades), eligible non-government establishment and verified contract. 25% of eligible stipend up to ₹1,500/month is part of stipend, not an extra guarantee. Other apprenticeships may have different rules.", "ta": "பணியிட பயிற்சி. இந்த சரிபார்ப்பு NAPS-2 மத்திய அரசின் பகுதி ஊக்கத்தொகைக்கு மட்டும்: பதிவின்போது 14–35 வயது (ஆபத்தான தொழிலுக்கு குறைந்தது 18), தகுதியான அரசு அல்லாத நிறுவனம் மற்றும் உறுதி செய்யப்பட்ட ஒப்பந்தம். தகுதி ஊக்கத்தொகையில் 25%, மாதம் ₹1,500 வரை; கூடுதல் உறுதி அல்ல. பிற பயிற்சி விதிகள் வேறுபடலாம்.", "hi": "कार्यस्थल अप्रेंटिसशिप। यह जाँच केवल NAPS-2 सरकारी आंशिक स्टाइपेंड हेतु: पंजीकरण पर आयु 14–35 (खतरनाक व्यवसाय में न्यूनतम 18), पात्र गैर-सरकारी संस्था और सत्यापित अनुबंध। पात्र स्टाइपेंड का 25%, ₹1,500/माह तक, अतिरिक्त गारंटी नहीं। अन्य अप्रेंटिसशिप नियम अलग हो सकते हैं।"};

// Source-backed maternity service and BC sewing machine pre-screening.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeBCSewKnowledge": {
    "label": {
      "en": "Tailoring knowledge",
      "ta": "தையல் அறிவு",
      "hi": "सिलाई का ज्ञान"
    },
    "q": {
      "en": "Do you know how to do tailoring?",
      "ta": "உங்களுக்கு தையல் வேலை தெரியுமா?",
      "hi": "क्या आपको सिलाई करना आता है?"
    },
    "scoped": true
  },
  "scopeBCSewIncome": {
    "label": {
      "en": "Published income ceiling ₹1 lakh",
      "ta": "வெளியிடப்பட்ட வருமான வரம்பு ₹1 லட்சம்",
      "hi": "प्रकाशित आय सीमा ₹1 लाख"
    },
    "q": {
      "en": "Do you meet the district office’s prescribed annual income limit of ₹1 lakh for this scheme?",
      "ta": "இந்தத் திட்டத்திற்கான மாவட்ட அலுவலகத்தின் ஆண்டு வருமான வரம்பு ஒரு லட்சம் ரூபாய்க்குள் வருகிறீர்களா?",
      "hi": "क्या आप इस योजना की जिला कार्यालय द्वारा निर्धारित सालाना आय सीमा एक लाख रुपये पूरी करते हैं?"
    },
    "scoped": true
  },
  "scopeBCSewRepeat": {
    "label": {
      "en": "First machine or seven-year repeat interval",
      "ta": "முதல் இயந்திரம் அல்லது ஏழு ஆண்டு இடைவெளி",
      "hi": "पहली मशीन या सात वर्ष का अंतर"
    },
    "q": {
      "en": "Is this your first BC Welfare sewing-machine request, or did you receive the previous machine at least seven years ago?",
      "ta": "இது BC நலத்துறையின் முதல் தையல் இயந்திரக் கோரிக்கையா அல்லது முன்பு பெற்ற இயந்திரம் ஏழு ஆண்டுகளுக்கு முன்பானதா?",
      "hi": "क्या यह पहली BC कल्याण सिलाई मशीन है, या पिछली मशीन कम से कम सात साल पहले मिली थी?"
    },
    "scoped": true
  },
  "scopeMaternityBeneficiary": {
    "label": {
      "en": "Pregnant or recently delivered mother",
      "ta": "கர்ப்பிணி அல்லது சமீபத்தில் குழந்தை பெற்ற தாய்",
      "hi": "गर्भवती या हाल में प्रसव हुई माँ"
    },
    "q": {
      "en": "Is the intended beneficiary a pregnant woman or a mother who recently gave birth?",
      "ta": "உதவி பெற வேண்டியவர் கர்ப்பிணியா அல்லது சமீபத்தில் குழந்தை பெற்ற தாயா?",
      "hi": "क्या इच्छित लाभार्थी गर्भवती महिला या हाल में प्रसव हुई माँ है?"
    },
    "scoped": true
  },
  "scopePMMVYState": {
    "label": {
      "en": "Participating state or UT",
      "ta": "திட்டம் செயல்படும் மாநிலம்",
      "hi": "भाग लेने वाला राज्य"
    },
    "q": {
      "en": "Is the PMMVY claim outside Telangana, in a participating state or union territory?",
      "ta": "PMMVY மனு தெலங்கானா அல்லாத திட்டம் செயல்படும் மாநிலம் அல்லது யூனியன் பிரதேசத்திலா?",
      "hi": "क्या PMMVY दावा तेलंगाना के बाहर भाग लेने वाले राज्य या केंद्र शासित प्रदेश में है?"
    },
    "scoped": true
  },
  "scopePMMVYExcluded": {
    "label": {
      "en": "Regular government/PSU employment or similar statutory payment",
      "ta": "அரசு/பொதுத்துறை நிரந்தர வேலை அல்லது ஒத்த சட்டப்பூர்வ உதவி",
      "hi": "सरकारी/PSU नियमित रोजगार या समान वैधानिक लाभ"
    },
    "q": {
      "en": "Is the mother regularly employed by the government or a PSU, or receiving a similar statutory maternity benefit?",
      "ta": "தாய் அரசு அல்லது பொதுத்துறையில் நிரந்தர வேலையிலா அல்லது ஒத்த சட்டப்பூர்வ மகப்பேறு உதவி பெறுகிறாரா?",
      "hi": "क्या माँ सरकारी/PSU नियमित नौकरी में है या समान वैधानिक मातृत्व लाभ ले रही है?"
    },
    "scoped": true
  },
  "scopePMMVYWindow": {
    "label": {
      "en": "Pregnancy or within 270 days after childbirth",
      "ta": "கர்ப்பகாலம் அல்லது குழந்தை பிறந்து 270 நாட்களுக்குள்",
      "hi": "गर्भावस्था या प्रसव के 270 दिन के भीतर"
    },
    "q": {
      "en": "Is this during pregnancy or within 270 days of childbirth?",
      "ta": "இது கர்ப்பகாலமா அல்லது குழந்தை பிறந்து இருநூற்று எழுபது நாட்களுக்குள் உள்ளதா?",
      "hi": "क्या यह गर्भावस्था में या प्रसव के 270 दिनों के भीतर है?"
    },
    "scoped": true
  },
  "scopePMMVYAge": {
    "label": {
      "en": "Mother’s age at childbirth",
      "ta": "குழந்தை பிறக்கும்போதான தாயின் வயது",
      "hi": "प्रसव के समय माँ की आयु"
    },
    "q": {
      "en": "What was, or will be, the mother’s age when this child is born?",
      "ta": "இந்தக் குழந்தை பிறக்கும்போது தாயின் வயது என்ன?",
      "hi": "इस बच्चे के जन्म के समय माँ की उम्र क्या है या होगी?"
    },
    "scoped": true,
    "options": {
      "under": {
        "en": "Under 18 years 7 months",
        "ta": "18 ஆண்டு 7 மாதத்திற்கு கீழ்",
        "hi": "18 वर्ष 7 माह से कम"
      },
      "ok": {
        "en": "18 years 7 months to under 55",
        "ta": "18 ஆண்டு 7 மாதம் முதல் 55க்கு கீழ்",
        "hi": "18 वर्ष 7 माह से 55 से कम"
      },
      "at55": {
        "en": "Exactly 55 years",
        "ta": "சரியாக 55 வயது",
        "hi": "ठीक 55 वर्ष"
      },
      "over": {
        "en": "Over 55",
        "ta": "55க்கு மேல்",
        "hi": "55 से अधिक"
      }
    }
  },
  "scopePMMVYCategory": {
    "label": {
      "en": "At least one official disadvantaged category",
      "ta": "குறைந்தது ஒரு அரசு தகுதிப் பிரிவு",
      "hi": "कम से कम एक आधिकारिक पात्र वर्ग"
    },
    "q": {
      "en": "Which official eligibility category applies to the mother? Choose any one that applies.",
      "ta": "தாய்க்கு எந்த அரசுத் தகுதிப் பிரிவு பொருந்தும்? பொருந்தும் ஒன்றைத் தேர்வு செய்யுங்கள்.",
      "hi": "माँ पर कौन-सा आधिकारिक पात्र वर्ग लागू है? कोई एक लागू वर्ग चुनें।"
    },
    "scoped": true,
    "options": {
      "income": {
        "en": "Net family income below ₹8 lakh yearly",
        "ta": "குடும்ப நிகர ஆண்டு வருமானம் ₹8 லட்சத்திற்கு கீழ்",
        "hi": "शुद्ध पारिवारिक वार्षिक आय ₹8 लाख से कम"
      },
      "scst": {
        "en": "SC or ST",
        "ta": "SC அல்லது ST",
        "hi": "SC या ST"
      },
      "disability": {
        "en": "Disability 40% or more",
        "ta": "40% அல்லது மேல் மாற்றுத்திறன்",
        "hi": "40% या अधिक दिव्यांगता"
      },
      "bpl": {
        "en": "BPL ration card",
        "ta": "BPL குடும்ப அட்டை",
        "hi": "BPL राशन कार्ड"
      },
      "nfsa": {
        "en": "NFSA ration card",
        "ta": "NFSA குடும்ப அட்டை",
        "hi": "NFSA राशन कार्ड"
      },
      "pmjay": {
        "en": "PM-JAY beneficiary",
        "ta": "PM-JAY பயனாளர்",
        "hi": "PM-JAY लाभार्थी"
      },
      "eshram": {
        "en": "e-Shram card",
        "ta": "e-Shram அட்டை",
        "hi": "e-Shram कार्ड"
      },
      "pmkisan": {
        "en": "Woman farmer receiving PM-KISAN",
        "ta": "PM-KISAN பெறும் பெண் விவசாயி",
        "hi": "PM-KISAN लाभ पाने वाली महिला किसान"
      },
      "mgnrega": {
        "en": "MGNREGA job card",
        "ta": "MGNREGA வேலை அட்டை",
        "hi": "MGNREGA जॉब कार्ड"
      },
      "worker": {
        "en": "Pregnant/lactating AWW, AWH or ASHA",
        "ta": "கர்ப்பிணி/பாலூட்டும் AWW, AWH அல்லது ASHA",
        "hi": "गर्भवती/स्तनपान कराने वाली AWW, AWH या ASHA"
      },
      "other": {
        "en": "Other government-prescribed category",
        "ta": "அரசு குறிப்பிடும் வேறு பிரிவு",
        "hi": "सरकार का अन्य निर्धारित वर्ग"
      },
      "none": {
        "en": "None of these",
        "ta": "இவற்றில் எதுவும் இல்லை",
        "hi": "इनमें से कोई नहीं"
      }
    }
  },
  "scopePMMVYRoute": {
    "label": {
      "en": "First child or second already-born girl",
      "ta": "முதல் குழந்தை அல்லது பிறந்த இரண்டாம் பெண் குழந்தை",
      "hi": "पहला बच्चा या जन्मी दूसरी बेटी"
    },
    "q": {
      "en": "Which situation applies? For a pregnancy, do not predict or disclose the baby’s sex.",
      "ta": "எந்த நிலை பொருந்தும்? கர்ப்பகாலத்தில் குழந்தையின் பாலினத்தை ஊகிக்கவோ சொல்லவோ வேண்டாம்.",
      "hi": "कौन-सी स्थिति लागू है? गर्भावस्था में शिशु के लिंग का अनुमान या खुलासा न करें।"
    },
    "scoped": true,
    "options": {
      "first": {
        "en": "First living child / first eligible pregnancy",
        "ta": "முதல் உயிருடன் உள்ள குழந்தை அல்லது முதல் தகுதியான கர்ப்பம்",
        "hi": "पहला जीवित बच्चा / पहली पात्र गर्भावस्था"
      },
      "secondPregnancy": {
        "en": "Second pregnancy, baby not born",
        "ta": "இரண்டாம் கர்ப்பம், குழந்தை இன்னும் பிறக்கவில்லை",
        "hi": "दूसरी गर्भावस्था, शिशु अभी जन्मा नहीं"
      },
      "secondGirl": {
        "en": "Second child already born, girl",
        "ta": "இரண்டாம் குழந்தை பிறந்துவிட்டது, பெண்",
        "hi": "दूसरी संतान जन्मी है, बेटी"
      },
      "other": {
        "en": "Other birth order or second child already born, boy",
        "ta": "பிற பிறப்பு வரிசை அல்லது பிறந்த இரண்டாம் ஆண் குழந்தை",
        "hi": "अन्य जन्म क्रम या जन्मा दूसरा बेटा"
      }
    }
  },
  "scopePMMVYSecondRegistered": {
    "label": {
      "en": "Second pregnancy registered before delivery",
      "ta": "இரண்டாம் கர்ப்பம் பிரசவத்திற்கு முன் பதிவு",
      "hi": "दूसरी गर्भावस्था प्रसव से पहले पंजीकृत"
    },
    "q": {
      "en": "Was the second pregnancy registered for PMMVY before the child was born?",
      "ta": "இரண்டாம் கர்ப்பம் குழந்தை பிறக்கும் முன்பே PMMVY-க்கு பதிவு செய்யப்பட்டதா?",
      "hi": "क्या दूसरी गर्भावस्था बच्चे के जन्म से पहले PMMVY में दर्ज थी?"
    },
    "scoped": true
  },
  "scopeJSYFacility": {
    "label": {
      "en": "Delivery facility or past home delivery",
      "ta": "பிரசவ மருத்துவமனை அல்லது ஏற்கனவே வீட்டுப் பிரசவம்",
      "hi": "प्रसव केंद्र या पहले हुआ घर पर प्रसव"
    },
    "q": {
      "en": "Which delivery situation applies? This is only a cash-benefit check, not advice about where to give birth.",
      "ta": "எந்த பிரசவ நிலை பொருந்தும்? இது நிதி உதவி சரிபார்ப்பு மட்டுமே; பிரசவ இடம் பற்றிய மருத்துவ ஆலோசனை அல்ல.",
      "hi": "प्रसव की कौन-सी स्थिति लागू है? यह केवल नगद लाभ जाँच है, प्रसव स्थान की चिकित्सकीय सलाह नहीं।"
    },
    "scoped": true,
    "options": {
      "govt": {
        "en": "Government health facility",
        "ta": "அரசு மருத்துவமனை",
        "hi": "सरकारी स्वास्थ्य केंद्र"
      },
      "accredited": {
        "en": "Accredited private facility",
        "ta": "அங்கீகரிக்கப்பட்ட தனியார் மருத்துவமனை",
        "hi": "मान्यता प्राप्त निजी स्वास्थ्य केंद्र"
      },
      "homePast": {
        "en": "Delivery already occurred at home",
        "ta": "வீட்டில் ஏற்கனவே பிரசவம் நடந்துள்ளது",
        "hi": "घर पर प्रसव पहले हो चुका है"
      },
      "other": {
        "en": "Other / unaccredited facility",
        "ta": "பிற அல்லது அங்கீகாரமற்ற மருத்துவமனை",
        "hi": "अन्य / गैर-मान्यता प्राप्त केंद्र"
      }
    }
  },
  "scopeJSYPrivateCategory": {
    "label": {
      "en": "BPL or SC/ST category",
      "ta": "BPL அல்லது SC/ST பிரிவு",
      "hi": "BPL या SC/ST वर्ग"
    },
    "q": {
      "en": "Does the mother have BPL or SC/ST eligibility proof for the accredited private-facility route?",
      "ta": "அங்கீகரிக்கப்பட்ட தனியார் மருத்துவமனை வழிக்கு தாயிடம் BPL அல்லது SC/ST தகுதிச் சான்று உள்ளதா?",
      "hi": "क्या माँ के पास मान्यता प्राप्त निजी केंद्र हेतु BPL या SC/ST पात्रता प्रमाण है?"
    },
    "scoped": true
  },
  "scopeJSYHomeBPL": {
    "label": {
      "en": "Home-delivery BPL category",
      "ta": "வீட்டுப் பிரசவ BPL பிரிவு",
      "hi": "घर पर प्रसव BPL वर्ग"
    },
    "q": {
      "en": "Is the mother in the officially recognized BPL category for the past home-delivery claim?",
      "ta": "ஏற்கனவே வீட்டில் நடந்த பிரசவ கோரிக்கைக்கான அரசு BPL பிரிவில் தாய் உள்ளாரா?",
      "hi": "क्या पिछली घर पर प्रसव दावा हेतु माँ आधिकारिक BPL वर्ग में है?"
    },
    "scoped": true
  },
  "scopeJSSKPublicTN": {
    "label": {
      "en": "Tamil Nadu public health-facility service",
      "ta": "தமிழ்நாடு அரசு மருத்துவ சேவை",
      "hi": "तमिलनाडु सार्वजनिक स्वास्थ्य केंद्र सेवा"
    },
    "q": {
      "en": "Are you seeking care through a public health facility in Tamil Nadu?",
      "ta": "தமிழ்நாடு அரசு மருத்துவமனை வழியாக சிகிச்சை பெற விரும்புகிறீர்களா?",
      "hi": "क्या आप तमिलनाडु के सार्वजनिक स्वास्थ्य केंद्र से सेवा चाहते हैं?"
    },
    "scoped": true
  },
  "scopeJSSKRoute": {
    "label": {
      "en": "Covered maternity or sick infant service",
      "ta": "தகுதியான மகப்பேறு அல்லது நோயுற்ற சிசு சேவை",
      "hi": "पात्र मातृत्व या बीमार शिशु सेवा"
    },
    "q": {
      "en": "Which public-health service is needed? Do not delay urgent care to complete this check.",
      "ta": "எந்த அரசு மருத்துவ சேவை தேவை? அவசர சிகிச்சையை இந்தச் சரிபார்ப்புக்காக தாமதிக்க வேண்டாம்.",
      "hi": "कौन-सी सार्वजनिक स्वास्थ्य सेवा चाहिए? इस जाँच के लिए तत्काल उपचार में देर न करें।"
    },
    "scoped": true,
    "options": {
      "maternal": {
        "en": "Pregnancy, childbirth or postnatal complication care",
        "ta": "கர்ப்பம், பிரசவம் அல்லது பிரசவத்திற்குப் பின் சிக்கல் சிகிச்சை",
        "hi": "गर्भावस्था, प्रसव या प्रसवोत्तर जटिलता देखभाल"
      },
      "infant": {
        "en": "Sick infant aged up to one year",
        "ta": "ஒரு வயது வரை நோயுற்ற சிசு",
        "hi": "एक वर्ष तक का बीमार शिशु"
      },
      "other": {
        "en": "Other service",
        "ta": "பிற சேவை",
        "hi": "अन्य सेवा"
      }
    }
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-bc-sewing-machine": {
    "bcCommunity": "yes",
    "scopeBCSewKnowledge": "yes",
    "scopeBCSewIncome": "yes",
    "scopeBCSewRepeat": "yes"
  },
  "pm-matru-vandana": {
    "scopeMaternityBeneficiary": "yes",
    "scopePMMVYState": "yes",
    "scopePMMVYExcluded": "no",
    "scopePMMVYWindow": "yes"
  },
  "tn-janani-suraksha": {
    "scopeMaternityBeneficiary": "yes"
  },
  "tn-jssk": {
    "scopeJSSKPublicTN": "yes"
  }
});
Object.assign(VERIFIED_SCHEMES["tn-bc-sewing-machine"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu", "minAge": 20, "maxAge": 45},profileChecks:SCOPED_RULE_SCHEMES["tn-bc-sewing-machine"],verify:["sourceRules"],verification:{"en": "BC welfare district officer confirms family versus parental income definition (official pages differ), prior-other-welfare exclusions, current selection and documents; widows get preference, not a mandatory gender restriction.", "ta": "மாவட்ட BC நல அலுவலர் குடும்பம்/பெற்றோர் வருமான வரையறை (அரசுத் தளங்களில் வேறுபாடு), பிற நல மானிய விலக்கு, நடப்பு தேர்வு/ஆவணம் உறுதி; விதவைக்கு முன்னுரிமை, கட்டாய பாலினத் தடை இல்லை.", "hi": "जिला BC कल्याण अधिकारी परिवार/अभिभावक आय परिभाषा (सरकारी पन्ने अलग), अन्य कल्याण लाभ अपात्रता, वर्तमान चयन/दस्तावेज जाँचे; विधवाओं को प्राथमिकता, अनिवार्य लिंग रोक नहीं।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["pm-matru-vandana"],{browseOnly:false,scopedScreening:true,criteria:{},profileChecks:SCOPED_RULE_SCHEMES["pm-matru-vandana"],verify:["sourceRules"],verification:{"en": "Anganwadi/ASHA verifies pregnancy registration, ANC (FAQ and annual report differ), birth order, 270-day timeline, official age boundary, child birth and vaccination milestones, co-branding and one eligibility proof. For second pregnancy register now; never seek prenatal sex information.", "ta": "அங்கன்வாடி/ASHA கர்ப்பப் பதிவு, ANC (FAQ/ஆண்டு அறிக்கை வேறுபாடு), பிறப்பு வரிசை, 270 நாள், வயது எல்லை, பிறப்புச் சான்று/தடுப்பூசி, இணைத் திட்டம், தகுதிச் சான்று உறுதி. இரண்டாம் கர்ப்பம் இப்போதே பதிவு; பிறப்புக்கு முன் பாலினத் தகவல் தேட வேண்டாம்.", "hi": "आंगनवाड़ी/ASHA गर्भ पंजीकरण, ANC (FAQ और वार्षिक रिपोर्ट अलग), जन्म क्रम, 270 दिन, आयु सीमा, जन्म/टीकाकरण, सह-ब्रांडिंग और पात्रता प्रमाण जाँचे। दूसरी गर्भावस्था अभी पंजीकृत करें; जन्म से पहले लिंग जानकारी न लें।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-janani-suraksha"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-janani-suraksha"],verify:["sourceRules"],verification:{"en": "Tamil Nadu NHM has no age/parity restriction; government-facility and national BPL/SC/ST rules differ in wording. PHC/health worker confirms the relevant category, facility accreditation, past home-delivery rules, registration and payment. This is only a cash-benefit check; never delay care.", "ta": "தமிழ்நாடு NHM வயது/குழந்தை எண்ணிக்கை தடை இல்லை; அரசு மருத்துவமனை மற்றும் தேசிய BPL/SC/ST விதி சொற்களில் வேறுபாடு. PHC/சுகாதாரப் பணியாளர் பிரிவு, அங்கீகாரம், ஏற்கனவே நடந்த வீட்டுப் பிரசவ விதி, பதிவு/தொகை உறுதி. நிதி உதவி மட்டுமே; சிகிச்சையை தாமதிக்க வேண்டாம்.", "hi": "TN NHM में आयु/संतान संख्या रोक नहीं; सरकारी केंद्र और राष्ट्रीय BPL/SC/ST नियमों की भाषा अलग। PHC/स्वास्थ्यकर्मी वर्ग, मान्यता, पहले हुए घर प्रसव नियम, पंजीकरण/भुगतान जाँचे। केवल नगद लाभ जाँच; उपचार में देर न करें।"},verifiedOn:"2026-12-29",scopedServiceArea:true});
Object.assign(VERIFIED_SCHEMES["tn-jssk"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-jssk"],verify:["sourceRules"],verification:{"en": "Public facility confirms covered pregnancy, delivery, postnatal complications or sick infant up to one year and transport. No income, BPL or sex rule imposed. Not a cash grant. Do not delay urgent care for enrolment or documents.", "ta": "அரசு மருத்துவமனை கர்ப்பம், பிரசவம், பிரசவத்திற்குப் பின் சிக்கல் அல்லது ஒரு வயது சிசு சிகிச்சை/போக்குவரத்தை உறுதி. வருமானம், BPL, பாலின நிபந்தனை இல்லை. பண மானியம் அல்ல. அவசர சிகிச்சை ஆவணத்திற்காக தாமதிக்க வேண்டாம்.", "hi": "सार्वजनिक केंद्र गर्भावस्था, प्रसव, प्रसवोत्तर जटिलता या एक वर्ष तक बीमार शिशु देखभाल/परिवहन जाँचे। आय, BPL या लिंग नियम नहीं। नकद अनुदान नहीं। दस्तावेज के लिए तत्काल उपचार में देर न करें।"},verifiedOn:"2026-12-29",scopedServiceArea:true});

SCOPED_RULE_FIELDS.scopeJSYServiceTN={"label": {"en": "Delivery in Tamil Nadu", "ta": "தமிழ்நாட்டில் பிரசவம்", "hi": "तमिलनाडु में प्रसव"}, "q": {"en": "Did the delivery take place in Tamil Nadu, or is the planned facility there?", "ta": "பிரசவம் தமிழ்நாட்டில் நடந்ததா அல்லது திட்டமிட்ட மருத்துவமனை தமிழ்நாட்டிலா?", "hi": "क्या प्रसव तमिलनाडु में हुआ या नियोजित केंद्र वहीं है?"}, "scoped": true};
SCOPED_RULE_SCHEMES["tn-janani-suraksha"].scopeJSYServiceTN="yes";

// Verified agricultural and disability student pre-screening.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeStudentDisabilityCourse": {
    "label": {
      "en": "Disability scholarship study level",
      "ta": "மாற்றுத்திறன் கல்வி உதவித்தொகை படிப்பு நிலை",
      "hi": "दिव्यांग छात्रवृत्ति अध्ययन स्तर"
    },
    "q": {
      "en": "Which class or course is the student currently studying?",
      "ta": "மாணவர் தற்போது எந்த வகுப்பு அல்லது படிப்பில் உள்ளார்?",
      "hi": "विद्यार्थी अभी किस कक्षा या पाठ्यक्रम में पढ़ रहा है?"
    },
    "scoped": true,
    "options": {
      "class1to9": {
        "en": "Classes 1–9",
        "ta": "1 முதல் 9 ஆம் வகுப்பு",
        "hi": "कक्षा 1 से 9"
      },
      "above9": {
        "en": "Classes 10–12, ITI, diploma, UG or PG",
        "ta": "10–12 வகுப்பு, ITI, டிப்ளமோ, இளங்கலை அல்லது முதுகலை",
        "hi": "कक्षा 10–12, ITI, डिप्लोमा, स्नातक या परास्नातक"
      },
      "other": {
        "en": "Not studying in these courses",
        "ta": "இந்த படிப்புகளில் இல்லை",
        "hi": "इन पाठ्यक्रमों में नहीं"
      }
    }
  },
  "scopeStudentDisabilityPass": {
    "label": {
      "en": "Previous annual examination passed",
      "ta": "முந்தைய ஆண்டு தேர்வில் தேர்ச்சி",
      "hi": "पिछली वार्षिक परीक्षा उत्तीर्ण"
    },
    "q": {
      "en": "Did the student pass the previous annual examination?",
      "ta": "மாணவர் முந்தைய ஆண்டு தேர்வில் தேர்ச்சி பெற்றாரா?",
      "hi": "क्या विद्यार्थी पिछली वार्षिक परीक्षा में उत्तीर्ण हुआ?"
    },
    "scoped": true
  },
  "scopeManninIncome": {
    "label": {
      "en": "Annual family income up to ₹3 lakh",
      "ta": "குடும்ப ஆண்டு வருமானம் ₹3 லட்சம் வரை",
      "hi": "वार्षिक पारिवारिक आय ₹3 लाख तक"
    },
    "q": {
      "en": "Is your annual family income three lakh rupees or less?",
      "ta": "உங்கள் குடும்ப ஆண்டு வருமானம் மூன்று லட்சம் ரூபாய் அல்லது குறைவா?",
      "hi": "क्या आपकी वार्षिक पारिवारिक आय तीन लाख रुपये या कम है?"
    },
    "scoped": true
  },
  "scopeManninApplicant": {
    "label": {
      "en": "Woman or documented family exception",
      "ta": "பெண் அல்லது சான்றுடன் குடும்ப விதிவிலக்கு",
      "hi": "महिला या दस्तावेजित पारिवारिक अपवाद"
    },
    "q": {
      "en": "Which applicant situation applies?",
      "ta": "விண்ணப்பதாரருக்கு எந்த நிலை பொருந்தும்?",
      "hi": "आवेदक की कौन सी स्थिति लागू है?"
    },
    "scoped": true,
    "options": {
      "woman": {
        "en": "Woman agricultural labourer",
        "ta": "பெண் விவசாயத் தொழிலாளர்",
        "hi": "महिला कृषि मजदूर"
      },
      "exception": {
        "en": "Husband or male heir in family without women; office must verify",
        "ta": "பெண்கள் இல்லாத குடும்பத்தின் கணவர் அல்லது ஆண் வாரிசு; அலுவலக உறுதி தேவை",
        "hi": "महिला रहित परिवार में पति या पुरुष वारिस; कार्यालय पुष्टि जरूरी"
      },
      "other": {
        "en": "Other situation",
        "ta": "வேறு நிலை",
        "hi": "अन्य स्थिति"
      }
    }
  },
  "scopeManninSeller": {
    "label": {
      "en": "Proposed seller meets land transfer rule",
      "ta": "விற்பவர் நிலப் பரிமாற்ற விதியை பூர்த்தி செய்கிறார்",
      "hi": "प्रस्तावित विक्रेता भूमि हस्तांतरण नियम पूरा करता है"
    },
    "q": {
      "en": "Is the proposed seller outside SC/ST and has this land had no SC/ST registration in the last five years?",
      "ta": "நிலம் விற்பவர் SC/ST அல்லாதவரா; கடந்த ஐந்து ஆண்டுகளில் இந்த நிலம் SC/ST பெயரில் பதிவு ஆகவில்லையா?",
      "hi": "क्या प्रस्तावित विक्रेता SC/ST से बाहर है और पिछले पाँच वर्षों में इस भूमि का SC/ST नाम पर पंजीकरण नहीं हुआ?"
    },
    "scoped": true
  },
  "scopeManninLand": {
    "label": {
      "en": "Wet or dry land within project limit",
      "ta": "திட்ட வரம்புக்குள் நன்செய் அல்லது புன்செய் நிலம்",
      "hi": "परियोजना सीमा में सिंचित या शुष्क भूमि"
    },
    "q": {
      "en": "Is the proposed purchase at most 2.5 acres of wet land or 5 acres of dry land?",
      "ta": "வாங்கும் நிலம் அதிகபட்சம் இரண்டரை ஏக்கர் நன்செய் அல்லது ஐந்து ஏக்கர் புன்செய் நிலமா?",
      "hi": "क्या प्रस्तावित खरीद अधिकतम ढाई एकड़ सिंचित या पाँच एकड़ शुष्क भूमि है?"
    },
    "scoped": true
  },
  "scopeFarmOwnLease": {
    "label": {
      "en": "Own or leased agricultural land",
      "ta": "சொந்த அல்லது குத்தகை விவசாய நிலம்",
      "hi": "अपनी या पट्टे की कृषि भूमि"
    },
    "q": {
      "en": "Do you cultivate your own or leased agricultural land?",
      "ta": "சொந்த அல்லது குத்தகை விவசாய நிலத்தில் பயிர் செய்கிறீர்களா?",
      "hi": "क्या आप अपनी या पट्टे की कृषि भूमि पर खेती करते हैं?"
    },
    "scoped": true
  },
  "scopeFarmPumping": {
    "label": {
      "en": "Own or shared irrigation pump",
      "ta": "சொந்த அல்லது பகிரப்பட்ட பாசன பம்பு",
      "hi": "अपना या साझा सिंचाई पंप"
    },
    "q": {
      "en": "Do you have your own or shared pumping facility for irrigation?",
      "ta": "உங்களுக்கு சொந்தமாக அல்லது பகிர்ந்து பயன்படுத்தும் பாசன பம்பு வசதி உள்ளதா?",
      "hi": "क्या आपके पास अपना या साझा सिंचाई पंप है?"
    },
    "scoped": true
  },
  "scopeSolarOutsideChennai": {
    "label": {
      "en": "Farm located outside Chennai district",
      "ta": "சென்னை மாவட்டத்திற்கு வெளியே விவசாய நிலம்",
      "hi": "चेन्नई जिले के बाहर कृषि भूमि"
    },
    "q": {
      "en": "Is the farm in a Tamil Nadu district other than Chennai?",
      "ta": "விவசாய நிலம் சென்னை தவிர தமிழ்நாட்டின் வேறு மாவட்டத்தில் உள்ளதா?",
      "hi": "क्या खेत चेन्नई के अलावा तमिलनाडु के किसी जिले में है?"
    },
    "scoped": true
  },
  "scopeSolarWater": {
    "label": {
      "en": "Reliable irrigation water source",
      "ta": "நம்பகமான பாசன நீராதாரம்",
      "hi": "विश्वसनीय सिंचाई जल स्रोत"
    },
    "q": {
      "en": "Does the farm have a reliable irrigation water source?",
      "ta": "விவசாய நிலத்தில் நம்பகமான பாசன நீராதாரம் உள்ளதா?",
      "hi": "क्या खेत में विश्वसनीय सिंचाई जल स्रोत है?"
    },
    "scoped": true
  },
  "scopeSolarElectric": {
    "label": {
      "en": "No electricity connection for irrigation",
      "ta": "பாசனத்திற்கு மின் இணைப்பு இல்லை",
      "hi": "सिंचाई हेतु बिजली कनेक्शन नहीं"
    },
    "q": {
      "en": "Does the irrigation water source have an electricity connection?",
      "ta": "பாசன நீராதாரத்திற்கு மின் இணைப்பு உள்ளதா?",
      "hi": "क्या सिंचाई जल स्रोत के लिए बिजली कनेक्शन है?"
    },
    "scoped": true
  },
  "scopeSolarRoute": {
    "label": {
      "en": "Safe-area new well or existing diesel conversion",
      "ta": "பாதுகாப்பான பகுதி புதிய கிணறு அல்லது டீசல் பம்பு மாற்றம்",
      "hi": "सुरक्षित क्षेत्र नया कुआँ या मौजूदा डीजल पंप बदलाव"
    },
    "q": {
      "en": "Which well and pump situation applies?",
      "ta": "கிணறு மற்றும் பம்பு தொடர்பாக எந்த நிலை பொருந்தும்?",
      "hi": "कुएँ और पंप की कौन सी स्थिति लागू है?"
    },
    "scoped": true,
    "options": {
      "safe": {
        "en": "New well in officially safe groundwater firka",
        "ta": "அரசால் பாதுகாப்பான நிலத்தடி நீர் குறுவட்டத்தில் புதிய கிணறு",
        "hi": "सरकारी सुरक्षित भूजल फिरका में नया कुआँ"
      },
      "diesel": {
        "en": "Existing eligible diesel pump conversion",
        "ta": "தகுதியான தற்போதைய டீசல் பம்பு மாற்றம்",
        "hi": "मौजूदा पात्र डीजल पंप का बदलाव"
      },
      "other": {
        "en": "Other or location not yet confirmed",
        "ta": "வேறு அல்லது இட வகை இன்னும் உறுதி இல்லை",
        "hi": "अन्य या स्थान की श्रेणी अभी पुष्टि नहीं"
      }
    }
  },
  "scopeSolarCapacity": {
    "label": {
      "en": "Standalone solar pump 3–15 HP",
      "ta": "3–15 HP தனித்த சூரிய பம்பு",
      "hi": "3–15 HP स्वतंत्र सौर पंप"
    },
    "q": {
      "en": "Is the planned standalone solar pump rated between 3 and 15 HP?",
      "ta": "திட்டமிட்ட தனித்த சூரிய பம்பு 3 முதல் 15 HP வரையிலா?",
      "hi": "क्या प्रस्तावित स्वतंत्र सौर पंप 3 से 15 HP के बीच है?"
    },
    "scoped": true
  },
  "scopeMechanisationOwnLand": {
    "label": {
      "en": "Farmer with own agricultural land",
      "ta": "சொந்த விவசாய நிலம் கொண்ட விவசாயி",
      "hi": "अपनी कृषि भूमि वाला किसान"
    },
    "q": {
      "en": "Do you own agricultural land and farm it?",
      "ta": "உங்களுக்குச் சொந்தமான விவசாய நிலத்தில் விவசாயம் செய்கிறீர்களா?",
      "hi": "क्या आपके पास अपनी कृषि भूमि है और आप उस पर खेती करते हैं?"
    },
    "scoped": true
  },
  "scopeMechanisationApproved": {
    "label": {
      "en": "Approved equipment and manufacturer",
      "ta": "அங்கீகரிக்கப்பட்ட கருவி மற்றும் உற்பத்தியாளர்",
      "hi": "अनुमोदित उपकरण और निर्माता"
    },
    "q": {
      "en": "Is the equipment and manufacturer on the current government-approved list?",
      "ta": "கருவியும் உற்பத்தியாளரும் தற்போதைய அரசு அங்கீகரித்த பட்டியலில் உள்ளனவா?",
      "hi": "क्या उपकरण और निर्माता वर्तमान सरकारी अनुमोदित सूची में हैं?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-disability-student-scholarship": {
    "scopeCertifiedDisability": "yes"
  },
  "tn-mannin-magal": {
    "scopeSCST": "yes",
    "scopeLandlessAgriculturalLabour": "yes",
    "scopeManninIncome": "yes",
    "scopeManninSeller": "yes",
    "scopeManninLand": "yes"
  },
  "tn-micro-irrigation": {
    "scopeFarmOwnLease": "yes",
    "scopeFarmPumping": "yes"
  },
  "tn-solar-pumpset": {
    "scopeFarmOwnLease": "yes",
    "scopeSolarOutsideChennai": "yes",
    "scopeSolarWater": "yes",
    "scopeSolarElectric": "no",
    "scopeSolarCapacity": "yes"
  },
  "tn-farm-mechanisation": {
    "scopeMechanisationOwnLand": "yes",
    "scopeMechanisationApproved": "yes"
  }
});
Object.assign(VERIFIED_SCHEMES["tn-disability-student-scholarship"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-disability-student-scholarship"],verify:["sourceRules"],verification:{"en": "District welfare office confirms the course, disability certification and current application window. Cuddalore notice requires preceding annual exam pass above Class 9 and gives 31 Jan 2027 for that district only. No statewide deadline inferred.", "ta": "மாவட்ட நல அலுவலகம் படிப்பு, மாற்றுத்திறன் சான்று மற்றும் தற்போதைய விண்ணப்ப காலத்தை உறுதி செய்யும். கடலூர் அறிவிப்பில் 9ஆம் வகுப்புக்கு மேல் முந்தைய ஆண்டு தேர்ச்சி, 31 ஜனவரி 2027 அங்கு மட்டும். மாநிலம் முழுவதும் அதே தேதி என கருதவில்லை.", "hi": "जिला कल्याण कार्यालय पाठ्यक्रम, दिव्यांग प्रमाण और वर्तमान आवेदन समय जाँचे। कडलूर सूचना में कक्षा 9 से ऊपर पिछली वार्षिक परीक्षा पास और 31 जनवरी 2027 केवल उस जिले के लिए है। राज्यव्यापी समयसीमा नहीं मानी गई।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-mannin-magal"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu", "minAge": 18, "maxAge": 55},profileChecks:SCOPED_RULE_SCHEMES["tn-mannin-magal"],verify:["sourceRules"],verification:{"en": "TAHDCO verifies community, landlessness, family income, age, any GO 80 family exception, title, seller history, wet/dry land and the 10-year lien. Do not pay before sanction.", "ta": "TAHDCO சமூகப் பிரிவு, நிலமற்ற நிலை, குடும்ப வருமானம், வயது, அரசாணை 80 குடும்ப விதிவிலக்கு, உரிமை, விற்பனை வரலாறு, நில வகை மற்றும் 10 ஆண்டு வில்லங்கத்தை உறுதி செய்யும். அனுமதிக்கு முன் பணம் செலுத்த வேண்டாம்.", "hi": "TAHDCO समुदाय, भूमिहीनता, परिवार आय, आयु, GO 80 पारिवारिक अपवाद, स्वामित्व, विक्रेता इतिहास, भूमि प्रकार और 10 वर्ष की रोक जाँचे। स्वीकृति से पहले भुगतान न करें।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-micro-irrigation"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-micro-irrigation"],verify:["sourceRules"],verification:{"en": "Horticulture/agriculture office verifies ownership or registered lease, crop suitability, irrigation, extent and small/marginal or FRA category. A prior charter required seven-year registered lease; confirm current rule. Subsidy and allocation are not guaranteed.", "ta": "தோட்டக்கலை/வேளாண்மை அலுவலகம் உரிமை அல்லது பதிவு குத்தகை, பயிர், பாசனம், பரப்பு, சிறு/குறு அல்லது FRA பிரிவை உறுதி செய்யும். முந்தைய சாசனத்தில் ஏழு ஆண்டு பதிவு குத்தகை; தற்போதைய விதியை உறுதி செய்யவும். மானியம் உறுதி இல்லை.", "hi": "बागवानी/कृषि कार्यालय स्वामित्व या पंजीकृत पट्टा, फसल, सिंचाई, क्षेत्रफल, लघु/सीमांत या FRA वर्ग जाँचे। पिछली चार्टर में सात वर्ष का पंजीकृत पट्टा था; वर्तमान नियम जाँचे। सब्सिडी सुनिश्चित नहीं।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-solar-pumpset"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-solar-pumpset"],verify:["sourceRules"],verification:{"en": "Agricultural Engineering verifies groundwater firka, permitted existing diesel conversion, water reliability, electricity status, category and micro-irrigation undertaking. Standalone 3–15 HP; subsidy cap at 7.5 HP. Confirm intake and selection before payment.", "ta": "வேளாண்மைப் பொறியியல் துறை நிலத்தடி நீர் குறுவட்டம், அனுமதிக்கப்பட்ட டீசல் மாற்றம், நீராதாரம், மின் இணைப்பு, பிரிவு மற்றும் நுண்ணீர்ப்பாசன உறுதிமொழியை உறுதி செய்யும். 3–15 HP; மானிய வரம்பு 7.5 HP. பணம் செலுத்தும் முன் விண்ணப்பம்/தேர்வு உறுதி.", "hi": "कृषि अभियांत्रिकी भूजल फिरका, अनुमत डीजल बदलाव, जल विश्वसनीयता, बिजली स्थिति, वर्ग और सूक्ष्म सिंचाई वचन जाँचे। 3–15 HP; सब्सिडी 7.5 HP तक। भुगतान से पहले आवेदन और चयन की पुष्टि करें।"},verifiedOn:"2026-12-29"});
Object.assign(VERIFIED_SCHEMES["tn-farm-mechanisation"],{browseOnly:false,scopedScreening:true,criteria:{"state": "tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-farm-mechanisation"],verify:["sourceRules"],verification:{"en": "Individual own-land machinery route only. Agricultural Engineering confirms machine-specific subsidy ceiling, category, approved supplier, district allocation and selection/lottery. Other shared or group routes require office guidance. Do not purchase before sanction.", "ta": "தனி சொந்த நில இயந்திர வழி மட்டும். வேளாண்மைப் பொறியியல் துறை கருவி மானிய உச்சம், பிரிவு, விற்பனையாளர், மாவட்ட ஒதுக்கீடு மற்றும் தேர்வு/குலுக்கலை உறுதி செய்யும். குழு அல்லது பகிர்வு வழிகளுக்கு அலுவலக வழிகாட்டல் தேவை. அனுமதிக்கு முன் வாங்க வேண்டாம்.", "hi": "केवल व्यक्तिगत अपनी भूमि मशीनरी मार्ग। कृषि अभियांत्रिकी मशीन-विशिष्ट सीमा, वर्ग, अनुमोदित आपूर्तिकर्ता, जिला आवंटन और चयन/लॉटरी जाँचे। साझा या समूह मार्ग हेतु कार्यालय मार्गदर्शन। स्वीकृति से पहले खरीदें नहीं।"},verifiedOn:"2026-12-29"});

// Source-backed regional scholarship, widow support and self-employment.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeMeghalayaDomicile": {
    "label": {
      "en": "Meghalaya permanent residence",
      "ta": "மேகாலயா நிரந்தர குடியிருப்பு",
      "hi": "मेघालय का स्थायी निवास"
    },
    "q": {
      "en": "Are you a permanent resident of Meghalaya, even if studying in another state?",
      "ta": "வேறு மாநிலத்தில் படித்தாலும், நீங்கள் மேகாலயாவின் நிரந்தர குடியிருப்பாளரா?",
      "hi": "क्या आप मेघालय के स्थायी निवासी हैं, भले ही दूसरे राज्य में पढ़ रहे हों?"
    },
    "scoped": true
  },
  "scopeMeghalayaCourse": {
    "label": {
      "en": "Recognized full-time Class XI to PhD",
      "ta": "அங்கீகரிக்கப்பட்ட முழுநேர 11ஆம் வகுப்பு முதல் முனைவர் வரை",
      "hi": "मान्य पूर्णकालिक कक्षा XI से पीएचडी"
    },
    "q": {
      "en": "Are you studying a full-time regular course from Class 11 to PhD at a recognized institution?",
      "ta": "அங்கீகரிக்கப்பட்ட கல்வி நிறுவனத்தில் 11ஆம் வகுப்பு முதல் முனைவர் பட்டம் வரை முழுநேரப் படிப்பில் உள்ளீர்களா?",
      "hi": "क्या आप किसी मान्यता प्राप्त संस्थान में कक्षा 11 से पीएचडी तक नियमित पूर्णकालिक पाठ्यक्रम कर रहे हैं?"
    },
    "scoped": true
  },
  "scopeGangaNotRemarried": {
    "label": {
      "en": "Widowed and not remarried",
      "ta": "விதவை, மறுமணம் செய்யவில்லை",
      "hi": "विधवा और पुनर्विवाह नहीं"
    },
    "q": {
      "en": "Are you a widow who has not remarried?",
      "ta": "நீங்கள் மறுமணம் செய்யாத விதவையா?",
      "hi": "क्या आप ऐसी विधवा हैं जिसने पुनर्विवाह नहीं किया है?"
    },
    "scoped": true
  },
  "scopeGangaIncome": {
    "label": {
      "en": "Rural/urban annual family income limit",
      "ta": "கிராமம் அல்லது நகர குடும்ப ஆண்டு வருமான வரம்பு",
      "hi": "ग्रामीण या शहरी वार्षिक पारिवारिक आय सीमा"
    },
    "q": {
      "en": "Which annual family income situation applies?",
      "ta": "உங்கள் குடும்ப ஆண்டு வருமானம் எந்த நிலைக்குப் பொருந்துகிறது?",
      "hi": "आपकी वार्षिक पारिवारिक आय किस स्थिति में आती है?"
    },
    "scoped": true,
    "options": {
      "ruralYes": {
        "en": "Rural: ₹1.2 lakh or less",
        "ta": "கிராமம்: ₹1.2 லட்சம் அல்லது குறைவு",
        "hi": "ग्रामीण: ₹1.2 लाख या कम"
      },
      "urbanYes": {
        "en": "Urban: ₹1.5 lakh or less",
        "ta": "நகரம்: ₹1.5 லட்சம் அல்லது குறைவு",
        "hi": "शहरी: ₹1.5 लाख या कम"
      },
      "ruralNo": {
        "en": "Rural: above ₹1.2 lakh",
        "ta": "கிராமம்: ₹1.2 லட்சத்திற்கு மேல்",
        "hi": "ग्रामीण: ₹1.2 लाख से अधिक"
      },
      "urbanNo": {
        "en": "Urban: above ₹1.5 lakh",
        "ta": "நகரம்: ₹1.5 லட்சத்திற்கு மேல்",
        "hi": "शहरी: ₹1.5 लाख से अधिक"
      }
    }
  },
  "scopeSaranyaLive": {
    "label": {
      "en": "Live Kerala Employment Exchange registration",
      "ta": "கேரள வேலைவாய்ப்பு அலுவலக செயலில் உள்ள பதிவு",
      "hi": "केरल रोजगार कार्यालय का सक्रिय पंजीकरण"
    },
    "q": {
      "en": "Is your Kerala Employment Exchange registration currently live?",
      "ta": "கேரள வேலைவாய்ப்பு அலுவலகத்தில் உங்கள் பதிவு தற்போது செயலில் உள்ளதா?",
      "hi": "क्या केरल रोजगार कार्यालय में आपका पंजीकरण अभी सक्रिय है?"
    },
    "scoped": true
  },
  "scopeSaranyaIncome": {
    "label": {
      "en": "Annual family income up to ₹1 lakh",
      "ta": "குடும்ப ஆண்டு வருமானம் ஒரு லட்சம் வரை",
      "hi": "वार्षिक पारिवारिक आय एक लाख तक"
    },
    "q": {
      "en": "Is your annual family income one lakh rupees or less?",
      "ta": "உங்கள் குடும்ப ஆண்டு வருமானம் ஒரு லட்சம் ரூபாய் அல்லது குறைவா?",
      "hi": "क्या आपकी वार्षिक पारिवारिक आय एक लाख रुपये या कम है?"
    },
    "scoped": true
  },
  "scopeSaranyaProject": {
    "label": {
      "en": "Self-employment project proposed",
      "ta": "திட்டமிட்ட சுயதொழில்",
      "hi": "प्रस्तावित स्वरोजगार परियोजना"
    },
    "q": {
      "en": "Are you planning to start a self-employment venture with this loan?",
      "ta": "இந்தக் கடனுடன் சுயதொழில் தொடங்கத் திட்டமிட்டுள்ளீர்களா?",
      "hi": "क्या आप इस ऋण से स्वरोजगार शुरू करने की योजना बना रही हैं?"
    },
    "scoped": true
  },
  "scopeSaranyaCategory": {
    "label": {
      "en": "Published priority category",
      "ta": "வெளியிடப்பட்ட முன்னுரிமைப் பிரிவு",
      "hi": "प्रकाशित प्राथमिकता श्रेणी"
    },
    "q": {
      "en": "Which official Saranya category applies to you?",
      "ta": "சரண்யா திட்டத்தின் எந்த அரசுப் பிரிவு உங்களுக்குப் பொருந்தும்?",
      "hi": "सरन्या योजना की कौन सी सरकारी श्रेणी आप पर लागू होती है?"
    },
    "scoped": true,
    "options": {
      "widow": {
        "en": "Widow, not remarried",
        "ta": "மறுமணம் செய்யாத விதவை",
        "hi": "विधवा, पुनर्विवाह नहीं"
      },
      "divorced": {
        "en": "Divorced, not remarried",
        "ta": "விவாகரத்து பெற்று மறுமணம் செய்யாதவர்",
        "hi": "तलाकशुदा, पुनर्विवाह नहीं"
      },
      "deserted": {
        "en": "Deserted or missing husband, official proof",
        "ta": "கைவிடப்பட்ட அல்லது கணவர் காணாமல் போனவர், அரசு சான்று",
        "hi": "परित्यक्ता या पति लापता, आधिकारिक प्रमाण"
      },
      "unmarried": {
        "en": "Never married",
        "ta": "திருமணம் செய்யாதவர்",
        "hi": "अविवाहित"
      },
      "stMother": {
        "en": "Scheduled Tribe unmarried mother",
        "ta": "பழங்குடியின திருமணமாகாத தாய்",
        "hi": "अनुसूचित जनजाति अविवाहित माता"
      },
      "disability": {
        "en": "Woman with disability",
        "ta": "மாற்றுத்திறனாளி பெண்",
        "hi": "दिव्यांग महिला"
      },
      "bedridden": {
        "en": "Wife of a bedridden patient",
        "ta": "படுக்கையிலுள்ள நோயாளியின் மனைவி",
        "hi": "बिस्तर पर रहने वाले रोगी की पत्नी"
      },
      "other": {
        "en": "None of these",
        "ta": "இவற்றில் எதுவும் இல்லை",
        "hi": "इनमें से कोई नहीं"
      }
    }
  },
  "scopeSaranyaApr30": {
    "label": {
      "en": "Completed age 30 by 1 April",
      "ta": "ஏப்ரல் 1க்குள் 30 வயது நிறைவு",
      "hi": "1 अप्रैल तक 30 वर्ष पूरे"
    },
    "q": {
      "en": "Had you completed age 30 by 1 April of the application year?",
      "ta": "விண்ணப்ப ஆண்டின் ஏப்ரல் 1 அன்று உங்களுக்கு 30 வயது நிறைவடைந்ததா?",
      "hi": "क्या आवेदन वर्ष की 1 अप्रैल तक आपकी उम्र 30 वर्ष पूरी हो चुकी थी?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "meghalaya-cm-scholarship": {
    "scopeMeghalayaDomicile": "yes",
    "scopeMeghalayaCourse": "yes"
  },
  "gj-ganga-swarupa": {
    "scopeGangaNotRemarried": "yes"
  },
  "kl-saranya": {
    "scopeSaranyaLive": "yes",
    "scopeSaranyaIncome": "yes",
    "scopeCurrentlyEmployed": "no",
    "scopeSaranyaProject": "yes"
  }
});
Object.assign(VERIFIED_SCHEMES["meghalaya-cm-scholarship"],{browseOnly:false,scopedScreening:true,criteria:{"state": "meghalaya"},profileChecks:SCOPED_RULE_SCHEMES["meghalaya-cm-scholarship"],verify:["sourceRules"],verification:{"en": "The institution and DHTE verify domicile, recognized regular course, marksheet and bonafide. Other scholarships are allowed under the published rules. Check the current extended application notice; award not guaranteed.", "ta": "கல்வி நிறுவனம் மற்றும் DHTE குடியிருப்பு, அங்கீகரிக்கப்பட்ட முழுநேரப் படிப்பு, மதிப்பெண் மற்றும் பயிலும் சான்றை உறுதி செய்யும். வெளியிடப்பட்ட விதிகள்படி பிற உதவித்தொகைகளும் அனுமதிக்கப்படும். தற்போதைய நீட்டிக்கப்பட்ட அறிவிப்பைப் பார்க்கவும்; உதவித்தொகை உறுதி இல்லை.", "hi": "संस्थान और DHTE निवास, मान्य नियमित पाठ्यक्रम, अंकपत्र और बोनाफाइड जाँचे। प्रकाशित नियम में अन्य छात्रवृत्तियाँ अनुमत हैं। वर्तमान विस्तारित सूचना देखें; छात्रवृत्ति सुनिश्चित नहीं।"},verifiedOn:"2026-12-30",scopedServiceArea:true});
Object.assign(VERIFIED_SCHEMES["gj-ganga-swarupa"],{browseOnly:false,scopedScreening:true,criteria:{"state": "gujarat", "minAge": 18},profileChecks:SCOPED_RULE_SCHEMES["gj-ganga-swarupa"],verify:["sourceRules"],verification:{"en": "Mamlatdar verifies widow/non-remarriage status, residence and applicable rural/urban family income. Current state page has no upper age; older district age wording differs. No son-age restriction; benefit and sanction require official confirmation.", "ta": "மம்லதார் விதவை/மறுமணம் செய்யாத நிலை, குடியிருப்பு, கிராமம்/நகர குடும்ப வருமானத்தைச் சரிபார்ப்பார். தற்போதைய மாநிலப் பக்கத்தில் அதிகபட்ச வயது இல்லை; பழைய மாவட்ட விதி வேறு. மகனின் வயது தடை இல்லை; உதவி அரசு உறுதி தேவை.", "hi": "मामलतदार विधवा/पुनर्विवाह न होने की स्थिति, निवास और ग्रामीण/शहरी परिवार आय जाँचे। वर्तमान राज्य पृष्ठ ऊपरी आयु नहीं बताता; पुराना जिला नियम भिन्न है। पुत्र की आयु सीमा नहीं; लाभ की आधिकारिक पुष्टि जरूरी।"},verifiedOn:"2026-12-30"});
Object.assign(VERIFIED_SCHEMES["kl-saranya"],{browseOnly:false,scopedScreening:true,criteria:{"state": "kerala", "minAge": 18, "maxAge": 55, "gender": "female"},profileChecks:SCOPED_RULE_SCHEMES["kl-saranya"],verify:["sourceRules"],verification:{"en": "Employment Exchange verifies current registration, unemployment, category certificates, applicable age date and income. Deserted/missing husband qualifying period and newer disability/bedridden spouse proof require the office. Loan and subsidy depend on project and committee sanction.", "ta": "வேலைவாய்ப்பு அலுவலகம் செயலில் உள்ள பதிவு, வேலை இல்லாத நிலை, பிரிவுச் சான்று, வயது தேதி மற்றும் வருமானத்தை உறுதி செய்யும். கைவிடப்பட்ட/காணாமல் போன கணவர் கால விதி, மாற்றுத்திறன்/படுக்கையிலுள்ள துணை சான்று அலுவலகத்தில் உறுதி செய்ய வேண்டும். கடன் மற்றும் மானியம் திட்டம், குழு அனுமதியைப் பொறுத்தது.", "hi": "रोजगार कार्यालय सक्रिय पंजीकरण, बेरोजगारी, श्रेणी प्रमाण, आयु तिथि और आय जाँचे। परित्यक्ता/लापता पति की अवधि तथा दिव्यांग/बिस्तर पर पति के प्रमाण की कार्यालय पुष्टि जरूरी। ऋण और सब्सिडी परियोजना और समिति की स्वीकृति पर निर्भर हैं।"},verifiedOn:"2026-12-30"});

// Official Tirupathur Annan Seer rules, including exact window and thresholds.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeAnnanLegalAge": {
    "label": {
      "en": "Bride and groom meet legal marriage age",
      "ta": "மணமகள் மற்றும் மணமகன் சட்டப்பூர்வ திருமண வயது",
      "hi": "वधू और वर की कानूनी विवाह आयु"
    },
    "q": {
      "en": "At the marriage date, is the bride at least 18 and the groom at least 21 years old?",
      "ta": "திருமண நாளில் மணமகளுக்கு 18 வயதும் மணமகனுக்கு 21 வயதும் நிறைவடைந்திருக்குமா?",
      "hi": "विवाह की तारीख पर क्या वधू कम से कम 18 और वर कम से कम 21 वर्ष के होंगे?"
    },
    "scoped": true
  },
  "scopeAnnanCard": {
    "label": {
      "en": "Bride listed on active TN ration card",
      "ta": "செயலில் உள்ள தமிழக குடும்ப அட்டையில் மணமகள் பெயர்",
      "hi": "सक्रिय तमिलनाडु राशन कार्ड में वधू का नाम"
    },
    "q": {
      "en": "Is the bride named in an active Tamil Nadu family ration card?",
      "ta": "செயலில் உள்ள தமிழ்நாடு குடும்ப அட்டையில் மணமகளின் பெயர் உள்ளதா?",
      "hi": "क्या वधू का नाम सक्रिय तमिलनाडु परिवार राशन कार्ड में है?"
    },
    "scoped": true
  },
  "scopeAnnanIncome": {
    "label": {
      "en": "Bride family annual income up to ₹2.5 lakh",
      "ta": "மணமகள் குடும்ப ஆண்டு வருமானம் ₹2.5 லட்சம் வரை",
      "hi": "वधू परिवार की वार्षिक आय ₹2.5 लाख तक"
    },
    "q": {
      "en": "Is the bride’s family annual income two and a half lakh rupees or less?",
      "ta": "மணமகளின் குடும்ப ஆண்டு வருமானம் இரண்டரை லட்சம் ரூபாய் அல்லது குறைவா?",
      "hi": "क्या वधू के परिवार की सालाना आय ढाई लाख रुपये या कम है?"
    },
    "scoped": true
  },
  "scopeAnnanPrior": {
    "label": {
      "en": "No previous marriage assistance",
      "ta": "முன்னர் திருமண உதவி பெறவில்லை",
      "hi": "पहले विवाह सहायता नहीं मिली"
    },
    "q": {
      "en": "Has the bride already received marriage assistance from another government department or welfare board?",
      "ta": "மணமகள் வேறு அரசு துறை அல்லது நல வாரியத்திலிருந்து திருமண உதவி ஏற்கெனவே பெற்றுள்ளாரா?",
      "hi": "क्या वधू पहले किसी अन्य सरकारी विभाग या कल्याण बोर्ड से विवाह सहायता पा चुकी है?"
    },
    "scoped": true
  },
  "scopeAnnanVehicle": {
    "label": {
      "en": "No personal four-wheeler",
      "ta": "சொந்த பயன்பாட்டிற்கு நான்கு சக்கர வாகனம் இல்லை",
      "hi": "निजी उपयोग का चारपहिया नहीं"
    },
    "q": {
      "en": "Does the bride’s family own a four-wheeler for personal use?",
      "ta": "மணமகள் குடும்பத்தில் சொந்த பயன்பாட்டிற்கு நான்கு சக்கர வாகனம் உள்ளதா?",
      "hi": "क्या वधू के परिवार के पास निजी उपयोग का चारपहिया वाहन है?"
    },
    "scoped": true
  },
  "scopeAnnanLand": {
    "label": {
      "en": "Land within wet/dry acreage limits",
      "ta": "நன்செய் புன்செய் நில வரம்புக்குள்",
      "hi": "सिंचित शुष्क भूमि सीमा के भीतर"
    },
    "q": {
      "en": "Does the bride’s family own more than five acres of wet land or ten acres of dry land?",
      "ta": "மணமகள் குடும்பத்தில் ஐந்து ஏக்கர் நன்செய் அல்லது பத்து ஏக்கர் புன்செய் நிலத்திற்கு மேல் உள்ளதா?",
      "hi": "क्या वधू के परिवार की सिंचित भूमि पाँच एकड़ से अधिक या शुष्क भूमि दस एकड़ से अधिक है?"
    },
    "scoped": true
  },
  "scopeAnnanElectricity": {
    "label": {
      "en": "Household annual electricity up to 3,600 units",
      "ta": "குடும்ப ஆண்டு மின் பயன்பாடு 3,600 யூனிட் வரை",
      "hi": "परिवार की सालाना बिजली खपत 3,600 यूनिट तक"
    },
    "q": {
      "en": "Does the bride’s household use more than 3,600 units of electricity in a year?",
      "ta": "மணமகள் வீட்டின் ஆண்டு மின் பயன்பாடு 3,600 யூனிட்டுகளுக்கு மேலா?",
      "hi": "क्या वधू के घर की सालाना बिजली खपत 3,600 यूनिट से अधिक है?"
    },
    "scoped": true
  },
  "scopeAnnanGovFamily": {
    "label": {
      "en": "No excluded government or elected family member",
      "ta": "விலக்கப்பட்ட அரசு ஊழியர் அல்லது மக்கள் பிரதிநிதி குடும்பத்தில் இல்லை",
      "hi": "अपात्र सरकारी या निर्वाचित परिवार सदस्य नहीं"
    },
    "q": {
      "en": "Is anyone in the bride’s family a government employee, government pensioner or elected representative other than a village panchayat council member?",
      "ta": "மணமகள் குடும்பத்தில் அரசு ஊழியர், அரசு ஓய்வூதியர் அல்லது கிராம ஊராட்சி மன்ற உறுப்பினர் அல்லாத தேர்ந்தெடுக்கப்பட்ட பிரதிநிதி உள்ளாரா?",
      "hi": "क्या वधू के परिवार में सरकारी कर्मचारी, सरकारी पेंशनर या ग्राम पंचायत सदस्य के अलावा निर्वाचित प्रतिनिधि है?"
    },
    "scoped": true
  },
  "scopeAnnanGST": {
    "label": {
      "en": "No GST business over ₹50 lakh turnover",
      "ta": "₹50 லட்சத்திற்கு மேல் விற்றுமுதல் உள்ள GST வணிகம் இல்லை",
      "hi": "₹50 लाख से अधिक कारोबार वाला GST व्यवसाय नहीं"
    },
    "q": {
      "en": "Does the bride’s family have a GST-paying business with yearly turnover above fifty lakh rupees?",
      "ta": "மணமகள் குடும்பத்தில் ஆண்டு விற்றுமுதல் ஐம்பது லட்சம் ரூபாய்க்கு மேல் உள்ள GST செலுத்தும் தொழில் இருக்கிறதா?",
      "hi": "क्या वधू के परिवार का कोई GST देने वाला कारोबार सालाना पचास लाख रुपये से अधिक है?"
    },
    "scoped": true
  },
  "scopeAnnanWindow": {
    "label": {
      "en": "Application in ordinary or special period",
      "ta": "வழக்கமான அல்லது சிறப்பு விண்ணப்ப காலம்",
      "hi": "सामान्य या विशेष आवेदन अवधि"
    },
    "q": {
      "en": "Are you applying within 60 days before the wedding through the wedding day, or in the special window for weddings 5 October 2026 to 15 January 2027, by 15 January 2027?",
      "ta": "திருமணத்திற்கு முன் 60 நாட்களிலிருந்து திருமண நாள் வரை விண்ணப்பிக்கிறீர்களா? அல்லது 2026 அக்டோபர் 5 முதல் 2027 ஜனவரி 15 திருமணங்களுக்கு, 2027 ஜனவரி 15க்குள் விண்ணப்பிக்கிறீர்களா?",
      "hi": "क्या आवेदन विवाह से 60 दिन पहले से विवाह के दिन तक है, या 5 अक्टूबर 2026 से 15 जनवरी 2027 के विवाह हेतु 15 जनवरी 2027 तक विशेष अवधि में है?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-annan-seer": {
    "scopeAnnanLegalAge": "yes",
    "scopeAnnanCard": "yes",
    "scopeAnnanIncome": "yes",
    "scopeAnnanPrior": "no",
    "scopeAnnanVehicle": "no",
    "scopeAnnanLand": "no",
    "scopeAnnanElectricity": "no",
    "scopeAnnanGovFamily": "no",
    "scopeAnnanGST": "no",
    "scopeAnnanWindow": "yes"
  }
});
Object.assign(VERIFIED_SCHEMES["tn-annan-seer"],{browseOnly:false,scopedScreening:true,criteria:{"state":"tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-annan-seer"],verify:["sourceRules"],verification:{"en": "Social Welfare and e-Sevai verify the bride’s household facts, legal marriage age, ration card, scheme window and previous aid, including the exact government body and elected-member exceptions. District rules combine income/professional tax exclusions with income over ₹2.5 lakh; lower income taxpayers are not automatically rejected by this check. Invitation and marriage registration are officially checked; no gold or saree sanction guaranteed.", "ta": "சமூக நலத்துறை/இ-சேவை மணமகள் குடும்பத் தகவல், சட்ட வயது, குடும்ப அட்டை, விண்ணப்ப காலம், முந்தைய உதவி, அரசு நிறுவனம் மற்றும் மக்கள் பிரதிநிதி விதிவிலக்கைச் சரிபார்க்கும். மாவட்ட விதியில் வருமான/தொழில் வரி விலக்கு இரண்டரை லட்சத்துக்கு மேல் வருமானத்துடன் இணைந்துள்ளது; குறைந்த வருமான வரி செலுத்துபவரை இந்தச் சரிபார்ப்பு தானாக நிராகரிக்காது. அழைப்பிதழ், திருமணப் பதிவு அரசு உறுதி; தங்கம்/புடவை அனுமதி உறுதி இல்லை.", "hi": "समाज कल्याण और ई-सेवा वधू परिवार, कानूनी आयु, राशन कार्ड, आवेदन अवधि, पूर्व सहायता तथा सरकारी संस्था/निर्वाचित सदस्य अपवाद जाँचे। जिला नियम में आय/पेशेवर कर की रोक ₹2.5 लाख से अधिक आय के साथ जुड़ी है; कम आय वाले करदाता स्वतः अपात्र नहीं। निमंत्रण और विवाह पंजीकरण आधिकारिक रूप से जाँचे; सोना/साड़ी मंजूरी सुनिश्चित नहीं।"},verifiedOn:"2026-12-30"});

// Individual livestock checks, with district/portal exceptions kept for official verification.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeLivestockVillage": {
    "label": {
      "en": "Selected rural scheme village",
      "ta": "திட்டம் தேர்ந்தெடுத்த கிராமம்",
      "hi": "योजना का चयनित ग्रामीण गांव"
    },
    "q": {
      "en": "Are you a permanent resident of a village currently selected for this livestock scheme?",
      "ta": "இந்த கால்நடை திட்டத்திற்கு தற்போது தேர்ந்தெடுக்கப்பட்ட கிராமத்தின் நிரந்தர குடியிருப்பாளரா?",
      "hi": "क्या आप इस पशुधन योजना के वर्तमान चयनित गांव के स्थायी निवासी हैं?"
    },
    "scoped": true
  },
  "scopeLivestockPrior": {
    "label": {
      "en": "No excluded earlier livestock livelihood benefit",
      "ta": "விலக்கப்பட்ட முந்தைய கால்நடை வாழ்வாதார உதவி இல்லை",
      "hi": "अपवर्जित पिछला पशुधन आजीविका लाभ नहीं"
    },
    "q": {
      "en": "Have you previously received livestock or a listed livelihood grant that this scheme excludes?",
      "ta": "இந்தத் திட்டத்தில் விலக்கப்பட்ட கால்நடை அல்லது வாழ்வாதார உதவியை முன்பு பெற்றுள்ளீர்களா?",
      "hi": "क्या आपने पहले पशुधन या ऐसा आजीविका लाभ लिया है जिसे यह योजना अपात्र मानती है?"
    },
    "scoped": true
  },
  "scopeLivestockEmployment": {
    "label": {
      "en": "No excluded government or local-body employment",
      "ta": "விலக்கப்பட்ட அரசு அல்லது உள்ளாட்சி பணி இல்லை",
      "hi": "अपवर्जित सरकारी या स्थानीय निकाय रोजगार नहीं"
    },
    "q": {
      "en": "Are you in a regular government or government-body job, or an elected local-body position?",
      "ta": "நீங்கள் அரசு அல்லது அரசு சார்ந்த நிறுவனத்தில் நிரந்தர பணியிலா, அல்லது உள்ளாட்சி அமைப்பின் தேர்ந்தெடுக்கப்பட்ட பதவியிலா?",
      "hi": "क्या आप नियमित सरकारी या सरकारी संस्था की नौकरी में हैं या निर्वाचित स्थानीय निकाय पद पर हैं?"
    },
    "scoped": true
  },
  "scopeGoatCategory": {
    "label": {
      "en": "Eligible goat scheme beneficiary category",
      "ta": "ஆடு திட்ட தகுதியான பயனாளர் பிரிவு",
      "hi": "बकरी योजना की पात्र लाभार्थी श्रेणी"
    },
    "q": {
      "en": "Which category applies to you for the Vetri Magalir goat scheme?",
      "ta": "வெற்றி மகளிர் ஆடு திட்டத்தில் எந்தப் பிரிவு உங்களுக்குப் பொருந்தும்?",
      "hi": "वेट्री मगलिर बकरी योजना की कौन सी श्रेणी आप पर लागू होती है?"
    },
    "scoped": true,
    "options": {
      "widow": {
        "en": "Destitute widow",
        "ta": "ஆதரவற்ற விதவை",
        "hi": "निराश्रित विधवा"
      },
      "deserted": {
        "en": "Deserted woman",
        "ta": "கணவரால் கைவிடப்பட்ட பெண்",
        "hi": "परित्यक्ता महिला"
      },
      "transgender": {
        "en": "Transgender person",
        "ta": "திருநர்",
        "hi": "ट्रांसजेंडर व्यक्ति"
      },
      "disability": {
        "en": "Woman with disability",
        "ta": "மாற்றுத்திறனாளி பெண்",
        "hi": "दिव्यांग महिला"
      },
      "familyDisability": {
        "en": "Woman with qualifying disabled child or family member",
        "ta": "தகுதியான மாற்றுத்திறன் குழந்தை அல்லது குடும்ப உறுப்பினர் உள்ள பெண்",
        "hi": "पात्र दिव्यांग बच्चे या परिवार सदस्य वाली महिला"
      },
      "none": {
        "en": "None of these",
        "ta": "இவற்றில் எதுவும் இல்லை",
        "hi": "इनमें से कोई नहीं"
      }
    }
  },
  "scopeGoatLand": {
    "label": {
      "en": "Landless or possible residential exception",
      "ta": "நிலமற்றவர் அல்லது குடியிருப்பு விதிவிலக்கு",
      "hi": "भूमिहीन या संभावित आवास अपवाद"
    },
    "q": {
      "en": "Do you or your family hold any land?",
      "ta": "உங்கள் அல்லது குடும்ப உறுப்பினர்களின் பெயரில் நிலம் உள்ளதா?",
      "hi": "क्या आपके या परिवार के नाम जमीन है?"
    },
    "scoped": true,
    "options": {
      "none": {
        "en": "No land",
        "ta": "நிலம் இல்லை",
        "hi": "भूमि नहीं"
      },
      "home": {
        "en": "Only a residential plot or government housing exception",
        "ta": "குடியிருப்பு நிலம் அல்லது அரசு வீட்டு விதிவிலக்கு மட்டும்",
        "hi": "केवल आवासीय भूखंड या सरकारी आवास अपवाद"
      },
      "other": {
        "en": "Other landholding",
        "ta": "பிற நிலம்",
        "hi": "अन्य भूमि"
      }
    }
  },
  "scopeGoatNoLivestock": {
    "label": {
      "en": "No household livestock other than permitted poultry",
      "ta": "அனுமதிக்கப்பட்ட கோழி தவிர குடும்பத்தில் கால்நடை இல்லை",
      "hi": "अनुमत मुर्गियों के अलावा परिवार में पशुधन नहीं"
    },
    "q": {
      "en": "Does your household already keep goats, sheep, cattle or other livestock apart from poultry?",
      "ta": "கோழிகளைத் தவிர உங்கள் குடும்பம் ஏற்கெனவே ஆடு, மாடு அல்லது பிற கால்நடைகள் வைத்துள்ளதா?",
      "hi": "क्या परिवार में मुर्गियों के अलावा बकरी, भेड़, मवेशी या अन्य पशुधन पहले से है?"
    },
    "scoped": true
  },
  "scopeLivestockPoultry": {
    "label": {
      "en": "Poultry count within published limit",
      "ta": "வெளியிடப்பட்ட கோழி எண்ணிக்கை வரம்பு",
      "hi": "प्रकाशित मुर्गी संख्या सीमा"
    },
    "q": {
      "en": "How many poultry birds does the household keep?",
      "ta": "குடும்பத்தில் எத்தனை கோழிகள் உள்ளன?",
      "hi": "परिवार में कितने मुर्गी पक्षी हैं?"
    },
    "scoped": true,
    "options": {
      "under": {
        "en": "None or fewer than 100",
        "ta": "இல்லை அல்லது 100க்கு குறைவு",
        "hi": "कोई नहीं या 100 से कम"
      },
      "exact": {
        "en": "Exactly 100",
        "ta": "சரியாக 100",
        "hi": "ठीक 100"
      },
      "over": {
        "en": "More than 100",
        "ta": "100க்கு மேல்",
        "hi": "100 से अधिक"
      }
    }
  },
  "scopeCowCategory": {
    "label": {
      "en": "Rural woman or portal-listed transgender route",
      "ta": "கிராமப்புற பெண் அல்லது தளத்தில் குறிப்பிடப்பட்ட திருநர் பிரிவு",
      "hi": "ग्रामीण महिला या पोर्टल का ट्रांसजेंडर मार्ग"
    },
    "q": {
      "en": "Which applicant category applies for the free milch cow scheme?",
      "ta": "இலவச கறவை மாடு திட்டத்திற்கு எந்த விண்ணப்பதாரர் பிரிவு பொருந்தும்?",
      "hi": "निःशुल्क दुधारू गाय योजना के लिए कौन सी आवेदक श्रेणी लागू है?"
    },
    "scoped": true,
    "options": {
      "woman": {
        "en": "Rural woman",
        "ta": "கிராமப்புற பெண்",
        "hi": "ग्रामीण महिला"
      },
      "transgender": {
        "en": "Transgender applicant, department must confirm route",
        "ta": "திருநர் விண்ணப்பதாரர், துறை பிரிவை உறுதி செய்ய வேண்டும்",
        "hi": "ट्रांसजेंडर आवेदक, विभाग मार्ग की पुष्टि करे"
      },
      "other": {
        "en": "Other",
        "ta": "வேறு",
        "hi": "अन्य"
      }
    }
  },
  "scopeCowLand": {
    "label": {
      "en": "Applicant land up to 2.5 acres",
      "ta": "விண்ணப்பதாரர் நிலம் 2.5 ஏக்கர் வரை",
      "hi": "आवेदक भूमि ढाई एकड़ तक"
    },
    "q": {
      "en": "Do you own more than two and a half acres of land?",
      "ta": "உங்கள் பெயரில் இரண்டரை ஏக்கருக்கு மேல் நிலம் உள்ளதா?",
      "hi": "क्या आपके नाम ढाई एकड़ से अधिक जमीन है?"
    },
    "scoped": true
  },
  "scopeCowMilch": {
    "label": {
      "en": "No household milch animal",
      "ta": "குடும்பத்தில் கறவை கால்நடை இல்லை",
      "hi": "परिवार में दुधारू पशु नहीं"
    },
    "q": {
      "en": "Does your household already have a milch animal?",
      "ta": "உங்கள் குடும்பத்தில் ஏற்கெனவே கறவை கால்நடை உள்ளதா?",
      "hi": "क्या आपके परिवार में पहले से दुधारू पशु है?"
    },
    "scoped": true
  },
  "scopeCowCare": {
    "label": {
      "en": "Space fodder and water for cow",
      "ta": "மாட்டிற்கு இடம் தீவனம் மற்றும் நீர்",
      "hi": "गाय के लिए स्थान चारा और पानी"
    },
    "q": {
      "en": "Can you provide suitable housing, fodder and water for the cow?",
      "ta": "மாட்டிற்கு தேவையான இடம், தீவனம் மற்றும் தண்ணீர் வழங்க முடியுமா?",
      "hi": "क्या आप गाय के लिए उचित जगह, चारा और पानी दे सकते हैं?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "vetri-magalir-goats": {
    "scopeLivestockVillage": "yes",
    "scopeLivestockPrior": "no",
    "scopeLivestockEmployment": "no",
    "scopeGoatNoLivestock": "no"
  },
  "tn-free-milch-cow": {
    "scopeLivestockVillage": "yes",
    "scopeLivestockPrior": "no",
    "scopeLivestockEmployment": "no",
    "scopeCowLand": "no",
    "scopeCowMilch": "no",
    "scopeCowCare": "yes"
  }
});
Object.assign(VERIFIED_SCHEMES["vetri-magalir-goats"],{browseOnly:false,discoveryOnly:false,scopedScreening:true,criteria:{"state":"tamil_nadu","minAge":18,"maxAge":60,"residence":"rural","maxAnnualIncome":250000},profileChecks:SCOPED_RULE_SCHEMES["vetri-magalir-goats"],verify:["sourceRules"],verification:{"en": "Department verifies selected village, beneficiary category and disability proof if applicable, land and residential exception, poultry count at exactly 100, previous benefit, employment exclusions and animal care. District timings differ; Thoothukudi webpage lists 31 December but linked PDF says 17 December. Ask the department, do not infer open intake. Selection not guaranteed.", "ta": "துறை கிராமம், பயனாளர் பிரிவு, பொருந்தும் மாற்றுத்திறன் சான்று, நிலம்/குடியிருப்பு விதிவிலக்கு, சரியாக 100 கோழி, முந்தைய உதவி, பணி விலக்கு மற்றும் கால்நடை பராமரிப்பை உறுதி செய்யும். மாவட்ட தேதிகள் வேறு; தூத்துக்குடி பக்கம் 31 டிசம்பர், PDF 17 டிசம்பர். துறையில் உறுதி செய்யவும்; விண்ணப்பம் திறந்திருப்பதாக கருத வேண்டாம். தேர்வு உறுதி இல்லை.", "hi": "विभाग चयनित गांव, लाभार्थी श्रेणी और लागू दिव्यांग प्रमाण, भूमि/आवास अपवाद, ठीक 100 मुर्गियों की सीमा, पूर्व लाभ, रोजगार रोक और पशु देखभाल जाँचे। जिला तिथियाँ अलग; तूतीकोरिन पृष्ठ 31 दिसंबर, PDF 17 दिसंबर। विभाग से पूछें; आवेदन खुला होने का दावा नहीं। चयन सुनिश्चित नहीं।"},verifiedOn:"2026-12-30"});
Object.assign(VERIFIED_SCHEMES["tn-free-milch-cow"],{browseOnly:false,discoveryOnly:false,scopedScreening:true,criteria:{"state":"tamil_nadu","minAge":18,"maxAge":60,"residence":"rural","maxAnnualIncome":250000},profileChecks:SCOPED_RULE_SCHEMES["tn-free-milch-cow"],verify:["sourceRules"],verification:{"en": "Department verifies selected village, current category (portal describes transgender applicants; amended Gazette refers to rural women), land, household milch animal, fewer than 100 poultry and other excluded livestock if applicable, prior benefit, employment, animal care and allocation. BPL/SC/ST/women-headed household are priorities, not automatic approval. Current district intake must be confirmed.", "ta": "துறை தேர்ந்தெடுத்த கிராமம், நடப்பு பிரிவு (தளத்தில் திருநர், திருத்திய அரசிதழில் கிராமப் பெண்கள்), நிலம், குடும்ப கறவை கால்நடை, 100க்கு குறைவான கோழிகள் மற்றும் பொருந்தும் பிற கால்நடை விலக்கு, முந்தைய உதவி, பணி, பராமரிப்பு, ஒதுக்கீட்டை உறுதி செய்யும். BPL/SC/ST/பெண் தலைமை குடும்பம் முன்னுரிமை மட்டும். மாவட்ட விண்ணப்ப காலம் உறுதி தேவை.", "hi": "विभाग चयनित गांव, वर्तमान श्रेणी (पोर्टल ट्रांसजेंडर, संशोधित राजपत्र ग्रामीण महिला), भूमि, परिवार दुधारू पशु, 100 से कम मुर्गियाँ और लागू अन्य पशुधन रोक, पूर्व लाभ, रोजगार, देखभाल और आवंटन जाँचे। BPL/SC/ST/महिला मुखिया परिवार प्राथमिकता हैं, स्वतः स्वीकृति नहीं। जिला आवेदन अवधि पुष्टि जरूरी।"},verifiedOn:"2026-12-30"});

Object.assign(SCOPED_RULE_FIELDS,{"scopeCowOtherAnimals": {"label": {"en": "Applicant has no existing livestock other than permitted poultry", "ta": "அனுமதிக்கப்பட்ட கோழி தவிர விண்ணப்பதாரரிடம் கால்நடை இல்லை", "hi": "अनुमत मुर्गियों के अलावा आवेदक के पास पशुधन नहीं"}, "q": {"en": "Do you already own cattle, goats, sheep or other livestock apart from poultry?", "ta": "கோழிகளைத் தவிர உங்களிடம் ஏற்கெனவே மாடு, ஆடு அல்லது பிற கால்நடைகள் உள்ளனவா?", "hi": "क्या आपके पास मुर्गियों के अलावा पहले से मवेशी, बकरी, भेड़ या अन्य पशुधन है?"}, "scoped": true}});
Object.assign(SCOPED_RULE_SCHEMES["tn-free-milch-cow"],{scopeCowOtherAnimals:"no"});

// Scope accident checks to the affected worker, never claimant age.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeAccidentTNBoard": {
    "label": {
      "en": "Tamil Nadu worker welfare claim",
      "ta": "தமிழ்நாடு தொழிலாளர் நலவாரிய கோரிக்கை",
      "hi": "तमिलनाडु श्रमिक कल्याण दावा"
    },
    "q": {
      "en": "Is this an accident-assistance claim under the Tamil Nadu worker welfare boards?",
      "ta": "இது தமிழ்நாடு தொழிலாளர் நல வாரியத்தின் விபத்து உதவிக்கான கோரிக்கையா?",
      "hi": "क्या यह तमिलनाडु श्रमिक कल्याण बोर्ड के तहत दुर्घटना सहायता का दावा है?"
    },
    "scoped": true
  },
  "scopeAccidentRoute": {
    "label": {
      "en": "Accident assistance claim type",
      "ta": "விபத்து உதவி கோரிக்கை வகை",
      "hi": "दुर्घटना सहायता दावा प्रकार"
    },
    "q": {
      "en": "Which accident assistance are you checking?",
      "ta": "எந்த விபத்து உதவியைச் சரிபார்க்க வேண்டும்?",
      "hi": "आप किस दुर्घटना सहायता की जाँच कर रहे हैं?"
    },
    "scoped": true,
    "options": {
      "ordinaryDeath": {
        "en": "Registered worker accidental death",
        "ta": "பதிவு பெற்ற தொழிலாளரின் விபத்து மரணம்",
        "hi": "पंजीकृत श्रमिक की दुर्घटना मृत्यु"
      },
      "ordinaryDisability": {
        "en": "Registered worker accidental disability",
        "ta": "பதிவு பெற்ற தொழிலாளரின் விபத்து ஊனம்",
        "hi": "पंजीकृत श्रमिक की दुर्घटना दिव्यांगता"
      },
      "worksiteDeath": {
        "en": "Construction worksite accidental death (registered or unregistered)",
        "ta": "கட்டுமானப் பணியிட விபத்து மரணம் (பதிவு பெற்றவர் அல்லது பெறாதவர்)",
        "hi": "निर्माण कार्यस्थल दुर्घटना मृत्यु (पंजीकृत या अपंजीकृत)"
      },
      "worksiteDisability": {
        "en": "Construction worksite accidental disability (registered or unregistered)",
        "ta": "கட்டுமானப் பணியிட விபத்து ஊனம் (பதிவு பெற்றவர் அல்லது பெறாதவர்)",
        "hi": "निर्माण कार्यस्थल दुर्घटना दिव्यांगता (पंजीकृत या अपंजीकृत)"
      },
      "other": {
        "en": "Other or not an accident claim",
        "ta": "வேறு அல்லது விபத்து கோரிக்கை அல்ல",
        "hi": "अन्य या दुर्घटना दावा नहीं"
      }
    }
  },
  "scopeAccidentOrdinaryLive": {
    "label": {
      "en": "Worker had live board registration at event",
      "ta": "விபத்து நேரத்தில் தொழிலாளர் வாரிய பதிவு நடப்பில் இருந்தது",
      "hi": "घटना के समय श्रमिक बोर्ड पंजीकरण सक्रिय"
    },
    "q": {
      "en": "Was the affected worker’s relevant board registration active when the accident occurred?",
      "ta": "விபத்து ஏற்பட்டபோது பாதிக்கப்பட்ட தொழிலாளரின் பொருந்தும் வாரியப் பதிவு நடப்பில் இருந்ததா?",
      "hi": "क्या दुर्घटना के समय प्रभावित श्रमिक का संबंधित बोर्ड पंजीकरण सक्रिय था?"
    },
    "scoped": true
  },
  "scopeAccidentConstructionWork": {
    "label": {
      "en": "Construction worksite accident",
      "ta": "கட்டுமானப் பணியிட விபத்து",
      "hi": "निर्माण कार्यस्थल दुर्घटना"
    },
    "q": {
      "en": "Was the affected person doing construction work and did the accident happen at the construction worksite?",
      "ta": "பாதிக்கப்பட்டவர் கட்டுமானத் தொழிலில் ஈடுபட்டிருந்தாரா, விபத்து கட்டுமானப் பணியிடத்தில் நடந்ததா?",
      "hi": "क्या प्रभावित व्यक्ति निर्माण कार्य में था और दुर्घटना निर्माण कार्यस्थल पर हुई?"
    },
    "scoped": true
  },
  "scopeAccidentJobDisability": {
    "label": {
      "en": "Disability arose during or from employment",
      "ta": "பணியின்போது அல்லது பணியால் விபத்து ஊனம்",
      "hi": "काम के दौरान या काम से दुर्घटना दिव्यांगता"
    },
    "q": {
      "en": "Did the accidental disability arise from the person’s employment or occur during work?",
      "ta": "விபத்து ஊனம் பணியின்போது அல்லது பணியின் காரணமாக ஏற்பட்டதா?",
      "hi": "क्या दुर्घटना से दिव्यांगता काम के कारण या काम के दौरान हुई?"
    },
    "scoped": true
  },
  "scopeAccidentDeathESIPF": {
    "label": {
      "en": "Deceased construction worker not in ESI/PF establishment",
      "ta": "இறந்த கட்டுமானத் தொழிலாளர் ESI/PF நிறுவனத்தில் பணியில் இல்லை",
      "hi": "मृत निर्माण श्रमिक ESI/PF प्रतिष्ठान में कार्यरत नहीं"
    },
    "q": {
      "en": "Was the deceased construction worker employed by an establishment covered by ESI or PF?",
      "ta": "இறந்த கட்டுமானத் தொழிலாளர் ESI அல்லது PF பொருந்தும் நிறுவனத்தில் பணிபுரிந்தாரா?",
      "hi": "क्या मृत निर्माण श्रमिक ESI या PF से आच्छादित प्रतिष्ठान में कार्यरत था?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{"tn-uwwb-accident": {"scopeAccidentTNBoard": "yes"}});
Object.assign(VERIFIED_SCHEMES["tn-uwwb-accident"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state":"tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-uwwb-accident"],verify:["sourceRules"],verification:{"en": "Board verifies ordinary live registration, correct board and accident-intimation forms, or construction worksite Form B/B1 including unregistered workers. Ordinary disability must arise out of employment; construction disability at worksite. ESI/PF establishment exclusion in the construction SOP refers to deceased worker, not automatically the living disability applicant. Death claim uses nominee/heir and death documents; for disability confirm authorized claimant and government medical evidence. Current rate, official approval and deadlines remain board decisions; never delay urgent care.", "ta": "வாரியம் வழக்கமான விபத்துக்கான நடப்பு பதிவு, சரியான படிவங்கள் அல்லது பதிவு பெறாதவர்களையும் உள்ளடக்கிய கட்டுமானப் பணியிட B/B1 படிவங்களை உறுதி செய்யும். வழக்கமான விபத்து ஊனம் பணியால்; கட்டுமான ஊனம் பணியிடத்தில். கட்டுமான SOP ESI/PF விலக்கு இறந்தவருக்கே குறிப்பிடப்பட்டுள்ளது; உயிருடன் உள்ள ஊனமுற்றவரை தானாக விலக்க வேண்டாம். மரண கோரிக்கைக்கு நியமனதாரர்/வாரிசு மற்றும் இறப்பு ஆவணங்கள்; ஊனத்திற்கு அங்கீகரிக்கப்பட்ட விண்ணப்பதாரர், அரசு மருத்துவச் சான்று உறுதி. தொகை, காலம், அனுமதி வாரியத் தீர்வு; அவசர சிகிச்சை தாமதிக்க வேண்டாம்.", "hi": "बोर्ड सामान्य सक्रिय पंजीकरण, सही बोर्ड और दुर्घटना सूचना प्रपत्र या निर्माण कार्यस्थल B/B1, अपंजीकृत सहित, जाँचे। सामान्य दिव्यांगता काम से उत्पन्न; निर्माण दिव्यांगता कार्यस्थल पर। निर्माण SOP का ESI/PF अपवर्जन मृत श्रमिक के लिए है, जीवित दिव्यांग आवेदक स्वतः अपात्र नहीं। मृत्यु दावा नामित/वारिस और मृत्यु प्रमाण; दिव्यांगता के लिए अधिकृत दावेदार व सरकारी चिकित्सा प्रमाण जाँचे। राशि, समय और मंजूरी बोर्ड निर्णय; तत्काल उपचार न टालें।"},verifiedOn:"2026-12-30"});

// Current administering-district marriage routes with unresolved policy differences retained.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeMarriageTNResidence": {
    "label": {
      "en": "Bride has Tamil Nadu residence",
      "ta": "மணமகளுக்கு தமிழ்நாடு குடியிருப்பு",
      "hi": "वधू का तमिलनाडु निवास"
    },
    "q": {
      "en": "Does the bride reside in Tamil Nadu?",
      "ta": "மணமகள் தமிழ்நாட்டில் வசிக்கிறாரா?",
      "hi": "क्या वधू तमिलनाडु में रहती है?"
    },
    "scoped": true
  },
  "scopeWidowDaughter": {
    "label": {
      "en": "Bride is the daughter of a widow",
      "ta": "மணமகள் விதவைத் தாயின் மகள்",
      "hi": "वधू विधवा माँ की बेटी है"
    },
    "q": {
      "en": "Is the bride the daughter of a widow?",
      "ta": "மணமகள் ஒரு விதவைத் தாயின் மகளா?",
      "hi": "क्या वधू विधवा माँ की बेटी है?"
    },
    "scoped": true
  },
  "scopeWidowOneDaughter": {
    "label": {
      "en": "No previous daughter assisted under this scheme",
      "ta": "முந்தைய மகள் இந்த உதவி பெறவில்லை",
      "hi": "पहले किसी बेटी को यह सहायता नहीं मिली"
    },
    "q": {
      "en": "Has another daughter of the widow already received this marriage assistance?",
      "ta": "விதவைத் தாயின் வேறு மகள் ஏற்கெனவே இந்தத் திருமண உதவி பெற்றுள்ளாரா?",
      "hi": "क्या विधवा माँ की किसी अन्य बेटी को यह विवाह सहायता पहले मिल चुकी है?"
    },
    "scoped": true
  },
  "scopeWidowFamilyIncome": {
    "label": {
      "en": "Family annual income up to ₹1.2 lakh",
      "ta": "குடும்ப ஆண்டு வருமானம் ₹1.2 லட்சம் வரை",
      "hi": "परिवार वार्षिक आय ₹1.2 लाख तक"
    },
    "q": {
      "en": "Does the family earn one lakh twenty thousand rupees a year or less?",
      "ta": "குடும்ப ஆண்டு வருமானம் ஒரு லட்சத்து இருபதாயிரம் ரூபாய் அல்லது குறைவா?",
      "hi": "क्या परिवार की वार्षिक आय एक लाख बीस हजार रुपये या कम है?"
    },
    "scoped": true
  },
  "scopeOrphanBride": {
    "label": {
      "en": "Orphan or officially certified destitute bride",
      "ta": "அனாதை அல்லது அரசு ஏற்கும் ஆதரவற்ற மணமகள்",
      "hi": "अनाथ या आधिकारिक रूप से प्रमाणित निराश्रित वधू"
    },
    "q": {
      "en": "Is the bride an orphan, or does she have the officially accepted orphan or destitute recommendation?",
      "ta": "மணமகள் அனாதையா அல்லது அரசு ஏற்கும் ஆதரவற்றோர் பரிந்துரைச் சான்று உள்ளதா?",
      "hi": "क्या वधू अनाथ है या उसके पास स्वीकार्य अनाथ या निराश्रित होने का आधिकारिक अनुशंसा प्रमाण है?"
    },
    "scoped": true
  },
  "scopeMarriagePreWindow": {
    "label": {
      "en": "Pre-marriage application timing",
      "ta": "திருமணத்திற்கு முன் விண்ணப்ப காலம்",
      "hi": "विवाह पूर्व आवेदन समय"
    },
    "q": {
      "en": "When is the application being made in relation to the wedding?",
      "ta": "திருமணத்தைப் பொறுத்து எப்போது விண்ணப்பிக்கிறீர்கள்?",
      "hi": "विवाह के संबंध में आवेदन कब किया जा रहा है?"
    },
    "scoped": true,
    "options": {
      "early": {
        "en": "At least 40 days before the wedding",
        "ta": "திருமணத்திற்கு குறைந்தது 40 நாட்களுக்கு முன்",
        "hi": "विवाह से कम से कम 40 दिन पहले"
      },
      "later": {
        "en": "1–39 days before the wedding; district must confirm late route",
        "ta": "திருமணத்திற்கு 1 முதல் 39 நாட்களுக்கு முன்; தாமத வழி மாவட்ட உறுதி",
        "hi": "विवाह से 1–39 दिन पहले; जिला विलंब मार्ग की पुष्टि करे"
      },
      "after": {
        "en": "Wedding day or after wedding",
        "ta": "திருமண நாள் அல்லது திருமணத்திற்கு பின்",
        "hi": "विवाह का दिन या विवाह के बाद"
      }
    }
  },
  "scopeIntercasteCategories": {
    "label": {
      "en": "Published inter-caste combination",
      "ta": "வெளியிடப்பட்ட கலப்புத் திருமண பிரிவு",
      "hi": "प्रकाशित अंतरजातीय संयोजन"
    },
    "q": {
      "en": "Which published inter-caste combination applies to the married couple?",
      "ta": "திருமணமான தம்பதிக்கு வெளியிடப்பட்ட எந்த கலப்புத் திருமணப் பிரிவு பொருந்துகிறது?",
      "hi": "विवाहित दंपति पर कौन सा प्रकाशित अंतरजातीय संयोजन लागू होता है?"
    },
    "scoped": true,
    "options": {
      "scst": {
        "en": "One spouse SC/ST and the other from a different community",
        "ta": "ஒருவர் SC/ST மற்றவர் வேறு சமூகத்தைச் சேர்ந்தவர்",
        "hi": "एक जीवनसाथी SC/ST और दूसरा अन्य समुदाय"
      },
      "fcbc": {
        "en": "One spouse Forward Community and the other BC/MBC",
        "ta": "ஒருவர் முற்பட்ட வகுப்பு மற்றவர் BC/MBC",
        "hi": "एक जीवनसाथी अग्रणी समुदाय और दूसरा BC/MBC"
      },
      "other": {
        "en": "Neither of these combinations",
        "ta": "இந்த இரு பிரிவுகளும் இல்லை",
        "hi": "इन दोनों में कोई नहीं"
      }
    }
  },
  "scopeIntercasteNatives": {
    "label": {
      "en": "Both spouses Tamil Nadu natives",
      "ta": "இருவரும் தமிழ்நாட்டைச் சேர்ந்த பூர்வீகத்தினர்",
      "hi": "दोनों जीवनसाथी तमिलनाडु के मूल निवासी"
    },
    "q": {
      "en": "Are both spouses natives of Tamil Nadu?",
      "ta": "மணமக்கள் இருவரும் தமிழ்நாட்டைப் பூர்வீகமாகக் கொண்டவர்களா?",
      "hi": "क्या दोनों जीवनसाथी तमिलनाडु के मूल निवासी हैं?"
    },
    "scoped": true
  },
  "scopeIntercasteWithinTwoYears": {
    "label": {
      "en": "Registered marriage within two-year application period",
      "ta": "இரண்டு ஆண்டு விண்ணப்ப காலத்திற்குள் பதிவு செய்யப்பட்ட திருமணம்",
      "hi": "दो वर्ष की आवेदन अवधि में पंजीकृत विवाह"
    },
    "q": {
      "en": "Are you applying after marriage within two years of the wedding date?",
      "ta": "திருமணம் முடிந்து இரண்டு ஆண்டுகளுக்குள் விண்ணப்பிக்கிறீர்களா?",
      "hi": "क्या विवाह के बाद शादी की तारीख से दो वर्ष के भीतर आवेदन कर रहे हैं?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-maniammaiyar-widow-daughter": {
    "scopeMarriageTNResidence": "yes",
    "scopeWidowDaughter": "yes",
    "scopeWidowOneDaughter": "no",
    "scopeWidowFamilyIncome": "yes",
    "scopeAnnanLegalAge": "yes"
  },
  "tn-therasa-orphan-marriage": {
    "scopeMarriageTNResidence": "yes",
    "scopeOrphanBride": "yes",
    "scopeAnnanLegalAge": "yes"
  },
  "tn-intercaste-marriage": {
    "scopeIntercasteNatives": "yes",
    "scopeIntercasteWithinTwoYears": "yes",
    "scopeAnnanLegalAge": "yes"
  }
});
Object.assign(VERIFIED_SCHEMES["tn-maniammaiyar-widow-daughter"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state":"tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-maniammaiyar-widow-daughter"],verify:["sourceRules"],verification:{"en": "Tirupathur current 3 Dec 2026 notice uses ₹1.2 lakh income limit; older Vellore guidance ₹72,000. Social Welfare confirms applicable district rule, widow pension certificate exceptions, one daughter, age and pre-marriage application timing. Basic tier has no educational minimum; degree/diploma higher-tier proof needed. No automatic sanction.", "ta": "திருப்பத்தூர் 3 டிசம்பர் 2026 அறிவிப்பு ₹1.2 லட்சம் வருமான வரம்பு; பழைய வேலூர் விதி ₹72,000. சமூக நலத்துறை மாவட்ட விதி, விதவை ஓய்வூதிய சான்று விதிவிலக்கு, ஒரு மகள், வயது மற்றும் திருமணத்திற்கு முன் விண்ணப்ப காலத்தை உறுதி செய்யும். அடிப்படை திட்டத்திற்கு கல்வி குறைந்தபட்சம் இல்லை; உயர்ந்த தொகைக்கு பட்டம்/பட்டயம் சான்று. தானியங்கி அனுமதி இல்லை.", "hi": "तिरुपथुर 3 दिसंबर 2026 सूचना आय सीमा ₹1.2 लाख; पुरानी वेल्लोर सूचना ₹72,000। समाज कल्याण जिला नियम, विधवा पेंशन प्रमाण अपवाद, एक बेटी, आयु और विवाह पूर्व समय जाँचे। मूल स्तर में न्यूनतम शिक्षा नहीं; उच्च स्तर हेतु डिग्री/डिप्लोमा प्रमाण। स्वतः स्वीकृति नहीं।"},verifiedOn:"2026-12-30"});
Object.assign(VERIFIED_SCHEMES["tn-therasa-orphan-marriage"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state":"tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-therasa-orphan-marriage"],verify:["sourceRules"],verification:{"en": "District officer verifies orphan/destitute proof (parents death certificates or accepted MLA/MP letter), residence, legal marriage age and pre-wedding deadline. Tirupathur says 40 days before; other districts describe late-before-wedding routes, so confirm locally. No income or basic education minimum. Higher tier needs degree/diploma proof. No guaranteed award.", "ta": "மாவட்ட அலுவலர் அனாதை/ஆதரவற்றோர் சான்று (பெற்றோர் இறப்பு சான்றுகள் அல்லது ஏற்ற MLA/MP கடிதம்), குடியிருப்பு, சட்ட வயது, திருமணத்திற்கு முன் காலம் உறுதி. திருப்பத்தூர் 40 நாட்கள்; பிற மாவட்டங்களில் முன்தாமத வழிகள் உள்ளன; உள்ளூரில் உறுதி செய்யவும். வருமானம் அல்லது அடிப்படை கல்வி வரம்பு இல்லை. உயர்ந்த தொகைக்கு பட்டம்/பட்டயம் சான்று. உதவி உறுதி இல்லை.", "hi": "जिला अधिकारी अनाथ/निराश्रित प्रमाण (माता-पिता मृत्यु प्रमाण या मान्य MLA/MP पत्र), निवास, कानूनी आयु और विवाह पूर्व समय जाँचे। तिरुपथुर 40 दिन; अन्य जिलों में विवाह से पहले विलंब मार्ग, स्थानीय पुष्टि करें। आय या मूल शिक्षा सीमा नहीं। उच्च स्तर हेतु डिग्री/डिप्लोमा। लाभ सुनिश्चित नहीं।"},verifiedOn:"2026-12-30"});
Object.assign(VERIFIED_SCHEMES["tn-intercaste-marriage"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state":"tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-intercaste-marriage"],verify:["sourceRules"],verification:{"en": "District verifies the inter-caste certificate, both community and nativity certificates, marriage registration, two-year period and legal ages. Current Tirupathur lower tier lists class 10 pass; older official state guidance differs, so education tier requires explicit office verification, not automatic rejection. No income or upper age ceiling.", "ta": "மாவட்ட அலுவலகம் கலப்புத் திருமண சான்று, இருவரின் சமூக/பூர்வீகச் சான்று, திருமணப் பதிவு, இரண்டு ஆண்டு காலம் மற்றும் சட்ட வயதை உறுதி செய்யும். தற்போதைய திருப்பத்தூர் அடிப்படைத் திட்டம் 10ஆம் வகுப்பு தேர்ச்சி; பழைய மாநில வழிகாட்டல் வேறு; கல்வி வகையை அலுவலகம் உறுதி செய்ய வேண்டும், தானாக நிராகரிக்க வேண்டாம். வருமானம் அல்லது அதிகபட்ச வயது வரம்பு இல்லை.", "hi": "जिला कार्यालय अंतरजातीय प्रमाण, दोनों समुदाय और मूल निवास प्रमाण, विवाह पंजीकरण, दो वर्ष अवधि और कानूनी आयु जाँचे। वर्तमान तिरुपथुर मूल स्तर में कक्षा 10 उत्तीर्ण, पुराना राज्य नियम भिन्न; शिक्षा स्तर की कार्यालय पुष्टि, स्वतः अपात्र नहीं। आय या ऊपरी आयु सीमा नहीं।"},verifiedOn:"2026-12-30"});

// Tamil Nadu maternity co-brand route: no claimant age or prenatal sex inference.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeMRMBSTN": {
    "label": {
      "en": "Tamil Nadu PICME maternity claim",
      "ta": "தமிழ்நாடு PICME மகப்பேறு கோரிக்கை",
      "hi": "तमिलनाडु PICME मातृत्व दावा"
    },
    "q": {
      "en": "Is the mother seeking maternity assistance under Tamil Nadu PICME?",
      "ta": "தாய் தமிழ்நாடு PICME மகப்பேறு உதவியை நாடுகிறாரா?",
      "hi": "क्या माँ तमिलनाडु PICME के तहत मातृत्व सहायता चाहती है?"
    },
    "scoped": true
  },
  "scopeMRMBSAge": {
    "label": {
      "en": "Mother at least 19 years old",
      "ta": "தாய்க்கு 19 வயது நிறைவு",
      "hi": "माँ की उम्र कम से कम 19 वर्ष"
    },
    "q": {
      "en": "Is the mother 19 years old or older?",
      "ta": "தாய்க்கு 19 வயது அல்லது அதற்கு மேற்பட்ட வயதா?",
      "hi": "क्या माँ की उम्र 19 वर्ष या उससे अधिक है?"
    },
    "scoped": true
  },
  "scopeMRMBSGroup": {
    "label": {
      "en": "Officially covered maternity category",
      "ta": "அரசு ஏற்கும் மகப்பேறு பிரிவு",
      "hi": "आधिकारिक पात्र मातृत्व श्रेणी"
    },
    "q": {
      "en": "Which Tamil Nadu maternity benefit category applies to the mother?",
      "ta": "தாய்க்கு தமிழக மகப்பேறு உதவியின் எந்தப் பிரிவு பொருந்தும்?",
      "hi": "माँ पर तमिलनाडु मातृत्व लाभ की कौन सी श्रेणी लागू होती है?"
    },
    "scoped": true,
    "options": {
      "bpl": {
        "en": "BPL status certified by health nurse",
        "ta": "சுகாதார செவிலியர் சான்றளித்த BPL நிலை",
        "hi": "स्वास्थ्य नर्स द्वारा प्रमाणित BPL"
      },
      "farmer": {
        "en": "Covered Farmers Social Security Scheme member",
        "ta": "பொருந்தும் விவசாயிகள் சமூகப் பாதுகாப்புத் திட்ட உறுப்பினர்",
        "hi": "पात्र किसान सामाजिक सुरक्षा योजना सदस्य"
      },
      "refugee": {
        "en": "Sri Lankan Tamil refugee route",
        "ta": "இலங்கைத் தமிழ் அகதி வழி",
        "hi": "श्रीलंकाई तमिल शरणार्थी मार्ग"
      },
      "other": {
        "en": "Other or not yet certified",
        "ta": "வேறு அல்லது இன்னும் சான்று பெறவில்லை",
        "hi": "अन्य या अभी प्रमाणित नहीं"
      }
    }
  },
  "scopeMRMBSBirthOrder": {
    "label": {
      "en": "Pregnancy or delivery covered by district route",
      "ta": "மாவட்ட வழியில் பொருந்தும் கர்ப்பம் அல்லது பிரசவம்",
      "hi": "जिला मार्ग में पात्र गर्भावस्था या प्रसव"
    },
    "q": {
      "en": "Is this the first or second pregnancy/delivery, or a later one?",
      "ta": "இது முதல் அல்லது இரண்டாவது கர்ப்பம் அல்லது பிரசவமா, அல்லது அதற்குப் பிந்தையதா?",
      "hi": "क्या यह पहली या दूसरी गर्भावस्था/प्रसव है, या बाद वाली?"
    },
    "scoped": true,
    "options": {
      "first": {
        "en": "First pregnancy or delivery",
        "ta": "முதல் கர்ப்பம் அல்லது பிரசவம்",
        "hi": "पहली गर्भावस्था या प्रसव"
      },
      "second": {
        "en": "Second pregnancy or delivery",
        "ta": "இரண்டாம் கர்ப்பம் அல்லது பிரசவம்",
        "hi": "दूसरी गर्भावस्था या प्रसव"
      },
      "later": {
        "en": "Later pregnancy or delivery; ask health nurse",
        "ta": "பிந்தைய கர்ப்பம் அல்லது பிரசவம்; சுகாதார செவிலியரிடம் கேட்கவும்",
        "hi": "बाद की गर्भावस्था या प्रसव; स्वास्थ्य नर्स से पूछें"
      }
    }
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{"tn-muthulakshmi-maternity": {"scopeMaternityBeneficiary": "yes", "scopeMRMBSTN": "yes", "scopeMRMBSAge": "yes"}});
Object.assign(VERIFIED_SCHEMES["tn-muthulakshmi-maternity"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state":"tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-muthulakshmi-maternity"],verify:["sourceRules"],verification:{"en": "VHN/UHN verifies BPL certification or special farmer/refugee route, RCH/PICME enrolment and current milestones, approved delivery facility, and first/second delivery restrictions in older guidance versus current non-primi wording. Migrant mothers may need early registration, medical certification and continued residence. PMMVY is co-branded; do not add both benefit totals as separate automatic payments or ask prenatal sex. Never delay care.", "ta": "VHN/UHN சான்றளித்த BPL அல்லது விவசாயி/அகதி வழி, RCH/PICME பதிவு, நடப்பு தவணை நிபந்தனை, அங்கீகரித்த மருத்துவமனை, பழைய முதல்/இரண்டாம் பிரசவ வரம்பு மற்றும் நடப்பு பிந்தைய பிரசவ விதி உறுதி. இடம்பெயர்ந்த தாய்களுக்கு ஆரம்ப பதிவு/மருத்துவச் சான்று/தொடர்ந்த வசிப்பு தேவைப்படலாம். PMMVY இணைத் திட்டம்; இரு தொகையையும் தனித்தனி உறுதியான பணமாகச் சேர்க்க வேண்டாம், பிறப்புக்கு முன் பாலினம் கேட்க வேண்டாம். சிகிச்சை தாமதிக்க வேண்டாம்.", "hi": "VHN/UHN प्रमाणित BPL या किसान/शरणार्थी मार्ग, RCH/PICME पंजीकरण, वर्तमान किश्तें, अनुमोदित प्रसव केंद्र और पुराने प्रथम/द्वितीय प्रसव नियम बनाम वर्तमान बाद के प्रसव भाषा जाँचे। प्रवासी माँ के लिए शीघ्र पंजीकरण, चिकित्सा प्रमाण और निरंतर निवास आवश्यक हो सकते हैं। PMMVY सह-ब्रांडेड है; दोनों कुल लाभ अलग सुनिश्चित भुगतान न जोड़ें, जन्म से पहले लिंग न पूछें। उपचार में देर नहीं।"},verifiedOn:"2026-12-30"});

// Regional beneficiary-specific pre-screening from published government rules.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeGoaMarriage": {
    "label": {
      "en": "Married woman aged 18–45",
      "ta": "18–45 வயது திருமணமான பெண்",
      "hi": "18–45 वर्ष की विवाहित महिला"
    },
    "q": {
      "en": "Is the woman seeking this benefit married and aged 18 to 45?",
      "ta": "இந்த உதவி பெறும் பெண் திருமணமானவரா, வயது 18 முதல் 45 வரை உள்ளதா?",
      "hi": "क्या लाभ माँगने वाली महिला विवाहित और 18 से 45 वर्ष की है?"
    },
    "scoped": true
  },
  "scopeGoaMarriageTime": {
    "label": {
      "en": "Civil registration within one year",
      "ta": "ஓராண்டிற்குள் சட்டத் திருமணப் பதிவு",
      "hi": "सिविल पंजीकरण एक वर्ष के भीतर"
    },
    "q": {
      "en": "Was her civil marriage registered within the past year?",
      "ta": "அவரது சட்டத் திருமணப் பதிவு கடந்த ஓராண்டிற்குள் நடந்ததா?",
      "hi": "क्या उनका सिविल विवाह पंजीकरण पिछले एक वर्ष के भीतर हुआ?"
    },
    "scoped": true
  },
  "scopeGoaLaxmiRoute": {
    "label": {
      "en": "Goa Laadli Laxmi route",
      "ta": "கோவா லாட்லி லட்சுமி வழி",
      "hi": "गोवा लाडली लक्ष्मी मार्ग"
    },
    "q": {
      "en": "Which route applies to this woman?",
      "ta": "இந்தப் பெண்ணுக்கு எந்த வழி பொருந்தும்?",
      "hi": "इस महिला पर कौन सा मार्ग लागू है?"
    },
    "scoped": true,
    "options": {
      "bornGoa": {
        "en": "Born in Goa, ordinary route",
        "ta": "கோவாவில் பிறந்தவர், சாதாரண வழி",
        "hi": "गोवा में जन्म, सामान्य मार्ग"
      },
      "bornOutside": {
        "en": "Born outside Goa, ordinary route",
        "ta": "கோவாவுக்கு வெளியே பிறந்தவர், சாதாரண வழி",
        "hi": "गोवा के बाहर जन्म, सामान्य मार्ग"
      },
      "exception": {
        "en": "Parent documents unavailable, orphan or Tillari rehabilitation; official review",
        "ta": "பெற்றோர் சான்று இல்லை, அனாதை அல்லது Tillari மறுவாழ்வு; அரசு ஆய்வு",
        "hi": "अभिभावक दस्तावेज अनुपलब्ध, अनाथ या Tillari पुनर्वास; सरकारी जाँच"
      }
    }
  },
  "scopeGoa15Years": {
    "label": {
      "en": "Applicant Goa residence 15 years",
      "ta": "பெண் 15 ஆண்டு கோவாவில் வசிப்பு",
      "hi": "आवेदिका 15 वर्ष गोवा निवास"
    },
    "q": {
      "en": "Has she lived in Goa for the past 15 years?",
      "ta": "அவர் கடந்த 15 ஆண்டுகள் கோவாவில் வசித்தாரா?",
      "hi": "क्या वह पिछले 15 वर्षों से गोवा में रहती हैं?"
    },
    "scoped": true
  },
  "scopeGoaParentRoute": {
    "label": {
      "en": "One qualifying parent",
      "ta": "பொருந்தும் ஒரு பெற்றோர்",
      "hi": "एक पात्र अभिभावक"
    },
    "q": {
      "en": "Was either parent born in Goa and resident there for 15 years, or resident there for 25 years?",
      "ta": "ஒரு பெற்றோர் கோவாவில் பிறந்து 15 ஆண்டுகள் அங்கு வசித்தாரா, அல்லது 25 ஆண்டுகள் அங்கு வசித்தாரா?",
      "hi": "क्या कोई एक अभिभावक गोवा में जन्मा और 15 वर्ष वहीं रहा, या 25 वर्ष वहाँ रहा?"
    },
    "scoped": true
  },
  "scopeGoaParentIncome": {
    "label": {
      "en": "Combined parental income up to ₹3 lakh",
      "ta": "பெற்றோர் கூட்டு வருமானம் ₹3 லட்சம் வரை",
      "hi": "संयुक्त अभिभावक आय ₹3 लाख तक"
    },
    "q": {
      "en": "Was the mother and father’s combined income last financial year ₹3 lakh or less?",
      "ta": "கடந்த நிதியாண்டில் தாய் தந்தையின் மொத்த வருமானம் ₹3 லட்சம் அல்லது குறைவா?",
      "hi": "क्या पिछले वित्त वर्ष में माता-पिता की संयुक्त आय ₹3 लाख या कम थी?"
    },
    "scoped": true
  },
  "scopeGoaSchool7": {
    "label": {
      "en": "Seven continuous years of Goa education",
      "ta": "கோவாவில் தொடர்ச்சியான 7 ஆண்டு கல்வி",
      "hi": "गोवा में लगातार सात वर्ष शिक्षा"
    },
    "q": {
      "en": "Did she study in Goa for at least seven continuous years?",
      "ta": "அவர் கோவாவில் குறைந்தது 7 ஆண்டுகள் தொடர்ந்து படித்தாரா?",
      "hi": "क्या उसने गोवा में कम से कम सात वर्ष लगातार पढ़ाई की?"
    },
    "scoped": true
  },
  "scopePalanharResidence": {
    "label": {
      "en": "Child and caregiver Rajasthan residence",
      "ta": "குழந்தை, பாதுகாவலர் ராஜஸ்தான் வசிப்பு",
      "hi": "बच्चा और पालक राजस्थान निवास"
    },
    "q": {
      "en": "Have both child and caregiver lived in Rajasthan for at least three years?",
      "ta": "குழந்தையும் பாதுகாவலரும் ராஜஸ்தானில் குறைந்தது மூன்று ஆண்டுகள் வசித்தார்களா?",
      "hi": "क्या बच्चा और पालक दोनों कम से कम तीन वर्ष से राजस्थान में रहे हैं?"
    },
    "scoped": true
  },
  "scopePalanharCategory": {
    "label": {
      "en": "Official child protection category",
      "ta": "அரசு அங்கீகரிக்கும் குழந்தை பாதுகாப்புப் பிரிவு",
      "hi": "सरकारी बाल संरक्षण श्रेणी"
    },
    "q": {
      "en": "Is the child an orphan or in another Palanhar family situation recognized by Social Welfare?",
      "ta": "குழந்தை அனாதையா அல்லது சமூக நலத்துறை ஏற்கும் வேறு பாலன்ஹார் குடும்ப நிலையா?",
      "hi": "क्या बच्चा अनाथ है या समाज कल्याण की मान्य पालनहार परिवार श्रेणी में है?"
    },
    "scoped": true
  },
  "scopePalanharAge": {
    "label": {
      "en": "Child’s age range",
      "ta": "குழந்தையின் வயதுப் பிரிவு",
      "hi": "बच्चे की आयु श्रेणी"
    },
    "q": {
      "en": "How old is the child receiving the support?",
      "ta": "உதவி பெறும் குழந்தையின் வயது என்ன?",
      "hi": "सहायता पाने वाले बच्चे की उम्र कितनी है?"
    },
    "scoped": true,
    "options": {
      "under2": {
        "en": "Under 2 years",
        "ta": "2 வயதிற்குக் கீழ்",
        "hi": "2 वर्ष से कम"
      },
      "two5": {
        "en": "2 to 5 years",
        "ta": "2 முதல் 5 வயது",
        "hi": "2 से 5 वर्ष"
      },
      "six17": {
        "en": "6 to 17 years",
        "ta": "6 முதல் 17 வயது",
        "hi": "6 से 17 वर्ष"
      },
      "adult": {
        "en": "18 years or older",
        "ta": "18 வயது அல்லது அதற்கு மேல்",
        "hi": "18 वर्ष या अधिक"
      }
    }
  },
  "scopePalanharIncome": {
    "label": {
      "en": "Caregiver household income below ₹1.2 lakh",
      "ta": "பாதுகாவலர் குடும்ப வருமானம் ₹1.2 லட்சத்திற்குக் கீழ்",
      "hi": "पालक परिवार आय ₹1.2 लाख से कम"
    },
    "q": {
      "en": "What is the caregiver household’s annual income range?",
      "ta": "பாதுகாவலர் குடும்பத்தின் ஆண்டு வருமான வரம்பு என்ன?",
      "hi": "पालक परिवार की वार्षिक आय किस सीमा में है?"
    },
    "scoped": true,
    "options": {
      "below": {
        "en": "Below ₹1.2 lakh",
        "ta": "₹1.2 லட்சத்திற்குக் கீழ்",
        "hi": "₹1.2 लाख से कम"
      },
      "equal": {
        "en": "Exactly ₹1.2 lakh; verify category",
        "ta": "சரியாக ₹1.2 லட்சம்; பிரிவை உறுதி",
        "hi": "ठीक ₹1.2 लाख; श्रेणी जाँचें"
      },
      "above": {
        "en": "Above ₹1.2 lakh",
        "ta": "₹1.2 லட்சத்திற்கு மேல்",
        "hi": "₹1.2 लाख से अधिक"
      }
    }
  },
  "scopePalanharAttendance": {
    "label": {
      "en": "Age-appropriate Anganwadi or school attendance",
      "ta": "வயதுக்கேற்ற அங்கன்வாடி அல்லது பள்ளி பதிவு",
      "hi": "आयु के अनुसार आंगनवाड़ी या स्कूल"
    },
    "q": {
      "en": "Is the child enrolled in Anganwadi (age 2–5) or school (age 6–17), as appropriate?",
      "ta": "வயதுக்கேற்ப குழந்தை அங்கன்வாடி (2–5) அல்லது பள்ளியில் (6–17) சேர்ந்துள்ளதா?",
      "hi": "क्या बच्चा आयु अनुसार आंगनवाड़ी (2–5) या स्कूल (6–17) में दर्ज है?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "ga-laadli-laxmi": {
    "scopeGoaMarriage": "yes",
    "scopeGoaMarriageTime": "yes"
  },
  "rj-palanhar": {
    "scopePalanharResidence": "yes",
    "scopePalanharCategory": "yes"
  }
});
Object.assign(VERIFIED_SCHEMES["ga-laadli-laxmi"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state": "goa"},profileChecks:SCOPED_RULE_SCHEMES["ga-laadli-laxmi"],verify:["sourceRules"],verification:{"en": "Goa WCD verifies marriage registration, residence and education records, parents’ qualifying route and previous financial year combined parental income. Gazette August 2025 and October 2026 scheme booklet: apply within one year; older 2024 charter says six months, so request current confirmation promptly. Exceptions including deceased parents, missing parent records and Tillari rehabilitation go through official review. No guaranteed sanction.", "ta": "கோவா WCD திருமணப் பதிவு, வசிப்பு/கல்வி, பெற்றோர் வழி, முந்தைய நிதியாண்டு கூட்டு வருமானம் உறுதி. 2025 அரசிதழ் மற்றும் அக்டோபர் 2026 தொகுப்பு: ஓராண்டு; பழைய 2024 சாசனம் 6 மாதம், நடப்பு காலத்தை உடனே உறுதி. இறந்த பெற்றோர், பெற்றோர் சான்று இல்லை, Tillari மறுவாழ்வு விதிவிலக்குக்கு அரசு ஆய்வு. உதவி உறுதி இல்லை.", "hi": "गोवा WCD विवाह पंजीकरण, निवास/शिक्षा, अभिभावक मार्ग और पिछले वित्त वर्ष की संयुक्त अभिभावक आय जाँचे। 2025 राजपत्र और अक्टूबर 2026 पुस्तिका: एक वर्ष; पुराना 2024 चार्टर छह महीने, वर्तमान समय तुरंत पुष्टि करें। मृत माता-पिता, दस्तावेज अनुपलब्ध और Tillari पुनर्वास का अपवाद सरकारी जाँच। स्वीकृति सुनिश्चित नहीं।"},verifiedOn:"2026-12-30"});
Object.assign(VERIFIED_SCHEMES["rj-palanhar"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state": "rajasthan"},profileChecks:SCOPED_RULE_SCHEMES["rj-palanhar"],verify:["sourceRules"],verification:{"en": "Social Justice officer verifies recognized child category, caregiver/child residence and income, age, category-specific maximum children, and Anganwadi/school enrolment and annual renewal. Some older category orders use income strictly below ₹1.2 lakh, while general guidance says no more than ₹1.2 lakh; equality needs official review. Do not infer child facts from caregiver age or ask health/justice details. Current rate and proof requirements require confirmation.", "ta": "சமூக நீதி அலுவலர் குழந்தைப் பிரிவு, பாதுகாவலர்/குழந்தை வசிப்பு, வருமானம், வயது, பிரிவு குழந்தை எண்ணிக்கை, அங்கன்வாடி/பள்ளி மற்றும் ஆண்டு புதுப்பிப்பு உறுதி. பழைய சில பிரிவுகள் ₹1.2 லட்சத்திற்குக் கீழ்; பொதுவிதி ₹1.2 லட்சம் வரை. சமமாக இருந்தால் அரசு ஆய்வு. பாதுகாவலர் வயதால் குழந்தை நிலை ஊகிக்க வேண்டாம்; மருத்துவ அல்லது நீதித்துறை விவரம் கேட்க வேண்டாம். நடப்பு தொகை/ஆவணத்தை உறுதி.", "hi": "सामाजिक न्याय अधिकारी बाल श्रेणी, पालक/बच्चे का निवास, आय, उम्र, श्रेणीवार बच्चों की सीमा, आंगनवाड़ी/स्कूल और वार्षिक नवीनीकरण जाँचे। कुछ पुराने श्रेणी आदेश ₹1.2 लाख से कम, सामान्य निर्देश ₹1.2 लाख तक; बराबर आय की सरकारी पुष्टि। पालक की उम्र से बच्चे की उम्र न मानें, स्वास्थ्य/न्याय विवरण न पूछें। वर्तमान राशि व प्रमाण की पुष्टि।"},verifiedOn:"2026-12-30"});

// Conservative widow-remarriage and disability maintenance routes, preserving disputed boundaries.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeRemarriageWidow": {
    "label": {
      "en": "Widow remarriage",
      "ta": "விதவை மறுமணம்",
      "hi": "विधवा पुनर्विवाह"
    },
    "q": {
      "en": "Is the bride a widow who is remarrying?",
      "ta": "மணமகள் மறுமணம் செய்யும் விதவையா?",
      "hi": "क्या वधू पुनर्विवाह करने वाली विधवा है?"
    },
    "scoped": true
  },
  "scopeRemarriageGroomFirst": {
    "label": {
      "en": "Groom’s first marriage",
      "ta": "மணமகனின் முதல் திருமணம்",
      "hi": "वर का पहला विवाह"
    },
    "q": {
      "en": "Is this the groom’s first marriage?",
      "ta": "இது மணமகனின் முதல் திருமணமா?",
      "hi": "क्या यह वर का पहला विवाह है?"
    },
    "scoped": true
  },
  "scopeRemarriageBrideAge": {
    "label": {
      "en": "Bride age at remarriage",
      "ta": "மறுமணத்தில் மணமகளின் வயது",
      "hi": "पुनर्विवाह पर वधू की आयु"
    },
    "q": {
      "en": "What is the widow bride’s age at remarriage?",
      "ta": "மறுமணத்தின் போது விதவை மணமகளின் வயது என்ன?",
      "hi": "पुनर्विवाह के समय विधवा वधू की आयु क्या है?"
    },
    "scoped": true,
    "options": {
      "under18": {
        "en": "Under 18",
        "ta": "18 வயதிற்குக் கீழ்",
        "hi": "18 से कम"
      },
      "eighteen19": {
        "en": "18–19; verify district rule",
        "ta": "18–19; மாவட்ட விதியை உறுதி",
        "hi": "18–19; जिला नियम जाँचें"
      },
      "twentyPlus": {
        "en": "20 or older",
        "ta": "20 அல்லது அதற்கு மேல்",
        "hi": "20 या अधिक"
      }
    }
  },
  "scopeRemarriageGroomAge": {
    "label": {
      "en": "Groom age at marriage",
      "ta": "திருமணத்தில் மணமகன் வயது",
      "hi": "विवाह पर वर की आयु"
    },
    "q": {
      "en": "What is the groom’s age at the marriage?",
      "ta": "திருமணத்தின் போது மணமகனின் வயது என்ன?",
      "hi": "विवाह के समय वर की आयु क्या है?"
    },
    "scoped": true,
    "options": {
      "under21": {
        "en": "Under 21",
        "ta": "21 வயதிற்குக் கீழ்",
        "hi": "21 से कम"
      },
      "twentyone39": {
        "en": "21–39",
        "ta": "21–39",
        "hi": "21–39"
      },
      "forty": {
        "en": "40; verify district rule",
        "ta": "40; மாவட்ட விதியை உறுதி",
        "hi": "40; जिला नियम जाँचें"
      },
      "over40": {
        "en": "Older than 40",
        "ta": "40 வயதிற்கு மேல்",
        "hi": "40 से अधिक"
      }
    }
  },
  "scopeRemarriageWindow": {
    "label": {
      "en": "Application within six months after remarriage",
      "ta": "மறுமணத்திற்கு பின் ஆறு மாதத்துக்குள்",
      "hi": "पुनर्विवाह के छह महीने के भीतर"
    },
    "q": {
      "en": "When did the remarriage take place?",
      "ta": "மறுமணம் எப்போது நடந்தது?",
      "hi": "पुनर्विवाह कब हुआ?"
    },
    "scoped": true,
    "options": {
      "within": {
        "en": "Within past six months",
        "ta": "கடந்த ஆறு மாதத்துக்குள்",
        "hi": "पिछले छह महीने के भीतर"
      },
      "future": {
        "en": "Not yet married; confirm application timing",
        "ta": "இன்னும் மறுமணம் ஆகவில்லை; விண்ணப்ப காலம் உறுதி",
        "hi": "अभी विवाह नहीं; आवेदन समय जाँचें"
      },
      "late": {
        "en": "More than six months ago",
        "ta": "ஆறு மாதங்களுக்கு முன்பே",
        "hi": "छह महीने से अधिक पहले"
      }
    }
  },
  "scopeMaintTN": {
    "label": {
      "en": "Tamil Nadu maintenance allowance route",
      "ta": "தமிழ்நாடு பராமரிப்பு உதவி வழி",
      "hi": "तमिलनाडु देखभाल भत्ता मार्ग"
    },
    "q": {
      "en": "Is the beneficiary seeking the Tamil Nadu disability maintenance allowance?",
      "ta": "பயனாளி தமிழ்நாடு மாற்றுத்திறன் பராமரிப்பு உதவியை நாடுகிறாரா?",
      "hi": "क्या लाभार्थी तमिलनाडु दिव्यांग देखभाल भत्ता चाहता है?"
    },
    "scoped": true
  },
  "scopeMaintCertificate": {
    "label": {
      "en": "Official disability certification",
      "ta": "அரசு மாற்றுத்திறன் சான்று",
      "hi": "सरकारी दिव्यांग प्रमाण"
    },
    "q": {
      "en": "Does the beneficiary have an official disability certificate?",
      "ta": "பயனாளிக்கு அரசு மாற்றுத்திறன் சான்று உள்ளதா?",
      "hi": "क्या लाभार्थी के पास सरकारी दिव्यांग प्रमाणपत्र है?"
    },
    "scoped": true
  },
  "scopeMaintGroup": {
    "label": {
      "en": "Certified maintenance allowance category",
      "ta": "சான்றளிக்கப்பட்ட பராமரிப்பு உதவிப் பிரிவு",
      "hi": "प्रमाणित देखभाल भत्ता श्रेणी"
    },
    "q": {
      "en": "Which maintenance category is on the official certificate or identified by the district officer?",
      "ta": "அரசு சான்று அல்லது மாவட்ட அலுவலர் கூறிய பராமரிப்பு உதவிப் பிரிவு எது?",
      "hi": "सरकारी प्रमाणपत्र या जिला अधिकारी ने कौन सी देखभाल श्रेणी बताई है?"
    },
    "scoped": true,
    "options": {
      "intellectual": {
        "en": "Intellectual disability",
        "ta": "அறிவுசார் மாற்றுத்திறன்",
        "hi": "बौद्धिक दिव्यांगता"
      },
      "dystrophyLeprosy": {
        "en": "Muscular dystrophy or leprosy",
        "ta": "தசைச்சிதைவு அல்லது தொழுநோய்",
        "hi": "मस्कुलर डिस्ट्रॉफी या कुष्ठ"
      },
      "autism": {
        "en": "Autism",
        "ta": "ஆட்டிசம்",
        "hi": "ऑटिज्म"
      },
      "state40": {
        "en": "Other listed state 40% group: Parkinson’s, spinal cord injury, multiple sclerosis",
        "ta": "மாநில 40% பிரிவு: பார்கின்சன், முதுகுத்தண்டு காயம், மல்டிபிள் ஸ்க்ளீரோசிஸ்",
        "hi": "राज्य की अन्य 40% श्रेणी: पार्किंसन, रीढ़ की चोट, मल्टीपल स्क्लेरोसिस"
      },
      "severe": {
        "en": "Severe locomotor disability or cerebral palsy",
        "ta": "கடுமையான இயக்கக் குறைபாடு அல்லது மூளை முடக்குவாதம்",
        "hi": "गंभीर चलन दिव्यांगता या सेरेब्रल पाल्सी"
      },
      "other": {
        "en": "Another or uncertain category; ask district officer",
        "ta": "வேறு அல்லது உறுதி இல்லை; மாவட்ட அலுவலரிடம் கேளுங்கள்",
        "hi": "अन्य या अनिश्चित श्रेणी; जिला अधिकारी से पूछें"
      }
    }
  },
  "scopeMaint40": {
    "label": {
      "en": "Certified percentage compared with 40%",
      "ta": "சான்று சதவீதம் 40% உடன் ஒப்பீடு",
      "hi": "प्रमाणित प्रतिशत 40% से तुलना"
    },
    "q": {
      "en": "Is the officially certified disability percentage below, exactly or above 40%?",
      "ta": "அரசு சான்றில் மாற்றுத்திறன் சதவீதம் 40%க்குக் கீழா, சமமா, மேலா?",
      "hi": "सरकारी प्रमाण में दिव्यांगता 40% से कम, बराबर या अधिक है?"
    },
    "scoped": true,
    "options": {
      "below": {
        "en": "Below 40%",
        "ta": "40%க்குக் கீழ்",
        "hi": "40% से कम"
      },
      "equal": {
        "en": "Exactly 40%; official review",
        "ta": "சரியாக 40%; அரசு ஆய்வு",
        "hi": "ठीक 40%; सरकारी जाँच"
      },
      "above": {
        "en": "Above 40%",
        "ta": "40%க்கு மேல்",
        "hi": "40% से अधिक"
      }
    }
  },
  "scopeMaint75": {
    "label": {
      "en": "Certified percentage compared with 75%",
      "ta": "சான்று சதவீதம் 75% உடன் ஒப்பீடு",
      "hi": "प्रमाणित प्रतिशत 75% से तुलना"
    },
    "q": {
      "en": "Is the officially certified disability percentage below, exactly or above 75%?",
      "ta": "அரசு சான்றில் மாற்றுத்திறன் சதவீதம் 75%க்குக் கீழா, சமமா, மேலா?",
      "hi": "सरकारी प्रमाण में दिव्यांगता 75% से कम, बराबर या अधिक है?"
    },
    "scoped": true,
    "options": {
      "below": {
        "en": "Below 75%",
        "ta": "75%க்குக் கீழ்",
        "hi": "75% से कम"
      },
      "equal": {
        "en": "Exactly 75%; official review",
        "ta": "சரியாக 75%; அரசு ஆய்வு",
        "hi": "ठीक 75%; सरकारी जाँच"
      },
      "above": {
        "en": "Above 75%",
        "ta": "75%க்கு மேல்",
        "hi": "75% से अधिक"
      }
    }
  },
  "scopeMaintRevenue": {
    "label": {
      "en": "No revenue-department disability allowance",
      "ta": "வருவாய்த்துறை மாற்றுத்திறன் உதவி இல்லை",
      "hi": "राजस्व विभाग दिव्यांग भत्ता नहीं"
    },
    "q": {
      "en": "Is the beneficiary currently receiving the revenue department disability allowance?",
      "ta": "பயனாளி தற்போது வருவாய்த்துறை மாற்றுத்திறன் உதவியை பெறுகிறாரா?",
      "hi": "क्या लाभार्थी अभी राजस्व विभाग का दिव्यांग भत्ता पा रहा है?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "tn-dharmambal-remarriage": {
    "scopeMarriageTNResidence": "yes",
    "scopeRemarriageWidow": "yes",
    "scopeRemarriageGroomFirst": "yes"
  },
  "tn-disability-maintenance": {
    "scopeMaintTN": "yes",
    "scopeMaintCertificate": "yes"
  }
});
Object.assign(VERIFIED_SCHEMES["tn-dharmambal-remarriage"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state":"tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-dharmambal-remarriage"],verify:["sourceRules"],verification:{"en": "Current Chengalpattu district says bride 20 but also 18, groom no more than 40 and first marriage, e-Sevai within six months after remarriage. Bride 18–19 or groom exactly 40 requires confirmation with DSWO; no upper bride age or income cap and no basic educational minimum. Higher degree/diploma proof applies only to higher tier. No guaranteed award.", "ta": "செங்கல்பட்டு நடப்பு பக்கம் மணமகள் 20 என்றும் 18 என்றும், மணமகன் 40க்குள் மற்றும் முதல் திருமணம்; மறுமணத்திற்கு பின் 6 மாதத்துக்குள் e-Sevai. மணமகள் 18–19 அல்லது மணமகன் 40 என்றால் DSWO உறுதி. மணமகளுக்கு அதிகபட்ச வயது, வருமானம், அடிப்படை கல்வி வரம்பில்லை; உயர்ந்த தொகைக்கு மட்டும் பட்டம்/பட்டயச் சான்று. உதவி உறுதி இல்லை.", "hi": "वर्तमान चेंगलपट्टू में वधू 20 और 18 दोनों, वर अधिकतम 40 व पहला विवाह, पुनर्विवाह के छह माह में ई-सेवई। वधू 18–19 या वर ठीक 40 पर DSWO पुष्टि। वधू की अधिकतम आयु, आय, मूल शिक्षा सीमा नहीं; उच्च स्तर के लिए डिग्री/डिप्लोमा। स्वीकृति सुनिश्चित नहीं।"},verifiedOn:"2026-12-30"});
Object.assign(VERIFIED_SCHEMES["tn-disability-maintenance"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state":"tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-disability-maintenance"],verify:["sourceRules"],verification:{"en": "State 2025–26 policy table uses thresholds at least 40% for specified groups and 75% for severe category. Erode December 2026 lists strictly above 40/75 for its groups. Exactly 40 or 75 and other categories need official confirmation, not a guessed denial. District lists other revenue disability allowance exclusion for intellectual, dystrophy/leprosy and severe categories, not explicitly for autism; verify any overlap and medical certificate. No general income ceiling.", "ta": "மாநில 2025–26 அட்டவணை சில பிரிவுக்கு 40% அல்லது மேல், கடுமையான பிரிவு 75% அல்லது மேல். ஈரோடு டிசம்பர் 2026 பக்கம் 40/75க்கு மேலென்று கூறுகிறது. சமமாக இருந்தால் அல்லது வேறு பிரிவு என்றால் அரசு உறுதி; ஊக மறுப்பு இல்லை. அறிவுசார், தசைச்சிதைவு/தொழுநோய், கடுமையான பிரிவுக்கு வருவாய் உதவி விலக்கு; ஆட்டிசத்திற்கு தெளிவில்லை. இரட்டை உதவி மற்றும் மருத்துவச் சான்று உறுதி; வருமான வரம்பில்லை.", "hi": "राज्य 2025–26 तालिका निर्दिष्ट समूह ≥40%, गंभीर श्रेणी ≥75%; ईरोड दिसंबर 2026 में >40/75। ठीक 40 या 75 तथा दूसरी श्रेणी में सरकारी पुष्टि, अनुमानित अस्वीकृति नहीं। बौद्धिक, डिस्ट्रॉफी/कुष्ठ, गंभीर श्रेणी में राजस्व भत्ता का निषेध; ऑटिज्म में स्पष्ट नहीं। ओवरलैप और चिकित्सा प्रमाण जाँचें; सामान्य आय सीमा नहीं।"},verifiedOn:"2026-12-30"});

// NATS ordinary enrollment is distinct from individual vacancy assessment.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeNATSQualification": {
    "label": {
      "en": "NATS qualification route",
      "ta": "NATS கல்வித் தகுதி வழி",
      "hi": "NATS योग्यता मार्ग"
    },
    "q": {
      "en": "Have you completed an eligible degree or diploma, or are you in a sandwich course?",
      "ta": "தகுதியான பட்டம் அல்லது பட்டயம் முடித்தீர்களா, அல்லது சாண்ட்விச் படிப்பில் உள்ளீர்களா?",
      "hi": "क्या पात्र डिग्री/डिप्लोमा पूरा किया है या सैंडविच पाठ्यक्रम में हैं?"
    },
    "scoped": true,
    "options": {
      "passed": {
        "en": "Completed degree/diploma/vocational qualification",
        "ta": "பட்டம்/பட்டயம்/தொழிற்கல்வித் தகுதி முடித்தவர்",
        "hi": "डिग्री/डिप्लोमा/व्यावसायिक योग्यता पूरी"
      },
      "sandwich": {
        "en": "Institution-approved sandwich course",
        "ta": "கல்வி நிறுவனம் அங்கீகரித்த சாண்ட்விச் படிப்பு",
        "hi": "संस्थान अनुमोदित सैंडविच पाठ्यक्रम"
      },
      "notYet": {
        "en": "Still studying, not passed yet",
        "ta": "இன்னும் படிக்கிறேன்; முடிக்கவில்லை",
        "hi": "अभी पढ़ रहा/रही हूँ, उत्तीर्ण नहीं"
      }
    }
  },
  "scopeNATSWithin5": {
    "label": {
      "en": "Qualification completed within five years",
      "ta": "ஐந்தாண்டுக்குள் படிப்பு முடித்தவர்",
      "hi": "पिछले पाँच वर्षों में योग्यता"
    },
    "q": {
      "en": "Did you pass the qualifying course within the last five years?",
      "ta": "தகுதிப் படிப்பை கடந்த ஐந்து ஆண்டுகளுக்குள் முடித்தீர்களா?",
      "hi": "क्या आपने पात्र पाठ्यक्रम पिछले पाँच वर्षों के भीतर उत्तीर्ण किया?"
    },
    "scoped": true
  },
  "scopeNATSPrevious": {
    "label": {
      "en": "No previous apprenticeship outside sandwich training",
      "ta": "சாண்ட்விச் தவிர முந்தைய பயிற்சி இல்லை",
      "hi": "सैंडविच के अलावा पिछली अप्रेंटिसशिप नहीं"
    },
    "q": {
      "en": "Have you already completed or started a formal apprenticeship, excluding sandwich-course training?",
      "ta": "சாண்ட்விச் படிப்பு பயிற்சியைத் தவிர ஏற்கனவே முறையான தொழிற்பயிற்சி முடித்தீர்களா அல்லது தொடங்கியுள்ளீர்களா?",
      "hi": "सैंडविच प्रशिक्षण छोड़कर पहले औपचारिक अप्रेंटिसशिप पूरी या शुरू की है?"
    },
    "scoped": true
  },
  "scopeNATSExperience": {
    "label": {
      "en": "Less than one year after qualification",
      "ta": "படிப்பு முடிந்தபின் ஓராண்டுக்கும் குறைவான அனுபவம்",
      "hi": "योग्यता के बाद एक वर्ष से कम अनुभव"
    },
    "q": {
      "en": "After completing that qualification, have you had training or job experience for one year or more?",
      "ta": "அந்தப் படிப்பு முடிந்த பிறகு ஓராண்டு அல்லது அதற்கு மேல் பயிற்சி அல்லது வேலை அனுபவம் உள்ளதா?",
      "hi": "उस योग्यता के बाद एक वर्ष या अधिक प्रशिक्षण या नौकरी का अनुभव है?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{"national-apprenticeship-nats":{}});
Object.assign(VERIFIED_SCHEMES["national-apprenticeship-nats"],{browseOnly:false,scopedScreening:true,criteria:{},profileChecks:SCOPED_RULE_SCHEMES["national-apprenticeship-nats"],verify:["sourceRules"],verification:{"en": "NATS 2.0 ordinary pass-out registration: Ministry of Education relaxation letter 12 June 2023 permits degree/diploma pass-outs within five years of qualifying and joining; an individual vacancy may require a shorter date window or specific stream/mode/age/marks. Student registration asks previous formal apprenticeship (except sandwich training) and one year or more experience; the rule addresses post-qualification training/job experience. Sandwich students contact institution, do not infer passage from current occupation. NATS portal registration is not a vacancy selection, offer, stipend guarantee or permanent job.", "ta": "NATS 2.0 சாதாரண முடித்தவர் பதிவு: 12 ஜூன் 2023 கல்வி அமைச்சகக் கடிதம் படிப்பு முடித்ததிலிருந்து பயிற்சி சேர்வது ஐந்தாண்டுக்குள். தனி அறிவிப்பு குறுகிய காலம், பாடப்பிரிவு/முறை/வயது/மதிப்பெண் கோரலாம். முந்தைய முறையான பயிற்சி (சாண்ட்விச் தவிர), படிப்பு முடிந்தபின் ஓராண்டு அனுபவம் சரிபார்க்கப்படும். சாண்ட்விச் மாணவர் கல்வி நிறுவனத்தை அணுகவும். பதிவு மட்டும் பணிவாய்ப்பு தேர்வு, உதவித்தொகை உறுதி அல்லது நிரந்தர வேலை அல்ல.", "hi": "NATS 2.0 सामान्य उत्तीर्ण पंजीकरण: शिक्षा मंत्रालय 12 जून 2023 पत्र में योग्यता और प्रशिक्षण में शामिल होने तक पाँच वर्ष। अलग रिक्ति में कम समय, विषय/मोड/आयु/अंक हो सकते हैं। पूर्व औपचारिक अप्रेंटिसशिप (सैंडविच छोड़कर), योग्यता के बाद एक वर्ष अनुभव की जाँच। सैंडविच छात्र संस्थान से संपर्क करें। पंजीकरण रिक्ति चयन, ऑफर, वजीफे या स्थायी नौकरी की गारंटी नहीं।"},verifiedOn:"2026-12-30"});

// Chandigarh department primary source and exact form; boundary and income wording kept conservative.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeChOldAge60": {
    "label": {
      "en": "Pension applicant age 60 or older",
      "ta": "ஓய்வூதிய பயனாளி 60 வயது அல்லது மேல்",
      "hi": "पेंशन आवेदक 60 वर्ष या अधिक"
    },
    "q": {
      "en": "Is the person who needs the pension aged 60 years or older?",
      "ta": "ஓய்வூதியம் தேவைப்படும் நபருக்கு 60 வயது அல்லது அதற்கு மேலா?",
      "hi": "क्या पेंशन चाहने वाले व्यक्ति की उम्र 60 वर्ष या अधिक है?"
    },
    "scoped": true
  },
  "scopeChOldAgeResidence": {
    "label": {
      "en": "Chandigarh residence duration",
      "ta": "சண்டிகர் வசிப்புக் காலம்",
      "hi": "चंडीगढ़ निवास अवधि"
    },
    "q": {
      "en": "How long has the pension applicant lived in Chandigarh?",
      "ta": "ஓய்வூதியம் பெற விரும்பும் நபர் சண்டிகரில் எவ்வளவு காலம் வசித்துள்ளார்?",
      "hi": "पेंशन आवेदक चंडीगढ़ में कितने समय से रह रहा है?"
    },
    "scoped": true,
    "options": {
      "less": {
        "en": "Less than three years",
        "ta": "மூன்று ஆண்டுகளுக்குக் கீழ்",
        "hi": "तीन वर्ष से कम"
      },
      "exact": {
        "en": "Exactly three years; verify with officer",
        "ta": "சரியாக மூன்று ஆண்டுகள்; அலுவலர் உறுதி",
        "hi": "ठीक तीन वर्ष; अधिकारी से पुष्टि"
      },
      "more": {
        "en": "More than three years",
        "ta": "மூன்று ஆண்டுகளுக்கு மேல்",
        "hi": "तीन वर्ष से अधिक"
      }
    }
  },
  "scopeChIncome150": {
    "label": {
      "en": "Published family annual income limit ₹1.5 lakh",
      "ta": "வெளியிட்ட குடும்ப ஆண்டு வருமான வரம்பு ₹1.5 லட்சம்",
      "hi": "प्रकाशित परिवार वार्षिक आय सीमा ₹1.5 लाख"
    },
    "q": {
      "en": "Is this applicant’s family income ₹1.5 lakh per year or less?",
      "ta": "இந்த விண்ணப்பதாரரின் குடும்ப ஆண்டு வருமானம் ₹1.5 லட்சம் அல்லது குறைவா?",
      "hi": "क्या आवेदक के परिवार की वार्षिक आय ₹1.5 लाख या कम है?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{"ch-old-age-pension":{"scopeChOldAge60":"yes"}});
Object.assign(VERIFIED_SCHEMES["ch-old-age-pension"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state":"chandigarh"},profileChecks:SCOPED_RULE_SCHEMES["ch-old-age-pension"],verify:["sourceRules"],officialUrl:"https://chdservices.gov.in/",statusSourceUrl:"https://chdsw.gov.in/index.php/scheme/old-age-pension",verification:{"en": "The Chandigarh department lists age 60+, residence more than three years, and ₹1.5 lakh annually (same sentence says monthly family income; form records monthly income). Exactly three years is uncertain because the form says minimum three years. Tehsildar verifies residence, income including earning family members and other pension/property disclosures; no blanket property exclusion inferred. The UT department lists ₹1,000 monthly; national NSAP pension and top-up are separate routes. Confirm current official rule and sanction.", "ta": "சண்டிகர் துறை 60+, மூன்று ஆண்டுகளுக்கு மேல் வசிப்பு, ஆண்டு ₹1.5 லட்சம் என்கிறது (அதே வாக்கியத்தில் மாத வருமானம்; படிவத்தில் மாத வருமானம்). படிவம் குறைந்தது 3 ஆண்டு என்பதால் சரியாக 3 ஆண்டு அலுவலர் உறுதி. வட்டாட்சியர் இருப்பு, சம்பாதிக்கும் குடும்பத்தினர் வருமானம், பிற ஓய்வூதியம்/சொத்து விவரங்கள் ஆய்வு; சொத்து இருப்பதால் தானாக மறுப்பு இல்லை. UT துறை மாதம் ₹1,000; NSAP, கூடுதல் தொகை தனி வழி. நடப்பு விதி, ஒப்புதல் உறுதி.", "hi": "चंडीगढ़ विभाग आयु 60+, तीन वर्ष से अधिक निवास और ₹1.5 लाख वार्षिक बताता है (उसी वाक्य में मासिक आय; फॉर्म मासिक आय दर्ज करता है)। ठीक तीन वर्ष पर फॉर्म न्यूनतम तीन बताता है, अधिकारी पुष्टि। तहसीलदार निवास, कमाने वाले परिवार की आय, अन्य पेंशन/संपत्ति विवरण जाँचे; संपत्ति से स्वतः अस्वीकृति नहीं। UT विभाग ₹1,000 मासिक बताता है; NSAP व टॉप-अप अलग। वर्तमान नियम और स्वीकृति जाँचें।"},verifiedOn:"2026-12-30"});

Object.assign(VERIFIED_SCHEMES["ch-old-age-pension"],{"description": {"en": "Chandigarh department old-age pension: published assistance ₹1,000 per month for verified applicants aged 60 or older. Residence and family income are checked; current rules and official sanction remain necessary.", "ta": "சண்டிகர் முதியோர் ஓய்வூதியம்: 60 வயதுக்கு மேல் உறுதிசெய்யப்பட்ட தகுதியானவர்களுக்கு வெளியிடப்பட்ட மாத உதவி ₹1,000. வசிப்பு, குடும்ப வருமானம் உறுதி; நடப்பு விதி மற்றும் அரசு ஒப்புதல் அவசியம்.", "hi": "चंडीगढ़ वृद्धावस्था पेंशन: 60 वर्ष या अधिक के सत्यापित पात्र आवेदकों के लिए प्रकाशित ₹1,000 मासिक। निवास व परिवार आय जाँच; वर्तमान नियम और सरकारी स्वीकृति जरूरी।"}});

// Deepam LPG refill and Orunodoi ordinary/discretionary household routes.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeDeepamRice": {
    "label": {
      "en": "Valid Andhra Pradesh rice card",
      "ta": "செல்லுபடியாகும் ஆந்திரப் பிரதேச அரிசிக் குடும்ப அட்டை",
      "hi": "मान्य आंध्र प्रदेश चावल राशन कार्ड"
    },
    "q": {
      "en": "Does the household have a valid Andhra Pradesh rice card?",
      "ta": "குடும்பத்திற்கு செல்லுபடியாகும் ஆந்திர அரிசிக் குடும்ப அட்டை உள்ளதா?",
      "hi": "क्या परिवार के पास मान्य आंध्र प्रदेश चावल राशन कार्ड है?"
    },
    "scoped": true
  },
  "scopeDeepamLPG": {
    "label": {
      "en": "Existing LPG consumer connection",
      "ta": "தற்போதுள்ள LPG இணைப்பு",
      "hi": "मौजूदा LPG कनेक्शन"
    },
    "q": {
      "en": "Does the household already have a domestic LPG connection?",
      "ta": "குடும்பத்திற்கு ஏற்கனவே வீட்டு LPG இணைப்பு உள்ளதா?",
      "hi": "क्या परिवार के पास पहले से घरेलू LPG कनेक्शन है?"
    },
    "scoped": true
  },
  "scopeDeepamKYC": {
    "label": {
      "en": "Rice-card LPG linkage and e-KYC",
      "ta": "குடும்ப அட்டை LPG இணைப்பு மற்றும் e-KYC",
      "hi": "राशन कार्ड LPG लिंक और e-KYC"
    },
    "q": {
      "en": "Has the gas agency confirmed e-KYC and required Aadhaar, bank and LPG record linking?",
      "ta": "எரிவாயு நிறுவனம் e-KYC மற்றும் ஆதார், வங்கி, LPG பதிவு இணைப்பை உறுதி செய்ததா?",
      "hi": "क्या गैस एजेंसी ने e-KYC और आवश्यक आधार, बैंक व LPG रिकॉर्ड लिंक की पुष्टि की है?"
    },
    "scoped": true
  },
  "scopeOruResidence": {
    "label": {
      "en": "Permanent and current Assam residence",
      "ta": "நிரந்தர மற்றும் தற்போதைய அசாம் வசிப்பு",
      "hi": "स्थायी और वर्तमान असम निवास"
    },
    "q": {
      "en": "Is the nominated beneficiary a permanent resident of Assam and living there now?",
      "ta": "நியமிக்கப்பட்ட பயனாளி அசாமின் நிரந்தர குடியிருப்பாளரா, இப்போது அங்கே வசிக்கிறாரா?",
      "hi": "क्या नामित लाभार्थी असम का स्थायी निवासी है और अभी वहीं रहता है?"
    },
    "scoped": true
  },
  "scopeOruNomination": {
    "label": {
      "en": "Ordinary or discretionary household nomination",
      "ta": "சாதாரண அல்லது சிறப்பு குடும்ப நியமனம்",
      "hi": "सामान्य या विवेकाधीन परिवार नामांकन"
    },
    "q": {
      "en": "Who is nominated by the household for Orunodoi 3.0?",
      "ta": "Orunodoi 3.0க்கு குடும்பத்தால் நியமிக்கப்படுபவர் யார்?",
      "hi": "Orunodoi 3.0 के लिए परिवार ने किसे नामित किया है?"
    },
    "scoped": true,
    "options": {
      "pwd": {
        "en": "Person with certified disability, any gender",
        "ta": "சான்றளிக்கப்பட்ட மாற்றுத்திறனாளி, எந்த பாலினமும்",
        "hi": "प्रमाणित दिव्यांग व्यक्ति, किसी भी लिंग"
      },
      "woman": {
        "en": "Adult woman age 18+; no nominated person with disability in household",
        "ta": "18+ வயது பெண்; குடும்பத்தில் நியமிக்க வேண்டிய மாற்றுத்திறனாளி இல்லை",
        "hi": "18+ वयस्क महिला; परिवार में नामित करने योग्य दिव्यांग व्यक्ति नहीं"
      },
      "exception": {
        "en": "Homeless, destitute, transgender or disaster-affected special route; official review",
        "ta": "வீடற்ற, ஆதரவற்ற, திருநங்கை அல்லது பேரிடர் பாதிப்பு சிறப்பு வழி; அரசு ஆய்வு",
        "hi": "बेघर, निराश्रित, ट्रांसजेंडर या आपदा प्रभावित विशेष मार्ग; सरकारी जाँच"
      },
      "other": {
        "en": "Other or not known",
        "ta": "வேறு அல்லது தெரியவில்லை",
        "hi": "अन्य या पता नहीं"
      }
    }
  },
  "scopeOruCard": {
    "label": {
      "en": "Valid NFSA Aadhaar-seeded ration record",
      "ta": "செல்லுபடியாகும் NFSA ஆதார் இணைந்த குடும்ப அட்டை",
      "hi": "मान्य NFSA आधार-लिंक राशन रिकॉर्ड"
    },
    "q": {
      "en": "Does the nominated beneficiary have a valid Aadhaar-linked NFSA ration record in Assam?",
      "ta": "நியமிக்கப்பட்ட பயனாளிக்கு அசாமில் செல்லுபடியாகும் ஆதார் இணைந்த NFSA குடும்ப அட்டை பதிவு உள்ளதா?",
      "hi": "क्या नामित लाभार्थी का असम में मान्य आधार-लिंक NFSA राशन रिकॉर्ड है?"
    },
    "scoped": true
  },
  "scopeOruBankKYC": {
    "label": {
      "en": "Nominated beneficiary bank KYC",
      "ta": "நியமிக்கப்பட்ட பயனாளியின் வங்கி KYC",
      "hi": "नामित लाभार्थी बैंक KYC"
    },
    "q": {
      "en": "Has the nominee’s own savings bank account KYC and name match been confirmed?",
      "ta": "நியமிக்கப்பட்டவரின் சொந்த சேமிப்பு வங்கி KYC, பெயர் பொருத்தம் உறுதி செய்யப்பட்டதா?",
      "hi": "क्या नामित व्यक्ति के अपने बचत खाते की KYC और नाम मिलान की पुष्टि है?"
    },
    "scoped": true
  },
  "scopeOruInclusion": {
    "label": {
      "en": "At least one official inclusion category",
      "ta": "குறைந்தது ஒரு அரசு சேர்க்கைப் பிரிவு",
      "hi": "कम से कम एक सरकारी समावेशन श्रेणी"
    },
    "q": {
      "en": "Does any listed inclusion group apply, such as widow, deserted/divorced woman, unmarried over 45, AAY, family income below ₹2 lakh, older/infirm woman or a district-certified vulnerable household?",
      "ta": "விதவை, பிரிந்த/விவாகரத்து பெற்ற பெண், 45க்கு மேல் திருமணமாகாத பெண், AAY, ₹2 லட்சத்திற்குக் கீழ் குடும்ப வருமானம், முதிய/உடல்நலமற்ற பெண் அல்லது மாவட்டம் உறுதி செய்த பாதிக்கப்பட்ட குடும்பம் போன்ற ஒரு சேர்க்கைப் பிரிவு பொருந்துமா?",
      "hi": "क्या विधवा, परित्यक्ता/तलाकशुदा, 45 से ऊपर अविवाहित महिला, AAY, परिवार आय ₹2 लाख से कम, वृद्ध/अशक्त महिला या जिला-प्रमाणित वंचित परिवार जैसी कोई समावेशन श्रेणी लागू है?"
    },
    "scoped": true
  },
  "scopeOruPublicExclusion": {
    "label": {
      "en": "No excluded public worker or elected household",
      "ta": "விலக்கப்பட்ட அரசு பணியாளர் அல்லது பிரதிநிதி குடும்பம் இல்லை",
      "hi": "वर्जित सरकारी कर्मी या निर्वाचित व्यक्ति का परिवार नहीं"
    },
    "q": {
      "en": "Does anyone in the household hold an excluded elected position or government job/pension, including contract, Anganwadi, ASHA or midday-meal work?",
      "ta": "குடும்பத்தில் விலக்கப்பட்ட தேர்ந்தெடுக்கப்பட்ட பதவி அல்லது அரசு வேலை/ஓய்வூதியம் உள்ளவரா (ஒப்பந்தம், அங்கன்வாடி, ASHA, மதிய உணவு பணியும்)?",
      "hi": "क्या परिवार में वर्जित निर्वाचित पद या सरकारी नौकरी/पेंशन वाला कोई है, जिसमें संविदा, आंगनवाड़ी, ASHA या मध्याह्न भोजन कार्य शामिल है?"
    },
    "scoped": true
  },
  "scopeOruProfessionExclusion": {
    "label": {
      "en": "No excluded professional, teacher or business household",
      "ta": "விலக்கப்பட்ட தொழில்முறை, ஆசிரியர் அல்லது வணிக குடும்பம் இல்லை",
      "hi": "वर्जित पेशेवर, शिक्षक या व्यवसाय का परिवार नहीं"
    },
    "q": {
      "en": "Does the household include a listed professional (doctor, engineer, architect, chartered accountant, bank official, lawyer), teacher, government contractor/supplier, builder/industrialist or taxpaying business/trader?",
      "ta": "குடும்பத்தில் பட்டியலிட்ட மருத்துவர், பொறியாளர், கட்டிடக் கலைஞர், கணக்காய்வாளர், வங்கி அலுவலர், வழக்கறிஞர், ஆசிரியர், அரசு ஒப்பந்ததாரர்/வழங்குநர், கட்டுமான/தொழில் அதிபர் அல்லது வரி செலுத்தும் வணிகர் உள்ளாரா?",
      "hi": "क्या परिवार में सूचीबद्ध डॉक्टर, इंजीनियर, वास्तुकार, CA, बैंक अधिकारी, वकील, शिक्षक, सरकारी ठेकेदार/आपूर्तिकर्ता, बिल्डर/उद्योगपति या करदाता व्यापारी है?"
    },
    "scoped": true
  },
  "scopeOruAssetExclusion": {
    "label": {
      "en": "No excluded asset or overlapping scheme",
      "ta": "விலக்கப்பட்ட சொத்து அல்லது இரட்டை உதவி இல்லை",
      "hi": "वर्जित संपत्ति या समान लाभ नहीं"
    },
    "q": {
      "en": "Does the household own a motorized four-wheeler, hold land beyond small/marginal categories, exceed NFSA income limits, or receive an equal/larger similar state cash benefit?",
      "ta": "குடும்பத்திற்கு மோட்டார் நான்கு சக்கர வாகனம், சிறு/குறு விவசாயத்தை விட அதிக நிலம், NFSA வருமான வரம்பு மீறல், அல்லது சமமான/அதிகமான மாநில பண உதவி உள்ளதா?",
      "hi": "क्या परिवार के पास मोटर चारपहिया, लघु/सीमांत से अधिक भूमि, NFSA आय सीमा से अधिक आय या समान/बड़ा राज्य नकद लाभ है?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{
  "ap-deepam2": {
    "scopeDeepamRice": "yes",
    "scopeDeepamLPG": "yes"
  },
  "assam-orunodoi": {
    "scopeOruResidence": "yes"
  }
});
Object.assign(VERIFIED_SCHEMES["ap-deepam2"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state": "andhra_pradesh"},profileChecks:SCOPED_RULE_SCHEMES["ap-deepam2"],verify:["sourceRules"],verification:{"en": "Andhra Pradesh district Civil Supplies identifies LPG consumers with rice cards for three free refills; Eluru 8 Nov 2024 explains Aadhaar/bank/LPG linkage and completed e-KYC, normal mobile booking and payment at delivery followed by eligible refund. Current refill cycle, records, refund and entitlement must be checked by the agency or Civil Supplies. Not a new LPG connection subsidy, no promised refund time.", "ta": "ஆந்திர மாவட்ட குடிமைப் பொருள் வழங்கல் துறை அரிசிக் குடும்ப அட்டை உள்ள LPG பயனாளிகளுக்கு மூன்று இலவச மறுநிரப்பு எனக் கூறுகிறது; ஏலூர் 8 நவம்பர் 2024 ஆதார்/வங்கி/LPG இணைப்பு, e-KYC, மொபைல் முன்பதிவு, விநியோகத்தில் செலுத்துதல் பின்னர் தகுதியான திருப்பிச் செலுத்தல். நடப்பு சுழற்சி/பதிவு/தொகையை எரிவாயு நிறுவனம் அல்லது துறை உறுதி. புதிய இணைப்பு மானியம் அல்ல; திருப்பும் நேரம் உறுதி இல்லை.", "hi": "आंध्र जिला आपूर्ति विभाग चावल राशन कार्ड वाले LPG उपभोक्ताओं के तीन मुफ्त रिफिल बताता है; एलुरु 8 नवंबर 2024 आधार/बैंक/LPG लिंक, e-KYC, मोबाइल बुकिंग और डिलीवरी पर भुगतान के बाद पात्र वापसी बताता है। वर्तमान चक्र, रिकॉर्ड, वापसी व पात्रता एजेंसी/आपूर्ति विभाग जाँचे। नया कनेक्शन अनुदान नहीं; वापसी समय की गारंटी नहीं।"},verifiedOn:"2026-12-30"});
Object.assign(VERIFIED_SCHEMES["assam-orunodoi"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state": "assam"},profileChecks:SCOPED_RULE_SCHEMES["assam-orunodoi"],verify:["sourceRules"],verification:{"en": "Assam Finance 19 Sep 2024 Orunodoi 3.0 §§2–3: ordinary nominee adult woman 18+, or the person with disability in household regardless of gender; permanent and current Assam residence, valid seeded NFSA ration record and matching bank KYC. At least one listed inclusion category and no household exclusions apply. Discretionary cases including homeless/transgender/disaster-affected people require district decision. District quotas, NFSA database validation and current rules govern official selection; no direct self-registration guarantee or inferred eligibility from gender.", "ta": "அசாம் நிதித்துறை 19 செப்டம்பர் 2024 Orunodoi 3.0 §§2–3: சாதாரண நியமனம் 18+ பெண் அல்லது குடும்பத்தில் மாற்றுத்திறனாளி எந்தப் பாலினமும்; அசாம் நிரந்தர/தற்போதைய வசிப்பு, NFSA ஆதார் இணைந்த அட்டை, வங்கி KYC பெயர் பொருத்தம். ஒரு சேர்க்கைப் பிரிவு, குடும்ப விலக்குகள் இல்லை. வீடற்ற/திருநங்கை/பேரிடர் சிறப்பு வழி மாவட்ட முடிவு. மாவட்ட ஒதுக்கீடு, NFSA தரவு, நடப்பு விதி அரசு தேர்வை நிர்ணயிக்கும்; நேரடி பதிவு/பாலினத்தின் அடிப்படையில் தகுதி உறுதி இல்லை.", "hi": "असम वित्त 19 सितंबर 2024 Orunodoi 3.0 §§2–3: सामान्य नामांकित 18+ महिला या परिवार का दिव्यांग किसी लिंग का; स्थायी/वर्तमान असम निवास, आधार-लिंक NFSA राशन और बैंक KYC नाम मिलान। एक समावेशन श्रेणी और घरेलू अपवर्जन नहीं। बेघर/ट्रांसजेंडर/आपदा विशेष मार्ग जिला निर्णय। कोटा, NFSA डेटा व वर्तमान नियम आधिकारिक चयन तय करते हैं; सीधा पंजीकरण या लिंग से पात्रता सुनिश्चित नहीं।"},verifiedOn:"2026-12-30"});

Object.assign(SCOPED_RULE_FIELDS["scopeOruInclusion"],{"q": {"en": "Which Orunodoi inclusion group applies to the nominated woman?", "ta": "நியமிக்கப்பட்ட பெண்ணுக்கு எந்த Orunodoi சேர்க்கைப் பிரிவு பொருந்தும்?", "hi": "नामित महिला पर कौन सी Orunodoi समावेशन श्रेणी लागू है?"}, "options": {"lowIncome": {"en": "AAY or family income below ₹2 lakh/year", "ta": "AAY அல்லது ஆண்டு குடும்ப வருமானம் ₹2 லட்சத்திற்குக் கீழ்", "hi": "AAY या पारिवारिक आय ₹2 लाख/वर्ष से कम"}, "widow": {"en": "Widowed, divorced, deserted or unmarried over 45", "ta": "விதவை, விவாகரத்து, கணவரால் கைவிடப்பட்டவர் அல்லது 45க்கு மேல் திருமணமாகாதவர்", "hi": "विधवा, तलाकशुदा, परित्यक्ता या 45 से ऊपर अविवाहित"}, "older": {"en": "Older or infirm woman", "ta": "முதிய அல்லது உடல்நலமற்ற பெண்", "hi": "वृद्ध या अशक्त महिला"}, "vulnerable": {"en": "Government-listed vulnerable household (aged/disabled earners, shelterless or another certified category)", "ta": "அரசு பட்டியலிட்ட பாதிக்கப்பட்ட குடும்பம் (முதிய/மாற்றுத்திறனாளி சம்பாதிப்பவர், வீடற்றவர் அல்லது வேறு சான்றுப் பிரிவு)", "hi": "सरकारी सूची का वंचित परिवार (वृद्ध/दिव्यांग कमाने वाले, बेघर या अन्य प्रमाणित श्रेणी)"}, "none": {"en": "None of these", "ta": "இவை எதுவும் இல்லை", "hi": "इनमें से कोई नहीं"}}});

// Punjab NIC October 2026 baseline, with historical form conflicts retained as official review.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopePunjabBride18": {
    "label": {
      "en": "Bride age at least 18",
      "ta": "மணப்பெண் வயது குறைந்தது 18",
      "hi": "वधू की आयु कम से कम 18"
    },
    "q": {
      "en": "Is the bride aged 18 or older?",
      "ta": "மணப்பெண்ணுக்கு 18 வயது அல்லது அதற்கு மேலா?",
      "hi": "क्या वधू की उम्र 18 वर्ष या अधिक है?"
    },
    "scoped": true
  },
  "scopePunjabDomicile": {
    "label": {
      "en": "Punjab permanent residence",
      "ta": "பஞ்சாப் நிரந்தர வசிப்பு",
      "hi": "पंजाब स्थायी निवास"
    },
    "q": {
      "en": "Is the applicant a permanent resident of Punjab?",
      "ta": "விண்ணப்பதாரர் பஞ்சாபில் நிரந்தரமாக வசிப்பவரா?",
      "hi": "क्या आवेदक पंजाब का स्थायी निवासी है?"
    },
    "scoped": true
  },
  "scopePunjabMarriageRoute": {
    "label": {
      "en": "Published marriage category",
      "ta": "வெளியிட்ட திருமணப் பிரிவு",
      "hi": "प्रकाशित विवाह श्रेणी"
    },
    "q": {
      "en": "Does the bride fit a listed marriage category?",
      "ta": "மணப்பெண் பட்டியலிட்ட திருமணப் பிரிவில் உள்ளவரா?",
      "hi": "क्या वधू सूचीबद्ध विवाह श्रेणी में आती है?"
    },
    "scoped": true,
    "options": {
      "listed": {
        "en": "SC, Christian, BC, economically disadvantaged bride; widow’s daughter; SC widow/divorced woman remarrying",
        "ta": "SC, கிறிஸ்தவர், BC, பொருளாதாரத்தில் பின்தங்கிய மணப்பெண்; விதவையின் மகள்; மறுமணம் செய்யும் SC விதவை/விவாகரத்தானவர்",
        "hi": "SC, ईसाई, BC, आर्थिक रूप से कमजोर वधू; विधवा की बेटी; पुनर्विवाह करने वाली SC विधवा/तलाकशुदा महिला"
      },
      "other": {
        "en": "Another category; confirm with department",
        "ta": "வேறு பிரிவு; துறையில் உறுதி",
        "hi": "अन्य श्रेणी; विभाग से पुष्टि"
      }
    }
  },
  "scopePunjabIncome": {
    "label": {
      "en": "Annual family income ₹32,790 boundary",
      "ta": "குடும்ப ஆண்டு வருமானம் ₹32,790 வரம்பு",
      "hi": "वार्षिक परिवार आय ₹32,790 सीमा"
    },
    "q": {
      "en": "What is the applicant family’s annual income?",
      "ta": "விண்ணப்பதாரர் குடும்பத்தின் ஆண்டு வருமானம் எவ்வளவு?",
      "hi": "आवेदक के परिवार की वार्षिक आय कितनी है?"
    },
    "scoped": true,
    "options": {
      "below": {
        "en": "Below ₹32,790",
        "ta": "₹32,790 க்குக் கீழ்",
        "hi": "₹32,790 से कम"
      },
      "equal": {
        "en": "Exactly ₹32,790; check current rule",
        "ta": "சரியாக ₹32,790; நடப்பு விதி உறுதி",
        "hi": "ठीक ₹32,790; वर्तमान नियम जाँचें"
      },
      "above": {
        "en": "Above ₹32,790",
        "ta": "₹32,790 க்கு மேல்",
        "hi": "₹32,790 से अधिक"
      }
    }
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{"punjab-aashirwad":{"scopePunjabBride18":"yes","scopePunjabDomicile":"yes"}});
Object.assign(VERIFIED_SCHEMES["punjab-aashirwad"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state":"punjab"},profileChecks:SCOPED_RULE_SCHEMES["punjab-aashirwad"],verify:["sourceRules"],officialUrl:"https://punjab.gov.in/aashirwad-scheme/",statusSourceUrl:"https://cdnbbsr.s3waas.gov.in/s3f8bf09f5fceaea80e1f864a1b48938bf/uploads/2026/11/2026111265.pdf#page=44",verification:{"en": "NIC Punjab October 2026 lists bride age 18+, permanent Punjab domicile and annual applicant income no more than ₹32,790. Older family-income forms differ at the exact boundary; official confirmation is required there. Older categories include SC, Christian, BC, economically disadvantaged brides, widows’ daughters, and SC widows/divorced women remarrying; the current department must confirm category, family benefit limit, any BPL rules and filing window. Historical 30-day timing must not be treated as current. The ₹51,000 aid is subject to official sanction.", "ta": "NIC பஞ்சாப் அக்டோபர் 2026: மணப்பெண் 18+, நிரந்தர பஞ்சாப் இருப்பு, ஆண்டு வருமானம் ₹32,790க்கு மிகாமல். பழைய குடும்ப வருமானப் படிவங்களில் சரியான வரம்பில் முரண்பாடு; அலுவலர் உறுதி தேவை. பழைய பிரிவுகள் SC, கிறிஸ்தவர், BC, பொருளாதாரத்தில் பின்தங்கிய மணப்பெண்கள், விதவையின் மகள், மறுமணம் செய்யும் SC விதவை/விவாகரத்தானவர்; நடப்பு பிரிவு, குடும்ப உதவி வரம்பு, BPL, விண்ணப்ப காலம் துறையில் உறுதி. பழைய 30 நாள் விதி நடப்பு எனக் கருத வேண்டாம். ₹51,000 அதிகாரப்பூர்வ ஒப்புதலுக்கு உட்பட்டது.", "hi": "NIC पंजाब अक्टूबर 2026: वधू 18+, स्थायी पंजाब निवास, वार्षिक आय ₹32,790 से अधिक नहीं। पुराने परिवार आय फॉर्म में ठीक सीमा पर अंतर है; अधिकारी पुष्टि। पुराने वर्ग SC, ईसाई, BC, आर्थिक रूप से कमजोर वधू, विधवा की बेटी, पुनर्विवाह करने वाली SC विधवा/तलाकशुदा महिला; वर्तमान श्रेणी, परिवार लाभ सीमा, BPL और आवेदन अवधि विभाग से जाँचें। पुरानी 30 दिन की अवधि वर्तमान न मानें। ₹51,000 सरकारी मंजूरी पर निर्भर है।"},verifiedOn:"2026-12-30"});

// Home garden portal terms: self-reported pre-screening, not stock or government allocation.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeGardenResident": {
    "label": {
      "en": "Permanent Tamil Nadu resident",
      "ta": "தமிழ்நாட்டில் நிரந்தர வசிப்பு",
      "hi": "तमिलनाडु स्थायी निवास"
    },
    "q": {
      "en": "Is the kit applicant a permanent resident of Tamil Nadu?",
      "ta": "தோட்டத் தொகுப்பு விண்ணப்பதாரர் தமிழ்நாட்டின் நிரந்தர குடியிருப்பாளரா?",
      "hi": "क्या किट आवेदक तमिलनाडु का स्थायी निवासी है?"
    },
    "scoped": true
  },
  "scopeGardenHomeUse": {
    "label": {
      "en": "Applicant own home use",
      "ta": "விண்ணப்பதாரரின் வீட்டு பயன்பாடு",
      "hi": "आवेदक के अपने घर में उपयोग"
    },
    "q": {
      "en": "Will the kit be used at the applicant’s own home, not sold or rented?",
      "ta": "தொகுப்பை விற்காமல் வாடகைக்கு விடாமல் உங்கள் வீட்டிலேயே பயன்படுத்துவீர்களா?",
      "hi": "क्या किट आवेदक के अपने घर में इस्तेमाल होगी, बेची या किराये पर नहीं दी जाएगी?"
    },
    "scoped": true
  },
  "scopeGardenOwnContact": {
    "label": {
      "en": "Own Aadhaar and personal mobile",
      "ta": "சொந்த ஆதார், தனிப்பட்ட கைபேசி",
      "hi": "अपना आधार और निजी मोबाइल"
    },
    "q": {
      "en": "Does the applicant have their own Aadhaar and personal mobile number?",
      "ta": "விண்ணப்பதாரருக்குச் சொந்த ஆதார், தனிப்பட்ட கைபேசி எண் உள்ளதா?",
      "hi": "क्या आवेदक के पास अपना आधार और निजी मोबाइल नंबर है?"
    },
    "scoped": true
  },
  "scopeGardenKit": {
    "label": {
      "en": "Selected gardening kit type",
      "ta": "தேர்ந்த தோட்டத் தொகுப்பு",
      "hi": "चुनी बागवानी किट"
    },
    "q": {
      "en": "Which kit is being requested?",
      "ta": "எந்தத் தோட்டத் தொகுப்பு வேண்டும்?",
      "hi": "कौन सी किट चाहिए?"
    },
    "scoped": true,
    "options": {
      "standard": {
        "en": "Terrace garden or another kit, not shade net",
        "ta": "மாடித்தோட்டம் அல்லது பிற தொகுப்பு; நிழல்வலை அல்ல",
        "hi": "छत बागवानी या अन्य किट, शेड नेट नहीं"
      },
      "shade": {
        "en": "Shade net kit",
        "ta": "நிழல்வலை தொகுப்பு",
        "hi": "शेड नेट किट"
      }
    }
  },
  "scopeGardenPrereq": {
    "label": {
      "en": "Prerequisite kit application",
      "ta": "முன் தொகுப்பு விண்ணப்பம்",
      "hi": "पूर्व किट आवेदन"
    },
    "q": {
      "en": "Have you already applied for a terrace garden or microgreens kit?",
      "ta": "மாடித்தோட்டம் அல்லது மைக்ரோகிரீன்ஸ் தொகுப்புக்கு ஏற்கெனவே விண்ணப்பித்தீர்களா?",
      "hi": "क्या आपने छत बागवानी या माइक्रोग्रीन्स किट के लिए पहले आवेदन किया है?"
    },
    "scoped": true,
    "options": {
      "received": {
        "en": "Already received terrace or microgreens kit",
        "ta": "மாடித்தோட்டம்/மைக்ரோகிரீன்ஸ் தொகுப்பு ஏற்கெனவே பெற்றேன்",
        "hi": "छत या माइक्रोग्रीन्स किट पहले मिली"
      },
      "applied": {
        "en": "Applied but not received yet; official check",
        "ta": "விண்ணப்பித்தேன்; இன்னும் பெறவில்லை; அரசு உறுதி",
        "hi": "आवेदन किया, अभी नहीं मिली; अधिकारी पुष्टि"
      },
      "none": {
        "en": "Not applied for either kit",
        "ta": "இரண்டிற்கும் விண்ணப்பிக்கவில்லை",
        "hi": "किसी भी किट के लिए आवेदन नहीं किया"
      }
    }
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{"tn-vetri-illatharasi-home-garden":{"scopeGardenResident":"yes","scopeGardenHomeUse":"yes"}});
Object.assign(VERIFIED_SCHEMES["tn-vetri-illatharasi-home-garden"],{browseOnly:false,scopedScreening:true,scopedServiceArea:true,criteria:{"state":"tamil_nadu"},profileChecks:SCOPED_RULE_SCHEMES["tn-vetri-illatharasi-home-garden"],verify:["sourceRules"],statusSourceUrl:"https://tnhorticulture.tn.gov.in/kit/public/page/terms?lang=en",verification:{"en": "Official terms require permanent Tamil Nadu residence, own Aadhaar and personal mobile (never enter them in JanMitra), and own-home use without sale, rent or transfer. Shade-net terms require a previous terrace/microgreens application while the home page says recipients only; application without receipt must be reviewed, not automatically approved. Each kit per-Aadhaar limit and block quota must be checked on the official portal; registrations stop when the block target is reached. The department verifies each registration, and payment is not guaranteed allotment. Beneficiary contribution and platform fee are payable on the official portal; kit collection in person. No gender or income restriction is specified in the portal terms; do not infer one.", "ta": "அரசு விதி: தமிழ்நாடு நிரந்தர வசிப்பு, சொந்த ஆதார், கைபேசி (JanMitraவில் அளிக்க வேண்டாம்), சொந்த வீட்டுப் பயன்பாடு; விற்பனை, வாடகை, மாற்றம் கூடாது. நிழல்வலைக்கு முன் மாடித்தோட்டம்/மைக்ரோகிரீன்ஸ் விண்ணப்பம் என விதி; முகப்பு பெற்றவர்களுக்கு மட்டும் என்கிறது. விண்ணப்பித்து பெறாதவர்கள் அலுவலர் உறுதி. ஆதார் ஒன்றுக்கான வரம்பு, வட்டார ஒதுக்கீடு அரசு தளத்தில் உறுதி; இலக்கு எட்டினால் பதிவு நிற்கும். துறை சரிபார்க்கும்; பணம் செலுத்தினால் ஒதுக்கீடு உறுதி அல்ல. அரசு தளத்தில் பங்களிப்பு/சேவைக் கட்டணம்; நேரில் பெறவும். இவ்விதிகளில் பாலினம் அல்லது வருமான வரம்பு இல்லை; ஊகிக்க வேண்டாம்.", "hi": "सरकारी शर्तें: तमिलनाडु स्थायी निवास, अपना आधार व निजी मोबाइल (JanMitra में नंबर न दें), अपने घर में उपयोग, बिक्री/किराया/हस्तांतरण नहीं। शर्त में पहले छत/माइक्रोग्रीन्स आवेदन, मुखपृष्ठ में प्राप्तकर्ता ही। आवेदन किया पर नहीं मिली तो अधिकारी पुष्टि। आधार-प्रति किट सीमा व ब्लॉक कोटा सरकारी पोर्टल पर जाँचें; लक्ष्य पूरा होने पर पंजीकरण बंद। विभाग सत्यापन करता है; भुगतान आवंटन की गारंटी नहीं। सरकारी पोर्टल पर अंशदान व मंच शुल्क; किट स्वयं लें। शर्तों में लिंग या आय सीमा नहीं बताई गई; अनुमान न लगाएँ।"},verifiedOn:"2026-12-30"});

// PMFBY: notified crop/area/season and insurable interest; not individual coverage confirmation.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeCropInsurable": {
    "label": {
      "en": "Farmer with financial interest in crop",
      "ta": "பயிரில் பொருளாதார இழப்பு உரிமை உள்ள விவசாயி",
      "hi": "फसल में आर्थिक बीमा हित वाला किसान"
    },
    "q": {
      "en": "Do you grow or plan to grow a crop as a farmer, tenant or sharecropper with a financial stake in it?",
      "ta": "பயிரில் பொருளாதாரப் பங்கு கொண்ட விவசாயி, குத்தகை அல்லது பங்குச் சாகுபடியாளரா?",
      "hi": "क्या आप फसल में आर्थिक हित वाले किसान, किरायेदार या बटाईदार हैं?"
    },
    "scoped": true
  },
  "scopeCropNotified": {
    "label": {
      "en": "Notified crop, area and season",
      "ta": "அறிவிக்கப்பட்ட பயிர், பகுதி, பருவம்",
      "hi": "अधिसूचित फसल, क्षेत्र व मौसम"
    },
    "q": {
      "en": "Is your crop and area listed in the current official PMFBY season notification?",
      "ta": "நடப்பு PMFBY அரசு பருவ அறிவிப்பில் உங்கள் பயிரும் பகுதியும் உள்ளதா?",
      "hi": "क्या आपकी फसल और क्षेत्र वर्तमान सरकारी PMFBY मौसम अधिसूचना में हैं?"
    },
    "scoped": true
  },
  "scopeCropWithin": {
    "label": {
      "en": "Current enrolment period",
      "ta": "நடப்பு பதிவுக் காலம்",
      "hi": "वर्तमान नामांकन अवधि"
    },
    "q": {
      "en": "Is the official enrolment period still open for this crop and area?",
      "ta": "இந்தப் பயிர், பகுதிக்கான அரசு பதிவுக் காலம் இன்னும் திறந்துள்ளதா?",
      "hi": "क्या इस फसल व क्षेत्र की सरकारी नामांकन अवधि अभी खुली है?"
    },
    "scoped": true
  },
  "scopeCropProof": {
    "label": {
      "en": "State-accepted crop and cultivation proof",
      "ta": "மாநிலம் ஏற்கும் பயிர்/சாகுபடி சான்று",
      "hi": "राज्य-मान्य फसल व खेती प्रमाण"
    },
    "q": {
      "en": "Can you provide the state-required land, tenancy or cultivation and sowing proof?",
      "ta": "மாநிலம் கோரும் நிலம், குத்தகை அல்லது சாகுபடி மற்றும் விதைப்பு ஆதாரம் அளிக்க முடியுமா?",
      "hi": "क्या आप राज्य द्वारा माँगा भूमि, किराया या खेती व बुवाई प्रमाण दे सकते हैं?"
    },
    "scoped": true
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{"pm-fasal-bima":{"scopeCropInsurable":"yes","scopeCropNotified":"yes","scopeCropWithin":"yes"}});
Object.assign(VERIFIED_SCHEMES["pm-fasal-bima"],{scopedScreening:true,criteria:{},profileChecks:SCOPED_RULE_SCHEMES["pm-fasal-bima"],verify:["sourceRules"]});

Object.assign(SCOPED_RULE_FIELDS,{
  "scopeSSResidence": {
    "label": {
      "en": "Permanent Kerala residence",
      "ta": "கேரள நிரந்தர வசிப்பு",
      "hi": "केरल स्थायी निवास"
    },
    "q": {
      "en": "Are you a permanent resident of Kerala?",
      "ta": "நீங்கள் கேரளாவில் நிரந்தரமாக வசிக்கிறீர்களா?",
      "hi": "क्या आप केरल के स्थायी निवासी हैं?"
    },
    "scoped": true
  },
  "scopeSSCard": {
    "label": {
      "en": "AAY yellow or PHH pink ration card",
      "ta": "AAY மஞ்சள் அல்லது PHH இளஞ்சிவப்பு குடும்ப அட்டை",
      "hi": "AAY पीला या PHH गुलाबी राशन कार्ड"
    },
    "q": {
      "en": "Do you have an AAY yellow or PHH pink ration card in Kerala?",
      "ta": "கேரள AAY மஞ்சள் அல்லது PHH இளஞ்சிவப்பு குடும்ப அட்டை உங்களிடம் உள்ளதா?",
      "hi": "क्या आपके पास केरल का AAY पीला या PHH गुलाबी राशन कार्ड है?"
    },
    "scoped": true
  },
  "scopeSSPension": {
    "label": {
      "en": "Existing pension",
      "ta": "ஏற்கனவே பெறும் ஓய்வூதியம்",
      "hi": "मौजूदा पेंशन"
    },
    "q": {
      "en": "Do you already receive a social welfare, widow, disability, unmarried women, service, family, EPF or NPS pension?",
      "ta": "நீங்கள் ஏற்கனவே சமூக நல, விதவை, மாற்றுத்திறன், திருமணமாகாதோர், அரசு சேவை, குடும்ப, EPF அல்லது NPS ஓய்வூதியம் பெறுகிறீர்களா?",
      "hi": "क्या आपको पहले से सामाजिक कल्याण, विधवा, दिव्यांग, अविवाहित महिला, सेवा, परिवार, EPF या NPS पेंशन मिलती है?"
    },
    "scoped": true
  },
  "scopeSSWoman": {
    "label": {
      "en": "Woman including trans woman",
      "ta": "பெண் அல்லது திருநங்கை",
      "hi": "महिला या ट्रांस महिला"
    },
    "q": {
      "en": "Are you a woman, including a trans woman?",
      "ta": "நீங்கள் பெண் அல்லது திருநங்கையா?",
      "hi": "क्या आप महिला या ट्रांस महिला हैं?"
    },
    "scoped": true
  },
  "scopeSSGovJob": {
    "label": {
      "en": "Government work type",
      "ta": "அரசுப் பணி வகை",
      "hi": "सरकारी काम का प्रकार"
    },
    "q": {
      "en": "Do you work in a government or government-owned organisation?",
      "ta": "நீங்கள் அரசு அல்லது அரசு சார்ந்த நிறுவனத்தில் பணிபுரிகிறீர்களா?",
      "hi": "क्या आप सरकारी या सरकार के स्वामित्व वाले संस्थान में काम करती हैं?"
    },
    "scoped": true,
    "options": {
      "none": {
        "en": "No",
        "ta": "இல்லை",
        "hi": "नहीं"
      },
      "permanent": {
        "en": "Permanent or contract job",
        "ta": "நிரந்தர அல்லது ஒப்பந்தப் பணி",
        "hi": "स्थायी या अनुबंध नौकरी"
      },
      "daily": {
        "en": "Government daily-wage work",
        "ta": "அரசுத் தினக்கூலி பணி",
        "hi": "सरकारी दिहाड़ी काम"
      }
    }
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{"kl-sthree-suraksha":{"scopeSSResidence":"yes","scopeSSCard":"yes","scopeSSPension":"no"}});
Object.assign(VERIFIED_SCHEMES["kl-sthree-suraksha"],{scopedScreening:true,scopedServiceArea:true,criteria:{},profileChecks:SCOPED_RULE_SCHEMES["kl-sthree-suraksha"],verify:["sourceRules"]});

// KSWDC current official cycle supersedes older thresholds for that specific closed call.
Object.assign(VERIFIED_SCHEMES["ka-udyogini"],{
  "officialUrl": "https://kswdc.karnataka.gov.in/21/udyogini/en",
  "statusSourceUrl": "https://kswdc.karnataka.gov.in/uploads/30-11-2026_1793340751.pdf",
  "verifiedOn": "2026-12-30",
  "browseOnly": true,
  "description": {
    "en": "Bank-linked enterprise support for women; the verified 2026–27 intake ended 30 November 2026. The next intake and rules are not confirmed.",
    "ta": "பெண்களுக்கான வங்கிக் கடன் தொழில் உதவி; 2026–27 உறுதியான காலம் 30 நவம்பர் 2026 முடிந்தது. அடுத்த விண்ணப்ப காலம், விதிகள் உறுதி இல்லை.",
    "hi": "महिलाओं की बैंक-सम्बद्ध उद्यम सहायता; सत्यापित 2026–27 अवधि 30 नवंबर 2026 को समाप्त। अगली अवधि और नियम पुष्ट नहीं।"
  },
  "verification": {
    "en": "The FY 2026–27 advertised application window ended 30 November 2026 at 5:30 pm. No later reopening verified. Check the corporation for a new call.",
    "ta": "2026–27 அறிவிக்கப்பட்ட விண்ணப்ப காலம் 30 நவம்பர் 2026 மாலை 5.30 மணிக்கு முடிந்தது. புதிய காலம் உறுதி இல்லை; கழகத்தில் கேளுங்கள்.",
    "hi": "2026–27 घोषित आवेदन अवधि 30 नवंबर 2026 शाम 5:30 बजे समाप्त हुई। बाद में खुलने की पुष्टि नहीं; निगम से पूछें।"
  }
});

// Preliminary verified routes; current government roster or application intake remains official.
Object.assign(SCOPED_RULE_FIELDS,{
  "scopeAnnaCard": {
    "label": {
      "en": "Karnataka ration card",
      "ta": "கர்நாடக குடும்ப அட்டை",
      "hi": "कर्नाटक राशन कार्ड"
    },
    "q": {
      "en": "Which active Karnataka ration card lists you or your household?",
      "ta": "உங்கள் குடும்பத்தின் நடப்பு கர்நாடக குடும்ப அட்டை எந்த வகை?",
      "hi": "आपके परिवार का सक्रिय कर्नाटक राशन कार्ड किस प्रकार का है?"
    },
    "scoped": true,
    "options": {
      "phh": {
        "en": "PHH / BPL",
        "ta": "பி.எச்.எச் / பி.பி.எல்",
        "hi": "PHH / BPL"
      },
      "aay": {
        "en": "AAY",
        "ta": "ஏ.ஏ.ஒய்",
        "hi": "AAY"
      },
      "other": {
        "en": "NPHH / APL or other card",
        "ta": "என்.பி.எச்.எச் / ஏ.பி.எல் அல்லது பிற அட்டை",
        "hi": "NPHH / APL या अन्य कार्ड"
      },
      "none": {
        "en": "No qualifying ration card",
        "ta": "தகுதியான குடும்ப அட்டை இல்லை",
        "hi": "पात्र राशन कार्ड नहीं"
      }
    }
  },
  "scopeAnnaAayMembers": {
    "label": {
      "en": "AAY household members",
      "ta": "ஏ.ஏ.ஒய் குடும்ப உறுப்பினர்கள்",
      "hi": "AAY परिवार के सदस्य"
    },
    "q": {
      "en": "How many members are listed on your AAY ration card?",
      "ta": "உங்கள் ஏ.ஏ.ஒய் குடும்ப அட்டையில் எத்தனை உறுப்பினர்கள் உள்ளனர்?",
      "hi": "आपके AAY राशन कार्ड पर कितने सदस्य दर्ज हैं?"
    },
    "scoped": true,
    "options": {
      "fourPlus": {
        "en": "Four or more",
        "ta": "நான்கு அல்லது அதற்கு மேல்",
        "hi": "चार या अधिक"
      },
      "threeOrLess": {
        "en": "Three or fewer",
        "ta": "மூன்று அல்லது அதற்கு குறைவு",
        "hi": "तीन या कम"
      }
    }
  },
  "scopeSuryaConnection": {
    "label": {
      "en": "Electricity connection",
      "ta": "மின் இணைப்பு",
      "hi": "बिजली कनेक्शन"
    },
    "q": {
      "en": "Which type of electricity connection will the rooftop system serve?",
      "ta": "சூரிய மின் அமைப்பு எந்த வகை மின் இணைப்புக்கானது?",
      "hi": "छत का सौर संयंत्र किस प्रकार के बिजली कनेक्शन के लिए होगा?"
    },
    "scoped": true,
    "options": {
      "residential": {
        "en": "Grid-connected residential home",
        "ta": "மின் கட்டமைப்புடன் இணைந்த வீடு",
        "hi": "ग्रिड से जुड़ा घरेलू कनेक्शन"
      },
      "nonResidential": {
        "en": "Commercial, industrial, government or off-grid",
        "ta": "வணிகம், தொழிற்சாலை, அரசு அல்லது தனி மின் அமைப்பு",
        "hi": "व्यावसायिक, औद्योगिक, सरकारी या ऑफ-ग्रिड"
      },
      "otherRoute": {
        "en": "Housing society or another programme route",
        "ta": "குடியிருப்புச் சங்கம் அல்லது வேறு திட்ட வழி",
        "hi": "आवासीय सोसायटी या अन्य कार्यक्रम"
      }
    }
  },
  "scopeSuryaRoof": {
    "label": {
      "en": "Roof access",
      "ta": "கூரைப் பயன்பாடு",
      "hi": "छत की अनुमति"
    },
    "q": {
      "en": "Do you have access and permission to install solar panels on the roof?",
      "ta": "கூரையில் சூரிய மின் தகடுகள் அமைக்க இடமும் அனுமதியும் உள்ளதா?",
      "hi": "क्या आपको छत पर सौर पैनल लगाने की जगह और अनुमति है?"
    },
    "scoped": true
  },
  "scopeSuryaPrior": {
    "label": {
      "en": "Previous solar subsidy",
      "ta": "முந்தைய சூரிய மின் மானியம்",
      "hi": "पूर्व सौर सब्सिडी"
    },
    "q": {
      "en": "Which rooftop subsidy situation applies to you?",
      "ta": "சூரிய மின் மானியத்தில் உங்களுக்கு எந்த நிலை பொருந்தும்?",
      "hi": "छत की सौर सब्सिडी में आपकी स्थिति क्या है?"
    },
    "scoped": true,
    "options": {
      "new": {
        "en": "New system, no earlier solar subsidy",
        "ta": "புதிய அமைப்பு, முன் மானியம் இல்லை",
        "hi": "नया संयंत्र, पूर्व सब्सिडी नहीं"
      },
      "expandBelow3": {
        "en": "Earlier subsidised capacity below 3 kW; expanding",
        "ta": "முன் மானியம் பெற்ற திறன் 3 கிலோவாட்டுக்குக் குறைவு; விரிவாக்கம்",
        "hi": "पहले 3 किलोवाट से कम सब्सिडी वाला संयंत्र; विस्तार"
      },
      "noAdditional": {
        "en": "Already subsidised 3 kW or more, or unchanged / relocated subsidised system",
        "ta": "ஏற்கனவே 3 கிலோவாட் அல்லது மேல் மானியம், அல்லது அதே மானிய அமைப்பு மாற்றமில்லை / இடமாற்றம்",
        "hi": "पहले 3 किलोवाट या अधिक सब्सिडी, या वही सब्सिडी वाला संयंत्र / स्थानांतरण"
      },
      "other": {
        "en": "Another situation / unsure about earlier subsidy",
        "ta": "வேறு நிலை / முன் மானியம் உறுதி இல்லை",
        "hi": "अन्य स्थिति / पूर्व सब्सिडी अनिश्चित"
      }
    }
  }
});
Object.assign(SCOPED_RULE_SCHEMES,{"ka-anna-bhagya":{},"pm-surya-ghar":{}});
Object.assign(VERIFIED_SCHEMES["ka-anna-bhagya"],{
  "browseOnly": false,
  "scopedScreening": true,
  "criteria": {
    "state": "karnataka"
  },
  "profileChecks": {},
  "verify": [
    "sourceRules"
  ],
  "verification": {
    "en": "Karnataka food department must verify the active PHH/BPL or AAY card and current beneficiary roster. AAY households of three or fewer need official review: state reports limit the additional Anna Bhagya route in certain records to four or more, not basic NFSA ration eligibility. Current allocation and form of assistance may change; no guaranteed additional benefit.",
    "ta": "நடப்பு பி.எச்.எச், பி.பி.எல் அல்லது ஏ.ஏ.ஒய் குடும்ப அட்டை மற்றும் பயனாளர் பட்டியலை கர்நாடக உணவுத்துறை உறுதி செய்ய வேண்டும். மூன்று அல்லது குறைந்த உறுப்பினர் கொண்ட ஏ.ஏ.ஒய் குடும்பத்திற்கு கூடுதல் அன்ன பாக்யா உதவி அரசு உறுதி தேவை; அடிப்படை ரேஷன் தகுதி மறுப்பு அல்ல. நடப்பு உதவி வகை மற்றும் ஒதுக்கீடு மாறலாம். உதவி உறுதி இல்லை.",
    "hi": "कर्नाटक खाद्य विभाग सक्रिय PHH/BPL या AAY कार्ड और लाभार्थी सूची जाँचे। तीन या कम सदस्य वाले AAY परिवार की अतिरिक्त अन्न भाग्य सहायता की आधिकारिक पुष्टि आवश्यक है; मूल NFSA राशन का निषेध नहीं। वर्तमान आवंटन और सहायता का रूप बदल सकते हैं; अतिरिक्त लाभ सुनिश्चित नहीं।"
  },
  "verifiedOn": "2026-12-31"
});
Object.assign(VERIFIED_SCHEMES["pm-surya-ghar"],{
  "browseOnly": false,
  "scopedScreening": true,
  "criteria": {},
  "profileChecks": {},
  "verify": [
    "sourceRules"
  ],
  "verification": {
    "en": "This checks only the direct residential rooftop route. DISCOM verifies roof feasibility, account and capacity. Previous subsidised capacity below 3 kW may qualify for expansion only up to the remaining 3 kW ceiling; never a second subsidy on the same system. RWA/ULA and other routes need separate review. New direct registrations were paused on 18 December 2026; check the national portal for available slots. A screening result is not an open application or subsidy approval.",
    "ta": "இது நேரடி வீட்டு சூரிய மின் வழிக்கான ஆரம்ப சரிபார்ப்பு மட்டுமே. மின்வாரியம் கூரை, இணைப்பு, திறனை உறுதி செய்யும். முன் மானியம் பெற்ற திறன் 3 கிலோவாட்டுக்குக் குறைவானால் மீதித் திறன் வரை விரிவாக்கம் பரிசீலிக்கப்படும்; அதே அமைப்புக்கு இரண்டாம் மானியம் இல்லை. குடியிருப்புச் சங்கம் மற்றும் பிற வழி தனி ஆய்வு. 18 டிசம்பர் 2026 புதிய நேரடி பதிவுகள் நிறுத்தப்பட்டன; அரசு தளத்தில் வாய்ப்பு உறுதி செய்யுங்கள். இது விண்ணப்பம் திறந்திருப்பதோ மானியம் உறுதியோ அல்ல.",
    "hi": "यह केवल सीधे घरेलू छत मार्ग की प्रारंभिक जाँच है। DISCOM छत, कनेक्शन व क्षमता जाँचेगा। पहले 3 किलोवाट से कम सब्सिडी पर शेष सीमा तक विस्तार संभव है; उसी संयंत्र पर दूसरी सब्सिडी नहीं। RWA/ULA व अन्य मार्ग अलग जाँचें। 18 दिसंबर 2026 से नए सीधे पंजीकरण रुके हैं; राष्ट्रीय पोर्टल पर स्लॉट जाँचें। यह आवेदन उपलब्धता या अनुदान स्वीकृति नहीं है।"
  },
  "verifiedOn": "2026-12-31"
});
VERIFIED_SCHEMES["kl-kasp"].discoveryGuidance={
  "en": "KASP coverage depends on official beneficiary records, not age or income alone. Ask a KASP empanelled hospital help desk to check your household record. Do not delay urgent treatment.",
  "ta": "காஸ்ப் தகுதி அரசு பயனாளர் பதிவைப் பொறுத்தது; வயது அல்லது வருமானம் மட்டும் போதாது. அங்கீகரிக்கப்பட்ட காஸ்ப் மருத்துவமனை உதவி மையத்தில் குடும்பப் பதிவை உறுதி செய்யுங்கள். அவசர சிகிச்சையை தாமதிக்க வேண்டாம்.",
  "hi": "KASP कवरेज सरकारी लाभार्थी रिकॉर्ड पर निर्भर है, केवल आय या उम्र पर नहीं। सूचीबद्ध KASP अस्पताल सहायता कक्ष में परिवार का रिकॉर्ड जाँचें। आपात उपचार में देर न करें।"
};
VERIFIED_SCHEMES["tn-free-laptop"].discoveryGuidance={
  "en": "This older laptop programme is listed for reference only, not an active application. Explore the current Vetri Laptop scheme and check your institution with the official ELCOT portal.",
  "ta": "இந்தப் பழைய மடிக்கணினித் திட்டம் குறிப்புக்காக மட்டும்; நடப்பு விண்ணப்பம் அல்ல. தற்போதைய வெற்றி மடிக்கணினித் திட்டத்தை பார்த்து கல்வி நிறுவனத்துடன் அரசு எல்காட் தளத்தில் உறுதி செய்யுங்கள்.",
  "hi": "यह पुरानी लैपटॉप योजना केवल संदर्भ के लिए है, सक्रिय आवेदन नहीं। वर्तमान Vetri Laptop योजना देखें और आधिकारिक ELCOT पोर्टल पर संस्थान से पुष्टि करें।"
};
VERIFIED_SCHEMES["tn-tribal-scholarship"].discoveryGuidance={
  "en": "This is a supplementary scholarship based on verified base scholarship and institutional records. The college scholarship office and Tribal Welfare Department must confirm the specific route and applicable fee; no separate general grant is assumed.",
  "ta": "இது அடிப்படை கல்வி உதவித்தொகை மற்றும் கல்வி நிறுவனப் பதிவின் அடிப்படையிலான கூடுதல் உதவி. கல்லூரி உதவித்தொகை அலுவலகம் மற்றும் பழங்குடியினர் நலத்துறை பொருந்தும் வழி, கட்டணத்தை உறுதி செய்ய வேண்டும். தனி பொது உதவி உறுதி இல்லை.",
  "hi": "यह सत्यापित मूल छात्रवृत्ति और संस्थान रिकॉर्ड पर आधारित पूरक सहायता है। कॉलेज छात्रवृत्ति कार्यालय और जनजातीय कल्याण विभाग लागू मार्ग और शुल्क जाँचें। अलग सामान्य अनुदान न मानें।"
};
VERIFIED_SCHEMES["tn-girl-child-protection"].discoveryGuidance={
  "en": "Official sources conflict on an age condition for this scheme. Ask the District Social Welfare Office to confirm the current family, income and existing certificate requirements before applying. JanMitra cannot decide this route from conflicting rules.",
  "ta": "இந்தத் திட்டத்தின் வயது நிபந்தனையில் அரசு ஆதாரங்கள் முரண்படுகின்றன. நடப்பு குடும்பம், வருமானம், ஏற்கெனவே உள்ள சான்று நிபந்தனைகளை மாவட்ட சமூக நல அலுவலகத்தில் உறுதி செய்யுங்கள். முரண்பட்ட விதிகளால் ஜனமித்ரா தகுதியை முடிவு செய்ய முடியாது.",
  "hi": "इस योजना की आयु शर्त पर सरकारी स्रोतों में अंतर है। वर्तमान परिवार, आय और मौजूदा प्रमाणपत्र की शर्तें जिला समाज कल्याण कार्यालय से पुष्टि करें। विरोधी नियमों से JanMitra निर्णय नहीं कर सकता।"
};
VERIFIED_SCHEMES["tn-disability-bus-concession"].discoveryGuidance={
  "en": "Travel concession depends on the current transport order, disability category, bus type, distance and escort rules. Confirm the applicable route with the District Differently Abled Welfare Officer or bus operator; updated fare rules are not fully verified.",
  "ta": "பயணச் சலுகை நடப்பு போக்குவரத்து ஆணை, மாற்றுத்திறன் பிரிவு, பேருந்து வகை, தூரம், துணையாளர் விதியைப் பொறுத்தது. மாவட்ட மாற்றுத்திறனாளிகள் நல அலுவலர் அல்லது பேருந்து நிறுவனத்திடம் உறுதி செய்யுங்கள்; முழு நடப்பு கட்டண விதி உறுதி இல்லை.",
  "hi": "यात्रा रियायत वर्तमान परिवहन आदेश, दिव्यांग श्रेणी, बस प्रकार, दूरी और सहायक के नियम पर निर्भर है। जिला दिव्यांग कल्याण अधिकारी या बस संचालक से पुष्टि करें; पूरा नया किराया नियम सत्यापित नहीं है।"
};
VERIFIED_SCHEMES["ka-udyogini"].discoveryGuidance={
  "en": "The verified 2026–27 application window ended 30 November 2026. Check the Karnataka State Women Development Corporation for the next notice and the participating bank for current eligibility. No fresh opening is verified.",
  "ta": "2026–27 உறுதி செய்யப்பட்ட விண்ணப்ப காலம் 30 நவம்பர் 2026 முடிந்தது. அடுத்த அறிவிப்பை கர்நாடக மகளிர் மேம்பாட்டுக் கழகத்திலும் நடப்பு தகுதியை சம்பந்தப்பட்ட வங்கியிலும் உறுதி செய்யுங்கள். புதிய காலம் உறுதி இல்லை.",
  "hi": "सत्यापित 2026–27 आवेदन अवधि 30 नवंबर 2026 को समाप्त हुई। अगली सूचना कर्नाटक महिला विकास निगम से और वर्तमान पात्रता संबंधित बैंक से जाँचें। नया आवेदन खुलना सत्यापित नहीं है।"
};
VERIFIED_SCHEMES["tn-innuyir-kaappom-48"].discoveryGuidance={
  "en": "For a road accident emergency, seek immediate medical treatment at the nearest appropriate hospital. The treating hospital verifies the official emergency scheme route. Do not wait for an eligibility check, documents or insurance.",
  "ta": "சாலை விபத்து அவசரத்தில் உடனடியாக அருகிலுள்ள பொருத்தமான மருத்துவமனையில் சிகிச்சை பெறுங்கள். சிகிச்சை அளிக்கும் மருத்துவமனை திட்ட வழியை உறுதி செய்யும். தகுதி சோதனை, ஆவணம் அல்லது காப்பீட்டுக்காக காத்திருக்க வேண்டாம்.",
  "hi": "सड़क दुर्घटना में तुरंत निकटतम उपयुक्त अस्पताल में इलाज लें। अस्पताल आधिकारिक आपात योजना की पुष्टि करेगा। पात्रता जाँच, दस्तावेज या बीमा के लिए प्रतीक्षा न करें।"
};
VERIFIED_SCHEMES["tn-makkalai-thedi-maruthuvam"].discoveryGuidance={
  "en": "A healthcare outreach team must assess your care needs. Contact your nearest Primary Health Centre or local health worker for the appropriate home-care or follow-up service. No diagnosis or automatic clinical eligibility is determined here.",
  "ta": "உங்கள் சிகிச்சை தேவையை மருத்துவக் குழு மதிப்பிட வேண்டும். வீட்டு சிகிச்சை அல்லது தொடர் சேவைக்கு அருகிலுள்ள ஆரம்ப சுகாதார நிலையம் அல்லது சுகாதாரப் பணியாளரை அணுகுங்கள். இங்கு நோயறிதல் அல்லது மருத்துவத் தகுதி முடிவு செய்யப்படாது.",
  "hi": "स्वास्थ्य दल को आपकी देखभाल की जरूरत जाँचनी होगी। घर पर देखभाल या फॉलो-अप के लिए निकटतम प्राथमिक स्वास्थ्य केंद्र या स्वास्थ्यकर्मी से संपर्क करें। यहाँ निदान या स्वतः चिकित्सकीय पात्रता तय नहीं होती।"
};
VERIFIED_SCHEMES["tn-padham-paadhukappom"].discoveryGuidance={
  "en": "A clinician must assess diabetic foot risk and the need for referral. Ask your Primary Health Centre or diabetes clinic for the appropriate screening. JanMitra does not diagnose or decide clinical eligibility.",
  "ta": "நீரிழிவு பாத அபாயம் மற்றும் பரிந்துரை தேவையை மருத்துவர் மதிப்பிட வேண்டும். ஆரம்ப சுகாதார நிலையம் அல்லது நீரிழிவு மருத்துவ மையத்தில் பரிசோதனை கேளுங்கள். ஜனமித்ரா நோயறிதல் அல்லது மருத்துவத் தகுதியை முடிவு செய்யாது.",
  "hi": "चिकित्सक मधुमेह संबंधी पैर के जोखिम और रेफरल की जरूरत जाँचे। प्राथमिक स्वास्थ्य केंद्र या मधुमेह क्लिनिक में उचित जाँच कराएँ। JanMitra निदान या चिकित्सकीय पात्रता तय नहीं करता।"
};
