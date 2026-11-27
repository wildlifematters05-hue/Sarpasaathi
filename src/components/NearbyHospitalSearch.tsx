import React, { useMemo, useRef, useState } from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  ExternalLink,
  Hospital,
  Loader2,
  LocateFixed,
  MapPin,
  Search,
  ShieldAlert,
} from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';
import {
  buildGoogleMapsHospitalsByCoordsUrl,
  buildGoogleMapsHospitalsByQueryUrl,
} from '../utils/hospitalSearchUrl';

interface NearbyHospitalSearchProps {
  t: TranslationDictionary['hospitalSearch'];
  initialLocation?: { lat: number; lng: number } | null;
  onLocationResolved?: (coords: { lat: number; lng: number }) => void;
  id?: string;
}

export const NearbyHospitalSearch: React.FC<NearbyHospitalSearchProps> = ({
  t,
  initialLocation = null,
  onLocationResolved,
  id,
}) => {
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(initialLocation);
  const [locStatus, setLocStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    initialLocation ? 'success' : 'idle'
  );
  const [locError, setLocError] = useState<string | null>(null);

  const [manualInput, setManualInput] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [manualError, setManualError] = useState<string | null>(null);

  const manualInputRef = useRef<HTMLInputElement | null>(null);
  const anchorLauncherRef = useRef<HTMLAnchorElement | null>(null);

  const coordsMapsUrl = useMemo(
    () => (coords ? buildGoogleMapsHospitalsByCoordsUrl(coords.lat, coords.lng) : null),
    [coords]
  );

  const activeManualText = submittedQuery || manualInput.trim();
  const manualMapsUrl = useMemo(
    () => buildGoogleMapsHospitalsByQueryUrl(activeManualText),
    [activeManualText]
  );

  const launchAnchorSafely = (url: string) => {
    const anchor = anchorLauncherRef.current;
    if (!anchor) return;
    anchor.href = url;
    anchor.click();
  };

  const handleUseCurrentLocation = () => {
    setLocError(null);

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setLocStatus('error');
      setLocError(t.geoUnsupported);
      manualInputRef.current?.focus();
      return;
    }

    setLocStatus('loading');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const next = {
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        };
        setCoords(next);
        setLocStatus('success');
        setLocError(null);
        onLocationResolved?.(next);
      },
      (err) => {
        setLocStatus('error');
        if (err.code === 1) {
          setLocError(t.geoPermissionDenied);
        } else if (err.code === 3) {
          setLocError(t.geoTimeout);
        } else {
          setLocError(t.geoUnavailable);
        }
        manualInputRef.current?.focus();
      },
      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 60000,
      }
    );
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = manualInput.trim();
    if (!trimmed) {
      setManualError(t.emptyQueryError);
      manualInputRef.current?.focus();
      return;
    }
    setManualError(null);
    setSubmittedQuery(trimmed);
    const url = buildGoogleMapsHospitalsByQueryUrl(trimmed);
    if (url) {
      launchAnchorSafely(url);
    }
  };

  return (
    <section
      id={id}
      className="rounded-3xl bg-white border border-red-200 p-5 sm:p-7 space-y-5 shadow-sm"
    >
      {/* Hidden safe anchor for synchronous user-triggered launches (avoids window.open) */}
      <a
        ref={anchorLauncherRef}
        href="https://www.google.com/maps/search/?api=1&query=hospitals+in+India"
        target="_blank"
        rel="noopener noreferrer"
        className="hidden"
        tabIndex={-1}
        aria-hidden="true"
      >
        Google Maps
      </a>

      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="h-11 w-11 rounded-2xl bg-red-50 text-red-800 border border-red-200 flex items-center justify-center shrink-0">
          <Hospital className="h-5 w-5" />
        </div>
        <div>
          <h2 className="font-editorial text-2xl font-semibold text-[#103426]">{t.title}</h2>
          <p className="mt-1 text-sm text-[#252C28]/80 leading-relaxed">{t.subtitle}</p>
        </div>
      </div>

      {/* Prominent Urgent Medical Warning */}
      <div
        role="alert"
        className="rounded-2xl bg-red-50 border border-red-300 p-4 flex items-start gap-3 text-xs sm:text-sm text-red-950"
      >
        <AlertOctagon className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="font-semibold">{t.urgentWarningTitle}</strong> {t.urgentWarningBody}
        </p>
      </div>

      {/* Important Confirm-Before-Travel & Antivenom Disclaimer */}
      <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
        <ShieldAlert className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="font-semibold">{t.confirmBeforeTravelTitle}</strong>{' '}
          {t.confirmBeforeTravelBody}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Option 1: Use My Current Location */}
        <div className="rounded-2xl bg-[#F6F3E9] border border-[#252C28]/12 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <h3 className="font-editorial text-lg font-semibold text-[#103426]">
              {t.useLocationTitle}
            </h3>
            <p className="text-xs text-[#252C28]/75 leading-relaxed">{t.useLocationDesc}</p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleUseCurrentLocation}
              disabled={locStatus === 'loading'}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#174B35] px-4 py-3 text-sm font-semibold text-white hover:bg-[#103426] disabled:opacity-70 transition-colors cursor-pointer"
            >
              {locStatus === 'loading' ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>{t.locatingBtn}</span>
                </>
              ) : (
                <>
                  <LocateFixed className="h-4 w-4" />
                  <span>{coords ? t.retryLocationBtn : t.useLocationBtn}</span>
                </>
              )}
            </button>

            {locStatus === 'success' && coords && coordsMapsUrl && (
              <div className="rounded-xl bg-white border border-[#174B35]/25 p-3.5 space-y-2.5">
                <p className="text-xs font-medium text-[#174B35] flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {t.locationReadyLabel}: {coords.lat.toFixed(4)}, {coords.lng.toFixed(4)}
                  </span>
                </p>
                <a
                  href={coordsMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-red-800 transition-colors"
                >
                  <span>{t.openCoordsMapsBtn}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              </div>
            )}

            {locStatus === 'error' && locError && (
              <div
                role="status"
                className="rounded-xl bg-amber-100/80 border border-amber-300 p-3 flex items-start gap-2 text-xs text-amber-950"
              >
                <AlertTriangle className="h-4 w-4 text-amber-800 shrink-0 mt-0.5" />
                <span className="leading-relaxed">{locError}</span>
              </div>
            )}
          </div>
        </div>

        {/* Option 2: Manual City / Area / PIN Code Search */}
        <div
          className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 transition-colors ${
            locStatus === 'error'
              ? 'bg-[#DCE7DA]/40 border-[#174B35]'
              : 'bg-[#F6F3E9] border-[#252C28]/12'
          }`}
        >
          <div className="space-y-2">
            <h3 className="font-editorial text-lg font-semibold text-[#103426]">
              {t.manualTitle}
            </h3>
            <p className="text-xs text-[#252C28]/75 leading-relaxed">{t.manualDesc}</p>
          </div>

          <form onSubmit={handleManualSubmit} className="space-y-3">
            <div className="relative">
              <Search className="h-4 w-4 text-[#252C28]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                ref={manualInputRef}
                type="text"
                value={manualInput}
                onChange={(e) => {
                  setManualInput(e.target.value);
                  if (manualError) setManualError(null);
                }}
                placeholder={t.manualPlaceholder}
                aria-label={t.manualTitle}
                className="w-full rounded-xl border border-[#252C28]/20 bg-white pl-10 pr-4 py-3 text-sm text-[#252C28] focus:outline-none focus:border-[#174B35]"
              />
            </div>

            {/* Quick Indian City Suggestions */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs">
              <span className="text-[#252C28]/65 mr-1">{t.quickExamplesLabel}</span>
              {t.quickExamples.map((city) => (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    setManualInput(city);
                    setSubmittedQuery(city);
                    setManualError(null);
                  }}
                  className="rounded-lg bg-white border border-[#252C28]/15 px-2.5 py-1 text-xs font-medium text-[#103426] hover:border-[#174B35] cursor-pointer"
                >
                  {city}
                </button>
              ))}
            </div>

            {manualError && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 border border-red-200 p-2.5 text-xs text-red-900"
              >
                {manualError}
              </div>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#103426] px-4 py-3 text-sm font-semibold text-white hover:bg-[#174B35] transition-colors cursor-pointer"
            >
              <Search className="h-4 w-4" />
              <span>{t.manualSearchBtn}</span>
            </button>

            {manualMapsUrl && activeManualText && (
              <div className="rounded-xl bg-white border border-[#174B35]/25 p-3 space-y-2">
                <p className="text-xs text-[#252C28]/75">
                  {t.manualReadyPrefix}{' '}
                  <strong className="text-[#103426]">{activeManualText}</strong>
                </p>
                <a
                  href={manualMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-red-800 transition-colors"
                >
                  <span>{t.openManualMapsBtn}</span>
                  <ExternalLink className="h-4 w-4 shrink-0" />
                </a>
              </div>
            )}
          </form>
        </div>
      </div>

      <p className="text-xs text-[#252C28]/65">{t.offlineNote}</p>
    </section>
  );
};
