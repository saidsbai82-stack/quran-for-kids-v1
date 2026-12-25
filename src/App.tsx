import React, { useState, useEffect, useCallback } from 'react';
import { Sparkles, Volume2, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Hizb60Grid } from './components/Hizb60Grid';
import { SurahReaderModal } from './components/SurahReaderModal';
import { ReviewModal } from './components/ReviewModal';
import { ChildRegisterScreen, ChildProfile } from './components/ChildRegisterScreen';
import { AppInfoModal } from './components/AppInfoModal';
import { FULL_WARSH_HIZB_60, WarshSurah, ReciterType, RiwayahType } from './data/quranWarshHizb60';
import { getHizbEntry } from './data/quranCatalog';
import { isValidReciter, isValidRiwayah } from './data/recitersAndRiwayat';
import { fetchHizbSections, fetchSectionsByKeys } from './utils/quranApi';
import { sound, PraisePhrase, getPraiseText } from './utils/audio';
import { AppLanguage, getTranslation } from './utils/i18n';
import { SettingsModal } from './components/SettingsModal';
import {
  QuranSettings,
  loadQuranSettings,
  saveQuranSettings,
  DEFAULT_QURAN_SETTINGS
} from './types/settings';

// Storage key generator for per-user memorization (legacy Hizb 60 numbers)
const getChildStorageKey = (name?: string | null) => {
  const normalized = name ? name.trim().toLowerCase() : 'default';
  return `quran_memorized_surahs_${encodeURIComponent(normalized)}`;
};

// Storage key generator for all 60 Ahzab section keys (e.g. "60:87", "1:2")
const getChildSectionsStorageKey = (name?: string | null) => {
  const normalized = name ? name.trim().toLowerCase() : 'default';
  return `quran_memorized_sections_${encodeURIComponent(normalized)}`;
};

// Retrieve previously registered profiles list
const getSavedProfiles = (): ChildProfile[] => {
  try {
    const list = localStorage.getItem('quran_all_child_profiles');
    return list ? JSON.parse(list) : [];
  } catch {
    return [];
  }
};

export const MAX_PROFILES = 50;

// Add or update profile in saved profiles list (up to 50 learners)
const saveProfileToList = (newProfile: ChildProfile) => {
  try {
    const existing = getSavedProfiles();
    const filtered = existing.filter(
      p => p.name.trim().toLowerCase() !== newProfile.name.trim().toLowerCase()
    );
    const updated = [newProfile, ...filtered].slice(0, MAX_PROFILES);
    localStorage.setItem('quran_all_child_profiles', JSON.stringify(updated));
  } catch {
    try {
      const existing = getSavedProfiles();
      const filtered = existing.filter(
        p => p.name.trim().toLowerCase() !== newProfile.name.trim().toLowerCase()
      );
      const compactProfile = { ...newProfile, customPhotoUrl: undefined };
      const updated = [compactProfile, ...filtered].slice(0, MAX_PROFILES);
      localStorage.setItem('quran_all_child_profiles', JSON.stringify(updated));
    } catch {
      // ignore
    }
  }
};

// Delete profile from saved list and wipe its memorization records
const removeProfileFromList = (nameToDelete: string) => {
  try {
    const existing = getSavedProfiles();
    const updated = existing.filter(
      p => p.name.trim().toLowerCase() !== nameToDelete.trim().toLowerCase()
    );
    localStorage.setItem('quran_all_child_profiles', JSON.stringify(updated));
    localStorage.removeItem(getChildStorageKey(nameToDelete));
    localStorage.removeItem(getChildSectionsStorageKey(nameToDelete));
    return updated;
  } catch {
    return [];
  }
};

