import type { LanguageCode, SpeciesCategory } from '../types/domain';

export interface TranslationDictionary {
  brandName: string;
  tagline: string;
  missionLead: string;
  projectBy: string;
  nav: {
    home: string;
    identify: string;
    explore: string;
    rescue: string;
    profile: string;
    emergency: string;
    emergencyCompact: string;
    safety: string;
    academy: string;
    myths: string;
    signIn: string;
  };
  socials: {
    sectionTitle: string;
    sectionSubtitle: string;
    personalInstagram: string;
    wildlifeInstagram: string;
    contactLabel: string;
    callContactAria: string;
    personalHandle: string;
    wildlifeHandle: string;
    phoneDisplay: string;
  };
  contactUs: {
    title: string;
    intro: string;
    instagramLabel: string;
    instagramHandle: string;
    visitProfile: string;
    instagramAria: string;
    phoneLabel: string;
    phoneDisplay: string;
    tapToCall: string;
    callAria: string;
  };
  footer: {
    rescuerHospitalMap: string;
    applyAsRescuer: string;
    privacyPolicy: string;
    onboarding: string;
  };
  welcome: {
    safetyFirstTitle: string;
    safetyFirstBody: string;
    verifiedCareTitle: string;
    verifiedCareBody: string;
    enterApp: string;
    offlineFirstAidNote: string;
    heroAlt: string;
  };
  home: {
    heroSupport: string;
    noSignInRequired: string;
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
    readSpeciesProfile: string;
    safetyTipTitle: string;
    safetyTipBody: string;
    conservationUpdates: string;
    educationalFacts: string;
    quickEmergency: string;
    factsList: string[];
    factsSources: string;
    conservationList: string[];
    applyVerifiedRescuer: string;
    scientificDataPolicy: string;
  };
  identify: {
    safetyTitle: string;
    safetyBanner: string;
    noApproachWarning: string;
    openCamera: string;
    closeCamera: string;
    capturePhoto: string;
    uploadGallery: string;
    preparingImage: string;
    acceptedFormatsNote: string;
    capturedPhotoLabel: string;
    retake: string;
    submitIdentify: string;
    analyzingTitle: string;
    analyzingDesc: string;
    preliminaryLabel: string;
    aiVsVerifiedNote: string;
    dangerWarning: string;
    uncertainTitle: string;
    uncertainDesc: string;
    tryAnotherPhoto: string;
    findNearestRescuer: string;
    wasHelpful: string;
    reportIncorrect: string;
    backToSummary: string;
    uncertaintyAlternativesTitle: string;
    confidenceLevelPrefix: string;
    possibleAlternativesTitle: string;
    noAlternativesNote: string;
    viewVerifiedProfile: string;
    modelPrefix: string;
    noImagePreview: string;
    commonNameBadge: string;
    scientificNameLabel: string;
    familyLabel: string;
    genusLabel: string;
    venomStatusLabel: string;
    possibleIdUncertaintyLabel: string;
    uncertaintyAssessmentLabel: string;
    safetyPrecautionsLabel: string;
    viewAlternativesBtn: string;
    detailedNotesBadge: string;
    morphologyHeading: string;
    physicalCharacteristicsLabel: string;
    habitatDistributionLabel: string;
    dietBehaviourLabel: string;
    inconclusivePhysical: string;
    inconclusiveHabitat: string;
    inconclusiveDiet: string;
    verifiedDbMatchBadge: string;
    openFullProfile: string;
    distributionInIndiaLabel: string;
    habitatBehaviourLabel: string;
    similarSpeciesLabel: string;
    feedbackLogged: string;
    yesHelpful: string;
    signInPrompt: string;
    reportPlaceholder: string;
    submitReportBtn: string;
    signInToFeedback: string;
    unableSendReport: string;
    offlineTitle: string;
    cameraNotSupported: string;
    cameraPermissionDenied: string;
    cameraHttpsRequired: string;
    cameraNotFound: string;
    cameraHardwareError: string;
    cameraAutoplayBlocked: string;
    cameraStarting: string;
    cameraTapToPlay: string;
    captureFrameFailed: string;
    unableProcessImage: string;
    confidenceLabels: {
      'Higher confidence': string;
      'Moderate confidence': string;
      'Low confidence': string;
      Unidentifiable: string;
    };
    medicalLabels: {
      'Medically significant': string;
      'Venomous (non-Big-Four)': string;
      'Non-venomous': string;
      'Uncertain / Treat with caution': string;
    };
  };
  explore: {
    badge: string;
    description: string;
    searchPlaceholder: string;
    allRegions: string;
    allHabitats: string;
    inspectAll: string;
    parts: {
      wholeBody: { label: string; short: string };
      scales: { label: string; short: string };
      eyes: { label: string; short: string };
      tail: { label: string; short: string };
    };
    categoryLabels: Record<'all' | SpeciesCategory, string>;
    noMatch: string;
    medicallySignificant: string;
    readFullProfile: string;
    backToEncyclopedia: string;
    savedOffline: string;
    saveSpecies: string;
    findRescuer: string;
    verifiedScientificContent: string;
    adminManagedRecord: string;
    medSigWarningTitle: string;
    medSigWarningBody: string;
    diagnosticPlatesHeading: string;
    diagnosticPlatesHint: string;
    verifiedReferenceSourcesHeading: string;
    infoNotVerified: string;
    fields: {
      commonName: string;
      scientificName: string;
      hindiRegionalNames: string;
      taxonomicFamily: string;
      identificationCharacteristics: string;
      bodyShapeSize: string;
      scaleCharacteristics: string;
      colourVariation: string;
      distributionIndia: string;
      habitat: string;
      activityPatterns: string;
      diet: string;
      behaviour: string;
      reproduction: string;
      ecologicalRole: string;
      conservationStatusSource: string;
      medicalSignificance: string;
      safetyPrecautions: string;
      similarLookingSpecies: string;
    };
  };
  education: {
    safetySubtitle: string;
    safetyIntro: string;
    sourceLabel: string;
    needRescuerTitle: string;
    needRescuerBody: string;
    mythsSubtitle: string;
    mythsIntro: string;
    mythVerdictPrefix: string;
    verdictLabels: {
      False: string;
      'Partially True': string;
      True: string;
    };
    factPrefix: string;
    backToAcademy: string;
    keyTakeawayPrefix: string;
    referencePrefix: string;
    lessonCompleted: string;
    markLessonComplete: string;
    assessmentTitle: string;
    assessmentIntro: string;
    scorePrefix: string;
    assessmentPassed: string;
    assessmentRetry: string;
    certificateIssuedNote: string;
    answeredProgress: string;
    retakeQuiz: string;
    submitAssessment: string;
    academySubtitle: string;
    academyTitle: string;
    academyIntro: string;
    lessonsCompletedLabel: string;
    bestQuizScoreLabel: string;
    takeAssessmentBtn: string;
    certificateTitle: string;
    certificateSub: string;
    completedBadge: string;
    reviewLesson: string;
    startLesson: string;
    levelLabels: {
      beginner: string;
      intermediate: string;
    };
  };
  rescue: {
    directorySubtitle: string;
    directoryTitle: string;
    fullMap: string;
    applyAsRescuer: string;
    safetyNoticeTitle: string;
    safetyNoticeBody: string;
    searchPlaceholder: string;
    filterAll: string;
    filterGov: string;
    filterNgo: string;
    noFilterMatchTitle: string;
    noFilterMatchBody: string;
    govSectionTitle: string;
    govSectionNote: string;
    ngoSectionTitle: string;
    ngoSectionNote: string;
    localRescuersTitle: string;
    localRescuersNote: string;
    verifiedSource: string;
    requiresVerification: string;
    serviceAreaLabel: string;
    purposeLabel: string;
    verificationNoticeLabel: string;
    callNow: string;
    lastVerifiedLabel: string;
    officialSourceLabel: string;
    openProfile: string;
    verifiedRescuerLabel: string;
    availabilityLabels: {
      available: string;
      busy: string;
      offline: string;
    };
    liveVerifiedOnlyTitle: string;
    liveVerifiedOnlyBody: string;
    hideDemoSamples: string;
    previewDemoSamples: string;
    voluntaryLocationTitle: string;
    voluntaryLocationBody: string;
    updateLocationBtn: string;
    shareLocationBtn: string;
    backToDirectory: string;
    demoBannerFull: string;
    demoSampleRecord: string;
    demoNumberPrefix: string;
    contactNumberLabel: string;
    expQualLabel: string;
    yearsSuffix: string;
    languagesSpokenLabel: string;
    lastVerifyDateLabel: string;
    reportOutdatedTitle: string;
    reportSubmittedNote: string;
    reportPlaceholder: string;
    submitReportBtn: string;
    signInToReportBtn: string;
    hospitalBadge: string;
    hospitalTitle: string;
    backToEmergency: string;
    hospitalSearchPlaceholder: string;
    noHospitalsFound: string;
    noHospitalsEmergencyNote: string;
    demoHospitalTag: string;
    verifiedHospitalTag: string;
    sourcePrefix: string;
    mapSubtitle: string;
    mapTitle: string;
    rescuerListBtn: string;
    hospitalListBtn: string;
    mapPrivacyNote: string;
    sightingSubtitle: string;
    sightingIntro: string;
    sightingSignInPrompt: string;
    possibleSpeciesLabel: string;
    possibleSpeciesPlaceholder: string;
    observedAtLabel: string;
    approxLocalityLabel: string;
    approxLocalityPlaceholder: string;
    stateLabel: string;
    statePlaceholder: string;
    habitatTypeLabel: string;
    habitatOptions: Array<{ value: string; label: string }>;
    shortObservationLabel: string;
    shortObservationPlaceholder: string;
    optionalNotesLabel: string;
    optionalNotesPlaceholder: string;
    locationConsentCheckbox: string;
    privateLandmarkPlaceholder: string;
    sightingSuccessNote: string;
    submitSightingBtn: string;
    approvedSightingsTitle: string;
    noSightingsYet: string;
    demoRecordPrefix: string;
    unidentifiedObservation: string;
    approxAreaPrefix: string;
    applySubtitle: string;
    applyTitle: string;
    applyIntro: string;
    applySignInPrompt: string;
    fullNamePlaceholder: string;
    phonePlaceholder: string;
    cityPlaceholder: string;
    stateInputPlaceholder: string;
    serviceAreaPlaceholder: string;
    experiencePlaceholder: string;
    trainingPlaceholder: string;
    orgPlaceholder: string;
    docRefPlaceholder: string;
    appSubmittedNote: string;
    submitAppBtn: string;
    yourAppStatusTitle: string;
    portalTitle: string;
    portalRestrictedNote: string;
    applyVerificationBtn: string;
    portalWorkspaceBadge: string;
    portalHeadingPrefix: string;
    profileAvailabilityTitle: string;
    availOptionAvailable: string;
    availOptionBusy: string;
    availOptionOffline: string;
    citySimplePlaceholder: string;
    serviceAreaSimplePlaceholder: string;
    saveAvailabilityBtn: string;
    updatedInDirectory: string;
    incomingRequestsTitle: string;
    noActiveRequests: string;
    acceptBtn: string;
    markCompletedBtn: string;
    logCaseTitle: string;
    localityPlaceholder: string;
    speciesObservedPlaceholder: string;
    incidentNotesPlaceholder: string;
    saveCaseBtn: string;
    unconfirmedSpecies: string;
    checklistTitle: string;
    checklistItems: Array<{ key: string; label: string }>;
    checklistSopNote: string;
  };
  profile: {
    backToProfile: string;
    savedSpeciesTitle: string;
    noSavedSpecies: string;
    browseEncyclopedia: string;
    openOfflineProfile: string;
    removeBtn: string;
    idHistoryTitle: string;
    signInHistoryNote: string;
    noHistoryYet: string;
    aiPreliminaryRecord: string;
    settingsTitle: string;
    interfaceLangTitle: string;
    interfaceLangDesc: string;
    demoToggleTitle: string;
    demoToggleDesc: string;
    demoEnabledBtn: string;
    liveOnlyBtn: string;
    privacyTitle: string;
    photoPrivacyTitle: string;
    photoPrivacyPara1: string;
    photoPrivacyPara2: string;
    serviceStatusTitle: string;
    firebaseLabel: string;
    firebaseConfiguredPrefix: string;
    firebaseMissing: string;
    geminiLabel: string;
    checkingStatus: string;
    geminiActive: string;
    geminiMissing: string;
    storageLabel: string;
    storageConfigured: string;
    storageMissing: string;
    mapsLabel: string;
    mapsProviderValue: string;
    adminRequiredTitle: string;
    adminRequiredBody: string;
    adminTabs: {
      overview: string;
      rescuers: string;
      hospitals: string;
      sightings: string;
      species: string;
    };
    refreshRecords: string;
    roleProtectedBadge: string;
    adminConsoleTitle: string;
    pendingAppsTitle: string;
    noAppsFound: string;
    phonePrefix: string;
    areaPrefix: string;
    approveBtn: string;
    rejectBtn: string;
    directoryRescuersTitle: string;
    noLiveRescuers: string;
    suspendBtn: string;
    reverifyBtn: string;
    addHospitalTitle: string;
    hospitalNamePlaceholder: string;
    hospitalPhonePlaceholder: string;
    hospitalSourcePlaceholder: string;
    saveHospitalBtn: string;
    liveHospitalsTitle: string;
    moderationQueueTitle: string;
    noPendingSightings: string;
    deletionRequestedSuffix: string;
    deleteBtn: string;
    addSpeciesTitle: string;
    commonNamePlaceholder: string;
    scientificNamePlaceholder: string;
    hindiNamePlaceholder: string;
    speciesSourcePlaceholder: string;
    publishSpeciesBtn: string;
    statsCatalogSpecies: string;
    statsPendingApps: string;
    statsLiveHospitals: string;
    statsPendingSightings: string;
    feedbackReportsTitle: string;
    noOpenFeedback: string;
    statusPrefix: string;
    resolveBtn: string;
    memberFallback: string;
    guestReader: string;
    preferredLangPrefix: string;
    guestSignInHint: string;
    hubSavedSpecies: string;
    hubIdHistory: string;
    hubApplyRescuer: string;
    hubRescuerPortal: string;
    hubSettings: string;
    hubPrivacyAbout: string;
    adminActiveBadge: string;
    adminActiveDesc: string;
    openAdminBtn: string;
    yourSightingsTitle: string;
    deletionRequestedLabel: string;
    requestDeletionBtn: string;
    accountDeletionTitle: string;
    accountDeletionLogged: string;
    accountDeletionDesc: string;
    requestAccountDeletionBtn: string;
    statusWordMap: Record<string, string>;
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
  hospitalSearch: {
    title: string;
    subtitle: string;
    urgentWarningTitle: string;
    urgentWarningBody: string;
    confirmBeforeTravelTitle: string;
    confirmBeforeTravelBody: string;
    useLocationTitle: string;
    useLocationDesc: string;
    useLocationBtn: string;
    locatingBtn: string;
    retryLocationBtn: string;
    locationReadyLabel: string;
    openCoordsMapsBtn: string;
    geoPermissionDenied: string;
    geoUnavailable: string;
    geoTimeout: string;
    geoUnsupported: string;
    manualTitle: string;
    manualDesc: string;
    manualPlaceholder: string;
    manualSearchBtn: string;
    manualReadyPrefix: string;
    openManualMapsBtn: string;
    emptyQueryError: string;
    quickExamplesLabel: string;
    quickExamples: string[];
    offlineNote: string;
    verifiedDirectoryHeading: string;
  };
  pwa: {
    installShort: string;
    installFull: string;
    installIOS: string;
    iosModalTitle: string;
    iosModalDesc: string;
    iosStep1: string;
    iosStep2: string;
    iosStep3: string;
    gotIt: string;
  };
  mapUi: {
    approxLocation: string;
    demoDataPopup: string;
    viewProfile: string;
    openDirections: string;
    ariaLabel: string;
  };
  errorBoundary: {
    title: string;
    defaultFriendly: string;
    reloadBtn: string;
  };
  geo: {
    unsupported: string;
    requesting: string;
    centred: string;
    declined: string;
  };
  systemErrors: {
    signInNoticePrefix: string;
    signInFallback: string;
    syncFailed: string;
    unexpectedServer: string;
    serverHttpError: string;
    identifyFailed: string;
    pleaseSignIn: string;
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
    projectBy: 'A Project by Untamed Chronicles (Rahul Mishra)',
    nav: {
      home: 'Home',
      identify: 'Identify',
      explore: 'Explore',
      rescue: 'Rescue',
      profile: 'Profile',
      emergency: 'Snakebite Emergency',
      emergencyCompact: 'SOS',
      safety: 'Safety Centre',
      academy: 'Academy',
      myths: 'Myth Buster',
      signIn: 'Sign In',
    },
    socials: {
      sectionTitle: 'Creator, Wildlife Community & Contact',
      sectionSubtitle: 'Follow Untamed Chronicles for ethical wildlife storytelling or reach out directly regarding SarpaSaathi.',
      personalInstagram: 'Personal Instagram',
      wildlifeInstagram: 'Wildlife Page (Untamed Chronicles)',
      contactLabel: 'Direct Contact',
      callContactAria: 'Call Rahul Mishra at +91 9205842242',
      personalHandle: '@rahulmishra_45',
      wildlifeHandle: '@untamed_chronicless',
      phoneDisplay: '+91 9205842242',
    },
    contactUs: {
      title: 'Contact Us',
      intro: 'For questions, suggestions, feedback or wildlife conservation collaborations, feel free to connect with us.',
      instagramLabel: 'Instagram',
      instagramHandle: '@untamed_chronicless',
      visitProfile: 'Visit Profile',
      instagramAria: 'Open Untamed Chronicles Instagram profile (@untamed_chronicless)',
      phoneLabel: 'Phone',
      phoneDisplay: '+91 9205842242',
      tapToCall: 'Tap to call',
      callAria: 'Call +91 9205842242',
    },
    footer: {
      rescuerHospitalMap: 'Rescuer & Hospital Map',
      applyAsRescuer: 'Apply as Rescuer',
      privacyPolicy: 'Privacy & Scientific Policy',
      onboarding: 'Onboarding',
    },
    welcome: {
      safetyFirstTitle: 'Safety First',
      safetyFirstBody: 'Observe from a safe distance. Never approach, corner, or handle wild snakes.',
      verifiedCareTitle: 'Verified Care',
      verifiedCareBody: 'Offline snakebite first-aid, verified wildlife rescuers, and fact-checked Indian species guides.',
      enterApp: 'Enter SarpaSaathi',
      offlineFirstAidNote: 'All emergency first-aid guidance works offline without sign-in.',
      heroAlt: 'Peaceful Green Vine Snake resting on a mossy branch in an Indian forest',
    },
    home: {
      heroSupport: 'Discover the world of snakes. Stay informed, stay safe and help protect wildlife.',
      noSignInRequired: 'No sign-in required',
      identifyTitle: 'Identify a Snake',
      identifyDesc: 'Found a snake? Upload a photograph for a preliminary AI-assisted identification.',
      emergencyTitle: 'Snakebite Emergency',
      emergencyDesc: 'Know what to do in an emergency. Get immediate first-aid guidance.',
      rescuerTitle: 'Find a Rescuer',
      rescuerDesc: 'Connect with a verified local snake rescuer or forest helpline.',
      exploreTitle: 'Explore Indian Snakes',
      exploreDesc: 'Discover the snakes that share our environment.',
      learnTitle: 'Learn About Snakes',
      learnDesc: 'Understand snake behaviour, anatomy, habitats and conservation.',
      sightingTitle: 'Report a Sighting',
      sightingDesc: 'Contribute responsibly to snake awareness and research.',
      featuredSnake: 'Featured Snake of the Week',
      readSpeciesProfile: 'Read Species Profile',
      safetyTipTitle: 'Coexistence Safety Guidance',
      safetyTipBody:
        'Keep outdoor surroundings free of clutter and rodents, use a bright torch when walking at night, and check footwear before wearing it.',
      conservationUpdates: 'Conservation & Awareness Notes',
      educationalFacts: 'Verified Ecological Facts',
      quickEmergency: 'Open Snakebite First Aid',
      factsList: [
        'India hosts over 300 described snake species; only a small proportion are medically significant to humans.',
        'Non-venomous snakes such as the Common Indian Rat Snake (Ptyas mucosa) regulate agricultural rodent populations naturally.',
        'Snakes lack external eardrums and detect low-frequency ground vibrations rather than airborne music.',
      ],
      factsSources: 'Sources: Zoological Survey of India (ZSI) · Whitaker & Captain (2004)',
      conservationList: [
        'All native Indian snake species receive legal protection under India’s Wildlife (Protection) Act, 1972 (as amended).',
        'Keeping residential surroundings free of rodent attractants and calling trained rescuers avoids conflict for both people and wildlife.',
        'Citizen sighting records on SarpaSaathi never expose exact residential locations or sensitive species coordinates publicly.',
      ],
      applyVerifiedRescuer: 'Apply as a Verified Rescuer',
      scientificDataPolicy: 'Scientific Data Policy',
    },
    identify: {
      safetyTitle: 'Safety First Before Capturing Any Image',
      safetyBanner:
        'Observe from a safe distance. Never approach, touch, corner, capture or disturb a snake to obtain a photograph. Your safety comes first.',
      noApproachWarning:
        'Do not attempt to take a photograph if doing so would bring you closer to the snake. Only use zoom from a secure position.',
      openCamera: 'Open Camera',
      closeCamera: 'Close Camera',
      capturePhoto: 'Capture Photograph',
      uploadGallery: 'Upload from Gallery',
      preparingImage: 'Preparing image...',
      acceptedFormatsNote:
        'Accepted formats: JPEG, PNG, WebP (and HEIC/HEIF where supported by your browser; automatically resized up to 5 MB). Photographs are analyzed via our secure server endpoint and are not retained permanently unless you choose to save a sighting.',
      capturedPhotoLabel: 'Captured photograph',
      retake: 'Choose Another Photo',
      submitIdentify: 'Run Preliminary Identification',
      analyzingTitle: 'Reviewing Visual Characteristics',
      analyzingDesc:
        'Checking visible body proportions, pattern cues, and safety precautions via server-side analysis...',
      preliminaryLabel: 'AI-assisted preliminary identification — not an expert-confirmed identification.',
      aiVsVerifiedNote: 'AI preliminary suggestions are clearly separated from verified scientific database records below.',
      dangerWarning:
        'Treat the snake as potentially dangerous. Keep your distance and contact a trained rescuer.',
      uncertainTitle: 'Identification Uncertain',
      uncertainDesc:
        'The photograph does not provide enough clear evidence for a reliable preliminary match. Do not guess or approach the animal.',
      tryAnotherPhoto: 'Try Another Existing Photograph',
      findNearestRescuer: 'Open Verified Rescuer Directory',
      wasHelpful: 'Was this preliminary identification helpful?',
      reportIncorrect: 'Report Incorrect Result',
      backToSummary: 'Back to Identification Summary',
      uncertaintyAlternativesTitle: 'Identification Uncertainty & Look-Alike Alternatives',
      confidenceLevelPrefix: 'Confidence level:',
      possibleAlternativesTitle: 'Possible Alternative Species',
      noAlternativesNote: 'No specific alternative candidates were listed. Treat the animal cautiously from a distance.',
      viewVerifiedProfile: 'View Verified Profile',
      modelPrefix: 'Model:',
      noImagePreview: 'No image preview',
      commonNameBadge: 'Common Name · Preliminary Suggestion',
      scientificNameLabel: 'Scientific name:',
      familyLabel: 'Family:',
      genusLabel: 'Genus:',
      venomStatusLabel: 'Venomous / Non-Venomous Status',
      possibleIdUncertaintyLabel: 'Possible Identification & Uncertainty',
      uncertaintyAssessmentLabel: 'Uncertainty Assessment',
      safetyPrecautionsLabel: 'Safety Precautions',
      viewAlternativesBtn: 'View Alternatives & Uncertainty',
      detailedNotesBadge: 'Detailed Species Profile Notes (AI Preliminary)',
      morphologyHeading: 'Morphology, Distribution & Ecology',
      physicalCharacteristicsLabel: 'Physical Characteristics',
      habitatDistributionLabel: 'Habitat & Geographical Distribution',
      dietBehaviourLabel: 'Diet & Behaviour',
      inconclusivePhysical: 'Inconclusive from this photograph — clear species-level traits could not be confirmed.',
      inconclusiveHabitat: 'Inconclusive from this photograph — distribution could not be confirmed.',
      inconclusiveDiet: 'Inconclusive from this photograph — diet and behaviour could not be confirmed.',
      verifiedDbMatchBadge: 'Verified Scientific Database Reference (Matched by Binomial Name)',
      openFullProfile: 'Open Full 20-Point Species Profile',
      distributionInIndiaLabel: 'Distribution in India',
      habitatBehaviourLabel: 'Habitat & Behaviour',
      similarSpeciesLabel: 'Similar-Looking Species',
      feedbackLogged: 'Thank you. Feedback logged for review (not treated as species confirmation).',
      yesHelpful: 'Yes, Helpful',
      signInPrompt: 'Sign in with Google from your Profile to save identification history and submit feedback.',
      reportPlaceholder: 'Describe why this preliminary match looked inaccurate (location, markings, etc.)',
      submitReportBtn: 'Submit Feedback for Admin Review',
      signInToFeedback: 'Sign in to submit feedback.',
      unableSendReport: 'Unable to send report.',
      offlineTitle: 'Offline — AI Identification Unavailable',
      cameraNotSupported: 'Camera API is not supported in this browser. Please use gallery upload below.',
      cameraPermissionDenied:
        'Camera permission was denied or unavailable. Please allow camera access in your browser settings or upload an existing photograph from your device.',
      cameraHttpsRequired:
        'Live camera access requires a secure HTTPS connection. Please open SarpaSaathi over HTTPS or upload an existing photograph from your gallery.',
      cameraNotFound:
        'No camera hardware was detected on this device. Please upload an existing photograph from your gallery.',
      cameraHardwareError:
        'Could not start the camera. Another app may be using it or a hardware error occurred. Please close other camera apps or upload a photo from your gallery.',
      cameraAutoplayBlocked:
        'Your browser paused the live camera preview. Tap "Tap to Start Preview" below or upload a photo from your gallery.',
      cameraStarting: 'Starting camera preview...',
      cameraTapToPlay: 'Tap to Start Preview',
      captureFrameFailed: 'Failed to capture frame.',
      unableProcessImage: 'Unable to process selected image.',
      confidenceLabels: {
        'Higher confidence': 'Higher confidence',
        'Moderate confidence': 'Moderate confidence',
        'Low confidence': 'Low confidence',
        Unidentifiable: 'Unidentifiable',
      },
      medicalLabels: {
        'Medically significant': 'Medically significant',
        'Venomous (non-Big-Four)': 'Venomous (non-Big-Four)',
        'Non-venomous': 'Non-venomous',
        'Uncertain / Treat with caution': 'Uncertain / Treat with caution',
      },
    },
    explore: {
      badge: 'Verified Scientific Field Guide · Whole Body, Scales, Eyes & Tail Plates',
      description:
        'Inspect every Indian snake species across four diagnostic views — whole body, dorsal scales, eyes & head shields, and tail anatomy — based on IUCN and Zoological Survey of India references.',
      searchPlaceholder: 'Search common, Hindi, or scientific name...',
      allRegions: 'All Indian Regions',
      allHabitats: 'All Habitats',
      inspectAll: 'Inspect All:',
      parts: {
        wholeBody: { label: 'Whole Body', short: 'Body' },
        scales: { label: 'Scales', short: 'Scales' },
        eyes: { label: 'Eyes & Head', short: 'Eyes' },
        tail: { label: 'Tail', short: 'Tail' },
      },
      categoryLabels: {
        all: 'All Species',
        medically_significant: 'Medically Significant',
        non_venomous: 'Non-Venomous',
        other_venomous: 'Other Venomous',
        sea_snake: 'Sea Snakes',
        rare_threatened: 'Regional & Endemic',
      },
      noMatch: 'No species match your current filters. Try clearing the habitat or region selection.',
      medicallySignificant: 'Medically Significant',
      readFullProfile: 'Read Full Profile',
      backToEncyclopedia: 'Back to Encyclopedia',
      savedOffline: 'Saved Offline',
      saveSpecies: 'Save Species',
      findRescuer: 'Find a Rescuer',
      verifiedScientificContent: 'Verified Scientific Content',
      adminManagedRecord: 'Administrator-Managed Record',
      medSigWarningTitle: 'Medically Significant Species:',
      medSigWarningBody: 'Keep your distance at all times. Never attempt to catch, handle, or kill this snake.',
      diagnosticPlatesHeading: 'Diagnostic Identification Plates',
      diagnosticPlatesHint: 'Whole Body · Scales · Eyes & Head · Tail (click any plate to enlarge)',
      verifiedReferenceSourcesHeading: '20. Verified Reference Sources',
      infoNotVerified: 'Information not yet verified.',
      fields: {
        commonName: 'Common Name',
        scientificName: 'Scientific Name',
        hindiRegionalNames: 'Hindi & Regional Names',
        taxonomicFamily: 'Taxonomic Family',
        identificationCharacteristics: 'Identification Characteristics',
        bodyShapeSize: 'Body Shape & Approximate Adult Size',
        scaleCharacteristics: 'Scale Characteristics',
        colourVariation: 'Colour Variation',
        distributionIndia: 'Geographic Distribution in India',
        habitat: 'Habitat',
        activityPatterns: 'Activity Patterns',
        diet: 'Diet',
        behaviour: 'Behaviour',
        reproduction: 'Reproduction',
        ecologicalRole: 'Ecological Role',
        conservationStatusSource: 'Conservation Status & Source',
        medicalSignificance: 'Medical Significance',
        safetyPrecautions: 'Safety Precautions',
        similarLookingSpecies: 'Similar-Looking Species',
      },
    },
    education: {
      safetySubtitle: 'Public Safety & Coexistence',
      safetyIntro: 'Clear, practical guidance for Indian homes, farms, children, and pets.',
      sourceLabel: 'Source:',
      needRescuerTitle: 'Need a trained professional right now?',
      needRescuerBody: 'Never try to capture or move a snake yourself.',
      mythsSubtitle: 'Science vs Misconceptions',
      mythsIntro: 'Evidence-based answers to common Indian myths about snakes.',
      mythVerdictPrefix: 'Myth · Verdict:',
      verdictLabels: {
        False: 'False',
        'Partially True': 'Partially True',
        True: 'True',
      },
      factPrefix: 'Fact:',
      backToAcademy: 'Back to Learning Academy',
      keyTakeawayPrefix: 'Key Takeaway:',
      referencePrefix: 'Reference:',
      lessonCompleted: 'Lesson Completed',
      markLessonComplete: 'Mark Lesson Complete',
      assessmentTitle: 'SarpaSaathi Conservation & Safety Assessment',
      assessmentIntro: 'Score 75% or higher across all questions to earn your verified completion record.',
      scorePrefix: 'Score:',
      assessmentPassed: 'Assessment Passed',
      assessmentRetry: 'Review lessons and try again',
      certificateIssuedNote: 'Certificate of Coexistence Awareness recorded on your profile.',
      answeredProgress: 'Answered',
      retakeQuiz: 'Retake Quiz',
      submitAssessment: 'Submit Assessment',
      academySubtitle: 'Fact-Checked Herpetology Education',
      academyTitle: 'Snake Learning Academy',
      academyIntro:
        'Explore snake anatomy, sensory biology, ecological roles, and conservation. Complete all lessons and pass the assessment to earn your awareness certificate.',
      lessonsCompletedLabel: 'Lessons Completed:',
      bestQuizScoreLabel: 'Best Quiz Score:',
      takeAssessmentBtn: 'Take Assessment Quiz',
      certificateTitle: 'Certificate of Snake Coexistence Awareness Issued',
      certificateSub: 'Awarded after passing the SarpaSaathi assessment',
      completedBadge: 'Completed',
      reviewLesson: 'Review Lesson',
      startLesson: 'Start Lesson',
      levelLabels: {
        beginner: 'BEGINNER',
        intermediate: 'INTERMEDIATE',
      },
    },
    rescue: {
      directorySubtitle: 'Government Forest Helplines & Verified Rescue NGOs',
      directoryTitle: 'Snake & Wildlife Rescue Directory',
      fullMap: 'Full Map',
      applyAsRescuer: 'Apply as Rescuer',
      safetyNoticeTitle: 'Keep a safe distance first — do not attempt to catch or handle the snake.',
      safetyNoticeBody:
        'Below are verified Government Forest Department helplines, official emergency/crime reporting numbers, and regional NGO rescue services. NGO rescue units operate only in their listed service areas and do not cover all Indian states.',
      searchPlaceholder: 'Search by organisation, state, city, or phone number...',
      filterAll: 'All Contacts',
      filterGov: 'Government Helplines',
      filterNgo: 'NGO Rescue Services',
      noFilterMatchTitle: 'No contacts match this search filter.',
      noFilterMatchBody:
        'Clear your search or select “All Contacts” to view National Forest Helpline (1926), UP Forest Department, Wildlife SOS regional numbers, and emergency contacts.',
      govSectionTitle: 'Government Forest & Emergency Helplines',
      govSectionNote: 'Public Statutory & Official Numbers',
      ngoSectionTitle: 'NGO Wildlife Rescue Organisations',
      ngoSectionNote: 'Regional Coverage Only (Specific Cities / States)',
      localRescuersTitle: 'Verified Local Wildlife Rescuers',
      localRescuersNote: 'Administrator-Approved Directory',
      verifiedSource: 'Verified Source',
      requiresVerification: 'Requires Verification',
      serviceAreaLabel: 'Service Area:',
      purposeLabel: 'Purpose:',
      verificationNoticeLabel: 'Verification Notice:',
      callNow: 'Call Now',
      lastVerifiedLabel: 'Last Verified:',
      officialSourceLabel: 'Official Source:',
      openProfile: 'Open Profile',
      verifiedRescuerLabel: 'Verified Rescuer',
      availabilityLabels: {
        available: 'Available',
        busy: 'Busy',
        offline: 'Offline',
      },
      liveVerifiedOnlyTitle: 'Showing Live Verified Records Only',
      liveVerifiedOnlyBody:
        'Only administrator-verified public directory entries are displayed. Sample demo records are hidden.',
      hideDemoSamples: 'Hide Demo Samples',
      previewDemoSamples: 'Preview Demo Samples',
      voluntaryLocationTitle: 'Voluntary Location Access',
      voluntaryLocationBody:
        'Location is optional and only used in your browser to centre the map near you. Search by city, district, state, or PIN code works without sharing location.',
      updateLocationBtn: 'Update My Location',
      shareLocationBtn: 'Share Approximate Location',
      backToDirectory: 'Back to Rescuer Directory',
      demoBannerFull:
        'DEMO DATA — This is a sample placeholder record for development testing, not a real person or live phone number.',
      demoSampleRecord: 'DEMO SAMPLE RECORD',
      demoNumberPrefix: 'Demo Number:',
      contactNumberLabel: 'Contact Number',
      expQualLabel: 'Experience & Qualifications',
      yearsSuffix: 'years',
      languagesSpokenLabel: 'Languages Spoken',
      lastVerifyDateLabel: 'Last Verification Date',
      reportOutdatedTitle: 'Report Incorrect or Outdated Contact Details',
      reportSubmittedNote: 'Report submitted to administrators for review.',
      reportPlaceholder: 'Describe what needs correction...',
      submitReportBtn: 'Submit Report',
      signInToReportBtn: 'Sign in to Report',
      hospitalBadge: 'Nearby Hospitals · Official Google Maps Search',
      hospitalTitle: 'Nearby Hospitals Search',
      backToEmergency: 'Back to Emergency First Aid',
      hospitalSearchPlaceholder: 'Filter verified hospital listings by city, district, or state...',
      noHospitalsFound: 'No verified live hospital records match this search yet.',
      noHospitalsEmergencyNote:
        'In a snakebite emergency, call 112 / 108 immediately or use the Google Maps search above to locate nearby hospitals.',
      demoHospitalTag: 'DEMO DATA — Sample Placeholder',
      verifiedHospitalTag: 'Verified Hospital Record',
      sourcePrefix: 'Source:',
      mapSubtitle: 'OpenStreetMap & Leaflet',
      mapTitle: 'Verified Rescuers & Facilities Map',
      rescuerListBtn: 'Rescuer List',
      hospitalListBtn: 'Nearby Hospitals',
      mapPrivacyNote:
        'Map markers represent verified listings (or clearly labelled DEMO DATA when demo preview is enabled). Citizen sighting coordinates are never exposed on public maps.',
      sightingSubtitle: 'Responsible Citizen Science',
      sightingIntro:
        'Submit observations safely from a distance. Never upload photographs showing anyone handling or restraining a snake. Exact locations are never displayed publicly.',
      sightingSignInPrompt: 'Please sign in with Google to submit a moderated wildlife sighting record.',
      possibleSpeciesLabel: 'Possible Species (Optional)',
      possibleSpeciesPlaceholder: 'e.g., Indian Rat Snake or Uncertain',
      observedAtLabel: 'Date & Time of Observation *',
      approxLocalityLabel: 'Approximate Locality / Town *',
      approxLocalityPlaceholder: 'Town / Taluka / Ward (no house no.)',
      stateLabel: 'State *',
      statePlaceholder: 'e.g., Maharashtra',
      habitatTypeLabel: 'Habitat Type *',
      habitatOptions: [
        { value: 'Agricultural edge', label: 'Agricultural edge' },
        { value: 'Forest / Scrubland', label: 'Forest / Scrubland' },
        { value: 'Wetland / Pond', label: 'Wetland / Pond' },
        { value: 'Garden / Peri-urban', label: 'Garden / Peri-urban' },
        { value: 'Rocky terrain', label: 'Rocky terrain' },
      ],
      shortObservationLabel: 'Short Observation *',
      shortObservationPlaceholder: 'Describe natural behaviour observed from a safe distance...',
      optionalNotesLabel: 'Optional Notes',
      optionalNotesPlaceholder: 'Weather, approximate size, etc.',
      locationConsentCheckbox:
        'I consent to share private location details strictly with verified conservation administrators (never published publicly).',
      privateLandmarkPlaceholder: 'Private landmark or coordinates note for admins only',
      sightingSuccessNote:
        'Sighting submitted for administrator moderation. Approved records only display the approximate geographic area.',
      submitSightingBtn: 'Submit Sighting for Moderation',
      approvedSightingsTitle: 'Approved Conservation Observations (Approximate Areas Only)',
      noSightingsYet: 'No moderated public sightings to display yet.',
      demoRecordPrefix: 'DEMO RECORD · ',
      unidentifiedObservation: 'Unidentified snake observation',
      approxAreaPrefix: 'Approximate Area:',
      applySubtitle: 'Verification Workflow',
      applyTitle: 'Apply as a Verified Wildlife Rescuer',
      applyIntro:
        'All applications remain pending until reviewed and approved by a SarpaSaathi administrator. Only verified rescuers appear in the public directory.',
      applySignInPrompt: 'Sign in with Google to submit a rescuer verification application.',
      fullNamePlaceholder: 'Full Name *',
      phonePlaceholder: 'Contact Phone Number *',
      cityPlaceholder: 'City / District *',
      stateInputPlaceholder: 'State *',
      serviceAreaPlaceholder: 'Service Area / Zones Covered *',
      experiencePlaceholder: 'Wildlife rescue experience & years active *',
      trainingPlaceholder: 'Relevant Training / Forest Dept. Permit / NGO Affiliation',
      orgPlaceholder: 'Organisation Name (if applicable)',
      docRefPlaceholder: 'Credential / Document Reference ID or URL',
      appSubmittedNote: 'Application submitted! Status is currently pending administrator verification.',
      submitAppBtn: 'Submit Verification Application',
      yourAppStatusTitle: 'Your Application Status',
      portalTitle: 'Professional Rescuer Portal',
      portalRestrictedNote:
        'Access is restricted to authenticated wildlife rescuers approved by a SarpaSaathi administrator.',
      applyVerificationBtn: 'Apply for Rescuer Verification',
      portalWorkspaceBadge: 'Verified Rescuer Workspace',
      portalHeadingPrefix: 'Rescuer Portal —',
      profileAvailabilityTitle: 'Profile & Availability Management',
      availOptionAvailable: 'Available',
      availOptionBusy: 'On Active Call / Busy',
      availOptionOffline: 'Offline',
      citySimplePlaceholder: 'City',
      serviceAreaSimplePlaceholder: 'Service Area',
      saveAvailabilityBtn: 'Save Availability',
      updatedInDirectory: 'Updated in directory.',
      incomingRequestsTitle: 'Incoming Rescue Requests',
      noActiveRequests: 'No active rescue requests assigned.',
      acceptBtn: 'Accept',
      markCompletedBtn: 'Mark Completed',
      logCaseTitle: 'Log Rescue Case Record',
      localityPlaceholder: 'Locality / Area',
      speciesObservedPlaceholder: 'Species Observed (optional)',
      incidentNotesPlaceholder: 'Incident & relocation notes (per Forest Dept. protocol)',
      saveCaseBtn: 'Save Case Record',
      unconfirmedSpecies: 'Unconfirmed',
      checklistTitle: 'Rescuer Readiness Checklist',
      checklistItems: [
        { key: 'hook', label: 'Standard non-injurious snake hook & containment tube' },
        { key: 'bag', label: 'Breathable double-stitched cotton rescue bag / ventilated bin' },
        { key: 'torch', label: 'High-lumen headlamp / torch & protective boots' },
        { key: 'firstaid', label: 'Emergency trauma splint & nearest hospital contact list' },
        { key: 'gloves', label: 'Heavy protective gloves & Forest Dept. authorisation ID' },
      ],
      checklistSopNote:
        'Follow official MoEFCC / State Forest Department Snakebite & Rescue Standard Operating Procedures for humane relocation and zero public display.',
    },
    profile: {
      backToProfile: 'Back to Profile',
      savedSpeciesTitle: 'Saved Species (Available Offline)',
      noSavedSpecies: 'You haven’t saved any snake species yet.',
      browseEncyclopedia: 'Browse Encyclopedia',
      openOfflineProfile: 'Open Offline Profile',
      removeBtn: 'Remove',
      idHistoryTitle: 'Preliminary Identification History',
      signInHistoryNote: 'Sign in with Google to view your saved identification history.',
      noHistoryYet: 'No saved preliminary identifications yet.',
      aiPreliminaryRecord: 'AI Preliminary Record',
      settingsTitle: 'Settings & Language',
      interfaceLangTitle: 'Interface Language',
      interfaceLangDesc: 'English and Hindi are currently supported; scientific binomial names remain unchanged.',
      demoToggleTitle: 'Development Demo Sample Data',
      demoToggleDesc:
        'Toggle whether clearly marked DEMO DATA sample sightings are displayed alongside verified live records.',
      demoEnabledBtn: 'Demo Samples Enabled',
      liveOnlyBtn: 'Live Verified Only',
      privacyTitle: 'Privacy, Scientific Policy & Contact',
      photoPrivacyTitle: 'Photo & Location Privacy',
      photoPrivacyPara1:
        'Photographs submitted to the preliminary AI identifier are compressed in your browser, sent to the server endpoint for immediate inference, and are not stored on our server filesystem. Only text summaries of preliminary identifications are saved to your account history when you are signed in.',
      photoPrivacyPara2:
        'Citizen sightings never display exact residential addresses or sensitive species GPS coordinates publicly. Only the approximate town/area and habitat type are shown after administrator moderation.',
      serviceStatusTitle: 'Service Configuration Status',
      firebaseLabel: 'Firebase Project & Firestore',
      firebaseConfiguredPrefix: 'Configured',
      firebaseMissing: 'Missing configuration',
      geminiLabel: 'Server-Side Gemini AI Endpoint',
      checkingStatus: 'Checking...',
      geminiActive: 'Configured (GEMINI_API_KEY active on server)',
      geminiMissing: 'Not configured (Set GEMINI_API_KEY)',
      storageLabel: 'Firebase Storage',
      storageConfigured: 'Bucket configured',
      storageMissing: 'Not configured',
      mapsLabel: 'Maps Provider',
      mapsProviderValue: 'Leaflet + OpenStreetMap (no API key required)',
      adminRequiredTitle: 'Administrator Access Required',
      adminRequiredBody:
        'This console is restricted to verified SarpaSaathi administrators enforced by Firestore security rules.',
      adminTabs: {
        overview: 'Overview & Feedback',
        rescuers: 'Rescuers',
        hospitals: 'Hospitals',
        sightings: 'Sightings',
        species: 'Species',
      },
      refreshRecords: 'Refresh Records',
      roleProtectedBadge: 'Role-Protected Administration',
      adminConsoleTitle: 'SarpaSaathi Admin Console',
      pendingAppsTitle: 'Pending & Past Rescuer Applications',
      noAppsFound: 'No rescuer applications found.',
      phonePrefix: 'Phone:',
      areaPrefix: 'Area:',
      approveBtn: 'Approve',
      rejectBtn: 'Reject',
      directoryRescuersTitle: 'Directory Rescuers',
      noLiveRescuers: 'No live rescuers in Firestore yet.',
      suspendBtn: 'Suspend',
      reverifyBtn: 'Re-verify',
      addHospitalTitle: 'Add Verified Hospital Record',
      hospitalNamePlaceholder: 'Hospital Name *',
      hospitalPhonePlaceholder: 'Verified Hospital Desk Phone',
      hospitalSourcePlaceholder: 'Authoritative Source (e.g. State Health Portal) *',
      saveHospitalBtn: 'Save Verified Hospital',
      liveHospitalsTitle: 'Live Hospitals',
      moderationQueueTitle: 'Citizen Sighting Moderation Queue',
      noPendingSightings: 'No submitted sightings in moderation queue.',
      deletionRequestedSuffix: '(Deletion Requested)',
      deleteBtn: 'Delete',
      addSpeciesTitle: 'Add Verified Species Entry to Encyclopedia',
      commonNamePlaceholder: 'Common Name *',
      scientificNamePlaceholder: 'Scientific Binomial Name *',
      hindiNamePlaceholder: 'Hindi Name',
      speciesSourcePlaceholder: 'Authoritative Reference Source (IUCN / ZSI) *',
      publishSpeciesBtn: 'Publish Verified Species',
      statsCatalogSpecies: 'Catalog Species',
      statsPendingApps: 'Pending Rescuer Apps',
      statsLiveHospitals: 'Live Hospitals',
      statsPendingSightings: 'Pending Sightings',
      feedbackReportsTitle: 'AI Feedback & Directory Error Reports',
      noOpenFeedback: 'No open feedback items.',
      statusPrefix: 'Status:',
      resolveBtn: 'Resolve',
      memberFallback: 'SarpaSaathi Member',
      guestReader: 'Guest Conservation Reader',
      preferredLangPrefix: 'Preferred Language:',
      guestSignInHint:
        'Sign in with Google to sync saved species, learning progress, sightings, and identification history.',
      hubSavedSpecies: 'Saved Species',
      hubIdHistory: 'Identification History',
      hubApplyRescuer: 'Apply as Verified Rescuer',
      hubRescuerPortal: 'Professional Rescuer Portal',
      hubSettings: 'Settings & Language',
      hubPrivacyAbout: 'Privacy, Policy & Contact',
      adminActiveBadge: 'Administrator Access Active',
      adminActiveDesc: 'Manage rescuer verification, species records, hospitals, and sighting moderation.',
      openAdminBtn: 'Open Admin Dashboard',
      yourSightingsTitle: 'Your Submitted Sightings',
      deletionRequestedLabel: 'Deletion requested',
      requestDeletionBtn: 'Request Deletion',
      accountDeletionTitle: 'Account & Data Deletion Request',
      accountDeletionLogged: 'Your account deletion request has been logged for administrator processing.',
      accountDeletionDesc: 'You can request deletion of your profile and stored personal data at any time.',
      requestAccountDeletionBtn: 'Request Account Deletion',
      statusWordMap: {
        pending: 'Pending',
        approved: 'Approved',
        rejected: 'Rejected',
        verified: 'Verified',
        suspended: 'Suspended',
        open: 'Open',
        resolved: 'Resolved',
        reviewed: 'Reviewed',
        accepted: 'Accepted',
        completed: 'Completed',
        cancelled: 'Cancelled',
        dispatched: 'Dispatched',
        rescued_relocated: 'Rescued & Relocated',
        unlocated: 'Unlocated',
        closed: 'Closed',
      },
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
    hospitalSearch: {
      title: 'Nearby Hospitals Search (Google Maps)',
      subtitle:
        'Find hospitals near your current location or search across any Indian city, town, area, or PIN code via Google Maps.',
      urgentWarningTitle: 'Urgent Medical Warning:',
      urgentWarningBody:
        'Suspected snakebite requires immediate medical attention. Do NOT delay seeking emergency care or calling 112 / 108 to use this app.',
      confirmBeforeTravelTitle: 'Confirm Before Travelling:',
      confirmBeforeTravelBody:
        'SarpaSaathi does not claim or guarantee snakebite anti-venom (ASV) availability at hospitals shown on Google Maps. Call the hospital directly to confirm emergency and snakebite treatment availability before travelling.',
      useLocationTitle: 'Use Your Current Location',
      useLocationDesc:
        'Browser location permission is requested only when you tap the button below.',
      useLocationBtn: 'Use My Current Location',
      locatingBtn: 'Getting your location...',
      retryLocationBtn: 'Update Current Location',
      locationReadyLabel: 'Coordinates obtained',
      openCoordsMapsBtn: 'Open Nearby Hospitals in Google Maps',
      geoPermissionDenied:
        'Location permission was denied. Please use the manual search below to enter your city, area, or PIN code.',
      geoUnavailable:
        'Your current location is unavailable right now. Please enter your city, area, or PIN code manually below.',
      geoTimeout:
        'Location request timed out. Please try again or enter your city, area, or PIN code manually below.',
      geoUnsupported:
        'Geolocation is not supported in this browser. Please enter your city, area, or PIN code manually below.',
      manualTitle: 'Manual Location Search (All India)',
      manualDesc:
        'Enter any Indian city, locality, or 6-digit PIN code (for example: Dehradun, Greater Noida, or 248001).',
      manualPlaceholder: 'Enter city, area, or PIN code (e.g. Dehradun, Greater Noida)',
      manualSearchBtn: 'Search Hospitals on Google Maps',
      manualReadyPrefix: 'Google Maps hospital search link ready for:',
      openManualMapsBtn: 'Open Hospitals in Google Maps',
      emptyQueryError:
        'Please enter a city, area, or PIN code (for example: Dehradun or Greater Noida) before searching.',
      quickExamplesLabel: 'Quick examples:',
      quickExamples: ['Dehradun', 'Greater Noida', 'New Delhi', 'Lucknow'],
      offlineNote:
        'Internet connectivity is needed to view Google Maps results. In an emergency, call 112 / 108 immediately.',
      verifiedDirectoryHeading: 'Independently Verified Hospital Records',
    },
    pwa: {
      installShort: 'Install',
      installFull: 'Install App',
      installIOS: 'Install on iOS',
      iosModalTitle: 'Install SarpaSaathi on iPhone / iPad',
      iosModalDesc:
        'Install SarpaSaathi for quick offline access to snakebite emergency instructions and saved species:',
      iosStep1: 'Tap the Share icon in the Safari toolbar.',
      iosStep2: 'Scroll down and choose Add to Home Screen.',
      iosStep3: 'Tap Add in the top right corner.',
      gotIt: 'Got it',
    },
    mapUi: {
      approxLocation: 'Your Approximate Location',
      demoDataPopup: 'DEMO DATA — Sample placeholder only',
      viewProfile: 'View Profile',
      openDirections: 'Open Directions',
      ariaLabel: 'Interactive OpenStreetMap showing verified rescuers and hospitals',
    },
    errorBoundary: {
      title: 'SarpaSaathi Recovery View',
      defaultFriendly: 'Something went wrong while loading this section.',
      reloadBtn: 'Reload Application',
    },
    geo: {
      unsupported: 'Geolocation is not supported in this browser. Use text search instead.',
      requesting: 'Requesting browser location...',
      centred: 'Map centred using your approximate browser location.',
      declined: 'Location permission declined. You can continue using city/PIN search.',
    },
    systemErrors: {
      signInNoticePrefix: 'Sign-in notice:',
      signInFallback: 'Unable to complete Google sign-in. Ensure popups are allowed for this window.',
      syncFailed: 'Unable to sync account workspace.',
      unexpectedServer: 'Received an unexpected response from the identification server.',
      serverHttpError: 'Identification service returned HTTP error. Please try again.',
      identifyFailed: 'Identification failed. Keep a safe distance and contact a verified rescuer.',
      pleaseSignIn: 'Please sign in first.',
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
        'These placeholder records are clearly marked DEMO DATA and are not live sightings or contact numbers.',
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
    projectBy: 'Untamed Chronicles द्वारा एक परियोजना (Rahul Mishra)',
    nav: {
      home: 'होम',
      identify: 'पहचान',
      explore: 'जानें',
      rescue: 'रेस्क्यू',
      profile: 'प्रोफ़ाइल',
      emergency: 'सर्पदंश आपातकाल',
      emergencyCompact: 'SOS',
      safety: 'सुरक्षा केंद्र',
      academy: 'अकादमी',
      myths: 'मिथक बनाम सच',
      signIn: 'साइन इन',
    },
    socials: {
      sectionTitle: 'निर्माता, वन्यजीव समुदाय और संपर्क',
      sectionSubtitle:
        'वन्यजीव संरक्षण से जुड़ी कहानियों के लिए Untamed Chronicles से जुड़ें या SarpaSaathi के संबंध में सीधे संपर्क करें।',
      personalInstagram: 'व्यक्तिगत इंस्टाग्राम',
      wildlifeInstagram: 'वन्यजीव पेज (Untamed Chronicles)',
      contactLabel: 'संपर्क नंबर',
      callContactAria: 'Rahul Mishra को +91 9205842242 पर कॉल करें',
      personalHandle: '@rahulmishra_45',
      wildlifeHandle: '@untamed_chronicless',
      phoneDisplay: '+91 9205842242',
    },
    contactUs: {
      title: 'हमसे संपर्क करें',
      intro: 'सवालों, सुझावों, प्रतिक्रिया या वन्यजीव संरक्षण सहयोग के लिए हमसे बेझिझक जुड़ें।',
      instagramLabel: 'इंस्टाग्राम',
      instagramHandle: '@untamed_chronicless',
      visitProfile: 'प्रोफ़ाइल देखें',
      instagramAria: 'Untamed Chronicles इंस्टाग्राम प्रोफ़ाइल (@untamed_chronicless) खोलें',
      phoneLabel: 'फ़ोन संपर्क',
      phoneDisplay: '+91 9205842242',
      tapToCall: 'कॉल करने के लिए टैप करें',
      callAria: '+91 9205842242 पर कॉल करें',
    },
    footer: {
      rescuerHospitalMap: 'रेस्क्यूअर और अस्पताल मानचित्र',
      applyAsRescuer: 'रेस्क्यूअर के रूप में आवेदन करें',
      privacyPolicy: 'गोपनीयता और वैज्ञानिक नीति',
      onboarding: 'परिचय पृष्ठ',
    },
    welcome: {
      safetyFirstTitle: 'सुरक्षा सबसे पहले',
      safetyFirstBody: 'सुरक्षित दूरी से ही देखें। जंगली साँप के पास न जाएँ, उसे घेरें नहीं और न ही छुएँ।',
      verifiedCareTitle: 'सत्यापित देखभाल',
      verifiedCareBody:
        'ऑफ़लाइन सर्पदंश प्राथमिक सहायता, सत्यापित वन्यजीव रेस्क्यूअर और प्रमाणित भारतीय साँप मार्गदर्शिका।',
      enterApp: 'SarpaSaathi खोलें',
      offlineFirstAidNote: 'सभी आपातकालीन प्राथमिक सहायता निर्देश बिना इंटरनेट और बिना साइन-इन काम करते हैं।',
      heroAlt: 'भारतीय जंगल की काई लगी डाल पर शांत बैठा हरा बेल साँप',
    },
    home: {
      heroSupport: 'साँपों की दुनिया को समझें। जागरूक रहें, सुरक्षित रहें और वन्यजीव संरक्षण में मदद करें।',
      noSignInRequired: 'साइन-इन की आवश्यकता नहीं',
      identifyTitle: 'साँप की पहचान करें',
      identifyDesc: 'साँप दिखा? प्रारंभिक AI-सहायता प्राप्त पहचान के लिए फ़ोटो अपलोड करें।',
      emergencyTitle: 'सर्पदंश आपातकाल',
      emergencyDesc: 'आपात स्थिति में तुरंत क्या करें — प्राथमिक सुरक्षा निर्देश देखें।',
      rescuerTitle: 'रेस्क्यूअर खोजें',
      rescuerDesc: 'प्रशिक्षित और सत्यापित स्थानीय साँप रेस्क्यूअर या वन विभाग हेल्पलाइन से संपर्क करें।',
      exploreTitle: 'भारतीय साँप जानें',
      exploreDesc: 'हमारे पर्यावरण में रहने वाले भारतीय साँपों के बारे में पढ़ें।',
      learnTitle: 'साँपों के बारे में सीखें',
      learnDesc: 'साँपों का व्यवहार, शरीर रचना, आवास और संरक्षण समझें।',
      sightingTitle: 'साँप दिखने की सूचना दें',
      sightingDesc: 'जागरूकता और संरक्षण के लिए जिम्मेदारी से जानकारी साझा करें।',
      featuredSnake: 'सप्ताह का विशेष साँप',
      readSpeciesProfile: 'प्रजाति विवरण देखें',
      safetyTipTitle: 'सुरक्षित सह-अस्तित्व सुझाव',
      safetyTipBody:
        'घर के आसपास कूड़ा और चूहे न पनपने दें, रात में चलते समय टॉर्च का उपयोग करें और जूते पहनने से पहले उन्हें झाड़कर जाँच लें।',
      conservationUpdates: 'संरक्षण और जागरूकता जानकारी',
      educationalFacts: 'प्रमाणित पारिस्थितिक तथ्य',
      quickEmergency: 'आपातकालीन प्राथमिक सहायता खोलें',
      factsList: [
        'भारत में साँपों की 300 से अधिक प्रजातियाँ पाई जाती हैं; इनमें से बहुत कम ही मनुष्यों के लिए चिकित्सकीय रूप से खतरनाक हैं।',
        'धामन (Ptyas mucosa) जैसे विषहीन साँप खेतों में फसल बर्बाद करने वाले चूहों को प्राकृतिक रूप से नियंत्रित करते हैं।',
        'साँपों के बाहरी कान के पर्दे नहीं होते; वे हवा के संगीत के बजाय ज़मीन के कंपन को महसूस करते हैं।',
      ],
      factsSources: 'स्रोत: भारतीय प्राणी सर्वेक्षण (ZSI) · Whitaker & Captain (2004)',
      conservationList: [
        'भारत में सभी देशी साँप प्रजातियाँ वन्यजीव (संरक्षण) अधिनियम, 1972 (संशोधित) के अंतर्गत कानूनी रूप से संरक्षित हैं।',
        'घर के आसपास से चूहों का आकर्षण हटाना और प्रशिक्षित रेस्क्यूअर को बुलाना इंसान और वन्यजीव दोनों के टकराव को रोकता है।',
        'SarpaSaathi पर नागरिक अवलोकन रिकॉर्ड में कभी भी सटीक घर का पता या संवेदनशील स्थान सार्वजनिक नहीं किया जाता।',
      ],
      applyVerifiedRescuer: 'सत्यापित रेस्क्यूअर के रूप में आवेदन करें',
      scientificDataPolicy: 'वैज्ञानिक डेटा नीति',
    },
    identify: {
      safetyTitle: 'फ़ोटो लेने से पहले सुरक्षा नियम',
      safetyBanner:
        'सुरक्षित दूरी से ही देखें। फ़ोटो लेने के लिए कभी भी साँप के पास न जाएँ, उसे छुएँ नहीं, घेरें नहीं या परेशान न करें। आपकी सुरक्षा सबसे पहले है।',
      noApproachWarning:
        'यदि फ़ोटो लेने के लिए साँप के करीब जाना पड़े, तो फ़ोटो न लें। केवल सुरक्षित दूरी से ज़ूम का उपयोग करें।',
      openCamera: 'कैमरा खोलें',
      closeCamera: 'कैमरा बंद करें',
      capturePhoto: 'फ़ोटो खींचें',
      uploadGallery: 'गैलरी से चुनें',
      preparingImage: 'फ़ोटो तैयार की जा रही है...',
      acceptedFormatsNote:
        'स्वीकार्य प्रारूप: JPEG, PNG, WebP (और समर्थित ब्राउज़र पर HEIC/HEIF; 5 MB तक स्वतः आकार समायोजित)। फ़ोटो का विश्लेषण सुरक्षित सर्वर से किया जाता है और इसे स्थायी रूप से सहेजा नहीं जाता।',
      capturedPhotoLabel: 'ली गई फ़ोटो',
      retake: 'दूसरी फ़ोटो चुनें',
      submitIdentify: 'प्रारंभिक पहचान शुरू करें',
      analyzingTitle: 'फ़ोटो के लक्षणों की जाँच हो रही है',
      analyzingDesc: 'सर्वर के माध्यम से दृश्य विशेषताओं और सुरक्षा निर्देशों का विश्लेषण किया जा रहा है...',
      preliminaryLabel: 'AI-सहायता प्राप्त प्रारंभिक पहचान — यह विशेषज्ञ द्वारा पुष्टि की गई पहचान नहीं है।',
      aiVsVerifiedNote: 'नीचे AI प्रारंभिक सुझावों को सत्यापित वैज्ञानिक डेटाबेस रिकॉर्ड से स्पष्ट रूप से अलग दिखाया गया है।',
      dangerWarning:
        'साँप को संभावित रूप से खतरनाक मानें। सुरक्षित दूरी बनाए रखें और प्रशिक्षित रेस्क्यूअर से संपर्क करें।',
      uncertainTitle: 'पहचान अनिश्चित है',
      uncertainDesc:
        'इस फ़ोटो से विश्वसनीय प्रारंभिक पहचान के लिए पर्याप्त स्पष्ट जानकारी नहीं मिल रही है। अनुमान न लगाएँ और साँप के पास न जाएँ।',
      tryAnotherPhoto: 'कोई अन्य मौजूदा फ़ोटो आज़माएँ',
      findNearestRescuer: 'सत्यापित रेस्क्यूअर सूची देखें',
      wasHelpful: 'क्या यह प्रारंभिक पहचान उपयोगी थी?',
      reportIncorrect: 'गलत परिणाम की रिपोर्ट करें',
      backToSummary: 'पहचान सारांश पर वापस जाएँ',
      uncertaintyAlternativesTitle: 'पहचान अनिश्चितता और मिलते-जुलते विकल्प',
      confidenceLevelPrefix: 'विश्वास स्तर:',
      possibleAlternativesTitle: 'संभावित वैकल्पिक प्रजातियाँ',
      noAlternativesNote: 'कोई विशिष्ट वैकल्पिक प्रजाति सूचीबद्ध नहीं है। सुरक्षित दूरी से सावधानी बरतें।',
      viewVerifiedProfile: 'सत्यापित प्रोफ़ाइल देखें',
      modelPrefix: 'मॉडल:',
      noImagePreview: 'फ़ोटो पूर्वावलोकन उपलब्ध नहीं',
      commonNameBadge: 'सामान्य नाम · प्रारंभिक सुझाव',
      scientificNameLabel: 'वैज्ञानिक नाम:',
      familyLabel: 'कुल (Family):',
      genusLabel: 'वंश (Genus):',
      venomStatusLabel: 'विषैला / विषहीन स्थिति',
      possibleIdUncertaintyLabel: 'संभावित पहचान और अनिश्चितता',
      uncertaintyAssessmentLabel: 'अनिश्चितता आकलन',
      safetyPrecautionsLabel: 'सुरक्षा सावधानियाँ',
      viewAlternativesBtn: 'अन्य विकल्प और अनिश्चितता देखें',
      detailedNotesBadge: 'विस्तृत प्रजाति नोट्स (AI प्रारंभिक)',
      morphologyHeading: 'शारीरिक लक्षण, वितरण और पारिस्थितिकी',
      physicalCharacteristicsLabel: 'शारीरिक विशेषताएँ',
      habitatDistributionLabel: 'आवास और भौगोलिक वितरण',
      dietBehaviourLabel: 'आहार और व्यवहार',
      inconclusivePhysical: 'इस फ़ोटो से स्पष्ट प्रजाति-स्तरीय लक्षणों की पुष्टि नहीं हो सकी।',
      inconclusiveHabitat: 'इस फ़ोटो से भौगोलिक वितरण की पुष्टि नहीं हो सकी।',
      inconclusiveDiet: 'इस फ़ोटो से आहार और व्यवहार की पुष्टि नहीं हो सकी।',
      verifiedDbMatchBadge: 'सत्यापित वैज्ञानिक डेटाबेस संदर्भ (वैज्ञानिक नाम से मिलान)',
      openFullProfile: 'पूरी 20-बिंदु प्रजाति प्रोफ़ाइल खोलें',
      distributionInIndiaLabel: 'भारत में वितरण',
      habitatBehaviourLabel: 'आवास और व्यवहार',
      similarSpeciesLabel: 'मिलती-जुलती प्रजातियाँ',
      feedbackLogged: 'धन्यवाद। आपकी प्रतिक्रिया समीक्षा के लिए दर्ज कर ली गई है (यह प्रजाति पुष्टि नहीं है)।',
      yesHelpful: 'हाँ, उपयोगी रही',
      signInPrompt: 'पहचान इतिहास सहेजने और प्रतिक्रिया भेजने के लिए अपनी प्रोफ़ाइल से Google साइन इन करें।',
      reportPlaceholder: 'बताएँ कि यह प्रारंभिक पहचान गलत क्यों लगी (स्थान, निशान आदि)',
      submitReportBtn: 'समीक्षा के लिए प्रतिक्रिया भेजें',
      signInToFeedback: 'प्रतिक्रिया भेजने के लिए साइन इन करें।',
      unableSendReport: 'रिपोर्ट भेजने में समस्या आई।',
      offlineTitle: 'ऑफ़लाइन — AI पहचान उपलब्ध नहीं है',
      cameraNotSupported: 'इस ब्राउज़र में कैमरा API समर्थित नहीं है। कृपया नीचे गैलरी से फ़ोटो चुनें।',
      cameraPermissionDenied:
        'कैमरे की अनुमति अस्वीकार की गई या उपलब्ध नहीं है। कृपया ब्राउज़र सेटिंग में कैमरा अनुमति चालू करें या गैलरी से फ़ोटो अपलोड करें।',
      cameraHttpsRequired:
        'लाइव कैमरे के लिए सुरक्षित HTTPS कनेक्शन आवश्यक है। कृपया SarpaSaathi को HTTPS पर खोलें या अपनी गैलरी से फ़ोटो चुनें।',
      cameraNotFound:
        'इस डिवाइस पर कोई कैमरा नहीं मिला। कृपया अपनी गैलरी से मौजूदा फ़ोटो अपलोड करें।',
      cameraHardwareError:
        'कैमरा शुरू नहीं हो सका। संभवतः कोई अन्य ऐप कैमरे का उपयोग कर रहा है या हार्डवेयर त्रुटि हुई है। कृपया गैलरी से फ़ोटो अपलोड करें।',
      cameraAutoplayBlocked:
        'ब्राउज़र ने लाइव कैमरा पूर्वावलोकन रोक दिया है। नीचे "पूर्वावलोकन शुरू करने के लिए टैप करें" दबाएँ या गैलरी से फ़ोटो चुनें।',
      cameraStarting: 'कैमरा पूर्वावलोकन शुरू हो रहा है...',
      cameraTapToPlay: 'पूर्वावलोकन शुरू करने के लिए टैप करें',
      captureFrameFailed: 'फ़ोटो कैप्चर करने में त्रुटि हुई।',
      unableProcessImage: 'चुनी गई फ़ोटो को संसाधित नहीं किया जा सका।',
      confidenceLabels: {
        'Higher confidence': 'उच्च विश्वास (प्रारंभिक)',
        'Moderate confidence': 'मध्यम विश्वास',
        'Low confidence': 'कम विश्वास',
        Unidentifiable: 'पहचान योग्य नहीं',
      },
      medicalLabels: {
        'Medically significant': 'चिकित्सकीय रूप से खतरनाक (विषैला)',
        'Venomous (non-Big-Four)': 'विषैला (अन्य श्रेणी)',
        'Non-venomous': 'विषहीन',
        'Uncertain / Treat with caution': 'अनिश्चित / सावधानी बरतें',
      },
    },
    explore: {
      badge: 'सत्यापित वैज्ञानिक फील्ड गाइड · पूरा शरीर, शल्क, आँखें और पूँछ',
      description:
        'IUCN और भारतीय प्राणी सर्वेक्षण (ZSI) के संदर्भों पर आधारित चार प्रमुख दृश्य भागों — पूरा शरीर, शल्क (स्केल्स), आँखें व सिर, और पूँछ — के साथ प्रत्येक भारतीय साँप को देखें।',
      searchPlaceholder: 'सामान्य, हिंदी या वैज्ञानिक नाम से खोजें...',
      allRegions: 'भारत के सभी क्षेत्र',
      allHabitats: 'सभी आवास',
      inspectAll: 'सभी में देखें:',
      parts: {
        wholeBody: { label: 'पूरा शरीर', short: 'शरीर' },
        scales: { label: 'शल्क', short: 'शल्क' },
        eyes: { label: 'आँखें व सिर', short: 'आँखें' },
        tail: { label: 'पूँछ', short: 'पूँछ' },
      },
      categoryLabels: {
        all: 'सभी प्रजातियाँ',
        medically_significant: 'चिकित्सकीय रूप से खतरनाक',
        non_venomous: 'विषहीन',
        other_venomous: 'अन्य विषैले',
        sea_snake: 'समुद्री साँप',
        rare_threatened: 'क्षेत्रीय और स्थानिक',
      },
      noMatch: 'आपके वर्तमान फ़िल्टर से कोई प्रजाति मेल नहीं खाती। कृपया क्षेत्र या आवास फ़िल्टर हटाकर देखें।',
      medicallySignificant: 'चिकित्सकीय रूप से खतरनाक',
      readFullProfile: 'पूरा विवरण पढ़ें',
      backToEncyclopedia: 'विश्वकोश पर वापस जाएँ',
      savedOffline: 'ऑफ़लाइन सहेजा गया',
      saveSpecies: 'प्रजाति सहेजें',
      findRescuer: 'रेस्क्यूअर खोजें',
      verifiedScientificContent: 'सत्यापित वैज्ञानिक सामग्री',
      adminManagedRecord: 'प्रशासक द्वारा प्रबंधित रिकॉर्ड',
      medSigWarningTitle: 'चिकित्सकीय रूप से खतरनाक प्रजाति:',
      medSigWarningBody: 'हमेशा सुरक्षित दूरी बनाए रखें। इसे पकड़ने, छूने या मारने की कोशिश न करें।',
      diagnosticPlatesHeading: 'पहचान के 4 प्रमुख दृश्य चित्र',
      diagnosticPlatesHint: 'पूरा शरीर · शल्क · आँखें व सिर · पूँछ (बड़ा देखने के लिए क्लिक करें)',
      verifiedReferenceSourcesHeading: '20. प्रमाणित संदर्भ स्रोत',
      infoNotVerified: 'जानकारी अभी प्रमाणित नहीं है।',
      fields: {
        commonName: 'सामान्य नाम',
        scientificName: 'वैज्ञानिक नाम',
        hindiRegionalNames: 'हिंदी और क्षेत्रीय नाम',
        taxonomicFamily: 'वर्गिकी कुल (Family)',
        identificationCharacteristics: 'पहचान के मुख्य लक्षण',
        bodyShapeSize: 'शरीर का आकार और वयस्क लंबाई',
        scaleCharacteristics: 'शल्कों (स्केल्स) की विशेषताएँ',
        colourVariation: 'रंग विविधता',
        distributionIndia: 'भारत में भौगोलिक वितरण',
        habitat: 'आवास (Habitat)',
        activityPatterns: 'सक्रियता का समय',
        diet: 'आहार',
        behaviour: 'व्यवहार',
        reproduction: 'प्रजनन',
        ecologicalRole: 'पारिस्थितिक भूमिका',
        conservationStatusSource: 'संरक्षण स्थिति और स्रोत',
        medicalSignificance: 'चिकित्सकीय महत्व (विष प्रभाव)',
        safetyPrecautions: 'सुरक्षा सावधानियाँ',
        similarLookingSpecies: 'मिलती-जुलती दिखने वाली प्रजातियाँ',
      },
    },
    education: {
      safetySubtitle: 'जन सुरक्षा और सह-अस्तित्व',
      safetyIntro: 'भारतीय घरों, खेतों, बच्चों और पालतू जानवरों की सुरक्षा के लिए व्यावहारिक मार्गदर्शन।',
      sourceLabel: 'स्रोत:',
      needRescuerTitle: 'क्या अभी किसी प्रशिक्षित विशेषज्ञ की आवश्यकता है?',
      needRescuerBody: 'स्वयं साँप को पकड़ने या हटाने की कोशिश कभी न करें।',
      mythsSubtitle: 'विज्ञान बनाम अंधविश्वास',
      mythsIntro: 'साँपों से जुड़े आम भारतीय मिथकों के प्रमाण-आधारित वैज्ञानिक उत्तर।',
      mythVerdictPrefix: 'मिथक · निष्कर्ष:',
      verdictLabels: {
        False: 'गलत',
        'Partially True': 'आंशिक रूप से सत्य',
        True: 'सत्य',
      },
      factPrefix: 'तथ्य:',
      backToAcademy: 'लर्निंग अकादमी पर वापस जाएँ',
      keyTakeawayPrefix: 'मुख्य निष्कर्ष:',
      referencePrefix: 'संदर्भ:',
      lessonCompleted: 'पाठ पूर्ण हुआ',
      markLessonComplete: 'पाठ पूर्ण चिह्नित करें',
      assessmentTitle: 'SarpaSaathi संरक्षण एवं सुरक्षा मूल्यांकन',
      assessmentIntro: 'सत्यापित पूर्णता रिकॉर्ड प्राप्त करने के लिए सभी प्रश्नों में 75% या अधिक अंक प्राप्त करें।',
      scorePrefix: 'स्कोर:',
      assessmentPassed: 'मूल्यांकन उत्तीर्ण',
      assessmentRetry: 'पाठ दोहराएँ और पुनः प्रयास करें',
      certificateIssuedNote: 'सह-अस्तित्व जागरूकता प्रमाणपत्र आपकी प्रोफ़ाइल में दर्ज हो गया है।',
      answeredProgress: 'उत्तर दिए गए प्रश्न:',
      retakeQuiz: 'क्विज़ पुनः दें',
      submitAssessment: 'मूल्यांकन जमा करें',
      academySubtitle: 'तथ्य-जाँची हुई सर्प-विज्ञान शिक्षा',
      academyTitle: 'सर्प शिक्षण अकादमी',
      academyIntro:
        'साँपों की शरीर रचना, संवेदी जीव विज्ञान, पारिस्थितिक भूमिका और संरक्षण को समझें। अपना जागरूकता प्रमाणपत्र पाने के लिए सभी पाठ पूरे करें और परीक्षा उत्तीर्ण करें।',
      lessonsCompletedLabel: 'पूर्ण पाठ:',
      bestQuizScoreLabel: 'सर्वश्रेष्ठ स्कोर:',
      takeAssessmentBtn: 'मूल्यांकन परीक्षा दें',
      certificateTitle: 'साँप सह-अस्तित्व जागरूकता प्रमाणपत्र जारी',
      certificateSub: 'SarpaSaathi मूल्यांकन उत्तीर्ण करने पर प्रदान किया गया',
      completedBadge: 'पूर्ण',
      reviewLesson: 'पाठ पुनः पढ़ें',
      startLesson: 'पाठ शुरू करें',
      levelLabels: {
        beginner: 'प्रारंभिक',
        intermediate: 'मध्यम',
      },
    },
    rescue: {
      directorySubtitle: 'सरकारी वन हेल्पलाइन और सत्यापित वन्यजीव रेस्क्यू संस्थाएँ',
      directoryTitle: 'साँप और वन्यजीव रेस्क्यू निर्देशिका',
      fullMap: 'पूरा मानचित्र',
      applyAsRescuer: 'रेस्क्यूअर बनें',
      safetyNoticeTitle: 'पहले सुरक्षित दूरी बनाए रखें — साँप को पकड़ने या छूने की कोशिश न करें।',
      safetyNoticeBody:
        'नीचे सत्यापित सरकारी वन विभाग हेल्पलाइन, आधिकारिक आपातकालीन/वन्यजीव अपराध रिपोर्टिंग नंबर और क्षेत्रीय NGO रेस्क्यू सेवाएँ दी गई हैं। NGO इकाइयाँ केवल अपने सूचीबद्ध सेवा क्षेत्रों में काम करती हैं और पूरे भारत में उपलब्ध नहीं हैं।',
      searchPlaceholder: 'संस्था, राज्य, शहर या फ़ोन नंबर से खोजें...',
      filterAll: 'सभी संपर्क',
      filterGov: 'सरकारी हेल्पलाइन',
      filterNgo: 'NGO रेस्क्यू सेवाएँ',
      noFilterMatchTitle: 'इस खोज से कोई संपर्क नहीं मिला।',
      noFilterMatchBody:
        'राष्ट्रीय वन हेल्पलाइन (1926), यूपी वन विभाग, Wildlife SOS के क्षेत्रीय नंबर और आपातकालीन संपर्क देखने के लिए खोज हटाएँ या “सभी संपर्क” चुनें।',
      govSectionTitle: 'सरकारी वन एवं आपातकालीन हेल्पलाइन',
      govSectionNote: 'आधिकारिक वैधानिक सेवा नंबर',
      ngoSectionTitle: 'NGO वन्यजीव रेस्क्यू संगठन',
      ngoSectionNote: 'केवल क्षेत्रीय सेवा (विशिष्ट शहर / राज्य)',
      localRescuersTitle: 'सत्यापित स्थानीय वन्यजीव रेस्क्यूअर',
      localRescuersNote: 'प्रशासक द्वारा स्वीकृत सूची',
      verifiedSource: 'सत्यापित स्रोत',
      requiresVerification: 'सत्यापन आवश्यक',
      serviceAreaLabel: 'सेवा क्षेत्र:',
      purposeLabel: 'उद्देश्य:',
      verificationNoticeLabel: 'सत्यापन सूचना:',
      callNow: 'अभी कॉल करें',
      lastVerifiedLabel: 'अंतिम सत्यापन:',
      officialSourceLabel: 'आधिकारिक स्रोत:',
      openProfile: 'प्रोफ़ाइल खोलें',
      verifiedRescuerLabel: 'सत्यापित रेस्क्यूअर',
      availabilityLabels: {
        available: 'उपलब्ध',
        busy: 'व्यस्त',
        offline: 'ऑफ़लाइन',
      },
      liveVerifiedOnlyTitle: 'केवल लाइव सत्यापित रिकॉर्ड दिखाए जा रहे हैं',
      liveVerifiedOnlyBody:
        'यहाँ केवल प्रशासक द्वारा सत्यापित लाइव निर्देशिका प्रविष्टियाँ दिखाई जाती हैं। डेमो नमूने छिपे हैं।',
      hideDemoSamples: 'डेमो नमूने छिपाएँ',
      previewDemoSamples: 'डेमो नमूने देखें',
      voluntaryLocationTitle: 'स्वैच्छिक स्थान अनुमति',
      voluntaryLocationBody:
        'स्थान साझा करना वैकल्पिक है और केवल मानचित्र को आपके पास केंद्रित करने के लिए ब्राउज़र में उपयोग होता है। आप शहर, जिले या पिन कोड से भी खोज सकते हैं।',
      updateLocationBtn: 'मेरा स्थान अपडेट करें',
      shareLocationBtn: 'अनुमानित स्थान साझा करें',
      backToDirectory: 'रेस्क्यू निर्देशिका पर वापस जाएँ',
      demoBannerFull:
        'DEMO DATA — यह केवल विकास परीक्षण के लिए एक नमूना प्रविष्टि है, कोई वास्तविक व्यक्ति या लाइव फ़ोन नंबर नहीं है।',
      demoSampleRecord: 'डेमो नमूना रिकॉर्ड',
      demoNumberPrefix: 'डेमो नंबर:',
      contactNumberLabel: 'संपर्क नंबर',
      expQualLabel: 'अनुभव और योग्यता',
      yearsSuffix: 'वर्ष',
      languagesSpokenLabel: 'बोली जाने वाली भाषाएँ',
      lastVerifyDateLabel: 'अंतिम सत्यापन तिथि',
      reportOutdatedTitle: 'गलत या पुराने संपर्क विवरण की रिपोर्ट करें',
      reportSubmittedNote: 'समीक्षा के लिए प्रशासकों को रिपोर्ट भेज दी गई है।',
      reportPlaceholder: 'बताएँ कि क्या सुधार आवश्यक है...',
      submitReportBtn: 'रिपोर्ट भेजें',
      signInToReportBtn: 'रिपोर्ट करने के लिए साइन इन करें',
      hospitalBadge: 'नज़दीकी अस्पताल · आधिकारिक Google Maps खोज',
      hospitalTitle: 'नज़दीकी अस्पताल खोजें',
      backToEmergency: 'आपातकालीन प्राथमिक सहायता पर जाएँ',
      hospitalSearchPlaceholder: 'शहर, जिले या राज्य से सत्यापित अस्पताल खोजें...',
      noHospitalsFound: 'इस खोज के लिए अभी कोई सत्यापित लाइव अस्पताल रिकॉर्ड उपलब्ध नहीं है।',
      noHospitalsEmergencyNote:
        'सर्पदंश की आपात स्थिति में तुरंत 112 / 108 पर कॉल करें या नज़दीकी अस्पताल खोजने के लिए ऊपर Google Maps खोज का उपयोग करें।',
      demoHospitalTag: 'DEMO DATA — नमूना प्रविष्टि',
      verifiedHospitalTag: 'सत्यापित अस्पताल रिकॉर्ड',
      sourcePrefix: 'स्रोत:',
      mapSubtitle: 'OpenStreetMap और Leaflet',
      mapTitle: 'सत्यापित रेस्क्यूअर और सुविधा मानचित्र',
      rescuerListBtn: 'रेस्क्यूअर सूची',
      hospitalListBtn: 'नज़दीकी अस्पताल',
      mapPrivacyNote:
        'मानचित्र पर सत्यापित प्रविष्टियाँ (या डेमो चालू होने पर DEMO DATA) दिखती हैं। नागरिकों द्वारा भेजे गए अवलोकन के सटीक निर्देशांक सार्वजनिक मानचित्र पर नहीं दिखाए जाते।',
      sightingSubtitle: 'जिम्मेदार नागरिक विज्ञान',
      sightingIntro:
        'सुरक्षित दूरी से अवलोकन साझा करें। साँप को पकड़ने या परेशान करने वाली कोई भी फ़ोटो न भेजें। सटीक पता कभी सार्वजनिक नहीं किया जाता।',
      sightingSignInPrompt: 'संयमित वन्यजीव अवलोकन दर्ज करने के लिए कृपया Google से साइन इन करें।',
      possibleSpeciesLabel: 'संभावित प्रजाति (वैकल्पिक)',
      possibleSpeciesPlaceholder: 'जैसे: धामन या अनिश्चित',
      observedAtLabel: 'देखने की तिथि और समय *',
      approxLocalityLabel: 'अनुमानित क्षेत्र / कस्बा *',
      approxLocalityPlaceholder: 'शहर / तालुका / वार्ड (मकान नं. न लिखें)',
      stateLabel: 'राज्य *',
      statePlaceholder: 'जैसे: उत्तर प्रदेश / महाराष्ट्र',
      habitatTypeLabel: 'आवास का प्रकार *',
      habitatOptions: [
        { value: 'Agricultural edge', label: 'खेत / कृषि मेड़' },
        { value: 'Forest / Scrubland', label: 'जंगल / झाड़ी क्षेत्र' },
        { value: 'Wetland / Pond', label: 'तालाब / जलक्षेत्र' },
        { value: 'Garden / Peri-urban', label: 'बगीचा / उपनगरीय क्षेत्र' },
        { value: 'Rocky terrain', label: 'चट्टानी इलाका' },
      ],
      shortObservationLabel: 'संक्षिप्त विवरण *',
      shortObservationPlaceholder: 'सुरक्षित दूरी से देखे गए प्राकृतिक व्यवहार का विवरण लिखें...',
      optionalNotesLabel: 'अतिरिक्त नोट्स (वैकल्पिक)',
      optionalNotesPlaceholder: 'मौसम, अनुमानित लंबाई आदि',
      locationConsentCheckbox:
        'मैं केवल सत्यापित संरक्षण प्रशासकों के साथ निजी स्थान विवरण साझा करने की सहमति देता हूँ (यह सार्वजनिक नहीं होगा)।',
      privateLandmarkPlaceholder: 'केवल प्रशासकों के लिए निजी लैंडमार्क या निर्देशांक नोट',
      sightingSuccessNote:
        'अवलोकन प्रशासक समीक्षा के लिए भेज दिया गया है। स्वीकृत रिकॉर्ड में केवल अनुमानित क्षेत्र ही दिखेगा।',
      submitSightingBtn: 'समीक्षा के लिए अवलोकन जमा करें',
      approvedSightingsTitle: 'स्वीकृत संरक्षण अवलोकन (केवल अनुमानित क्षेत्र)',
      noSightingsYet: 'अभी कोई स्वीकृत सार्वजनिक अवलोकन उपलब्ध नहीं है।',
      demoRecordPrefix: 'DEMO RECORD · ',
      unidentifiedObservation: 'अनिश्चित साँप अवलोकन',
      approxAreaPrefix: 'अनुमानित क्षेत्र:',
      applySubtitle: 'सत्यापन प्रक्रिया',
      applyTitle: 'सत्यापित वन्यजीव रेस्क्यूअर के रूप में आवेदन करें',
      applyIntro:
        'SarpaSaathi प्रशासक द्वारा समीक्षा और स्वीकृति के बाद ही आवेदन सक्रिय होता है। सार्वजनिक निर्देशिका में केवल सत्यापित रेस्क्यूअर ही दिखाए जाते हैं।',
      applySignInPrompt: 'रेस्क्यूअर सत्यापन आवेदन जमा करने के लिए Google से साइन इन करें।',
      fullNamePlaceholder: 'पूरा नाम *',
      phonePlaceholder: 'संपर्क फ़ोन नंबर *',
      cityPlaceholder: 'शहर / जिला *',
      stateInputPlaceholder: 'राज्य *',
      serviceAreaPlaceholder: 'सेवा क्षेत्र / कवर किए जाने वाले इलाके *',
      experiencePlaceholder: 'वन्यजीव रेस्क्यू अनुभव और सक्रिय वर्ष *',
      trainingPlaceholder: 'संबंधित प्रशिक्षण / वन विभाग अनुमति / NGO जुड़ाव',
      orgPlaceholder: 'संगठन का नाम (यदि लागू हो)',
      docRefPlaceholder: 'प्रमाणपत्र / दस्तावेज़ संदर्भ ID या URL',
      appSubmittedNote: 'आवेदन जमा हो गया! स्थिति अभी प्रशासक सत्यापन के लिए लंबित है।',
      submitAppBtn: 'सत्यापन आवेदन जमा करें',
      yourAppStatusTitle: 'आपके आवेदन की स्थिति',
      portalTitle: 'पेशेवर रेस्क्यूअर पोर्टल',
      portalRestrictedNote:
        'यह पोर्टल केवल SarpaSaathi प्रशासक द्वारा स्वीकृत और लॉगिन किए हुए रेस्क्यूअर्स के लिए है।',
      applyVerificationBtn: 'रेस्क्यूअर सत्यापन के लिए आवेदन करें',
      portalWorkspaceBadge: 'सत्यापित रेस्क्यूअर कार्यक्षेत्र',
      portalHeadingPrefix: 'रेस्क्यूअर पोर्टल —',
      profileAvailabilityTitle: 'प्रोफ़ाइल और उपलब्धता प्रबंधन',
      availOptionAvailable: 'उपलब्ध',
      availOptionBusy: 'सक्रिय कॉल पर / व्यस्त',
      availOptionOffline: 'ऑफ़लाइन',
      citySimplePlaceholder: 'शहर',
      serviceAreaSimplePlaceholder: 'सेवा क्षेत्र',
      saveAvailabilityBtn: 'उपलब्धता सहेजें',
      updatedInDirectory: 'निर्देशिका में अपडेट हो गया।',
      incomingRequestsTitle: 'प्राप्त रेस्क्यू अनुरोध',
      noActiveRequests: 'कोई सक्रिय रेस्क्यू अनुरोध नहीं है।',
      acceptBtn: 'स्वीकार करें',
      markCompletedBtn: 'पूर्ण चिह्नित करें',
      logCaseTitle: 'रेस्क्यू केस रिकॉर्ड दर्ज करें',
      localityPlaceholder: 'क्षेत्र / स्थान',
      speciesObservedPlaceholder: 'देखी गई प्रजाति (वैकल्पिक)',
      incidentNotesPlaceholder: 'घटना और सुरक्षित पुनर्वास नोट्स (वन विभाग प्रोटोकॉल अनुसार)',
      saveCaseBtn: 'केस रिकॉर्ड सहेजें',
      unconfirmedSpecies: 'अपुष्ट',
      checklistTitle: 'रेस्क्यूअर तैयारी जांच-सूची',
      checklistItems: [
        { key: 'hook', label: 'मानक सुरक्षित स्नेक हुक और कंटेनमेंट ट्यूब' },
        { key: 'bag', label: 'हवादार दोहरी सिलाई वाला सूती रेस्क्यू बैग / सुरक्षित बॉक्स' },
        { key: 'torch', label: 'तेज़ हेडलैम्प / टॉर्च और सुरक्षात्मक जूते' },
        { key: 'firstaid', label: 'प्राथमिक ट्रॉमा स्प्लिंट और नज़दीकी अस्पताल संपर्क सूची' },
        { key: 'gloves', label: 'मज़बूत सुरक्षात्मक दस्ताने और वन विभाग अनुमति पहचान पत्र' },
      ],
      checklistSopNote:
        'मानवीय पुनर्वास और शून्य सार्वजनिक प्रदर्शन के लिए आधिकारिक MoEFCC / राज्य वन विभाग के मानक नियमों का पालन करें।',
    },
    profile: {
      backToProfile: 'प्रोफ़ाइल पर वापस जाएँ',
      savedSpeciesTitle: 'सहेजी गई प्रजातियाँ (ऑफ़लाइन उपलब्ध)',
      noSavedSpecies: 'आपने अभी तक कोई साँप प्रजाति सहेजी नहीं है।',
      browseEncyclopedia: 'विश्वकोश देखें',
      openOfflineProfile: 'ऑफ़लाइन प्रोफ़ाइल खोलें',
      removeBtn: 'हटाएँ',
      idHistoryTitle: 'प्रारंभिक पहचान इतिहास',
      signInHistoryNote: 'अपना सहेजा गया पहचान इतिहास देखने के लिए Google से साइन इन करें।',
      noHistoryYet: 'अभी तक कोई प्रारंभिक पहचान सहेजी नहीं गई है।',
      aiPreliminaryRecord: 'AI प्रारंभिक रिकॉर्ड',
      settingsTitle: 'सेटिंग्स और भाषा',
      interfaceLangTitle: 'ऐप की भाषा',
      interfaceLangDesc: 'अभी अंग्रेज़ी और हिंदी समर्थित हैं; वैज्ञानिक लैटिन नाम अपरिवर्तित रहते हैं।',
      demoToggleTitle: 'डेवलपमेंट डेमो नमूना डेटा',
      demoToggleDesc:
        'तय करें कि सत्यापित लाइव रिकॉर्ड के साथ स्पष्ट रूप से चिह्नित DEMO DATA नमूना अवलोकन दिखाए जाएँ या नहीं।',
      demoEnabledBtn: 'डेमो नमूने चालू हैं',
      liveOnlyBtn: 'केवल लाइव सत्यापित',
      privacyTitle: 'गोपनीयता, वैज्ञानिक नीति और संपर्क',
      photoPrivacyTitle: 'फ़ोटो और स्थान गोपनीयता',
      photoPrivacyPara1:
        'प्रारंभिक AI पहचान के लिए भेजी गई फ़ोटो आपके ब्राउज़र में कंप्रेस होकर सीधे सर्वर पर विश्लेषित होती हैं और हमारे सर्वर पर स्थायी रूप से संग्रहीत नहीं की जातीं। साइन-इन होने पर केवल पहचान का टेक्स्ट सारांश आपके इतिहास में सहेजा जाता है।',
      photoPrivacyPara2:
        'नागरिक अवलोकनों में कभी भी घर का सटीक पता या संवेदनशील प्रजाति निर्देशांक सार्वजनिक नहीं किए जाते। समीक्षा के बाद केवल अनुमानित कस्बा और आवास प्रकार दिखाया जाता है।',
      serviceStatusTitle: 'सेवा कॉन्फ़िगरेशन स्थिति',
      firebaseLabel: 'Firebase प्रोजेक्ट और Firestore',
      firebaseConfiguredPrefix: 'कॉन्फ़िगर किया गया',
      firebaseMissing: 'कॉन्फ़िगरेशन अधूरा है',
      geminiLabel: 'सर्वर-साइड Gemini AI सेवा',
      checkingStatus: 'जाँच हो रही है...',
      geminiActive: 'सक्रिय (सर्वर पर GEMINI_API_KEY कॉन्फ़िगर है)',
      geminiMissing: 'कॉन्फ़िगर नहीं है (GEMINI_API_KEY सेट करें)',
      storageLabel: 'Firebase स्टोरेज',
      storageConfigured: 'बकेट कॉन्फ़िगर है',
      storageMissing: 'कॉन्फ़िगर नहीं है',
      mapsLabel: 'मानचित्र प्रदाता',
      mapsProviderValue: 'Leaflet + OpenStreetMap (बिना अलग API कुंजी के)',
      adminRequiredTitle: 'प्रशासक अनुमति आवश्यक है',
      adminRequiredBody: 'यह कंसोल केवल Firestore सुरक्षा नियमों द्वारा सत्यापित SarpaSaathi प्रशासकों के लिए है।',
      adminTabs: {
        overview: 'सारांश और प्रतिक्रिया',
        rescuers: 'रेस्क्यूअर',
        hospitals: 'अस्पताल',
        sightings: 'अवलोकन',
        species: 'प्रजातियाँ',
      },
      refreshRecords: 'रिकॉर्ड रिफ्रेश करें',
      roleProtectedBadge: 'भूमिका-संरक्षित प्रशासन',
      adminConsoleTitle: 'SarpaSaathi प्रशासक कंसोल',
      pendingAppsTitle: 'लंबित और पूर्व रेस्क्यूअर आवेदन',
      noAppsFound: 'कोई रेस्क्यूअर आवेदन नहीं मिला।',
      phonePrefix: 'फ़ोन:',
      areaPrefix: 'क्षेत्र:',
      approveBtn: 'स्वीकृत करें',
      rejectBtn: 'अस्वीकार करें',
      directoryRescuersTitle: 'निर्देशिका रेस्क्यूअर',
      noLiveRescuers: 'Firestore में अभी कोई लाइव रेस्क्यूअर नहीं है।',
      suspendBtn: 'निलंबित करें',
      reverifyBtn: 'पुनः सत्यापित करें',
      addHospitalTitle: 'सत्यापित अस्पताल रिकॉर्ड जोड़ें',
      hospitalNamePlaceholder: 'अस्पताल का नाम *',
      hospitalPhonePlaceholder: 'सत्यापित अस्पताल डेस्क फ़ोन',
      hospitalSourcePlaceholder: 'आधिकारिक स्रोत (जैसे: राज्य स्वास्थ्य पोर्टल) *',
      saveHospitalBtn: 'सत्यापित अस्पताल सहेजें',
      liveHospitalsTitle: 'लाइव अस्पताल',
      moderationQueueTitle: 'नागरिक अवलोकन समीक्षा कतार',
      noPendingSightings: 'समीक्षा कतार में कोई अवलोकन नहीं है।',
      deletionRequestedSuffix: '(हटाने का अनुरोध)',
      deleteBtn: 'हटाएँ',
      addSpeciesTitle: 'विश्वकोश में सत्यापित प्रजाति जोड़ें',
      commonNamePlaceholder: 'सामान्य नाम *',
      scientificNamePlaceholder: 'वैज्ञानिक द्विपद नाम *',
      hindiNamePlaceholder: 'हिंदी नाम',
      speciesSourcePlaceholder: 'प्रमाणित संदर्भ स्रोत (IUCN / ZSI) *',
      publishSpeciesBtn: 'सत्यापित प्रजाति प्रकाशित करें',
      statsCatalogSpecies: 'सूचीबद्ध प्रजातियाँ',
      statsPendingApps: 'लंबित रेस्क्यूअर आवेदन',
      statsLiveHospitals: 'लाइव अस्पताल',
      statsPendingSightings: 'लंबित अवलोकन',
      feedbackReportsTitle: 'AI प्रतिक्रिया और त्रुटि रिपोर्ट',
      noOpenFeedback: 'कोई खुली प्रतिक्रिया नहीं है।',
      statusPrefix: 'स्थिति:',
      resolveBtn: 'सुलझाएँ',
      memberFallback: 'SarpaSaathi सदस्य',
      guestReader: 'अतिथि संरक्षण पाठक',
      preferredLangPrefix: 'चयनित भाषा:',
      guestSignInHint: 'सहेजी गई प्रजातियाँ, पाठ प्रगति, अवलोकन और पहचान इतिहास सिंक करने के लिए Google से साइन इन करें।',
      hubSavedSpecies: 'सहेजी गई प्रजातियाँ',
      hubIdHistory: 'पहचान इतिहास',
      hubApplyRescuer: 'रेस्क्यूअर के रूप में आवेदन करें',
      hubRescuerPortal: 'पेशेवर रेस्क्यूअर पोर्टल',
      hubSettings: 'सेटिंग्स और भाषा',
      hubPrivacyAbout: 'गोपनीयता, नीति और संपर्क',
      adminActiveBadge: 'प्रशासक पहुंच सक्रिय',
      adminActiveDesc: 'रेस्क्यूअर सत्यापन, प्रजाति रिकॉर्ड, अस्पताल और अवलोकन समीक्षा प्रबंधित करें।',
      openAdminBtn: 'प्रशासक डैशबोर्ड खोलें',
      yourSightingsTitle: 'आपके द्वारा भेजे गए अवलोकन',
      deletionRequestedLabel: 'हटाने का अनुरोध दर्ज',
      requestDeletionBtn: 'हटाने का अनुरोध करें',
      accountDeletionTitle: 'खाता और डेटा हटाने का अनुरोध',
      accountDeletionLogged: 'प्रशासक कार्रवाई के लिए आपका खाता हटाने का अनुरोध दर्ज कर लिया गया है।',
      accountDeletionDesc: 'आप किसी भी समय अपनी प्रोफ़ाइल और सहेजा गया व्यक्तिगत डेटा हटाने का अनुरोध कर सकते हैं।',
      requestAccountDeletionBtn: 'खाता हटाने का अनुरोध करें',
      statusWordMap: {
        pending: 'लंबित',
        approved: 'स्वीकृत',
        rejected: 'अस्वीकृत',
        verified: 'सत्यापित',
        suspended: 'निलंबित',
        open: 'खुला',
        resolved: 'सुलझाया गया',
        reviewed: 'समीक्षित',
        accepted: 'स्वीकार किया गया',
        completed: 'पूर्ण',
        cancelled: 'रद्द',
        dispatched: 'रवाना',
        rescued_relocated: 'बचाया और पुनर्वासित',
        unlocated: 'नहीं मिला',
        closed: 'बंद',
      },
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
    hospitalSearch: {
      title: 'नज़दीकी अस्पताल खोजें (Google Maps)',
      subtitle:
        'Google Maps पर अपने वर्तमान स्थान के पास या भारत के किसी भी शहर, क्षेत्र या पिन कोड द्वारा नज़दीकी अस्पताल खोजें।',
      urgentWarningTitle: 'तत्काल चिकित्सा चेतावनी:',
      urgentWarningBody:
        'संदिग्ध सर्पदंश में तुरंत चिकित्सा देखभाल आवश्यक है। इस ऐप का उपयोग करने के लिए अस्पताल जाने या 112 / 108 पर कॉल करने में बिल्कुल देरी न करें।',
      confirmBeforeTravelTitle: 'जाने से पहले पुष्टि अवश्य करें:',
      confirmBeforeTravelBody:
        'SarpaSaathi यह दावा या गारंटी नहीं देता कि Google Maps पर दिखने वाले किसी अस्पताल में सर्पदंश एंटी-वेनम (ASV) उपलब्ध है। यात्रा शुरू करने से पहले अस्पताल को सीधे फ़ोन करके आपातकालीन और सर्पदंश उपचार की उपलब्धता की पुष्टि अवश्य करें।',
      useLocationTitle: 'अपने वर्तमान स्थान का उपयोग करें',
      useLocationDesc:
        'नीचे दिए गए बटन पर टैप करने पर ही ब्राउज़र से स्थान (Location) की अनुमति माँगी जाएगी।',
      useLocationBtn: 'मेरा वर्तमान स्थान उपयोग करें',
      locatingBtn: 'आपका स्थान प्राप्त किया जा रहा है...',
      retryLocationBtn: 'वर्तमान स्थान अपडेट करें',
      locationReadyLabel: 'स्थान निर्देशांक प्राप्त हुए',
      openCoordsMapsBtn: 'Google Maps में नज़दीकी अस्पताल खोलें',
      geoPermissionDenied:
        'स्थान की अनुमति अस्वीकार कर दी गई है। कृपया नीचे दिए गए मैन्युअल खोज बॉक्स में अपना शहर, क्षेत्र या पिन कोड दर्ज करें।',
      geoUnavailable:
        'इस समय आपका वर्तमान स्थान उपलब्ध नहीं हो सका। कृपया नीचे अपना शहर, क्षेत्र या पिन कोड मैन्युअल रूप से दर्ज करें।',
      geoTimeout:
        'स्थान प्राप्त करने का समय समाप्त हो गया। कृपया पुनः प्रयास करें या नीचे अपना शहर, क्षेत्र या पिन कोड दर्ज करें।',
      geoUnsupported:
        'इस ब्राउज़र में स्थान सेवा समर्थित नहीं है। कृपया नीचे अपना शहर, क्षेत्र या पिन कोड मैन्युअल रूप से दर्ज करें।',
      manualTitle: 'मैन्युअल स्थान खोज (संपूर्ण भारत)',
      manualDesc:
        'कोई भी भारतीय शहर, क्षेत्र या 6-अंकीय पिन कोड दर्ज करें (उदाहरण: देहरादून, ग्रेटर नोएडा, या 248001)।',
      manualPlaceholder: 'शहर, क्षेत्र या पिन कोड दर्ज करें (जैसे: Dehradun, Greater Noida)',
      manualSearchBtn: 'Google Maps पर अस्पताल खोजें',
      manualReadyPrefix: 'Google Maps अस्पताल खोज लिंक तैयार है:',
      openManualMapsBtn: 'Google Maps में अस्पताल खोलें',
      emptyQueryError:
        'खोजने से पहले कृपया कोई शहर, क्षेत्र या पिन कोड दर्ज करें (उदाहरण: देहरादून या ग्रेटर नोएडा)।',
      quickExamplesLabel: 'त्वरित उदाहरण:',
      quickExamples: ['देहरादून', 'ग्रेटर नोएडा', 'नई दिल्ली', 'लखनऊ'],
      offlineNote:
        'Google Maps परिणाम खोलने के लिए इंटरनेट आवश्यक है। आपात स्थिति में तुरंत 112 / 108 पर कॉल करें।',
      verifiedDirectoryHeading: 'स्वतंत्र रूप से सत्यापित अस्पताल रिकॉर्ड',
    },
    pwa: {
      installShort: 'इंस्टॉल',
      installFull: 'ऐप इंस्टॉल करें',
      installIOS: 'iOS पर इंस्टॉल करें',
      iosModalTitle: 'iPhone / iPad पर SarpaSaathi इंस्टॉल करें',
      iosModalDesc: 'सर्पदंश आपातकालीन सहायता और सहेजी गई प्रजातियों तक तुरंत ऑफ़लाइन पहुँच के लिए इंस्टॉल करें:',
      iosStep1: 'Safari टूलबार में Share आइकन पर टैप करें।',
      iosStep2: 'नीचे स्क्रॉल करके Add to Home Screen चुनें।',
      iosStep3: 'ऊपर दाईं ओर Add पर टैप करें।',
      gotIt: 'समझ गया',
    },
    mapUi: {
      approxLocation: 'आपका अनुमानित स्थान',
      demoDataPopup: 'DEMO DATA — केवल नमूना प्रविष्टि',
      viewProfile: 'प्रोफ़ाइल देखें',
      openDirections: 'दिशा-निर्देश खोलें',
      ariaLabel: 'सत्यापित रेस्क्यूअर और अस्पतालों का इंटरैक्टिव OpenStreetMap मानचित्र',
    },
    errorBoundary: {
      title: 'SarpaSaathi रिकवरी दृश्य',
      defaultFriendly: 'इस अनुभाग को लोड करने में कुछ समस्या आ गई।',
      reloadBtn: 'ऐप पुनः लोड करें',
    },
    geo: {
      unsupported: 'इस ब्राउज़र में स्थान सेवा (Geolocation) उपलब्ध नहीं है। कृपया शहर या पिन से खोजें।',
      requesting: 'ब्राउज़र से स्थान की अनुमति माँगी जा रही है...',
      centred: 'आपके अनुमानित स्थान के आधार पर मानचित्र केंद्रित कर दिया गया है।',
      declined: 'स्थान अनुमति अस्वीकार की गई। आप शहर या पिन कोड से खोज जारी रख सकते हैं।',
    },
    systemErrors: {
      signInNoticePrefix: 'साइन-इन सूचना:',
      signInFallback: 'Google साइन-इन पूरा नहीं हो सका। कृपया ब्राउज़र में पॉप-अप अनुमति जाँचें।',
      syncFailed: 'खाता कार्यक्षेत्र सिंक करने में समस्या आई।',
      unexpectedServer: 'पहचान सर्वर से अनपेक्षित उत्तर प्राप्त हुआ।',
      serverHttpError: 'पहचान सेवा से त्रुटि प्राप्त हुई। कृपया पुनः प्रयास करें।',
      identifyFailed: 'पहचान विफल रही। सुरक्षित दूरी बनाए रखें और सत्यापित रेस्क्यूअर से संपर्क करें।',
      pleaseSignIn: 'कृपया पहले साइन इन करें।',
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
        'ये रिकॉर्ड स्पष्ट रूप से DEMO DATA के रूप में चिह्नित हैं और लाइव अवलोकन या वास्तविक फ़ोन नंबर नहीं हैं।',
      unverifiedNotice: 'जानकारी अभी प्रमाणित नहीं है।',
      viewAll: 'सभी देखें',
      openMaps: 'दिशा-निर्देश खोलें',
      call: 'कॉल करें',
      languageLabel: 'भाषा',
    },
  },
};
