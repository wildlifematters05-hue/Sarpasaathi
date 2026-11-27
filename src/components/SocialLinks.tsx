import React from 'react';
import { ExternalLink, Instagram, Phone } from 'lucide-react';
import type { TranslationDictionary } from '../i18n/translations';

export const CREATOR_SOCIALS = {
  personalInstagramUrl:
    'https://www.instagram.com/rahulmishra_45?avpt=amFzYmlpaDEzdXl3&utm_source=qr',
  wildlifeInstagramUrl:
    'https://www.instagram.com/untamed_chronicless?hvrq=YTgxaWZpY2U0cnZm&utm_source=qr',
  contactPageInstagramUrl: 'https://www.instagram.com/untamed_chronicless/',
  contactTelHref: 'tel:+919205842242',
} as const;

export const CreatorSocialStrip: React.FC<{
  t: TranslationDictionary['socials'];
  variant?: 'light' | 'dark';
}> = ({ t, variant = 'dark' }) => {
  const linkClass =
    variant === 'dark'
      ? 'inline-flex items-center gap-1.5 text-xs text-[#DCE7DA] hover:text-white transition-colors whitespace-nowrap'
      : 'inline-flex items-center gap-1.5 text-xs text-[#174B35] hover:text-[#103426] hover:underline transition-colors whitespace-nowrap';

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <a
        href={CREATOR_SOCIALS.personalInstagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        <Instagram className="h-3.5 w-3.5 shrink-0" />
        <span>
          {t.personalInstagram}: {t.personalHandle}
        </span>
      </a>
      <a
        href={CREATOR_SOCIALS.wildlifeInstagramUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClass}
      >
        <Instagram className="h-3.5 w-3.5 shrink-0" />
        <span>
          {t.wildlifeInstagram}: {t.wildlifeHandle}
        </span>
      </a>
      <a
        href={CREATOR_SOCIALS.contactTelHref}
        aria-label={t.callContactAria}
        className={linkClass}
      >
        <Phone className="h-3.5 w-3.5 shrink-0" />
        <span className="tabular-nums">
          {t.contactLabel}: {t.phoneDisplay}
        </span>
      </a>
    </div>
  );
};

export const ContactUsSection: React.FC<{
  t: TranslationDictionary['contactUs'];
  projectBy: string;
}> = ({ t, projectBy }) => {
  return (
    <section
      aria-labelledby="contact-us-heading"
      className="rounded-3xl bg-white p-6 sm:p-7 border border-[#252C28]/10 shadow-sm space-y-5"
    >
      <div className="space-y-1.5">
        <p className="text-xs font-semibold tracking-wide text-[#B69A55]">{projectBy}</p>
        <h2
          id="contact-us-heading"
          className="font-editorial text-2xl font-semibold text-[#103426]"
        >
          {t.title}
        </h2>
        <p className="text-sm text-[#252C28]/80 leading-relaxed max-w-2xl">{t.intro}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        <a
          href={CREATOR_SOCIALS.contactPageInstagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.instagramAria}
          className="group rounded-2xl bg-[#F6F3E9] p-4 sm:p-5 border border-[#B69A55]/35 hover:border-[#174B35] hover:bg-[#DCE7DA]/35 transition-colors flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="h-11 w-11 rounded-xl bg-[#DCE7DA] text-[#174B35] flex items-center justify-center shrink-0">
              <Instagram className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#252C28]/70">{t.instagramLabel}</p>
              <p className="mt-0.5 text-sm sm:text-base font-semibold text-[#103426] truncate">
                {t.instagramHandle}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#174B35]">{t.visitProfile}</p>
            </div>
          </div>
          <ExternalLink className="h-4 w-4 text-[#174B35] shrink-0 opacity-75 group-hover:opacity-100 transition-opacity" />
        </a>

        <a
          href={CREATOR_SOCIALS.contactTelHref}
          aria-label={t.callAria}
          className="group rounded-2xl bg-[#174B35] p-4 sm:p-5 border border-[#103426] text-white hover:bg-[#103426] transition-colors flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="h-11 w-11 rounded-xl bg-white/15 text-[#F6F3E9] flex items-center justify-center shrink-0">
              <Phone className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#DCE7DA]">{t.phoneLabel}</p>
              <p className="mt-0.5 text-sm sm:text-base font-mono font-bold tabular-nums text-white truncate">
                {t.phoneDisplay}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#B69A55]">{t.tapToCall}</p>
            </div>
          </div>
          <Phone className="h-4 w-4 text-[#B69A55] shrink-0 opacity-90 group-hover:opacity-100 transition-opacity" />
        </a>
      </div>
    </section>
  );
};

export const CreatorSocialCard: React.FC<{
  t: TranslationDictionary['socials'];
  projectBy: string;
}> = ({ t, projectBy }) => {
  return (
    <section className="rounded-2xl bg-white p-6 border border-[#252C28]/10 space-y-4">
      <div className="space-y-1">
        <p className="text-xs font-semibold text-[#B69A55]">{projectBy}</p>
        <h2 className="font-editorial text-xl font-semibold text-[#103426]">{t.sectionTitle}</h2>
        <p className="text-xs sm:text-sm text-[#252C28]/75 leading-relaxed">
          {t.sectionSubtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <a
          href={CREATOR_SOCIALS.personalInstagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-[#F6F3E9] p-4 border border-[#252C28]/10 hover:border-[#174B35]/40 transition-colors flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#252C28]/70">{t.personalInstagram}</p>
            <p className="mt-0.5 text-sm font-semibold text-[#103426] truncate">
              {t.personalHandle}
            </p>
          </div>
          <div className="h-9 w-9 rounded-lg bg-[#DCE7DA]/70 text-[#174B35] flex items-center justify-center shrink-0">
            <Instagram className="h-4 w-4" />
          </div>
        </a>

        <a
          href={CREATOR_SOCIALS.wildlifeInstagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-xl bg-[#F6F3E9] p-4 border border-[#252C28]/10 hover:border-[#174B35]/40 transition-colors flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-[#252C28]/70">{t.wildlifeInstagram}</p>
            <p className="mt-0.5 text-sm font-semibold text-[#103426] truncate">
              {t.wildlifeHandle}
            </p>
          </div>
          <div className="h-9 w-9 rounded-lg bg-[#DCE7DA]/70 text-[#174B35] flex items-center justify-center shrink-0">
            <ExternalLink className="h-4 w-4" />
          </div>
        </a>

        <a
          href={CREATOR_SOCIALS.contactTelHref}
          aria-label={t.callContactAria}
          className="rounded-xl bg-[#174B35] p-4 text-white hover:bg-[#103426] transition-colors flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <p className="text-[11px] text-[#DCE7DA]">{t.contactLabel}</p>
            <p className="mt-0.5 text-sm font-mono font-bold tabular-nums">{t.phoneDisplay}</p>
          </div>
          <div className="h-9 w-9 rounded-lg bg-white/15 flex items-center justify-center shrink-0">
            <Phone className="h-4 w-4" />
          </div>
        </a>
      </div>
    </section>
  );
};
