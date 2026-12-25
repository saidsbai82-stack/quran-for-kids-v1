import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Volume2,
  Sparkles,
  RefreshCw,
  Trophy,
  CheckCircle,
  HelpCircle,
  Settings,
  Zap,
  Clock,
  Sliders,
  ChevronDown,
  X,
  Play
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ARABIC_LETTERS, ARABIC_NUMBERS, LetterInfo, NumberInfo } from '../data/arabicData';
import { sound } from '../utils/audio';

export type GameDifficulty = 'easy' | 'medium' | 'hard';
export type TargetContentMode = 'letters' | 'numbers' | 'mixed';

interface GamesHubProps {
  onEarnStar: () => void;
}

interface ItemChoice {
  id: string | number;
  type: 'letter' | 'number';
  display: string;      // What's displayed on the balloon / card (Letter or Spanish digit)
  nameAr: string;       // Clean Arabic pronunciation without tanween (e.g. "أَلِف", "أَرْبَعَة")
  spanishLabel: string; // Spanish translation or name
  subText: string;      // Emoji or auxiliary label
  color: string;
}

export const GamesHub: React.FC<GamesHubProps> = ({ onEarnStar }) => {
  const [activeGame, setActiveGame] = useState<'find_letter' | 'spelling' | 'memory'>('find_letter');

  // Game Settings State
  const [difficulty, setDifficulty] = useState<GameDifficulty>(() => {
    try {
      const saved = localStorage.getItem('arabic_game_difficulty');
      return (saved as GameDifficulty) || 'easy';
    } catch {
      return 'easy';
    }
  });

  const [contentMode, setContentMode] = useState<TargetContentMode>(() => {
    try {
      const saved = localStorage.getItem('arabic_game_content_mode');
      return (saved as TargetContentMode) || 'letters';
    } catch {
      return 'letters';
    }
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Save settings in localStorage
  useEffect(() => {
    try {
      localStorage.setItem('arabic_game_difficulty', difficulty);
    } catch {
      // ignore
    }
  }, [difficulty]);

  useEffect(() => {
    try {
      localStorage.setItem('arabic_game_content_mode', contentMode);
    } catch {
      // ignore
    }
  }, [contentMode]);

  // -------------------------------------------------------------
  // GAME 1: FIND THE LETTER / NUMBER (أَيْنَ الحَرْفُ أَوِ الرَّقْم؟)
  // With dynamic pace, choice counts, and speed timers
  // -------------------------------------------------------------
  const [currentTarget, setCurrentTarget] = useState<ItemChoice | null>(null);
  const [itemChoices, setItemChoices] = useState<ItemChoice[]>([]);
  const [findFeedback, setFindFeedback] = useState<'correct' | 'wrong' | 'timeout' | null>(null);
  const [streakCount, setStreakCount] = useState<number>(0);

  // Countdown timer for Medium (10s) and Hard (5s)
  const timerDuration = difficulty === 'hard' ? 5 : difficulty === 'medium' ? 10 : 0;
  const [timeLeft, setTimeLeft] = useState<number>(timerDuration);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Helper to convert LetterInfo to ItemChoice
  const letterToChoice = (l: LetterInfo): ItemChoice => ({
    id: `letter-${l.id}`,
    type: 'letter',
    display: l.char,
    nameAr: l.nameAr,
    spanishLabel: l.exampleTranslation,
    subText: l.emoji,
    color: l.color
  });

  // Helper to convert NumberInfo to ItemChoice (Spanish digit displayed, clean Arabic name pronounced)
  const numberToChoice = (n: NumberInfo): ItemChoice => ({
    id: `num-${n.value}`,
    type: 'number',
    display: n.spanishDigit, // '1', '2', '3' etc.
    nameAr: n.cleanName,     // 'وَاحِد', 'اِثْنَان', 'أَرْبَعَة' without tanween
    spanishLabel: n.spanishName,
    subText: n.emoji,
    color: n.color
  });

  const clearPaceTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const initFindRound = useCallback(() => {
    clearPaceTimer();
    setFindFeedback(null);

    // Determine whether to pick letter or number based on contentMode
    let useLetters = true;
    if (contentMode === 'numbers') {
      useLetters = false;
    } else if (contentMode === 'mixed') {
      useLetters = Math.random() > 0.5;
    }

    let target: ItemChoice;
    let choices: ItemChoice[] = [];

    // Number of choices based on difficulty:
    // easy: 3 choices, medium: 4 choices, hard: 6 choices
    const choiceCount = difficulty === 'hard' ? 6 : difficulty === 'medium' ? 4 : 3;

    if (useLetters) {
      const shuffledLetters = [...ARABIC_LETTERS].sort(() => Math.random() - 0.5);
      const chosenLetter = shuffledLetters[0];
      target = letterToChoice(chosenLetter);

      const distractorLetters = shuffledLetters.slice(1, choiceCount).map(letterToChoice);
      choices = [target, ...distractorLetters].sort(() => Math.random() - 0.5);
    } else {
      const shuffledNums = [...ARABIC_NUMBERS].sort(() => Math.random() - 0.5);
      const chosenNum = shuffledNums[0];
      target = numberToChoice(chosenNum);

      const distractorNums = shuffledNums.slice(1, choiceCount).map(numberToChoice);
      choices = [target, ...distractorNums].sort(() => Math.random() - 0.5);
    }

    setCurrentTarget(target);
    setItemChoices(choices);

    // Voice prompt
    const promptText = target.type === 'letter'
      ? `أَيْنَ حَرْفُ ${target.nameAr}؟`
      : `أَيْنَ الرَّقْمُ ${target.nameAr}؟`;

    setTimeout(() => {
      sound.speakArabic(promptText);
    }, 150);

    // Setup countdown timer for medium and hard difficulty to increase the pace
    if (difficulty === 'medium' || difficulty === 'hard') {
      const roundTime = difficulty === 'hard' ? 5 : 10;
      setTimeLeft(roundTime);

      let currentSecs = roundTime;
      timerRef.current = setInterval(() => {
        currentSecs -= 1;
        setTimeLeft(currentSecs);

        if (currentSecs <= 3 && currentSecs > 0) {
          sound.playSound('tick');
        }

        if (currentSecs <= 0) {
          clearPaceTimer();
          setFindFeedback('timeout');
          sound.playSound('wrong');
          sound.speakArabic('انْتَهَى الوَقْت! رَكِّزْ فِي القَادِم!');
          setStreakCount(0);
          // Advance rapidly to the next question to maintain game pace
          setTimeout(() => {
            initFindRound();
          }, 1400);
        }
      }, 1000);
    } else {
      setTimeLeft(0);
    }
  }, [difficulty, contentMode]);

  useEffect(() => {
    if (activeGame === 'find_letter') {
      initFindRound();
    }
    return () => clearPaceTimer();
  }, [activeGame, difficulty, contentMode, initFindRound]);

  const handlePickChoice = (choice: ItemChoice) => {
    if (!currentTarget) return;

    if (choice.id === currentTarget.id) {
      clearPaceTimer();
      setFindFeedback('correct');
      sound.playSound('success');
      sound.praiseChild();

      // Confetti celebration
      confetti({
        particleCount: difficulty === 'hard' ? 70 : 45,
        spread: 60,
        origin: { y: 0.6 }
      });

      // Earn star (+2 on hard for high-pace challenge)
      onEarnStar();
      if (difficulty === 'hard') {
        setTimeout(() => onEarnStar(), 250);
      }

      setStreakCount(prev => prev + 1);

      // Pace transition speed based on difficulty:
      // Hard: 900ms (fast pace), Medium: 1200ms, Easy: 1600ms
      const transitionDelay = difficulty === 'hard' ? 900 : difficulty === 'medium' ? 1200 : 1600;
      setTimeout(initFindRound, transitionDelay);
    } else {
      sound.playSound('wrong');
      setFindFeedback('wrong');
      sound.speakArabic('حَاوِلْ مَرَّةً أُخْرَى!');
      setStreakCount(0);
      setTimeout(() => setFindFeedback(null), 1000);
    }
  };

  // -------------------------------------------------------------
  // GAME 2: WORD SPELLING PUZZLE (تَرْكِيبُ الكَلِمَة)
  // Adjusts word lengths and distractor tiles by difficulty
  // -------------------------------------------------------------
  const allSpellingWords = {
    easy: [
      { word: 'أَسَد', spanish: 'León', clean: ['أ', 'س', 'د'], emoji: '🦁' },
      { word: 'جَمَل', spanish: 'Camello', clean: ['ج', 'م', 'ل'], emoji: '🐪' },
      { word: 'قَلَم', spanish: 'Lápiz', clean: ['ق', 'ل', 'م'], emoji: '✏️' },
      { word: 'شَمْس', spanish: 'Sol', clean: ['ش', 'م', 'س'], emoji: '☀️' },
      { word: 'مَوْز', spanish: 'Plátano', clean: ['م', 'و', 'ز'], emoji: '🍌' },
      { word: 'فِيل', spanish: 'Elefante', clean: ['ف', 'ي', 'ل'], emoji: '🐘' },
      { word: 'بَحْر', spanish: 'Mar', clean: ['ب', 'ح', 'ر'], emoji: '🌊' }
    ],
    medium: [
      { word: 'كِتَاب', spanish: 'Libro', clean: ['ك', 'ت', 'ا', 'ب'], emoji: '📖' },
      { word: 'زَهْرَة', spanish: 'Flor', clean: ['ز', 'ه', 'ر', 'ة'], emoji: '🌸' },
      { word: 'تُفَّاح', spanish: 'Manzana', clean: ['ت', 'ف', 'ا', 'ح'], emoji: '🍎' },
      { word: 'طَيَّار', spanish: 'Piloto', clean: ['ط', 'ي', 'ا', 'ر'], emoji: '✈️' },
      { word: 'سَفِينَة', spanish: 'Barco', clean: ['س', 'ف', 'ي', 'ن', 'ة'], emoji: '🚢' },
      { word: 'حَصَان', spanish: 'Caballo', clean: ['ح', 'ص', 'ا', 'ن'], emoji: '🐎' }
    ],
    hard: [
      { word: 'عُصْفُور', spanish: 'Pájaro', clean: ['ع', 'ص', 'ف', 'و', 'ر'], emoji: '🐦' },
      { word: 'بُرْتُقَال', spanish: 'Naranja', clean: ['ب', 'ر', 'ت', 'ق', 'ا', 'ل'], emoji: '🍊' },
      { word: 'فَرَاشَة', spanish: 'Mariposa', clean: ['ف', 'ر', 'ا', 'ش', 'ة'], emoji: '🦋' },
      { word: 'زَرَافَة', spanish: 'Jirafa', clean: ['ز', 'ر', 'ا', 'ف', 'ة'], emoji: '🦒' },
      { word: 'طَاوُوس', spanish: 'Pavo real', clean: ['ط', 'ا', 'و', 'و', 'س'], emoji: '🦚' }
    ]
  };

  const currentWordList = allSpellingWords[difficulty];
  const [currentWordIdx, setCurrentWordIdx] = useState(0);
  const currentSpelling = currentWordList[currentWordIdx % currentWordList.length];
  const [spelledLetters, setSpelledLetters] = useState<string[]>([]);
  const [shuffledTiles, setShuffledTiles] = useState<{ id: string; char: string; isDistractor?: boolean }[]>([]);

  const initSpellingRound = useCallback((idx: number) => {
    const item = currentWordList[idx % currentWordList.length];
    setSpelledLetters([]);

    // Base tiles from word
    const tiles: { id: string; char: string; isDistractor?: boolean }[] = item.clean.map((char, i) => ({
      id: `char-${i}-${char}`,
      char
    }));

    // Add distractor tiles for Medium (1) and Hard (2) to challenge the child
    const distractorCount = difficulty === 'hard' ? 2 : difficulty === 'medium' ? 1 : 0;
    if (distractorCount > 0) {
      const extraChars = ['ب', 'ت', 'ر', 'س', 'م', 'ن', 'ل', 'د'].filter(c => !item.clean.includes(c));
      for (let i = 0; i < distractorCount; i++) {
        const randomChar = extraChars[Math.floor(Math.random() * extraChars.length)];
        tiles.push({
          id: `distractor-${i}-${randomChar}`,
          char: randomChar,
          isDistractor: true
        });
      }
    }

    setShuffledTiles(tiles.sort(() => Math.random() - 0.5));
    setTimeout(() => {
      sound.speakArabic(item.word);
    }, 200);
  }, [currentWordList, difficulty]);

  useEffect(() => {
    if (activeGame === 'spelling') {
      setCurrentWordIdx(0);
      initSpellingRound(0);
    }
  }, [activeGame, difficulty, initSpellingRound]);

  const handleTapTile = (tile: { id: string; char: string; isDistractor?: boolean }) => {
    const nextExpected = currentSpelling.clean[spelledLetters.length];
    if (tile.char === nextExpected) {
      sound.playSound('pop');
      sound.speakArabic(tile.char);
      const nextSpelled = [...spelledLetters, tile.char];
      setSpelledLetters(nextSpelled);

      // Remove the used tile from available list
      setShuffledTiles(prev => prev.filter(t => t.id !== tile.id));

      if (nextSpelled.length === currentSpelling.clean.length) {
        sound.playSound('fanfare');
        sound.praiseChild();
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
        onEarnStar();
        if (difficulty === 'hard') {
          setTimeout(() => onEarnStar(), 250);
        }
        setTimeout(() => {
          const nextIdx = (currentWordIdx + 1) % currentWordList.length;
          setCurrentWordIdx(nextIdx);
          initSpellingRound(nextIdx);
        }, difficulty === 'hard' ? 1200 : 1800);
      }
    } else {
      sound.playSound('wrong');
    }
  };

  // -------------------------------------------------------------
  // GAME 3: MEMORY MATCHING (لُعْبَةُ الذَّاكِرَة)
  // Adjusts card count by difficulty: Easy (3 pairs = 6 cards),
  // Medium (4 pairs = 8 cards), Hard (6 pairs = 12 cards)
  // -------------------------------------------------------------
  interface MemoryCard {
    cardId: number;
    pairId: number;
    content: string;
    sub: string;
    isFlipped: boolean;
    isMatched: boolean;
  }

  const [memoryCards, setMemoryCards] = useState<MemoryCard[]>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);

  const initMemoryGame = useCallback(() => {
    const pairCount = difficulty === 'hard' ? 6 : difficulty === 'medium' ? 4 : 3;
    const shuffledLetters = [...ARABIC_LETTERS].sort(() => Math.random() - 0.5);
    const sample = shuffledLetters.slice(0, pairCount);
    const deck: MemoryCard[] = [];

    sample.forEach((l, idx) => {
      deck.push({
        cardId: idx * 2,
        pairId: idx,
        content: l.char,
        sub: l.nameAr,
        isFlipped: false,
        isMatched: false
      });
      deck.push({
        cardId: idx * 2 + 1,
        pairId: idx,
        content: l.emoji,
        sub: l.exampleWord,
        isFlipped: false,
        isMatched: false
      });
    });

    setMemoryCards(deck.sort(() => Math.random() - 0.5));
    setSelectedCards([]);
  }, [difficulty]);

  useEffect(() => {
    if (activeGame === 'memory') {
      initMemoryGame();
    }
  }, [activeGame, difficulty, initMemoryGame]);

  const handleCardClick = (cardId: number) => {
    if (selectedCards.length === 2) return;
    const card = memoryCards.find(c => c.cardId === cardId);
    if (!card || card.isFlipped || card.isMatched) return;

    sound.playSound('pop');
    const newCards = memoryCards.map(c => c.cardId === cardId ? { ...c, isFlipped: true } : c);
    setMemoryCards(newCards);

    const newSelected = [...selectedCards, cardId];
    setSelectedCards(newSelected);

    if (newSelected.length === 2) {
      const card1 = memoryCards.find(c => c.cardId === newSelected[0])!;
      const card2 = card;

      if (card1.pairId === card2.pairId) {
        sound.playSound('success');
        onEarnStar();
        setTimeout(() => {
          setMemoryCards(prev => prev.map(c => (c.cardId === card1.cardId || c.cardId === card2.cardId) ? { ...c, isMatched: true } : c));
          setSelectedCards([]);
        }, 500);
      } else {
        sound.playSound('wrong');
        const peekDelay = difficulty === 'hard' ? 650 : 1000;
        setTimeout(() => {
          setMemoryCards(prev => prev.map(c => (c.cardId === card1.cardId || c.cardId === card2.cardId) ? { ...c, isFlipped: false } : c));
          setSelectedCards([]);
        }, peekDelay);
      }
    }
  };

  const difficultyLabels = {
    easy: { ar: 'سَهْل', es: 'Fácil', badge: 'bg-emerald-100 text-emerald-800 border-emerald-300', dot: 'bg-emerald-500', speed: 'وتيرة هادئة · Sin límite' },
    medium: { ar: 'مُتَوَسِّط', es: 'Medio', badge: 'bg-amber-100 text-amber-800 border-amber-300', dot: 'bg-amber-500', speed: 'وتيرة متسارعة (١٠ ث) · Rápido (10s)' },
    hard: { ar: 'صَعْب', es: 'Difícil', badge: 'bg-rose-100 text-rose-800 border-rose-300', dot: 'bg-rose-500', speed: 'وتيرة سريعة (٥ ث) · Desafío (5s)' }
  };

  return (
    <section className="space-y-6">
      
      {/* Section Header & Subtitle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-2 border-b border-amber-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
            <span>القسم السادس</span>
            <span aria-hidden="true">·</span>
            <span>ألعاب وتحديات ذكية</span>
            <span aria-hidden="true">·</span>
            <span>Juegos Educativos</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1 flex items-center gap-2.5">
            <span>مَيْدَانُ الأَلْعَابِ التَّعْلِيمِيَّةِ</span>
            <span className={`text-xs px-2.5 py-1 rounded-full border font-bold ${difficultyLabels[difficulty].badge}`}>
              {difficultyLabels[difficulty].ar} · {difficultyLabels[difficulty].es}
            </span>
          </h2>
        </div>

        {/* Game Switcher Tabs */}
        <div className="flex items-center gap-1.5 p-1 bg-amber-100/70 rounded-2xl shrink-0 overflow-x-auto">
          <button
            onClick={() => {
              setActiveGame('find_letter');
              sound.playSound('click');
            }}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeGame === 'find_letter' ? 'bg-white text-amber-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🎈 {contentMode === 'numbers' ? 'أَيْنَ الرَّقْم؟' : contentMode === 'mixed' ? 'حُرُوف وَأَرْقَام' : 'أَيْنَ الحَرْف؟'}
          </button>
          <button
            onClick={() => {
              setActiveGame('spelling');
              sound.playSound('click');
            }}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeGame === 'spelling' ? 'bg-white text-amber-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🧩 تَرْكِيبُ الكَلِمَة
          </button>
          <button
            onClick={() => {
              setActiveGame('memory');
              sound.playSound('click');
            }}
            className={`px-3.5 py-2 text-xs font-bold rounded-xl transition-all cursor-pointer whitespace-nowrap ${
              activeGame === 'memory' ? 'bg-white text-amber-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            🃏 لُعْبَةُ الذَّاكِرَة
          </button>
        </div>
      </div>

      {/* Interactive Difficulty & Pace Settings Bar */}
      <div className="bg-gradient-to-r from-amber-500/10 via-orange-500/10 to-amber-500/10 rounded-2xl p-3 sm:p-4 border border-amber-300 flex flex-wrap items-center justify-between gap-3 shadow-xs">
        
        {/* Difficulty Selector Buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 text-xs font-black text-amber-900">
            <Sliders className="w-4 h-4 text-amber-600" />
            <span>مُسْتَوَى الصُّعُوبَةِ (Dificultad):</span>
          </div>

          <div className="inline-flex p-1 bg-white rounded-xl shadow-xs border border-amber-200">
            {(['easy', 'medium', 'hard'] as GameDifficulty[]).map((level) => {
              const isSelected = difficulty === level;
              const meta = difficultyLabels[level];
              return (
                <button
                  key={level}
                  onClick={() => {
                    setDifficulty(level);
                    sound.playSound('pop');
                    sound.speakArabic(`المُسْتَوَى ${meta.ar}`);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isSelected
                      ? level === 'easy'
                        ? 'bg-emerald-500 text-white shadow-xs font-black'
                        : level === 'medium'
                        ? 'bg-amber-500 text-white shadow-xs font-black'
                        : 'bg-rose-500 text-white shadow-xs font-black'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${isSelected ? 'bg-white' : meta.dot}`} />
                  <span>{meta.ar}</span>
                  <span className="text-[10px] opacity-80">({meta.es})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Mode (Letters vs Numbers) & Details Trigger */}
        <div className="flex items-center gap-2">
          {activeGame === 'find_letter' && (
            <div className="inline-flex p-1 bg-white rounded-xl shadow-xs border border-amber-200">
              <button
                onClick={() => {
                  setContentMode('letters');
                  sound.playSound('click');
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  contentMode === 'letters' ? 'bg-amber-100 text-amber-900' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="التركيز على الحروف العربية"
              >
                🔤 حُرُوف
              </button>
              <button
                onClick={() => {
                  setContentMode('numbers');
                  sound.playSound('click');
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  contentMode === 'numbers' ? 'bg-amber-100 text-amber-900' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="التركيز على الأرقام (1 إلى 10)"
              >
                🔢 أَرْقَام
              </button>
              <button
                onClick={() => {
                  setContentMode('mixed');
                  sound.playSound('click');
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  contentMode === 'mixed' ? 'bg-amber-100 text-amber-900' : 'text-slate-500 hover:text-slate-800'
                }`}
                title="تحدي الوتيرة السريعة: حروف وأرقام معاً"
              >
                ⚡ مُخْتَلَط
              </button>
            </div>
          )}

          <button
            onClick={() => setIsSettingsOpen(true)}
            className="p-2 rounded-xl bg-white hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
            title="تفاصيل وتيرة اللعب"
          >
            <Settings className="w-4 h-4 text-amber-600" />
            <span className="hidden sm:inline">إِعْدَادَاتُ التَّحَدِّي</span>
          </button>
        </div>

      </div>

      {/* Settings Modal Explaining Levels & Speed */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border-2 border-amber-300 shadow-2xl space-y-6 relative animate-in fade-in zoom-in-95 duration-200">
            
            <button
              onClick={() => setIsSettingsOpen(false)}
              className="absolute top-5 left-5 p-2 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-700 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center text-2xl">
                ⚙️
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">
                  إِعْدَادَاتُ صُعُوبَةِ اللَّعِبِ وَالوَتِيرَةِ
                </h3>
                <p className="text-xs font-bold text-amber-700">
                  Configuración de Dificultad y Ritmo
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {/* Easy Option */}
              <button
                onClick={() => {
                  setDifficulty('easy');
                  sound.playSound('pop');
                  setIsSettingsOpen(false);
                }}
                className={`w-full p-4 rounded-2xl border-2 text-right transition-all cursor-pointer flex items-start gap-3 ${
                  difficulty === 'easy' ? 'border-emerald-500 bg-emerald-50/60 shadow-xs' : 'border-slate-200 hover:border-emerald-300'
                }`}
              >
                <div className="text-2xl mt-0.5">🟢</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-slate-800 text-base">سَهْل · Fácil</span>
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full">تعلم مريح</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    وتيرة هادئة بدون ضغط وقت، 3 بالونات اختيار، كلمات ثلاثية، 6 بطاقات ذاكرة. مثالي للأطفال المبتدئين.
                  </p>
                </div>
              </button>

              {/* Medium Option */}
              <button
                onClick={() => {
                  setDifficulty('medium');
                  sound.playSound('pop');
                  setIsSettingsOpen(false);
                }}
                className={`w-full p-4 rounded-2xl border-2 text-right transition-all cursor-pointer flex items-start gap-3 ${
                  difficulty === 'medium' ? 'border-amber-500 bg-amber-50/60 shadow-xs' : 'border-slate-200 hover:border-amber-300'
                }`}
              >
                <div className="text-2xl mt-0.5">🟡</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-slate-800 text-base">مُتَوَسِّط · Medio</span>
                    <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">وتيرة متسارعة (١٠ ثوانٍ)</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    مؤقت زمني 10 ثوانٍ يزيد من سرعة البديهة، 4 خيارات، كلمات رباعية مع حرف تشتيت إضافي، 8 بطاقات ذاكرة.
                  </p>
                </div>
              </button>

              {/* Hard Option */}
              <button
                onClick={() => {
                  setDifficulty('hard');
                  sound.playSound('pop');
                  setIsSettingsOpen(false);
                }}
                className={`w-full p-4 rounded-2xl border-2 text-right transition-all cursor-pointer flex items-start gap-3 ${
                  difficulty === 'hard' ? 'border-rose-500 bg-rose-50/60 shadow-xs' : 'border-slate-200 hover:border-rose-300'
                }`}
              >
                <div className="text-2xl mt-0.5">🔴</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-black text-slate-800 text-base">صَعْب · Difícil</span>
                    <span className="text-[11px] font-bold text-rose-700 bg-rose-100 px-2 py-0.5 rounded-full">تحدٍّ سريع (٥ ثوانٍ + نجوم مضاعفة)</span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    وتيرة ظهور سريعة جداً (5 ثوانٍ فقط)، 6 بالونات ديناميكية، كلمات خماسية مع حروف تشتيت، 12 بطاقة ذاكرة ونجمتان لكل إجابة!
                  </p>
                </div>
              </button>
            </div>

            <div className="flex justify-end pt-2">
              <button
                onClick={() => setIsSettingsOpen(false)}
                className="px-6 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-black text-sm cursor-pointer shadow-md transition-all"
              >
                حِفْظُ وَبَدْءُ اللَّعِبِ (Guardar y Jugar)
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* GAME 1: FIND THE LETTER / NUMBER */}
      {/* ------------------------------------------------------------------ */}
      {activeGame === 'find_letter' && currentTarget && (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-amber-200 shadow-xs space-y-6 text-center relative overflow-hidden">
          
          {/* Top Info Bar: Target question, Streak, and Fast-Pace Countdown Timer */}
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-3">
              <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-amber-100 text-amber-900 text-lg font-black shadow-xs">
                <Volume2 className="w-5 h-5 text-amber-600 animate-pulse" />
                <span>
                  {currentTarget.type === 'letter'
                    ? `أَيْنَ حَرْفُ: ${currentTarget.nameAr}؟`
                    : `أَيْنَ الرَّقْمُ: ${currentTarget.nameAr}؟`}
                </span>
                <span className="text-xs text-amber-700 font-bold bg-white/70 px-2 py-0.5 rounded-md">
                  {currentTarget.spanishLabel}
                </span>
              </div>

              {streakCount > 1 && (
                <div className="flex items-center gap-1 text-xs font-black text-orange-600 bg-orange-100 px-3 py-1.5 rounded-xl animate-bounce">
                  <Zap className="w-3.5 h-3.5 fill-orange-500" />
                  <span>تَتَابُع: {streakCount} 🔥</span>
                </div>
              )}
            </div>

            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              اسْتَمِعْ جَيِّداً وَاضْغَطْ عَلَى البَالُونِ الصَّحِيحِ قَبْلَ انْتِهَاءِ الوَقْتِ!
            </p>
          </div>

          {/* Active Countdown Pace Timer (Only shown in Medium & Hard mode) */}
          {(difficulty === 'medium' || difficulty === 'hard') && (
            <div className="space-y-1.5 max-w-md mx-auto">
              <div className="flex items-center justify-between text-xs font-bold px-1">
                <div className="flex items-center gap-1 text-slate-600">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>وَتِيرَةُ السُّرْعَةِ (Ritmo):</span>
                </div>
                <div className={`font-black ${timeLeft <= 2 ? 'text-rose-600 animate-ping' : 'text-amber-800'}`}>
                  {timeLeft} ثَوَانٍ ⏱️
                </div>
              </div>

              {/* Animated Progress Bar */}
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
                <div
                  className={`h-full transition-all duration-1000 ease-linear rounded-full ${
                    timeLeft > (timerDuration * 0.5)
                      ? 'bg-emerald-500'
                      : timeLeft > (timerDuration * 0.25)
                      ? 'bg-amber-500'
                      : 'bg-rose-500 animate-pulse'
                  }`}
                  style={{
                    width: `${Math.max(0, Math.min(100, (timeLeft / timerDuration) * 100))}%`
                  }}
                />
              </div>
            </div>
          )}

          {/* Audio Replay Button */}
          <div className="flex justify-center">
            <button
              onClick={() => {
                const text = currentTarget.type === 'letter'
                  ? `أَيْنَ حَرْفُ ${currentTarget.nameAr}؟`
                  : `أَيْنَ الرَّقْمُ ${currentTarget.nameAr}؟`;
                sound.speakArabic(text);
              }}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-amber-600" />
              <span>إِعَادَةُ الصَّوْتِ (Repetir voz)</span>
            </button>
          </div>

          {/* Balloon Choices Grid (3 for Easy, 4 for Medium, 6 for Hard) */}
          <div className={`grid gap-3 sm:gap-4 ${
            difficulty === 'hard'
              ? 'grid-cols-2 sm:grid-cols-3'
              : difficulty === 'medium'
              ? 'grid-cols-2 sm:grid-cols-4'
              : 'grid-cols-3'
          }`}>
            {itemChoices.map((choice) => (
              <button
                key={choice.id}
                onClick={() => handlePickChoice(choice)}
                className={`group p-4 sm:p-6 rounded-3xl bg-gradient-to-b from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 border-2 border-amber-200 hover:border-amber-400 active:scale-95 transition-all duration-200 cursor-pointer shadow-xs hover:shadow-md flex flex-col items-center justify-center min-h-[120px] sm:min-h-[140px] relative overflow-hidden ${
                  difficulty === 'hard' ? 'animate-pulse hover:animate-none' : ''
                }`}
              >
                {/* Balloon string visual */}
                <div className="text-4xl sm:text-5xl font-black text-slate-800 group-hover:scale-115 transition-transform">
                  {choice.display}
                </div>
                <div className="text-xs font-bold text-slate-500 mt-2 flex items-center gap-1">
                  <span>{choice.subText}</span>
                  {choice.type === 'number' && (
                    <span className="text-[10px] text-amber-700">({choice.spanishLabel})</span>
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Feedback Banners */}
          {findFeedback === 'correct' && (
            <div className="p-3 bg-emerald-100 text-emerald-800 rounded-2xl font-black text-sm animate-bounce">
              🎉 رَائِعٌ جِدّاً! لَقَدْ وَجَدْتَ الإِجَابَةَ الصَّحِيحَةَ! {difficulty === 'hard' ? '(+٢ ⭐)' : '(+١ ⭐)'}
            </div>
          )}
          {findFeedback === 'wrong' && (
            <div className="p-3 bg-rose-100 text-rose-800 rounded-2xl font-black text-sm">
              حَاوِلْ مَرَّةً أُخْرَى، انْتَبِهْ لِلصَّوْتِ! 🤔
            </div>
          )}
          {findFeedback === 'timeout' && (
            <div className="p-3 bg-amber-100 text-amber-800 rounded-2xl font-black text-sm animate-shake">
              ⏳ انْتَهَى الوَقْت! انْتَقَلْنَا لِلسُّؤَالِ التَّالِي، كُنْ أَسْرَع! ⚡
            </div>
          )}

        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* GAME 2: WORD SPELLING PUZZLE */}
      {/* ------------------------------------------------------------------ */}
      {activeGame === 'spelling' && (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-amber-200 shadow-xs space-y-7 text-center">
          
          <div className="space-y-2">
            <div className="text-7xl mb-2 animate-pulse">{currentSpelling.emoji}</div>
            <h3 className="text-2xl font-black text-slate-800">
              رَتِّبِ الحُرُوفَ لِتَكْوِينِ الكَلِمَةِ!
            </h3>
            <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-800 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              <span>Español: {currentSpelling.spanish}</span>
              <span aria-hidden="true">·</span>
              <span className={`px-2 py-0.5 rounded-md text-[10px] ${difficultyLabels[difficulty].badge}`}>
                {difficultyLabels[difficulty].ar} ({currentSpelling.clean.length} حُرُوف)
              </span>
            </div>
            <div>
              <button
                onClick={() => sound.speakArabic(currentSpelling.word)}
                className="inline-flex items-center gap-1.5 text-xs text-amber-700 font-bold hover:underline cursor-pointer mt-1"
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>اسْتَمِعْ لِلْكَلِمَةِ ({currentSpelling.word})</span>
              </button>
            </div>
          </div>

          {/* Word Target Slots */}
          <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap">
            {currentSpelling.clean.map((letter, idx) => {
              const isFilled = idx < spelledLetters.length;
              return (
                <div
                  key={idx}
                  className={`w-14 h-14 sm:w-18 sm:h-18 rounded-2xl border-2 flex items-center justify-center text-3xl sm:text-4xl font-black transition-all ${
                    isFilled
                      ? 'bg-amber-500 text-white border-amber-600 shadow-md scale-105'
                      : 'bg-slate-50 border-dashed border-slate-300 text-slate-300'
                  }`}
                >
                  {isFilled ? spelledLetters[idx] : idx + 1}
                </div>
              );
            })}
          </div>

          {/* Available Shuffled Letters to Tap (including distractors in Medium/Hard) */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-slate-500">
              انْقُرْ عَلَى الحُرُوفِ بِالتَّرْتِيبِ
              {difficulty !== 'easy' && <span className="text-amber-700"> (احْذَرْ مِنَ الحُرُوفِ الزَّائِدَةِ!):</span>}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {shuffledTiles.map((tile) => (
                <button
                  key={tile.id}
                  onClick={() => handleTapTile(tile)}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white hover:bg-amber-50 active:scale-95 border-2 border-amber-300 hover:border-amber-500 shadow-xs text-3xl font-black text-slate-800 transition-all cursor-pointer flex items-center justify-center"
                >
                  {tile.char}
                </button>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-3">
            <button
              onClick={() => initSpellingRound(currentWordIdx)}
              className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>إِعَادَةُ المَحَاوَلَةِ (Reintentar)</span>
            </button>
          </div>

        </div>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* GAME 3: MEMORY MATCHING */}
      {/* ------------------------------------------------------------------ */}
      {activeGame === 'memory' && (
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-xs space-y-6 text-center">
          
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-slate-800">
              لُعْبَةُ الذَّاكِرَةِ وَالمُطَابَقَةِ
            </h3>
            <p className="text-xs font-bold text-slate-500">
              طَابِقْ بَيْنَ الحَرْفِ وَالصُّورَةِ المُنَاسِبَةِ!
              <span className="text-amber-700 mr-1 font-black">
                ({memoryCards.length / 2} أَزْوَاج · {difficultyLabels[difficulty].ar})
              </span>
            </p>
          </div>

          <div className={`grid gap-3 ${
            difficulty === 'hard'
              ? 'grid-cols-4 sm:grid-cols-6'
              : difficulty === 'medium'
              ? 'grid-cols-4'
              : 'grid-cols-3'
          }`}>
            {memoryCards.map((card) => {
              const isRevealed = card.isFlipped || card.isMatched;
              return (
                <button
                  key={card.cardId}
                  onClick={() => handleCardClick(card.cardId)}
                  disabled={isRevealed}
                  className={`aspect-square rounded-2xl flex flex-col items-center justify-center p-2 transition-all duration-300 cursor-pointer border-2 ${
                    isRevealed
                      ? card.isMatched
                        ? 'bg-emerald-100 border-emerald-400 text-emerald-800'
                        : 'bg-amber-100 border-amber-400 text-amber-900 shadow-xs'
                      : 'bg-amber-500 hover:bg-amber-600 border-amber-600 text-white shadow-xs'
                  }`}
                >
                  {isRevealed ? (
                    <>
                      <div className="text-3xl sm:text-4xl font-black mb-1">{card.content}</div>
                      <div className="text-[10px] font-bold opacity-80">{card.sub}</div>
                    </>
                  ) : (
                    <HelpCircle className="w-7 h-7 sm:w-8 sm:h-8 text-amber-200" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => {
                sound.playSound('click');
                initMemoryGame();
              }}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>جَوْلَةٌ جَدِيدَةٌ (Nueva partida)</span>
            </button>
          </div>

        </div>
      )}

    </section>
  );
};
