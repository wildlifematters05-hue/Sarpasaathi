import React from 'react';

export interface BrandLogoProps {
  variant?: 'primary' | 'compact' | 'mono' | 'dark';
  showTagline?: boolean;
  taglineText?: string;
  className?: string;
}

const SNAKE_EMBLEM_SRC = '/src/assets/images/sarpasaathi_snake_logo_1795693436390.jpg';

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'primary',
  showTagline = false,
  taglineText = 'Coexistence Begins with Understanding.',
  className = '',
}) => {
  const isDark = variant === 'dark';
  const isMono = variant === 'mono';

  const wordmarkColor = isDark ? 'text-[#F6F3E9]' : isMono ? 'text-[#252C28]' : 'text-[#103426]';
  const wordmarkAccent = isDark ? 'text-[#DCE7DA]' : isMono ? 'text-[#252C28]' : 'text-[#174B35]';
  const taglineColor = isDark ? 'text-[#DCE7DA]/85' : 'text-[#252C28]/70';

  const monoMark = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={variant === 'compact' ? 'h-9 w-9 shrink-0' : 'h-10 w-10 shrink-0'}
    >
      <circle cx="32" cy="32" r="29" stroke="currentColor" strokeWidth="2.2" />
      <path
        d="M36.5 17.2C39.2 17.2 41.8 18.8 42.5 21.1C43.1 23 41.7 25 39.4 25.5C37.2 26 35.5 25.4 34.4 26.8C32.4 29.2 34.8 32 38.6 34.2C43.2 36.8 45.6 40.6 43.2 44.8C40.8 49 33.8 50.6 26.8 48.8C22.8 47.8 20.6 45.4 21.5 43.4C22.2 41.9 24.4 42.2 27.6 43.2C32.4 44.7 36.8 43.9 37.6 41.6C38.4 39.4 35.5 37.4 31.8 35.2C27.2 32.5 25.2 28.2 27.8 23.8C29.6 20.6 33.1 17.2 36.5 17.2Z"
        fill="currentColor"
      />
      <path
        d="M27.5 14C20 19.5 16.5 27.5 17.5 35.5C18.5 42.5 23.5 47.5 30 49.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );

  const emblemMark = isMono ? (
    monoMark
  ) : (
    <span
      className={`relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-[#0F3623] border ${
        isDark ? 'border-[#B69A55]/60' : 'border-[#B69A55]/50'
      } ${variant === 'compact' ? 'h-9 w-9' : showTagline ? 'h-12 w-12' : 'h-10 w-10'}`}
    >
      <img
        src={SNAKE_EMBLEM_SRC}
        alt="SarpaSaathi botanical serpent emblem"
        referrerPolicy="no-referrer"
        className="h-full w-full object-cover scale-[1.38]"
      />
    </span>
  );

  if (variant === 'compact') {
    return <span className={`inline-flex items-center ${className}`}>{emblemMark}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {emblemMark}
      <span className="flex flex-col leading-tight">
        <span className={`font-editorial text-xl font-semibold tracking-tight whitespace-nowrap ${wordmarkColor}`}>
          Sarpa<span className={wordmarkAccent}>Saathi</span>
        </span>
        {showTagline && (
          <span className={`text-xs font-normal ${taglineColor}`}>{taglineText}</span>
        )}
      </span>
    </span>
  );
};
