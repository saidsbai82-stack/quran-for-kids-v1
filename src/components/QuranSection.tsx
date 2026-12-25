import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Sparkles,
  CheckCircle,
  BookOpen,
  Search,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Layers,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { QURAN_SURAHS, QuranSurah } from '../data/arabicData';
import { sound } from '../utils/audio';

interface QuranSectionProps {
  onEarnStar: () => void;
}

export const QuranSection: React.FC<QuranSectionProps> = ({ onEarnStar }) => {
  const [activeSurah, setActiveSurah] = useState<QuranSurah>(() => {
    // Default to Surah Al-A'la (87) which begins Hizb 60, or Al-Fatiha
    const ala = QURAN_SURAHS.find(s => s.number === 87);
    return ala || QURAN_SURAHS[0];
  });

  const [playingVerseIndex, setPlayingVerseIndex] = useState<number | null>(null);
  const [isPlayingAll, setIsPlayingAll] = useState<boolean>(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'huge'>('large');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'part1' | 'part2' | 'short'>('all');
  const [isSelectorOpen, setIsSelectorOpen] = useState<boolean>(false);

  // Memorized surahs list stored in localStorage
  const [memorizedSurahs, setMemorizedSurahs] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('arabic_kids_memorized_quran');
      return saved ? JSON.parse(saved) : [112, 113, 114];
    } catch {
      return [112, 113, 114];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('arabic_kids_memorized_quran', JSON.stringify(memorizedSurahs));
    } catch {
      // ignore
    }
  }, [memorizedSurahs]);

  useEffect(() => {
    // Reset playing state when switching surah
    sound.stopAudio();
    setPlayingVerseIndex(null);
    setIsPlayingAll(false);
  }, [activeSurah]);

  const verseRefs = useRef<(HTMLDivElement | null)[]>([]);

  const playVerse = (index: number, playNext: boolean = false) => {
    const verse = activeSurah.verses[index];
    if (!verse) {
      setPlayingVerseIndex(null);
      setIsPlayingAll(false);
      return;
    }

    setPlayingVerseIndex(index);
    sound.playSound('click');

    // Smooth scroll into view if long surah
    if (verseRefs.current[index]) {
      verseRefs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Play high quality audio recitation first
    sound.playAudioUrl(
      verse.audioUrl,
      () => {
        // Audio finished
        if (playNext && index + 1 < activeSurah.verses.length) {
          playVerse(index + 1, true);
        } else {
          setPlayingVerseIndex(null);
          setIsPlayingAll(false);
        }
      },
      () => {
        // Fallback to speech synthesis if audio stream fails
        sound.speakArabic(verse.text, () => {
          if (playNext && index + 1 < activeSurah.verses.length) {
            playVerse(index + 1, true);
          } else {
            setPlayingVerseIndex(null);
            setIsPlayingAll(false);
          }
        });
      }
    );
  };

  const handleTogglePlayAll = () => {
    if (isPlayingAll) {
      sound.stopAudio();
      setPlayingVerseIndex(null);
      setIsPlayingAll(false);
    } else {
      setIsPlayingAll(true);
      playVerse(0, true);
    }
  };

  const handleMemorized = () => {
    if (!memorizedSurahs.includes(activeSurah.number)) {
      setMemorizedSurahs([...memorizedSurahs, activeSurah.number]);
    }
    sound.playSound('fanfare');
    sound.praiseChild();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    onEarnStar();
  };

  // Filtered Surahs based on search query and category filters
  const filteredSurahs = useMemo(() => {
    let list = QURAN_SURAHS;

    if (activeFilter === 'part1') {
      // 87 to 95 (الأعلى إلى التين)
      list = list.filter(s => s.number >= 87 && s.number <= 95);
    } else if (activeFilter === 'part2') {
      // 96 to 105 (العلق إلى الفيل)
      list = list.filter(s => s.number >= 96 && s.number <= 105);
    } else if (activeFilter === 'short') {
      // 106 to 114 (قريش إلى الناس) + الفاتحة
      list = list.filter(s => s.number === 1 || (s.number >= 106 && s.number <= 114));
    }

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(s =>
        s.nameArabic.includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.nameEs.toLowerCase().includes(q) ||
        String(s.number) === q
      );
    }

    return list;
  }, [searchQuery, activeFilter]);

  // Navigate to previous or next Surah
  const currentSurahIdx = QURAN_SURAHS.findIndex(s => s.number === activeSurah.number);
  const handlePrevSurah = () => {
    if (currentSurahIdx > 0) {
      setActiveSurah(QURAN_SURAHS[currentSurahIdx - 1]);
      sound.playSound('pop');
    }
  };
  const handleNextSurah = () => {
    if (currentSurahIdx < QURAN_SURAHS.length - 1) {
      setActiveSurah(QURAN_SURAHS[currentSurahIdx + 1]);
      sound.playSound('pop');
    }
  };

  const isCurrentMemorized = memorizedSurahs.includes(activeSurah.number);

  return (
    <section className="space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-amber-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
            <span>القسم الخامس</span>
            <span aria-hidden="true">·</span>
            <span className="font-black bg-amber-100 text-amber-900 px-2 py-0.5 rounded-md">
              الحِزْبُ السِّتُّونَ كَامِلاً (28 سُورَة) + الفَاتِحَة
            </span>
            <span aria-hidden="true">·</span>
            <span>Hizb 60 Completo</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            القُرْآنُ الكَرِيمُ لِلأَطْفَالِ
          </h2>
        </div>

        {/* Memorization Progress Bar */}
        <div className="bg-amber-100/70 border border-amber-300 rounded-2xl p-2.5 px-4 flex items-center gap-3 shadow-2xs">
          <Bookmark className="w-5 h-5 text-amber-700" />
          <div className="text-right">
            <div className="text-xs font-bold text-slate-600">
              حِفْظُ الحِزْبِ السِّتِّينَ:
            </div>
            <div className="text-sm font-black text-amber-900">
              {memorizedSurahs.length} مِنْ {QURAN_SURAHS.length} سُوَر 📖
            </div>
          </div>
        </div>
      </div>

      {/* Hero Visual Card for the Active Surah */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-amber-950 via-stone-900 to-amber-950 text-white shadow-md relative overflow-hidden border-2 border-amber-500/40">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center relative z-10">
          
          <div className="md:col-span-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold border border-amber-500/30">
                <BookOpen className="w-3.5 h-3.5" />
                <span>سُورَة رَقْم {activeSurah.number}</span>
              </span>
              <span className="px-2.5 py-1 rounded-full bg-white/10 text-stone-200 text-xs font-medium">
                {activeSurah.revelationType} · {activeSurah.versesCount} آيَات
              </span>
              {activeSurah.number >= 87 && (
                <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/30">
                  مِنَ الحِزْبِ 60
                </span>
              )}
            </div>

            <div className="flex items-center gap-3">
              <h3 className="text-3xl sm:text-4xl font-black text-amber-100 tracking-wide font-serif">
                {activeSurah.nameArabic}
              </h3>
              {isCurrentMemorized && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-stone-950 text-xs font-black flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>تَمَّ الحِفْظ</span>
                </span>
              )}
            </div>

            <div className="text-xs font-bold text-amber-300">
              {activeSurah.nameEs}
            </div>
            
            <p className="text-sm text-stone-300 leading-relaxed max-w-xl">
              {activeSurah.description}
            </p>

            {/* Audio & Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={handleTogglePlayAll}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 font-black text-sm flex items-center gap-2 transition-all cursor-pointer shadow-sm active:scale-95"
              >
                {isPlayingAll ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-stone-950" />}
                <span>{isPlayingAll ? 'إِيقَافُ التِّلَاوَةِ' : 'تِلاَوَةُ السُّورَةِ كَامِلَةً'}</span>
              </button>

              <button
                onClick={handleMemorized}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 border transition-all cursor-pointer ${
                  isCurrentMemorized
                    ? 'bg-emerald-500/30 text-emerald-200 border-emerald-400'
                    : 'bg-white/10 hover:bg-white/20 text-amber-200 border-white/20'
                }`}
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{isCurrentMemorized ? 'مَحْفُوظَةٌ مَعَ النُّجُوم ⭐' : 'حَفِظْتُ هَذِهِ السُّورَةَ (+١ ⭐)'}</span>
              </button>

              {/* Prev / Next Surah Quick Controls */}
              <div className="flex items-center gap-1.5 mr-auto">
                <button
                  onClick={handlePrevSurah}
                  disabled={currentSurahIdx === 0}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white cursor-pointer"
                  title="السورة السابقة"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextSurah}
                  disabled={currentSurahIdx === QURAN_SURAHS.length - 1}
                  className="p-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed text-white cursor-pointer"
                  title="السورة التالية"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          <div className="md:col-span-4 flex justify-center">
            <div className="w-44 h-36 rounded-2xl overflow-hidden shadow-lg border-2 border-amber-400/50">
              <img
                src="/src/assets/images/arabic_quran_kids_1792791770103.jpg"
                alt="المصحف الشريف للأطفال"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>

      {/* Surahs Filter & Search Navigation Bar */}
      <div className="bg-white rounded-2xl p-3 border border-amber-200 shadow-xs space-y-3">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Category Filter Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto p-1 bg-amber-50 rounded-xl">
            <button
              onClick={() => {
                setActiveFilter('all');
                sound.playSound('click');
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === 'all' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🌟 الحِزْب 60 كَامِلاً (29)
            </button>
            <button
              onClick={() => {
                setActiveFilter('part1');
                sound.playSound('click');
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === 'part1' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              📖 الأعلى إلى التين (87-95)
            </button>
            <button
              onClick={() => {
                setActiveFilter('part2');
                sound.playSound('click');
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === 'part2' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🌙 العلق إلى الفيل (96-105)
            </button>
            <button
              onClick={() => {
                setActiveFilter('short');
                sound.playSound('click');
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer whitespace-nowrap ${
                activeFilter === 'short' ? 'bg-amber-500 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🤲 قصار السور (106-114)
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث عن سورة (مثال: الأعلى، الفلق)..."
              className="w-full pl-9 pr-4 py-1.5 text-xs rounded-xl border border-amber-200 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 bg-slate-50"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          </div>

        </div>

        {/* Surahs Scrollable Carousel / Quick Picker */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
          {filteredSurahs.map((surah) => {
            const isActive = activeSurah.number === surah.number;
            const isDone = memorizedSurahs.includes(surah.number);
            return (
              <button
                key={surah.number}
                onClick={() => {
                  setActiveSurah(surah);
                  sound.playSound('click');
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer border flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-amber-500 text-white border-amber-600 shadow-xs scale-102 font-black'
                    : 'bg-white hover:bg-amber-50 text-slate-700 border-amber-200'
                }`}
              >
                <span className="opacity-75 text-[10px]">{surah.number}.</span>
                <span>{surah.nameArabic}</span>
                {isDone && <CheckCircle className="w-3.5 h-3.5 text-emerald-500 fill-emerald-100" />}
              </button>
            );
          })}
        </div>

      </div>

      {/* Verse List Container & Reading Experience */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-xs space-y-4">
        
        {/* Top Controls: Font Size Adjustment */}
        <div className="flex items-center justify-between pb-3 border-b border-amber-100">
          <div className="text-xs font-bold text-slate-500 flex items-center gap-1.5">
            <span>آيات سورة: {activeSurah.nameArabic}</span>
            <span className="text-[11px] text-amber-700">({activeSurah.versesCount} آيَات)</span>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-slate-600 font-bold">
            <span>حجم الخط:</span>
            <button
              onClick={() => setFontSize('normal')}
              className={`px-2 py-1 rounded-lg border text-xs cursor-pointer ${
                fontSize === 'normal' ? 'bg-amber-500 text-white border-amber-600' : 'bg-slate-50 border-slate-200'
              }`}
            >
              عادي
            </button>
            <button
              onClick={() => setFontSize('large')}
              className={`px-2 py-1 rounded-lg border text-xs cursor-pointer ${
                fontSize === 'large' ? 'bg-amber-500 text-white border-amber-600' : 'bg-slate-50 border-slate-200'
              }`}
            >
              كبير
            </button>
            <button
              onClick={() => setFontSize('huge')}
              className={`px-2 py-1 rounded-lg border text-xs cursor-pointer ${
                fontSize === 'huge' ? 'bg-amber-500 text-white border-amber-600' : 'bg-slate-50 border-slate-200'
              }`}
            >
              كبير جداً
            </button>
          </div>
        </div>

        {/* Basmalah (except for At-Tawbah, all surahs in Hizb 60 start with Basmalah) */}
        {activeSurah.number !== 1 && (
          <div className="text-center py-4 text-2xl sm:text-3xl font-black text-amber-950 border-b border-amber-100 font-serif tracking-wider">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </div>
        )}

        {/* Verses List */}
        <div className="space-y-3 pt-2">
          {activeSurah.verses.map((verse, idx) => {
            const isPlaying = playingVerseIndex === idx;
            return (
              <div
                key={verse.number}
                ref={(el) => {
                  verseRefs.current[idx] = el;
                }}
                className={`p-4 sm:p-5 rounded-2xl border transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  isPlaying
                    ? 'bg-amber-100/90 border-amber-400 ring-2 ring-amber-300 shadow-md scale-[1.01]'
                    : 'bg-slate-50/70 border-slate-200/90 hover:bg-amber-50/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  {/* Verse Number Badge */}
                  <div className="w-10 h-10 rounded-2xl bg-amber-200 text-amber-950 text-sm font-black flex items-center justify-center shrink-0 mt-1 shadow-2xs border border-amber-300">
                    {verse.number}
                  </div>

                  <div className="space-y-1.5 flex-1">
                    <div
                      className={`font-black text-slate-900 leading-loose font-serif ${
                        fontSize === 'huge'
                          ? 'text-2xl sm:text-3xl'
                          : fontSize === 'large'
                          ? 'text-xl sm:text-2xl'
                          : 'text-lg sm:text-xl'
                      }`}
                    >
                      {verse.text}
                    </div>
                    <div className="text-xs text-slate-600 font-medium leading-normal">
                      <span className="font-bold text-amber-800">المعنى (Español):</span> {verse.meaning}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                  <button
                    onClick={() => playVerse(idx, false)}
                    className={`p-3 rounded-xl transition-all cursor-pointer ${
                      isPlaying
                        ? 'bg-amber-500 text-white shadow-xs animate-pulse ring-2 ring-amber-400'
                        : 'bg-white hover:bg-amber-100 text-slate-700 border border-slate-200'
                    }`}
                    title="استمع للآية بصوت الشيخ مشاري العفاسي"
                  >
                    <Volume2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>

    </section>
  );
};
