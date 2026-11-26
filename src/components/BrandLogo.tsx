import React from 'react';

export interface BrandLogoProps {
  variant?: 'primary' | 'compact' | 'mono' | 'dark';
  showTagline?: boolean;
  taglineText?: string;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'primary',
  showTagline = false,
  taglineText = 'Coexistence Begins with Understanding.',
  className = '',
}) => {
  const isDark = variant === 'dark';
  const isMono = variant === 'mono';

  const emblemBg = isMono ? 'currentColor' : isDark ? '#103426' : '#174B35';
  const ringStroke = isMono ? '#FFFFFF' : '#B69A55';
  const serpentFill = isMono ? '#FFFFFF' : '#F6F3E9';
  const headFill = isMono ? 'currentColor' : isDark ? '#174B35' : '#103426';
  const wordmarkColor = isDark ? 'text-[#F6F3E9]' : isMono ? 'text-[#252C28]' : 'text-[#103426]';
  const taglineColor = isDark ? 'text-[#DCE7DA]' : 'text-[#252C28]/70';

  const svgMark = (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={variant === 'compact' ? 'h-9 w-9 shrink-0' : 'h-10 w-10 shrink-0'}
    >
      <rect width="64" height="64" rx="16" fill={emblemBg} />
      <circle cx="32" cy="32" r="24.5" stroke={ringStroke} strokeWidth="1.25" strokeOpacity="0.6" />
      {/* Botanical sal leaf frame */}
      <path
        d="M32 12C39 16.5 43.5 23.5 43.5 31.8C43.5 39.8 38.5 46.2 32 50.5C25.5 46.2 20.5 39.8 20.5 31.8C20.5 23.5 25 16.5 32 12Z"
        stroke={ringStroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
        fill={isDark ? '#174B35' : isMono ? 'none' : '#103426'}
        fillOpacity={isMono ? 0 : 0.7}
      />
      {/* Calm cobra-inspired hood silhouette & flowing curve (closed mouth, non-aggressive) */}
      <path
        d="M32 18.2C27.8 18.2 24.8 22 24.8 26.8C24.8 30.2 26.8 33 29.2 34.2C30.4 34.8 31.2 36 31.2 37.2C31.2 39.2 29 40.8 27.2 42.8C25.8 44.5 26.8 47 29.8 47.5C33 48 36.8 46.5 37 43.8C37.2 40.8 33.8 39.8 33.2 37.2C33 35.8 33.8 34.8 34.8 34.2C37.2 33 39.2 30.2 39.2 26.8C39.2 22 36.2 18.2 32 18.2Z"
        fill={serpentFill}
      />
      {/* Peaceful head & subtle eye dots */}
      <ellipse cx="32" cy="22.5" rx="3" ry="2.6" fill={headFill} />
      <circle cx="30.8" cy="22.2" r="0.6" fill={serpentFill} />
      <circle cx="33.2" cy="22.2" r="0.6" fill={serpentFill} />
      {/* Subtle spectacle mark */}
      <path
        d="M29 28C30 29 31 29 32 28.2C33 29 34 29 35 28"
        stroke={ringStroke}
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );

  if (variant === 'compact') {
    return <span className={`inline-flex items-center ${className}`}>{svgMark}</span>;
  }

  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      {svgMark}
      <span className="flex flex-col leading-tight">
        <span className={`font-editorial text-xl font-semibold tracking-tight whitespace-nowrap ${wordmarkColor}`}>
          SarpaSaathi
        </span>
        {showTagline && (
          <span className={`text-xs font-normal ${taglineColor}`}>{taglineText}</span>
        )}
      </span>
    </span>
  );
};
