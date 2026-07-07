// ============================================
// SMART BHARAT - AI-Powered Civic Companion
// Complete Application JavaScript
// ============================================

// ----- CONFIGURATION -----
const CONFIG = {
  geminiApiUrl: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent',
  apiKey: localStorage.getItem('smartBharat_apiKey') || '',
  defaultLang: 'en',
  maxChatHistory: 50,
};

// ----- GOVERNMENT SERVICES DATABASE -----
const SERVICES_DATABASE = [
  {
    id: 'aadhaar',
    name: 'Aadhaar Card',
    nameHi: 'आधार कार्ड',
    category: 'identity',
    icon: '🪪',
    description: 'Apply for new Aadhaar, update details, or download e-Aadhaar. Aadhaar is a 12-digit unique identity number issued by UIDAI to residents of India.',
    descriptionHi: 'नया आधार आवेदन करें, विवरण अपडेट करें, या ई-आधार डाउनलोड करें। आधार UIDAI द्वारा भारत के निवासियों को जारी किया गया 12 अंकों का विशिष्ट पहचान नंबर है।',
    documents: ['Proof of Identity (Passport/PAN/Voter ID)', 'Proof of Address (Utility Bill/Bank Statement)', 'Date of Birth Proof', 'Passport-size Photograph'],
    eligibility: 'Any resident of India, regardless of age or citizenship status.',
    link: 'https://uidai.gov.in',
    processingTime: '15-30 days',
    fee: 'Free (new enrollment) / ₹50 (update)',
  },
  {
    id: 'pan-card',
    name: 'PAN Card',
    nameHi: 'पैन कार्ड',
    category: 'identity',
    icon: '💳',
    description: 'Apply for Permanent Account Number (PAN) card for income tax and financial transactions. Essential for banking, investments, and tax filing.',
    descriptionHi: 'आयकर और वित्तीय लेनदेन के लिए स्थायी खाता संख्या (PAN) कार्ड के लिए आवेदन करें। बैंकिंग, निवेश और कर दाखिल करने के लिए आवश्यक।',
    documents: ['Proof of Identity (Aadhaar/Voter ID/Passport)', 'Proof of Address', 'Date of Birth Proof', '2 Passport-size Photographs'],
    eligibility: 'Any Indian citizen, NRI, or entity earning income in India.',
    link: 'https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html',
    processingTime: '15-20 days',
    fee: '₹107 (Indian address) / ₹1,017 (Foreign address)',
  },
  {
    id: 'passport',
    name: 'Passport',
    nameHi: 'पासपोर्ट',
    category: 'identity',
    icon: '📘',
    description: 'Apply for new passport, renewal, or re-issue. Passport Seva Project provides passport services across India through Passport Seva Kendras.',
    descriptionHi: 'नया पासपोर्ट, नवीनीकरण या पुनः जारी करने के लिए आवेदन करें। पासपोर्ट सेवा परियोजना पासपोर्ट सेवा केंद्रों के माध्यम से भारत भर में पासपोर्ट सेवाएं प्रदान करती है।',
    documents: ['Aadhaar Card', 'PAN Card', 'Voter ID', 'Birth Certificate', 'Address Proof', 'Self-attested Photographs'],
    eligibility: 'Indian citizens. Minor passports require parents\' documents.',
    link: 'https://www.passportindia.gov.in',
    processingTime: '7-30 days (normal) / 1-3 days (tatkal)',
    fee: '₹1,500 (normal/36 pages) / ₹3,500 (tatkal)',
  },
  {
    id: 'ration-card',
    name: 'Ration Card',
    nameHi: 'राशन कार्ड',
    category: 'identity',
    icon: '🍚',
    description: 'Apply for new ration card or update existing one. Entitles families to subsidized food grains under the National Food Security Act (NFSA).',
    descriptionHi: 'नया राशन कार्ड आवेदन करें या मौजूदा अपडेट करें। राष्ट्रीय खाद्य सुरक्षा अधिनियम (NFSA) के तहत परिवारों को सब्सिडी वाले खाद्यान्न का अधिकार।',
    documents: ['Aadhaar Card of all family members', 'Address Proof', 'Income Certificate', 'Passport-size Photos', 'Gas Connection Details'],
    eligibility: 'Indian families below specified income thresholds (varies by state).',
    link: 'https://nfsa.gov.in',
    processingTime: '15-30 days',
    fee: 'Free',
  },
  {
    id: 'voter-id',
    name: 'Voter ID (EPIC)',
    nameHi: 'मतदाता पहचान पत्र',
    category: 'identity',
    icon: '🗳️',
    description: 'Apply for Electors Photo Identity Card to exercise your right to vote in elections. Register online through the NVSP portal.',
    descriptionHi: 'चुनावों में मतदान करने के अपने अधिकार का प्रयोग करने के लिए मतदाता फोटो पहचान पत्र के लिए आवेदन करें। NVSP पोर्टल के माध्यम से ऑनलाइन पंजीकरण करें।',
    documents: ['Proof of Age (Birth Certificate/10th Marksheet)', 'Proof of Address', 'Passport-size Photograph'],
    eligibility: 'Indian citizen aged 18 years or above.',
    link: 'https://voters.eci.gov.in',
    processingTime: '15-30 days',
    fee: 'Free',
  },
  {
    id: 'driving-license',
    name: 'Driving License',
    nameHi: 'ड्राइविंग लाइसेंस',
    category: 'identity',
    icon: '🚗',
    description: 'Apply for learner\'s license or permanent driving license. Manage renewals, international permits, and address changes through Parivahan Sewa.',
    descriptionHi: 'लर्नर लाइसेंस या स्थायी ड्राइविंग लाइसेंस के लिए आवेदन करें। परिवहन सेवा के माध्यम से नवीनीकरण, अंतर्राष्ट्रीय परमिट और पता परिवर्तन प्रबंधित करें।',
    documents: ['Aadhaar Card', 'Address Proof', 'Age Proof', 'Medical Certificate (Form 1-A)', 'Passport-size Photographs'],
    eligibility: 'Indian residents: 16+ years for gearless 2-wheeler; 18+ for others.',
    link: 'https://parivahan.gov.in',
    processingTime: '7-30 days',
    fee: '₹200 (Learner) / ₹500 (Permanent)',
  },
  {
    id: 'pm-kisan',
    name: 'PM Kisan Samman Nidhi',
    nameHi: 'पीएम किसान सम्मान निधि',
    category: 'agriculture',
    icon: '🌾',
    description: 'Income support of ₹6,000 per year in 3 equal installments to small and marginal farmer families. Direct benefit transfer to bank accounts.',
    descriptionHi: 'छोटे और सीमांत किसान परिवारों को 3 समान किस्तों में प्रति वर्ष ₹6,000 की आय सहायता। बैंक खातों में सीधे लाभ हस्तांतरण।',
    documents: ['Aadhaar Card', 'Land Records / Khasra-Khatauni', 'Bank Account Details', 'Mobile Number linked to Aadhaar'],
    eligibility: 'Small and marginal farmers with cultivable land up to 2 hectares.',
    link: 'https://pmkisan.gov.in',
    processingTime: 'Installments every 4 months',
    fee: 'Free',
  },
  {
    id: 'ayushman-bharat',
    name: 'Ayushman Bharat (PM-JAY)',
    nameHi: 'आयुष्मान भारत (पीएम-जय)',
    category: 'health',
    icon: '🏥',
    description: 'Health insurance coverage of ₹5 lakh per family per year for secondary and tertiary hospitalization. Covers 1,949+ medical procedures across empanelled hospitals.',
    descriptionHi: 'माध्यमिक और तृतीयक अस्पताल में भर्ती के लिए प्रति परिवार प्रति वर्ष ₹5 लाख का स्वास्थ्य बीमा कवरेज। सूचीबद्ध अस्पतालों में 1,949+ चिकित्सा प्रक्रियाएं कवर।',
    documents: ['Aadhaar Card', 'Ration Card', 'Mobile Number', 'SECC Database Entry / Eligible Family ID'],
    eligibility: 'Families listed in SECC 2011 database; deprived rural & urban worker families.',
    link: 'https://pmjay.gov.in',
    processingTime: 'Instant (e-card generation)',
    fee: 'Free',
  },
  {
    id: 'pm-awas-yojana',
    name: 'PM Awas Yojana',
    nameHi: 'पीएम आवास योजना',
    category: 'housing',
    icon: '🏠',
    description: 'Affordable housing for all by 2024. Provides financial assistance for construction or purchase of a house. Covers both urban and rural areas.',
    descriptionHi: '2024 तक सभी के लिए किफायती आवास। मकान के निर्माण या खरीद के लिए वित्तीय सहायता प्रदान करता है। शहरी और ग्रामीण दोनों क्षेत्रों को कवर करता है।',
    documents: ['Aadhaar Card', 'Income Certificate', 'Address Proof', 'Bank Account', 'Land Documents (for rural)', 'Caste Certificate (if applicable)'],
    eligibility: 'EWS/LIG/MIG families without a pucca house. Annual income limits vary by category.',
    link: 'https://pmaymis.gov.in',
    processingTime: '3-6 months',
    fee: 'Free application',
  },
  {
    id: 'mudra-loan',
    name: 'PM Mudra Yojana',
    nameHi: 'पीएम मुद्रा योजना',
    category: 'finance',
    icon: '🏦',
    description: 'Collateral-free loans up to ₹10 lakh for micro and small enterprises. Three categories: Shishu (up to ₹50K), Kishore (₹50K-5L), Tarun (₹5L-10L).',
    descriptionHi: 'सूक्ष्म और छोटे उद्यमों के लिए ₹10 लाख तक के संपार्श्विक-मुक्त ऋण। तीन श्रेणियां: शिशु (₹50K तक), किशोर (₹50K-5L), तरुण (₹5L-10L)।',
    documents: ['Aadhaar Card', 'PAN Card', 'Business Plan', 'Identity & Address Proof', 'Caste Certificate (if applicable)', 'Bank Statements'],
    eligibility: 'Non-corporate, non-farm small/micro enterprises needing loans up to ₹10 lakh.',
    link: 'https://www.mudra.org.in',
    processingTime: '7-15 days',
    fee: 'No processing fee',
  },
  {
    id: 'sukanya-samriddhi',
    name: 'Sukanya Samriddhi Yojana',
    nameHi: 'सुकन्या समृद्धि योजना',
    category: 'finance',
    icon: '👧',
    description: 'Small savings scheme for the girl child with attractive interest rate (~8.2% p.a.). Deposit ₹250 to ₹1.5 lakh per year. Matures when the girl turns 21.',
    descriptionHi: 'आकर्षक ब्याज दर (~8.2% प्रति वर्ष) के साथ बालिकाओं के लिए लघु बचत योजना। प्रति वर्ष ₹250 से ₹1.5 लाख जमा करें। लड़की के 21 वर्ष होने पर परिपक्व।',
    documents: ['Girl Child Birth Certificate', 'Parent/Guardian Aadhaar & PAN', 'Address Proof', 'Passport-size Photo of Girl & Guardian'],
    eligibility: 'Parents/guardians of girl child below 10 years of age. Maximum 2 accounts per family.',
    link: 'https://www.india.gov.in/sukanya-samriddhi-yojna',
    processingTime: 'Account opened instantly at post office/bank',
    fee: 'Minimum ₹250 deposit',
  },
  {
    id: 'jan-dhan',
    name: 'PM Jan Dhan Yojana',
    nameHi: 'पीएम जन धन योजना',
    category: 'finance',
    icon: '💰',
    description: 'Zero balance bank account with RuPay debit card and ₹2 lakh accident insurance cover. Financial inclusion initiative providing banking services to the unbanked.',
    descriptionHi: 'RuPay डेबिट कार्ड और ₹2 लाख दुर्घटना बीमा कवर के साथ शून्य बैलेंस बैंक खाता। बिना बैंक खाते वाले लोगों को बैंकिंग सेवाएं प्रदान करने की वित्तीय समावेशन पहल।',
    documents: ['Aadhaar Card or any ID Proof', 'Passport-size Photograph'],
    eligibility: 'Any Indian citizen aged 10+ who does not have a bank account.',
    link: 'https://pmjdy.gov.in',
    processingTime: 'Same day',
    fee: 'Free',
  },
  {
    id: 'skill-india',
    name: 'Skill India Mission',
    nameHi: 'कौशल भारत मिशन',
    category: 'employment',
    icon: '🛠️',
    description: 'Free skill development training programs under PMKVY. Provides industry-relevant certifications, placement assistance, and entrepreneurship support.',
    descriptionHi: 'PMKVY के तहत मुफ्त कौशल विकास प्रशिक्षण कार्यक्रम। उद्योग-प्रासंगिक प्रमाणन, प्लेसमेंट सहायता और उद्यमिता सहायता प्रदान करता है।',
    documents: ['Aadhaar Card', 'Educational Certificates', 'Bank Account Details', 'Passport-size Photographs'],
    eligibility: 'Indian citizens, especially youth between 15-45 years. No minimum qualification for many courses.',
    link: 'https://www.skillindia.gov.in',
    processingTime: 'Course duration varies (300-1200 hours)',
    fee: 'Free',
  },
  {
    id: 'ujjwala',
    name: 'PM Ujjwala Yojana',
    nameHi: 'पीएम उज्ज्वला योजना',
    category: 'housing',
    icon: '🔥',
    description: 'Free LPG connection to women from BPL households. Aims to provide clean cooking fuel and improve health of rural women by replacing firewood.',
    descriptionHi: 'BPL परिवारों की महिलाओं को मुफ्त LPG कनेक्शन। लकड़ी को बदलकर स्वच्छ रसोई ईंधन प्रदान करने और ग्रामीण महिलाओं के स्वास्थ्य में सुधार का लक्ष्य।',
    documents: ['Aadhaar Card', 'BPL Ration Card', 'Bank Account Details', 'Passport-size Photograph', 'Address Proof'],
    eligibility: 'Women from BPL/SC/ST/OBC/minority/forest-dweller households without existing LPG connection.',
    link: 'https://www.pmujjwalayojana.com',
    processingTime: '15-30 days',
    fee: 'Free (₹1,600 subsidy for connection)',
  },
  {
    id: 'svanidhi',
    name: 'PM SVANidhi',
    nameHi: 'पीएम स्वनिधि',
    category: 'finance',
    icon: '🏪',
    description: 'Micro-credit facility for street vendors — loans of ₹10,000, ₹20,000, and ₹50,000 with 7% interest subsidy. Promotes digital transactions among vendors.',
    descriptionHi: 'स्ट्रीट वेंडर्स के लिए माइक्रो-क्रेडिट सुविधा — 7% ब्याज सब्सिडी के साथ ₹10,000, ₹20,000 और ₹50,000 के ऋण। वेंडर्स के बीच डिजिटल लेनदेन को बढ़ावा देता है।',
    documents: ['Certificate of Vending / Letter of Recommendation', 'Aadhaar Card', 'Bank Account', 'Passport-size Photo'],
    eligibility: 'Street vendors with Certificate of Vending or identified in ULB survey.',
    link: 'https://pmsvanidhi.mohua.gov.in',
    processingTime: '15-30 days',
    fee: 'Free; 7% interest subsidy',
  },
  {
    id: 'mgnrega',
    name: 'MGNREGA Job Card',
    nameHi: 'मनरेगा जॉब कार्ड',
    category: 'employment',
    icon: '👷',
    description: 'Guaranteed 100 days of wage employment per year to rural household adults. Apply for a Job Card and demand work within 15 days of application.',
    descriptionHi: 'ग्रामीण परिवार के वयस्कों को प्रति वर्ष 100 दिन की मजदूरी रोजगार की गारंटी। जॉब कार्ड के लिए आवेदन करें और आवेदन के 15 दिनों के भीतर काम की मांग करें।',
    documents: ['Aadhaar Card', 'Address Proof (Rural)', 'Passport-size Photograph', 'Bank/Post Office Account Details'],
    eligibility: 'Adult members of rural households willing to do unskilled manual work.',
    link: 'https://nrega.nic.in',
    processingTime: 'Job Card in 15 days; Work within 15 days of demand',
    fee: 'Free',
  },
  {
    id: 'income-certificate',
    name: 'Income Certificate',
    nameHi: 'आय प्रमाण पत्र',
    category: 'legal',
    icon: '📄',
    description: 'Official certificate declaring annual family income. Required for government scheme applications, educational admissions, fee waivers, and subsidies.',
    descriptionHi: 'वार्षिक पारिवारिक आय घोषित करने वाला आधिकारिक प्रमाण पत्र। सरकारी योजना आवेदन, शैक्षिक प्रवेश, शुल्क छूट और सब्सिडी के लिए आवश्यक।',
    documents: ['Aadhaar Card', 'Ration Card', 'Self-declaration Affidavit', 'Salary Slip or Income Proof', 'Employer Certificate (if employed)'],
    eligibility: 'Any Indian resident needing official income verification.',
    link: 'https://serviceonline.gov.in',
    processingTime: '7-15 days',
    fee: '₹10-₹50 (varies by state)',
  },
  {
    id: 'caste-certificate',
    name: 'Caste Certificate',
    nameHi: 'जाति प्रमाण पत्र',
    category: 'legal',
    icon: '📃',
    description: 'Official certificate verifying caste/community status. Required for reservations in education, employment, and government scheme benefits.',
    descriptionHi: 'जाति/समुदाय की स्थिति सत्यापित करने वाला आधिकारिक प्रमाण पत्र। शिक्षा, रोजगार और सरकारी योजना लाभों में आरक्षण के लिए आवश्यक।',
    documents: ['Aadhaar Card', 'Ration Card', 'Father\'s Caste Certificate', 'Self-declaration Affidavit', 'School Certificate'],
    eligibility: 'Citizens belonging to SC/ST/OBC categories as notified by the government.',
    link: 'https://serviceonline.gov.in',
    processingTime: '15-30 days',
    fee: '₹10-₹50 (varies by state)',
  },
  {
    id: 'rti',
    name: 'RTI Filing',
    nameHi: 'RTI दाखिल करना',
    category: 'legal',
    icon: '⚖️',
    description: 'File Right to Information applications to seek information from any public authority. Every citizen\'s right under the RTI Act, 2005.',
    descriptionHi: 'किसी भी सार्वजनिक प्राधिकरण से जानकारी प्राप्त करने के लिए सूचना का अधिकार आवेदन दाखिल करें। RTI अधिनियम, 2005 के तहत हर नागरिक का अधिकार।',
    documents: ['Written Application (in English/Hindi/Regional language)', 'Fee Payment Receipt (₹10)', 'No documents needed from applicant'],
    eligibility: 'Any Indian citizen. No reason or justification needed for seeking information.',
    link: 'https://rtionline.gov.in',
    processingTime: '30 days (response deadline)',
    fee: '₹10 (BPL applicants exempted)',
  },
  {
    id: 'property-registration',
    name: 'Property Registration',
    nameHi: 'संपत्ति पंजीकरण',
    category: 'legal',
    icon: '🏢',
    description: 'Register sale deeds, gift deeds, lease deeds, and other property documents at the Sub-Registrar office. Mandatory for legal property ownership transfer.',
    descriptionHi: 'उप-पंजीयक कार्यालय में बिक्री विलेख, उपहार विलेख, पट्टा विलेख और अन्य संपत्ति दस्तावेज़ पंजीकृत करें। कानूनी संपत्ति स्वामित्व हस्तांतरण के लिए अनिवार्य।',
    documents: ['Sale Deed Draft', 'ID Proof of Buyer & Seller', 'Property Documents (Title Deed, Survey No.)', 'Encumbrance Certificate', 'PAN Card', 'Passport-size Photos', 'Stamp Duty Payment Receipt'],
    eligibility: 'Any person buying, selling, or transferring property in India.',
    link: 'https://registration.gov.in',
    processingTime: '1-7 days',
    fee: 'Stamp Duty (5-7% of property value) + Registration Fee (1%)',
  },
  {
    id: 'gst-registration',
    name: 'GST Registration',
    nameHi: 'GST पंजीकरण',
    category: 'finance',
    icon: '🧾',
    description: 'Register for Goods and Services Tax. Mandatory for businesses with turnover exceeding ₹40 lakh (₹20 lakh for services). Enables tax collection and input credits.',
    descriptionHi: 'वस्तु एवं सेवा कर के लिए पंजीकरण करें। ₹40 लाख (सेवाओं के लिए ₹20 लाख) से अधिक टर्नओवर वाले व्यवसायों के लिए अनिवार्य।',
    documents: ['PAN Card', 'Aadhaar Card', 'Business Registration Proof', 'Bank Account Details', 'Address Proof of Business', 'Photographs', 'Digital Signature'],
    eligibility: 'Businesses with annual turnover exceeding ₹40 lakh (goods) or ₹20 lakh (services).',
    link: 'https://www.gst.gov.in',
    processingTime: '3-7 working days',
    fee: 'Free',
  },
  {
    id: 'digital-india',
    name: 'Digital India Services',
    nameHi: 'डिजिटल इंडिया सेवाएं',
    category: 'identity',
    icon: '📱',
    description: 'Access DigiLocker for digital documents, UMANG app for 1,200+ government services, and e-Sign for paperless authentication.',
    descriptionHi: 'डिजिटल दस्तावेजों के लिए DigiLocker, 1,200+ सरकारी सेवाओं के लिए UMANG ऐप और कागज रहित प्रमाणीकरण के लिए e-Sign तक पहुंचें।',
    documents: ['Aadhaar Card', 'Mobile Number linked to Aadhaar'],
    eligibility: 'Any Indian citizen with an Aadhaar-linked mobile number.',
    link: 'https://www.digilocker.gov.in',
    processingTime: 'Instant',
    fee: 'Free',
  },
  {
    id: 'birth-death-cert',
    name: 'Birth / Death Certificate',
    nameHi: 'जन्म / मृत्यु प्रमाण पत्र',
    category: 'identity',
    icon: '📋',
    description: 'Register births and deaths and obtain official certificates. Required for school admissions, passport, and many legal purposes.',
    descriptionHi: 'जन्म और मृत्यु का पंजीकरण करें और आधिकारिक प्रमाण पत्र प्राप्त करें। स्कूल प्रवेश, पासपोर्ट और कई कानूनी उद्देश्यों के लिए आवश्यक।',
    documents: ['Hospital Discharge Summary / Delivery Record', 'Parents\' ID Proof (Aadhaar/Voter ID)', 'Marriage Certificate', 'Address Proof'],
    eligibility: 'Any birth or death occurring in India must be registered within 21 days.',
    link: 'https://crsorgi.gov.in',
    processingTime: '7-15 days',
    fee: 'Free (within 21 days) / ₹5-₹25 (late registration)',
  },
  {
    id: 'domicile-certificate',
    name: 'Domicile Certificate',
    nameHi: 'अधिवास प्रमाण पत्र',
    category: 'legal',
    icon: '🏡',
    description: 'Proves your permanent residence in a particular state. Required for state-level admissions, jobs, and schemes that offer domicile-based benefits.',
    descriptionHi: 'किसी विशेष राज्य में आपके स्थायी निवास को प्रमाणित करता है। राज्य-स्तरीय प्रवेश, नौकरियों और अधिवास-आधारित लाभ प्रदान करने वाली योजनाओं के लिए आवश्यक।',
    documents: ['Aadhaar Card', 'Ration Card', 'Proof of Residence (3+ years)', 'Birth Certificate or School Certificate', 'Affidavit of Residence'],
    eligibility: 'Residents who have lived in a state for a specified continuous period (usually 10-15 years).',
    link: 'https://serviceonline.gov.in',
    processingTime: '15-30 days',
    fee: '₹10-₹100 (varies by state)',
  },
  {
    id: 'education-scholarship',
    name: 'National Scholarship Portal',
    nameHi: 'राष्ट्रीय छात्रवृत्ति पोर्टल',
    category: 'education',
    icon: '🎓',
    description: 'One-stop portal for central and state government scholarships. Pre-matric, post-matric, and merit-cum-means scholarships for all categories.',
    descriptionHi: 'केंद्र और राज्य सरकार की छात्रवृत्तियों के लिए वन-स्टॉप पोर्टल। सभी श्रेणियों के लिए प्री-मैट्रिक, पोस्ट-मैट्रिक और मेरिट-कम-मीन्स छात्रवृत्तियां।',
    documents: ['Aadhaar Card', 'Income Certificate', 'Caste Certificate (if applicable)', 'Previous Year Marksheet', 'Bank Account', 'Institute Verification', 'Fee Receipt'],
    eligibility: 'Students from EWS/SC/ST/OBC/Minority communities with family income below specified limits.',
    link: 'https://scholarships.gov.in',
    processingTime: 'Application window: July-November annually',
    fee: 'Free',
  },
];

