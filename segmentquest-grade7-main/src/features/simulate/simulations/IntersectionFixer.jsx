// src/features/simulate/simulations/IntersectionFixer.jsx
// Station C: Multi-Step / Composite Construction
// Guided 2-step angle solver chaining rules together (PRD §8.3 / TRD §7).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const SCENARIOS = [
  {
    title: 'Crossroads at 4th & Pine',
    desc: 'Two straight roads cross. Use the straight-line rule, then find the vertically opposite angle.',
    knownAngle: 65,
    step1: {
      prompt: 'Step 1: Find adjacent angle B on the straight road (180° rule):',
      correct: 115,
      options: ['115°', '125°', '90°', '65°'],
      equation: '180° − 65° = 115°',
    },
    step2: {
      prompt: 'Step 2: Find vertically opposite angle C (facing angle B):',
      correct: 115,
      options: ['115°', '65°', '180°', '90°'],
      equation: 'Vertical angles are equal: Angle C = Angle B = 115°',
    },
  },
  {
    title: 'Roundabout at Central Park',
    desc: 'Four streets meet at a 360° roundabout. Sum the known angles, then solve for missing angle x.',
    knownAngles: [110, 80, 90],
    step1: {
      prompt: 'Step 1: Sum the three known angles around the vertex:',
      correct: 280,
      options: ['280°', '270°', '360°', '190°'],
      equation: '110° + 80° + 90° = 280°',
    },
    step2: {
      prompt: 'Step 2: Subtract from 360° to find the missing angle x:',
      correct: 80,
      options: ['80°', '90°', '100°', '70°'],
      equation: '360° − 280° = 80°',
    },
  },
];

