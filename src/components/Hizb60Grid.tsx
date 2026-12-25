import React, { useState, useRef, useEffect } from 'react';
import {
  Globe,
  Sun,
  Moon,
  ChevronDown,
  User,
  Star,
  BookOpen,
  Trophy,
  Headphones,
  Check,
  Trash2,
  Sparkles,
  Camera,
  Settings,
  Info,
  RotateCcw,
  Play,
  AlertCircle,
  X,
  Maximize2,
  Minimize2,
  Search,
  ChevronLeft,
  ChevronRight,
  Layers,
  RefreshCw,
  Loader2
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { WarshSurah, ReciterType, RiwayahType } from '../data/quranWarshHizb60';
import {
  getLocalizedReciterName,
  getLocalizedRiwayahName,
  getReciterMeta,
  getRiwayahMeta
} from '../data/recitersAndRiwayat';
import {
  ALL_60_AHZAB,
  ALL_SECTION_KEYS,
  SURAH_META_MAP,
  getHizbEntry,
  stripArabicDiacritics
} from '../data/quranCatalog';
import { KaabaIcon } from './KaabaIcon';
import { sound } from '../utils/audio';
import { AppLanguage, SUPPORTED_LANGUAGES, getTranslation, getLocalizedSurahTitle } from '../utils/i18n';
import { useFullscreen } from '../utils/useFullscreen';
import { ChildProfile } from './ChildRegisterScreen';
import { ChildAvatarSvg } from './AvatarCatalog';
import { HERO_MOSQUE_IMAGE } from '../assets/heroImage';
import { QuranSettings } from '../types/settings';
import { ReciterRiwayahPopover } from './ReciterRiwayahPopover';

interface Hizb60GridProps {
  activeHizb: number;
  onChangeHizb: (hizbNumber: number) => void;
  hizbSections: WarshSurah[];
  isLoadingHizb: boolean;
  hizbLoadError: string | null;
  onRetryLoadHizb: () => void;
  onSelectSurah: (surah: WarshSurah) => void;
  memorizedSections: string[];
  onToggleMemorized: (sectionKey: string) => void;
  onEarnStar: () => void;
  isNightMode?: boolean;
  onToggleNightMode?: () => void;
  currentLang: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  activeReciter: ReciterType;
  onChangeReciter: (r: ReciterType) => void;
  activeRiwayah: RiwayahType;
  onChangeRiwayah: (rw: RiwayahType) => void;
  childProfile?: ChildProfile | null;
  savedProfiles?: ChildProfile[];
  onSelectProfile?: (p: ChildProfile) => void;
  onDeleteProfile?: (name: string) => void;
  onEditProfile?: () => void;
  settings: QuranSettings;
  onOpenSettings: () => void;
  onOpenInfo: () => void;
  onStartReview: (scope?: 'hizb' | 'all') => void;
  isLoadingReview?: boolean;
}

export const Hizb60Grid: React.FC<Hizb60GridProps> = ({
  activeHizb,
  onChangeHizb,
  hizbSections,
  isLoadingHizb,
  hizbLoadError,
  onRetryLoadHizb,
  onSelectSurah,
  memorizedSections,
  onToggleMemorized,
  onEarnStar,
  isNightMode = false,
  onToggleNightMode,
  currentLang,
  onChangeLanguage,
  activeReciter,
  onChangeReciter,
  activeRiwayah,
  onChangeRiwayah,
  childProfile,
  savedProfiles = [],
  onSelectProfile,
  onDeleteProfile,
  onEditProfile,
  settings,
  onOpenSettings,
  onOpenInfo,
  onStartReview,
  isLoadingReview = false
}) => {
  const t = (key: string) => getTranslation(currentLang, key);
  const isNight = isNightMode;
  const isRTL = currentLang === 'ar';

  const [openMenu, setOpenMenu] = useState<'profile' | 'reciter' | 'lang' | null>(null);
  const [profileSearch, setProfileSearch] = useState<string>('');
  const [showReviewAlert, setShowReviewAlert] = useState<boolean>(false);
  const [isHizbModalOpen, setIsHizbModalOpen] = useState<boolean>(false);
  const [hizbSearch, setHizbSearch] = useState<string>('');
  const [hizbFilter, setHizbFilter] = useState<'all' | 'amma' | 'memorized'>('all');
  const topBarRef = useRef<HTMLDivElement>(null);
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  const currentHizbEntry = getHizbEntry(activeHizb);
  const memorizedSet = new Set(memorizedSections);

  const currentHizbSectionKeys = currentHizbEntry.sections.map((s) => s.sectionKey);
  const currentHizbTotalCount = currentHizbSectionKeys.length;
  const currentHizbDoneCount = currentHizbSectionKeys.filter((k) => memorizedSet.has(k)).length;
  const totalMemorizedCount = ALL_SECTION_KEYS.filter((k) => memorizedSet.has(k)).length;

  const handleReviewClick = (scope: 'hizb' | 'all' = 'all') => {
    sound.playSound('click');
    const hasItems = scope === 'hizb' ? currentHizbDoneCount > 0 : memorizedSections.length > 0;
    if (!hasItems) {
      sound.playSound('wrong');
      setShowReviewAlert(true);
    } else {
      onStartReview(scope);
    }
  };

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (topBarRef.current && !topBarRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getMotivationalMessage = (doneCount: number, totalCount: number) => {
    if (doneCount === 0 || totalCount === 0) return t('motivational0');
    const ratio = doneCount / totalCount;
    if (ratio < 0.35) return t('motivationalQuarter');
    if (ratio < 0.7) return t('motivationalHalf');
    if (doneCount < totalCount) return t('motivationalAlmost');
    return t('motivationalDone');
  };

  const handleCardMemorizedClick = (surah: WarshSurah, e: React.MouseEvent) => {
    e.stopPropagation();
    const key = surah.sectionKey || `${activeHizb}:${surah.number}`;
    const isNowDone = !memorizedSet.has(key);
    onToggleMemorized(key);

    if (isNowDone) {
      sound.playSound('fanfare');
      sound.praiseChild(currentLang);
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
      onEarnStar();
    } else {
      sound.playSound('click');
    }
  };

  // Format label for each surah: Arabic in Arabic mode, Latin script in French/Spanish/English modes
  const getSurahBadgeLabel = (surah: WarshSurah) => {
    return getLocalizedSurahTitle(surah, currentLang, 'badge');
  };

  // Build concise summary of a Hizb's Surahs for the 60 Ahzab Picker
  const getHizbSurahRangeSummary = (hizbNumber: number) => {
    const entry = getHizbEntry(hizbNumber);
    const secs = entry.sections;
    if (secs.length === 0) return '';
    const first = secs[0];
    const last = secs[secs.length - 1];
    const firstMeta = SURAH_META_MAP[first.surahNumber];
    const lastMeta = SURAH_META_MAP[last.surahNumber];

    const formatName = (meta?: typeof firstMeta, num?: number) => {
      if (!meta) return String(num || '');
      return currentLang === 'ar' ? stripArabicDiacritics(meta.nameArabic) : meta.nameLatin;
    };

    const firstName = formatName(firstMeta, first.surahNumber);
    const lastName = formatName(lastMeta, last.surahNumber);

    if (secs.length === 1) {
      return first.isPartial ? `${firstName} (${first.startAyah}–${first.endAyah})` : firstName;
    }
    return `${firstName} ← ${lastName}`;
  };

  const filteredAhzab = ALL_60_AHZAB.filter((entry) => {
    const doneInEntry = entry.sections.filter((s) => memorizedSet.has(s.sectionKey)).length;
    if (hizbFilter === 'amma' && entry.juzNumber !== 30) return false;
    if (hizbFilter === 'memorized' && doneInEntry === 0) return false;

    const q = hizbSearch.trim().toLowerCase();
    if (!q) return true;

    if (String(entry.hizbNumber) === q || `hizb ${entry.hizbNumber}` === q) return true;
    if (`ج${entry.juzNumber}` === q || `juz ${entry.juzNumber}` === q) return true;
    if (String(entry.hizbNumber).includes(q)) return true;

    return entry.sections.some((sec) => {
      const meta = SURAH_META_MAP[sec.surahNumber];
      if (!meta) return false;
      const cleanAr = stripArabicDiacritics(meta.nameArabic).toLowerCase();
      return (
        cleanAr.includes(q) ||
        meta.nameLatin.toLowerCase().includes(q) ||
        meta.nameEnMeaning.toLowerCase().includes(q) ||
        String(meta.number) === q
      );
    });
  });

  return (
    <div
      className={`min-h-screen pb-16 transition-colors duration-500 relative ${
        isNight
          ? 'bg-gradient-to-b from-slate-950 via-[#0B1522] to-slate-950 text-slate-100'
          : 'bg-[#F6F3EC] text-stone-900'
      }`}
    >
      {/* Background Islamic Arabesque Texture */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at center, #0B4F3E 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />

      <div className="max-w-5xl mx-auto px-3 sm:px-6 relative z-10 pt-3 space-y-3">
        
        {/* ============================================================ */}
        {/* TOP ROW: ONLY EXPRESSIVE ICONS (Profile, Day/Night, Reciter, Lang) */}
        {/* ============================================================ */}
        <div ref={topBarRef} className="w-full flex items-center justify-center gap-2 sm:gap-3.5 md:gap-4 mx-auto pt-1 relative z-30">
          
          {/* 1. Profile Icon (صورة المستعمل) */}
          <div className="relative shrink-0">
            <button
              onClick={() => {
                setOpenMenu(prev => prev === 'profile' ? null : 'profile');
                sound.playSound('click');
              }}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center relative overflow-hidden group hover:scale-105 active:scale-95 ${
                openMenu === 'profile'
                  ? isNight
                    ? 'border-emerald-500 ring-2 ring-emerald-500/30 bg-slate-800'
                    : 'border-emerald-600 ring-2 ring-emerald-600/30 bg-emerald-50'
                  : isNight
                  ? 'border-slate-700 bg-slate-900 hover:border-slate-600'
                  : 'border-stone-200 bg-white hover:border-emerald-300'
              }`}
              title={childProfile ? `${childProfile.name} - ${t('profileTooltip')}` : t('profileTooltip')}
              aria-label={childProfile ? `${childProfile.name} - ${t('profileTooltip')}` : t('profileTooltip')}
            >
              {childProfile?.customPhotoUrl ? (
                <img
                  src={childProfile.customPhotoUrl}
                  alt={childProfile.name}
                  className="w-full h-full object-cover"
                />
              ) : childProfile?.avatarId ? (
                <ChildAvatarSvg avatarId={childProfile.avatarId} className="w-full h-full" />
              ) : (
                <User className={`w-5 h-5 ${isNight ? 'text-slate-200' : 'text-[#0B4F3E]'}`} />
              )}
            </button>

            {/* Profile Popover Menu */}
            {openMenu === 'profile' && (
              <div
                className={`absolute top-full mt-2 w-64 sm:w-72 rounded-3xl p-4 border shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-200 ${
                  isRTL ? 'right-0' : 'left-0'
                } ${
                  isNight
                    ? 'bg-slate-900 border-slate-700 text-slate-100'
                    : 'bg-white border-stone-200 text-stone-900 shadow-emerald-950/20'
                }`}
              >
                {/* Active Child Header */}
                <div className="flex items-center gap-3 pb-3 border-b border-stone-200/60 dark:border-slate-800">
                  <div className="w-12 h-12 rounded-2xl overflow-hidden border border-emerald-600/40 bg-white shrink-0">
                    {childProfile?.customPhotoUrl ? (
                      <img src={childProfile.customPhotoUrl} alt={childProfile.name} className="w-full h-full object-cover" />
                    ) : childProfile?.avatarId ? (
                      <ChildAvatarSvg avatarId={childProfile.avatarId} className="w-full h-full" />
                    ) : (
                      <User className="w-5 h-5 text-[#0B4F3E]" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">{t('quranChampion')}</div>
                    <div className="font-serif font-black text-sm sm:text-base truncate text-emerald-950 dark:text-slate-100">
                      {childProfile?.name || 'البطل'}
                    </div>
                    {childProfile && (
                      <div className="text-[10px] text-stone-500 dark:text-slate-400 font-bold">
                        {childProfile.age} {t('regYearsOld')}{childProfile.country ? ` · ${childProfile.country}` : ''}
                      </div>
                    )}
                  </div>
                </div>

                {/* Edit Profile / Change Photo Button */}
                <div className="pt-3 space-y-2">
                  <button
                    onClick={() => {
                      setOpenMenu(null);
                      onEditProfile?.();
                    }}
                    className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-emerald-700 to-[#0B4F3E] hover:brightness-110 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer transition-all"
                  >
                    <Camera className="w-3.5 h-3.5 text-emerald-200" />
                    <span>تعديل الملف والصورة</span>
                  </button>

                  {/* Other Registered Champions */}
                  {savedProfiles && savedProfiles.length > 1 && (
                    <div className="pt-2 border-t border-stone-100 dark:border-slate-800 space-y-1.5">
                      <div className="text-[10px] font-bold text-stone-400 flex items-center justify-between">
                        <span>{t('switchProfile')}</span>
                        <span className="font-black text-emerald-700 dark:text-emerald-400">
                          {savedProfiles.length} / 50
                        </span>
                      </div>
                      {savedProfiles.length > 6 && (
                        <div className="relative">
                          <Search
                            className={`w-3 h-3 text-stone-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                              isRTL ? 'right-2.5' : 'left-2.5'
                            }`}
                          />
                          <input
                            type="text"
                            value={profileSearch}
                            onChange={(e) => setProfileSearch(e.target.value)}
                            placeholder={t('searchLearnersPlaceholder')}
                            className={`w-full py-1 rounded-lg text-[11px] font-bold border focus:outline-none focus:ring-1 focus:ring-emerald-500 ${
                              isRTL ? 'pr-7 pl-2' : 'pl-7 pr-2'
                            } ${
                              isNight
                                ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-500'
                                : 'bg-stone-50 border-stone-200 text-stone-900 placeholder-stone-400'
                            }`}
                          />
                        </div>
                      )}
                      <div className="space-y-1 max-h-48 overflow-y-auto">
                        {savedProfiles
                          .filter(p =>
                            !profileSearch.trim() ||
                            p.name.toLowerCase().includes(profileSearch.trim().toLowerCase())
                          )
                          .map(p => {
                            const isCurrent = p.name.trim().toLowerCase() === childProfile?.name.trim().toLowerCase();
                            return (
                              <div
                                key={p.name}
                                className={`flex items-center justify-between p-1.5 rounded-xl text-xs font-bold transition-all ${
                                  isCurrent
                                    ? 'bg-emerald-500/15 text-emerald-900 dark:text-emerald-300'
                                    : 'hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer'
                                }`}
                              >
                                <div
                                  onClick={() => {
                                    onSelectProfile?.(p);
                                    setOpenMenu(null);
                                  }}
                                  className="flex items-center gap-2 flex-1 cursor-pointer min-w-0"
                                >
                                  {p.customPhotoUrl ? (
                                    <img src={p.customPhotoUrl} alt={p.name} className="w-5 h-5 rounded-full object-cover shrink-0" />
                                  ) : (
                                    <span className="text-sm">{p.avatarId.startsWith('girl') ? '👧' : '👦'}</span>
                                  )}
                                  <span className="truncate">{p.name}</span>
                                </div>

                                {onDeleteProfile && !isCurrent && (
                                  <button
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      if (window.confirm(`${t('confirmDeleteProfile')} (${p.name})`)) {
                                        onDeleteProfile(p.name);
                                      }
                                    }}
                                    className="text-stone-400 hover:text-rose-500 p-1 rounded-md cursor-pointer"
                                    title={t('deleteProfile')}
                                  >
                                    <Trash2 className="w-3 h-3" />
                                  </button>
                                )}
                              </div>
                            );
                          })}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      setOpenMenu(null);
                      onEditProfile?.();
                    }}
                    className="w-full py-1.5 text-center text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer flex items-center justify-center gap-1 pt-1"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>{t('addNewChild')}</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* 2. Day/Night Mode Icon (أيقونة وضع الليل/النهار) */}
          {onToggleNightMode && (
            <div className="relative shrink-0">
              <button
                onClick={() => {
                  onToggleNightMode();
                  sound.playSound('click');
                }}
                className={`w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
                  isNight
                    ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-emerald-50/60 hover:border-emerald-300 hover:text-emerald-900'
                }`}
                title={isNight ? t('lightMode') : t('nightMode')}
                aria-label={isNight ? t('lightMode') : t('nightMode')}
              >
                {isNight ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            </div>
          )}

          {/* 3. Reciter Icon (أيقونة المقرئ) */}
          <div className="relative shrink-0">
            <button
              onClick={() => {
                setOpenMenu(prev => prev === 'reciter' ? null : 'reciter');
                sound.playSound('click');
              }}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
                openMenu === 'reciter'
                  ? isNight
                    ? 'bg-emerald-800 border-emerald-600 text-white'
                    : 'bg-[#0B4F3E] border-[#07382B] text-white'
                  : isNight
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-emerald-50/60 hover:border-emerald-300 hover:text-emerald-900'
              }`}
              title={t('selectReciter')}
              aria-label={t('selectReciter')}
            >
              <Headphones className="w-5 h-5" />
            </button>

            {/* Reciter & Riwayah Popover Menu */}
            {openMenu === 'reciter' && (
              <ReciterRiwayahPopover
                currentLang={currentLang}
                isNight={isNight}
                activeReciter={activeReciter}
                onChangeReciter={onChangeReciter}
                activeRiwayah={activeRiwayah}
                onChangeRiwayah={onChangeRiwayah}
                onClose={() => setOpenMenu(null)}
              />
            )}
          </div>

          {/* 4. Language Icon (أيقونة اللغة) */}
          <div className="relative shrink-0">
            <button
              onClick={() => {
                setOpenMenu(prev => prev === 'lang' ? null : 'lang');
                sound.playSound('click');
              }}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
                openMenu === 'lang'
                  ? isNight
                    ? 'bg-emerald-800 border-emerald-600 text-white'
                    : 'bg-[#0B4F3E] border-[#07382B] text-white'
                  : isNight
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-emerald-50/60 hover:border-emerald-300 hover:text-emerald-900'
              }`}
              title={t('langSelect')}
              aria-label={t('langSelect')}
            >
              <Globe className="w-5 h-5" />
            </button>

            {/* Language Popover Menu */}
            {openMenu === 'lang' && (
              <div
                className={`absolute top-full mt-2 w-48 rounded-3xl p-3 border shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-200 ${
                  isRTL ? 'left-0' : 'right-0'
                } ${
                  isNight
                    ? 'bg-slate-900 border-slate-700 text-slate-100'
                    : 'bg-white border-stone-200 text-stone-900 shadow-emerald-950/20'
                }`}
              >
                <div className="text-xs font-black text-emerald-800 dark:text-emerald-400 mb-2 px-2 pb-1 border-b border-stone-100 dark:border-slate-800 flex items-center gap-1.5">
                  <Globe className="w-3.5 h-3.5" />
                  <span>{t('langSelect')}</span>
                </div>

                <div className="space-y-1">
                  {SUPPORTED_LANGUAGES.map((l) => {
                    const isSelected = currentLang === l.code;
                    return (
                      <button
                        key={l.code}
                        onClick={() => {
                          onChangeLanguage(l.code);
                          setOpenMenu(null);
                          sound.playSound('click');
                        }}
                        className={`w-full text-right p-2 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                          isSelected
                            ? 'bg-emerald-600/15 border-emerald-600 text-emerald-950 dark:text-emerald-200 font-black ring-1 ring-emerald-500/30'
                            : isNight
                            ? 'bg-slate-950/40 border-slate-800 text-slate-300 hover:border-slate-700'
                            : 'bg-stone-50 border-stone-200 text-stone-800 hover:border-emerald-300 font-bold'
                        }`}
                      >
                        <div className="flex items-center gap-2 text-xs">
                          <span className="text-base">{l.flag}</span>
                          <span>{l.name}</span>
                        </div>
                        {isSelected && (
                          <div className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 5. Settings Icon (أيقونة الإعدادات) */}
          <div className="relative shrink-0">
            <button
              onClick={() => {
                sound.playSound('click');
                onOpenSettings();
              }}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
                isNight
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-emerald-50/60 hover:border-emerald-300 hover:text-emerald-900'
              }`}
              title={t('settingsTooltip')}
              aria-label={t('settingsTitle')}
            >
              <Settings className="w-5 h-5" />
            </button>
          </div>

          {/* 6. Info & Guide Icon (أيقونة معلومات التطبيق، التحقيق، سياسة المحتوى، والإرشادات) */}
          <div className="relative shrink-0">
            <button
              onClick={() => {
                sound.playSound('click');
                onOpenInfo();
              }}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
                isNight
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-emerald-50/60 hover:border-emerald-300 hover:text-emerald-900'
              }`}
              title={t('appInfoTitle')}
              aria-label={t('appInfoTitle')}
            >
              <Info className="w-5 h-5" />
            </button>
          </div>

          {/* 7. Fullscreen Icon (أيقونة تكبير الشاشة / عرض البرنامج كاملاً) */}
          <div className="relative shrink-0">
            <button
              onClick={toggleFullscreen}
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
                isFullscreen
                  ? isNight
                    ? 'bg-emerald-800 border-emerald-600 text-white'
                    : 'bg-[#0B4F3E] border-[#07382B] text-white'
                  : isNight
                  ? 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
                  : 'bg-white border-stone-200 text-stone-700 hover:bg-emerald-50/60 hover:border-emerald-300 hover:text-emerald-900'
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

        </div>

        {/* ============================================================ */}
        {/* VISUAL PROGRESS BAR (تقدم الحفظ للحزب الحالي والمصحف كاملاً)  */}
        {/* ============================================================ */}
        <div className="w-full max-w-xl mx-auto pt-1">
          <div
            className={`rounded-2xl p-3 sm:p-3.5 border-2 transition-all shadow-md relative overflow-hidden ${
              isNight
                ? 'bg-slate-900/95 border-amber-400/40 text-slate-100 shadow-emerald-950/20'
                : 'bg-white/95 border-[#D4AF37]/60 text-stone-900'
            }`}
          >
            {/* Top row of progress: Trophy, Title, Motivational message & Percentage */}
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-amber-400 to-amber-500 text-stone-950 flex items-center justify-center font-bold shadow-xs shrink-0">
                  <Trophy className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-black text-emerald-900 dark:text-amber-200">
                      {t('hizbProgressTitle').replace('{hizb}', String(activeHizb))}
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-bold text-amber-600 dark:text-amber-300 truncate">
                      · {getMotivationalMessage(currentHizbDoneCount, currentHizbTotalCount)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress Count Badge */}
              <div className="flex items-center gap-1 shrink-0 bg-emerald-900/10 dark:bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-emerald-600/20 dark:border-amber-400/30 text-xs font-black tabular-nums">
                <span className="text-emerald-800 dark:text-amber-300 font-serif">
                  {currentHizbDoneCount}
                </span>
                <span className="text-[10px] text-stone-500 dark:text-slate-400">/ {currentHizbTotalCount}</span>
                <span className="text-amber-600 dark:text-amber-400 mr-1 text-[11px]">
                  ({currentHizbTotalCount > 0 ? Math.round((currentHizbDoneCount / currentHizbTotalCount) * 100) : 0}%)
                </span>
              </div>
            </div>

            {/* Glowing animated progress track */}
            <div className="relative w-full h-3.5 sm:h-4 rounded-full bg-stone-200/80 dark:bg-slate-800/90 overflow-hidden shadow-inner p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-600 via-teal-500 to-amber-400 transition-all duration-700 ease-out relative shadow-sm"
                style={{
                  width: `${
                    currentHizbTotalCount > 0
                      ? Math.max((currentHizbDoneCount / currentHizbTotalCount) * 100, currentHizbDoneCount > 0 ? 6 : 0)
                      : 0
                  }%`
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-pulse" />
              </div>
            </div>

            {/* Milestones / Total Quran summary */}
            <div className="flex justify-between items-center text-[9px] sm:text-[10px] font-bold text-stone-500 dark:text-slate-400 pt-1.5 px-0.5">
              <span>{t('milestoneStart')}</span>
              <span className="text-emerald-700 dark:text-emerald-400">
                {t('totalQuranProgress')
                  .replace('{count}', String(totalMemorizedCount))
                  .replace('{total}', String(ALL_SECTION_KEYS.length))}
              </span>
              <span>{t('milestoneComplete')}</span>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* HERO SCENE: Boy Reading Holy Quran inside Mosque Arch        */}
        {/* ============================================================ */}
        <div className="flex justify-center pt-1">
          <div
            className={`w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden border-2 shadow-md relative ${
              isNight
                ? 'bg-slate-950 border-amber-400/40 shadow-emerald-950/20'
                : 'bg-white border-[#D4AF37]/50'
            }`}
          >
            <div className="relative h-28 sm:h-36 w-full overflow-hidden">
              <img
                src={HERO_MOSQUE_IMAGE}
                alt="طفل يقرأ القرآن الكريم في المسجد"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 60 AHZAB NAVIGATOR BAR & RIBBON BANNER                       */}
        {/* ============================================================ */}
        <div className="flex flex-col items-center gap-2 pt-2 pb-1">
          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
            {/* Prev Hizb Button */}
            <button
              onClick={() => {
                if (activeHizb > 1) {
                  sound.playSound('click');
                  onChangeHizb(activeHizb - 1);
                }
              }}
              disabled={activeHizb <= 1}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed hover:scale-105 active:scale-95 ${
                isNight
                  ? 'bg-slate-900 border-slate-700 text-amber-300 hover:border-amber-400/60'
                  : 'bg-white border-[#D4AF37]/60 text-[#0B4F3E] hover:bg-emerald-50'
              }`}
              title={t('prevHizb')}
              aria-label={t('prevHizb')}
            >
              {isRTL ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>

            {/* Interactive Active Hizb Ribbon Button (opens 1-60 Ahzab Explorer) */}
            <button
              onClick={() => {
                sound.playSound('click');
                setIsHizbModalOpen(true);
              }}
              className="relative inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#07382B] via-[#0B4F3E] to-[#07382B] text-amber-100 px-5 sm:px-7 py-1.5 rounded-full border border-[#D4AF37] shadow-sm hover:brightness-110 active:scale-95 transition-all cursor-pointer"
              title={t('selectHizbTitle')}
            >
              <span className="text-[#D4AF37] font-serif font-black text-sm select-none">۞</span>
              <h2 className="text-xs sm:text-sm font-black font-serif tracking-wider text-amber-200 whitespace-nowrap">
                {t('hizbRibbon')
                  .replace('{hizb}', String(activeHizb))
                  .replace('{juz}', String(currentHizbEntry.juzNumber))}
              </h2>
              <ChevronDown className="w-4 h-4 text-amber-300 shrink-0" />
            </button>

            {/* Next Hizb Button */}
            <button
              onClick={() => {
                if (activeHizb < 60) {
                  sound.playSound('click');
                  onChangeHizb(activeHizb + 1);
                }
              }}
              disabled={activeHizb >= 60}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl border flex items-center justify-center transition-all cursor-pointer disabled:opacity-35 disabled:cursor-not-allowed hover:scale-105 active:scale-95 ${
                isNight
                  ? 'bg-slate-900 border-slate-700 text-amber-300 hover:border-amber-400/60'
                  : 'bg-white border-[#D4AF37]/60 text-[#0B4F3E] hover:bg-emerald-50'
              }`}
              title={t('nextHizb')}
              aria-label={t('nextHizb')}
            >
              {isRTL ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
            </button>
          </div>

          {/* Quick Action Buttons: Browse All 60 Ahzab + Active Riwayah & Reciter */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <button
              onClick={() => {
                sound.playSound('click');
                setIsHizbModalOpen(true);
              }}
              className={`px-3.5 py-1.5 rounded-xl border text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer hover:scale-105 active:scale-95 ${
                isNight
                  ? 'bg-slate-900/90 border-amber-400/40 text-amber-300 hover:border-amber-300'
                  : 'bg-white border-[#D4AF37]/70 text-[#0B4F3E] hover:bg-emerald-50 shadow-xs'
              }`}
            >
              <Layers className="w-3.5 h-3.5 text-amber-500" />
              <span>{t('browseAllAhzab')}</span>
            </button>

            <button
              onClick={() => {
                sound.playSound('click');
                setOpenMenu('reciter');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className={`px-3.5 py-1.5 rounded-xl border text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer hover:scale-105 active:scale-95 ${
                isNight
                  ? 'bg-slate-900/90 border-emerald-500/40 text-emerald-300 hover:border-emerald-400'
                  : 'bg-white border-emerald-600/30 text-[#0B4F3E] hover:bg-emerald-50 shadow-xs'
              }`}
              title={t('selectRiwayahAndReciter')}
            >
              <Headphones className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span className="truncate max-w-[200px] sm:max-w-xs">
                {getLocalizedRiwayahName(getRiwayahMeta(activeRiwayah), currentLang, true)} ·{' '}
                {getLocalizedReciterName(getReciterMeta(activeReciter), currentLang)}
              </span>
            </button>
          </div>
        </div>

        {/* ============================================================ */}
        {/* COMPACT SURAHS / SECTIONS GRID FOR ACTIVE HIZB              */}
        {/* ============================================================ */}
        {isLoadingHizb ? (
          <div className="py-10 flex flex-col items-center justify-center gap-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/15 border border-emerald-500/30 flex items-center justify-center text-emerald-700 dark:text-amber-300">
              <Loader2 className="w-6 h-6 animate-spin" />
            </div>
            <p className="text-xs sm:text-sm font-black text-emerald-900 dark:text-amber-200">
              {t('loadingHizbData').replace('{hizb}', String(activeHizb))}
            </p>
          </div>
        ) : hizbLoadError ? (
          <div
            className={`max-w-md mx-auto my-6 p-5 rounded-3xl border-2 text-center space-y-3 ${
              isNight ? 'bg-slate-900 border-rose-500/40 text-slate-200' : 'bg-white border-rose-300 text-stone-800'
            }`}
          >
            <AlertCircle className="w-8 h-8 text-rose-500 mx-auto" />
            <p className="text-xs sm:text-sm font-bold">{t('errorLoadingHizb')}</p>
            <button
              onClick={onRetryLoadHizb}
              className="px-5 py-2 rounded-full bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-black inline-flex items-center gap-1.5 cursor-pointer transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>{t('retryLoadHizb')}</span>
            </button>
          </div>
        ) : (
          <div
            className={
              hizbSections.length <= 4
                ? 'flex flex-wrap items-start justify-center gap-4 sm:gap-6 pt-2'
                : 'grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-2 sm:gap-2.5 pt-1'
            }
          >
            {hizbSections.map((surah) => {
              const sectionKey = surah.sectionKey || `${activeHizb}:${surah.number}`;
              const isDone = memorizedSet.has(sectionKey);
              const badgeLabel = getSurahBadgeLabel(surah);

              return (
                <div
                  key={sectionKey}
                  onClick={() => onSelectSurah(surah)}
                  className={`group flex flex-col items-center cursor-pointer transition-transform duration-200 hover:-translate-y-1 relative ${
                    hizbSections.length <= 4 ? 'w-28 sm:w-32' : ''
                  }`}
                >
                  {/* 1. Hexagon Emblem with Holy Kaaba */}
                  <div className="relative flex items-center justify-center">
                    <KaabaIcon className="w-11 h-11 sm:w-12 sm:h-12 md:w-13 md:h-13" isNight={isNight} />

                    {/* Memorized Golden Star Badge */}
                    <button
                      onClick={(e) => handleCardMemorizedClick(surah, e)}
                      className={`absolute -top-1 -right-1 w-4 h-4 sm:w-4.5 sm:h-4.5 rounded-full flex items-center justify-center shadow-xs transition-all cursor-pointer ${
                        isDone
                          ? 'bg-amber-400 text-stone-950 scale-105 ring-1 ring-white'
                          : isNight
                          ? 'bg-slate-800 text-slate-500 hover:text-amber-400'
                          : 'bg-white text-stone-300 hover:text-amber-400 border border-stone-200'
                      }`}
                      title={isDone ? t('alreadyMemorized') : t('markAsMemorized')}
                    >
                      <Star className={`w-2.5 h-2.5 sm:w-3 sm:h-3 ${isDone ? 'fill-stone-950' : ''}`} />
                    </button>
                  </div>

                  {/* 2. Emerald Green Pill Banner with Surah Name (+ Verse Range if partial) */}
                  <div className="w-full max-w-[125px] sm:max-w-[140px] mt-1">
                    <div
                      className={`py-0.5 sm:py-1 px-1.5 rounded-full text-center transition-all shadow-xs border ${
                        isNight
                          ? 'bg-gradient-to-r from-[#063025] via-[#0B4F3E] to-[#063025] border-amber-400/50 text-amber-100 group-hover:border-amber-300'
                          : 'bg-gradient-to-r from-[#07382B] via-[#0B4F3E] to-[#07382B] border-[#D4AF37]/70 text-white group-hover:brightness-110'
                      }`}
                    >
                      <span
                        className={`text-[9px] sm:text-[10.5px] font-black tracking-tight truncate block ${
                          isRTL ? 'font-serif' : 'font-sans'
                        }`}
                        title={badgeLabel}
                      >
                        {badgeLabel}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* ============================================================ */}
        {/* 3. REVIEW ICON (أيقونة المراجعة أسفل أيقونات السور)          */}
        {/* ============================================================ */}
        <div className="pt-6 pb-2 flex flex-col items-center justify-center gap-2">
          <button
            onClick={() => handleReviewClick('all')}
            disabled={isLoadingReview}
            className={`group relative flex items-center justify-center gap-3.5 px-6 sm:px-8 py-3.5 rounded-3xl border-2 sm:border-3 cursor-pointer transition-all duration-300 hover:scale-105 active:scale-95 shadow-xl disabled:opacity-70 ${
              isNight
                ? 'bg-gradient-to-r from-[#063025] via-[#0B4F3E] to-[#063025] border-amber-400 text-amber-200 hover:border-amber-300 shadow-emerald-950/40 ring-1 ring-amber-400/20'
                : 'bg-gradient-to-r from-[#07382B] via-[#0B4F3E] to-[#07382B] border-[#D4AF37] text-white hover:border-amber-300 shadow-amber-950/20 ring-1 ring-[#D4AF37]/30'
            }`}
            title={t('reviewButtonDesc')}
            aria-label={t('reviewButtonTitle')}
          >
            {/* Animated Rotating Review Icon */}
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-300 group-hover:rotate-180 transition-transform duration-700 shrink-0 shadow-inner">
              {isLoadingReview ? (
                <Loader2 className="w-5 h-5 sm:w-6 sm:h-6 animate-spin text-amber-300" />
              ) : (
                <RotateCcw className="w-5 h-5 sm:w-6 sm:h-6 text-amber-300" />
              )}
            </div>

            {/* Title & Counter */}
            <div className={isRTL ? 'text-right' : 'text-left'}>
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg font-black font-serif tracking-wide text-amber-300">
                  {t('reviewButtonTitle')}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-amber-400 text-stone-950 flex items-center gap-1 shadow-xs tabular-nums">
                  <Star className="w-3 h-3 fill-stone-950" />
                  <span>{totalMemorizedCount} {t('memorizedBadge')}</span>
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-amber-100/90 font-bold mt-0.5">
                {totalMemorizedCount > 0
                  ? t('reviewDescWithCount').replace('{count}', String(totalMemorizedCount))
                  : t('reviewButtonDesc')}
              </p>
            </div>

            {/* Play Badge Circle */}
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform shrink-0">
              <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
            </div>
          </button>
        </div>

        {/* ============================================================ */}
        {/* 60 AHZAB EXPLORER MODAL (فهرس جميع الأحزاب 1 إلى 60)        */}
        {/* ============================================================ */}
        {isHizbModalOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
            <div className="fixed inset-0" onClick={() => setIsHizbModalOpen(false)} />
            <div
              className={`relative w-full max-w-4xl rounded-3xl border-2 shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col ${
                isNight
                  ? 'bg-slate-900 border-amber-400/50 text-slate-100'
                  : 'bg-white border-[#D4AF37] text-stone-900'
              }`}
            >
              {/* Modal Header */}
              <div className="p-4 sm:p-5 bg-gradient-to-r from-[#07382B] via-[#0B4F3E] to-[#07382B] text-white flex items-center justify-between gap-3 border-b border-amber-400/30">
                <div className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-2xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-amber-300">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className={`text-base sm:text-lg font-black text-amber-200 ${isRTL ? 'font-serif' : 'font-sans'}`}>
                      {t('selectHizbTitle')}
                    </h3>
                    <p className="text-[11px] text-amber-100/85 font-bold">
                      {t('totalQuranProgress')
                        .replace('{count}', String(totalMemorizedCount))
                        .replace('{total}', String(ALL_SECTION_KEYS.length))}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsHizbModalOpen(false)}
                  className="w-9 h-9 rounded-xl bg-black/25 hover:bg-black/40 text-white flex items-center justify-center cursor-pointer transition-colors"
                  aria-label={t('close')}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Search & Filter Controls */}
              <div className={`p-3 sm:p-4 border-b space-y-2.5 ${isNight ? 'bg-slate-950/60 border-slate-800' : 'bg-stone-50 border-stone-200'}`}>
                <div className="relative">
                  <Search
                    className={`w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                      isRTL ? 'right-3.5' : 'left-3.5'
                    }`}
                  />
                  <input
                    type="text"
                    value={hizbSearch}
                    onChange={(e) => setHizbSearch(e.target.value)}
                    placeholder={t('searchAhzabPlaceholder')}
                    className={`w-full py-2.5 rounded-xl border text-xs sm:text-sm font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                      isRTL ? 'pr-10 pl-3' : 'pl-10 pr-3'
                    } ${
                      isNight
                        ? 'bg-slate-900 border-slate-700 text-white placeholder-slate-400'
                        : 'bg-white border-stone-300 text-stone-900 placeholder-stone-400'
                    }`}
                  />
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 flex-wrap">
                  {[
                    { id: 'all' as const, label: t('allAhzabFilter') },
                    { id: 'amma' as const, label: t('juzAmmaFilter') },
                    { id: 'memorized' as const, label: t('memorizedAhzabFilter') }
                  ].map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => {
                        setHizbFilter(tab.id);
                        sound.playSound('click');
                      }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        hizbFilter === tab.id
                          ? 'bg-[#0B4F3E] text-amber-200 border border-[#D4AF37]'
                          : isNight
                          ? 'bg-slate-900 text-slate-300 border border-slate-800 hover:border-slate-700'
                          : 'bg-white text-stone-700 border border-stone-200 hover:border-emerald-300'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 60 Ahzab Grid */}
              <div className="p-3 sm:p-5 overflow-y-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2.5 flex-1">
                {filteredAhzab.map((entry) => {
                  const isCurrent = entry.hizbNumber === activeHizb;
                  const done = entry.sections.filter((s) => memorizedSet.has(s.sectionKey)).length;
                  const total = entry.sections.length;
                  const isComplete = total > 0 && done === total;

                  return (
                    <button
                      key={entry.hizbNumber}
                      onClick={() => {
                        sound.playSound('pop');
                        onChangeHizb(entry.hizbNumber);
                        setIsHizbModalOpen(false);
                      }}
                      className={`p-3 rounded-2xl border text-start transition-all cursor-pointer hover:-translate-y-0.5 flex flex-col justify-between gap-2 ${
                        isCurrent
                          ? isNight
                            ? 'bg-emerald-950/90 border-amber-400 ring-2 ring-amber-400/30'
                            : 'bg-emerald-50 border-[#0B4F3E] ring-2 ring-[#0B4F3E]/25'
                          : isNight
                          ? 'bg-slate-950/70 border-slate-800 hover:border-amber-400/50'
                          : 'bg-stone-50/70 border-stone-200 hover:border-emerald-400 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1 w-full">
                        <span
                          className={`text-xs sm:text-sm font-black tabular-nums ${
                            isCurrent
                              ? 'text-[#0B4F3E] dark:text-amber-300'
                              : 'text-emerald-900 dark:text-slate-100'
                          }`}
                        >
                          {t('hizbTitleShort').replace('{hizb}', String(entry.hizbNumber))}
                        </span>

                        {isComplete ? (
                          <Star className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
                        ) : done > 0 ? (
                          <span className="text-[10px] font-black text-amber-600 dark:text-amber-300 tabular-nums">
                            {done}/{total}
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-stone-400 dark:text-slate-500 tabular-nums">
                            {t('juzTitleShort').replace('{juz}', String(entry.juzNumber))}
                          </span>
                        )}
                      </div>

                      <div className={`text-[11px] font-bold leading-snug line-clamp-2 ${isNight ? 'text-slate-300' : 'text-stone-600'}`}>
                        {getHizbSurahRangeSummary(entry.hizbNumber)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Friendly Alert Modal if 0 sections memorized */}
        {showReviewAlert && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in">
            <div
              className={`w-full max-w-md rounded-3xl p-6 border-2 shadow-2xl relative text-center space-y-4 animate-in zoom-in-95 ${
                isNight
                  ? 'bg-slate-900 border-amber-400 text-slate-100 shadow-amber-950/40'
                  : 'bg-white border-[#D4AF37] text-stone-900 shadow-xl'
              }`}
            >
              <button
                onClick={() => setShowReviewAlert(false)}
                className="absolute top-4 left-4 w-8 h-8 rounded-full bg-stone-100 dark:bg-slate-800 text-stone-500 hover:text-stone-800 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-amber-400/20 text-amber-500 mx-auto flex items-center justify-center">
                <RotateCcw className="w-7 h-7" />
              </div>

              <h4 className="text-lg sm:text-xl font-black font-serif text-amber-600 dark:text-amber-300">
                {t('reviewAlertTitle')}
              </h4>

              <p className="text-xs sm:text-sm font-bold text-stone-600 dark:text-slate-300 leading-relaxed">
                {t('reviewAlertDesc')}
              </p>

              <button
                onClick={() => setShowReviewAlert(false)}
                className="px-6 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 font-black text-xs sm:text-sm cursor-pointer transition-all active:scale-95 shadow-md"
              >
                {t('reviewAlertBtn')}
              </button>
            </div>
          </div>
        )}

      </div>

    </div>
  );
};