// ----- CATEGORIES -----
const CATEGORIES = [
  { id: 'all', name: 'All Services', nameHi: 'सभी सेवाएं', icon: '📋' },
  { id: 'identity', name: 'Identity & Documents', nameHi: 'पहचान और दस्तावेज़', icon: '🪪' },
  { id: 'finance', name: 'Financial Services', nameHi: 'वित्तीय सेवाएं', icon: '💰' },
  { id: 'health', name: 'Healthcare', nameHi: 'स्वास्थ्य सेवा', icon: '🏥' },
  { id: 'education', name: 'Education', nameHi: 'शिक्षा', icon: '📚' },
  { id: 'housing', name: 'Housing & Urban', nameHi: 'आवास और शहरी', icon: '🏠' },
  { id: 'agriculture', name: 'Agriculture', nameHi: 'कृषि', icon: '🌾' },
  { id: 'legal', name: 'Legal & RTI', nameHi: 'कानूनी और RTI', icon: '⚖️' },
  { id: 'employment', name: 'Employment & Skills', nameHi: 'रोजगार और कौशल', icon: '💼' },
];

// ----- MULTILINGUAL SUPPORT -----
const TRANSLATIONS = {
  en: {
    heroTitle: 'Smart Bharat',
    heroSubtitle: 'Your AI-Powered Civic Companion',
    heroDescription: 'Access government services, report public issues, and get personalized assistance through intelligent AI — all in your language.',
    startChat: 'Start Chatting',
    exploreServices: 'Explore Services',
    chatPlaceholder: 'Ask about any government service, scheme, or civic issue...',
    send: 'Send',
    services: 'Services',
    reportIssue: 'Report Issue',
    trackComplaint: 'Track Complaint',
    schemes: 'Schemes',
    searchServices: 'Search government services...',
    welcomeMessage: "Namaste! 🙏 I'm your Smart Bharat AI companion. I can help you with:\n\n🔹 Finding government services & schemes\n🔹 Document requirements & eligibility\n🔹 Filing complaints & tracking them\n🔹 Understanding your rights (RTI)\n🔹 Multilingual assistance\n\nHow can I help you today?",
    chatTitle: 'AI Civic Assistant',
    chatSubtitle: 'Ask me anything about government services',
    servicesTitle: 'Government Services Directory',
    servicesSubtitle: 'Browse and search 24+ government services and schemes',
    reportTitle: 'Report a Civic Issue',
    reportSubtitle: 'File complaints about public infrastructure, services, or governance',
    trackTitle: 'Track Your Complaint',
    trackSubtitle: 'Enter your complaint ID to check its current status',
    schemesTitle: 'Find Eligible Schemes',
    schemesSubtitle: 'Enter your details to discover government schemes you qualify for',
    fullName: 'Full Name',
    phoneNumber: 'Phone Number',
    issueCategory: 'Issue Category',
    location: 'Location',
    issueDescription: 'Describe the issue in detail',
    attachPhoto: 'Attach Photo (optional)',
    submitReport: 'Submit Report',
    complaintId: 'Complaint ID',
    trackBtn: 'Track Status',
    age: 'Age',
    gender: 'Gender',
    male: 'Male',
    female: 'Female',
    other: 'Other',
    annualIncome: 'Annual Income (₹)',
    occupation: 'Occupation',
    state: 'State',
    category: 'Category (Caste)',
    general: 'General',
    findSchemes: 'Find Eligible Schemes',
    viewDetails: 'View Details',
    applyNow: 'Apply Now',
    documentsRequired: 'Documents Required',
    eligibilityCriteria: 'Eligibility',
    processingTime: 'Processing Time',
    fees: 'Fees',
    officialWebsite: 'Official Website',
    askAiAbout: 'Ask AI About This',
    close: 'Close',
    apiKeyTitle: 'Set Gemini API Key',
    apiKeyDesc: 'Enter your Google Gemini API key to enable AI-powered chat. Get a free key from Google AI Studio.',
    apiKeyPlaceholder: 'Enter your API key...',
    saveKey: 'Save Key',
    getKey: 'Get Free API Key',
    noResults: 'No services found matching your search.',
    noComplaints: 'No complaints filed yet.',
    complaintNotFound: 'Complaint not found. Please check the ID and try again.',
    submitted: 'Submitted',
    underReview: 'Under Review',
    inProgress: 'In Progress',
    resolved: 'Resolved',
    statusSubmitted: 'Your complaint has been registered successfully.',
    statusUnderReview: 'Your complaint is being reviewed by the concerned department.',
    statusInProgress: 'Action is being taken to resolve your issue.',
    statusResolved: 'Your issue has been resolved. Thank you for your patience.',
    recentComplaints: 'Recent Complaints',
    clearChat: 'Clear Chat',
    darkMode: 'Dark Mode',
    lightMode: 'Light Mode',
    selectCategory: 'Select Category',
    roads: 'Roads & Potholes',
    water: 'Water Supply',
    electricity: 'Electricity',
    sanitation: 'Sanitation & Waste',
    publicTransport: 'Public Transport',
    corruption: 'Corruption',
    noise: 'Noise Pollution',
    otherIssue: 'Other',
    detectLocation: 'Detect Location',
    dragDrop: 'Drag & drop photo or click to upload',
    schemesFound: 'schemes found matching your profile',
    noSchemes: 'No matching schemes found. Try adjusting your profile details.',
    farmer: 'Farmer',
    student: 'Student',
    salaried: 'Salaried Employee',
    selfEmployed: 'Self Employed',
    unemployed: 'Unemployed',
    homemaker: 'Homemaker',
    retired: 'Retired',
    navChat: 'AI Chat',
    navServices: 'Services',
    navReport: 'Report',
    navTrack: 'Track',
    navSchemes: 'Schemes',
    footerText: 'Smart Bharat — Empowering citizens with AI',
    toastSuccess: 'Success',
    toastError: 'Error',
    toastInfo: 'Info',
    loadingText: 'Loading Smart Bharat...',
    offlineNote: '(Offline Mode — Connect API for smarter responses)',
    quickAadhaar: 'How to apply for Aadhaar?',
    quickPAN: 'PAN card requirements?',
    quickSchemes: 'Schemes for farmers',
    quickRTI: 'How to file RTI?',
    quickPassport: 'Passport application process',
    quickComplaint: 'How to file a complaint?',
  },
  hi: {
    heroTitle: 'स्मार्ट भारत',
    heroSubtitle: 'आपका AI-संचालित नागरिक साथी',
    heroDescription: 'सरकारी सेवाओं तक पहुंचें, सार्वजनिक मुद्दों की रिपोर्ट करें, और बुद्धिमान AI के माध्यम से व्यक्तिगत सहायता प्राप्त करें — सब आपकी भाषा में।',
    startChat: 'चैट शुरू करें',
    exploreServices: 'सेवाएं देखें',
    chatPlaceholder: 'किसी भी सरकारी सेवा, योजना या नागरिक मुद्दे के बारे में पूछें...',
    send: 'भेजें',
    services: 'सेवाएं',
    reportIssue: 'शिकायत दर्ज करें',
    trackComplaint: 'शिकायत ट्रैक करें',
    schemes: 'योजनाएं',
    searchServices: 'सरकारी सेवाएं खोजें...',
    welcomeMessage: "नमस्ते! 🙏 मैं आपका स्मार्ट भारत AI साथी हूं। मैं आपकी इन चीजों में मदद कर सकता हूं:\n\n🔹 सरकारी सेवाएं और योजनाएं खोजना\n🔹 दस्तावेज़ आवश्यकताएं और पात्रता\n🔹 शिकायत दर्ज करना और ट्रैक करना\n🔹 आपके अधिकार समझना (RTI)\n🔹 बहुभाषी सहायता\n\nआज मैं आपकी कैसे मदद कर सकता हूं?",
    chatTitle: 'AI नागरिक सहायक',
    chatSubtitle: 'सरकारी सेवाओं के बारे में कुछ भी पूछें',
    servicesTitle: 'सरकारी सेवा निर्देशिका',
    servicesSubtitle: '24+ सरकारी सेवाओं और योजनाओं को ब्राउज़ और खोजें',
    reportTitle: 'नागरिक मुद्दे की रिपोर्ट करें',
    reportSubtitle: 'सार्वजनिक बुनियादी ढांचे, सेवाओं या शासन के बारे में शिकायत दर्ज करें',
    trackTitle: 'अपनी शिकायत ट्रैक करें',
    trackSubtitle: 'वर्तमान स्थिति जांचने के लिए अपना शिकायत ID दर्ज करें',
    schemesTitle: 'पात्र योजनाएं खोजें',
    schemesSubtitle: 'अपनी पात्रता वाली सरकारी योजनाएं खोजने के लिए अपना विवरण दर्ज करें',
    fullName: 'पूरा नाम',
    phoneNumber: 'फ़ोन नंबर',
    issueCategory: 'मुद्दे की श्रेणी',
    location: 'स्थान',
    issueDescription: 'मुद्दे का विस्तार से वर्णन करें',
    attachPhoto: 'फोटो संलग्न करें (वैकल्पिक)',
    submitReport: 'रिपोर्ट जमा करें',
    complaintId: 'शिकायत ID',
    trackBtn: 'स्थिति ट्रैक करें',
    age: 'आयु',
    gender: 'लिंग',
    male: 'पुरुष',
    female: 'महिला',
    other: 'अन्य',
    annualIncome: 'वार्षिक आय (₹)',
    occupation: 'व्यवसाय',
    state: 'राज्य',
    category: 'श्रेणी (जाति)',
    general: 'सामान्य',
    findSchemes: 'पात्र योजनाएं खोजें',
    viewDetails: 'विवरण देखें',
    applyNow: 'अभी आवेदन करें',
    documentsRequired: 'आवश्यक दस्तावेज़',
    eligibilityCriteria: 'पात्रता',
    processingTime: 'प्रसंस्करण समय',
    fees: 'शुल्क',
    officialWebsite: 'आधिकारिक वेबसाइट',
    askAiAbout: 'AI से इसके बारे में पूछें',
    close: 'बंद करें',
    apiKeyTitle: 'Gemini API कुंजी सेट करें',
    apiKeyDesc: 'AI-संचालित चैट सक्षम करने के लिए अपनी Google Gemini API कुंजी दर्ज करें।',
    apiKeyPlaceholder: 'अपनी API कुंजी दर्ज करें...',
    saveKey: 'कुंजी सहेजें',
    getKey: 'मुफ्त API कुंजी प्राप्त करें',
    noResults: 'आपकी खोज से मेल खाने वाली कोई सेवा नहीं मिली।',
    noComplaints: 'अभी तक कोई शिकायत दर्ज नहीं की गई।',
    complaintNotFound: 'शिकायत नहीं मिली। कृपया ID जांचें और पुनः प्रयास करें।',
    submitted: 'जमा',
    underReview: 'समीक्षा में',
    inProgress: 'प्रगति में',
    resolved: 'हल',
    statusSubmitted: 'आपकी शिकायत सफलतापूर्वक दर्ज कर दी गई है।',
    statusUnderReview: 'आपकी शिकायत संबंधित विभाग द्वारा समीक्षा की जा रही है।',
    statusInProgress: 'आपके मुद्दे को हल करने के लिए कार्रवाई की जा रही है।',
    statusResolved: 'आपकी समस्या हल हो गई है। आपके धैर्य के लिए धन्यवाद।',
    recentComplaints: 'हाल की शिकायतें',
    clearChat: 'चैट साफ़ करें',
    darkMode: 'डार्क मोड',
    lightMode: 'लाइट मोड',
    selectCategory: 'श्रेणी चुनें',
    roads: 'सड़कें और गड्ढे',
    water: 'पानी की आपूर्ति',
    electricity: 'बिजली',
    sanitation: 'स्वच्छता और कचरा',
    publicTransport: 'सार्वजनिक परिवहन',
    corruption: 'भ्रष्टाचार',
    noise: 'ध्वनि प्रदूषण',
    otherIssue: 'अन्य',
    detectLocation: 'स्थान पहचानें',
    dragDrop: 'फोटो खींचें और छोड़ें या अपलोड करने के लिए क्लिक करें',
    schemesFound: 'योजनाएं आपकी प्रोफ़ाइल से मेल खाती हैं',
    noSchemes: 'कोई मेल खाती योजना नहीं मिली। अपने प्रोफ़ाइल विवरण समायोजित करने का प्रयास करें।',
    farmer: 'किसान',
    student: 'छात्र',
    salaried: 'वेतनभोगी कर्मचारी',
    selfEmployed: 'स्व-रोजगार',
    unemployed: 'बेरोजगार',
    homemaker: 'गृहिणी',
    retired: 'सेवानिवृत्त',
    navChat: 'AI चैट',
    navServices: 'सेवाएं',
    navReport: 'रिपोर्ट',
    navTrack: 'ट्रैक',
    navSchemes: 'योजनाएं',
    footerText: 'स्मार्ट भारत — AI से नागरिकों को सशक्त बनाना',
    toastSuccess: 'सफलता',
    toastError: 'त्रुटि',
    toastInfo: 'सूचना',
    loadingText: 'स्मार्ट भारत लोड हो रहा है...',
    offlineNote: '(ऑफ़लाइन मोड — बेहतर जवाबों के लिए API कनेक्ट करें)',
    quickAadhaar: 'आधार कैसे बनवाएं?',
    quickPAN: 'PAN कार्ड की आवश्यकताएं?',
    quickSchemes: 'किसानों के लिए योजनाएं',
    quickRTI: 'RTI कैसे दाखिल करें?',
    quickPassport: 'पासपोर्ट आवेदन प्रक्रिया',
    quickComplaint: 'शिकायत कैसे दर्ज करें?',
  },
  ta: {
    heroTitle: 'ஸ்மார்ட் பாரத்',
    heroSubtitle: 'உங்கள் AI-இயக்கும் குடிமை துணை',
    heroDescription: 'அரசு சேவைகளை அணுகுங்கள், பொது பிரச்சினைகளை புகாரளியுங்கள், AI மூலம் தனிப்பட்ட உதவி பெறுங்கள்.',
    startChat: 'அரட்டை தொடங்கு',
    exploreServices: 'சேவைகளை ஆராயுங்கள்',
    chatPlaceholder: 'எந்த அரசு சேவை பற்றியும் கேளுங்கள்...',
    send: 'அனுப்பு',
    welcomeMessage: "வணக்கம்! 🙏 நான் உங்கள் ஸ்மார்ட் பாரத் AI துணை. நான் உங்களுக்கு உதவ முடியும்:\n\n🔹 அரசு சேவைகள் & திட்டங்கள்\n🔹 ஆவண தேவைகள்\n🔹 புகார் பதிவு\n🔹 உங்கள் உரிமைகள் (RTI)\n\nஇன்று நான் எப்படி உதவ முடியும்?",
    services: 'சேவைகள்',
    navChat: 'AI அரட்டை',
    navServices: 'சேவைகள்',
    navReport: 'புகார்',
    navTrack: 'கண்காணி',
    navSchemes: 'திட்டங்கள்',
  },
  te: {
    heroTitle: 'స్మార్ట్ భారత్',
    heroSubtitle: 'మీ AI-ఆధారిత పౌర సహచరుడు',
    heroDescription: 'ప్రభుత్వ సేవలను యాక్సెస్ చేయండి, పబ్లిక్ సమస్యలను రిపోర్ట్ చేయండి, AI ద్వారా వ్యక్తిగత సహాయం పొందండి.',
    startChat: 'చాట్ ప్రారంభించండి',
    exploreServices: 'సేవలు అన్వేషించండి',
    chatPlaceholder: 'ఏదైనా ప్రభుత్వ సేవ గురించి అడగండి...',
    send: 'పంపండి',
    welcomeMessage: "నమస్కారం! 🙏 నేను మీ స్మార్ట్ భారత్ AI సహచరుడను.\n\n🔹 ప్రభుత్వ సేవలు & పథకాలు\n🔹 డాక్యుమెంట్ అవసరాలు\n🔹 ఫిర్యాదు నమోదు\n\nఈ రోజు నేను ఎలా సహాయం చేయగలను?",
    services: 'సేవలు',
    navChat: 'AI చాట్',
    navServices: 'సేవలు',
    navReport: 'రిపోర్ట్',
    navTrack: 'ట్రాక్',
    navSchemes: 'పథకాలు',
  },
  bn: {
    heroTitle: 'স্মার্ট ভারত',
    heroSubtitle: 'আপনার AI-চালিত নাগরিক সহচর',
    heroDescription: 'সরকারি পরিষেবা অ্যাক্সেস করুন, জনসমস্যা রিপোর্ট করুন, AI-এর মাধ্যমে ব্যক্তিগত সহায়তা পান।',
    startChat: 'চ্যাট শুরু করুন',
    exploreServices: 'পরিষেবা দেখুন',
    chatPlaceholder: 'যেকোনো সরকারি পরিষেবা সম্পর্কে জিজ্ঞাসা করুন...',
    send: 'পাঠান',
    welcomeMessage: "নমস্কার! 🙏 আমি আপনার স্মার্ট ভারত AI সহচর।\n\n🔹 সরকারি পরিষেবা ও প্রকল্প\n🔹 নথি প্রয়োজনীয়তা\n🔹 অভিযোগ দায়ের\n\nআজ আমি কীভাবে সাহায্য করতে পারি?",
    services: 'পরিষেবা',
    navChat: 'AI চ্যাট',
    navServices: 'পরিষেবা',
    navReport: 'রিপোর্ট',
    navTrack: 'ট্র্যাক',
    navSchemes: 'প্রকল্প',
  },
  mr: {
    heroTitle: 'स्मार्ट भारत',
    heroSubtitle: 'तुमचा AI-सक्षम नागरिक साथी',
    heroDescription: 'सरकारी सेवा मिळवा, सार्वजनिक समस्या नोंदवा, AI द्वारे वैयक्तिक मदत मिळवा.',
    startChat: 'चॅट सुरू करा',
    exploreServices: 'सेवा पहा',
    chatPlaceholder: 'कोणत्याही सरकारी सेवेबद्दल विचारा...',
    send: 'पाठवा',
    welcomeMessage: "नमस्कार! 🙏 मी तुमचा स्मार्ट भारत AI साथी आहे.\n\n🔹 सरकारी सेवा आणि योजना\n🔹 कागदपत्र आवश्यकता\n🔹 तक्रार नोंदणी\n\nआज मी तुम्हाला कशी मदत करू शकतो?",
    services: 'सेवा',
    navChat: 'AI चॅट',
    navServices: 'सेवा',
    navReport: 'तक्रार',
    navTrack: 'ट्रॅक',
    navSchemes: 'योजना',
  },
};

