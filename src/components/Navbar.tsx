import React from 'react';
import { Volume2, VolumeX, Sparkles, Award, Download } from 'lucide-react';
import { sound } from '../utils/audio';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  starsCount: number;
  onOpenRewards: () => void;
  onOpenInstall: () => void;
  isMuted: boolean;
  setIsMuted: (muted: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  starsCount,
  onOpenRewards,
  onOpenInstall,
  isMuted,
  setIsMuted
}) => {
  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    sound.isMuted = nextMuted;
    if (!nextMuted) {
      sound.playSound('pop');
    } else {
      sound.stopAudio();
    }
  };

  const navLinks = [
    { id: 'alphabet', label: 'الحُرُوفُ', labelEs: 'Letras' },
    { id: 'tracing', label: 'السَّبُّورَةُ', labelEs: 'Pizarra' },
    { id: 'numbers', label: 'الأَرْقَامُ', labelEs: 'Números' },
    { id: 'vocab', label: 'المُفْرَدَاتُ', labelEs: 'Vocabulario' },
    { id: 'quran', label: 'القُرْآنُ', labelEs: 'Corán' },
    { id: 'games', label: 'الأَلْعَابُ', labelEs: 'Juegos' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4 md:gap-8">
        
        {/* Zone 1: Single Brand Wordmark with Spanish subtitle */}
        <button
          onClick={() => {
            setActiveTab('alphabet');
            sound.playSound('pop');
          }}
          className="flex items-center gap-2.5 text-right group cursor-pointer focus-visible:outline-amber-500 rounded-xl"
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-500 flex items-center justify-center text-white font-bold text-2xl shadow-xs group-hover:scale-105 transition-transform shrink-0">
            ض
          </div>
          <div className="flex flex-col">
            <span className="text-xl md:text-2xl font-black text-amber-950 tracking-tight whitespace-nowrap shrink-0">
              بَرَاعِمُ العَرَبِيَّةِ
            </span>
            <span className="text-[11px] font-bold text-amber-700 tracking-wide">
              Aprender Árabe para Niños
            </span>
          </div>
        </button>

        {/* Zone 2: Bilingual Arabic & Spanish Navigation Links */}
        <nav className="hidden lg:flex items-center gap-7 font-bold text-slate-600">
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  sound.playSound('click');
                }}
                className={`py-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex flex-col items-center ${
                  isActive
                    ? 'text-amber-600 border-b-2 border-amber-500 font-extrabold'
                    : 'text-slate-600 hover:text-amber-800'
                }`}
              >
                <span className="text-base leading-tight">{link.label}</span>
                <span className="text-[11px] font-medium opacity-75">{link.labelEs}</span>
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Audio Control & Primary Rewards Action */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <button
            onClick={() => {
              sound.playSound('click');
              onOpenInstall();
            }}
            title="تثبيت التطبيق على جهازك / Instalar App"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-100/80 hover:bg-amber-200 text-amber-900 text-xs font-bold transition-all cursor-pointer border border-amber-300 shadow-2xs"
          >
            <Download className="w-4 h-4 text-amber-700" />
            <span className="hidden sm:inline">تَثْبِيت (Instalar)</span>
          </button>

          <button
            onClick={toggleMute}
            title={isMuted ? 'Activar sonido / تشغيل الصوت' : 'Silenciar / كتم الصوت'}
            className="w-10 h-10 rounded-xl border border-slate-200 bg-slate-50 flex items-center justify-center text-slate-700 hover:bg-amber-100 hover:text-amber-700 transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5 text-emerald-600" />}
          </button>

          <button
            onClick={() => {
              sound.playSound('star');
              onOpenRewards();
            }}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl shadow-xs hover:shadow-md transition-all active:scale-95 cursor-pointer whitespace-nowrap shrink-0 font-bold"
          >
            <Sparkles className="w-4 h-4 text-amber-200 animate-spin" style={{ animationDuration: '4s' }} />
            <span className="tabular-nums font-black text-base">{starsCount}</span>
            <span className="text-xs hidden sm:inline">Estrellas ⭐</span>
            <Award className="w-4 h-4 mr-0.5 text-amber-100" />
          </button>
        </div>

      </div>

      {/* Mobile Horizontal Navigation Scroller with Spanish Labels */}
      <div className="lg:hidden flex items-center gap-2 overflow-x-auto px-4 py-2.5 border-t border-amber-100 bg-amber-50/50 no-scrollbar">
        {navLinks.map((link) => {
          const isActive = activeTab === link.id;
          return (
            <button
              key={link.id}
              onClick={() => {
                setActiveTab(link.id);
                sound.playSound('click');
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all flex flex-col items-center ${
                isActive
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-white text-slate-700 border border-amber-200 hover:bg-amber-100'
              }`}
            >
              <span className="leading-tight">{link.label}</span>
              <span className="text-[10px] opacity-80 font-normal">{link.labelEs}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
