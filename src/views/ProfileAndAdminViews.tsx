import React, { useState } from 'react';
import {
  ArrowLeft,
  BookmarkCheck,
  CheckCircle2,
  History,
  LogOut,
  Settings,
  Shield,
  ShieldCheck,
  Trash2,
  User,
} from 'lucide-react';
import { FIREBASE_CONFIG_STATUS } from '../firebase';
import { ContactUsSection } from '../components/SocialLinks';
import { getLocalizedSpecies } from '../data/speciesTranslationsHi';
import type { TranslationDictionary } from '../i18n/translations';
import type {
  FeedbackRecord,
  HospitalRecord,
  IdentificationHistoryItem,
  LanguageCode,
  RescuerApplicationRecord,
  RescuerRecord,
  ScreenRoute,
  SightingRecord,
  SpeciesCategory,
  SpeciesProfile,
  UserProfileData,
} from '../types/domain';

interface ProfileAdminProps {
  view:
    | 'profile'
    | 'saved_species'
    | 'identification_history'
    | 'admin_dashboard'
    | 'admin_species'
    | 'admin_rescuers'
    | 'admin_hospitals'
    | 'admin_sightings'
    | 'settings'
    | 'privacy_about';
  t: TranslationDictionary;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  showDemoData: boolean;
  onToggleDemoData: (val: boolean) => void;
  geminiConfigured: boolean | null;
  isSignedIn: boolean;
  isAdmin: boolean;
  userProfile: UserProfileData | null;
  speciesCatalog: SpeciesProfile[];
  savedSpeciesIds: string[];
  identificationHistory: IdentificationHistoryItem[];
  mySightings: SightingRecord[];
  adminData: {
    applications: Array<RescuerApplicationRecord & Record<string, unknown>>;
    rescuers: Array<RescuerRecord & Record<string, unknown>>;
    hospitals: Array<HospitalRecord & Record<string, unknown>>;
    sightings: Array<SightingRecord & Record<string, unknown>>;
    feedback: Array<FeedbackRecord & Record<string, unknown>>;
    adminSpecies: Array<SpeciesProfile & Record<string, unknown>>;
  } | null;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  onNavigate: (route: ScreenRoute) => void;
  onOpenSpecies: (species: SpeciesProfile) => void;
  onToggleSaveSpecies: (id: string) => void;
  onRequestSightingDelete: (id: string) => Promise<void>;
  onRequestAccountDeletion: () => Promise<void>;
  onRefreshAdmin: () => Promise<void>;
  onApproveRescuerApp: (app: RescuerApplicationRecord, lat: number, lng: number) => Promise<void>;
  onRejectRescuerApp: (id: string, reason: string) => Promise<void>;
  onUpdateRescuerStatus: (id: string, status: 'verified' | 'suspended') => Promise<void>;
  onDeleteRescuer: (id: string) => Promise<void>;
  onAddHospital: (payload: { name: string; city: string; state: string; phone: string; lat: number; lng: number; source: string }) => Promise<void>;
  onModerateSighting: (id: string, status: 'approved' | 'rejected') => Promise<void>;
  onDeleteSighting: (id: string) => Promise<void>;
  onAddSpecies: (payload: {
    commonName: string;
    scientificName: string;
    hindiName: string;
    family: string;
    category: SpeciesCategory;
    medicalSignificance: string;
    conservationStatus: string;
    distribution: string;
    referenceSource: string;
  }) => Promise<void>;
  onResolveFeedback: (id: string) => Promise<void>;
}

