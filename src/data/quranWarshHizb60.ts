/**
 * Full Hizb 60 (الحزب الستون كاملاً)
 * Supporting 4 languages (Arabic, French, Spanish, English)
 * Reciters:
 * 1. Sheikh Abdul Basit Abdus Samad (رواية ورش المحبوبة بالمغرب)
 * 2. Sheikh Mishary Rashid Alafasy (الشيخ مشاري راشد العفاسي)
 */

import { FULL_HIZB_60_SURAHS } from './quranHizb60';
import { QURAN_TRANSLATIONS } from './quranHizb60Translations';
import type { ReciterType, RiwayahType } from './recitersAndRiwayat';

export type { ReciterType, RiwayahType };

export interface WarshVerse {
  number: number;
  textWarsh: string;
  meaningAr: string;
  meaningFr: string;
  meaningEs: string;
  meaningEn: string;
  audioAlafasy: string;
  audioAbdulbasit: string;
  audioMinshawi: string;
  // Fallbacks
  audioUrl?: string;
  audioFallback?: string;
}

export interface WarshSurah {
  number: number;
  sectionKey?: string;
  hizbNumber?: number;
  startAyah?: number;
  endAyah?: number;
  totalSurahAyahs?: number;
  isPartial?: boolean;
  hizbPosition: number; // 1 to 28 (0 for Al-Fatiha)
  name: string;
  nameArabic: string;
  nameFr: string;
  nameEs: string;
  nameEn: string;
  versesCount: number;
  revelationType: 'مَكِّيَّة' | 'مَدَنِيَّة';
  descriptionAr: string;
  descriptionFr: string;
  descriptionEs: string;
  descriptionEn: string;
  verses: WarshVerse[];
}

const pad = (n: number) => String(n).padStart(3, '0');

