export interface Translations { [key: string]: string; }
export interface TranslationMap { en: Translations; sw: Translations; }

export const TRANSLATIONS: TranslationMap = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About Us',
    'nav.departments': 'Departments',
    'nav.services': 'Services',
    'nav.doctors': 'Our Doctors',
    'nav.contact': 'Contact Us',

    // 404
    'notFound.title': 'Page Not Found',
    'notFound.message': "Sorry, we couldn't find the page you're looking for. It may have been moved or no longer exists.",
    'notFound.cta': 'Back to Home',

    // Hero (home page slideshow, one slide per department)
    'hero.slide1.badge': 'Outpatient & Inpatient',
    'hero.slide1.title': 'Compassionate Care, Close to Home',
    'hero.slide1.subtitle': 'Outpatient consultation and inpatient ward care from a committed team, serving Mwambani and the wider Songwe District since 1969.',
    'hero.slide2.badge': 'Radiology',
    'hero.slide2.title': 'Clear Answers Through Modern Imaging',
    'hero.slide2.subtitle': 'X-ray and ultrasound diagnostic imaging to help our clinicians see clearly and treat accurately.',
    'hero.slide3.badge': 'Laboratory',
    'hero.slide3.title': 'Accurate Diagnosis, Every Time',
    'hero.slide3.subtitle': 'Chemistry, microbiology, histopathology, and parasitology testing that supports every diagnosis we make.',
    'hero.slide4.badge': 'Reproductive & Child Health',
    'hero.slide4.title': 'Caring for Mothers and Children',
    'hero.slide4.subtitle': 'Reproductive and child health services dedicated to the wellbeing of mothers, infants, and families.',
    'hero.cta': 'Contact Us',
    'hero.learnMore': 'Our Departments',

    // About (home teaser)
    'about.tag': 'Since 1969',
    'about.title': 'A Legacy of Faith-Driven Healthcare',
    'about.body1': 'Mwambani Hospital was founded in 1969 by the Franciscan Sisters of Denekamp, Netherlands, and has served the people of Mwambani village, Mkwajuni Ward, in the Songwe District ever since. In 1972 it was recognised as a District Designated Hospital.',
    'about.body2': 'Today the hospital operates under the Roman Catholic Diocese of Mbeya, guided by the same belief that brought it into being: that every individual has the right to considerate, dignified healthcare.',
    'about.mission.title': 'Our Mission',
    'about.mission.text': 'To offer quality healthcare with the belief that all individuals have the right to considerate access to health services, through committed and skilled staff guided by recognition of human dignity.',
    'about.vision.title': 'Our Vision',
    'about.vision.text': 'To be the centre of excellence in health services, delivering nationally and internationally.',
    'about.cta': 'Read Our Full Story',

    // About page
    'about.page.heading': 'About Mwambani Hospital',
    'about.page.subtitle': 'Serving the Songwe District with faith-driven, dignified healthcare since 1969.',
    'about.history.title': 'Our History',
    'about.history.text1': 'Mwambani Hospital was established in 1969 by the Franciscan Sisters of Denekamp from the Netherlands, who set out to bring considerate, dignified healthcare to the people of Mwambani village, Mkwajuni Ward, Songwe Division, in what is now the Songwe District Council.',
    'about.history.text2': 'In 1972, the hospital was formally recognised as a District Designated Hospital. It continues to operate today under the Roman Catholic Diocese of Mbeya, carrying forward the founding Sisters\' commitment to skilled, compassionate care for every patient who walks through its doors.',
    'about.leadership.title': 'Our Leadership Team',
    'about.leadership.subtitle': 'The doctors, clinicians, and staff guiding Mwambani Hospital\'s day-to-day care.',

    // Departments (section)
    'departments.tag': 'What We Offer',
    'departments.title': 'Our Departments',
    'departments.subtitle': 'Four core departments working together to deliver considerate, complete care.',
    'departments.viewAll': 'View All Departments',
    'departments.page.heading': 'Our Departments',
    'departments.page.subtitle': 'Every department at Mwambani Hospital is built around one goal — considerate, dignified care for every patient.',

    'departments.opdipd.name': 'Outpatient & Inpatient (OPD/IPD)',
    'departments.opdipd.subtitle': 'General Consultation & Ward Care',
    'departments.opdipd.desc': 'Our Outpatient Department (OPD) provides general consultation and treatment for patients who do not require an overnight stay, while our Inpatient Department (IPD) provides ward-based admission and nursing care for patients who need closer monitoring and ongoing treatment.',

    'departments.radiology.name': 'Radiology',
    'departments.radiology.subtitle': 'X-Ray & Ultrasound Imaging',
    'departments.radiology.desc': 'Our Radiology department provides diagnostic imaging — X-rays and ultrasound scans — to help our clinical teams see inside the body, confirm a diagnosis, and plan the right treatment.',

    'departments.laboratory.name': 'Laboratory',
    'departments.laboratory.subtitle': 'Clinical & Diagnostic Testing',
    'departments.laboratory.desc': 'Our Laboratory carries out chemistry, microbiology, histopathology, and parasitology testing, giving our clinicians the accurate results they need to diagnose and treat with confidence.',

    'departments.rch.name': 'Reproductive & Child Health (RCH)',
    'departments.rch.subtitle': 'Maternal & Child Care',
    'departments.rch.desc': 'Our Reproductive and Child Health department cares for mothers and children, supporting families through pregnancy, childbirth, and the early years of a child\'s life.',

    // Services (section)
    'services.tag': 'How We Help',
    'services.title': 'Our Services',
    'services.subtitle': 'Practical, everyday care for patients and families across the Songwe District.',
    'services.page.heading': 'Our Services',
    'services.page.subtitle': 'From a routine consultation to specialised diagnostics, here is how Mwambani Hospital can help.',

    'services.outpatient.name': 'Outpatient Consultation',
    'services.outpatient.desc': 'General consultation, examination, and treatment for patients who do not need to be admitted.',
    'services.inpatient.name': 'Inpatient / Ward Care',
    'services.inpatient.desc': 'Ward-based admission and nursing care for patients who need closer monitoring and ongoing treatment.',
    'services.laboratory.name': 'Laboratory Diagnostics',
    'services.laboratory.desc': 'Chemistry, microbiology, histopathology, and parasitology testing to support an accurate diagnosis.',
    'services.radiology.name': 'Radiology & Imaging',
    'services.radiology.desc': 'X-ray and ultrasound imaging to help our clinicians see clearly and treat accurately.',
    'services.rch.name': 'Maternal & Child Health (RCH)',
    'services.rch.desc': 'Reproductive and child health services dedicated to the wellbeing of mothers, infants, and families.',
    'services.pharmacy.name': 'Pharmacy',
    'services.pharmacy.desc': 'On-site dispensing of prescribed medication under the care of our hospital pharmacist.',

    // Doctors / Team
    'doctors.tag': 'Meet Our Team',
    'doctors.title': 'Our Doctors & Staff',
    'doctors.subtitle': 'Committed, skilled professionals guided by recognition of human dignity.',
    'doctors.viewAll': 'Meet the Full Team',
    'doctors.page.heading': 'Our Doctors & Staff',
    'doctors.page.subtitle': 'The people behind Mwambani Hospital\'s care, every single day.',

    // Insurance
    'insurance.tag': 'Payment Options',
    'insurance.title': 'Insurance We Accept',
    'insurance.subtitle': 'We work with the following insurers, as well as accepting direct cash payment.',

    // CTA banner
    'cta.title': 'Need to See a Doctor?',
    'cta.subtitle': 'Reach us by phone, WhatsApp, or in person — our team is ready to help.',
    'cta.call': 'Call Us',
    'cta.whatsapp': 'Chat on WhatsApp',
    'cta.visit': 'Get Directions',

    // Contact
    'contact.tag': 'Get In Touch',
    'contact.title': 'Contact Us',
    'contact.subtitle': 'Have a question or need to reach us? Send a message, call, or find us on the map below.',
    'contact.page.heading': 'Contact Mwambani Hospital',
    'contact.page.subtitle': 'We\'re here to help. Reach out by phone, WhatsApp, email, or the form below.',
    'contact.addressLabel': 'Address',
    'contact.addressDetail': 'Mwambani Village, Mkwajuni Ward, Songwe District, Mbeya Region, Tanzania',
    'contact.phoneLabel': 'Phone',
    'contact.phoneNumber': '0784 573 285',
    'contact.emailLabel': 'Email',
    'contact.emailAddress': 'mwambani.hospital@yahoo.com',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.send': 'Send Message',
    'contact.form.sending': 'Sending…',
    'contact.form.success': 'Thank you — your message has been sent. We\'ll get back to you soon.',
    'contact.form.error': 'Something went wrong sending your message. Please try WhatsApp or call us directly.',
    'contact.whatsappCta': 'Chat on WhatsApp Instead',

    // Footer
    'footer.about': 'A faith-driven district hospital in Songwe, Mbeya — caring for our community since 1969.',
    'footer.quickLinks': 'Quick Links',
    'footer.departments': 'Departments',
    'footer.getInTouch': 'Get in Touch',
    'footer.followUs': 'Follow Us',
    'footer.copyright': 'Mwambani Hospital. All rights reserved.',
    'footer.commitment': 'Considerate, dignified healthcare for every patient, every time.',

    // WhatsApp widget
    'whatsapp.online': 'Online',
    'whatsapp.greeting': 'Habari! 👋 Welcome to Mwambani Hospital. How can we help you today?',
    'whatsapp.startChat': 'Start Chat',
  },
  sw: {
    // Navigation
    'nav.home': 'Nyumbani',
    'nav.about': 'Kuhusu Sisi',
    'nav.departments': 'Idara',
    'nav.services': 'Huduma',
    'nav.doctors': 'Madaktari Wetu',
    'nav.contact': 'Wasiliana Nasi',

    // 404
    'notFound.title': 'Ukurasa Haupatikani',
    'notFound.message': 'Samahani, hatukuweza kuupata ukurasa unaoutafuta. Huenda umehamishwa au haupo tena.',
    'notFound.cta': 'Rudi Nyumbani',

    // Hero
    'hero.slide1.badge': 'Wagonjwa wa Nje na Waliolazwa',
    'hero.slide1.title': 'Huduma za Upendo, Karibu na Nyumbani',
    'hero.slide1.subtitle': 'Huduma za wagonjwa wa nje na wodi kwa timu makini, tukihudumia Mwambani na Wilaya ya Songwe tangu mwaka 1969.',
    'hero.slide2.badge': 'Radiolojia',
    'hero.slide2.title': 'Majibu Sahihi Kupitia Vipimo vya Picha',
    'hero.slide2.subtitle': 'Huduma za X-ray na ultrasound zinazosaidia madaktari wetu kuona vizuri na kutibu kwa usahihi.',
    'hero.slide3.badge': 'Maabara',
    'hero.slide3.title': 'Uchunguzi Sahihi, Kila Wakati',
    'hero.slide3.subtitle': 'Vipimo vya kemia, vijidudu, histopatholojia, na vimelea vinavyosaidia kila uchunguzi tunaoufanya.',
    'hero.slide4.badge': 'Afya ya Uzazi na Mtoto',
    'hero.slide4.title': 'Kuwatunza Mama na Watoto',
    'hero.slide4.subtitle': 'Huduma za afya ya uzazi na mtoto zinazojali ustawi wa mama, mtoto mchanga, na familia.',
    'hero.cta': 'Wasiliana Nasi',
    'hero.learnMore': 'Idara Zetu',

    // About (home teaser)
    'about.tag': 'Tangu 1969',
    'about.title': 'Urithi wa Huduma za Afya kwa Imani',
    'about.body1': 'Hospitali ya Mwambani ilianzishwa mwaka 1969 na Masista wa Kifransisko wa Denekamp, Uholanzi, na imekuwa ikihudumia wananchi wa kijiji cha Mwambani, Kata ya Mkwajuni, Wilaya ya Songwe tangu wakati huo. Mwaka 1972 ilitambuliwa rasmi kama Hospitali Teule ya Wilaya.',
    'about.body2': 'Leo hospitali inaendeshwa chini ya Jimbo Katoliki la Mbeya, ikiongozwa na imani ile ile iliyoianzisha: kwamba kila mtu ana haki ya kupata huduma za afya kwa heshima na staha.',
    'about.mission.title': 'Dhamira Yetu',
    'about.mission.text': 'Kutoa huduma bora za afya kwa imani kwamba kila mtu ana haki ya kupata huduma za afya kwa staha, kupitia wafanyakazi wenye ujuzi na kujitoa, wakiongozwa na utambuzi wa heshima ya binadamu.',
    'about.vision.title': 'Dira Yetu',
    'about.vision.text': 'Kuwa kituo cha ubora katika huduma za afya, kikitoa huduma kitaifa na kimataifa.',
    'about.cta': 'Soma Historia Yetu Kamili',

    // About page
    'about.page.heading': 'Kuhusu Hospitali ya Mwambani',
    'about.page.subtitle': 'Tukihudumia Wilaya ya Songwe kwa huduma za afya za kiimani na staha tangu 1969.',
    'about.history.title': 'Historia Yetu',
    'about.history.text1': 'Hospitali ya Mwambani ilianzishwa mwaka 1969 na Masista wa Kifransisko wa Denekamp kutoka Uholanzi, walioazimia kuleta huduma za afya za staha kwa wananchi wa kijiji cha Mwambani, Kata ya Mkwajuni, Tarafa ya Songwe, katika kile kinachojulikana sasa kama Halmashauri ya Wilaya ya Songwe.',
    'about.history.text2': 'Mwaka 1972, hospitali ilitambuliwa rasmi kama Hospitali Teule ya Wilaya. Inaendelea kufanya kazi chini ya Jimbo Katoliki la Mbeya, ikiendeleza dhamira ya Masista waanzilishi ya huduma bora na za upendo kwa kila mgonjwa anayeingia mlangoni.',
    'about.leadership.title': 'Uongozi Wetu',
    'about.leadership.subtitle': 'Madaktari, wataalamu, na wafanyakazi wanaoongoza huduma za kila siku za Hospitali ya Mwambani.',

    // Departments (section)
    'departments.tag': 'Tunachotoa',
    'departments.title': 'Idara Zetu',
    'departments.subtitle': 'Idara nne kuu zinazofanya kazi pamoja kutoa huduma kamili na za staha.',
    'departments.viewAll': 'Tazama Idara Zote',
    'departments.page.heading': 'Idara Zetu',
    'departments.page.subtitle': 'Kila idara katika Hospitali ya Mwambani imejengwa kwa lengo moja — huduma za staha kwa kila mgonjwa.',

    'departments.opdipd.name': 'Wagonjwa wa Nje na Waliolazwa (OPD/IPD)',
    'departments.opdipd.subtitle': 'Uchunguzi wa Jumla na Huduma za Wodi',
    'departments.opdipd.desc': 'Idara yetu ya Wagonjwa wa Nje (OPD) inatoa uchunguzi wa jumla na matibabu kwa wagonjwa wasiohitaji kulazwa, wakati Idara yetu ya Wagonjwa Waliolazwa (IPD) inatoa huduma za wodi na uuguzi kwa wagonjwa wanaohitaji ufuatiliaji wa karibu zaidi.',

    'departments.radiology.name': 'Radiolojia',
    'departments.radiology.subtitle': 'Vipimo vya X-Ray na Ultrasound',
    'departments.radiology.desc': 'Idara yetu ya Radiolojia inatoa vipimo vya picha — X-ray na ultrasound — kusaidia timu zetu za kitabibu kuona ndani ya mwili, kuthibitisha uchunguzi, na kupanga matibabu sahihi.',

    'departments.laboratory.name': 'Maabara',
    'departments.laboratory.subtitle': 'Vipimo vya Kitabibu na Uchunguzi',
    'departments.laboratory.desc': 'Maabara yetu inafanya vipimo vya kemia, vijidudu, histopatholojia, na vimelea, ikiwapa madaktari wetu majibu sahihi wanayohitaji kuchunguza na kutibu kwa uhakika.',

    'departments.rch.name': 'Afya ya Uzazi na Mtoto (RCH)',
    'departments.rch.subtitle': 'Huduma za Mama na Mtoto',
    'departments.rch.desc': 'Idara yetu ya Afya ya Uzazi na Mtoto inahudumia mama na watoto, ikisaidia familia wakati wa ujauzito, kujifungua, na miaka ya mwanzo ya maisha ya mtoto.',

    // Services (section)
    'services.tag': 'Jinsi Tunavyosaidia',
    'services.title': 'Huduma Zetu',
    'services.subtitle': 'Huduma za vitendo za kila siku kwa wagonjwa na familia katika Wilaya ya Songwe.',
    'services.page.heading': 'Huduma Zetu',
    'services.page.subtitle': 'Kutoka uchunguzi wa kawaida hadi vipimo maalum, hivi ndivyo Hospitali ya Mwambani inavyoweza kusaidia.',

    'services.outpatient.name': 'Uchunguzi wa Wagonjwa wa Nje',
    'services.outpatient.desc': 'Uchunguzi wa jumla, ukaguzi, na matibabu kwa wagonjwa wasiohitaji kulazwa.',
    'services.inpatient.name': 'Huduma za Wodi',
    'services.inpatient.desc': 'Huduma za wodi na uuguzi kwa wagonjwa wanaohitaji ufuatiliaji wa karibu zaidi na matibabu endelevu.',
    'services.laboratory.name': 'Vipimo vya Maabara',
    'services.laboratory.desc': 'Vipimo vya kemia, vijidudu, histopatholojia, na vimelea kusaidia uchunguzi sahihi.',
    'services.radiology.name': 'Radiolojia na Vipimo vya Picha',
    'services.radiology.desc': 'Vipimo vya X-ray na ultrasound kusaidia madaktari wetu kuona vizuri na kutibu kwa usahihi.',
    'services.rch.name': 'Afya ya Mama na Mtoto (RCH)',
    'services.rch.desc': 'Huduma za afya ya uzazi na mtoto zinazojali ustawi wa mama, mtoto mchanga, na familia.',
    'services.pharmacy.name': 'Famasi',
    'services.pharmacy.desc': 'Utoaji wa dawa zilizoandikwa na daktari, chini ya uangalizi wa mfamasia wetu wa hospitali.',

    // Doctors / Team
    'doctors.tag': 'Kutana na Timu Yetu',
    'doctors.title': 'Madaktari na Wafanyakazi Wetu',
    'doctors.subtitle': 'Wataalamu wenye ujuzi na kujitoa, wakiongozwa na utambuzi wa heshima ya binadamu.',
    'doctors.viewAll': 'Ona Timu Yote',
    'doctors.page.heading': 'Madaktari na Wafanyakazi Wetu',
    'doctors.page.subtitle': 'Watu walio nyuma ya huduma za Hospitali ya Mwambani, kila siku.',

    // Insurance
    'insurance.tag': 'Njia za Malipo',
    'insurance.title': 'Bima Tunazopokea',
    'insurance.subtitle': 'Tunafanya kazi na bima zifuatazo, pamoja na kupokea malipo ya moja kwa moja kwa fedha taslimu.',

    // CTA banner
    'cta.title': 'Unahitaji Kumuona Daktari?',
    'cta.subtitle': 'Wasiliana nasi kwa simu, WhatsApp, au ana kwa ana — timu yetu iko tayari kusaidia.',
    'cta.call': 'Tupigie Simu',
    'cta.whatsapp': 'Ongea Nasi WhatsApp',
    'cta.visit': 'Pata Mwelekeo',

    // Contact
    'contact.tag': 'Wasiliana Nasi',
    'contact.title': 'Wasiliana Nasi',
    'contact.subtitle': 'Una swali au unahitaji kuwasiliana nasi? Tuma ujumbe, piga simu, au tutafute kwenye ramani hapa chini.',
    'contact.page.heading': 'Wasiliana na Hospitali ya Mwambani',
    'contact.page.subtitle': 'Tuko hapa kusaidia. Wasiliana nasi kwa simu, WhatsApp, barua pepe, au fomu hapa chini.',
    'contact.addressLabel': 'Anwani',
    'contact.addressDetail': 'Kijiji cha Mwambani, Kata ya Mkwajuni, Wilaya ya Songwe, Mkoa wa Mbeya, Tanzania',
    'contact.phoneLabel': 'Simu',
    'contact.phoneNumber': '0784 573 285',
    'contact.emailLabel': 'Barua Pepe',
    'contact.emailAddress': 'mwambani.hospital@yahoo.com',
    'contact.form.name': 'Jina Kamili',
    'contact.form.email': 'Barua Pepe',
    'contact.form.phone': 'Namba ya Simu',
    'contact.form.subject': 'Mada',
    'contact.form.message': 'Ujumbe',
    'contact.form.send': 'Tuma Ujumbe',
    'contact.form.sending': 'Inatuma…',
    'contact.form.success': 'Asante — ujumbe wako umetumwa. Tutakujibu hivi karibuni.',
    'contact.form.error': 'Kuna hitilafu wakati wa kutuma ujumbe wako. Tafadhali jaribu WhatsApp au tupigie simu moja kwa moja.',
    'contact.whatsappCta': 'Ongea Nasi WhatsApp Badala Yake',

    // Footer
    'footer.about': 'Hospitali ya Wilaya ya kiimani huko Songwe, Mbeya — tukihudumia jamii yetu tangu 1969.',
    'footer.quickLinks': 'Viungo vya Haraka',
    'footer.departments': 'Idara',
    'footer.getInTouch': 'Wasiliana Nasi',
    'footer.followUs': 'Tufuate',
    'footer.copyright': 'Hospitali ya Mwambani. Haki zote zimehifadhiwa.',
    'footer.commitment': 'Huduma za afya za staha kwa kila mgonjwa, kila wakati.',

    // WhatsApp widget
    'whatsapp.online': 'Mtandaoni',
    'whatsapp.greeting': 'Habari! 👋 Karibu Hospitali ya Mwambani. Tunawezaje kukusaidia leo?',
    'whatsapp.startChat': 'Anza Mazungumzo',
  },
};