export const ProfileAndAdminViews: React.FC<ProfileAdminProps> = ({
  view,
  t,
  language,
  onChangeLanguage,
  showDemoData,
  onToggleDemoData,
  geminiConfigured,
  isSignedIn,
  isAdmin,
  userProfile,
  speciesCatalog,
  savedSpeciesIds,
  identificationHistory,
  mySightings,
  adminData,
  onSignIn,
  onSignOut,
  onNavigate,
  onOpenSpecies,
  onToggleSaveSpecies,
  onRequestSightingDelete,
  onRequestAccountDeletion,
  onRefreshAdmin,
  onApproveRescuerApp,
  onRejectRescuerApp,
  onUpdateRescuerStatus,
  onDeleteRescuer,
  onAddHospital,
  onModerateSighting,
  onDeleteSighting,
  onAddSpecies,
  onResolveFeedback,
}) => {
  const [hospitalForm, setHospitalForm] = useState({
    name: '',
    city: '',
    state: '',
    phone: '',
    lat: '18.5204',
    lng: '73.8567',
    source: '',
  });
  const [speciesForm, setSpeciesForm] = useState({
    commonName: '',
    scientificName: '',
    hindiName: '',
    family: 'Colubridae',
    category: 'non_venomous' as SpeciesCategory,
    medicalSignificance: '',
    conservationStatus: '',
    distribution: '',
    referenceSource: '',
  });
  const [adminStatusMsg, setAdminStatusMsg] = useState<string | null>(null);

  const translateStatus = (status: string) => t.profile.statusWordMap[status] || status;

  const translateFeedbackType = (type: string) => {
    if (type === 'ai_identification') {
      return language === 'hi' ? 'AI पहचान रिपोर्ट' : 'AI Identification';
    }
    if (type === 'rescuer_report') {
      return language === 'hi' ? 'रेस्क्यूअर रिपोर्ट' : 'Rescuer Report';
    }
    if (type === 'hospital_report') {
      return language === 'hi' ? 'अस्पताल रिपोर्ट' : 'Hospital Report';
    }
    return type;
  };

  // Screen 22: Saved Species
  if (view === 'saved_species') {
    const saved = speciesCatalog.filter((s) => savedSpeciesIds.includes(s.id));
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.profile.backToProfile}</span>
        </button>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
          {t.profile.savedSpeciesTitle}
        </h1>
        {saved.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 border border-[#252C28]/10 text-center space-y-3">
            <BookmarkCheck className="h-8 w-8 text-[#174B35] mx-auto" />
            <p className="text-sm text-[#252C28]/75">{t.profile.noSavedSpecies}</p>
            <button
              type="button"
              onClick={() => onNavigate('encyclopedia')}
              className="rounded-xl bg-[#174B35] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              {t.profile.browseEncyclopedia}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {saved.map((sp) => {
              const displaySp = getLocalizedSpecies(sp, language);
              return (
                <div key={sp.id} className="rounded-2xl bg-white p-5 border border-[#252C28]/10 flex justify-between gap-4">
                  <div>
                    <h3 className="font-editorial text-lg font-semibold text-[#103426]">{displaySp.commonName}</h3>
                    <p className="text-xs italic text-[#252C28]/75">{sp.scientificName}</p>
                    <button
                      type="button"
                      onClick={() => onOpenSpecies(sp)}
                      className="mt-2 text-xs font-semibold text-[#174B35] hover:underline cursor-pointer"
                    >
                      {t.profile.openOfflineProfile}
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleSaveSpecies(sp.id)}
                    className="text-xs text-red-700 hover:underline self-start cursor-pointer"
                  >
                    {t.profile.removeBtn}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Screen 23: Identification History
  if (view === 'identification_history') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.profile.backToProfile}</span>
        </button>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
          {t.profile.idHistoryTitle}
        </h1>
        {!isSignedIn ? (
          <div className="rounded-2xl bg-white p-8 border border-[#252C28]/10 text-center space-y-3">
            <p className="text-sm text-[#252C28]/80">{t.profile.signInHistoryNote}</p>
            <button type="button" onClick={onSignIn} className="rounded-xl bg-[#174B35] px-5 py-2.5 text-sm text-white cursor-pointer">
              {t.common.signInGoogle}
            </button>
          </div>
        ) : identificationHistory.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 border border-[#252C28]/10 text-center text-sm text-[#252C28]/70">
            {t.profile.noHistoryYet}
          </div>
        ) : (
          <div className="space-y-3">
            {identificationHistory.map((item) => {
              const localizedConfidence =
                t.identify.confidenceLabels[
                  item.confidenceCategory as keyof typeof t.identify.confidenceLabels
                ] || item.confidenceCategory;
              const localizedMedical =
                t.identify.medicalLabels[
                  item.medicalSignificance as keyof typeof t.identify.medicalLabels
                ] || item.medicalSignificance;
              return (
                <div key={item.id} className="rounded-2xl bg-white p-5 border border-[#252C28]/10 space-y-1">
                  <div className="flex flex-wrap justify-between gap-2 text-xs text-[#252C28]/65">
                    <span>
                      {t.profile.aiPreliminaryRecord} · {localizedConfidence}
                    </span>
                    <span>{item.createdAtLabel}</span>
                  </div>
                  <h3 className="font-editorial text-lg font-semibold text-[#103426]">
                    {item.possibleCommonName}{' '}
                    <span className="italic font-normal text-sm">({item.scientificName})</span>
                  </h3>
                  <p className="text-xs text-[#252C28]/80">
                    {localizedMedical}
                    {item.notes ? ` · ${item.notes}` : ''}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  // Screen 31: Settings & Language Selection
  if (view === 'settings') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.profile.backToProfile}</span>
        </button>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
          {t.profile.settingsTitle}
        </h1>
        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-[#103426]">{t.profile.interfaceLangTitle}</p>
              <p className="text-xs text-[#252C28]/70">{t.profile.interfaceLangDesc}</p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => onChangeLanguage('en')}
                className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
                  language === 'en' ? 'bg-[#174B35] text-white' : 'bg-[#F6F3E9] text-[#252C28]'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => onChangeLanguage('hi')}
                className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
                  language === 'hi' ? 'bg-[#174B35] text-white' : 'bg-[#F6F3E9] text-[#252C28]'
                }`}
              >
                हिन्दी (Hindi)
              </button>
            </div>
          </div>

          <div className="border-t border-[#252C28]/10 pt-4 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-[#103426]">{t.profile.demoToggleTitle}</p>
              <p className="text-xs text-[#252C28]/70">{t.profile.demoToggleDesc}</p>
            </div>
            <button
              type="button"
              onClick={() => onToggleDemoData(!showDemoData)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
                showDemoData ? 'bg-amber-100 text-amber-950' : 'bg-[#DCE7DA] text-[#103426]'
              }`}
            >
              {showDemoData ? t.profile.demoEnabledBtn : t.profile.liveOnlyBtn}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Screen 32: Privacy, About, Creator Contact & Integration Configuration Status
  if (view === 'privacy_about') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.profile.backToProfile}</span>
        </button>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
          {t.profile.privacyTitle}
        </h1>
        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4 text-sm text-[#252C28]/85 leading-relaxed">
          <h2 className="font-editorial text-xl font-semibold text-[#103426]">{t.profile.photoPrivacyTitle}</h2>
          <p>{t.profile.photoPrivacyPara1}</p>
          <p>{t.profile.photoPrivacyPara2}</p>

          <h2 className="font-editorial text-xl font-semibold text-[#103426] pt-2">
            {t.profile.serviceStatusTitle}
          </h2>
          <dl className="divide-y divide-[#252C28]/10 text-xs">
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="font-semibold">{t.profile.firebaseLabel}</dt>
              <dd>
                {FIREBASE_CONFIG_STATUS.configured
                  ? `${t.profile.firebaseConfiguredPrefix} (${FIREBASE_CONFIG_STATUS.projectId})`
                  : t.profile.firebaseMissing}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="font-semibold">{t.profile.geminiLabel}</dt>
              <dd>
                {geminiConfigured === null
                  ? t.profile.checkingStatus
                  : geminiConfigured
                  ? t.profile.geminiActive
                  : t.profile.geminiMissing}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="font-semibold">{t.profile.storageLabel}</dt>
              <dd>{FIREBASE_CONFIG_STATUS.storageConfigured ? t.profile.storageConfigured : t.profile.storageMissing}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="font-semibold">{t.profile.mapsLabel}</dt>
              <dd>{t.profile.mapsProviderValue}</dd>
            </div>
          </dl>
        </div>

        <ContactUsSection t={t.contactUs} projectBy={t.projectBy} />
      </div>
    );
  }

  // Screens 26–30: Administrator Dashboard & Management Sub-Screens
  if (
    view === 'admin_dashboard' ||
    view === 'admin_species' ||
    view === 'admin_rescuers' ||
    view === 'admin_hospitals' ||
    view === 'admin_sightings'
  ) {
    if (!isSignedIn || !isAdmin) {
      return (
        <div className="max-w-2xl mx-auto rounded-3xl bg-white p-8 border border-[#252C28]/10 text-center space-y-4">
          <Shield className="h-10 w-10 text-[#174B35] mx-auto" />
          <h1 className="font-editorial text-2xl font-semibold text-[#103426]">
            {t.profile.adminRequiredTitle}
          </h1>
          <p className="text-sm text-[#252C28]/80">{t.profile.adminRequiredBody}</p>
          {!isSignedIn && (
            <button
              type="button"
              onClick={onSignIn}
              className="rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
            >
              {t.common.signInGoogle}
            </button>
          )}
        </div>
      );
    }

    const AdminTabs = () => (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[
            { route: 'admin_dashboard' as ScreenRoute, label: t.profile.adminTabs.overview },
            { route: 'admin_rescuers' as ScreenRoute, label: t.profile.adminTabs.rescuers },
            { route: 'admin_hospitals' as ScreenRoute, label: t.profile.adminTabs.hospitals },
            { route: 'admin_sightings' as ScreenRoute, label: t.profile.adminTabs.sightings },
            { route: 'admin_species' as ScreenRoute, label: t.profile.adminTabs.species },
          ].map((tab) => (
            <button
              key={tab.route}
              type="button"
              onClick={() => onNavigate(tab.route)}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                view === tab.route
                  ? 'bg-[#174B35] text-white'
                  : 'bg-white border border-[#252C28]/15 text-[#252C28]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onRefreshAdmin}
          className="rounded-xl bg-[#DCE7DA] px-4 py-2 text-xs font-semibold text-[#103426] cursor-pointer"
        >
          {t.profile.refreshRecords}
        </button>
      </div>
    );

    return (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-medium text-[#B69A55]">{t.profile.roleProtectedBadge}</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
            {t.profile.adminConsoleTitle}
          </h1>
        </div>

        <AdminTabs />

        {adminStatusMsg && (
          <div className="rounded-xl bg-[#DCE7DA] px-4 py-2.5 text-xs font-semibold text-[#103426]">
            {adminStatusMsg}
          </div>
        )}

        {view === 'admin_rescuers' && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
              <h2 className="font-editorial text-xl font-semibold text-[#103426]">
                {t.profile.pendingAppsTitle} ({adminData?.applications.length || 0})
              </h2>
              {!adminData || adminData.applications.length === 0 ? (
                <p className="text-sm text-[#252C28]/70">{t.profile.noAppsFound}</p>
              ) : (
                <div className="space-y-3">
                  {adminData.applications.map((app) => (
                    <div key={app.id} className="rounded-xl bg-[#F6F3E9] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="text-sm space-y-0.5">
                        <p className="font-semibold text-[#103426]">
                          {app.name} · {app.city}, {app.state} ({translateStatus(app.status)})
                        </p>
                        <p className="text-xs text-[#252C28]/80">
                          {t.profile.phonePrefix} {app.phone} · {t.profile.areaPrefix} {app.serviceArea}
                        </p>
                        <p className="text-xs text-[#252C28]/70">{app.experience}</p>
                      </div>
                      {app.status === 'pending' && (
                        <div className="flex gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={async () => {
                              await onApproveRescuerApp(app, 20.5937, 78.9629);
                              setAdminStatusMsg(
                                language === 'hi'
                                  ? `${app.name} को सत्यापित रेस्क्यूअर निर्देशिका में स्वीकृत किया गया।`
                                  : `Approved ${app.name} into verified rescuers directory.`
                              );
                            }}
                            className="rounded-lg bg-[#174B35] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                          >
                            {t.profile.approveBtn}
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await onRejectRescuerApp(
                                app.id,
                                language === 'hi'
                                  ? 'सत्यापन आवश्यकताएँ अधूरी हैं'
                                  : 'Verification requirements incomplete'
                              );
                              setAdminStatusMsg(
                                language === 'hi'
                                  ? `${app.name} का आवेदन अस्वीकृत किया गया।`
                                  : `Rejected application from ${app.name}.`
                              );
                            }}
                            className="rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                          >
                            {t.profile.rejectBtn}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
              <h2 className="font-editorial text-xl font-semibold text-[#103426]">
                {t.profile.directoryRescuersTitle} ({adminData?.rescuers.length || 0})
              </h2>
              {!adminData || adminData.rescuers.length === 0 ? (
                <p className="text-sm text-[#252C28]/70">{t.profile.noLiveRescuers}</p>
              ) : (
                <div className="space-y-3">
                  {adminData.rescuers.map((r) => (
                    <div key={r.id} className="rounded-xl bg-[#F6F3E9] p-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-sm">
                        <p className="font-semibold text-[#103426]">
                          {r.name} · {translateStatus(r.verificationStatus)}
                        </p>
                        <p className="text-xs text-[#252C28]/75">
                          {r.city}, {r.state} · {r.phone}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            await onUpdateRescuerStatus(
                              r.id,
                              r.verificationStatus === 'verified' ? 'suspended' : 'verified'
                            );
                            setAdminStatusMsg(
                              language === 'hi'
                                ? 'रेस्क्यूअर सत्यापन स्थिति अपडेट की गई।'
                                : 'Updated rescuer verification status.'
                            );
                          }}
                          className="rounded-lg border border-[#252C28]/20 bg-white px-3 py-1.5 text-xs font-medium cursor-pointer"
                        >
                          {r.verificationStatus === 'verified' ? t.profile.suspendBtn : t.profile.reverifyBtn}
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await onDeleteRescuer(r.id);
                            setAdminStatusMsg(
                              language === 'hi' ? 'रेस्क्यूअर सूची हटा दी गई।' : 'Removed rescuer listing.'
                            );
                          }}
                          className="rounded-lg bg-red-700 px-3 py-1.5 text-xs text-white cursor-pointer"
                        >
                          {t.profile.removeBtn}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {view === 'admin_hospitals' && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
              <h2 className="font-editorial text-xl font-semibold text-[#103426]">{t.profile.addHospitalTitle}</h2>
              <form
                className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                onSubmit={async (e) => {
                  e.preventDefault();
                  await onAddHospital({
                    name: hospitalForm.name,
                    city: hospitalForm.city,
                    state: hospitalForm.state,
                    phone: hospitalForm.phone,
                    lat: Number(hospitalForm.lat) || 20.5937,
                    lng: Number(hospitalForm.lng) || 78.9629,
                    source: hospitalForm.source,
                  });
                  setAdminStatusMsg(
                    language === 'hi'
                      ? `सत्यापित अस्पताल जोड़ा गया: ${hospitalForm.name}`
                      : `Added verified hospital: ${hospitalForm.name}`
                  );
                  setHospitalForm({ name: '', city: '', state: '', phone: '', lat: '18.5204', lng: '73.8567', source: '' });
                }}
              >
                <input
                  type="text"
                  required
                  placeholder={t.profile.hospitalNamePlaceholder}
                  value={hospitalForm.name}
                  onChange={(e) => setHospitalForm((f) => ({ ...f, name: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder={t.rescue.cityPlaceholder}
                  value={hospitalForm.city}
                  onChange={(e) => setHospitalForm((f) => ({ ...f, city: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder={t.rescue.stateInputPlaceholder}
                  value={hospitalForm.state}
                  onChange={(e) => setHospitalForm((f) => ({ ...f, state: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder={t.profile.hospitalPhonePlaceholder}
                  value={hospitalForm.phone}
                  onChange={(e) => setHospitalForm((f) => ({ ...f, phone: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder={t.profile.hospitalSourcePlaceholder}
                  value={hospitalForm.source}
                  onChange={(e) => setHospitalForm((f) => ({ ...f, source: e.target.value }))}
                  className="sm:col-span-2 rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
                <button type="submit" className="sm:col-span-2 justify-self-start rounded-xl bg-[#174B35] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer">
                  {t.profile.saveHospitalBtn}
                </button>
              </form>
            </div>
            <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-2">
              <h3 className="font-semibold text-[#103426]">
                {t.profile.liveHospitalsTitle} ({adminData?.hospitals.length || 0})
              </h3>
              {adminData?.hospitals.map((h) => (
                <div key={h.id} className="text-xs bg-[#F6F3E9] p-3 rounded-xl">
                  <strong>{h.name}</strong> · {h.city}, {h.state} · {t.rescue.sourcePrefix} {h.source}
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'admin_sightings' && (
          <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
            <h2 className="font-editorial text-xl font-semibold text-[#103426]">
              {t.profile.moderationQueueTitle} ({adminData?.sightings.length || 0})
            </h2>
            {!adminData || adminData.sightings.length === 0 ? (
              <p className="text-sm text-[#252C28]/70">{t.profile.noPendingSightings}</p>
            ) : (
              <div className="space-y-3">
                {adminData.sightings.map((s) => (
                  <div key={s.id} className="rounded-xl bg-[#F6F3E9] p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-sm space-y-0.5">
                      <p className="font-semibold text-[#103426]">
                        {s.possibleSpecies || t.rescue.unidentifiedObservation} · {translateStatus(s.moderationStatus)}
                        {s.deletionRequested ? t.profile.deletionRequestedSuffix : ''}
                      </p>
                      <p className="text-xs text-[#252C28]/75">
                        {s.approximateArea}, {s.state} · {s.observedAt}
                      </p>
                      <p className="text-xs text-[#252C28]/80">{s.observation}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          await onModerateSighting(s.id, 'approved');
                          setAdminStatusMsg(
                            language === 'hi'
                              ? 'अनुमानित सार्वजनिक प्रदर्शन हेतु sighting स्वीकृत की गई।'
                              : 'Sighting approved for public approximate display.'
                          );
                        }}
                        className="rounded-lg bg-[#174B35] px-3 py-1.5 text-xs text-white cursor-pointer"
                      >
                        {t.profile.approveBtn}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await onModerateSighting(s.id, 'rejected');
                          setAdminStatusMsg(language === 'hi' ? 'Sighting अस्वीकृत की गई।' : 'Sighting rejected.');
                        }}
                        className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs text-white cursor-pointer"
                      >
                        {t.profile.rejectBtn}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await onDeleteSighting(s.id);
                          setAdminStatusMsg(language === 'hi' ? 'Sighting रिकॉर्ड हटाया गया।' : 'Deleted sighting record.');
                        }}
                        className="rounded-lg bg-red-700 px-3 py-1.5 text-xs text-white cursor-pointer"
                      >
                        {t.profile.deleteBtn}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {view === 'admin_species' && (
          <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
            <h2 className="font-editorial text-xl font-semibold text-[#103426]">
              {t.profile.addSpeciesTitle}
            </h2>
            <form
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              onSubmit={async (e) => {
                e.preventDefault();
                await onAddSpecies(speciesForm);
                setAdminStatusMsg(
                  language === 'hi'
                    ? `सत्यापित प्रजाति सहेजी गई: ${speciesForm.commonName}`
                    : `Saved verified species: ${speciesForm.commonName}`
                );
                setSpeciesForm({
                  commonName: '',
                  scientificName: '',
                  hindiName: '',
                  family: 'Colubridae',
                  category: 'non_venomous',
                  medicalSignificance: '',
                  conservationStatus: '',
                  distribution: '',
                  referenceSource: '',
                });
              }}
            >
              <input
                type="text"
                required
                placeholder={t.profile.commonNamePlaceholder}
                value={speciesForm.commonName}
                onChange={(e) => setSpeciesForm((f) => ({ ...f, commonName: e.target.value }))}
                className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder={t.profile.scientificNamePlaceholder}
                value={speciesForm.scientificName}
                onChange={(e) => setSpeciesForm((f) => ({ ...f, scientificName: e.target.value }))}
                className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder={t.profile.hindiNamePlaceholder}
                value={speciesForm.hindiName}
                onChange={(e) => setSpeciesForm((f) => ({ ...f, hindiName: e.target.value }))}
                className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <select
                value={speciesForm.category}
                onChange={(e) => setSpeciesForm((f) => ({ ...f, category: e.target.value as SpeciesCategory }))}
                className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm bg-white"
              >
                <option value="non_venomous">{t.explore.categoryLabels.non_venomous}</option>
                <option value="medically_significant">{t.explore.categoryLabels.medically_significant}</option>
                <option value="other_venomous">{t.explore.categoryLabels.other_venomous}</option>
                <option value="sea_snake">{t.explore.categoryLabels.sea_snake}</option>
                <option value="rare_threatened">{t.explore.categoryLabels.rare_threatened}</option>
              </select>
              <input
                type="text"
                required
                placeholder={t.profile.speciesSourcePlaceholder}
                value={speciesForm.referenceSource}
                onChange={(e) => setSpeciesForm((f) => ({ ...f, referenceSource: e.target.value }))}
                className="sm:col-span-2 rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <button type="submit" className="sm:col-span-2 justify-self-start rounded-xl bg-[#174B35] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer">
                {t.profile.publishSpeciesBtn}
              </button>
            </form>
          </div>
        )}

        {view === 'admin_dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: t.profile.statsCatalogSpecies, value: speciesCatalog.length },
                { label: t.profile.statsPendingApps, value: adminData?.applications.filter((a) => a.status === 'pending').length || 0 },
                { label: t.profile.statsLiveHospitals, value: adminData?.hospitals.length || 0 },
                { label: t.profile.statsPendingSightings, value: adminData?.sightings.filter((s) => s.moderationStatus === 'pending').length || 0 },
              ].map((stat) => (
                <div key={stat.label} className="rounded-2xl bg-white p-5 border border-[#252C28]/10">
                  <p className="text-xs text-[#252C28]/65">{stat.label}</p>
                  <p className="mt-1 font-editorial text-3xl font-semibold text-[#103426] tabular-nums">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-3">
              <h2 className="font-editorial text-xl font-semibold text-[#103426]">
                {t.profile.feedbackReportsTitle} ({adminData?.feedback.length || 0})
              </h2>
              {!adminData || adminData.feedback.length === 0 ? (
                <p className="text-sm text-[#252C28]/70">{t.profile.noOpenFeedback}</p>
              ) : (
                <div className="space-y-2.5">
                  {adminData.feedback.map((fb) => (
                    <div key={fb.id} className="rounded-xl bg-[#F6F3E9] p-4 flex flex-wrap justify-between gap-3">
                      <div className="text-xs space-y-1">
                        <p className="font-semibold text-[#103426]">
                          {translateFeedbackType(fb.type)} · {t.profile.statusPrefix} {translateStatus(fb.status)}
                        </p>
                        <p className="text-[#252C28]/85">{fb.comment}</p>
                      </div>
                      {fb.status !== 'resolved' && (
                        <button
                          type="button"
                          onClick={async () => {
                            await onResolveFeedback(fb.id);
                            setAdminStatusMsg(
                              language === 'hi'
                                ? 'फीडबैक आइटम हल (Resolved) चिह्नित किया गया।'
                                : 'Marked feedback item resolved.'
                            );
                          }}
                          className="rounded-lg bg-[#174B35] px-3 py-1.5 text-xs text-white cursor-pointer"
                        >
                          {t.profile.resolveBtn}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Screen 21: User Profile Hub
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#252C28]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-[#DCE7DA] flex items-center justify-center text-[#174B35] shrink-0">
            <User className="h-7 w-7" />
          </div>
          <div>
            <h1 className="font-editorial text-2xl font-semibold text-[#103426]">
              {isSignedIn ? userProfile?.displayName || t.profile.memberFallback : t.profile.guestReader}
            </h1>
            <p className="text-xs text-[#252C28]/70">
              {isSignedIn
                ? `${userProfile?.email} · ${t.profile.preferredLangPrefix} ${
                    language === 'hi' ? 'हिन्दी (HI)' : 'English (EN)'
                  }`
                : t.profile.guestSignInHint}
            </p>
          </div>
        </div>

        {isSignedIn ? (
          <button
            type="button"
            onClick={onSignOut}
            className="inline-flex items-center gap-2 rounded-xl border border-[#252C28]/20 px-4 py-2.5 text-xs font-semibold text-[#252C28] hover:bg-[#F6F3E9] cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
            <span>{t.common.signOut}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onSignIn}
            className="rounded-xl bg-[#174B35] px-5 py-3 text-sm font-semibold text-white hover:bg-[#103426] cursor-pointer"
          >
            {t.common.signInGoogle}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { route: 'saved_species' as ScreenRoute, title: `${t.profile.hubSavedSpecies} (${savedSpeciesIds.length})`, icon: <BookmarkCheck className="h-5 w-5 text-[#174B35]" /> },
          { route: 'identification_history' as ScreenRoute, title: `${t.profile.hubIdHistory} (${identificationHistory.length})`, icon: <History className="h-5 w-5 text-[#174B35]" /> },
          { route: 'rescuer_apply' as ScreenRoute, title: t.profile.hubApplyRescuer, icon: <ShieldCheck className="h-5 w-5 text-[#174B35]" /> },
          { route: 'rescuer_portal' as ScreenRoute, title: t.profile.hubRescuerPortal, icon: <CheckCircle2 className="h-5 w-5 text-[#174B35]" /> },
          { route: 'settings' as ScreenRoute, title: t.profile.hubSettings, icon: <Settings className="h-5 w-5 text-[#174B35]" /> },
          { route: 'privacy_about' as ScreenRoute, title: t.profile.hubPrivacyAbout, icon: <Shield className="h-5 w-5 text-[#174B35]" /> },
        ].map((item) => (
          <button
            key={item.route}
            type="button"
            onClick={() => onNavigate(item.route)}
            className="rounded-2xl bg-white p-5 border border-[#252C28]/10 hover:border-[#174B35]/40 text-left flex items-center gap-3 cursor-pointer"
          >
            <div className="h-10 w-10 rounded-xl bg-[#DCE7DA]/70 flex items-center justify-center shrink-0">
              {item.icon}
            </div>
            <span className="text-sm font-semibold text-[#103426]">{item.title}</span>
          </button>
        ))}
      </div>

      {isAdmin && (
        <div className="rounded-2xl bg-[#103426] text-white p-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs text-[#B69A55] font-semibold">{t.profile.adminActiveBadge}</p>
            <p className="text-sm text-[#DCE7DA]">{t.profile.adminActiveDesc}</p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('admin_dashboard')}
            className="rounded-xl bg-[#B69A55] px-5 py-2.5 text-xs font-semibold text-[#103426] cursor-pointer"
          >
            {t.profile.openAdminBtn}
          </button>
        </div>
      )}

      {isSignedIn && mySightings.length > 0 && (
        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-3">
          <h2 className="font-editorial text-lg font-semibold text-[#103426]">{t.profile.yourSightingsTitle}</h2>
          <div className="space-y-2">
            {mySightings.map((s) => (
              <div key={s.id} className="rounded-xl bg-[#F6F3E9] p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span>
                  <strong>{s.possibleSpecies || t.rescue.unidentifiedObservation}</strong> · {s.approximateArea} ·{' '}
                  {t.profile.statusPrefix} {translateStatus(s.moderationStatus)}
                </span>
                {s.deletionRequested ? (
                  <span className="text-amber-800 font-medium">{t.profile.deletionRequestedLabel}</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onRequestSightingDelete(s.id)}
                    className="inline-flex items-center gap-1 text-red-700 hover:underline cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>{t.profile.requestDeletionBtn}</span>
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {isSignedIn && (
        <div className="rounded-2xl bg-white p-5 border border-[#252C28]/10 flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#252C28]/75">
            <p className="font-semibold text-[#103426]">{t.profile.accountDeletionTitle}</p>
            <p>
              {userProfile?.accountDeletionRequested
                ? t.profile.accountDeletionLogged
                : t.profile.accountDeletionDesc}
            </p>
          </div>
          {!userProfile?.accountDeletionRequested && (
            <button
              type="button"
              onClick={onRequestAccountDeletion}
              className="rounded-xl border border-red-300 px-4 py-2 text-xs font-semibold text-red-800 hover:bg-red-50 cursor-pointer"
            >
              {t.profile.requestAccountDeletionBtn}
            </button>
          )}
        </div>
      )}

      <ContactUsSection t={t.contactUs} projectBy={t.projectBy} />
    </div>
  );
};
