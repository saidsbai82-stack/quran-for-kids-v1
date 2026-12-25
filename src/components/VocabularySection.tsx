import React, { useState } from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import { VOCAB_CATEGORIES, VocabCategory, VocabWord } from '../data/arabicData';
import { sound } from '../utils/audio';

interface VocabularySectionProps {
  onEarnStar: () => void;
}

export const VocabularySection: React.FC<VocabularySectionProps> = ({ onEarnStar }) => {
  const [activeCategory, setActiveCategory] = useState<VocabCategory>(VOCAB_CATEGORIES[0]);
  const [learnedWords, setLearnedWords] = useState<string[]>([]);

  const handleWordClick = (word: VocabWord) => {
    sound.playSound('pop');
    // Clean pronunciation without tanween
    sound.speakArabic(word.arabic);

    if (!learnedWords.includes(word.arabic)) {
      const nextLearned = [...learnedWords, word.arabic];
      setLearnedWords(nextLearned);
      if (nextLearned.length % 4 === 0) {
        sound.playSound('star');
        onEarnStar();
      }
    }
  };

  return (
    <section className="space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-amber-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
            <span>القسم الرابع</span>
            <span aria-hidden="true">·</span>
            <span>المفردات والكلمات المصورة</span>
            <span aria-hidden="true">·</span>
            <span>Vocabulario en Español y Árabe</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            قَامُوسُ الكَلِمَاتِ وَالمُفْرَدَاتِ المُصَوَّرَةِ
          </h2>
        </div>

        <div className="text-xs font-bold text-slate-500">
          تعلّمت <span className="text-amber-700 font-black tabular-nums">{learnedWords.length}</span> كلمة! ⭐
        </div>
      </div>

      {/* Category Tabs (Segmented control buttons with Spanish labels) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {VOCAB_CATEGORIES.map((cat) => {
          const isActive = activeCategory.id === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat);
                sound.playSound('click');
              }}
              className={`px-4 py-2.5 rounded-2xl text-xs font-bold flex items-center gap-2 whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
                isActive
                  ? 'bg-amber-500 text-white border-amber-600 shadow-xs scale-102'
                  : 'bg-white hover:bg-amber-50 text-slate-700 border-amber-200'
              }`}
            >
              <span>{cat.icon}</span>
              <span>{cat.title}</span>
              <span className="text-[10px] opacity-75 font-normal">({cat.titleEs})</span>
            </button>
          );
        })}
      </div>

      {/* Words Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {activeCategory.words.map((word, idx) => {
          const isLearned = learnedWords.includes(word.arabic);
          return (
            <button
              key={idx}
              onClick={() => handleWordClick(word)}
              className="group p-5 bg-white rounded-3xl border border-amber-200/90 hover:border-amber-400 hover:shadow-md transition-all duration-200 flex flex-col items-center justify-between text-center cursor-pointer relative"
            >
              {/* Audio indicator and phonetics */}
              <div className="w-full flex items-center justify-between text-xs text-slate-400">
                <span className="text-[11px] font-mono">{word.phonetic}</span>
                <Volume2 className="w-3.5 h-3.5 group-hover:text-amber-600 transition-colors" />
              </div>

              {/* Big Emoji Illustration */}
              <div className="text-6xl my-3 group-hover:scale-115 transition-transform">
                {word.emoji}
              </div>

              {/* Arabic word clean without tanween & Spanish translation */}
              <div className="w-full space-y-0.5">
                <div className="text-xl sm:text-2xl font-black text-slate-800 group-hover:text-amber-800 transition-colors">
                  {word.arabic}
                </div>
                <div className="text-xs font-bold text-amber-700">
                  {word.spanish}
                </div>
              </div>

              {/* Learned checkmark */}
              {isLearned && (
                <div className="absolute top-3 left-3 text-amber-500">
                  <Sparkles className="w-3.5 h-3.5" />
                </div>
              )}
            </button>
          );
        })}
      </div>

    </section>
  );
};
