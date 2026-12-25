import React, { useState } from 'react';
import { X, Volume2, Sparkles, Lock, CheckCircle2, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BADGES } from '../data/arabicData';
import { sound, PRAISE_LIBRARY, PraisePhrase } from '../utils/audio';

interface RewardsModalProps {
  isOpen: boolean;
  onClose: () => void;
  starsCount: number;
}

export const RewardsModal: React.FC<RewardsModalProps> = ({
  isOpen,
  onClose,
  starsCount
}) => {
  const [playingPhraseId, setPlayingPhraseId] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCelebrate = () => {
    sound.praiseChildBilingual();
    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 }
    });
  };

  const handlePlayPraise = (phrase: PraisePhrase) => {
    setPlayingPhraseId(phrase.id);
    sound.praiseChildBilingual(phrase, () => {
      setPlayingPhraseId(null);
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl border-2 border-amber-300 overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-2xl">
              🏆
            </div>
            <div>
              <h3 className="text-xl font-black">
                لَوْحَةُ الأَوْسِمَةِ وَالمُكَافَآتِ
              </h3>
              <div className="text-xs text-amber-100 font-bold">
                Recompensas y Frases de Ánimo (Árabe - Español)
              </div>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playSound('click');
              onClose();
            }}
            className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Total Score Banner */}
        <div className="p-5 bg-amber-50/70 border-b border-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="text-4xl">🌟</div>
            <div>
              <div className="text-xs font-bold text-slate-500">مَجْمُوعُ النُّجُومِ (Total Estrellas)</div>
              <div className="text-3xl font-black text-amber-900 tabular-nums">
                {starsCount} <span className="text-base font-bold text-amber-700">نَجْمَة</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleCelebrate}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white text-xs font-black flex items-center gap-1.5 shadow-xs cursor-pointer active:scale-95 transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>احْتَفِلْ بِإِنْجَازِكَ! 🎊</span>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          
          {/* Audio Library of Praise Phrases (Arabic & Spanish) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                <Volume2 className="w-4 h-4 text-amber-600" />
                <span>مَكْتَبَةُ عِبَارَاتِ التَّشْجِيعِ (Biblioteca de Audios de Ánimo):</span>
              </div>
              <span className="text-[11px] text-amber-700 font-bold">عربي + إسباني 🔊</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PRAISE_LIBRARY.map((phrase) => {
                const isPlaying = playingPhraseId === phrase.id;
                return (
                  <button
                    key={phrase.id}
                    onClick={() => handlePlayPraise(phrase)}
                    className={`p-3 rounded-2xl border text-right transition-all cursor-pointer flex items-center justify-between gap-2 ${
                      isPlaying
                        ? 'bg-amber-100 border-amber-400 ring-2 ring-amber-300 shadow-xs'
                        : 'bg-amber-50/50 hover:bg-amber-100/70 border-amber-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl">{phrase.emoji}</span>
                      <div>
                        <div className="text-sm font-black text-slate-800">{phrase.arabic}</div>
                        <div className="text-xs font-bold text-amber-800">{phrase.spanish}</div>
                      </div>
                    </div>
                    <div className={`p-2 rounded-xl shrink-0 ${isPlaying ? 'bg-amber-500 text-white animate-pulse' : 'bg-white text-slate-500'}`}>
                      <Volume2 className="w-4 h-4" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Badges Grid */}
          <div className="space-y-3 pt-2">
            <div className="text-xs font-black text-slate-800">
              أَوْسِمَتُكَ المُمَيَّزَةُ (Insignias de Logro):
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {BADGES.map((badge) => {
                const isUnlocked = starsCount >= badge.requiredStars;
                return (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-2xl border transition-all flex items-start gap-3 ${
                      isUnlocked
                        ? 'bg-white border-amber-300 shadow-xs ring-1 ring-amber-200'
                        : 'bg-slate-50 border-slate-200 opacity-60'
                    }`}
                  >
                    <div className="text-3xl p-2 rounded-xl bg-amber-100/60 shrink-0">
                      {badge.icon}
                    </div>

                    <div className="space-y-1 flex-1">
                      <div className="flex items-center justify-between">
                        <div>
                          <h4 className="text-sm font-black text-slate-900">{badge.title}</h4>
                          <span className="text-[11px] font-bold text-amber-700">{badge.titleEs}</span>
                        </div>
                        {isUnlocked ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        ) : (
                          <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        )}
                      </div>
                      <p className="text-xs text-slate-500 leading-snug">{badge.description}</p>
                      <div className="text-[11px] font-bold text-amber-700 pt-1">
                        {isUnlocked ? '¡Completado! مُكْتَمَل ✅' : `Requiere ${badge.requiredStars} estrellas (${badge.requiredStars} نُجُوم)`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end">
          <button
            onClick={() => {
              sound.playSound('click');
              onClose();
            }}
            className="px-5 py-2 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold cursor-pointer transition-colors"
          >
            إِغْلاَق (Cerrar)
          </button>
        </div>

      </div>
    </div>
  );
};
