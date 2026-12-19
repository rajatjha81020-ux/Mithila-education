import {
  NoticeItem,
  PageArticle,
  PageCard,
  PlatformItem,
  PortalPage,
  SiteConfig,
} from '../types/portal';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  id: 'main',
  topLeftText: 'मिथिला की शिक्षा • Bihar • India',
  topRightText: 'Student Portal • Notices • Helpdesk',
  brandTitle: 'Mithilanetwork',
  brandSubtitle: 'शिक्षा • परीक्षा • अधिकार',
  heroEyebrow: 'MITHILANETWORK EDUCATION PORTAL',
  heroTitleLine1: 'मिथिला की हर जरूरी जानकारी',
  heroTitleHighlight: 'एक जगह',
  heroSubtitle:
    'Admission, examination, results, notices, admit cards, scholarships, courses, colleges और student services के लिए एक information hub.',
  heroSearchPlaceholder: 'खोजें — Kanya Utthan, NSP, PMS, LNMU Result...',
  dashboardTitle: 'Student Dashboard',
  dashboardSubtitle: 'Academic services और important sections एक नजर में।',
  disclaimerText:
    'महत्वपूर्ण: इस वेबसाइट पर प्रदर्शित सामग्री सूचना-सुविधा के लिए है। आवेदन, शुल्क, तिथि या पात्रता से जुड़ा अंतिम निर्णय लेने से पहले संबंधित विभाग की आधिकारिक अधिसूचना अवश्य देखें।',
  footerAbout:
    'Mithila और Bihar के विद्यार्थियों के लिए शिक्षा, प्रवेश, परीक्षा, परिणाम, छात्रवृत्ति और छात्र सेवाओं की जानकारी का स्वतंत्र डिजिटल पोर्टल।',
  footerCopy:
    '© 2026 Mithilanetwork. यह एक स्वतंत्र सूचना पोर्टल है; सरकारी या विश्वविद्यालय की आधिकारिक वेबसाइट नहीं। महत्वपूर्ण जानकारी संबंधित आधिकारिक अधिसूचना से सत्यापित करें।',
  contactEmail: 'contact@mithilanetwork.in',
  contactTelegram: 'https://t.me/mithilanetwork',
  homeSectionOrder: ['platforms', 'notices', 'latest', 'tools'],
  seeded: false,
};

export const DEFAULT_PLATFORMS: PlatformItem[] = [
  { id: 'plat-admission', code: 'UG', title: 'Admission', subtitle: 'UG • PG • PhD', targetRoute: 'admission', order: 0, visible: true },
  { id: 'plat-exam', code: 'EX', title: 'Examination', subtitle: 'Forms & programme', targetRoute: 'examination', order: 1, visible: true },
  { id: 'plat-results', code: 'RS', title: 'Results', subtitle: 'Semester results', targetRoute: 'results', order: 2, visible: true },
  { id: 'plat-admit', code: 'AC', title: 'Admit Cards', subtitle: 'Download links', targetRoute: 'admit-cards', order: 3, visible: true },
  { id: 'plat-colleges', code: 'CL', title: 'Colleges', subtitle: 'Directory', targetRoute: 'colleges', order: 4, visible: true },
  { id: 'plat-boards', code: 'BS', title: 'Boards', subtitle: 'BSEB • CBSE', targetRoute: 'boards', order: 5, visible: true },
  { id: 'plat-scholar', code: 'SC', title: 'Scholarship', subtitle: 'Student support', targetRoute: 'scholarship', order: 6, visible: true },
  { id: 'plat-tools', code: 'TO', title: 'Tools', subtitle: 'Calculators', targetRoute: 'tools', order: 7, visible: true },
];

export const DEFAULT_NOTICES: NoticeItem[] = [
  {
    id: 'notice-lnmu-ug',
    title: 'LNMU 4-Year UG (CBCS) Admission व Semester सूचना — आधिकारिक पोर्टल जाँचें',
    category: 'Admission',
    tagType: 'urgent',
    tagLabel: 'अत्यावश्यक',
    issuingAuthority: 'Lalit Narayan Mithila University (LNMU), Darbhanga',
    summary:
      'LNMU Darbhanga के चार वर्षीय स्नातक पाठ्यक्रम (BA / BSc / BCom CBCS) में नामांकन, मेरिट लिस्ट, कॉलेज आवंटन और सेमेस्टर पंजीकरण संबंधी सूचनाएँ आधिकारिक विश्वविद्यालय पोर्टल पर प्रकाशित की जाती हैं। विद्यार्थी अंतिम तिथि से पहले अपना आवेदन व दस्तावेज़ सत्यापन पूरा करें।',
    importantDates: 'ऑनलाइन आवेदन, मेरिट लिस्ट एवं नामांकन तिथियों के लिए विश्वविद्यालय की आधिकारिक अधिसूचना देखें।',
    affectedGroups: 'LNMU स्नातक (UG Semester I–VIII) के सभी संकाय विद्यार्थी।',
    officialUrl: 'https://www.lnmu.ac.in/',
    publishedDate: '2026',
    order: 0,
    pinned: true,
    visible: true,
  },
  {
    id: 'notice-exam-programme',
    title: 'विश्वविद्यालय Semester / Part परीक्षा फॉर्म एवं Exam Programme मार्गदर्शन',
    category: 'Examination',
    tagType: 'new',
    tagLabel: 'नया',
    issuingAuthority: 'Examination Department, Bihar State Universities',
    summary:
      'UG और PG सेमेस्टर परीक्षा फॉर्म भरने से पहले रजिस्ट्रेशन संख्या, विषय कोड (Major / Minor / MDC / AEC / SEC) और परीक्षा शुल्क रसीद की पुष्टि अवश्य करें। प्रवेश पत्र जारी होने के बाद कॉलेज/पोर्टल से हस्ताक्षर व मुहर नियमों की जांच करें।',
    importantDates: 'परीक्षा फॉर्म व प्रायोगिक परीक्षा की तिथियाँ विश्वविद्यालय के परीक्षा नियंत्रक कार्यालय द्वारा जारी की जाती हैं।',
    affectedGroups: 'LNMU, BRABU, PU, PPU, Purnea व Munger विश्वविद्यालय के परीक्षार्थी।',
    officialUrl: 'https://www.lnmu.ac.in/',
    publishedDate: '2026',
    order: 1,
    pinned: false,
    visible: true,
  },
  {
    id: 'notice-bseb-board',
    title: 'BSEB मैट्रिक व इंटरमीडिएट (Class 10 / 12) Registration, Admit Card और Result पोर्टल',
    category: 'Boards',
    tagType: 'normal',
    tagLabel: 'सूचना',
    issuingAuthority: 'Bihar School Examination Board (BSEB), Patna',
    summary:
      'बिहार विद्यालय परीक्षा समिति (BSEB) द्वारा कक्षा 10वीं एवं 12वीं के डमी रजिस्ट्रेशन कार्ड, परीक्षा कार्यक्रम, एडमिट कार्ड, उत्तर कुंजी आपत्ति तथा स्क्रूटिनी से संबंधित सभी आधिकारिक लिंक यहाँ संकलित हैं।',
    importantDates: 'वार्षिक व कंपार्टमेंटल परीक्षा तिथियाँ BSEB आधिकारिक कैलेंडर के अनुसार।',
    affectedGroups: 'BSEB मैट्रिक और इंटरमीडिएट (Science, Arts, Commerce) विद्यार्थी।',
    officialUrl: 'https://www.biharboardonline.com',
    publishedDate: '2026',
    order: 2,
    pinned: false,
    visible: true,
  },
  {
    id: 'notice-bihar-pms',
    title: 'Bihar Post Matric Scholarship (PMS) & MedhaSoft सत्यापन स्थिति जांचें',
    category: 'Scholarship',
    tagType: 'new',
    tagLabel: 'नया',
    issuingAuthority: 'Education Department, Government of Bihar',
    summary:
      'बिहार पोस्ट मैट्रिक स्कॉलरशिप और मुख्यमंत्री मेधावृत्ति योजना के आवेदक अपने आधार सीडिंग (DBT), बोनाफाइड प्रमाणपत्र, शुल्क रसीद तथा संस्थान स्तर (Institute Verification) की स्थिति की नियमित जांच करें ताकि भुगतान प्रक्रिया बाधित न हो।',
    importantDates: 'शैक्षणिक सत्र आवेदन एवं त्रुटि सुधार तिथियों के लिए आधिकारिक पोर्टल देखें।',
    affectedGroups: 'बिहार के BC, EBC, SC, ST एवं मेधावी छात्र-छात्राएँ।',
    officialUrl: 'https://pmsonline.bihar.gov.in/',
    publishedDate: '2026',
    order: 3,
    pinned: false,
    visible: true,
  },
  {
    id: 'notice-kanya-utthan',
    title: 'Mukhyamantri Kanya Utthan Yojana (स्नातक ₹50,000 / इंटर ₹25,000) — MedhaSoft अपडेट',
    category: 'Scholarship',
    tagType: 'urgent',
    tagLabel: 'छात्रवृत्ति',
    issuingAuthority: 'Education Department, Government of Bihar (MedhaSoft)',
    summary:
      'मुख्यमंत्री कन्या उत्थान योजना के अंतर्गत स्नातक (UG) उत्तीर्ण छात्राओं को ₹50,000 एवं इंटरमीडिएट (Class 12) उत्तीर्ण अविवाहित छात्राओं को ₹25,000 की प्रोत्साहन राशि DBT के माध्यम से सीधे बैंक खाते में भेजी जाती है। आवेदन से पहले बैंक खाते में आधार सीडिंग (NPCI/DBT) और सूची में अपना नाम अवश्य जाँचें।',
    importantDates: 'रजिस्ट्रेशन, सत्यापन एवं भुगतान स्थिति MedhaSoft आधिकारिक पोर्टल पर जारी होती है।',
    affectedGroups: 'बिहार की स्नातक एवं इंटरमीडिएट उत्तीर्ण पात्र छात्राएँ।',
    officialUrl: 'https://medhasoft.bihar.gov.in/',
    publishedDate: '2026',
    order: 4,
    pinned: true,
    visible: true,
  },
  {
    id: 'notice-nsp-otr',
    title: 'National Scholarship Portal (NSP) — OTR Registration, Fresh & Renewal आवेदन',
    category: 'Scholarship',
    tagType: 'new',
    tagLabel: 'NSP',
    issuingAuthority: 'Ministry of Electronics & IT / NSP, Government of India',
    summary:
      'केंद्र सरकार की छात्रवृत्ति योजनाओं (CSS, NMMS, Pre/Post-Matric, Minority, AICTE Pragati/Saksham) के लिए NSP पोर्टल पर One Time Registration (OTR) और Aadhaar e-KYC अनिवार्य है। आवेदन के बाद अपने संस्थान के नोडल अधिकारी (INO) से सत्यापन अवश्य कराएँ।',
    importantDates: 'Fresh, Renewal एवं Defective Verification तिथियों के लिए NSP पोर्टल देखें।',
    affectedGroups: 'स्कूल, कॉलेज (UG/PG) एवं तकनीकी/शोध विद्यार्थी।',
    officialUrl: 'https://scholarships.gov.in/',
    publishedDate: '2026',
    order: 5,
    pinned: false,
    visible: true,
  },
  {
    id: 'notice-ugc-net',
    title: 'UGC NET / CSIR NET (NTA) परीक्षा सूचना, Syllabus व Admit Card अपडेट',
    category: 'NET',
    tagType: 'normal',
    tagLabel: 'सूचना',
    issuingAuthority: 'National Testing Agency (NTA)',
    summary:
      'JRF और Assistant Professor पात्रता के लिए UGC NET तथा CSIR NET आवेदन, विषयवार पाठ्यक्रम, परीक्षा शहर सूचना (City Intimation Slip), Answer Key और Score Card NTA की आधिकारिक वेबसाइट पर उपलब्ध हैं।',
    importantDates: 'जून व दिसम्बर चक्र आवेदन व परीक्षा तिथियाँ NTA अधिसूचना अनुसार।',
    affectedGroups: 'PG उत्तीर्ण एवं अंतिम वर्ष के शोध व अध्यापन इच्छुक अभ्यर्थी।',
    officialUrl: 'https://ugcnet.nta.ac.in',
    publishedDate: '2026',
    order: 4,
    pinned: false,
    visible: true,
  },
  {
    id: 'notice-result-correction',
    title: 'Result में ABSENT या Pending त्रुटि सुधार आवेदन प्रक्रिया',
    category: 'Results',
    tagType: 'urgent',
    tagLabel: 'अत्यावश्यक',
    issuingAuthority: 'University Examination Cell',
    summary:
      'यदि किसी छात्र के परीक्षा परिणाम में ABSENT, Pending या अंक संबंधी त्रुटि दिखाई दे रही है, तो तुरंत अपने महाविद्यालय से उपस्थिति पत्रक (Attendance Memo) की सत्यापित प्रति, एडमिट कार्ड व अंकपत्र की छायाप्रति के साथ परीक्षा विभाग में सुधार आवेदन जमा करें।',
    importantDates: 'परिणाम प्रकाशन के निर्धारित दिनों के भीतर कॉलेज से अग्रसारित कराना अनिवार्य है।',
    affectedGroups: 'UG / PG परीक्षा परिणाम त्रुटि से प्रभावित विद्यार्थी।',
    officialUrl: 'https://www.lnmu.ac.in/',
    publishedDate: '2026',
    order: 5,
    pinned: false,
    visible: true,
  },
];

