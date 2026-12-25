/**
 * Arabic Educational Data for Children
 * Features:
 * - 28 Letters with Short Vowels (Harakat), Long Vowels (Mudood: Alif, Waw, Yaa),
 *   Tanween (Fath, Damm, Kasr), and Letter Forms.
 * - Clean pronunciation without tanween for base letter cards.
 * - Spanish translations for vocabulary and labels.
 * - Spanish/Western number representations (1, 2, 3...) with Arabic & Spanish names.
 */

export interface HarakahDetail {
  char: string;
  word: string;
  icon: string;
}

export interface LetterInfo {
  id: number;
  char: string;
  name: string;
  nameAr: string;
  color: string;
  exampleWord: string;
  exampleTranslation: string; // Spanish
  emoji: string;
  forms: {
    isolated: string;
    initial: string;
    medial: string;
    final: string;
  };
  shortVowels: {
    fatha: HarakahDetail;
    damma: HarakahDetail;
    kasra: HarakahDetail;
    sukun: HarakahDetail;
  };
  longVowels: {
    alif: HarakahDetail; // مد بالألف
    waw: HarakahDetail;  // مد بالواو
    yaa: HarakahDetail;  // مد بالياء
  };
  tanween: {
    fath: HarakahDetail; // تنوين فتح
    damm: HarakahDetail; // تنوين ضم
    kasr: HarakahDetail; // تنوين كسر
  };
  sentence: string;
}

