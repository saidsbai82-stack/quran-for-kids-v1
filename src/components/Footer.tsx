import React from 'react';
import { Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';

interface FooterProps {
  onSelectTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectTab }) => {
  const footerLinks = [
    { id: 'alphabet', label: 'حُرُوفُ الهِجَاءِ', labelEs: 'Letras' },
    { id: 'tracing', label: 'سَبُّورَةُ الخَطِّ', labelEs: 'Pizarra' },
    { id: 'numbers', label: 'الأَرْقَامُ وَالحِسَابُ', labelEs: 'Números' },
    { id: 'vocab', label: 'المُفْرَدَاتُ المُصَوَّرَةُ', labelEs: 'Vocabulario' },
    { id: 'quran', label: 'قِصَارُ السُّوَرِ', labelEs: 'Corán' },
    { id: 'games', label: 'الأَلْعَابُ التَّعْلِيمِيَّةُ', labelEs: 'Juegos' }
  ];

  return (
    <footer className="mt-16 border-t border-amber-200/80 bg-white/70 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-right">
          
          <div className="space-y-1.5">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <div className="w-7 h-7 rounded-lg bg-amber-500 text-white font-black text-sm flex items-center justify-center">
                ض
              </div>
              <span className="text-lg font-black text-amber-950">بَرَاعِمُ العَرَبِيَّةِ</span>
            </div>
            <p className="text-xs text-slate-500 max-w-md">
              بِيئَةٌ تَعْلِيمِيَّةٌ تَفَاعُلِيَّةٌ لِتَعْلِيمِ لُغَةِ الضَّادِ لِلأَطْفَالِ بِأَسَالِيبَ بَصَرِيَّةٍ وَصَوْتِيَّةٍ شَيِّقَةٍ.
            </p>
            <div className="text-[11px] font-semibold text-amber-800">
              Aplicación educativa interactiva para aprender la lengua árabe (español - árabe).
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-bold text-slate-600">
            {footerLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  sound.playSound('click');
                  onSelectTab(link.id);
                }}
                className="hover:text-amber-800 transition-colors cursor-pointer flex items-center gap-1"
              >
                <span>{link.label}</span>
                <span className="text-[10px] text-slate-400 font-normal">({link.labelEs})</span>
              </button>
            ))}
          </div>

        </div>

        <div className="pt-6 border-t border-amber-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            © {new Date().getFullYear()} بَرَاعِمُ العَرَبِيَّةِ — Diseñado con cariño para el aprendizaje de los niños.
          </div>

          <div className="flex items-center gap-1.5 text-amber-700 font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Aprender Árabe jugando · لُغَتِي العَرَبِيَّةُ هُوِيَّتِي</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