export const DEFAULT_PORTAL_PAGES: PortalPage[] = [
  { id: 'page-home', slug: 'home', title: 'Home', subtitle: 'Mithilanetwork शिक्षा सूचना पोर्टल', navGroup: 'primary', showInHeader: true, order: 0 },
  { id: 'page-updates', slug: 'updates', title: 'Latest Updates', subtitle: 'शिक्षा, विश्वविद्यालय, बोर्ड और परीक्षा से संबंधित नवीनतम सूचनाएँ।', navGroup: 'primary', showInHeader: true, order: 1 },
  { id: 'page-admission', slug: 'admission', title: 'Admissions', subtitle: 'UG, PG, PhD प्रवेश, आवेदन, मेरिट लिस्ट और नामांकन।', navGroup: 'primary', showInHeader: true, order: 2 },
  { id: 'page-examination', slug: 'examination', title: 'Examination Center', subtitle: 'परीक्षा फॉर्म, कार्यक्रम, शुल्क, सुधार और परीक्षा संबंधी सेवाएँ।', navGroup: 'primary', showInHeader: true, order: 3 },
  { id: 'page-results', slug: 'results', title: 'Results', subtitle: 'विश्वविद्यालय और बोर्ड परीक्षा परिणाम तथा marksheet जानकारी।', navGroup: 'primary', showInHeader: true, order: 4 },
  { id: 'page-admit-cards', slug: 'admit-cards', title: 'Admit Cards', subtitle: 'विश्वविद्यालय और बोर्ड परीक्षाओं के एडमिट कार्ड डाउनलोड लिंक।', navGroup: 'primary', showInHeader: true, order: 5 },
  { id: 'page-colleges', slug: 'colleges', title: 'Colleges & Directory', subtitle: 'कॉलेज, विभाग, पाठ्यक्रम और विश्वविद्यालय निर्देशिका।', navGroup: 'primary', showInHeader: true, order: 6 },
  { id: 'page-boards', slug: 'boards', title: 'School Boards — BSEB & CBSE', subtitle: 'बिहार बोर्ड और केंद्रीय माध्यमिक शिक्षा बोर्ड की जानकारी।', navGroup: 'primary', showInHeader: true, order: 7 },

  { id: 'page-lnmu', slug: 'lnmu', title: 'LNMU — Lalit Narayan Mithila University', subtitle: 'दरभंगा स्थित LNMU के प्रवेश, परीक्षा, परिणाम और छात्र सेवाओं के उपयोगी लिंक।', navGroup: 'university', showInHeader: false, order: 8 },
  { id: 'page-bihar-universities', slug: 'bihar-universities', title: 'Bihar Universities Directory', subtitle: 'बिहार के विश्वविद्यालयों की सूची और आधिकारिक लिंक।', navGroup: 'university', showInHeader: false, order: 9 },
  { id: 'page-ug-details', slug: 'ug-details', title: 'UG Programme — Undergraduate', subtitle: 'चार वर्षीय स्नातक कार्यक्रम, प्रवेश, semester, परीक्षा और परिणाम की जानकारी।', navGroup: 'university', showInHeader: false, order: 10 },
  { id: 'page-pg-details', slug: 'pg-details', title: 'PG Programme — Postgraduate', subtitle: 'MA, MSc, MCom और अन्य स्नातकोत्तर पाठ्यक्रमों की जानकारी।', navGroup: 'university', showInHeader: false, order: 11 },
  { id: 'page-phd', slug: 'phd', title: 'PhD & Research', subtitle: 'शोध प्रवेश, शोध पंजीकरण, coursework और शोधार्थी सेवाएँ।', navGroup: 'university', showInHeader: false, order: 12 },
  { id: 'page-net', slug: 'net', title: 'UGC NET & CSIR NET', subtitle: 'राष्ट्रीय पात्रता परीक्षा, JRF और Assistant Professor से जुड़ी जानकारी।', navGroup: 'university', showInHeader: false, order: 13 },
  { id: 'page-governor', slug: 'governor', title: 'Governor / Chancellor', subtitle: 'बिहार के राज्यपाल, कुलाधिपति कार्यालय और शिक्षा विभाग के आदेश।', navGroup: 'university', showInHeader: false, order: 14 },

  { id: 'page-registration', slug: 'registration', title: 'Student Registration Services', subtitle: 'UG, PG और अन्य कार्यक्रमों के registration से जुड़ी सहायता।', navGroup: 'services', showInHeader: false, order: 15 },
  { id: 'page-syllabus', slug: 'syllabus', title: 'Syllabus & Study Resources', subtitle: 'UG, PG, school board और competitive examinations के पाठ्यक्रम संसाधन।', navGroup: 'services', showInHeader: false, order: 16 },
  { id: 'page-academic-calendar', slug: 'academic-calendar', title: 'Academic Calendar', subtitle: 'सत्र, प्रवेश, परीक्षा और परिणाम से जुड़ा शैक्षणिक कैलेंडर मार्गदर्शन।', navGroup: 'services', showInHeader: false, order: 17 },
  { id: 'page-scholarship', slug: 'scholarship', title: 'Scholarship & Student Support', subtitle: 'कन्या उत्थान, Bihar PMS, NSP, मेधावृत्ति, Student Credit Card और सभी छात्रवृत्ति योजनाएँ।', navGroup: 'services', showInHeader: true, order: 18 },
  { id: 'page-bihar-scholarship', slug: 'bihar-scholarship', title: 'Bihar Scholarship', subtitle: 'बिहार सरकार की सभी छात्रवृत्ति योजनाओं (कन्या उत्थान, PMS, मेधावृत्ति, BSCC) की जानकारी।', navGroup: 'services', showInHeader: false, order: 19 },
  { id: 'page-kanya-utthan', slug: 'kanya-utthan', title: 'Mukhyamantri Kanya Utthan Yojana', subtitle: 'स्नातक (₹50,000) और इंटरमीडिएट (₹25,000) उत्तीर्ण छात्राओं के लिए प्रोत्साहन योजना।', navGroup: 'services', showInHeader: false, order: 20 },
  { id: 'page-pms-bihar', slug: 'pms-bihar', title: 'Bihar Post Matric Scholarship (PMS)', subtitle: 'BC, EBC, SC एवं ST विद्यार्थियों के लिए पोस्ट मैट्रिक छात्रवृत्ति आवेदन और सत्यापन।', navGroup: 'services', showInHeader: false, order: 21 },
  { id: 'page-medhavriti', slug: 'medhavriti', title: 'Medhavriti & Matric/Inter Protsahan', subtitle: 'कक्षा 10वीं और 12वीं प्रथम/द्वितीय श्रेणी प्रोत्साहन व मेधावृत्ति योजनाएँ।', navGroup: 'services', showInHeader: false, order: 22 },
  { id: 'page-student-credit-card', slug: 'student-credit-card', title: 'Bihar Student Credit Card (BSCC)', subtitle: 'उच्च शिक्षा के लिए ₹4 लाख तक का कम ब्याज शिक्षा ऋण (DRCC/MNSSBY)।', navGroup: 'services', showInHeader: false, order: 23 },
  { id: 'page-national-scholarship', slug: 'national-scholarship', title: 'National Scholarship Portal (NSP)', subtitle: 'केंद्र सरकार की छात्रवृत्ति योजनाओं और NSP OTR आवेदन प्रक्रिया की जानकारी।', navGroup: 'services', showInHeader: false, order: 24 },
  { id: 'page-other-scholarships', slug: 'other-scholarships', title: 'अन्य प्रमुख छात्रवृत्ति योजनाएँ', subtitle: 'CSS, AICTE Pragati/Saksham, INSPIRE, UGC PG, Minority एवं Pre-Matric योजनाएँ।', navGroup: 'services', showInHeader: false, order: 25 },
  { id: 'page-certificates', slug: 'certificates', title: 'Student Certificates & Documents', subtitle: 'छात्रों के शैक्षणिक प्रमाणपत्र और दस्तावेज़ संबंधी सेवाएँ।', navGroup: 'services', showInHeader: false, order: 26 },
  { id: 'page-migration', slug: 'migration', title: 'Migration Certificate', subtitle: 'विश्वविद्यालय से migration certificate लेने की सामान्य जानकारी।', navGroup: 'services', showInHeader: false, order: 27 },
  { id: 'page-rti', slug: 'rti', title: 'RTI — Bihar & Central', subtitle: 'सूचना का अधिकार आवेदन का प्रारूप और मार्गदर्शन।', navGroup: 'services', showInHeader: false, order: 28 },
  { id: 'page-tools', slug: 'tools', title: 'Student Tools', subtitle: 'अंक प्रतिशत और आयु की गणना के लिए उपयोगी टूल।', navGroup: 'services', showInHeader: false, order: 29 },
  { id: 'page-guides', slug: 'guides', title: 'Student Guides', subtitle: 'छात्रों के लिए आवेदन, परीक्षा और परिणाम संबंधी चरण-दर-चरण मार्गदर्शिका।', navGroup: 'services', showInHeader: false, order: 30 },
  { id: 'page-notice-archive', slug: 'notice-archive', title: 'Notice Archive', subtitle: 'पुरानी और नई शैक्षणिक सूचनाओं को श्रेणीवार व्यवस्थित करने के लिए पेज।', navGroup: 'services', showInHeader: false, order: 31 },
  { id: 'page-student-login', slug: 'student-login', title: 'Student Login', subtitle: 'विद्यार्थियों के लिए सुरक्षित Google Account लॉगिन।', navGroup: 'services', showInHeader: false, order: 32 },
  { id: 'page-student-dashboard', slug: 'student-dashboard', title: 'Student Dashboard', subtitle: 'विद्यार्थी के लिए प्रवेश, परीक्षा, परिणाम, बुकमार्क और दस्तावेज़ के shortcut।', navGroup: 'services', showInHeader: false, order: 33 },

  { id: 'page-faq', slug: 'faq', title: 'Frequently Asked Questions', subtitle: 'विद्यार्थियों के सामान्य सवालों के जवाब और मार्गदर्शन।', navGroup: 'info', showInHeader: false, order: 34 },
  { id: 'page-contact', slug: 'contact', title: 'Contact', subtitle: 'सुझाव, सुधार और संपर्क विवरण।', navGroup: 'info', showInHeader: false, order: 35 },
  { id: 'page-feedback', slug: 'feedback', title: 'Feedback & Report an Issue', subtitle: 'गलत लिंक, पुराने नोटिस या वेबसाइट सुधार संबंधी सुझाव भेजने का पेज।', navGroup: 'info', showInHeader: false, order: 36 },
  { id: 'page-about', slug: 'about', title: 'About Mithilanetwork', subtitle: 'Mithilanetwork का उद्देश्य और सूचना प्रकाशन नीति।', navGroup: 'info', showInHeader: false, order: 37 },
  { id: 'page-privacy', slug: 'privacy', title: 'Privacy Policy', subtitle: 'वेबसाइट उपयोग और जानकारी से संबंधित सामान्य गोपनीयता नीति।', navGroup: 'info', showInHeader: false, order: 38 },
  { id: 'page-disclaimer', slug: 'disclaimer', title: 'Disclaimer', subtitle: 'सूचना के उपयोग और आधिकारिक सत्यापन से संबंधित अस्वीकरण।', navGroup: 'info', showInHeader: false, order: 39 },
  { id: 'page-terms', slug: 'terms', title: 'Terms & Conditions', subtitle: 'Mithilanetwork वेबसाइट के उपयोग की सामान्य शर्तें।', navGroup: 'info', showInHeader: false, order: 40 },
  { id: 'page-accessibility', slug: 'accessibility', title: 'Accessibility Statement', subtitle: 'वेबसाइट को मोबाइल और desktop पर उपयोग में आसान बनाने का प्रयास।', navGroup: 'info', showInHeader: false, order: 41 },
  { id: 'page-sitemap', slug: 'sitemap', title: 'Site Map', subtitle: 'Mithilanetwork के सभी पेज और अनुभागों की पूरी सूची।', navGroup: 'info', showInHeader: false, order: 42 },
];