export const ARABIC_LETTERS: LetterInfo[] = [
  {
    id: 1,
    char: 'أ',
    name: 'ألف',
    nameAr: 'أَلِف',
    color: 'from-amber-400 to-orange-500',
    exampleWord: 'أَسَد',
    exampleTranslation: 'León',
    emoji: '🦁',
    forms: { isolated: 'أ', initial: 'أَ', medial: 'ـأَ', final: 'ـأ' },
    shortVowels: {
      fatha: { char: 'أَ', word: 'أَسَد', icon: '🦁' },
      damma: { char: 'أُ', word: 'أُذُن', icon: '👂' },
      kasra: { char: 'إِ', word: 'إِبْرِيق', icon: '🫖' },
      sukun: { char: 'أْ', word: 'فَأْر', icon: '🐭' }
    },
    longVowels: {
      alif: { char: 'آ', word: 'آدَم', icon: '👦' },
      waw: { char: 'أُو', word: 'أُولَى', icon: '🥇' },
      yaa: { char: 'إِي', word: 'إِيمَان', icon: '✨' }
    },
    tanween: {
      fath: { char: 'أً', word: 'مَلْجَأً', icon: '🏠' },
      damm: { char: 'أٌ', word: 'مَلْجَأٌ', icon: '🏕️' },
      kasr: { char: 'أٍ', word: 'مَلْجَإٍ', icon: '🛡️' }
    },
    sentence: 'الأَسَد مَلِك الغَابَة'
  },
  {
    id: 2,
    char: 'ب',
    name: 'باء',
    nameAr: 'بَاء',
    color: 'from-emerald-400 to-teal-500',
    exampleWord: 'بَطَّة',
    exampleTranslation: 'Pato',
    emoji: '🦆',
    forms: { isolated: 'ب', initial: 'بـ', medial: 'ـبـ', final: 'ـب' },
    shortVowels: {
      fatha: { char: 'بَ', word: 'بَطَّة', icon: '🦆' },
      damma: { char: 'بُ', word: 'بُرْتُقَال', icon: '🍊' },
      kasra: { char: 'بِ', word: 'بِنْت', icon: '👧' },
      sukun: { char: 'بْ', word: 'حَبْل', icon: '🪢' }
    },
    longVowels: {
      alif: { char: 'بَا', word: 'بَاب', icon: '🚪' },
      waw: { char: 'بُو', word: 'بُومَة', icon: '🦉' },
      yaa: { char: 'بِي', word: 'بِيئَة', icon: '🌱' }
    },
    tanween: {
      fath: { char: 'بًا', word: 'كِتَابًا', icon: '📖' },
      damm: { char: 'بٌ', word: 'كِتَابٌ', icon: '📚' },
      kasr: { char: 'بٍ', word: 'كِتَابٍ', icon: '📝' }
    },
    sentence: 'البَطَّة تَسْبَح فِي المَاء'
  },
  {
    id: 3,
    char: 'ت',
    name: 'تاء',
    nameAr: 'تَاء',
    color: 'from-rose-400 to-pink-500',
    exampleWord: 'تُفَّاح',
    exampleTranslation: 'Manzana',
    emoji: '🍎',
    forms: { isolated: 'ت', initial: 'تـ', medial: 'ـتـ', final: 'ـت' },
    shortVowels: {
      fatha: { char: 'تَ', word: 'تَمْر', icon: '🌴' },
      damma: { char: 'تُ', word: 'تُفَّاح', icon: '🍎' },
      kasra: { char: 'تِ', word: 'تِمْسَاح', icon: '🐊' },
      sukun: { char: 'تْ', word: 'كَتْكُوت', icon: '🐥' }
    },
    longVowels: {
      alif: { char: 'تَا', word: 'تَاج', icon: '👑' },
      waw: { char: 'تُو', word: 'تُوت', icon: '🫐' },
      yaa: { char: 'تِي', word: 'تِين', icon: '🍈' }
    },
    tanween: {
      fath: { char: 'تًا', word: 'بَيْتًا', icon: '🏡' },
      damm: { char: 'تٌ', word: 'بَيْتٌ', icon: '🏠' },
      kasr: { char: 'تٍ', word: 'بَيْتٍ', icon: '🏘️' }
    },
    sentence: 'التُّفَّاح لَذِيذ وَمُفِيد'
  },
  {
    id: 4,
    char: 'ث',
    name: 'ثاء',
    nameAr: 'ثَاء',
    color: 'from-sky-400 to-blue-500',
    exampleWord: 'ثَعْلَب',
    exampleTranslation: 'Zorro',
    emoji: '🦊',
    forms: { isolated: 'ث', initial: 'ثـ', medial: 'ـثـ', final: 'ـث' },
    shortVowels: {
      fatha: { char: 'ثَ', word: 'ثَعْلَب', icon: '🦊' },
      damma: { char: 'ثُ', word: 'ثُعْبَان', icon: '🐍' },
      kasra: { char: 'ثِ', word: 'ثِيَاب', icon: '👕' },
      sukun: { char: 'ثْ', word: 'كُمَّثْرَى', icon: '🍐' }
    },
    longVowels: {
      alif: { char: 'ثَا', word: 'ثَالِث', icon: '🥉' },
      waw: { char: 'ثُو', word: 'ثُوم', icon: '🧄' },
      yaa: { char: 'ثِي', word: 'ثِيرَان', icon: '🐂' }
    },
    tanween: {
      fath: { char: 'ثًا', word: 'أَثَاثًا', icon: '🛋️' },
      damm: { char: 'ثٌ', word: 'أَثَاثٌ', icon: '🪑' },
      kasr: { char: 'ثٍ', word: 'أَثَاثٍ', icon: '🚪' }
    },
    sentence: 'الثَّعْلَب حَيَوَان ذَكِي'
  },
  {
    id: 5,
    char: 'ج',
    name: 'جيم',
    nameAr: 'جِيم',
    color: 'from-amber-500 to-yellow-600',
    exampleWord: 'جَمَل',
    exampleTranslation: 'Camello',
    emoji: '🐪',
    forms: { isolated: 'ج', initial: 'جـ', medial: 'ـجـ', final: 'ـج' },
    shortVowels: {
      fatha: { char: 'جَ', word: 'جَمَل', icon: '🐪' },
      damma: { char: 'جُ', word: 'جُبْن', icon: '🧀' },
      kasra: { char: 'جِ', word: 'جِدَار', icon: '🧱' },
      sukun: { char: 'جْ', word: 'نَجْم', icon: '⭐' }
    },
    longVowels: {
      alif: { char: 'جَا', word: 'جَائِزَة', icon: '🏆' },
      waw: { char: 'جُو', word: 'جُوع', icon: '🥪' },
      yaa: { char: 'جِي', word: 'جِيرَان', icon: '🏘️' }
    },
    tanween: {
      fath: { char: 'جًا', word: 'فَوْجًا', icon: '👥' },
      damm: { char: 'جٌ', word: 'بُرْجٌ', icon: '🗼' },
      kasr: { char: 'جٍ', word: 'ثَلْجٍ', icon: '❄️' }
    },
    sentence: 'الجَمَل سَفِينَة الصَّحْرَاء'
  },
  {
    id: 6,
    char: 'ح',
    name: 'حاء',
    nameAr: 'حَاء',
    color: 'from-violet-400 to-purple-500',
    exampleWord: 'حِصَان',
    exampleTranslation: 'Caballo',
    emoji: '🐎',
    forms: { isolated: 'ح', initial: 'حـ', medial: 'ـحـ', final: 'ـح' },
    shortVowels: {
      fatha: { char: 'حَ', word: 'حَمَامَة', icon: '🕊️' },
      damma: { char: 'حُ', word: 'حُوت', icon: '🐋' },
      kasra: { char: 'حِ', word: 'حِصَان', icon: '🐎' },
      sukun: { char: 'حْ', word: 'بَحْر', icon: '🌊' }
    },
    longVowels: {
      alif: { char: 'حَا', word: 'حَافِلَة', icon: '🚌' },
      waw: { char: 'حُو', word: 'حُورِيَّة', icon: '🧜‍♀️' },
      yaa: { char: 'حِي', word: 'حِيتَان', icon: '🐋' }
    },
    tanween: {
      fath: { char: 'حًا', word: 'مِصْبَاحًا', icon: '💡' },
      damm: { char: 'حٌ', word: 'فَلَّاحٌ', icon: '👨‍🌾' },
      kasr: { char: 'حٍ', word: 'تُفَّاحٍ', icon: '🍎' }
    },
    sentence: 'الحِصَان يَجْرِي بِسُرْعَة'
  },
  {
    id: 7,
    char: 'خ',
    name: 'خاء',
    nameAr: 'خَاء',
    color: 'from-lime-500 to-green-600',
    exampleWord: 'خَرُوف',
    exampleTranslation: 'Oveja',
    emoji: '🐑',
    forms: { isolated: 'خ', initial: 'خـ', medial: 'ـخـ', final: 'ـخ' },
    shortVowels: {
      fatha: { char: 'خَ', word: 'خَرُوف', icon: '🐑' },
      damma: { char: 'خُ', word: 'خُبْز', icon: '🍞' },
      kasra: { char: 'خِ', word: 'خِيَار', icon: '🥒' },
      sukun: { char: 'خْ', word: 'نَخْلَة', icon: '🌴' }
    },
    longVowels: {
      alif: { char: 'خَا', word: 'خَاتَم', icon: '💍' },
      waw: { char: 'خُو', word: 'خَوْخ', icon: '🍑' },
      yaa: { char: 'خِي', word: 'نَخِيل', icon: '🌴' }
    },
    tanween: {
      fath: { char: 'خًا', word: 'فَرْخًا', icon: '🐥' },
      damm: { char: 'خٌ', word: 'صَارُوخٌ', icon: '🚀' },
      kasr: { char: 'خٍ', word: 'مَطْبَخٍ', icon: '🍳' }
    },
    sentence: 'الخَرُوف صُوفُه أَبْيَض نَاعِم'
  },
  {
    id: 8,
    char: 'د',
    name: 'دال',
    nameAr: 'دَال',
    color: 'from-cyan-400 to-blue-500',
    exampleWord: 'دُب',
    exampleTranslation: 'Oso',
    emoji: '🐻',
    forms: { isolated: 'د', initial: 'د', medial: 'ـد', final: 'ـد' },
    shortVowels: {
      fatha: { char: 'دَ', word: 'دَرَّاجَة', icon: '🚲' },
      damma: { char: 'دُ', word: 'دُب', icon: '🐻' },
      kasra: { char: 'دِ', word: 'دِيك', icon: '🐓' },
      sukun: { char: 'دْ', word: 'بَدْر', icon: '🌕' }
    },
    longVowels: {
      alif: { char: 'دَا', word: 'دَار', icon: '🏡' },
      waw: { char: 'دُو', word: 'دُولَاب', icon: '🚪' },
      yaa: { char: 'دِي', word: 'دِيك', icon: '🐓' }
    },
    tanween: {
      fath: { char: 'دًا', word: 'وَلَدًا', icon: '👦' },
      damm: { char: 'دٌ', word: 'أَسَدٌ', icon: '🦁' },
      kasr: { char: 'دٍ', word: 'وَرْدٍ', icon: '🌹' }
    },
    sentence: 'الدُّب يُحِب العَسَل'
  },
  {
    id: 9,
    char: 'ذ',
    name: 'ذال',
    nameAr: 'ذَال',
    color: 'from-orange-400 to-red-500',
    exampleWord: 'ذُرَة',
    exampleTranslation: 'Maíz',
    emoji: '🌽',
    forms: { isolated: 'ذ', initial: 'ذ', medial: 'ـذ', final: 'ـذ' },
    shortVowels: {
      fatha: { char: 'ذَ', word: 'ذَهَب', icon: '👑' },
      damma: { char: 'ذُ', word: 'ذُرَة', icon: '🌽' },
      kasra: { char: 'ذِ', word: 'ذِئْب', icon: '🐺' },
      sukun: { char: 'ذْ', word: 'جِذْر', icon: '🌱' }
    },
    longVowels: {
      alif: { char: 'ذَا', word: 'ذَاكِرَة', icon: '🧠' },
      waw: { char: 'ذُو', word: 'بُذُور', icon: '🌰' },
      yaa: { char: 'ذِي', word: 'مُذِيع', icon: '🎙️' }
    },
    tanween: {
      fath: { char: 'ذًا', word: 'تِلْمِيذًا', icon: '🧑‍🎓' },
      damm: { char: 'ذٌ', word: 'ذِئْبٌ', icon: '🐺' },
      kasr: { char: 'ذٍ', word: 'أُسْتَاذٍ', icon: '👨‍🏫' }
    },
    sentence: 'الذُّرَة صَفْرَاء حُلْوَة المَذَاق'
  },
  {
    id: 10,
    char: 'ر',
    name: 'راء',
    nameAr: 'رَاء',
    color: 'from-fuchsia-400 to-purple-600',
    exampleWord: 'رُمَّان',
    exampleTranslation: 'Granada',
    emoji: '🫐',
    forms: { isolated: 'ر', initial: 'ر', medial: 'ـر', final: 'ـر' },
    shortVowels: {
      fatha: { char: 'رَ', word: 'رَجُل', icon: '👨' },
      damma: { char: 'رُ', word: 'رُمَّان', icon: '🫐' },
      kasra: { char: 'رِ', word: 'رِيشَة', icon: '🪶' },
      sukun: { char: 'رْ', word: 'وَرْدَة', icon: '🌹' }
    },
    longVowels: {
      alif: { char: 'رَا', word: 'رَاعِي', icon: '👨‍🌾' },
      waw: { char: 'رُو', word: 'رُومَان', icon: '🏛️' },
      yaa: { char: 'رِي', word: 'رِيش', icon: '🪶' }
    },
    tanween: {
      fath: { char: 'رًا', word: 'نَهْرًا', icon: '🏞️' },
      damm: { char: 'رٌ', word: 'قَمَرٌ', icon: '🌙' },
      kasr: { char: 'رٍ', word: 'طَيْرٍ', icon: '🕊️' }
    },
    sentence: 'الرُّمَّان فَاكِهَة طَيِّبَة'
  },
  {
    id: 11,
    char: 'ز',
    name: 'زاي',
    nameAr: 'زَاي',
    color: 'from-yellow-400 to-amber-500',
    exampleWord: 'زَرَافَة',
    exampleTranslation: 'Jirafa',
    emoji: '🦒',
    forms: { isolated: 'ز', initial: 'ز', medial: 'ـز', final: 'ـز' },
    shortVowels: {
      fatha: { char: 'زَ', word: 'زَرَافَة', icon: '🦒' },
      damma: { char: 'زُ', word: 'زُهُور', icon: '🌸' },
      kasra: { char: 'زِ', word: 'زِر', icon: '🔘' },
      sukun: { char: 'زْ', word: 'مَوْز', icon: '🍌' }
    },
    longVowels: {
      alif: { char: 'زَا', word: 'زَاهِر', icon: '🌺' },
      waw: { char: 'زُو', word: 'زُورَق', icon: '🛶' },
      yaa: { char: 'زِي', word: 'زِينَة', icon: '🎊' }
    },
    tanween: {
      fath: { char: 'زًا', word: 'كَنْزًا', icon: '🪙' },
      damm: { char: 'زٌ', word: 'مَوْزٌ', icon: '🍌' },
      kasr: { char: 'زٍ', word: 'أَرْزٍ', icon: '🍚' }
    },
    sentence: 'الزَّرَافَة رَقَبَتُهَا طَوِيلَة'
  },
  {
    id: 12,
    char: 'س',
    name: 'سين',
    nameAr: 'سِين',
    color: 'from-teal-400 to-emerald-600',
    exampleWord: 'سَمَكَة',
    exampleTranslation: 'Pez',
    emoji: '🐟',
    forms: { isolated: 'س', initial: 'سـ', medial: 'ـسـ', final: 'ـس' },
    shortVowels: {
      fatha: { char: 'سَ', word: 'سَمَكَة', icon: '🐟' },
      damma: { char: 'سُ', word: 'سُلَحْفَاة', icon: '🐢' },
      kasra: { char: 'سِ', word: 'سِتَار', icon: '🪟' },
      sukun: { char: 'سْ', word: 'شَمْس', icon: '☀️' }
    },
    longVowels: {
      alif: { char: 'سَا', word: 'سَاعَة', icon: '⏰' },
      waw: { char: 'سُو', word: 'سُوق', icon: '🏪' },
      yaa: { char: 'سِي', word: 'سِيَاج', icon: '🪜' }
    },
    tanween: {
      fath: { char: 'سًا', word: 'دَرْسًا', icon: '📖' },
      damm: { char: 'سٌ', word: 'شَمْسٌ', icon: '☀️' },
      kasr: { char: 'سٍ', word: 'فَرَسٍ', icon: '🐎' }
    },
    sentence: 'السَّمَكَة تَسْبَح فِي المَاء'
  },
  {
    id: 13,
    char: 'ش',
    name: 'شين',
    nameAr: 'شِين',
    color: 'from-amber-400 to-red-500',
    exampleWord: 'شَمْس',
    exampleTranslation: 'Sol',
    emoji: '☀️',
    forms: { isolated: 'ش', initial: 'شـ', medial: 'ـشـ', final: 'ـش' },
    shortVowels: {
      fatha: { char: 'شَ', word: 'شَمْس', icon: '☀️' },
      damma: { char: 'شُ', word: 'شُرْطِي', icon: '👮' },
      kasra: { char: 'شِ', word: 'شِرَاع', icon: '⛵' },
      sukun: { char: 'شْ', word: 'عُشْب', icon: '🌿' }
    },
    longVowels: {
      alif: { char: 'شَا', word: 'شَاطِئ', icon: '🏖️' },
      waw: { char: 'شُو', word: 'شُورَبَة', icon: '🍲' },
      yaa: { char: 'شِي', word: 'نَشِيد', icon: '🎵' }
    },
    tanween: {
      fath: { char: 'شًا', word: 'عُشًّا', icon: '🪺' },
      damm: { char: 'شٌ', word: 'جَيْشٌ', icon: '🛡️' },
      kasr: { char: 'شٍ', word: 'رِيشٍ', icon: '🪶' }
    },
    sentence: 'الشَّمْس تُشْرِق كُلَّ صَبَاح'
  },
  {
    id: 14,
    char: 'ص',
    name: 'صاد',
    nameAr: 'صَاد',
    color: 'from-sky-500 to-indigo-600',
    exampleWord: 'صَقْر',
    exampleTranslation: 'Halcón',
    emoji: '🦅',
    forms: { isolated: 'ص', initial: 'صـ', medial: 'ـصـ', final: 'ـص' },
    shortVowels: {
      fatha: { char: 'صَ', word: 'صَقْر', icon: '🦅' },
      damma: { char: 'صُ', word: 'صُنْدُوق', icon: '📦' },
      kasra: { char: 'صِ', word: 'صِنَّارَة', icon: '🎣' },
      sukun: { char: 'صْ', word: 'قَصْر', icon: '🏰' }
    },
    longVowels: {
      alif: { char: 'صَا', word: 'صَابُون', icon: '🧼' },
      waw: { char: 'صُو', word: 'صُورَة', icon: '🖼️' },
      yaa: { char: 'صِي', word: 'عَصِير', icon: '🧃' }
    },
    tanween: {
      fath: { char: 'صًا', word: 'قَفَصًا', icon: '🦜' },
      damm: { char: 'صٌ', word: 'شَخْصٌ', icon: '👤' },
      kasr: { char: 'صٍ', word: 'مِقَصٍّ', icon: '✂️' }
    },
    sentence: 'الصَّقْر طَائِر قَوِي وَشُجَاع'
  },
  {
    id: 15,
    char: 'ض',
    name: 'ضاد',
    nameAr: 'ضَاد',
    color: 'from-green-500 to-emerald-700',
    exampleWord: 'ضِفْدَع',
    exampleTranslation: 'Rana',
    emoji: '🐸',
    forms: { isolated: 'ض', initial: 'ضـ', medial: 'ـضـ', final: 'ـض' },
    shortVowels: {
      fatha: { char: 'ضَ', word: 'ضَوْء', icon: '💡' },
      damma: { char: 'ضُ', word: 'ضُيُوف', icon: '👥' },
      kasra: { char: 'ضِ', word: 'ضِفْدَع', icon: '🐸' },
      sukun: { char: 'ضْ', word: 'أَرْض', icon: '🌍' }
    },
    longVowels: {
      alif: { char: 'ضَا', word: 'ضَابِط', icon: '👮‍♂️' },
      waw: { char: 'ضُو', word: 'وُضُوء', icon: '💧' },
      yaa: { char: 'ضِي', word: 'رَضِيع', icon: '👶' }
    },
    tanween: {
      fath: { char: 'ضًا', word: 'بَيْضًا', icon: '🥚' },
      damm: { char: 'ضٌ', word: 'حَوْضٌ', icon: '🪴' },
      kasr: { char: 'ضٍ', word: 'أَرْضٍ', icon: '🏞️' }
    },
    sentence: 'اللُّغَة العَرَبِيَّة لُغَة الضَّاد'
  },
  {
    id: 16,
    char: 'ط',
    name: 'طاء',
    nameAr: 'طَاء',
    color: 'from-blue-400 to-cyan-600',
    exampleWord: 'طَائِرَة',
    exampleTranslation: 'Avión',
    emoji: '✈️',
    forms: { isolated: 'ط', initial: 'طـ', medial: 'ـطـ', final: 'ـط' },
    shortVowels: {
      fatha: { char: 'طَ', word: 'طَائِرَة', icon: '✈️' },
      damma: { char: 'طُ', word: 'طُيُور', icon: '🐦' },
      kasra: { char: 'طِ', word: 'طِفْل', icon: '👶' },
      sukun: { char: 'طْ', word: 'قِط', icon: '🐱' }
    },
    longVowels: {
      alif: { char: 'طَا', word: 'طَاوِلَة', icon: '🪑' },
      waw: { char: 'طُو', word: 'طُوب', icon: '🧱' },
      yaa: { char: 'طِي', word: 'طِين', icon: '🏺' }
    },
    tanween: {
      fath: { char: 'طًا', word: 'خَيْطًا', icon: '🧵' },
      damm: { char: 'طٌ', word: 'ضَابِطٌ', icon: '👮' },
      kasr: { char: 'طٍ', word: 'قِطٍّ', icon: '🐈' }
    },
    sentence: 'الطَّائِرَة تَطِير فِي السَّمَاء'
  },
  {
    id: 17,
    char: 'ظ',
    name: 'ظاء',
    nameAr: 'ظَاء',
    color: 'from-orange-500 to-amber-600',
    exampleWord: 'ظَرْف',
    exampleTranslation: 'Sobre',
    emoji: '✉️',
    forms: { isolated: 'ظ', initial: 'ظـ', medial: 'ـظـ', final: 'ـظ' },
    shortVowels: {
      fatha: { char: 'ظَ', word: 'ظَرْف', icon: '✉️' },
      damma: { char: 'ظُ', word: 'ظُفْر', icon: '💅' },
      kasra: { char: 'ظِ', word: 'ظِل', icon: '👤' },
      sukun: { char: 'ظْ', word: 'نَظَّارَة', icon: '👓' }
    },
    longVowels: {
      alif: { char: 'ظَا', word: 'ظَافِر', icon: '🏅' },
      waw: { char: 'ظُو', word: 'حُظُوظ', icon: '🍀' },
      yaa: { char: 'ظِي', word: 'نَظِيف', icon: '✨' }
    },
    tanween: {
      fath: { char: 'ظًا', word: 'حَفِيظًا', icon: '🛡️' },
      damm: { char: 'ظٌ', word: 'حَظٌّ', icon: '🎲' },
      kasr: { char: 'ظٍ', word: 'لَفْظٍ', icon: '🗣️' }
    },
    sentence: 'الظَّرْف يَحْمِل الرِّسَالَة'
  },
  {
    id: 18,
    char: 'ع',
    name: 'عين',
    nameAr: 'عَيْن',
    color: 'from-rose-500 to-red-600',
    exampleWord: 'عُصْفُور',
    exampleTranslation: 'Pájaro',
    emoji: '🐦',
    forms: { isolated: 'ع', initial: 'عـ', medial: 'ـعـ', final: 'ـع' },
    shortVowels: {
      fatha: { char: 'عَ', word: 'عَسَل', icon: '🍯' },
      damma: { char: 'عُ', word: 'عُصْفُور', icon: '🐦' },
      kasra: { char: 'عِ', word: 'عِنَب', icon: '🍇' },
      sukun: { char: 'عْ', word: 'ثَعْلَب', icon: '🦊' }
    },
    longVowels: {
      alif: { char: 'عَا', word: 'عَالِم', icon: '🔬' },
      waw: { char: 'عُو', word: 'عُود', icon: '🪵' },
      yaa: { char: 'عِي', word: 'عِيد', icon: '🎉' }
    },
    tanween: {
      fath: { char: 'عًا', word: 'زَرْعًا', icon: '🌾' },
      damm: { char: 'عٌ', word: 'مُذِيعٌ', icon: '📺' },
      kasr: { char: 'عٍ', word: 'شَارِعٍ', icon: '🛣️' }
    },
    sentence: 'العُصْفُور يُغَرِّد بِأَلْحَان جَمِيلَة'
  },
  {
    id: 19,
    char: 'غ',
    name: 'غين',
    nameAr: 'غَيْن',
    color: 'from-purple-500 to-indigo-700',
    exampleWord: 'غَزَال',
    exampleTranslation: 'Gacela',
    emoji: '🦌',
    forms: { isolated: 'غ', initial: 'غـ', medial: 'ـغـ', final: 'ـغ' },
    shortVowels: {
      fatha: { char: 'غَ', word: 'غَزَال', icon: '🦌' },
      damma: { char: 'غُ', word: 'غُرَاب', icon: '🦅' },
      kasra: { char: 'غِ', word: 'غِطَاء', icon: '🧣' },
      sukun: { char: 'غْ', word: 'مَغْرِب', icon: '🌅' }
    },
    longVowels: {
      alif: { char: 'غَا', word: 'غَابَة', icon: '🌲' },
      waw: { char: 'غُو', word: 'غُول', icon: '👾' },
      yaa: { char: 'غِي', word: 'صَغِير', icon: '🐥' }
    },
    tanween: {
      fath: { char: 'غًا', word: 'بَبَّغَاءً', icon: '🦜' },
      damm: { char: 'غٌ', word: 'صَمْغٌ', icon: '🧴' },
      kasr: { char: 'غٍ', word: 'فَرَاغٍ', icon: '📦' }
    },
    sentence: 'الغَزَال سَرِيع وَرَشِيق'
  },
  {
    id: 20,
    char: 'ف',
    name: 'فاء',
    nameAr: 'فَاء',
    color: 'from-teal-500 to-cyan-600',
    exampleWord: 'فِيل',
    exampleTranslation: 'Elefante',
    emoji: '🐘',
    forms: { isolated: 'ف', initial: 'فـ', medial: 'ـفـ', final: 'ـف' },
    shortVowels: {
      fatha: { char: 'فَ', word: 'فَرَاشَة', icon: '🦋' },
      damma: { char: 'فُ', word: 'فُلْفُل', icon: '🫑' },
      kasra: { char: 'فِ', word: 'فِيل', icon: '🐘' },
      sukun: { char: 'فْ', word: 'تُفَّاح', icon: '🍎' }
    },
    longVowels: {
      alif: { char: 'فَا', word: 'فَاكِهَة', icon: '🍓' },
      waw: { char: 'فُو', word: 'فُول', icon: '🫘' },
      yaa: { char: 'فِي', word: 'فِيل', icon: '🐘' }
    },
    tanween: {
      fath: { char: 'فًا', word: 'صَيْفًا', icon: '🏖️' },
      damm: { char: 'فٌ', word: 'خَرُوفٌ', icon: '🐑' },
      kasr: { char: 'فٍ', word: 'رَصِيفٍ', icon: '🚶' }
    },
    sentence: 'الفِيل خُرْطُومُه طَوِيل'
  },
  {
    id: 21,
    char: 'ق',
    name: 'قاف',
    nameAr: 'قَاف',
    color: 'from-emerald-500 to-green-700',
    exampleWord: 'قَلَم',
    exampleTranslation: 'Lápiz / Bolígrafo',
    emoji: '✏️',
    forms: { isolated: 'ق', initial: 'قـ', medial: 'ـقـ', final: 'ـق' },
    shortVowels: {
      fatha: { char: 'قَ', word: 'قَلَم', icon: '✏️' },
      damma: { char: 'قُ', word: 'قُبَّعَة', icon: '🧢' },
      kasra: { char: 'قِ', word: 'قِط', icon: '🐱' },
      sukun: { char: 'قْ', word: 'صَقْر', icon: '🦅' }
    },
    longVowels: {
      alif: { char: 'قَا', word: 'قَارِب', icon: '⛵' },
      waw: { char: 'قُو', word: 'قُوَّة', icon: '💪' },
      yaa: { char: 'قِي', word: 'حَقِيبَة', icon: '🎒' }
    },
    tanween: {
      fath: { char: 'قًا', word: 'طَرِيقًا', icon: '🛤️' },
      damm: { char: 'قٌ', word: 'صَدِيقٌ', icon: '🤝' },
      kasr: { char: 'قٍ', word: 'إِبْرِيقٍ', icon: '🫖' }
    },
    sentence: 'أَكْتُب دَرْسِي بِالقَلَم'
  },
  {
    id: 22,
    char: 'ك',
    name: 'كاف',
    nameAr: 'كَاف',
    color: 'from-blue-500 to-indigo-600',
    exampleWord: 'كِتَاب',
    exampleTranslation: 'Libro',
    emoji: '📚',
    forms: { isolated: 'ك', initial: 'كـ', medial: 'ـكـ', final: 'ـك' },
    shortVowels: {
      fatha: { char: 'كَ', word: 'كَلْب', icon: '🐶' },
      damma: { char: 'كُ', word: 'كُرَة', icon: '⚽' },
      kasra: { char: 'كِ', word: 'كِتَاب', icon: '📚' },
      sukun: { char: 'كْ', word: 'مَكْتَب', icon: '🛋️' }
    },
    longVowels: {
      alif: { char: 'كَا', word: 'كَأْس', icon: '🏆' },
      waw: { char: 'كُو', word: 'كُوخ', icon: '🛖' },
      yaa: { char: 'كِي', word: 'سِكِّين', icon: '🔪' }
    },
    tanween: {
      fath: { char: 'كًا', word: 'سَمَكًا', icon: '🐟' },
      damm: { char: 'كٌ', word: 'مَلِكٌ', icon: '🤴' },
      kasr: { char: 'كٍ', word: 'دِيكٍ', icon: '🐓' }
    },
    sentence: 'الكِتَاب خَيْر جَلِيس'
  },
  {
    id: 23,
    char: 'ل',
    name: 'لام',
    nameAr: 'لَام',
    color: 'from-amber-400 to-yellow-600',
    exampleWord: 'لَيْمُون',
    exampleTranslation: 'Limón',
    emoji: '🍋',
    forms: { isolated: 'ل', initial: 'لـ', medial: 'ـلـ', final: 'ـل' },
    shortVowels: {
      fatha: { char: 'لَ', word: 'لَيْمُون', icon: '🍋' },
      damma: { char: 'لُ', word: 'لُعْبَة', icon: '🧸' },
      kasra: { char: 'لِ', word: 'لِسَان', icon: '👅' },
      sukun: { char: 'لْ', word: 'ثَلْج', icon: '❄️' }
    },
    longVowels: {
      alif: { char: 'لَا', word: 'لَاعِب', icon: '🏃' },
      waw: { char: 'لُو', word: 'لُوبِيَا', icon: '🍲' },
      yaa: { char: 'لِي', word: 'حَلِيب', icon: '🥛' }
    },
    tanween: {
      fath: { char: 'لًا', word: 'عَسَلًا', icon: '🍯' },
      damm: { char: 'لٌ', word: 'جَمَلٌ', icon: '🐪' },
      kasr: { char: 'لٍ', word: 'حَبْلٍ', icon: '🪢' }
    },
    sentence: 'اللَّيْمُون مُنْعِش وَلَذِيذ'
  },
  {
    id: 24,
    char: 'م',
    name: 'ميم',
    nameAr: 'مِيم',
    color: 'from-rose-500 to-pink-600',
    exampleWord: 'مَوْز',
    exampleTranslation: 'Plátano',
    emoji: '🍌',
    forms: { isolated: 'م', initial: 'مـ', medial: 'ـمـ', final: 'ـم' },
    shortVowels: {
      fatha: { char: 'مَ', word: 'مَوْز', icon: '🍌' },
      damma: { char: 'مُ', word: 'مُعَلِّم', icon: '👨‍🏫' },
      kasra: { char: 'مِ', word: 'مِقَص', icon: '✂️' },
      sukun: { char: 'مْ', word: 'شَمْس', icon: '☀️' }
    },
    longVowels: {
      alif: { char: 'مَا', word: 'مَاء', icon: '💧' },
      waw: { char: 'مُو', word: 'مُوسِيقَى', icon: '🎵' },
      yaa: { char: 'مِي', word: 'مِيلَاد', icon: '🎂' }
    },
    tanween: {
      fath: { char: 'مًا', word: 'قَلَمًا', icon: '✏️' },
      damm: { char: 'مٌ', word: 'نَجْمٌ', icon: '⭐' },
      kasr: { char: 'مٍ', word: 'يَوْمٍ', icon: '📅' }
    },
    sentence: 'المَوْز فَاكِهَة حُلْوَة'
  },
  {
    id: 25,
    char: 'ن',
    name: 'نون',
    nameAr: 'نُون',
    color: 'from-violet-500 to-purple-700',
    exampleWord: 'نَحْلَة',
    exampleTranslation: 'Abeja',
    emoji: '🐝',
    forms: { isolated: 'ن', initial: 'نـ', medial: 'ـنـ', final: 'ـن' },
    shortVowels: {
      fatha: { char: 'نَ', word: 'نَحْلَة', icon: '🐝' },
      damma: { char: 'نُ', word: 'نُجُوم', icon: '✨' },
      kasra: { char: 'نِ', word: 'نِسْر', icon: '🦅' },
      sukun: { char: 'نْ', word: 'بِنْت', icon: '👧' }
    },
    longVowels: {
      alif: { char: 'نَا', word: 'نَار', icon: '🔥' },
      waw: { char: 'نُو', word: 'نُور', icon: '💡' },
      yaa: { char: 'نِي', word: 'تِين', icon: '🍈' }
    },
    tanween: {
      fath: { char: 'نًا', word: 'حِصَانًا', icon: '🐎' },
      damm: { char: 'نٌ', word: 'عَيْنٌ', icon: '👁️' },
      kasr: { char: 'نٍ', word: 'سِنٍّ', icon: '🦷' }
    },
    sentence: 'النَّحْلَة تَصْنَع العَسَل'
  },
  {
    id: 26,
    char: 'ه',
    name: 'هاء',
    nameAr: 'هَاء',
    color: 'from-amber-500 to-orange-600',
    exampleWord: 'هُدْهُد',
    exampleTranslation: 'Abubilla',
    emoji: '🦜',
    forms: { isolated: 'ه', initial: 'هـ', medial: 'ـهـ', final: 'ـه' },
    shortVowels: {
      fatha: { char: 'هَ', word: 'هَدِيَّة', icon: '🎁' },
      damma: { char: 'هُ', word: 'هُدْهُد', icon: '🦜' },
      kasra: { char: 'هِ', word: 'هِلاَل', icon: '🌙' },
      sukun: { char: 'هْ', word: 'فَهْد', icon: '🐆' }
    },
    longVowels: {
      alif: { char: 'هَا', word: 'هَاتِف', icon: '📱' },
      waw: { char: 'هُو', word: 'هُدُوء', icon: '🤫' },
      yaa: { char: 'هِي', word: 'شَهِيق', icon: '🫁' }
    },
    tanween: {
      fath: { char: 'هًا', word: 'وَجْهًا', icon: '😊' },
      damm: { char: 'هٌ', word: 'فَهْدٌ', icon: '🐆' },
      kasr: { char: 'هٍ', word: 'مِيَاهٍ', icon: '🌊' }
    },
    sentence: 'الهُدْهُد رِيشُه مُلَوَّن جَمِيل'
  },
  {
    id: 27,
    char: 'و',
    name: 'واو',
    nameAr: 'وَاو',
    color: 'from-cyan-500 to-teal-700',
    exampleWord: 'وَرْدَة',
    exampleTranslation: 'Rosa / Flor',
    emoji: '🌹',
    forms: { isolated: 'و', initial: 'و', medial: 'ـو', final: 'ـو' },
    shortVowels: {
      fatha: { char: 'وَ', word: 'وَرْدَة', icon: '🌹' },
      damma: { char: 'وُ', word: 'وُجُوه', icon: '😊' },
      kasra: { char: 'وِ', word: 'وِسَادَة', icon: '🛋️' },
      sukun: { char: 'وْ', word: 'حَوْض', icon: '🪴' }
    },
    longVowels: {
      alif: { char: 'وَا', word: 'وَاحَة', icon: '🏝️' },
      waw: { char: 'وُو', word: 'طَاوُوس', icon: '🦚' },
      yaa: { char: 'وِي', word: 'طَوِيل', icon: '🦒' }
    },
    tanween: {
      fath: { char: 'وًا', word: 'دَلْوًا', icon: '🪣' },
      damm: { char: 'وٌ', word: 'عَفْوٌ', icon: '🤲' },
      kasr: { char: 'وٍ', word: 'جِرْوٍ', icon: '🐶' }
    },
    sentence: 'الوَرْدَة رَائِحَتُهَا عَطِرَة'
  },
  {
    id: 28,
    char: 'ي',
    name: 'ياء',
    nameAr: 'يَاء',
    color: 'from-fuchsia-500 to-rose-600',
    exampleWord: 'يَد',
    exampleTranslation: 'Mano',
    emoji: '✋',
    forms: { isolated: 'ي', initial: 'يـ', medial: 'ـيـ', final: 'ـي' },
    shortVowels: {
      fatha: { char: 'يَ', word: 'يَد', icon: '✋' },
      damma: { char: 'يُ', word: 'يُوسُفِي', icon: '🍊' },
      kasra: { char: 'يِ', word: 'يَنَابِيع', icon: '⛲' },
      sukun: { char: 'يْ', word: 'بَيْت', icon: '🏡' }
    },
    longVowels: {
      alif: { char: 'يَا', word: 'يَاسَمِين', icon: '🌼' },
      waw: { char: 'يُو', word: 'يُونِيُو', icon: '📅' },
      yaa: { char: 'يِي', word: 'بَرِيء', icon: '😇' }
    },
    tanween: {
      fath: { char: 'يًا', word: 'شَايًا', icon: '🍵' },
      damm: { char: 'يٌ', word: 'ظَبْيٌ', icon: '🦌' },
      kasr: { char: 'يٍ', word: 'شَايٍ', icon: '🫖' }
    },
    sentence: 'اليَد تُسَاعِدُنَا عَلَى الكِتَابَة'
  }
];