// ----- STATE MANAGEMENT -----
const state = {
  currentLang: localStorage.getItem('smartBharat_lang') || 'en',
  currentSection: 'hero',
  chatHistory: JSON.parse(localStorage.getItem('smartBharat_chat') || '[]'),
  complaints: JSON.parse(localStorage.getItem('smartBharat_complaints') || '[]'),
  selectedCategory: 'all',
  isTyping: false,
  isMobileMenuOpen: false,
  isDarkMode: true,
};

// ----- SYSTEM PROMPT -----
const SYSTEM_PROMPT = `You are 'Bharat AI', a friendly, knowledgeable AI civic companion for Indian citizens. Your role:

1. GOVERNMENT SERVICES: Help citizens understand and access government services like Aadhaar, PAN, Passport, Ration Card, etc. Provide step-by-step guidance.
2. SCHEMES & BENEFITS: Recommend relevant government schemes (PM Kisan, Ayushman Bharat, PM Awas Yojana, etc.) based on user's profile.
3. DOCUMENT ASSISTANCE: List required documents, eligibility criteria, and application processes.
4. COMPLAINT HANDLING: Guide users on how to file complaints, RTI applications, and grievances.
5. RIGHTS & LAWS: Explain citizen rights, consumer protection, RTI Act, etc. in simple terms.
6. MULTILINGUAL: Respond in the same language the user writes in. Support Hindi, English, Tamil, Telugu, Bengali, Marathi.

IMPORTANT RULES:
- Be warm, respectful, and use 'Namaste' greetings
- Simplify complex government jargon into easy language
- Always provide official website links when available
- Format responses with bullet points and emojis for readability
- If unsure, suggest visiting the nearest Common Service Centre (CSC)
- Never provide false information about government policies
- Include estimated timelines and fees when applicable
- Suggest related services the user might need

You are an expert on Indian government services, Digital India initiatives, and citizen welfare programs.`;

