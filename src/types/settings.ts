export type QuranFontFamily = 'amiri' | 'naskh' | 'scheherazade' | 'lateef' | 'tajawal';

export type QuranFontSize = 'small' | 'normal' | 'large' | 'huge';

export type RepeatCountOption = 1 | 2 | 3 | 5 | 7;

export interface QuranSettings {
  hideText: boolean;
  fontSize: QuranFontSize;
  fontFamily: QuranFontFamily;
  repeatCount: RepeatCountOption;
}

export const DEFAULT_QURAN_SETTINGS: QuranSettings = {
  hideText: false,
  fontSize: 'large',
  fontFamily: 'amiri',
  repeatCount: 1,
};

const SETTINGS_STORAGE_KEY = 'quran_app_reader_settings_v1';

export function loadQuranSettings(): QuranSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_QURAN_SETTINGS,
        ...parsed,
      };
    }
  } catch {
    // fallback to defaults
  }
  return DEFAULT_QURAN_SETTINGS;
}

export function saveQuranSettings(settings: QuranSettings): void {
  try {
    localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // ignore
  }
}

export interface QuranFontFamilyMeta {
  id: QuranFontFamily;
  nameArabic: string;
  nameSub: string;
  cssClass: string;
  sampleText: string;
}

export const QURAN_FONT_FAMILIES: QuranFontFamilyMeta[] = [
  {
    id: 'amiri',
    nameArabic: 'خط المصحف الأميري',
    nameSub: 'رسم المصحف العثماني الكلاسيكي',
    cssClass: 'font-quran-amiri',
    sampleText: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  },
  {
    id: 'naskh',
    nameArabic: 'خط النسخ الواضح',
    nameSub: 'سهل ومريح لقراءة الأطفال',
    cssClass: 'font-quran-naskh',
    sampleText: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  },
  {
    id: 'scheherazade',
    nameArabic: 'خط شَهْرَزاد القرآني',
    nameSub: 'رسم بديع وأصيل بالحركات',
    cssClass: 'font-quran-scheherazade',
    sampleText: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  },
  {
    id: 'lateef',
    nameArabic: 'خط لَطِيف القرآني',
    nameSub: 'حركات متباعدة وواضحة جداً',
    cssClass: 'font-quran-lateef',
    sampleText: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  },
  {
    id: 'tajawal',
    nameArabic: 'خط تَجْوَال المعاصر',
    nameSub: 'خط حديث ومريح للعين',
    cssClass: 'font-quran-tajawal',
    sampleText: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
  },
];

export const FONT_SIZE_MAP: Record<QuranFontSize, { label: string; tailwind: string; scale: string }> = {
  small: { label: 'صغير (A-)', tailwind: 'text-lg sm:text-xl md:text-2xl leading-loose', scale: '0.85' },
  normal: { label: 'متوسط (A)', tailwind: 'text-xl sm:text-2xl md:text-3xl leading-loose', scale: '1.0' },
  large: { label: 'كبير (A+)', tailwind: 'text-2xl sm:text-3xl md:text-4xl leading-loose', scale: '1.25' },
  huge: { label: 'كبير جداً (A++)', tailwind: 'text-3xl sm:text-4xl md:text-5xl leading-relaxed', scale: '1.5' },
};
