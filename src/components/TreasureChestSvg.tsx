import React from 'react';

interface MedalStarSvgProps {
  variant: 'silver' | 'gold';
  className?: string;
  dimmed?: boolean;
}

export const MedalStarSvg: React.FC<MedalStarSvgProps> = ({
  variant,
  className = 'w-10 h-10',
  dimmed = false
}) => {
  const gradId = variant === 'gold' ? 'medal-gold-grad' : 'medal-silver-grad';
  const strokeColor = variant === 'gold' ? '#B45309' : '#64748B';
  const innerHighlight = variant === 'gold' ? '#FEF9C3' : '#FFFFFF';
  const sparkleColor = variant === 'gold' ? '#FDE047' : '#E2E8F0';

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${dimmed ? 'opacity-30 grayscale' : 'drop-shadow-sm'}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="medal-silver-grad" x1="12" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F8FAFC" />
          <stop offset="45%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <linearGradient id="medal-gold-grad" x1="12" y1="8" x2="54" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#FACC15" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {!dimmed && (
        <>
          <circle cx="12" cy="14" r="2" fill={sparkleColor} />
          <circle cx="54" cy="18" r="2.2" fill={sparkleColor} />
          <path d="M51 48L52.2 50.8L55 52L52.2 53.2L51 56L49.8 53.2L47 52L49.8 50.8L51 48Z" fill={sparkleColor} />
        </>
      )}

      <path
        d="M32 6L39.4 21.1L56 23.5L44 35.2L46.8 51.7L32 43.9L17.2 51.7L20 35.2L8 23.5L24.6 21.1L32 6Z"
        fill={`url(#${gradId})`}
        stroke={strokeColor}
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 13.5L36.8 23.3L47.6 24.8L39.8 32.4L41.6 43.1L32 38L22.4 43.1L24.2 32.4L16.4 24.8L27.2 23.3L32 13.5Z"
        fill={innerHighlight}
        fillOpacity="0.45"
      />
    </svg>
  );
};

interface TreasureChestSvgProps {
  state: 'locked' | 'ready' | 'opened';
  variant: 'silver' | 'gold';
  className?: string;
}

export const TreasureChestSvg: React.FC<TreasureChestSvgProps> = ({
  state,
  variant,
  className = 'w-16 h-16'
}) => {
  const isGold = variant === 'gold';
  const trimLight = isGold ? '#FDE047' : '#F1F5F9';
  const trimMid = isGold ? '#F59E0B' : '#CBD5E1';
  const trimDark = isGold ? '#B45309' : '#64748B';
  const woodTop = isGold ? '#92400E' : '#78350F';
  const woodBody = isGold ? '#B45309' : '#92400E';
  const woodDark = '#451A03';
  const glowColor = isGold ? '#FDE047' : '#E2E8F0';

  if (state === 'opened') {
    return (
      <svg
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={`open-glow-${variant}`} cx="50%" cy="45%" r="50%">
            <stop offset="0%" stopColor={glowColor} stopOpacity="0.85" />
            <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Radiant light behind star */}
        <circle cx="40" cy="30" r="24" fill={`url(#open-glow-${variant})`} />

        {/* Tilted Open Lid */}
        <path
          d="M14 34C14 23 24 16 40 16C56 16 66 23 66 34H14Z"
          fill={woodTop}
          stroke={woodDark}
          strokeWidth="2.5"
        />
        <path d="M25 18V34M55 18V34" stroke={trimMid} strokeWidth="4" />

        {/* Glowing Interior */}
        <ellipse cx="40" cy="40" rx="24" ry="7" fill={trimLight} opacity="0.9" />

        {/* Rising Reward Star */}
        <g transform="translate(22, 6) scale(0.56)">
          <MedalStarSvg variant={variant} className="w-16 h-16" />
        </g>

        {/* Chest Base */}
        <rect x="13" y="40" width="54" height="28" rx="6" fill={woodBody} stroke={woodDark} strokeWidth="2.5" />
        <rect x="23" y="40" width="5" height="28" fill={trimMid} />
        <rect x="52" y="40" width="5" height="28" fill={trimMid} />
        <rect x="13" y="40" width="54" height="5" rx="2" fill={trimLight} stroke={trimDark} strokeWidth="1.5" />

        {/* Open Clasp */}
        <rect x="35" y="41" width="10" height="10" rx="3" fill={trimLight} stroke={trimDark} strokeWidth="2" />
      </svg>
    );
  }

  const isReady = state === 'ready';

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ready Glow Aura */}
      {isReady && (
        <circle cx="40" cy="42" r="32" fill={glowColor} opacity="0.22" />
      )}

      {/* Shadow */}
      <ellipse cx="40" cy="69" rx="24" ry="4" fill="#000000" opacity="0.14" />

      {/* Closed Lid */}
      <path
        d={isReady ? 'M14 40C14 26 24 19 40 19C56 19 66 26 66 40H14Z' : 'M14 42C14 28 24 21 40 21C56 21 66 28 66 42H14Z'}
        fill={woodTop}
        stroke={woodDark}
        strokeWidth="2.5"
      />
      {/* Metallic Lid Bands */}
      <path
        d={isReady ? 'M25 21V40M55 21V40' : 'M25 23V42M55 23V42'}
        stroke={trimMid}
        strokeWidth="4.5"
      />

      {/* Light Beam Peeking Through Seam When Ready */}
      {isReady && (
        <rect x="15" y="40" width="50" height="4" rx="2" fill={glowColor} />
      )}

      {/* Chest Body */}
      <rect x="13" y="42" width="54" height="25" rx="6" fill={woodBody} stroke={woodDark} strokeWidth="2.5" />
      <rect x="23" y="42" width="5" height="25" fill={trimMid} />
      <rect x="52" y="42" width="5" height="25" fill={trimMid} />

      {/* Rim Trim */}
      <rect x="12" y="40" width="56" height="5" rx="2.5" fill={trimLight} stroke={trimDark} strokeWidth="1.5" />

      {/* Center Lock / Star Emblem */}
      <rect x="34" y="37" width="12" height="14" rx="4" fill={trimLight} stroke={trimDark} strokeWidth="2" />
      {state === 'locked' ? (
        <>
          <circle cx="40" cy="43" r="2" fill={woodDark} />
          <path d="M39 44L38.5 48H41.5L41 44H39Z" fill={woodDark} />
        </>
      ) : (
        <path
          d="M40 39.5L41.4 42.3L44.5 42.7L42.2 44.9L42.8 48L40 46.5L37.2 48L37.8 44.9L35.5 42.7L38.6 42.3L40 39.5Z"
          fill={isGold ? '#D97706' : '#475569'}
        />
      )}

      {/* Extra Ready Sparkles */}
      {isReady && (
        <>
          <path d="M14 20L15.5 23.5L19 25L15.5 26.5L14 30L12.5 26.5L9 25L12.5 23.5L14 20Z" fill={glowColor} />
          <path d="M66 17L67.5 20.5L71 22L67.5 23.5L66 27L64.5 23.5L61 22L64.5 20.5L66 17Z" fill={glowColor} />
        </>
      )}
    </svg>
  );
};