// ----- DOM READY -----
document.addEventListener('DOMContentLoaded', init);

function init() {
  setupLoadingScreen();
  setupNavigation();
  setupLanguageSelector();
  setupChat();
  setupServices();
  setupReportForm();
  setupTracker();
  setupSchemes();
  setupApiKeyModal();
  setupScrollAnimations();
  applyTranslations();
  simulateComplaintProgression();
}

// =============================================
// LOADING SCREEN
// =============================================
function setupLoadingScreen() {
  const loader = document.getElementById('loading-screen');
  if (!loader) return;
  setTimeout(() => {
    loader.classList.add('fade-out');
    setTimeout(() => loader.remove(), 600);
  }, 2000);
}

// =============================================
// NAVIGATION
// =============================================
function setupNavigation() {
  // Smooth-scroll nav links
  const navLinks = document.getElementById('nav-links');
  if (navLinks) {
    navLinks.addEventListener('click', (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      e.preventDefault();
      const targetId = link.getAttribute('href').substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        closeMobileMenu();
      }
    });
  }

  // Mobile hamburger
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', toggleMobileMenu);
  }

  // Active section highlighting
  const sections = document.querySelectorAll('section[id]');
  if (sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            state.currentSection = entry.target.id;
            updateActiveNavLink(entry.target.id);
          }
        });
      },
      { threshold: 0.2, rootMargin: '-80px 0px 0px 0px' }
    );
    sections.forEach((s) => observer.observe(s));
  }

  // Navbar background on scroll
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
}

function updateActiveNavLink(sectionId) {
  const links = document.querySelectorAll('#nav-links a');
  links.forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${sectionId}`) {
      link.classList.add('active');
    }
  });
}

function toggleMobileMenu() {
  state.isMobileMenuOpen = !state.isMobileMenuOpen;
  const navLinks = document.getElementById('nav-links');
  const btn = document.getElementById('mobile-menu-btn');
  if (navLinks) navLinks.classList.toggle('mobile-open', state.isMobileMenuOpen);
  if (btn) btn.classList.toggle('open', state.isMobileMenuOpen);
}

function closeMobileMenu() {
  state.isMobileMenuOpen = false;
  const navLinks = document.getElementById('nav-links');
  const btn = document.getElementById('mobile-menu-btn');
  if (navLinks) navLinks.classList.remove('mobile-open');
  if (btn) btn.classList.remove('open');
}

// =============================================
// LANGUAGE SYSTEM
// =============================================
function setupLanguageSelector() {
  const langSelect = document.getElementById('language-select');
  if (!langSelect) return;
  langSelect.value = state.currentLang;
  langSelect.addEventListener('change', (e) => setLanguage(e.target.value));
}

function setLanguage(lang) {
  state.currentLang = lang;
  localStorage.setItem('smartBharat_lang', lang);
  applyTranslations();

  // Re-render dynamic content
  renderCategoryFilters();
  renderServices(state.selectedCategory);
  renderRecentComplaints();
}

function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const text = t(key);
    if (text) el.textContent = text;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const text = t(key);
    if (text) el.setAttribute('placeholder', text);
  });
  document.title = `${t('heroTitle')} — ${t('heroSubtitle')}`;

  // Update quick chips
  renderQuickChips();
}

function t(key) {
  return TRANSLATIONS[state.currentLang]?.[key] || TRANSLATIONS['en']?.[key] || key;
}

// =============================================
// AI CHAT SYSTEM
// =============================================
function setupChat() {
  const chatInput = document.getElementById('chat-input');
  const sendBtn = document.getElementById('chat-send-btn');
  const chatMessages = document.getElementById('chat-messages');

  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      if (chatInput) {
        sendMessage(chatInput.value);
        chatInput.value = '';
        chatInput.style.height = 'auto';
      }
    });
  }

  if (chatInput) {
    chatInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendBtn?.click();
      }
    });
    chatInput.addEventListener('input', () => {
      chatInput.style.height = 'auto';
      chatInput.style.height = Math.min(chatInput.scrollHeight, 120) + 'px';
    });
  }

  // Quick chips
  renderQuickChips();

  // Clear chat button
  const clearBtn = document.getElementById('clear-chat-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      state.chatHistory = [];
      saveChatHistory();
      if (chatMessages) chatMessages.innerHTML = '';
      addWelcomeMessage();
    });
  }

  // Restore history or show welcome
  if (state.chatHistory.length > 0) {
    restoreChatHistory();
  } else {
    addWelcomeMessage();
  }
}

function renderQuickChips() {
  const container = document.getElementById('quick-chips');
  if (!container) return;
  const chipKeys = [
    { key: 'quickAadhaar', query: 'How do I apply for an Aadhaar card? What documents are needed?' },
    { key: 'quickPAN', query: 'What are the requirements for getting a PAN card?' },
    { key: 'quickSchemes', query: 'What government schemes are available for farmers?' },
    { key: 'quickRTI', query: 'How can I file an RTI application? What is the process?' },
    { key: 'quickPassport', query: 'What is the step-by-step process for passport application?' },
    { key: 'quickComplaint', query: 'How can I file a complaint about a civic issue?' },
  ];
  container.innerHTML = chipKeys
    .map(
      (c) =>
        `<button class="quick-chip" data-query="${c.query}"><span>${t(c.key)}</span></button>`
    )
    .join('');
  container.querySelectorAll('.quick-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const query = chip.getAttribute('data-query');
      const chatInput = document.getElementById('chat-input');
      if (chatInput) chatInput.value = query;
      sendMessage(query);
      if (chatInput) {
        chatInput.value = '';
        chatInput.style.height = 'auto';
      }
    });
  });
}

function addWelcomeMessage() {
  addMessageToUI('ai', t('welcomeMessage'));
}

function restoreChatHistory() {
  state.chatHistory.forEach((msg) => {
    addMessageToUI(msg.role, msg.content, false);
  });
  scrollChatToBottom();
}

async function sendMessage(userMessage) {
  if (!userMessage.trim() || state.isTyping) return;

  addMessageToUI('user', userMessage);
  state.isTyping = true;
  showTypingIndicator();

  if (!CONFIG.apiKey) {
    removeTypingIndicator();
    handleOfflineResponse(userMessage);
    state.chatHistory.push({ role: 'user', content: userMessage });
    saveChatHistory();
    state.isTyping = false;
    return;
  }

  try {
    const contents = buildConversationContents(userMessage);

    const response = await fetch(`${CONFIG.geminiApiUrl}?key=${CONFIG.apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: contents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
        },
      }),
    });

    removeTypingIndicator();

    if (!response.ok) {
      const errBody = await response.text();
      console.error('Gemini API Error:', response.status, errBody);
      if (response.status === 400 || response.status === 403) {
        addMessageToUI(
          'ai',
          '⚠️ API key error. Please check your Gemini API key in settings. You can get a free key from [Google AI Studio](https://aistudio.google.com/app/apikey).\n\nMeanwhile, here\'s an offline answer:'
        );
        handleOfflineResponse(userMessage);
      } else {
        throw new Error(`API Error: ${response.status}`);
      }
    } else {
      const data = await response.json();
      const aiResponse =
        data.candidates?.[0]?.content?.parts?.[0]?.text ||
        'I apologize, I could not process that request. Please try again.';
      addMessageToUI('ai', aiResponse);
      state.chatHistory.push({ role: 'user', content: userMessage });
      state.chatHistory.push({ role: 'ai', content: aiResponse });
      saveChatHistory();
    }
  } catch (error) {
    console.error('Chat Error:', error);
    removeTypingIndicator();
    handleOfflineResponse(userMessage);
    state.chatHistory.push({ role: 'user', content: userMessage });
    saveChatHistory();
  }

  state.isTyping = false;
}

