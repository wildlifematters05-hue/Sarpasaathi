import type { LanguageCode } from '../types/domain';

export type RescueContactGroup = 'government_helpline' | 'ngo_rescue';

export type RescueVerificationStatus = 'verified' | 'requires_verification';

export interface RescueTelephoneNumber {
  label: string;
  displayNumber: string;
  telHref: string;
}

export interface RescueOfficialSource {
  label: string;
  url: string;
}

export interface OfficialRescueContact {
  id: string;
  organisationName: string;
  group: RescueContactGroup;
  categoryLabel: string;
  numbers: RescueTelephoneNumber[];
  serviceArea: string;
  purpose: string;
  callerGuidance?: string;
  notForRoutineSnakeRescueWarning?: string;
  verificationStatus: RescueVerificationStatus;
  verificationNote: string;
  lastVerifiedDate: string;
  officialSources: RescueOfficialSource[];
}

export const OFFICIAL_RESCUE_CONTACTS: OfficialRescueContact[] = [
  {
    id: 'national-forest-1926',
    organisationName: 'National Forest Department Helpline',
    group: 'government_helpline',
    categoryLabel: 'Government Forest Helpline',
    numbers: [
      {
        label: 'National Shortcode',
        displayNumber: '1926',
        telHref: 'tel:1926',
      },
    ],
    serviceArea:
      'Forest Department helpline allocated across States and Union Territories in India (availability and call routing depend on individual state implementation).',
    purpose: 'Forest and wildlife-related complaints and assistance.',
    callerGuidance:
      'When calling 1926, explain your location clearly and request transfer or dispatch to the relevant local Forest Department / Wildlife Rescue Response team.',
    verificationStatus: 'verified',
    verificationNote:
      'Verified on active State Forest Department portals (such as Uttar Pradesh and Gujarat). Routing varies by state telecom circle.',
    lastVerifiedDate: '2026-11-26',
    officialSources: [
      {
        label: 'UP Forest & Wildlife Dept. (1926 Helpline)',
        url: 'https://upforestcomplaint.com/',
      },
    ],
  },
  {
    id: 'up-forest-1800-180-1926',
    organisationName: 'Uttar Pradesh Forest Department',
    group: 'government_helpline',
    categoryLabel: 'State Government Forest Helpline',
    numbers: [
      {
        label: 'Toll-Free Helpline',
        displayNumber: '1800 180 1926',
        telHref: 'tel:18001801926',
      },
      {
        label: 'Alternative Shortcode',
        displayNumber: '1926',
        telHref: 'tel:1926',
      },
    ],
    serviceArea: 'Uttar Pradesh',
    purpose:
      'Official State Forest and Wildlife Department IVR helpline for wildlife assistance, rescue coordination, and forest-related complaints in Uttar Pradesh.',
    verificationStatus: 'verified',
    verificationNote:
      'Directly verified on the Office of PCCF, Uttar Pradesh Forest and Wildlife Department complaint portal.',
    lastVerifiedDate: '2026-11-26',
    officialSources: [
      {
        label: 'UP Forest & Wildlife Complaint Portal',
        url: 'https://upforestcomplaint.com/',
      },
    ],
  },
  {
    id: 'national-emergency-112',
    organisationName: 'National Emergency Response (ERSS)',
    group: 'government_helpline',
    categoryLabel: 'General Government Emergency Service',
    numbers: [
      {
        label: 'National Emergency',
        displayNumber: '112',
        telHref: 'tel:112',
      },
    ],
    serviceArea: 'India',
    purpose:
      'General emergency response integrating Police, Fire & Rescue, and Medical/Ambulance services across India.',
    notForRoutineSnakeRescueWarning:
      'NOT a dedicated snake rescue helpline. Call 112 for life-threatening emergencies or urgent medical ambulance dispatch (such as a suspected snakebite), rather than routine non-emergency snake removal.',
    verificationStatus: 'verified',
    verificationNote:
      'Directly verified on the Ministry of Home Affairs (MHA) Emergency Response Support System (ERSS) portal.',
    lastVerifiedDate: '2026-11-26',
    officialSources: [
      {
        label: 'Ministry of Home Affairs — ERSS 112',
        url: 'https://www.mha.gov.in/emergency-response-support-system-erss',
      },
    ],
  },
  {
    id: 'moefcc-1800-11-9334',
    organisationName: 'Ministry of Environment, Forest and Climate Change (MoEFCC)',
    group: 'government_helpline',
    categoryLabel: 'Government Wildlife Protection & Fire Reporting',
    numbers: [
      {
        label: 'Toll-Free Number',
        displayNumber: '1800 11 9334',
        telHref: 'tel:1800119334',
      },
    ],
    serviceArea:
      'India (referenced as a national wildlife/forest reporting toll-free number; local connectivity requires verification).',
    purpose:
      'Reporting forest fires and illegal wildlife trade or poaching.',
    notForRoutineSnakeRescueWarning:
      'NOT a routine snake rescue number. Use this strictly for reporting forest fires, poaching, or illegal wildlife trade — not for routine residential snake sighting or rescue.',
    verificationStatus: 'requires_verification',
    verificationNote:
      'Requires Verification: Listed on Jharkhand Forest Department portal as a National Level Toll-Free Number for Illegal Wildlife Trade & Poaching, but an active central helpline confirmation page for 1800 11 9334 was not independently confirmed on moef.gov.in.',
    lastVerifiedDate: '2026-11-26',
    officialSources: [
      {
        label: 'MoEFCC Official Portal',
        url: 'https://moef.gov.in/',
      },
      {
        label: 'Jharkhand Forest Dept. Reference',
        url: 'https://forest.jharkhand.gov.in/',
      },
    ],
  },
  {
    id: 'wildlife-sos-delhi-ncr',
    organisationName: 'Wildlife SOS — Delhi NCR',
    group: 'ngo_rescue',
    categoryLabel: 'NGO Wildlife Rescue Service',
    numbers: [
      {
        label: 'Delhi NCR Helpline',
        displayNumber: '9871963535',
        telHref: 'tel:+919871963535',
      },
    ],
    serviceArea: 'Delhi NCR (regional service area only)',
    purpose:
      'NGO rapid-response wildlife and reptile rescue helpline serving the Delhi NCR region.',
    verificationStatus: 'verified',
    verificationNote:
      'Directly verified on the official Wildlife SOS contact directory (listed as +91-9871963535 for Delhi NCT).',
    lastVerifiedDate: '2026-11-26',
    officialSources: [
      {
        label: 'Wildlife SOS Official Contact Page',
        url: 'https://wildlifesos.org/contact-us/',
      },
    ],
  },
  {
    id: 'wildlife-sos-agra-mathura',
    organisationName: 'Wildlife SOS — Agra and Mathura',
    group: 'ngo_rescue',
    categoryLabel: 'NGO Wildlife Rescue Service',
    numbers: [
      {
        label: 'Agra & Mathura Helpline',
        displayNumber: '9917109666',
        telHref: 'tel:+919917109666',
      },
    ],
    serviceArea: 'Agra and Mathura, Uttar Pradesh (regional service area only)',
    purpose:
      'NGO wildlife and snake rescue rapid-response helpline serving Agra and Mathura in Uttar Pradesh.',
    verificationStatus: 'verified',
    verificationNote:
      'Directly verified on the official Wildlife SOS contact directory (+91-9917109666).',
    lastVerifiedDate: '2026-11-26',
    officialSources: [
      {
        label: 'Wildlife SOS Official Contact Page',
        url: 'https://wildlifesos.org/contact-us/',
      },
    ],
  },
  {
    id: 'wildlife-sos-vadodara',
    organisationName: 'Wildlife SOS — Vadodara',
    group: 'ngo_rescue',
    categoryLabel: 'NGO Wildlife Rescue Service',
    numbers: [
      {
        label: 'Vadodara Helpline',
        displayNumber: '9825011117',
        telHref: 'tel:+919825011117',
      },
    ],
    serviceArea: 'Vadodara, Gujarat (regional service area only)',
    purpose:
      'NGO wildlife and snake rescue helpline serving Vadodara, Gujarat.',
    verificationStatus: 'verified',
    verificationNote:
      'Directly verified on the official Wildlife SOS contact directory (+91-9825011117).',
    lastVerifiedDate: '2026-11-26',
    officialSources: [
      {
        label: 'Wildlife SOS Official Contact Page',
        url: 'https://wildlifesos.org/contact-us/',
      },
    ],
  },
  {
    id: 'wildlife-sos-jammu-kashmir',
    organisationName: 'Wildlife SOS — Jammu and Kashmir',
    group: 'ngo_rescue',
    categoryLabel: 'NGO Wildlife Rescue Service',
    numbers: [
      {
        label: 'Helpline 1',
        displayNumber: '7006692300',
        telHref: 'tel:+917006692300',
      },
      {
        label: 'Helpline 2',
        displayNumber: '9419778280',
        telHref: 'tel:+919419778280',
      },
    ],
    serviceArea: 'Jammu and Kashmir (regional service area only)',
    purpose:
      'NGO wildlife and reptile rescue helpline serving Jammu and Kashmir.',
    verificationStatus: 'verified',
    verificationNote:
      'Directly verified on the official Wildlife SOS contact directory (+91-7006692300 / +91-9419778280).',
    lastVerifiedDate: '2026-11-26',
    officialSources: [
      {
        label: 'Wildlife SOS Official Contact Page',
        url: 'https://wildlifesos.org/contact-us/',
      },
    ],
  },
];

