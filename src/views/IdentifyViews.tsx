import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  HelpCircle,
  Info,
  LifeBuoy,
  RefreshCw,
  ShieldAlert,
  Upload,
  WifiOff,
} from 'lucide-react';
import { getLocalizedSpecies, localizeHabitat } from '../data/speciesTranslationsHi';
import type { TranslationDictionary } from '../i18n/translations';
import type {
  IdentificationResultData,
  LanguageCode,
  ScreenRoute,
  SpeciesProfile,
} from '../types/domain';
import {
  attachAndPlayVideoStream,
  classifyCameraError,
  requestCameraStreamWithFallback,
  stopMediaStream,
} from '../utils/cameraUtils';
import { captureVideoFrame, compressImageFile, type ProcessedImagePayload } from '../utils/imageUtils';

interface IdentifyFlowProps {
  mode: 'camera' | 'upload' | 'loading' | 'results' | 'alternatives';
  t: TranslationDictionary;
  language: LanguageCode;
  isOnline: boolean;
  isSignedIn: boolean;
  speciesCatalog: SpeciesProfile[];
  currentResult: IdentificationResultData | null;
  initialPreview?: ProcessedImagePayload | null;
  identifyError?: string | null;
  onPreviewChange?: (payload: ProcessedImagePayload | null) => void;
  onClearIdentifyError?: () => void;
  onBack: () => void;
  onNavigate: (route: ScreenRoute) => void;
  onOpenSpecies: (species: SpeciesProfile) => void;
  onSubmitImage: (payload: ProcessedImagePayload) => Promise<void>;
  onSubmitFeedback: (helpful: boolean, comment: string) => Promise<void>;
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const IdentifyViews: React.FC<IdentifyFlowProps> = ({
  mode,
  t,
  language,
  isOnline,
  isSignedIn,
  speciesCatalog,
  currentResult,
  initialPreview = null,
  identifyError = null,
  onPreviewChange,
  onClearIdentifyError,
  onBack,
  onNavigate,
  onOpenSpecies,
  onSubmitImage,
  onSubmitFeedback,
}) => {
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraReady, setCameraReady] = useState(false);
  const [cameraStarting, setCameraStarting] = useState(false);
  const [cameraNeedsManualPlay, setCameraNeedsManualPlay] = useState(false);
  const [cameraSessionId, setCameraSessionId] = useState(0);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [previewPayload, setPreviewPayload] = useState<ProcessedImagePayload | null>(initialPreview);
  const [isProcessingFile, setIsProcessingFile] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [feedbackSent, setFeedbackSent] = useState<boolean>(false);
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportComment, setReportComment] = useState('');
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const cameraRequestIdRef = useRef(0);
  const mountedRef = useRef(true);

  useEffect(() => {
    setPreviewPayload(initialPreview ?? null);
  }, [initialPreview]);

  const stopCamera = useCallback(() => {
    cameraRequestIdRef.current += 1;
    if (videoRef.current) {
      try {
        videoRef.current.pause();
      } catch {
        // Ignore pause errors during teardown
      }
      videoRef.current.srcObject = null;
    }
    if (streamRef.current) {
      stopMediaStream(streamRef.current);
      streamRef.current = null;
    }
    if (mountedRef.current) {
      setCameraActive(false);
      setCameraReady(false);
      setCameraStarting(false);
      setCameraNeedsManualPlay(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    const handlePageExit = () => {
      stopCamera();
    };
    window.addEventListener('pagehide', handlePageExit);
    window.addEventListener('beforeunload', handlePageExit);
    return () => {
      mountedRef.current = false;
      window.removeEventListener('pagehide', handlePageExit);
      window.removeEventListener('beforeunload', handlePageExit);
      stopCamera();
    };
  }, [stopCamera]);

  useEffect(() => {
    if (mode !== 'camera' && mode !== 'upload' && (cameraActive || streamRef.current)) {
      stopCamera();
    }
  }, [mode, cameraActive, stopCamera]);

  useEffect(() => {
    if (!cameraActive || (mode !== 'camera' && mode !== 'upload')) return;
    const video = videoRef.current;
    const stream = streamRef.current;
    if (!video || !stream) return;

    let cancelled = false;

    const videoTracks = typeof stream.getVideoTracks === 'function' ? stream.getVideoTracks() : [];
    const handleTrackEnded = () => {
      if (!cancelled && mountedRef.current) {
        stopCamera();
      }
    };
    videoTracks.forEach((track) => track.addEventListener('ended', handleTrackEnded));

    attachAndPlayVideoStream(video, stream, {
      isCancelled: () => cancelled || !mountedRef.current,
    })
      .then(() => {
        if (cancelled || !mountedRef.current) return;
        setCameraStarting(false);
        setCameraNeedsManualPlay(false);
        setCameraError(null);
        if (video.videoWidth > 0 && video.videoHeight > 0) {
          setCameraReady(true);
        }
      })
      .catch((err) => {
        if (cancelled || !mountedRef.current) return;
        const errName = err instanceof Error ? err.name : '';
        if (errName === 'NotAllowedError') {
          setCameraStarting(false);
          setCameraNeedsManualPlay(true);
          setCameraError(t.identify.cameraAutoplayBlocked);
        } else {
          stopCamera();
          setCameraError(t.identify.cameraHardwareError);
        }
      });

    return () => {
      cancelled = true;
      videoTracks.forEach((track) => track.removeEventListener('ended', handleTrackEnded));
    };
  }, [cameraActive, cameraSessionId, mode, stopCamera, t.identify.cameraAutoplayBlocked, t.identify.cameraHardwareError]);

  const handleRequestCamera = async () => {
    setCameraError(null);
    onClearIdentifyError?.();
    if (typeof window !== 'undefined' && window.isSecureContext === false) {
      setCameraError(t.identify.cameraHttpsRequired);
      return;
    }
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      setCameraError(t.identify.cameraNotSupported);
      return;
    }

    stopCamera();
    const requestId = ++cameraRequestIdRef.current;
    setCameraStarting(true);

    try {
      const stream = await requestCameraStreamWithFallback((constraints) =>
        navigator.mediaDevices.getUserMedia(constraints)
      );
      if (requestId !== cameraRequestIdRef.current || !mountedRef.current) {
        stopMediaStream(stream);
        return;
      }
      streamRef.current = stream;
      setCameraReady(false);
      setCameraNeedsManualPlay(false);
      setCameraSessionId((prev) => prev + 1);
      setCameraActive(true);
    } catch (err) {
      if (requestId !== cameraRequestIdRef.current || !mountedRef.current) return;
      setCameraStarting(false);
      setCameraActive(false);
      const kind = classifyCameraError(err);
      if (kind === 'permission_denied') {
        setCameraError(t.identify.cameraPermissionDenied);
      } else if (kind === 'not_found') {
        setCameraError(t.identify.cameraNotFound);
      } else {
        setCameraError(t.identify.cameraHardwareError);
      }
    }
  };

  const handleManualResumePlay = async () => {
    if (!videoRef.current) return;
    try {
      await videoRef.current.play();
      setCameraNeedsManualPlay(false);
      setCameraReady(true);
      setCameraError(null);
    } catch {
      setCameraError(t.identify.cameraHardwareError);
    }
  };

  const handleCapturePhoto = () => {
    if (!videoRef.current || !cameraReady) return;
    try {
      const captured = captureVideoFrame(videoRef.current, language);
      setPreviewPayload(captured);
      onPreviewChange?.(captured);
      stopCamera();
    } catch (err) {
      setCameraError(err instanceof Error ? err.message : t.identify.captureFrameFailed);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    onClearIdentifyError?.();
    const file = e.target.files?.[0];
    if (!file) return;
    setIsProcessingFile(true);
    try {
      const compressed = await compressImageFile(file, language);
      setPreviewPayload(compressed);
      onPreviewChange?.(compressed);
      stopCamera();
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : t.identify.unableProcessImage);
    } finally {
      setIsProcessingFile(false);
      // Reset input so users on iPhone/Android can re-select the same file or retry after an error
      e.target.value = '';
    }
  };

  if (mode === 'loading') {
    return (
      <div className="max-w-2xl mx-auto rounded-3xl bg-white p-8 border border-[#252C28]/10 text-center space-y-5">
        <div className="mx-auto h-14 w-14 rounded-2xl bg-[#DCE7DA] flex items-center justify-center">
          <RefreshCw className="h-7 w-7 text-[#174B35] animate-spin" />
        </div>
        <h2 className="font-editorial text-2xl font-semibold text-[#103426]">
          {t.identify.analyzingTitle}
        </h2>
        <p className="text-sm text-[#252C28]/75 max-w-md mx-auto leading-relaxed">
          {t.identify.analyzingDesc}
        </p>
        <div className="rounded-xl bg-[#F6F3E9] p-4 text-xs text-[#252C28]/80">
          {t.identify.safetyBanner}
        </div>
      </div>
    );
  }

  if (mode === 'alternatives' && currentResult) {
    const localizedConfidence =
      t.identify.confidenceLabels[currentResult.confidenceCategory] ??
      currentResult.confidenceCategory;
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('identify_results')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.identify.backToSummary}</span>
        </button>

        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
          <p className="text-xs font-medium text-[#B69A55]">{t.identify.preliminaryLabel}</p>
          <h2 className="font-editorial text-2xl font-semibold text-[#103426]">
            {t.identify.uncertaintyAlternativesTitle}
          </h2>
          <p className="text-sm text-[#252C28]/80 leading-relaxed">
            {t.identify.confidenceLevelPrefix} <strong>{localizedConfidence}</strong>.{' '}
            {currentResult.uncertaintyExplanation}
          </p>

          <div className="pt-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#103426]">{t.identify.possibleAlternativesTitle}</h3>
            {currentResult.alternatives.length === 0 ? (
              <p className="text-sm text-[#252C28]/70">{t.identify.noAlternativesNote}</p>
            ) : (
              <div className="space-y-3">
                {currentResult.alternatives.map((alt, idx) => {
                  const matched = speciesCatalog.find(
                    (s) => s.scientificName.toLowerCase() === alt.scientificName.toLowerCase()
                  );
                  return (
                    <div
                      key={`${alt.scientificName}-${idx}`}
                      className="rounded-xl bg-[#F6F3E9] p-4 border border-[#252C28]/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div>
                        <p className="font-semibold text-[#103426]">
                          {alt.commonName}{' '}
                          <span className="font-normal italic text-sm text-[#252C28]/75">
                            ({alt.scientificName})
                          </span>
                        </p>
                        <p className="mt-1 text-xs text-[#252C28]/80">{alt.reason}</p>
                      </div>
                      {matched && (
                        <button
                          type="button"
                          onClick={() => onOpenSpecies(matched)}
                          className="text-xs font-semibold text-[#174B35] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          {t.identify.viewVerifiedProfile}
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (mode === 'results' && currentResult) {
    const matchedSpeciesRaw = speciesCatalog.find(
      (s) =>
        s.id === currentResult.matchedSpeciesId ||
        s.scientificName.toLowerCase() === currentResult.scientificName.toLowerCase()
    );
    const matchedSpecies = matchedSpeciesRaw
      ? getLocalizedSpecies(matchedSpeciesRaw, language)
      : undefined;
    const isUncertain =
      !currentResult.containsSnake ||
      !currentResult.imageClear ||
      currentResult.confidenceCategory === 'Low confidence' ||
      currentResult.confidenceCategory === 'Unidentifiable';
    const localizedConfidence =
      t.identify.confidenceLabels[currentResult.confidenceCategory] ??
      currentResult.confidenceCategory;
    const localizedMedicalStatus =
      t.identify.medicalLabels[currentResult.medicalSignificanceCategory] ??
      currentResult.medicalSignificanceCategory;

    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setPreviewPayload(null);
              onPreviewChange?.(null);
              setFeedbackSent(false);
              setShowReportForm(false);
              onNavigate('identify_camera');
            }}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{t.identify.tryAnotherPhoto}</span>
          </button>
          <span className="text-xs font-medium text-[#252C28]/70">
            {t.identify.modelPrefix} {currentResult.modelProvider}
          </span>
        </div>

        {/* Mandatory Preliminary Label */}
        <div className="rounded-2xl bg-[#DCE7DA]/70 border border-[#174B35]/25 p-4 flex items-start gap-3">
          <Info className="h-5 w-5 text-[#174B35] shrink-0 mt-0.5" />
          <div className="text-sm text-[#103426]">
            <p className="font-semibold">{t.identify.preliminaryLabel}</p>
            <p className="mt-0.5 text-xs text-[#252C28]/80">{t.identify.aiVsVerifiedNote}</p>
          </div>
        </div>

        {/* Medically Significant / Caution Safety Alert */}
        {currentResult.isMedicallySignificantWarning && (
          <div className="rounded-2xl bg-red-800 text-white p-5 flex items-start gap-3">
            <ShieldAlert className="h-6 w-6 shrink-0 mt-0.5" />
            <div className="space-y-2">
              <p className="font-semibold text-base">{t.identify.dangerWarning}</p>
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('rescuer_search')}
                  className="rounded-xl bg-white px-4 py-2 text-xs font-semibold text-red-900 hover:bg-red-50 cursor-pointer"
                >
                  {t.identify.findNearestRescuer}
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('emergency')}
                  className="rounded-xl bg-red-950/60 px-4 py-2 text-xs font-semibold text-white hover:bg-red-950 cursor-pointer"
                >
                  {t.nav.emergency}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Uncertain or Failed Identification Card */}
        {isUncertain && (
          <div className="rounded-2xl bg-amber-50 border border-amber-300 p-5 space-y-3">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-amber-800 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-amber-950">{t.identify.uncertainTitle}</h3>
                <p className="mt-1 text-sm text-amber-900 leading-relaxed">
                  {currentResult.uncertaintyExplanation || t.identify.uncertainDesc}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setPreviewPayload(null);
                  onPreviewChange?.(null);
                  onNavigate('identify_camera');
                }}
                className="rounded-xl bg-[#174B35] px-4 py-2 text-xs font-medium text-white hover:bg-[#103426] cursor-pointer"
              >
                {t.identify.tryAnotherPhoto}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('rescuer_search')}
                className="rounded-xl bg-white border border-[#252C28]/15 px-4 py-2 text-xs font-medium text-[#103426] hover:bg-[#F6F3E9] cursor-pointer"
              >
                {t.identify.findNearestRescuer}
              </button>
            </div>
          </div>
        )}

        {/* Main Result Grid: Photo Preview + Core Identification */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          <div className="md:col-span-5 rounded-2xl bg-white border border-[#252C28]/10 overflow-hidden flex flex-col">
            {currentResult.submittedImageDataUrl ? (
              <img
                src={currentResult.submittedImageDataUrl}
                alt="Submitted photograph for preliminary snake identification"
                className="w-full h-64 md:h-full object-cover"
              />
            ) : (
              <div className="h-64 flex items-center justify-center bg-[#F6F3E9] text-sm text-[#252C28]/60">
                {t.identify.noImagePreview}
              </div>
            )}
          </div>

          <div className="md:col-span-7 rounded-2xl bg-white p-5 sm:p-6 border border-[#252C28]/10 space-y-4">
            {/* 1. Common Name & 2. Scientific Name */}
            <div>
              <p className="text-xs font-medium text-[#B69A55]">
                {t.identify.commonNameBadge}
              </p>
              <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#103426]">
                {currentResult.possibleCommonName}
              </h2>
              <p className="mt-1 text-sm text-[#252C28]/80">
                <span className="font-medium text-[#252C28]/65">{t.identify.scientificNameLabel} </span>
                <span className="italic font-semibold text-[#103426]">
                  {currentResult.scientificName === 'Not applicable' && language === 'hi'
                    ? 'लागू नहीं'
                    : currentResult.scientificName}
                </span>
                {currentResult.family && currentResult.family !== 'Not applicable'
                  ? ` · ${t.identify.familyLabel} ${currentResult.family}`
                  : ''}
                {currentResult.genus && currentResult.genus !== 'Not applicable'
                  ? ` · ${t.identify.genusLabel} ${currentResult.genus}`
                  : ''}
              </p>
            </div>

            {/* 3. Possible Identification & Uncertainty + 4. Venomous / Non-Venomous Status */}
            <div className="border-t border-[#252C28]/10 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-[#F6F3E9] p-3.5 border border-[#252C28]/10">
                <p className="text-xs font-medium text-[#252C28]/65">{t.identify.venomStatusLabel}</p>
                <p
                  className={`mt-1 font-semibold ${
                    currentResult.medicalSignificanceCategory === 'Medically significant' ||
                    currentResult.medicalSignificanceCategory === 'Venomous (non-Big-Four)'
                      ? 'text-red-800'
                      : currentResult.medicalSignificanceCategory === 'Non-venomous'
                      ? 'text-[#174B35]'
                      : 'text-amber-900'
                  }`}
                >
                  {localizedMedicalStatus}
                </p>
              </div>
              <div className="rounded-xl bg-[#F6F3E9] p-3.5 border border-[#252C28]/10">
                <p className="text-xs font-medium text-[#252C28]/65">{t.identify.possibleIdUncertaintyLabel}</p>
                <p className="mt-1 font-semibold text-[#103426]">{localizedConfidence}</p>
              </div>
            </div>

            <div className="text-sm text-[#252C28]/85 leading-relaxed">
              <p className="text-xs font-semibold text-[#103426]">{t.identify.uncertaintyAssessmentLabel}</p>
              <p className="mt-1">{currentResult.uncertaintyExplanation}</p>
            </div>

            {/* 8. Safety Precautions */}
            <div className="rounded-xl bg-[#F6F3E9] p-4 border border-[#252C28]/10 text-sm text-[#252C28]">
              <p className="font-semibold text-[#103426]">{t.identify.safetyPrecautionsLabel}</p>
              <p className="mt-1 text-[#252C28]/85 leading-relaxed">{currentResult.safetyGuidance}</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('identify_alternatives')}
                className="w-full sm:w-auto rounded-xl border border-[#174B35]/30 px-4 py-2.5 text-xs font-medium text-[#174B35] hover:bg-[#DCE7DA]/40 cursor-pointer text-center"
              >
                {t.identify.viewAlternativesBtn} ({currentResult.alternatives.length})
              </button>
              <button
                type="button"
                onClick={() => onNavigate('rescuer_search')}
                className="w-full sm:w-auto rounded-xl bg-[#174B35] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#103426] cursor-pointer text-center"
              >
                {t.identify.findNearestRescuer}
              </button>
            </div>
          </div>
        </div>

        {/* 5. Physical Characteristics, 6. Habitat & Distribution, 7. Diet & Behaviour */}
        <div className="rounded-2xl bg-white p-5 sm:p-6 border border-[#252C28]/10 space-y-5">
          <div className="border-b border-[#252C28]/10 pb-3">
            <p className="text-xs font-medium text-[#B69A55]">{t.identify.detailedNotesBadge}</p>
            <h3 className="font-editorial text-xl font-semibold text-[#103426]">
              {t.identify.morphologyHeading}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="rounded-xl bg-[#F6F3E9]/70 p-4 border border-[#252C28]/10 space-y-2">
              <p className="text-xs font-semibold text-[#103426]">{t.identify.physicalCharacteristicsLabel}</p>
              <p className="text-[#252C28]/85 leading-relaxed">
                {currentResult.physicalCharacteristics ||
                  matchedSpecies?.identificationCharacteristics ||
                  t.identify.inconclusivePhysical}
              </p>
              {currentResult.visualFeatures.length > 0 && (
                <ul className="pt-1 list-disc list-inside text-xs text-[#252C28]/80 space-y-1">
                  {currentResult.visualFeatures.map((feat, i) => (
                    <li key={i}>{feat}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="rounded-xl bg-[#F6F3E9]/70 p-4 border border-[#252C28]/10 space-y-2">
              <p className="text-xs font-semibold text-[#103426]">{t.identify.habitatDistributionLabel}</p>
              <p className="text-[#252C28]/85 leading-relaxed">
                {currentResult.habitatAndDistribution ||
                  (matchedSpecies
                    ? `${matchedSpecies.distribution} ${matchedSpecies.habitats.map((h) => localizeHabitat(h, language)).join(', ')}.`
                    : t.identify.inconclusiveHabitat)}
              </p>
            </div>

            <div className="rounded-xl bg-[#F6F3E9]/70 p-4 border border-[#252C28]/10 space-y-2">
              <p className="text-xs font-semibold text-[#103426]">{t.identify.dietBehaviourLabel}</p>
              <p className="text-[#252C28]/85 leading-relaxed">
                {currentResult.dietAndBehaviour ||
                  (matchedSpecies
                    ? `${matchedSpecies.diet} ${matchedSpecies.behaviour}`
                    : t.identify.inconclusiveDiet)}
              </p>
            </div>
          </div>
        </div>

        {/* Matched Verified Database Reference */}
        {matchedSpecies && matchedSpeciesRaw && (
          <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252C28]/10 pb-3">
              <div>
                <p className="text-xs font-medium text-[#174B35]">
                  {t.identify.verifiedDbMatchBadge}
                </p>
                <h3 className="font-editorial text-xl font-semibold text-[#103426]">
                  {matchedSpecies.commonName} ({matchedSpecies.hindiName})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenSpecies(matchedSpeciesRaw)}
                className="rounded-xl bg-[#DCE7DA] px-4 py-2 text-xs font-semibold text-[#103426] hover:bg-[#DCE7DA]/80 cursor-pointer"
              >
                {t.identify.openFullProfile}
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-xs font-semibold text-[#103426]">{t.identify.distributionInIndiaLabel}</p>
                <p className="mt-1 text-[#252C28]/80">{matchedSpecies.distribution}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#103426]">{t.identify.habitatBehaviourLabel}</p>
                <p className="mt-1 text-[#252C28]/80">
                  {matchedSpecies.habitats.join(', ')}. {matchedSpecies.behaviour}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#103426]">{t.identify.similarSpeciesLabel}</p>
                <p className="mt-1 text-[#252C28]/80">
                  {matchedSpecies.similarLookingSpecies.join(', ')}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Feedback Widget */}
        <div className="rounded-2xl bg-white p-5 border border-[#252C28]/10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm font-medium text-[#103426]">{t.identify.wasHelpful}</p>
            {feedbackSent ? (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#174B35]">
                <CheckCircle2 className="h-4 w-4" />
                {t.identify.feedbackLogged}
              </span>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={async () => {
                    setFeedbackError(null);
                    try {
                      await onSubmitFeedback(true, 'Marked preliminary identification helpful.');
                      setFeedbackSent(true);
                    } catch (err) {
                      setFeedbackError(err instanceof Error ? err.message : t.identify.signInToFeedback);
                    }
                  }}
                  className="rounded-lg border border-[#174B35]/30 px-3 py-1.5 text-xs font-medium text-[#174B35] hover:bg-[#DCE7DA]/50 cursor-pointer"
                >
                  {t.identify.yesHelpful}
                </button>
                <button
                  type="button"
                  onClick={() => setShowReportForm((v) => !v)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#252C28]/20 px-3 py-1.5 text-xs font-medium text-[#252C28] hover:bg-[#F6F3E9] cursor-pointer"
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>{t.identify.reportIncorrect}</span>
                </button>
              </div>
            )}
          </div>

          {!isSignedIn && (
            <p className="text-xs text-[#252C28]/65">{t.identify.signInPrompt}</p>
          )}
          {feedbackError && <p className="text-xs text-red-700">{feedbackError}</p>}

          {showReportForm && !feedbackSent && (
            <div className="pt-2 space-y-2">
              <textarea
                value={reportComment}
                onChange={(e) => setReportComment(e.target.value)}
                rows={2}
                placeholder={t.identify.reportPlaceholder}
                className="w-full rounded-xl border border-[#252C28]/20 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#174B35]"
              />
              <button
                type="button"
                onClick={async () => {
                  setFeedbackError(null);
                  try {
                    await onSubmitFeedback(false, reportComment || 'Reported potentially incorrect identification.');
                    setFeedbackSent(true);
                    setShowReportForm(false);
                  } catch (err) {
                    setFeedbackError(err instanceof Error ? err.message : t.identify.unableSendReport);
                  }
                }}
                className="rounded-xl bg-[#174B35] px-4 py-2 text-xs font-medium text-white hover:bg-[#103426] cursor-pointer"
              >
                {t.identify.submitReportBtn}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Camera Scanner & Image Upload Screen (Screens 3 & 4)
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.common.back}</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigate('rescuer_search')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#174B35] hover:underline cursor-pointer"
        >
          <LifeBuoy className="h-4 w-4" />
          <span>{t.home.rescuerTitle}</span>
        </button>
      </div>

      {/* Mandatory Pre-Scan Safety Warning */}
      <div className="rounded-2xl bg-[#103426] text-[#F6F3E9] p-5 sm:p-6 space-y-2">
        <div className="flex items-center gap-2 text-[#B69A55] text-xs font-semibold">
          <ShieldAlert className="h-4 w-4" />
          <span>{t.identify.safetyTitle}</span>
        </div>
        <p className="text-sm sm:text-base font-medium leading-relaxed">{t.identify.safetyBanner}</p>
        <p className="text-xs text-[#DCE7DA]">{t.identify.noApproachWarning}</p>
      </div>

      {!isOnline && (
        <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 flex items-start gap-3 text-sm text-amber-950">
          <WifiOff className="h-5 w-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold">{t.identify.offlineTitle}</p>
            <p className="mt-1 text-xs">{t.common.onlineRequired}</p>
          </div>
        </div>
      )}

      {/* Camera / Upload Controls */}
      <div className="rounded-2xl bg-white p-5 sm:p-6 border border-[#252C28]/10 space-y-5">
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <button
            type="button"
            disabled={cameraStarting && !cameraActive}
            onClick={cameraActive ? stopCamera : handleRequestCamera}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#174B35] px-5 py-3 text-sm font-medium text-white hover:bg-[#103426] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Camera className="h-4 w-4" />
            <span>
              {cameraActive
                ? t.identify.closeCamera
                : cameraStarting
                ? t.identify.cameraStarting
                : t.identify.openCamera}
            </span>
          </button>

          <button
            type="button"
            disabled={isProcessingFile}
            onClick={() => fileInputRef.current?.click()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#DCE7DA] px-5 py-3 text-sm font-medium text-[#103426] hover:bg-[#DCE7DA]/80 disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            <span>{isProcessingFile ? t.identify.preparingImage : t.identify.uploadGallery}</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <p className="text-xs text-[#252C28]/65">{t.identify.acceptedFormatsNote}</p>

        {cameraError && (
          <div role="alert" className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
            {cameraError}
          </div>
        )}

        {(uploadError || identifyError) && (
          <div role="alert" className="rounded-xl bg-red-50 border border-red-200 p-3.5 text-xs sm:text-sm text-red-900 flex items-start gap-2.5">
            <AlertTriangle className="h-4 w-4 text-red-700 shrink-0 mt-0.5" />
            <span>{uploadError || identifyError}</span>
          </div>
        )}

        {/* Active Camera Preview */}
        {cameraActive && (
          <div className="space-y-3">
            <div className="relative rounded-2xl overflow-hidden bg-black border border-[#252C28]/15 aspect-[4/3] sm:aspect-video max-h-[26rem] flex items-center justify-center">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                onLoadedMetadata={() => {
                  if (videoRef.current && videoRef.current.videoWidth > 0) {
                    setCameraReady(true);
                    setCameraStarting(false);
                    setCameraNeedsManualPlay(false);
                  }
                }}
                onLoadedData={() => {
                  if (videoRef.current && videoRef.current.videoWidth > 0) {
                    setCameraReady(true);
                    setCameraStarting(false);
                    setCameraNeedsManualPlay(false);
                  }
                }}
                onPlaying={() => {
                  if (videoRef.current && videoRef.current.videoWidth > 0) {
                    setCameraReady(true);
                    setCameraStarting(false);
                    setCameraNeedsManualPlay(false);
                  }
                }}
                onResize={() => {
                  if (videoRef.current && videoRef.current.videoWidth > 0) {
                    setCameraReady(true);
                    setCameraStarting(false);
                    setCameraNeedsManualPlay(false);
                  }
                }}
                className="block w-full h-full object-contain bg-black"
              />
              {!cameraReady && !cameraNeedsManualPlay && (
                <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center gap-2 text-white text-xs sm:text-sm p-4 text-center">
                  <RefreshCw className="h-6 w-6 animate-spin text-[#B69A55]" />
                  <span>{t.identify.cameraStarting}</span>
                </div>
              )}
              {cameraNeedsManualPlay && (
                <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-3 p-4 text-center">
                  <button
                    type="button"
                    onClick={handleManualResumePlay}
                    className="rounded-xl bg-[#B69A55] px-5 py-2.5 text-sm font-semibold text-[#103426] hover:bg-[#c9ad68] cursor-pointer"
                  >
                    {t.identify.cameraTapToPlay}
                  </button>
                </div>
              )}
            </div>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={stopCamera}
                className="rounded-xl border border-[#252C28]/20 px-4 py-2.5 text-sm font-medium text-[#252C28] cursor-pointer"
              >
                {t.common.cancel}
              </button>
              <button
                type="button"
                disabled={!cameraReady}
                onClick={handleCapturePhoto}
                className="inline-flex items-center gap-2 rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103426] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <Camera className="h-4 w-4" />
                <span>{t.identify.capturePhoto}</span>
              </button>
            </div>
          </div>
        )}

        {/* Image Preview & Submit */}
        {previewPayload && !cameraActive && (
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden border border-[#252C28]/15 bg-[#F6F3E9]">
              <img
                src={previewPayload.dataUrl}
                alt={t.identify.capturedPhotoLabel}
                className="w-full max-h-96 object-contain mx-auto"
              />
              <div className="px-4 py-2.5 border-t border-[#252C28]/10 bg-white/80 flex flex-wrap items-center justify-between gap-2 text-xs text-[#252C28]/70">
                <span className="truncate max-w-xs">
                  {previewPayload.fileName ? previewPayload.fileName : t.identify.capturedPhotoLabel}
                </span>
                <span>
                  JPEG · {formatFileSize(previewPayload.sizeBytes)}
                </span>
              </div>
            </div>
            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setPreviewPayload(null);
                  onPreviewChange?.(null);
                  setUploadError(null);
                  onClearIdentifyError?.();
                }}
                className="w-full sm:w-auto rounded-xl border border-[#252C28]/20 px-4 py-2.5 text-sm font-medium text-[#252C28] hover:bg-[#F6F3E9] cursor-pointer text-center"
              >
                {t.identify.retake}
              </button>
              <button
                type="button"
                disabled={!isOnline || isProcessingFile}
                onClick={() => onSubmitImage(previewPayload)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#174B35] px-6 py-3 text-sm font-semibold text-white hover:bg-[#103426] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                <span>{t.identify.submitIdentify}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
