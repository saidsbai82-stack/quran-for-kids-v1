import { AppLanguage } from '../utils/i18n';

export type RiwayahType = 'warsh' | 'hafs' | 'qaloon' | 'duri' | 'shubah' | 'soosi';

export type ReciterType =
  | 'minshawi'
  | 'abdulbasit'
  | 'aldosary_warsh'
  | 'yassin_warsh'
  | 'husary_muallim'
  | 'alafasy'
  | 'muaiqly'
  | 'sudais'
  | 'shuraym'
  | 'ghamdi'
  | 'dosari_hafs'
  | 'tunaiji';

export interface RiwayahMeta {
  id: RiwayahType;
  /** Key used on fawazahmed0/quran-api CDN; null means use alquran.cloud quran-uthmani (Hafs) */
  fawazEdition: string | null;
  nameAr: string;
  nameFr: string;
  nameEs: string;
  nameEn: string;
  shortAr: string;
  shortFr: string;
  shortEs: string;
  shortEn: string;
  descAr: string;
  descFr: string;
  descEs: string;
  descEn: string;
  audioGroup: 'warsh' | 'hafs';
}

export interface ReciterMeta {
  id: ReciterType;
  folder: string;
  riwayahGroup: 'warsh' | 'hafs';
  nameAr: string;
  nameFr: string;
  nameEs: string;
  nameEn: string;
  descAr: string;
  descFr: string;
  descEs: string;
  descEn: string;
}

export const RIWAYAT_CATALOG: RiwayahMeta[] = [
  {
    id: 'warsh',
    fawazEdition: 'ara-quranwarsh',
    nameAr: 'رواية ورش عن نافع',
    nameFr: 'Récitation Warsh',
    nameEs: 'Recitación Warsh',
    nameEn: 'Warsh Narration',
    shortAr: 'ورش',
    shortFr: 'Warsh',
    shortEs: 'Warsh',
    shortEn: 'Warsh',
    descAr: 'عن الإمام نافع المدني من طريق الأزرق (المغرب والمغرب العربي)',
    descFr: 'D’après Nafi’ Al-Madani (Maghreb & Afrique du Nord)',
    descEs: 'Según Nafi’ Al-Madani (Magreb y Norte de África)',
    descEn: 'From Nafi’ Al-Madani via Al-Azraq (North & West Africa)',
    audioGroup: 'warsh'
  },
  {
    id: 'hafs',
    fawazEdition: null,
    nameAr: 'رواية حفص عن عاصم',
    nameFr: 'Récitation Hafs',
    nameEs: 'Recitación Hafs',
    nameEn: 'Hafs Narration',
    shortAr: 'حفص',
    shortFr: 'Hafs',
    shortEs: 'Hafs',
    shortEn: 'Hafs',
    descAr: 'عن الإمام عاصم الكوفي من طريق الشاطبية (المشرق الإسلامي)',
    descFr: 'D’après Asim Al-Kufi (la plus répandue dans le monde)',
    descEs: 'Según Asim Al-Kufi (la más extendida en el mundo)',
    descEn: 'From Asim Al-Kufi via Ash-Shatibiyyah (Global standard)',
    audioGroup: 'hafs'
  },
  {
    id: 'qaloon',
    fawazEdition: 'ara-quranqaloon',
    nameAr: 'رواية قالون عن نافع',
    nameFr: 'Récitation Qaloon',
    nameEs: 'Recitación Qaloon',
    nameEn: 'Qaloon Narration',
    shortAr: 'قالون',
    shortFr: 'Qaloon',
    shortEs: 'Qaloon',
    shortEn: 'Qaloon',
    descAr: 'عن الإمام نافع المدني (تونس وليبيا وموريتانيا)',
    descFr: 'D’après Nafi’ Al-Madani (Tunisie & Libye)',
    descEs: 'Según Nafi’ Al-Madani (Túnez y Libia)',
    descEn: 'From Nafi’ Al-Madani (Tunisia & Libya)',
    audioGroup: 'warsh'
  },
  {
    id: 'duri',
    fawazEdition: 'ara-qurandoori',
    nameAr: 'رواية الدوري عن أبي عمرو',
    nameFr: 'Récitation Al-Duri',
    nameEs: 'Recitación Al-Duri',
    nameEn: 'Al-Duri Narration',
    shortAr: 'الدوري',
    shortFr: 'Al-Duri',
    shortEs: 'Al-Duri',
    shortEn: 'Al-Duri',
    descAr: 'عن الإمام أبي عمرو البصري (السودان وشرق إفريقيا)',
    descFr: 'D’après Abu Amr Al-Basri (Soudan & Afrique de l’Est)',
    descEs: 'Según Abu Amr Al-Basri (Sudán y África Oriental)',
    descEn: 'From Abu Amr Al-Basri (Sudan & East Africa)',
    audioGroup: 'hafs'
  },
  {
    id: 'shubah',
    fawazEdition: 'ara-quranshouba',
    nameAr: 'رواية شعبة عن عاصم',
    nameFr: 'Récitation Shu’bah',
    nameEs: 'Recitación Shu’bah',
    nameEn: 'Shu’bah Narration',
    shortAr: 'شعبة',
    shortFr: 'Shu’bah',
    shortEs: 'Shu’bah',
    shortEn: 'Shu’bah',
    descAr: 'الرواية الثانية عن الإمام عاصم بن أبي النجود الكوفي',
    descFr: 'Deuxième transmission d’après l’Imam Asim Al-Kufi',
    descEs: 'Segunda transmisión del Imam Asim Al-Kufi',
    descEn: 'Second narration from Imam Asim Al-Kufi',
    audioGroup: 'hafs'
  },
  {
    id: 'soosi',
    fawazEdition: 'ara-quransoosi',
    nameAr: 'رواية السوسي عن أبي عمرو',
    nameFr: 'Récitation Al-Soosi',
    nameEs: 'Recitación Al-Soosi',
    nameEn: 'Al-Soosi Narration',
    shortAr: 'السوسي',
    shortFr: 'Al-Soosi',
    shortEs: 'Al-Soosi',
    shortEn: 'Al-Soosi',
    descAr: 'عن الإمام أبي عمرو بن العلاء البصري',
    descFr: 'D’après l’Imam Abu Amr Al-Basri',
    descEs: 'Según el Imam Abu Amr Al-Basri',
    descEn: 'From Imam Abu Amr Al-Basri',
    audioGroup: 'hafs'
  }
];