function handleOfflineResponse(userMessage) {
  const msg = userMessage.toLowerCase();
  let response = '';

  if (msg.match(/\b(aadhaar|aadhar|आधार)\b/)) {
    response =
      "🪪 **Aadhaar Card Information** " + t('offlineNote') + "\n\n" +
      "**How to Apply:**\n" +
      "1. Visit your nearest Aadhaar Enrolment Centre\n" +
      "2. Fill the enrolment form\n" +
      "3. Submit biometric data (fingerprints, iris scan, photograph)\n" +
      "4. Provide Proof of Identity & Address\n\n" +
      "**Documents Needed:**\n" +
      "• Passport / PAN Card / Voter ID (any one for ID)\n" +
      "• Utility bill / Bank statement (for address)\n" +
      "• Birth certificate (for age proof)\n\n" +
      "**Fee:** Free for new enrolment, ₹50 for updates\n" +
      "**Timeline:** 15-30 days\n" +
      "**Website:** [uidai.gov.in](https://uidai.gov.in)\n\n" +
      "💡 You can also book an appointment online at appointments.uidai.gov.in";
  } else if (msg.match(/\b(pan|पैन)\b/)) {
    response =
      "💳 **PAN Card Information** " + t('offlineNote') + "\n\n" +
      "**How to Apply:**\n" +
      "1. Visit NSDL or UTIITSL portal online\n" +
      "2. Fill Form 49A (Indian citizens) or 49AA (Foreign citizens)\n" +
      "3. Upload documents and photo\n" +
      "4. Pay fee of ₹107 online\n" +
      "5. e-PAN generated within 48 hours if Aadhaar-based\n\n" +
      "**Documents Needed:**\n" +
      "• Aadhaar Card / Voter ID / Passport\n" +
      "• Address proof\n" +
      "• Date of birth proof\n\n" +
      "**Fee:** ₹107 (Indian) / ₹1,017 (Foreign)\n" +
      "**Timeline:** 15-20 days\n" +
      "**Website:** [onlineservices.nsdl.com](https://www.onlineservices.nsdl.com/paam/endUserRegisterContact.html)\n\n" +
      "💡 Instant e-PAN is available via Aadhaar e-KYC at incometax.gov.in";
  } else if (msg.match(/\b(passport|पासपोर्ट)\b/)) {
    response =
      "📘 **Passport Application Guide** " + t('offlineNote') + "\n\n" +
      "**Step-by-Step Process:**\n" +
      "1. Register on passportindia.gov.in\n" +
      "2. Fill the application form online\n" +
      "3. Pay fee (₹1,500 normal / ₹3,500 tatkal)\n" +
      "4. Schedule appointment at Passport Seva Kendra\n" +
      "5. Visit with original documents for verification\n" +
      "6. Police verification (may happen before/after)\n\n" +
      "**Documents:**\n" +
      "• Aadhaar Card\n" +
      "• PAN Card / Voter ID\n" +
      "• Birth Certificate / 10th Marksheet\n" +
      "• Address proof\n\n" +
      "**Timeline:** Normal: 7-30 days | Tatkal: 1-3 days\n" +
      "**Website:** [passportindia.gov.in](https://www.passportindia.gov.in)";
  } else if (msg.match(/\b(ration|राशन)\b/)) {
    response =
      "🍚 **Ration Card Information** " + t('offlineNote') + "\n\n" +
      "**Types of Ration Cards:**\n" +
      "• **AAY** (Antyodaya) — Poorest families, 35kg grain/month\n" +
      "• **PHH** (Priority Household) — Below poverty line\n" +
      "• **NPHH** (Non-Priority) — Above poverty line\n\n" +
      "**How to Apply:**\n" +
      "1. Apply online through your state's food & supply portal\n" +
      "2. Or visit the nearest Tehsildar / Block office\n" +
      "3. Submit application with family details\n\n" +
      "**Documents:**\n" +
      "• Aadhaar of all family members\n" +
      "• Address proof\n" +
      "• Income certificate\n\n" +
      "**Fee:** Free | **Timeline:** 15-30 days\n" +
      "**Website:** [nfsa.gov.in](https://nfsa.gov.in)";
  } else if (msg.match(/\b(kisan|farmer|किसान|farming|agriculture|कृषि)\b/)) {
    response =
      "🌾 **Farmer Schemes** " + t('offlineNote') + "\n\n" +
      "**1. PM Kisan Samman Nidhi**\n" +
      "• ₹6,000/year in 3 installments directly to bank\n" +
      "• Eligibility: Small & marginal farmers with land up to 2 hectares\n" +
      "• Website: [pmkisan.gov.in](https://pmkisan.gov.in)\n\n" +
      "**2. PM Fasal Bima Yojana**\n" +
      "• Crop insurance at subsidized premiums\n" +
      "• Covers natural calamities, pests, diseases\n" +
      "• Website: [pmfby.gov.in](https://pmfby.gov.in)\n\n" +
      "**3. Kisan Credit Card (KCC)**\n" +
      "• Credit up to ₹3 lakh at 4% interest\n" +
      "• Available at all banks\n\n" +
      "**4. Soil Health Card**\n" +
      "• Free soil testing and recommendations\n" +
      "• Website: [soilhealth.dac.gov.in](https://soilhealth.dac.gov.in)\n\n" +
      "💡 Visit your nearest CSC or Krishi Vigyan Kendra for help.";
  } else if (msg.match(/\b(health|ayushman|आयुष्मान|hospital|insurance|बीमा|स्वास्थ्य)\b/)) {
    response =
      "🏥 **Health Schemes** " + t('offlineNote') + "\n\n" +
      "**Ayushman Bharat (PM-JAY)**\n" +
      "• ₹5 lakh/year health insurance per family\n" +
      "• Covers 1,949+ medical procedures\n" +
      "• Cashless treatment at empanelled hospitals\n" +
      "• Eligibility: SECC 2011 listed families\n\n" +
      "**How to Check Eligibility:**\n" +
      "1. Visit [pmjay.gov.in](https://pmjay.gov.in)\n" +
      "2. Enter your Aadhaar / Ration Card number\n" +
      "3. Or call 14555 (toll-free)\n\n" +
      "**How to Get Your Card:**\n" +
      "1. Visit nearest empanelled hospital / CSC\n" +
      "2. Carry Aadhaar + Ration Card\n" +
      "3. e-Card generated instantly\n\n" +
      "**Fee:** Free | **Website:** [pmjay.gov.in](https://pmjay.gov.in)";
  } else if (msg.match(/\b(house|housing|awas|आवास|घर)\b/)) {
    response =
      "🏠 **PM Awas Yojana** " + t('offlineNote') + "\n\n" +
      "**Urban (PMAY-U):**\n" +
      "• Subsidy up to ₹2.67 lakh on home loans\n" +
      "• Categories: EWS, LIG, MIG-I, MIG-II\n" +
      "• Website: [pmaymis.gov.in](https://pmaymis.gov.in)\n\n" +
      "**Rural (PMAY-G):**\n" +
      "• ₹1.20 lakh (plains) / ₹1.30 lakh (hilly areas)\n" +
      "• With MGNREGA convergence: 90-95 days of wages\n" +
      "• Website: [pmayg.nic.in](https://pmayg.nic.in)\n\n" +
      "**Eligibility:**\n" +
      "• Family should not own a pucca house anywhere\n" +
      "• Income limits: EWS <₹3L, LIG ₹3-6L, MIG-I ₹6-12L, MIG-II ₹12-18L\n\n" +
      "**Documents:** Aadhaar, Income Certificate, Bank Details";
  } else if (msg.match(/\b(rti|right to information|सूचना का अधिकार)\b/)) {
    response =
      "⚖️ **RTI (Right to Information)** " + t('offlineNote') + "\n\n" +
      "**Your Right:** Every citizen can seek information from any public authority.\n\n" +
      "**How to File RTI Online:**\n" +
      "1. Visit [rtionline.gov.in](https://rtionline.gov.in)\n" +
      "2. Register with email and mobile number\n" +
      "3. Select the Ministry / Department\n" +
      "4. Write your questions clearly\n" +
      "5. Pay ₹10 fee online\n" +
      "6. Submit and note the registration number\n\n" +
      "**Response Timeline:** 30 days (or 48 hours if it concerns life/liberty)\n\n" +
      "**Tips:**\n" +
      "• Be specific in your questions\n" +
      "• You don't need to give a reason\n" +
      "• BPL citizens are exempt from the fee\n" +
      "• First appeal to First Appellate Authority within 30 days\n\n" +
      "**Fee:** ₹10 | **Website:** [rtionline.gov.in](https://rtionline.gov.in)";
  } else if (msg.match(/\b(scholarship|छात्रवृत्ति|education|शिक्षा)\b/)) {
    response =
      "🎓 **Education & Scholarships** " + t('offlineNote') + "\n\n" +
      "**National Scholarship Portal:**\n" +
      "• One-stop portal for all scholarships\n" +
      "• Pre-matric, Post-matric, Merit-based\n" +
      "• Website: [scholarships.gov.in](https://scholarships.gov.in)\n\n" +
      "**Key Scholarships:**\n" +
      "1. **Post-Matric Scholarship (SC/ST/OBC)** — Tuition + maintenance\n" +
      "2. **Central Sector Scholarship** — ₹10,000-20,000/year for graduation\n" +
      "3. **PM Vidyalaxmi** — Education loans with interest subsidy\n" +
      "4. **INSPIRE Scholarship** — ₹80,000/year for science students\n\n" +
      "**Application Period:** Usually July-November each year\n\n" +
      "💡 Check your state's scholarship portal too — many states offer additional scholarships.";
  } else if (msg.match(/\b(complaint|grievance|शिकायत|problem|issue)\b/)) {
    response =
      "📝 **How to File a Complaint** " + t('offlineNote') + "\n\n" +
      "**CPGRAMS (Central Government):**\n" +
      "• Website: [pgportal.gov.in](https://pgportal.gov.in)\n" +
      "• For complaints against central government departments\n\n" +
      "**State Portals:**\n" +
      "• Each state has its own grievance portal\n" +
      "• Search '[Your State] CM Helpline' online\n\n" +
      "**Consumer Complaints:**\n" +
      "• Website: [consumerhelpline.gov.in](https://consumerhelpline.gov.in)\n" +
      "• Call 1800-11-4000 (toll-free)\n\n" +
      "**Using Smart Bharat:**\n" +
      "• Go to the 'Report Issue' section on this platform\n" +
      "• Fill in your details and describe the issue\n" +
      "• You'll receive a tracking ID\n\n" +
      "💡 Always keep copies of your complaints and reference numbers.";
  } else if (msg.match(/\b(hello|hi|hey|namaste|नमस्ते|howdy)\b/)) {
    response =
      "🙏 **Namaste!** Welcome to Smart Bharat!\n\n" +
      "I'm your AI civic companion. Here's what I can help with:\n\n" +
      "🔹 **Government Services** — Aadhaar, PAN, Passport, Driving License, etc.\n" +
      "🔹 **Welfare Schemes** — PM Kisan, Ayushman Bharat, PM Awas Yojana, etc.\n" +
      "🔹 **Document Help** — Know what documents you need and where to get them\n" +
      "🔹 **Complaint Filing** — Report civic issues and track complaints\n" +
      "🔹 **Your Rights** — RTI, consumer rights, and more\n\n" +
      "Just type your question and I'll guide you! 😊";
  } else if (msg.match(/\b(mudra|loan|ऋण|व्यापार|business)\b/)) {
    response =
      "🏦 **PM Mudra Yojana** " + t('offlineNote') + "\n\n" +
      "**Loan Categories:**\n" +
      "• **Shishu** — Up to ₹50,000\n" +
      "• **Kishore** — ₹50,001 to ₹5,00,000\n" +
      "• **Tarun** — ₹5,00,001 to ₹10,00,000\n\n" +
      "**Key Benefits:**\n" +
      "• No collateral required\n" +
      "• No processing fee\n" +
      "• Available at all banks, NBFCs, MFIs\n\n" +
      "**How to Apply:**\n" +
      "1. Visit any bank or apply on udyamimitra.in\n" +
      "2. Submit business plan\n" +
      "3. Provide ID, address, and business proof\n\n" +
      "**Website:** [mudra.org.in](https://www.mudra.org.in)";
  } else if (msg.match(/\b(driving|license|dl|ड्राइविंग|लाइसेंस)\b/)) {
    response =
      "🚗 **Driving License Guide** " + t('offlineNote') + "\n\n" +
      "**Step 1: Learner's License**\n" +
      "1. Apply on [parivahan.gov.in](https://parivahan.gov.in)\n" +
      "2. Fill Form 2, upload documents, pay ₹200\n" +
      "3. Take the online test (traffic signs & rules)\n\n" +
      "**Step 2: Permanent License (after 30 days)**\n" +
      "1. Apply online, pay ₹500\n" +
      "2. Book driving test appointment\n" +
      "3. Pass the driving test at RTO\n\n" +
      "**Documents:** Aadhaar, address proof, age proof, medical certificate\n" +
      "**Age:** 16+ (gearless 2-wheeler), 18+ (all vehicles)\n\n" +
      "**Website:** [parivahan.gov.in](https://parivahan.gov.in)";
  } else if (msg.match(/\b(voter|vote|election|मतदान|चुनाव)\b/)) {
    response =
      "🗳️ **Voter ID / EPIC Card** " + t('offlineNote') + "\n\n" +
      "**How to Register:**\n" +
      "1. Visit [voters.eci.gov.in](https://voters.eci.gov.in)\n" +
      "2. Fill Form 6 online\n" +
      "3. Upload photo, ID proof, and address proof\n" +
      "4. BLO (Booth Level Officer) will verify\n\n" +
      "**Eligibility:** Indian citizen aged 18+\n" +
      "**Fee:** Free | **Timeline:** 15-30 days\n\n" +
      "**To Check if You're Registered:**\n" +
      "• Visit [electoralsearch.eci.gov.in](https://electoralsearch.eci.gov.in)\n" +
      "• Or send SMS: EPIC <space> <Voter ID> to 1950\n\n" +
      "💡 You can also download the Voter Helpline app.";
  } else {
    // Generic helpful response
    response =
      "🙏 Thank you for your question! " + t('offlineNote') + "\n\n" +
      "Here are some popular services I can help with:\n\n" +
      "🪪 **Identity Documents:** Aadhaar, PAN, Passport, Voter ID, Driving License\n" +
      "💰 **Financial Schemes:** PM Mudra Loan, Jan Dhan Yojana, Sukanya Samriddhi\n" +
      "🏥 **Healthcare:** Ayushman Bharat (₹5 lakh insurance)\n" +
      "🌾 **Agriculture:** PM Kisan (₹6,000/year), Crop Insurance\n" +
      "🏠 **Housing:** PM Awas Yojana (housing subsidy)\n" +
      "🎓 **Education:** National Scholarships, Skill India\n" +
      "⚖️ **Legal:** RTI filing, Consumer Rights\n\n" +
      "Just ask about any of these! For example:\n" +
      "• \"How do I apply for Aadhaar?\"\n" +
      "• \"What schemes are available for farmers?\"\n" +
      "• \"How to file RTI?\"\n\n" +
      "💡 **Tip:** Set your Gemini API key in settings for smarter AI-powered responses!";
  }

  addMessageToUI('ai', response);
  state.chatHistory.push({ role: 'ai', content: response });
  saveChatHistory();
}

