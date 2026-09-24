// src/features/reflect/ReflectPhase.jsx
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressRing from '../../components/ProgressRing.jsx';
import Button from '../../components/Button.jsx';
import { getReflectQuestions } from '../../core/questions/questionFactory.js';
import { sounds } from '../../utils/audio.js';

const TAKEAWAYS = [
  { icon: '📍', text: 'Line segments have 2 fixed endpoints; rays have 1; lines extend infinitely both ways.' },
  { icon: '📏', text: 'Segment Addition: If point B lies between A and C, then AB + BC = AC.' },
  { icon: '📐', text: 'Angles at a single point (full turn) always sum to 360°.' },
  { icon: '🛣️', text: 'Angles on a straight line are supplementary and always sum to 180°.' },
  { icon: '✖️', text: 'When two straight lines cross, vertically opposite angles are always equal.' },
  { icon: '🏗️', text: 'Complementary angles sum to 90°, forming a perpendicular right-angle corner.' },
];

const CONFIDENCE_OPTIONS = [
  { emoji: '🌟', text: 'I am a Chief City Planner! I can solve any angle puzzle!' },
  { emoji: '👍', text: 'I understand the Angle Rules and can write simple equations!' },
  { emoji: '📚', text: 'I am getting better, but still double-checking my calculations.' },
];

function StarRating({ stars }) {
  return (
    <div className="star-rating" style={{ fontSize: '1.4rem', margin: '6px 0' }}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>⭐</span>
      ))}
    </div>
  );
}

function ReflectQuestion({ question, onAnswer, answered }) {
  const [sel, setSel] = useState(null);
  const pick = (opt) => {
    if (answered) return;
    setSel(opt);
    sounds[opt === question.correctAnswer ? 'correct' : 'wrong']();
    setTimeout(() => onAnswer(opt === question.correctAnswer), 280);
  };

  return (
    <div>
      <p className="question-text" style={{ fontSize: '1.15rem', marginBottom: 14 }}>
        {question.questionText}
      </p>
      <div className="options-grid">
        {question.options.map((opt) => {
          let cls = 'option-btn';
          if (answered || sel) {
            if (opt === question.correctAnswer) cls += ' correct';
            else if (opt === sel) cls += ' wrong';
            else cls += ' disabled';
          } else if (sel === opt) cls += ' selected';
          return (
            <button
              key={opt}
              className={cls}
              onClick={() => pick(opt)}
              style={{ textAlign: 'center' }}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ReflectPhase({ onHome, onRestart }) {
  const [screen, setScreen] = useState('quiz'); // 'quiz' | 'confidence' | 'results'
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [confidence, setConfidence] = useState(null);

  // Standing standard: 3 recap questions (PRD §8.5 / TRD §1.2 #8)
  const questions = useMemo(() => getReflectQuestions(3), []);
  const total = questions.length;

  const handleAnswer = (ok) => {
    const updated = [...answers, ok];
    setAnswers(updated);
    if (qIndex + 1 >= total) {
      setTimeout(() => setScreen('confidence'), 350);
      return;
    }
    setTimeout(() => setQIndex((i) => i + 1), 550);
  };

  const handleConfidence = (i) => {
    setConfidence(i);
    sounds.badge();
    setTimeout(() => setScreen('results'), 500);
  };

  const correctCount = answers.filter(Boolean).length;
  const pct = total > 0 ? Math.round((correctCount / total) * 100) : 0;
  const stars = pct >= 90 ? 3 : pct >= 66 ? 2 : pct >= 33 ? 1 : 0;

  if (screen === 'quiz') {
    const q = questions[qIndex];
    if (!q) return null;
    return (
      <div className="reflect-screen" style={{ justifyContent: 'center' }}>
        <div style={{ width: '100%', maxWidth: 560 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem' }}>📓 Surveyor Recap Quiz</h2>
            <span style={{ color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1rem' }}>
              {qIndex + 1}/{total}
            </span>
          </div>
          <div className="progress-bar-track" style={{ marginBottom: 14 }}>
            <div className="progress-bar-fill" style={{ width: `${(qIndex / total) * 100}%` }} />
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={qIndex}
              className="reflect-card glass-card"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.22 }}
            >
              <ReflectQuestion
                question={q}
                onAnswer={handleAnswer}
                answered={answers.length > qIndex}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  if (screen === 'confidence') {
    return (
      <div className="reflect-screen" style={{ justifyContent: 'center' }}>
        <div className="reflect-card glass-card" style={{ width: '100%', maxWidth: 520, textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: 10 }}>
            💭 Surveyor Self-Assessment
          </h2>
          <p style={{ fontWeight: 700, marginBottom: 16, fontSize: '1.05rem' }}>
            How confident do you feel applying lines and angle theorems in city planning?
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {CONFIDENCE_OPTIONS.map((opt, i) => (
              <button
                key={i}
                className={`option-btn${confidence === i ? ' selected' : ''}`}
                onClick={() => handleConfidence(i)}
                style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'flex-start', textAlign: 'left' }}
              >
                <span style={{ fontSize: '1.4rem' }}>{opt.emoji}</span>
                <span style={{ fontSize: '0.95rem' }}>{opt.text}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  /* ── RESULTS SCREEN ── */
  return (
    <div className="reflect-screen" style={{ overflowY: 'auto', padding: '16px 12px' }}>
      <div style={{ width: '100%', maxWidth: 620, display: 'flex', flexDirection: 'column', gap: 14 }}>
        {/* Scorecard banner */}
        <motion.div
          className="reflect-card glass-card"
          style={{ textAlign: 'center', padding: '20px 24px' }}
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
        >
          <div style={{ fontSize: '2.8rem', marginBottom: 4 }}>🏙️</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--gold)', marginBottom: 4 }}>
            City Planning Review Complete!
          </h2>
          <StarRating stars={stars} />
          <p style={{ margin: '8px 0', fontSize: '1.1rem', fontWeight: 'bold' }}>
            Quiz Score: {correctCount} / {total} ({pct}%)
          </p>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.95rem', maxWidth: 440, margin: '0 auto 16px' }}>
            {stars === 3
              ? 'Outstanding! You have mastered lines, segments, and multi-step angle reasoning!'
              : 'Great work! You have earned your City Surveyor Certification.'}
          </p>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Button variant="outline" size="md" onClick={onRestart}>🔄 Start Fresh</Button>
            <Button variant="primary" size="md" onClick={onHome}>🏠 Return Home</Button>
          </div>
        </motion.div>

        {/* Core Takeaways */}
        <div className="reflect-card glass-card" style={{ padding: '16px 20px' }}>
          <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', color: 'var(--gold)', marginBottom: 12 }}>
            📐 Key Geometric Takeaways
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {TAKEAWAYS.map((t, idx) => (
              <div
                key={idx}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  padding: '8px 12px',
                  borderRadius: 8,
                  background: 'rgba(255,255,255,0.03)',
                  fontSize: '0.92rem',
                  lineHeight: 1.4,
                }}
              >
                <span style={{ fontSize: '1.25rem', flexShrink: 0 }}>{t.icon}</span>
                <span>{t.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
