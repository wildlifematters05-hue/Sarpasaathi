import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  Award,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Hospital,
  Maximize2,
  PhoneCall,
  Search,
  ShieldAlert,
  ShieldCheck,
  X,
  XCircle,
} from 'lucide-react';
import { EmergencyAnimatedGuide } from '../components/EmergencyAnimatedGuide';
import { NearbyHospitalSearch } from '../components/NearbyHospitalSearch';
import {
  LEARNING_LESSONS,
  MYTH_BUSTERS,
  QUIZ_QUESTIONS,
  SAFETY_TOPICS,
} from '../data/educationSeed';
import {
  getLocalizedSpecies,
  localizeHabitat,
  localizeRegion,
} from '../data/speciesTranslationsHi';
import type { TranslationDictionary } from '../i18n/translations';
import type {
  LanguageCode,
  LearningLesson,
  ScreenRoute,
  SpeciesCategory,
  SpeciesProfile,
} from '../types/domain';

type IdentificationPartKey = 'wholeBody' | 'scales' | 'eyes' | 'tail';

const IDENTIFICATION_PART_KEYS: IdentificationPartKey[] = [
  'wholeBody',
  'scales',
  'eyes',
  'tail',
];

function getSpeciesIdentificationPlates(
  species: SpeciesProfile,
  language: LanguageCode
): {
  images: Record<IdentificationPartKey, string>;
  captions: Record<IdentificationPartKey, string>;
} {
  const wholeBody =
    species.identificationImages?.wholeBody ||
    species.imageUrl ||
    '/src/assets/images/species_spectacled_cobra_1795691048298.jpg';
  const scales =
    species.identificationImages?.scales ||
    '/src/assets/images/naja_naja_scales_1795694526757.jpg';
  const eyes =
    species.identificationImages?.eyes ||
    '/src/assets/images/naja_naja_eyes_1795694528510.jpg';
  const tail =
    species.identificationImages?.tail ||
    '/src/assets/images/naja_naja_tail_1795694530551.jpg';

  const fallbackEyeCaption =
    language === 'hi'
      ? `${species.commonName} (${species.scientificName}) के सिर के शल्क और आँखों की पुतली का विवरण।`
      : `Head shield and pupil profile for ${species.commonName} (${species.scientificName}).`;

  return {
    images: { wholeBody, scales, eyes, tail },
    captions: {
      wholeBody:
        species.identificationImages?.captions?.wholeBody ||
        species.identificationCharacteristics,
      scales:
        species.identificationImages?.captions?.scales ||
        species.scaleCharacteristics,
      eyes:
        species.identificationImages?.captions?.eyes ||
        fallbackEyeCaption,
      tail:
        species.identificationImages?.captions?.tail ||
        species.bodyShapeAndSize,
    },
  };
}

interface LightboxState {
  species: SpeciesProfile;
  part: IdentificationPartKey;
}

