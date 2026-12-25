import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Play,
  Pause,
  RotateCcw,
  Check,
  Settings,
  Eye,
  EyeOff,
  Globe,
  Sun,
  Moon,
  Headphones,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  SkipForward,
  SkipBack,
  Trophy,
  CheckCircle2,
  Maximize2,
  Minimize2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WarshSurah, WarshVerse, ReciterType, RiwayahType } from '../data/quranWarshHizb60';
import { getLocalizedRiwayahName, getRiwayahMeta } from '../data/recitersAndRiwayat';
import { QuranSettings, QURAN_FONT_FAMILIES, FONT_SIZE_MAP } from '../types/settings';
import { sound, getVerseAudioUrls } from '../utils/audio';
import { AppLanguage, SUPPORTED_LANGUAGES, getTranslation, getLocalizedSurahTitle } from '../utils/i18n';
import { useFullscreen } from '../utils/useFullscreen';
import { ChildProfile } from './ChildRegisterScreen';
import { RecitingChildCompanion } from './RecitingChildCompanion';
import { ReciterRiwayahPopover } from './ReciterRiwayahPopover';

interface ReviewModalProps {
  memorizedSectionKeys: string[];
  allSurahs: WarshSurah[];
  onBack: () => void;
  activeReciter: ReciterType;
  onChangeReciter: (r: ReciterType) => void;
  activeRiwayah: RiwayahType;
  onChangeRiwayah: (rw: RiwayahType) => void;
  currentLang: AppLanguage;
  onChangeLanguage?: (l: AppLanguage) => void;
  isNightMode?: boolean;
  onToggleNightMode?: () => void;
  settings: QuranSettings;
  onOpenSettings: () => void;
  onUpdateSettings: (newSettings: Partial<QuranSettings>) => void;
  childProfile?: ChildProfile | null;
  onEarnStar: () => void;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  memorizedSectionKeys,
  allSurahs,
  onBack,
  activeReciter,
  onChangeReciter,
  activeRiwayah,
  onChangeRiwayah,
  currentLang,
  onChangeLanguage,
  isNightMode: externalNightMode,
  onToggleNightMode,
  settings,
  onOpenSettings,
  onUpdateSettings,
  childProfile,
  onEarnStar
}) => {
  const t = (key: string) => getTranslation(currentLang, key);

  const [internalNightMode, setInternalNightMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('quran_eye_comfort_mode') === 'true';
    } catch {
      return false;
    }
  });

  const isNight = externalNightMode !== undefined ? externalNightMode : internalNightMode;

  const toggleNightMode = () => {
    if (onToggleNightMode) {
      onToggleNightMode();
    } else {
      setInternalNightMode(prev => {
        const next = !prev;
        try {
          localStorage.setItem('quran_eye_comfort_mode', String(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
    sound.playSound('click');
  };

  const { isFullscreen, toggleFullscreen } = useFullscreen();

  // Filter memorized sections in order
  const reviewSurahs: WarshSurah[] = allSurahs.filter(s => {
    const key = s.sectionKey || `${s.hizbNumber || 60}:${s.number}`;
    return memorizedSectionKeys.includes(key);
  });

  const [currentSurahIdx, setCurrentSurahIdx] = useState<number>(0);
  const [currentVerseIdx, setCurrentVerseIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [isSurahSwitching, setIsSurahSwitching] = useState<boolean>(false);
  const [isAllCompleted, setIsAllCompleted] = useState<boolean>(false);
  const [activeMenu, setActiveMenu] = useState<'reciter' | 'lang' | null>(null);

  const nextTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isRTL = currentLang === 'ar';

  const currentSurah = reviewSurahs[currentSurahIdx] || reviewSurahs[0];
  const totalReviewSurahs = reviewSurahs.length;
  const totalVersesInCurrentSurah = currentSurah?.verses?.length || 1;
  const currentVerse = currentSurah?.verses?.[currentVerseIdx] || currentSurah?.verses?.[0];

  const selectedFontMeta = QURAN_FONT_FAMILIES.find(f => f.id === settings.fontFamily) || QURAN_FONT_FAMILIES[0];
  const fontSizeClass = FONT_SIZE_MAP[settings.fontSize]?.tailwind || 'text-2xl sm:text-3xl';

  // Clear timers on unmount
  useEffect(() => {
    return () => {
      if (nextTimerRef.current) {
        clearTimeout(nextTimerRef.current);
        nextTimerRef.current = null;
      }
      sound.stopAudio();
    };
  }, []);

  // When surah or reciter changes, start recitation
  useEffect(() => {
    if (!currentSurah) return;
    if (nextTimerRef.current) {
      clearTimeout(nextTimerRef.current);
      nextTimerRef.current = null;
    }
    sound.stopAudio();
    setCurrentVerseIdx(0);
    setIsTransitioning(false);
    setIsSurahSwitching(false);
    setIsAllCompleted(false);
    setIsPlaying(true);

    const timer = setTimeout(() => {
      playVerse(currentSurahIdx, 0);
    }, 450);

    return () => {
      clearTimeout(timer);
      sound.stopAudio();
    };
  }, [currentSurahIdx, activeReciter]);

  // Audio Playback with automatic chain to next verse & next surah
  const playVerse = (surahIdx: number, verseIdx: number) => {
    const targetSurah = reviewSurahs[surahIdx];
    if (!targetSurah) {
      setIsPlaying(false);
      return;
    }
    const verse = targetSurah.verses[verseIdx];
    if (!verse) {
      setIsPlaying(false);
      return;
    }

    const urlsToTry = getVerseAudioUrls(targetSurah.number, verse.number, activeReciter);

    sound.playAudioFallbackChain(
      urlsToTry,
      // onEnd:
      () => {
        handleVerseCompleted(surahIdx, verseIdx);
      },
      // onError fallback:
      () => {
        sound.speakArabic(verse.textWarsh, () => {
          handleVerseCompleted(surahIdx, verseIdx);
        });
      }
    );
  };

  const handleVerseCompleted = (surahIdx: number, verseIdx: number) => {
    const targetSurah = reviewSurahs[surahIdx];
    if (!targetSurah) return;

    const nextVerseIdx = verseIdx + 1;
    if (nextVerseIdx < targetSurah.verses.length) {
      // Advance to next verse within the same surah
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentVerseIdx(nextVerseIdx);
        setIsTransitioning(false);
        playVerse(surahIdx, nextVerseIdx);
      }, 250);
    } else {
      // Sura is finished! Check if there is another surah in the review queue
      if (surahIdx < reviewSurahs.length - 1) {
        // Sparkle and chime transition to next surah
        sound.playSound('success');
        setIsSurahSwitching(true);

        nextTimerRef.current = setTimeout(() => {
          setIsSurahSwitching(false);
          setCurrentSurahIdx(surahIdx + 1);
        }, 1400);
      } else {
        // All memorized surahs finished!
        sound.playSound('fanfare');
        sound.praiseChild(currentLang);
        confetti({
          particleCount: 130,
          spread: 90,
          origin: { y: 0.55 }
        });
        onEarnStar();
        setIsAllCompleted(true);
        setIsPlaying(false);
      }
    }
  };

  // Play / Pause Toggle
  const handleTogglePlay = () => {
    if (nextTimerRef.current) {
      clearTimeout(nextTimerRef.current);
      nextTimerRef.current = null;
    }
    if (isPlaying) {
      sound.stopAudio();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      if (isAllCompleted) {
        setIsAllCompleted(false);
        setCurrentSurahIdx(0);
        setCurrentVerseIdx(0);
        playVerse(0, 0);
      } else {
        playVerse(currentSurahIdx, currentVerseIdx);
      }
    }
  };

  // Next / Previous Surah Controls
  const handleNextSurah = () => {
    if (currentSurahIdx < totalReviewSurahs - 1) {
      sound.stopAudio();
      setCurrentSurahIdx(prev => prev + 1);
      sound.playSound('pop');
    }
  };

  const handlePrevSurah = () => {
    if (currentSurahIdx > 0) {
      sound.stopAudio();
      setCurrentSurahIdx(prev => prev - 1);
      sound.playSound('pop');
    }
  };

  // Next / Previous Verse Controls
  const handleNextVerse = () => {
    if (currentVerseIdx < totalVersesInCurrentSurah - 1) {
      sound.stopAudio();
      const nxt = currentVerseIdx + 1;
      setCurrentVerseIdx(nxt);
      if (isPlaying) {
        playVerse(currentSurahIdx, nxt);
      }
      sound.playSound('pop');
    } else if (currentSurahIdx < totalReviewSurahs - 1) {
      handleNextSurah();
    }
  };

  const handlePrevVerse = () => {
    if (currentVerseIdx > 0) {
      sound.stopAudio();
      const prv = currentVerseIdx - 1;
      setCurrentVerseIdx(prv);
      if (isPlaying) {
        playVerse(currentSurahIdx, prv);
      }
      sound.playSound('pop');
    } else if (currentSurahIdx > 0) {
      handlePrevSurah();
    }
  };

  // Restart all review
  const handleRestartReview = () => {
    sound.stopAudio();
    setIsAllCompleted(false);
    setCurrentSurahIdx(0);
    setCurrentVerseIdx(0);
    setIsPlaying(true);
    playVerse(0, 0);
    sound.playSound('click');
  };

  if (totalReviewSurahs === 0) {
    return (
      <div
        className={`rounded-3xl p-6 sm:p-10 text-center space-y-4 border-2 shadow-xl ${
          isNight ? 'bg-slate-950 text-slate-100 border-slate-800' : 'bg-white text-stone-900 border-[#D4AF37]'
        }`}
      >
        <div className="w-16 h-16 rounded-3xl bg-amber-400/20 text-amber-500 mx-auto flex items-center justify-center">
          <RotateCcw className="w-8 h-8" />
        </div>
        <h3 className="text-xl sm:text-2xl font-black font-serif text-amber-600 dark:text-amber-300">
          {t('reviewTitle')}
        </h3>
        <p className="text-sm font-bold text-stone-600 dark:text-slate-300 max-w-md mx-auto">
          {t('reviewAlertDesc')}
        </p>
        <button
          onClick={onBack}
          className="px-6 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white font-black text-sm cursor-pointer transition-all active:scale-95 shadow-md"
        >
          {t('backToGrid')}
        </button>
      </div>
    );
  }

  return (
    <div
      className={`rounded-3xl p-4 sm:p-6 lg:p-8 transition-colors duration-300 space-y-5 animate-in fade-in ${
        isNight
          ? 'bg-slate-950 text-slate-100 border-2 border-slate-800 shadow-2xl'
          : 'bg-white text-stone-900 border-2 border-[#D4AF37]/60 shadow-lg'
      }`}
    >
      {/* ============================================================ */}
      {/* 1. TOP ICON BAR: All 6 Icons Identical Size & Equal Spacing   */}
      {/* ============================================================ */}
      <div
        className={`flex items-center justify-center gap-2 sm:gap-3.5 md:gap-4 pb-3 border-b transition-colors relative w-full ${
          isNight ? 'border-slate-800' : 'border-stone-200'
        }`}
      >
        {/* 1. Back Icon */}
        <button
          onClick={() => {
            sound.stopAudio();
            onBack();
          }}
          className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
            isNight
              ? 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200 hover:text-white'
              : 'bg-white hover:bg-emerald-50/60 border-stone-200 hover:border-emerald-300 text-stone-700 hover:text-emerald-900'
          }`}
          title={t('backToGrid')}
          aria-label={t('backToGrid')}
        >
          {isRTL ? <ArrowRight className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
        </button>

        {/* 2. Reciter Selection Icon */}
        <div className="relative shrink-0">
          <button
            onClick={() => {
              sound.playSound('click');
              setActiveMenu(prev => (prev === 'reciter' ? null : 'reciter'));
            }}
            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 relative ${
              activeMenu === 'reciter'
                ? isNight
                  ? 'bg-emerald-800 border-emerald-600 text-white'
                  : 'bg-[#0B4F3E] border-[#07382B] text-white'
                : isNight
                ? 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200 hover:text-white'
                : 'bg-white hover:bg-emerald-50/60 border-stone-200 hover:border-emerald-300 text-stone-700 hover:text-emerald-900'
            }`}
            title={t('reciterTooltip')}
            aria-label={t('reciterTooltip')}
          >
            <Headphones className="w-5 h-5" />
          </button>

          {/* Reciter & Riwayah Popover Menu */}
          {activeMenu === 'reciter' && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setActiveMenu(null)} />
              <ReciterRiwayahPopover
                currentLang={currentLang}
                isNight={isNight}
                activeReciter={activeReciter}
                onChangeReciter={onChangeReciter}
                activeRiwayah={activeRiwayah}
                onChangeRiwayah={onChangeRiwayah}
                onClose={() => setActiveMenu(null)}
                alignClass={isRTL ? 'right-0' : 'left-0'}
              />
            </>
          )}
        </div>

        {/* 3. Eye Icon (Hide / Show Verse Text) */}
        <button
          onClick={() => {
            sound.playSound('click');
            onUpdateSettings({ hideText: !settings.hideText });
          }}
          className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 relative ${
            settings.hideText
              ? isNight
                ? 'bg-emerald-800 border-emerald-600 text-white'
                : 'bg-[#0B4F3E] border-[#07382B] text-white'
              : isNight
              ? 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200 hover:text-white'
              : 'bg-white hover:bg-emerald-50/60 border-stone-200 hover:border-emerald-300 text-stone-700 hover:text-emerald-900'
          }`}
          title={settings.hideText ? t('eyeShowTitle') : t('eyeHideTitle')}
          aria-label={settings.hideText ? t('eyeShowTitle') : t('eyeHideTitle')}
        >
          {settings.hideText ? (
            <EyeOff className="w-5 h-5" />
          ) : (
            <Eye className="w-5 h-5" />
          )}
        </button>

        {/* 4. Language Icon */}
        <div className="relative shrink-0">
          <button
            onClick={() => {
              sound.playSound('click');
              setActiveMenu(prev => (prev === 'lang' ? null : 'lang'));
            }}
            className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 relative ${
              activeMenu === 'lang'
                ? isNight
                  ? 'bg-emerald-800 border-emerald-600 text-white'
                  : 'bg-[#0B4F3E] border-[#07382B] text-white'
                : isNight
                ? 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200 hover:text-white'
                : 'bg-white hover:bg-emerald-50/60 border-stone-200 hover:border-emerald-300 text-stone-700 hover:text-emerald-900'
            }`}
            title={t('langSelect')}
            aria-label={t('langSelect')}
          >
            <Globe className="w-5 h-5" />
          </button>

          {/* Language Selection Popover */}
          {activeMenu === 'lang' && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setActiveMenu(null)} />
              <div
                className={`absolute top-full ${
                  isRTL ? 'right-0 sm:right-auto sm:left-0' : 'left-0 sm:left-auto sm:right-0'
                } mt-2 w-48 max-w-[calc(100vw-2rem)] rounded-2xl border shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 ${
                  isNight
                    ? 'bg-slate-900 border-slate-700 text-slate-100 shadow-slate-950'
                    : 'bg-white border-stone-200 text-stone-900 shadow-xl'
                }`}
              >
                <div className="text-[11px] font-black px-2.5 py-1 text-emerald-800 dark:text-emerald-400 border-b border-stone-100 dark:border-slate-800 mb-1 flex items-center justify-between">
                  <span>{t('langSelect')}</span>
                </div>

                <div className="space-y-1">
                  {SUPPORTED_LANGUAGES.map(l => {
                    const isSelected = currentLang === l.code;
                    return (
                      <button
                        key={l.code}
                        onClick={() => {
                          onChangeLanguage?.(l.code);
                          setActiveMenu(null);
                          sound.playSound('click');
                        }}
                        className={`w-full text-right p-2 rounded-xl text-xs font-bold flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-600/15 text-emerald-900 dark:text-emerald-300 font-black'
                            : 'hover:bg-stone-100 dark:hover:bg-slate-800 text-stone-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-sm">{l.flag}</span>
                          <span>{l.name}</span>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-emerald-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </>
          )}
        </div>

        {/* 5. Settings Icon */}
        <button
          onClick={() => {
            sound.playSound('click');
            onOpenSettings();
          }}
          className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
            isNight
              ? 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200 hover:text-white'
              : 'bg-white hover:bg-emerald-50/60 border-stone-200 hover:border-emerald-300 text-stone-700 hover:text-emerald-900'
          }`}
          title={t('settingsTooltip')}
          aria-label={t('settingsTitle')}
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* 6. Night / Light Mode Toggle Icon */}
        <button
          onClick={toggleNightMode}
          className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
            isNight
              ? 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200 hover:text-white'
              : 'bg-white hover:bg-emerald-50/60 border-stone-200 hover:border-emerald-300 text-stone-700 hover:text-emerald-900'
          }`}
          title={isNight ? t('lightMode') : t('nightMode')}
          aria-label={isNight ? t('lightMode') : t('nightMode')}
        >
          {isNight ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* 7. Fullscreen Toggle Icon (أيقونة تكبير الشاشة / عرض البرنامج كاملاً) */}
        <button
          onClick={toggleFullscreen}
          className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
            isFullscreen
              ? isNight
                ? 'bg-emerald-800 border-emerald-600 text-white'
                : 'bg-[#0B4F3E] border-[#07382B] text-white'
              : isNight
              ? 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200 hover:text-white'
              : 'bg-white hover:bg-emerald-50/60 border-stone-200 hover:border-emerald-300 text-stone-700 hover:text-emerald-900'
          }`}
          title={isFullscreen ? t('fullscreenExit') : t('fullscreenEnter')}
          aria-label={isFullscreen ? t('fullscreenExit') : t('fullscreenEnter')}
        >
          {isFullscreen ? (
            <Minimize2 className="w-5 h-5" />
          ) : (
            <Maximize2 className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* ============================================================ */}
      {/* 2. REVIEW BANNER & SURAHS QUEUE PLAYLIST                     */}
      {/* ============================================================ */}
      <div className="space-y-2">
        <div className="flex items-center justify-between flex-wrap gap-2 px-1">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-400 animate-ping" />
            <h3 className={`text-sm sm:text-base font-black text-amber-600 dark:text-amber-300 flex items-center gap-1.5 ${
              isRTL ? 'font-serif' : 'font-sans'
            }`}>
              <span>{t('reviewComprehensive')}</span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/30 text-stone-900 dark:text-amber-200 font-mono">
                {currentSurahIdx + 1} / {totalReviewSurahs}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-700/15 text-emerald-800 dark:text-emerald-300 font-bold">
                {getLocalizedRiwayahName(getRiwayahMeta(activeRiwayah), currentLang, true)}
              </span>
            </h3>
          </div>

          <div className="flex items-center gap-2 text-xs font-black text-stone-500 dark:text-slate-400">
            <span>
              {t('verseProgress')
                .replace('{current}', String(currentVerseIdx + 1))
                .replace('{total}', String(totalVersesInCurrentSurah))}
            </span>
          </div>
        </div>

        {/* Queue Pill Badges: All memorized surahs with status in Latin letters when not Arabic */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
          {reviewSurahs.map((s, idx) => {
            const isCurrent = idx === currentSurahIdx;
            const isDone = idx < currentSurahIdx;
            const surahTitle = getLocalizedSurahTitle(s, currentLang, 'short');

            return (
              <button
                key={s.sectionKey || `${s.hizbNumber || 60}:${s.number}`}
                onClick={() => {
                  sound.stopAudio();
                  setCurrentSurahIdx(idx);
                  sound.playSound('click');
                }}
                className={`px-3 py-1 rounded-full text-xs font-black shrink-0 flex items-center gap-1.5 transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-amber-400 text-stone-950 shadow-md ring-2 ring-amber-300 scale-105'
                    : isDone
                    ? 'bg-emerald-600 text-white opacity-90'
                    : isNight
                    ? 'bg-slate-900 text-slate-400 hover:bg-slate-800'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
                title={getLocalizedSurahTitle(s, currentLang, 'badge')}
              >
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                {isCurrent && <span className="w-2 h-2 rounded-full bg-stone-950 animate-pulse" />}
                <span className={isRTL ? 'font-serif' : 'font-sans'}>{surahTitle}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 3. DYNAMIC RECITATION CIRCLE & COMPANION                     */}
      {/* ============================================================ */}
      {isSurahSwitching ? (
        <div className="py-12 text-center space-y-3 animate-in zoom-in-95 duration-300">
          <Sparkles className="w-10 h-10 text-amber-400 mx-auto animate-bounce" />
          <h4 className="text-xl sm:text-2xl font-black font-serif text-emerald-900 dark:text-amber-200">
            {t('surahCompletedReview').replace(
              '{surah}',
              getLocalizedSurahTitle(currentSurah || reviewSurahs[0], currentLang, 'full')
            )}
          </h4>
          <p className="text-xs sm:text-sm font-bold text-amber-600 dark:text-amber-300">
            {t('startingNextSurah')}
          </p>
        </div>
      ) : settings.hideText ? (
        /* Pure Listening Mode: No empty frame, only centered companion */
        <div className="flex flex-col items-center justify-center py-4 sm:py-8 animate-in fade-in zoom-in-95 duration-300">
          <RecitingChildCompanion
            isPlaying={isPlaying}
            isNightMode={isNight}
            defaultGender={childProfile?.avatarId?.startsWith('girl') ? 'girl' : 'boy'}
            currentAyahNumber={currentVerseIdx + 1}
            totalAyahs={totalVersesInCurrentSurah}
          />
        </div>
      ) : (
        /* Text Visible Mode: Companion + Active Ayah */
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center animate-in fade-in duration-300">
          <div className="md:col-span-4 lg:col-span-4 flex justify-center order-2 md:order-1">
            <RecitingChildCompanion
              isPlaying={isPlaying}
              isNightMode={isNight}
              defaultGender={childProfile?.avatarId?.startsWith('girl') ? 'girl' : 'boy'}
              currentAyahNumber={currentVerseIdx + 1}
              totalAyahs={totalVersesInCurrentSurah}
            />
          </div>

          <div className="md:col-span-8 lg:col-span-8 order-1 md:order-2">
            <div
              key={`${currentSurahIdx}-${currentVerseIdx}`}
              className={`rounded-3xl p-5 sm:p-8 border-2 transition-all duration-300 relative text-center shadow-xl min-h-[220px] sm:min-h-[260px] flex flex-col justify-center ${
                isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
              } ${
                isNight
                  ? 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border-amber-400/50 shadow-emerald-950/30'
                  : 'bg-gradient-to-b from-stone-50 via-white to-stone-50 border-[#D4AF37] shadow-amber-950/5'
              }`}
            >
              {/* Surah + Ayah Badge */}
              <div className="flex items-center justify-center gap-2 mb-3 flex-wrap">
                <span className="px-3 py-1 rounded-full text-xs font-serif font-black bg-gradient-to-r from-[#0B4F3E] to-[#07382B] text-amber-200 border border-amber-400/30 shadow-xs">
                  {currentSurah ? getLocalizedSurahTitle(currentSurah, currentLang, 'short') : ''}
                </span>
                <span className="text-xs font-black text-amber-600 dark:text-amber-300">
                  ۞ {t('verseNumber')} {currentVerse?.number} ۞
                </span>
              </div>

              {/* Ayah Quranic Text */}
              <div className="py-3 sm:py-5 px-2 sm:px-3">
                <p
                  className={`${selectedFontMeta.cssClass} tracking-normal text-center select-text font-black ${fontSizeClass} ${
                    isNight ? 'text-amber-100 drop-shadow-sm' : 'text-[#07382B] drop-shadow-xs'
                  }`}
                >
                  {currentVerse?.textWarsh}
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 mx-1.5 text-xs sm:text-sm font-sans rounded-full border align-middle ${
                      isNight
                        ? 'bg-slate-800 text-amber-300 border-amber-400/40'
                        : 'bg-amber-100 text-[#07382B] border-amber-400'
                    }`}
                  >
                    {currentVerse?.number}
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* 4. PLAYBACK CONTROLS FOR REVIEW SESSION                      */}
      {/* ============================================================ */}
      <div className="flex items-center justify-center gap-2 sm:gap-4 pt-2 flex-wrap">
        {/* Previous Surah */}
        <button
          onClick={handlePrevSurah}
          disabled={currentSurahIdx === 0}
          className="px-3 sm:px-4 py-2.5 rounded-full font-black text-xs flex items-center gap-1.5 border transition-all cursor-pointer active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed shadow-xs bg-stone-100 hover:bg-stone-200 dark:bg-slate-900 dark:border-slate-700 text-stone-800 dark:text-slate-200"
          title={t('prevSurahBtn')}
        >
          {isRTL ? <SkipForward className="w-4 h-4" /> : <SkipBack className="w-4 h-4" />}
          <span>{t('prevSurahBtn')}</span>
        </button>

        {/* Previous Ayah */}
        <button
          onClick={handlePrevVerse}
          disabled={currentSurahIdx === 0 && currentVerseIdx === 0}
          className="px-3 sm:px-4 py-2.5 rounded-full font-black text-xs flex items-center gap-1.5 border transition-all cursor-pointer active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed shadow-xs bg-stone-100 hover:bg-stone-200 dark:bg-slate-900 dark:border-slate-700 text-stone-800 dark:text-slate-200"
          title={t('prevAyahBtn')}
        >
          {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          <span>{t('prevAyahBtn')}</span>
        </button>

        {/* Big Play/Pause Button */}
        <button
          onClick={handleTogglePlay}
          className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 active:scale-95 text-stone-950 flex items-center justify-center shadow-xl border-2 border-white cursor-pointer transition-transform shrink-0"
          title={isPlaying ? t('stop') : t('listen')}
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-0.5" />}
        </button>

        {/* Next Ayah */}
        <button
          onClick={handleNextVerse}
          disabled={currentSurahIdx === totalReviewSurahs - 1 && currentVerseIdx === totalVersesInCurrentSurah - 1}
          className="px-3 sm:px-4 py-2.5 rounded-full font-black text-xs flex items-center gap-1.5 border transition-all cursor-pointer active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed shadow-xs bg-stone-100 hover:bg-stone-200 dark:bg-slate-900 dark:border-slate-700 text-stone-800 dark:text-slate-200"
          title={t('nextAyahBtn')}
        >
          <span>{t('nextAyahBtn')}</span>
          {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>

        {/* Next Surah */}
        <button
          onClick={handleNextSurah}
          disabled={currentSurahIdx === totalReviewSurahs - 1}
          className="px-3 sm:px-4 py-2.5 rounded-full font-black text-xs flex items-center gap-1.5 border transition-all cursor-pointer active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed shadow-xs bg-stone-100 hover:bg-stone-200 dark:bg-slate-900 dark:border-slate-700 text-stone-800 dark:text-slate-200"
          title={t('nextSurahBtn')}
        >
          <span>{t('nextSurahBtn')}</span>
          {isRTL ? <SkipBack className="w-4 h-4" /> : <SkipForward className="w-4 h-4" />}
        </button>
      </div>

      {/* ============================================================ */}
      {/* 5. ALL SURAHS REVIEW COMPLETED CELEBRATION CARD              */}
      {/* ============================================================ */}
      {isAllCompleted && (
        <div
          className={`text-center py-8 px-4 rounded-3xl border-2 space-y-3 animate-in zoom-in-95 duration-300 shadow-2xl ${
            isNight
              ? 'bg-slate-900 border-amber-400 text-slate-100 shadow-amber-950/40'
              : 'bg-gradient-to-b from-emerald-50 via-amber-50/60 to-emerald-50 border-[#D4AF37] text-stone-900 shadow-xl'
          }`}
        >
          <div className="w-16 h-16 rounded-full bg-amber-400 text-stone-950 mx-auto flex items-center justify-center text-3xl shadow-lg animate-bounce">
            🏆
          </div>
          <h4 className="text-xl sm:text-2xl font-black font-serif text-emerald-950 dark:text-amber-200">
            {t('allReviewCompleted')}
          </h4>
          <p className="text-xs sm:text-sm max-w-md mx-auto text-stone-600 dark:text-slate-300 font-bold">
            {t('allReviewDedication')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <button
              onClick={handleRestartReview}
              className="px-6 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs sm:text-sm flex items-center gap-2 cursor-pointer transition-all active:scale-95 shadow-md"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t('restartReview')}</span>
            </button>

            <button
              onClick={onBack}
              className="px-6 py-2.5 rounded-full bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 font-black text-xs sm:text-sm cursor-pointer transition-all border border-stone-300 dark:border-slate-700 active:scale-95"
            >
              {t('backToGrid')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