// Load memorized sectionKeys for a child (migrating/merging legacy Hizb 60 surah numbers seamlessly)
const loadMemorizedSectionsForChild = (name?: string | null): string[] => {
  if (!name || !name.trim()) return [];
  const merged = new Set<string>();
  try {
    const secRaw = localStorage.getItem(getChildSectionsStorageKey(name));
    if (secRaw) {
      const parsed: string[] = JSON.parse(secRaw);
      parsed.forEach((k) => merged.add(k));
    }
  } catch {
    // ignore
  }
  try {
    const legacyRaw = localStorage.getItem(getChildStorageKey(name));
    if (legacyRaw) {
      const nums: number[] = JSON.parse(legacyRaw);
      nums.forEach((n) => merged.add(`60:${n}`));
    }
  } catch {
    // ignore
  }
  // Sync Al-Fatiha between Hizb 1 and Hizb 60
  if (merged.has('60:1') || merged.has('1:1')) {
    merged.add('60:1');
    merged.add('1:1');
  }
  return Array.from(merged);
};

const saveMemorizedSectionsForChild = (name: string | null | undefined, sections: string[]) => {
  if (!name || !name.trim()) return;
  try {
    localStorage.setItem(getChildSectionsStorageKey(name), JSON.stringify(sections));
    // Also keep legacy Hizb 60 number array synced
    const hizb60Nums = sections
      .filter((k) => k.startsWith('60:'))
      .map((k) => parseInt(k.split(':')[1], 10))
      .filter((n) => !Number.isNaN(n));
    localStorage.setItem(getChildStorageKey(name), JSON.stringify(hizb60Nums));
  } catch {
    // ignore
  }
};