export interface NumberInfo {
  value: number;
  spanishDigit: string; // "1", "2"... Primary format requested
  arabicDigit: string;  // "١", "٢"...
  name: string;        // وَاحِدٌ
  cleanName: string;   // وَاحِد (بدون تنوين)
  spanishName: string; // Uno, Dos, Tres...
  color: string;
  emoji: string;
  itemName: string;
}

export const ARABIC_NUMBERS: NumberInfo[] = [
  { value: 1, spanishDigit: '1', arabicDigit: '١', name: 'وَاحِدٌ', cleanName: 'وَاحِد', spanishName: 'Uno', color: 'from-rose-400 to-red-500', emoji: '🦁', itemName: 'أَسَد' },
  { value: 2, spanishDigit: '2', arabicDigit: '٢', name: 'اِثْنَانِ', cleanName: 'اِثْنَان', spanishName: 'Dos', color: 'from-orange-400 to-amber-500', emoji: '🐪', itemName: 'جَمَل' },
  { value: 3, spanishDigit: '3', arabicDigit: '٣', name: 'ثَلَاثَةٌ', cleanName: 'ثَلَاثَة', spanishName: 'Tres', color: 'from-amber-400 to-yellow-500', emoji: '🍎', itemName: 'تُفَّاحَات' },
  { value: 4, spanishDigit: '4', arabicDigit: '٤', name: 'أَرْبَعَةٌ', cleanName: 'أَرْبَعَة', spanishName: 'Cuatro', color: 'from-emerald-400 to-teal-500', emoji: '🦆', itemName: 'بَطَّات' },
  { value: 5, spanishDigit: '5', arabicDigit: '٥', name: 'خَمْسَةٌ', cleanName: 'خَمْسَة', spanishName: 'Cinco', color: 'from-teal-400 to-cyan-500', emoji: '⭐', itemName: 'نُجُوم' },
  { value: 6, spanishDigit: '6', arabicDigit: '٦', name: 'سِتَّةٌ', cleanName: 'سِتَّة', spanishName: 'Seis', color: 'from-sky-400 to-blue-500', emoji: '🎈', itemName: 'بَالُونَات' },
  { value: 7, spanishDigit: '7', arabicDigit: '٧', name: 'سَبْعَةٌ', cleanName: 'سَبْعَة', spanishName: 'Siete', color: 'from-indigo-400 to-violet-500', emoji: '🌸', itemName: 'زُهُور' },
  { value: 8, spanishDigit: '8', arabicDigit: '٨', name: 'ثَمَانِيَةٌ', cleanName: 'ثَمَانِيَة', spanishName: 'Ocho', color: 'from-purple-400 to-fuchsia-500', emoji: '🐟', itemName: 'أَسْمَاك' },
  { value: 9, spanishDigit: '9', arabicDigit: '٩', name: 'تِسْعَةٌ', cleanName: 'تِسْعَة', spanishName: 'Nueve', color: 'from-pink-400 to-rose-500', emoji: '🍓', itemName: 'فَرَاوْلَة' },
  { value: 10, spanishDigit: '10', arabicDigit: '١٠', name: 'عَشَرَةٌ', cleanName: 'عَشَرَة', spanishName: 'Diez', color: 'from-amber-500 to-red-500', emoji: '🎁', itemName: 'هَدَايَا' },
  { value: 11, spanishDigit: '11', arabicDigit: '١١', name: 'أَحَدَ عَشَرَ', cleanName: 'أَحَدَ عَشَر', spanishName: 'Once', color: 'from-emerald-500 to-green-600', emoji: '🦋', itemName: 'فَرَاشَات' },
  { value: 12, spanishDigit: '12', arabicDigit: '١٢', name: 'اِثْنَا عَشَرَ', cleanName: 'اِثْنَا عَشَر', spanishName: 'Doce', color: 'from-cyan-500 to-blue-600', emoji: '🚗', itemName: 'سَيَّارَات' },
  { value: 13, spanishDigit: '13', arabicDigit: '١٣', name: 'ثَلَاثَةَ عَشَرَ', cleanName: 'ثَلَاثَةَ عَشَر', spanishName: 'Trece', color: 'from-blue-500 to-indigo-600', emoji: '⚽', itemName: 'كُرَات' },
  { value: 14, spanishDigit: '14', arabicDigit: '١٤', name: 'أَرْبَعَةَ عَشَرَ', cleanName: 'أَرْبَعَةَ عَشَر', spanishName: 'Catorce', color: 'from-violet-500 to-purple-600', emoji: '🍦', itemName: 'مُثَلَّجَات' },
  { value: 15, spanishDigit: '15', arabicDigit: '١٥', name: 'خَمْسَةَ عَشَرَ', cleanName: 'خَمْسَةَ عَشَر', spanishName: 'Quince', color: 'from-rose-500 to-pink-600', emoji: '🍭', itemName: 'حَلَوَى' },
  { value: 16, spanishDigit: '16', arabicDigit: '١٦', name: 'سِتَّةَ عَشَرَ', cleanName: 'سِتَّةَ عَشَر', spanishName: 'Dieciséis', color: 'from-amber-500 to-yellow-600', emoji: '🍇', itemName: 'عِنَب' },
  { value: 17, spanishDigit: '17', arabicDigit: '١٧', name: 'سَبْعَةَ عَشَرَ', cleanName: 'سَبْعَةَ عَشَر', spanishName: 'Diecisiete', color: 'from-teal-500 to-emerald-600', emoji: '🌴', itemName: 'أَشْجَار' },
  { value: 18, spanishDigit: '18', arabicDigit: '١٨', name: 'ثَمَانِيَةَ عَشَرَ', cleanName: 'ثَمَانِيَةَ عَشَر', spanishName: 'Dieciocho', color: 'from-sky-500 to-cyan-600', emoji: '🚀', itemName: 'صَوَارِيخ' },
  { value: 19, spanishDigit: '19', arabicDigit: '١٩', name: 'تِسْعَةَ عَشَرَ', cleanName: 'تِسْعَةَ عَشَر', spanishName: 'Diecinueve', color: 'from-indigo-500 to-violet-600', emoji: '🪐', itemName: 'كُوَاكِب' },
  { value: 20, spanishDigit: '20', arabicDigit: '٢٠', name: 'عِشْرُونَ', cleanName: 'عِشْرُون', spanishName: 'Veinte', color: 'from-fuchsia-500 to-rose-600', emoji: '🏆', itemName: 'كُؤُوس' }
];

