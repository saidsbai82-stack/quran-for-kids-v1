import React, { useRef, useState, useEffect } from 'react';
import { RotateCcw, Download, CheckCircle2, Volume2, Sparkles, Eraser, Palette } from 'lucide-react';
import confetti from 'canvas-confetti';
import { ARABIC_LETTERS, ARABIC_NUMBERS } from '../data/arabicData';
import { sound } from '../utils/audio';

interface TracingBoardProps {
  initialLetter?: string;
  onEarnStar: () => void;
}

export const TracingBoard: React.FC<TracingBoardProps> = ({
  initialLetter = 'أ',
  onEarnStar
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedChar, setSelectedChar] = useState<string>(initialLetter);
  const [selectedColor, setSelectedColor] = useState<string>('#facc15'); // Bright chalkboard yellow
  const [brushSize, setBrushSize] = useState<number>(14);
  const [isEraser, setIsEraser] = useState<boolean>(false);
  const [isDrawing, setIsDrawing] = useState<boolean>(false);
  const [hasDrawn, setHasDrawn] = useState<boolean>(false);

  const chalkColors = [
    { label: 'أصفر', value: '#facc15' },
    { label: 'أبيض', value: '#ffffff' },
    { label: 'أزرق سماوي', value: '#38bdf8' },
    { label: 'وردي', value: '#f472b6' },
    { label: 'أخضر ليموني', value: '#a3e635' },
    { label: 'برتقالي', value: '#fb923c' }
  ];

  // Draw the dotted background guide for the character
  const drawGuide = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Blackboard texture background
    ctx.fillStyle = '#0f172a'; // Deep slate blackboard
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle guide lines (ruled notebook / chalkboard lines)
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.5;
    ctx.setLineDash([8, 8]);

    const midY = canvas.height / 2;
    // Top line
    ctx.beginPath();
    ctx.moveTo(30, midY - 90);
    ctx.lineTo(canvas.width - 30, midY - 90);
    ctx.stroke();

    // Baseline
    ctx.beginPath();
    ctx.moveTo(30, midY + 70);
    ctx.lineTo(canvas.width - 30, midY + 70);
    ctx.stroke();

    // Reset dash for dotted letter
    ctx.setLineDash([6, 8]);
    ctx.font = 'bold 180px Tajawal, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Dotted stroke outline
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
    ctx.lineWidth = 4;
    ctx.strokeText(selectedChar, canvas.width / 2, midY - 10);

    // Very soft ghost fill
    ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
    ctx.fillText(selectedChar, canvas.width / 2, midY - 10);

    ctx.setLineDash([]); // Reset dash for freehand drawing
  };

  useEffect(() => {
    drawGuide();
    setHasDrawn(false);
  }, [selectedChar]);

  // Coordinate normalizer for mouse and touch
  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    let clientX = 0;
    let clientY = 0;

    if ('touches' in e) {
      if (e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
      }
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    setHasDrawn(true);
    sound.playSound('chalk');

    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = isEraser ? 32 : brushSize;
    ctx.strokeStyle = isEraser ? '#0f172a' : selectedColor;
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const handleClear = () => {
    sound.playSound('pop');
    drawGuide();
    setHasDrawn(false);
  };

  const handleFinish = () => {
    sound.playSound('fanfare');
    sound.praiseChild();
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });
    onEarnStar();
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    sound.playSound('pop');
    const link = document.createElement('a');
    link.download = `لوحة_الحرف_${selectedChar}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const [tracingType, setTracingType] = useState<'letters' | 'numbers'>('letters');

  const handlePronounce = () => {
    const letterObj = ARABIC_LETTERS.find(l => l.char === selectedChar);
    sound.playSound('click');
    if (letterObj) {
      sound.speakArabic(`${letterObj.nameAr}... ${letterObj.char}`);
    } else {
      const numObj = ARABIC_NUMBERS.find(n => n.spanishDigit === selectedChar);
      if (numObj) {
        sound.speakArabic(`${numObj.cleanName}... ${numObj.value}`);
      } else {
        sound.speakArabic(selectedChar);
      }
    }
  };

  return (
    <section className="space-y-6">
      
      {/* Header with clear unboxed metadata */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-amber-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold text-amber-700">
            <span>القسم الثاني</span>
            <span aria-hidden="true">·</span>
            <span>تتبع الحروف والأرقام</span>
            <span aria-hidden="true">·</span>
            <span>Pizarra Mágica</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
            سَبُّورَةُ الخَطِّ وَالتَّتَبُّعِ
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {/* Toggle between Letters and Numbers */}
          <div className="flex items-center gap-1 p-1 bg-amber-100/70 rounded-xl">
            <button
              onClick={() => {
                setTracingType('letters');
                setSelectedChar('أ');
                sound.playSound('click');
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                tracingType === 'letters' ? 'bg-white text-amber-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              الحُرُوف (Letras)
            </button>
            <button
              onClick={() => {
                setTracingType('numbers');
                setSelectedChar('1');
                sound.playSound('click');
              }}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer ${
                tracingType === 'numbers' ? 'bg-white text-amber-900 shadow-xs' : 'text-slate-600'
              }`}
            >
              الأَرْقَام (Números 1-10)
            </button>
          </div>

          <button
            onClick={handlePronounce}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs font-bold transition-colors cursor-pointer"
          >
            <Volume2 className="w-4 h-4 text-amber-700" />
            <span>نُطْقُ الحَرْفِ</span>
          </button>
        </div>
      </div>

      {/* Horizontal Quick Picker */}
      <div className="p-3 bg-white rounded-2xl border border-amber-200 shadow-xs">
        <div className="text-xs font-bold text-slate-500 mb-2">
          {tracingType === 'letters' ? 'اخْتَرِ الحَرْفَ لِتَتَبُّعِهِ:' : 'اخْتَرِ الرَّقْمَ لِتَتَبُّعِهِ (Elige un número):'}
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {tracingType === 'letters'
            ? ARABIC_LETTERS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => {
                    sound.playSound('click');
                    setSelectedChar(l.char);
                  }}
                  className={`w-11 h-11 rounded-xl text-xl font-black shrink-0 transition-all cursor-pointer ${
                    selectedChar === l.char
                      ? 'bg-amber-500 text-white shadow-xs scale-105'
                      : 'bg-amber-50 text-slate-700 hover:bg-amber-100'
                  }`}
                >
                  {l.char}
                </button>
              ))
            : ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map((num) => (
                <button
                  key={num}
                  onClick={() => {
                    sound.playSound('click');
                    setSelectedChar(num);
                  }}
                  className={`w-11 h-11 rounded-xl text-xl font-black font-fredoka shrink-0 transition-all cursor-pointer ${
                    selectedChar === num
                      ? 'bg-amber-500 text-white shadow-xs scale-105'
                      : 'bg-amber-50 text-slate-700 hover:bg-amber-100'
                  }`}
                >
                  {num}
                </button>
              ))}
        </div>
      </div>

      {/* Main Blackboard Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Canvas Zone (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col items-center">
          
          {/* Wood Frame Blackboard container */}
          <div className="w-full relative p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-amber-800 via-amber-900 to-amber-950 shadow-xl border-4 border-amber-700">
            
            {/* Top Bar on chalkboard */}
            <div className="flex items-center justify-between pb-3 text-amber-200 text-xs font-bold px-2">
              <span className="flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5 text-amber-400" />
                سَبُّورَةُ حَرْفِ ({selectedChar})
              </span>
              <span>تَتَبَّعِ الخُطُوطَ المُنَقَّطَةَ بِلَوْنِكَ المُفَضَّلِ</span>
            </div>

            {/* Blackboard Canvas */}
            <canvas
              ref={canvasRef}
              width={700}
              height={450}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              className="w-full h-auto aspect-[14/9] rounded-2xl cursor-crosshair touch-none shadow-inner bg-slate-900 border border-slate-700"
            />

            {/* Canvas Action Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 px-1">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleClear}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>مَسْحُ اللَّوْحِ</span>
                </button>

                <button
                  onClick={handleDownload}
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer border border-slate-700"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>حِفْظُ الرَّسْمِ</span>
                </button>
              </div>

              <button
                onClick={handleFinish}
                disabled={!hasDrawn}
                className={`px-5 py-2.5 rounded-xl text-xs font-black flex items-center gap-2 transition-all cursor-pointer shadow-md ${
                  hasDrawn
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white animate-bounce'
                    : 'bg-slate-700 text-slate-400 cursor-not-allowed opacity-60'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>أَحْسَنْتَ! تَحَقَّقْ (+١ ⭐)</span>
              </button>
            </div>

          </div>

        </div>

        {/* Tools & Palette Deck (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          
          {/* Chalk Color Palette */}
          <div className="p-5 rounded-2xl bg-white border border-amber-200 shadow-xs space-y-3">
            <h3 className="text-sm font-black text-slate-800">
              أَلْوَانُ الطَّبَاشِيرِ المُمَيَّزَةِ
            </h3>

            <div className="grid grid-cols-3 gap-2.5">
              {chalkColors.map((color) => {
                const isSelected = !isEraser && selectedColor === color.value;
                return (
                  <button
                    key={color.value}
                    onClick={() => {
                      sound.playSound('click');
                      setSelectedColor(color.value);
                      setIsEraser(false);
                    }}
                    className={`p-2.5 rounded-xl flex flex-col items-center gap-1.5 border transition-all cursor-pointer ${
                      isSelected
                        ? 'border-amber-500 ring-2 ring-amber-300 bg-amber-50 font-bold'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div
                      className="w-7 h-7 rounded-full shadow-xs border border-black/10"
                      style={{ backgroundColor: color.value }}
                    />
                    <span className="text-[11px] text-slate-600">{color.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Eraser Toggle */}
            <button
              onClick={() => {
                sound.playSound('click');
                setIsEraser(!isEraser);
              }}
              className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 border transition-all cursor-pointer ${
                isEraser
                  ? 'bg-rose-50 border-rose-300 text-rose-700 ring-2 ring-rose-200'
                  : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Eraser className="w-4 h-4" />
              <span>{isEraser ? 'المِمْحَاةُ مُفَعَّلَة' : 'اسْتِخْدَامُ المِمْحَاةِ'}</span>
            </button>
          </div>

          {/* Stroke Width / Chalk thickness */}
          <div className="p-5 rounded-2xl bg-white border border-amber-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-slate-800">حَجْمُ الطَّبَاشِيرِ</span>
              <span className="text-xs font-bold text-amber-700 tabular-nums">{brushSize}px</span>
            </div>

            <div className="flex items-center gap-2">
              {[8, 14, 22].map((size) => (
                <button
                  key={size}
                  onClick={() => {
                    sound.playSound('click');
                    setBrushSize(size);
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                    brushSize === size
                      ? 'bg-amber-500 text-white border-amber-600 shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {size === 8 ? 'نَحِيف' : size === 14 ? 'مُتَوَسِّط' : 'عَرِيض'}
                </button>
              ))}
            </div>
          </div>

          {/* Educational encouragement card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-amber-900 text-xs font-medium space-y-2">
            <div className="flex items-center gap-1.5 font-black text-amber-800 text-sm">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>نَصِيحَةُ الخَطَّاطِ الصَّغِيرِ:</span>
            </div>
            <p className="leading-relaxed">
              ابْدَأْ دَائِماً بِكِتَابَةِ الحَرْفِ مِنْ أَعْلَى إِلَى أَسْفَل، وَمِنَ اليَمِينِ إِلَى اليَسَار، مَعَ وَضْعِ النِّقَاطِ فِي مَكَانِهَا الصَّحِيحِ!
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};
