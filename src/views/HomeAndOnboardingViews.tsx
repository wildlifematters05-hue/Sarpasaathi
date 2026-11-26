import React from 'react';
import {
  AlertOctagon,
  ArrowRight,
  BookOpen,
  Camera,
  Eye,
  GraduationCap,
  HeartHandshake,
  HelpCircle,
  LifeBuoy,
  ShieldCheck,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import type { TranslationDictionary } from '../i18n/translations';
import type { LanguageCode, ScreenRoute, SpeciesProfile } from '../types/domain';

interface WelcomeScreenProps {
  t: TranslationDictionary;
  language: LanguageCode;
  onChangeLanguage: (lang: LanguageCode) => void;
  onEnter: () => void;
  onEmergency: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  t,
  language,
  onChangeLanguage,
  onEnter,
  onEmergency,
}) => {
  return (
    <div className="min-h-screen bg-[#F6F3E9] flex flex-col justify-between px-4 py-8 sm:px-8">
      <div className="max-w-5xl mx-auto w-full flex items-center justify-between gap-4">
        <BrandLogo variant="primary" showTagline taglineText={t.tagline} />
        <div className="inline-flex items-center gap-1 rounded-xl bg-white p-1 border border-[#252C28]/10">
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              language === 'en' ? 'bg-[#174B35] text-white' : 'text-[#252C28]/70 hover:text-[#252C28]'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('hi')}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              language === 'hi' ? 'bg-[#174B35] text-white' : 'text-[#252C28]/70 hover:text-[#252C28]'
            }`}
          >
            हिन्दी
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto w-full my-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
          <div className="space-y-1.5">
            <p className="text-xs font-medium tracking-[0.18em] text-[#174B35]">{t.missionLead}</p>
            <p className="text-sm font-semibold tracking-wide text-[#B69A55]">
              {language === 'hi'
                ? 'Untamed Chronicles द्वारा एक परियोजना (Rahul Mishra)'
                : 'A Project by Untamed Chronicles (Rahul Mishra)'}
            </p>
          </div>
          <h1 className="font-editorial text-3xl sm:text-5xl font-semibold text-[#103426] leading-[1.15] [text-wrap:balance]">
            {t.tagline}
          </h1>
          <p className="text-base sm:text-lg text-[#252C28]/80 leading-relaxed max-w-xl">
            {t.home.heroSupport}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="rounded-2xl bg-white p-4 border border-[#252C28]/10">
              <p className="text-sm font-semibold text-[#103426]">Safety First</p>
              <p className="mt-1 text-xs text-[#252C28]/75 leading-relaxed">
                Observe from a safe distance. Never approach, corner, or handle wild snakes.
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 border border-[#252C28]/10">
              <p className="text-sm font-semibold text-[#103426]">Verified Care</p>
              <p className="mt-1 text-xs text-[#252C28]/75 leading-relaxed">
                Offline snakebite first-aid, verified wildlife rescuers, and fact-checked Indian species guides.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={onEnter}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174B35] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#103426] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{language === 'hi' ? 'SarpaSaathi शुरू करें' : 'Enter SarpaSaathi'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onEmergency}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-700 px-5 py-3.5 text-sm font-semibold text-white hover:bg-red-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <AlertOctagon className="h-4 w-4" />
              <span>{t.nav.emergency}</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-3xl overflow-hidden border border-[#252C28]/10 bg-[#103426] flex flex-col">
          <img
            src="/src/assets/images/hero_indian_forest_serpent_1795691046682.jpg"
            alt="Peaceful Green Vine Snake resting on a mossy branch in an Indian forest"
            referrerPolicy="no-referrer"
            className="w-full h-64 lg:h-full object-cover"
          />
        </div>
      </div>

      <div className="max-w-5xl mx-auto w-full border-t border-[#252C28]/10 pt-4 text-xs text-[#252C28]/65 flex flex-wrap justify-between gap-2">
        <span>SarpaSaathi · A Project by Untamed Chronicles (Rahul Mishra)</span>
        <span>All emergency first-aid guidance works offline without sign-in.</span>
      </div>
    </div>
  );
};

interface HomeScreenProps {
  t: TranslationDictionary;
  language: LanguageCode;
  featuredSpecies: SpeciesProfile;
  onNavigate: (route: ScreenRoute) => void;
  onOpenSpecies: (species: SpeciesProfile) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  t,
  language,
  featuredSpecies,
  onNavigate,
  onOpenSpecies,
}) => {
  const actionCards: Array<{
    route: ScreenRoute;
    title: string;
    desc: string;
    icon: React.ReactNode;
    urgent?: boolean;
  }> = [
    {
      route: 'identify_camera',
      title: t.home.identifyTitle,
      desc: t.home.identifyDesc,
      icon: <Camera className="h-5 w-5 text-[#174B35]" />,
    },
    {
      route: 'emergency',
      title: t.home.emergencyTitle,
      desc: t.home.emergencyDesc,
      icon: <AlertOctagon className="h-5 w-5 text-red-700" />,
      urgent: true,
    },
    {
      route: 'rescuer_search',
      title: t.home.rescuerTitle,
      desc: t.home.rescuerDesc,
      icon: <LifeBuoy className="h-5 w-5 text-[#174B35]" />,
    },
    {
      route: 'encyclopedia',
      title: t.home.exploreTitle,
      desc: t.home.exploreDesc,
      icon: <BookOpen className="h-5 w-5 text-[#174B35]" />,
    },
    {
      route: 'academy',
      title: t.home.learnTitle,
      desc: t.home.learnDesc,
      icon: <GraduationCap className="h-5 w-5 text-[#174B35]" />,
    },
    {
      route: 'sighting_form',
      title: t.home.sightingTitle,
      desc: t.home.sightingDesc,
      icon: <Eye className="h-5 w-5 text-[#174B35]" />,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Urgent Emergency First-Aid Banner */}
      <section
        aria-label="Snakebite Emergency Access"
        className="rounded-2xl bg-red-800 text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 shadow-sm"
      >
        <div className="space-y-1">
          <p className="text-xs font-medium text-red-100">
            {t.emergency.offlineBadge} · {language === 'hi' ? 'लॉगिन की आवश्यकता नहीं' : 'No sign-in required'}
          </p>
          <h2 className="font-editorial text-xl sm:text-2xl font-semibold text-white">
            {t.emergency.headline}
          </h2>
          <p className="text-sm text-red-100 max-w-2xl">{t.home.emergencyDesc}</p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('emergency')}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-red-900 hover:bg-red-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <AlertOctagon className="h-4 w-4" />
          <span>{t.home.quickEmergency}</span>
        </button>
      </section>

      {/* Hero Overview */}
      <section className="rounded-3xl bg-white border border-[#252C28]/10 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p className="text-xs font-medium tracking-[0.14em] text-[#174B35]">{t.missionLead}</p>
            <span className="text-[#252C28]/30" aria-hidden="true">·</span>
            <p className="text-xs font-semibold text-[#B69A55]">
              {language === 'hi'
                ? 'Untamed Chronicles द्वारा एक परियोजना (Rahul Mishra)'
                : 'A Project by Untamed Chronicles (Rahul Mishra)'}
            </p>
          </div>
          <h1 className="font-editorial text-3xl sm:text-4xl font-semibold text-[#103426] leading-tight [text-wrap:balance]">
            {t.brandName} — {t.tagline}
          </h1>
          <p className="text-base text-[#252C28]/80 leading-relaxed">{t.home.heroSupport}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('identify_camera')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#174B35] px-5 py-3 text-sm font-medium text-white hover:bg-[#103426] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Camera className="h-4 w-4" />
              <span>{t.home.identifyTitle}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('safety_centre')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#DCE7DA] px-5 py-3 text-sm font-medium text-[#103426] hover:bg-[#DCE7DA]/80 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4" />
              <span>{t.nav.safety}</span>
            </button>
          </div>
        </div>
        <div className="lg:col-span-5 bg-[#103426] min-h-[220px]">
          <img
            src="/src/assets/images/hero_indian_forest_serpent_1795691046682.jpg"
            alt="Indian forest habitat with peaceful Green Vine Snake"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Primary 6 Action Cards */}
      <section aria-label="Core Features">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {actionCards.map((card) => (
            <button
              key={card.route}
              type="button"
              onClick={() => onNavigate(card.route)}
              className={`text-left rounded-2xl p-5 border transition-colors flex flex-col justify-between gap-4 cursor-pointer min-h-[144px] ${
                card.urgent
                  ? 'bg-red-50/70 border-red-200 hover:bg-red-50'
                  : 'bg-white border-[#252C28]/10 hover:border-[#174B35]/40 hover:bg-[#DCE7DA]/20'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                    card.urgent ? 'bg-red-100' : 'bg-[#DCE7DA]/70'
                  }`}
                >
                  {card.icon}
                </div>
                <ArrowRight className="h-4 w-4 text-[#252C28]/40 shrink-0 mt-1" />
              </div>
              <div>
                <h3
                  className={`text-base font-semibold ${
                    card.urgent ? 'text-red-900' : 'text-[#103426]'
                  }`}
                >
                  {card.title}
                </h3>
                <p className="mt-1 text-sm text-[#252C28]/75 leading-relaxed">{card.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Snake of the Week + Safety Tip & Educational Facts */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#252C28]/10 overflow-hidden flex flex-col sm:flex-row">
          <div className="sm:w-56 shrink-0 bg-[#F6F3E9]">
            <img
              src={featuredSpecies.imageUrl || '/src/assets/images/species_spectacled_cobra_1795691048298.jpg'}
              alt={`${featuredSpecies.commonName} (${featuredSpecies.scientificName})`}
              referrerPolicy="no-referrer"
              className="w-full h-52 sm:h-full object-cover"
            />
          </div>
          <div className="p-6 flex flex-col justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-[#B69A55]">{t.home.featuredSnake}</p>
              <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#103426]">
                {featuredSpecies.commonName}
              </h3>
              <p className="text-sm italic text-[#252C28]/75">
                {featuredSpecies.scientificName} · {featuredSpecies.family}
              </p>
              <p className="mt-3 text-sm text-[#252C28]/80 leading-relaxed line-clamp-3">
                {featuredSpecies.ecologicalRole} {featuredSpecies.identificationCharacteristics}
              </p>
            </div>
            <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#252C28]/10">
              <span className="text-xs text-[#252C28]/65">{featuredSpecies.conservationStatus.split(';')[0]}</span>
              <button
                type="button"
                onClick={() => onOpenSpecies(featuredSpecies)}
                className="text-sm font-semibold text-[#174B35] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                {language === 'hi' ? 'प्रजाति विवरण देखें' : 'Read Species Profile'}
              </button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-[#103426] text-[#F6F3E9] p-6 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#B69A55] text-xs font-medium">
              <HeartHandshake className="h-4 w-4" />
              <span>{t.home.safetyTipTitle}</span>
            </div>
            <p className="text-base leading-relaxed text-[#F6F3E9]/95">{t.home.safetyTipBody}</p>
          </div>
          <div className="pt-4 border-t border-white/15 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('myth_buster')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-xs font-medium text-white hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              <span>{t.nav.myths}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('safety_centre')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#B69A55] px-4 py-2 text-xs font-semibold text-[#103426] hover:bg-[#B69A55]/90 transition-colors cursor-pointer whitespace-nowrap"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>{t.nav.safety}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Verified Ecological Facts & Conservation Updates */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-3">
          <h3 className="font-editorial text-lg font-semibold text-[#103426]">
            {t.home.educationalFacts}
          </h3>
          <ul className="space-y-2.5 text-sm text-[#252C28]/80 leading-relaxed">
            <li>
              India hosts over 300 described snake species; only a small proportion are medically significant to humans.
            </li>
            <li>
              Non-venomous snakes such as the Common Indian Rat Snake (<em>Ptyas mucosa</em>) regulate agricultural rodent populations naturally.
            </li>
            <li>
              Snakes lack external eardrums and detect low-frequency ground vibrations rather than airborne music.
            </li>
          </ul>
          <p className="text-xs text-[#252C28]/60 pt-1">
            Sources: Zoological Survey of India (ZSI) · Whitaker &amp; Captain (2004)
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-3">
          <h3 className="font-editorial text-lg font-semibold text-[#103426]">
            {t.home.conservationUpdates}
          </h3>
          <ul className="space-y-2.5 text-sm text-[#252C28]/80 leading-relaxed">
            <li>
              All native Indian snake species receive legal protection under India’s Wildlife (Protection) Act, 1972 (as amended).
            </li>
            <li>
              Keeping residential surroundings free of rodent attractants and calling trained rescuers avoids conflict for both people and wildlife.
            </li>
            <li>
              Citizen sighting records on SarpaSaathi never expose exact residential locations or sensitive species coordinates publicly.
            </li>
          </ul>
          <div className="pt-1 flex gap-4 text-xs font-medium text-[#174B35]">
            <button type="button" onClick={() => onNavigate('rescuer_apply')} className="hover:underline cursor-pointer">
              Apply as a Verified Rescuer
            </button>
            <button type="button" onClick={() => onNavigate('privacy_about')} className="hover:underline cursor-pointer">
              Scientific Data Policy
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
