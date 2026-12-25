import React from 'react';

export interface AvatarOption {
  id: string;
  label: string;
  gender: 'boy' | 'girl' | 'other';
  bgGradient: string;
}

export const BOY_AVATARS: AvatarOption[] = [
  { id: 'boy-1', label: 'ولد 1', gender: 'boy', bgGradient: 'from-emerald-600 to-teal-800' },
  { id: 'boy-2', label: 'ولد 2', gender: 'boy', bgGradient: 'from-amber-500 to-amber-700' },
  { id: 'boy-3', label: 'ولد 3', gender: 'boy', bgGradient: 'from-cyan-600 to-blue-800' },
  { id: 'boy-4', label: 'ولد 4', gender: 'boy', bgGradient: 'from-indigo-600 to-slate-800' },
  { id: 'boy-5', label: 'ولد 5', gender: 'boy', bgGradient: 'from-rose-600 to-red-800' },
  { id: 'boy-other', label: 'صورة أخرى', gender: 'other', bgGradient: 'from-emerald-700 to-emerald-900' },
];

export const GIRL_AVATARS: AvatarOption[] = [
  { id: 'girl-1', label: 'فتاة 1', gender: 'girl', bgGradient: 'from-pink-500 to-rose-700' },
  { id: 'girl-2', label: 'فتاة 2', gender: 'girl', bgGradient: 'from-purple-500 to-indigo-700' },
  { id: 'girl-3', label: 'فتاة 3', gender: 'girl', bgGradient: 'from-amber-400 to-yellow-600' },
  { id: 'girl-4', label: 'فتاة 4', gender: 'girl', bgGradient: 'from-emerald-500 to-teal-700' },
  { id: 'girl-5', label: 'فتاة 5', gender: 'girl', bgGradient: 'from-sky-500 to-cyan-700' },
  { id: 'girl-other', label: 'صورة أخرى', gender: 'other', bgGradient: 'from-rose-700 to-purple-900' },
];

export const ALL_AVATARS = [...BOY_AVATARS, ...GIRL_AVATARS];