const c = (
  id: string,
  pageSlug: string,
  title: string,
  description: string,
  targetRoute: string,
  order: number,
  metaText = '',
  linkLabel = 'Open / अधिक जानकारी →',
  articleId = ''
): PageCard => ({
  id,
  pageSlug,
  title,
  description,
  linkLabel: articleId || targetRoute ? linkLabel : '',
  targetRoute,
  metaText,
  articleId,
  order,
  visible: true,
});

export const DEFAULT_PAGE_CARDS: PageCard[] = [
  // Home "Latest Sections"
  c('home-1', 'home', 'Latest Updates', 'विश्वविद्यालय, बोर्ड और राष्ट्रीय परीक्षाओं के नोटिस।', 'updates', 0),
  c('home-2', 'home', 'Bihar Universities', 'बिहार के विश्वविद्यालयों की सूची और आधिकारिक वेबसाइट।', 'bihar-universities', 1),
  c('home-3', 'home', 'UGC NET / CSIR NET', 'NTA परीक्षा, आवेदन, एडमिट कार्ड और परिणाम।', 'net', 2),
  c('home-4', 'home', 'RTI Helpdesk', 'सूचना का अधिकार आवेदन का प्रारूप तैयार करें।', 'rti', 3),

  // Updates
  c('upd-1', 'updates', 'University Notice', 'विश्वविद्यालय की अधिसूचना, आदेश और शैक्षणिक कैलेंडर।', 'lnmu', 0),
  c('upd-2', 'updates', 'Admission Update', 'आवेदन, मेरिट लिस्ट, स्पॉट एडमिशन और नामांकन।', 'admission', 1),
  c('upd-3', 'updates', 'Examination Update', 'परीक्षा फॉर्म, परीक्षा कार्यक्रम और केंद्र संबंधी सूचना।', 'examination', 2),
  c('upd-4', 'updates', 'Board Update', 'BSEB और CBSE की पंजीकरण, परीक्षा और परिणाम सूचना।', 'boards', 3),
  c('upd-5', 'updates', 'NET Update', 'UGC NET / CSIR NET आवेदन और परीक्षा सूचना।', 'net', 4),

  // Admission
  c('adm-1', 'admission', 'UG Admission', 'स्नातक प्रवेश, आवेदन, मेरिट लिस्ट, allotment और enrollment।', 'ug-details', 0),
  c('adm-2', 'admission', 'PG Admission', 'स्नातकोत्तर प्रवेश, आवेदन, merit और नामांकन।', 'pg-details', 1),
  c('adm-3', 'admission', 'PhD / Research', 'शोध प्रवेश, प्रवेश परीक्षा और शोध संबंधी सूचना।', 'phd', 2),
  c('adm-4', 'admission', 'Admission Documents', 'आवेदन के लिए आवश्यक प्रमाणपत्र और दस्तावेज़ों की सूची।', 'guides', 3),

  // Examination
  c('exm-1', 'examination', 'Examination Form', 'Semester / Part परीक्षा फॉर्म और आवेदन प्रक्रिया।', 'lnmu', 0, 'सेमेस्टर परीक्षा'),
  c('exm-2', 'examination', 'Exam Programme', 'विषयवार तिथि, पाली और परीक्षा केंद्र।', 'academic-calendar', 1, 'कार्यक्रम'),
  c('exm-3', 'examination', 'Practical Examination', 'प्रायोगिक परीक्षा की तिथि और निर्देश।', 'updates', 2, 'प्रायोगिक'),
  c('exm-4', 'examination', 'Answer Key', 'जहाँ लागू हो, उत्तर-कुंजी और आपत्ति प्रक्रिया।', 'boards', 3, 'आपत्ति प्रक्रिया'),

  // Results
  c('res-1', 'results', 'UG Results', 'UG semester / part परिणाम और marksheet।', 'ug-details', 0, 'स्नातक'),
  c('res-2', 'results', 'PG Results', 'PG semester परिणाम और अंकपत्र।', 'pg-details', 1, 'स्नातकोत्तर'),
  c('res-3', 'results', 'BSEB Results', 'मैट्रिक और इंटरमीडिएट परिणाम।', 'boards', 2),
  c('res-4', 'results', 'Result Correction', 'ABSENT, marks error और अन्य त्रुटियों के सुधार की जानकारी।', 'contact', 3),

  // Admit Cards
  c('adc-1', 'admit-cards', 'UG Admit Card', 'स्नातक परीक्षा के प्रवेश पत्र।', 'ug-details', 0, 'प्रवेश पत्र'),
  c('adc-2', 'admit-cards', 'PG Admit Card', 'स्नातकोत्तर परीक्षा के प्रवेश पत्र।', 'pg-details', 1, 'प्रवेश पत्र'),
  c('adc-3', 'admit-cards', 'BSEB Admit Card', 'मैट्रिक और इंटरमीडिएट प्रवेश पत्र।', 'boards', 2),
  c('adc-4', 'admit-cards', 'CBSE Admit Card', 'CBSE परीक्षा प्रवेश पत्र।', 'boards', 3),

  // Colleges
  c('col-1', 'colleges', 'Affiliated Colleges', 'संबद्ध महाविद्यालयों की जानकारी।', 'bihar-universities', 0),
  c('col-2', 'colleges', 'Constituent Colleges', 'अंगीभूत महाविद्यालय और विभाग।', 'bihar-universities', 1),
  c('col-3', 'colleges', 'Courses', 'UG, PG और research programmes।', 'admission', 2),
  c('col-4', 'colleges', 'College Profile', 'पता, संपर्क, पाठ्यक्रम और आधिकारिक वेबसाइट।', 'lnmu', 3, 'निर्देशिका'),

  // Boards
  c('brd-1', 'boards', 'BSEB Matric (Class 10)', 'Registration, exam form, admit card और result।', 'https://www.biharboardonline.com', 0),
  c('brd-2', 'boards', 'BSEB Intermediate (Class 12)', 'Science, Arts, Commerce परीक्षा और परिणाम।', 'https://www.biharboardonline.com', 1),
  c('brd-3', 'boards', 'CBSE Class 10 / 12', 'Circular, date sheet, syllabus और result।', 'https://www.cbse.gov.in', 2),
  c('brd-4', 'boards', 'Board RTI', 'उत्तर-पुस्तिका, अंक और प्रक्रिया संबंधी सूचना।', 'rti', 3),

  // LNMU
  c('lnmu-1', 'lnmu', 'Official Website', 'विश्वविद्यालय की आधिकारिक वेबसाइट और अधिसूचनाएँ।', 'https://www.lnmu.ac.in/', 0),
  c('lnmu-2', 'lnmu', 'UG Admission', 'स्नातक प्रवेश, merit list, allotment और enrollment की जानकारी।', 'ug-details', 1),
  c('lnmu-3', 'lnmu', 'PG Admission', 'स्नातकोत्तर प्रवेश, आवेदन और merit list।', 'pg-details', 2),
  c('lnmu-4', 'lnmu', 'Examination', 'परीक्षा फॉर्म, programme, admit card और practical updates।', 'examination', 3),
  c('lnmu-5', 'lnmu', 'Results', 'UG / PG semester और part results।', 'results', 4),
  c('lnmu-6', 'lnmu', 'Registration', 'पंजीकरण और registration number से संबंधित जानकारी।', 'registration', 5),
  c('lnmu-7', 'lnmu', 'Syllabus', 'विषयवार पाठ्यक्रम और academic resources।', 'syllabus', 6),
  c('lnmu-8', 'lnmu', 'Student Support', 'Migration, certificate और अन्य सेवाएँ।', 'certificates', 7),

  // Bihar Universities
  c('bu-1', 'bihar-universities', 'Lalit Narayan Mithila University', 'Darbhanga • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://www.lnmu.ac.in/', 0, 'Darbhanga'),
  c('bu-2', 'bihar-universities', 'K.S. Darbhanga Sanskrit University', 'Darbhanga • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://ksdsu.edu.in/', 1, 'Darbhanga'),
  c('bu-3', 'bihar-universities', 'Patna University', 'Patna • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://pup.ac.in/', 2, 'Patna'),
  c('bu-4', 'bihar-universities', 'Magadh University', 'Bodh Gaya • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://magadhuniversity.ac.in/', 3, 'Bodh Gaya'),
  c('bu-5', 'bihar-universities', 'Tilka Manjhi Bhagalpur University', 'Bhagalpur • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://tmbuniv.ac.in/', 4, 'Bhagalpur'),
  c('bu-6', 'bihar-universities', 'B.R. Ambedkar Bihar University', 'Muzaffarpur • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://www.brabu.net/', 5, 'Muzaffarpur'),
  c('bu-7', 'bihar-universities', 'Jai Prakash University', 'Chapra • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://jpv.ac.in/', 6, 'Chapra'),
  c('bu-8', 'bihar-universities', 'Veer Kunwar Singh University', 'Arrah • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://vksu.ac.in/', 7, 'Arrah'),
  c('bu-9', 'bihar-universities', 'Purnea University', 'Purnia • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://www.purneauniversity.ac.in/', 8, 'Purnia'),
  c('bu-10', 'bihar-universities', 'Munger University', 'Munger • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://www.mungeruniversity.ac.in/', 9, 'Munger'),
  c('bu-11', 'bihar-universities', 'Patliputra University', 'Patna • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://www.ppup.ac.in/', 10, 'Patna'),
  c('bu-12', 'bihar-universities', 'MMH Arabic & Persian University', 'Patna • विश्वविद्यालय की आधिकारिक सूचना देखें।', 'https://mmhapu.ac.in/', 11, 'Patna'),

  // UG Details
  c('ug-1', 'ug-details', 'UG Admission Process', 'आवेदन, दस्तावेज़ सत्यापन, merit list, allotment और नामांकन।', 'admission', 0, 'पूरा गाइड', 'पूरा आर्टिकल पढ़ें →', 'article-ug-admission-process'),
  c('ug-2', 'ug-details', 'UG Semester Examination', 'Semester-wise exam form, programme और admit card।', 'examination', 1),
  c('ug-3', 'ug-details', 'UG Result', 'Semester / Part परिणाम और marksheet।', 'results', 2),
  c('ug-4', 'ug-details', 'UG Syllabus', 'विषय, major, minor और अन्य course structure की जानकारी।', 'syllabus', 3),
  c('ug-5', 'ug-details', 'UG Registration', 'Registration प्रक्रिया और सुधार से संबंधित सूचना।', 'registration', 4),

  // PG Details
  c('pg-1', 'pg-details', 'PG Admission', 'आवेदन, चयन सूची, merit और नामांकन।', 'admission', 0),
  c('pg-2', 'pg-details', 'PG Registration', 'Registration और विश्वविद्यालय पंजीकरण संबंधी प्रक्रिया।', 'registration', 1),
  c('pg-3', 'pg-details', 'PG Examination', 'Semester examination form, programme और admit card।', 'examination', 2),
  c('pg-4', 'pg-details', 'PG Result', 'PG semester result और marksheet।', 'results', 3),
  c('pg-5', 'pg-details', 'PG Syllabus', 'विभिन्न विषयों का पाठ्यक्रम।', 'syllabus', 4),

  // PhD
  c('phd-1', 'phd', 'PhD Admission Notice', 'विश्वविद्यालय की आधिकारिक अधिसूचना के अनुसार आवेदन करें।', 'updates', 0),
  c('phd-2', 'phd', 'Entrance / Selection', 'प्रवेश परीक्षा, साक्षात्कार और चयन प्रक्रिया।', '', 1, 'जानकारी देखें'),
  c('phd-3', 'phd', 'Research Registration', 'शोध पंजीकरण और आवश्यक दस्तावेज़।', 'registration', 2),
  c('phd-4', 'phd', 'Coursework', 'Coursework syllabus, परीक्षा और परिणाम।', 'syllabus', 3),
  c('phd-5', 'phd', 'Research Helpdesk', 'शोधार्थियों के लिए संपर्क और सहायता।', 'contact', 4),

  // NET
  c('net-1', 'net', 'UGC NET', 'Application, admit card, answer key और result।', 'https://ugcnet.nta.ac.in', 0),
  c('net-2', 'net', 'CSIR NET', 'Life, Chemical, Physical, Earth और Mathematical Sciences।', 'https://csirnet.nta.ac.in', 1),
  c('net-3', 'net', 'UGC', 'Regulations, notices और university information।', 'https://www.ugc.gov.in', 2),
  c('net-4', 'net', 'NTA', 'राष्ट्रीय परीक्षा एजेंसी की आधिकारिक सूचना।', 'https://nta.ac.in', 3),

  // Governor
  c('gov-1', 'governor', 'Chancellor Office', 'राज्य विश्वविद्यालयों से जुड़े कुलाधिपति कार्यालय के आदेश।', 'https://state.bihar.gov.in', 0),
  c('gov-2', 'governor', 'VC Appointments', 'कुलपति नियुक्ति और चयन संबंधी अधिसूचनाएँ।', 'updates', 1, 'अधिसूचना'),
  c('gov-3', 'governor', 'Convocation', 'दीक्षांत समारोह और उपाधि वितरण सूचना।', 'certificates', 2, 'दीक्षांत'),
  c('gov-4', 'governor', 'Education Department', 'उच्च शिक्षा विभाग के आदेश और शैक्षणिक कैलेंडर।', 'https://state.bihar.gov.in', 3),

  // Registration
  c('reg-1', 'registration', 'New Registration', 'नए विद्यार्थियों के registration की प्रक्रिया।', '', 0, 'जानकारी देखें'),
  c('reg-2', 'registration', 'Registration Number', 'पंजीकरण संख्या सुरक्षित रखें; आगे के academic कार्यों में आवश्यक हो सकती है।', '', 1, 'जानकारी देखें'),
  c('reg-3', 'registration', 'Correction / Update', 'नाम, जन्मतिथि या अन्य विवरण में सुधार हेतु आधिकारिक प्रक्रिया देखें।', '', 2, 'जानकारी देखें'),
  c('reg-4', 'registration', 'Other University Students', 'दूसरे विश्वविद्यालय से आए विद्यार्थियों के registration नियम अलग हो सकते हैं।', '', 3, 'जानकारी देखें'),
  c('reg-5', 'registration', 'Official Portal', 'आवेदन करने से पहले संबंधित विश्वविद्यालय का आधिकारिक पोर्टल खोलें।', 'https://www.lnmu.ac.in/', 4),

  // Syllabus
  c('syl-1', 'syllabus', 'UG Syllabus', 'विषयवार UG syllabus और course structure।', 'ug-details', 0),
  c('syl-2', 'syllabus', 'PG Syllabus', 'MA, MSc, MCom और अन्य PG विषयों के पाठ्यक्रम।', 'pg-details', 1),
  c('syl-3', 'syllabus', 'BSEB Syllabus', 'मैट्रिक और इंटरमीडिएट पाठ्यक्रम के लिए BSEB वेबसाइट देखें।', 'https://www.biharboardonline.com', 2),
  c('syl-4', 'syllabus', 'CBSE Curriculum', 'कक्षा 9 से 12 तक curriculum और academic resources।', 'https://www.cbse.gov.in', 3),
  c('syl-5', 'syllabus', 'UGC NET Syllabus', 'Paper I और विषयवार syllabus के लिए आधिकारिक NTA portal।', 'https://ugcnet.nta.ac.in', 4),

  // Academic Calendar
  c('cal-1', 'academic-calendar', 'Session Calendar', 'नियमित शैक्षणिक सत्र का कैलेंडर।', '', 0, 'जानकारी देखें'),
  c('cal-2', 'academic-calendar', 'Examination Schedule', 'परीक्षा फॉर्म, परीक्षा अवधि और परिणाम से जुड़ी तिथियाँ।', 'examination', 1),
  c('cal-3', 'academic-calendar', 'Admission Schedule', 'आवेदन, merit list और enrollment की तिथियाँ।', 'admission', 2),
  c('cal-4', 'academic-calendar', 'Holiday / Vacation', 'अवकाश संबंधी सूचना संबंधित संस्थान के आदेश से सत्यापित करें।', 'updates', 3),

  // Scholarship Hub (All Major Schemes)
  c('sch-1', 'scholarship', 'Kanya Utthan Yojana (₹50,000 / ₹25,000)', 'स्नातक (UG) ₹50,000 और इंटर ₹25,000 प्रोत्साहन योजना — पात्रता, दस्तावेज़ व आवेदन।', 'kanya-utthan', 0, 'Bihar • MedhaSoft', 'पूरा गाइड देखें →', 'article-kanya-utthan-guide'),
  c('sch-2', 'scholarship', 'Bihar Post Matric Scholarship (PMS)', 'BC, EBC, SC और ST विद्यार्थियों के लिए ऑनलाइन आवेदन, सत्यापन व भुगतान स्थिति।', 'pms-bihar', 1, 'Bihar • PMS Online', 'पूरा गाइड देखें →', 'article-bihar-pms-guide'),
  c('sch-3', 'scholarship', 'National Scholarship Portal (NSP)', 'केंद्र सरकार की सभी छात्रवृत्ति योजनाएँ, OTR रजिस्ट्रेशन, Fresh/Renewal और status।', 'national-scholarship', 2, 'Central • NSP', 'पूरा गाइड देखें →', 'article-nsp-guide'),
  c('sch-4', 'scholarship', 'Medhavriti & Matric/Inter Protsahan', 'मैट्रिक ₹10,000 / ₹8,000 और इंटर मेधावृत्ति ₹15,000 / ₹10,000 योजनाएँ।', 'medhavriti', 3, 'Class 10 & 12', 'पूरा गाइड देखें →', 'article-medhavriti-guide'),
  c('sch-5', 'scholarship', 'Bihar Student Credit Card (BSCC)', 'उच्च शिक्षा के लिए ₹4 लाख तक का शिक्षा ऋण (1%–4% ब्याज दर)।', 'student-credit-card', 4, 'Up to ₹4 Lakh', 'पूरा गाइड देखें →', 'article-bscc-guide'),
  c('sch-6', 'scholarship', 'अन्य छात्रवृत्ति (CSS, AICTE, INSPIRE)', 'Central Sector Scheme, Pragati, Saksham, INSPIRE, UGC PG व Pre-Matric योजनाएँ।', 'other-scholarships', 5, 'All India', 'सभी योजनाएँ देखें →', 'article-other-scholarships-guide'),
  c('sch-7', 'scholarship', 'Bihar Scholarship Directory', 'राज्य स्तर की सभी छात्रवृत्ति योजनाओं और MedhaSoft पोर्टल की सूची।', 'bihar-scholarship', 6, 'Bihar Govt'),
  c('sch-8', 'scholarship', 'दस्तावेज़ व प्रमाणपत्र सहायता', 'आधार/DBT, आय, जाति, निवास, बोनाफाइड व मार्कशीट मार्गदर्शन।', 'certificates', 7, 'Documents'),

  // Bihar Scholarship
  c('bsch-1', 'bihar-scholarship', 'Mukhyamantri Kanya Utthan Yojana', 'स्नातक ₹50,000 व इंटर ₹25,000 — पात्रता, लिस्ट चेक और आवेदन गाइड।', 'kanya-utthan', 0, '₹25K–₹50K', 'गाइड खोलें →', 'article-kanya-utthan-guide'),
  c('bsch-2', 'bihar-scholarship', 'Post Matric Scholarship (PMS Bihar)', 'BC, EBC, SC, ST के लिए रजिस्ट्रेशन, बोनाफाइड व संस्थान सत्यापन।', 'pms-bihar', 1, 'PMS Online', 'गाइड खोलें →', 'article-bihar-pms-guide'),
  c('bsch-3', 'bihar-scholarship', 'Medhavriti & Balak/Balika Protsahan', 'मैट्रिक/इंटर प्रथम व द्वितीय श्रेणी प्रोत्साहन राशि योजनाएँ।', 'medhavriti', 2, 'Class 10/12', 'गाइड खोलें →', 'article-medhavriti-guide'),
  c('bsch-4', 'bihar-scholarship', 'Bihar Student Credit Card (BSCC)', 'बीए/बीएससी/बीटेक/प्रोफेशनल कोर्स हेतु ₹4 लाख शिक्षा ऋण।', 'student-credit-card', 3, 'MNSSBY', 'गाइड खोलें →', 'article-bscc-guide'),
  c('bsch-5', 'bihar-scholarship', 'MedhaSoft Official Portal', 'राज्य की सभी छात्र प्रोत्साहन योजनाओं का आधिकारिक पोर्टल।', 'https://medhasoft.bihar.gov.in/', 4, 'Official'),
  c('bsch-6', 'bihar-scholarship', 'PMS Online Official Portal', 'बिहार पोस्ट मैट्रिक स्कॉलरशिप आधिकारिक आवेदन पोर्टल।', 'https://pmsonline.bihar.gov.in/', 5, 'Official'),

  // Kanya Utthan Yojana
  c('ku-1', 'kanya-utthan', 'MedhaSoft स्नातक (₹50,000) पोर्टल', 'Graduation उत्तीर्ण छात्राओं के लिए आधिकारिक आवेदन व सूची जाँच पोर्टल।', 'https://medhasoft.bihar.gov.in/', 0, 'Official • UG'),
  c('ku-2', 'kanya-utthan', 'MedhaSoft इंटर (₹25,000) पोर्टल', 'Class 12 अविवाहित उत्तीर्ण छात्राओं के लिए ऑनलाइन आवेदन लिंक।', 'https://medhasoft.bihar.gov.in/', 1, 'Official • Inter'),
  c('ku-3', 'kanya-utthan', 'DBT / NPCI Aadhaar Seeding जाँच', 'भुगतान के लिए बैंक खाते में आधार DBT सक्रिय होना अनिवार्य है।', 'https://myaadhaar.uidai.gov.in/', 2, 'UIDAI / NPCI'),
  c('ku-4', 'kanya-utthan', 'जरूरी दस्तावेज़ चेकलिस्ट', 'निवास प्रमाणपत्र, मार्कशीट, आधार, बैंक पासबुक व मोबाइल नंबर।', 'certificates', 3, 'Documents'),

  // Bihar PMS
  c('pms-1', 'pms-bihar', 'PMS Online Official Portal', 'SC / ST एवं BC / EBC पोस्ट मैट्रिक छात्रवृत्ति का आधिकारिक पोर्टल।', 'https://pmsonline.bihar.gov.in/', 0, 'Official'),
  c('pms-2', 'pms-bihar', 'Bonafide & Fee Receipt सहायता', 'कॉलेज से निर्गत सही बोनाफाइड प्रमाणपत्र और शुल्क रसीद के नियम।', 'certificates', 1, 'Required Doc'),
  c('pms-3', 'pms-bihar', 'Bihar Scholarship अन्य योजनाएँ', 'कन्या उत्थान, मेधावृत्ति व स्टूडेंट क्रेडिट कार्ड भी देखें।', 'bihar-scholarship', 2, 'More Schemes'),
  c('pms-4', 'pms-bihar', 'RTPS (आय/जाति/निवास प्रमाणपत्र)', 'अद्यतन आय, जाति और निवास प्रमाणपत्र हेतु ServicePlus Bihar।', 'https://serviceonline.bihar.gov.in/', 3, 'RTPS Bihar'),

  // Medhavriti & Matric/Inter Protsahan
  c('med-1', 'medhavriti', 'MedhaSoft मैट्रिक/इंटर पोर्टल', 'प्रथम व द्वितीय श्रेणी प्रोत्साहन और मेधावृत्ति आवेदन।', 'https://medhasoft.bihar.gov.in/', 0, 'Official'),
  c('med-2', 'medhavriti', 'BSEB Result & Marksheet Portal', 'मैट्रिक/इंटर अंक और रजिस्ट्रेशन विवरण की पुष्टि के लिए।', 'boards', 1, 'BSEB'),
  c('med-3', 'medhavriti', 'कन्या उत्थान योजना (स्नातक ₹50K)', 'ग्रेजुएशन के बाद मिलने वाली ₹50,000 प्रोत्साहन राशि गाइड।', 'kanya-utthan', 2, 'Next Step'),
  c('med-4', 'medhavriti', 'अन्य सभी छात्रवृत्तियाँ', 'NSP, PMS और राष्ट्रीय छात्रवृत्ति योजनाओं की सूची।', 'scholarship', 3, 'All Schemes'),

  // Bihar Student Credit Card (BSCC)
  c('bscc-1', 'student-credit-card', 'MNSSBY Official Portal', 'सात निश्चय — बिहार स्टूडेंट क्रेडिट कार्ड ऑनलाइन आवेदन पोर्टल।', 'https://www.7nishchay-yuvaupmission.bihar.gov.in/', 0, 'Official'),
  c('bscc-2', 'student-credit-card', 'आवश्यक प्रमाणपत्र व दस्तावेज़', 'आधार, पैन, 10/12 अंकपत्र, Bonafide, Fee Structure व आवास प्रमाणपत्र।', 'certificates', 1, 'Checklist'),
  c('bscc-3', 'student-credit-card', 'Admission मार्गदर्शन (UG/PG)', 'मान्यता प्राप्त कॉलेज/विश्वविद्यालय में नामांकन से संबंधित जानकारी।', 'admission', 2, 'Admission'),
  c('bscc-4', 'student-credit-card', 'Scholarship Hub', 'ऋण के अतिरिक्त अनुदान वाली छात्रवृत्ति योजनाएँ देखें।', 'scholarship', 3, 'Scholarships'),

  // National Scholarship Portal (NSP)
  c('nsch-1', 'national-scholarship', 'NSP Official Portal', 'राष्ट्रीय छात्रवृत्ति पोर्टल पर OTR, Fresh/Renewal आवेदन और status।', 'https://scholarships.gov.in/', 0, 'Official'),
  c('nsch-2', 'national-scholarship', 'NSP OTR व e-KYC गाइड', 'One Time Registration नंबर प्राप्त करने की आसान चरण-दर-चरण प्रक्रिया।', '', 1, 'OTR Required', 'पूरा लेख पढ़ें →', 'article-nsp-guide'),
  c('nsch-3', 'national-scholarship', 'आवश्यक दस्तावेज़', 'आधार, बैंक खाता (DBT), आय/जाति/निवास, बोनाफाइड व मार्कशीट।', 'certificates', 2, 'Documents'),
  c('nsch-4', 'national-scholarship', 'अन्य केंद्रीय योजनाएँ (CSS/AICTE)', 'INSPIRE, Pragati, Saksham, UGC PG व अल्पसंख्यक छात्रवृत्ति।', 'other-scholarships', 3, 'Central Schemes'),

  // Other Scholarships
  c('osch-1', 'other-scholarships', 'Central Sector Scheme (CSS)', 'इंटर में उच्च अंक प्राप्त करने वाले UG/PG छात्रों के लिए ₹12K–₹20K प्रतिवर्ष।', 'https://scholarships.gov.in/', 0, 'NSP Portal'),
  c('osch-2', 'other-scholarships', 'INSPIRE Scholarship (SHE)', 'विज्ञान (BSc/BS/Integrated MSc) के मेधावी छात्रों के लिए ₹80,000 प्रतिवर्ष।', 'https://online-inspire.gov.in/', 1, 'DST India'),
  c('osch-3', 'other-scholarships', 'AICTE Pragati & Saksham', 'तकनीकी/डिप्लोमा पाठ्यक्रमों में छात्राओं व दिव्यांग विद्यार्थियों के लिए सहायता।', 'https://www.aicte-india.org/', 2, 'AICTE'),
  c('osch-4', 'other-scholarships', 'UGC PG & Research Fellowships', 'PG एवं PhD/JRF शोधार्थियों के लिए राष्ट्रीय छात्रवृत्ति और फेलोशिप।', 'https://www.ugc.gov.in/', 3, 'UGC India'),
  c('osch-5', 'other-scholarships', 'NMMS एवं Pre-Matric Scholarship', 'कक्षा 8वीं–10वीं के आर्थिक रूप से कमजोर मेधावी विद्यार्थियों हेतु योजना।', 'https://scholarships.gov.in/', 4, 'School Level'),
  c('osch-6', 'other-scholarships', 'Minority Scholarship (NSP)', 'मुस्लिम, ईसाई, सिख, बौद्ध, जैन व पारसी छात्रों के लिए केंद्रीय योजनाएँ।', 'https://scholarships.gov.in/', 5, 'MoMA / NSP'),

  // Certificates
  c('crt-1', 'certificates', 'Provisional Certificate', 'अस्थायी प्रमाणपत्र हेतु संबंधित विश्वविद्यालय का नियम देखें।', '', 0, 'जानकारी देखें'),
  c('crt-2', 'certificates', 'Degree Certificate', 'डिग्री प्रमाणपत्र और convocation संबंधी सूचना।', '', 1, 'जानकारी देखें'),
  c('crt-3', 'certificates', 'Marksheet', 'अंकपत्र डाउनलोड, duplicate और correction प्रक्रिया।', 'results', 2),
  c('crt-4', 'certificates', 'Character Certificate', 'कॉलेज/संस्थान के माध्यम से जारी होने वाली प्रक्रिया।', '', 3, 'जानकारी देखें'),
  c('crt-5', 'certificates', 'Migration Certificate', 'दूसरे संस्थान में प्रवेश हेतु migration की जानकारी।', 'migration', 4),

  // Migration
  c('mig-1', 'migration', 'Who Needs Migration?', 'दूसरे विश्वविद्यालय या संस्थान में आगे की पढ़ाई हेतु इसकी आवश्यकता हो सकती है।', '', 0, 'जानकारी देखें'),
  c('mig-2', 'migration', 'Required Documents', 'अंकपत्र, registration details, पहचान पत्र और आवेदन—सटीक सूची विश्वविद्यालय से जाँचें।', '', 1, 'जानकारी देखें'),
  c('mig-3', 'migration', 'Application Process', 'आवेदन, शुल्क और delivery प्रक्रिया विश्वविद्यालय के वर्तमान नियमों पर निर्भर है।', '', 2, 'जानकारी देखें'),
  c('mig-4', 'migration', 'University Website', 'नवीनतम नियम और आवेदन लिंक आधिकारिक वेबसाइट से देखें।', 'https://www.lnmu.ac.in/', 3),

  // Guides
  c('gde-1', 'guides', 'Exam Form कैसे भरें?', 'आवेदन से पहले विवरण, विषय और शुल्क जाँचें।', 'examination', 0, 'चरण-दर-चरण'),
  c('gde-2', 'guides', 'Admit Card कैसे डाउनलोड करें?', 'आधिकारिक पोर्टल पर login करके PDF सुरक्षित रखें।', 'admit-cards', 1, 'चरण-दर-चरण'),
  c('gde-3', 'guides', 'Merit List और Allotment', 'मेरिट सूची, allotment और नामांकन की प्रक्रिया समझें।', 'admission', 2, 'चरण-दर-चरण'),
  c('gde-4', 'guides', 'Result / Marksheet', 'परिणाम देखने और त्रुटि सुधार की सामान्य प्रक्रिया।', 'results', 3, 'चरण-दर-चरण'),

  // Notice Archive Categories
  c('na-1', 'notice-archive', 'University Notices', 'विश्वविद्यालयों की अधिसूचना और आदेश।', 'updates', 0),
  c('na-2', 'notice-archive', 'Admission Notices', 'प्रवेश, merit list और allotment notices।', 'admission', 1),
  c('na-3', 'notice-archive', 'Examination Notices', 'परीक्षा फॉर्म, programme और admit card notices।', 'examination', 2),
  c('na-4', 'notice-archive', 'Result Notices', 'परिणाम, correction और marksheet notices।', 'results', 3),
  c('na-5', 'notice-archive', 'Scholarship Notices', 'छात्रवृत्ति आवेदन और verification notices।', 'scholarship', 4),

  // Student Dashboard shortcuts
  c('sd-1', 'student-dashboard', 'My Admission', 'Admission application और allotment status देखने का shortcut।', 'admission', 0),
  c('sd-2', 'student-dashboard', 'My Examination', 'Exam form और admit card संबंधी लिंक।', 'examination', 1),
  c('sd-3', 'student-dashboard', 'My Results', 'परिणाम और marksheet संबंधी सेवाएँ।', 'results', 2),
  c('sd-4', 'student-dashboard', 'My Documents', 'Certificates और migration संबंधी सेवाएँ।', 'certificates', 3),
  c('sd-5', 'student-dashboard', 'My Scholarship', 'छात्रवृत्ति आवेदन और status।', 'scholarship', 4),

  // FAQ
  c('faq-1', 'faq', 'Admission में नाम नहीं आया तो?', 'Merit list, category, preference और official grievance instructions जाँचें।', 'admission', 0),
  c('faq-2', 'faq', 'Admit Card में गलती है?', 'तुरंत कॉलेज/परीक्षा विभाग से संपर्क करें और correction deadline पूछें।', 'admit-cards', 1),
  c('faq-3', 'faq', 'Result में ABSENT दिख रहा है?', 'Attendance proof और आवेदन के साथ संबंधित परीक्षा शाखा से संपर्क करें।', 'results', 2),
  c('faq-4', 'faq', 'Scholarship pending है?', 'Application status, institute verification और bank details जाँचें।', 'bihar-scholarship', 3),
  c('faq-5', 'faq', 'Official notice कहाँ देखें?', 'विश्वविद्यालय, बोर्ड या विभाग की आधिकारिक वेबसाइट पर जारी notice देखें।', 'updates', 4),

  // About
  c('abt-1', 'about', 'हमारा उद्देश्य', 'मिथिला और बिहार के विद्यार्थियों तक शैक्षणिक जानकारी को व्यवस्थित रूप से पहुँचाना।', '', 0, 'मिशन'),
  c('abt-2', 'about', 'सूचना की प्रकृति', 'यह स्वतंत्र student information portal है, आधिकारिक सरकारी पोर्टल नहीं।', '', 1, 'स्वतंत्र पोर्टल'),
  c('abt-3', 'about', 'सत्यापन', 'महत्वपूर्ण तिथि, शुल्क और निर्देश संबंधित आधिकारिक अधिसूचना से जाँचें।', '', 2, 'सत्यापन'),

  // Privacy
  c('prv-1', 'privacy', 'डेटा संग्रहण', 'Student login, bookmarks और feedback केवल Firebase सुरक्षित सेवाओं के माध्यम से सुरक्षित रहते हैं।', '', 0),
  c('prv-2', 'privacy', 'प्रमाणीकरण सुरक्षा', 'खाता सत्यापन के लिए Google Sign-In का उपयोग किया जाता है; अन्य उपयोगकर्ताओं को निजी डेटा नहीं दिखता।', '', 1),
  c('prv-3', 'privacy', 'संपर्क', 'गोपनीयता संबंधी प्रश्न के लिए Contact पेज देखें।', 'contact', 2),

  // Disclaimer
  c('dis-1', 'disclaimer', 'स्वतंत्र पोर्टल', 'Mithilanetwork किसी विश्वविद्यालय, बोर्ड या सरकारी विभाग की आधिकारिक वेबसाइट नहीं है।', '', 0),
  c('dis-2', 'disclaimer', 'सूचना सत्यापन', 'प्रकाशित जानकारी पर कार्रवाई से पहले संबंधित आधिकारिक वेबसाइट / नोटिस देखें।', '', 1),
  c('dis-3', 'disclaimer', 'लिंक', 'बाहरी वेबसाइटों की सामग्री और उपलब्धता पर हमारा नियंत्रण नहीं है।', '', 2),

  // Terms
  c('trm-1', 'terms', 'Website Use', 'वेबसाइट का उपयोग वैध और जिम्मेदार उद्देश्य से करें।', '', 0, 'जानकारी देखें'),
  c('trm-2', 'terms', 'Information Accuracy', 'महत्वपूर्ण निर्णय से पहले आधिकारिक स्रोत से जानकारी की पुष्टि करें।', '', 1, 'जानकारी देखें'),
  c('trm-3', 'terms', 'External Links', 'बाहरी वेबसाइटों की सामग्री और उपलब्धता के लिए संबंधित साइट जिम्मेदार है।', '', 2, 'जानकारी देखें'),
  c('trm-4', 'terms', 'Changes', 'वेबसाइट की सामग्री और सुविधाएँ समय-समय पर बदली जा सकती हैं।', '', 3, 'जानकारी देखें'),

  // Accessibility
  c('acc-1', 'accessibility', 'Responsive Layout', 'पेज छोटे और बड़े स्क्रीन पर उपलब्ध theme के अनुसार ढलते हैं।', '', 0, 'जानकारी देखें'),
  c('acc-2', 'accessibility', 'Readable Content', 'स्पष्ट शीर्षक, सरल भाषा और पर्याप्त contrast का उपयोग किया गया है।', '', 1, 'जानकारी देखें'),
  c('acc-3', 'accessibility', 'Feedback', 'Accessibility से जुड़ी समस्या बताने के लिए feedback भेजें।', 'feedback', 2),
];