const IdentificationLightbox: React.FC<{
  state: LightboxState | null;
  t: TranslationDictionary;
  language: LanguageCode;
  onClose: () => void;
  onChangePart: (part: IdentificationPartKey) => void;
}> = ({ state, t, language, onClose, onChangePart }) => {
  useEffect(() => {
    if (!state) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const idx = IDENTIFICATION_PART_KEYS.indexOf(state.part);
        onChangePart(IDENTIFICATION_PART_KEYS[(idx + 1) % IDENTIFICATION_PART_KEYS.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = IDENTIFICATION_PART_KEYS.indexOf(state.part);
        onChangePart(
          IDENTIFICATION_PART_KEYS[
            (idx - 1 + IDENTIFICATION_PART_KEYS.length) % IDENTIFICATION_PART_KEYS.length
          ]
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [state, onClose, onChangePart]);

  if (!state) return null;
  const localizedSpecies = getLocalizedSpecies(state.species, language);
  const plates = getSpeciesIdentificationPlates(localizedSpecies, language);
  const currentIdx = IDENTIFICATION_PART_KEYS.indexOf(state.part);
  const partLabel = t.explore.parts[state.part].label;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#103426]/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${localizedSpecies.commonName} — ${partLabel}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl rounded-3xl bg-white border border-[#252C28]/15 overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 px-5 py-4 border-b border-[#252C28]/10 bg-[#F6F3E9]/70">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#B69A55] truncate">
              {partLabel} · {localizedSpecies.family}
            </p>
            <h2 className="font-editorial text-xl font-semibold text-[#103426] truncate">
              {localizedSpecies.commonName}{' '}
              <span className="font-normal italic text-sm text-[#252C28]/70">
                ({localizedSpecies.scientificName})
              </span>
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.common.cancel}
            className="p-2 rounded-xl border border-[#252C28]/15 bg-white text-[#103426] hover:bg-[#F6F3E9] cursor-pointer shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="relative bg-[#18221D] aspect-[16/10] w-full flex items-center justify-center overflow-hidden">
          <img
            src={plates.images[state.part]}
            alt={`${localizedSpecies.commonName} — ${partLabel}`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
          <button
            type="button"
            onClick={() =>
              onChangePart(
                IDENTIFICATION_PART_KEYS[
                  (currentIdx - 1 + IDENTIFICATION_PART_KEYS.length) % IDENTIFICATION_PART_KEYS.length
                ]
              )
            }
            aria-label={t.common.back}
            className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-[#103426] border border-[#252C28]/15 hover:bg-white shadow-sm cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              onChangePart(IDENTIFICATION_PART_KEYS[(currentIdx + 1) % IDENTIFICATION_PART_KEYS.length])
            }
            aria-label="Next"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 text-[#103426] border border-[#252C28]/15 hover:bg-white shadow-sm cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-sm text-[#252C28]/85 leading-relaxed">
            <strong className="text-[#103426]">{partLabel}: </strong>
            {plates.captions[state.part]}
          </p>

          <div className="grid grid-cols-4 gap-2">
            {IDENTIFICATION_PART_KEYS.map((partKey) => {
              const active = state.part === partKey;
              const pLabel = t.explore.parts[partKey].label;
              return (
                <button
                  key={partKey}
                  type="button"
                  onClick={() => onChangePart(partKey)}
                  className={`rounded-xl border p-1.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#174B35] bg-[#DCE7DA]/50 ring-1 ring-[#174B35]'
                      : 'border-[#252C28]/15 bg-white hover:bg-[#F6F3E9]'
                  }`}
                >
                  <div className="aspect-[3/2] w-full rounded-lg overflow-hidden bg-[#18221D]">
                    <img
                      src={plates.images[partKey]}
                      alt={`${localizedSpecies.commonName} ${pLabel}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="mt-1 text-[11px] font-semibold text-center text-[#103426] whitespace-nowrap truncate">
                    {pLabel}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

interface EncyclopediaProps {
  t: TranslationDictionary;
  language: LanguageCode;
  speciesCatalog: SpeciesProfile[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectSpecies: (species: SpeciesProfile) => void;
}

export const EncyclopediaScreen: React.FC<EncyclopediaProps> = ({
  t,
  language,
  speciesCatalog,
  savedIds,
  onToggleSave,
  onSelectSpecies,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | SpeciesCategory>('all');
  const [regionFilter, setRegionFilter] = useState('all');
  const [habitatFilter, setHabitatFilter] = useState('all');
  const [alphaSort, setAlphaSort] = useState(true);
  const [globalPartView, setGlobalPartView] = useState<IdentificationPartKey>('wholeBody');
  const [activePlateBySpecies, setActivePlateBySpecies] = useState<
    Record<string, IdentificationPartKey>
  >({});
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleGlobalPartChange = (part: IdentificationPartKey) => {
    setGlobalPartView(part);
    setActivePlateBySpecies({});
  };

  const regions = useMemo(() => {
    const set = new Set<string>();
    speciesCatalog.forEach((s) => s.regions.forEach((r) => set.add(r)));
    return Array.from(set).sort();
  }, [speciesCatalog]);

  const habitats = useMemo(() => {
    const set = new Set<string>();
    speciesCatalog.forEach((s) => s.habitats.forEach((h) => set.add(h)));
    return Array.from(set).sort();
  }, [speciesCatalog]);

  const filtered = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    const list = speciesCatalog.filter((s) => {
      if (categoryFilter !== 'all' && s.category !== categoryFilter) return false;
      if (regionFilter !== 'all' && !s.regions.includes(regionFilter)) return false;
      if (habitatFilter !== 'all' && !s.habitats.includes(habitatFilter)) return false;
      if (!q) return true;
      const localized = getLocalizedSpecies(s, language);
      return (
        s.commonName.toLowerCase().includes(q) ||
        localized.commonName.toLowerCase().includes(q) ||
        s.scientificName.toLowerCase().includes(q) ||
        s.hindiName.toLowerCase().includes(q) ||
        s.alternativeRegionalNames.toLowerCase().includes(q) ||
        localized.alternativeRegionalNames.toLowerCase().includes(q)
      );
    });
    if (alphaSort) {
      return [...list].sort((a, b) =>
        getLocalizedSpecies(a, language).commonName.localeCompare(
          getLocalizedSpecies(b, language).commonName
        )
      );
    }
    return list;
  }, [speciesCatalog, searchTerm, categoryFilter, regionFilter, habitatFilter, alphaSort, language]);

  const categoryLabels = t.explore.categoryLabels;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#B69A55]">{t.explore.badge}</p>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">{t.home.exploreTitle}</h1>
        <p className="text-sm text-[#252C28]/75 max-w-2xl">{t.explore.description}</p>
      </div>

      {/* Search & Filter Toolbar */}
      <div className="rounded-2xl bg-white p-4 sm:p-5 border border-[#252C28]/10 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="h-4 w-4 text-[#252C28]/45 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={t.explore.searchPlaceholder}
              className="w-full rounded-xl border border-[#252C28]/15 bg-[#F6F3E9]/50 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#174B35]"
            />
          </div>

          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            aria-label={t.explore.allRegions}
            className="md:col-span-3 rounded-xl border border-[#252C28]/15 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#174B35]"
          >
            <option value="all">{t.explore.allRegions}</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {localizeRegion(r, language)}
              </option>
            ))}
          </select>

          <select
            value={habitatFilter}
            onChange={(e) => setHabitatFilter(e.target.value)}
            aria-label={t.explore.allHabitats}
            className="md:col-span-3 rounded-xl border border-[#252C28]/15 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#174B35]"
          >
            <option value="all">{t.explore.allHabitats}</option>
            {habitats.map((h) => (
              <option key={h} value={h}>
                {localizeHabitat(h, language)}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setAlphaSort((v) => !v)}
            className={`md:col-span-1 rounded-xl border px-3 py-2.5 text-xs font-semibold cursor-pointer whitespace-nowrap ${
              alphaSort
                ? 'bg-[#174B35] text-white border-[#174B35]'
                : 'bg-white text-[#252C28] border-[#252C28]/15'
            }`}
          >
            {language === 'hi' ? 'अ–ज्ञ' : 'A–Z'}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(categoryLabels) as Array<'all' | SpeciesCategory>).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  categoryFilter === cat
                    ? 'bg-[#174B35] text-white'
                    : 'bg-[#F6F3E9] text-[#252C28]/80 hover:bg-[#DCE7DA]/60'
                }`}
              >
                {categoryLabels[cat]}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5 border-t lg:border-t-0 pt-2.5 lg:pt-0 border-[#252C28]/10">
            <span className="text-[11px] font-semibold text-[#252C28]/60 mr-1 whitespace-nowrap">
              {t.explore.inspectAll}
            </span>
            {IDENTIFICATION_PART_KEYS.map((partKey) => (
              <button
                key={partKey}
                type="button"
                onClick={() => handleGlobalPartChange(partKey)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  globalPartView === partKey
                    ? 'bg-[#103426] text-white border-[#103426]'
                    : 'bg-white text-[#103426] border-[#252C28]/15 hover:bg-[#F6F3E9]'
                }`}
              >
                {t.explore.parts[partKey].label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 border border-[#252C28]/10 text-center text-sm text-[#252C28]/70">
          {t.explore.noMatch}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((rawSpecies) => {
            const species = getLocalizedSpecies(rawSpecies, language);
            const isSaved = savedIds.includes(rawSpecies.id);
            const isMedSig = rawSpecies.category === 'medically_significant';
            const plates = getSpeciesIdentificationPlates(species, language);
            const activePart = activePlateBySpecies[rawSpecies.id] ?? globalPartView;
            const activeMeta = t.explore.parts[activePart];

            return (
              <div
                key={rawSpecies.id}
                className="rounded-2xl bg-white border border-[#252C28]/10 p-4 sm:p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  {/* Active Identification Preview Frame */}
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-[#252C28]/10 bg-[#18221D]">
                    <img
                      src={plates.images[activePart]}
                      alt={`${species.commonName} — ${activeMeta.label}`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setLightbox({ species: rawSpecies, part: activePart })}
                      aria-label={`${species.commonName} ${activeMeta.label}`}
                      className="absolute top-2.5 right-2.5 p-2 rounded-lg bg-white/90 text-[#103426] border border-[#252C28]/15 hover:bg-white shadow-sm cursor-pointer"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* 4-Part Thumbnail Switcher (Whole Body, Scales, Eyes, Tail) */}
                  <div className="grid grid-cols-4 gap-1.5" role="tablist" aria-label={species.commonName}>
                    {IDENTIFICATION_PART_KEYS.map((partKey) => {
                      const isSelected = activePart === partKey;
                      const partStrings = t.explore.parts[partKey];
                      return (
                        <button
                          key={partKey}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() =>
                            setActivePlateBySpecies((prev) => ({
                              ...prev,
                              [rawSpecies.id]: partKey,
                            }))
                          }
                          className={`rounded-lg border p-1 transition-all cursor-pointer ${
                            isSelected
                              ? 'border-[#174B35] bg-[#DCE7DA]/40 ring-1 ring-[#174B35]'
                              : 'border-[#252C28]/12 bg-[#F6F3E9]/50 hover:border-[#174B35]/50'
                          }`}
                        >
                          <div className="aspect-[3/2] w-full rounded overflow-hidden bg-[#18221D]">
                            <img
                              src={plates.images[partKey]}
                              alt={`${species.commonName} ${partStrings.label}`}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <span
                            className={`mt-1 block text-[11px] font-semibold text-center whitespace-nowrap truncate ${
                              isSelected ? 'text-[#103426]' : 'text-[#252C28]/70'
                            }`}
                          >
                            {partStrings.short}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Header & Diagnostic Trait Caption */}
                  <div className="space-y-1.5 pt-0.5">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={`text-xs font-semibold ${
                          isMedSig ? 'text-red-800' : 'text-[#174B35]'
                        }`}
                      >
                        {isMedSig ? t.explore.medicallySignificant : species.family} ·{' '}
                        {categoryLabels[rawSpecies.category]}
                      </p>
                      <button
                        type="button"
                        onClick={() => onToggleSave(rawSpecies.id)}
                        aria-label={isSaved ? t.explore.savedOffline : t.explore.saveSpecies}
                        className="p-1.5 rounded-lg text-[#174B35] hover:bg-[#DCE7DA]/50 cursor-pointer shrink-0"
                      >
                        {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                      </button>
                    </div>

                    <h3 className="font-editorial text-xl font-semibold text-[#103426]">
                      {species.commonName}
                    </h3>
                    <p className="text-sm italic text-[#252C28]/75">
                      {species.scientificName} · {species.hindiName}
                    </p>
                    <p className="text-xs text-[#252C28]/80 leading-relaxed line-clamp-2">
                      <span className="font-semibold text-[#103426]">{activeMeta.label}: </span>
                      {plates.captions[activePart]}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#252C28]/10 flex items-center justify-between gap-2">
                  <span className="text-xs text-[#252C28]/60 truncate">
                    {species.regions.slice(0, 2).join(', ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectSpecies(rawSpecies)}
                    className="text-xs font-semibold text-[#174B35] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {t.explore.readFullProfile}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <IdentificationLightbox
        state={lightbox}
        t={t}
        language={language}
        onClose={() => setLightbox(null)}
        onChangePart={(part) =>
          setLightbox((prev) => (prev ? { ...prev, part } : null))
        }
      />
    </div>
  );
};

interface SpeciesDetailProps {
  t: TranslationDictionary;
  language: LanguageCode;
  species: SpeciesProfile;
  isSaved: boolean;
  onToggleSave: () => void;
  onBack: () => void;
  onFindRescuer: () => void;
}

export const SpeciesDetailScreen: React.FC<SpeciesDetailProps> = ({
  t,
  language,
  species: rawSpecies,
  isSaved,
  onToggleSave,
  onBack,
  onFindRescuer,
}) => {
  const [lightboxPart, setLightboxPart] = useState<IdentificationPartKey | null>(null);
  const species = getLocalizedSpecies(rawSpecies, language);
  const plates = getSpeciesIdentificationPlates(species, language);
  const fT = t.explore.fields;

  const cleanVal = (val: string) =>
    !val || val === 'Information not yet verified.' ? t.explore.infoNotVerified : val;

  const fields: Array<{ label: string; value: string }> = [
    { label: fT.commonName, value: cleanVal(species.commonName) },
    { label: fT.scientificName, value: cleanVal(species.scientificName) },
    {
      label: fT.hindiRegionalNames,
      value: `${cleanVal(species.hindiName)} · ${cleanVal(species.alternativeRegionalNames)}`,
    },
    { label: fT.taxonomicFamily, value: cleanVal(species.family) },
    { label: fT.identificationCharacteristics, value: cleanVal(species.identificationCharacteristics) },
    { label: fT.bodyShapeSize, value: cleanVal(species.bodyShapeAndSize) },
    { label: fT.scaleCharacteristics, value: cleanVal(species.scaleCharacteristics) },
    { label: fT.colourVariation, value: cleanVal(species.colourVariation) },
    { label: fT.distributionIndia, value: cleanVal(species.distribution) },
    {
      label: fT.habitat,
      value: species.habitats.length > 0 ? species.habitats.join(', ') : t.explore.infoNotVerified,
    },
    { label: fT.activityPatterns, value: cleanVal(species.activityPattern) },
    { label: fT.diet, value: cleanVal(species.diet) },
    { label: fT.behaviour, value: cleanVal(species.behaviour) },
    { label: fT.reproduction, value: cleanVal(species.reproduction) },
    { label: fT.ecologicalRole, value: cleanVal(species.ecologicalRole) },
    {
      label: fT.conservationStatusSource,
      value: `${cleanVal(species.conservationStatus)} (${cleanVal(species.conservationSource)})`,
    },
    { label: fT.medicalSignificance, value: cleanVal(species.medicalSignificance) },
    { label: fT.safetyPrecautions, value: cleanVal(species.safetyPrecautions) },
    {
      label: fT.similarLookingSpecies,
      value:
        species.similarLookingSpecies.length > 0
          ? species.similarLookingSpecies.join(', ')
          : t.explore.infoNotVerified,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.explore.backToEncyclopedia}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSave}
            className="inline-flex items-center gap-2 rounded-xl border border-[#174B35]/30 bg-white px-4 py-2 text-xs font-semibold text-[#174B35] hover:bg-[#DCE7DA]/50 cursor-pointer whitespace-nowrap"
          >
            {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            <span>{isSaved ? t.explore.savedOffline : t.explore.saveSpecies}</span>
          </button>
          <button
            type="button"
            onClick={onFindRescuer}
            className="rounded-xl bg-[#174B35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103426] cursor-pointer whitespace-nowrap"
          >
            {t.explore.findRescuer}
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-[#252C28]/10 overflow-hidden">
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-medium text-[#B69A55]">
              {species.dataOrigin === 'verified_scientific'
                ? t.explore.verifiedScientificContent
                : t.explore.adminManagedRecord}{' '}
              · {species.family}
            </p>
            <h1 className="mt-1 font-editorial text-3xl sm:text-4xl font-semibold text-[#103426]">
              {species.commonName}
            </h1>
            <p className="mt-1 text-base italic text-[#252C28]/75">
              {species.scientificName} · {species.hindiName}
            </p>
          </div>

          {rawSpecies.category === 'medically_significant' && (
            <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-sm text-red-950">
              <ShieldAlert className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
              <p>
                <strong>{t.explore.medSigWarningTitle}</strong> {t.explore.medSigWarningBody}
              </p>
            </div>
          )}

          {/* 4-Panel Diagnostic Identification Gallery */}
          <section className="space-y-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-editorial text-xl font-semibold text-[#103426]">
                {t.explore.diagnosticPlatesHeading}
              </h2>
              <span className="text-xs text-[#252C28]/60">{t.explore.diagnosticPlatesHint}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {IDENTIFICATION_PART_KEYS.map((partKey) => {
                const pLabel = t.explore.parts[partKey].label;
                return (
                  <button
                    key={partKey}
                    type="button"
                    onClick={() => setLightboxPart(partKey)}
                    className="group text-left rounded-2xl border border-[#252C28]/12 bg-[#F6F3E9]/45 overflow-hidden hover:border-[#174B35]/60 transition-colors cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[4/3] w-full bg-[#18221D] border-b border-[#252C28]/10 overflow-hidden">
                      <img
                        src={plates.images[partKey]}
                        alt={`${species.commonName} (${species.scientificName}) — ${pLabel}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-white/90 text-[#103426] border border-[#252C28]/15 shadow-sm">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <div className="p-3.5 space-y-1">
                      <p className="text-xs font-semibold text-[#174B35]">{pLabel}</p>
                      <p className="text-xs text-[#252C28]/80 leading-relaxed">
                        {plates.captions[partKey]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          <dl className="divide-y divide-[#252C28]/10">
            {fields.map((f) => (
              <div key={f.label} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                <dt className="sm:col-span-4 text-xs font-semibold text-[#103426]">{f.label}</dt>
                <dd className="sm:col-span-8 text-sm text-[#252C28]/85 leading-relaxed">
                  {f.value || t.explore.infoNotVerified}
                </dd>
              </div>
            ))}
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-4 text-xs font-semibold text-[#103426]">
                {t.explore.verifiedReferenceSourcesHeading}
              </dt>
              <dd className="sm:col-span-8 text-xs text-[#252C28]/80 space-y-1">
                {species.referenceSources.length > 0 ? (
                  species.referenceSources.map((src, i) => <div key={i}>• {src}</div>)
                ) : (
                  <div>{t.explore.infoNotVerified}</div>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <IdentificationLightbox
        state={lightboxPart ? { species: rawSpecies, part: lightboxPart } : null}
        t={t}
        language={language}
        onClose={() => setLightboxPart(null)}
        onChangePart={(part) => setLightboxPart(part)}
      />
    </div>
  );
};

export const EmergencyScreen: React.FC<{
  t: TranslationDictionary;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  onNavigate: (route: ScreenRoute) => void;
}> = ({ t, language, onChangeLanguage, onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="rounded-3xl bg-red-800 text-white p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-100">
            <AlertOctagon className="h-4 w-4" />
            <span>{t.emergency.offlineBadge}</span>
          </span>
          <div className="inline-flex items-center gap-1 rounded-xl bg-red-950/50 p-1">
            <button
              type="button"
              onClick={() => onChangeLanguage('en')}
              className={`px-3 py-1 text-xs font-medium rounded-lg cursor-pointer ${
                language === 'en' ? 'bg-white text-red-900' : 'text-red-100'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onChangeLanguage('hi')}
              className={`px-3 py-1 text-xs font-medium rounded-lg cursor-pointer ${
                language === 'hi' ? 'bg-white text-red-900' : 'text-red-100'
              }`}
            >
              हिन्दी
            </button>
          </div>
        </div>

        <h1 className="font-editorial text-2xl sm:text-4xl font-semibold leading-tight">
          {t.emergency.headline}
        </h1>
        <p className="text-sm text-red-100 leading-relaxed">{t.emergency.disclaimer}</p>

        <div className="flex flex-wrap gap-3 pt-2">
          <a
            href="tel:112"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-red-900 hover:bg-red-50 transition-colors"
          >
            <PhoneCall className="h-4 w-4" />
            <span>{t.emergency.callAmbulance}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('nearby-hospitals-search');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              } else {
                onNavigate('hospital_search');
              }
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-red-950/70 px-5 py-3 text-sm font-semibold text-white hover:bg-red-950 transition-colors cursor-pointer"
          >
            <Hospital className="h-4 w-4" />
            <span>{t.emergency.findHospitals}</span>
          </button>
        </div>
        <p className="text-xs text-red-100/90">{t.emergency.callNote}</p>
      </div>

      {/* Nearby Hospitals Search via Google Maps */}
      <NearbyHospitalSearch id="nearby-hospitals-search" t={t.hospitalSearch} />

      {/* Interactive Animated Cartoon Explanation (How to Stay Away & Snakebite Response) */}
      <EmergencyAnimatedGuide language={language} />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white p-6 border border-[#174B35]/20 space-y-4">
          <div className="flex items-center gap-2 text-[#174B35]">
            <CheckCircle2 className="h-5 w-5" />
            <h2 className="font-editorial text-xl font-semibold text-[#103426]">
              {t.emergency.doTitle}
            </h2>
          </div>
          <ol className="space-y-3 text-sm text-[#252C28] list-decimal list-inside leading-relaxed">
            {t.emergency.steps.map((step, i) => (
              <li key={i}>{step}</li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl bg-white p-6 border border-red-200 space-y-4">
          <div className="flex items-center gap-2 text-red-800">
            <XCircle className="h-5 w-5" />
            <h2 className="font-editorial text-xl font-semibold text-red-950">
              {t.emergency.dontTitle}
            </h2>
          </div>
          <ul className="space-y-2.5 text-sm text-[#252C28] leading-relaxed">
            {t.emergency.donts.map((dont, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-red-700 font-bold" aria-hidden="true">
                  ×
                </span>
                <span>{dont}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="rounded-2xl bg-[#DCE7DA]/70 border border-[#174B35]/20 p-5 text-sm text-[#103426]">
        {t.emergency.photoNote}
      </div>
    </div>
  );
};

export const SafetyCentreScreen: React.FC<{
  language: LanguageCode;
  t: TranslationDictionary;
  onNavigate: (route: ScreenRoute) => void;
}> = ({ language, t, onNavigate }) => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#B69A55]">{t.education.safetySubtitle}</p>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">{t.nav.safety}</h1>
        <p className="text-sm text-[#252C28]/80 max-w-2xl">{t.education.safetyIntro}</p>
      </div>

      <div className="space-y-4">
        {SAFETY_TOPICS.map((topic) => (
          <article
            key={topic.id}
            className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-3"
          >
            <h2 className="font-editorial text-xl font-semibold text-[#103426]">
              {language === 'hi' ? topic.titleHi : topic.titleEn}
            </h2>
            <p className="text-sm text-[#252C28]/85">
              {language === 'hi' ? topic.summaryHi : topic.summaryEn}
            </p>
            <ul className="space-y-2 text-sm text-[#252C28]/80 list-disc list-inside leading-relaxed">
              {(language === 'hi' ? topic.pointsHi : topic.pointsEn).map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
            <p className="text-xs text-[#252C28]/55 pt-1">
              {t.education.sourceLabel} {topic.source}
            </p>
          </article>
        ))}
      </div>

      <div className="rounded-2xl bg-[#174B35] text-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-semibold">{t.education.needRescuerTitle}</p>
          <p className="text-xs text-[#DCE7DA] mt-0.5">{t.education.needRescuerBody}</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('rescuer_search')}
          className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#103426] hover:bg-[#F6F3E9] cursor-pointer"
        >
          {t.home.rescuerTitle}
        </button>
      </div>
    </div>
  );
};

export const AcademyAndEducationViews: React.FC<{
  view: 'academy' | 'lesson' | 'quiz' | 'myths';
  language: LanguageCode;
  t: TranslationDictionary;
  selectedLesson: LearningLesson;
  completedLessonIds: string[];
  quizScores: Record<string, number>;
  certificateIssuedAt?: string;
  onSelectLesson: (lesson: LearningLesson) => void;
  onCompleteLesson: (lessonId: string) => void;
  onFinishQuiz: (scorePercent: number) => void;
  onNavigate: (route: ScreenRoute) => void;
}> = ({
  view,
  language,
  t,
  selectedLesson,
  completedLessonIds,
  quizScores,
  certificateIssuedAt,
  onSelectLesson,
  onCompleteLesson,
  onFinishQuiz,
  onNavigate,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submittedScore, setSubmittedScore] = useState<number | null>(null);

  if (view === 'myths') {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#B69A55]">{t.education.mythsSubtitle}</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">{t.nav.myths}</h1>
          <p className="text-sm text-[#252C28]/80">{t.education.mythsIntro}</p>
        </div>

        <div className="space-y-4">
          {MYTH_BUSTERS.map((item) => (
            <div key={item.id} className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-red-800">
                  {t.education.mythVerdictPrefix} {t.education.verdictLabels[item.verdict] || item.verdict}
                </span>
                <span className="text-xs text-[#252C28]/55">{item.source}</span>
              </div>
              <h2 className="font-editorial text-xl font-semibold text-[#103426]">
                “{language === 'hi' ? item.mythHi : item.mythEn}”
              </h2>
              <div className="rounded-xl bg-[#DCE7DA]/50 p-4 space-y-1.5">
                <p className="text-sm font-semibold text-[#174B35]">
                  {t.education.factPrefix} {language === 'hi' ? item.factHi : item.factEn}
                </p>
                <p className="text-sm text-[#252C28]/85 leading-relaxed">
                  {language === 'hi' ? item.scienceHi : item.scienceEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (view === 'lesson') {
    const isCompleted = completedLessonIds.includes(selectedLesson.id);
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('academy')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.education.backToAcademy}</span>
        </button>

        <article className="rounded-3xl bg-white p-6 sm:p-8 border border-[#252C28]/10 space-y-6">
          <div>
            <p className="text-xs font-medium text-[#B69A55]">
              {t.education.levelLabels[selectedLesson.level]} ·{' '}
              {language === 'hi' ? selectedLesson.topicTagHi || selectedLesson.topicTag : selectedLesson.topicTag} ·{' '}
              {language === 'hi' ? selectedLesson.readTimeHi || selectedLesson.readTime : selectedLesson.readTime}
            </p>
            <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#103426]">
              {language === 'hi' ? selectedLesson.titleHi : selectedLesson.titleEn}
            </h1>
            <p className="mt-2 text-base text-[#252C28]/80">
              {language === 'hi' ? selectedLesson.summaryHi : selectedLesson.summaryEn}
            </p>
          </div>

          <div className="space-y-5">
            {selectedLesson.sections.map((sec, idx) => (
              <section key={idx} className="space-y-2 border-t border-[#252C28]/10 pt-4">
                <h2 className="font-editorial text-xl font-semibold text-[#103426]">
                  {language === 'hi' ? sec.headingHi : sec.headingEn}
                </h2>
                <p className="text-sm sm:text-base text-[#252C28]/85 leading-relaxed">
                  {language === 'hi' ? sec.bodyHi : sec.bodyEn}
                </p>
              </section>
            ))}
          </div>

          <div className="rounded-2xl bg-[#DCE7DA]/60 p-4 text-sm text-[#103426]">
            <strong>{t.education.keyTakeawayPrefix} </strong>
            {language === 'hi' ? selectedLesson.keyTakeawayHi : selectedLesson.keyTakeawayEn}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#252C28]/10">
            <span className="text-xs text-[#252C28]/60">
              {t.education.referencePrefix} {selectedLesson.source}
            </span>
            <button
              type="button"
              onClick={() => onCompleteLesson(selectedLesson.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold cursor-pointer ${
                isCompleted
                  ? 'bg-[#DCE7DA] text-[#103426]'
                  : 'bg-[#174B35] text-white hover:bg-[#103426]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              <span>{isCompleted ? t.education.lessonCompleted : t.education.markLessonComplete}</span>
            </button>
          </div>
        </article>
      </div>
    );
  }

  if (view === 'quiz') {
    const allAnswered = QUIZ_QUESTIONS.every((q) => typeof answers[q.id] === 'number');
    const handleGrade = () => {
      let correct = 0;
      QUIZ_QUESTIONS.forEach((q) => {
        if (answers[q.id] === q.correctIndex) correct += 1;
      });
      const pct = Math.round((correct / QUIZ_QUESTIONS.length) * 100);
      setSubmittedScore(pct);
      onFinishQuiz(pct);
    };

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('academy')}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#174B35] hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.education.backToAcademy}</span>
        </button>

        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-2">
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#103426]">
            {t.education.assessmentTitle}
          </h1>
          <p className="text-sm text-[#252C28]/80">
            {t.education.assessmentIntro} ({QUIZ_QUESTIONS.length})
          </p>
        </div>

        <div className="space-y-4">
          {QUIZ_QUESTIONS.map((q, idx) => {
            const opts = language === 'hi' ? q.optionsHi : q.optionsEn;
            const chosen = answers[q.id];
            return (
              <div key={q.id} className="rounded-2xl bg-white p-5 border border-[#252C28]/10 space-y-3">
                <p className="text-sm font-semibold text-[#103426]">
                  {idx + 1}. {language === 'hi' ? q.questionHi : q.questionEn}
                </p>
                <div className="space-y-2">
                  {opts.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const showResult = submittedScore !== null;
                    const isCorrect = optIdx === q.correctIndex;
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submittedScore !== null}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                        className={`w-full text-left rounded-xl p-3 text-sm border transition-colors cursor-pointer ${
                          showResult
                            ? isCorrect
                              ? 'bg-[#DCE7DA] border-[#174B35] text-[#103426] font-medium'
                              : isSelected
                              ? 'bg-red-50 border-red-300 text-red-900'
                              : 'bg-white border-[#252C28]/10 text-[#252C28]/70'
                            : isSelected
                            ? 'bg-[#174B35] border-[#174B35] text-white'
                            : 'bg-[#F6F3E9]/60 border-[#252C28]/15 hover:bg-[#DCE7DA]/40'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {submittedScore !== null && (
                  <p className="text-xs text-[#252C28]/80 pt-1">
                    {language === 'hi' ? q.explanationHi : q.explanationEn}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl bg-white p-5 border border-[#252C28]/10 flex flex-wrap items-center justify-between gap-4">
          {submittedScore !== null ? (
            <div className="space-y-1">
              <p className="text-base font-semibold text-[#103426] tabular-nums">
                {t.education.scorePrefix} {submittedScore}% (
                {submittedScore >= 75 ? t.education.assessmentPassed : t.education.assessmentRetry})
              </p>
              {submittedScore >= 75 && (
                <p className="text-xs text-[#174B35]">{t.education.certificateIssuedNote}</p>
              )}
            </div>
          ) : (
            <span className="text-xs text-[#252C28]/65">
              {t.education.answeredProgress} {Object.keys(answers).length} / {QUIZ_QUESTIONS.length}
            </span>
          )}

          <div className="flex gap-3">
            {submittedScore !== null ? (
              <button
                type="button"
                onClick={() => {
                  setAnswers({});
                  setSubmittedScore(null);
                }}
                className="rounded-xl border border-[#174B35]/30 px-4 py-2 text-sm font-medium text-[#174B35] cursor-pointer"
              >
                {t.education.retakeQuiz}
              </button>
            ) : (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleGrade}
                className="rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103426] disabled:opacity-50 cursor-pointer"
              >
                {t.education.submitAssessment}
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Academy Overview (Screen 17)
  const progressPct = Math.round((completedLessonIds.length / LEARNING_LESSONS.length) * 100);
  const bestQuiz = quizScores['coexistence_v1'] ?? null;

  return (
    <div className="space-y-6">
      <div className="rounded-3xl bg-white border border-[#252C28]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <p className="text-xs font-medium text-[#B69A55]">{t.education.academySubtitle}</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
            {t.education.academyTitle}
          </h1>
          <p className="text-sm text-[#252C28]/80 leading-relaxed">{t.education.academyIntro}</p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-[#103426] tabular-nums">
            <span>
              {t.education.lessonsCompletedLabel} {completedLessonIds.length}/{LEARNING_LESSONS.length} ({progressPct}%)
            </span>
            {bestQuiz !== null && (
              <span>
                {t.education.bestQuizScoreLabel} {bestQuiz}%
              </span>
            )}
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103426] cursor-pointer"
            >
              <Award className="h-4 w-4" />
              <span>{t.education.takeAssessmentBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('myth_buster')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#DCE7DA] px-5 py-2.5 text-sm font-semibold text-[#103426] hover:bg-[#DCE7DA]/80 cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{t.nav.myths}</span>
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 bg-[#F6F3E9] min-h-[200px]">
          <img
            src="/src/assets/images/academy_snake_ecology_1795691048960.jpg"
            alt={t.education.academyTitle}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {certificateIssuedAt && (
        <div className="rounded-2xl bg-[#103426] text-[#F6F3E9] p-5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Award className="h-7 w-7 text-[#B69A55] shrink-0" />
            <div>
              <p className="font-editorial text-lg font-semibold">{t.education.certificateTitle}</p>
              <p className="text-xs text-[#DCE7DA]">
                {t.education.certificateSub} ({bestQuiz ?? 75}%+) · {certificateIssuedAt}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {LEARNING_LESSONS.map((lesson) => {
          const done = completedLessonIds.includes(lesson.id);
          return (
            <div
              key={lesson.id}
              className="rounded-2xl bg-white p-5 border border-[#252C28]/10 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-[#252C28]/60">
                  <span>
                    {t.education.levelLabels[lesson.level]} ·{' '}
                    {language === 'hi' ? lesson.topicTagHi || lesson.topicTag : lesson.topicTag}
                  </span>
                  <span>
                    {done
                      ? t.education.completedBadge
                      : language === 'hi'
                      ? lesson.readTimeHi || lesson.readTime
                      : lesson.readTime}
                  </span>
                </div>
                <h2 className="font-editorial text-xl font-semibold text-[#103426]">
                  {language === 'hi' ? lesson.titleHi : lesson.titleEn}
                </h2>
                <p className="text-sm text-[#252C28]/80 leading-relaxed">
                  {language === 'hi' ? lesson.summaryHi : lesson.summaryEn}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectLesson(lesson)}
                className="self-start text-sm font-semibold text-[#174B35] hover:underline cursor-pointer"
              >
                {done ? t.education.reviewLesson : t.education.startLesson}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
