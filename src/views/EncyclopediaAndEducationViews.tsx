import React, { useMemo, useState } from 'react';
import {
  AlertOctagon,
  ArrowLeft,
  Award,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Hospital,
  PhoneCall,
  Search,
  ShieldAlert,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import {
  LEARNING_LESSONS,
  MYTH_BUSTERS,
  QUIZ_QUESTIONS,
  SAFETY_TOPICS,
} from '../data/educationSeed';
import type { TranslationDictionary } from '../i18n/translations';
import type {
  LanguageCode,
  LearningLesson,
  ScreenRoute,
  SpeciesCategory,
  SpeciesProfile,
} from '../types/domain';

interface EncyclopediaProps {
  t: TranslationDictionary;
  speciesCatalog: SpeciesProfile[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectSpecies: (species: SpeciesProfile) => void;
}

export const EncyclopediaScreen: React.FC<EncyclopediaProps> = ({
  t,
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
      return (
        s.commonName.toLowerCase().includes(q) ||
        s.scientificName.toLowerCase().includes(q) ||
        s.hindiName.toLowerCase().includes(q) ||
        s.alternativeRegionalNames.toLowerCase().includes(q)
      );
    });
    if (alphaSort) {
      return [...list].sort((a, b) => a.commonName.localeCompare(b.commonName));
    }
    return list;
  }, [speciesCatalog, searchTerm, categoryFilter, regionFilter, habitatFilter, alphaSort]);

  const categoryLabels: Record<'all' | SpeciesCategory, string> = {
    all: 'All Species',
    medically_significant: 'Medically Significant',
    non_venomous: 'Non-Venomous',
    other_venomous: 'Other Venomous',
    sea_snake: 'Sea Snakes',
    rare_threatened: 'Regional & Endemic',
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-xs font-medium text-[#B69A55]">Verified Scientific Field Guide · Starter Checklist</p>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">{t.home.exploreTitle}</h1>
        <p className="text-sm text-[#252C28]/75 max-w-2xl">
          Initial curated seed dataset of Indian snake species based on IUCN Red List, Zoological Survey of India, and published taxonomic references.
        </p>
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
              placeholder="Search common, Hindi, or scientific name..."
              className="w-full rounded-xl border border-[#252C28]/15 bg-[#F6F3E9]/50 pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#174B35]"
            />
          </div>

          <select
            value={regionFilter}
            onChange={(e) => setRegionFilter(e.target.value)}
            aria-label="Filter by region"
            className="md:col-span-3 rounded-xl border border-[#252C28]/15 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#174B35]"
          >
            <option value="all">All Indian Regions</option>
            {regions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          <select
            value={habitatFilter}
            onChange={(e) => setHabitatFilter(e.target.value)}
            aria-label="Filter by habitat"
            className="md:col-span-3 rounded-xl border border-[#252C28]/15 bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#174B35]"
          >
            <option value="all">All Habitats</option>
            {habitats.map((h) => (
              <option key={h} value={h}>
                {h}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setAlphaSort((v) => !v)}
            className={`md:col-span-1 rounded-xl border px-3 py-2.5 text-xs font-semibold cursor-pointer ${
              alphaSort
                ? 'bg-[#174B35] text-white border-[#174B35]'
                : 'bg-white text-[#252C28] border-[#252C28]/15'
            }`}
          >
            A–Z
          </button>
        </div>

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
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-white p-8 border border-[#252C28]/10 text-center text-sm text-[#252C28]/70">
          No species match your current filters. Try clearing the habitat or region selection.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((species) => {
            const isSaved = savedIds.includes(species.id);
            const isMedSig = species.category === 'medically_significant';
            return (
              <div
                key={species.id}
                className="rounded-2xl bg-white border border-[#252C28]/10 p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p
                      className={`text-xs font-semibold ${
                        isMedSig ? 'text-red-800' : 'text-[#174B35]'
                      }`}
                    >
                      {isMedSig ? 'Medically Significant' : species.family} · {species.category.replace('_', ' ')}
                    </p>
                    <button
                      type="button"
                      onClick={() => onToggleSave(species.id)}
                      aria-label={isSaved ? 'Remove from saved species' : 'Save species'}
                      className="p-1.5 rounded-lg text-[#174B35] hover:bg-[#DCE7DA]/50 cursor-pointer"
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
                  <p className="text-xs text-[#252C28]/80 leading-relaxed line-clamp-3">
                    {species.identificationCharacteristics}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#252C28]/10 flex items-center justify-between gap-2">
                  <span className="text-xs text-[#252C28]/60 truncate">
                    {species.regions.slice(0, 2).join(', ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectSpecies(species)}
                    className="text-xs font-semibold text-[#174B35] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Read Full Profile
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

interface SpeciesDetailProps {
  species: SpeciesProfile;
  isSaved: boolean;
  onToggleSave: () => void;
  onBack: () => void;
  onFindRescuer: () => void;
}

export const SpeciesDetailScreen: React.FC<SpeciesDetailProps> = ({
  species,
  isSaved,
  onToggleSave,
  onBack,
  onFindRescuer,
}) => {
  const fields: Array<{ label: string; value: string }> = [
    { label: 'Common Name', value: species.commonName },
    { label: 'Scientific Name', value: species.scientificName },
    { label: 'Hindi & Regional Names', value: `${species.hindiName} · ${species.alternativeRegionalNames}` },
    { label: 'Taxonomic Family', value: species.family },
    { label: 'Identification Characteristics', value: species.identificationCharacteristics },
    { label: 'Body Shape & Approximate Adult Size', value: species.bodyShapeAndSize },
    { label: 'Scale Characteristics', value: species.scaleCharacteristics },
    { label: 'Colour Variation', value: species.colourVariation },
    { label: 'Geographic Distribution in India', value: species.distribution },
    { label: 'Habitat', value: species.habitats.join(', ') || 'Information not yet verified.' },
    { label: 'Activity Patterns', value: species.activityPattern },
    { label: 'Diet', value: species.diet },
    { label: 'Behaviour', value: species.behaviour },
    { label: 'Reproduction', value: species.reproduction },
    { label: 'Ecological Role', value: species.ecologicalRole },
    { label: 'Conservation Status & Source', value: `${species.conservationStatus} (${species.conservationSource})` },
    { label: 'Medical Significance', value: species.medicalSignificance },
    { label: 'Safety Precautions', value: species.safetyPrecautions },
    {
      label: 'Similar-Looking Species',
      value: species.similarLookingSpecies.join(', ') || 'Information not yet verified.',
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
          <span>Back to Encyclopedia</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSave}
            className="inline-flex items-center gap-2 rounded-xl border border-[#174B35]/30 bg-white px-4 py-2 text-xs font-semibold text-[#174B35] hover:bg-[#DCE7DA]/50 cursor-pointer"
          >
            {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            <span>{isSaved ? 'Saved Offline' : 'Save Species'}</span>
          </button>
          <button
            type="button"
            onClick={onFindRescuer}
            className="rounded-xl bg-[#174B35] px-4 py-2 text-xs font-semibold text-white hover:bg-[#103426] cursor-pointer"
          >
            Find a Rescuer
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-white border border-[#252C28]/10 overflow-hidden">
        {species.imageUrl && (
          <div className="h-64 sm:h-80 bg-[#F6F3E9] border-b border-[#252C28]/10">
            <img
              src={species.imageUrl}
              alt={`${species.commonName} (${species.scientificName})`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
        )}
        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <p className="text-xs font-medium text-[#B69A55]">
              {species.dataOrigin === 'verified_scientific'
                ? 'Verified Scientific Content'
                : 'Administrator-Managed Record'}{' '}
              · {species.family}
            </p>
            <h1 className="mt-1 font-editorial text-3xl sm:text-4xl font-semibold text-[#103426]">
              {species.commonName}
            </h1>
            <p className="mt-1 text-base italic text-[#252C28]/75">
              {species.scientificName} · {species.hindiName}
            </p>
          </div>

          {species.category === 'medically_significant' && (
            <div className="rounded-2xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-sm text-red-950">
              <ShieldAlert className="h-5 w-5 text-red-700 shrink-0 mt-0.5" />
              <p>
                <strong>Medically Significant Species:</strong> Keep your distance at all times. Never attempt to catch, handle, or kill this snake.
              </p>
            </div>
          )}

          <dl className="divide-y divide-[#252C28]/10">
            {fields.map((f) => (
              <div key={f.label} className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
                <dt className="sm:col-span-4 text-xs font-semibold text-[#103426]">{f.label}</dt>
                <dd className="sm:col-span-8 text-sm text-[#252C28]/85 leading-relaxed">
                  {f.value || 'Information not yet verified.'}
                </dd>
              </div>
            ))}
            <div className="py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4">
              <dt className="sm:col-span-4 text-xs font-semibold text-[#103426]">20. Verified Reference Sources</dt>
              <dd className="sm:col-span-8 text-xs text-[#252C28]/80 space-y-1">
                {species.referenceSources.length > 0 ? (
                  species.referenceSources.map((src, i) => <div key={i}>• {src}</div>)
                ) : (
                  <div>Information not yet verified.</div>
                )}
              </dd>
            </div>
          </dl>
        </div>
      </div>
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
            onClick={() => onNavigate('hospital_search')}
            className="inline-flex items-center gap-2 rounded-xl bg-red-950/70 px-5 py-3 text-sm font-semibold text-white hover:bg-red-950 transition-colors cursor-pointer"
          >
            <Hospital className="h-4 w-4" />
            <span>{t.emergency.findHospitals}</span>
          </button>
        </div>
        <p className="text-xs text-red-100/90">{t.emergency.callNote}</p>
      </div>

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
        <p className="text-xs font-medium text-[#B69A55]">Public Safety &amp; Coexistence</p>
        <h1 className="font-editorial text-3xl font-semibold text-[#103426]">{t.nav.safety}</h1>
        <p className="text-sm text-[#252C28]/80 max-w-2xl">
          {language === 'hi'
            ? 'साँपों के व्यवहार को समझें और घर व आसपास सुरक्षित सह-अस्तित्व के उपाय जानें।'
            : 'Clear, practical guidance for Indian homes, farms, children, and pets.'}
        </p>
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
            <p className="text-xs text-[#252C28]/55 pt-1">Source: {topic.source}</p>
          </article>
        ))}
      </div>

      <div className="rounded-2xl bg-[#174B35] text-white p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="font-semibold">Need a trained professional right now?</p>
          <p className="text-xs text-[#DCE7DA] mt-0.5">
            Never try to capture or move a snake yourself.
          </p>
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
          <p className="text-xs font-medium text-[#B69A55]">Science vs Misconceptions</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">{t.nav.myths}</h1>
          <p className="text-sm text-[#252C28]/80">
            Evidence-based answers to common Indian myths about snakes.
          </p>
        </div>

        <div className="space-y-4">
          {MYTH_BUSTERS.map((item) => (
            <div key={item.id} className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-semibold text-red-800">
                  Myth · Verdict: {item.verdict}
                </span>
                <span className="text-xs text-[#252C28]/55">{item.source}</span>
              </div>
              <h2 className="font-editorial text-xl font-semibold text-[#103426]">
                “{language === 'hi' ? item.mythHi : item.mythEn}”
              </h2>
              <div className="rounded-xl bg-[#DCE7DA]/50 p-4 space-y-1.5">
                <p className="text-sm font-semibold text-[#174B35]">
                  Fact: {language === 'hi' ? item.factHi : item.factEn}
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
          <span>Back to Learning Academy</span>
        </button>

        <article className="rounded-3xl bg-white p-6 sm:p-8 border border-[#252C28]/10 space-y-6">
          <div>
            <p className="text-xs font-medium text-[#B69A55]">
              {selectedLesson.level.toUpperCase()} · {selectedLesson.topicTag} · {selectedLesson.readTime}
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
            <strong>Key Takeaway: </strong>
            {language === 'hi' ? selectedLesson.keyTakeawayHi : selectedLesson.keyTakeawayEn}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#252C28]/10">
            <span className="text-xs text-[#252C28]/60">Reference: {selectedLesson.source}</span>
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
              <span>{isCompleted ? 'Lesson Completed' : 'Mark Lesson Complete'}</span>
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
          <span>Back to Learning Academy</span>
        </button>

        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-2">
          <h1 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#103426]">
            SarpaSaathi Conservation &amp; Safety Assessment
          </h1>
          <p className="text-sm text-[#252C28]/80">
            Score 75% or higher across all {QUIZ_QUESTIONS.length} questions to earn your verified completion record.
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
                Score: {submittedScore}% ({submittedScore >= 75 ? 'Assessment Passed' : 'Review lessons and try again'})
              </p>
              {submittedScore >= 75 && (
                <p className="text-xs text-[#174B35]">
                  Certificate of Coexistence Awareness recorded on your profile.
                </p>
              )}
            </div>
          ) : (
            <span className="text-xs text-[#252C28]/65">
              Answered {Object.keys(answers).length} of {QUIZ_QUESTIONS.length} questions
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
                Retake Quiz
              </button>
            ) : (
              <button
                type="button"
                disabled={!allAnswered}
                onClick={handleGrade}
                className="rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103426] disabled:opacity-50 cursor-pointer"
              >
                Submit Assessment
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
          <p className="text-xs font-medium text-[#B69A55]">Fact-Checked Herpetology Education</p>
          <h1 className="font-editorial text-3xl font-semibold text-[#103426]">
            Snake Learning Academy
          </h1>
          <p className="text-sm text-[#252C28]/80 leading-relaxed">
            Explore snake anatomy, sensory biology, ecological roles, and conservation. Complete all lessons and pass the assessment to earn your awareness certificate.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-medium text-[#103426] tabular-nums">
            <span>
              Lessons Completed: {completedLessonIds.length}/{LEARNING_LESSONS.length} ({progressPct}%)
            </span>
            {bestQuiz !== null && <span>Best Quiz Score: {bestQuiz}%</span>}
          </div>
          <div className="flex flex-wrap gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#174B35] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103426] cursor-pointer"
            >
              <Award className="h-4 w-4" />
              <span>Take Assessment Quiz</span>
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
            alt="Ecological coexistence illustration of snakes in Indian agricultural and riparian habitats"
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
              <p className="font-editorial text-lg font-semibold">
                Certificate of Snake Coexistence Awareness Issued
              </p>
              <p className="text-xs text-[#DCE7DA]">
                Awarded after passing the SarpaSaathi assessment ({bestQuiz ?? 75}%+) · {certificateIssuedAt}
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
                    {lesson.level.toUpperCase()} · {lesson.topicTag}
                  </span>
                  <span>{done ? 'Completed' : lesson.readTime}</span>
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
                {done ? 'Review Lesson' : 'Start Lesson'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
