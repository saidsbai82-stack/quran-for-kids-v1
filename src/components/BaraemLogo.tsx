import React from 'react';

interface BaraemLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showText?: boolean;
  isNightMode?: boolean;
  className?: string;
}

/**
 * شِعَار بَرَاعِم (Baraem / Brotes Logo)
 * رمز يعبر عن البراعم الناشئة في رحاب القرآن الكريم:
 * - ورقتان نضرتان (برعم أخضر زمردي يافع) تنموان من قلب المصحف الشريف
 * - المصحف المفتوح بأنوار ذهبية
 * - النجمة المغربية الإسلامية الثمانية
 * - هالة نورانية مشرقة
 */
export const BaraemLogo: React.FC<BaraemLogoProps> = ({
  size = 'md',
  showText = false,
  isNightMode = false,
  className = ''
}) => {
  const sizeMap = {
    sm: { box: 'w-9 h-9', icon: 36, font: 'text-xs' },
    md: { box: 'w-14 h-14 sm:w-16 sm:h-16', icon: 64, font: 'text-sm' },
    lg: { box: 'w-20 h-20 sm:w-24 sm:h-24', icon: 96, font: 'text-base' },
    xl: { box: 'w-28 h-28 sm:w-32 sm:h-32', icon: 128, font: 'text-lg' }
  };

  const { box, icon } = sizeMap[size];

  return (
    <div className={`inline-flex flex-col items-center justify-center gap-2 ${className}`}>
      {/* SVG Vector Emblem */}
      <div className={`relative ${box} flex items-center justify-center shrink-0`}>
        <svg
          width={icon}
          height={icon}
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-md select-none transition-transform duration-300 hover:scale-105"
        >
          <defs>
            {/* Background Emerald Radial Gradient */}
            <radialGradient id="emeraldBg" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#0E654F" />
              <stop offset="60%" stopColor="#083E30" />
              <stop offset="100%" stopColor="#04231B" />
            </radialGradient>

            {/* Radiant Gold Gradient */}
            <linearGradient id="goldSheen" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE68A" />
              <stop offset="35%" stopColor="#F59E0B" />
              <stop offset="70%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>

            {/* Sprout Fresh Green Gradient (البرعم النضر) */}
            <linearGradient id="sproutGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="50%" stopColor="#34D399" />
              <stop offset="100%" stopColor="#A7F3D0" />
            </linearGradient>

            {/* Secondary Sprout Accent */}
            <linearGradient id="sproutGradGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="60%" stopColor="#84CC16" />
              <stop offset="100%" stopColor="#15803D" />
            </linearGradient>

            {/* Holy Pages Ivory Gradient */}
            <linearGradient id="pageIvory" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="75%" stopColor="#FEF3C7" />
              <stop offset="100%" stopColor="#FDE68A" />
            </linearGradient>

            {/* Glowing Aura filter */}
            <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* 1. Islamic 8-Pointed Star (Khatim / Moroccan Star) Background Ring */}
          <g transform="translate(60, 60)">
            {/* Square 1 */}
            <rect
              x="-53"
              y="-53"
              width="106"
              height="106"
              rx="18"
              fill="url(#goldSheen)"
              opacity="0.9"
            />
            {/* Square 2 (Rotated 45deg) */}
            <rect
              x="-53"
              y="-53"
              width="106"
              height="106"
              rx="18"
              transform="rotate(45)"
              fill="url(#goldSheen)"
              opacity="0.9"
            />
            {/* Inner Emerald Medallion Circle */}
            <circle cx="0" cy="0" r="48" fill="url(#emeraldBg)" />
            {/* Inner Golden Bezel Ring */}
            <circle
              cx="0"
              cy="0"
              r="45"
              fill="none"
              stroke="url(#goldSheen)"
              strokeWidth="1.5"
              strokeDasharray="4 2"
              opacity="0.8"
            />
          </g>

          {/* 2. Rays of Light (أنوار القرآن) */}
          <g opacity="0.35" stroke="#FDE68A" strokeWidth="1" strokeLinecap="round">
            <line x1="60" y1="20" x2="60" y2="27" />
            <line x1="40" y1="24" x2="44" y2="30" />
            <line x1="80" y1="24" x2="76" y2="30" />
            <line x1="26" y1="36" x2="32" y2="40" />
            <line x1="94" y1="36" x2="88" y2="40" />
          </g>

          {/* 3. The Holy Quran (المصحف الشريف المفتوح) */}
          <g id="openQuran">
            {/* Wooden Rahlah (Book Stand Base) */}
            <path
              d="M38 88 L52 76 L60 81 L68 76 L82 88 L75 92 L60 84 L45 92 Z"
              fill="#78350F"
              stroke="#B45309"
              strokeWidth="1"
            />
            <path
              d="M48 85 L60 77 L72 85"
              fill="none"
              stroke="url(#goldSheen)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />

            {/* Left Page */}
            <path
              d="M60 76 C52 74 38 71 30 74 C28 75 27 60 27 52 C35 50 49 53 60 57 Z"
              fill="url(#pageIvory)"
              stroke="url(#goldSheen)"
              strokeWidth="1.2"
            />
            {/* Left Page Text Lines */}
            <path
              d="M34 57 C41 55 49 57 54 59 M33 63 C40 61 48 63 54 65 M35 69 C41 68 47 69 53 71"
              stroke="#D97706"
              strokeWidth="0.8"
              strokeLinecap="round"
              opacity="0.7"
            />

            {/* Right Page */}
            <path
              d="M60 76 C68 74 82 71 90 74 C92 75 93 60 93 52 C85 50 71 53 60 57 Z"
              fill="url(#pageIvory)"
              stroke="url(#goldSheen)"
              strokeWidth="1.2"
            />
            {/* Right Page Text Lines */}
            <path
              d="M66 59 C71 57 79 55 86 57 M66 65 C72 63 80 61 87 63 M67 71 C73 69 79 68 85 69"
              stroke="#D97706"
              strokeWidth="0.8"
              strokeLinecap="round"
              opacity="0.7"
            />

            {/* Book Spine Center Glow */}
            <ellipse cx="60" cy="66" rx="2.5" ry="10" fill="url(#goldSheen)" opacity="0.6" />
          </g>

          {/* 4. The Sprout of Baraem (برعم نضر ومبارك ينبثق من قلب المصحف) */}
          <g id="sprout" filter="url(#goldGlow)">
            {/* Main Sprout Stem */}
            <path
              d="M60 66 C60 56 60 44 60 38"
              stroke="url(#sproutGrad)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />

            {/* Left Tender Leaf (الورقة الأولى للبرعم) */}
            <path
              d="M60 50 C51 47 43 38 45 28 C55 29 58 40 60 48 Z"
              fill="url(#sproutGrad)"
              stroke="#A7F3D0"
              strokeWidth="0.8"
            />
            {/* Leaf Vein */}
            <path
              d="M51 44 C50 37 47 32 46 29"
              stroke="#047857"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* Right Tender Leaf (الورقة الثانية للبرعم) */}
            <path
              d="M60 46 C69 42 77 34 75 24 C65 25 62 36 60 44 Z"
              fill="url(#sproutGradGold)"
              stroke="#FDE047"
              strokeWidth="0.8"
            />
            {/* Leaf Vein */}
            <path
              d="M69 40 C70 34 73 29 74 25"
              stroke="#15803D"
              strokeWidth="0.7"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* Top Bud Tip (رأس البرعم النامي بنور) */}
            <circle cx="60" cy="36" r="3.2" fill="#FDE047" />
            <circle cx="60" cy="36" r="1.8" fill="#FFFFFF" />

            {/* Sparkle Stars of Learning (نجوم ونفحات علم) */}
            {/* Top Star */}
            <polygon
              points="60,18 61.5,22 65.5,23.5 61.5,25 60,29 58.5,25 54.5,23.5 58.5,22"
              fill="#FDE68A"
            />
            {/* Left Small Star */}
            <circle cx="38" cy="34" r="1.5" fill="#FDE68A" opacity="0.9" />
            {/* Right Small Star */}
            <circle cx="82" cy="30" r="1.8" fill="#FDE68A" opacity="0.9" />
          </g>

          {/* 5. Bottom Ribbon Arc / Banner Accent */}
          <path
            d="M32 98 Q60 106 88 98"
            fill="none"
            stroke="url(#goldSheen)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Optional Typography Text */}
      {showText && (
        <div className="text-center">
          <div className="flex items-center justify-center gap-1.5 font-serif font-black text-base sm:text-lg text-emerald-900 dark:text-amber-300">
            <span>بَرَاعِم</span>
            <span className="text-amber-500 text-xs sm:text-sm">🌱</span>
          </div>
          <div className="text-[10px] sm:text-xs font-bold tracking-wider text-amber-700 dark:text-amber-400/90 uppercase font-sans">
            Learn with Brotes
          </div>
        </div>
      )}
    </div>
  );
};
