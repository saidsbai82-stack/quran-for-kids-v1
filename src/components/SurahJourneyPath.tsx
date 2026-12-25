import React, { useState, useEffect, useMemo } from 'react';
import { Star, Sparkles, Lock, ChevronRight, ChevronLeft, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { WarshSurah } from '../data/quranWarshHizb60';
import { KaabaIcon } from './KaabaIcon';
import { TreasureChestSvg, MedalStarSvg } from './TreasureChestSvg';
import { AppLanguage, getTranslation, getLocalizedSurahTitle } from '../utils/i18n';
import { sound } from '../utils/audio';

export interface JourneyStage {
  id: number;
  isFinal: boolean;
  rewardType: 'silver' | 'gold';
  surahs: WarshSurah[];
}

export const buildJourneyStages = (surahsList: WarshSurah[]): JourneyStage[] => {
  // Divide the 29 surahs into 5 stages of 5 surahs + 1 final stage of 4 surahs (5+5+5+5+5+4 = 29)
  const chunkSizes = [5, 5, 5, 5, 5, 4];
  const stages: JourneyStage[] = [];
  let cursor = 0;

  chunkSizes.forEach((size, idx) => {
    const slice = surahsList.slice(cursor, cursor + size);
    if (slice.length > 0) {
      const isFinal = idx === chunkSizes.length - 1;
      stages.push({
        id: idx + 1,
        isFinal,
        rewardType: isFinal ? 'gold' : 'silver',
        surahs: slice
      });
    }
    cursor += size;
  });

  return stages;
};

interface SurahJourneyPathProps {
  surahsList: WarshSurah[];
  memorizedSurahs: number[];
  onSelectSurah: (surah: WarshSurah) => void;
  onToggleMemorized: (surahNumber: number, e: React.MouseEvent) => void;
  openedChests: number[];
  onOpenChest: (stageId: number, rewardType: 'silver' | 'gold') => void;
  isNight: boolean;
  currentLang: AppLanguage;
}

export const SurahJourneyPath: React.FC<SurahJourneyPathProps> = ({
  surahsList,
  memorizedSurahs,
  onSelectSurah,
  onToggleMemorized,
  openedChests,
  onOpenChest,
  isNight,
  currentLang
}) => {
  const t = (key: string) => getTranslation(currentLang, key);
  const isRTL = currentLang === 'ar';
  const stages = useMemo(() => buildJourneyStages(surahsList), [surahsList]);

  const [activeChestModal, setActiveChestModal] = useState<{
    stage: JourneyStage;
    isOpening: boolean;
    revealed: boolean;
  } | null>(null);
  const [lockedHintStageId, setLockedHintStageId] = useState<number | null>(null);

  // Auto-prompt celebration modal when a stage becomes newly unlocked & not yet opened
  useEffect(() => {
    if (activeChestModal) return;
    const newlyReadyStage = stages.find((stage) => {
      const allDone = stage.surahs.every((s) => memorizedSurahs.includes(s.number));
      return allDone && !openedChests.includes(stage.id);
    });
    if (newlyReadyStage) {
      const timer = setTimeout(() => {
        setActiveChestModal({
          stage: newlyReadyStage,
          isOpening: false,
          revealed: false
        });
      }, 320);
      return () => clearTimeout(timer);
    }
  }, [stages, memorizedSurahs, openedChests, activeChestModal]);

  const triggerChestCelebration = (stage: JourneyStage) => {
    sound.playSound('chest');
    sound.praiseChild(currentLang);

    const colors =
      stage.rewardType === 'gold'
        ? ['#FACC15', '#FDE047', '#F59E0B', '#10B981', '#FFFFFF']
        : ['#E2E8F0', '#CBD5E1', '#94A3B8', '#10B981', '#FFFFFF'];

    confetti({
      particleCount: stage.rewardType === 'gold' ? 140 : 95,
      spread: stage.rewardType === 'gold' ? 100 : 75,
      origin: { y: 0.55 },
      colors
    });

    onOpenChest(stage.id, stage.rewardType);
  };

  const handleChestCardClick = (stage: JourneyStage, isStageDone: boolean, isOpened: boolean) => {
    if (!isStageDone) {
      sound.playSound('wrong');
      setLockedHintStageId(stage.id);
      setTimeout(() => {
        setLockedHintStageId((prev) => (prev === stage.id ? null : prev));
      }, 2400);
      return;
    }

    if (isOpened) {
      sound.playSound('star');
      setActiveChestModal({
        stage,
        isOpening: false,
        revealed: true
      });
      return;
    }

    sound.playSound('pop');
    setActiveChestModal({
      stage,
      isOpening: false,
      revealed: false
    });
  };

  const handleCrackOpenInModal = () => {
    if (!activeChestModal || activeChestModal.revealed) return;
    setActiveChestModal((prev) => (prev ? { ...prev, isOpening: true } : null));
    setTimeout(() => {
      setActiveChestModal((prev) => {
        if (!prev) return null;
        triggerChestCelebration(prev.stage);
        return { ...prev, isOpening: false, revealed: true };
      });
    }, 240);
  };

  // Compute global step index for numbering 1..29
  let runningStep = 0;

  return (
    <div className="space-y-4 sm:space-y-5 pt-2">
      {stages.map((stage, stageIdx) => {
        const doneInStage = stage.surahs.filter((s) => memorizedSurahs.includes(s.number)).length;
        const totalInStage = stage.surahs.length;
        const remainingInStage = totalInStage - doneInStage;
        const isStageDone = doneInStage === totalInStage;
        const isOpened = isStageDone && openedChests.includes(stage.id);
        const chestState: 'locked' | 'ready' | 'opened' = isOpened
          ? 'opened'
          : isStageDone
          ? 'ready'
          : 'locked';

        const isNextActiveStage =
          !isStageDone &&
          stages.slice(0, stageIdx).every((prev) =>
            prev.surahs.every((s) => memorizedSurahs.includes(s.number))
          );

        const stageTitle = stage.isFinal
          ? t('journeyFinalStageLabel')
          : t('journeyStageLabel').replace('{n}', String(stage.id));

        const stageStartStep = runningStep;
        runningStep += stage.surahs.length;

        return (
          <div key={stage.id} className="relative">
            {/* Stage Path Card */}
            <div
              className={`rounded-3xl p-4 sm:p-5 border transition-all duration-300 ${
                stage.isFinal
                  ? isNight
                    ? 'bg-slate-900/90 border-amber-400/50 shadow-lg'
                    : 'bg-white border-[#D4AF37]/80 shadow-md'
                  : isStageDone
                  ? isNight
                    ? 'bg-slate-900/95 border-emerald-600/60 shadow-md'
                    : 'bg-white border-emerald-500/60 shadow-sm'
                  : isNextActiveStage
                  ? isNight
                    ? 'bg-slate-900/90 border-slate-600 shadow-md'
                    : 'bg-white border-stone-300 shadow-sm'
                  : isNight
                  ? 'bg-slate-900/60 border-slate-800'
                  : 'bg-white/90 border-stone-200'
              }`}
            >
              {/* Clean Stage Header (Zero Pill Clutter) */}
              <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-stone-200/70 dark:border-slate-800">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-sm tabular-nums shrink-0 ${
                      stage.isFinal
                        ? 'bg-amber-400 text-stone-950'
                        : isStageDone
                        ? 'bg-[#0B4F3E] text-white'
                        : isNight
                        ? 'bg-slate-800 text-slate-200'
                        : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    {stage.id}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-black font-serif text-emerald-950 dark:text-slate-100 truncate">
                      {stageTitle}
                    </h3>
                    <div className="text-[11px] font-bold text-stone-500 dark:text-slate-400 flex items-center gap-1.5 tabular-nums">
                      <span>
                        {doneInStage} / {totalInStage}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {stage.rewardType === 'gold' ? t('goldenStarLabel') : t('silverStarsLabel')}
                      </span>
                      {isStageDone && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-emerald-700 dark:text-emerald-400 font-black">
                            {t('stageCompletedTag')}
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* Mini Stage Progress Dots */}
                <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                  {stage.surahs.map((s) => {
                    const done = memorizedSurahs.includes(s.number);
                    return (
                      <span
                        key={s.number}
                        className={`h-2 rounded-full transition-all duration-300 ${
                          done
                            ? stage.isFinal
                              ? 'w-5 bg-amber-400'
                              : 'w-5 bg-emerald-600'
                            : 'w-2 bg-stone-200 dark:bg-slate-700'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Winding / Connected Stepping-Stone Path Row */}
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
                {/* Surahs Stepping Stones */}
                <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-2.5 items-center relative">
                  {stage.surahs.map((surah, idx) => {
                    const isDone = memorizedSurahs.includes(surah.number);
                    const badgeLabel = getLocalizedSurahTitle(surah, currentLang, 'badge');
                    const stepNum = stageStartStep + idx + 1;

                    // Highlight the first unmemorized surah as the next active step
                    const isNextStep =
                      !isDone &&
                      stage.surahs.slice(0, idx).every((prev) => memorizedSurahs.includes(prev.number)) &&
                      (isNextActiveStage || doneInStage > 0);

                    return (
                      <div key={surah.number} className="relative flex flex-col items-center">
                        {/* Connector Line to Next Step on Desktop */}
                        {idx < stage.surahs.length - 1 && (
                          <div
                            className={`hidden md:block absolute top-6 ${
                              isRTL ? '-left-3' : '-right-3'
                            } w-4 h-1 rounded-full z-0 transition-colors ${
                              isDone ? 'bg-emerald-500' : 'bg-stone-200 dark:bg-slate-700'
                            }`}
                            aria-hidden="true"
                          />
                        )}

                        <div
                          onClick={() => onSelectSurah(surah)}
                          className={`group w-full flex flex-col items-center p-2 rounded-2xl cursor-pointer transition-all duration-200 hover:-translate-y-1 relative z-10 ${
                            isNextStep
                              ? isNight
                                ? 'bg-emerald-950/40 ring-2 ring-emerald-500/50'
                                : 'bg-emerald-50/70 ring-2 ring-emerald-600/40'
                              : 'hover:bg-stone-50/80 dark:hover:bg-slate-800/40'
                          }`}
                        >
                          {/* Step number + Kaaba Hexagon + Memorized Star Button */}
                          <div className="relative flex items-center justify-center">
                            <span
                              className={`absolute -top-1 ${
                                isRTL ? '-left-2' : '-right-2'
                              } w-5 h-5 rounded-full text-[10px] font-black tabular-nums flex items-center justify-center shadow-xs z-20 ${
                                isDone
                                  ? 'bg-[#0B4F3E] text-white'
                                  : isNight
                                  ? 'bg-slate-800 text-slate-300 border border-slate-700'
                                  : 'bg-stone-100 text-stone-700 border border-stone-200'
                              }`}
                            >
                              {stepNum}
                            </span>

                            <KaabaIcon className="w-12 h-12 sm:w-13 sm:h-13" isNight={isNight} />

                            <button
                              type="button"
                              onClick={(e) => onToggleMemorized(surah.number, e)}
                              className={`absolute -bottom-1 ${
                                isRTL ? '-right-1.5' : '-left-1.5'
                              } w-6 h-6 rounded-full flex items-center justify-center shadow-sm transition-all cursor-pointer z-20 ${
                                isDone
                                  ? 'bg-amber-400 text-stone-950 scale-105 ring-2 ring-white dark:ring-slate-900'
                                  : isNight
                                  ? 'bg-slate-800 text-slate-400 hover:text-amber-400 border border-slate-600'
                                  : 'bg-white text-stone-300 hover:text-amber-500 border border-stone-300'
                              }`}
                              title={isDone ? t('alreadyMemorized') : t('markAsMemorized')}
                              aria-label={isDone ? t('alreadyMemorized') : t('markAsMemorized')}
                            >
                              <Star className={`w-3.5 h-3.5 ${isDone ? 'fill-stone-950' : ''}`} />
                            </button>
                          </div>

                          {/* Surah Name Pill */}
                          <div className="w-full max-w-[125px] mt-2">
                            <div
                              className={`py-1 px-2 rounded-full text-center transition-all shadow-xs border ${
                                isDone
                                  ? 'bg-gradient-to-r from-[#07382B] via-[#0B4F3E] to-[#07382B] border-emerald-400/70 text-white'
                                  : isNight
                                  ? 'bg-slate-800/90 border-slate-700 text-slate-200 group-hover:border-emerald-500/60'
                                  : 'bg-gradient-to-r from-[#07382B] via-[#0B4F3E] to-[#07382B] border-[#D4AF37]/70 text-white group-hover:brightness-110'
                              }`}
                            >
                              <span
                                className={`text-[10px] sm:text-[11px] font-black tracking-tight truncate block ${
                                  isRTL ? 'font-serif' : 'font-sans'
                                }`}
                                title={badgeLabel}
                              >
                                {badgeLabel}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Arrow Separator to Treasure Chest */}
                <div className="hidden lg:flex items-center justify-center shrink-0 text-stone-300 dark:text-slate-600">
                  {isRTL ? (
                    <ChevronLeft
                      className={`w-6 h-6 transition-colors ${
                        isStageDone ? 'text-emerald-600 dark:text-emerald-400' : ''
                      }`}
                    />
                  ) : (
                    <ChevronRight
                      className={`w-6 h-6 transition-colors ${
                        isStageDone ? 'text-emerald-600 dark:text-emerald-400' : ''
                      }`}
                    />
                  )}
                </div>

                {/* Treasure Chest Station at End of Stage */}
                <div className="lg:w-44 shrink-0 flex flex-col items-center justify-center">
                  <button
                    type="button"
                    onClick={() => handleChestCardClick(stage, isStageDone, isOpened)}
                    className={`w-full p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all duration-200 active:scale-95 ${
                      chestState === 'opened'
                        ? stage.rewardType === 'gold'
                          ? isNight
                            ? 'bg-amber-400/10 border-amber-400/70 hover:bg-amber-400/15'
                            : 'bg-amber-50/90 border-amber-400 hover:bg-amber-100/70'
                          : isNight
                          ? 'bg-emerald-950/50 border-emerald-500/60 hover:bg-emerald-900/50'
                          : 'bg-emerald-50/90 border-emerald-500/70 hover:bg-emerald-100/60'
                        : chestState === 'ready'
                        ? 'bg-gradient-to-b from-amber-400/20 to-emerald-500/10 border-amber-400 shadow-md hover:scale-105 animate-pulse'
                        : isNight
                        ? 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                        : 'bg-stone-50 border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    <TreasureChestSvg
                      state={chestState}
                      variant={stage.rewardType}
                      className={`w-16 h-16 transition-transform ${
                        chestState === 'ready' ? 'scale-105' : ''
                      } ${lockedHintStageId === stage.id ? 'animate-bounce' : ''}`}
                    />

                    {chestState === 'opened' ? (
                      <div className="flex items-center gap-1 text-xs font-black text-emerald-900 dark:text-slate-100">
                        <MedalStarSvg variant={stage.rewardType} className="w-4 h-4" />
                        <span>
                          {stage.rewardType === 'gold' ? t('chestOpenedGold') : t('chestOpenedSilver')}
                        </span>
                      </div>
                    ) : chestState === 'ready' ? (
                      <span className="px-3 py-1 rounded-full bg-[#0B4F3E] text-white text-[11px] font-black shadow-xs">
                        {t('chestReadyBtn')}
                      </span>
                    ) : (
                      <div className="flex items-center gap-1 text-[11px] font-bold text-stone-500 dark:text-slate-400 text-center">
                        <Lock className="w-3 h-3 shrink-0" />
                        <span>
                          {remainingInStage === 1
                            ? t('chestLockedOneHint')
                            : t('chestLockedHint').replace('{remaining}', String(remainingInStage))}
                        </span>
                      </div>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* Vertical Trail Connector Between Stages */}
            {stageIdx < stages.length - 1 && (
              <div className="flex justify-center py-1" aria-hidden="true">
                <div
                  className={`w-1 h-4 rounded-full ${
                    isStageDone ? 'bg-emerald-500' : 'bg-stone-300/80 dark:bg-slate-700'
                  }`}
                />
              </div>
            )}
          </div>
        );
      })}

      {/* ============================================================ */}
      {/* INTERACTIVE TREASURE CHEST OPENING CELEBRATION MODAL         */}
      {/* ============================================================ */}
      {activeChestModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div
            className={`w-full max-w-md rounded-3xl p-6 sm:p-7 border-2 shadow-2xl relative text-center space-y-5 animate-in zoom-in-95 duration-200 ${
              activeChestModal.stage.rewardType === 'gold'
                ? isNight
                  ? 'bg-slate-900 border-amber-400 text-slate-100'
                  : 'bg-white border-[#D4AF37] text-stone-900'
                : isNight
                ? 'bg-slate-900 border-emerald-500 text-slate-100'
                : 'bg-white border-emerald-600 text-stone-900'
            }`}
          >
            <button
              type="button"
              onClick={() => setActiveChestModal(null)}
              className="w-9 h-9 rounded-2xl bg-stone-100 dark:bg-slate-800 text-stone-500 hover:text-stone-900 dark:hover:text-white flex items-center justify-center cursor-pointer transition-colors absolute top-4 left-4"
              aria-label={t('close')}
            >
              <X className="w-4 h-4" />
            </button>

            {/* Interactive Chest Visual */}
            <div className="flex flex-col items-center justify-center pt-2">
              <button
                type="button"
                onClick={handleCrackOpenInModal}
                disabled={activeChestModal.revealed}
                className={`p-3 rounded-3xl transition-transform ${
                  !activeChestModal.revealed
                    ? 'cursor-pointer hover:scale-105 active:scale-95 animate-bounce'
                    : 'cursor-default'
                }`}
              >
                <TreasureChestSvg
                  state={activeChestModal.revealed ? 'opened' : 'ready'}
                  variant={activeChestModal.stage.rewardType}
                  className="w-36 h-36 sm:w-40 sm:h-40"
                />
              </button>

              {activeChestModal.revealed && (
                <div className="flex items-center justify-center gap-2 -mt-2 animate-in zoom-in-75 duration-300">
                  <MedalStarSvg
                    variant={activeChestModal.stage.rewardType}
                    className="w-12 h-12"
                  />
                  <span
                    className={`text-lg font-black font-serif ${
                      activeChestModal.stage.rewardType === 'gold'
                        ? 'text-amber-600 dark:text-amber-300'
                        : 'text-slate-600 dark:text-slate-200'
                    }`}
                  >
                    +1{' '}
                    {activeChestModal.stage.rewardType === 'gold'
                      ? t('chestOpenedGold')
                      : t('chestOpenedSilver')}
                  </span>
                </div>
              )}
            </div>

            {/* Celebration Copy */}
            <div className="space-y-2">
              <h3 className="text-lg sm:text-xl font-black font-serif text-emerald-950 dark:text-white">
                {activeChestModal.stage.rewardType === 'gold'
                  ? t('chestModalGoldTitle')
                  : t('chestModalSilverTitle').replace('{stage}', String(activeChestModal.stage.id))}
              </h3>
              <p className="text-xs sm:text-sm font-bold text-stone-600 dark:text-slate-300 leading-relaxed">
                {activeChestModal.revealed
                  ? activeChestModal.stage.rewardType === 'gold'
                    ? t('chestModalGoldDesc')
                    : t('chestModalSilverDesc')
                  : t('tapChestToOpen')}
              </p>
            </div>

            {/* Action CTA */}
            <div className="pt-1">
              {!activeChestModal.revealed ? (
                <button
                  type="button"
                  onClick={handleCrackOpenInModal}
                  className={`w-full py-3.5 px-6 rounded-2xl font-black text-sm sm:text-base shadow-lg cursor-pointer transition-all hover:scale-[1.02] active:scale-95 flex items-center justify-center gap-2 ${
                    activeChestModal.stage.rewardType === 'gold'
                      ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-stone-950'
                      : 'bg-[#0B4F3E] hover:bg-[#07382B] text-white'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{t('collectRewardBtn')}</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setActiveChestModal(null)}
                  className="w-full py-3.5 px-6 rounded-2xl bg-[#0B4F3E] hover:bg-[#07382B] text-white font-black text-sm sm:text-base shadow-md cursor-pointer transition-all active:scale-95"
                >
                  {t('continueJourneyBtn')}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
