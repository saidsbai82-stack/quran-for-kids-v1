/**
 * Complete Catalog of all 114 Surahs and all 60 Ahzab (Hizb 1 - Hizb 60)
 * of the Holy Quran.
 */

export interface SurahCatalogMeta {
  number: number;
  nameArabic: string;
  nameLatin: string;
  nameEnMeaning: string;
  versesCount: number;
  revelationType: 'مَكِّيَّة' | 'مَدَنِيَّة';
}

export interface HizbSectionSpec {
  sectionKey: string;
  surahNumber: number;
  startAyah: number;
  endAyah: number;
  isPartial: boolean;
}

export interface HizbCatalogEntry {
  hizbNumber: number;
  juzNumber: number;
  sections: HizbSectionSpec[];
}

export const QURAN_SURAHS_META: SurahCatalogMeta[] = [
  {
    "number": 1,
    "nameArabic": "سُورَةُ ٱلْفَاتِحَةِ",
    "nameLatin": "Al-Fatiha",
    "nameEnMeaning": "The Opening",
    "versesCount": 7,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 2,
    "nameArabic": "سُورَةُ البَقَرَةِ",
    "nameLatin": "Al-Baqarah",
    "nameEnMeaning": "The Cow",
    "versesCount": 286,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 3,
    "nameArabic": "سُورَةُ آلِ عِمۡرَانَ",
    "nameLatin": "Aal-Imran",
    "nameEnMeaning": "The Family of Imraan",
    "versesCount": 200,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 4,
    "nameArabic": "سُورَةُ النِّسَاءِ",
    "nameLatin": "An-Nisa",
    "nameEnMeaning": "The Women",
    "versesCount": 176,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 5,
    "nameArabic": "سُورَةُ المَائـِدَةِ",
    "nameLatin": "Al-Ma'idah",
    "nameEnMeaning": "The Table",
    "versesCount": 120,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 6,
    "nameArabic": "سُورَةُ الأَنۡعَامِ",
    "nameLatin": "Al-An'am",
    "nameEnMeaning": "The Cattle",
    "versesCount": 165,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 7,
    "nameArabic": "سُورَةُ الأَعۡرَافِ",
    "nameLatin": "Al-A'raf",
    "nameEnMeaning": "The Heights",
    "versesCount": 206,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 8,
    "nameArabic": "سُورَةُ الأَنفَالِ",
    "nameLatin": "Al-Anfal",
    "nameEnMeaning": "The Spoils of War",
    "versesCount": 75,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 9,
    "nameArabic": "سُورَةُ التَّوۡبَةِ",
    "nameLatin": "At-Tawbah",
    "nameEnMeaning": "The Repentance",
    "versesCount": 129,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 10,
    "nameArabic": "سُورَةُ يُونُسَ",
    "nameLatin": "Yunus",
    "nameEnMeaning": "Jonas",
    "versesCount": 109,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 11,
    "nameArabic": "سُورَةُ هُودٍ",
    "nameLatin": "Hud",
    "nameEnMeaning": "Hud",
    "versesCount": 123,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 12,
    "nameArabic": "سُورَةُ يُوسُفَ",
    "nameLatin": "Yusuf",
    "nameEnMeaning": "Joseph",
    "versesCount": 111,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 13,
    "nameArabic": "سُورَةُ الرَّعۡدِ",
    "nameLatin": "Ar-Ra'd",
    "nameEnMeaning": "The Thunder",
    "versesCount": 43,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 14,
    "nameArabic": "سُورَةُ إِبۡرَاهِيمَ",
    "nameLatin": "Ibrahim",
    "nameEnMeaning": "Abraham",
    "versesCount": 52,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 15,
    "nameArabic": "سُورَةُ الحِجۡرِ",
    "nameLatin": "Al-Hijr",
    "nameEnMeaning": "The Rock",
    "versesCount": 99,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 16,
    "nameArabic": "سُورَةُ النَّحۡلِ",
    "nameLatin": "An-Nahl",
    "nameEnMeaning": "The Bee",
    "versesCount": 128,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 17,
    "nameArabic": "سُورَةُ الإِسۡرَاءِ",
    "nameLatin": "Al-Isra",
    "nameEnMeaning": "The Night Journey",
    "versesCount": 111,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 18,
    "nameArabic": "سُورَةُ الكَهۡفِ",
    "nameLatin": "Al-Kahf",
    "nameEnMeaning": "The Cave",
    "versesCount": 110,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 19,
    "nameArabic": "سُورَةُ مَرۡيَمَ",
    "nameLatin": "Maryam",
    "nameEnMeaning": "Mary",
    "versesCount": 98,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 20,
    "nameArabic": "سُورَةُ طه",
    "nameLatin": "Ta-Ha",
    "nameEnMeaning": "Taa-Haa",
    "versesCount": 135,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 21,
    "nameArabic": "سُورَةُ الأَنبِيَاءِ",
    "nameLatin": "Al-Anbiya",
    "nameEnMeaning": "The Prophets",
    "versesCount": 112,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 22,
    "nameArabic": "سُورَةُ الحَجِّ",
    "nameLatin": "Al-Hajj",
    "nameEnMeaning": "The Pilgrimage",
    "versesCount": 78,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 23,
    "nameArabic": "سُورَةُ المُؤۡمِنُونَ",
    "nameLatin": "Al-Mu'minun",
    "nameEnMeaning": "The Believers",
    "versesCount": 118,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 24,
    "nameArabic": "سُورَةُ النُّورِ",
    "nameLatin": "An-Nur",
    "nameEnMeaning": "The Light",
    "versesCount": 64,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 25,
    "nameArabic": "سُورَةُ الفُرۡقَانِ",
    "nameLatin": "Al-Furqan",
    "nameEnMeaning": "The Criterion",
    "versesCount": 77,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 26,
    "nameArabic": "سُورَةُ الشُّعَرَاءِ",
    "nameLatin": "Ash-Shu'ara",
    "nameEnMeaning": "The Poets",
    "versesCount": 227,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 27,
    "nameArabic": "سُورَةُ النَّمۡلِ",
    "nameLatin": "An-Naml",
    "nameEnMeaning": "The Ant",
    "versesCount": 93,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 28,
    "nameArabic": "سُورَةُ القَصَصِ",
    "nameLatin": "Al-Qasas",
    "nameEnMeaning": "The Stories",
    "versesCount": 88,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 29,
    "nameArabic": "سُورَةُ العَنكَبُوتِ",
    "nameLatin": "Al-Ankabut",
    "nameEnMeaning": "The Spider",
    "versesCount": 69,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 30,
    "nameArabic": "سُورَةُ الرُّومِ",
    "nameLatin": "Ar-Rum",
    "nameEnMeaning": "The Romans",
    "versesCount": 60,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 31,
    "nameArabic": "سُورَةُ لُقۡمَانَ",
    "nameLatin": "Luqman",
    "nameEnMeaning": "Luqman",
    "versesCount": 34,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 32,
    "nameArabic": "سُورَةُ السَّجۡدَةِ",
    "nameLatin": "As-Sajdah",
    "nameEnMeaning": "The Prostration",
    "versesCount": 30,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 33,
    "nameArabic": "سُورَةُ الأَحۡزَابِ",
    "nameLatin": "Al-Ahzab",
    "nameEnMeaning": "The Clans",
    "versesCount": 73,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 34,
    "nameArabic": "سُورَةُ سَبَإٍ",
    "nameLatin": "Saba",
    "nameEnMeaning": "Sheba",
    "versesCount": 54,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 35,
    "nameArabic": "سُورَةُ فَاطِرٍ",
    "nameLatin": "Fatir",
    "nameEnMeaning": "The Originator",
    "versesCount": 45,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 36,
    "nameArabic": "سُورَةُ يسٓ",
    "nameLatin": "Ya-Sin",
    "nameEnMeaning": "Yaseen",
    "versesCount": 83,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 37,
    "nameArabic": "سُورَةُ الصَّافَّاتِ",
    "nameLatin": "As-Saffat",
    "nameEnMeaning": "Those drawn up in Ranks",
    "versesCount": 182,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 38,
    "nameArabic": "سُورَةُ صٓ",
    "nameLatin": "Sad",
    "nameEnMeaning": "The letter Saad",
    "versesCount": 88,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 39,
    "nameArabic": "سُورَةُ الزُّمَرِ",
    "nameLatin": "Az-Zumar",
    "nameEnMeaning": "The Groups",
    "versesCount": 75,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 40,
    "nameArabic": "سُورَةُ غَافِرٍ",
    "nameLatin": "Ghafir",
    "nameEnMeaning": "The Forgiver",
    "versesCount": 85,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 41,
    "nameArabic": "سُورَةُ فُصِّلَتۡ",
    "nameLatin": "Fussilat",
    "nameEnMeaning": "Explained in detail",
    "versesCount": 54,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 42,
    "nameArabic": "سُورَةُ الشُّورَىٰ",
    "nameLatin": "Ash-Shura",
    "nameEnMeaning": "Consultation",
    "versesCount": 53,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 43,
    "nameArabic": "سُورَةُ الزُّخۡرُفِ",
    "nameLatin": "Az-Zukhruf",
    "nameEnMeaning": "Ornaments of gold",
    "versesCount": 89,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 44,
    "nameArabic": "سُورَةُ الدُّخَانِ",
    "nameLatin": "Ad-Dukhan",
    "nameEnMeaning": "The Smoke",
    "versesCount": 59,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 45,
    "nameArabic": "سُورَةُ الجَاثِيَةِ",
    "nameLatin": "Al-Jathiyah",
    "nameEnMeaning": "Crouching",
    "versesCount": 37,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 46,
    "nameArabic": "سُورَةُ الأَحۡقَافِ",
    "nameLatin": "Al-Ahqaf",
    "nameEnMeaning": "The Dunes",
    "versesCount": 35,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 47,
    "nameArabic": "سُورَةُ مُحَمَّدٍ",
    "nameLatin": "Muhammad",
    "nameEnMeaning": "Muhammad",
    "versesCount": 38,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 48,
    "nameArabic": "سُورَةُ الفَتۡحِ",
    "nameLatin": "Al-Fath",
    "nameEnMeaning": "The Victory",
    "versesCount": 29,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 49,
    "nameArabic": "سُورَةُ الحُجُرَاتِ",
    "nameLatin": "Al-Hujurat",
    "nameEnMeaning": "The Inner Apartments",
    "versesCount": 18,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 50,
    "nameArabic": "سُورَةُ قٓ",
    "nameLatin": "Qaf",
    "nameEnMeaning": "The letter Qaaf",
    "versesCount": 45,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 51,
    "nameArabic": "سُورَةُ الذَّارِيَاتِ",
    "nameLatin": "Adh-Dhariyat",
    "nameEnMeaning": "The Winnowing Winds",
    "versesCount": 60,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 52,
    "nameArabic": "سُورَةُ الطُّورِ",
    "nameLatin": "At-Tur",
    "nameEnMeaning": "The Mount",
    "versesCount": 49,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 53,
    "nameArabic": "سُورَةُ النَّجۡمِ",
    "nameLatin": "An-Najm",
    "nameEnMeaning": "The Star",
    "versesCount": 62,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 54,
    "nameArabic": "سُورَةُ القَمَرِ",
    "nameLatin": "Al-Qamar",
    "nameEnMeaning": "The Moon",
    "versesCount": 55,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 55,
    "nameArabic": "سُورَةُ الرَّحۡمَٰن",
    "nameLatin": "Ar-Rahman",
    "nameEnMeaning": "The Beneficent",
    "versesCount": 78,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 56,
    "nameArabic": "سُورَةُ الوَاقِعَةِ",
    "nameLatin": "Al-Waqi'ah",
    "nameEnMeaning": "The Inevitable",
    "versesCount": 96,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 57,
    "nameArabic": "سُورَةُ الحَدِيدِ",
    "nameLatin": "Al-Hadid",
    "nameEnMeaning": "The Iron",
    "versesCount": 29,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 58,
    "nameArabic": "سُورَةُ المُجَادلَةِ",
    "nameLatin": "Al-Mujadilah",
    "nameEnMeaning": "The Pleading Woman",
    "versesCount": 22,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 59,
    "nameArabic": "سُورَةُ الحَشۡرِ",
    "nameLatin": "Al-Hashr",
    "nameEnMeaning": "The Exile",
    "versesCount": 24,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 60,
    "nameArabic": "سُورَةُ المُمۡتَحنَةِ",
    "nameLatin": "Al-Mumtahanah",
    "nameEnMeaning": "She that is to be examined",
    "versesCount": 13,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 61,
    "nameArabic": "سُورَةُ الصَّفِّ",
    "nameLatin": "As-Saff",
    "nameEnMeaning": "The Ranks",
    "versesCount": 14,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 62,
    "nameArabic": "سُورَةُ الجُمُعَةِ",
    "nameLatin": "Al-Jumu'ah",
    "nameEnMeaning": "Friday",
    "versesCount": 11,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 63,
    "nameArabic": "سُورَةُ المُنَافِقُونَ",
    "nameLatin": "Al-Munafiqun",
    "nameEnMeaning": "The Hypocrites",
    "versesCount": 11,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 64,
    "nameArabic": "سُورَةُ التَّغَابُنِ",
    "nameLatin": "At-Taghabun",
    "nameEnMeaning": "Mutual Disillusion",
    "versesCount": 18,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 65,
    "nameArabic": "سُورَةُ الطَّلَاقِ",
    "nameLatin": "At-Talaq",
    "nameEnMeaning": "Divorce",
    "versesCount": 12,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 66,
    "nameArabic": "سُورَةُ التَّحۡرِيمِ",
    "nameLatin": "At-Tahrim",
    "nameEnMeaning": "The Prohibition",
    "versesCount": 12,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 67,
    "nameArabic": "سُورَةُ المُلۡكِ",
    "nameLatin": "Al-Mulk",
    "nameEnMeaning": "The Sovereignty",
    "versesCount": 30,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 68,
    "nameArabic": "سُورَةُ القَلَمِ",
    "nameLatin": "Al-Qalam",
    "nameEnMeaning": "The Pen",
    "versesCount": 52,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 69,
    "nameArabic": "سُورَةُ الحَاقَّةِ",
    "nameLatin": "Al-Haqqah",
    "nameEnMeaning": "The Reality",
    "versesCount": 52,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 70,
    "nameArabic": "سُورَةُ المَعَارِجِ",
    "nameLatin": "Al-Ma'arij",
    "nameEnMeaning": "The Ascending Stairways",
    "versesCount": 44,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 71,
    "nameArabic": "سُورَةُ نُوحٍ",
    "nameLatin": "Nuh",
    "nameEnMeaning": "Noah",
    "versesCount": 28,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 72,
    "nameArabic": "سُورَةُ الجِنِّ",
    "nameLatin": "Al-Jinn",
    "nameEnMeaning": "The Jinn",
    "versesCount": 28,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 73,
    "nameArabic": "سُورَةُ المُزَّمِّلِ",
    "nameLatin": "Al-Muzzammil",
    "nameEnMeaning": "The Enshrouded One",
    "versesCount": 20,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 74,
    "nameArabic": "سُورَةُ المُدَّثِّرِ",
    "nameLatin": "Al-Muddaththir",
    "nameEnMeaning": "The Cloaked One",
    "versesCount": 56,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 75,
    "nameArabic": "سُورَةُ القِيَامَةِ",
    "nameLatin": "Al-Qiyamah",
    "nameEnMeaning": "The Resurrection",
    "versesCount": 40,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 76,
    "nameArabic": "سُورَةُ الإِنسَانِ",
    "nameLatin": "Al-Insan",
    "nameEnMeaning": "Man",
    "versesCount": 31,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 77,
    "nameArabic": "سُورَةُ المُرۡسَلَاتِ",
    "nameLatin": "Al-Mursalat",
    "nameEnMeaning": "The Emissaries",
    "versesCount": 50,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 78,
    "nameArabic": "سُورَةُ النَّبَإِ",
    "nameLatin": "An-Naba",
    "nameEnMeaning": "The Announcement",
    "versesCount": 40,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 79,
    "nameArabic": "سُورَةُ النَّازِعَاتِ",
    "nameLatin": "An-Nazi'at",
    "nameEnMeaning": "Those who drag forth",
    "versesCount": 46,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 80,
    "nameArabic": "سُورَةُ عَبَسَ",
    "nameLatin": "Abasa",
    "nameEnMeaning": "He frowned",
    "versesCount": 42,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 81,
    "nameArabic": "سُورَةُ التَّكۡوِيرِ",
    "nameLatin": "At-Takwir",
    "nameEnMeaning": "The Overthrowing",
    "versesCount": 29,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 82,
    "nameArabic": "سُورَةُ الانفِطَارِ",
    "nameLatin": "Al-Infitar",
    "nameEnMeaning": "The Cleaving",
    "versesCount": 19,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 83,
    "nameArabic": "سُورَةُ المُطَفِّفِينَ",
    "nameLatin": "Al-Mutaffifin",
    "nameEnMeaning": "Defrauding",
    "versesCount": 36,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 84,
    "nameArabic": "سُورَةُ الانشِقَاقِ",
    "nameLatin": "Al-Inshiqaq",
    "nameEnMeaning": "The Splitting Open",
    "versesCount": 25,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 85,
    "nameArabic": "سُورَةُ البُرُوجِ",
    "nameLatin": "Al-Buruj",
    "nameEnMeaning": "The Constellations",
    "versesCount": 22,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 86,
    "nameArabic": "سُورَةُ الطَّارِقِ",
    "nameLatin": "At-Tariq",
    "nameEnMeaning": "The Morning Star",
    "versesCount": 17,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 87,
    "nameArabic": "سُورَةُ الأَعۡلَىٰ",
    "nameLatin": "Al-A'la",
    "nameEnMeaning": "The Most High",
    "versesCount": 19,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 88,
    "nameArabic": "سُورَةُ الغَاشِيَةِ",
    "nameLatin": "Al-Ghashiyah",
    "nameEnMeaning": "The Overwhelming",
    "versesCount": 26,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 89,
    "nameArabic": "سُورَةُ الفَجۡرِ",
    "nameLatin": "Al-Fajr",
    "nameEnMeaning": "The Dawn",
    "versesCount": 30,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 90,
    "nameArabic": "سُورَةُ البَلَدِ",
    "nameLatin": "Al-Balad",
    "nameEnMeaning": "The City",
    "versesCount": 20,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 91,
    "nameArabic": "سُورَةُ الشَّمۡسِ",
    "nameLatin": "Ash-Shams",
    "nameEnMeaning": "The Sun",
    "versesCount": 15,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 92,
    "nameArabic": "سُورَةُ اللَّيۡلِ",
    "nameLatin": "Al-Layl",
    "nameEnMeaning": "The Night",
    "versesCount": 21,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 93,
    "nameArabic": "سُورَةُ الضُّحَىٰ",
    "nameLatin": "Ad-Duha",
    "nameEnMeaning": "The Morning Hours",
    "versesCount": 11,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 94,
    "nameArabic": "سُورَةُ الشَّرۡحِ",
    "nameLatin": "Ash-Sharh",
    "nameEnMeaning": "The Consolation",
    "versesCount": 8,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 95,
    "nameArabic": "سُورَةُ التِّينِ",
    "nameLatin": "At-Tin",
    "nameEnMeaning": "The Fig",
    "versesCount": 8,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 96,
    "nameArabic": "سُورَةُ العَلَقِ",
    "nameLatin": "Al-Alaq",
    "nameEnMeaning": "The Clot",
    "versesCount": 19,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 97,
    "nameArabic": "سُورَةُ القَدۡرِ",
    "nameLatin": "Al-Qadr",
    "nameEnMeaning": "The Power, Fate",
    "versesCount": 5,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 98,
    "nameArabic": "سُورَةُ البَيِّنَةِ",
    "nameLatin": "Al-Bayyinah",
    "nameEnMeaning": "The Evidence",
    "versesCount": 8,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 99,
    "nameArabic": "سُورَةُ الزَّلۡزَلَةِ",
    "nameLatin": "Az-Zalzalah",
    "nameEnMeaning": "The Earthquake",
    "versesCount": 8,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 100,
    "nameArabic": "سُورَةُ العَادِيَاتِ",
    "nameLatin": "Al-Adiyat",
    "nameEnMeaning": "The Chargers",
    "versesCount": 11,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 101,
    "nameArabic": "سُورَةُ القَارِعَةِ",
    "nameLatin": "Al-Qari'ah",
    "nameEnMeaning": "The Calamity",
    "versesCount": 11,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 102,
    "nameArabic": "سُورَةُ التَّكَاثُرِ",
    "nameLatin": "At-Takathur",
    "nameEnMeaning": "Competition",
    "versesCount": 8,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 103,
    "nameArabic": "سُورَةُ العَصۡرِ",
    "nameLatin": "Al-Asr",
    "nameEnMeaning": "The Declining Day, Epoch",
    "versesCount": 3,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 104,
    "nameArabic": "سُورَةُ الهُمَزَةِ",
    "nameLatin": "Al-Humazah",
    "nameEnMeaning": "The Traducer",
    "versesCount": 9,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 105,
    "nameArabic": "سُورَةُ الفِيلِ",
    "nameLatin": "Al-Fil",
    "nameEnMeaning": "The Elephant",
    "versesCount": 5,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 106,
    "nameArabic": "سُورَةُ قُرَيۡشٍ",
    "nameLatin": "Quraysh",
    "nameEnMeaning": "Quraysh",
    "versesCount": 4,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 107,
    "nameArabic": "سُورَةُ المَاعُونِ",
    "nameLatin": "Al-Ma'un",
    "nameEnMeaning": "Almsgiving",
    "versesCount": 7,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 108,
    "nameArabic": "سُورَةُ الكَوۡثَرِ",
    "nameLatin": "Al-Kawthar",
    "nameEnMeaning": "Abundance",
    "versesCount": 3,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 109,
    "nameArabic": "سُورَةُ الكَافِرُونَ",
    "nameLatin": "Al-Kafirun",
    "nameEnMeaning": "The Disbelievers",
    "versesCount": 6,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 110,
    "nameArabic": "سُورَةُ النَّصۡرِ",
    "nameLatin": "An-Nasr",
    "nameEnMeaning": "Divine Support",
    "versesCount": 3,
    "revelationType": "مَدَنِيَّة"
  },
  {
    "number": 111,
    "nameArabic": "سُورَةُ المَسَدِ",
    "nameLatin": "Al-Masad",
    "nameEnMeaning": "The Palm Fibre",
    "versesCount": 5,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 112,
    "nameArabic": "سُورَةُ الإِخۡلَاصِ",
    "nameLatin": "Al-Ikhlas",
    "nameEnMeaning": "Sincerity",
    "versesCount": 4,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 113,
    "nameArabic": "سُورَةُ الفَلَقِ",
    "nameLatin": "Al-Falaq",
    "nameEnMeaning": "The Dawn",
    "versesCount": 5,
    "revelationType": "مَكِّيَّة"
  },
  {
    "number": 114,
    "nameArabic": "سُورَةُ النَّاسِ",
    "nameLatin": "An-Nas",
    "nameEnMeaning": "Mankind",
    "versesCount": 6,
    "revelationType": "مَكِّيَّة"
  }
];

