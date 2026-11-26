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
          <span>Back to Profile</span>
        </button>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
          Saved Species (Available Offline)
        </h1>
        {saved.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 border border-[#252C28]/10 text-center space-y-3">
            <BookmarkCheck className="h-8 w-8 text-[#174B35] mx-auto" />
            <p className="text-sm text-[#252C28]/75">You haven’t saved any snake species yet.</p>
            <button
              type="button"
              onClick={() => onNavigate('encyclopedia')}
              className="rounded-xl bg-[#174B35] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              Browse Encyclopedia
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {saved.map((sp) => (
              <div key={sp.id} className="rounded-2xl bg-white p-5 border border-[#252C28]/10 flex justify-between gap-4">
                <div>
                  <h3 className="font-editorial text-lg font-semibold text-[#103426]">{sp.commonName}</h3>
                  <p className="text-xs italic text-[#252C28]/75">{sp.scientificName}</p>
                  <button
                    type="button"
                    onClick={() => onOpenSpecies(sp)}
                    className="mt-2 text-xs font-semibold text-[#174B35] hover:underline cursor-pointer"
                  >
                    Open Offline Profile
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleSaveSpecies(sp.id)}
                  className="text-xs text-red-700 hover:underline self-start cursor-pointer"
                >
                  Remove
                </button>
              </div>
            ))}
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
          <span>Back to Profile</span>
        </button>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
          Preliminary Identification History
        </h1>
        {!isSignedIn ? (
          <div className="rounded-2xl bg-white p-8 border border-[#252C28]/10 text-center space-y-3">
            <p className="text-sm text-[#252C28]/80">Sign in with Google to view your saved identification history.</p>
            <button type="button" onClick={onSignIn} className="rounded-xl bg-[#174B35] px-5 py-2.5 text-sm text-white cursor-pointer">
              {t.common.signInGoogle}
            </button>
          </div>
        ) : identificationHistory.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 border border-[#252C28]/10 text-center text-sm text-[#252C28]/70">
            No saved preliminary identifications yet.
          </div>
        ) : (
          <div className="space-y-3">
            {identificationHistory.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white p-5 border border-[#252C28]/10 space-y-1">
                <div className="flex flex-wrap justify-between gap-2 text-xs text-[#252C28]/65">
                  <span>AI Preliminary Record · {item.confidenceCategory}</span>
                  <span>{item.createdAtLabel}</span>
                </div>
                <h3 className="font-editorial text-lg font-semibold text-[#103426]">
                  {item.possibleCommonName}{' '}
                  <span className="italic font-normal text-sm">({item.scientificName})</span>
                </h3>
                <p className="text-xs text-[#252C28]/80">{item.medicalSignificance} · {item.notes}</p>
              </div>
            ))}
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
          <span>Back to Profile</span>
        </button>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
          Settings &amp; Language
        </h1>
        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-semibold text-[#103426]">Interface Language</p>
              <p className="text-xs text-[#252C28]/70">
                English and Hindi are currently supported; scientific binomial names remain unchanged.
              </p>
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
              <p className="font-semibold text-[#103426]">Development Demo Sample Data</p>
              <p className="text-xs text-[#252C28]/70">
                Toggle whether clearly marked DEMO DATA placeholder rescuers and hospitals are displayed alongside verified live records.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onToggleDemoData(!showDemoData)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold cursor-pointer ${
                showDemoData ? 'bg-amber-100 text-amber-950' : 'bg-[#DCE7DA] text-[#103426]'
              }`}
            >
              {showDemoData ? 'Demo Samples Enabled' : 'Live Verified Only'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Screen 32: Privacy, About & Integration Configuration Status
  if (view === 'privacy_about') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('profile')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Profile</span>
        </button>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
          Privacy, Scientific Policy &amp; System Status
        </h1>
        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4 text-sm text-[#252C28]/85 leading-relaxed">
          <h2 className="font-editorial text-xl font-semibold text-[#103426]">Photo &amp; Location Privacy</h2>
          <p>
            Photographs submitted to the preliminary AI identifier are compressed in your browser, sent to the server endpoint for immediate inference, and are not stored on our server filesystem. Only text summaries of preliminary identifications are saved to your account history when you are signed in.
          </p>
          <p>
            Citizen sightings never display exact residential addresses or sensitive species GPS coordinates publicly. Only the approximate town/area and habitat type are shown after administrator moderation.
          </p>

          <h2 className="font-editorial text-xl font-semibold text-[#103426] pt-2">
            Service Configuration Status
          </h2>
          <dl className="divide-y divide-[#252C28]/10 text-xs">
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="font-semibold">Firebase Project &amp; Firestore</dt>
              <dd>{FIREBASE_CONFIG_STATUS.configured ? `Configured (${FIREBASE_CONFIG_STATUS.projectId})` : 'Missing configuration'}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="font-semibold">Server-Side Gemini AI Endpoint</dt>
              <dd>
                {geminiConfigured === null
                  ? 'Checking...'
                  : geminiConfigured
                  ? 'Configured (GEMINI_API_KEY active on server)'
                  : 'Not configured (Set GEMINI_API_KEY)'}
              </dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="font-semibold">Firebase Storage</dt>
              <dd>{FIREBASE_CONFIG_STATUS.storageConfigured ? 'Bucket configured' : 'Not configured'}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-2">
              <dt className="font-semibold">Maps Provider</dt>
              <dd>Leaflet + OpenStreetMap (no API key required)</dd>
            </div>
          </dl>
        </div>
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
            Administrator Access Required
          </h1>
          <p className="text-sm text-[#252C28]/80">
            This console is restricted to verified SarpaSaathi administrators enforced by Firestore security rules.
          </p>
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
            { route: 'admin_dashboard' as ScreenRoute, label: 'Overview & Feedback' },
            { route: 'admin_rescuers' as ScreenRoute, label: 'Rescuers' },
            { route: 'admin_hospitals' as ScreenRoute, label: 'Hospitals' },
            { route: 'admin_sightings' as ScreenRoute, label: 'Sightings' },
            { route: 'admin_species' as ScreenRoute, label: 'Species' },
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
          Refresh Records
        </button>
      </div>
    );

    return (
      <div className="space-y-6">
        <div>
          <p className="text-xs font-medium text-[#B69A55]">Role-Protected Administration</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
            SarpaSaathi Admin Console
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
                Pending &amp; Past Rescuer Applications ({adminData?.applications.length || 0})
              </h2>
              {!adminData || adminData.applications.length === 0 ? (
                <p className="text-sm text-[#252C28]/70">No rescuer applications found.</p>
              ) : (
                <div className="space-y-3">
                  {adminData.applications.map((app) => (
                    <div key={app.id} className="rounded-xl bg-[#F6F3E9] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                      <div className="text-sm space-y-0.5">
                        <p className="font-semibold text-[#103426]">
                          {app.name} · {app.city}, {app.state} ({app.status})
                        </p>
                        <p className="text-xs text-[#252C28]/80">
                          Phone: {app.phone} · Area: {app.serviceArea}
                        </p>
                        <p className="text-xs text-[#252C28]/70">{app.experience}</p>
                      </div>
                      {app.status === 'pending' && (
                        <div className="flex gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={async () => {
                              await onApproveRescuerApp(app, 20.5937, 78.9629);
                              setAdminStatusMsg(`Approved ${app.name} into verified rescuers directory.`);
                            }}
                            className="rounded-lg bg-[#174B35] px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                          >
                            Approve
                          </button>
                          <button
                            type="button"
                            onClick={async () => {
                              await onRejectRescuerApp(app.id, 'Verification requirements incomplete');
                              setAdminStatusMsg(`Rejected application from ${app.name}.`);
                            }}
                            className="rounded-lg bg-red-700 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                          >
                            Reject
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
                Directory Rescuers ({adminData?.rescuers.length || 0})
              </h2>
              {!adminData || adminData.rescuers.length === 0 ? (
                <p className="text-sm text-[#252C28]/70">No live rescuers in Firestore yet.</p>
              ) : (
                <div className="space-y-3">
                  {adminData.rescuers.map((r) => (
                    <div key={r.id} className="rounded-xl bg-[#F6F3E9] p-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="text-sm">
                        <p className="font-semibold text-[#103426]">
                          {r.name} · {r.verificationStatus}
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
                            setAdminStatusMsg('Updated rescuer verification status.');
                          }}
                          className="rounded-lg border border-[#252C28]/20 bg-white px-3 py-1.5 text-xs font-medium cursor-pointer"
                        >
                          {r.verificationStatus === 'verified' ? 'Suspend' : 'Re-verify'}
                        </button>
                        <button
                          type="button"
                          onClick={async () => {
                            await onDeleteRescuer(r.id);
                            setAdminStatusMsg('Removed rescuer listing.');
                          }}
                          className="rounded-lg bg-red-700 px-3 py-1.5 text-xs text-white cursor-pointer"
                        >
                          Remove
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
              <h2 className="font-editorial text-xl font-semibold text-[#103426]">Add Verified Hospital Record</h2>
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
                  setAdminStatusMsg(`Added verified hospital: ${hospitalForm.name}`);
                  setHospitalForm({ name: '', city: '', state: '', phone: '', lat: '18.5204', lng: '73.8567', source: '' });
                }}
              >
                <input
                  type="text"
                  required
                  placeholder="Hospital Name *"
                  value={hospitalForm.name}
                  onChange={(e) => setHospitalForm((f) => ({ ...f, name: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="City / District *"
                  value={hospitalForm.city}
                  onChange={(e) => setHospitalForm((f) => ({ ...f, city: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="State *"
                  value={hospitalForm.state}
                  onChange={(e) => setHospitalForm((f) => ({ ...f, state: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  placeholder="Verified Hospital Desk Phone"
                  value={hospitalForm.phone}
                  onChange={(e) => setHospitalForm((f) => ({ ...f, phone: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="Authoritative Source (e.g. State Health Portal) *"
                  value={hospitalForm.source}
                  onChange={(e) => setHospitalForm((f) => ({ ...f, source: e.target.value }))}
                  className="sm:col-span-2 rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
                <button type="submit" className="sm:col-span-2 justify-self-start rounded-xl bg-[#174B35] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer">
                  Save Verified Hospital
                </button>
              </form>
            </div>
            <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-2">
              <h3 className="font-semibold text-[#103426]">Live Hospitals ({adminData?.hospitals.length || 0})</h3>
              {adminData?.hospitals.map((h) => (
                <div key={h.id} className="text-xs bg-[#F6F3E9] p-3 rounded-xl">
                  <strong>{h.name}</strong> · {h.city}, {h.state} · Source: {h.source}
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'admin_sightings' && (
          <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
            <h2 className="font-editorial text-xl font-semibold text-[#103426]">
              Citizen Sighting Moderation Queue ({adminData?.sightings.length || 0})
            </h2>
            {!adminData || adminData.sightings.length === 0 ? (
              <p className="text-sm text-[#252C28]/70">No submitted sightings in moderation queue.</p>
            ) : (
              <div className="space-y-3">
                {adminData.sightings.map((s) => (
                  <div key={s.id} className="rounded-xl bg-[#F6F3E9] p-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-sm space-y-0.5">
                      <p className="font-semibold text-[#103426]">
                        {s.possibleSpecies || 'Unidentified'} · {s.moderationStatus}
                        {s.deletionRequested ? ' (Deletion Requested)' : ''}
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
                          setAdminStatusMsg('Sighting approved for public approximate display.');
                        }}
                        className="rounded-lg bg-[#174B35] px-3 py-1.5 text-xs text-white cursor-pointer"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await onModerateSighting(s.id, 'rejected');
                          setAdminStatusMsg('Sighting rejected.');
                        }}
                        className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs text-white cursor-pointer"
                      >
                        Reject
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await onDeleteSighting(s.id);
                          setAdminStatusMsg('Deleted sighting record.');
                        }}
                        className="rounded-lg bg-red-700 px-3 py-1.5 text-xs text-white cursor-pointer"
                      >
                        Delete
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
              Add Verified Species Entry to Encyclopedia
            </h2>
            <form
              className="grid grid-cols-1 sm:grid-cols-2 gap-3"
              onSubmit={async (e) => {
                e.preventDefault();
                await onAddSpecies(speciesForm);
                setAdminStatusMsg(`Saved verified species: ${speciesForm.commonName}`);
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
                placeholder="Common Name *"
                value={speciesForm.commonName}
                onChange={(e) => setSpeciesForm((f) => ({ ...f, commonName: e.target.value }))}
                className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Scientific Binomial Name *"
                value={speciesForm.scientificName}
                onChange={(e) => setSpeciesForm((f) => ({ ...f, scientificName: e.target.value }))}
                className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Hindi Name"
                value={speciesForm.hindiName}
                onChange={(e) => setSpeciesForm((f) => ({ ...f, hindiName: e.target.value }))}
                className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <select
                value={speciesForm.category}
                onChange={(e) => setSpeciesForm((f) => ({ ...f, category: e.target.value as SpeciesCategory }))}
                className="rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm bg-white"
              >
                <option value="non_venomous">Non-venomous</option>
                <option value="medically_significant">Medically significant</option>
                <option value="other_venomous">Other venomous</option>
                <option value="sea_snake">Sea snake</option>
                <option value="rare_threatened">Rare / Endemic</option>
              </select>
              <input
                type="text"
                required
                placeholder="Authoritative Reference Source (IUCN / ZSI) *"
                value={speciesForm.referenceSource}
                onChange={(e) => setSpeciesForm((f) => ({ ...f, referenceSource: e.target.value }))}
                className="sm:col-span-2 rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <button type="submit" className="sm:col-span-2 justify-self-start rounded-xl bg-[#174B35] px-5 py-2.5 text-xs font-semibold text-white cursor-pointer">
                Publish Verified Species
              </button>
            </form>
          </div>
        )}

        {view === 'admin_dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'Catalog Species', value: speciesCatalog.length },
                { label: 'Pending Rescuer Apps', value: adminData?.applications.filter((a) => a.status === 'pending').length || 0 },
                { label: 'Live Hospitals', value: adminData?.hospitals.length || 0 },
                { label: 'Pending Sightings', value: adminData?.sightings.filter((s) => s.moderationStatus === 'pending').length || 0 },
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
                AI Feedback &amp; Directory Error Reports ({adminData?.feedback.length || 0})
              </h2>
              {!adminData || adminData.feedback.length === 0 ? (
                <p className="text-sm text-[#252C28]/70">No open feedback items.</p>
              ) : (
                <div className="space-y-2.5">
                  {adminData.feedback.map((fb) => (
                    <div key={fb.id} className="rounded-xl bg-[#F6F3E9] p-4 flex flex-wrap justify-between gap-3">
                      <div className="text-xs space-y-1">
                        <p className="font-semibold text-[#103426]">
                          {fb.type} · Status: {fb.status}
                        </p>
                        <p className="text-[#252C28]/85">{fb.comment}</p>
                      </div>
                      {fb.status !== 'resolved' && (
                        <button
                          type="button"
                          onClick={async () => {
                            await onResolveFeedback(fb.id);
                            setAdminStatusMsg('Marked feedback item resolved.');
                          }}
                          className="rounded-lg bg-[#174B35] px-3 py-1.5 text-xs text-white cursor-pointer"
                        >
                          Resolve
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
              {isSignedIn ? userProfile?.displayName || 'SarpaSaathi Member' : 'Guest Conservation Reader'}
            </h1>
            <p className="text-xs text-[#252C28]/70">
              {isSignedIn
                ? `${userProfile?.email} · Preferred Language: ${language.toUpperCase()}`
                : 'Sign in with Google to sync saved species, learning progress, sightings, and identification history.'}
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
          { route: 'saved_species' as ScreenRoute, title: `Saved Species (${savedSpeciesIds.length})`, icon: <BookmarkCheck className="h-5 w-5 text-[#174B35]" /> },
          { route: 'identification_history' as ScreenRoute, title: `Identification History (${identificationHistory.length})`, icon: <History className="h-5 w-5 text-[#174B35]" /> },
          { route: 'rescuer_apply' as ScreenRoute, title: 'Apply as Verified Rescuer', icon: <ShieldCheck className="h-5 w-5 text-[#174B35]" /> },
          { route: 'rescuer_portal' as ScreenRoute, title: 'Professional Rescuer Portal', icon: <CheckCircle2 className="h-5 w-5 text-[#174B35]" /> },
          { route: 'settings' as ScreenRoute, title: 'Settings & Language', icon: <Settings className="h-5 w-5 text-[#174B35]" /> },
          { route: 'privacy_about' as ScreenRoute, title: 'Privacy, Policy & Status', icon: <Shield className="h-5 w-5 text-[#174B35]" /> },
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
            <p className="text-xs text-[#B69A55] font-semibold">Administrator Access Active</p>
            <p className="text-sm text-[#DCE7DA]">
              Manage rescuer verification, species records, hospitals, and sighting moderation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('admin_dashboard')}
            className="rounded-xl bg-[#B69A55] px-5 py-2.5 text-xs font-semibold text-[#103426] cursor-pointer"
          >
            Open Admin Dashboard
          </button>
        </div>
      )}

      {isSignedIn && mySightings.length > 0 && (
        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-3">
          <h2 className="font-editorial text-lg font-semibold text-[#103426]">Your Submitted Sightings</h2>
          <div className="space-y-2">
            {mySightings.map((s) => (
              <div key={s.id} className="rounded-xl bg-[#F6F3E9] p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span>
                  <strong>{s.possibleSpecies || 'Observation'}</strong> · {s.approximateArea} · Status: {s.moderationStatus}
                </span>
                {s.deletionRequested ? (
                  <span className="text-amber-800 font-medium">Deletion requested</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => onRequestSightingDelete(s.id)}
                    className="inline-flex items-center gap-1 text-red-700 hover:underline cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Request Deletion</span>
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
            <p className="font-semibold text-[#103426]">Account &amp; Data Deletion Request</p>
            <p>
              {userProfile?.accountDeletionRequested
                ? 'Your account deletion request has been logged for administrator processing.'
                : 'You can request deletion of your profile and stored personal data at any time.'}
            </p>
          </div>
          {!userProfile?.accountDeletionRequested && (
            <button
              type="button"
              onClick={onRequestAccountDeletion}
              className="rounded-xl border border-red-300 px-4 py-2 text-xs font-semibold text-red-800 hover:bg-red-50 cursor-pointer"
            >
              Request Account Deletion
            </button>
          )}
        </div>
      )}
    </div>
  );
};
