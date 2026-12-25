import React, { useState } from 'react';
import { Volume2, PenTool, Sparkles, X, ChevronRight, ChevronLeft } from 'lucide-react';
import { ARABIC_LETTERS, LetterInfo, HarakahDetail } from '../data/arabicData';
import { sound } from '../utils/audio';

interface AlphabetSectionProps {
  onGoToTracing: (letterChar: string) => void;
  onEarnStar: () => void;
  selectedLetterId?: number;
}

export const AlphabetSection: React.FC<AlphabetSectionProps> = ({
  onGoToTracing,
  onEarnStar,
  selectedLetterId
}) => {
  const [activeLetter, setActiveLetter] = useState<LetterInfo | null>(() => {
    if (selectedLetterId) {
      return ARABIC_LETTERS.find(l => l.id === selectedLetterId) || ARABIC_LETTERS[0];
    }
    return null;
  });

  const [phonicsTab, setPhonicsTab] = useState<'short' | 'long' | 'tanween' | 'forms'>('short');

  const handleLetterClick = (letter: LetterInfo) => {
    setActiveLetter(letter);
    sound.playSound('pop');
    // Pronounce clean letter name without tanween
    sound.speakArabic(`${letter.nameAr}... ${letter.char}`);
  };

  const handlePronounceItem = (charVoice: string, word: string) => {
    sound.playSound('click');
    sound.speakArabic(`${charVoice}... ${word}`);
  };

  const handleNextLetter = () => {
    if (!activeLetter) return;
    const nextIndex = (activeLetter.id % ARABIC_LETTERS.length);
    setActiveLetter(ARABIC_LETTERS[nextIndex]);
    sound.playSound('click');
    sound.speakArabic(ARABIC_LETTERS[nextIndex].nameAr);
  };

  const handlePrevLetter = () => {
    if (!activeLetter) return;
    const prevIndex = (activeLetter.id - 2 + ARABIC_LETTERS.length) % ARABIC_LETTERS.length;
    setActiveLetter(ARABIC_LETTERS[prevIndex]);
    sound.playSound('click');
    sound.speakArabic(ARABIC_LETTERS[prevIndex].nameAr);
  };

  return (
    <section className="space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-amber-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
            <span>القسم الأول</span>
            <span aria-hidden="true">·</span>
            <span>٢٨ حرفاً عربياً</span>
            <span aria-hidden="true">·</span>
            <span>الحركات القصيرة، المدود، والتنوين</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            حُرُوفُ الهِجَاءِ وَالصَّوْتِيَّاتِ
          </h2>
        </div>

        <div className="text-sm text-slate-500 font-medium">
          اضغط على أي حرف لاكتشاف الحركات، المدود الطويلة، التنوين، وأشكال الحرف
        </div>
      </div>

      {/* Grid of 28 Letters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3 sm:gap-4">
        {ARABIC_LETTERS.map((letter) => {
          const isSelected = activeLetter?.id === letter.id;
          return (
            <button
              key={letter.id}
              onClick={() => handleLetterClick(letter)}
              className={`group relative p-4 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 cursor-pointer border ${
                isSelected
                  ? 'bg-amber-500 text-white shadow-md border-amber-600 scale-102 ring-2 ring-amber-300'
                  : 'bg-white hover:bg-amber-50/80 text-slate-800 border-amber-200/80 hover:border-amber-400 shadow-xs hover:shadow-sm'
              }`}
            >
              <div className="absolute top-2 left-2 opacity-60 group-hover:opacity-100 transition-opacity">
                <Volume2 className="w-3.5 h-3.5" />
              </div>

              {/* Character clean display without tanween */}
              <div className="text-4xl sm:text-5xl font-black mb-1 group-hover:scale-110 transition-transform">
                {letter.char}
              </div>

              <div className="text-xs font-bold opacity-80 mb-0.5">
                {letter.nameAr}
              </div>

              {/* Spanish label and example */}
              <div className="text-xs font-medium flex items-center gap-1 opacity-90">
                <span>{letter.emoji}</span>
                <span className="truncate max-w-[70px]">{letter.exampleWord}</span>
              </div>
              <div className="text-[10px] text-amber-700/80 font-bold mt-0.5 truncate max-w-[85px]">
                {letter.exampleTranslation}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Letter Modal / Phonics Studio */}
      {activeLetter && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border-2 border-amber-300 overflow-hidden relative animate-in fade-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-3xl font-black">
                  {activeLetter.char}
                </div>
                <div>
                  <h3 className="text-xl font-black">
                    حَرْفُ {activeLetter.nameAr} ({activeLetter.char})
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-amber-100 font-medium">
                    <span>مِثَال: {activeLetter.exampleWord}</span>
                    <span aria-hidden="true">·</span>
                    <span>Español: {activeLetter.exampleTranslation}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    sound.playSound('star');
                    onEarnStar();
                  }}
                  className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-amber-950 text-xs font-black flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>أَتْقَنْتُهُ! (+١ ⭐)</span>
                </button>

                <button
                  onClick={() => {
                    sound.playSound('click');
                    setActiveLetter(null);
                  }}
                  className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white cursor-pointer transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Pronunciation & Word Hero */}
              <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-4 text-center sm:text-right">
                  <div className="text-6xl sm:text-7xl">
                    {activeLetter.emoji}
                  </div>
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-slate-800">
                      {activeLetter.exampleWord}
                    </div>
                    <div className="text-xs font-bold text-amber-800">
                      Español: {activeLetter.exampleTranslation}
                    </div>
                    <div className="text-xs font-semibold text-slate-500 mt-1">
                      {activeLetter.sentence}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    sound.playSound('click');
                    // Clean pronunciation of word and sentence without excessive tanween
                    sound.speakArabic(`${activeLetter.nameAr}... ${activeLetter.exampleWord}... ${activeLetter.sentence}`);
                  }}
                  className="px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold flex items-center gap-2 shadow-xs cursor-pointer active:scale-95 transition-all whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-5 h-5" />
                  <span>اسْتَمِعْ لِلنُّطْقِ</span>
                </button>
              </div>

              {/* Segmented Phonics Sub-tabs */}
              <div className="flex items-center gap-1.5 p-1 bg-amber-100/70 rounded-2xl overflow-x-auto no-scrollbar">
                {[
                  { key: 'short', label: 'الحَرَكَاتُ القَصِيرَةُ' },
                  { key: 'long', label: 'المُدُودُ (حَرَكَاتٌ طَوِيلَةٌ)' },
                  { key: 'tanween', label: 'التَّنْوِينُ (ـً ـٌ ـٍ)' },
                  { key: 'forms', label: 'أَشْكَالُ الحَرْفِ' }
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => {
                      setPhonicsTab(tab.key as typeof phonicsTab);
                      sound.playSound('click');
                    }}
                    className={`px-3.5 py-2 text-xs font-bold rounded-xl whitespace-nowrap transition-all cursor-pointer ${
                      phonicsTab === tab.key
                        ? 'bg-white text-amber-900 shadow-xs'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* TAB 1: الحركات القصيرة (Short Vowels) */}
              {phonicsTab === 'short' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                    <span>انقر لسماع صوت الحرف مع الحركة والكلمة:</span>
                    <span className="text-amber-700">فتحة · ضمة · كسرة · سكون</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: 'الفَتْحَة (َ)', color: 'bg-rose-50 border-rose-200 text-rose-800', data: activeLetter.shortVowels.fatha },
                      { label: 'الضَّمَّة (ُ)', color: 'bg-blue-50 border-blue-200 text-blue-800', data: activeLetter.shortVowels.damma },
                      { label: 'الكَسْرَة (ِ)', color: 'bg-emerald-50 border-emerald-200 text-emerald-800', data: activeLetter.shortVowels.kasra },
                      { label: 'السُّكُون (ْ)', color: 'bg-purple-50 border-purple-200 text-purple-800', data: activeLetter.shortVowels.sukun }
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handlePronounceItem(item.data.char, item.data.word)}
                        className={`p-3.5 rounded-2xl border text-center transition-all cursor-pointer hover:shadow-sm hover:scale-102 ${item.color}`}
                      >
                        <div className="text-[11px] font-bold opacity-75 mb-1">{item.label}</div>
                        <div className="text-3xl font-black mb-1">{item.data.char}</div>
                        <div className="text-xs font-bold flex items-center justify-center gap-1">
                          <span>{item.data.icon}</span>
                          <span>{item.data.word}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 2: المدود (Long Vowels) */}
              {phonicsTab === 'long' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                    <span>حركات المد الطويلة: الصوت يمتد أكثر مع حروف المد (ا، و، ي):</span>
                    <span className="text-amber-700">مد الألف · مد الواو · مد الياء</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { label: 'مَدٌّ بِالأَلِف (َا)', color: 'bg-amber-50 border-amber-200 text-amber-800', data: activeLetter.longVowels.alif },
                      { label: 'مَدٌّ بِالوَاو (ُو)', color: 'bg-sky-50 border-sky-200 text-sky-800', data: activeLetter.longVowels.waw },
                      { label: 'مَدٌّ بِاليَاءِ (ِي)', color: 'bg-teal-50 border-teal-200 text-teal-800', data: activeLetter.longVowels.yaa }
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => handlePronounceItem(item.data.char, item.data.word)}
                        className={`p-4 rounded-2xl border text-center transition-all cursor-pointer hover:shadow-sm hover:scale-102 ${item.color}`}
                      >
                        <div className="text-xs font-bold opacity-80 mb-1">{item.label}</div>
                        <div className="text-4xl font-black mb-1.5">{item.data.char}</div>
                        <div className="text-sm font-bold flex items-center justify-center gap-1.5">
                          <span>{item.data.icon}</span>
                          <span>{item.data.word}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 3: التنوين (Tanween) */}
              {phonicsTab === 'tanween' && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-500 font-bold">
                    <span>صوت التنوين (نون ساكنة تُنطق ولا تُكتب في آخر الكلمة):</span>
                    <span className="text-amber-700">تنوين فتح · تنوين ضم · تنوين كسر</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { label: 'تَنْوِينُ الفَتْح (ً)', soundName: 'تنوين فتح', color: 'bg-rose-50 border-rose-200 text-rose-800', data: activeLetter.tanween.fath },
                      { label: 'تَنْوِينُ الضَّمّ (ٌ)', soundName: 'تنوين ضم', color: 'bg-blue-50 border-blue-200 text-blue-800', data: activeLetter.tanween.damm },
                      { label: 'تَنْوِينُ الكَسْر (ٍ)', soundName: 'تنوين كسر', color: 'bg-emerald-50 border-emerald-200 text-emerald-800', data: activeLetter.tanween.kasr }
                    ].map((item, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          sound.playSound('click');
                          sound.speakArabic(`${item.soundName}... ${item.data.char}... ${item.data.word}`);
                        }}
                        className={`p-4 rounded-2xl border text-center transition-all cursor-pointer hover:shadow-sm hover:scale-102 ${item.color}`}
                      >
                        <div className="text-xs font-bold opacity-80 mb-1">{item.label}</div>
                        <div className="text-4xl font-black mb-1.5">{item.data.char}</div>
                        <div className="text-sm font-bold flex items-center justify-center gap-1.5">
                          <span>{item.data.icon}</span>
                          <span>{item.data.word}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* TAB 4: أشكال الحرف (Letter Forms) */}
              {phonicsTab === 'forms' && (
                <div className="space-y-3">
                  <div className="text-xs text-slate-500 font-bold">
                    أشكال كتابة الحرف حسب موقعه في الكلمة العربية:
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label: 'أَوَّل الكَلِمَة', form: activeLetter.forms.initial },
                      { label: 'وَسَط الكَلِمَة', form: activeLetter.forms.medial },
                      { label: 'آخِر الكَلِمَة (مُتَّصِل)', form: activeLetter.forms.final },
                      { label: 'مُنْفَصِل', form: activeLetter.forms.isolated }
                    ].map((pos, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-slate-50 border border-slate-200 rounded-2xl text-center"
                      >
                        <div className="text-xs text-slate-500 font-bold mb-1">{pos.label}</div>
                        <div className="text-3xl font-black text-amber-700 py-1">
                          {pos.form}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Modal Footer Controls */}
            <div className="bg-slate-50 border-t border-slate-200 p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevLetter}
                  className="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                  <span>السَّابِق</span>
                </button>
                <button
                  onClick={handleNextLetter}
                  className="px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-bold text-xs flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <span>التَّالِي</span>
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={() => {
                  sound.playSound('pop');
                  onGoToTracing(activeLetter.char);
                  setActiveLetter(null);
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm flex items-center gap-2 shadow-xs cursor-pointer active:scale-95 transition-all"
              >
                <PenTool className="w-4 h-4" />
                <span>اكْتُبْ هَذَا الحَرْفَ عَلَى السَّبُّورَةِ</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
