// src/features/simulate/simulations/BlueprintReview.jsx
// Station D: Error-Detective
// Student identifies and corrects the classic geometric misconception:
// Confusing vertically opposite angles with supplementary angles (PRD §8.3 / §14).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const CASES = [
  {
    title: 'Surveyor Field Note #104: North Crossing',
    scenario: 'Two straight roads cross at North Crossing. Given Angle A = 70°, find adjacent Angle B on the straight road.',
    steps: [
      { num: 1, text: 'Road 1 and Road 2 are straight lines meeting at vertex O.' },
      { num: 2, text: 'Angle A = 70° is measured on Road 1.' },
      { num: 3, text: 'Angle A and Angle B are adjacent, so Angle B = 70° (angles are equal).', isError: true },
      { num: 4, text: 'Conclusion: Angle B = 70°.' },
    ],
    errorLine: 3,
    correctionPrompt: 'Why is Step 3 incorrect, and what is the true measure of Angle B?',
    options: [
      { text: 'Angle B = 180° − 70° = 110° (adjacent angles on a straight line sum to 180°)', correct: true },
      { text: 'Angle B = 90° − 70° = 20° (angles on a line sum to 90°)', correct: false },
      { text: 'Angle B = 360° − 70° = 290° (angles on a line sum to 360°)', correct: false },
    ],
    explanation: 'Adjacent angles on a straight line are supplementary (sum to 180°), NOT equal. Only vertically opposite angles are equal!',
  },
  {
    title: 'Surveyor Field Note #209: West Junction',
    scenario: 'Two straight avenues cross. Given Angle 1 = 50°, find vertically opposite Angle D.',
    steps: [
      { num: 1, text: 'Avenues cross at vertex P, forming opposite pairs.' },
      { num: 2, text: 'Angle 1 measures 50°.' },
      { num: 3, text: 'Angle D is vertically opposite to Angle 1, so Angle D = 180° − 50° = 130°.', isError: true },
      { num: 4, text: 'Conclusion: Angle D = 130°.' },
    ],
    errorLine: 3,
    correctionPrompt: 'Why is Step 3 incorrect, and what is the true measure of Angle D?',
    options: [
      { text: 'Angle D = 50° directly, because vertically opposite angles are always equal!', correct: true },
      { text: 'Angle D = 90° − 50° = 40° because opposite angles are complementary.', correct: false },
      { text: 'Angle D = 360° − 50° = 310° because opposite angles sum to 360°.', correct: false },
    ],
    explanation: 'Vertically opposite angles facing each other are EQUAL. You do not subtract from 180° — that rule is only for angles on a straight line!',
  },
];