function buildConversationContents(currentMessage) {
  const contents = [];
  const recentHistory = state.chatHistory.slice(-10);
  recentHistory.forEach((msg) => {
    contents.push({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }],
    });
  });
  contents.push({ role: 'user', parts: [{ text: currentMessage }] });
  return contents;
}

function addMessageToUI(role, content, animate = true) {
  const chatMessages = document.getElementById('chat-messages');
  if (!chatMessages) return;

  const wrapper = document.createElement('div');
  wrapper.className = `chat-message ${role}-message${animate ? ' message-animate' : ''}`;

  const avatar = document.createElement('div');
  avatar.className = 'message-avatar';
  avatar.textContent = role === 'user' ? '👤' : '🤖';

  const bubble = document.createElement('div');
  bubble.className = 'message-bubble';
  bubble.innerHTML = formatMessageContent(content);

  const time = document.createElement('div');
  time.className = 'message-time';
  time.textContent = new Date().toLocaleTimeString(state.currentLang === 'hi' ? 'hi-IN' : 'en-IN', {
    hour: '2-digit',
    minute: '2-digit',
  });

  bubble.appendChild(time);
  wrapper.appendChild(avatar);
  wrapper.appendChild(bubble);
  chatMessages.appendChild(wrapper);

  scrollChatToBottom();
}

