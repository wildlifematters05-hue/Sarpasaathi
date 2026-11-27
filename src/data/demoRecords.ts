import type { LanguageCode, RescuerRecord, SightingRecord } from '../types/domain';

/**
 * STRICT DEMO DATA SEPARATION:
 * These records exist strictly for development preview and demonstration.
 * They use synthetic placeholder contact numbers (+91 00000 0000x) and are
 * NEVER mixed with live verified Firestore records when Demo Mode is disabled.
 */
export const DEMO_RESCUERS: RescuerRecord[] = [
  {
    id: 'demo-rescuer-pune',
    userId: 'demo-uid-1',
    name: 'Sample Rescuer — Pune Region (DEMO)',
    phone: '+91 00000 00001',
    city: 'Pune',
    district: 'Pune',
    state: 'Maharashtra',
    pinCode: '411004',
    serviceArea: 'Central Pune, Kothrud & Deccan (Sample Zone)',
    lat: 18.5204,
    lng: 73.8567,
    organisation: 'Sample Wildlife Coexistence Network (Demo)',
    experienceYears: 6,
    qualifications: 'Demo entry — placeholder wildlife rescue volunteer training record',
    languages: ['English', 'Hindi', 'Marathi'],
    availability: 'available',
    verificationStatus: 'verified',
    lastVerifiedDate: 'DEMO RECORD',
    isDemo: true,
  },
  {
    id: 'demo-rescuer-bengaluru',
    userId: 'demo-uid-2',
    name: 'Sample Rescuer — Bengaluru South (DEMO)',
    phone: '+91 00000 00002',
    city: 'Bengaluru',
    district: 'Bengaluru Urban',
    state: 'Karnataka',
    pinCode: '560011',
    serviceArea: 'Jayanagar, JP Nagar & Bannerghatta Road (Sample Zone)',
    lat: 12.925,
    lng: 77.5938,
    organisation: 'Sample Urban Herpetology Unit (Demo)',
    experienceYears: 8,
    qualifications: 'Demo entry — placeholder municipal rescue partner record',
    languages: ['English', 'Kannada', 'Hindi'],
    availability: 'available',
    verificationStatus: 'verified',
    lastVerifiedDate: 'DEMO RECORD',
    isDemo: true,
  },
  {
    id: 'demo-rescuer-jaipur',
    userId: 'demo-uid-3',
    name: 'Sample Rescuer — Jaipur Area (DEMO)',
    phone: '+91 00000 00003',
    city: 'Jaipur',
    district: 'Jaipur',
    state: 'Rajasthan',
    pinCode: '302001',
    serviceArea: 'Malviya Nagar, Jhalana & Mansarovar (Sample Zone)',
    lat: 26.862,
    lng: 75.816,
    organisation: 'Sample Aravalli Rescue Collective (Demo)',
    experienceYears: 5,
    qualifications: 'Demo entry — placeholder state forest collaborator record',
    languages: ['Hindi', 'English'],
    availability: 'busy',
    verificationStatus: 'verified',
    lastVerifiedDate: 'DEMO RECORD',
    isDemo: true,
  },
];

export const DEMO_SIGHTINGS: SightingRecord[] = [
  {
    id: 'demo-sighting-1',
    userId: 'demo-uid-1',
    possibleSpecies: 'Common Indian Rat Snake (Ptyas mucosa)',
    observedAt: '2026-11-20 09:30',
    approximateArea: 'Agricultural hedgerow near Kothrud (Approx. Zone)',
    state: 'Maharashtra',
    habitatType: 'Agricultural edge',
    observation: 'Observed basking near a stone bund before moving quietly into tall grass.',
    notes: 'Sample citizen science record for development testing.',
    shareLocationWithAdmins: false,
    moderationStatus: 'approved',
    deletionRequested: false,
    isDemo: true,
  },
];

export function localizeDemoSighting(s: SightingRecord, language: LanguageCode): SightingRecord {
  if (language === 'en' || !s.isDemo) return s;
  if (s.id === 'demo-sighting-1') {
    return {
      ...s,
      possibleSpecies: 'धामन / भारतीय रैट स्नेक (Ptyas mucosa)',
      approximateArea: 'कोथरूड के पास कृषि मेड़ (अनुमानित क्षेत्र)',
      state: 'महाराष्ट्र',
      habitatType: 'खेत / कृषि मेड़',
      observation: 'पत्थर की मेड़ के पास धूप सेंकते देखा गया, फिर शांत होकर लंबी घास में चला गया।',
      notes: 'डेवलपमेंट परीक्षण के लिए नमूना नागरिक विज्ञान रिकॉर्ड।',
    };
  }
  return s;
}
