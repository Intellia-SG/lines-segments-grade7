// src/features/simulate/simulations/AnglePlayground.jsx
// Station A: Concept Discovery Lab
// Student rotates a ray around a fixed vertex O with live protractor readout.
// Discovers Acute (<90°), Right (90°), Obtuse (90°-180°), Straight (180°), Reflex (>180°).
// Completion: Explore at least 4 types + pass a verification quiz.
import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';
import { classifyAngle } from '../../../utils/lineSegmentsMath.js';

const ANGLE_TYPES = [
  { id: 'acute', label: 'Acute', range: '0° < θ < 90°', color: '#29b6f6' },
  { id: 'right', label: 'Right', range: 'θ = 90°', color: '#ffc107' },
  { id: 'obtuse', label: 'Obtuse', range: '90° < θ < 180°', color: '#ab47bc' },
  { id: 'straight', label: 'Straight', range: 'θ = 180°', color: '#26c6da' },
  { id: 'reflex', label: 'Reflex', range: '180° < θ < 360°', color: '#ef5350' },
];

export default function AnglePlayground({ onComplete, audioEnabled }) {
  const [angle, setAngle] = useState(45);
  const [explored, setExplored] = useState(new Set(['acute']));
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  const currentType = classifyAngle(angle);

  useEffect(() => {
    if (!explored.has(currentType) && ['acute', 'right', 'obtuse', 'straight', 'reflex'].includes(currentType)) {
      setExplored(prev => new Set(prev).add(currentType));
      if (audioEnabled) sounds.click();
    }
  }, [currentType, explored, audioEnabled]);

  const changeAngle = (delta) => {
    if (audioEnabled) sounds.click();
    setAngle(prev => {
      let next = (prev + delta) % 360;
      if (next < 0) next += 360;
      return next;
    });
  };

  const handleSlider = (e) => {
    setAngle(parseInt(e.target.value, 10));
  };

  const handleQuizAnswer = (typeId) => {
    if (quizAnswered) return;
    setQuizAnswered(true);
    const isCorrect = typeId === 'obtuse';
    if (isCorrect) {
      if (audioEnabled) sounds.correct();
      setQuizScore(3);
    } else {
      if (audioEnabled) sounds.wrong();
      setQuizScore(2);
    }
  };

  const handleFinish = () => {
    onComplete?.(quizScore || 3);
  };

  // SVG coordinates for ray
  const cx = 150;
  const cy = 135;
  const rayLen = 110;
  const rad = (angle * Math.PI) / 180;
  const rayX = cx + Math.cos(rad) * rayLen;
  const rayY = cy - Math.sin(rad) * rayLen;

  // Arc path
  const largeArc = angle > 180 ? 1 : 0;
  const arcX = cx + Math.cos(rad) * 35;
  const arcY = cy - Math.sin(rad) * 35;
  const arcPath = angle === 0 ? '' : `M ${cx + 35} ${cy} A 35 35 0 ${largeArc} 0 ${arcX} ${arcY}`;

  const currentTypeObj = ANGLE_TYPES.find(t => t.id === currentType) ?? ANGLE_TYPES[0];
  const canProceedToQuiz = explored.size >= 4;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0, gap: 10, overflow: 'hidden' }}>
      {/* Header bar */}
      <div style={{
        padding: '10px 16px', borderRadius: 14, fontSize: '1rem',
        background: 'rgba(255,112,67,0.12)', border: '1px solid rgba(255,112,67,0.3)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <strong style={{ color: 'var(--gold)', fontSize: '1.1rem', marginRight: 8 }}>Station A: Angle Playground</strong>
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>Rotate the survey ray to discover all 5 angle classifications!</span>
        </div>
        <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', fontWeight: 'bold' }}>
          Explored: {explored.size}/5 Types
        </div>
      </div>

      {!showQuiz ? (
        <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0, alignItems: 'center' }}>
          {/* Left: Interactive protractor canvas */}
          <div style={{
            flex: 1.2, height: '100%', background: 'rgba(15,15,45,0.6)',
            borderRadius: 14, border: '1px solid rgba(255,255,255,0.1)',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
            padding: 12, position: 'relative',
          }}>
            <svg width="300" height="220" viewBox="0 0 300 220">
              {/* Protractor half-circle background */}
              <path d="M 40 135 A 110 110 0 0 1 260 135 Z" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" />
              {/* Protractor degree ticks */}
              {[0, 30, 45, 60, 90, 120, 135, 150, 180].map(deg => {
                const r = (deg * Math.PI) / 180;
                const tx1 = cx + Math.cos(r) * 105;
                const ty1 = cy - Math.sin(r) * 105;
                const tx2 = cx + Math.cos(r) * 115;
                const ty2 = cy - Math.sin(r) * 115;
                return (
                  <g key={deg}>
                    <line x1={tx1} y1={ty1} x2={tx2} y2={ty2} stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" />
                    <text x={cx + Math.cos(r) * 126} y={cy - Math.sin(r) * 126 + 4} fill="rgba(255,255,255,0.4)" fontSize="10" textAnchor="middle">
                      {deg}°
                    </text>
                  </g>
                );
              })}

              {/* Baseline Ray */}
              <line x1={cx} y1={cy} x2={cx + 120} y2={cy} stroke="#fff" strokeWidth="3" />
              {/* Rotating Ray */}
              <line x1={cx} y1={cy} x2={rayX} y2={rayY} stroke={currentTypeObj.color} strokeWidth="3.5" />
              {/* Angle Arc */}
              {angle === 90 ? (
                <path d={`M ${cx + 25} ${cy} L ${cx + 25} ${cy - 25} L ${cx} ${cy - 25}`} fill="none" stroke="var(--gold)" strokeWidth="2.5" />
              ) : (
                <path d={arcPath} fill="none" stroke={currentTypeObj.color} strokeWidth="2.5" />
              )}
              {/* Vertex dot */}
              <circle cx={cx} cy={cy} r="6" fill="var(--gold)" />
              <text x={cx - 15} y={cy + 18} fill="#fff" fontSize="12" fontWeight="bold">O</text>
            </svg>

            {/* Stepper buttons & slider */}
            <div style={{ width: '100%', maxWidth: 280, display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
              <input
                type="range"
                min="0"
                max="359"
                value={angle}
                onChange={handleSlider}
                style={{ width: '100%', accentColor: currentTypeObj.color, cursor: 'pointer' }}
                aria-label="Angle in degrees"
              />
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
                <Button size="sm" variant="outline" onClick={() => changeAngle(-15)}>-15°</Button>
                <Button size="sm" variant="outline" onClick={() => changeAngle(-5)}>-5°</Button>
                <Button size="sm" variant="outline" onClick={() => changeAngle(-1)}>-1°</Button>
                <Button size="sm" variant="outline" onClick={() => changeAngle(1)}>+1°</Button>
                <Button size="sm" variant="outline" onClick={() => changeAngle(5)}>+5°</Button>
                <Button size="sm" variant="outline" onClick={() => changeAngle(15)}>+15°</Button>
              </div>
            </div>
          </div>

          {/* Right: Live classification readout & badges */}
          <div style={{
            flex: 1, height: '100%', background: 'rgba(15,15,45,0.6)',
            borderRadius: 14, border: '1px solid rgba(255,255,255,0.1)',
            padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          }}>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                Current Angle
              </div>
              <div style={{ fontSize: '2.5rem', fontWeight: 900, color: currentTypeObj.color, margin: '2px 0 6px' }}>
                {angle}°
              </div>
              <div style={{
                display: 'inline-block', padding: '4px 12px', borderRadius: 999,
                background: `${currentTypeObj.color}22`, border: `1.5px solid ${currentTypeObj.color}`,
                color: currentTypeObj.color, fontWeight: 'bold', fontSize: '1.05rem', marginBottom: 12,
              }}>
                {currentTypeObj.label} ({currentTypeObj.range})
              </div>

              {/* Badges of explored types */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                {ANGLE_TYPES.map(t => {
                  const isDone = explored.has(t.id);
                  const isCurr = t.id === currentType;
                  return (
                    <div key={t.id} style={{
                      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      padding: '5px 10px', borderRadius: 8,
                      background: isCurr ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.03)',
                      border: isCurr ? `1px solid ${t.color}` : '1px solid transparent',
                      fontSize: '0.88rem',
                    }}>
                      <span style={{ color: isDone ? '#fff' : 'rgba(255,255,255,0.4)', fontWeight: isCurr ? 'bold' : 'normal' }}>
                        {t.label} ({t.range})
                      </span>
                      <span>{isDone ? '✅' : '⚪'}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div style={{ marginTop: 12 }}>
              <Button
                variant="primary"
                size="md"
                onClick={() => setShowQuiz(true)}
                disabled={!canProceedToQuiz}
                style={{ width: '100%' }}
              >
                {canProceedToQuiz ? 'Check Concept Mastery →' : `Explore ${4 - explored.size} more type(s)`}
              </Button>
            </div>
          </div>
        </div>
      ) : (
        /* Quiz Verification Screen */
        <div style={{
          flex: 1, background: 'rgba(15,15,45,0.7)', borderRadius: 14,
          border: '1px solid rgba(255,255,255,0.12)', padding: 24,
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', gap: 16,
        }}>
          <div style={{ fontSize: '2.5rem' }}>🎯</div>
          <h3 style={{ fontSize: '1.35rem', color: 'var(--gold)' }}>Surveyor Certification Check</h3>
          <p style={{ fontSize: '1.1rem', maxWidth: 440 }}>
            A traffic signal at Metro Junction is set to an angle of <strong>130°</strong>. What type of angle is it?
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, width: '100%', maxWidth: 420 }}>
            {ANGLE_TYPES.filter(t => t.id !== 'reflex').map(t => {
              let cls = 'option-btn';
              if (quizAnswered) {
                if (t.id === 'obtuse') cls += ' correct';
                else cls += ' disabled';
              }
              return (
                <button
                  key={t.id}
                  className={cls}
                  onClick={() => handleQuizAnswer(t.id)}
                  disabled={quizAnswered}
                >
                  {t.label} ({t.range})
                </button>
              );
            })}
          </div>

          {quizAnswered && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <Button variant="primary" size="lg" onClick={handleFinish}>
                Complete Station ✓
              </Button>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