export const SURAH_META_MAP: Record<number, SurahCatalogMeta> = Object.fromEntries(
  QURAN_SURAHS_META.map((s) => [s.number, s])
);

export const ALL_60_AHZAB: HizbCatalogEntry[] = [
  {
    "hizbNumber": 1,
    "juzNumber": 1,
    "sections": [
      {
        "sectionKey": "1:1",
        "surahNumber": 1,
        "startAyah": 1,
        "endAyah": 7,
        "isPartial": false
      },
      {
        "sectionKey": "1:2",
        "surahNumber": 2,
        "startAyah": 1,
        "endAyah": 74,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 2,
    "juzNumber": 1,
    "sections": [
      {
        "sectionKey": "2:2",
        "surahNumber": 2,
        "startAyah": 75,
        "endAyah": 141,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 3,
    "juzNumber": 2,
    "sections": [
      {
        "sectionKey": "3:2",
        "surahNumber": 2,
        "startAyah": 142,
        "endAyah": 202,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 4,
    "juzNumber": 2,
    "sections": [
      {
        "sectionKey": "4:2",
        "surahNumber": 2,
        "startAyah": 203,
        "endAyah": 252,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 5,
    "juzNumber": 3,
    "sections": [
      {
        "sectionKey": "5:2",
        "surahNumber": 2,
        "startAyah": 253,
        "endAyah": 286,
        "isPartial": true
      },
      {
        "sectionKey": "5:3",
        "surahNumber": 3,
        "startAyah": 1,
        "endAyah": 14,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 6,
    "juzNumber": 3,
    "sections": [
      {
        "sectionKey": "6:3",
        "surahNumber": 3,
        "startAyah": 15,
        "endAyah": 92,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 7,
    "juzNumber": 4,
    "sections": [
      {
        "sectionKey": "7:3",
        "surahNumber": 3,
        "startAyah": 93,
        "endAyah": 170,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 8,
    "juzNumber": 4,
    "sections": [
      {
        "sectionKey": "8:3",
        "surahNumber": 3,
        "startAyah": 171,
        "endAyah": 200,
        "isPartial": true
      },
      {
        "sectionKey": "8:4",
        "surahNumber": 4,
        "startAyah": 1,
        "endAyah": 23,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 9,
    "juzNumber": 5,
    "sections": [
      {
        "sectionKey": "9:4",
        "surahNumber": 4,
        "startAyah": 24,
        "endAyah": 87,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 10,
    "juzNumber": 5,
    "sections": [
      {
        "sectionKey": "10:4",
        "surahNumber": 4,
        "startAyah": 88,
        "endAyah": 147,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 11,
    "juzNumber": 6,
    "sections": [
      {
        "sectionKey": "11:4",
        "surahNumber": 4,
        "startAyah": 148,
        "endAyah": 176,
        "isPartial": true
      },
      {
        "sectionKey": "11:5",
        "surahNumber": 5,
        "startAyah": 1,
        "endAyah": 26,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 12,
    "juzNumber": 6,
    "sections": [
      {
        "sectionKey": "12:5",
        "surahNumber": 5,
        "startAyah": 27,
        "endAyah": 81,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 13,
    "juzNumber": 7,
    "sections": [
      {
        "sectionKey": "13:5",
        "surahNumber": 5,
        "startAyah": 82,
        "endAyah": 120,
        "isPartial": true
      },
      {
        "sectionKey": "13:6",
        "surahNumber": 6,
        "startAyah": 1,
        "endAyah": 35,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 14,
    "juzNumber": 7,
    "sections": [
      {
        "sectionKey": "14:6",
        "surahNumber": 6,
        "startAyah": 36,
        "endAyah": 110,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 15,
    "juzNumber": 8,
    "sections": [
      {
        "sectionKey": "15:6",
        "surahNumber": 6,
        "startAyah": 111,
        "endAyah": 165,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 16,
    "juzNumber": 8,
    "sections": [
      {
        "sectionKey": "16:7",
        "surahNumber": 7,
        "startAyah": 1,
        "endAyah": 87,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 17,
    "juzNumber": 9,
    "sections": [
      {
        "sectionKey": "17:7",
        "surahNumber": 7,
        "startAyah": 88,
        "endAyah": 170,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 18,
    "juzNumber": 9,
    "sections": [
      {
        "sectionKey": "18:7",
        "surahNumber": 7,
        "startAyah": 171,
        "endAyah": 206,
        "isPartial": true
      },
      {
        "sectionKey": "18:8",
        "surahNumber": 8,
        "startAyah": 1,
        "endAyah": 40,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 19,
    "juzNumber": 10,
    "sections": [
      {
        "sectionKey": "19:8",
        "surahNumber": 8,
        "startAyah": 41,
        "endAyah": 75,
        "isPartial": true
      },
      {
        "sectionKey": "19:9",
        "surahNumber": 9,
        "startAyah": 1,
        "endAyah": 33,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 20,
    "juzNumber": 10,
    "sections": [
      {
        "sectionKey": "20:9",
        "surahNumber": 9,
        "startAyah": 34,
        "endAyah": 92,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 21,
    "juzNumber": 11,
    "sections": [
      {
        "sectionKey": "21:9",
        "surahNumber": 9,
        "startAyah": 93,
        "endAyah": 129,
        "isPartial": true
      },
      {
        "sectionKey": "21:10",
        "surahNumber": 10,
        "startAyah": 1,
        "endAyah": 25,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 22,
    "juzNumber": 11,
    "sections": [
      {
        "sectionKey": "22:10",
        "surahNumber": 10,
        "startAyah": 26,
        "endAyah": 109,
        "isPartial": true
      },
      {
        "sectionKey": "22:11",
        "surahNumber": 11,
        "startAyah": 1,
        "endAyah": 5,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 23,
    "juzNumber": 12,
    "sections": [
      {
        "sectionKey": "23:11",
        "surahNumber": 11,
        "startAyah": 6,
        "endAyah": 83,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 24,
    "juzNumber": 12,
    "sections": [
      {
        "sectionKey": "24:11",
        "surahNumber": 11,
        "startAyah": 84,
        "endAyah": 123,
        "isPartial": true
      },
      {
        "sectionKey": "24:12",
        "surahNumber": 12,
        "startAyah": 1,
        "endAyah": 52,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 25,
    "juzNumber": 13,
    "sections": [
      {
        "sectionKey": "25:12",
        "surahNumber": 12,
        "startAyah": 53,
        "endAyah": 111,
        "isPartial": true
      },
      {
        "sectionKey": "25:13",
        "surahNumber": 13,
        "startAyah": 1,
        "endAyah": 18,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 26,
    "juzNumber": 13,
    "sections": [
      {
        "sectionKey": "26:13",
        "surahNumber": 13,
        "startAyah": 19,
        "endAyah": 43,
        "isPartial": true
      },
      {
        "sectionKey": "26:14",
        "surahNumber": 14,
        "startAyah": 1,
        "endAyah": 52,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 27,
    "juzNumber": 14,
    "sections": [
      {
        "sectionKey": "27:15",
        "surahNumber": 15,
        "startAyah": 1,
        "endAyah": 99,
        "isPartial": false
      },
      {
        "sectionKey": "27:16",
        "surahNumber": 16,
        "startAyah": 1,
        "endAyah": 50,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 28,
    "juzNumber": 14,
    "sections": [
      {
        "sectionKey": "28:16",
        "surahNumber": 16,
        "startAyah": 51,
        "endAyah": 128,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 29,
    "juzNumber": 15,
    "sections": [
      {
        "sectionKey": "29:17",
        "surahNumber": 17,
        "startAyah": 1,
        "endAyah": 98,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 30,
    "juzNumber": 15,
    "sections": [
      {
        "sectionKey": "30:17",
        "surahNumber": 17,
        "startAyah": 99,
        "endAyah": 111,
        "isPartial": true
      },
      {
        "sectionKey": "30:18",
        "surahNumber": 18,
        "startAyah": 1,
        "endAyah": 74,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 31,
    "juzNumber": 16,
    "sections": [
      {
        "sectionKey": "31:18",
        "surahNumber": 18,
        "startAyah": 75,
        "endAyah": 110,
        "isPartial": true
      },
      {
        "sectionKey": "31:19",
        "surahNumber": 19,
        "startAyah": 1,
        "endAyah": 98,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 32,
    "juzNumber": 16,
    "sections": [
      {
        "sectionKey": "32:20",
        "surahNumber": 20,
        "startAyah": 1,
        "endAyah": 135,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 33,
    "juzNumber": 17,
    "sections": [
      {
        "sectionKey": "33:21",
        "surahNumber": 21,
        "startAyah": 1,
        "endAyah": 112,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 34,
    "juzNumber": 17,
    "sections": [
      {
        "sectionKey": "34:22",
        "surahNumber": 22,
        "startAyah": 1,
        "endAyah": 78,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 35,
    "juzNumber": 18,
    "sections": [
      {
        "sectionKey": "35:23",
        "surahNumber": 23,
        "startAyah": 1,
        "endAyah": 118,
        "isPartial": false
      },
      {
        "sectionKey": "35:24",
        "surahNumber": 24,
        "startAyah": 1,
        "endAyah": 20,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 36,
    "juzNumber": 18,
    "sections": [
      {
        "sectionKey": "36:24",
        "surahNumber": 24,
        "startAyah": 21,
        "endAyah": 64,
        "isPartial": true
      },
      {
        "sectionKey": "36:25",
        "surahNumber": 25,
        "startAyah": 1,
        "endAyah": 20,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 37,
    "juzNumber": 19,
    "sections": [
      {
        "sectionKey": "37:25",
        "surahNumber": 25,
        "startAyah": 21,
        "endAyah": 77,
        "isPartial": true
      },
      {
        "sectionKey": "37:26",
        "surahNumber": 26,
        "startAyah": 1,
        "endAyah": 110,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 38,
    "juzNumber": 19,
    "sections": [
      {
        "sectionKey": "38:26",
        "surahNumber": 26,
        "startAyah": 111,
        "endAyah": 227,
        "isPartial": true
      },
      {
        "sectionKey": "38:27",
        "surahNumber": 27,
        "startAyah": 1,
        "endAyah": 55,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 39,
    "juzNumber": 20,
    "sections": [
      {
        "sectionKey": "39:27",
        "surahNumber": 27,
        "startAyah": 56,
        "endAyah": 93,
        "isPartial": true
      },
      {
        "sectionKey": "39:28",
        "surahNumber": 28,
        "startAyah": 1,
        "endAyah": 50,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 40,
    "juzNumber": 20,
    "sections": [
      {
        "sectionKey": "40:28",
        "surahNumber": 28,
        "startAyah": 51,
        "endAyah": 88,
        "isPartial": true
      },
      {
        "sectionKey": "40:29",
        "surahNumber": 29,
        "startAyah": 1,
        "endAyah": 45,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 41,
    "juzNumber": 21,
    "sections": [
      {
        "sectionKey": "41:29",
        "surahNumber": 29,
        "startAyah": 46,
        "endAyah": 69,
        "isPartial": true
      },
      {
        "sectionKey": "41:30",
        "surahNumber": 30,
        "startAyah": 1,
        "endAyah": 60,
        "isPartial": false
      },
      {
        "sectionKey": "41:31",
        "surahNumber": 31,
        "startAyah": 1,
        "endAyah": 21,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 42,
    "juzNumber": 21,
    "sections": [
      {
        "sectionKey": "42:31",
        "surahNumber": 31,
        "startAyah": 22,
        "endAyah": 34,
        "isPartial": true
      },
      {
        "sectionKey": "42:32",
        "surahNumber": 32,
        "startAyah": 1,
        "endAyah": 30,
        "isPartial": false
      },
      {
        "sectionKey": "42:33",
        "surahNumber": 33,
        "startAyah": 1,
        "endAyah": 30,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 43,
    "juzNumber": 22,
    "sections": [
      {
        "sectionKey": "43:33",
        "surahNumber": 33,
        "startAyah": 31,
        "endAyah": 73,
        "isPartial": true
      },
      {
        "sectionKey": "43:34",
        "surahNumber": 34,
        "startAyah": 1,
        "endAyah": 23,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 44,
    "juzNumber": 22,
    "sections": [
      {
        "sectionKey": "44:34",
        "surahNumber": 34,
        "startAyah": 24,
        "endAyah": 54,
        "isPartial": true
      },
      {
        "sectionKey": "44:35",
        "surahNumber": 35,
        "startAyah": 1,
        "endAyah": 45,
        "isPartial": false
      },
      {
        "sectionKey": "44:36",
        "surahNumber": 36,
        "startAyah": 1,
        "endAyah": 27,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 45,
    "juzNumber": 23,
    "sections": [
      {
        "sectionKey": "45:36",
        "surahNumber": 36,
        "startAyah": 28,
        "endAyah": 83,
        "isPartial": true
      },
      {
        "sectionKey": "45:37",
        "surahNumber": 37,
        "startAyah": 1,
        "endAyah": 144,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 46,
    "juzNumber": 23,
    "sections": [
      {
        "sectionKey": "46:37",
        "surahNumber": 37,
        "startAyah": 145,
        "endAyah": 182,
        "isPartial": true
      },
      {
        "sectionKey": "46:38",
        "surahNumber": 38,
        "startAyah": 1,
        "endAyah": 88,
        "isPartial": false
      },
      {
        "sectionKey": "46:39",
        "surahNumber": 39,
        "startAyah": 1,
        "endAyah": 31,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 47,
    "juzNumber": 24,
    "sections": [
      {
        "sectionKey": "47:39",
        "surahNumber": 39,
        "startAyah": 32,
        "endAyah": 75,
        "isPartial": true
      },
      {
        "sectionKey": "47:40",
        "surahNumber": 40,
        "startAyah": 1,
        "endAyah": 40,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 48,
    "juzNumber": 24,
    "sections": [
      {
        "sectionKey": "48:40",
        "surahNumber": 40,
        "startAyah": 41,
        "endAyah": 85,
        "isPartial": true
      },
      {
        "sectionKey": "48:41",
        "surahNumber": 41,
        "startAyah": 1,
        "endAyah": 46,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 49,
    "juzNumber": 25,
    "sections": [
      {
        "sectionKey": "49:41",
        "surahNumber": 41,
        "startAyah": 47,
        "endAyah": 54,
        "isPartial": true
      },
      {
        "sectionKey": "49:42",
        "surahNumber": 42,
        "startAyah": 1,
        "endAyah": 53,
        "isPartial": false
      },
      {
        "sectionKey": "49:43",
        "surahNumber": 43,
        "startAyah": 1,
        "endAyah": 23,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 50,
    "juzNumber": 25,
    "sections": [
      {
        "sectionKey": "50:43",
        "surahNumber": 43,
        "startAyah": 24,
        "endAyah": 89,
        "isPartial": true
      },
      {
        "sectionKey": "50:44",
        "surahNumber": 44,
        "startAyah": 1,
        "endAyah": 59,
        "isPartial": false
      },
      {
        "sectionKey": "50:45",
        "surahNumber": 45,
        "startAyah": 1,
        "endAyah": 37,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 51,
    "juzNumber": 26,
    "sections": [
      {
        "sectionKey": "51:46",
        "surahNumber": 46,
        "startAyah": 1,
        "endAyah": 35,
        "isPartial": false
      },
      {
        "sectionKey": "51:47",
        "surahNumber": 47,
        "startAyah": 1,
        "endAyah": 38,
        "isPartial": false
      },
      {
        "sectionKey": "51:48",
        "surahNumber": 48,
        "startAyah": 1,
        "endAyah": 17,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 52,
    "juzNumber": 26,
    "sections": [
      {
        "sectionKey": "52:48",
        "surahNumber": 48,
        "startAyah": 18,
        "endAyah": 29,
        "isPartial": true
      },
      {
        "sectionKey": "52:49",
        "surahNumber": 49,
        "startAyah": 1,
        "endAyah": 18,
        "isPartial": false
      },
      {
        "sectionKey": "52:50",
        "surahNumber": 50,
        "startAyah": 1,
        "endAyah": 45,
        "isPartial": false
      },
      {
        "sectionKey": "52:51",
        "surahNumber": 51,
        "startAyah": 1,
        "endAyah": 30,
        "isPartial": true
      }
    ]
  },
  {
    "hizbNumber": 53,
    "juzNumber": 27,
    "sections": [
      {
        "sectionKey": "53:51",
        "surahNumber": 51,
        "startAyah": 31,
        "endAyah": 60,
        "isPartial": true
      },
      {
        "sectionKey": "53:52",
        "surahNumber": 52,
        "startAyah": 1,
        "endAyah": 49,
        "isPartial": false
      },
      {
        "sectionKey": "53:53",
        "surahNumber": 53,
        "startAyah": 1,
        "endAyah": 62,
        "isPartial": false
      },
      {
        "sectionKey": "53:54",
        "surahNumber": 54,
        "startAyah": 1,
        "endAyah": 55,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 54,
    "juzNumber": 27,
    "sections": [
      {
        "sectionKey": "54:55",
        "surahNumber": 55,
        "startAyah": 1,
        "endAyah": 78,
        "isPartial": false
      },
      {
        "sectionKey": "54:56",
        "surahNumber": 56,
        "startAyah": 1,
        "endAyah": 96,
        "isPartial": false
      },
      {
        "sectionKey": "54:57",
        "surahNumber": 57,
        "startAyah": 1,
        "endAyah": 29,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 55,
    "juzNumber": 28,
    "sections": [
      {
        "sectionKey": "55:58",
        "surahNumber": 58,
        "startAyah": 1,
        "endAyah": 22,
        "isPartial": false
      },
      {
        "sectionKey": "55:59",
        "surahNumber": 59,
        "startAyah": 1,
        "endAyah": 24,
        "isPartial": false
      },
      {
        "sectionKey": "55:60",
        "surahNumber": 60,
        "startAyah": 1,
        "endAyah": 13,
        "isPartial": false
      },
      {
        "sectionKey": "55:61",
        "surahNumber": 61,
        "startAyah": 1,
        "endAyah": 14,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 56,
    "juzNumber": 28,
    "sections": [
      {
        "sectionKey": "56:62",
        "surahNumber": 62,
        "startAyah": 1,
        "endAyah": 11,
        "isPartial": false
      },
      {
        "sectionKey": "56:63",
        "surahNumber": 63,
        "startAyah": 1,
        "endAyah": 11,
        "isPartial": false
      },
      {
        "sectionKey": "56:64",
        "surahNumber": 64,
        "startAyah": 1,
        "endAyah": 18,
        "isPartial": false
      },
      {
        "sectionKey": "56:65",
        "surahNumber": 65,
        "startAyah": 1,
        "endAyah": 12,
        "isPartial": false
      },
      {
        "sectionKey": "56:66",
        "surahNumber": 66,
        "startAyah": 1,
        "endAyah": 12,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 57,
    "juzNumber": 29,
    "sections": [
      {
        "sectionKey": "57:67",
        "surahNumber": 67,
        "startAyah": 1,
        "endAyah": 30,
        "isPartial": false
      },
      {
        "sectionKey": "57:68",
        "surahNumber": 68,
        "startAyah": 1,
        "endAyah": 52,
        "isPartial": false
      },
      {
        "sectionKey": "57:69",
        "surahNumber": 69,
        "startAyah": 1,
        "endAyah": 52,
        "isPartial": false
      },
      {
        "sectionKey": "57:70",
        "surahNumber": 70,
        "startAyah": 1,
        "endAyah": 44,
        "isPartial": false
      },
      {
        "sectionKey": "57:71",
        "surahNumber": 71,
        "startAyah": 1,
        "endAyah": 28,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 58,
    "juzNumber": 29,
    "sections": [
      {
        "sectionKey": "58:72",
        "surahNumber": 72,
        "startAyah": 1,
        "endAyah": 28,
        "isPartial": false
      },
      {
        "sectionKey": "58:73",
        "surahNumber": 73,
        "startAyah": 1,
        "endAyah": 20,
        "isPartial": false
      },
      {
        "sectionKey": "58:74",
        "surahNumber": 74,
        "startAyah": 1,
        "endAyah": 56,
        "isPartial": false
      },
      {
        "sectionKey": "58:75",
        "surahNumber": 75,
        "startAyah": 1,
        "endAyah": 40,
        "isPartial": false
      },
      {
        "sectionKey": "58:76",
        "surahNumber": 76,
        "startAyah": 1,
        "endAyah": 31,
        "isPartial": false
      },
      {
        "sectionKey": "58:77",
        "surahNumber": 77,
        "startAyah": 1,
        "endAyah": 50,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 59,
    "juzNumber": 30,
    "sections": [
      {
        "sectionKey": "59:78",
        "surahNumber": 78,
        "startAyah": 1,
        "endAyah": 40,
        "isPartial": false
      },
      {
        "sectionKey": "59:79",
        "surahNumber": 79,
        "startAyah": 1,
        "endAyah": 46,
        "isPartial": false
      },
      {
        "sectionKey": "59:80",
        "surahNumber": 80,
        "startAyah": 1,
        "endAyah": 42,
        "isPartial": false
      },
      {
        "sectionKey": "59:81",
        "surahNumber": 81,
        "startAyah": 1,
        "endAyah": 29,
        "isPartial": false
      },
      {
        "sectionKey": "59:82",
        "surahNumber": 82,
        "startAyah": 1,
        "endAyah": 19,
        "isPartial": false
      },
      {
        "sectionKey": "59:83",
        "surahNumber": 83,
        "startAyah": 1,
        "endAyah": 36,
        "isPartial": false
      },
      {
        "sectionKey": "59:84",
        "surahNumber": 84,
        "startAyah": 1,
        "endAyah": 25,
        "isPartial": false
      },
      {
        "sectionKey": "59:85",
        "surahNumber": 85,
        "startAyah": 1,
        "endAyah": 22,
        "isPartial": false
      },
      {
        "sectionKey": "59:86",
        "surahNumber": 86,
        "startAyah": 1,
        "endAyah": 17,
        "isPartial": false
      }
    ]
  },
  {
    "hizbNumber": 60,
    "juzNumber": 30,
    "sections": [
      {
        "sectionKey": "60:1",
        "surahNumber": 1,
        "startAyah": 1,
        "endAyah": 7,
        "isPartial": false
      },
      {
        "sectionKey": "60:87",
        "surahNumber": 87,
        "startAyah": 1,
        "endAyah": 19,
        "isPartial": false
      },
      {
        "sectionKey": "60:88",
        "surahNumber": 88,
        "startAyah": 1,
        "endAyah": 26,
        "isPartial": false
      },
      {
        "sectionKey": "60:89",
        "surahNumber": 89,
        "startAyah": 1,
        "endAyah": 30,
        "isPartial": false
      },
      {
        "sectionKey": "60:90",
        "surahNumber": 90,
        "startAyah": 1,
        "endAyah": 20,
        "isPartial": false
      },
      {
        "sectionKey": "60:91",
        "surahNumber": 91,
        "startAyah": 1,
        "endAyah": 15,
        "isPartial": false
      },
      {
        "sectionKey": "60:92",
        "surahNumber": 92,
        "startAyah": 1,
        "endAyah": 21,
        "isPartial": false
      },
      {
        "sectionKey": "60:93",
        "surahNumber": 93,
        "startAyah": 1,
        "endAyah": 11,
        "isPartial": false
      },
      {
        "sectionKey": "60:94",
        "surahNumber": 94,
        "startAyah": 1,
        "endAyah": 8,
        "isPartial": false
      },
      {
        "sectionKey": "60:95",
        "surahNumber": 95,
        "startAyah": 1,
        "endAyah": 8,
        "isPartial": false
      },
      {
        "sectionKey": "60:96",
        "surahNumber": 96,
        "startAyah": 1,
        "endAyah": 19,
        "isPartial": false
      },
      {
        "sectionKey": "60:97",
        "surahNumber": 97,
        "startAyah": 1,
        "endAyah": 5,
        "isPartial": false
      },
      {
        "sectionKey": "60:98",
        "surahNumber": 98,
        "startAyah": 1,
        "endAyah": 8,
        "isPartial": false
      },
      {
        "sectionKey": "60:99",
        "surahNumber": 99,
        "startAyah": 1,
        "endAyah": 8,
        "isPartial": false
      },
      {
        "sectionKey": "60:100",
        "surahNumber": 100,
        "startAyah": 1,
        "endAyah": 11,
        "isPartial": false
      },
      {
        "sectionKey": "60:101",
        "surahNumber": 101,
        "startAyah": 1,
        "endAyah": 11,
        "isPartial": false
      },
      {
        "sectionKey": "60:102",
        "surahNumber": 102,
        "startAyah": 1,
        "endAyah": 8,
        "isPartial": false
      },
      {
        "sectionKey": "60:103",
        "surahNumber": 103,
        "startAyah": 1,
        "endAyah": 3,
        "isPartial": false
      },
      {
        "sectionKey": "60:104",
        "surahNumber": 104,
        "startAyah": 1,
        "endAyah": 9,
        "isPartial": false
      },
      {
        "sectionKey": "60:105",
        "surahNumber": 105,
        "startAyah": 1,
        "endAyah": 5,
        "isPartial": false
      },
      {
        "sectionKey": "60:106",
        "surahNumber": 106,
        "startAyah": 1,
        "endAyah": 4,
        "isPartial": false
      },
      {
        "sectionKey": "60:107",
        "surahNumber": 107,
        "startAyah": 1,
        "endAyah": 7,
        "isPartial": false
      },
      {
        "sectionKey": "60:108",
        "surahNumber": 108,
        "startAyah": 1,
        "endAyah": 3,
        "isPartial": false
      },
      {
        "sectionKey": "60:109",
        "surahNumber": 109,
        "startAyah": 1,
        "endAyah": 6,
        "isPartial": false
      },
      {
        "sectionKey": "60:110",
        "surahNumber": 110,
        "startAyah": 1,
        "endAyah": 3,
        "isPartial": false
      },
      {
        "sectionKey": "60:111",
        "surahNumber": 111,
        "startAyah": 1,
        "endAyah": 5,
        "isPartial": false
      },
      {
        "sectionKey": "60:112",
        "surahNumber": 112,
        "startAyah": 1,
        "endAyah": 4,
        "isPartial": false
      },
      {
        "sectionKey": "60:113",
        "surahNumber": 113,
        "startAyah": 1,
        "endAyah": 5,
        "isPartial": false
      },
      {
        "sectionKey": "60:114",
        "surahNumber": 114,
        "startAyah": 1,
        "endAyah": 6,
        "isPartial": false
      }
    ]
  }
];

export const ALL_SECTION_KEYS: string[] = ALL_60_AHZAB.flatMap((h) =>
  h.sections.map((s) => s.sectionKey)
);

export function getHizbEntry(hizbNumber: number): HizbCatalogEntry {
  return ALL_60_AHZAB.find((h) => h.hizbNumber === hizbNumber) || ALL_60_AHZAB[59];
}

export function stripArabicDiacritics(input: string): string {
  return input
    .replace(/^سُورَةُ\s+/, '')
    .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED]/g, '')
    .replace(/ٱ/g, 'ا')
    .trim();
}
