// src/features/play/PlayPhase.jsx
import React, { useState, useEffect, useRef } from 'react';
import { FloatingSymbols } from '../../components/shared/FloatingSymbols.jsx';
import { KingdomMap } from '../../components/gamification/KingdomMap.jsx';
import { QuestionRenderer } from '../../components/quiz/QuestionRenderer.jsx';
import { BossBattleModal } from '../../components/quiz/BossBattleModal.jsx';
import { FeedbackOverlay } from '../../components/shared/FeedbackOverlay.jsx';
import { BadgesModal } from '../../components/gamification/BadgesModal.jsx';
import { WORLDS, XP_REWARDS } from '../../config/worlds.config.js';
import { generateWorldSession } from '../../core/questions/questionBank.js';
import { calcStarsNormalised, calcXP } from '../../utils/scoring.js';
import { checkBadges } from '../../utils/badgeEngine.js';
import {
  narrate,
  stopNarration,
  playClickSound,
  playCorrectChime,
  playWrongTone,
} from '../../utils/audio.js';
import {
  PRACTICE_INTRO_NARRATION,
  playCorrectNarration,
  playWrongNarration,
  bossBattleNarration,
  bossWinNarration,
  worldCompleteNarration,
} from '../../utils/narration.js';

const MODE_LIST = [
  { id: 'guided', name: 'Guided Practice', icon: '🧭', questions: 5, hints: true, timed: false, lives: null },
  { id: 'independent', name: 'Independent Practice', icon: '✍️', questions: 10, hints: false, timed: false, lives: null },
  { id: 'timed', name: 'Timed Challenge', icon: '⏱️', questions: 8, hints: false, timed: true, lives: null },
  { id: 'boss', name: 'Boss Battle', icon: '👑', questions: 5, hints: false, timed: false, lives: 3 },
];

