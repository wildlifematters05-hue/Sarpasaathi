import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  Flag,
  HeartHandshake,
  Hospital,
  Info,
  LocateFixed,
  Map as MapIcon,
  MapPin,
  Phone,
  Search,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  WifiOff,
} from 'lucide-react';
import { LeafletMapView } from '../components/LeafletMapView';
import { NearbyHospitalSearch } from '../components/NearbyHospitalSearch';
import { localizeDemoSighting } from '../data/demoRecords';
import {
  getLocalizedRescueContacts,
  type OfficialRescueContact,
} from '../data/rescueHelplines';
import type { TranslationDictionary } from '../i18n/translations';
import type {
  HospitalRecord,
  LanguageCode,
  RescueCaseRecord,
  RescueRequestRecord,
  RescuerApplicationRecord,
  RescuerRecord,
  ScreenRoute,
  SightingRecord,
} from '../types/domain';

interface RescueViewsProps {
  view:
    | 'rescuer_search'
    | 'rescuer_profile'
    | 'hospital_search'
    | 'map'
    | 'sighting_form'
    | 'rescuer_apply'
    | 'rescuer_portal';
  t: TranslationDictionary;
  language: LanguageCode;
  isOnline: boolean;
  isSignedIn: boolean;
  showDemoData: boolean;
  onToggleDemoData: (val: boolean) => void;
  rescuers: RescuerRecord[];
  hospitals: HospitalRecord[];
  approvedSightings: SightingRecord[];
  selectedRescuer: RescuerRecord | null;
  myApplications: RescuerApplicationRecord[];
  ownRescuerListing: RescuerRecord | null;
  rescuerCases: RescueCaseRecord[];
  rescuerRequests: RescueRequestRecord[];
  userLocation: { lat: number; lng: number } | null;
  locationStatus: string | null;
  onRequestLocation: () => void;
  onSelectRescuer: (rescuer: RescuerRecord) => void;
  onNavigate: (route: ScreenRoute) => void;
  onReportListing: (type: 'rescuer_report' | 'hospital_report', targetId: string, comment: string) => Promise<void>;
  onSubmitSighting: (form: {
    possibleSpecies: string;
    observedAt: string;
    approximateArea: string;
    state: string;
    habitatType: string;
    observation: string;
    notes: string;
    shareLocationWithAdmins: boolean;
    exactLocationNote?: string;
    lat?: number;
    lng?: number;
  }) => Promise<void>;
  onSubmitRescuerApp: (form: Omit<RescuerApplicationRecord, 'id' | 'userId' | 'status' | 'createdAtLabel'>) => Promise<void>;
  onUpdateRescuerSelf: (updates: { availability: 'available' | 'busy' | 'offline'; serviceArea: string; city: string }) => Promise<void>;
  onCreateRescueCase: (data: { area: string; speciesObserved: string; status: RescueCaseRecord['status']; incidentNotes: string }) => Promise<void>;
  onUpdateRequestStatus: (requestId: string, status: RescueRequestRecord['status']) => Promise<void>;
  onSignIn: () => Promise<void>;
}

