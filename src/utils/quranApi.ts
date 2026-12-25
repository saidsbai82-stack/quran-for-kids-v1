import { FULL_WARSH_HIZB_60, WarshSurah, WarshVerse } from '../data/quranWarshHizb60';
import { ALL_60_AHZAB, getHizbEntry, SURAH_META_MAP, stripArabicDiacritics } from '../data/quranCatalog';
import { RiwayahType, getRiwayahMeta } from '../data/recitersAndRiwayat';
import { AppLanguage } from './i18n';

interface AlQuranApiAyah {
  number: number;
  text: string;
  numberInSurah: number;
  surah: {
    number: number;
    name: string;
    englishName: string;
    englishNameTranslation: string;
    numberOfAyahs: number;
    revelationType: 'Meccan' | 'Medinan';
  };
}

interface FawazSurahResponse {
  chapter: Array<{
    chapter: number;
    verse: number;
    text: string;
  }>;
}

interface StoredHizbPayload {
  arVerses: Record<string, string>; // key: `${surah}:${ayah}`
  translations: Partial<Record<Exclude<AppLanguage, 'ar'>, Record<string, string>>>;
}

const MEMORY_CACHE = new Map<string, StoredHizbPayload>(); // key: `${riwayah}:${hizbNumber}`
const SURAH_EDITION_CACHE = new Map<string, Record<number, string>>(); // key: `${edition}:${surahNumber}`
const TRANSLATION_CACHE = new Map<string, Record<string, string>>(); // key: `${lang}:${hizbNumber}`

const STORAGE_PREFIX = 'quran_hizb_cache_v2_';
const LEGACY_STORAGE_PREFIX = 'quran_hizb_cache_v1_';
const pad = (n: number) => String(n).padStart(3, '0');

const EDITION_BY_LANG: Record<Exclude<AppLanguage, 'ar'>, string> = {
  fr: 'fr.hamidullah',
  es: 'es.cortes',
  en: 'en.sahih'
};

// Build offline translation lookup for Hizb 60 (used when viewing Hizb 60 in any Riwayah!)
const HIZB_60_TRANSLATION_LOOKUP: Record<string, { fr: string; es: string; en: string; ar: string }> = {};
for (const s of FULL_WARSH_HIZB_60) {
  for (const v of s.verses) {
    HIZB_60_TRANSLATION_LOOKUP[`${s.number}:${v.number}`] = {
      fr: v.meaningFr || '',
      es: v.meaningEs || '',
      en: v.meaningEn || '',
      ar: v.meaningAr || ''
    };
  }
}

/**
 * Strip BOM and any duplicate leading Basmalah on Ayah 1 (for Surahs other than 1 and 9)
 * because SurahReaderModal renders Basmalah cleanly above Verse 1.
 */
function cleanQuranAyahText(rawText: string, surahNumber: number, ayahNumber: number): string {
  let text = rawText.replace(/\uFEFF/g, '').trim();
  if (surahNumber !== 1 && surahNumber !== 9 && ayahNumber === 1) {
    // Match Uthmani / Warsh / Qaloon Basmalah prefix at the start of verse 1
    const basmalahMatch = text.match(/^بِسْمِ\s+ٱ?للَّهِ\s+ٱ?لرَّحْمَٰنِ\s+ٱ?لرَّحِيمِ\s*/u);
    if (basmalahMatch && text.length > basmalahMatch[0].length) {
      text = text.slice(basmalahMatch[0].length).trim();
    }
  }
  return text;
}

function getCacheKey(riwayah: RiwayahType, hizbNumber: number): string {
  return `${riwayah}:${hizbNumber}`;
}

