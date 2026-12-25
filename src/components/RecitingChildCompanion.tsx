import React, { useState } from 'react';
import { RECITING_BOY_IMAGE, RECITING_GIRL_IMAGE } from '../assets/companionImages';
import { sound } from '../utils/audio';

interface RecitingChildCompanionProps {
  isPlaying: boolean;
  isNightMode?: boolean;
  defaultGender?: 'boy' | 'girl';
  currentAyahNumber?: number;
  totalAyahs?: number;
}

export const RecitingChildCompanion: React.FC<RecitingChildCompanionProps> = ({
  isPlaying,
  isNightMode = false,
  defaultGender = 'boy',
  currentAyahNumber = 1,
  totalAyahs = 7
}) => {
  const [companionGender, setCompanionGender] = useState<'boy' | 'girl'>(defaultGender);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  const companionImage = companionGender === 'boy' ? RECITING_BOY_IMAGE : RECITING_GIRL_IMAGE;
  const companionName = companionGender === 'boy' ? 'صديقك في الحفظ' : 'صديقتك في الحفظ';

  const handleCompanionClick = () => {
    sound.playSound('pop');
  };

  return (
    <div className="flex flex-col items-center justify-center relative select-none w-full max-w-[260px] sm:max-w-[290px] mx-auto">
      {/* Main Animated Companion Frame */}
      <div
        onClick={handleCompanionClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`relative w-44 h-44 sm:w-52 sm:h-52 rounded-3xl overflow-hidden border-2 sm:border-3 shadow-xl cursor-pointer group transition-all duration-500 ${
          isNightMode
            ? 'border-amber-400/70 bg-slate-950 shadow-amber-500/10'
            : 'border-[#D4AF37] bg-amber-50/50 shadow-emerald-900/15'
        }`}
        title="اضغط لتشجيع الصديق القارئ!"
      >
        {/* Animated Tilawah Recitation Sway Wrapper */}
        <div
          className={`w-full h-full transition-transform duration-700 ${
            isPlaying ? 'animate-recite-sway' : ''
          }`}
          style={{
            transformOrigin: 'bottom center'
          }}
        >
          <img
            src={companionImage}
            alt={companionName}
            className={`w-full h-full object-cover object-top transition-all duration-700 ${
              isPlaying
                ? 'scale-[1.03] filter drop-shadow-[0_0_12px_rgba(245,158,11,0.5)]'
                : 'scale-100'
            }`}
          />
        </div>

        {/* Pulsing Golden Aura on Quran while reciting */}
        {isPlaying && (
          <div className="absolute inset-0 bg-gradient-to-t from-amber-400/20 via-transparent to-transparent pointer-events-none animate-pulse" />
        )}

        {/* Quick gender switcher button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            sound.playSound('click');
            setCompanionGender(prev => prev === 'boy' ? 'girl' : 'boy');
          }}
          className={`absolute top-2 left-2 p-1.5 rounded-full border shadow-sm text-xs cursor-pointer transition-transform hover:scale-110 active:scale-95 ${
            isNightMode
              ? 'bg-slate-900/90 border-amber-400/50 text-amber-300'
              : 'bg-white/90 border-[#D4AF37] text-stone-800'
          }`}
          title={companionGender === 'boy' ? 'التبديل إلى البنت القارئة' : 'التبديل إلى الولد القارئ'}
        >
          {companionGender === 'boy' ? '👦' : '👧'}
        </button>
      </div>

      <style>{`
        @keyframes reciteSway {
          0%, 100% {
            transform: rotate(0deg) translateY(0px) scale(1);
          }
          25% {
            transform: rotate(-1.2deg) translateY(-2px) scale(1.008);
          }
          50% {
            transform: rotate(0.4deg) translateY(0px) scale(1.002);
          }
          75% {
            transform: rotate(1.4deg) translateY(-2.5px) scale(1.01);
          }
        }
        .animate-recite-sway {
          animation: reciteSway 2.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
