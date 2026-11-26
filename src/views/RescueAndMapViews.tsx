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
import {
  OFFICIAL_RESCUE_CONTACTS,
  type OfficialRescueContact,
} from '../data/rescueHelplines';
import type { TranslationDictionary } from '../i18n/translations';
import type {
  HospitalRecord,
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

  const filteredHospitals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return hospitals.filter((h) => {
      if (!q) return true;
      return (
        h.name.toLowerCase().includes(q) ||
        h.city.toLowerCase().includes(q) ||
        h.district.toLowerCase().includes(q) ||
        h.state.toLowerCase().includes(q)
      );
    });
  }, [hospitals, searchQuery]);

  const filteredHelplines = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OFFICIAL_RESCUE_CONTACTS.filter((contact) => {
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
  }, [searchQuery, rescueFilter]);

  const governmentHelplines = useMemo(
    () => filteredHelplines.filter((c) => c.group === 'government_helpline'),
    [filteredHelplines]
  );

  const ngoHelplines = useMemo(
    () => filteredHelplines.filter((c) => c.group === 'ngo_rescue'),
    [filteredHelplines]
  );

  const DemoBanner = () => (
    <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex items-start gap-2.5 text-xs text-amber-950">
        <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-amber-800" />
        <div>
          <p className="font-semibold">
            {showDemoData ? t.common.demoNoticeTitle : 'Showing Live Verified Records Only'}
          </p>
          <p className="mt-0.5">
            {showDemoData
              ? t.common.demoNoticeBody
              : 'Only administrator-verified public directory entries are displayed. Sample demo records are hidden.'}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => onToggleDemoData(!showDemoData)}
        className="rounded-xl border border-amber-400 bg-white px-3.5 py-2 text-xs font-semibold text-amber-950 hover:bg-amber-100 whitespace-nowrap shrink-0 cursor-pointer"
      >
        {showDemoData ? 'Hide Demo Samples' : 'Preview Demo Samples'}
      </button>
    </div>
  );

  const LocationConsentBar = () => (
    <div className="rounded-2xl bg-white p-4 border border-[#252C28]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="text-xs text-[#252C28]/80 space-y-0.5">
        <p className="font-semibold text-[#103426]">Voluntary Location Access</p>
        <p>
          Location is optional and only used in your browser to centre the map near you. Search by city, district, state, or PIN code works without sharing location.
        </p>
        {locationStatus && <p className="text-[#174B35] font-medium">{locationStatus}</p>}
      </div>
      <button
        type="button"
        onClick={onRequestLocation}
        className="inline-flex items-center gap-2 rounded-xl bg-[#DCE7DA] px-4 py-2.5 text-xs font-semibold text-[#103426] hover:bg-[#DCE7DA]/80 whitespace-nowrap shrink-0 cursor-pointer"
      >
        <LocateFixed className="h-4 w-4" />
        <span>{userLocation ? 'Update My Location' : 'Share Approximate Location'}</span>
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
          <span>Back to Rescuer Directory</span>
        </button>

        {selectedRescuer.isDemo && (
          <div className="rounded-2xl bg-amber-100 border border-amber-300 p-4 text-xs text-amber-950 font-semibold">
            DEMO DATA — This is a sample placeholder record for development testing, not a real person or live phone number.
          </div>
        )}

        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#252C28]/10 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#174B35]">
                {selectedRescuer.isDemo ? 'DEMO SAMPLE RECORD' : 'Verified Wildlife Rescuer'} ·{' '}
                {selectedRescuer.availability.toUpperCase()}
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
                  Demo Number: {selectedRescuer.phone}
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
              <dt className="font-semibold text-[#103426]">Service Area</dt>
              <dd className="sm:col-span-2 text-[#252C28]/85">{selectedRescuer.serviceArea}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="font-semibold text-[#103426]">Contact Number</dt>
              <dd className="sm:col-span-2 text-[#252C28]/85 tabular-nums">{selectedRescuer.phone}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="font-semibold text-[#103426]">Experience &amp; Qualifications</dt>
              <dd className="sm:col-span-2 text-[#252C28]/85">
                {selectedRescuer.experienceYears} years · {selectedRescuer.qualifications}
              </dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="font-semibold text-[#103426]">Languages Spoken</dt>
              <dd className="sm:col-span-2 text-[#252C28]/85">{selectedRescuer.languages.join(', ')}</dd>
            </div>
            <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
              <dt className="font-semibold text-[#103426]">Last Verification Date</dt>
              <dd className="sm:col-span-2 text-[#252C28]/85">{selectedRescuer.lastVerifiedDate}</dd>
            </div>
          </dl>

          {/* Report outdated/incorrect listing */}
          <div className="border-t border-[#252C28]/10 pt-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#103426]">
              <Flag className="h-4 w-4" />
              <span>Report Incorrect or Outdated Contact Details</span>
            </div>
            {reportSubmitted ? (
              <p className="text-xs text-[#174B35] font-medium">
                Report submitted to administrators for review.
              </p>
            ) : (
              <div className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={reportText}
                  onChange={(e) => setReportText(e.target.value)}
                  placeholder="Describe what needs correction..."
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
                  {isSignedIn ? 'Submit Report' : 'Sign in to Report'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Screen 14: Hospital Search
  if (view === 'hospital_search') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-red-800">Medical Directory · Verified Sources Only</p>
            <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
              Hospital &amp; Snakebite Care Search
            </h1>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('emergency')}
            className="rounded-xl bg-red-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
          >
            Back to Emergency First Aid
          </button>
        </div>

        <DemoBanner />
        <LocationConsentBar />

        <div className="relative">
          <Search className="h-4 w-4 text-[#252C28]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search hospital by city, district, or state..."
            className="w-full rounded-xl border border-[#252C28]/15 bg-white pl-10 pr-4 py-3 text-sm"
          />
        </div>

        {isOnline ? (
          <LeafletMapView rescuers={[]} hospitals={filteredHospitals} userLocation={userLocation} heightClass="h-72" />
        ) : (
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-950 flex items-center gap-2">
            <WifiOff className="h-4 w-4" />
            <span>{t.common.onlineRequired}</span>
          </div>
        )}

        {filteredHospitals.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 border border-[#252C28]/10 text-center space-y-2">
            <Hospital className="h-8 w-8 text-[#252C28]/40 mx-auto" />
            <p className="font-semibold text-[#103426]">No verified live hospital records match this search yet.</p>
            <p className="text-xs text-[#252C28]/75 max-w-md mx-auto">
              In a snakebite emergency, call 112 / 108 immediately or proceed directly to the nearest District Hospital or Medical College Emergency Department.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredHospitals.map((h) => (
              <div key={h.id} className="rounded-2xl bg-white p-5 border border-[#252C28]/10 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-red-800">
                      {h.isDemo ? 'DEMO DATA — Sample Placeholder' : 'Verified Hospital Record'}
                    </p>
                    <h3 className="font-editorial text-lg font-semibold text-[#103426]">{h.name}</h3>
                    <p className="text-xs text-[#252C28]/75">
                      {h.city}, {h.state}
                    </p>
                  </div>
                </div>
                <p className="text-xs text-[#252C28]/80">{h.capabilitiesNote}</p>
                <p className="text-xs text-[#252C28]/60">Source: {h.source}</p>
                <div className="flex flex-wrap gap-2 pt-1">
                  <a
                    href={`https://www.openstreetmap.org/directions?to=${h.lat},${h.lng}`}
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
    );
  }

  // Screen 15: Dedicated Interactive Map Screen
  if (view === 'map') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-medium text-[#B69A55]">OpenStreetMap &amp; Leaflet</p>
            <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
              Verified Rescuers &amp; Hospitals Map
            </h1>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => onNavigate('rescuer_search')}
              className="rounded-xl border border-[#174B35]/30 bg-white px-4 py-2 text-xs font-semibold text-[#174B35] cursor-pointer"
            >
              Rescuer List
            </button>
            <button
              type="button"
              onClick={() => onNavigate('hospital_search')}
              className="rounded-xl border border-[#174B35]/30 bg-white px-4 py-2 text-xs font-semibold text-[#174B35] cursor-pointer"
            >
              Hospital List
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
            hospitals={hospitals}
            userLocation={userLocation}
            onSelectRescuer={onSelectRescuer}
            heightClass="h-[460px]"
          />
        )}

        <p className="text-xs text-[#252C28]/65">
          Map markers represent verified listings (or clearly labelled DEMO DATA when demo preview is enabled). Citizen sighting coordinates are never exposed on public maps.
        </p>
      </div>
    );
  }

  // Screen 16: Citizen Sighting Form & Moderated Feed
  if (view === 'sighting_form') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#B69A55]">Responsible Citizen Science</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">{t.home.sightingTitle}</h1>
          <p className="text-sm text-[#252C28]/80">
            Submit observations safely from a distance. Never upload photographs showing anyone handling or restraining a snake. Exact locations are never displayed publicly.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
          {!isSignedIn ? (
            <div className="text-center py-6 space-y-3">
              <p className="text-sm text-[#252C28]/80">
                Please sign in with Google to submit a moderated wildlife sighting record.
              </p>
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
                  setSightingError(err instanceof Error ? err.message : 'Unable to submit sighting.');
                }
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#103426] mb-1">
                    Possible Species (Optional)
                  </label>
                  <input
                    type="text"
                    value={sightingForm.possibleSpecies}
                    onChange={(e) => setSightingForm((f) => ({ ...f, possibleSpecies: e.target.value }))}
                    placeholder="e.g., Indian Rat Snake or Uncertain"
                    className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#103426] mb-1">
                    Date &amp; Time of Observation *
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
                    Approximate Locality / Town *
                  </label>
                  <input
                    type="text"
                    required
                    value={sightingForm.approximateArea}
                    onChange={(e) => setSightingForm((f) => ({ ...f, approximateArea: e.target.value }))}
                    placeholder="Town / Taluka / Ward (no house no.)"
                    className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#103426] mb-1">State *</label>
                  <input
                    type="text"
                    required
                    value={sightingForm.state}
                    onChange={(e) => setSightingForm((f) => ({ ...f, state: e.target.value }))}
                    placeholder="e.g., Maharashtra"
                    className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#103426] mb-1">Habitat Type *</label>
                  <select
                    value={sightingForm.habitatType}
                    onChange={(e) => setSightingForm((f) => ({ ...f, habitatType: e.target.value }))}
                    className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm bg-white"
                  >
                    <option value="Agricultural edge">Agricultural edge</option>
                    <option value="Forest / Scrubland">Forest / Scrubland</option>
                    <option value="Wetland / Pond">Wetland / Pond</option>
                    <option value="Garden / Peri-urban">Garden / Peri-urban</option>
                    <option value="Rocky terrain">Rocky terrain</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#103426] mb-1">
                  Short Observation *
                </label>
                <textarea
                  required
                  minLength={5}
                  rows={3}
                  value={sightingForm.observation}
                  onChange={(e) => setSightingForm((f) => ({ ...f, observation: e.target.value }))}
                  placeholder="Describe natural behaviour observed from a safe distance..."
                  className="w-full rounded-xl border border-[#252C28]/20 p-3 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#103426] mb-1">
                  Optional Notes
                </label>
                <input
                  type="text"
                  value={sightingForm.notes}
                  onChange={(e) => setSightingForm((f) => ({ ...f, notes: e.target.value }))}
                  placeholder="Weather, approximate size, etc."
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
                  <span>
                    I consent to share private location details strictly with verified conservation administrators (never published publicly).
                  </span>
                </label>
                {sightingForm.shareLocationWithAdmins && (
                  <input
                    type="text"
                    value={sightingForm.exactLocationNote}
                    onChange={(e) =>
                      setSightingForm((f) => ({ ...f, exactLocationNote: e.target.value }))
                    }
                    placeholder="Private landmark or coordinates note for admins only"
                    className="w-full rounded-xl border border-[#252C28]/20 bg-white px-3 py-2 text-xs"
                  />
                )}
              </div>

              {sightingError && <p className="text-xs text-red-700">{sightingError}</p>}
              {sightingSuccess && (
                <p className="text-xs font-medium text-[#174B35]">
                  Sighting submitted for administrator moderation. Approved records only display the approximate geographic area.
                </p>
              )}

              <button
                type="submit"
                className="rounded-xl bg-[#174B35] px-6 py-3 text-sm font-semibold text-white hover:bg-[#103426] cursor-pointer"
              >
                Submit Sighting for Moderation
              </button>
            </form>
          )}
        </div>

        {/* Public Moderated Sightings Feed */}
        <div className="space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#103426]">
            Approved Conservation Observations (Approximate Areas Only)
          </h2>
          {approvedSightings.length === 0 ? (
            <p className="text-sm text-[#252C28]/70 bg-white p-5 rounded-2xl border border-[#252C28]/10">
              No moderated public sightings to display yet.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {approvedSightings.map((s) => (
                <div key={s.id} className="rounded-2xl bg-white p-5 border border-[#252C28]/10 space-y-2">
                  <p className="text-xs font-medium text-[#B69A55]">
                    {s.isDemo ? 'DEMO RECORD · ' : ''}
                    {s.habitatType} · {s.observedAt}
                  </p>
                  <h3 className="font-semibold text-[#103426]">
                    {s.possibleSpecies || 'Unidentified snake observation'}
                  </h3>
                  <p className="text-xs text-[#252C28]/75">
                    Approximate Area: {s.approximateArea}, {s.state}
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
          <span>Back to Rescuer Directory</span>
        </button>

        <div className="rounded-3xl bg-white p-6 sm:p-8 border border-[#252C28]/10 space-y-5">
          <div>
            <p className="text-xs font-medium text-[#B69A55]">Verification Workflow</p>
            <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#103426]">
              Apply as a Verified Wildlife Rescuer
            </h1>
            <p className="mt-1 text-sm text-[#252C28]/80">
              All applications remain pending until reviewed and approved by a SarpaSaathi administrator. Only verified rescuers appear in the public directory.
            </p>
          </div>

          {!isSignedIn ? (
            <div className="rounded-2xl bg-[#F6F3E9] p-5 text-center space-y-3">
              <p className="text-sm text-[#252C28]">Sign in with Google to submit a rescuer verification application.</p>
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
                  setAppError(err instanceof Error ? err.message : 'Unable to submit application.');
                }
              }}
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  required
                  placeholder="Full Name *"
                  value={appForm.name}
                  onChange={(e) => setAppForm((f) => ({ ...f, name: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder="Contact Phone Number *"
                  value={appForm.phone}
                  onChange={(e) => setAppForm((f) => ({ ...f, phone: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="City / District *"
                  value={appForm.city}
                  onChange={(e) => setAppForm((f) => ({ ...f, city: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  required
                  placeholder="State *"
                  value={appForm.state}
                  onChange={(e) => setAppForm((f) => ({ ...f, state: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
              </div>
              <input
                type="text"
                required
                placeholder="Service Area / Zones Covered *"
                value={appForm.serviceArea}
                onChange={(e) => setAppForm((f) => ({ ...f, serviceArea: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
              />
              <textarea
                required
                rows={3}
                placeholder="Wildlife rescue experience & years active *"
                value={appForm.experience}
                onChange={(e) => setAppForm((f) => ({ ...f, experience: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 p-3 text-sm"
              />
              <input
                type="text"
                placeholder="Relevant Training / Forest Dept. Permit / NGO Affiliation"
                value={appForm.training}
                onChange={(e) => setAppForm((f) => ({ ...f, training: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Organisation Name (if applicable)"
                  value={appForm.organisation}
                  onChange={(e) => setAppForm((f) => ({ ...f, organisation: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
                <input
                  type="text"
                  placeholder="Credential / Document Reference ID or URL"
                  value={appForm.documentReference}
                  onChange={(e) => setAppForm((f) => ({ ...f, documentReference: e.target.value }))}
                  className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
                />
              </div>

              {appError && <p className="text-xs text-red-700">{appError}</p>}
              {appSubmitted && (
                <p className="text-xs font-semibold text-[#174B35]">
                  Application submitted! Status is currently pending administrator verification.
                </p>
              )}

              <button
                type="submit"
                className="rounded-xl bg-[#174B35] px-6 py-3 text-sm font-semibold text-white hover:bg-[#103426] cursor-pointer"
              >
                Submit Verification Application
              </button>
            </form>
          )}

          {myApplications.length > 0 && (
            <div className="pt-4 border-t border-[#252C28]/10 space-y-2">
              <h3 className="text-sm font-semibold text-[#103426]">Your Application Status</h3>
              {myApplications.map((a) => (
                <div key={a.id} className="rounded-xl bg-[#F6F3E9] p-3 text-xs flex justify-between gap-2">
                  <span>
                    {a.name} · {a.city}, {a.state}
                  </span>
                  <span className="font-semibold uppercase text-[#174B35]">{a.status}</span>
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
            Professional Rescuer Portal
          </h1>
          <p className="text-sm text-[#252C28]/80 leading-relaxed">
            Access is restricted to authenticated wildlife rescuers approved by a SarpaSaathi administrator.
          </p>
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
              Apply for Rescuer Verification
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-medium text-[#B69A55]">Verified Rescuer Workspace</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
            Rescuer Portal — {ownRescuerListing.name}
          </h1>
        </div>

        {/* Availability & Service Area */}
        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
          <h2 className="font-editorial text-xl font-semibold text-[#103426]">
            Profile &amp; Availability Management
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <select
              value={portalAvailability}
              onChange={(e) => setPortalAvailability(e.target.value as 'available' | 'busy' | 'offline')}
              className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm bg-white"
            >
              <option value="available">Available</option>
              <option value="busy">On Active Call / Busy</option>
              <option value="offline">Offline</option>
            </select>
            <input
              type="text"
              value={portalCity}
              onChange={(e) => setPortalCity(e.target.value)}
              placeholder="City"
              className="rounded-xl border border-[#252C28]/20 px-3 py-2.5 text-sm"
            />
            <input
              type="text"
              value={portalArea}
              onChange={(e) => setPortalArea(e.target.value)}
              placeholder="Service Area"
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
              Save Availability
            </button>
            {portalSaved && <span className="text-xs text-[#174B35] font-medium">Updated in directory.</span>}
          </div>
        </div>

        {/* Incoming Rescue Requests */}
        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-3">
          <h2 className="font-editorial text-xl font-semibold text-[#103426]">Incoming Rescue Requests</h2>
          {rescuerRequests.length === 0 ? (
            <p className="text-sm text-[#252C28]/70">No active rescue requests assigned.</p>
          ) : (
            <div className="space-y-3">
              {rescuerRequests.map((req) => (
                <div key={req.id} className="rounded-xl bg-[#F6F3E9] p-4 flex flex-wrap justify-between gap-3">
                  <div className="text-sm">
                    <p className="font-semibold text-[#103426]">{req.city} · {req.status}</p>
                    <p className="text-xs text-[#252C28]/80">{req.situationSummary}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => onUpdateRequestStatus(req.id, 'accepted')}
                      className="rounded-lg bg-[#174B35] px-3 py-1.5 text-xs text-white cursor-pointer"
                    >
                      Accept
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateRequestStatus(req.id, 'completed')}
                      className="rounded-lg bg-white border border-[#252C28]/20 px-3 py-1.5 text-xs cursor-pointer"
                    >
                      Mark Completed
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
            <h2 className="font-editorial text-xl font-semibold text-[#103426]">Log Rescue Case Record</h2>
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
                placeholder="Locality / Area"
                value={caseForm.area}
                onChange={(e) => setCaseForm((f) => ({ ...f, area: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <input
                type="text"
                placeholder="Species Observed (optional)"
                value={caseForm.speciesObserved}
                onChange={(e) => setCaseForm((f) => ({ ...f, speciesObserved: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 px-3 py-2 text-sm"
              />
              <textarea
                rows={2}
                placeholder="Incident & relocation notes (per Forest Dept. protocol)"
                value={caseForm.incidentNotes}
                onChange={(e) => setCaseForm((f) => ({ ...f, incidentNotes: e.target.value }))}
                className="w-full rounded-xl border border-[#252C28]/20 p-3 text-sm"
              />
              <button
                type="submit"
                className="rounded-xl bg-[#174B35] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
              >
                Save Case Record
              </button>
            </form>

            {rescuerCases.length > 0 && (
              <div className="pt-2 border-t border-[#252C28]/10 space-y-2">
                {rescuerCases.map((c) => (
                  <div key={c.id} className="text-xs bg-[#F6F3E9] rounded-lg p-2.5">
                    <span className="font-semibold">{c.area}</span> · {c.speciesObserved || 'Unconfirmed'} · {c.status}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
            <div className="flex items-center gap-2 text-[#103426]">
              <ClipboardCheck className="h-5 w-5 text-[#174B35]" />
              <h2 className="font-editorial text-xl font-semibold">Rescuer Readiness Checklist</h2>
            </div>
            <div className="space-y-2 text-sm">
              {[
                { key: 'hook', label: 'Standard non-injurious snake hook & containment tube' },
                { key: 'bag', label: 'Breathable double-stitched cotton rescue bag / ventilated bin' },
                { key: 'torch', label: 'High-lumen headlamp / torch & protective boots' },
                { key: 'firstaid', label: 'Emergency trauma splint & nearest hospital contact list' },
                { key: 'gloves', label: 'Heavy protective gloves & Forest Dept. authorisation ID' },
              ].map((item) => (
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
              Follow official MoEFCC / State Forest Department Snakebite &amp; Rescue Standard Operating Procedures for humane relocation and zero public display.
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
              <span>{isUnverified ? 'Requires Verification' : 'Verified Source'}</span>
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
              <dt className="font-semibold text-[#103426] inline">Service Area: </dt>
              <dd className="inline">{contact.serviceArea}</dd>
            </div>
            <div>
              <dt className="font-semibold text-[#103426] inline">Purpose: </dt>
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
              <span className="font-semibold">Verification Notice: </span>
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
                  aria-label={`Call Now ${contact.organisationName} at ${num.displayNumber}`}
                  className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-colors w-full sm:w-auto shrink-0 ${
                    hasNonSnakeWarning
                      ? isUnverified
                        ? 'bg-amber-800 hover:bg-amber-900'
                        : 'bg-red-700 hover:bg-red-800'
                      : 'bg-[#174B35] hover:bg-[#103426]'
                  }`}
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>Call Now</span>
                </a>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-1.5 text-[11px] text-[#252C28]/70">
            <p className="tabular-nums">
              <span className="font-semibold text-[#103426]">Last Verified:</span>{' '}
              {contact.lastVerifiedDate}
              {!isUnverified && ` · ${contact.verificationNote}`}
            </p>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <span className="font-semibold text-[#103426]">Official Source:</span>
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
          <p className="text-xs font-medium text-[#B69A55]">
            Government Forest Helplines &amp; Verified Rescue NGOs
          </p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
            Snake &amp; Wildlife Rescue Directory
          </h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('map')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#DCE7DA] px-4 py-2 text-xs font-semibold text-[#103426] cursor-pointer"
          >
            <MapIcon className="h-4 w-4" />
            <span>Full Map</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('rescuer_apply')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#174B35] px-4 py-2 text-xs font-semibold text-white cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4" />
            <span>Apply as Rescuer</span>
          </button>
        </div>
      </div>

      {/* Important Scope & Safety Notice */}
      <div className="rounded-2xl bg-white p-4 border border-[#252C28]/10 flex items-start gap-3 text-xs text-[#252C28]/85 leading-relaxed">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#174B35]" />
        <div className="space-y-1">
          <p className="font-semibold text-[#103426]">
            Keep a safe distance first — do not attempt to catch or handle the snake.
          </p>
          <p>
            Below are verified Government Forest Department helplines, official emergency/crime reporting numbers, and regional NGO rescue services. NGO rescue units operate only in their listed service areas and do not cover all Indian states.
          </p>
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
            placeholder="Search by organisation, state, city, or phone number..."
            className="w-full rounded-xl border border-[#252C28]/15 bg-white pl-10 pr-4 py-3 text-sm"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter rescue contacts by type">
          {[
            { id: 'all' as const, label: 'All Contacts' },
            { id: 'government_helpline' as const, label: 'Government Helplines' },
            { id: 'ngo_rescue' as const, label: 'NGO Rescue Services' },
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
          <p className="font-semibold text-[#103426]">No contacts match this search filter.</p>
          <p className="text-xs text-[#252C28]/75">
            Clear your search or select &ldquo;All Contacts&rdquo; to view National Forest Helpline (1926), UP Forest Department, Wildlife SOS regional numbers, and emergency contacts.
          </p>
        </div>
      )}

      {/* Section 1: Government Helplines */}
      {governmentHelplines.length > 0 && (
        <section aria-labelledby="gov-helplines-heading" className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-[#103426]" />
              <h2 id="gov-helplines-heading" className="font-editorial text-2xl font-semibold text-[#103426]">
                Government Forest &amp; Emergency Helplines
              </h2>
            </div>
            <span className="text-xs font-medium text-[#174B35]">
              Public Statutory &amp; Official Numbers
            </span>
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
                NGO Wildlife Rescue Organisations
              </h2>
            </div>
            <span className="text-xs font-medium text-[#7D6326]">
              Regional Coverage Only (Specific Cities / States)
            </span>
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
              Verified Local Wildlife Rescuers
            </h2>
            <span className="text-xs font-medium text-[#174B35]">
              Administrator-Approved Directory
            </span>
          </div>

          <LocationConsentBar />

          {isOnline && (
            <LeafletMapView
              rescuers={filteredRescuers}
              hospitals={[]}
              userLocation={userLocation}
              onSelectRescuer={onSelectRescuer}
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
                    Verified Rescuer · {rescuer.availability}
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
                    <span>Call Now · {rescuer.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectRescuer(rescuer)}
                    className="text-xs font-semibold text-[#174B35] hover:underline cursor-pointer"
                  >
                    Open Profile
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