function readFromStorage(riwayah: RiwayahType, hizbNumber: number): StoredHizbPayload | null {
  const key = getCacheKey(riwayah, hizbNumber);
  if (MEMORY_CACHE.has(key)) {
    return MEMORY_CACHE.get(key)!;
  }
  try {
    // Check v2 cache first, or migrate v1 hafs/warsh cache if hizb < 60
    const raw =
      localStorage.getItem(`${STORAGE_PREFIX}${riwayah}_${hizbNumber}`) ||
      (riwayah === 'hafs' ? localStorage.getItem(`${LEGACY_STORAGE_PREFIX}${hizbNumber}`) : null);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredHizbPayload;
    if (parsed && parsed.arVerses && Object.keys(parsed.arVerses).length > 0) {
      MEMORY_CACHE.set(key, parsed);
      return parsed;
    }
  } catch {
    // ignore corrupted cache
  }
  return null;
}

function writeToStorage(riwayah: RiwayahType, hizbNumber: number, payload: StoredHizbPayload) {
  const key = getCacheKey(riwayah, hizbNumber);
  MEMORY_CACHE.set(key, payload);
  try {
    localStorage.setItem(`${STORAGE_PREFIX}${riwayah}_${hizbNumber}`, JSON.stringify(payload));
  } catch {
    // Evict older cached ahzab if localStorage quota is tight
    try {
      for (let i = 0; i < localStorage.length; i++) {
        const k = localStorage.key(i);
        if (k && (k.startsWith(STORAGE_PREFIX) || k.startsWith(LEGACY_STORAGE_PREFIX)) && k !== `${STORAGE_PREFIX}${riwayah}_${hizbNumber}`) {
          localStorage.removeItem(k);
          break;
        }
      }
      localStorage.setItem(`${STORAGE_PREFIX}${riwayah}_${hizbNumber}`, JSON.stringify(payload));
    } catch {
      // keep in-memory cache only
    }
  }
}