export const RECITERS_CATALOG: ReciterMeta[] = [
  // ==================== رواية ورش عن نافع (Warsh) ====================
  {
    id: 'abdulbasit',
    folder: 'warsh/warsh_Abdul_Basit_128kbps',
    riwayahGroup: 'warsh',
    nameAr: 'الشيخ عبد الباسط عبد الصمد',
    nameFr: 'Cheikh Abdul Basit Abdus Samad',
    nameEs: 'Sheij Abdul Basit Abdus Samad',
    nameEn: 'Sheikh Abdul Basit Abdus Samad',
    descAr: 'رواية ورش عن نافع · مجوّد ومرتل خاشع',
    descFr: 'Récitation Warsh · Voix claire et émouvante',
    descEs: 'Recitación Warsh · Voz clara y serena',
    descEn: 'Warsh Narration · Classic clear recitation'
  },
  {
    id: 'aldosary_warsh',
    folder: 'warsh/warsh_ibrahim_aldosary_128kbps',
    riwayahGroup: 'warsh',
    nameAr: 'الشيخ إبراهيم الدوسري',
    nameFr: 'Cheikh Ibrahim Al-Dosary',
    nameEs: 'Sheij Ibrahim Al-Dosary',
    nameEn: 'Sheikh Ibrahim Al-Dosary',
    descAr: 'رواية ورش عن نافع · ترتيل تعليمي هادئ',
    descFr: 'Récitation Warsh · Rythme calme et posé',
    descEs: 'Recitación Warsh · Ritmo pausado',
    descEn: 'Warsh Narration · Calm steady pace'
  },
  {
    id: 'yassin_warsh',
    folder: 'warsh/warsh_yassin_al_jazaery_64kbps',
    riwayahGroup: 'warsh',
    nameAr: 'الشيخ ياسين الجزائري',
    nameFr: 'Cheikh Yassin Al-Jazaery',
    nameEs: 'Sheij Yassin Al-Jazaery',
    nameEn: 'Sheikh Yassin Al-Jazaery',
    descAr: 'رواية ورش عن نافع · الأداء المغاربي الأصيل',
    descFr: 'Récitation Warsh · Style maghrébin authentique',
    descEs: 'Recitación Warsh · Estilo magrebí auténtico',
    descEn: 'Warsh Narration · Authentic Maghrebi style'
  },

  // ==================== رواية حفص عن عاصم (Hafs) ====================
  {
    id: 'minshawi',
    folder: 'Minshawy_Teacher_128kbps',
    riwayahGroup: 'hafs',
    nameAr: 'الشيخ محمد صديق المنشاوي',
    nameFr: 'Cheikh Mohamed Siddiq El-Menchaoui',
    nameEs: 'Sheij Muhammad Siddiq Al-Minshawi',
    nameEn: 'Sheikh Muhammad Siddiq Al-Minshawi',
    descAr: 'المصحف المعلم للأطفال (رواية حفص)',
    descFr: 'Mushaf d’enseignement avec enfants (Hafs)',
    descEs: 'Corán educativo para niños (Hafs)',
    descEn: 'Teacher Edition with children (Hafs)'
  },
  {
    id: 'husary_muallim',
    folder: 'Husary_Muallim_128kbps',
    riwayahGroup: 'hafs',
    nameAr: 'الشيخ محمود خليل الحصري',
    nameFr: 'Cheikh Mahmoud Khalil Al-Housary',
    nameEs: 'Sheij Mahmud Jalil Al-Husary',
    nameEn: 'Sheikh Mahmoud Khalil Al-Husary',
    descAr: 'المصحف المعلم · إتقان المخارج والتجويد (حفص)',
    descFr: 'Mushaf d’enseignement · Articulation parfaite (Hafs)',
    descEs: 'Corán educativo · Articulación perfecta (Hafs)',
    descEn: 'Teacher Edition · Precise articulation (Hafs)'
  },
  {
    id: 'alafasy',
    folder: 'Alafasy_128kbps',
    riwayahGroup: 'hafs',
    nameAr: 'الشيخ مشاري راشد العفاسي',
    nameFr: 'Cheikh Mishary Rashid Alafasy',
    nameEs: 'Sheij Mishary Rashid Alafasy',
    nameEn: 'Sheikh Mishary Rashid Alafasy',
    descAr: 'ترتيل عذب وواضح (رواية حفص)',
    descFr: 'Récitation douce et limpide (Hafs)',
    descEs: 'Recitación melodiosa y clara (Hafs)',
    descEn: 'Melodious & clear recitation (Hafs)'
  },
  {
    id: 'muaiqly',
    folder: 'MaherAlMuaiqly128kbps',
    riwayahGroup: 'hafs',
    nameAr: 'الشيخ ماهر المعيقلي',
    nameFr: 'Cheikh Maher Al-Muaiqly',
    nameEs: 'Sheij Maher Al-Muaiqly',
    nameEn: 'Sheikh Maher Al-Muaiqly',
    descAr: 'إمام الحرم المكي · صوت خاشع محبب للناشئة (حفص)',
    descFr: 'Imam de La Mecque · Voix apaisante (Hafs)',
    descEs: 'Imam de La Meca · Voz serena (Hafs)',
    descEn: 'Makkah Imam · Soothing recitation (Hafs)'
  },
  {
    id: 'sudais',
    folder: 'Abdurrahmaan_As-Sudais_192kbps',
    riwayahGroup: 'hafs',
    nameAr: 'الشيخ عبد الرحمن السديس',
    nameFr: 'Cheikh Abdurrahman As-Sudais',
    nameEs: 'Sheij Abdurrahman As-Sudais',
    nameEn: 'Sheikh Abdurrahman As-Sudais',
    descAr: 'إمام الحرم المكي · تلاوة ندية عالية الوضوح (حفص)',
    descFr: 'Imam de La Mecque · Haute clarté (Hafs)',
    descEs: 'Imam de La Meca · Alta claridad (Hafs)',
    descEn: 'Makkah Imam · Crystal clear recitation (Hafs)'
  },
  {
    id: 'shuraym',
    folder: 'Saood_ash-Shuraym_128kbps',
    riwayahGroup: 'hafs',
    nameAr: 'الشيخ سعود الشريم',
    nameFr: 'Cheikh Saoud Ash-Shuraym',
    nameEs: 'Sheij Saud Ash-Shuraym',
    nameEn: 'Sheikh Saud Ash-Shuraym',
    descAr: 'قراءة متزنة واضحة المخارج (رواية حفص)',
    descFr: 'Récitation posée et distincte (Hafs)',
    descEs: 'Recitación equilibrada y clara (Hafs)',
    descEn: 'Balanced & distinct recitation (Hafs)'
  },
  {
    id: 'ghamdi',
    folder: 'Ghamadi_40kbps',
    riwayahGroup: 'hafs',
    nameAr: 'الشيخ سعد الغامدي',
    nameFr: 'Cheikh Saad Al-Ghamdi',
    nameEs: 'Sheij Saad Al-Ghamdi',
    nameEn: 'Sheikh Saad Al-Ghamdi',
    descAr: 'ترتيل سلس ميسر للحفظ والمراجعة (حفص)',
    descFr: 'Récitation fluide idéale pour réviser (Hafs)',
    descEs: 'Recitación fluida ideal para memorizar (Hafs)',
    descEn: 'Smooth pace ideal for memorization (Hafs)'
  },
  {
    id: 'dosari_hafs',
    folder: 'Yasser_Ad-Dussary_128kbps',
    riwayahGroup: 'hafs',
    nameAr: 'الشيخ ياسر الدوسري',
    nameFr: 'Cheikh Yasser Al-Dosari',
    nameEs: 'Sheij Yasser Al-Dosari',
    nameEn: 'Sheikh Yasser Al-Dosari',
    descAr: 'إمام الحرم المكي · صوت مؤثر وجميل (حفص)',
    descFr: 'Imam de La Mecque · Voix expressive (Hafs)',
    descEs: 'Imam de La Meca · Voz expresiva (Hafs)',
    descEn: 'Makkah Imam · Expressive recitation (Hafs)'
  },
  {
    id: 'tunaiji',
    folder: 'Khalefa_Al_Tunaiji_64kbps',
    riwayahGroup: 'hafs',
    nameAr: 'الشيخ خليفة الطنيجي',
    nameFr: 'Cheikh Khalifa Al-Tunaiji',
    nameEs: 'Sheij Jalifa Al-Tunaiji',
    nameEn: 'Sheikh Khalifa Al-Tunaiji',
    descAr: 'ترتيل تعليمي متقن للأحكام (رواية حفص)',
    descFr: 'Récitation éducative et soignée (Hafs)',
    descEs: 'Recitación educativa muy cuidada (Hafs)',
    descEn: 'Careful educational recitation (Hafs)'
  }
];