export const SURAH_MULTILINGUAL_NAMES: Record<number, {
  nameFr: string;
  nameEn: string;
  descFr: string;
  descEn: string;
}> = {
  1: {
    nameFr: 'L\'Ouverture (Al-Fatiha)',
    nameEn: 'The Opening (Al-Fatiha)',
    descFr: 'La mère du Livre et la plus grande sourate du Saint Coran, récitée dans chaque prière.',
    descEn: 'The Mother of the Book and the greatest chapter of the Holy Quran, recited in every prayer.'
  },
  87: {
    nameFr: 'Le Très-Haut (Al-A\'la)',
    nameEn: 'The Most High (Al-A\'la)',
    descFr: 'Début du 60e Hizb, nous invitant à glorifier Dieu, le Créateur de l\'univers.',
    descEn: 'Beginning of the 60th Hizb, inviting us to glorify Allah, the Creator of all.'
  },
  88: {
    nameFr: 'L\'Enveloppante (Al-Ghashiya)',
    nameEn: 'The Overwhelming (Al-Ghashiya)',
    descFr: 'Description de la création céleste et de la beauté du Paradis.',
    descEn: 'Reflections on the wonders of creation and the beauty of Paradise.'
  },
  89: {
    nameFr: 'L\'Aube (Al-Fajr)',
    nameEn: 'The Dawn (Al-Fajr)',
    descFr: 'L\'aube sereine et l\'importance de la justice et de la paix intérieure.',
    descEn: 'The serene daybreak and the tranquil soul returning to its Lord.'
  },
  90: {
    nameFr: 'La Cité (Al-Balad)',
    nameEn: 'The City (Al-Balad)',
    descFr: 'L\'entraide, la bonté envers les orphelins et les nécessiteux.',
    descEn: 'Compassion, feeding the needy, and kindness towards orphans.'
  },
  91: {
    nameFr: 'Le Soleil (Ash-Shams)',
    nameEn: 'The Sun (Ash-Shams)',
    descFr: 'La beauté du soleil et de la lune, et la pureté du cœur.',
    descEn: 'The beauty of the sun, moon, and the spiritual purification of the soul.'
  },
  92: {
    nameFr: 'La Nuit (Al-Layl)',
    nameEn: 'The Night (Al-Layl)',
    descFr: 'La générosité et l\'aide mutuelle pour faire le bien.',
    descEn: 'Generosity, charitable giving, and striving for goodness.'
  },
  93: {
    nameFr: 'Le Jour Montant (Ad-Duha)',
    nameEn: 'The Morning Brightness (Ad-Duha)',
    descFr: 'L\'espérance, l\'amour divin et la bienveillance envers l\'orphelin.',
    descEn: 'Hope, divine care, and benevolence towards the orphan.'
  },
  94: {
    nameFr: 'L\'Ouverture (Ash-Sharh)',
    nameEn: 'The Relief (Ash-Sharh)',
    descFr: 'L\'apaisement du cœur: après chaque difficulté vient la facilité.',
    descEn: 'Relief of the chest: verily, with every hardship comes ease.'
  },
  95: {
    nameFr: 'Le Figuier (At-Tin)',
    nameEn: 'The Fig (At-Tin)',
    descFr: 'La perfection de la création humaine par les bonnes actions.',
    descEn: 'The nobility of human creation through faith and righteous deeds.'
  },
  96: {
    nameFr: 'L\'Adhérence (Al-Alaq)',
    nameEn: 'The Clot (Al-Alaq)',
    descFr: 'Les premiers versets révélés ordonnant la lecture et le savoir: "Lis!".',
    descEn: 'The first revelation urging knowledge and reading: "Read!".'
  },
  97: {
    nameFr: 'La Destinée (Al-Qadr)',
    nameEn: 'The Night of Decree (Al-Qadr)',
    descFr: 'La nuit bénie du Destin, meilleure que mille mois.',
    descEn: 'The blessed Night of Decree, better than a thousand months.'
  },
  98: {
    nameFr: 'La Preuve (Al-Bayyina)',
    nameEn: 'The Clear Proof (Al-Bayyina)',
    descFr: 'La foi pure, l\'accomplissement de la prière et la charité.',
    descEn: 'Sincerity in worship, prayer, and charity.'
  },
  99: {
    nameFr: 'La Secousse (Az-Zalzala)',
    nameEn: 'The Earthquake (Az-Zalzala)',
    descFr: 'L\'importance de chaque bonne action, même du poids d\'un atome.',
    descEn: 'The immense value of every tiny good deed.'
  },
  100: {
    nameFr: 'Les Coursiers (Al-Adiyat)',
    nameEn: 'The Courser Horses (Al-Adiyat)',
    descFr: 'L\'énergie des nobles coursiers et la gratitude envers Dieu.',
    descEn: 'The swift steeds and gratitude to our Lord.'
  },
  101: {
    nameFr: 'Le Fracas (Al-Qaria)',
    nameEn: 'The Calamity (Al-Qaria)',
    descFr: 'La balance des bonnes actions et la récompense des vertueux.',
    descEn: 'The scales of good deeds and righteousness.'
  },
  102: {
    nameFr: 'La Course aux Richesses (At-Takathur)',
    nameEn: 'Competition in Increase (At-Takathur)',
    descFr: 'L\'invitation à la modération et à la reconnaissance des bienfaits.',
    descEn: 'Contentment and mindfulness of divine blessings.'
  },
  103: {
    nameFr: 'Le Temps (Al-Asr)',
    nameEn: 'The Declining Day (Al-Asr)',
    descFr: 'La valeur du temps, la patience et l\'amour de la vérité.',
    descEn: 'The value of time, patience, faith, and advising truth.'
  },
  104: {
    nameFr: 'Les Calomniateurs (Al-Humaza)',
    nameEn: 'The Slanderer (Al-Humaza)',
    descFr: 'La politesse de la parole et le respect mutuel entre les enfants.',
    descEn: 'Kind speech and mutual respect among everyone.'
  },
  105: {
    nameFr: 'L\'Éléphant (Al-Fil)',
    nameEn: 'The Elephant (Al-Fil)',
    descFr: 'L\'histoire de l\'éléphant et la protection sacrée de la Kaaba.',
    descEn: 'The story of the Elephant and the protection of the Kaaba.'
  },
  106: {
    nameFr: 'Les Quraysh (Quraysh)',
    nameEn: 'Quraysh (Quraysh)',
    descFr: 'La sécurité, la paix et la nourriture offertes par Dieu.',
    descEn: 'Divine blessings of peace, security, and sustenance.'
  },
  107: {
    nameFr: 'L\'Ustensile (Al-Ma\'un)',
    nameEn: 'Small Kindnesses (Al-Ma\'un)',
    descFr: 'Aider son prochain et partager avec les personnes dans le besoin.',
    descEn: 'Helping neighbors and performing small acts of kindness.'
  },
  108: {
    nameFr: 'L\'Abondance (Al-Kawthar)',
    nameEn: 'Abundance (Al-Kawthar)',
    descFr: 'La plus courte et douce des sourates, annonçant les bienfaits infinis.',
    descEn: 'The sweetest shortest surah announcing boundless divine gifts.'
  },
  109: {
    nameFr: 'Les Infidèles (Al-Kafirun)',
    nameEn: 'The Disbelievers (Al-Kafirun)',
    descFr: 'La fermeté et la clarté dans la foi en un Dieu Unique.',
    descEn: 'Clarity and steadfastness in worshiping the One God.'
  },
  110: {
    nameFr: 'Le Secours (An-Nasr)',
    nameEn: 'The Divine Support (An-Nasr)',
    descFr: 'La victoire de la vérité et la glorification reconnaissante de Dieu.',
    descEn: 'Divine help, triumph of truth, and praising Allah.'
  },
  111: {
    nameFr: 'La Corde de Fibres (Al-Masad)',
    nameEn: 'The Palm Fiber (Al-Masad)',
    descFr: 'La justice divine et la protection des croyants.',
    descEn: 'Divine justice and triumph over injustice.'
  },
  112: {
    nameFr: 'La Sincérité (Al-Ikhlas)',
    nameEn: 'The Sincerity (Al-Ikhlas)',
    descFr: 'L\'Unicité absolue de Dieu, équivalente au tiers du Coran.',
    descEn: 'The absolute Oneness of Allah, equal to one-third of the Quran.'
  },
  113: {
    nameFr: 'L\'Aube Naissante (Al-Falaq)',
    nameEn: 'The Daybreak (Al-Falaq)',
    descFr: 'La recherche de la protection divine contre toute obscurité et toute peur.',
    descEn: 'Seeking divine refuge from darkness and anxieties.'
  },
  114: {
    nameFr: 'Les Hommes (An-Nas)',
    nameEn: 'Mankind (An-Nas)',
    descFr: 'La sourate finale du Coran qui remplit le cœur d\'assurance et de paix.',
    descEn: 'The concluding chapter of the Holy Quran, bringing serenity and peace to the heart.'
  }
};