export default function PlayPhase({
  muted = false,
  xp = 0,
  streak = 0,
  bestStreak = 0,
  totalCorrect = 0,
  totalAnswered = 0,
  bossesDefeated = 0,
  simCompleted = [false, false, false],
  badges = [],
  worldResults = Array(10).fill(null),
  onUpdateScore,
  onGoReflect,
}) {
  const [selectedMode, setSelectedMode] = useState('independent');
  const [activeWorld, setActiveWorld] = useState(null);
  const [pendingBossWorld, setPendingBossWorld] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [qIdx, setQIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(60);
  const [correctInSession, setCorrectInSession] = useState(0);
  const [showBadgesModal, setShowBadgesModal] = useState(false);

  const timerRef = useRef(null);
  const introSpokenRef = useRef(false);

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const allWorldsCompleted = worldResults.every((r) => r != null && r > 0);

  // Alice narration on entering Play map (only stop on unmount)
  useEffect(() => {
    if (!muted && !introSpokenRef.current) {
      introSpokenRef.current = true;
      narrate(PRACTICE_INTRO_NARRATION, true);
    }
  }, [muted]);

  useEffect(() => {
    return () => stopNarration();
  }, []);

  // Per-question timer for Timed Challenge
  useEffect(() => {
    clearInterval(timerRef.current);
    if (activeWorld !== null && selectedMode === 'timed' && !feedback) {
      setTimeLeft(60);
      timerRef.current = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current);
            const q = questions[qIdx];
            if (q) {
              playWrongTone();
              onUpdateScore({
                xpDelta: 0,
                isCorrect: false,
                newBadges: [],
              });
              setFeedback({
                status: 'wrong',
                title: 'Time’s Up! ⏱️',
                explanation: `60 seconds expired. ${q.explanation}`,
                xpGained: 0,
                badge: null,
              });
            }
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [activeWorld, selectedMode, qIdx, feedback, questions, onUpdateScore]);

  const startWorldSession = (worldIdx, modeId = selectedMode) => {
    playClickSound();
    const sessionQuestions = generateWorldSession(worldIdx, modeId);
    const modeConfig = MODE_LIST.find((m) => m.id === modeId) || MODE_LIST[1];

    setQuestions(sessionQuestions);
    setQIdx(0);
    setSelectedOption(null);
    setFeedback(null);
    setHintLevel(0);
    setCorrectInSession(0);
    setTimeLeft(60);
    setLives(modeConfig.lives || 3);

    if (modeId === 'boss') {
      setPendingBossWorld(worldIdx);
      if (!muted) {
        narrate(bossBattleNarration(), true);
      }
    } else {
      setActiveWorld(worldIdx);
    }
  };

  const handleOptionSelect = (opt) => {
    playClickSound();
    if (selectedOption !== null || feedback !== null) return;
    setSelectedOption(opt);

    const q = questions[qIdx];
    if (!q) return;
    const isCorrect = opt === q.correctAnswer;

    if (isCorrect) {
      playCorrectChime();
      const nextCorrect = correctInSession + 1;
      setCorrectInSession(nextCorrect);
      const earnedXP = calcXP({
        attempts: 1,
        hintsUsed: hintLevel,
        streak: streak + 1,
      });

      if (!muted) {
        narrate(playCorrectNarration(nextCorrect), true);
      }

      const nextBadges = checkBadges({
        totalCorrect: totalCorrect + 1,
        totalAnswered: totalAnswered + 1,
        streak: streak + 1,
        bestStreak: Math.max(bestStreak, streak + 1),
        simCompleted,
        worldResults,
        bossesDefeated,
        journeyComplete: false,
        badges,
      });

      onUpdateScore({
        xpDelta: earnedXP,
        isCorrect: true,
        newBadges: nextBadges.map((b) => b.id),
      });

      setFeedback({
        status: 'correct',
        title: 'Spot On! 🎯',
        explanation: q.explanation,
        xpGained: earnedXP,
        badge: nextBadges.length > 0 ? nextBadges[0] : null,
      });
    } else {
      playWrongTone();
      let nextLives = lives;
      if (selectedMode === 'boss') {
        nextLives = lives - 1;
        setLives(nextLives);
      }

      if (!muted) {
        narrate(playWrongNarration(qIdx), true);
      }

      onUpdateScore({
        xpDelta: 0,
        isCorrect: false,
        newBadges: [],
      });

      setFeedback({
        status: 'wrong',
        title: nextLives <= 0 && selectedMode === 'boss' ? 'Out of Surveyor Lives! 💔' : 'Not Quite! 🔍',
        explanation: q.explanation,
        xpGained: 0,
        badge: null,
      });
    }
  };

  const finishQuizSession = (correctCount) => {
    clearInterval(timerRef.current);
    const totalQ = questions.length;
    const starsEarned = calcStarsNormalised(correctCount, totalQ);
    const world = WORLDS[activeWorld];
    const bossWon = selectedMode === 'boss' && lives > 0 && correctCount >= 3;

    if (!muted && world) {
      if (bossWon) {
        narrate(bossWinNarration(), true);
      } else {
        narrate(worldCompleteNarration(starsEarned), true);
      }
    }

    onUpdateScore({
      xpDelta: bossWon ? XP_REWARDS.BOSS_WIN : 0,
      worldIdx: activeWorld,
      stars: starsEarned,
      bossWon,
    });

    setActiveWorld(null);
  };

  const handleNextQuestion = () => {
    setFeedback(null);
    setSelectedOption(null);
    setHintLevel(0);

    if (selectedMode === 'boss' && lives <= 0) {
      finishQuizSession(correctInSession);
      return;
    }

    if (qIdx < questions.length - 1) {
      setQIdx((i) => i + 1);
    } else {
      finishQuizSession(correctInSession);
    }
  };

  const handleUseHint = () => {
    playClickSound();
    if (hintLevel < 2) {
      const nextHint = hintLevel + 1;
      setHintLevel(nextHint);
      const q = questions[qIdx];
      const hintText = nextHint === 1 ? q.hint1 : q.hint2;
      if (!muted && hintText) {
        const lower = hintText.toLowerCase();
        const clip = lower.includes('360')
          ? 'A full turn around any central intersection always sums to 360 degrees — use what you know to find what is missing!'
          : lower.includes('180')
          ? 'Every straight line forms a 180 degrees angle — two angles that make a line are supplementary!'
          : lower.includes('opposite')
          ? 'Vertically opposite angles face each other across an intersection and are always equal!'
          : lower.includes('90')
          ? 'Angles that add up to 90 degrees are complementary — together they form a clean right angle!'
          : 'Almost! Double-check your angle addition or subtraction and try again.';
        narrate([clip], true);
      }
    }
  };

  const currentQ = questions[qIdx];

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-6xl max-h-[calc(100dvh-var(--header-h,56px)-16px)] glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-7 overflow-hidden bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl shadow-2xl backdrop-blur-md">
        {/* Phase Band */}
        <div className="phase-band phase-band--play w-24 h-1.5 bg-emerald-400 rounded-full mb-2 shadow-[0_0_18px_rgba(52,211,153,0.85)] shrink-0" />

        {/* VIEW 1: WORLD MAP & MODE TABS */}
        {activeWorld === null && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden">
            {/* Header & Stats Bar */}
            <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2.5 shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl sm:text-3xl">🎮</span>
                <div className="text-left">
                  <h2 className="font-display text-emerald-200 text-lg sm:text-2xl font-black leading-tight">
                    Play City Worlds
                  </h2>
                  <span className="text-[11px] sm:text-xs font-extrabold text-emerald-300">
                    10 Geometry Missions · All Worlds Unlocked
                  </span>
                </div>
              </div>

              {/* Stats & Reflect CTA */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => {
                    playClickSound();
                    setShowBadgesModal(true);
                  }}
                  className="bg-[#14082c]/90 border border-purple-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md cursor-pointer hover:border-amber-400 transition"
                >
                  <span className="text-sm">🎖️</span>
                  <span className="font-display font-black text-white text-xs sm:text-sm">
                    {badges.length} Badges
                  </span>
                </button>

                <div className="bg-[#14082c]/90 border border-emerald-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md">
                  <span className="text-amber-400 text-sm">⭐</span>
                  <span className="font-display font-black text-white text-xs sm:text-sm">
                    {totalStars} / 30
                  </span>
                </div>

                <button
                  onClick={onGoReflect}
                  className={`btn-gold text-xs sm:text-sm font-black px-4 py-1.5 shadow-lg cursor-pointer ${
                    allWorldsCompleted ? 'animate-bounce' : ''
                  }`}
                >
                  Reflect Phase 📝
                </button>
              </div>
            </div>

            {/* Mode Selector Tabs */}
            <div className="w-full max-w-2xl bg-[#120726]/80 border border-white/10 rounded-2xl p-1.5 mb-3 flex items-center justify-center gap-1.5 shrink-0">
              {MODE_LIST.map((m) => {
                const isActive = selectedMode === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      playClickSound();
                      setSelectedMode(m.id);
                    }}
                    className={`flex-1 py-1.5 px-2 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950 shadow-md font-black scale-[1.02]'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{m.icon}</span>
                    <span className="truncate">{m.name}</span>
                  </button>
                );
              })}
            </div>

            {/* World Map Grid */}
            <div className="w-full flex-1 min-h-0 overflow-y-auto">
              <KingdomMap
                worldResults={worldResults}
                onSelectWorld={(wIdx) => startWorldSession(wIdx, selectedMode)}
              />
            </div>
          </div>
        )}

        {/* VIEW 2: ACTIVE QUESTION SESSION */}
        {activeWorld !== null && currentQ && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-y-auto overflow-x-hidden justify-between">
            {/* Top Quiz Stats Bar */}
            <div className="w-full max-w-4xl flex items-center justify-between border-b border-white/10 pb-2 mb-2 shrink-0 gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  onClick={() => {
                    clearInterval(timerRef.current);
                    setActiveWorld(null);
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full transition cursor-pointer shrink-0"
                >
                  ← Map
                </button>
                <div className="flex items-baseline gap-1.5 text-left min-w-0">
                  <span className="font-display font-black text-sm sm:text-base text-white truncate">
                    {WORLDS[activeWorld].name}
                  </span>
                  <span className="text-[11px] font-bold text-slate-400 hidden sm:inline shrink-0">
                    ({MODE_LIST.find((m) => m.id === selectedMode)?.name})
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                {selectedMode === 'boss' && (
                  <div className="flex items-center gap-1 bg-rose-950/70 border border-rose-400/40 px-2.5 py-0.5 rounded-full text-rose-300 text-xs font-bold">
                    <span>❤️</span>
                    <span>{lives}</span>
                  </div>
                )}

                {selectedMode === 'timed' && (
                  <div
                    className={`flex items-center gap-1 px-2.5 py-0.5 rounded-full border text-xs font-black ${
                      timeLeft <= 10
                        ? 'bg-rose-950/80 border-rose-400 text-rose-300 animate-pulse'
                        : 'bg-white/10 border-white/20 text-amber-300'
                    }`}
                  >
                    <span>⏱️</span>
                    <span>{timeLeft}s</span>
                  </div>
                )}

                <div className="flex items-center gap-1 bg-[#14082c]/90 border border-amber-400/40 px-2.5 py-0.5 rounded-full text-xs font-black text-amber-300">
                  <span>🔥</span>
                  <span>{streak}</span>
                </div>

                <div className="bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full text-xs font-black text-slate-200">
                  Q {qIdx + 1} / {questions.length}
                </div>

                <div className="hidden sm:flex items-center gap-1 bg-[#14082c]/90 border border-purple-400/40 px-2.5 py-0.5 rounded-full text-xs font-black text-purple-200">
                  <span>✨</span>
                  <span>{xp} XP</span>
                </div>
              </div>
            </div>

            <QuestionRenderer
              question={currentQ}
              selectedOption={selectedOption}
              onSelectOption={handleOptionSelect}
              showHints={selectedMode === 'guided'}
              hintLevel={hintLevel}
              onUseHint={handleUseHint}
              disabled={selectedOption !== null}
            />

            {feedback && (
              <FeedbackOverlay
                status={feedback.status}
                title={feedback.title}
                explanation={feedback.explanation}
                xpGained={feedback.xpGained}
                badge={feedback.badge}
                onNext={handleNextQuestion}
                nextLabel={
                  selectedMode === 'boss' && lives <= 0
                    ? 'Return to Map'
                    : qIdx < questions.length - 1
                    ? 'Next Question →'
                    : 'Finish World ✓'
                }
              />
            )}
          </div>
        )}

        {/* Boss Battle Intro Modal */}
        {pendingBossWorld !== null && (
          <BossBattleModal
            boss={WORLDS[pendingBossWorld].boss}
            lives={3}
            onClose={() => setPendingBossWorld(null)}
            onStart={() => {
              const target = pendingBossWorld;
              setPendingBossWorld(null);
              setActiveWorld(target);
            }}
          />
        )}

        {/* Badges Modal */}
        {showBadgesModal && (
          <BadgesModal
            unlockedBadges={badges}
            onClose={() => setShowBadgesModal(false)}
          />
        )}
      </div>
    </div>
  );
}