export default function IntersectionFixer({ onComplete, audioEnabled }) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [step, setStep] = useState(1); // 1 or 2
  const [selected1, setSelected1] = useState(null);
  const [selected2, setSelected2] = useState(null);
  const [roundComplete, setRoundComplete] = useState(false);

  const sc = SCENARIOS[sceneIdx];

  const handleStep1 = (opt) => {
    setSelected1(opt);
    const val = parseInt(opt, 10);
    if (val === sc.step1.correct) {
      if (audioEnabled) sounds.correct();
      setTimeout(() => setStep(2), 400);
    } else {
      if (audioEnabled) sounds.wrong();
    }
  };

  const handleStep2 = (opt) => {
    setSelected2(opt);
    const val = parseInt(opt, 10);
    if (val === sc.step2.correct) {
      if (audioEnabled) sounds.correct();
      setRoundComplete(true);
    } else {
      if (audioEnabled) sounds.wrong();
    }
  };

  const nextRound = () => {
    const next = sceneIdx + 1;
    if (next >= SCENARIOS.length) {
      onComplete?.(3);
      return;
    }
    setSceneIdx(next);
    setStep(1);
    setSelected1(null);
    setSelected2(null);
    setRoundComplete(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0, gap: 10, overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        padding: '10px 16px', borderRadius: 14, fontSize: '1rem',
        background: 'rgba(171,71,188,0.12)', border: '1px solid rgba(171,71,188,0.3)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <strong style={{ color: 'var(--gold)', fontSize: '1.1rem', marginRight: 8 }}>
            Station C: Fix the Intersection
          </strong>
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>
            Mission {sceneIdx + 1}/2: {sc.title}
          </span>
        </div>
        <div style={{ fontSize: '0.9rem', color: '#ab47bc', fontWeight: 'bold' }}>
          Step {step}/2
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0, alignItems: 'center' }}>
        {/* Left: Diagram */}
        <div style={{
          flex: 1.1, height: '100%', background: 'rgba(15,15,45,0.6)',
          borderRadius: 14, border: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: 12,
        }}>
          {sceneIdx === 0 ? (
            <svg width="280" height="200" viewBox="0 0 280 200">
              <line x1="30" y1="150" x2="250" y2="50" stroke="#fff" strokeWidth="3" />
              <line x1="30" y1="50" x2="250" y2="150" stroke="#fff" strokeWidth="3" />
              <circle cx="140" cy="100" r="5" fill="var(--gold)" />

              {/* Angles */}
              <text x="140" y="65" fill="var(--gold)" fontSize="14" fontWeight="bold" textAnchor="middle">65°</text>
              <text x="210" y="105" fill="#29b6f6" fontSize="14" fontWeight="bold">
                {step > 1 ? '115°' : 'B = ?'}
              </text>
              <text x="70" y="105" fill="#ab47bc" fontSize="14" fontWeight="bold">
                {roundComplete ? '115°' : 'C = ?'}
              </text>
            </svg>
          ) : (
            <svg width="280" height="200" viewBox="0 0 280 200">
              <circle cx="140" cy="100" r="60" fill="none" stroke="rgba(255,255,255,0.15)" strokeDasharray="3 3" />
              <line x1="140" y1="100" x2="200" y2="100" stroke="#fff" strokeWidth="2.5" />
              <line x1="140" y1="100" x2="140" y2="40" stroke="#fff" strokeWidth="2.5" />
              <line x1="140" y1="100" x2="80" y2="80" stroke="#fff" strokeWidth="2.5" />
              <line x1="140" y1="100" x2="120" y2="160" stroke="#fff" strokeWidth="2.5" />
              <circle cx="140" cy="100" r="5" fill="var(--gold)" />

              <text x="165" y="75" fill="var(--gold)" fontSize="12" fontWeight="bold">90°</text>
              <text x="105" y="65" fill="#29b6f6" fontSize="12" fontWeight="bold">110°</text>
              <text x="95" y="125" fill="#66bb6a" fontSize="12" fontWeight="bold">80°</text>
              <text x="160" y="140" fill="#ab47bc" fontSize="13" fontWeight="bold">
                {roundComplete ? '80°' : 'x = ?'}
              </text>
            </svg>
          )}

          <div style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', textAlign: 'center', marginTop: 8 }}>
            {sc.desc}
          </div>
        </div>

        {/* Right: Step Guidance & Equation Builder */}
        <div style={{
          flex: 1.1, height: '100%', background: 'rgba(15,15,45,0.6)',
          borderRadius: 14, border: '1px solid rgba(255,255,255,0.1)',
          padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        }}>
          <div>
            {/* Step 1 Block */}
            <div style={{
              padding: '10px 12px', borderRadius: 10, marginBottom: 12,
              background: step === 1 ? 'rgba(255,255,255,0.06)' : 'rgba(255,255,255,0.02)',
              border: step === 1 ? '1px solid #ab47bc' : '1px solid transparent',
            }}>
              <div style={{ fontSize: '0.92rem', fontWeight: 'bold', marginBottom: 8, color: '#fff' }}>
                {sc.step1.prompt}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                {sc.step1.options.map(opt => {
                  let cls = 'option-btn';
                  if (selected1 === opt) {
                    cls += parseInt(opt, 10) === sc.step1.correct ? ' correct' : ' wrong';
                  } else if (step > 1 && parseInt(opt, 10) === sc.step1.correct) {
                    cls += ' correct';
                  }
                  return (
                    <button
                      key={opt}
                      className={cls}
                      onClick={() => handleStep1(opt)}
                      disabled={step > 1}
                      style={{ padding: '6px 10px', fontSize: '0.95rem' }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {step > 1 && (
                <div style={{ fontSize: '0.82rem', color: 'var(--green)', marginTop: 6 }}>
                  ✓ {sc.step1.equation}
                </div>
              )}
            </div>

            {/* Step 2 Block */}
            {step >= 2 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  padding: '10px 12px', borderRadius: 10,
                  background: 'rgba(255,255,255,0.06)', border: '1px solid var(--gold)',
                }}
              >
                <div style={{ fontSize: '0.92rem', fontWeight: 'bold', marginBottom: 8, color: '#fff' }}>
                  {sc.step2.prompt}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  {sc.step2.options.map(opt => {
                    let cls = 'option-btn';
                    if (selected2 === opt) {
                      cls += parseInt(opt, 10) === sc.step2.correct ? ' correct' : ' wrong';
                    }
                    return (
                      <button
                        key={opt}
                        className={cls}
                        onClick={() => handleStep2(opt)}
                        disabled={roundComplete}
                        style={{ padding: '6px 10px', fontSize: '0.95rem' }}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {roundComplete && (
                  <div style={{ fontSize: '0.82rem', color: 'var(--green)', marginTop: 6 }}>
                    ✓ {sc.step2.equation}
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {roundComplete && (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <Button variant="primary" size="md" onClick={nextRound} style={{ width: '100%' }}>
                {sceneIdx + 1 < SCENARIOS.length ? 'Next Intersection →' : 'Complete Station ✓'}
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
