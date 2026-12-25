import React from 'react';
import { Star, Volume2, VolumeX, Moon, Sun, Globe } from 'lucide-react';
import { sound } from '../utils/audio';
import { AppLanguage, SUPPORTED_LANGUAGES, getTranslation } from '../utils/i18n';

interface QuranNavbarProps {
  activeView: 'grid' | 'reader';
  setActiveView: (view: 'grid' | 'reader') => void;
  starsCount: number;
  memorizedCount: number;
  totalSurahsCount: number;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
  isNightMode?: boolean;
  onToggleNightMode?: () => void;
  currentLang: AppLanguage;
  onChangeLanguage: (lang: AppLanguage) => void;
}

export const QuranNavbar: React.FC<QuranNavbarProps> = ({
  activeView,
  setActiveView,
  starsCount,
  memorizedCount,
  totalSurahsCount,
  isMuted,
  setIsMuted,
  isNightMode = false,
  onToggleNightMode,
  currentLang,
  onChangeLanguage
}) => {
  const t = (key: string) => getTranslation(currentLang, key);

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    sound.isMuted = nextMuted;
    if (!nextMuted) {
      sound.playSound('pop');
    } else {
      sound.stopAudio();
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 backdrop-blur-md border-b transition-colors duration-300 ${
        isNightMode
          ? 'bg-slate-950/95 border-slate-800 text-slate-100 shadow-md'
          : 'bg-white/95 border-slate-200 text-stone-900 shadow-xs'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-3 sm:gap-6">
        
        {/* Brand identity */}
        <button
          onClick={() => {
            setActiveView('grid');
            sound.playSound('pop');
          }}
          className="flex items-center gap-3 text-right group cursor-pointer text-left rtl:text-right"
        >
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-emerald-600 flex items-center justify-center text-amber-300 font-serif font-black text-2xl shadow-sm group-hover:scale-105 transition-transform shrink-0">
            ۞
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className={`text-xl sm:text-2xl font-black tracking-tight font-serif ${isNightMode ? 'text-amber-200' : 'text-slate-950'}`}>
                {t('appTitle')}
              </span>
              <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                {currentLang === 'ar' ? 'الحِزْبُ 60' : 'Hizb 60'}
              </span>
            </div>
            <span className={`text-[11px] font-bold tracking-wide ${isNightMode ? 'text-slate-400' : 'text-slate-500'}`}>
              {t('appSubtitle')}
            </span>
          </div>
        </button>

        {/* Navigation Tabs (Only Hizb 60 Surahs, Quiz challenge deleted) */}
        <nav
          className={`hidden sm:flex items-center gap-1.5 p-1 rounded-2xl border font-bold text-xs ${
            isNightMode ? 'bg-slate-900 border-slate-800' : 'bg-slate-100 border-slate-200'
          }`}
        >
          <button
            onClick={() => {
              setActiveView('grid');
              sound.playSound('click');
            }}
            className={`px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 whitespace-nowrap ${
              activeView === 'grid'
                ? 'bg-emerald-600 text-white shadow-xs font-black'
                : isNightMode
                ? 'text-slate-300 hover:text-white'
                : 'text-stone-700 hover:text-stone-950 hover:bg-white'
            }`}
          >
            <span>{t('navSurahs')}</span>
          </button>
        </nav>

        {/* Right Tools: Language Selector, Night Mode, Sound, Stars */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Language Selector Dropdown (ar, fr, es, en) */}
          <div
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-2xl border text-xs font-bold ${
              isNightMode ? 'bg-slate-900 border-slate-800 text-slate-200' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
            <select
              value={currentLang}
              onChange={(e) => {
                onChangeLanguage(e.target.value as AppLanguage);
                sound.playSound('click');
              }}
              className="bg-transparent font-bold cursor-pointer focus:outline-none"
            >
              {SUPPORTED_LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code} className="bg-slate-900 text-white">
                  {lang.flag} {lang.name}
                </option>
              ))}
            </select>
          </div>

          {/* Eye Comfort Night Mode Toggle */}
          {onToggleNightMode && (
            <button
              onClick={onToggleNightMode}
              className={`p-2 sm:px-3 sm:py-2 rounded-2xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                isNightMode
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700 border-slate-200'
              }`}
              title={isNightMode ? t('lightMode') : t('nightMode')}
            >
              {isNightMode ? (
                <>
                  <Sun className="w-4 h-4 text-slate-950" />
                  <span className="hidden md:inline font-bold">{t('lightMode')}</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-amber-500" />
                  <span className="hidden md:inline font-bold">{t('nightMode')}</span>
                </>
              )}
            </button>
          )}

          {/* Sound Toggle */}
          <button
            onClick={toggleMute}
            className={`p-2 rounded-2xl border transition-colors cursor-pointer ${
              isMuted
                ? 'bg-rose-50 text-rose-600 border-rose-200'
                : isNightMode
                ? 'bg-slate-900 text-slate-300 hover:text-white border-slate-800'
                : 'bg-slate-100 text-stone-700 hover:bg-slate-200 border-slate-200'
            }`}
            title={isMuted ? 'Unmute' : 'Mute'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {/* Stars Counter */}
          <div
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-2xl border shadow-2xs font-black text-xs ${
              isNightMode
                ? 'bg-slate-900 border-slate-800 text-amber-300'
                : 'bg-amber-50 border-amber-200 text-amber-900'
            }`}
          >
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>{starsCount}</span>
          </div>

        </div>

      </div>
    </header>
  );
};