export interface VocabWord {
  arabic: string;
  spanish: string;
  emoji: string;
  phonetic: string;
}

export interface VocabCategory {
  id: string;
  title: string;
  titleEs: string;
  icon: string;
  color: string;
  words: VocabWord[];
}

export const VOCAB_CATEGORIES: VocabCategory[] = [
  {
    id: 'animals',
    title: 'عَالَمُ الحَيَوَانَاتِ',
    titleEs: 'Animales',
    icon: '🦁',
    color: 'border-amber-200 bg-amber-50/70',
    words: [
      { arabic: 'أَسَد', spanish: 'León', emoji: '🦁', phonetic: 'Asad' },
      { arabic: 'فِيل', spanish: 'Elefante', emoji: '🐘', phonetic: 'Feel' },
      { arabic: 'زَرَافَة', spanish: 'Jirafa', emoji: '🦒', phonetic: 'Zaraafah' },
      { arabic: 'جَمَل', spanish: 'Camello', emoji: '🐪', phonetic: 'Jamal' },
      { arabic: 'قِطَّة', spanish: 'Gato', emoji: '🐱', phonetic: 'Qittah' },
      { arabic: 'كَلْب', spanish: 'Perro', emoji: '🐶', phonetic: 'Kalb' },
      { arabic: 'حِصَان', spanish: 'Caballo', emoji: '🐎', phonetic: 'Hisaan' },
      { arabic: 'خَرُوف', spanish: 'Oveja', emoji: '🐑', phonetic: 'Kharoof' },
      { arabic: 'قِرْد', spanish: 'Mono', emoji: '🐒', phonetic: 'Qird' },
      { arabic: 'أَرْنَب', spanish: 'Conejo', emoji: '🐰', phonetic: 'Arnab' },
      { arabic: 'طَائِر', spanish: 'Pájaro', emoji: '🐦', phonetic: 'Taa-er' },
      { arabic: 'سَمَكَة', spanish: 'Pez', emoji: '🐟', phonetic: 'Samakah' }
    ]
  },
  {
    id: 'fruits',
    title: 'الفَوَاكِهُ وَالخُضَارُ',
    titleEs: 'Frutas y Verduras',
    icon: '🍎',
    color: 'border-rose-200 bg-rose-50/70',
    words: [
      { arabic: 'تُفَّاح', spanish: 'Manzana', emoji: '🍎', phonetic: 'Tuffaah' },
      { arabic: 'مَوْز', spanish: 'Plátano', emoji: '🍌', phonetic: 'Mawz' },
      { arabic: 'بُرْتُقَال', spanish: 'Naranja', emoji: '🍊', phonetic: 'Burtuqaal' },
      { arabic: 'عِنَب', spanish: 'Uvas', emoji: '🍇', phonetic: 'Enab' },
      { arabic: 'فَرَاوْلَة', spanish: 'Fresa', emoji: '🍓', phonetic: 'Faraawlah' },
      { arabic: 'بِطِّيخ', spanish: 'Sandía', emoji: '🍉', phonetic: 'Bitteegh' },
      { arabic: 'جَزَر', spanish: 'Zanahoria', emoji: '🥕', phonetic: 'Jazar' },
      { arabic: 'طَمَاطِم', spanish: 'Tomate', emoji: '🍅', phonetic: 'Tamaatim' },
      { arabic: 'خِيَار', spanish: 'Pepino', emoji: '🥒', phonetic: 'Khiyaar' },
      { arabic: 'لَيْمُون', spanish: 'Limón', emoji: '🍋', phonetic: 'Laymoon' }
    ]
  },
  {
    id: 'colors',
    title: 'الأَلْوَانُ وَالأَشْكَالُ',
    titleEs: 'Colores y Formas',
    icon: '🎨',
    color: 'border-sky-200 bg-sky-50/70',
    words: [
      { arabic: 'أَحْمَر', spanish: 'Rojo', emoji: '🔴', phonetic: 'Ahmar' },
      { arabic: 'أَزْرَق', spanish: 'Azul', emoji: '🔵', phonetic: 'Azraq' },
      { arabic: 'أَخْضَر', spanish: 'Verde', emoji: '🟢', phonetic: 'Akhdar' },
      { arabic: 'أَصْفَر', spanish: 'Amarillo', emoji: '🟡', phonetic: 'Asfar' },
      { arabic: 'بُرْتُقَالِي', spanish: 'Naranja', emoji: '🟠', phonetic: 'Burtuqaaliyy' },
      { arabic: 'وَرْدِي', spanish: 'Rosa', emoji: '🌸', phonetic: 'Wardiyy' },
      { arabic: 'بَنَفْسَجِي', spanish: 'Morado / Violeta', emoji: '🟣', phonetic: 'Banafsajiyy' },
      { arabic: 'دَائِرَة', spanish: 'Círculo', emoji: '⚪', phonetic: 'Daa-irah' },
      { arabic: 'مُرَبَّع', spanish: 'Cuadrado', emoji: '🟩', phonetic: 'Murabba' },
      { arabic: 'مُثَلَّث', spanish: 'Triángulo', emoji: '🔺', phonetic: 'Muthallath' },
      { arabic: 'نَجْمَة', spanish: 'Estrella', emoji: '⭐', phonetic: 'Najmah' }
    ]
  },
  {
    id: 'body',
    title: 'أَجْزَاءُ الجِسْمِ',
    titleEs: 'Partes del Cuerpo',
    icon: '👀',
    color: 'border-emerald-200 bg-emerald-50/70',
    words: [
      { arabic: 'رَأْس', spanish: 'Cabeza', emoji: '🗣️', phonetic: 'Ra-s' },
      { arabic: 'عَيْن', spanish: 'Ojo', emoji: '👁️', phonetic: 'Ayn' },
      { arabic: 'أُذُن', spanish: 'Oreja', emoji: '👂', phonetic: 'Othon' },
      { arabic: 'أَنْف', spanish: 'Nariz', emoji: '👃', phonetic: 'Anf' },
      { arabic: 'فَم', spanish: 'Boca', emoji: '👄', phonetic: 'Fam' },
      { arabic: 'يَد', spanish: 'Mano', emoji: '✋', phonetic: 'Yad' },
      { arabic: 'رِجْل', spanish: 'Pie / Pierna', emoji: '🦶', phonetic: 'Rijl' },
      { arabic: 'أَسْنَان', spanish: 'Dientes', emoji: '🦷', phonetic: 'Asnaan' },
      { arabic: 'قَلْب', spanish: 'Corazón', emoji: '❤️', phonetic: 'Qalb' }
    ]
  },
  {
    id: 'family',
    title: 'عَائِلَتِي السَّعِيدَةُ',
    titleEs: 'Mi Familia',
    icon: '👨‍👩‍👧‍👦',
    color: 'border-purple-200 bg-purple-50/70',
    words: [
      { arabic: 'أَب', spanish: 'Padre / Papá', emoji: '👨', phonetic: 'Ab' },
      { arabic: 'أُم', spanish: 'Madre / Mamá', emoji: '👩', phonetic: 'Umm' },
      { arabic: 'أَخ', spanish: 'Hermano', emoji: '👦', phonetic: 'Akh' },
      { arabic: 'أُخْت', spanish: 'Hermana', emoji: '👧', phonetic: 'Ukht' },
      { arabic: 'جَد', spanish: 'Abuelo', emoji: '👴', phonetic: 'Jadd' },
      { arabic: 'جَدَّة', spanish: 'Abuela', emoji: '👵', phonetic: 'Jaddah' },
      { arabic: 'طِفْل', spanish: 'Bebé / Niño', emoji: '👶', phonetic: 'Tifl' },
      { arabic: 'بَيْت', spanish: 'Casa / Hogar', emoji: '🏡', phonetic: 'Bayt' }
    ]
  },
  {
    id: 'calendar',
    title: 'الأَيَّامُ وَالفُصُولُ',
    titleEs: 'Días y Estaciones',
    icon: '📅',
    color: 'border-yellow-200 bg-yellow-50/70',
    words: [
      { arabic: 'الأَحَد', spanish: 'Domingo', emoji: '☀️', phonetic: 'Al-Ahad' },
      { arabic: 'الإِثْنَيْن', spanish: 'Lunes', emoji: '🌙', phonetic: 'Al-Ithnayn' },
      { arabic: 'الثُّلَاثَاء', spanish: 'Martes', emoji: '✨', phonetic: 'Ath-Thulathaa' },
      { arabic: 'الأَرْبِعَاء', spanish: 'Miércoles', emoji: '🌟', phonetic: 'Al-Arbi\'aa' },
      { arabic: 'الخَمِيس', spanish: 'Jueves', emoji: '🌈', phonetic: 'Al-Khamees' },
      { arabic: 'الجُمُعَة', spanish: 'Viernes', emoji: '🕌', phonetic: 'Al-Jumu\'ah' },
      { arabic: 'السَّبْت', spanish: 'Sábado', emoji: '🎈', phonetic: 'As-Sabt' },
      { arabic: 'الرَّبِيع', spanish: 'Primavera', emoji: '🌸', phonetic: 'Ar-Rabee\'a' },
      { arabic: 'الصَّيْف', spanish: 'Verano', emoji: '🏖️', phonetic: 'As-Sayf' },
      { arabic: 'الخَرِيف', spanish: 'Otoño', emoji: '🍂', phonetic: 'Al-Khareef' },
      { arabic: 'الشِّتَاء', spanish: 'Invierno', emoji: '❄️', phonetic: 'Ash-Shitaa' }
    ]
  }
];

