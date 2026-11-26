import type { LanguageCode } from '../types/domain';

export interface TranslationDictionary {
  brandName: string;
  tagline: string;
  missionLead: string;
  nav: {
    home: string;
    identify: string;
    explore: string;
    rescue: string;
    profile: string;
    emergency: string;
    safety: string;
    academy: string;
    myths: string;
  };
  home: {
    heroSupport: string;
    identifyTitle: string;
    identifyDesc: string;
    emergencyTitle: string;
    emergencyDesc: string;
    rescuerTitle: string;
    rescuerDesc: string;
    exploreTitle: string;
    exploreDesc: string;
    learnTitle: string;
    learnDesc: string;
    sightingTitle: string;
    sightingDesc: string;
    featuredSnake: string;
    safetyTipTitle: string;
    safetyTipBody: string;
    conservationUpdates: string;
    educationalFacts: string;
    quickEmergency: string;
  };
  identify: {
    safetyTitle: string;
    safetyBanner: string;
    noApproachWarning: string;
    openCamera: string;
    uploadGallery: string;
    retake: string;
    submitIdentify: string;
    analyzingTitle: string;
    analyzingDesc: string;
    preliminaryLabel: string;
    dangerWarning: string;
    uncertainTitle: string;
    uncertainDesc: string;
    tryAnotherPhoto: string;
    findNearestRescuer: string;
    wasHelpful: string;
    reportIncorrect: string;
  };
  emergency: {
    headline: string;
    disclaimer: string;
    doTitle: string;
    dontTitle: string;
    callAmbulance: string;
    callNote: string;
    findHospitals: string;
    offlineBadge: string;
    steps: string[];
    donts: string[];
    photoNote: string;
  };
  common: {
    back: string;
    save: string;
    saved: string;
    cancel: string;
    submit: string;
    search: string;
    loading: string;
    offlineNotice: string;
    onlineRequired: string;
    signInGoogle: string;
    signOut: string;
    demoNoticeTitle: string;
    demoNoticeBody: string;
    unverifiedNotice: string;
    viewAll: string;
    openMaps: string;
    call: string;
    languageLabel: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    brandName: 'SarpaSaathi',
    tagline: 'Coexistence Begins with Understanding.',
    missionLead: 'UNDERSTAND · PROTECT · COEXIST',
    nav: {
      home: 'Home',
      identify: 'Identify',
      explore: 'Explore',
      rescue: 'Rescue',
      profile: 'Profile',
      emergency: 'Snakebite Emergency',
      safety: 'Safety Centre',
      academy: 'Academy',
      myths: 'Myth Buster',
    },
    home: {
      heroSupport: 'Discover the world of snakes. Stay informed, stay safe and help protect wildlife.',
      identifyTitle: 'Identify a Snake',
      identifyDesc: 'Found a snake? Upload a photograph for a preliminary AI-assisted identification.',
      emergencyTitle: 'Snakebite Emergency',
      emergencyDesc: 'Know what to do in an emergency. Get immediate first-aid guidance.',
      rescuerTitle: 'Find a Rescuer',
      rescuerDesc: 'Connect with a verified local snake rescuer.',
      exploreTitle: 'Explore Indian Snakes',
      exploreDesc: 'Discover the snakes that share our environment.',
      learnTitle: 'Learn About Snakes',
      learnDesc: 'Understand snake behaviour, anatomy, habitats and conservation.',
      sightingTitle: 'Report a Sighting',
      sightingDesc: 'Contribute responsibly to snake awareness and research.',
      featuredSnake: 'Featured Snake of the Week',
      safetyTipTitle: 'Coexistence Safety Guidance',
      safetyTipBody:
        'Keep outdoor surroundings free of clutter and rodents, use a bright torch when walking at night, and check footwear before wearing it.',
      conservationUpdates: 'Conservation & Awareness Notes',
      educationalFacts: 'Verified Ecological Facts',
      quickEmergency: 'Open Snakebite First Aid',
    },
    identify: {
      safetyTitle: 'Safety First Before Capturing Any Image',
      safetyBanner:
        'Observe from a safe distance. Never approach, touch, corner, capture or disturb a snake to obtain a photograph. Your safety comes first.',
      noApproachWarning:
        'Do not attempt to take a photograph if doing so would bring you closer to the snake. Only use zoom from a secure position.',
      openCamera: 'Open Camera',
      uploadGallery: 'Upload from Gallery',
      retake: 'Choose Another Photo',
      submitIdentify: 'Run Preliminary Identification',
      analyzingTitle: 'Reviewing Visual Characteristics',
      analyzingDesc:
        'Checking visible body proportions, pattern cues, and safety precautions via server-side analysis...',
      preliminaryLabel: 'AI-assisted preliminary identification — not an expert-confirmed identification.',
      dangerWarning:
        'Treat the snake as potentially dangerous. Keep your distance and contact a trained rescuer.',
      uncertainTitle: 'Identification Uncertain',
      uncertainDesc:
        'The photograph does not provide enough clear evidence for a reliable preliminary match. Do not guess or approach the animal.',
      tryAnotherPhoto: 'Try Another Existing Photograph',
      findNearestRescuer: 'Open Verified Rescuer Directory',
      wasHelpful: 'Was this preliminary identification helpful?',
      reportIncorrect: 'Report Incorrect Result',
    },
    emergency: {
      headline: 'SUSPECTED SNAKEBITE? ACT IMMEDIATELY.',
      disclaimer:
        'These instructions are for immediate first-aid awareness and do not replace professional medical care. Suspected snakebite requires urgent medical assessment.',
      doTitle: 'Immediate First-Aid Steps',
      dontTitle: 'What NOT to Do',
      callAmbulance: 'Call National Emergency (112 / 108)',
      callNote:
        '112 (All-India Emergency) and 108 (Ambulance in participating states) are official public helplines. Verify local availability.',
      findHospitals: 'Search Nearby Hospitals',
      offlineBadge: 'Available Offline',
      steps: [
        'Move away from the snake without approaching or attempting to catch it.',
        'Reassure the affected person and keep them as still and calm as possible.',
        'Immobilise the affected limb using a comfortable splint if feasible, without restricting blood circulation.',
        'Remove rings, watches or tight items near the affected area before swelling develops, if this can be done safely.',
        'Arrange immediate transport to a hospital equipped to assess and manage snakebite.',
        'Do not delay medical care while attempting to identify the snake.',
        'Do not wait for symptoms to appear.',
      ],
      donts: [
        'Do not cut the wound.',
        'Do not suck out venom.',
        'Do not apply ice.',
        'Do not use electric shocks.',
        'Do not apply a tight tourniquet.',
        'Do not attempt to catch or kill the snake.',
        'Do not give alcohol or traditional remedies.',
        'Do not delay hospital treatment.',
      ],
      photoNote:
        'If safe and without delaying transport, a photograph taken from a distance may help medical professionals. Never catch or bring the snake to the hospital.',
    },
    common: {
      back: 'Back',
      save: 'Save Species',
      saved: 'Saved',
      cancel: 'Cancel',
      submit: 'Submit',
      search: 'Search',
      loading: 'Loading...',
      offlineNotice: 'Offline Mode — Emergency first-aid and saved species remain accessible.',
      onlineRequired: 'An internet connection is required for AI identification, live maps, and live directory queries.',
      signInGoogle: 'Sign in with Google',
      signOut: 'Sign Out',
      demoNoticeTitle: 'Development Sample Data Active',
      demoNoticeBody:
        'These placeholder records are clearly marked DEMO DATA and are not real rescuers, hospitals, or live telephone numbers.',
      unverifiedNotice: 'Information not yet verified.',
      viewAll: 'View All',
      openMaps: 'Open Directions',
      call: 'Call',
      languageLabel: 'Language',
    },
  },
  hi: {
    brandName: 'SarpaSaathi',
    tagline: 'समझ से ही सह-अस्तित्व की शुरुआत होती है।',
    missionLead: 'समझें · सुरक्षित रहें · संरक्षण करें',
    nav: {
      home: 'होम',
      identify: 'पहचान',
      explore: 'जानें',
      rescue: 'रेस्क्यू',
      profile: 'प्रोफ़ाइल',
      emergency: 'सर्पदंश आपातकाल',
      safety: 'सुरक्षा केंद्र',
      academy: 'अकादमी',
      myths: 'मिथक बनाम सच',
    },
    home: {
      heroSupport: 'साँपों की दुनिया को समझें। जागरूक रहें, सुरक्षित रहें और वन्यजीव संरक्षण में मदद करें।',
      identifyTitle: 'साँप की पहचान करें',
      identifyDesc: 'साँप दिखा? प्रारंभिक AI-सहायता प्राप्त पहचान के लिए फ़ोटो अपलोड करें।',
      emergencyTitle: 'सर्पदंश आपातकाल',
      emergencyDesc: 'आपात स्थिति में तुरंत क्या करें — प्राथमिक सुरक्षा निर्देश देखें।',
      rescuerTitle: 'रेस्क्यूअर खोजें',
      rescuerDesc: 'प्रशिक्षित और सत्यापित स्थानीय साँप रेस्क्यूअर से संपर्क करें।',
      exploreTitle: 'भारतीय साँप जानें',
      exploreDesc: 'हमारे पर्यावरण में रहने वाले भारतीय साँपों के बारे में पढ़ें।',
      learnTitle: 'साँपों के बारे में सीखें',
      learnDesc: 'साँपों का व्यवहार, शरीर रचना, आवास और संरक्षण समझें।',
      sightingTitle: 'साँप दिखने की सूचना दें',
      sightingDesc: 'जागरूकता और संरक्षण के लिए जिम्मेदारी से जानकारी साझा करें।',
      featuredSnake: 'सप्ताह का विशेष साँप',
      safetyTipTitle: 'सुरक्षित सह-अस्तित्व सुझाव',
      safetyTipBody:
        'घर के आसपास कूड़ा और चूहे न पनपने दें, रात में चलते समय टॉर्च का उपयोग करें और जूते पहनने से पहले उन्हें झाड़कर जाँच लें।',
      conservationUpdates: 'संरक्षण और जागरूकता जानकारी',
      educationalFacts: 'प्रमाणित पारिस्थितिक तथ्य',
      quickEmergency: 'आपातकालीन प्राथमिक सहायता खोलें',
    },
    identify: {
      safetyTitle: 'फ़ोटो लेने से पहले सुरक्षा नियम',
      safetyBanner:
        'सुरक्षित दूरी से ही देखें। फ़ोटो लेने के लिए कभी भी साँप के पास न जाएँ, उसे छुएँ नहीं, घेरें नहीं या परेशान न करें। आपकी सुरक्षा सबसे पहले है।',
      noApproachWarning:
        'यदि फ़ोटो लेने के लिए साँप के करीब जाना पड़े, तो फ़ोटो न लें। केवल सुरक्षित दूरी से ज़ूम का उपयोग करें।',
      openCamera: 'कैमरा खोलें',
      uploadGallery: 'गैलरी से चुनें',
      retake: 'दूसरी फ़ोटो चुनें',
      submitIdentify: 'प्रारंभिक पहचान शुरू करें',
      analyzingTitle: 'फ़ोटो के लक्षणों की जाँच हो रही है',
      analyzingDesc: 'सर्वर के माध्यम से दृश्य विशेषताओं और सुरक्षा निर्देशों का विश्लेषण किया जा रहा है...',
      preliminaryLabel: 'AI-सहायता प्राप्त प्रारंभिक पहचान — यह विशेषज्ञ द्वारा पुष्टि की गई पहचान नहीं है।',
      dangerWarning:
        'साँप को संभावित रूप से खतरनाक मानें। सुरक्षित दूरी बनाए रखें और प्रशिक्षित रेस्क्यूअर से संपर्क करें।',
      uncertainTitle: 'पहचान अनिश्चित है',
      uncertainDesc:
        'इस फ़ोटो से विश्वसनीय प्रारंभिक पहचान के लिए पर्याप्त स्पष्ट जानकारी नहीं मिल रही है। अनुमान न लगाएँ और साँप के पास न जाएँ।',
      tryAnotherPhoto: 'कोई अन्य मौजूदा फ़ोटो आज़माएँ',
      findNearestRescuer: 'सत्यापित रेस्क्यूअर सूची देखें',
      wasHelpful: 'क्या यह प्रारंभिक पहचान उपयोगी थी?',
      reportIncorrect: 'गलत परिणाम की रिपोर्ट करें',
    },
    emergency: {
      headline: 'सर्पदंश की आशंका? तुरंत कार्रवाई करें।',
      disclaimer:
        'ये निर्देश केवल तत्काल प्राथमिक जागरूकता के लिए हैं और पेशेवर चिकित्सा देखभाल का विकल्प नहीं हैं। संदिग्ध सर्पदंश में तुरंत अस्पताल में जाँच आवश्यक है।',
      doTitle: 'तुरंत करने योग्य प्राथमिक कदम',
      dontTitle: 'क्या बिल्कुल न करें',
      callAmbulance: 'राष्ट्रीय आपातकाल कॉल करें (112 / 108)',
      callNote:
        '112 (अखिल भारतीय आपातकाल) और 108 (संबंधित राज्यों में एम्बुलेंस) आधिकारिक सार्वजनिक सेवाएँ हैं। स्थानीय उपलब्धता जाँचें।',
      findHospitals: 'नज़दीकी अस्पताल खोजें',
      offlineBadge: 'ऑफ़लाइन उपलब्ध',
      steps: [
        'साँप से सुरक्षित दूरी पर हट जाएँ — उसे पकड़ने या पास जाने की कोशिश न करें।',
        'प्रभावित व्यक्ति को शांत करें, हिम्मत दें और जितना हो सके स्थिर रखें।',
        'यदि संभव हो तो प्रभावित हाथ या पैर को आरामदायक खपच्ची (स्प्लिंट) से स्थिर रखें, लेकिन रक्त प्रवाह न रोकें।',
        'सूजन आने से पहले प्रभावित हिस्से के पास की अंगूठी, घड़ी या तंग कपड़े सुरक्षित रूप से हटा दें।',
        'तुरंत ऐसे अस्पताल ले जाएँ जहाँ सर्पदंश के उपचार की सुविधा हो।',
        'साँप की पहचान करने में अस्पताल पहुँचने में देरी न करें।',
        'लक्षण दिखने का इंतज़ार न करें।',
      ],
      donts: [
        'घाव को न काटें।',
        'मुँह से ज़हर चूसने की कोशिश न करें।',
        'बर्फ न लगाएँ।',
        'बिजली का झटका न दें।',
        'कसकर पट्टी या रस्सी (टूर्निकेट) न बाँधें।',
        'साँप को पकड़ने या मारने की कोशिश न करें।',
        'शराब या कोई घरेलू/अप्रमाणित उपाय न दें।',
        'अस्पताल जाने में देरी न करें।',
      ],
      photoNote:
        'यदि सुरक्षित हो और अस्पताल जाने में देरी न हो, तो दूर से ली गई फ़ोटो डॉक्टरों के लिए सहायक हो सकती है। साँप को पकड़कर अस्पताल न लाएँ।',
    },
    common: {
      back: 'वापस',
      save: 'प्रजाति सहेजें',
      saved: 'सहेजा गया',
      cancel: 'रद्द करें',
      submit: 'जमा करें',
      search: 'खोजें',
      loading: 'लोड हो रहा है...',
      offlineNotice: 'ऑफ़लाइन मोड — आपातकालीन सहायता और सहेजी गई प्रजातियाँ उपलब्ध हैं।',
      onlineRequired: 'AI पहचान, लाइव मानचित्र और रेस्क्यूअर खोज के लिए इंटरनेट कनेक्शन आवश्यक है।',
      signInGoogle: 'Google से साइन इन करें',
      signOut: 'साइन आउट',
      demoNoticeTitle: 'डेवलपमेंट सैंपल डेटा सक्रिय है',
      demoNoticeBody:
        'ये रिकॉर्ड स्पष्ट रूप से DEMO DATA के रूप में चिह्नित हैं और वास्तविक रेस्क्यूअर, अस्पताल या फ़ोन नंबर नहीं हैं।',
      unverifiedNotice: 'जानकारी अभी प्रमाणित नहीं है।',
      viewAll: 'सभी देखें',
      openMaps: 'दिशा-निर्देश खोलें',
      call: 'कॉल करें',
      languageLabel: 'भाषा',
    },
  },
};
