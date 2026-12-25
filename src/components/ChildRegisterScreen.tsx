import React, { useState, useRef } from 'react';
import {
  User,
  Calendar,
  MapPin,
  Image as ImageIcon,
  Check,
  Globe,
  Sun,
  Moon,
  ChevronDown,
  BookOpen,
  Sparkles,
  Users,
  Camera,
  Upload,
  Trash2,
  Maximize2,
  Minimize2,
  Search
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audio';
import { AppLanguage, SUPPORTED_LANGUAGES, getTranslation } from '../utils/i18n';
import { useFullscreen } from '../utils/useFullscreen';
import { ChildAvatarSvg } from './AvatarCatalog';
import { HERO_MOSQUE_IMAGE } from '../assets/heroImage';
import { BaraemLogo } from './BaraemLogo';

export interface ChildProfile {
  name: string;
  age: number;
  country: string;
  avatarId: string;
  customPhotoUrl?: string;
}

interface ChildRegisterScreenProps {
  onEnter: (profile: ChildProfile) => void;
  currentLang: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
  isNightMode?: boolean;
  onToggleNightMode?: () => void;
  initialProfile?: ChildProfile | null;
  savedProfiles?: ChildProfile[];
  onDeleteProfile?: (name: string) => void;
}

const POPULAR_COUNTRIES = [
  { code: 'MA', nameAr: 'المغرب', nameFr: 'Maroc', nameEs: 'Marruecos', nameEn: 'Morocco', flag: '🇲🇦' },
  { code: 'ES', nameAr: 'إسبانيا', nameFr: 'Espagne', nameEs: 'España', nameEn: 'Spain', flag: '🇪🇸' },
  { code: 'FR', nameAr: 'فرنسا', nameFr: 'France', nameEs: 'Francia', nameEn: 'France', flag: '🇫🇷' },
  { code: 'BE', nameAr: 'بلجيكا', nameFr: 'Belgique', nameEs: 'Bélgica', nameEn: 'Belgium', flag: '🇧🇪' },
  { code: 'NL', nameAr: 'هولندا', nameFr: 'Pays-Bas', nameEs: 'Países Bajos', nameEn: 'Netherlands', flag: '🇳🇱' },
  { code: 'IT', nameAr: 'إيطاليا', nameFr: 'Italie', nameEs: 'Italia', nameEn: 'Italy', flag: '🇮🇹' },
  { code: 'DE', nameAr: 'ألمانيا', nameFr: 'Allemagne', nameEs: 'Alemania', nameEn: 'Germany', flag: '🇩🇪' },
  { code: 'SA', nameAr: 'السعودية', nameFr: 'Arabie Saoudite', nameEs: 'Arabia Saudita', nameEn: 'Saudi Arabia', flag: '🇸🇦' },
  { code: 'AE', nameAr: 'الإمارات', nameFr: 'Émirats Arabes Unis', nameEs: 'Emiratos Árabes', nameEn: 'UAE', flag: '🇦🇪' },
  { code: 'EG', nameAr: 'مصر', nameFr: 'Égypte', nameEs: 'Egipto', nameEn: 'Egypt', flag: '🇪🇬' },
  { code: 'GB', nameAr: 'المملكة المتحدة', nameFr: 'Royaume-Uni', nameEs: 'Reino Unido', nameEn: 'UK', flag: '🇬🇧' },
  { code: 'OTHER', nameAr: 'بلد آخر', nameFr: 'Autre pays', nameEs: 'Otro país', nameEn: 'Other country', flag: '🌍' },
];

const AVAILABLE_AGES = [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

export const ChildRegisterScreen: React.FC<ChildRegisterScreenProps> = ({
  onEnter,
  currentLang,
  onChangeLanguage,
  isNightMode = false,
  onToggleNightMode,
  initialProfile,
  savedProfiles = [],
  onDeleteProfile
}) => {
  const [name, setName] = useState(initialProfile?.name || '');
  const [age, setAge] = useState<number>(initialProfile?.age || 8);
  const [country, setCountry] = useState<string>(initialProfile?.country || 'المغرب');
  const [customPhotoUrl, setCustomPhotoUrl] = useState<string>(
    initialProfile?.customPhotoUrl || ''
  );
  const [avatarId, setAvatarId] = useState<string>(() => {
    if (initialProfile?.customPhotoUrl) return 'custom';
    return initialProfile?.avatarId?.startsWith('girl') ? 'girl-1' : 'boy-1';
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [profileSearch, setProfileSearch] = useState('');
  const [profilePendingDelete, setProfilePendingDelete] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  const handleResetToNewChild = () => {
    setName('');
    setAge(8);
    setCountry('المغرب');
    setCustomPhotoUrl('');
    setAvatarId('boy-1');
    setErrorMsg('');
    sound.playSound('click');
  };

  const t = (key: string) => getTranslation(currentLang, key);
  const isRTL = currentLang === 'ar';

  const getCountryName = (c: typeof POPULAR_COUNTRIES[0]) => {
    if (currentLang === 'fr') return c.nameFr;
    if (currentLang === 'es') return c.nameEs;
    if (currentLang === 'en') return c.nameEn;
    return c.nameAr;
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 12 * 1024 * 1024) {
      setErrorMsg('حجم الصورة كبير جداً، يرجى اختيار صورة أصغر');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_SIZE = 160;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_SIZE) {
            height = Math.round((height * MAX_SIZE) / width);
            width = MAX_SIZE;
          }
        } else {
          if (height > MAX_SIZE) {
            width = Math.round((width * MAX_SIZE) / height);
            height = MAX_SIZE;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const compressedBase64 = canvas.toDataURL('image/jpeg', 0.75);
          setCustomPhotoUrl(compressedBase64);
          setAvatarId('custom');
          setErrorMsg('');
          sound.playSound('click');
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleRemovePhoto = () => {
    setCustomPhotoUrl('');
    setAvatarId('boy-1');
    sound.playSound('click');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();

    if (!cleanName) {
      setErrorMsg(t('regNameRequired'));
      sound.playSound('click');
      return;
    }

    const isExistingProfile = savedProfiles.some(
      (p) => p.name.trim().toLowerCase() === cleanName.toLowerCase()
    );
    if (!isExistingProfile && savedProfiles.length >= 50) {
      setErrorMsg(t('maxProfilesReached'));
      sound.playSound('wrong');
      return;
    }

    sound.playSound('fanfare');
    sound.praiseChild(currentLang);
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.6 }
    });

    onEnter({
      name: cleanName,
      age,
      country: country || 'المغرب',
      avatarId: avatarId === 'custom' && customPhotoUrl ? 'custom' : (avatarId === 'girl-1' ? 'girl-1' : 'boy-1'),
      customPhotoUrl: avatarId === 'custom' ? customPhotoUrl : (customPhotoUrl || undefined)
    });
  };

  const handleSelectExistingProfile = (prof: ChildProfile) => {
    setName(prof.name);
    setAge(prof.age);
    setCountry(prof.country);
    if (prof.customPhotoUrl) {
      setCustomPhotoUrl(prof.customPhotoUrl);
      setAvatarId('custom');
    } else {
      setCustomPhotoUrl('');
      setAvatarId(prof.avatarId.startsWith('girl') ? 'girl-1' : 'boy-1');
    }
    setErrorMsg('');
    sound.playSound('click');
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`min-h-screen pb-12 transition-colors duration-500 relative flex flex-col justify-between ${
        isNightMode
          ? 'bg-gradient-to-b from-slate-950 via-[#0B1522] to-slate-950 text-slate-100'
          : 'bg-[#F6F3EC] text-stone-900'
      }`}
    >
      {/* Background Arabesque Geometric Pattern */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle at center, #0B4F3E 1px, transparent 1px)`,
          backgroundSize: '28px 28px'
        }}
      />

      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 relative z-10 pt-4 space-y-4">
        
        {/* ============================================================ */}
        {/* TOP ORNATE BANNER & DAY/NIGHT SWITCH                         */}
        {/* ============================================================ */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          
          {/* Ornate Green Islamic Banner */}
          <div className="flex-1 w-full bg-gradient-to-r from-[#07382B] via-[#0B4F3E] to-[#07382B] text-amber-200 px-4 sm:px-6 py-2.5 rounded-full border-2 border-[#D4AF37] shadow-lg flex items-center justify-between gap-3">
            <div className="p-0.5 rounded-full bg-amber-400/20 border border-amber-400/60 flex items-center justify-center shrink-0 shadow-sm">
              <BaraemLogo size="sm" isNightMode={isNightMode} />
            </div>

            <div className="text-center flex-1">
              <h1 className="text-sm sm:text-base font-black font-serif tracking-tight text-amber-200 drop-shadow-xs">
                {t('regWelcomeTitle')}
              </h1>
              <p className="text-[10px] sm:text-[11px] font-bold text-emerald-200/90 -mt-0.5">
                {t('regWelcomeSubtitle')}
              </p>
            </div>

            <div className="text-emerald-200/80 font-serif font-black text-base select-none shrink-0">
              ۞
            </div>
          </div>

          {/* Controls: Day/Night Switch + Language Dropdown + Fullscreen */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Day / Night Mode Button */}
            {onToggleNightMode && (
              <button
                type="button"
                onClick={onToggleNightMode}
                className={`w-11 h-11 shrink-0 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
                  isNightMode
                    ? 'bg-slate-900 hover:bg-slate-800 border-slate-700 text-slate-200 hover:text-white'
                    : 'bg-white hover:bg-emerald-50/60 border-stone-200 hover:border-emerald-300 text-stone-700 hover:text-emerald-900'
                }`}
                title={isNightMode ? t('lightMode') : t('nightMode')}
                aria-label={isNightMode ? t('lightMode') : t('nightMode')}
              >
                {isNightMode ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            )}

            {/* Language dropdown */}
            <div
              className={`h-11 px-3 rounded-2xl border transition-all shadow-xs flex items-center gap-2 relative ${
                isNightMode
                  ? 'bg-slate-900 border-slate-700 text-slate-100'
                  : 'bg-white border-stone-200 text-stone-900'
              }`}
            >
              <Globe className="w-4 h-4 text-emerald-700 dark:text-emerald-400 shrink-0" />
              <select
                value={currentLang}
                onChange={(e) => {
                  onChangeLanguage(e.target.value as AppLanguage);
                  sound.playSound('click');
                }}
                className="bg-transparent font-bold text-xs text-stone-700 dark:text-slate-200 focus:outline-none cursor-pointer appearance-none pr-3"
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-slate-900 text-white">
                    {lang.name}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3 h-3 text-stone-400 pointer-events-none -mr-1" />
            </div>

            {/* Fullscreen Toggle Button */}
            <button
              type="button"
              onClick={toggleFullscreen}
              className={`w-11 h-11 shrink-0 rounded-2xl border transition-all cursor-pointer shadow-xs flex items-center justify-center hover:scale-105 active:scale-95 ${
                isFullscreen
                  ? isNightMode
                    ? 'bg-emerald-800 border-emerald-600 text-white'
                    : 'bg-[#0B4F3E] border-[#07382B] text-white'
                  : isNightMode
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

        </div>

        {/* ============================================================ */}
        {/* HERO IMAGE: Child Reading Holy Quran in Mosque (Zero Text)   */}
        {/* ============================================================ */}
        <div className="flex justify-center pt-1">
          <div
            className={`w-full max-w-xs sm:max-w-sm rounded-2xl overflow-hidden border-2 shadow-md relative ${
              isNightMode
                ? 'bg-slate-950 border-amber-400/40 shadow-emerald-950/20'
                : 'bg-white border-[#D4AF37]/60'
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

        {/* Previous Profiles Switcher with Delete and Add New Champion */}
        <div
          className={`p-3 sm:p-4 rounded-2xl border transition-all space-y-2.5 text-xs ${
            isNightMode
              ? 'bg-slate-900/80 border-amber-400/20 text-slate-300'
              : 'bg-white/90 border-[#D4AF37]/40 text-stone-700 shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 font-bold text-xs sm:text-sm text-[#0B4F3E] dark:text-amber-300">
              <Users className="w-4 h-4 text-amber-500 shrink-0" />
              <span>{t('registeredProfiles')}</span>
              {savedProfiles.length > 0 && (
                <span className="text-[10px] bg-amber-400/20 text-amber-800 dark:text-amber-300 px-2 py-0.5 rounded-full font-black">
                  {savedProfiles.length} / 50
                </span>
              )}
            </div>

            {/* "+ إضافة بطل جديد" (Add New Champion Button) */}
            <button
              type="button"
              onClick={handleResetToNewChild}
              className="px-3 py-1 rounded-full bg-gradient-to-r from-emerald-600 to-teal-700 hover:brightness-110 active:scale-95 text-white font-black text-xs flex items-center gap-1.5 shadow-xs cursor-pointer transition-all"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>{t('addNewChild')}</span>
            </button>
          </div>

          {/* Search box when many learners are registered */}
          {savedProfiles.length > 6 && (
            <div className="relative pt-1">
              <Search
                className={`w-3.5 h-3.5 text-stone-400 absolute top-1/2 -translate-y-1/2 mt-0.5 pointer-events-none ${
                  isRTL ? 'right-3' : 'left-3'
                }`}
              />
              <input
                type="text"
                value={profileSearch}
                onChange={(e) => setProfileSearch(e.target.value)}
                placeholder={t('searchLearnersPlaceholder')}
                className={`w-full py-1.5 rounded-xl text-xs font-bold border transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 ${
                  isRTL ? 'pr-8 pl-3' : 'pl-8 pr-3'
                } ${
                  isNightMode
                    ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-500'
                    : 'bg-stone-50 border-stone-200 text-stone-900 placeholder-stone-400'
                }`}
              />
            </div>
          )}

          {/* List of Registered Profiles with Selection & Trash Delete */}
          {savedProfiles && savedProfiles.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2 pt-1 max-h-44 overflow-y-auto pr-1">
              {savedProfiles
                .filter((p) =>
                  !profileSearch.trim() ||
                  p.name.toLowerCase().includes(profileSearch.trim().toLowerCase())
                )
                .map((p) => {
                  const isCurrent = name.trim().toLowerCase() === p.name.trim().toLowerCase();
                  return (
                    <div
                      key={p.name}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-black transition-all border shadow-2xs ${
                        isCurrent
                          ? 'bg-amber-400 text-stone-950 border-amber-400 ring-2 ring-amber-400/30'
                          : isNightMode
                          ? 'bg-slate-800 text-slate-200 border-slate-700 hover:border-slate-600'
                          : 'bg-stone-50 text-stone-800 border-stone-200 hover:border-amber-300'
                      }`}
                    >
                      {/* Clickable Profile selector */}
                      <button
                        type="button"
                        onClick={() => handleSelectExistingProfile(p)}
                        className="inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        {p.customPhotoUrl ? (
                          <img
                            src={p.customPhotoUrl}
                            alt={p.name}
                            className="w-4 h-4 rounded-full object-cover shrink-0"
                          />
                        ) : (
                          <span className="text-sm leading-none">{p.avatarId.startsWith('girl') ? '👧' : '👦'}</span>
                        )}
                        <span>{p.name}</span>
                      </button>

                      {/* Delete Profile Trash Button */}
                      {onDeleteProfile && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setProfilePendingDelete(p.name);
                          }}
                          className={`p-1 rounded-full transition-colors cursor-pointer ${
                            isCurrent
                              ? 'text-stone-950 hover:bg-black/15'
                              : 'text-stone-400 hover:text-rose-500 hover:bg-rose-500/10'
                          }`}
                          title={`${t('deleteProfile')}: ${p.name}`}
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  );
                })}
            </div>
          ) : (
            <div className="text-[11px] font-bold text-stone-500 dark:text-slate-400 py-1">
              {t('noProfilesYet')}
            </div>
          )}
        </div>

        {/* Delete Confirmation Modal / Backdrop */}
        {profilePendingDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
            <div
              className={`w-full max-w-sm rounded-3xl p-5 border-2 shadow-2xl text-center space-y-4 ${
                isNightMode
                  ? 'bg-slate-900 border-rose-500/50 text-white'
                  : 'bg-white border-rose-300 text-stone-900'
              }`}
            >
              <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-500 mx-auto flex items-center justify-center">
                <Trash2 className="w-6 h-6" />
              </div>

              <div>
                <h3 className="font-serif font-black text-base text-rose-600 dark:text-rose-400">
                  {t('deleteProfile')}
                </h3>
                <p className="text-xs font-bold mt-1 text-stone-600 dark:text-slate-300">
                  {t('confirmDeleteProfile')}
                </p>
                <div className="mt-2 text-sm font-black text-amber-500 font-serif">
                  « {profilePendingDelete} »
                </div>
              </div>

              <div className="flex items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    if (onDeleteProfile && profilePendingDelete) {
                      onDeleteProfile(profilePendingDelete);
                      if (name.trim().toLowerCase() === profilePendingDelete.trim().toLowerCase()) {
                        handleResetToNewChild();
                      }
                      sound.playSound('click');
                    }
                    setProfilePendingDelete(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-black shadow-md cursor-pointer transition-all active:scale-95"
                >
                  {t('deleteProfile')}
                </button>
                <button
                  type="button"
                  onClick={() => setProfilePendingDelete(null)}
                  className={`px-4 py-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                    isNightMode
                      ? 'bg-slate-800 hover:bg-slate-700 border-slate-700 text-slate-300'
                      : 'bg-stone-100 hover:bg-stone-200 border-stone-200 text-stone-700'
                  }`}
                >
                  {t('cancelBtn')}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================ */}
        {/* FORM CONTAINER: الواجهة الأولى                                */}
        {/* ============================================================ */}
        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* SECTION 1: معلوماتك الشخصية (Personal Information) */}
          <div
            className={`rounded-3xl p-5 sm:p-6 border-2 transition-all shadow-md relative ${
              isNightMode
                ? 'bg-slate-900/90 border-amber-400/30 text-slate-100'
                : 'bg-white/95 border-[#D4AF37]/60 text-stone-900'
            }`}
          >
            {/* Header: معلوماتك الشخصية */}
            <div className="flex items-center gap-2 pb-4 border-b border-stone-200/60 dark:border-slate-800">
              <div className="w-8 h-8 rounded-full bg-[#0B4F3E] text-amber-300 flex items-center justify-center shrink-0">
                <User className="w-4 h-4" />
              </div>
              <h2 className="text-base sm:text-lg font-black font-serif text-[#07382B] dark:text-amber-200">
                {t('regPersonalInfo')}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
              
              {/* Field 1: الاسم (Name) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-stone-700 dark:text-slate-300 flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t('regName')}</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={t('regNamePlaceholder')}
                    maxLength={30}
                    className={`w-full px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border-2 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs ${
                      isNightMode
                        ? 'bg-slate-950 border-slate-700 text-slate-100 placeholder-slate-500'
                        : 'bg-stone-50 border-stone-200 text-stone-900 placeholder-stone-400'
                    }`}
                    autoFocus
                  />
                </div>
              </div>

              {/* Field 2: العمر (Age) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-stone-700 dark:text-slate-300 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" />
                  <span>{t('regAge')}</span>
                </label>
                <div className="relative">
                  <select
                    value={age}
                    onChange={(e) => {
                      setAge(parseInt(e.target.value, 10));
                      sound.playSound('click');
                    }}
                    className={`w-full px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border-2 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs cursor-pointer appearance-none ${
                      isNightMode
                        ? 'bg-slate-950 border-slate-700 text-slate-100'
                        : 'bg-stone-50 border-stone-200 text-stone-900'
                    }`}
                  >
                    {AVAILABLE_AGES.map((a) => (
                      <option key={a} value={a} className="bg-slate-900 text-white">
                        {a} {t('regYearsOld')}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className={`w-4 h-4 text-stone-400 pointer-events-none absolute top-3.5 ${
                      isRTL ? 'left-3' : 'right-3'
                    }`}
                  />
                </div>
              </div>

              {/* Field 3: البلد (Country) */}
              <div className="space-y-1.5">
                <label className="block text-xs font-black text-stone-700 dark:text-slate-300 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-rose-500" />
                  <span>{t('regCountry')}</span>
                </label>
                <div className="relative">
                  <select
                    value={country}
                    onChange={(e) => {
                      setCountry(e.target.value);
                      sound.playSound('click');
                    }}
                    className={`w-full px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-bold border-2 transition-all focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-2xs cursor-pointer appearance-none ${
                      isNightMode
                        ? 'bg-slate-950 border-slate-700 text-slate-100'
                        : 'bg-stone-50 border-stone-200 text-stone-900'
                    }`}
                  >
                    {POPULAR_COUNTRIES.map((c) => (
                      <option key={c.code} value={getCountryName(c)} className="bg-slate-900 text-white">
                        {c.flag} {getCountryName(c)}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className={`w-4 h-4 text-stone-400 pointer-events-none absolute top-3.5 ${
                      isRTL ? 'left-3' : 'right-3'
                    }`}
                  />
                </div>
              </div>

            </div>

            {errorMsg && (
              <p className="text-xs font-black text-rose-500 mt-3 text-center animate-pulse">
                {errorMsg}
              </p>
            )}
          </div>

          {/* ============================================================ */}
          {/* SECTION 2: فقط صورتين ولد وبنت (Only 2 Avatars: Boy and Girl)*/}
          {/* ============================================================ */}
          <div
            className={`rounded-3xl p-5 sm:p-6 border-2 transition-all shadow-md relative ${
              isNightMode
                ? 'bg-slate-900/90 border-amber-400/30 text-slate-100'
                : 'bg-white/95 border-[#D4AF37]/60 text-stone-900'
            }`}
          >
            {/* Header: اختر صورة شخصية */}
            <div className="flex items-center gap-2 pb-3 border-b border-stone-200/60 dark:border-slate-800">
              <div className="w-7 h-7 rounded-full bg-[#0B4F3E] text-amber-300 flex items-center justify-center shrink-0">
                <ImageIcon className="w-3.5 h-3.5" />
              </div>
              <h2 className="text-sm sm:text-base font-black font-serif text-[#07382B] dark:text-amber-200">
                {t('regChooseAvatar')}
              </h2>
            </div>

            {/* Exactly TWO avatar choices: Boy & Girl (Images only, without text) */}
            <div className="grid grid-cols-2 gap-4 sm:gap-6 pt-3 max-w-sm mx-auto">
              
              {/* Option 1: Boy Avatar */}
              <button
                type="button"
                onClick={() => {
                  setAvatarId('boy-1');
                  sound.playSound('click');
                }}
                className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                  avatarId === 'boy-1'
                    ? 'border-amber-400 bg-gradient-to-b from-amber-400/20 to-emerald-500/10 shadow-lg scale-105 ring-2 ring-amber-400/30'
                    : isNightMode
                    ? 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                    : 'border-stone-200 bg-stone-50 hover:border-amber-300'
                }`}
                title="Avatar"
              >
                {/* Avatar SVG Image */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-md border-2 border-[#D4AF37] bg-white">
                  <ChildAvatarSvg avatarId="boy-1" className="w-full h-full" />
                  
                  {avatarId === 'boy-1' && (
                    <div className="absolute inset-0 bg-[#0B4F3E]/30 flex items-center justify-center animate-in zoom-in-50 duration-200">
                      <div className="w-7 h-7 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow-md">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    </div>
                  )}
                </div>
              </button>

              {/* Option 2: Girl Avatar */}
              <button
                type="button"
                onClick={() => {
                  setAvatarId('girl-1');
                  sound.playSound('click');
                }}
                className={`flex flex-col items-center justify-center p-3 sm:p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${
                  avatarId === 'girl-1'
                    ? 'border-amber-400 bg-gradient-to-b from-amber-400/20 to-emerald-500/10 shadow-lg scale-105 ring-2 ring-amber-400/30'
                    : isNightMode
                    ? 'border-slate-800 bg-slate-950/60 hover:border-slate-700'
                    : 'border-stone-200 bg-stone-50 hover:border-amber-300'
                }`}
                title="Avatar"
              >
                {/* Avatar SVG Image */}
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-md border-2 border-[#D4AF37] bg-white">
                  <ChildAvatarSvg avatarId="girl-1" className="w-full h-full" />
                  
                  {avatarId === 'girl-1' && (
                    <div className="absolute inset-0 bg-[#0B4F3E]/30 flex items-center justify-center animate-in zoom-in-50 duration-200">
                      <div className="w-7 h-7 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow-md">
                        <Check className="w-4 h-4 stroke-[3]" />
                      </div>
                    </div>
                  )}
                </div>
              </button>

            </div>

            {/* Optional Personal Photo Upload for Whoever Wants ("ايضا اضافة صورة شخصية لمن اراد") */}
            <div className="pt-4 border-t border-stone-200/60 dark:border-slate-800/80 mt-4 max-w-md mx-auto">
              <div
                className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all flex flex-col sm:flex-row items-center justify-between gap-3 ${
                  avatarId === 'custom' && customPhotoUrl
                    ? 'border-amber-400 bg-amber-400/10 dark:bg-amber-400/5'
                    : isNightMode
                    ? 'border-slate-800 bg-slate-950/60'
                    : 'border-dashed border-[#D4AF37]/60 bg-stone-50/80'
                }`}
              >
                {/* Photo Preview and Title */}
                <div className="flex items-center gap-3">
                  <div
                    onClick={() => {
                      if (customPhotoUrl) {
                        setAvatarId('custom');
                        sound.playSound('click');
                      } else {
                        fileInputRef.current?.click();
                      }
                    }}
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 transition-all cursor-pointer relative shadow-sm shrink-0 flex items-center justify-center ${
                      avatarId === 'custom' && customPhotoUrl
                        ? 'border-amber-400 ring-2 ring-amber-400/50 shadow-md scale-105'
                        : 'border-stone-300 dark:border-slate-700 bg-stone-200/50 dark:bg-slate-900'
                    }`}
                    title={customPhotoUrl ? t('customPhotoLabel') : t('uploadPhotoBtn')}
                  >
                    {customPhotoUrl ? (
                      <>
                        <img
                          src={customPhotoUrl}
                          alt="الصورة الشخصية"
                          className="w-full h-full object-cover"
                        />
                        {avatarId === 'custom' && (
                          <div className="absolute inset-0 bg-[#0B4F3E]/25 flex items-center justify-center">
                            <div className="w-5 h-5 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center shadow-xs">
                              <Check className="w-3 h-3 stroke-[3]" />
                            </div>
                          </div>
                        )}
                      </>
                    ) : (
                      <Camera className="w-6 h-6 text-stone-400 dark:text-slate-500" />
                    )}
                  </div>

                  <div className="text-right rtl:text-right ltr:text-left">
                    <p className="text-xs sm:text-sm font-bold text-stone-800 dark:text-slate-200 flex items-center gap-1.5">
                      <Camera className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{t('uploadCustomPhoto')}</span>
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-stone-500 dark:text-slate-400">
                      {customPhotoUrl
                        ? (avatarId === 'custom' ? t('activePhotoNotice') : t('clickToActivatePhoto'))
                        : t('choosePhotoOrSnap')}
                    </p>
                  </div>
                </div>

                {/* Upload / Change & Remove Buttons */}
                <div className="flex items-center gap-2 shrink-0">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      fileInputRef.current?.click();
                      sound.playSound('click');
                    }}
                    className="px-3 py-2 rounded-xl bg-gradient-to-r from-emerald-700 to-teal-800 hover:brightness-110 active:scale-95 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs cursor-pointer transition-all"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>{customPhotoUrl ? t('changePhotoBtn') : t('uploadPhotoBtn')}</span>
                  </button>

                  {customPhotoUrl && (
                    <button
                      type="button"
                      onClick={handleRemovePhoto}
                      className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/20 cursor-pointer transition-all"
                      title={t('removePhotoBtn')}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

              </div>
            </div>
          </div>

          {/* ============================================================ */}
          {/* BOTTOM ACTION BUTTON: "ابدأ الآن ❯" (Start Now)              */}
          {/* ============================================================ */}
          <div className="flex justify-center pt-2">
            <button
              type="submit"
              className="w-full max-w-md py-4 px-8 rounded-full bg-gradient-to-r from-[#07382B] via-[#0B4F3E] to-[#07382B] hover:brightness-110 active:scale-95 text-amber-200 font-black text-lg sm:text-xl font-serif flex items-center justify-center gap-3 border-2 border-[#D4AF37] shadow-xl shadow-emerald-950/20 cursor-pointer transition-all duration-200"
            >
              <span>{t('regStartNow')}</span>
              <span className="text-xl">{isRTL ? '❮' : '❯'}</span>
            </button>
          </div>

        </form>

      </div>

      {/* Footer minimal tag */}
      <footer className="relative z-10 text-center py-4 text-xs font-bold text-stone-400 dark:text-slate-500">
        <span>{t('footerQuranHizb60')}</span>
      </footer>
    </div>
  );
};