interface RescueContactHiOverride {
  organisationName: string;
  categoryLabel: string;
  numberLabels: string[];
  serviceArea: string;
  purpose: string;
  callerGuidance?: string;
  notForRoutineSnakeRescueWarning?: string;
  verificationNote: string;
  sourceLabels: string[];
}

const RESCUE_CONTACTS_HI: Record<string, RescueContactHiOverride> = {
  'national-forest-1926': {
    organisationName: 'राष्ट्रीय वन विभाग हेल्पलाइन',
    categoryLabel: 'सरकारी वन हेल्पलाइन',
    numberLabels: ['राष्ट्रीय शॉर्टकोड'],
    serviceArea:
      'भारत के विभिन्न राज्यों और केंद्र शासित प्रदेशों के लिए आवंटित वन विभाग हेल्पलाइन (उपलब्धता और कॉल रूटिंग संबंधित राज्य की व्यवस्था पर निर्भर करती है)।',
    purpose: 'वन और वन्यजीव से जुड़ी शिकायतों एवं सहायता के लिए।',
    callerGuidance:
      '1926 पर कॉल करते समय अपना सटीक स्थान बताएँ और संबंधित स्थानीय वन विभाग / वन्यजीव रेस्क्यू प्रतिक्रिया टीम से जोड़ने या भेजने का अनुरोध करें।',
    verificationNote:
      'सक्रिय राज्य वन विभाग पोर्टल (जैसे उत्तर प्रदेश व गुजरात) पर सत्यापित। कॉल रूटिंग राज्य के दूरसंचार सर्कल अनुसार भिन्न हो सकती है।',
    sourceLabels: ['उ.प्र. वन एवं वन्यजीव विभाग (1926 हेल्पलाइन)'],
  },
  'up-forest-1800-180-1926': {
    organisationName: 'उत्तर प्रदेश वन विभाग',
    categoryLabel: 'राज्य सरकारी वन हेल्पलाइन',
    numberLabels: ['टोल-फ्री हेल्पलाइन', 'वैकल्पिक शॉर्टकोड'],
    serviceArea: 'उत्तर प्रदेश',
    purpose:
      'उत्तर प्रदेश में वन्यजीव सहायता, रेस्क्यू समन्वय और वन संबंधी शिकायतों के लिए आधिकारिक राज्य वन एवं वन्यजीव विभाग IVR हेल्पलाइन।',
    verificationNote:
      'प्रधान मुख्य वन संरक्षक (PCCF), उत्तर प्रदेश वन एवं वन्यजीव विभाग शिकायत पोर्टल पर सीधे सत्यापित।',
    sourceLabels: ['उ.प्र. वन एवं वन्यजीव शिकायत पोर्टल'],
  },
  'national-emergency-112': {
    organisationName: 'राष्ट्रीय आपातकालीन प्रतिक्रिया (ERSS)',
    categoryLabel: 'सामान्य सरकारी आपातकालीन सेवा',
    numberLabels: ['राष्ट्रीय आपातकाल'],
    serviceArea: 'संपूर्ण भारत',
    purpose:
      'पूरे भारत में पुलिस, अग्निशमन एवं बचाव और चिकित्सा/एम्बुलेंस सेवाओं को जोड़ने वाली सामान्य आपातकालीन प्रतिक्रिया।',
    notForRoutineSnakeRescueWarning:
      'यह समर्पित साँप रेस्क्यू हेल्पलाइन नहीं है। सामान्य साँप हटाने के बजाय जीवन-घातक आपात स्थिति या संदिग्ध सर्पदंश में तुरंत मेडिकल एम्बुलेंस के लिए 112 पर कॉल करें।',
    verificationNote:
      'गृह मंत्रालय (MHA) के आपातकालीन प्रतिक्रिया सहायता प्रणाली (ERSS) पोर्टल पर सीधे सत्यापित।',
    sourceLabels: ['गृह मंत्रालय — ERSS 112'],
  },
  'moefcc-1800-11-9334': {
    organisationName: 'पर्यावरण, वन और जलवायु परिवर्तन मंत्रालय (MoEFCC)',
    categoryLabel: 'सरकारी वन्यजीव संरक्षण और वनाग्नि रिपोर्टिंग',
    numberLabels: ['टोल-फ्री नंबर'],
    serviceArea:
      'भारत (राष्ट्रीय वन्यजीव/वन रिपोर्टिंग टोल-फ्री नंबर के रूप में संदर्भित; स्थानीय कनेक्टिविटी की पुष्टि आवश्यक है)।',
    purpose: 'जंगल की आग और अवैध वन्यजीव व्यापार या शिकार की सूचना देने के लिए।',
    notForRoutineSnakeRescueWarning:
      'यह सामान्य साँप रेस्क्यू नंबर नहीं है। इसका उपयोग केवल जंगल की आग, शिकार या अवैध वन्यजीव व्यापार की रिपोर्ट करने के लिए करें — आवासीय क्षेत्र में सामान्य साँप रेस्क्यू के लिए नहीं।',
    verificationNote:
      'सत्यापन आवश्यक: झारखंड वन विभाग के पोर्टल पर अवैध वन्यजीव व्यापार व शिकार हेतु राष्ट्रीय टोल-फ्री नंबर के रूप में सूचीबद्ध है, लेकिन moef.gov.in पर 1800 11 9334 की स्वतंत्र केंद्रीय पुष्टि नहीं मिल पाई।',
    sourceLabels: ['MoEFCC आधिकारिक पोर्टल', 'झारखंड वन विभाग संदर्भ'],
  },
  'wildlife-sos-delhi-ncr': {
    organisationName: 'Wildlife SOS — दिल्ली NCR',
    categoryLabel: 'NGO वन्यजीव रेस्क्यू सेवा',
    numberLabels: ['दिल्ली NCR हेल्पलाइन'],
    serviceArea: 'केवल दिल्ली NCR क्षेत्र (सीमित क्षेत्रीय सेवा)',
    purpose: 'दिल्ली NCR क्षेत्र में त्वरित प्रतिक्रिया देने वाली NGO वन्यजीव एवं सरीसृप रेस्क्यू हेल्पलाइन।',
    verificationNote:
      'Wildlife SOS की आधिकारिक संपर्क निर्देशिका पर सीधे सत्यापित (दिल्ली NCT के लिए +91-9871963535 सूचीबद्ध)।',
    sourceLabels: ['Wildlife SOS आधिकारिक संपर्क पृष्ठ'],
  },
  'wildlife-sos-agra-mathura': {
    organisationName: 'Wildlife SOS — आगरा और मथुरा',
    categoryLabel: 'NGO वन्यजीव रेस्क्यू सेवा',
    numberLabels: ['आगरा व मथुरा हेल्पलाइन'],
    serviceArea: 'आगरा और मथुरा, उत्तर प्रदेश (केवल क्षेत्रीय सेवा)',
    purpose: 'उत्तर प्रदेश के आगरा और मथुरा में वन्यजीव एवं साँप रेस्क्यू के लिए NGO त्वरित-प्रतिक्रिया हेल्पलाइन।',
    verificationNote: 'Wildlife SOS की आधिकारिक संपर्क निर्देशिका (+91-9917109666) पर सीधे सत्यापित।',
    sourceLabels: ['Wildlife SOS आधिकारिक संपर्क पृष्ठ'],
  },
  'wildlife-sos-vadodara': {
    organisationName: 'Wildlife SOS — वडोदरा',
    categoryLabel: 'NGO वन्यजीव रेस्क्यू सेवा',
    numberLabels: ['वडोदरा हेल्पलाइन'],
    serviceArea: 'वडोदरा, गुजरात (केवल क्षेत्रीय सेवा)',
    purpose: 'वडोदरा, गुजरात में सेवा देने वाली NGO वन्यजीव एवं साँप रेस्क्यू हेल्पलाइन।',
    verificationNote: 'Wildlife SOS की आधिकारिक संपर्क निर्देशिका (+91-9825011117) पर सीधे सत्यापित।',
    sourceLabels: ['Wildlife SOS आधिकारिक संपर्क पृष्ठ'],
  },
  'wildlife-sos-jammu-kashmir': {
    organisationName: 'Wildlife SOS — जम्मू और कश्मीर',
    categoryLabel: 'NGO वन्यजीव रेस्क्यू सेवा',
    numberLabels: ['हेल्पलाइन 1', 'हेल्पलाइन 2'],
    serviceArea: 'जम्मू और कश्मीर (केवल क्षेत्रीय सेवा)',
    purpose: 'जम्मू और कश्मीर में सेवा देने वाली NGO वन्यजीव एवं सरीसृप रेस्क्यू हेल्पलाइन।',
    verificationNote:
      'Wildlife SOS की आधिकारिक संपर्क निर्देशिका (+91-7006692300 / +91-9419778280) पर सीधे सत्यापित।',
    sourceLabels: ['Wildlife SOS आधिकारिक संपर्क पृष्ठ'],
  },
};

export function getLocalizedRescueContacts(language: LanguageCode): OfficialRescueContact[] {
  if (language === 'en') return OFFICIAL_RESCUE_CONTACTS;
  return OFFICIAL_RESCUE_CONTACTS.map((c) => {
    const hi = RESCUE_CONTACTS_HI[c.id];
    if (!hi) return c;
    return {
      ...c,
      organisationName: hi.organisationName,
      categoryLabel: hi.categoryLabel,
      serviceArea: hi.serviceArea,
      purpose: hi.purpose,
      callerGuidance: hi.callerGuidance,
      notForRoutineSnakeRescueWarning: hi.notForRoutineSnakeRescueWarning,
      verificationNote: hi.verificationNote,
      numbers: c.numbers.map((n, idx) => ({
        ...n,
        label: hi.numberLabels[idx] || n.label,
      })),
      officialSources: c.officialSources.map((s, idx) => ({
        ...s,
        label: hi.sourceLabels[idx] || s.label,
      })),
    };
  });
}