export function isValidRiwayah(val: string | null | undefined): val is RiwayahType {
  return RIWAYAT_CATALOG.some((r) => r.id === val);
}

export function isValidReciter(val: string | null | undefined): val is ReciterType {
  return RECITERS_CATALOG.some((r) => r.id === val);
}

export function getRiwayahMeta(id: RiwayahType): RiwayahMeta {
  return RIWAYAT_CATALOG.find((r) => r.id === id) || RIWAYAT_CATALOG[0];
}

export function getReciterMeta(id: ReciterType): ReciterMeta {
  return RECITERS_CATALOG.find((r) => r.id === id) || RECITERS_CATALOG.find((r) => r.id === 'minshawi')!;
}

export function getLocalizedRiwayahName(meta: RiwayahMeta, lang: AppLanguage, short = false): string {
  if (lang === 'fr') return short ? meta.shortFr : meta.nameFr;
  if (lang === 'es') return short ? meta.shortEs : meta.nameEs;
  if (lang === 'en') return short ? meta.shortEn : meta.nameEn;
  return short ? meta.shortAr : meta.nameAr;
}

export function getLocalizedRiwayahDesc(meta: RiwayahMeta, lang: AppLanguage): string {
  if (lang === 'fr') return meta.descFr;
  if (lang === 'es') return meta.descEs;
  if (lang === 'en') return meta.descEn;
  return meta.descAr;
}

export function getLocalizedReciterName(meta: ReciterMeta, lang: AppLanguage): string {
  if (lang === 'fr') return meta.nameFr;
  if (lang === 'es') return meta.nameEs;
  if (lang === 'en') return meta.nameEn;
  return meta.nameAr;
}

export function getLocalizedReciterDesc(meta: ReciterMeta, lang: AppLanguage): string {
  if (lang === 'fr') return meta.descFr;
  if (lang === 'es') return meta.descEs;
  if (lang === 'en') return meta.descEn;
  return meta.descAr;
}