export const RescueAndMapViews: React.FC<RescueViewsProps> = ({
  view,
  t,
  language,
  isOnline,
  isSignedIn,
  showDemoData,
  onToggleDemoData,
  rescuers,
  hospitals,
  approvedSightings,
  selectedRescuer,
  myApplications,
  ownRescuerListing,
  rescuerCases,
  rescuerRequests,
  userLocation,
  locationStatus,
  onRequestLocation,
  onSelectRescuer,
  onNavigate,
  onReportListing,
  onSubmitSighting,
  onSubmitRescuerApp,
  onUpdateRescuerSelf,
  onCreateRescueCase,
  onUpdateRequestStatus,
  onSignIn,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [rescueFilter, setRescueFilter] = useState<'all' | 'government_helpline' | 'ngo_rescue'>('all');
  const [reportText, setReportText] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  // Sighting form state
  const [sightingForm, setSightingForm] = useState({
    possibleSpecies: '',
    observedAt: new Date().toISOString().slice(0, 16),
    approximateArea: '',
    state: '',
    habitatType: 'Agricultural edge',
    observation: '',
    notes: '',
    shareLocationWithAdmins: false,
    exactLocationNote: '',
  });
  const [sightingSuccess, setSightingSuccess] = useState(false);
  const [sightingError, setSightingError] = useState<string | null>(null);

  // Rescuer application state
  const [appForm, setAppForm] = useState({
    name: '',
    phone: '',
    city: '',
    state: '',
    serviceArea: '',
    experience: '',
    training: '',
    organisation: '',
    documentReference: '',
  });
  const [appSubmitted, setAppSubmitted] = useState(false);
  const [appError, setAppError] = useState<string | null>(null);

  // Rescuer portal state
  const [portalAvailability, setPortalAvailability] = useState<'available' | 'busy' | 'offline'>(
    ownRescuerListing?.availability || 'available'
  );
  const [portalCity, setPortalCity] = useState(ownRescuerListing?.city || '');
  const [portalArea, setPortalArea] = useState(ownRescuerListing?.serviceArea || '');
  const [portalSaved, setPortalSaved] = useState(false);
  const [caseForm, setCaseForm] = useState({
    area: '',
    speciesObserved: '',
    status: 'rescued_relocated' as RescueCaseRecord['status'],
    incidentNotes: '',
  });
  const [checklist, setChecklist] = useState<Record<string, boolean>>({
    hook: false,
    bag: false,
    torch: false,
    firstaid: false,
    gloves: false,
  });

  const filteredRescuers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return rescuers.filter((r) => {
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.city.toLowerCase().includes(q) ||
        r.district.toLowerCase().includes(q) ||
        r.state.toLowerCase().includes(q) ||
        (r.pinCode || '').toLowerCase().includes(q) ||
        r.serviceArea.toLowerCase().includes(q)
      );
    });
  }, [rescuers, searchQuery]);

  const verifiedHospitals = useMemo(
    () => hospitals.filter((h) => !h.isDemo && h.verificationStatus === 'verified'),
    [hospitals]
  );

  const filteredHospitals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return verifiedHospitals.filter((h) => {
      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.district.toLowerCase().includes(q) ||
        h.state.toLowerCase().includes(q)
      );
    });
  }, [verifiedHospitals, searchQuery]);

  const localizedHelplines = useMemo(
    () => getLocalizedRescueContacts(language),
    [language]
  );

  const filteredHelplines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return localizedHelplines.filter((contact) => {
      if (rescueFilter !== 'all' && contact.group !== rescueFilter) return false;
      if (!q) return true;
      return (
        contact.organisationName.toLowerCase().includes(q) ||
        contact.categoryLabel.toLowerCase().includes(q) ||
        contact.serviceArea.toLowerCase().includes(q) ||
        contact.purpose.toLowerCase().includes(q) ||
        contact.numbers.some((n) => n.displayNumber.toLowerCase().includes(q))
      );
    });
  }, [localizedHelplines, searchQuery, rescueFilter]);

  const governmentHelplines = useMemo(
    () => filteredHelplines.filter((c) => c.group === 'government_helpline'),
    [filteredHelplines]
  );

  const ngoHelplines = useMemo(
    () => filteredHelplines.filter((c) => c.group === 'ngo_rescue'),
    [filteredHelplines]
  );

  const localizedSightings = useMemo(
    () => approvedSightings.map((s) => localizeDemoSighting(s, language)),
    [approvedSightings, language]
  );

  const DemoBanner = () => (
    <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex items-start gap-2.5 text-xs text-amber-950">
        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-800" />
        <div>
          <p className="font-semibold">
            {showDemoData ? t.common.demoNoticeTitle : t.rescue.liveVerifiedOnlyTitle}
          </p>
          <p className="mt-0.5">
            {showDemoData ? t.common.demoNoticeBody : t.rescue.liveVerifiedOnlyBody}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onToggleDemoData(!showDemoData)}
        className="rounded-xl border border-amber-400 bg-white px-3.5 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-100 whitespace-nowrap shrink-0 cursor-pointer"
      >
        {showDemoData ? t.rescue.hideDemoSamples : t.rescue.previewDemoSamples}
      </button>
    </div>
  );

  const LocationConsentBar = () => (
    <div className="rounded-2xl bg-white p-4 border border-[#252C28]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="text-xs text-[#252C28]/80 space-y-0.5">
        <p className="font-semibold text-[#103426]">{t.rescue.voluntaryLocationTitle}</p>
        <p>{t.rescue.voluntaryLocationBody}</p>
        {locationStatus && <p className="text-[#174B35] font-medium">{locationStatus}</p>}
      </div>
      <button
        type="button"
        onClick={onRequestLocation}
        className="inline-flex items-center gap-2 rounded-xl bg-[#DCE7DA] px-4 py-2.5 text-xs font-semibold text-[#103426] hover:bg-[#DCE7DA]/80 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <LocateFixed className="h-4 w-4" />
        <span>{userLocation ? t.rescue.updateLocationBtn : t.rescue.shareLocationBtn}</span>
      </button>
    </div>
  );

  // Screen 13: Rescuer Profile
  if (view === 'rescuer_profile' && selectedRescuer) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('rescuer_search')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.rescue.backToDirectory}</span>
        </button>

        {selectedRescuer.isDemo && (
          <div className="rounded-2xl bg-amber-100 border border-amber-300 p-4 text-xs text-amber-950 font-semibold">
            {t.rescue.demoBannerFull}
          </div>
        )}

        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#252C28]/10 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#174B35]">
                {selectedRescuer.isDemo ? t.rescue.demoSampleRecord : t.rescue.verifiedRescuerLabel} ·{' '}
                {t.rescue.availabilityLabels[selectedRescuer.availability] || selectedRescuer.availability}
              </p>
              <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#103426]">
                {selectedRescuer.name}
              </h1>
              <p className="text-sm text-[#252C28]/75">
                {selectedRescuer.organisation} · {selectedRescuer.city}, {selectedRescuer.state}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {!selectedRescuer.isDemo ? (
                <a
                  href={`tel:${selectedRescuer.phone}`}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103426]"
                >
                  <Phone className="h-4 w-4" />
                  <span>{t.common.call}</span>
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-xl bg-amber-100 px-4 py-2.5 text-xs font-semibold text-amber-950">
                  {t.rescue.demoNumberPrefix} {selectedRescuer.phone}
                </span>
              )}
              <a
                href={`https://www.openstreetmap.org/?mlat=${selectedRescuer.lat}&mlon=${selectedRescuer.lng}#map=13/${selectedRescuer.lat}/${selectedRescuer.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#174B35]/30 px-4 py-2.5 text-sm font-medium text-[#174B35] hover:bg-[#DCE7DA]/40"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{t.common.openMaps}</span>
              </a>
            </div>
          </div>

          <dl className="divide-y divide-[#252C28]/10 text-sm">
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="font-semibold text-[#103426]">{t.rescue.serviceAreaLabel}</dt>
              <dd className="sm:col-span-2 text-[#252C28]/85">{selectedRescuer.serviceArea}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="font-semibold text-[#103426]">{t.rescue.contactNumberLabel}</dt>
              <dd className="sm:col-span-2 text-[#252C28]/85 tabular-nums">{selectedRescuer.phone}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="font-semibold text-[#103426]">{t.rescue.expQualLabel}</dt>
              <dd className="sm:col-span-2 text-[#252C28]/85">
                {selectedRescuer.experienceYears} {t.rescue.yearsSuffix} · {selectedRescuer.qualifications}
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="font-semibold text-[#103426]">{t.rescue.languagesSpokenLabel}</dt>
              <dd className="sm:col-span-2 text-[#252C28]/85">{selectedRescuer.languages.join(', ')}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="font-semibold text-[#103426]">{t.rescue.lastVerifyDateLabel}</dt>
              <dd className="sm:col-span-2 text-[#252C28]/85">{selectedRescuer.lastVerifiedDate}</dd>
            </div>
          </dl>

          {/* Report outdated/incorrect listing */}
          <div className="border-t border-[#252C28]/10 pt-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#103426]">
              <Flag className="h-4 w-4" />
              <span>{t.rescue.reportOutdatedTitle}</span>
            </div>
            {reportSubmitted ? (
              <p className="text-xs text-[#174B35] font-medium">
                {t.rescue.reportSubmittedNote}
              </p>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  placeholder={t.rescue.reportPlaceholder}
                  className="flex-1 rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={async () => {
                    if (!isSignedIn) {
                      await onSignIn();
                      return;
                    }
                    await onReportListing('rescuer_report', selectedRescuer.id, reportText || 'Requested contact update check');
                    setReportSubmitted(true);
                    setReportText('');
                  }}
                  className="rounded-xl bg-[#252C28] px-4 py-2 text-xs font-medium text-white hover:bg-black cursor-pointer"
                >
                  {isSignedIn ? t.rescue.submitReportBtn : t.rescue.signInToReportBtn}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Screen 14: Nearby Hospitals Search (Google Maps)
  if (view === 'hospital_search') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-red-800">{t.rescue.hospitalBadge}</p>
            <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
              {t.rescue.hospitalTitle}
            </h1>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('emergency')}
            className="rounded-xl bg-red-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
          >
            {t.rescue.backToEmergency}
          </button>
        </div>

        <NearbyHospitalSearch t={t.hospitalSearch} initialLocation={userLocation} />

        {verifiedHospitals.length > 0 && (
          <div className="space-y-4">
            <h2 className="font-editorial text-xl font-semibold text-[#103426]">
              {t.hospitalSearch.verifiedDirectoryHeading}
            </h2>
            <div className="relative">
              <Search className="h-4 w-4 text-[#252C28]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.rescue.hospitalSearchPlaceholder}
                className="w-full rounded-xl border border-[#252C28]/15 bg-white pl-10 pr-4 py-3 text-sm"
              />
            </div>

            {filteredHospitals.length === 0 ? (
              <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 text-center space-y-2">
                <Hospital className="h-7 w-7 text-[#252C28]/40 mx-auto" />
                <p className="font-semibold text-[#103426] text-sm">{t.rescue.noHospitalsFound}</p>
                <p className="text-xs text-[#252C28]/75 max-w-md mx-auto">
                  {t.rescue.noHospitalsEmergencyNote}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredHospitals.map((h) => (
                  <div key={h.id} className="rounded-2xl bg-white p-5 border border-[#252C28]/10 space-y-3">
                    <div>
                      <p className="text-xs font-semibold text-red-800">{t.rescue.verifiedHospitalTag}</p>
                      <h3 className="font-editorial text-lg font-semibold text-[#103426]">{h.name}</h3>
                      <p className="text-xs text-[#252C28]/75">
                        {h.city}, {h.state}
                      </p>
                    </div>
                    <p className="text-xs text-[#252C28]/80">{h.capabilitiesNote}</p>
                    <p className="text-xs text-[#252C28]/60">
                      {t.rescue.sourcePrefix} {h.source}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${h.name}, ${h.city}, ${h.state}, India`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#174B35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103426]"
                      >
                        <MapPin className="h-3.5 w-3.5" />
                        <span>{t.common.openMaps}</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  // Screen 15: Dedicated Interactive Map Screen
  if (view === 'map') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#B69A55]">{t.rescue.mapSubtitle}</p>
            <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
              {t.rescue.mapTitle}
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onNavigate('rescuer_search')}
              className="rounded-xl border border-[#174B35]/30 bg-white px-4 py-2 text-xs font-semibold text-[#174B35] cursor-pointer"
            >
              {t.rescue.rescuerListBtn}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('hospital_search')}
              className="rounded-xl border border-[#174B35]/30 bg-white px-4 py-2 text-xs font-semibold text-[#174B35] cursor-pointer"
            >
              {t.rescue.hospitalListBtn}
            </button>
          </div>
        </div>

        <DemoBanner />
        <LocationConsentBar />

        {!isOnline ? (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-6 text-sm text-amber-950">
            {t.common.onlineRequired}
          </div>
        ) : (
          <LeafletMapView
            rescuers={rescuers}
            hospitals={verifiedHospitals}
            userLocation={userLocation}
            onSelectRescuer={onSelectRescuer}
            language={language}
            heightClass="h-[460px]"
          />
        )}

        <p className="text-xs text-[#252C28]/65">{t.rescue.mapPrivacyNote}</p>
      </div>
    );
  }

  // Screen 16: Citizen Sighting Form & Moderated Feed
  if (view === 'sighting_form') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#B69A55]">{t.rescue.sightingSubtitle}</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">{t.home.sightingTitle}</h1>
          <p className="text-sm text-[#252C28]/80">{t.rescue.sightingIntro}</p>
        </div>

        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
          {!isSignedIn ? (
            <div className="text-center py-6 space-y-3">
              <p className="text-sm text-[#252C28]/80">{t.rescue.sightingSignInPrompt}</p>
              <button
                type="button"
                onClick={onSignIn}
                className="rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103426] cursor-pointer"
              >
                {t.common.signInGoogle}
              </button>
            </div>
          ) : (
            <form
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                setSightingError(null);
                setSightingSuccess(false);
                try {
                  await onSubmitSighting({
                    ...sightingForm,
                    ...(sightingForm.shareLocationWithAdmins && userLocation
                      ? { lat: userLocation.lat, lng: userLocation.lng }
                      : {}),
                  });
                  setSightingSuccess(true);
                  setSightingForm((f) => ({
                    ...f,
                    possibleSpecies: '',
                    approximateArea: '',
                    observation: '',
                    notes: '',
                    exactLocationNote: '',
                  }));
                } catch (err) {
                  setSightingError(err instanceof Error ? err.message : t.systemErrors.unexpectedServer);
                }
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#103426] mb-1">
                    {t.rescue.possibleSpeciesLabel}
                  </label>
                  <input
                    type="text"
                    value={sightingForm.possibleSpecies}
                    onChange={(e) => setSightingForm((f) => ({ ...f, possibleSpecies: e.target.value }))}
                    placeholder={t.rescue.possibleSpeciesPlaceholder}
                    className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#103426] mb-1">
                    {t.rescue.observedAtLabel}
                  </label>
                  <input
                    type="datetime-local"
                    required
                    value={sightingForm.observedAt}
                    onChange={(e) => setSightingForm((f) => ({ ...f, observedAt: e.target.value }))}
                    className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#103426] mb-1">
                    {t.rescue.approxLocalityLabel}
                  </label>
                  <input
                    type="text"
                    required
                    value={sightingForm.approximateArea}
                    onChange={(e) => setSightingForm((f) => ({ ...f, approximateArea: e.target.value }))}
                    placeholder={t.rescue.approxLocalityPlaceholder}
                    className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#103426] mb-1">{t.rescue.stateLabel}</label>
                  <input
                    type="text"
                    required
                    value={sightingForm.state}
                    onChange={(e) => setSightingForm((f) => ({ ...f, state: e.target.value }))}
                    placeholder={t.rescue.statePlaceholder}
                    className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#103426] mb-1">{t.rescue.habitatTypeLabel}</label>
                  <select
                    value={sightingForm.habitatType}
                    onChange={(e) => setSightingForm((f) => ({ ...f, habitatType: e.target.value }))}
                    className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm bg-white"
                  >
                    {t.rescue.habitatOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#103426] mb-1">
                  {t.rescue.shortObservationLabel}
                </label>
                <textarea
                  required
                  minLength={5}
                  rows={3}
                  value={sightingForm.observation}
                  onChange={(e) => setSightingForm((f) => ({ ...f, observation: e.target.value }))}
                  placeholder={t.rescue.shortObservationPlaceholder}
                  className="w-full rounded-xl border border-[#252C28]/20 p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#103426] mb-1">
                  {t.rescue.optionalNotesLabel}
                </label>
                <input
                  type="text"
                  value={sightingForm.notes}
                  onChange={(e) => setSightingForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder={t.rescue.optionalNotesPlaceholder}
                  className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                />
              </div>

              <div className="rounded-xl bg-[#F6F3E9] p-4 space-y-2">
                <label className="flex items-start gap-2.5 text-xs text-[#252C28] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={sightingForm.shareLocationWithAdmins}
                    onChange={(e) =>
                      setSightingForm((f) => ({ ...f, shareLocationWithAdmins: e.target.checked }))
                    }
                    className="mt-0.5"
                  />
                  <span>{t.rescue.locationConsentCheckbox}</span>
                </label>
                {sightingForm.shareLocationWithAdmins && (
                  <input
                    type="text"
                    value={sightingForm.exactLocationNote}
                    onChange={(e) =>
                      setSightingForm((f) => ({ ...f, exactLocationNote: e.target.value }))
                    }
                    placeholder={t.rescue.privateLandmarkPlaceholder}
                    className="w-full rounded-xl border border-[#252C28]/20 bg-white px-3 py-2 text-xs"
                  />
                )}
              </div>

              {sightingError && <p className="text-xs text-red-700">{sightingError}</p>}
              {sightingSuccess && (
                <p className="text-xs font-medium text-[#174B35]">{t.rescue.sightingSuccessNote}</p>
              )}

              <button
                type="submit"
                className="rounded-xl bg-[#174B35] px-6 py-3 text-sm font-semibold text-white hover:bg-[#103426] cursor-pointer"
              >
                {t.rescue.submitSightingBtn}
              </button>
            </form>
          )}
        </div>

        {/* Public Moderated Sightings Feed */}
        <div className="space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#103426]">
            {t.rescue.approvedSightingsTitle}
          </h2>
          {localizedSightings.length === 0 ? (
            <p className="text-sm text-[#252C28]/70 bg-white p-5 rounded-2xl border border-[#252C28]/10">
              {t.rescue.noSightingsYet}
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {localizedSightings.map((s) => (
                <div key={s.id} className="rounded-2xl bg-white p-5 border border-[#252C28]/10 space-y-2">
                  <p className="text-xs font-medium text-[#B69A55]">
                    {s.isDemo ? t.rescue.demoRecordPrefix : ''}
                    {s.habitatType} · {s.observedAt}
                  </p>
                  <h3 className="font-semibold text-[#103426]">
                    {s.possibleSpecies || t.rescue.unidentifiedObservation}
                  </h3>
                  <p className="text-xs text-[#252C28]/75">
                    {t.rescue.approxAreaPrefix} {s.approximateArea}, {s.state}
                  </p>
                  <p className="text-sm text-[#252C28]/85">{s.observation}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Screen 24: Rescuer Verification Application
  if (view === 'rescuer_apply') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('rescuer_search')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.rescue.backToDirectory}</span>
        </button>

        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#252C28]/10 space-y-5">
          <div>
            <p className="text-xs font-medium text-[#B69A55]">{t.rescue.applySubtitle}</p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#103426]">
              {t.rescue.applyTitle}
            </h1>
            <p className="mt-1 text-sm text-[#252C28]/80">{t.rescue.applyIntro}</p>
          </div>

          {!isSignedIn ? (
            <div className="rounded-2xl bg-[#F6F3E9] p-5 text-center space-y-3">
              <p className="text-sm text-[#252C28]">{t.rescue.applySignInPrompt}</p>
              <button
                type="button"
                onClick={onSignIn}
                className="rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                {t.common.signInGoogle}
              </button>
            </div>
          ) : (
            <form
              className="space-y-4"
              onSubmit={async (e) => {
                e.preventDefault();
                setAppError(null);
                setAppSubmitted(false);
                try {
                  await onSubmitRescuerApp(appForm);
                  setAppSubmitted(true);
                  setAppForm({
                    name: '',
                    phone: '',
                    city: '',
                    state: '',
                    serviceArea: '',
                    experience: '',
                    training: '',
                    organisation: '',
                    documentReference: '',
                  });
                } catch (err) {
                  setAppError(err instanceof Error ? err.message : t.systemErrors.unexpectedServer);
                }
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder={t.rescue.fullNamePlaceholder}
                  value={appForm.name}
                  onChange={(e) => setAppForm((f) => ({ ...f, name: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder={t.rescue.phonePlaceholder}
                  value={appForm.phone}
                  onChange={(e) => setAppForm((f) => ({ ...f, phone: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder={t.rescue.cityPlaceholder}
                  value={appForm.city}
                  onChange={(e) => setAppForm((f) => ({ ...f, city: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder={t.rescue.stateInputPlaceholder}
                  value={appForm.state}
                  onChange={(e) => setAppForm((f) => ({ ...f, state: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
              </div>
              <input
                type="text"
                required
                placeholder={t.rescue.serviceAreaPlaceholder}
                value={appForm.serviceArea}
                onChange={(e) => setAppForm((f) => ({ ...f, serviceArea: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
              />
              <textarea
                required
                rows={3}
                placeholder={t.rescue.experiencePlaceholder}
                value={appForm.experience}
                onChange={(e) => setAppForm((f) => ({ ...f, experience: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 p-3 text-sm"
              />
              <input
                type="text"
                placeholder={t.rescue.trainingPlaceholder}
                value={appForm.training}
                onChange={(e) => setAppForm((f) => ({ ...f, training: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder={t.rescue.orgPlaceholder}
                  value={appForm.organisation}
                  onChange={(e) => setAppForm((f) => ({ ...f, organisation: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder={t.rescue.docRefPlaceholder}
                  value={appForm.documentReference}
                  onChange={(e) => setAppForm((f) => ({ ...f, documentReference: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
              </div>

              {appError && <p className="text-xs text-red-700">{appError}</p>}
              {appSubmitted && (
                <p className="text-xs font-semibold text-[#174B35]">{t.rescue.appSubmittedNote}</p>
              )}

              <button
                type="submit"
                className="rounded-xl bg-[#174B35] px-6 py-3 text-sm font-semibold text-white hover:bg-[#103426] cursor-pointer"
              >
                {t.rescue.submitAppBtn}
              </button>
            </form>
          )}

          {myApplications.length > 0 && (
            <div className="pt-4 border-t border-[#252C28]/10 space-y-2">
              <h3 className="text-sm font-semibold text-[#103426]">{t.rescue.yourAppStatusTitle}</h3>
              {myApplications.map((a) => (
                <div key={a.id} className="rounded-xl bg-[#F6F3E9] p-3 text-xs flex justify-between gap-2">
                  <span>
                    {a.name} · {a.city}, {a.state}
                  </span>
                  <span className="font-semibold text-[#174B35]">
                    {t.profile.statusWordMap[a.status] || a.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Screen 25: Professional Rescuer Portal
  if (view === 'rescuer_portal') {
    if (!isSignedIn || !ownRescuerListing || ownRescuerListing.verificationStatus !== 'verified') {
      return (
        <div className="max-w-2xl mx-auto rounded-3xl bg-white p-8 border border-[#252C28]/10 text-center space-y-4">
          <UserCheck className="h-10 w-10 text-[#174B35] mx-auto" />
          <h1 className="font-editorial text-2xl font-semibold text-[#103426]">
            {t.rescue.portalTitle}
          </h1>
          <p className="text-sm text-[#252C28]/80 leading-relaxed">{t.rescue.portalRestrictedNote}</p>
          <div className="flex flex-wrap justify-center gap-3">
            {!isSignedIn && (
              <button
                type="button"
                onClick={onSignIn}
                className="rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
              >
                {t.common.signInGoogle}
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('rescuer_apply')}
              className="rounded-xl bg-[#DCE7DA] px-5 py-2.5 text-sm font-semibold text-[#103426] cursor-pointer"
            >
              {t.rescue.applyVerificationBtn}
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#B69A55]">{t.rescue.portalWorkspaceBadge}</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
            {t.rescue.portalHeadingPrefix} {ownRescuerListing.name}
          </h1>
        </div>

        {/* Availability & Service Area */}
        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#103426]">
            {t.rescue.profileAvailabilityTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <select
              value={portalAvailability}
              onChange={(e) => setPortalAvailability(e.target.value as 'available' | 'busy' | 'offline')}
              className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm bg-white"
            >
              <option value="available">{t.rescue.availOptionAvailable}</option>
              <option value="busy">{t.rescue.availOptionBusy}</option>
              <option value="offline">{t.rescue.availOptionOffline}</option>
            </select>
            <input
              type="text"
              value={portalCity}
              onChange={(e) => setPortalCity(e.target.value)}
              placeholder={t.rescue.citySimplePlaceholder}
              className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
            />
            <input
              type="text"
              value={portalArea}
              onChange={(e) => setPortalArea(e.target.value)}
              placeholder={t.rescue.serviceAreaSimplePlaceholder}
              className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
            />
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={async () => {
                await onUpdateRescuerSelf({
                  availability: portalAvailability,
                  city: portalCity || ownRescuerListing.city,
                  serviceArea: portalArea || ownRescuerListing.serviceArea,
                });
                setPortalSaved(true);
              }}
              className="rounded-xl bg-[#174B35] px-5 py-2 text-xs font-semibold text-white cursor-pointer"
            >
              {t.rescue.saveAvailabilityBtn}
            </button>
            {portalSaved && <span className="text-xs text-[#174B35] font-medium">{t.rescue.updatedInDirectory}</span>}
          </div>
        </div>

        {/* Incoming Rescue Requests */}
        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#103426]">{t.rescue.incomingRequestsTitle}</h2>
          {rescuerRequests.length === 0 ? (
            <p className="text-sm text-[#252C28]/70">{t.rescue.noActiveRequests}</p>
          ) : (
            <div className="space-y-3">
              {rescuerRequests.map((req) => (
                <div key={req.id} className="rounded-xl bg-[#F6F3E9] p-4 flex flex-wrap justify-between gap-3">
                  <div className="text-sm">
                    <p className="font-semibold text-[#103426]">
                      {req.city} · {t.profile.statusWordMap[req.status] || req.status}
                    </p>
                    <p className="text-xs text-[#252C28]/80">{req.situationSummary}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateRequestStatus(req.id, 'accepted')}
                      className="rounded-lg bg-[#174B35] px-3 py-1.5 text-xs text-white cursor-pointer"
                    >
                      {t.rescue.acceptBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateRequestStatus(req.id, 'completed')}
                      className="rounded-lg bg-white border border-[#252C28]/20 px-3 py-1.5 text-xs cursor-pointer"
                    >
                      {t.rescue.markCompletedBtn}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Rescue Case Records + Equipment Checklist */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
            <h2 className="font-editorial text-xl font-semibold text-[#103426]">{t.rescue.logCaseTitle}</h2>
            <form
              className="space-y-3"
              onSubmit={async (e) => {
                e.preventDefault();
                await onCreateRescueCase(caseForm);
                setCaseForm({ area: '', speciesObserved: '', status: 'rescued_relocated', incidentNotes: '' });
              }}
            >
              <input
                type="text"
                required
                placeholder={t.rescue.localityPlaceholder}
                value={caseForm.area}
                onChange={(e) => setCaseForm((f) => ({ ...f, area: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder={t.rescue.speciesObservedPlaceholder}
                value={caseForm.speciesObserved}
                onChange={(e) => setCaseForm((f) => ({ ...f, speciesObserved: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                placeholder={t.rescue.incidentNotesPlaceholder}
                value={caseForm.incidentNotes}
                onChange={(e) => setCaseForm((f) => ({ ...f, incidentNotes: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 p-3 text-sm"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#174B35] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                {t.rescue.saveCaseBtn}
              </button>
            </form>

            {rescuerCases.length > 0 && (
              <div className="pt-2 border-t border-[#252C28]/10 space-y-2">
                {rescuerCases.map((c) => (
                  <div key={c.id} className="text-xs bg-[#F6F3E9] rounded-lg p-2.5">
                    <span className="font-semibold">{c.area}</span> ·{' '}
                    {c.speciesObserved || t.rescue.unconfirmedSpecies} ·{' '}
                    {t.profile.statusWordMap[c.status] || c.status}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
            <div className="flex items-center gap-2 text-[#103426]">
              <ClipboardCheck className="h-5 w-5 text-[#174B35]" />
              <h2 className="font-editorial text-xl font-semibold">{t.rescue.checklistTitle}</h2>
            </div>
            <div className="space-y-2 text-sm">
              {t.rescue.checklistItems.map((item) => (
                <label key={item.key} className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(checklist[item.key])}
                    onChange={(e) => setChecklist((c) => ({ ...c, [item.key]: e.target.checked }))}
                  />
                  <span className="text-xs text-[#252C28]/85">{item.label}</span>
                </label>
              ))}
            </div>
            <p className="text-xs text-[#252C28]/65 pt-2 border-t border-[#252C28]/10">
              {t.rescue.checklistSopNote}
            </p>
          </div>
        </div>
      </div>
    );
  }

  const renderHelplineCard = (contact: OfficialRescueContact) => {
    const isGov = contact.group === 'government_helpline';
    const hasNonSnakeWarning = Boolean(contact.notForRoutineSnakeRescueWarning);
    const isUnverified = contact.verificationStatus === 'requires_verification';

    return (
      <article
        key={contact.id}
        className={`rounded-2xl bg-white p-5 border border-[#252C28]/10 border-l-4 ${
          isGov ? 'border-l-[#103426]' : 'border-l-[#B69A55]'
        } flex flex-col justify-between gap-4`}
      >
        <div className="space-y-3">
          {/* Type & Verification Distinction */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold ${
                isGov
                  ? 'bg-[#DCE7DA] text-[#103426]'
                  : 'bg-[#F6F3E9] text-[#7D6326] border border-[#B69A55]/35'
              }`}
            >
              {isGov ? (
                <Building2 className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <HeartHandshake className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{contact.categoryLabel}</span>
            </span>

            <span
              className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                isUnverified
                  ? 'bg-amber-100 text-amber-950 border border-amber-300'
                  : 'bg-[#DCE7DA]/65 text-[#174B35]'
              }`}
            >
              {isUnverified ? (
                <ShieldAlert className="h-3.5 w-3.5 shrink-0" />
              ) : (
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
              )}
              <span>{isUnverified ? t.rescue.requiresVerification : t.rescue.verifiedSource}</span>
            </span>
          </div>

          {/* Organisation Name */}
          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#103426]">
              {contact.organisationName}
            </h3>
          </div>

          {/* Service Area & Purpose */}
          <dl className="space-y-2 text-xs text-[#252C28]/85 leading-relaxed">
            <div>
              <dt className="font-semibold text-[#103426] inline">{t.rescue.serviceAreaLabel} </dt>
              <dd className="inline">{contact.serviceArea}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#103426] inline">{t.rescue.purposeLabel} </dt>
              <dd className="inline">{contact.purpose}</dd>
            </div>
          </dl>

          {/* 1926 Caller Guidance */}
          {contact.callerGuidance && (
            <div className="rounded-xl bg-[#DCE7DA]/45 border border-[#174B35]/20 p-3 flex items-start gap-2 text-xs text-[#103426] leading-relaxed">
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#174B35]" />
              <p>{contact.callerGuidance}</p>
            </div>
          )}

          {/* Non-Dedicated Snake Rescue Warning */}
          {hasNonSnakeWarning && (
            <div
              role="note"
              className="rounded-xl bg-red-50 border border-red-200 p-3 flex items-start gap-2 text-xs text-red-950 leading-relaxed"
            >
              <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-red-700" />
              <p className="font-medium">{contact.notForRoutineSnakeRescueWarning}</p>
            </div>
          )}

          {/* Verification Note when verification is required */}
          {isUnverified && (
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 text-xs text-amber-950 leading-relaxed">
              <span className="font-semibold">{t.rescue.verificationNoticeLabel} </span>
              {contact.verificationNote}
            </div>
          )}
        </div>

        {/* Clickable Call Now Buttons + Official Sources + Last Verified */}
        <div className="pt-3 border-t border-[#252C28]/10 space-y-3">
          <div className="space-y-2">
            {contact.numbers.map((num) => (
              <div
                key={`${contact.id}-${num.displayNumber}`}
                className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 rounded-xl bg-[#F6F3E9] p-2.5 border border-[#252C28]/10"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-medium text-[#252C28]/70">{num.label}</p>
                  <p className="text-base font-mono font-bold text-[#103426] tabular-nums">
                    {num.displayNumber}
                  </p>
                </div>
                <a
                  href={num.telHref}
                  aria-label={`${t.rescue.callNow} ${contact.organisationName} ${num.displayNumber}`}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-colors w-full sm:w-auto shrink-0 ${
                    hasNonSnakeWarning
                      ? isUnverified
                        ? 'bg-amber-800 hover:bg-amber-900'
                        : 'bg-red-700 hover:bg-red-800'
                      : 'bg-[#174B35] hover:bg-[#103426]'
                  }`}
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.rescue.callNow}</span>
                </a>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-1.5 text-[11px] text-[#252C28]/70">
            <p className="tabular-nums">
              <span className="font-semibold text-[#103426]">{t.rescue.lastVerifiedLabel}</span>{' '}
              {contact.lastVerifiedDate}
              {!isUnverified && ` · ${contact.verificationNote}`}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-[#103426]">{t.rescue.officialSourceLabel}</span>
              {contact.officialSources.map((src) => (
                <a
                  key={src.url}
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#174B35] hover:underline"
                >
                  <span>{src.label}</span>
                  <ExternalLink className="h-3 w-3 shrink-0" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </article>
    );
  };

  // Screen 12: Rescue Helplines & Verified Wildlife Rescue Directory
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#B69A55]">{t.rescue.directorySubtitle}</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
            {t.rescue.directoryTitle}
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#DCE7DA] px-4 py-2 text-xs font-semibold text-[#103426] cursor-pointer"
          >
            <MapIcon className="h-4 w-4" />
            <span>{t.rescue.fullMap}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('rescuer_apply')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#174B35] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>{t.rescue.applyAsRescuer}</span>
          </button>
        </div>
      </div>

      {/* Important Scope & Safety Notice */}
      <div className="rounded-2xl bg-white p-4 border border-[#252C28]/10 flex items-start gap-3 text-xs text-[#252C28]/85 leading-relaxed">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#174B35]" />
        <div className="space-y-1">
          <p className="font-semibold text-[#103426]">{t.rescue.safetyNoticeTitle}</p>
          <p>{t.rescue.safetyNoticeBody}</p>
        </div>
      </div>

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1">
          <Search className="h-4 w-4 text-[#252C28]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.rescue.searchPlaceholder}
            className="w-full rounded-xl border border-[#252C28]/15 bg-white pl-10 pr-4 py-3 text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label={t.rescue.directoryTitle}>
          {[
            { id: 'all' as const, label: t.rescue.filterAll },
            { id: 'government_helpline' as const, label: t.rescue.filterGov },
            { id: 'ngo_rescue' as const, label: t.rescue.filterNgo },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={rescueFilter === tab.id}
              onClick={() => setRescueFilter(tab.id)}
              className={`rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                rescueFilter === tab.id
                  ? 'bg-[#174B35] text-white'
                  : 'bg-white border border-[#252C28]/15 text-[#103426] hover:bg-[#DCE7DA]/50'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Empty Search Fallback */}
      {filteredHelplines.length === 0 && filteredRescuers.length === 0 && (
        <div className="rounded-2xl bg-white p-8 border border-[#252C28]/10 text-center space-y-2">
          <p className="font-semibold text-[#103426]">{t.rescue.noFilterMatchTitle}</p>
          <p className="text-xs text-[#252C28]/75">{t.rescue.noFilterMatchBody}</p>
        </div>
      )}

      {/* Section 1: Government Helplines */}
      {governmentHelplines.length > 0 && (
        <section aria-labelledby="gov-helplines-heading" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-[#103426]" />
              <h2 id="gov-helplines-heading" className="font-editorial text-2xl font-semibold text-[#103426]">
                {t.rescue.govSectionTitle}
              </h2>
            </div>
            <span className="text-xs font-medium text-[#174B35]">{t.rescue.govSectionNote}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {governmentHelplines.map(renderHelplineCard)}
          </div>
        </section>
      )}

      {/* Section 2: Verified NGO Wildlife Rescue Services */}
      {ngoHelplines.length > 0 && (
        <section aria-labelledby="ngo-rescue-heading" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <HeartHandshake className="h-5 w-5 text-[#B69A55]" />
              <h2 id="ngo-rescue-heading" className="font-editorial text-2xl font-semibold text-[#103426]">
                {t.rescue.ngoSectionTitle}
              </h2>
            </div>
            <span className="text-xs font-medium text-[#7D6326]">{t.rescue.ngoSectionNote}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ngoHelplines.map(renderHelplineCard)}
          </div>
        </section>
      )}

      {/* Section 3: Administrator-Verified Individual Rescuers (Live Firestore Only — Zero Demo Data) */}
      {filteredRescuers.length > 0 && (
        <section aria-labelledby="local-rescuers-heading" className="space-y-4 pt-2 border-t border-[#252C28]/10">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="local-rescuers-heading" className="font-editorial text-2xl font-semibold text-[#103426]">
              {t.rescue.localRescuersTitle}
            </h2>
            <span className="text-xs font-medium text-[#174B35]">{t.rescue.localRescuersNote}</span>
          </div>

          <LocationConsentBar />

          {isOnline && (
            <LeafletMapView
              rescuers={filteredRescuers}
              hospitals={[]}
              userLocation={userLocation}
              onSelectRescuer={onSelectRescuer}
              language={language}
              heightClass="h-72"
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredRescuers.map((rescuer) => (
              <div
                key={rescuer.id}
                className="rounded-2xl bg-white p-5 border border-[#252C28]/10 flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#174B35]">
                    {t.rescue.verifiedRescuerLabel} ·{' '}
                    {t.rescue.availabilityLabels[rescuer.availability] || rescuer.availability}
                  </p>
                  <h3 className="font-editorial text-xl font-semibold text-[#103426]">{rescuer.name}</h3>
                  <p className="text-xs text-[#252C28]/75">
                    {rescuer.city}, {rescuer.state} {rescuer.pinCode ? `· PIN ${rescuer.pinCode}` : ''}
                  </p>
                  <p className="text-xs text-[#252C28]/80">{rescuer.serviceArea}</p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#252C28]/10">
                  <a
                    href={`tel:${rescuer.phone}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#174B35] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#103426]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>
                      {t.rescue.callNow} · {rescuer.phone}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectRescuer(rescuer)}
                    className="text-xs font-semibold text-[#174B35] hover:underline cursor-pointer"
                  >
                    {t.rescue.openProfile}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