export default function BlueprintReview({ onComplete, audioEnabled }) {
  const [caseIdx, setCaseIdx] = useState(0);
  const [selectedLine, setSelectedLine] = useState(null);
  const [foundError, setFoundError] = useState(false);
  const [selectedCorrection, setSelectedCorrection] = useState(null);
  const [resolved, setResolved] = useState(false);

  const currentCase = CASES[caseIdx];

  const handleLineClick = (stepNum) => {
    if (foundError) return;
    setSelectedLine(stepNum);
    if (stepNum === currentCase.errorLine) {
      if (audioEnabled) sounds.correct();
      setFoundError(true);
    } else {
      if (audioEnabled) sounds.wrong();
    }
  };

  const handleCorrection = (opt) => {
    if (resolved) return;
    setSelectedCorrection(opt.text);
    if (opt.correct) {
      if (audioEnabled) sounds.correct();
      setResolved(true);
    } else {
      if (audioEnabled) sounds.wrong();
    }
  };

  const nextCase = () => {
    const next = caseIdx + 1;
    if (next >= CASES.length) {
      onComplete?.(3);
      return;
    }
    setCaseIdx(next);
    setSelectedLine(null);
    setFoundError(false);
    setSelectedCorrection(null);
    setResolved(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0, gap: 10, overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        padding: '10px 16px', borderRadius: 14, fontSize: '1rem',
        background: 'rgba(102,187,106,0.12)', border: '1px solid rgba(102,187,106,0.3)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <strong style={{ color: 'var(--gold)', fontSize: '1.1rem', marginRight: 8 }}>
            Station D: Blueprint Review (Error-Detective)
          </strong>
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>
            Case {caseIdx + 1}/2: {currentCase.title}
          </span>
        </div>
        <div style={{ fontSize: '0.9rem', color: '#66bb6a', fontWeight: 'bold' }}>
          {foundError ? 'Step 2: Correct Error' : 'Step 1: Tap the Flawed Step'}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0, alignItems: 'center' }}>
        {/* Left: Surveyor's Log with clickable lines */}
        <div style={{
          flex: 1.2, height: '100%', background: 'rgba(15,15,45,0.6)',
          borderRadius: 14, border: '1px solid rgba(255,255,255,0.1)',
          padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', marginBottom: 4 }}>
              Surveyor Calculation Log
            </div>
            <div style={{ fontSize: '0.95rem', color: 'var(--gold)', marginBottom: 12 }}>
              {currentCase.scenario}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {currentCase.steps.map(s => {
                const isSelected = selectedLine === s.num;
                const isWrongSelection = isSelected && !s.isError;
                const isCorrectError = isSelected && s.isError;

                let border = '1px solid rgba(255,255,255,0.1)';
                let bg = 'rgba(255,255,255,0.03)';
                if (isCorrectError) {
                  border = '1.5px solid var(--red)';
                  bg = 'rgba(239,83,80,0.18)';
                } else if (isWrongSelection) {
                  border = '1px solid rgba(255,255,255,0.3)';
                  bg = 'rgba(255,255,255,0.08)';
                }

                return (
                  <div
                    key={s.num}
                    onClick={() => handleLineClick(s.num)}
                    style={{
                      padding: '10px 14px', borderRadius: 8,
                      border, background: bg,
                      cursor: foundError ? 'default' : 'pointer',
                      display: 'flex', alignItems: 'center', gap: 10,
                      transition: 'all 0.2s ease',
                    }}
                  >
                    <span style={{
                      width: 24, height: 24, borderRadius: '50%',
                      background: isCorrectError ? 'var(--red)' : 'rgba(255,255,255,0.1)',
                      color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.85rem', fontWeight: 'bold', flexShrink: 0,
                    }}>
                      {s.num}
                    </span>
                    <span style={{ fontSize: '0.92rem', color: '#fff' }}>
                      {s.text}
                    </span>
                    {isCorrectError && <span style={{ marginLeft: 'auto', fontSize: '1.2rem' }}>⚠️</span>}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.6)', marginTop: 8 }}>
            {!foundError
              ? '🔍 Tap on the calculation step where the surveyor made a mathematical mistake.'
              : '⚠️ Error located in Step ' + currentCase.errorLine + '! Now select the proper correction.'}
          </div>
        </div>

        {/* Right: Correction Selection */}
        <div style={{
          flex: 1, height: '100%', background: 'rgba(15,15,45,0.6)',
          borderRadius: 14, border: '1px solid rgba(255,255,255,0.1)',
          padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', marginBottom: 4 }}>
              Blueprint Fix
            </div>
            <div style={{ fontSize: '1rem', fontWeight: 'bold', color: '#fff', marginBottom: 12 }}>
              {currentCase.correctionPrompt}
            </div>

            {foundError ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {currentCase.options.map(opt => {
                  let cls = 'option-btn';
                  if (selectedCorrection === opt.text) {
                    cls += opt.correct ? ' correct' : ' wrong';
                  } else if (resolved && opt.correct) {
                    cls += ' correct';
                  }
                  return (
                    <button
                      key={opt.text}
                      className={cls}
                      onClick={() => handleCorrection(opt)}
                      disabled={resolved}
                      style={{ textAlign: 'left', fontSize: '0.88rem', padding: '10px 12px', lineHeight: 1.35 }}
                    >
                      {opt.text}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div style={{
                padding: '20px', borderRadius: 10, background: 'rgba(255,255,255,0.03)',
                border: '1px dashed rgba(255,255,255,0.15)', textAlign: 'center', color: 'rgba(255,255,255,0.5)',
              }}>
                Identify the error in the left panel to unlock the correction blueprint.
              </div>
            )}

            {resolved && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  marginTop: 12, padding: '10px 12px', borderRadius: 8,
                  background: 'rgba(76,175,80,0.15)', border: '1px solid var(--green)',
                  fontSize: '0.86rem', color: 'rgba(255,255,255,0.9)', lineHeight: 1.4,
                }}
              >
                💡 {currentCase.explanation}
              </motion.div>
            )}
          </div>

          {resolved && (
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
              <Button variant="primary" size="md" onClick={nextCase} style={{ width: '100%' }}>
                {caseIdx + 1 < CASES.length ? 'Next Case →' : 'Complete Station ✓'}
              </Button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
