export type LanguageCode = 'en' | 'hi';

export type ScreenRoute =
  | 'welcome'
  | 'home'
  | 'identify_camera'
  | 'identify_upload'
  | 'identify_loading'
  | 'identify_results'
  | 'identify_alternatives'
  | 'encyclopedia'
  | 'species_detail'
  | 'safety_centre'
  | 'emergency'
  | 'rescuer_search'
  | 'rescuer_profile'
  | 'hospital_search'
  | 'map'
  | 'sighting_form'
  | 'academy'
  | 'lesson_detail'
  | 'quiz'
  | 'myth_buster'
  | 'profile'
  | 'saved_species'
  | 'identification_history'
  | 'rescuer_apply'
  | 'rescuer_portal'
  | 'admin_dashboard'
  | 'admin_species'
  | 'admin_rescuers'
  | 'admin_hospitals'
  | 'admin_sightings'
  | 'settings'
  | 'privacy_about';

export type SpeciesCategory =
  | 'medically_significant'
  | 'non_venomous'
  | 'other_venomous'
  | 'sea_snake'
  | 'rare_threatened';

export interface SpeciesIdentificationImages {
  wholeBody: string;
  scales: string;
  eyes: string;
  tail: string;
  captions?: {
    wholeBody: string;
    scales: string;
    eyes: string;
    tail: string;
  };
}

export interface SpeciesProfile {
  id: string;
  commonName: string;
  scientificName: string;
  hindiName: string;
  alternativeRegionalNames: string;
  family: string;
  category: SpeciesCategory;
  identificationCharacteristics: string;
  bodyShapeAndSize: string;
  scaleCharacteristics: string;
  colourVariation: string;
  distribution: string;
  regions: string[];
  habitats: string[];
  activityPattern: string;
  diet: string;
  behaviour: string;
  reproduction: string;
  ecologicalRole: string;
  conservationStatus: string;
  conservationSource: string;
  medicalSignificance: string;
  safetyPrecautions: string;
  similarLookingSpecies: string[];
  referenceSources: string[];
  imageUrl?: string;
  identificationImages?: SpeciesIdentificationImages;
  verified: boolean;
  dataOrigin: 'verified_scientific' | 'admin_managed';
}

export interface RescuerRecord {
  id: string;
  userId: string;
  name: string;
  photoUrl?: string;
  phone: string;
  city: string;
  district: string;
  state: string;
  pinCode?: string;
  serviceArea: string;
  lat: number;
  lng: number;
  organisation: string;
  experienceYears: number;
  qualifications: string;
  languages: string[];
  availability: 'available' | 'busy' | 'offline';
  verificationStatus: 'verified' | 'pending' | 'suspended';
  lastVerifiedDate: string;
  isDemo: boolean;
}

export interface RescuerApplicationRecord {
  id: string;
  userId: string;
  name: string;
  phone: string;
  city: string;
  state: string;
  serviceArea: string;
  experience: string;
  training: string;
  organisation: string;
  documentReference: string;
  status: 'pending' | 'approved' | 'rejected';
  adminNote?: string;
  createdAtLabel?: string;
}

export interface HospitalRecord {
  id: string;
  name: string;
  city: string;
  district: string;
  state: string;
  phone: string;
  lat: number;
  lng: number;
  capabilitiesNote: string;
  source: string;
  verificationStatus: 'verified' | 'pending';
  lastVerifiedDate: string;
  isDemo: boolean;
}

export interface SightingRecord {
  id: string;
  userId: string;
  possibleSpecies: string;
  observedAt: string;
  approximateArea: string;
  state: string;
  habitatType: string;
  observation: string;
  notes: string;
  shareLocationWithAdmins: boolean;
  moderationStatus: 'pending' | 'approved' | 'rejected';
  deletionRequested: boolean;
  photoPreviewName?: string;
  isDemo?: boolean;
}

export interface IdentificationAlternative {
  commonName: string;
  scientificName: string;
  reason: string;
}

export interface IdentificationResultData {
  statusLabel: string;
  modelProvider: string;
  imageClear: boolean;
  containsSnake: boolean;
  expertVerificationNeeded: boolean;
  possibleCommonName: string;
  scientificName: string;
  family: string;
  genus: string;
  confidenceCategory: 'Higher confidence' | 'Moderate confidence' | 'Low confidence' | 'Unidentifiable';
  visualFeatures: string[];
  physicalCharacteristics?: string;
  habitatAndDistribution?: string;
  dietAndBehaviour?: string;
  alternatives: IdentificationAlternative[];
  medicalSignificanceCategory:
    | 'Medically significant'
    | 'Venomous (non-Big-Four)'
    | 'Non-venomous'
    | 'Uncertain / Treat with caution';
  safetyGuidance: string;
  uncertaintyExplanation: string;
  isMedicallySignificantWarning: boolean;
  submittedImageDataUrl?: string;
  matchedSpeciesId?: string;
}

export interface IdentificationHistoryItem {
  id: string;
  userId: string;
  possibleCommonName: string;
  scientificName: string;
  confidenceCategory: IdentificationResultData['confidenceCategory'];
  medicalSignificance: string;
  notes: string;
  createdAtLabel: string;
}

export interface LearningLesson {
  id: string;
  level: 'beginner' | 'intermediate';
  titleEn: string;
  titleHi: string;
  topicTag: string;
  topicTagHi?: string;
  readTime: string;
  readTimeHi?: string;
  summaryEn: string;
  summaryHi: string;
  sections: Array<{
    headingEn: string;
    headingHi: string;
    bodyEn: string;
    bodyHi: string;
  }>;
  keyTakeawayEn: string;
  keyTakeawayHi: string;
  source: string;
}

export interface QuizQuestion {
  id: string;
  questionEn: string;
  questionHi: string;
  optionsEn: string[];
  optionsHi: string[];
  correctIndex: number;
  explanationEn: string;
  explanationHi: string;
}

export interface MythBusterItem {
  id: string;
  mythEn: string;
  mythHi: string;
  verdict: 'False' | 'Partially True' | 'True';
  factEn: string;
  factHi: string;
  scienceEn: string;
  scienceHi: string;
  source: string;
}

export interface UserProfileData {
  uid: string;
  displayName: string;
  email: string;
  preferredLanguage: LanguageCode;
  savedSpeciesIds: string[];
  completedLessonIds: string[];
  quizScores: Record<string, number>;
  certificateIssuedAt?: string;
  shareLocationConsent: boolean;
  accountDeletionRequested: boolean;
  suspended: boolean;
}

export interface RescueCaseRecord {
  id: string;
  rescuerId: string;
  area: string;
  speciesObserved: string;
  status: 'dispatched' | 'rescued_relocated' | 'unlocated' | 'closed';
  incidentNotes: string;
  updatedLabel: string;
}

export interface RescueRequestRecord {
  id: string;
  userId: string;
  rescuerId: string;
  city: string;
  situationSummary: string;
  status: 'open' | 'accepted' | 'completed' | 'cancelled';
  updatedLabel: string;
}

export interface FeedbackRecord {
  id: string;
  userId: string;
  type: 'ai_identification' | 'rescuer_report' | 'hospital_report' | 'general';
  targetId: string;
  helpful?: boolean;
  comment: string;
  status: 'open' | 'reviewed' | 'resolved';
}
