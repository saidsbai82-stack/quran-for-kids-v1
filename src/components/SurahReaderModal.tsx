import React, { useState, useEffect, useRef } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  Play,
  Pause,
  Volume2,
  Sparkles,
  CheckCircle,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  Headphones,
  RotateCcw,
  Check,
  Settings,
  Eye,
  EyeOff,
  Globe,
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

interface SurahReaderModalProps {
  surah: WarshSurah;
  onBack: () => void;
  isMemorized: boolean;
  onToggleMemorized: (sectionKey: string) => void;
  onEarnStar: () => void;
  onNavigateSurah: (direction: 'next' | 'prev') => void;
  hasPrev: boolean;
  hasNext: boolean;
  isNightMode?: boolean;
  onToggleNightMode?: () => void;
  currentLang: AppLanguage;
  onChangeLanguage?: (lang: AppLanguage) => void;
  activeReciter: ReciterType;
  onChangeReciter: (r: ReciterType) => void;
  activeRiwayah: RiwayahType;
  onChangeRiwayah: (rw: RiwayahType) => void;
  settings: QuranSettings;
  onOpenSettings: () => void;
  onUpdateSettings: (newSettings: Partial<QuranSettings>) => void;
  childProfile?: ChildProfile | null;
}

export const SurahReaderModal: React.FC<SurahReaderModalProps> = ({
  surah,
  onBack,
  isMemorized,
  onToggleMemorized,
  onEarnStar,
  onNavigateSurah,
  hasPrev,
  hasNext,
  isNightMode: externalNightMode,
  onToggleNightMode,
  currentLang,
  onChangeLanguage,
  activeReciter,
  onChangeReciter,
  activeRiwayah,
  onChangeRiwayah,
  settings,
  onOpenSettings,
  onUpdateSettings,
  childProfile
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

  // State: single active verse display index
  const [currentVerseIdx, setCurrentVerseIdx] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentRepeatIteration, setCurrentRepeatIteration] = useState<number>(1);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [peekText, setPeekText] = useState<boolean>(false);
  const [activeMenu, setActiveMenu] = useState<'reciter' | 'lang' | null>(null);
  const loopTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  const isRTL = currentLang === 'ar';
  const totalVerses = surah.verses.length;
  const currentVerse = surah.verses[currentVerseIdx] || surah.verses[0];

  const selectedFontMeta = QURAN_FONT_FAMILIES.find(f => f.id === settings.fontFamily) || QURAN_FONT_FAMILIES[0];
  const fontSizeClass = FONT_SIZE_MAP[settings.fontSize].tailwind;

  // Reset & start audio when surah changes
  useEffect(() => {
    if (loopTimeoutRef.current) {
      clearTimeout(loopTimeoutRef.current);
      loopTimeoutRef.current = null;
    }
    sound.stopAudio();
    setCurrentVerseIdx(0);
    setCurrentRepeatIteration(1);
    setIsCompleted(false);
    setIsPlaying(true);
    setIsTransitioning(false);
    setPeekText(false);

    // Auto-start recitation for the first verse
    const timer = setTimeout(() => {
      playCurrentVerseAudio(0, 1, settings.repeatCount);
    }, 400);

    return () => {
      clearTimeout(timer);
      if (loopTimeoutRef.current) {
        clearTimeout(loopTimeoutRef.current);
        loopTimeoutRef.current = null;
      }
      sound.stopAudio();
    };
  }, [surah, activeReciter]);

  // Play audio for a specific verse index
  const playCurrentVerseAudio = (
    verseIdx: number,
    iteration: number = 1,
    repeatSetting: number = settings.repeatCount
  ) => {
    const verse = surah.verses[verseIdx];
    if (!verse) {
      setIsPlaying(false);
      return;
    }

    const urlsToTry = getVerseAudioUrls(surah.number, verse.number, activeReciter);

    sound.playAudioFallbackChain(
      urlsToTry,
      () => {
        // Verse playback finished successfully
        if (iteration < repeatSetting) {
          // Replay same verse for repetition practice
          setCurrentRepeatIteration(iteration + 1);
          setTimeout(() => {
            playCurrentVerseAudio(verseIdx, iteration + 1, repeatSetting);
          }, 350);
        } else {
          // Finished repetitions for this verse
          setCurrentRepeatIteration(1);

          // Advance to the next verse (Current verse disappears, next appears!)
          const nextIdx = verseIdx + 1;
          if (nextIdx < surah.verses.length) {
            // Trigger smooth disappearance of current verse and appearance of next
            setIsTransitioning(true);
            setTimeout(() => {
              setCurrentVerseIdx(nextIdx);
              setPeekText(false);
              setIsTransitioning(false);
              playCurrentVerseAudio(nextIdx, 1, repeatSetting);
            }, 300);
          } else {
            // Completed all verses of the surah!
            sound.playSound('fanfare');
            sound.praiseChild(currentLang);
            confetti({
              particleCount: 110,
              spread: 80,
              origin: { y: 0.6 }
            });
            onEarnStar();

            // Automatically restart the Surah recitation ("عند انتهاء قراءة السورة تعاد بشكل اوتوماتيكي")
            loopTimeoutRef.current = setTimeout(() => {
              setIsTransitioning(true);
              setTimeout(() => {
                setCurrentVerseIdx(0);
                setCurrentRepeatIteration(1);
                setPeekText(false);
                setIsTransitioning(false);
                setIsPlaying(true);
                playCurrentVerseAudio(0, 1, repeatSetting);
              }, 300);
            }, 1800);
          }
        }
      },
      () => {
        // Fallback using speech synthesis if MP3 fails
        sound.speakArabic(verse.textWarsh, () => {
          const nextIdx = verseIdx + 1;
          if (nextIdx < surah.verses.length) {
            setIsTransitioning(true);
            setTimeout(() => {
              setCurrentVerseIdx(nextIdx);
              setPeekText(false);
              setIsTransitioning(false);
              playCurrentVerseAudio(nextIdx, 1, repeatSetting);
            }, 300);
          } else {
            // Auto-loop on fallback completion as well
            loopTimeoutRef.current = setTimeout(() => {
              setIsTransitioning(true);
              setTimeout(() => {
                setCurrentVerseIdx(0);
                setCurrentRepeatIteration(1);
                setPeekText(false);
                setIsTransitioning(false);
                setIsPlaying(true);
                playCurrentVerseAudio(0, 1, repeatSetting);
              }, 300);
            }, 1800);
          }
        });
      }
    );
  };

  // Toggle Play / Pause
  const handleTogglePlay = () => {
    if (loopTimeoutRef.current) {
      clearTimeout(loopTimeoutRef.current);
      loopTimeoutRef.current = null;
    }
    if (isPlaying) {
      sound.stopAudio();
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      if (isCompleted) {
        setIsCompleted(false);
        setCurrentVerseIdx(0);
        setPeekText(false);
        playCurrentVerseAudio(0, 1, settings.repeatCount);
      } else {
        playCurrentVerseAudio(currentVerseIdx, currentRepeatIteration, settings.repeatCount);
      }
    }
  };

  // Navigate to Next Verse manually
  const handleNextVerse = () => {
    if (loopTimeoutRef.current) {
      clearTimeout(loopTimeoutRef.current);
      loopTimeoutRef.current = null;
    }
    if (currentVerseIdx < totalVerses - 1) {
      sound.stopAudio();
      const nextIdx = currentVerseIdx + 1;
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentVerseIdx(nextIdx);
        setCurrentRepeatIteration(1);
        setPeekText(false);
        setIsTransitioning(false);
        if (isPlaying) {
          playCurrentVerseAudio(nextIdx, 1, settings.repeatCount);
        }
      }, 200);
      sound.playSound('pop');
    }
  };

  // Navigate to Previous Verse manually
  const handlePrevVerse = () => {
    if (loopTimeoutRef.current) {
      clearTimeout(loopTimeoutRef.current);
      loopTimeoutRef.current = null;
    }
    if (currentVerseIdx > 0) {
      sound.stopAudio();
      const prevIdx = currentVerseIdx - 1;
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentVerseIdx(prevIdx);
        setCurrentRepeatIteration(1);
        setPeekText(false);
        setIsTransitioning(false);
        if (isPlaying) {
          playCurrentVerseAudio(prevIdx, 1, settings.repeatCount);
        }
      }, 200);
      sound.playSound('pop');
    }
  };

  // Replay entire surah from beginning
  const handleReplaySurah = () => {
    sound.stopAudio();
    setIsCompleted(false);
    setCurrentVerseIdx(0);
    setCurrentRepeatIteration(1);
    setPeekText(false);
    setIsPlaying(true);
    playCurrentVerseAudio(0, 1, settings.repeatCount);
    sound.playSound('click');
  };

  const handleMemorizeClick = () => {
    const isNowDone = !isMemorized;
    const key = surah.sectionKey || `${surah.hizbNumber || 60}:${surah.number}`;
    onToggleMemorized(key);
    if (isNowDone) {
      sound.playSound('fanfare');
      sound.praiseChild(currentLang);
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
      onEarnStar();
    } else {
      sound.playSound('click');
    }
  };

  const getFontSizeClass = () => {
    return FONT_SIZE_MAP[settings.fontSize].tailwind;
  };

  const getLocalizedSurahName = () => {
    if (currentLang === 'fr') return surah.nameFr;
    if (currentLang === 'es') return surah.nameEs;
    if (currentLang === 'en') return surah.nameEn;
    return surah.nameArabic;
  };

  // Translations strictly shown for fr, es, en; for Arabic NO translation
  const getLocalizedVerseMeaning = (verse: WarshVerse): string => {
    if (currentLang === 'fr') return verse.meaningFr || '';
    if (currentLang === 'es') return verse.meaningEs || '';
    if (currentLang === 'en') return verse.meaningEn || '';
    return '';
  };

  const localizedMeaning = currentVerse ? getLocalizedVerseMeaning(currentVerse) : '';

  return (
    <div
      className={`rounded-3xl p-4 sm:p-6 lg:p-8 transition-colors duration-300 space-y-5 animate-in fade-in ${
        isNight
          ? 'bg-slate-950 text-slate-100 border-2 border-slate-800 shadow-2xl'
          : 'bg-white text-stone-900 border-2 border-[#D4AF37]/60 shadow-lg'
      }`}
    >
      
      {/* ============================================================ */}
      {/* 1. TOP ICON BAR: Surah Icon in Center + Action Icons Flanking */}
      {/* ============================================================ */}
      {/* ============================================================ */}
      {/* 1. TOP ICON BAR: All Icons Uniform Size, Zero Text Labels    */}
      {/* ============================================================ */}
      {/* Top Bar Header: Unified Bar - All 6 icons have exact same size and exact same spacing */}
      <div
        className={`flex items-center justify-center gap-2 sm:gap-3.5 md:gap-4 pb-3 border-b transition-colors relative w-full ${
          isNight ? 'border-slate-800' : 'border-stone-200'
        }`}
      >
        {/* 1. Back Icon (أيقونة الرجوع) */}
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

        {/* 2. Reciter Selection Icon (ايقونة اختيار المقرئ بجانب الرجوع مباشرة) */}
        <div className="relative shrink-0">
          <button
            onClick={() => {
              sound.playSound('click');
              setActiveMenu(prev => prev === 'reciter' ? null : 'reciter');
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
            title={t('selectReciter')}
            aria-label={t('selectReciter')}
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

        {/* 3. Eye Icon (أيقونة العين لإخفاء أو إظهار نص الآية) */}
        <button
          onClick={() => {
            sound.playSound('click');
            onUpdateSettings({ hideText: !settings.hideText });
            setPeekText(false);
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

        {/* 4. Language Icon (أيقونة اللغات) */}
        <div className="relative shrink-0">
          <button
            onClick={() => {
              sound.playSound('click');
              setActiveMenu(prev => prev === 'lang' ? null : 'lang');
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
                  {SUPPORTED_LANGUAGES.map((l) => {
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

        {/* 5. Settings Icon (أيقونة الاعدادات) */}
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

        {/* 6. Night / Light Mode Toggle Icon (أيقونة وضع الليل / النهار) */}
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
      {/* 3. SURAH PROGRESS TRACKER (Localized Surah Name + Ayah Info) */}
      {/* ============================================================ */}
      <div className="w-full space-y-1.5">
        <div className="flex items-center justify-between text-xs font-black px-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping shrink-0" />
            <span className="text-emerald-900 dark:text-amber-300 font-bold">
              <span className={`text-sm sm:text-base font-black ${isRTL ? 'font-serif' : 'font-sans'}`}>
                {getLocalizedSurahTitle(surah, currentLang, 'full')}
              </span>
              {surah.hizbNumber ? (
                <span className="text-[11px] text-amber-600 dark:text-amber-400 mx-1">
                  ({t('hizbTitleShort').replace('{hizb}', String(surah.hizbNumber))} ·{' '}
                  {getLocalizedRiwayahName(getRiwayahMeta(activeRiwayah), currentLang, true)})
                </span>
              ) : null}
              {' '}· {t('currentAyahLabel')}: <span className="text-sm font-black">{currentVerseIdx + 1}</span> {t('ofVerses')} {totalVerses}
            </span>
            {settings.repeatCount > 1 && (
              <span className="text-[10px] bg-amber-400/20 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full font-bold">
                {t('repeatLabel')}: {currentRepeatIteration}/{settings.repeatCount}
              </span>
            )}
            <span className="text-[10px] text-stone-400 dark:text-slate-400 font-bold hidden sm:inline">
              · {selectedFontMeta.nameArabic}
            </span>
          </div>

          <span className="text-[11px] text-stone-400 dark:text-slate-400 font-mono font-bold">
            {Math.round(((currentVerseIdx + 1) / totalVerses) * 100)}%
          </span>
        </div>

        {/* Mini Verse Progress Track */}
        <div className="w-full h-2 rounded-full bg-stone-200 dark:bg-slate-800 overflow-hidden shadow-inner">
          <div
            className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-400 transition-all duration-500"
            style={{ width: `${((currentVerseIdx + 1) / totalVerses) * 100}%` }}
          />
        </div>
      </div>

      {/* ============================================================ */}
      {/* ============================================================ */}
      {/* 4. RECITING CHILD COMPANION & ACTIVE AYAH DISPLAY            */}
      {/* (صورة طفل يقرأ القرآن ويتحرك مع التلاوة ليشعر المتعلم بصحبته)  */}
      {/* ============================================================ */}
      <div className="space-y-4">
        
        {/* Basmalah for Verse 1 (if not Al-Fatiha, not At-Tawbah, starts at Ayah 1, and NOT hidden) */}
        {!settings.hideText && surah.number !== 1 && surah.number !== 9 && (surah.startAyah ?? 1) === 1 && currentVerseIdx === 0 && (
          <div
            className={`text-center py-2.5 px-4 mb-2 rounded-2xl border transition-colors ${
              isNight
                ? 'bg-slate-900/60 border-slate-800 text-amber-200'
                : 'bg-stone-50 border-stone-200 text-[#07382B]'
            }`}
          >
            <div className={`text-xl sm:text-2xl font-black ${selectedFontMeta.cssClass} tracking-wider`}>
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </div>
          </div>
        )}

        {/* Dynamic Recitation Circle (حلقة التحفيظ) */}
        {settings.hideText ? (
          /* Pure Listening Mode: لا يظهر أي إطار فارغ على الإطلاق، يظهر فقط الطفل القارئ في الوسط بتناسق تام */
          <div className="flex flex-col items-center justify-center py-4 sm:py-8 animate-in fade-in zoom-in-95 duration-300">
            <RecitingChildCompanion
              isPlaying={isPlaying}
              isNightMode={isNight}
              defaultGender={childProfile?.avatarId?.startsWith('girl') ? 'girl' : 'boy'}
              currentAyahNumber={currentVerseIdx + 1}
              totalAyahs={totalVerses}
            />
          </div>
        ) : (
          /* Text Visible Mode: Companion Child + Active Ayah Card */
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 items-center animate-in fade-in duration-300">
            {/* Animated Reciting Child Companion (صورة طفل يقرأ القرآن وهو يتحرك) */}
            <div className="md:col-span-4 lg:col-span-4 flex justify-center order-2 md:order-1">
              <RecitingChildCompanion
                isPlaying={isPlaying}
                isNightMode={isNight}
                defaultGender={childProfile?.avatarId?.startsWith('girl') ? 'girl' : 'boy'}
                currentAyahNumber={currentVerseIdx + 1}
                totalAyahs={totalVerses}
              />
            </div>

            {/* The Active Ayah Card */}
            <div className="md:col-span-8 lg:col-span-8 order-1 md:order-2">
              <div
                key={currentVerseIdx}
                className={`rounded-3xl p-5 sm:p-8 border-2 transition-all duration-300 relative text-center shadow-xl min-h-[220px] sm:min-h-[260px] flex flex-col justify-center ${
                  isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
                } ${
                  isNight
                    ? 'bg-gradient-to-b from-slate-900 via-slate-950 to-slate-900 border-amber-400/50 shadow-emerald-950/30'
                    : 'bg-gradient-to-b from-stone-50 via-white to-stone-50 border-[#D4AF37] shadow-amber-950/5'
                }`}
              >
                {/* Ayah Number Badge Top Crown */}
                <div className="flex items-center justify-center gap-2 mb-3">
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br from-[#0B4F3E] to-[#07382B] text-amber-300 border border-amber-400/40 flex items-center justify-center font-serif font-black text-sm shadow-sm">
                    {currentVerse.number}
                  </div>
                  <span className="text-xs font-black text-amber-600 dark:text-amber-300">
                    ۞ {t('verseNumber')} {currentVerse.number} ۞
                  </span>
                </div>

                {/* Ayah Quranic Text */}
                <div className="py-3 sm:py-5 px-2 sm:px-3">
                  <p
                    className={`${selectedFontMeta.cssClass} tracking-normal text-center select-text font-black ${fontSizeClass} ${
                      isNight ? 'text-amber-100 drop-shadow-sm' : 'text-[#07382B] drop-shadow-xs'
                    }`}
                  >
                    {currentVerse.textWarsh}
                    <span
                      className={`inline-flex items-center justify-center w-7 h-7 sm:w-9 sm:h-9 mx-1.5 text-xs sm:text-sm font-sans rounded-full border align-middle ${
                        isNight
                          ? 'bg-slate-800 text-amber-300 border-amber-400/40'
                          : 'bg-amber-100 text-[#07382B] border-amber-400'
                      }`}
                    >
                      {currentVerse.number}
                    </span>
                  </p>
                </div>

                {/* Adapted Translation (Strictly shown for French, Spanish, English; never for Arabic) */}
                {currentLang !== 'ar' && localizedMeaning && (
                  <div
                    className={`mt-3 p-3 rounded-2xl text-xs sm:text-sm text-left dir-ltr max-w-2xl mx-auto border ${
                      isNight
                        ? 'bg-slate-950/80 text-slate-300 border-slate-800'
                        : 'bg-emerald-50/60 text-stone-700 border-emerald-200/60'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-0.5">
                      {t('translationHeader')}
                    </div>
                    <div className="leading-relaxed font-sans">{localizedMeaning}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* 5. AYAH STEPPER NAVIGATION CONTROLS (Prev Ayah, Replay, Next) */}
        {/* ============================================================ */}
        <div className="flex items-center justify-center gap-3 sm:gap-4 pt-3">
          {/* Previous Ayah Button */}
          <button
            onClick={handlePrevVerse}
            disabled={currentVerseIdx === 0}
            className={`px-4 sm:px-6 py-3 rounded-full font-black text-xs sm:text-sm flex items-center gap-2 border transition-all cursor-pointer active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed shadow-md ${
              isNight
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'bg-white border-stone-200 text-stone-800 hover:bg-stone-50'
            }`}
          >
            {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            <span>{t('prevAyahBtn')}</span>
          </button>

          {/* Play/Pause Current Ayah */}
          <button
            onClick={handleTogglePlay}
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 active:scale-95 text-stone-950 flex items-center justify-center shadow-xl border-2 border-white cursor-pointer transition-transform"
            title={isPlaying ? t('stop') : t('listen')}
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-current" />
            ) : (
              <Play className="w-6 h-6 fill-current ml-0.5" />
            )}
          </button>

          {/* Next Ayah Button */}
          <button
            onClick={handleNextVerse}
            disabled={currentVerseIdx >= totalVerses - 1}
            className={`px-4 sm:px-6 py-3 rounded-full font-black text-xs sm:text-sm flex items-center gap-2 border transition-all cursor-pointer active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed shadow-md ${
              isNight
                ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                : 'bg-white border-stone-200 text-stone-800 hover:bg-stone-50'
            }`}
          >
            <span>{t('nextAyahBtn')}</span>
            {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 6. SURAH COMPLETION CELEBRATION BANNER                       */}
      {/* ============================================================ */}
      {isCompleted && (
        <div
          className={`text-center py-6 px-4 rounded-3xl border-2 space-y-3 animate-in zoom-in-95 duration-300 shadow-xl ${
            isNight
              ? 'bg-slate-900 border-amber-400/60 text-slate-100 shadow-amber-950/30'
              : 'bg-gradient-to-b from-emerald-50 to-amber-50/50 border-[#D4AF37] text-stone-900'
          }`}
        >
          <Sparkles className="w-10 h-10 text-amber-400 mx-auto animate-bounce" />
          <h4 className="text-xl sm:text-2xl font-black font-serif text-emerald-950 dark:text-amber-200">
            {t('congratsSurah')}
          </h4>
          <p className="text-xs sm:text-sm max-w-md mx-auto text-stone-600 dark:text-slate-300 font-bold">
            {t('congratsDesc')}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            {/* Replay Full Surah */}
            <button
              onClick={handleReplaySurah}
              className="px-5 py-2.5 rounded-full bg-stone-100 hover:bg-stone-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-stone-800 dark:text-slate-200 font-bold text-xs flex items-center gap-2 cursor-pointer transition-all border border-stone-300 dark:border-slate-700 active:scale-95"
            >
              <RotateCcw className="w-4 h-4" />
              <span>إعادة الاستماع</span>
            </button>

            {/* Mark as Memorized */}
            <button
              onClick={handleMemorizeClick}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:brightness-110 text-stone-950 text-xs font-black flex items-center gap-2 cursor-pointer shadow-md transition-transform active:scale-95"
            >
              <CheckCircle className="w-4 h-4 text-stone-950" />
              <span>{isMemorized ? t('alreadyMemorized') : t('markAsMemorized')}</span>
            </button>

            {/* Navigate to Next Surah if exists */}
            {hasNext && (
              <button
                onClick={() => onNavigateSurah('next')}
                className="px-5 py-2.5 rounded-full bg-[#0B4F3E] hover:bg-[#07382B] text-amber-200 text-xs font-black flex items-center gap-2 cursor-pointer shadow-md transition-transform active:scale-95"
              >
                <span>{t('nextSurah')} ❯</span>
              </button>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