export const ChildAvatarSvg: React.FC<{ avatarId: string; className?: string }> = ({
  avatarId,
  className = 'w-12 h-12'
}) => {
  switch (avatarId) {
    case 'boy-1':
      // Boy with white prayer cap (Kufi) and green thobe
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="#E8F5E9" />
          {/* Shoulders & Thobe */}
          <path d="M22 92 C 22 72, 36 68, 50 68 C 64 68, 78 72, 78 92 Z" fill="#1B5E20" />
          <path d="M44 68 L50 78 L56 68 Z" fill="#D4AF37" />
          {/* Neck */}
          <rect x="44" y="58" width="12" height="12" rx="4" fill="#FAD0A6" />
          {/* Face */}
          <ellipse cx="50" cy="46" rx="20" ry="21" fill="#FAD0A6" />
          {/* Cheeks */}
          <circle cx="38" cy="51" r="3" fill="#F8A5A5" opacity="0.6" />
          <circle cx="62" cy="51" r="3" fill="#F8A5A5" opacity="0.6" />
          {/* Eyes */}
          <circle cx="43" cy="45" r="2.5" fill="#2E2315" />
          <circle cx="57" cy="45" r="2.5" fill="#2E2315" />
          <circle cx="44" cy="44" r="0.8" fill="#FFFFFF" />
          <circle cx="58" cy="44" r="0.8" fill="#FFFFFF" />
          {/* Smile */}
          <path d="M44 53 Q 50 58 56 53" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
          {/* White Kufi with gold embroidered trim */}
          <path d="M30 38 C 30 20, 70 20, 70 38 C 70 41, 30 41, 30 38 Z" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
          <path d="M30 38 C 40 36, 60 36, 70 38" stroke="#D4AF37" strokeWidth="2" />
        </svg>
      );

    case 'boy-2':
      // Boy with green prayer cap and gold trim
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="#FEF3C7" />
          {/* Thobe */}
          <path d="M22 92 C 22 72, 36 68, 50 68 C 64 68, 78 72, 78 92 Z" fill="#047857" />
          <path d="M45 68 L50 82 L55 68 Z" fill="#F59E0B" />
          {/* Face */}
          <ellipse cx="50" cy="46" rx="20" ry="21" fill="#F6C89F" />
          <circle cx="38" cy="51" r="3" fill="#F8A5A5" opacity="0.6" />
          <circle cx="62" cy="51" r="3" fill="#F8A5A5" opacity="0.6" />
          <circle cx="43" cy="45" r="2.5" fill="#1C1917" />
          <circle cx="57" cy="45" r="2.5" fill="#1C1917" />
          <circle cx="44" cy="44" r="0.8" fill="#FFF" />
          <circle cx="58" cy="44" r="0.8" fill="#FFF" />
          <path d="M45 53 Q 50 57 55 53" stroke="#881337" strokeWidth="2" strokeLinecap="round" />
          {/* Green Kufi */}
          <path d="M30 38 C 30 20, 70 20, 70 38 C 70 41, 30 41, 30 38 Z" fill="#065F46" />
          <circle cx="50" cy="24" r="3" fill="#F59E0B" />
          <path d="M30 38 L 70 38" stroke="#F59E0B" strokeWidth="2" />
        </svg>
      );

    case 'boy-3':
      // Moroccan style with hooded Djellaba / golden cap
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="#E0F2FE" />
          {/* Moroccan Djellaba */}
          <path d="M20 92 C 20 70, 36 66, 50 66 C 64 66, 80 70, 80 92 Z" fill="#0284C7" />
          {/* Moroccan Sfifa trim */}
          <line x1="50" y1="66" x2="50" y2="92" stroke="#FBBF24" strokeWidth="3" strokeDasharray="2 1" />
          {/* Face */}
          <ellipse cx="50" cy="46" rx="20" ry="21" fill="#E2AC7E" />
          <circle cx="39" cy="51" r="3" fill="#F43F5E" opacity="0.4" />
          <circle cx="61" cy="51" r="3" fill="#F43F5E" opacity="0.4" />
          <circle cx="43" cy="45" r="2.5" fill="#0F172A" />
          <circle cx="57" cy="45" r="2.5" fill="#0F172A" />
          <path d="M45 54 Q 50 58 55 54" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
          {/* Hood / Cap */}
          <path d="M28 38 C 28 18, 72 18, 72 38 C 72 42, 28 42, 28 38 Z" fill="#0369A1" />
          <polygon points="50,14 47,20 53,20" fill="#F59E0B" />
          <path d="M28 38 Q 50 35 72 38" stroke="#FBBF24" strokeWidth="2" />
        </svg>
      );

    case 'boy-4':
      // Boy with dark curly hair and white embroidered prayer hat
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="#F3E8FF" />
          {/* Thobe */}
          <path d="M22 92 C 22 72, 36 68, 50 68 C 64 68, 78 72, 78 92 Z" fill="#4338CA" />
          <path d="M44 68 L50 78 L56 68 Z" fill="#C7D2FE" />
          {/* Face */}
          <ellipse cx="50" cy="46" rx="20" ry="21" fill="#F6C89F" />
          <circle cx="38" cy="51" r="3" fill="#FB7185" opacity="0.5" />
          <circle cx="62" cy="51" r="3" fill="#FB7185" opacity="0.5" />
          <circle cx="43" cy="45" r="2.5" fill="#1E1B4B" />
          <circle cx="57" cy="45" r="2.5" fill="#1E1B4B" />
          <path d="M44 53 Q 50 58 56 53" stroke="#831843" strokeWidth="2" strokeLinecap="round" />
          {/* White embroidered Kufi */}
          <path d="M30 38 C 30 20, 70 20, 70 38 C 70 41, 30 41, 30 38 Z" fill="#F8FAFC" stroke="#CBD5E1" />
          <path d="M32 32 Q 50 28 68 32" stroke="#6366F1" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      );

    case 'boy-5':
      // Moroccan Boy with red Tarboosh / Fez hat
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="#FFF1F2" />
          {/* Moroccan Gandora */}
          <path d="M20 92 C 20 70, 36 66, 50 66 C 64 66, 80 70, 80 92 Z" fill="#047857" />
          <path d="M46 66 L50 84 L54 66 Z" fill="#D97706" />
          {/* Face */}
          <ellipse cx="50" cy="48" rx="20" ry="21" fill="#FAD0A6" />
          <circle cx="38" cy="53" r="3" fill="#F87171" opacity="0.5" />
          <circle cx="62" cy="53" r="3" fill="#F87171" opacity="0.5" />
          <circle cx="43" cy="47" r="2.5" fill="#18181B" />
          <circle cx="57" cy="47" r="2.5" fill="#18181B" />
          <path d="M45 55 Q 50 60 55 55" stroke="#991B1B" strokeWidth="2" strokeLinecap="round" />
          {/* Moroccan Fez / Tarboosh (قبعة الطربوش المغربي الأحمر مع الشرابة السوداء) */}
          <path d="M35 38 L 40 18 L 60 18 L 65 38 Z" fill="#DC2626" />
          <ellipse cx="50" cy="18" rx="10" ry="2" fill="#B91C1C" />
          {/* Black tassel (الشرابة) */}
          <path d="M50 18 Q 66 22 68 34" stroke="#18181B" strokeWidth="2" fill="none" />
          <circle cx="68" cy="35" r="2" fill="#18181B" />
        </svg>
      );

    case 'girl-1':
      // Girl with bright pink hijab and floral ornament
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="#FDF2F8" />
          {/* Hijab wrap over shoulders */}
          <path d="M18 92 C 18 64, 32 60, 50 60 C 68 60, 82 64, 82 92 Z" fill="#EC4899" />
          {/* Hijab surrounding face */}
          <path d="M26 44 C 26 20, 74 20, 74 44 C 74 70, 66 74, 50 74 C 34 74, 26 70, 26 44 Z" fill="#F43F5E" />
          {/* Face opening */}
          <ellipse cx="50" cy="46" rx="16" ry="18" fill="#FAD0A6" />
          {/* Cheeks */}
          <circle cx="39" cy="51" r="3" fill="#FB7185" opacity="0.6" />
          <circle cx="61" cy="51" r="3" fill="#FB7185" opacity="0.6" />
          {/* Eyes with subtle lashes */}
          <circle cx="44" cy="45" r="2.3" fill="#1F2937" />
          <circle cx="56" cy="45" r="2.3" fill="#1F2937" />
          <path d="M41 42 Q 44 41 47 42" stroke="#1F2937" strokeWidth="1.2" />
          <path d="M53 42 Q 56 41 59 42" stroke="#1F2937" strokeWidth="1.2" />
          {/* Sweet smile */}
          <path d="M45 53 Q 50 57 55 53" stroke="#BE185D" strokeWidth="2" strokeLinecap="round" />
          {/* Flower hairpin */}
          <circle cx="35" cy="30" r="3.5" fill="#FDE047" />
          <circle cx="35" cy="30" r="1.5" fill="#EA580C" />
        </svg>
      );

    case 'girl-2':
      // Girl with purple/lilac hijab
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="#F5F3FF" />
          <path d="M18 92 C 18 64, 32 60, 50 60 C 68 60, 82 64, 82 92 Z" fill="#8B5CF6" />
          <path d="M26 44 C 26 20, 74 20, 74 44 C 74 70, 66 74, 50 74 C 34 74, 26 70, 26 44 Z" fill="#7C3AED" />
          <ellipse cx="50" cy="46" rx="16" ry="18" fill="#F6C89F" />
          <circle cx="39" cy="51" r="3" fill="#E879F9" opacity="0.6" />
          <circle cx="61" cy="51" r="3" fill="#E879F9" opacity="0.6" />
          <circle cx="44" cy="45" r="2.3" fill="#1E1B4B" />
          <circle cx="56" cy="45" r="2.3" fill="#1E1B4B" />
          <path d="M45 53 Q 50 57 55 53" stroke="#6D28D9" strokeWidth="2" strokeLinecap="round" />
          {/* Star pin */}
          <polygon points="65,28 66,31 69,31 67,33 68,36 65,34 62,36 63,33 61,31 64,31" fill="#FCD34D" />
        </svg>
      );

    case 'girl-3':
      // Girl with cream / floral white hijab with gold trim
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="#FEFCE8" />
          <path d="M18 92 C 18 64, 32 60, 50 60 C 68 60, 82 64, 82 92 Z" fill="#CA8A04" />
          <path d="M26 44 C 26 20, 74 20, 74 44 C 74 70, 66 74, 50 74 C 34 74, 26 70, 26 44 Z" fill="#FDE047" />
          <ellipse cx="50" cy="46" rx="16" ry="18" fill="#FAD0A6" />
          <circle cx="39" cy="51" r="3" fill="#F87171" opacity="0.5" />
          <circle cx="61" cy="51" r="3" fill="#F87171" opacity="0.5" />
          <circle cx="44" cy="45" r="2.3" fill="#1C1917" />
          <circle cx="56" cy="45" r="2.3" fill="#1C1917" />
          <path d="M45 53 Q 50 57 55 53" stroke="#A16207" strokeWidth="2" strokeLinecap="round" />
          {/* Gold headband on hijab */}
          <path d="M30 32 Q 50 26 70 32" stroke="#B45309" strokeWidth="2.5" />
        </svg>
      );

    case 'girl-4':
      // Girl with emerald green hijab
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="#ECFDF5" />
          <path d="M18 92 C 18 64, 32 60, 50 60 C 68 60, 82 64, 82 92 Z" fill="#065F46" />
          <path d="M26 44 C 26 20, 74 20, 74 44 C 74 70, 66 74, 50 74 C 34 74, 26 70, 26 44 Z" fill="#059669" />
          <ellipse cx="50" cy="46" rx="16" ry="18" fill="#FAD0A6" />
          <circle cx="39" cy="51" r="3" fill="#FB7185" opacity="0.5" />
          <circle cx="61" cy="51" r="3" fill="#FB7185" opacity="0.5" />
          <circle cx="44" cy="45" r="2.3" fill="#064E3B" />
          <circle cx="56" cy="45" r="2.3" fill="#064E3B" />
          <path d="M45 53 Q 50 57 55 53" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
          {/* Gold Crescent brooch */}
          <path d="M36 28 C 36 24, 40 22, 40 22 C 38 24, 38 27, 40 29 C 40 29, 36 28, 36 28 Z" fill="#FBBF24" />
        </svg>
      );

    case 'girl-5':
      // Girl with turquoise / teal hijab
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="#ECFEFF" />
          <path d="M18 92 C 18 64, 32 60, 50 60 C 68 60, 82 64, 82 92 Z" fill="#0F766E" />
          <path d="M26 44 C 26 20, 74 20, 74 44 C 74 70, 66 74, 50 74 C 34 74, 26 70, 26 44 Z" fill="#0D9488" />
          <ellipse cx="50" cy="46" rx="16" ry="18" fill="#F6C89F" />
          <circle cx="39" cy="51" r="3" fill="#F43F5E" opacity="0.4" />
          <circle cx="61" cy="51" r="3" fill="#F43F5E" opacity="0.4" />
          <circle cx="44" cy="45" r="2.3" fill="#134E4A" />
          <circle cx="56" cy="45" r="2.3" fill="#134E4A" />
          <path d="M45 53 Q 50 57 55 53" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" />
          {/* Pearl bead brooch */}
          <circle cx="64" cy="30" r="3" fill="#FFFFFF" stroke="#D1D5DB" />
        </svg>
      );

    default:
      // "صورة أخرى" (Add other / custom avatar circle with plus icon)
      return (
        <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="48" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="2" strokeDasharray="4 3" />
          <circle cx="50" cy="44" r="16" fill="#9CA3AF" />
          <path d="M24 86 C 24 68, 36 64, 50 64 C 64 64, 76 68, 76 86 Z" fill="#9CA3AF" />
          {/* Plus Badge */}
          <circle cx="70" cy="30" r="12" fill="#10B981" />
          <line x1="70" y1="24" x2="70" y2="36" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="64" y1="30" x2="76" y2="30" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};
