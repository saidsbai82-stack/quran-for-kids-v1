import React from 'react';

interface KaabaIconProps {
  className?: string;
  isNight?: boolean;
}

export const KaabaIcon: React.FC<KaabaIconProps> = ({ className = 'w-16 h-16', isNight = false }) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Outer Hexagon with Gold Gradient Border */}
      <svg
        viewBox="0 0 100 115"
        className="w-full h-full drop-shadow-md transition-transform group-hover:scale-105"
      >
        <defs>
          <linearGradient id={`goldGrad-${isNight ? 'dark' : 'light'}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F9E29D" />
            <stop offset="35%" stopColor="#D4AF37" />
            <stop offset="70%" stopColor="#AA7A1E" />
            <stop offset="100%" stopColor="#F5D061" />
          </linearGradient>

          <linearGradient id={`bgGrad-${isNight ? 'dark' : 'light'}`} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isNight ? '#0B1D28' : '#0B2B39'} />
            <stop offset="100%" stopColor={isNight ? '#051017' : '#071822'} />
          </linearGradient>

          <filter id="softGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Hexagon Gold Stroke */}
        <polygon
          points="50,4 95,28 95,86 50,111 5,86 5,28"
          fill="none"
          stroke={`url(#goldGrad-${isNight ? 'dark' : 'light'})`}
          strokeWidth="6"
          strokeLinejoin="round"
        />

        {/* Hexagon Body Background */}
        <polygon
          points="50,7 91,30 91,84 50,107 9,84 9,30"
          fill={`url(#bgGrad-${isNight ? 'dark' : 'light'})`}
        />

        {/* Stylized Holy Kaaba Cube */}
        <g transform="translate(18, 25)">
          {/* Shadow underneath */}
          <ellipse cx="32" cy="56" rx="26" ry="6" fill="#000" opacity="0.35" />

          {/* Kaaba Main Left/Front Face */}
          <polygon
            points="12,18 36,10 36,50 12,58"
            fill="#1E232A"
          />

          {/* Kaaba Right Face */}
          <polygon
            points="36,10 54,17 54,48 36,50"
            fill="#15191E"
          />

          {/* Kaaba Top Roof */}
          <polygon
            points="12,18 32,8 54,17 36,10"
            fill="#2A303A"
          />

          {/* Golden Kiswa Belt (Hizam) - Left side */}
          <polygon
            points="12,23 36,15 36,22 12,30"
            fill={`url(#goldGrad-${isNight ? 'dark' : 'light'})`}
          />
          {/* Golden Kiswa Belt - Right side */}
          <polygon
            points="36,15 54,21 54,27 36,22"
            fill={`url(#goldGrad-${isNight ? 'dark' : 'light'})`}
          />

          {/* Belt calligraphic line accents */}
          <line x1="16" y1="26" x2="33" y2="19" stroke="#5C4308" strokeWidth="0.8" />
          <line x1="39" y1="19" x2="51" y2="24" stroke="#5C4308" strokeWidth="0.8" />

          {/* Golden Door (Bab al-Kaaba) on the left side */}
          <polygon
            points="18,34 26,31 26,48 18,51"
            fill={`url(#goldGrad-${isNight ? 'dark' : 'light'})`}
          />
          {/* Door panel inner detail */}
          <line x1="22" y1="32.5" x2="22" y2="49.5" stroke="#5C4308" strokeWidth="0.7" />

          {/* Golden Mizab (Drainage Spout) on roof */}
          <polygon
            points="24,14 28,12 28,14 24,16"
            fill="#FFE082"
          />

          {/* Holy Light subtle rays */}
          <circle cx="32" cy="22" r="14" fill="#FFF" opacity="0.08" />
        </g>
      </svg>
    </div>
  );
};
