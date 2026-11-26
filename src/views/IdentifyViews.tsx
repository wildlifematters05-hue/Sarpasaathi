import React, { useEffect, useRef, useState } from 'react';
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
import type { TranslationDictionary } from '../i18n/translations';
import type {
  IdentificationResultData,
  LanguageCode,
  ScreenRoute,
  SpeciesProfile,
} from '../types/domain';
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

  useEffect(() => {
    setPreviewPayload(initialPreview ?? null);
  }, [initialPreview]);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  };

  useEffect(() => {
    return () => stopCamera();
  }, []);

  const handleRequestCamera = async () => {
    setCameraError(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setCameraError('Camera API is not supported in this browser. Please use gallery upload below.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: { ideal: 'environment' } },
        audio: false,
      });
      streamRef.current = stream;
      setCameraActive(true);
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      });
    } catch {
      setCameraError(
        'Camera permission was denied or unavailable. You can still upload an existing photograph from your device.'
      );
    }
  };

  const handleCapturePhoto = () => {
    if (!videoRef.current) return;
    try {
      const captured = captureVideoFrame(videoRef.current);
      setPreviewPayload(captured);
      stopCamera();
    } catch (err) {
      setCameraError(err instanceof Error ? err.message : 'Failed to capture frame.');
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    onClearIdentifyError?.();
    const file = e.target.files?.[0];
    if (!file) return;
    setIsProcessingFile(true);
    try {
      const compressed = await compressImageFile(file);
      setPreviewPayload(compressed);
      onPreviewChange?.(compressed);
      stopCamera();
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to process selected image.');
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
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('identify_results')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Identification Summary</span>
        </button>

        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
          <p className="text-xs font-medium text-[#B69A55]">{t.identify.preliminaryLabel}</p>
          <h2 className="font-editorial text-2xl font-semibold text-[#103426]">
            Identification Uncertainty &amp; Look-Alike Alternatives
          </h2>
          <p className="text-sm text-[#252C28]/80 leading-relaxed">
            Confidence level: <strong>{currentResult.confidenceCategory}</strong>.{' '}
            {currentResult.uncertaintyExplanation}
          </p>

          <div className="pt-2 space-y-3">
            <h3 className="text-sm font-semibold text-[#103426]">Possible Alternative Species</h3>
            {currentResult.alternatives.length === 0 ? (
              <p className="text-sm text-[#252C28]/70">
                No specific alternative candidates were listed. Treat the animal cautiously from a distance.
              </p>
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
                          View Verified Profile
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
    const matchedSpecies = speciesCatalog.find(
      (s) =>
        s.id === currentResult.matchedSpeciesId ||
        s.scientificName.toLowerCase() === currentResult.scientificName.toLowerCase()
    );
    const isUncertain =
      !currentResult.containsSnake ||
      !currentResult.imageClear ||
      currentResult.confidenceCategory === 'Low confidence' ||
      currentResult.confidenceCategory === 'Unidentifiable';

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
            Model: {currentResult.modelProvider}
          </span>
        </div>

        {/* Mandatory Preliminary Label */}
        <div className="rounded-2xl bg-[#DCE7DA]/70 border border-[#174B35]/25 p-4 flex items-start gap-3">
          <Info className="h-5 w-5 text-[#174B35] shrink-0 mt-0.5" />
          <div className="text-sm text-[#103426]">
            <p className="font-semibold">{t.identify.preliminaryLabel}</p>
            <p className="mt-0.5 text-xs text-[#252C28]/80">
              AI preliminary suggestions are clearly separated from verified scientific database records below.
            </p>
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
                No image preview
              </div>
            )}
          </div>

          <div className="md:col-span-7 rounded-2xl bg-white p-5 sm:p-6 border border-[#252C28]/10 space-y-4">
            {/* 1. Common Name & 2. Scientific Name */}
            <div>
              <p className="text-xs font-medium text-[#B69A55]">
                Common Name · Preliminary Suggestion
              </p>
              <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-semibold text-[#103426]">
                {currentResult.possibleCommonName}
              </h2>
              <p className="mt-1 text-sm text-[#252C28]/80">
                <span className="font-medium text-[#252C28]/65">Scientific name: </span>
                <span className="italic font-semibold text-[#103426]">{currentResult.scientificName}</span>
                {currentResult.family && currentResult.family !== 'Not applicable'
                  ? ` · Family: ${currentResult.family}`
                  : ''}
                {currentResult.genus && currentResult.genus !== 'Not applicable'
                  ? ` · Genus: ${currentResult.genus}`
                  : ''}
              </p>
            </div>

            {/* 3. Possible Identification & Uncertainty + 4. Venomous / Non-Venomous Status */}
            <div className="border-t border-[#252C28]/10 pt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-[#F6F3E9] p-3.5 border border-[#252C28]/10">
                <p className="text-xs font-medium text-[#252C28]/65">Venomous / Non-Venomous Status</p>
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
                  {currentResult.medicalSignificanceCategory}
                </p>
              </div>
              <div className="rounded-xl bg-[#F6F3E9] p-3.5 border border-[#252C28]/10">
                <p className="text-xs font-medium text-[#252C28]/65">Possible Identification &amp; Uncertainty</p>
                <p className="mt-1 font-semibold text-[#103426]">{currentResult.confidenceCategory}</p>
              </div>
            </div>

            <div className="text-sm text-[#252C28]/85 leading-relaxed">
              <p className="text-xs font-semibold text-[#103426]">Uncertainty Assessment</p>
              <p className="mt-1">{currentResult.uncertaintyExplanation}</p>
            </div>

            {/* 8. Safety Precautions */}
            <div className="rounded-xl bg-[#F6F3E9] p-4 border border-[#252C28]/10 text-sm text-[#252C28]">
              <p className="font-semibold text-[#103426]">Safety Precautions</p>
              <p className="mt-1 text-[#252C28]/85 leading-relaxed">{currentResult.safetyGuidance}</p>
            </div>

            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('identify_alternatives')}
                className="w-full sm:w-auto rounded-xl border border-[#174B35]/30 px-4 py-2.5 text-xs font-medium text-[#174B35] hover:bg-[#DCE7DA]/40 cursor-pointer text-center"
              >
                View Alternatives &amp; Uncertainty ({currentResult.alternatives.length})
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
            <p className="text-xs font-medium text-[#B69A55]">Detailed Species Profile Notes (AI Preliminary)</p>
            <h3 className="font-editorial text-xl font-semibold text-[#103426]">
              Morphology, Distribution &amp; Ecology
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="rounded-xl bg-[#F6F3E9]/70 p-4 border border-[#252C28]/10 space-y-2">
              <p className="text-xs font-semibold text-[#103426]">Physical Characteristics</p>
              <p className="text-[#252C28]/85 leading-relaxed">
                {currentResult.physicalCharacteristics ||
                  matchedSpecies?.identificationCharacteristics ||
                  'Inconclusive from this photograph — clear species-level traits could not be confirmed.'}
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
              <p className="text-xs font-semibold text-[#103426]">Habitat &amp; Geographical Distribution</p>
              <p className="text-[#252C28]/85 leading-relaxed">
                {currentResult.habitatAndDistribution ||
                  (matchedSpecies
                    ? `${matchedSpecies.distribution} Habitats: ${matchedSpecies.habitats.join(', ')}.`
                    : 'Inconclusive from this photograph — distribution could not be confirmed.')}
              </p>
            </div>

            <div className="rounded-xl bg-[#F6F3E9]/70 p-4 border border-[#252C28]/10 space-y-2">
              <p className="text-xs font-semibold text-[#103426]">Diet &amp; Behaviour</p>
              <p className="text-[#252C28]/85 leading-relaxed">
                {currentResult.dietAndBehaviour ||
                  (matchedSpecies
                    ? `Diet: ${matchedSpecies.diet} Behaviour: ${matchedSpecies.behaviour}`
                    : 'Inconclusive from this photograph — diet and behaviour could not be confirmed.')}
              </p>
            </div>
          </div>
        </div>

        {/* Matched Verified Database Reference */}
        {matchedSpecies && (
          <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#252C28]/10 pb-3">
              <div>
                <p className="text-xs font-medium text-[#174B35]">
                  Verified Scientific Database Reference (Matched by Binomial Name)
                </p>
                <h3 className="font-editorial text-xl font-semibold text-[#103426]">
                  {matchedSpecies.commonName} ({matchedSpecies.hindiName})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => onOpenSpecies(matchedSpecies)}
                className="rounded-xl bg-[#DCE7DA] px-4 py-2 text-xs font-semibold text-[#103426] hover:bg-[#DCE7DA]/80 cursor-pointer"
              >
                Open Full 20-Point Species Profile
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-xs font-semibold text-[#103426]">Distribution in India</p>
                <p className="mt-1 text-[#252C28]/80">{matchedSpecies.distribution}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#103426]">Habitat &amp; Behaviour</p>
                <p className="mt-1 text-[#252C28]/80">
                  {matchedSpecies.habitats.join(', ')}. {matchedSpecies.behaviour}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#103426]">Similar-Looking Species</p>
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
                Thank you. Feedback logged for review (not treated as species confirmation).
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
                      setFeedbackError(err instanceof Error ? err.message : 'Sign in to submit feedback.');
                    }
                  }}
                  className="rounded-lg border border-[#174B35]/30 px-3 py-1.5 text-xs font-medium text-[#174B35] hover:bg-[#DCE7DA]/50 cursor-pointer"
                >
                  Yes, Helpful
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
            <p className="text-xs text-[#252C28]/65">
              Sign in with Google from your Profile to save identification history and submit feedback.
            </p>
          )}
          {feedbackError && <p className="text-xs text-red-700">{feedbackError}</p>}

          {showReportForm && !feedbackSent && (
            <div className="pt-2 space-y-2">
              <textarea
                value={reportComment}
                onChange={(e) => setReportComment(e.target.value)}
                rows={2}
                placeholder="Describe why this preliminary match looked inaccurate (location, markings, etc.)"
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
                    setFeedbackError(err instanceof Error ? err.message : 'Unable to send report.');
                  }
                }}
                className="rounded-xl bg-[#174B35] px-4 py-2 text-xs font-medium text-white hover:bg-[#103426] cursor-pointer"
              >
                Submit Feedback for Admin Review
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
            <p className="font-semibold">Offline — AI Identification Unavailable</p>
            <p className="mt-1 text-xs">{t.common.onlineRequired}</p>
          </div>
        </div>
      )}

      {/* Camera / Upload Controls */}
      <div className="rounded-2xl bg-white p-5 sm:p-6 border border-[#252C28]/10 space-y-5">
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
          <button
            type="button"
            onClick={cameraActive ? stopCamera : handleRequestCamera}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#174B35] px-5 py-3 text-sm font-medium text-white hover:bg-[#103426] transition-colors cursor-pointer"
          >
            <Camera className="h-4 w-4" />
            <span>{cameraActive ? 'Close Camera' : t.identify.openCamera}</span>
          </button>

          <button
            type="button"
            disabled={isProcessingFile}
            onClick={() => fileInputRef.current?.click()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#DCE7DA] px-5 py-3 text-sm font-medium text-[#103426] hover:bg-[#DCE7DA]/80 disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            <span>{isProcessingFile ? 'Preparing image...' : t.identify.uploadGallery}</span>
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/heic,image/heif"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>

        <p className="text-xs text-[#252C28]/65">
          Accepted formats: JPEG, PNG, WebP (and HEIC/HEIF where supported by your browser; automatically resized up to 5 MB). Photographs are analyzed via our secure server endpoint and are not retained permanently unless you choose to save a sighting.
        </p>

        {cameraError && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs text-amber-900">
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
            <div className="rounded-2xl overflow-hidden bg-black border border-[#252C28]/15">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full max-h-96 object-contain mx-auto"
              />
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
                onClick={handleCapturePhoto}
                className="inline-flex items-center gap-2 rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103426] cursor-pointer"
              >
                <Camera className="h-4 w-4" />
                <span>Capture Photograph</span>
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
                alt="Selected snake photograph preview"
                className="w-full max-h-96 object-contain mx-auto"
              />
              <div className="px-4 py-2.5 border-t border-[#252C28]/10 bg-white/80 flex flex-wrap items-center justify-between gap-2 text-xs text-[#252C28]/70">
                <span className="truncate max-w-xs">
                  {previewPayload.fileName ? previewPayload.fileName : 'Captured photograph'}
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
