/**
 * Audio synthesis and sound effects engine for Arabic Kids Education
 * Includes multilingual praise library (Arabic & Spanish).
 */
import { ReciterType, getReciterMeta } from '../data/recitersAndRiwayat';

export interface PraisePhrase {
  id: string;
  arabic: string;
  french: string;
  spanish: string;
  english: string;
  emoji: string;
}

export const PRAISE_LIBRARY: PraisePhrase[] = [
  { id: '1', arabic: 'أَحْسَنْتَ!', french: 'Très bien !', spanish: '¡Muy bien!', english: 'Well done!', emoji: '👏' },
  { id: '2', arabic: 'مُمْتَاز!', french: 'Excellent !', spanish: '¡Excelente!', english: 'Excellent!', emoji: '🌟' },
  { id: '3', arabic: 'عَمَلٌ رَائِع!', french: 'Beau travail !', spanish: '¡Buen trabajo!', english: 'Great job!', emoji: '🎉' },
  { id: '4', arabic: 'أَنْتَ بَطَل!', french: 'Tu es un champion !', spanish: '¡Eres un campeón!', english: 'You are a champion!', emoji: '🏆' },
  { id: '5', arabic: 'رَائِعٌ جِدّاً!', french: 'Fantastique !', spanish: '¡Fantástico!', english: 'Fantastic!', emoji: '✨' },
  { id: '6', arabic: 'ذَكِيٌّ جِدّاً!', french: 'Très intelligent !', spanish: '¡Qué inteligente!', english: 'So smart!', emoji: '💡' },
  { id: '7', arabic: 'نَجْمٌ سَاطِع!', french: 'Une étoile brillante !', spanish: '¡Una estrella brillante!', english: 'A shining star!', emoji: '⭐' },
  { id: '8', arabic: 'بَارَكَ اللهُ فِيك!', french: 'Merveilleux !', spanish: '¡Maravilloso!', english: 'God bless you!', emoji: '💖' }
];

export function getPraiseText(phrase: PraisePhrase, lang: 'ar' | 'fr' | 'es' | 'en' = 'ar'): string {
  if (lang === 'fr') return phrase.french;
  if (lang === 'es') return phrase.spanish;
  if (lang === 'en') return phrase.english;
  return phrase.arabic;
}

class SoundController {
  private audioCtx: AudioContext | null = null;
  private currentQuranAudio: HTMLAudioElement | null = null;
  private playbackToken: number = 0;
  public isMuted: boolean = false;

