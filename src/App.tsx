import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  BookOpen,
  Camera,
  Home,
  LifeBuoy,
  User,
  X,
} from 'lucide-react';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import { BrandLogo } from './components/BrandLogo';
import { ErrorBoundary } from './components/ErrorBoundary';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { CreatorSocialStrip } from './components/SocialLinks';
import { DEMO_SIGHTINGS } from './data/demoRecords';
import { LEARNING_LESSONS } from './data/educationSeed';
import { SPECIES_SEED } from './data/speciesSeed';
import { auth, testFirestoreConnection } from './firebase';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { TRANSLATIONS } from './i18n/translations';
import {
  adminAddHospital,
  adminAddSpeciesRecord,
  adminApproveRescuerApplication,
  adminDeleteRescuer,
  adminDeleteSighting,
  adminModerateSighting,
  adminRejectRescuerApplication,
  adminResolveFeedback,
  adminUpdateRescuerStatus,
  checkIsAdmin,
  createRescueCase,
  ensureUserProfile,
  fetchAdminDashboardData,
  fetchIdentificationHistory,
  fetchLiveAdminSpecies,
  fetchMyRescuerApplications,
  fetchMySightings,
  fetchRescuerCases,
  fetchRescuerOwnRecord,
  fetchRescuerRequests,
  fetchVerifiedHospitals,
  fetchVerifiedRescuers,
  fetchApprovedSightings,
  requestSightingDeletion,
  saveIdentificationToHistory,
  signInWithGoogle,
  signOutUser,
  submitCitizenSighting,
  submitFeedback,
  submitRescuerApplication,
  updateRescueRequestStatus,
  updateRescuerSelfListing,
  updateUserProfileFields,
} from './services/firestoreService';
import type {
  FeedbackRecord,
  HospitalRecord,
  IdentificationHistoryItem,
  IdentificationResultData,
  LanguageCode,
  LearningLesson,
  RescueCaseRecord,
  RescueRequestRecord,
  RescuerApplicationRecord,
  RescuerRecord,
  ScreenRoute,
  SightingRecord,
  SpeciesCategory,
  SpeciesProfile,
  UserProfileData,
} from './types/domain';
import type { ProcessedImagePayload } from './utils/imageUtils';
import { AcademyAndEducationViews, EmergencyScreen, EncyclopediaScreen, SafetyCentreScreen, SpeciesDetailScreen } from './views/EncyclopediaAndEducationViews';
import { HomeScreen, WelcomeScreen } from './views/HomeAndOnboardingViews';
import { IdentifyViews } from './views/IdentifyViews';
import { ProfileAndAdminViews } from './views/ProfileAndAdminViews';
import { RescueAndMapViews } from './views/RescueAndMapViews';

const STORAGE_KEYS = {
  language: 'sarpasaathi_lang',
  onboarded: 'sarpasaathi_onboarded',
  savedSpecies: 'sarpasaathi_saved_species',
  completedLessons: 'sarpasaathi_completed_lessons',
  quizScores: 'sarpasaathi_quiz_scores',
  certificate: 'sarpasaathi_certificate',
  showDemo: 'sarpasaathi_show_demo',
};

function readStorageJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const isOnline = useOnlineStatus();

  const [language, setLanguage] = useState<LanguageCode>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.language);
    return saved === 'hi' ? 'hi' : 'en';
  });

  const [route, setRoute] = useState<ScreenRoute>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#emergency') {
      return 'emergency';
    }
    const onboarded = localStorage.getItem(STORAGE_KEYS.onboarded);
    return onboarded === 'true' ? 'home' : 'welcome';
  });

  const [showDemoData, setShowDemoData] = useState<boolean>(() => {
    const raw = localStorage.getItem(STORAGE_KEYS.showDemo);
    return raw === null ? true : raw === 'true';
  });

  const [geminiConfigured, setGeminiConfigured] = useState<boolean | null>(null);
  const [bannerNotice, setBannerNotice] = useState<{ type: 'error' | 'info'; message: string } | null>(null);

  // Auth & User State
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfileData | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  // Local + Synced Progress State
  const [savedSpeciesIds, setSavedSpeciesIds] = useState<string[]>(() =>
    readStorageJson<string[]>(STORAGE_KEYS.savedSpecies, ['naja-naja'])
  );
  const [completedLessonIds, setCompletedLessonIds] = useState<string[]>(() =>
    readStorageJson<string[]>(STORAGE_KEYS.completedLessons, [])
  );
  const [quizScores, setQuizScores] = useState<Record<string, number>>(() =>
    readStorageJson<Record<string, number>>(STORAGE_KEYS.quizScores, {})
  );
  const [certificateIssuedAt, setCertificateIssuedAt] = useState<string | undefined>(() =>
    localStorage.getItem(STORAGE_KEYS.certificate) || undefined
  );

  // Live Firestore Data
  const [adminManagedSpecies, setAdminManagedSpecies] = useState<SpeciesProfile[]>([]);
  const [liveRescuers, setLiveRescuers] = useState<RescuerRecord[]>([]);
  const [liveHospitals, setLiveHospitals] = useState<HospitalRecord[]>([]);
  const [liveApprovedSightings, setLiveApprovedSightings] = useState<SightingRecord[]>([]);
  const [identificationHistory, setIdentificationHistory] = useState<IdentificationHistoryItem[]>([]);
  const [mySightings, setMySightings] = useState<SightingRecord[]>([]);
  const [myApplications, setMyApplications] = useState<RescuerApplicationRecord[]>([]);
  const [ownRescuerListing, setOwnRescuerListing] = useState<RescuerRecord | null>(null);
  const [rescuerCases, setRescuerCases] = useState<RescueCaseRecord[]>([]);
  const [rescuerRequests, setRescuerRequests] = useState<RescueRequestRecord[]>([]);
  const [adminData, setAdminData] = useState<{
    applications: Array<RescuerApplicationRecord & Record<string, unknown>>;
    rescuers: Array<RescuerRecord & Record<string, unknown>>;
    hospitals: Array<HospitalRecord & Record<string, unknown>>;
    sightings: Array<SightingRecord & Record<string, unknown>>;
    feedback: Array<FeedbackRecord & Record<string, unknown>>;
    adminSpecies: Array<SpeciesProfile & Record<string, unknown>>;
  } | null>(null);

  // Active Selection States
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesProfile>(SPECIES_SEED[0]);
  const [selectedLesson, setSelectedLesson] = useState<LearningLesson>(LEARNING_LESSONS[0]);
  const [selectedRescuer, setSelectedRescuer] = useState<RescuerRecord | null>(null);
  const [identificationResult, setIdentificationResult] = useState<IdentificationResultData | null>(null);
  const [pendingImagePayload, setPendingImagePayload] = useState<ProcessedImagePayload | null>(null);
  const [identifyError, setIdentifyError] = useState<string | null>(null);

  // Voluntary Geolocation
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [locationStatus, setLocationStatus] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const speciesCatalog = useMemo(() => {
    const map = new Map<string, SpeciesProfile>();
    SPECIES_SEED.forEach((sp) => map.set(sp.id, sp));
    adminManagedSpecies.forEach((sp) => map.set(sp.id, sp));
    return Array.from(map.values());
  }, [adminManagedSpecies]);

  const featuredSpecies = useMemo(() => {
    const weekNumber = Math.floor(Date.now() / (7 * 24 * 60 * 60 * 1000));
    return speciesCatalog[weekNumber % speciesCatalog.length] || speciesCatalog[0];
  }, [speciesCatalog]);

  const displayedRescuers = useMemo(() => {
    return liveRescuers;
  }, [liveRescuers]);

  const displayedHospitals = useMemo(() => {
    return liveHospitals.filter((h) => !h.isDemo && h.verificationStatus === 'verified');
  }, [liveHospitals]);

  const displayedSightings = useMemo(() => {
    return showDemoData ? [...liveApprovedSightings, ...DEMO_SIGHTINGS] : liveApprovedSightings;
  }, [liveApprovedSightings, showDemoData]);

  const navigate = useCallback((nextRoute: ScreenRoute) => {
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleChangeLanguage = useCallback(
    async (lang: LanguageCode) => {
      setLanguage(lang);
      localStorage.setItem(STORAGE_KEYS.language, lang);
      if (firebaseUser) {
        try {
          await updateUserProfileFields(firebaseUser.uid, { preferredLanguage: lang });
        } catch {
          // Local preference remains saved
        }
      }
    },
    [firebaseUser]
  );

  const handleToggleDemoData = useCallback((val: boolean) => {
    setShowDemoData(val);
    localStorage.setItem(STORAGE_KEYS.showDemo, String(val));
  }, []);

  const loadPublicDirectories = useCallback(async () => {
    try {
      const [rescuers, hospitals, sightings, liveSpecies] = await Promise.all([
        fetchVerifiedRescuers().catch(() => []),
        fetchVerifiedHospitals().catch(() => []),
        fetchApprovedSightings().catch(() => []),
        fetchLiveAdminSpecies().catch(() => []),
      ]);
      setLiveRescuers(rescuers);
      setLiveHospitals(hospitals);
      setLiveApprovedSightings(sightings);
      setAdminManagedSpecies(liveSpecies);
    } catch {
      // Offline or cold start fallback handled cleanly
    }
  }, []);

  const loadUserWorkspace = useCallback(async (user: FirebaseUser) => {
    try {
      const [profile, adminFlag, history, sightings, apps, ownRescuer] = await Promise.all([
        ensureUserProfile(user, language),
        checkIsAdmin(user),
        fetchIdentificationHistory(user.uid).catch(() => []),
        fetchMySightings(user.uid).catch(() => []),
        fetchMyRescuerApplications(user.uid).catch(() => []),
        fetchRescuerOwnRecord(user.uid).catch(() => null),
      ]);

      setUserProfile(profile);
      setIsAdmin(adminFlag);
      setIdentificationHistory(history);
      setMySightings(sightings);
      setMyApplications(apps);
      setOwnRescuerListing(ownRescuer);

      if (profile.savedSpeciesIds.length > 0) {
        setSavedSpeciesIds((prev) => {
          const merged = Array.from(new Set([...prev, ...profile.savedSpeciesIds]));
          localStorage.setItem(STORAGE_KEYS.savedSpecies, JSON.stringify(merged));
          return merged;
        });
      }
      if (profile.completedLessonIds.length > 0) {
        setCompletedLessonIds((prev) => {
          const merged = Array.from(new Set([...prev, ...profile.completedLessonIds]));
          localStorage.setItem(STORAGE_KEYS.completedLessons, JSON.stringify(merged));
          return merged;
        });
      }
      if (profile.certificateIssuedAt) {
        setCertificateIssuedAt(profile.certificateIssuedAt);
        localStorage.setItem(STORAGE_KEYS.certificate, profile.certificateIssuedAt);
      }

      if (ownRescuer && ownRescuer.verificationStatus === 'verified') {
        const [cases, reqs] = await Promise.all([
          fetchRescuerCases(user.uid).catch(() => []),
          fetchRescuerRequests(user.uid).catch(() => []),
        ]);
        setRescuerCases(cases);
        setRescuerRequests(reqs);
      }

      if (adminFlag) {
        const dashboard = await fetchAdminDashboardData().catch(() => null);
        if (dashboard) setAdminData(dashboard);
      }
    } catch (err) {
      setBannerNotice({
        type: 'error',
        message: err instanceof Error ? err.message : t.systemErrors.syncFailed,
      });
    }
  }, [language, t.systemErrors.syncFailed]);

  useEffect(() => {
    testFirestoreConnection();
    loadPublicDirectories();

    fetch('/api/health')
      .then((r) => r.json())
      .then((data: { geminiConfigured?: boolean }) => {
        setGeminiConfigured(Boolean(data.geminiConfigured));
      })
      .catch(() => {
        setGeminiConfigured(false);
      });

    const unsub = onAuthStateChanged(auth, (user) => {
      setFirebaseUser(user);
      if (user) {
        loadUserWorkspace(user);
      } else {
        setUserProfile(null);
        setIsAdmin(false);
        setIdentificationHistory([]);
        setMySightings([]);
        setMyApplications([]);
        setOwnRescuerListing(null);
        setAdminData(null);
      }
    });

    return () => unsub();
  }, [loadPublicDirectories, loadUserWorkspace]);

  const handleSignIn = useCallback(async () => {
    setBannerNotice(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setBannerNotice({
        type: 'error',
        message:
          err instanceof Error
            ? `${t.systemErrors.signInNoticePrefix} ${err.message}`
            : t.systemErrors.signInFallback,
      });
    }
  }, [t.systemErrors.signInFallback, t.systemErrors.signInNoticePrefix]);

  const handleSignOut = useCallback(async () => {
    await signOutUser();
    if (route.startsWith('admin_') || route === 'rescuer_portal') {
      navigate('profile');
    }
  }, [navigate, route]);

  const handleToggleSaveSpecies = useCallback(
    async (speciesId: string) => {
      const next = savedSpeciesIds.includes(speciesId)
        ? savedSpeciesIds.filter((id) => id !== speciesId)
        : [...savedSpeciesIds, speciesId];
      setSavedSpeciesIds(next);
      localStorage.setItem(STORAGE_KEYS.savedSpecies, JSON.stringify(next));
      if (firebaseUser) {
        try {
          await updateUserProfileFields(firebaseUser.uid, { savedSpeciesIds: next });
        } catch {
          // Offline local persistence kept intact
        }
      }
    },
    [firebaseUser, savedSpeciesIds]
  );

  const handleCompleteLesson = useCallback(
    async (lessonId: string) => {
      if (completedLessonIds.includes(lessonId)) return;
      const next = [...completedLessonIds, lessonId];
      setCompletedLessonIds(next);
      localStorage.setItem(STORAGE_KEYS.completedLessons, JSON.stringify(next));
      if (firebaseUser) {
        try {
          await updateUserProfileFields(firebaseUser.uid, { completedLessonIds: next });
        } catch {
          // Local copy updated
        }
      }
    },
    [completedLessonIds, firebaseUser]
  );

  const handleFinishQuiz = useCallback(
    async (scorePercent: number) => {
      const updatedScores = {
        ...quizScores,
        coexistence_v1: Math.max(quizScores.coexistence_v1 || 0, scorePercent),
      };
      setQuizScores(updatedScores);
      localStorage.setItem(STORAGE_KEYS.quizScores, JSON.stringify(updatedScores));

      let certDate = certificateIssuedAt;
      if (scorePercent >= 75 && !certDate) {
        certDate = new Date().toLocaleDateString('en-IN', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        });
        setCertificateIssuedAt(certDate);
        localStorage.setItem(STORAGE_KEYS.certificate, certDate);
      }

      if (firebaseUser) {
        try {
          await updateUserProfileFields(firebaseUser.uid, {
            quizScores: updatedScores,
            ...(certDate ? { certificateIssuedAt: certDate } : {}),
          });
        } catch {
          // Saved locally
        }
      }
    },
    [certificateIssuedAt, firebaseUser, quizScores]
  );

  const handleSubmitImage = useCallback(
    async (payload: ProcessedImagePayload) => {
      setBannerNotice(null);
      setIdentifyError(null);
      setPendingImagePayload(payload);
      navigate('identify_loading');
      try {
        const res = await fetch('/api/identify', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept-Language': language,
          },
          body: JSON.stringify({
            imageBase64: payload.base64,
            mimeType: payload.mimeType,
            language,
          }),
        });

        const rawText = await res.text();
        let data: {
          ok?: boolean;
          result?: IdentificationResultData;
          error?: string;
        } = {};
        if (rawText) {
          try {
            data = JSON.parse(rawText) as {
              ok?: boolean;
              result?: IdentificationResultData;
              error?: string;
            };
          } catch {
            throw new Error(
              res.ok
                ? t.systemErrors.unexpectedServer
                : t.systemErrors.serverHttpError.replace('{status}', String(res.status))
            );
          }
        }

        if (!res.ok || !data.ok || !data.result) {
          throw new Error(data.error || t.systemErrors.identifyFailed);
        }

        const matched = speciesCatalog.find(
          (sp) => sp.scientificName.toLowerCase() === data.result!.scientificName.toLowerCase()
        );

        const enriched: IdentificationResultData = {
          ...data.result,
          submittedImageDataUrl: payload.dataUrl,
          matchedSpeciesId: matched?.id,
        };

        setPendingImagePayload(null);
        setIdentifyError(null);
        setIdentificationResult(enriched);
        navigate('identify_results');

        if (firebaseUser) {
          await saveIdentificationToHistory(firebaseUser.uid, enriched).catch(() => undefined);
          const refreshed = await fetchIdentificationHistory(firebaseUser.uid).catch(() => []);
          setIdentificationHistory(refreshed);
        }
      } catch (err) {
        const errorMsg =
          err instanceof Error ? err.message : t.systemErrors.identifyFailed;
        setIdentifyError(errorMsg);
        setBannerNotice({
          type: 'error',
          message: errorMsg,
        });
        navigate('identify_camera');
      }
    },
    [firebaseUser, language, navigate, speciesCatalog, t.systemErrors.identifyFailed, t.systemErrors.serverHttpError, t.systemErrors.unexpectedServer]
  );

  const handleRequestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setLocationStatus(t.geo.unsupported);
      return;
    }
    setLocationStatus(t.geo.requesting);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocationStatus(t.geo.centred);
      },
      () => {
        setLocationStatus(t.geo.declined);
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  }, [t.geo.centred, t.geo.declined, t.geo.requesting, t.geo.unsupported]);

  const handleRefreshAdmin = useCallback(async () => {
    if (!isAdmin) return;
    const data = await fetchAdminDashboardData();
    setAdminData(data);
    await loadPublicDirectories();
  }, [isAdmin, loadPublicDirectories]);

  // Welcome Onboarding Screen (Full-bleed pre-shell view)
  if (route === 'welcome') {
    return (
      <ErrorBoundary language={language}>
        <OfflineIndicator message={t.common.offlineNotice} />
        <WelcomeScreen
          t={t}
          language={language}
          onChangeLanguage={handleChangeLanguage}
          onEnter={() => {
            localStorage.setItem(STORAGE_KEYS.onboarded, 'true');
            navigate('home');
          }}
          onEmergency={() => {
            localStorage.setItem(STORAGE_KEYS.onboarded, 'true');
            navigate('emergency');
          }}
        />
      </ErrorBoundary>
    );
  }

  const activeMobileTab = (() => {
    if (route === 'home' || route === 'safety_centre') return 'home';
    if (route.startsWith('identify_')) return 'identify';
    if (route === 'encyclopedia' || route === 'species_detail' || route === 'academy' || route === 'lesson_detail' || route === 'quiz' || route === 'myth_buster') return 'explore';
    if (route === 'rescuer_search' || route === 'rescuer_profile' || route === 'hospital_search' || route === 'map' || route === 'sighting_form' || route === 'rescuer_apply' || route === 'rescuer_portal') return 'rescue';
    return 'profile';
  })();

  return (
    <ErrorBoundary language={language}>
      <div className="min-h-screen bg-[#F6F3E9] text-[#252C28] flex flex-col">
        <OfflineIndicator message={t.common.offlineNotice} />

        {/* Desktop & Mobile Top Navigation Header (Clean 3-Zone Architecture) */}
        <header className="sticky top-0 z-40 bg-[#F6F3E9]/95 backdrop-blur-md border-b border-[#252C28]/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
            {/* Zone 1: BrandLogo */}
            <button
              type="button"
              onClick={() => navigate('home')}
              className="text-left focus:outline-none cursor-pointer shrink-0"
              aria-label={`${t.brandName} — ${t.nav.home}`}
            >
              <BrandLogo variant="primary" />
            </button>

            {/* Zone 2: Desktop Primary Links (Single-line whitespace-nowrap) */}
            <nav aria-label={t.nav.home} className="hidden lg:flex items-center gap-1">
              {(
                [
                  { id: 'home', label: t.nav.home, target: 'home' as ScreenRoute },
                  { id: 'identify', label: t.nav.identify, target: 'identify_camera' as ScreenRoute },
                  { id: 'encyclopedia', label: t.nav.explore, target: 'encyclopedia' as ScreenRoute },
                  { id: 'rescue', label: t.nav.rescue, target: 'rescuer_search' as ScreenRoute },
                  { id: 'academy', label: t.nav.academy, target: 'academy' as ScreenRoute },
                ] as const
              ).map((item) => {
                const isActive =
                  route === item.target ||
                  (item.id === 'identify' && route.startsWith('identify_')) ||
                  (item.id === 'encyclopedia' && (route === 'encyclopedia' || route === 'species_detail')) ||
                  (item.id === 'rescue' && (route === 'rescuer_search' || route === 'rescuer_profile' || route === 'hospital_search' || route === 'map' || route === 'sighting_form')) ||
                  (item.id === 'academy' && (route === 'academy' || route === 'lesson_detail' || route === 'quiz' || route === 'myth_buster'));
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigate(item.target)}
                    className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#174B35] text-white'
                        : 'text-[#252C28]/80 hover:bg-[#DCE7DA]/50 hover:text-[#103426]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Language + Install + Profile + Emergency Primary CTA */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleChangeLanguage(language === 'en' ? 'hi' : 'en')}
                className="rounded-xl border border-[#252C28]/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#103426] hover:bg-[#DCE7DA]/40 whitespace-nowrap shrink-0 cursor-pointer"
                aria-label={t.common.languageLabel}
              >
                {language === 'en' ? 'हिन्दी' : 'EN'}
              </button>

              <div className="hidden sm:block">
                <PWAInstallButton compact language={language} />
              </div>

              <button
                type="button"
                onClick={() => navigate('profile')}
                aria-label={t.nav.profile}
                className={`hidden lg:inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  route === 'profile' || route.startsWith('admin_')
                    ? 'bg-[#DCE7DA] text-[#103426]'
                    : 'bg-white border border-[#252C28]/15 text-[#252C28] hover:bg-[#DCE7DA]/40'
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span>{firebaseUser ? t.nav.profile : t.nav.signIn}</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('emergency')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-700 px-3.5 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-red-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <AlertOctagon className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">{t.nav.emergency}</span>
                <span className="sm:hidden">{t.nav.emergencyCompact}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Global Dismissible Error / Notice Banner */}
        {bannerNotice && (
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 pt-4">
            <div
              role="alert"
              className={`rounded-2xl p-4 flex items-start justify-between gap-3 text-sm ${
                bannerNotice.type === 'error'
                  ? 'bg-red-50 border border-red-200 text-red-950'
                  : 'bg-[#DCE7DA] border border-[#174B35]/20 text-[#103426]'
              }`}
            >
              <span>{bannerNotice.message}</span>
              <button
                type="button"
                onClick={() => setBannerNotice(null)}
                aria-label={t.common.cancel}
                className="p-1 rounded-lg hover:bg-black/5 cursor-pointer shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}

        {/* Main View Area */}
        <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 pb-10 lg:pb-12">
          {route === 'home' && (
            <HomeScreen
              t={t}
              language={language}
              featuredSpecies={featuredSpecies}
              onNavigate={navigate}
              onOpenSpecies={(sp) => {
                setSelectedSpecies(sp);
                navigate('species_detail');
              }}
            />
          )}

          {(route === 'identify_camera' ||
            route === 'identify_upload' ||
            route === 'identify_loading' ||
            route === 'identify_results' ||
            route === 'identify_alternatives') && (
            <IdentifyViews
              mode={
                route === 'identify_camera'
                  ? 'camera'
                  : route === 'identify_upload'
                  ? 'upload'
                  : route === 'identify_loading'
                  ? 'loading'
                  : route === 'identify_results'
                  ? 'results'
                  : 'alternatives'
              }
              t={t}
              language={language}
              isOnline={isOnline}
              isSignedIn={Boolean(firebaseUser)}
              speciesCatalog={speciesCatalog}
              currentResult={identificationResult}
              initialPreview={pendingImagePayload}
              identifyError={identifyError}
              onPreviewChange={(payload) => {
                setPendingImagePayload(payload);
                setIdentifyError(null);
                setBannerNotice(null);
              }}
              onClearIdentifyError={() => setIdentifyError(null)}
              onBack={() => navigate('home')}
              onNavigate={navigate}
              onOpenSpecies={(sp) => {
                setSelectedSpecies(sp);
                navigate('species_detail');
              }}
              onSubmitImage={handleSubmitImage}
              onSubmitFeedback={async (helpful, comment) => {
                if (!firebaseUser) {
                  await handleSignIn();
                  return;
                }
                await submitFeedback(firebaseUser.uid, {
                  type: 'ai_identification',
                  targetId: identificationResult?.scientificName || 'unidentified',
                  helpful,
                  comment,
                });
              }}
            />
          )}

          {route === 'encyclopedia' && (
            <EncyclopediaScreen
              t={t}
              language={language}
              speciesCatalog={speciesCatalog}
              savedIds={savedSpeciesIds}
              onToggleSave={handleToggleSaveSpecies}
              onSelectSpecies={(sp) => {
                setSelectedSpecies(sp);
                navigate('species_detail');
              }}
            />
          )}

          {route === 'species_detail' && (
            <SpeciesDetailScreen
              species={selectedSpecies}
              t={t}
              language={language}
              isSaved={savedSpeciesIds.includes(selectedSpecies.id)}
              onToggleSave={() => handleToggleSaveSpecies(selectedSpecies.id)}
              onBack={() => navigate('encyclopedia')}
              onFindRescuer={() => navigate('rescuer_search')}
            />
          )}

          {route === 'emergency' && (
            <EmergencyScreen
              t={t}
              language={language}
              onChangeLanguage={handleChangeLanguage}
              onNavigate={navigate}
            />
          )}

          {route === 'safety_centre' && (
            <SafetyCentreScreen language={language} t={t} onNavigate={navigate} />
          )}

          {(route === 'academy' ||
            route === 'lesson_detail' ||
            route === 'quiz' ||
            route === 'myth_buster') && (
            <AcademyAndEducationViews
              view={
                route === 'academy'
                  ? 'academy'
                  : route === 'lesson_detail'
                  ? 'lesson'
                  : route === 'quiz'
                  ? 'quiz'
                  : 'myths'
              }
              language={language}
              t={t}
              selectedLesson={selectedLesson}
              completedLessonIds={completedLessonIds}
              quizScores={quizScores}
              certificateIssuedAt={certificateIssuedAt}
              onSelectLesson={(lesson) => {
                setSelectedLesson(lesson);
                navigate('lesson_detail');
              }}
              onCompleteLesson={handleCompleteLesson}
              onFinishQuiz={handleFinishQuiz}
              onNavigate={navigate}
            />
          )}

          {(route === 'rescuer_search' ||
            route === 'rescuer_profile' ||
            route === 'hospital_search' ||
            route === 'map' ||
            route === 'sighting_form' ||
            route === 'rescuer_apply' ||
            route === 'rescuer_portal') && (
            <RescueAndMapViews
              view={route}
              t={t}
              language={language}
              isOnline={isOnline}
              isSignedIn={Boolean(firebaseUser)}
              showDemoData={showDemoData}
              onToggleDemoData={handleToggleDemoData}
              rescuers={displayedRescuers}
              hospitals={displayedHospitals}
              approvedSightings={displayedSightings}
              selectedRescuer={selectedRescuer || displayedRescuers[0] || null}
              myApplications={myApplications}
              ownRescuerListing={ownRescuerListing}
              rescuerCases={rescuerCases}
              rescuerRequests={rescuerRequests}
              userLocation={userLocation}
              locationStatus={locationStatus}
              onRequestLocation={handleRequestLocation}
              onSelectRescuer={(r) => {
                setSelectedRescuer(r);
                navigate('rescuer_profile');
              }}
              onNavigate={navigate}
              onReportListing={async (type, targetId, comment) => {
                if (!firebaseUser) return;
                await submitFeedback(firebaseUser.uid, { type, targetId, comment });
              }}
              onSubmitSighting={async (form) => {
                if (!firebaseUser) {
                  throw new Error(t.systemErrors.pleaseSignIn);
                }
                await submitCitizenSighting(firebaseUser.uid, form);
                const updated = await fetchMySightings(firebaseUser.uid).catch(() => []);
                setMySightings(updated);
              }}
              onSubmitRescuerApp={async (form) => {
                if (!firebaseUser) {
                  throw new Error(t.systemErrors.pleaseSignIn);
                }
                await submitRescuerApplication(firebaseUser.uid, form);
                const updated = await fetchMyRescuerApplications(firebaseUser.uid).catch(() => []);
                setMyApplications(updated);
              }}
              onUpdateRescuerSelf={async (updates) => {
                if (!firebaseUser) return;
                await updateRescuerSelfListing(firebaseUser.uid, updates);
                const updated = await fetchRescuerOwnRecord(firebaseUser.uid).catch(() => null);
                setOwnRescuerListing(updated);
                await loadPublicDirectories();
              }}
              onCreateRescueCase={async (data) => {
                if (!firebaseUser) return;
                await createRescueCase(firebaseUser.uid, data);
                const cases = await fetchRescuerCases(firebaseUser.uid).catch(() => []);
                setRescuerCases(cases);
              }}
              onUpdateRequestStatus={async (reqId, status) => {
                if (!firebaseUser) return;
                await updateRescueRequestStatus(reqId, status);
                const reqs = await fetchRescuerRequests(firebaseUser.uid).catch(() => []);
                setRescuerRequests(reqs);
              }}
              onSignIn={handleSignIn}
            />
          )}

          {(route === 'profile' ||
            route === 'saved_species' ||
            route === 'identification_history' ||
            route === 'admin_dashboard' ||
            route === 'admin_species' ||
            route === 'admin_rescuers' ||
            route === 'admin_hospitals' ||
            route === 'admin_sightings' ||
            route === 'settings' ||
            route === 'privacy_about') && (
            <ProfileAndAdminViews
              view={route}
              t={t}
              language={language}
              onChangeLanguage={handleChangeLanguage}
              showDemoData={showDemoData}
              onToggleDemoData={handleToggleDemoData}
              geminiConfigured={geminiConfigured}
              isSignedIn={Boolean(firebaseUser)}
              isAdmin={isAdmin}
              userProfile={userProfile}
              speciesCatalog={speciesCatalog}
              savedSpeciesIds={savedSpeciesIds}
              identificationHistory={identificationHistory}
              mySightings={mySightings}
              adminData={adminData}
              onSignIn={handleSignIn}
              onSignOut={handleSignOut}
              onNavigate={navigate}
              onOpenSpecies={(sp) => {
                setSelectedSpecies(sp);
                navigate('species_detail');
              }}
              onToggleSaveSpecies={handleToggleSaveSpecies}
              onRequestSightingDelete={async (id) => {
                await requestSightingDeletion(id);
                if (firebaseUser) {
                  const updated = await fetchMySightings(firebaseUser.uid).catch(() => []);
                  setMySightings(updated);
                }
              }}
              onRequestAccountDeletion={async () => {
                if (!firebaseUser) return;
                await updateUserProfileFields(firebaseUser.uid, { accountDeletionRequested: true });
                setUserProfile((p) => (p ? { ...p, accountDeletionRequested: true } : p));
              }}
              onRefreshAdmin={handleRefreshAdmin}
              onApproveRescuerApp={async (app, lat, lng) => {
                await adminApproveRescuerApplication(app, lat, lng);
                await handleRefreshAdmin();
              }}
              onRejectRescuerApp={async (id, reason) => {
                await adminRejectRescuerApplication(id, reason);
                await handleRefreshAdmin();
              }}
              onUpdateRescuerStatus={async (id, status) => {
                await adminUpdateRescuerStatus(id, status);
                await handleRefreshAdmin();
              }}
              onDeleteRescuer={async (id) => {
                await adminDeleteRescuer(id);
                await handleRefreshAdmin();
              }}
              onAddHospital={async (payload) => {
                await adminAddHospital(payload);
                await handleRefreshAdmin();
              }}
              onModerateSighting={async (id, status) => {
                await adminModerateSighting(id, status);
                await handleRefreshAdmin();
              }}
              onDeleteSighting={async (id) => {
                await adminDeleteSighting(id);
                await handleRefreshAdmin();
              }}
              onAddSpecies={async (payload: {
                commonName: string;
                scientificName: string;
                hindiName: string;
                family: string;
                category: SpeciesCategory;
                medicalSignificance: string;
                conservationStatus: string;
                distribution: string;
                referenceSource: string;
              }) => {
                await adminAddSpeciesRecord(payload);
                await handleRefreshAdmin();
              }}
              onResolveFeedback={async (id) => {
                await adminResolveFeedback(id);
                await handleRefreshAdmin();
              }}
            />
          )}
        </main>

        {/* Responsive Editorial Footer */}
        <footer className="bg-[#103426] text-[#F6F3E9] border-t border-white/10 pb-24 lg:pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div className="space-y-1.5">
                <BrandLogo variant="dark" showTagline taglineText={t.tagline} />
                <p className="text-xs font-medium text-[#B69A55]">{t.projectBy}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[#DCE7DA]">
                <button type="button" onClick={() => navigate('safety_centre')} className="hover:text-white cursor-pointer">
                  {t.nav.safety}
                </button>
                <button type="button" onClick={() => navigate('myth_buster')} className="hover:text-white cursor-pointer">
                  {t.nav.myths}
                </button>
                <button type="button" onClick={() => navigate('map')} className="hover:text-white cursor-pointer">
                  {t.footer.rescuerHospitalMap}
                </button>
                <button type="button" onClick={() => navigate('rescuer_apply')} className="hover:text-white cursor-pointer">
                  {t.footer.applyAsRescuer}
                </button>
                <button type="button" onClick={() => navigate('privacy_about')} className="hover:text-white cursor-pointer">
                  {t.footer.privacyPolicy}
                </button>
                <button type="button" onClick={() => navigate('welcome')} className="hover:text-white cursor-pointer">
                  {t.footer.onboarding}
                </button>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4">
              <CreatorSocialStrip t={t.socials} variant="dark" />
            </div>
          </div>
        </footer>

        {/* Mobile 5-Tab Bottom Navigation Bar */}
        <nav
          aria-label={t.nav.home}
          className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#252C28]/10 px-2 py-1.5"
        >
          <div className="grid grid-cols-5 gap-1">
            {(
              [
                { id: 'home', label: t.nav.home, target: 'home' as ScreenRoute, icon: Home },
                { id: 'identify', label: t.nav.identify, target: 'identify_camera' as ScreenRoute, icon: Camera },
                { id: 'explore', label: t.nav.explore, target: 'encyclopedia' as ScreenRoute, icon: BookOpen },
                { id: 'rescue', label: t.nav.rescue, target: 'rescuer_search' as ScreenRoute, icon: LifeBuoy },
                { id: 'profile', label: t.nav.profile, target: 'profile' as ScreenRoute, icon: User },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeMobileTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(tab.target)}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl text-[11px] font-medium transition-colors cursor-pointer ${
                    active ? 'text-[#174B35] bg-[#DCE7DA]/50' : 'text-[#252C28]/65'
                  }`}
                >
                  <Icon className="h-5 w-5 mb-0.5" />
                  <span className="truncate max-w-full px-0.5">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </ErrorBoundary>
  );
}
