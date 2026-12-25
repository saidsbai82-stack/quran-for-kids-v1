import React from 'react';
import { BookOpen, Check, Headphones } from 'lucide-react';
import {
  RECITERS_CATALOG,
  RIWAYAT_CATALOG,
  ReciterType,
  RiwayahType,
  getLocalizedReciterDesc,
  getLocalizedReciterName,
  getLocalizedRiwayahDesc,
  getLocalizedRiwayahName,
  getRiwayahMeta
} from '../data/recitersAndRiwayat';
import { AppLanguage, getTranslation } from '../utils/i18n';
import { sound } from '../utils/audio';

interface ReciterRiwayahPopoverProps {
  currentLang: AppLanguage;
  isNight: boolean;
  activeReciter: ReciterType;
  onChangeReciter: (r: ReciterType) => void;
  activeRiwayah: RiwayahType;
  onChangeRiwayah: (riwayah: RiwayahType) => void;
  onClose: () => void;
  alignClass?: string;
}

export const ReciterRiwayahPopover: React.FC<ReciterRiwayahPopoverProps> = ({
  currentLang,
  isNight,
  activeReciter,
  onChangeReciter,
  activeRiwayah,
  onChangeRiwayah,
  onClose,
  alignClass
}) => {
  const t = (key: string) => getTranslation(currentLang, key);
  const isRTL = currentLang === 'ar';
  const activeRiwayahMeta = getRiwayahMeta(activeRiwayah);

  const warshReciters = RECITERS_CATALOG.filter((r) => r.riwayahGroup === 'warsh');
  const hafsReciters = RECITERS_CATALOG.filter((r) => r.riwayahGroup === 'hafs');

  const positionClass =
    alignClass || (isRTL ? 'right-1/2 translate-x-1/2' : 'left-1/2 -translate-x-1/2');

  return (
    <div
      className={`absolute top-full mt-2 w-72 sm:w-80 max-w-[calc(100vw-1.5rem)] rounded-3xl p-3 border shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-200 max-h-[75vh] overflow-y-auto ${positionClass} ${
        isNight
          ? 'bg-slate-900 border-slate-700 text-slate-100 shadow-slate-950'
          : 'bg-white border-stone-200 text-stone-900 shadow-emerald-950/20'
      }`}
    >
      {/* SECTION 1: Riwayah (Quranic Script) */}
      <div className="mb-3 pb-3 border-b border-stone-200/70 dark:border-slate-800">
        <div className="text-[11px] font-black text-emerald-800 dark:text-amber-300 mb-2 px-1 flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>{t('selectRiwayahTitle')}</span>
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-800 dark:text-amber-300">
            6 {t('riwayatCountLabel')}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1.5">
          {RIWAYAT_CATALOG.map((rw) => {
            const isSelected = activeRiwayah === rw.id;
            return (
              <button
                key={rw.id}
                onClick={() => {
                  onChangeRiwayah(rw.id);
                  sound.playSound('click');
                }}
                className={`py-1.5 px-2 rounded-xl border text-[11px] font-black transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  isSelected
                    ? isNight
                      ? 'bg-amber-400 text-stone-950 border-amber-400 shadow-xs'
                      : 'bg-[#0B4F3E] text-white border-[#07382B] shadow-xs'
                    : isNight
                    ? 'bg-slate-950/50 border-slate-800 text-slate-300 hover:border-slate-600'
                    : 'bg-stone-50 border-stone-200 text-stone-700 hover:border-emerald-300'
                }`}
                title={getLocalizedRiwayahDesc(rw, currentLang)}
              >
                <span className="truncate">{getLocalizedRiwayahName(rw, currentLang, true)}</span>
              </button>
            );
          })}
        </div>

        <p className="text-[10px] font-bold text-stone-500 dark:text-slate-400 mt-1.5 px-1 leading-snug">
          {getLocalizedRiwayahName(activeRiwayahMeta, currentLang, false)} ·{' '}
          {getLocalizedRiwayahDesc(activeRiwayahMeta, currentLang)}
        </p>
      </div>

      {/* SECTION 2: Reciter (12 Master Reciters grouped by Warsh / Hafs) */}
      <div>
        <div className="text-[11px] font-black text-emerald-800 dark:text-emerald-400 mb-2 px-1 flex items-center justify-between gap-2">
          <span className="flex items-center gap-1.5">
            <Headphones className="w-3.5 h-3.5 shrink-0" />
            <span>{t('selectReciter')}</span>
          </span>
          <span className="text-[10px] font-bold text-stone-500 dark:text-slate-400">
            {RECITERS_CATALOG.length} {t('recitersCountLabel')}
          </span>
        </div>

        {/* Group 1: Warsh Reciters */}
        <div className="mb-2.5">
          <div className="text-[10px] font-black uppercase tracking-wide text-amber-700 dark:text-amber-300 px-1.5 mb-1">
            ۞ {t('recitersGroupWarsh')} ({warshReciters.length})
          </div>
          <div className="space-y-1">
            {warshReciters.map((rec) => {
              const isSelected = activeReciter === rec.id;
              return (
                <button
                  key={rec.id}
                  onClick={() => {
                    onChangeReciter(rec.id);
                    onClose();
                    sound.playSound('pop');
                  }}
                  className={`w-full ${
                    isRTL ? 'text-right' : 'text-left'
                  } p-2 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-emerald-600/15 border-emerald-600 text-emerald-950 dark:text-emerald-200 ring-1 ring-emerald-500/30'
                      : isNight
                      ? 'bg-slate-950/40 border-slate-800 text-slate-300 hover:border-slate-700'
                      : 'bg-stone-50 border-stone-200 text-stone-800 hover:border-emerald-300'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-black truncate">
                      {getLocalizedReciterName(rec, currentLang)}
                    </div>
                    <div className="text-[10px] text-stone-500 dark:text-slate-400 font-bold truncate">
                      {getLocalizedReciterDesc(rec, currentLang)}
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Group 2: Hafs Reciters */}
        <div>
          <div className="text-[10px] font-black uppercase tracking-wide text-emerald-800 dark:text-emerald-400 px-1.5 mb-1">
            ۞ {t('recitersGroupHafs')} ({hafsReciters.length})
          </div>
          <div className="space-y-1">
            {hafsReciters.map((rec) => {
              const isSelected = activeReciter === rec.id;
              return (
                <button
                  key={rec.id}
                  onClick={() => {
                    onChangeReciter(rec.id);
                    onClose();
                    sound.playSound('pop');
                  }}
                  className={`w-full ${
                    isRTL ? 'text-right' : 'text-left'
                  } p-2 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    isSelected
                      ? 'bg-emerald-600/15 border-emerald-600 text-emerald-950 dark:text-emerald-200 ring-1 ring-emerald-500/30'
                      : isNight
                      ? 'bg-slate-950/40 border-slate-800 text-slate-300 hover:border-slate-700'
                      : 'bg-stone-50 border-stone-200 text-stone-800 hover:border-emerald-300'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-black truncate">
                      {getLocalizedReciterName(rec, currentLang)}
                    </div>
                    <div className="text-[10px] text-stone-500 dark:text-slate-400 font-bold truncate">
                      {getLocalizedReciterDesc(rec, currentLang)}
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
