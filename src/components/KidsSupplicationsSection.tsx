import React, { useState } from 'react';
import {
  BookOpen,
  Volume2,
  VolumeX,
  Sparkles,
  CheckCircle2,
  Heart,
  Share2,
  RotateCcw,
  Star,
  Check,
  ChevronRight,
  ChevronLeft,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SupplicationItem, KIDS_SUPPLICATIONS } from '../data/kidsSupplications';
import { QuranSettings, QURAN_FONT_FAMILIES } from '../types/settings';
import { AppLanguage, getTranslation } from '../utils/i18n';
import { sound } from '../utils/audio';

interface KidsSupplicationsSectionProps {
  isNightMode?: boolean;
  currentLang: AppLanguage;
  settings: QuranSettings;
  onEarnStar: () => void;
}

const MEMORIZED_DUAA_STORAGE_KEY = 'quran_memorized_kids_duaa_ids';

export const KidsSupplicationsSection: React.FC<KidsSupplicationsSectionProps> = ({
  isNightMode = false,
  currentLang,
  settings,
  onEarnStar,
}) => {
  const isNight = isNightMode;
  const isRTL = currentLang === 'ar';

  const [activeCategory, setActiveCategory] = useState<'all' | 'daily' | 'quran' | 'mosque' | 'parents_knowledge'>('all');
  const [playingDuaaId, setPlayingDuaaId] = useState<string | null>(null);
  const [selectedPracticeDuaa, setSelectedPracticeDuaa] = useState<SupplicationItem | null>(null);
  const [practiceCount, setPracticeCount] = useState<number>(1);

  // Memorized du'aa IDs
  const [memorizedDuaaIds, setMemorizedDuaaIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(MEMORIZED_DUAA_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const selectedFontMeta = QURAN_FONT_FAMILIES.find(f => f.id === settings.fontFamily) || QURAN_FONT_FAMILIES[0];

  const handleToggleMemorizedDuaa = (duaaId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const updated = memorizedDuaaIds.includes(duaaId)
      ? memorizedDuaaIds.filter(id => id !== duaaId)
      : [...memorizedDuaaIds, duaaId];

    setMemorizedDuaaIds(updated);
    try {
      localStorage.setItem(MEMORIZED_DUAA_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    if (!memorizedDuaaIds.includes(duaaId)) {
      sound.playSound('fanfare');
      sound.praiseChildBilingual();
      confetti({
        particleCount: 75,
        spread: 60,
        origin: { y: 0.7 }
      });
      onEarnStar();
    } else {
      sound.playSound('click');
    }
  };

  const handlePlayAudio = (duaa: SupplicationItem, e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (playingDuaaId === duaa.id) {
      sound.stopAudio();
      setPlayingDuaaId(null);
      return;
    }

    sound.stopAudio();
    setPlayingDuaaId(duaa.id);
    sound.playSound('click');

    sound.speakArabic(duaa.arabicText, () => {
      setPlayingDuaaId(null);
    });
  };

  const filteredDuaa = activeCategory === 'all'
    ? KIDS_SUPPLICATIONS
    : KIDS_SUPPLICATIONS.filter(d => d.category === activeCategory);

  const getLocalizedTitle = (d: SupplicationItem) => {
    if (currentLang === 'fr') return d.titleFr;
    if (currentLang === 'es') return d.titleEs;
    if (currentLang === 'en') return d.titleEn;
    return d.titleArabic;
  };

  const getLocalizedMeaning = (d: SupplicationItem) => {
    if (currentLang === 'fr') return d.meaningFr;
    if (currentLang === 'es') return d.meaningEs;
    if (currentLang === 'en') return d.meaningEn;
    return null;
  };

  return (
    <section className="w-full pt-8 pb-12 mt-8 border-t-2 border-stone-200/80 dark:border-slate-800/80 relative">
      {/* Decorative Golden Arc Indicator */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <div className="h-0.5 w-12 sm:w-20 bg-gradient-to-r from-transparent via-[#D4AF37] to-amber-500 rounded-full" />
        <div className="px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-700 dark:text-amber-300 font-serif font-black text-xs sm:text-sm flex items-center gap-2">
          <span>🕌</span>
          <span>رَوْضَةُ الأَدْعِيَةِ الْمُبَارَكَةِ</span>
          <span>🌟</span>
        </div>
        <div className="h-0.5 w-12 sm:w-20 bg-gradient-to-l from-transparent via-[#D4AF37] to-amber-500 rounded-full" />
      </div>

      {/* Main Section Header */}
      <div className="text-center max-w-2xl mx-auto px-4 mb-6">
        <h2 className="text-2xl sm:text-3xl font-black font-serif text-emerald-950 dark:text-amber-200 tracking-tight">
          أَدْعِيَةُ وَأَذْكَارُ الْبَطَلِ الصَّغِيرِ
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400 font-bold mt-1.5">
          أدعية نبوية مأثورة سهلة وجميلة يحفظها الطفل مع التكرار والاستماع الصوتي
        </p>

        {/* Counter of Memorized Du'aa */}
        <div className="mt-3 inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-black">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>حَفِظْتَ {memorizedDuaaIds.length} من {KIDS_SUPPLICATIONS.length} دعاءً مباركاً</span>
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex items-center justify-center gap-2 flex-wrap px-4 mb-6">
        {[
          { id: 'all', label: 'جَمِيعُ الأَدْعِيَةِ 🌟' },
          { id: 'quran', label: 'خَتْمُ الْقُرْآنِ 📖' },
          { id: 'daily', label: 'أَدْعِيَةٌ يَوْمِيَّةٌ ☀️' },
          { id: 'parents_knowledge', label: 'الْوَالِدَيْنِ وَالْعِلْمِ ❤️' },
          { id: 'mosque', label: 'الْمَسْجِدُ 🕌' },
        ].map(cat => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id as any);
                sound.playSound('click');
              }}
              className={`px-3 sm:px-4 py-2 rounded-2xl text-xs font-black border transition-all cursor-pointer ${
                isSelected
                  ? 'bg-amber-400 text-stone-950 border-amber-400 shadow-md ring-2 ring-amber-400/30 scale-102'
                  : isNight
                  ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                  : 'bg-white border-stone-200 text-stone-700 hover:border-amber-300'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Supplications Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto px-4">
        {filteredDuaa.map((duaa) => {
          const isMemorized = memorizedDuaaIds.includes(duaa.id);
          const isPlaying = playingDuaaId === duaa.id;
          const localizedMeaning = getLocalizedMeaning(duaa);

          return (
            <div
              key={duaa.id}
              className={`rounded-3xl p-5 sm:p-6 border-2 transition-all flex flex-col justify-between relative shadow-md group hover:shadow-xl ${
                isMemorized
                  ? isNight
                    ? 'bg-gradient-to-br from-emerald-950/60 to-slate-900 border-emerald-400/60'
                    : 'bg-gradient-to-br from-emerald-50/90 to-amber-50/50 border-emerald-500/70'
                  : isNight
                  ? 'bg-slate-900/90 border-amber-400/30 text-slate-100'
                  : 'bg-white border-[#D4AF37]/50 text-stone-900'
              }`}
            >
              {/* Card Top: Emoji, Title, Memorize Check */}
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-2.5">
                    <span className="text-2xl sm:text-3xl p-2 rounded-2xl bg-amber-400/20 border border-amber-400/30 shrink-0">
                      {duaa.emoji}
                    </span>
                    <div>
                      <div className="text-[10px] font-black text-amber-600 dark:text-amber-400 uppercase tracking-wider">
                        {duaa.categoryArabic} · {duaa.source}
                      </div>
                      <h3 className="font-serif font-black text-base sm:text-lg text-emerald-950 dark:text-amber-200">
                        {duaa.titleArabic}
                      </h3>
                      {currentLang !== 'ar' && (
                        <div className="text-xs font-bold text-stone-500 dark:text-slate-400">
                          {getLocalizedTitle(duaa)}
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={(e) => handleToggleMemorizedDuaa(duaa.id, e)}
                    className={`w-9 h-9 rounded-2xl flex items-center justify-center border transition-all cursor-pointer shrink-0 ${
                      isMemorized
                        ? 'bg-emerald-500 text-stone-950 border-emerald-400 shadow-md scale-105'
                        : isNight
                        ? 'bg-slate-800 text-slate-500 border-slate-700 hover:text-amber-300'
                        : 'bg-stone-100 text-stone-400 border-stone-200 hover:text-amber-500'
                    }`}
                    title={isMemorized ? 'تم حفظ الدعاء بنجاح' : 'اضغط لتعليمه كمحفوظ'}
                  >
                    <Check className={`w-4 h-4 stroke-[3] ${isMemorized ? 'text-stone-950' : ''}`} />
                  </button>
                </div>

                {/* Du'aa Arabic Text in Selected Font */}
                <div
                  className={`p-4 rounded-2xl my-3 text-center transition-all ${
                    isNight ? 'bg-slate-950/70 border border-slate-800' : 'bg-stone-50/80 border border-stone-200/80'
                  }`}
                >
                  <p
                    className={`${selectedFontMeta.cssClass} text-lg sm:text-xl md:text-2xl font-bold leading-relaxed ${
                      isNight ? 'text-amber-100' : 'text-[#07382B]'
                    }`}
                  >
                    {duaa.arabicText}
                  </p>
                </div>

                {/* Translation (if non-Arabic) */}
                {localizedMeaning && (
                  <div
                    className={`p-3 rounded-xl text-xs text-left dir-ltr mb-3 border ${
                      isNight ? 'bg-slate-950/40 border-slate-800 text-slate-300' : 'bg-emerald-50/50 border-emerald-100 text-stone-700'
                    }`}
                  >
                    <div className="leading-relaxed font-sans">{localizedMeaning}</div>
                  </div>
                )}

                {/* Virtue / Reminder */}
                <div className="text-[11px] text-stone-500 dark:text-slate-400 font-bold mb-4 flex items-start gap-1.5">
                  <span className="text-amber-500 shrink-0">✨</span>
                  <span>{duaa.benefitArabic}</span>
                </div>
              </div>

              {/* Bottom Actions: Audio Listening & Practice Modal */}
              <div className="pt-2 border-t border-stone-200/60 dark:border-slate-800 flex items-center justify-between gap-2">
                <button
                  onClick={(e) => handlePlayAudio(duaa, e)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-black flex items-center gap-2 border transition-all cursor-pointer ${
                    isPlaying
                      ? 'bg-amber-400 text-stone-950 border-amber-400 shadow-md animate-pulse'
                      : isNight
                      ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-amber-300'
                      : 'bg-stone-100 hover:bg-stone-200 border-stone-200 text-[#0B4F3E]'
                  }`}
                >
                  {isPlaying ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'إيقاف الاستماع' : 'استمع للدعاء'}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      sound.playSound('pop');
                      setSelectedPracticeDuaa(duaa);
                      setPracticeCount(1);
                    }}
                    className="px-3 py-2 rounded-xl text-xs font-bold bg-amber-400/20 hover:bg-amber-400/30 text-amber-800 dark:text-amber-200 border border-amber-400/40 cursor-pointer transition-colors"
                  >
                    تكرار وترديد 🔁
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Practice Interactive Modal */}
      {selectedPracticeDuaa && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className={`w-full max-w-lg rounded-3xl p-6 border-2 shadow-2xl relative text-center ${
              isNight
                ? 'bg-slate-900 border-amber-400 text-slate-100'
                : 'bg-white border-[#D4AF37] text-stone-900'
            }`}
          >
            <button
              onClick={() => {
                sound.stopAudio();
                setSelectedPracticeDuaa(null);
              }}
              className="absolute top-4 left-4 sm:left-5 w-8 h-8 rounded-xl bg-black/10 dark:bg-white/10 flex items-center justify-center text-stone-500 dark:text-slate-400 hover:text-stone-900 dark:hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-3xl mb-2">{selectedPracticeDuaa.emoji}</div>
            <div className="text-xs font-black text-amber-600 dark:text-amber-400 uppercase">
              {selectedPracticeDuaa.categoryArabic}
            </div>
            <h3 className="text-lg font-serif font-black text-emerald-950 dark:text-amber-200 mb-4">
              {selectedPracticeDuaa.titleArabic}
            </h3>

            {/* Big Repetition Text */}
            <div className={`p-6 rounded-3xl mb-4 border ${isNight ? 'bg-slate-950 border-slate-800' : 'bg-amber-50/50 border-amber-200'}`}>
              <p className={`${selectedFontMeta.cssClass} text-xl sm:text-2xl md:text-3xl font-black leading-loose text-emerald-950 dark:text-amber-200`}>
                {selectedPracticeDuaa.arabicText}
              </p>
            </div>

            {/* Repetition Counter Badge */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className="text-xs font-bold text-stone-500 dark:text-slate-400">ردد مع الشيخ:</span>
              {[1, 2, 3].map(step => (
                <div
                  key={step}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-black border transition-all ${
                    practiceCount >= step
                      ? 'bg-amber-400 text-stone-950 border-amber-400 scale-105 shadow-sm'
                      : 'border-stone-300 dark:border-slate-700 text-stone-400'
                  }`}
                >
                  {practiceCount > step ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : step}
                </div>
              ))}
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  sound.playSound('click');
                  sound.speakArabic(selectedPracticeDuaa.arabicText, () => {
                    setPracticeCount(prev => Math.min(prev + 1, 3));
                    if (practiceCount === 2) {
                      sound.playSound('fanfare');
                      confetti({ particleCount: 50, spread: 50 });
                    }
                  });
                }}
                className="px-5 py-2.5 rounded-2xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs sm:text-sm flex items-center gap-2 shadow-md cursor-pointer transition-all active:scale-95"
              >
                <Volume2 className="w-4 h-4" />
                <span>استمع وردد ({practiceCount}/3)</span>
              </button>

              <button
                onClick={() => {
                  handleToggleMemorizedDuaa(selectedPracticeDuaa.id);
                  setSelectedPracticeDuaa(null);
                }}
                className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md cursor-pointer transition-all active:scale-95"
              >
                <Check className="w-4 h-4 stroke-[3]" />
                <span>حفظتُ الدعاء!</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