export const DEFAULT_PAGE_ARTICLES: PageArticle[] = [
  {
    id: 'article-ug-admission-process',
    pageSlug: 'ug-details',
    title: 'UG Admission Process 2026 — आवेदन से नामांकन तक पूरी जानकारी',
    subtitle:
      'बिहार के विश्वविद्यालयों (विशेष रूप से LNMU) के चार वर्षीय स्नातक (BA / BSc / BCom CBCS) पाठ्यक्रम में नामांकन की चरण-दर-चरण प्रक्रिया।',
    category: 'Admission Process',
    coverNote:
      'Admin टिप: इस आर्टिकल को सीधे "Edit Article" बटन से कभी भी अपडेट करें — नई तिथियाँ, लिंक या दस्तावेज़ जोड़ें।',
    body: `## 1. ऑनलाइन आवेदन की प्रक्रिया
1. सबसे पहले संबंधित विश्वविद्यालय के **आधिकारिक प्रवेश पोर्टल** पर जाएँ।
2. नए छात्र **Online Registration** पर क्लिक करके अपना नाम, मोबाइल नंबर, ईमेल और जन्मतिथि भरें।
3. **12वीं (Intermediate)** के अंक, बोर्ड विवरण और अपना **Major / Minor विषय** ध्यानपूर्वक चुनें।
4. अपनी पसंद के अनुसार **College Preference** क्रम से भरें।
5. पासपोर्ट साइज़ फोटो और हस्ताक्षर अपलोड करके आवेदन शुल्क ऑनलाइन जमा करें और रसीद डाउनलोड कर लें।

## 2. आवश्यक दस्तावेज़ (Required Documents)
- 10वीं (Matric) एवं 12वीं (Intermediate) की मार्कशीट और प्रवेश पत्र
- **CLC / SLC (School Leaving Certificate)** की मूल प्रति
- जाति, आय एवं निवास प्रमाणपत्र (जहाँ लागू हो)
- आधार कार्ड और हाल की पासपोर्ट साइज़ फोटो
- ऑनलाइन आवेदन फॉर्म एवं **Selection Letter / Allotment Letter** की प्रति

## 3. महत्वपूर्ण चरण एवं समय-सारणी
| चरण | विवरण |
| --- | --- |
| ऑनलाइन आवेदन | आधिकारिक अधिसूचना के अनुसार पोर्टल पर सक्रिय |
| प्रोविजनल मेरिट लिस्ट | त्रुटि सुधार हेतु प्रकाशित की जाती है |
| प्रथम / द्वितीय मेरिट लिस्ट | चयनित कॉलेज में दस्तावेज़ सत्यापन व नामांकन |
| स्पॉट एडमिशन | रिक्त सीटों के लिए अंतिम अवसर |

> **महत्वपूर्ण निर्देश:** आवेदन शुल्क, अंतिम तिथि या पात्रता मानदंड से पहले विश्वविद्यालय की आधिकारिक अधिसूचना अवश्य सत्यापित करें।`,
    officialUrl: 'https://www.lnmu.ac.in/',
    officialLabel: 'LNMU आधिकारिक पोर्टल खोलें',
    authorName: 'Mithilanetwork Editorial',
    publishedDate: '2026',
    displayMode: 'inline',
    order: 0,
    visible: true,
  },
  {
    id: 'article-admission-documents',
    pageSlug: 'admission',
    title: 'UG / PG Admission में लगने वाले मुख्य दस्तावेज़ों की सूची',
    subtitle: 'नामांकन एवं काउंसलिंग के समय कौन-से कागजात तैयार रखें।',
    category: 'Documents',
    coverNote: 'नामांकन के समय सभी मूल दस्तावेज़ों की 2-2 छायाप्रति (Photocopy) साथ रखें।',
    body: `### मुख्य चेकलिस्ट
- **ऑनलाइन आवेदन फॉर्म** और शुल्क रसीद
- **Selection / Allotment Letter**
- मैट्रिक और इंटरमीडिएट अंकपत्र (PG के लिए स्नातक मार्कशीट)
- **CLC / Migration Certificate** (दूसरे विश्वविद्यालय से आने पर अनिवार्य)
- आधार कार्ड, पासपोर्ट फोटो और सक्रिय मोबाइल नंबर

> Admin इस आर्टिकल को एडिट कर के किसी भी नए दस्तावेज़ या विश्वविद्यालय विशेष के निर्देश जोड़ सकते हैं।`,
    officialUrl: 'https://www.lnmu.ac.in/',
    officialLabel: 'आधिकारिक सूचना देखें',
    authorName: 'Mithilanetwork Editorial',
    publishedDate: '2026',
    displayMode: 'card',
    order: 0,
    visible: true,
  },
  {
    id: 'article-kanya-utthan-guide',
    pageSlug: 'kanya-utthan',
    title: 'Mukhyamantri Kanya Utthan Yojana — स्नातक ₹50,000 एवं इंटर ₹25,000 पूरी गाइड',
    subtitle: 'पात्रता, लाभ राशि, जरूरी दस्तावेज़, MedhaSoft आवेदन प्रक्रिया और बैंक DBT/NPCI जाँच।',
    category: 'Bihar Scholarship',
    coverNote: 'आवेदन से पहले सुनिश्चित करें कि आपका बैंक खाता आधार से सीडेड (NPCI/DBT Active) है और नाम मार्कशीट के अनुसार सही है।',
    body: `## 1. योजना का सारांश एवं प्रोत्साहन राशि
| स्तर (Level) | पात्रता | प्रोत्साहन राशि | पोर्टल |
| --- | --- | --- | --- |
| **इंटरमीडिएट (Class 12)** | बिहार से उत्तीर्ण अविवाहित छात्राएँ | **₹25,000** | MedhaSoft |
| **स्नातक (Graduation / UG)** | बिहार के मान्यता प्राप्त विश्वविद्यालय से उत्तीर्ण छात्राएँ (सभी श्रेणी) | **₹50,000** | MedhaSoft |

## 2. आवश्यक दस्तावेज़ (Required Documents)
- इंटरमीडिएट / स्नातक की **अंकपत्र (Marksheet)** एवं रजिस्ट्रेशन संख्या
- **आधार कार्ड** (नाम व जन्मतिथि मार्कशीट से मेल खानी चाहिए)
- **बिहार का निवास प्रमाणपत्र (Domicile)**
- छात्रा के नाम का **बैंक खाता पासबुक** (Aadhaar Seeded / DBT Enabled)
- सक्रिय मोबाइल नंबर और ईमेल आईडी
- इंटर योजना हेतु अविवाहित होने का स्व-घोषणा पत्र

## 3. ऑनलाइन आवेदन प्रक्रिया (Step-by-Step)
1. सबसे पहले आधिकारिक पोर्टल **MedhaSoft Bihar** पर जाएँ।
2. **List of Eligible Students** में अपना विश्वविद्यालय/कॉलेज चुनकर रजिस्ट्रेशन नंबर से नाम जाँचें।
3. नाम सूची में मिलने पर **Student Registration** पूरा करें।
4. विभाग द्वारा सत्यापन के बाद मोबाइल/ईमेल पर प्राप्त **User ID व Password** से लॉगिन करें।
5. सभी विवरण जाँचकर **Finalize** करें और रसीद सुरक्षित रखें।

> **आम त्रुटियों से बचें:** पिता के नाम या जन्मतिथि में अंतर होने पर आवेदन Hold/Reject हो सकता है। समय-समय पर पोर्टल पर **Application Status** जाँचते रहें। अंतिम तिथि व आधिकारिक निर्देश हेतु केवल आधिकारिक पोर्टल देखें।`,
    officialUrl: 'https://medhasoft.bihar.gov.in/',
    officialLabel: 'MedhaSoft आधिकारिक पोर्टल खोलें',
    authorName: 'Mithilanetwork Editorial',
    publishedDate: '2026',
    displayMode: 'inline',
    order: 0,
    visible: true,
  },
  {
    id: 'article-bihar-pms-guide',
    pageSlug: 'pms-bihar',
    title: 'Bihar Post Matric Scholarship (PMS) — BC, EBC, SC & ST पूरी जानकारी',
    subtitle: 'पंजीकरण, आय सीमा, बोनाफाइड प्रमाणपत्र, शुल्क रसीद और संस्थान सत्यापन चरण।',
    category: 'Bihar Scholarship',
    coverNote: 'BC/EBC तथा SC/ST के लिए अलग-अलग पोर्टल लिंक एवं वार्षिक पारिवारिक आय सीमा आधिकारिक अधिसूचना से अवश्य सत्यापित करें।',
    body: `## 1. कौन आवेदन कर सकता है? (Eligibility)
- आवेदक **बिहार का स्थायी निवासी** हो।
- छात्र **BC, EBC, SC या ST** श्रेणी से संबंधित हो।
- कक्षा 10वीं (Matric) के बाद मान्यता प्राप्त संस्थान में **11वीं, 12वीं, ITI, Diploma, UG, PG, B.Ed आदि** पाठ्यक्रम में अध्ययनरत हो।
- पारिवारिक वार्षिक आय विभाग द्वारा निर्धारित सीमा (सामान्यतः SC/ST ₹2.5 लाख एवं BC/EBC ₹3 लाख — वर्तमान सत्र की अधिसूचना से पुष्टि करें) के भीतर हो।

## 2. आवश्यक दस्तावेज़ (Checklist)
- **आधार कार्ड**, पासपोर्ट साइज़ फोटो और सक्रिय मोबाइल नंबर
- अद्यतन **जाति, आय एवं निवास प्रमाणपत्र** (RTPS बिहार से निर्गत)
- पिछली उत्तीर्ण परीक्षा का अंकपत्र (Marksheet)
- कॉलेज द्वारा जारी **Bonafide Certificate**
- कॉलेज से मिली **Fee Receipt (Compulsory Fee विवरण सहित)**
- आधार लिंक्ड **बैंक खाता (DBT Active)**

## 3. आवेदन एवं सत्यापन के चरण
1. **PMS Online Bihar** पोर्टल पर अपनी श्रेणी (**BC/EBC** या **SC/ST**) चुनकर रजिस्ट्रेशन करें।
2. दस्तावेज़ अपलोड करें और **Institute/Course Details** सही-सही भरें।
3. आवेदन Finalize करने के बाद उसकी प्रिंट प्रति **कॉलेज में जमा** करें।
4. **Institute → District → Home/Physical → Payment** सत्यापन चरण पूरे होने पर राशि DBT से खाते में भेजी जाती है।

> **सत्यापन टिप:** यदि आपका फॉर्म Pending या Defective दिखाए, तो तुरंत पोर्टल पर कारण पढ़ें और सुधार कर पुनः कॉलेज को सूचित करें।`,
    officialUrl: 'https://pmsonline.bihar.gov.in/',
    officialLabel: 'PMS Online पोर्टल खोलें',
    authorName: 'Mithilanetwork Editorial',
    publishedDate: '2026',
    displayMode: 'inline',
    order: 0,
    visible: true,
  },
  {
    id: 'article-nsp-guide',
    pageSlug: 'national-scholarship',
    title: 'National Scholarship Portal (NSP) — OTR, Fresh/Renewal आवेदन और Status गाइड',
    subtitle: 'केंद्र सरकार की प्रमुख छात्रवृत्ति योजनाओं (CSS, NMMS, Minority, AICTE, Pre/Post-Matric) के लिए एक ही पोर्टल।',
    category: 'National Scholarship',
    coverNote: 'NSP पर आवेदन करने के लिए One Time Registration (OTR) और आधार Face e-KYC अनिवार्य है।',
    body: `## 1. NSP पर उपलब्ध मुख्य योजनाएँ
| योजना | किन छात्रों के लिए | स्तर |
| --- | --- | --- |
| **Central Sector Scheme (CSS)** | 12वीं में उच्च प्रतिशत लाने वाले छात्र | UG / PG |
| **NMMS Scholarship** | सरकारी स्कूल के मेधावी छात्र (कक्षा 8 उत्तीर्ण) | कक्षा 9–12 |
| **Pre & Post Matric Schemes** | SC/ST/OBC/Minority/EBC छात्र | स्कूल व कॉलेज |
| **AICTE Pragati / Saksham** | तकनीकी/डिप्लोमा छात्राएँ एवं दिव्यांग छात्र | Diploma / B.Tech |
| **UGC / Ishan Uday आदि** | विश्वविद्यालय एवं शोधार्थी | UG / PG / PhD |

## 2. OTR और आवेदन कैसे करें?
1. **scholarships.gov.in** पर जाएँ और **Students → OTR Registration** चुनें।
2. मोबाइल नंबर OTP और **Aadhaar e-KYC** (अभिभावक/स्वयं) पूरा करके अपना **14 अंकों का OTR नंबर** प्राप्त करें।
3. OTR और पासवर्ड से लॉगिन करके **Fresh** (नए छात्र) या **Renewal** (पिछले वर्ष के लाभार्थी) चुनें।
4. शैक्षणिक विवरण, आय/जाति प्रमाणपत्र और **Bonafide Certificate** अपलोड करें।
5. आवेदन **Final Submit** करने के बाद प्रिंट कॉपी अपने संस्थान के **Institute Nodal Officer (INO)** को सत्यापन हेतु जमा करें।

## 3. सत्यापन स्तर (Verification Flow)
- **Level 1:** Institute Nodal Officer (INO)
- **Level 2:** District Nodal Officer (DNO) / State Nodal Officer (SNO)
- **Level 3:** Merit List Selection & **PFMS / DBT Payment**

> **महत्वपूर्ण:** किसी भी योजना की अंतिम तिथि, आय सीमा या नवीनीकरण नियम हमेशा NSP पोर्टल की आधिकारिक गाइडलाइन से ही जाँचें।`,
    officialUrl: 'https://scholarships.gov.in/',
    officialLabel: 'NSP आधिकारिक पोर्टल खोलें',
    authorName: 'Mithilanetwork Editorial',
    publishedDate: '2026',
    displayMode: 'inline',
    order: 0,
    visible: true,
  },
  {
    id: 'article-medhavriti-guide',
    pageSlug: 'medhavriti',
    title: 'Bihar Matric / Inter प्रोत्साहन एवं मुख्यमंत्री मेधावृत्ति योजना',
    subtitle: 'BSEB कक्षा 10वीं एवं 12वीं उत्तीर्ण छात्र-छात्राओं के लिए मिलने वाली प्रोत्साहन राशि की तालिका।',
    category: 'Bihar Scholarship',
    coverNote: 'योजना-विशिष्ट राशि व श्रेणी पात्रता प्रतिवर्ष विभागीय आदेश के अनुसार अपडेट हो सकती है — MedhaSoft पर अंतिम पुष्टि करें।',
    body: `## 1. प्रमुख प्रोत्साहन राशियाँ (अनुमानित विभागीय विवरण)
| योजना का नाम | श्रेणी एवं डिवीजन | सहायता राशि |
| --- | --- | --- |
| **मुख्यमंत्री बालक/बालिका प्रोत्साहन (मैट्रिक)** | 1st Division (सभी पात्र श्रेणी) | **₹10,000** |
| **मैट्रिक प्रोत्साहन (SC/ST)** | 2nd Division | **₹8,000** |
| **मुख्यमंत्री कन्या उत्थान (इंटर)** | अविवाहित छात्राएँ (सभी डिवीजन) | **₹25,000** |
| **मुख्यमंत्री मेधावृत्ति योजना (इंटर SC/ST छात्राएँ)** | 1st Division | **₹15,000** |
| **मुख्यमंत्री मेधावृत्ति योजना (इंटर SC/ST छात्राएँ)** | 2nd Division | **₹10,000** |

## 2. जरूरी दस्तावेज़
- BSEB मैट्रिक / इंटर **मार्कशीट और रजिस्ट्रेशन नंबर**
- आधार कार्ड (बैंक से **DBT/NPCI Seeded**)
- जाति और आय प्रमाणपत्र (जहाँ लागू हो)
- मोबाइल नंबर और ईमेल आईडी

## 3. आवेदन प्रक्रिया
1. **MedhaSoft Bihar** पोर्टल पर अपने सत्र के लिंक पर क्लिक करें।
2. **Apply Online / Check Your Name in List** के माध्यम से पंजीकरण करें।
3. विवरण सत्यापित होने के बाद प्राप्त लॉगिन आईडी से Finalize करें और भुगतान की स्थिति ट्रैक करें।`,
    officialUrl: 'https://medhasoft.bihar.gov.in/',
    officialLabel: 'MedhaSoft पर आवेदन करें',
    authorName: 'Mithilanetwork Editorial',
    publishedDate: '2026',
    displayMode: 'inline',
    order: 0,
    visible: true,
  },
  {
    id: 'article-bscc-guide',
    pageSlug: 'student-credit-card',
    title: 'Bihar Student Credit Card (BSCC) Yojana — ₹4 लाख तक शिक्षा ऋण गाइड',
    subtitle: 'इंटर उत्तीर्ण विद्यार्थियों के लिए उच्च शिक्षा ऋण, ब्याज दर, पात्र पाठ्यक्रम और DRCC सत्यापन।',
    category: 'Student Loan',
    coverNote: 'आवेदन से पहले अपने कॉलेज और पाठ्यक्रम की मान्यता MNSSBY पोर्टल की Approved List में अवश्य जाँचें।',
    body: `## 1. योजना की मुख्य विशेषताएँ
- **अधिकतम ऋण राशि:** **₹4,00,000** (ट्यूशन फीस, हॉस्टल/रहने का खर्च और पुस्तकें शामिल हो सकती हैं)।
- **ब्याज दर (सरकारी नियम अनुसार):**
  - सामान्य वर्ग के पुरुष छात्र: **4% साधारण ब्याज**
  - छात्राएँ (सभी वर्ग), दिव्यांग एवं ट्रांसजेंडर विद्यार्थी: **1% साधारण ब्याज**
- **चुकौती (Repayment):** पढ़ाई पूरी होने के बाद निर्धारित Moratorium अवधि के पश्चात किस्तों में।

## 2. आवश्यक दस्तावेज़
- 10वीं एवं 12वीं की अंकपत्र व प्रमाणपत्र
- आवेदक और सह-आवेदक (माता-पिता/अभिभावक) का **आधार कार्ड एवं पैन कार्ड**
- बिहार का **निवास प्रमाणपत्र** और पासपोर्ट फोटो
- मान्यता प्राप्त संस्थान का **Admission / Bonafide Letter एवं Fee Structure**
- आवेदक की बैंक पासबुक की प्रति

## 3. आवेदन प्रक्रिया
1. **MNSSBY (7 Nishchay)** आधिकारिक पोर्टल पर रजिस्ट्रेशन करें।
2. **Bihar Student Credit Card** विकल्प चुनकर कॉलेज व कोर्स विवरण भरें।
3. ऑनलाइन आवेदन के बाद निर्धारित तिथि पर अपने जिले के **DRCC (District Registration & Counselling Centre)** में मूल दस्तावेज़ सत्यापन के लिए जाएँ।`,
    officialUrl: 'https://www.7nishchay-yuvaupmission.bihar.gov.in/',
    officialLabel: 'MNSSBY पोर्टल खोलें',
    authorName: 'Mithilanetwork Editorial',
    publishedDate: '2026',
    displayMode: 'inline',
    order: 0,
    visible: true,
  },
  {
    id: 'article-other-scholarships-guide',
    pageSlug: 'other-scholarships',
    title: 'अन्य प्रमुख छात्रवृत्ति योजनाएँ — CSS, INSPIRE, AICTE, UGC एवं Pre-Matric',
    subtitle: 'स्कूल, कॉलेज, विज्ञान, तकनीकी और शोध स्तर के विद्यार्थियों के लिए अतिरिक्त राष्ट्रीय व राज्य छात्रवृत्तियाँ।',
    category: 'All Scholarships',
    coverNote: 'छात्रवृत्ति का चयन करते समय अपनी श्रेणी, पारिवारिक आय, अंक प्रतिशत और पाठ्यक्रम स्तर की जाँच अवश्य करें।',
    body: `## 1. प्रमुख राष्ट्रीय एवं विशेष छात्रवृत्ति तालिका
| योजना | पात्र वर्ग / पाठ्यक्रम | अनुमानित लाभ | पोर्टल |
| --- | --- | --- | --- |
| **Central Sector Scheme (CSS)** | 12वीं बोर्ड टॉप पर्सेंटाइल के नियमित UG/PG छात्र | ₹12,000–₹20,000/वर्ष | NSP |
| **INSPIRE (SHE)** | BSc / BS / Integrated MSc (Basic/Natural Science) मेधावी छात्र | ₹80,000/वर्ष तक | online-inspire.gov.in |
| **AICTE Pragati** | तकनीकी डिग्री/डिप्लोमा में नामांकित छात्राएँ | ₹50,000/वर्ष | NSP / AICTE |
| **AICTE Saksham** | दिव्यांग तकनीकी विद्यार्थी | ₹50,000/वर्ष | NSP / AICTE |
| **NMMS Scholarship** | कक्षा 9–12 (परीक्षा उत्तीर्ण करने पर) | ₹12,000/वर्ष | NSP |
| **UGC PG / Single Girl Child** | PG व उच्च अध्ययन करने वाली छात्राएँ | योजना अनुसार | UGC / NSP |
| **Minority Pre/Post Matric** | अल्पसंख्यक समुदाय के स्कूल व कॉलेज विद्यार्थी | योजना अनुसार | NSP |

## 2. महत्वपूर्ण नियम
- सामान्यतः एक विद्यार्थी एक शैक्षणिक वर्ष में **एक ही सरकारी छात्रवृत्ति** का लाभ ले सकता है (योजना नियमों के अनुसार)।
- **आधार सीडिंग (NPCI/DBT)** और सक्रिय बैंक खाता सभी योजनाओं में आवश्यक है।
- Admin इस लेख को एडिट करके नई छात्रवृत्तियाँ, तिथियाँ या विशेष लिंक कभी भी जोड़ सकते हैं।`,
    officialUrl: 'https://scholarships.gov.in/',
    officialLabel: 'NSP पोर्टल खोलें',
    authorName: 'Mithilanetwork Editorial',
    publishedDate: '2026',
    displayMode: 'inline',
    order: 0,
    visible: true,
  },
];