export type { QuranVerse, QuranSurah } from './quranHizb60';
export { FULL_HIZB_60_SURAHS as QURAN_SURAHS } from './quranHizb60';


export interface BadgeItem {
  id: string;
  title: string;
  titleEs: string;
  description: string;
  icon: string;
  requiredStars: number;
  category: string;
}

export const BADGES: BadgeItem[] = [
  { id: 'first_letter', title: 'بَدَايَةُ النَّجَاحِ', titleEs: 'Primer Paso', description: 'تعلَّم أول حرف عربي ونطقه السليم', icon: '🌱', requiredStars: 3, category: 'letters' },
  { id: 'alphabet_master', title: 'بَطَلُ الحُرُوفِ', titleEs: 'Héroe del Alfabeto', description: 'استكشف الحركات والمدود والتنوين للحروف العربية', icon: '👑', requiredStars: 10, category: 'letters' },
  { id: 'master_writer', title: 'الخَطَّاطُ الصَّغِيرُ', titleEs: 'Pequeño Calígrafo', description: 'اكتب وتتبّع الحروف على السبورة التفاعلية', icon: '🎨', requiredStars: 15, category: 'tracing' },
  { id: 'count_pro', title: 'عَبْقَرِيُّ الأَرْقَامِ', titleEs: 'Genio de los Números', description: 'تعلّم الأرقام وحل مسائل الجمع السهلة', icon: '⭐', requiredStars: 20, category: 'numbers' },
  { id: 'vocab_explorer', title: 'مُكْتَشِفُ الكَلِمَاتِ', titleEs: 'Explorador de Palabras', description: 'تعلّم أسماء الحيوانات والفواكه والألوان', icon: '🦁', requiredStars: 30, category: 'vocab' },
  { id: 'quran_flower', title: 'حَافِظُ القُرْآنِ الصَّغِيرُ', titleEs: 'Pequeño Hafiz', description: 'استمع لسور القرآن الكريم وتعلّم معانيها', icon: '📖', requiredStars: 40, category: 'quran' },
  { id: 'champion', title: 'النَّجْمُ الذَّهَبِيُّ', titleEs: 'Campeón Dorado', description: 'حقِّق إنجازات رائعة وأكمل الاختبارات بنجاح', icon: '🏆', requiredStars: 60, category: 'games' }
];