// Simple English approximations for translation
const TRANSLATIONS_EN: Record<number, Record<number, string>> = {
  1: {
    1: 'In the name of Allah, the Entirely Merciful, the Especially Merciful.',
    2: 'All praise is due to Allah, Lord of the worlds.',
    3: 'The Entirely Merciful, the Especially Merciful.',
    4: 'Sovereign of the Day of Recompense.',
    5: 'It is You we worship and You we ask for help.',
    6: 'Guide us to the straight path.',
    7: 'The path of those upon whom You have bestowed favor.'
  },
  112: {
    1: 'Say: He is Allah, [who is] One.',
    2: 'Allah, the Eternal Refuge.',
    3: 'He neither begets nor is born.',
    4: 'Nor is there to Him any equivalent.'
  },
  113: {
    1: 'Say: I seek refuge in the Lord of daybreak.',
    2: 'From the evil of that which He created.',
    3: 'And from the evil of darkness when it settles.',
    4: 'And from the evil of the blowers in knots.',
    5: 'And from the evil of an envier when he envies.'
  },
  114: {
    1: 'Say: I seek refuge in the Lord of mankind.',
    2: 'The Sovereign of mankind.',
    3: 'The God of mankind.',
    4: 'From the evil of the retreating whisperer.',
    5: 'Who whispers into the breasts of mankind.',
    6: 'From among the jinn and mankind.'
  }
};