  private initCtx() {
    if (!this.audioCtx && typeof window !== 'undefined') {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  // Play synthetic pleasant sound effects using Web Audio API
  public playSound(type: 'pop' | 'success' | 'fanfare' | 'wrong' | 'star' | 'click' | 'chalk' | 'tick' | 'chest') {
    if (this.isMuted) return;
    try {
      this.initCtx();
      if (!this.audioCtx) return;

      const now = this.audioCtx.currentTime;

      if (type === 'tick') {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800, now);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.04);
      } else if (type === 'pop' || type === 'click') {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(450, now);
        osc.frequency.exponentialRampToValueAtTime(700, now + 0.08);
        gain.gain.setValueAtTime(0.25, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.08);
      } else if (type === 'chalk') {
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, now);
        gain.gain.setValueAtTime(0.05, now);
        gain.gain.linearRampToValueAtTime(0.001, now + 0.05);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.05);
      } else if (type === 'success') {
        // Melodic child-friendly major chord
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
          if (!this.audioCtx) return;
          const osc = this.audioCtx.createOscillator();
          const gain = this.audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + i * 0.07);
          gain.gain.setValueAtTime(0.2, now + i * 0.07);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.3);
          osc.connect(gain);
          gain.connect(this.audioCtx.destination);
          osc.start(now + i * 0.07);
          osc.stop(now + i * 0.07 + 0.35);
        });
      } else if (type === 'star') {
        // Sparkly high twinkle
        [880, 1108.73, 1318.51, 1760].forEach((freq, i) => {
          if (!this.audioCtx) return;
          const osc = this.audioCtx.createOscillator();
          const gain = this.audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, now + i * 0.06);
          gain.gain.setValueAtTime(0.18, now + i * 0.06);
          gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.25);
          osc.connect(gain);
          gain.connect(this.audioCtx.destination);
          osc.start(now + i * 0.06);
          osc.stop(now + i * 0.06 + 0.3);
        });
      } else if (type === 'wrong') {
        // Gentle kid-friendly soft low bounce
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(260, now);
        osc.frequency.exponentialRampToValueAtTime(140, now + 0.25);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 0.25);
      } else if (type === 'fanfare' || type === 'chest') {
        // Triumphant fanfare / treasure chest sparkle
        const notes = [523.25, 523.25, 523.25, 659.25, 783.99, 1046.5];
        const times = [0, 0.12, 0.24, 0.36, 0.5, 0.68];
        const lens = [0.1, 0.1, 0.1, 0.12, 0.16, 0.6];
        notes.forEach((freq, idx) => {
          if (!this.audioCtx) return;
          const osc = this.audioCtx.createOscillator();
          const gain = this.audioCtx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + times[idx]);
          gain.gain.setValueAtTime(0.22, now + times[idx]);
          gain.gain.exponentialRampToValueAtTime(0.001, now + times[idx] + lens[idx]);
          osc.connect(gain);
          gain.connect(this.audioCtx.destination);
          osc.start(now + times[idx]);
          osc.stop(now + times[idx] + lens[idx]);
        });
      }
    } catch {
      // AudioContext fallback silently
    }
  }

  // Speak Arabic text clearly with Web SpeechSynthesis
  public speakArabic(text: string, onEnd?: () => void) {
    if (this.isMuted) {
      if (onEnd) onEnd();
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }

    window.speechSynthesis.cancel();

    const cleanText = text.trim();
    if (!cleanText) {
      if (onEnd) onEnd();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'ar-SA';
    utterance.rate = 0.85; // Slightly slower and clear for young kids
    utterance.pitch = 1.1; // Warm and friendly pitch

    // Find best Arabic voice if available
    const voices = window.speechSynthesis.getVoices();
    const arabicVoice = voices.find(v => v.lang.startsWith('ar') || v.lang.includes('Arabic'));
    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    window.speechSynthesis.speak(utterance);
  }

  // Speak Spanish text clearly with Web SpeechSynthesis
  public speakSpanish(text: string, onEnd?: () => void) {
    if (this.isMuted) {
      if (onEnd) onEnd();
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }

    const cleanText = text.trim();
    if (!cleanText) {
      if (onEnd) onEnd();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = 'es-ES';
    utterance.rate = 0.92;
    utterance.pitch = 1.15; // Cheerful kids tutor pitch

    const voices = window.speechSynthesis.getVoices();
    const spanishVoice = voices.find(v => v.lang.startsWith('es') || v.lang.includes('Spanish'));
    if (spanishVoice) {
      utterance.voice = spanishVoice;
    }

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    window.speechSynthesis.speak(utterance);
  }

  // Play audio recitation for Quran with token cancellation and multi-URL fallback
  public playAudioFallbackChain(
    urls: string[],
    onEnd?: () => void,
    onAllError?: () => void
  ): HTMLAudioElement {
    this.stopAudio();
    const token = ++this.playbackToken;

    if (this.isMuted) {
      if (onEnd) onEnd();
      return new Audio();
    }

    const validUrls = urls.filter(Boolean);
    if (validUrls.length === 0) {
      if (onAllError) onAllError();
      return new Audio();
    }

    const tryIndex = (idx: number): HTMLAudioElement => {
      if (token !== this.playbackToken) {
        return new Audio();
      }
      const audio = new Audio(validUrls[idx]);
      this.currentQuranAudio = audio;
      let handledError = false;

      const handleFail = () => {
        if (handledError || token !== this.playbackToken) return;
        handledError = true;
        this.currentQuranAudio = null;
        if (idx + 1 < validUrls.length) {
          tryIndex(idx + 1);
        } else if (onAllError) {
          onAllError();
        }
      };

      audio.onended = () => {
        if (token !== this.playbackToken) return;
        this.currentQuranAudio = null;
        if (onEnd) onEnd();
      };

      audio.onerror = handleFail;

      audio.play().catch(handleFail);
      return audio;
    };

    return tryIndex(0);
  }

  // Play single audio URL with cancellation safety
  public playAudioUrl(url: string, onEnd?: () => void, onError?: () => void): HTMLAudioElement {
    return this.playAudioFallbackChain([url], onEnd, onError);
  }

  public stopAudio() {
    this.playbackToken++;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (this.currentQuranAudio) {
      this.currentQuranAudio.onended = null;
      this.currentQuranAudio.onerror = null;
      this.currentQuranAudio.pause();
      this.currentQuranAudio.currentTime = 0;
      this.currentQuranAudio = null;
    }
  }

  // Speak in any supported language
  public speakInLanguage(text: string, lang: 'ar' | 'fr' | 'es' | 'en' = 'ar', onEnd?: () => void) {
    if (this.isMuted) {
      if (onEnd) onEnd();
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      if (onEnd) onEnd();
      return;
    }

    const cleanText = text.trim();
    if (!cleanText) {
      if (onEnd) onEnd();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleanText);
    const langCode = lang === 'fr' ? 'fr-FR' : lang === 'es' ? 'es-ES' : lang === 'en' ? 'en-US' : 'ar-SA';
    utterance.lang = langCode;
    utterance.rate = lang === 'ar' ? 0.85 : 0.92;
    utterance.pitch = 1.15;

    const voices = window.speechSynthesis.getVoices();
    const voice = voices.find(v => v.lang.startsWith(lang) || v.lang.toLowerCase().includes(lang));
    if (voice) {
      utterance.voice = voice;
    }

    if (onEnd) {
      utterance.onend = onEnd;
      utterance.onerror = onEnd;
    }

    window.speechSynthesis.speak(utterance);
  }

  // Praise child strictly in the selected language ONLY (not bilingual)
  public praiseChild(lang: 'ar' | 'fr' | 'es' | 'en' = 'ar', specificPhrase?: PraisePhrase, onDone?: () => void): PraisePhrase {
    const phrase = specificPhrase || PRAISE_LIBRARY[Math.floor(Math.random() * PRAISE_LIBRARY.length)];
    this.playSound('star');

    const text = getPraiseText(phrase, lang);
    setTimeout(() => {
      this.speakInLanguage(text, lang, onDone);
    }, 180);

    return phrase;
  }

  // Backwards compatibility alias: speaks ONLY the chosen language!
  public praiseChildBilingual(specificPhrase?: PraisePhrase, onDone?: () => void, lang: 'ar' | 'fr' | 'es' | 'en' = 'ar'): PraisePhrase {
    return this.praiseChild(lang, specificPhrase, onDone);
  }
}

export const sound = new SoundController();

export function getVerseAudioUrls(
  surahNumber: number,
  ayahNumber: number,
  reciter: ReciterType
): string[] {
  const sPad = String(surahNumber).padStart(3, '0');
  const aPad = String(ayahNumber).padStart(3, '0');
  const file = `${sPad}${aPad}.mp3`;

  const meta = getReciterMeta(reciter);
  const primary = `https://everyayah.com/data/${meta.folder}/${file}`;
  const warshAbdulBasit = `https://everyayah.com/data/warsh/warsh_Abdul_Basit_128kbps/${file}`;
  const minshawiMurattal = `https://everyayah.com/data/Minshawy_Murattal_128kbps/${file}`;
  const alafasy = `https://everyayah.com/data/Alafasy_128kbps/${file}`;

  const candidates =
    meta.riwayahGroup === 'warsh'
      ? [primary, warshAbdulBasit, alafasy, minshawiMurattal]
      : meta.id === 'minshawi'
      ? [primary, minshawiMurattal, alafasy]
      : [primary, alafasy, minshawiMurattal];

  return Array.from(new Set(candidates));
}