export default function App() {
  const [childProfile, setChildProfile] = useState<ChildProfile | null>(() => {
    try {
      const saved = localStorage.getItem('quran_child_profile');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [savedProfiles, setSavedProfiles] = useState<ChildProfile[]>(() => getSavedProfiles());

  // Memorized sectionKeys list (e.g. ["60:1", "60:87", "1:2"]) - scoped per child
  const [memorizedSections, setMemorizedSections] = useState<string[]>(() => {
    return loadMemorizedSectionsForChild(childProfile?.name);
  });

  // State to force showing the registration screen if user wants to change child info
  const [showRegisterScreen, setShowRegisterScreen] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('quran_child_profile');
      return !saved;
    } catch {
      return true;
    }
  });

  const handleDeleteProfile = (profileNameToDelete: string) => {
    const updatedList = removeProfileFromList(profileNameToDelete);
    setSavedProfiles(updatedList);

    if (childProfile && childProfile.name.trim().toLowerCase() === profileNameToDelete.trim().toLowerCase()) {
      if (updatedList.length > 0) {
        const nextProfile = updatedList[0];
        setChildProfile(nextProfile);
        try {
          localStorage.setItem('quran_child_profile', JSON.stringify(nextProfile));
        } catch {
          // ignore
        }
        setMemorizedSections(loadMemorizedSectionsForChild(nextProfile.name));
      } else {
        setChildProfile(null);
        setMemorizedSections([]);
        try {
          localStorage.removeItem('quran_child_profile');
        } catch {
          // ignore
        }
        setShowRegisterScreen(true);
      }
    }
  };

  const [activeView, setActiveView] = useState<'grid' | 'reader' | 'review'>('grid');

  // Language state (ar, fr, es, en)
  const [currentLang, setCurrentLang] = useState<AppLanguage>(() => {
    try {
      const saved = localStorage.getItem('quran_app_language') as AppLanguage;
      return ['ar', 'fr', 'es', 'en'].includes(saved) ? saved : 'ar';
    } catch {
      return 'ar';
    }
  });

  // Active Hizb (1..60, default 60 or last selected)
  const [activeHizb, setActiveHizb] = useState<number>(() => {
    try {
      const saved = parseInt(localStorage.getItem('quran_active_hizb') || '60', 10);
      return saved >= 1 && saved <= 60 ? saved : 60;
    } catch {
      return 60;
    }
  });

  const [hizbSections, setHizbSections] = useState<WarshSurah[]>(() =>
    activeHizb === 60 ? FULL_WARSH_HIZB_60 : []
  );
  const [isLoadingHizb, setIsLoadingHizb] = useState<boolean>(false);
  const [hizbLoadError, setHizbLoadError] = useState<string | null>(null);
  const [hizbReloadToken, setHizbReloadToken] = useState<number>(0);

  // Active Reciter state (12 verified reciters across Warsh & Hafs)
  const [activeReciter, setActiveReciter] = useState<ReciterType>(() => {
    try {
      const saved = localStorage.getItem('quran_app_reciter');
      return isValidReciter(saved) ? saved : 'minshawi';
    } catch {
      return 'minshawi';
    }
  });

  // Active Quranic Riwayah state (6 verified Riwayat: warsh, hafs, qaloon, duri, shubah, soosi)
  const [activeRiwayah, setActiveRiwayah] = useState<RiwayahType>(() => {
    try {
      const saved = localStorage.getItem('quran_app_riwayah');
      return isValidRiwayah(saved) ? saved : 'warsh';
    } catch {
      return 'warsh';
    }
  });

  const handleLanguageChange = (newLang: AppLanguage) => {
    setCurrentLang(newLang);
    try {
      localStorage.setItem('quran_app_language', newLang);
    } catch {
      // ignore
    }
    document.documentElement.dir = newLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = newLang;
  };

  const handleReciterChange = (newReciter: ReciterType) => {
    setActiveReciter(newReciter);
    try {
      localStorage.setItem('quran_app_reciter', newReciter);
    } catch {
      // ignore
    }
  };

  const handleRiwayahChange = (newRiwayah: RiwayahType) => {
    setActiveRiwayah(newRiwayah);
    try {
      localStorage.setItem('quran_app_riwayah', newRiwayah);
    } catch {
      // ignore
    }
  };

  const handleChangeHizb = useCallback((hizbNumber: number) => {
    const clamped = Math.max(1, Math.min(60, hizbNumber));
    setActiveHizb(clamped);
    try {
      localStorage.setItem('quran_active_hizb', String(clamped));
    } catch {
      // ignore
    }
  }, []);

  // Load verses/sections for activeHizb whenever activeHizb, language, or Riwayah changes
  useEffect(() => {
    let cancelled = false;

    if (activeHizb === 60 && activeRiwayah === 'warsh') {
      setHizbSections(FULL_WARSH_HIZB_60);
      setIsLoadingHizb(false);
      setHizbLoadError(null);
      setSelectedSurah((prev) => {
        if ((prev.hizbNumber || 60) === 60) {
          return FULL_WARSH_HIZB_60.find((s) => s.sectionKey === prev.sectionKey || s.number === prev.number) || prev;
        }
        return prev;
      });
      return;
    }

    setIsLoadingHizb(true);
    setHizbLoadError(null);

    fetchHizbSections(activeHizb, currentLang, activeRiwayah)
      .then((sections) => {
        if (!cancelled) {
          setHizbSections(sections);
          setIsLoadingHizb(false);
          // Refresh currently open section when language or Riwayah switches
          setSelectedSurah((prev) => {
            if ((prev.hizbNumber || 60) === activeHizb) {
              return sections.find((s) => s.sectionKey === prev.sectionKey) || prev;
            }
            return prev;
          });
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setHizbLoadError(err?.message || 'Load failed');
          setIsLoadingHizb(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeHizb, currentLang, activeRiwayah, hizbReloadToken]);

  useEffect(() => {
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
  }, [currentLang]);

  // Eye Comfort Night / Day Mode
  const [isNightMode, setIsNightMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem('quran_eye_comfort_mode') === 'true';
    } catch {
      return false;
    }
  });

  const handleToggleNightMode = () => {
    setIsNightMode(prev => {
      const next = !prev;
      try {
        localStorage.setItem('quran_eye_comfort_mode', String(next));
      } catch {
        // ignore
      }
      return next;
    });
    sound.playSound('click');
  };

  // Quran Reader & Recitation Settings
  const [quranSettings, setQuranSettings] = useState<QuranSettings>(() => loadQuranSettings());
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isInfoModalOpen, setIsInfoModalOpen] = useState<boolean>(false);

  const handleUpdateSettings = (newSettings: Partial<QuranSettings>) => {
    setQuranSettings(prev => {
      const updated = { ...prev, ...newSettings };
      saveQuranSettings(updated);
      return updated;
    });
  };

  const handleResetSettings = () => {
    setQuranSettings(DEFAULT_QURAN_SETTINGS);
    saveQuranSettings(DEFAULT_QURAN_SETTINGS);
  };

  // Selected surah/section for reading studio
  const [selectedSurah, setSelectedSurah] = useState<WarshSurah>(() => {
    return FULL_WARSH_HIZB_60.find(s => s.number === 87) || FULL_WARSH_HIZB_60[0];
  });

  // Preloaded sections for global Review Mode
  const [reviewPoolSurahs, setReviewPoolSurahs] = useState<WarshSurah[]>(FULL_WARSH_HIZB_60);
  const [isLoadingReview, setIsLoadingReview] = useState<boolean>(false);

  const [activePraise, setActivePraise] = useState<PraisePhrase | null>(null);

  // Sync memorized sections when child switches
  useEffect(() => {
    if (childProfile?.name) {
      setMemorizedSections(loadMemorizedSectionsForChild(childProfile.name));
    } else {
      setMemorizedSections([]);
    }
  }, [childProfile?.name]);

  // Persist memorized sections whenever updated
  useEffect(() => {
    if (childProfile?.name) {
      saveMemorizedSectionsForChild(childProfile.name, memorizedSections);
    }
  }, [memorizedSections, childProfile?.name]);

  // Star counter for gamification
  const [starsCount, setStarsCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('arabic_kids_quran_stars');
      return saved ? parseInt(saved, 10) : 5;
    } catch {
      return 5;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('arabic_kids_quran_stars', starsCount.toString());
    } catch {
      // ignore
    }
  }, [starsCount]);

  const handleEarnStar = () => {
    setStarsCount(prev => prev + 1);
    const phrase = sound.praiseChild(currentLang);
    setActivePraise(phrase);

    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.5 }
    });

    setTimeout(() => {
      setActivePraise(null);
    }, 4500);
  };

  const handleToggleMemorized = (sectionKey: string) => {
    const set = new Set(memorizedSections);
    const wasDone = set.has(sectionKey);

    if (wasDone) {
      set.delete(sectionKey);
      if (sectionKey === '60:1' || sectionKey === '1:1') {
        set.delete('60:1');
        set.delete('1:1');
      }
    } else {
      set.add(sectionKey);
      if (sectionKey === '60:1' || sectionKey === '1:1') {
        set.add('60:1');
        set.add('1:1');
      }
    }

    const updated = Array.from(set);
    setMemorizedSections(updated);
    saveMemorizedSectionsForChild(childProfile?.name, updated);

    // Check if the active Hizb was just completed
    const hizbEntry = getHizbEntry(activeHizb);
    const hizbCompleted = hizbEntry.sections.every((s) => set.has(s.sectionKey));
    if (!wasDone && hizbCompleted) {
      sound.playSound('fanfare');
      confetti({ particleCount: 140, spread: 100, origin: { y: 0.5 } });
    }
  };

  const handleSelectSurah = (surah: WarshSurah) => {
    setSelectedSurah(surah);
    setActiveView('reader');
    sound.playSound('pop');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Surah/section navigation within the active Hizb
  const selectedKey = selectedSurah.sectionKey || `${selectedSurah.hizbNumber || activeHizb}:${selectedSurah.number}`;
  const currentSurahIdx = hizbSections.findIndex(
    (s) => (s.sectionKey || `${activeHizb}:${s.number}`) === selectedKey
  );
  const hasPrev = currentSurahIdx > 0;
  const hasNext = currentSurahIdx >= 0 && currentSurahIdx < hizbSections.length - 1;

  const handleNavigateSurah = (direction: 'next' | 'prev') => {
    if (direction === 'next' && hasNext) {
      setSelectedSurah(hizbSections[currentSurahIdx + 1]);
      sound.playSound('pop');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (direction === 'prev' && hasPrev) {
      setSelectedSurah(hizbSections[currentSurahIdx - 1]);
      sound.playSound('pop');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleStartReview = async (scope: 'hizb' | 'all' = 'all') => {
    sound.playSound('pop');
    if (scope === 'hizb') {
      setReviewPoolSurahs(hizbSections);
      setActiveView('review');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setIsLoadingReview(true);
    try {
      const loaded = await fetchSectionsByKeys(memorizedSections, currentLang, activeRiwayah);
      setReviewPoolSurahs(loaded.length > 0 ? loaded : hizbSections);
      setActiveView('review');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } finally {
      setIsLoadingReview(false);
    }
  };

  // Refresh Review Mode script when activeRiwayah or currentLang changes during review
  useEffect(() => {
    if (activeView !== 'review') return;
    let cancelled = false;
    const keysInPool = reviewPoolSurahs
      .map((s) => s.sectionKey || `${s.hizbNumber || 60}:${s.number}`)
      .filter((k) => memorizedSections.includes(k));
    if (keysInPool.length === 0) return;

    fetchSectionsByKeys(keysInPool, currentLang, activeRiwayah)
      .then((loaded) => {
        if (!cancelled && loaded.length > 0) {
          setReviewPoolSurahs(loaded);
        }
      })
      .catch(() => {
        // keep current pool on transient network failure
      });

    return () => {
      cancelled = true;
    };
  }, [activeRiwayah, currentLang, activeView]);

  const handleRegisterSuccess = (profile: ChildProfile) => {
    setChildProfile(profile);
    saveProfileToList(profile);
    setSavedProfiles(getSavedProfiles());

    try {
      localStorage.setItem('quran_child_profile', JSON.stringify(profile));
    } catch {
      // ignore
    }

    setMemorizedSections(loadMemorizedSectionsForChild(profile.name));
    setShowRegisterScreen(false);
    setActiveView('grid');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const t = (key: string) => getTranslation(currentLang, key);

  // =========================================================================
  // VIEW 1: Registration / Profile Selection
  // =========================================================================
  if (showRegisterScreen || !childProfile) {
    return (
      <ChildRegisterScreen
        onEnter={handleRegisterSuccess}
        currentLang={currentLang}
        onChangeLanguage={handleLanguageChange}
        isNightMode={isNightMode}
        onToggleNightMode={handleToggleNightMode}
        initialProfile={childProfile}
        savedProfiles={savedProfiles}
        onDeleteProfile={handleDeleteProfile}
      />
    );
  }

  // =========================================================================
  // VIEW 2: Main All-60-Ahzab Grid, Reader & Review Studio
  // =========================================================================
  return (
    <div
      className={`min-h-screen flex flex-col antialiased font-sans relative transition-colors duration-500 ${
        isNightMode
          ? 'bg-slate-950 text-slate-100'
          : 'bg-[#F6F3EC] text-stone-900'
      }`}
    >
      {/* Floating Praise Toast Banner */}
      {activePraise && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top-4 duration-300 w-11/12 max-w-md">
          <div className="p-4 rounded-3xl bg-slate-900 text-white shadow-2xl border-2 border-amber-300 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-stone-950 flex items-center justify-center text-3xl shrink-0 animate-bounce">
                {activePraise.emoji}
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs text-amber-300 font-black">
                  <Sparkles className="w-3.5 h-3.5 animate-spin" />
                  <span>+1 {t('stars')}! ⭐</span>
                </div>
                <div className="text-xl font-black font-serif tracking-tight mt-0.5">
                  {getPraiseText(activePraise, currentLang)}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => sound.praiseChild(currentLang, activePraise)}
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
                title="Replay"
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActivePraise(null)}
                className="w-8 h-8 rounded-xl bg-black/20 hover:bg-black/30 text-white flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 w-full relative z-10">
        {activeView === 'grid' && (
          <Hizb60Grid
            activeHizb={activeHizb}
            onChangeHizb={handleChangeHizb}
            hizbSections={hizbSections}
            isLoadingHizb={isLoadingHizb}
            hizbLoadError={hizbLoadError}
            onRetryLoadHizb={() => setHizbReloadToken(n => n + 1)}
            onSelectSurah={handleSelectSurah}
            memorizedSections={memorizedSections}
            onToggleMemorized={handleToggleMemorized}
            onEarnStar={handleEarnStar}
            isNightMode={isNightMode}
            onToggleNightMode={handleToggleNightMode}
            currentLang={currentLang}
            onChangeLanguage={handleLanguageChange}
            activeReciter={activeReciter}
            onChangeReciter={handleReciterChange}
            activeRiwayah={activeRiwayah}
            onChangeRiwayah={handleRiwayahChange}
            childProfile={childProfile}
            savedProfiles={savedProfiles}
            onSelectProfile={(p) => handleRegisterSuccess(p)}
            onDeleteProfile={handleDeleteProfile}
            onEditProfile={() => setShowRegisterScreen(true)}
            settings={quranSettings}
            onOpenSettings={() => setIsSettingsOpen(true)}
            onOpenInfo={() => setIsInfoModalOpen(true)}
            onStartReview={handleStartReview}
            isLoadingReview={isLoadingReview}
          />
        )}

        {activeView === 'reader' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
            <SurahReaderModal
              surah={selectedSurah}
              onBack={() => setActiveView('grid')}
              isMemorized={memorizedSections.includes(selectedKey)}
              onToggleMemorized={handleToggleMemorized}
              onEarnStar={handleEarnStar}
              onNavigateSurah={handleNavigateSurah}
              hasPrev={hasPrev}
              hasNext={hasNext}
              isNightMode={isNightMode}
              onToggleNightMode={handleToggleNightMode}
              currentLang={currentLang}
              onChangeLanguage={handleLanguageChange}
              activeReciter={activeReciter}
              onChangeReciter={handleReciterChange}
              activeRiwayah={activeRiwayah}
              onChangeRiwayah={handleRiwayahChange}
              settings={quranSettings}
              onOpenSettings={() => setIsSettingsOpen(true)}
              onUpdateSettings={handleUpdateSettings}
              childProfile={childProfile}
            />
          </div>
        )}

        {activeView === 'review' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
            <ReviewModal
              memorizedSectionKeys={memorizedSections}
              allSurahs={reviewPoolSurahs}
              onBack={() => {
                setActiveView('grid');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              activeReciter={activeReciter}
              onChangeReciter={handleReciterChange}
              activeRiwayah={activeRiwayah}
              onChangeRiwayah={handleRiwayahChange}
              currentLang={currentLang}
              onChangeLanguage={handleLanguageChange}
              isNightMode={isNightMode}
              onToggleNightMode={handleToggleNightMode}
              settings={quranSettings}
              onOpenSettings={() => setIsSettingsOpen(true)}
              onUpdateSettings={handleUpdateSettings}
              childProfile={childProfile}
              onEarnStar={handleEarnStar}
            />
          </div>
        )}
      </main>

      {/* Quran Settings Modal */}
      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={quranSettings}
        onUpdateSettings={handleUpdateSettings}
        onResetSettings={handleResetSettings}
        isNightMode={isNightMode}
        currentLang={currentLang}
      />

      {/* App Info, Verification, Content Policy & Feedback Modal */}
      <AppInfoModal
        isOpen={isInfoModalOpen}
        onClose={() => setIsInfoModalOpen(false)}
        isNightMode={isNightMode}
        currentLang={currentLang}
      />
    </div>
  );
}
