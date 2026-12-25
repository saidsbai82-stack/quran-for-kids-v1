import React, { useState } from 'react';
import { Volume2, Sparkles, CheckCircle, RefreshCw, Plus, Minus } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ARABIC_NUMBERS, NumberInfo } from '../data/arabicData';
import { sound } from '../utils/audio';

interface NumbersSectionProps {
  onEarnStar: () => void;
}

export const NumbersSection: React.FC<NumbersSectionProps> = ({ onEarnStar }) => {
  const [activeNumber, setActiveNumber] = useState<NumberInfo>(ARABIC_NUMBERS[0]);
  const [mode, setMode] = useState<'numbers' | 'math'>('numbers');
  const [countedItems, setCountedItems] = useState<number[]>([]);

  // Math game state using Spanish numerals
  const [mathProblem, setMathProblem] = useState<{
    num1: number;
    num2: number;
    op: '+' | '-';
    result: number;
    options: number[];
  }>(() => generateMathProblem());

  const [mathFeedback, setMathFeedback] = useState<'correct' | 'wrong' | null>(null);

  function generateMathProblem(): {
    num1: number;
    num2: number;
    op: '+' | '-';
    result: number;
    options: number[];
  } {
    const isPlus = Math.random() > 0.4;
    const op: '+' | '-' = isPlus ? '+' : '-';
    let n1 = Math.floor(Math.random() * 5) + 1; // 1..5
    let n2 = Math.floor(Math.random() * 5) + 1; // 1..5
    let res = n1 + n2;

    if (!isPlus) {
      if (n1 < n2) {
        const tmp = n1;
        n1 = n2;
        n2 = tmp;
      }
      res = n1 - n2;
    }

    const wrong1 = res + 1;
    const wrong2 = Math.max(0, res - 1);
    const wrong3 = res + 2;
    const opts = Array.from(new Set([res, wrong1, wrong2, wrong3])).slice(0, 3).sort(() => Math.random() - 0.5);

    return {
      num1: n1,
      num2: n2,
      op,
      result: res,
      options: opts
    };
  }

  const handleSelectNumber = (num: NumberInfo) => {
    setActiveNumber(num);
    setCountedItems([]);
    sound.playSound('pop');
    // Speak only the number itself (e.g. أربعة، خمسة...)
    sound.speakArabic(num.cleanName);
  };

  const handleCountItem = (index: number) => {
    if (countedItems.includes(index)) return;
    const nextCount = [...countedItems, index];
    setCountedItems(nextCount);
    sound.playSound('pop');
    
    // Pronounce ordinal cleanly
    const countNum = nextCount.length;
    const arabicName = ARABIC_NUMBERS.find(n => n.value === countNum)?.cleanName || `${countNum}`;
    sound.speakArabic(arabicName);

    if (countNum === activeNumber.value) {
      setTimeout(() => {
        sound.playSound('fanfare');
        sound.praiseChild();
        confetti({ particleCount: 50, spread: 50, origin: { y: 0.6 } });
        onEarnStar();
      }, 400);
    }
  };

  const handleMathAnswer = (choice: number) => {
    if (choice === mathProblem.result) {
      setMathFeedback('correct');
      sound.playSound('success');
      sound.praiseChild();
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      onEarnStar();
      setTimeout(() => {
        setMathProblem(generateMathProblem());
        setMathFeedback(null);
      }, 1500);
    } else {
      setMathFeedback('wrong');
      sound.playSound('wrong');
      setTimeout(() => setMathFeedback(null), 1000);
    }
  };

  return (
    <section className="space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-amber-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
            <span>القسم الثالث</span>
            <span aria-hidden="true">·</span>
            <span>الأرقام 1 إلى 20</span>
            <span aria-hidden="true">·</span>
            <span>Español: Números y Matemáticas</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            عَالَمُ الأَرْقَامِ وَالحِسَابِ
          </h2>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex items-center gap-1 p-1 bg-amber-100/70 rounded-xl">
          <button
            onClick={() => {
              setMode('numbers');
              sound.playSound('click');
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'numbers' ? 'bg-white text-amber-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            تَعَلُّمُ الأَرْقَامِ (Números)
          </button>
          <button
            onClick={() => {
              setMode('math');
              sound.playSound('click');
            }}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
              mode === 'math' ? 'bg-white text-amber-900 shadow-xs' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            العَمَلِيَّاتُ الحِسَابِيَّةُ ➕
          </button>
        </div>
      </div>

      {mode === 'numbers' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Numbers Grid in Spanish numerals format 1, 2, 3... (5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="text-xs font-bold text-slate-500">اخْتَرِ الرَّقْمَ (Elige un número):</div>
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
              {ARABIC_NUMBERS.map((num) => {
                const isSelected = activeNumber.value === num.value;
                return (
                  <button
                    key={num.value}
                    onClick={() => handleSelectNumber(num)}
                    className={`p-3 rounded-2xl flex flex-col items-center justify-center transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-amber-500 text-white shadow-md border-amber-600 scale-105'
                        : 'bg-white hover:bg-amber-50 text-slate-800 border-amber-200'
                    }`}
                  >
                    {/* Primary Spanish numeral format */}
                    <div className="text-3xl font-black font-fredoka">{num.spanishDigit}</div>
                    <div className="text-[11px] font-bold opacity-80 mt-0.5">{num.cleanName}</div>
                    <div className="text-[10px] text-amber-700/80 font-semibold">{num.spanishName}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Counting Stage (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-xs space-y-6">
            
            {/* Top Display */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-5 rounded-2xl bg-amber-50/80 border border-amber-200">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 text-white flex items-center justify-center text-5xl font-black shadow-md font-fredoka">
                  {activeNumber.spanishDigit}
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-800">
                    {activeNumber.cleanName}
                  </div>
                  <div className="text-xs font-bold text-amber-800 mt-0.5">
                    Español: {activeNumber.spanishName} ({activeNumber.spanishDigit})
                  </div>
                  <div className="text-xs font-semibold text-slate-500 mt-0.5">
                    العنصر: {activeNumber.itemName} ({activeNumber.emoji})
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  sound.playSound('click');
                  sound.speakArabic(activeNumber.cleanName);
                }}
                className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4" />
                <span>نُطْقُ الرَّقْمِ</span>
              </button>
            </div>

            {/* Tap to Count Interactive Area */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm font-black text-slate-800">
                  المَسِ الأَشْيَاءَ لِتَعُدَّهَا مَعَنَا ({countedItems.length} de {activeNumber.value})
                </div>
                {countedItems.length > 0 && (
                  <button
                    onClick={() => {
                      sound.playSound('pop');
                      setCountedItems([]);
                    }}
                    className="text-xs text-amber-700 hover:text-amber-900 font-bold underline cursor-pointer"
                  >
                    إِعَادَةُ العَدِّ (Reiniciar)
                  </button>
                )}
              </div>

              {/* Grid of items to tap */}
              <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 min-h-[180px]">
                {Array.from({ length: activeNumber.value }).map((_, idx) => {
                  const isCounted = countedItems.includes(idx);
                  return (
                    <button
                      key={idx}
                      onClick={() => handleCountItem(idx)}
                      className={`relative aspect-square rounded-2xl flex flex-col items-center justify-center text-4xl sm:text-5xl transition-all cursor-pointer ${
                        isCounted
                          ? 'bg-amber-200 border-2 border-amber-500 scale-95 shadow-inner'
                          : 'bg-white border-2 border-dashed border-slate-300 hover:border-amber-400 hover:scale-105 shadow-xs'
                      }`}
                    >
                      <span>{activeNumber.emoji}</span>
                      {isCounted && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-amber-600 text-white text-xs font-black flex items-center justify-center shadow-xs font-fredoka">
                          {countedItems.indexOf(idx) + 1}
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Completion notice */}
              {countedItems.length === activeNumber.value && (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-center text-emerald-800 font-black text-sm flex items-center justify-center gap-2">
                  <CheckCircle className="w-5 h-5 text-emerald-600" />
                  <span>¡Excelente! عَمَلٌ مُمْتَازٌ! لَقَدْ عَدَدْتَ كُلَّ الأَشْيَاءِ بِنَجَاحٍ! ⭐</span>
                </div>
              )}
            </div>

          </div>

        </div>
      ) : (
        /* Math Practice Mode in Spanish digits format */
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-amber-200 shadow-xs space-y-8">
          
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-black text-slate-800">
              تَحَدِّي الحِسَابِ (Desafío de Matemáticas)
            </h3>
            <p className="text-sm text-slate-500 font-medium">
              احْسُبِ العَمَلِيَّةَ ثُمَّ اخْتَرِ الإِجَابَةَ الصَّحِيحَةَ
            </p>
          </div>

          {/* Math Problem Equation Card with Spanish digits */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100/60 border-2 border-amber-300 flex items-center justify-center gap-4 sm:gap-6 text-4xl sm:text-6xl font-black text-slate-800 font-fredoka">
            <div className="p-4 rounded-2xl bg-white shadow-xs border border-amber-200 min-w-[70px] text-center">
              {mathProblem.num1}
            </div>

            <div className="text-amber-600">
              {mathProblem.op === '+' ? <Plus className="w-10 h-10" /> : <Minus className="w-10 h-10" />}
            </div>

            <div className="p-4 rounded-2xl bg-white shadow-xs border border-amber-200 min-w-[70px] text-center">
              {mathProblem.num2}
            </div>

            <div className="text-slate-400">=</div>

            <div className="p-4 rounded-2xl bg-amber-500 text-white shadow-md border border-amber-600 min-w-[70px] text-center">
              ?
            </div>
          </div>

          {/* Visual representations (apples) */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-1 text-2xl">
              {Array.from({ length: mathProblem.num1 }).map((_, i) => (
                <span key={i}>🍎</span>
              ))}
            </div>

            <span className="text-slate-400 font-bold">{mathProblem.op}</span>

            <div className="flex items-center gap-1 text-2xl">
              {Array.from({ length: mathProblem.num2 }).map((_, i) => (
                <span key={i}>🍏</span>
              ))}
            </div>
          </div>

          {/* Multiple choice answer options with Spanish digits */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-center text-slate-500">اخْتَرِ الإِجَابَةَ الصَّحِيحَةَ (Elige el resultado):</div>
            <div className="grid grid-cols-3 gap-3">
              {mathProblem.options.map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleMathAnswer(opt)}
                  className="p-5 rounded-2xl bg-white hover:bg-amber-50 active:scale-95 border-2 border-amber-200 hover:border-amber-500 shadow-xs text-4xl sm:text-5xl font-black text-slate-800 transition-all cursor-pointer flex flex-col items-center justify-center font-fredoka"
                >
                  <span>{opt}</span>
                  <span className="text-xs font-bold text-amber-700 mt-1 font-sans">
                    {ARABIC_NUMBERS.find(n => n.value === opt)?.cleanName || `${opt}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Feedback message */}
          {mathFeedback === 'correct' && (
            <div className="p-3 bg-emerald-100 text-emerald-800 rounded-xl text-center font-black text-sm animate-bounce">
              🎉 ¡Muy bien! أَحْسَنْتَ يَا عَبْقَرِيّ! (+١ ⭐)
            </div>
          )}
          {mathFeedback === 'wrong' && (
            <div className="p-3 bg-rose-100 text-rose-800 rounded-xl text-center font-black text-sm">
              ¡Inténtalo de nuevo! حَاوِلْ مَرَّةً أُخْرَى! 💪
            </div>
          )}

          <div className="flex justify-center">
            <button
              onClick={() => {
                sound.playSound('click');
                setMathProblem(generateMathProblem());
              }}
              className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>مَسْأَلَةٌ أُخْرَى (Otra operación)</span>
            </button>
          </div>

        </div>
      )}

    </section>
  );
};