async function fetchHizbQuarterEdition(quarterNumber: number, edition: string): Promise<AlQuranApiAyah[]> {
  const res = await fetch(`https://api.alquran.cloud/v1/hizbQuarter/${quarterNumber}/${edition}`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const json = await res.json();
  if (!json?.data?.ayahs) {
    throw new Error('Invalid Quran API response');
  }
  return json.data.ayahs as AlQuranApiAyah[];
}

async function fetchFawazSurahEdition(surahNumber: number, edition: string): Promise<Record<number, string>> {
  const cacheKey = `${edition}:${surahNumber}`;
  if (SURAH_EDITION_CACHE.has(cacheKey)) {
    return SURAH_EDITION_CACHE.get(cacheKey)!;
  }

  const res = await fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/quran-api@1/editions/${edition}/${surahNumber}.json`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  const json = (await res.json()) as FawazSurahResponse;
  if (!json?.chapter || !Array.isArray(json.chapter)) {
    throw new Error('Invalid Riwayah API response');
  }

  const verseMap: Record<number, string> = {};
  for (const item of json.chapter) {
    verseMap[item.verse] = cleanQuranAyahText(item.text, surahNumber, item.verse);
  }
  SURAH_EDITION_CACHE.set(cacheKey, verseMap);
  return verseMap;
}

async function ensureHizbDataLoaded(
  hizbNumber: number,
  lang: AppLanguage,
  riwayah: RiwayahType
): Promise<StoredHizbPayload> {
  const existing = readFromStorage(riwayah, hizbNumber);
  const transCacheKey = `${lang}:${hizbNumber}`;
  const cachedTrans = lang !== 'ar' ? TRANSLATION_CACHE.get(transCacheKey) : undefined;

  const needsTranslation =
    hizbNumber !== 60 &&
    lang !== 'ar' &&
    (!existing || !existing.translations[lang]) &&
    !cachedTrans;

  if (existing && Object.keys(existing.arVerses).length > 0 && !needsTranslation) {
    if (lang !== 'ar' && !existing.translations[lang] && cachedTrans) {
      existing.translations[lang] = cachedTrans;
    }
    return existing;
  }

  const startQuarter = (hizbNumber - 1) * 4 + 1;
  const quarters = [startQuarter, startQuarter + 1, startQuarter + 2, startQuarter + 3];
  const entry = getHizbEntry(hizbNumber);
  const riwayahMeta = getRiwayahMeta(riwayah);

  const payload: StoredHizbPayload = existing
    ? { arVerses: { ...existing.arVerses }, translations: { ...existing.translations } }
    : { arVerses: {}, translations: {} };

  if (lang !== 'ar' && cachedTrans && !payload.translations[lang]) {
    payload.translations[lang] = cachedTrans;
  }

  const tasks: Promise<void>[] = [];

  if (!existing || Object.keys(existing.arVerses).length === 0) {
    if (riwayahMeta.fawazEdition === null) {
      // Hafs 'an 'Asim via quran-uthmani
      tasks.push(
        Promise.all(quarters.map((q) => fetchHizbQuarterEdition(q, 'quran-uthmani'))).then((chunks) => {
          for (const chunk of chunks) {
            for (const a of chunk) {
              const key = `${a.surah.number}:${a.numberInSurah}`;
              payload.arVerses[key] = cleanQuranAyahText(a.text, a.surah.number, a.numberInSurah);
            }
          }
        })
      );
    } else {
      // Warsh, Qaloon, Duri, Shu'bah, or Soosi via verified fawazahmed0/quran-api
      const edition = riwayahMeta.fawazEdition;
      const uniqueSurahs = Array.from(new Set(entry.sections.map((s) => s.surahNumber)));
      tasks.push(
        Promise.all(
          uniqueSurahs.map(async (surahNum) => {
            const verseMap = await fetchFawazSurahEdition(surahNum, edition);
            for (const sec of entry.sections) {
              if (sec.surahNumber === surahNum) {
                for (let ayah = sec.startAyah; ayah <= sec.endAyah; ayah++) {
                  const key = `${surahNum}:${ayah}`;
                  if (verseMap[ayah]) {
                    payload.arVerses[key] = verseMap[ayah];
                  }
                }
              }
            }
          })
        ).then(() => undefined)
      );
    }
  }

  if (hizbNumber !== 60 && lang !== 'ar' && !payload.translations[lang]) {
    const edition = EDITION_BY_LANG[lang];
    tasks.push(
      Promise.all(quarters.map((q) => fetchHizbQuarterEdition(q, edition)))
        .then((chunks) => {
          const map: Record<string, string> = {};
          for (const chunk of chunks) {
            for (const a of chunk) {
              const key = `${a.surah.number}:${a.numberInSurah}`;
              map[key] = a.text.replace(/\uFEFF/g, '').trim();
            }
          }
          payload.translations[lang] = map;
          TRANSLATION_CACHE.set(transCacheKey, map);
        })
        .catch(() => {
          // Graceful fallback: Arabic text still renders even if translation fetch fails
        })
    );
  }

  await Promise.all(tasks);
  writeToStorage(riwayah, hizbNumber, payload);
  return payload;
}

function buildHizbSurahSections(hizbNumber: number, payload: StoredHizbPayload): WarshSurah[] {
  const entry = getHizbEntry(hizbNumber);

  return entry.sections.map((sec, idx) => {
    const meta = SURAH_META_MAP[sec.surahNumber];
    const sPad = pad(sec.surahNumber);
    const verses: WarshVerse[] = [];

    for (let ayah = sec.startAyah; ayah <= sec.endAyah; ayah++) {
      const k = `${sec.surahNumber}:${ayah}`;
      const aPad = pad(ayah);
      const alafasyUrl = `https://everyayah.com/data/Alafasy_128kbps/${sPad}${aPad}.mp3`;
      const abdulbasitUrl = `https://everyayah.com/data/warsh/warsh_Abdul_Basit_128kbps/${sPad}${aPad}.mp3`;
      const minshawiUrl = `https://everyayah.com/data/Minshawy_Teacher_128kbps/${sPad}${aPad}.mp3`;

      const offline60 = HIZB_60_TRANSLATION_LOOKUP[k];

      verses.push({
        number: ayah,
        textWarsh: payload.arVerses[k] || '',
        meaningAr: offline60?.ar || '',
        meaningFr: offline60?.fr || payload.translations.fr?.[k] || '',
        meaningEs: offline60?.es || payload.translations.es?.[k] || '',
        meaningEn: offline60?.en || payload.translations.en?.[k] || '',
        audioAlafasy: alafasyUrl,
        audioAbdulbasit: abdulbasitUrl,
        audioMinshawi: minshawiUrl,
        audioUrl: alafasyUrl,
        audioFallback: alafasyUrl
      });
    }

    const shortAr = meta ? stripArabicDiacritics(meta.nameArabic) : `سورة ${sec.surahNumber}`;
    const latin = meta?.nameLatin || `Surah ${sec.surahNumber}`;
    const totalCount = meta?.versesCount || verses.length;
    const revType = meta?.revelationType || 'مَكِّيَّة';
    const rangeStr = sec.isPartial ? ` (${sec.startAyah}–${sec.endAyah})` : '';

    return {
      number: sec.surahNumber,
      sectionKey: sec.sectionKey,
      hizbNumber,
      startAyah: sec.startAyah,
      endAyah: sec.endAyah,
      totalSurahAyahs: totalCount,
      isPartial: sec.isPartial,
      hizbPosition: idx + 1,
      name: latin,
      nameArabic: meta?.nameArabic || `سُورَةُ ${shortAr}`,
      nameFr: `${latin}${rangeStr}`,
      nameEs: `${latin}${rangeStr}`,
      nameEn: `${meta?.nameEnMeaning || latin} (${latin})${rangeStr}`,
      versesCount: verses.length,
      revelationType: revType,
      descriptionAr: `الحزب ${hizbNumber} · سورة ${shortAr}${rangeStr}`,
      descriptionFr: `Hizb ${hizbNumber} · Sourate ${latin}${rangeStr} (${verses.length} versets)`,
      descriptionEs: `Hizb ${hizbNumber} · Sura ${latin}${rangeStr} (${verses.length} aleyas)`,
      descriptionEn: `Hizb ${hizbNumber} · Surah ${latin}${rangeStr} (${verses.length} verses)`,
      verses
    };
  });
}

