import React from 'react';
import {
  X,
  Settings,
  Eye,
  EyeOff,
  Type,
  Repeat,
  Sparkles,
  Check,
  RotateCcw,
  Volume2
} from 'lucide-react';
import {
  QuranSettings,
  QuranFontFamily,
  QuranFontSize,
  RepeatCountOption,
  QURAN_FONT_FAMILIES,
  FONT_SIZE_MAP
} from '../types/settings';
import { AppLanguage, getTranslation } from '../utils/i18n';
import { sound } from '../utils/audio';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: QuranSettings;
  onUpdateSettings: (newSettings: Partial<QuranSettings>) => void;
  onResetSettings: () => void;
  isNightMode?: boolean;
  currentLang: AppLanguage;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings,
  onResetSettings,
  isNightMode = false,
  currentLang,
}) => {
  if (!isOpen) return null;

  const t = (key: string) => getTranslation(currentLang, key);
  const isNight = isNightMode;
  const isRTL = currentLang === 'ar';

  const selectedFontMeta = QURAN_FONT_FAMILIES.find(f => f.id === settings.fontFamily) || QURAN_FONT_FAMILIES[0];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div
        className={`w-full max-w-xl max-h-[90vh] flex flex-col rounded-3xl border-2 shadow-2xl overflow-hidden transition-all ${
          isNight
            ? 'bg-slate-900 border-amber-400/50 text-slate-100 shadow-emerald-950/40'
            : 'bg-white border-[#D4AF37] text-stone-900 shadow-amber-950/20'
        }`}
      >
        {/* Header */}
        <div
          className={`p-4 sm:p-5 border-b flex items-center justify-between gap-3 ${
            isNight
              ? 'bg-slate-950/60 border-slate-800'
              : 'bg-gradient-to-r from-[#07382B] via-[#0B4F3E] to-[#07382B] text-white border-amber-300/40'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-400 text-stone-950 flex items-center justify-center shadow-md shrink-0">
              <Settings className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <h2 className={`text-base sm:text-lg font-black tracking-tight text-amber-300 ${
                isRTL ? 'font-serif' : 'font-sans'
              }`}>
                {t('settingsTitle')}
              </h2>
              <p className="text-[11px] sm:text-xs text-stone-300 dark:text-slate-400 font-bold">
                {t('settingsDesc')}
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              sound.playSound('click');
              onClose();
            }}
            className="w-9 h-9 rounded-xl bg-black/20 hover:bg-black/40 text-white flex items-center justify-center cursor-pointer transition-colors"
            title={t('close')}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* ======================================================== */}
          {/* OPTION 1: إخفاء نص القرآن (Hide Quran Text for Testing)   */}
          {/* ======================================================== */}
          <div
            className={`p-4 rounded-2xl border-2 transition-all ${
              settings.hideText
                ? isNight
                  ? 'bg-amber-400/10 border-amber-400 ring-2 ring-amber-400/20'
                  : 'bg-amber-50/80 border-amber-500 ring-2 ring-amber-400/30'
                : isNight
                ? 'bg-slate-950/40 border-slate-800'
                : 'bg-stone-50/70 border-stone-200'
            }`}
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    settings.hideText
                      ? 'bg-amber-400 text-stone-950 font-black'
                      : isNight
                      ? 'bg-slate-800 text-slate-400'
                      : 'bg-stone-200 text-stone-600'
                  }`}
                >
                  {settings.hideText ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm sm:text-base font-black">إخفاء نص القرآن الكريم</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                        settings.hideText
                          ? 'bg-amber-400 text-stone-950 font-black'
                          : 'bg-stone-200 text-stone-600 dark:bg-slate-800 dark:text-slate-400'
                      }`}
                    >
                      {settings.hideText ? 'مُفعَّل (مخفي)' : 'معطَّل (ظاهر)'}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 dark:text-slate-400 font-bold mt-0.5">
                    إخفاء النص لاختبار حفظ الطفل والتركيز على الاستماع غيباً بالكامل
                  </p>
                </div>
              </div>

              {/* Toggle Switch */}
              <button
                type="button"
                onClick={() => {
                  sound.playSound('click');
                  onUpdateSettings({ hideText: !settings.hideText });
                }}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  settings.hideText ? 'bg-amber-500' : isNight ? 'bg-slate-800' : 'bg-stone-300'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    settings.hideText
                      ? isRTL ? '-translate-x-5' : 'translate-x-5'
                      : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* ======================================================== */}
          {/* OPTION 2: تكبير أو تصغير نص القرآن (Font Size)           */}
          {/* ======================================================== */}
          <div
            className={`p-4 rounded-2xl border transition-all ${
              isNight ? 'bg-slate-950/40 border-slate-800' : 'bg-stone-50/70 border-stone-200'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Type className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-black">حجم خط نص القرآن الكريم</span>
              </div>
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                {FONT_SIZE_MAP[settings.fontSize].label}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              {(['small', 'normal', 'large', 'huge'] as QuranFontSize[]).map((sizeKey) => {
                const isSelected = settings.fontSize === sizeKey;
                return (
                  <button
                    key={sizeKey}
                    onClick={() => {
                      sound.playSound('click');
                      onUpdateSettings({ fontSize: sizeKey });
                    }}
                    className={`py-2.5 px-2 rounded-xl text-xs font-black border transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                      isSelected
                        ? 'bg-amber-400 text-stone-950 border-amber-400 shadow-md ring-2 ring-amber-400/40 scale-102'
                        : isNight
                        ? 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600'
                        : 'bg-white border-stone-200 text-stone-700 hover:border-amber-300'
                    }`}
                  >
                    <span>{FONT_SIZE_MAP[sizeKey].label.split(' ')[0]}</span>
                    <span className="text-[10px] opacity-75 font-mono">{FONT_SIZE_MAP[sizeKey].label.split(' ')[1]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ======================================================== */}
          {/* OPTION 3: نوع الخط الخاص بنص القرآن (Font Family)        */}
          {/* ======================================================== */}
          <div
            className={`p-4 rounded-2xl border transition-all ${
              isNight ? 'bg-slate-950/40 border-slate-800' : 'bg-stone-50/70 border-stone-200'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-black">نوع الخط الخاص بنص القرآن</span>
              </div>
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                {selectedFontMeta.nameArabic}
              </span>
            </div>

            <div className="space-y-2">
              {QURAN_FONT_FAMILIES.map((font) => {
                const isSelected = settings.fontFamily === font.id;
                return (
                  <button
                    key={font.id}
                    onClick={() => {
                      sound.playSound('click');
                      onUpdateSettings({ fontFamily: font.id });
                    }}
                    className={`w-full text-right p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      isSelected
                        ? 'bg-amber-400/20 border-amber-400 ring-2 ring-amber-400/40 text-stone-950 dark:text-amber-200'
                        : isNight
                        ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        : 'bg-white border-stone-200 text-stone-800 hover:border-amber-300'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs sm:text-sm font-black">{font.nameArabic}</span>
                        {font.id === 'amiri' && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-md bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 font-bold">
                            الافتراضي
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-stone-400 dark:text-slate-400 font-bold">
                        {font.nameSub}
                      </div>
                    </div>

                    <div className="text-left shrink-0">
                      <div className={`text-base sm:text-lg ${font.cssClass} text-emerald-900 dark:text-amber-300 font-bold`}>
                        {font.sampleText}
                      </div>
                    </div>

                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                        isSelected
                          ? 'bg-amber-400 text-stone-950 border-amber-400'
                          : 'border-stone-300 dark:border-slate-700 text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ======================================================== */}
          {/* OPTION 4: عدد مرات تكرار الآية (Ayah Repetitions)        */}
          {/* ======================================================== */}
          <div
            className={`p-4 rounded-2xl border transition-all ${
              isNight ? 'bg-slate-950/40 border-slate-800' : 'bg-stone-50/70 border-stone-200'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <Repeat className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-black">عدد مرات تكرار الآية</span>
              </div>
              <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                {settings.repeatCount === 1 ? 'مرة واحدة' : `${settings.repeatCount} مرات`}
              </span>
            </div>

            <p className="text-[11px] text-stone-500 dark:text-slate-400 font-bold mb-3">
              تتكرر الآية تلقائياً قبل الانتقال للآية التالية لمساعدة الطفل على التثبيت والترديد خلف الشيخ
            </p>

            <div className="grid grid-cols-5 gap-2">
              {([1, 2, 3, 5, 7] as RepeatCountOption[]).map((count) => {
                const isSelected = settings.repeatCount === count;
                return (
                  <button
                    key={count}
                    onClick={() => {
                      sound.playSound('click');
                      onUpdateSettings({ repeatCount: count });
                    }}
                    className={`py-2 px-1 rounded-xl text-center border transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5 ${
                      isSelected
                        ? 'bg-amber-400 text-stone-950 border-amber-400 shadow-md ring-2 ring-amber-400/40 font-black scale-105'
                        : isNight
                        ? 'bg-slate-900 border-slate-700 text-slate-300 hover:border-slate-600 font-bold'
                        : 'bg-white border-stone-200 text-stone-700 hover:border-amber-300 font-bold'
                    }`}
                  >
                    <span className="text-sm font-mono">{count}x</span>
                    <span className="text-[10px]">
                      {count === 1 ? 'مرة' : count === 2 ? 'مرتان' : `${count} مرات`}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ======================================================== */}
          {/* LIVE PREVIEW OF SELECTED COMBINATION                     */}
          {/* ======================================================== */}
          <div
            className={`p-4 rounded-2xl border-2 transition-all text-center relative overflow-hidden ${
              isNight
                ? 'bg-slate-950 border-amber-400/30'
                : 'bg-gradient-to-b from-amber-50/50 to-white border-[#D4AF37]/40'
            }`}
          >
            <div className="text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2">
              ۞ معاينة حية لنص القرآن الكريم ۞
            </div>

            {settings.hideText ? (
              <div className="py-4 text-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-400/20 text-amber-700 dark:text-amber-300 text-xs font-bold">
                  <EyeOff className="w-4 h-4" />
                  <span>النص القرآني مخفي حالياً لاختبار الحفظ والاستماع</span>
                </div>
              </div>
            ) : (
              <p className={`${selectedFontMeta.cssClass} ${FONT_SIZE_MAP[settings.fontSize].tailwind} font-black text-emerald-950 dark:text-amber-200 py-2`}>
                اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ﴿١﴾
              </p>
            )}

            <div className="text-[10px] text-stone-400 dark:text-slate-500 font-bold mt-1">
              الخط: {selectedFontMeta.nameArabic} · الحجم: {FONT_SIZE_MAP[settings.fontSize].label.split(' ')[0]} · التكرار: {settings.repeatCount}x
            </div>
          </div>

        </div>

        {/* Modal Footer */}
        <div
          className={`p-4 border-t flex items-center justify-between gap-3 ${
            isNight ? 'bg-slate-950 border-slate-800' : 'bg-stone-50 border-stone-200'
          }`}
        >
          <button
            onClick={() => {
              sound.playSound('click');
              onResetSettings();
            }}
            className="px-3 py-2 rounded-xl text-xs font-bold text-stone-500 hover:text-stone-800 dark:text-slate-400 dark:hover:text-slate-200 flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t('resetDefaults')}</span>
          </button>

          <button
            onClick={() => {
              sound.playSound('click');
              onClose();
            }}
            className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-700 to-[#0B4F3E] hover:brightness-110 text-white font-black text-xs sm:text-sm shadow-md cursor-pointer transition-all"
          >
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
};
