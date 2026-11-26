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