const TRANSLATIONS_FR: Record<number, Record<number, string>> = {
  1: {
    1: 'Au nom d\'Allah, le Tout Miséricordieux, le Très Miséricordieux.',
    2: 'Louange à Allah, Seigneur de l\'univers.',
    3: 'Le Tout Miséricordieux, le Très Miséricordieux.',
    4: 'Maître du Jour de la rétribution.',
    5: 'C\'est Toi seul que nous adorons, et c\'est Toi dont nous implorons le secours.',
    6: 'Guide-nous dans le droit chemin.',
    7: 'Le chemin de ceux que Tu as comblés de faveurs.'
  },
  112: {
    1: 'Dis: Il est Allah, Unique.',
    2: 'Allah, Le Seul à être imploré pour ce que nous désirons.',
    3: 'Il n\'a jamais engendré, n\'a pas été engendré non plus.',
    4: 'Et nul n\'est égal à Lui.'
  },
  113: {
    1: 'Dis: Je cherche protection auprès du Seigneur de l\'aube naissante.',
    2: 'Contre le mal des êtres qu\'Il a créés.',
    3: 'Contre le mal de l\'obscurité quand elle s\'approfondit.',
    4: 'Contre le mal de celles qui soufflent sur les nœuds.',
    5: 'Et contre le mal de l\'envieux quand il envie.'
  },
  114: {
    1: 'Dis: Je cherche protection auprès du Seigneur des hommes.',
    2: 'Le Roi des hommes.',
    3: 'Le Dieu des hommes.',
    4: 'Contre le mal du mauvais conseiller, furtif.',
    5: 'Qui souffle le mal dans les poitrines des hommes.',
    6: 'Qu\'il soit d\'entre les djinns ou les hommes.'
  }
};

// Construcción de la lista completa de las 28 suras del Hizb 60 + Al-Fatiha
export const FULL_WARSH_HIZB_60: WarshSurah[] = FULL_HIZB_60_SURAHS.map((surah) => {
  const hizbPos = surah.number >= 87 ? surah.number - 86 : 0;
  const sPad = pad(surah.number);
  const extra = SURAH_MULTILINGUAL_NAMES[surah.number] || {
    nameFr: surah.nameEs,
    nameEn: surah.name,
    descFr: `Sourate ${surah.name} (${surah.versesCount} versets).`,
    descEn: `Surah ${surah.name} (${surah.versesCount} verses).`
  };

  const enrichedVerses: WarshVerse[] = surah.verses.map((v) => {
    const aPad = pad(v.number);
    const alafasyUrl = `https://everyayah.com/data/Alafasy_128kbps/${sPad}${aPad}.mp3`;
    const abdulbasitUrl = `https://everyayah.com/data/warsh/warsh_Abdul_Basit_128kbps/${sPad}${aPad}.mp3`;
    const minshawiUrl = `https://everyayah.com/data/Minshawy_Teacher_128kbps/${sPad}${aPad}.mp3`;

    const tData = QURAN_TRANSLATIONS[surah.number]?.[v.number];
    const frMeaning = tData?.fr || TRANSLATIONS_FR[surah.number]?.[v.number] || '';
    const enMeaning = tData?.en || TRANSLATIONS_EN[surah.number]?.[v.number] || '';
    const esMeaning = tData?.es || v.meaning || '';

    return {
      number: v.number,
      textWarsh: v.text,
      meaningAr: '', // In Arabic, no translation needed
      meaningFr: frMeaning,
      meaningEs: esMeaning,
      meaningEn: enMeaning,
      audioAlafasy: alafasyUrl,
      audioAbdulbasit: abdulbasitUrl,
      audioMinshawi: minshawiUrl,
      audioUrl: alafasyUrl,
      audioFallback: alafasyUrl
    };
  });

  return {
    number: surah.number,
    sectionKey: `60:${surah.number}`,
    hizbNumber: 60,
    startAyah: 1,
    endAyah: surah.versesCount,
    totalSurahAyahs: surah.versesCount,
    isPartial: false,
    hizbPosition: hizbPos,
    name: surah.name,
    nameArabic: surah.nameArabic,
    nameFr: extra.nameFr,
    nameEs: surah.nameEs,
    nameEn: extra.nameEn,
    versesCount: surah.versesCount,
    revelationType: surah.revelationType,
    descriptionAr: surah.description,
    descriptionFr: extra.descFr,
    descriptionEs: `Sura ${surah.nameEs} (${surah.revelationType === 'مَكِّيَّة' ? 'Revelada en La Meca' : 'Revelada en Medina'}, ${surah.versesCount} aleyas).`,
    descriptionEn: extra.descEn,
    verses: enrichedVerses
  };
});