export async function fetchHizbSections(
  hizbNumber: number,
  lang: AppLanguage,
  riwayah: RiwayahType = 'warsh'
): Promise<WarshSurah[]> {
  if (hizbNumber === 60 && riwayah === 'warsh') {
    return FULL_WARSH_HIZB_60;
  }
  const payload = await ensureHizbDataLoaded(hizbNumber, lang, riwayah);
  return buildHizbSurahSections(hizbNumber, payload);
}

/**
 * Fetches all sections corresponding to a list of memorized sectionKeys across any Ahzab 1..60
 * in the active Quranic Riwayah.
 */
export async function fetchSectionsByKeys(
  sectionKeys: string[],
  lang: AppLanguage,
  riwayah: RiwayahType = 'warsh'
): Promise<WarshSurah[]> {
  const keySet = new Set(sectionKeys);
  const neededHizbs = new Set<number>();

  for (const h of ALL_60_AHZAB) {
    if (h.sections.some((s) => keySet.has(s.sectionKey))) {
      neededHizbs.add(h.hizbNumber);
    }
  }

  const results: WarshSurah[] = [];
  const hizbNumbers = Array.from(neededHizbs).sort((a, b) => a - b);

  await Promise.all(
    hizbNumbers.map(async (hNum) => {
      try {
        const sections = await fetchHizbSections(hNum, lang, riwayah);
        for (const sec of sections) {
          const key = sec.sectionKey || `${hNum}:${sec.number}`;
          if (keySet.has(key)) {
            results.push(sec);
          }
        }
      } catch {
        // skip unreachable hizb during bulk review load
      }
    })
  );

  // Order deterministically by Hizb number and section position
  return results.sort((a, b) => {
    const ha = a.hizbNumber || 60;
    const hb = b.hizbNumber || 60;
    if (ha !== hb) return ha - hb;
    return a.hizbPosition - b.hizbPosition;
  });
}