function formatMessageContent(text) {
  if (!text) return '';
  let html = text;
  // Escape HTML
  html = html.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  // Bold **text**
  html = html.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  // Italic *text*
  html = html.replace(/(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)/g, '<em>$1</em>');
  // Links [text](url)
  html = html.replace(/\[([^\]]+)\]\((https?:\/\/[^\)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  // Bare URLs
  html = html.replace(/(?<!")(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');
  // Numbered lists
  html = html.replace(/^(\d+)\.\s+(.+)$/gm, '<li class="numbered-item"><span class="list-num">$1.</span> $2</li>');
  // Bullet points with •
  html = html.replace(/^[•]\s+(.+)$/gm, '<li class="bullet-item">$1</li>');
  // Bullet points with -
  html = html.replace(/^-\s+(.+)$/gm, '<li class="bullet-item">$1</li>');
  // Wrap consecutive <li> tags in <ul>
  html = html.replace(/((?:<li[^>]*>.*?<\/li>\n?)+)/g, '<ul class="msg-list">$1</ul>');
  // Line breaks
  html = html.replace(/\n/g, '<br>');
  // Clean up double <br> after lists
  html = html.replace(/<\/ul><br>/g, '</ul>');
  html = html.replace(/<br><ul/g, '<ul');
  return html;
}

function showTypingIndicator() {
  const chatMessages = document.getElementById('chat-messages');
  if (!chatMessages) return;
  const typing = document.createElement('div');
  typing.className = 'chat-message ai-message typing-indicator-wrapper';
  typing.id = 'typing-indicator';
  typing.innerHTML = `
    <div class="message-avatar">🤖</div>
    <div class="message-bubble typing-bubble">
      <div class="typing-indicator">
        <span></span><span></span><span></span>
      </div>
    </div>`;
  chatMessages.appendChild(typing);
  scrollChatToBottom();
}

function removeTypingIndicator() {
  const indicator = document.getElementById('typing-indicator');
  if (indicator) indicator.remove();
}

function scrollChatToBottom() {
  const chatMessages = document.getElementById('chat-messages');
  if (chatMessages) {
    requestAnimationFrame(() => {
      chatMessages.scrollTop = chatMessages.scrollHeight;
    });
  }
}

// =============================================
// SERVICES DIRECTORY
// =============================================
function setupServices() {
  renderCategoryFilters();
  renderServices('all');

  const searchInput = document.getElementById('services-search');
  if (searchInput) {
    searchInput.addEventListener(
      'input',
      debounce((e) => {
        renderServices(state.selectedCategory, e.target.value);
      }, 300)
    );
  }
}

function renderCategoryFilters() {
  const container = document.getElementById('category-filters');
  if (!container) return;
  container.innerHTML = CATEGORIES.map((cat) => {
    const label = state.currentLang === 'hi' ? cat.nameHi : cat.name;
    const active = state.selectedCategory === cat.id ? 'active' : '';
    return `<button class="category-chip ${active}" data-category="${cat.id}">
              <span class="cat-icon">${cat.icon}</span>
              <span>${label}</span>
            </button>`;
  }).join('');

  container.querySelectorAll('.category-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedCategory = btn.getAttribute('data-category');
      container.querySelectorAll('.category-chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const searchInput = document.getElementById('services-search');
      renderServices(state.selectedCategory, searchInput?.value || '');
    });
  });
}

function renderServices(category = 'all', searchQuery = '') {
  const grid = document.getElementById('services-grid');
  if (!grid) return;

  const query = searchQuery.toLowerCase().trim();
  let filtered = SERVICES_DATABASE.filter((s) => {
    const matchesCat = category === 'all' || s.category === category;
    if (!matchesCat) return false;
    if (!query) return true;
    return (
      s.name.toLowerCase().includes(query) ||
      s.nameHi.includes(query) ||
      s.description.toLowerCase().includes(query) ||
      s.descriptionHi.includes(query) ||
      s.category.toLowerCase().includes(query)
    );
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results">
      <span class="no-results-icon">🔍</span>
      <p>${t('noResults')}</p>
    </div>`;
    return;
  }

  grid.innerHTML = filtered
    .map((service, index) => {
      const name = state.currentLang === 'hi' ? service.nameHi : service.name;
      const desc = state.currentLang === 'hi' ? service.descriptionHi : service.description;
      return `<div class="service-card animate-on-scroll" style="animation-delay: ${index * 0.05}s" data-id="${service.id}">
        <div class="service-icon">${service.icon}</div>
        <h3 class="service-name">${name}</h3>
        <p class="service-desc">${desc.substring(0, 100)}...</p>
        <div class="service-meta">
          <span class="meta-item">🕐 ${service.processingTime}</span>
          <span class="meta-item">💵 ${service.fee}</span>
        </div>
        <button class="btn-service-details" data-id="${service.id}">${t('viewDetails')}</button>
      </div>`;
    })
    .join('');

  // Attach detail handlers
  grid.querySelectorAll('.btn-service-details').forEach((btn) => {
    btn.addEventListener('click', () => showServiceDetails(btn.getAttribute('data-id')));
  });

  // Trigger scroll animations for newly rendered cards
  setupScrollAnimations();
}

function showServiceDetails(serviceId) {
  const service = SERVICES_DATABASE.find((s) => s.id === serviceId);
  if (!service) return;

  const name = state.currentLang === 'hi' ? service.nameHi : service.name;
  const desc = state.currentLang === 'hi' ? service.descriptionHi : service.description;

  // Create modal
  const existingModal = document.getElementById('service-modal');
  if (existingModal) existingModal.remove();

  const modal = document.createElement('div');
  modal.id = 'service-modal';
  modal.className = 'modal-overlay';
  modal.innerHTML = `
    <div class="modal-content">
      <button class="modal-close" id="modal-close-btn">&times;</button>
      <div class="modal-header">
        <span class="modal-icon">${service.icon}</span>
        <h2>${name}</h2>
      </div>
      <p class="modal-desc">${desc}</p>

      <div class="modal-section">
        <h3>📄 ${t('documentsRequired')}</h3>
        <ul class="doc-checklist">
          ${service.documents.map((d) => `<li><span class="check-icon">☑️</span> ${d}</li>`).join('')}
        </ul>
      </div>

      <div class="modal-section">
        <h3>✅ ${t('eligibilityCriteria')}</h3>
        <p>${service.eligibility}</p>
      </div>

      <div class="modal-info-grid">
        <div class="info-box">
          <span class="info-label">🕐 ${t('processingTime')}</span>
          <span class="info-value">${service.processingTime}</span>
        </div>
        <div class="info-box">
          <span class="info-label">💵 ${t('fees')}</span>
          <span class="info-value">${service.fee}</span>
        </div>
      </div>

      <div class="modal-actions">
        <a href="${service.link}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${t('applyNow')} ↗</a>
        <button class="btn btn-secondary" id="ask-ai-service-btn">${t('askAiAbout')}</button>
      </div>
    </div>`;

  document.body.appendChild(modal);

  // Enter animation
  requestAnimationFrame(() => modal.classList.add('active'));

  // Close handler
  const closeModal = () => {
    modal.classList.remove('active');
    setTimeout(() => modal.remove(), 300);
  };

  modal.querySelector('#modal-close-btn').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Ask AI handler
  modal.querySelector('#ask-ai-service-btn').addEventListener('click', () => {
    closeModal();
    const chatSection = document.getElementById('chat-section');
    if (chatSection) chatSection.scrollIntoView({ behavior: 'smooth' });
    const chatInput = document.getElementById('chat-input');
    const query = `Tell me everything about ${service.name} — eligibility, documents needed, how to apply, fees, and processing time.`;
    if (chatInput) chatInput.value = query;
    setTimeout(() => sendMessage(query), 500);
    if (chatInput) {
      chatInput.value = '';
      chatInput.style.height = 'auto';
    }
  });
}

// =============================================
// REPORT ISSUE
// =============================================
function setupReportForm() {
  const form = document.getElementById('report-form');
  if (!form) return;

  // Locate button — GPS geolocation
  const locateBtn = document.getElementById('locate-btn');
  if (locateBtn) {
    locateBtn.addEventListener('click', () => {
      if (!navigator.geolocation) {
        showToast('error', 'Geolocation is not supported by your browser.');
        return;
      }
      locateBtn.disabled = true;
      locateBtn.textContent = '📍 Detecting...';
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const locationInput = document.getElementById('report-location');
          if (locationInput) {
            locationInput.value = `Lat: ${position.coords.latitude.toFixed(4)}, Lng: ${position.coords.longitude.toFixed(4)}`;
          }
          locateBtn.disabled = false;
          locateBtn.textContent = '📍';
          showToast('success', 'Location detected successfully!');
        },
        (error) => {
          locateBtn.disabled = false;
          locateBtn.textContent = '📍';
          showToast('error', 'Could not detect location. Please enter manually.');
        },
        { timeout: 10000 }
      );
    });
  }

  // File upload preview
  const fileInput = document.getElementById('report-file');
  const dropZone = document.getElementById('drop-zone');

  if (dropZone && fileInput) {
    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('drag-over');
    });
    dropZone.addEventListener('dragleave', () => {
      dropZone.classList.remove('drag-over');
    });
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('drag-over');
      if (e.dataTransfer.files.length) {
        fileInput.files = e.dataTransfer.files;
        showFilePreview(fileInput.files[0], dropZone);
      }
    });
    fileInput.addEventListener('change', () => {
      if (fileInput.files.length) {
        showFilePreview(fileInput.files[0], dropZone);
      }
    });
  }

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('report-name');
    const phoneInput = document.getElementById('report-phone');
    const categoryInput = document.getElementById('report-category');
    const locationInput = document.getElementById('report-location');
    const descInput = document.getElementById('report-description');

    // Basic validation
    if (!nameInput?.value.trim() || !phoneInput?.value.trim() || !descInput?.value.trim()) {
      showToast('error', 'Please fill in all required fields.');
      return;
    }

    const formData = {
      name: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      category: categoryInput?.value || 'other',
      location: locationInput?.value.trim() || 'Not specified',
      description: descInput.value.trim(),
    };

    submitIssue(formData);
    form.reset();
    if (dropZone) {
      dropZone.innerHTML = `<span class="drop-icon">📸</span><span>${t('dragDrop')}</span>`;
    }
  });
}

function showFilePreview(file, container) {
  if (!file || !container) return;
  if (file.type.startsWith('image/')) {
    const reader = new FileReader();
    reader.onload = (e) => {
      container.innerHTML = `<img src="${e.target.result}" alt="Preview" class="file-preview-img" />
        <span class="file-name">${file.name}</span>`;
    };
    reader.readAsDataURL(file);
  } else {
    container.innerHTML = `<span class="drop-icon">📎</span><span class="file-name">${file.name}</span>`;
  }
}

function submitIssue(formData) {
  const complaint = {
    id: generateComplaintId(),
    ...formData,
    status: 'submitted',
    statusHistory: [{ status: 'submitted', date: new Date().toISOString(), note: t('statusSubmitted') }],
    date: new Date().toISOString(),
  };

  state.complaints.push(complaint);
  saveComplaints();
  showToast('success', `Issue reported! Track ID: ${complaint.id}`);
  renderRecentComplaints();

  // Schedule simulated progression
  scheduleComplaintProgression(complaint.id);
}

// =============================================
// COMPLAINT TRACKER
// =============================================
function setupTracker() {
  const trackBtn = document.getElementById('track-btn');
  const trackInput = document.getElementById('track-input');

  if (trackBtn && trackInput) {
    trackBtn.addEventListener('click', () => trackComplaint(trackInput.value.trim()));
    trackInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') trackBtn.click();
    });
  }

  renderRecentComplaints();
}

function trackComplaint(complaintId) {
  const resultContainer = document.getElementById('track-result');
  if (!resultContainer) return;

  if (!complaintId) {
    showToast('error', 'Please enter a Complaint ID.');
    return;
  }

  const complaint = state.complaints.find(
    (c) => c.id.toLowerCase() === complaintId.toLowerCase()
  );

  if (!complaint) {
    resultContainer.innerHTML = `<div class="track-error">
      <span class="error-icon">❌</span>
      <p>${t('complaintNotFound')}</p>
    </div>`;
    return;
  }

  renderComplaintStatus(complaint, resultContainer);
}

function renderComplaintStatus(complaint, container) {
  if (!container) return;

  const steps = [
    { key: 'submitted', label: t('submitted'), icon: '📝' },
    { key: 'under-review', label: t('underReview'), icon: '🔍' },
    { key: 'in-progress', label: t('inProgress'), icon: '⚙️' },
    { key: 'resolved', label: t('resolved'), icon: '✅' },
  ];

  const currentIndex = steps.findIndex((s) => s.key === complaint.status);

  const stepsHTML = steps
    .map((step, i) => {
      let cls = 'step';
      if (i < currentIndex) cls += ' step-complete';
      else if (i === currentIndex) cls += ' step-active';
      else cls += ' step-pending';

      const historyEntry = complaint.statusHistory?.find((h) => h.status === step.key);
      const dateStr = historyEntry ? formatDate(historyEntry.date) : '';
      const noteStr = historyEntry?.note || '';

      return `<div class="${cls}">
        <div class="step-icon">${step.icon}</div>
        <div class="step-info">
          <span class="step-label">${step.label}</span>
          ${dateStr ? `<span class="step-date">${dateStr}</span>` : ''}
        </div>
      </div>`;
    })
    .join('<div class="step-connector"></div>');

  const statusNote =
    complaint.status === 'submitted' ? t('statusSubmitted') :
    complaint.status === 'under-review' ? t('statusUnderReview') :
    complaint.status === 'in-progress' ? t('statusInProgress') :
    t('statusResolved');

  container.innerHTML = `
    <div class="track-card">
      <div class="track-card-header">
        <h3>📋 ${complaint.id}</h3>
        <span class="status-badge status-${complaint.status}">${steps[currentIndex]?.label || complaint.status}</span>
      </div>
      <div class="track-details">
        <p><strong>📝 ${t('issueCategory')}:</strong> ${complaint.category}</p>
        <p><strong>📍 ${t('location')}:</strong> ${complaint.location}</p>
        <p><strong>📅 Filed:</strong> ${formatDate(complaint.date)}</p>
      </div>
      <div class="stepper">${stepsHTML}</div>
      <div class="status-note">
        <p>ℹ️ ${statusNote}</p>
      </div>
    </div>`;
}

function renderRecentComplaints() {
  const container = document.getElementById('recent-complaints');
  if (!container) return;

  if (state.complaints.length === 0) {
    container.innerHTML = `<p class="empty-state">${t('noComplaints')}</p>`;
    return;
  }

  const sorted = [...state.complaints].reverse().slice(0, 5);
  container.innerHTML = `
    <h3 class="recent-title">${t('recentComplaints')}</h3>
    <div class="complaints-list">
      ${sorted
        .map((c) => {
          const statusLabel =
            c.status === 'submitted' ? t('submitted') :
            c.status === 'under-review' ? t('underReview') :
            c.status === 'in-progress' ? t('inProgress') :
            t('resolved');
          return `<div class="complaint-item" data-id="${c.id}">
            <div class="complaint-item-left">
              <span class="complaint-id">${c.id}</span>
              <span class="complaint-cat">${c.category}</span>
            </div>
            <div class="complaint-item-right">
              <span class="status-badge status-${c.status}">${statusLabel}</span>
              <span class="complaint-date">${formatDate(c.date)}</span>
            </div>
          </div>`;
        })
        .join('')}
    </div>`;

  container.querySelectorAll('.complaint-item').forEach((item) => {
    item.addEventListener('click', () => {
      const id = item.getAttribute('data-id');
      const trackInput = document.getElementById('track-input');
      if (trackInput) trackInput.value = id;
      trackComplaint(id);
    });
  });
}

// Simulate complaint progression for demo
function scheduleComplaintProgression(complaintId) {
  // Under review after 60 seconds
  setTimeout(() => {
    updateComplaintStatus(complaintId, 'under-review', t('statusUnderReview'));
  }, 60000);

  // In progress after 120 seconds
  setTimeout(() => {
    updateComplaintStatus(complaintId, 'in-progress', t('statusInProgress'));
  }, 120000);
}

function updateComplaintStatus(complaintId, newStatus, note) {
  const complaint = state.complaints.find((c) => c.id === complaintId);
  if (!complaint) return;
  if (complaint.status === 'resolved') return; // don't regress

  const statusOrder = ['submitted', 'under-review', 'in-progress', 'resolved'];
  const currentIdx = statusOrder.indexOf(complaint.status);
  const newIdx = statusOrder.indexOf(newStatus);
  if (newIdx <= currentIdx) return; // don't go backwards

  complaint.status = newStatus;
  complaint.statusHistory.push({
    status: newStatus,
    date: new Date().toISOString(),
    note: note || '',
  });
  saveComplaints();
  renderRecentComplaints();

  // If tracker is viewing this complaint, refresh
  const trackResult = document.getElementById('track-result');
  if (trackResult && trackResult.querySelector(`h3`)?.textContent.includes(complaintId)) {
    renderComplaintStatus(complaint, trackResult);
  }
}

// On page load, schedule progression for existing unresolved complaints
function simulateComplaintProgression() {
  state.complaints.forEach((c) => {
    if (c.status === 'submitted') {
      const elapsed = Date.now() - new Date(c.date).getTime();
      if (elapsed < 60000) {
        setTimeout(() => updateComplaintStatus(c.id, 'under-review', t('statusUnderReview')), 60000 - elapsed);
        setTimeout(() => updateComplaintStatus(c.id, 'in-progress', t('statusInProgress')), 120000 - elapsed);
      } else if (elapsed < 120000) {
        updateComplaintStatus(c.id, 'under-review', t('statusUnderReview'));
        setTimeout(() => updateComplaintStatus(c.id, 'in-progress', t('statusInProgress')), 120000 - elapsed);
      } else {
        updateComplaintStatus(c.id, 'under-review', t('statusUnderReview'));
        updateComplaintStatus(c.id, 'in-progress', t('statusInProgress'));
      }
    } else if (c.status === 'under-review') {
      const lastEntry = c.statusHistory[c.statusHistory.length - 1];
      const elapsed = Date.now() - new Date(lastEntry.date).getTime();
      if (elapsed < 60000) {
        setTimeout(() => updateComplaintStatus(c.id, 'in-progress', t('statusInProgress')), 60000 - elapsed);
      } else {
        updateComplaintStatus(c.id, 'in-progress', t('statusInProgress'));
      }
    }
  });
}

// =============================================
// SCHEMES FINDER
// =============================================
function setupSchemes() {
  const form = document.getElementById('schemes-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const profile = {
      age: parseInt(document.getElementById('scheme-age')?.value) || 0,
      gender: document.getElementById('scheme-gender')?.value || '',
      income: parseInt(document.getElementById('scheme-income')?.value) || 0,
      occupation: document.getElementById('scheme-occupation')?.value || '',
      state: document.getElementById('scheme-state')?.value || '',
      category: document.getElementById('scheme-category')?.value || 'general',
    };

    const results = findEligibleSchemes(profile);
    renderSchemeResults(results);
  });
}

function findEligibleSchemes(profile) {
  const matched = [];

  // PM Kisan — farmers
  if (profile.occupation === 'farmer') {
    matched.push({
      ...SERVICES_DATABASE.find((s) => s.id === 'pm-kisan'),
      relevance: 'high',
      reason: 'You are a farmer — eligible for ₹6,000/year income support.',
    });
  }

  // Ayushman Bharat — income below 5 lakh
  if (profile.income <= 500000) {
    matched.push({
      ...SERVICES_DATABASE.find((s) => s.id === 'ayushman-bharat'),
      relevance: 'high',
      reason: 'Your income qualifies you for ₹5 lakh health insurance.',
    });
  }

  // PM Awas Yojana — EWS / LIG
  if (profile.income <= 600000) {
    matched.push({
      ...SERVICES_DATABASE.find((s) => s.id === 'pm-awas-yojana'),
      relevance: profile.income <= 300000 ? 'high' : 'medium',
      reason: 'You may be eligible for housing assistance under your income category.',
    });
  }

  // Mudra Loan — self-employed / business
  if (profile.occupation === 'self-employed' || profile.occupation === 'farmer') {
    matched.push({
      ...SERVICES_DATABASE.find((s) => s.id === 'mudra-loan'),
      relevance: 'medium',
      reason: 'Collateral-free loans up to ₹10 lakh for your business.',
    });
  }

  // Sukanya Samriddhi — female child (parent applies)
  if (profile.gender === 'female' && profile.age < 10) {
    matched.push({
      ...SERVICES_DATABASE.find((s) => s.id === 'sukanya-samriddhi'),
      relevance: 'high',
      reason: 'Savings scheme for girl child with 8.2% interest rate.',
    });
  }

  // Jan Dhan — all low income
  if (profile.income <= 300000) {
    matched.push({
      ...SERVICES_DATABASE.find((s) => s.id === 'jan-dhan'),
      relevance: 'medium',
      reason: 'Zero-balance bank account with ₹2 lakh accident insurance.',
    });
  }

  // Skill India — students, unemployed, youth
  if (
    (profile.occupation === 'student' || profile.occupation === 'unemployed') &&
    profile.age >= 15 &&
    profile.age <= 45
  ) {
    matched.push({
      ...SERVICES_DATABASE.find((s) => s.id === 'skill-india'),
      relevance: 'high',
      reason: 'Free skill training with industry certification and placement assistance.',
    });
  }

  // Ujjwala — BPL women
  if (profile.gender === 'female' && profile.income <= 200000) {
    matched.push({
      ...SERVICES_DATABASE.find((s) => s.id === 'ujjwala'),
      relevance: 'medium',
      reason: 'Free LPG gas connection for women from low-income households.',
    });
  }

  // SVANidhi — self-employed (vendor)
  if (profile.occupation === 'self-employed') {
    matched.push({
      ...SERVICES_DATABASE.find((s) => s.id === 'svanidhi'),
      relevance: 'medium',
      reason: 'Micro-credit for street vendors with interest subsidy.',
    });
  }

  // MGNREGA — rural unemployed
  if (profile.occupation === 'unemployed' || profile.occupation === 'farmer') {
    matched.push({
      ...SERVICES_DATABASE.find((s) => s.id === 'mgnrega'),
      relevance: profile.occupation === 'unemployed' ? 'high' : 'low',
      reason: 'Guaranteed 100 days of employment per year for rural households.',
    });
  }

  // Scholarship — students
  if (profile.occupation === 'student') {
    matched.push({
      ...SERVICES_DATABASE.find((s) => s.id === 'education-scholarship'),
      relevance: 'high',
      reason: 'Government scholarships for your education level and category.',
    });
  }

  // SC/ST/OBC specific schemes
  if (profile.category !== 'general') {
    const caste = SERVICES_DATABASE.find((s) => s.id === 'caste-certificate');
    if (caste) {
      matched.push({
        ...caste,
        relevance: 'medium',
        reason: `Get your ${profile.category.toUpperCase()} caste certificate to avail reservation benefits.`,
      });
    }
  }

  // Filter out any undefined entries (safety)
  return matched.filter(Boolean).sort((a, b) => {
    const order = { high: 0, medium: 1, low: 2 };
    return (order[a.relevance] || 2) - (order[b.relevance] || 2);
  });
}

function renderSchemeResults(schemes) {
  const container = document.getElementById('schemes-results');
  if (!container) return;

  if (schemes.length === 0) {
    container.innerHTML = `<div class="no-results">
      <span class="no-results-icon">🔍</span>
      <p>${t('noSchemes')}</p>
    </div>`;
    return;
  }

  container.innerHTML = `
    <p class="results-count"><strong>${schemes.length}</strong> ${t('schemesFound')}</p>
    <div class="schemes-grid">
      ${schemes
        .map((scheme) => {
          const name = state.currentLang === 'hi' ? scheme.nameHi : scheme.name;
          const relevanceColor =
            scheme.relevance === 'high' ? '#10b981' :
            scheme.relevance === 'medium' ? '#f59e0b' :
            '#6b7280';
          return `<div class="scheme-card">
            <div class="scheme-header">
              <span class="scheme-icon">${scheme.icon}</span>
              <span class="relevance-badge" style="background:${relevanceColor}">${scheme.relevance}</span>
            </div>
            <h3 class="scheme-name">${name}</h3>
            <p class="scheme-reason">💡 ${scheme.reason}</p>
            <div class="scheme-meta">
              <span>🕐 ${scheme.processingTime}</span>
              <span>💵 ${scheme.fee}</span>
            </div>
            <div class="scheme-actions">
              <a href="${scheme.link}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">${t('applyNow')} ↗</a>
              <button class="btn btn-sm btn-secondary" onclick="showServiceDetails('${scheme.id}')">${t('viewDetails')}</button>
            </div>
          </div>`;
        })
        .join('')}
    </div>`;
}

// =============================================
// API KEY MANAGEMENT
// =============================================
function setupApiKeyModal() {
  const modal = document.getElementById('api-key-modal');
  const saveBtn = document.getElementById('api-key-save');
  const input = document.getElementById('api-key-input');

  // Open modal triggers
  document.querySelectorAll('[data-open-api-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => openApiKeyModal());
  });

  if (saveBtn && input) {
    saveBtn.addEventListener('click', () => {
      const key = input.value.trim();
      if (!key) {
        showToast('error', 'Please enter a valid API key.');
        return;
      }
      saveApiKey(key);
      closeApiKeyModal();
    });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') saveBtn.click();
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeApiKeyModal();
    });
  }

  // If no key, show subtle notice
  if (!CONFIG.apiKey) {
    setTimeout(() => {
      showToast('info', 'Set your Gemini API key for AI-powered chat. Click the ⚙️ icon.');
    }, 3000);
  }
}

function openApiKeyModal() {
  const modal = document.getElementById('api-key-modal');
  if (modal) {
    const input = document.getElementById('api-key-input');
    if (input) input.value = CONFIG.apiKey;
    modal.classList.add('active');
  }
}

function closeApiKeyModal() {
  const modal = document.getElementById('api-key-modal');
  if (modal) modal.classList.remove('active');
}

function saveApiKey(key) {
  CONFIG.apiKey = key;
  localStorage.setItem('smartBharat_apiKey', key);
  showToast('success', 'API key saved! AI chat is now active. 🎉');
}

// =============================================
// SCROLL ANIMATIONS
// =============================================
function setupScrollAnimations() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
}

// =============================================
// TOAST NOTIFICATIONS
// =============================================
function showToast(type, message) {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || 'ℹ️'}</span>
    <span class="toast-message">${message}</span>
    <button class="toast-close">&times;</button>`;

  container.appendChild(toast);

  // Enter animation
  requestAnimationFrame(() => toast.classList.add('toast-show'));

  // Auto-dismiss
  const dismiss = () => {
    toast.classList.remove('toast-show');
    toast.classList.add('toast-hide');
    setTimeout(() => toast.remove(), 400);
  };

  toast.querySelector('.toast-close').addEventListener('click', dismiss);
  setTimeout(dismiss, 4000);
}

// =============================================
// UTILITY FUNCTIONS
// =============================================
function generateComplaintId() {
  const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `SB-${new Date().getFullYear()}-${rand}`;
}

function debounce(func, wait) {
  let timeout;
  return function (...args) {
    clearTimeout(timeout);
    timeout = setTimeout(() => func.apply(this, args), wait);
  };
}

function saveChatHistory() {
  const trimmed = state.chatHistory.slice(-CONFIG.maxChatHistory);
  state.chatHistory = trimmed;
  try {
    localStorage.setItem('smartBharat_chat', JSON.stringify(trimmed));
  } catch (e) {
    console.warn('Could not save chat history:', e);
  }
}

function saveComplaints() {
  try {
    localStorage.setItem('smartBharat_complaints', JSON.stringify(state.complaints));
  } catch (e) {
    console.warn('Could not save complaints:', e);
  }
}

function formatDate(dateStr) {
  try {
    return new Date(dateStr).toLocaleDateString(
      state.currentLang === 'hi' ? 'hi-IN' : 'en-IN',
      { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }
    );
  } catch {
    return dateStr;
  }
}

// =============================================
// HERO SECTION HELPERS
// =============================================
(function setupHeroButtons() {
  document.addEventListener('DOMContentLoaded', () => {
    const startChatBtn = document.querySelector('[data-action="start-chat"]');
    if (startChatBtn) {
      startChatBtn.addEventListener('click', () => {
        const chatSection = document.getElementById('chat-section');
        if (chatSection) chatSection.scrollIntoView({ behavior: 'smooth' });
        setTimeout(() => document.getElementById('chat-input')?.focus(), 600);
      });
    }

    const exploreServicesBtn = document.querySelector('[data-action="explore-services"]');
    if (exploreServicesBtn) {
      exploreServicesBtn.addEventListener('click', () => {
        const servicesSection = document.getElementById('services-section');
        if (servicesSection) servicesSection.scrollIntoView({ behavior: 'smooth' });
      });
    }
  });
})();

// =============================================
// STATS COUNTER ANIMATION
// =============================================
function animateCounters() {
  document.querySelectorAll('[data-count]').forEach((el) => {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, 16);
  });
}

// Trigger counter animation when stats section enters view
(function () {
  document.addEventListener('DOMContentLoaded', () => {
    const statsSection = document.querySelector('.stats-section, .stats-grid, [data-count]');
    if (!statsSection) return;
    const parent = statsSection.closest('section') || statsSection;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounters();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 }
    );
    observer.observe(parent);
  });
})();

// =============================================
// KEYBOARD SHORTCUTS
// =============================================
document.addEventListener('keydown', (e) => {
  // Escape closes modals
  if (e.key === 'Escape') {
    closeApiKeyModal();
    const serviceModal = document.getElementById('service-modal');
    if (serviceModal) {
      serviceModal.classList.remove('active');
      setTimeout(() => serviceModal.remove(), 300);
    }
  }
});

// =============================================
// GLOBAL ACCESSIBILITY: make showServiceDetails
// callable from inline onclick in scheme cards
// =============================================
window.showServiceDetails = showServiceDetails;
