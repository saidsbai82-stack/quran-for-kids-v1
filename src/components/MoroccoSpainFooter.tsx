import React from 'react';
import { AppLanguage, getTranslation } from '../utils/i18n';

interface MoroccoSpainFooterProps {
  onSelectView: (view: 'grid') => void;
  isNightMode?: boolean;
  currentLang: AppLanguage;
}

export const MoroccoSpainFooter: React.FC<MoroccoSpainFooterProps> = ({
  onSelectView,
  isNightMode = false,
  currentLang
}) => {
  const t = (key: string) => getTranslation(currentLang, key);

  return (
    <footer
      className={`mt-16 border-t py-10 transition-colors duration-300 ${
        isNightMode
          ? 'bg-slate-950 border-slate-800 text-slate-300'
          : 'bg-white border-slate-200 text-slate-700'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Brand info */}
          <div className="md:col-span-6 space-y-2 text-right rtl:text-right ltr:text-left">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-xl bg-emerald-600 text-amber-300 font-serif font-black flex items-center justify-center text-lg">
                ۞
              </span>
              <h4 className={`text-xl font-black font-serif ${isNightMode ? 'text-amber-200' : 'text-slate-900'}`}>
                {t('appTitle')}
              </h4>
            </div>
            <p className={`text-xs leading-relaxed max-w-lg ${isNightMode ? 'text-slate-400' : 'text-slate-600'}`}>
              {t('appHeroDesc')}
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-2 text-right rtl:text-right ltr:text-left">
            <h5 className={`text-xs font-black ${isNightMode ? 'text-slate-100' : 'text-slate-900'}`}>
              {t('navSurahs')}:
            </h5>
            <ul className={`text-xs space-y-1.5 font-bold ${isNightMode ? 'text-slate-400' : 'text-slate-600'}`}>
              <li>
                <button
                  onClick={() => onSelectView('grid')}
                  className="hover:text-emerald-600 transition-colors cursor-pointer"
                >
                  {t('allSurahs')}
                </button>
              </li>
            </ul>
          </div>

          {/* Hadith encouragement */}
          <div className="md:col-span-3 space-y-2 text-right rtl:text-right ltr:text-left">
            <h5 className={`text-xs font-black ${isNightMode ? 'text-slate-100' : 'text-slate-900'}`}>
              حَدِيثٌ شَرِيفٌ:
            </h5>
            <div
              className={`p-3 rounded-2xl border text-xs leading-relaxed ${
                isNightMode
                  ? 'bg-slate-900 border-slate-800 text-amber-200'
                  : 'bg-slate-50 border-slate-200 text-stone-700'
              }`}
            >
              "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ"
              <div className="text-[10px] text-slate-500 mt-1">
                "The best of you are those who learn the Quran and teach it."
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div
          className={`pt-6 border-t flex items-center justify-center text-center text-xs ${
            isNightMode ? 'border-slate-800 text-slate-500' : 'border-slate-100 text-slate-400'
          }`}
        >
          <div>
            © {new Date().getFullYear()} {t('appTitle')} · الحزب الستون كاملاً برواية ورش عن نافع
          </div>
        </div>

      </div>
    </footer>
  );
};
