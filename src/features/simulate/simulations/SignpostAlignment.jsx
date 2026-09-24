// src/features/simulate/simulations/SignpostAlignment.jsx
// Station B: Build-to-Target Challenge
// Rotate a street signpost to match target bearing angles across 3 rounds.
// Tolerance band: within ±2° is a direct hit! Steppers + slider provided.
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = [
  { target: 65, street: 'Harbor Way', hint: 'Acute bearing towards the port' },
  { target: 120, street: 'Civic Boulevard', hint: 'Obtuse bearing towards city hall' },
  { target: 90, street: 'Metro Avenue', hint: 'Perpendicular right-angle bearing' },
];

export default function SignpostAlignment({ onComplete, audioEnabled }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [currentAngle, setCurrentAngle] = useState(20);
  const [locked, setLocked] = useState(false);
  const [score, setScore] = useState(0);

  const round = ROUNDS[roundIdx];
  const diff = Math.abs(currentAngle - round.target);
  const isDirectHit = diff <= 2;
  const isClose = diff <= 8;

  const changeAngle = (delta) => {
    if (locked) return;
    if (audioEnabled) sounds.click();
    setCurrentAngle(prev => Math.max(0, Math.min(180, prev + delta)));
  };

  const handleSlider = (e) => {
    if (locked) return;
    setCurrentAngle(parseInt(e.target.value, 10));
  };

  const handleConfirm = () => {
    if (locked) return;
    if (isDirectHit) {
      if (audioEnabled) sounds.correct();
      setLocked(true);
      setScore(s => s + 1);
    } else {
      if (audioEnabled) sounds.wrong();
    }
  };

  const handleNextRound = () => {
    const next = roundIdx + 1;
    if (next >= ROUNDS.length) {
      onComplete?.(3);
      return;
    }
    setRoundIdx(next);
    setCurrentAngle(25);
    setLocked(false);
  };

  // SVG representation
  const cx = 150;
  const cy = 135;
  const rad = (currentAngle * Math.PI) / 180;
  const postLen = 100;
  const postX = cx + Math.cos(rad) * postLen;
  const postY = cy - Math.sin(rad) * postLen;

  // Target indicator
  const targetRad = (round.target * Math.PI) / 180;
  const targetX = cx + Math.cos(targetRad) * postLen;
  const targetY = cy - Math.sin(targetRad) * postLen;

  const statusColor = isDirectHit ? 'var(--green)' : isClose ? 'var(--gold)' : '#29b6f6';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0, gap: 10, overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        padding: '10px 16px', borderRadius: 14, fontSize: '1rem',
        background: 'rgba(41,182,246,0.12)', border: '1px solid rgba(41,182,246,0.3)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <strong style={{ color: 'var(--gold)', fontSize: '1.1rem', marginRight: 8 }}>
            Station B: Signpost Alignment
          </strong>
          <span style={{ color: 'rgba(255,255,255,0.8)' }}>
            Round {roundIdx + 1}/3: Align the signpost for <strong>{round.street}</strong>
          </span>
        </div>
        <div style={{ fontSize: '0.9rem', color: '#29b6f6', fontWeight: 'bold' }}>
          Target: {round.target}° (±2° tolerance)
        </div>
      </div>

      <div style={{ display: 'flex', gap: 16, flex: 1, minHeight: 0, alignItems: 'center' }}>
        {/* Left: SVG Canvas */}
        <div style={{
          flex: 1.2, height: '100%', background: 'rgba(15,15,45,0.6)',
          borderRadius: 14, border: '1px solid rgba(255,255,255,0.1)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: 12,
        }}>
          <svg width="300" height="210" viewBox="0 0 300 210">
            {/* Ground / Baseline */}
            <line x1="30" y1={cy} x2="270" y2={cy} stroke="rgba(255,255,255,0.3)" strokeWidth="3" />

            {/* Target outline ray (faded) */}
            <line
              x1={cx}
              y1={cy}
              x2={targetX}
              y2={targetY}
              stroke="var(--gold)"
              strokeWidth="2.5"
              strokeDasharray="4 4"
            />
            {/* Target tolerance sector */}
            <circle cx={targetX} cy={targetY} r="10" fill="none" stroke="var(--gold)" strokeWidth="1.5" />

            {/* Current rotating signpost */}
            <line x1={cx} y1={cy} x2={postX} y2={postY} stroke={statusColor} strokeWidth="4.5" />
            <circle cx={postX} cy={postY} r="7" fill={statusColor} />

            {/* Street Sign plaque attached to the post */}
            <g transform={`translate(${postX}, ${postY}) rotate(${-currentAngle + 90})`}>
              <rect x="-30" y="-14" width="60" height="20" rx="4" fill="#0d47a1" stroke="#fff" strokeWidth="1" />
              <text x="0" y="0" fill="#fff" fontSize="9" fontWeight="bold" textAnchor="middle" dominantBaseline="middle">
                {round.street.slice(0, 10)}
              </text>
            </g>

            {/* Center Pivot Point */}
            <circle cx={cx} cy={cy} r="7" fill="#fff" stroke="#000" strokeWidth="2" />
            <text x={cx - 5} y={cy + 18} fill="rgba(255,255,255,0.6)" fontSize="11">O</text>
          </svg>

          {/* Stepper controls */}
          <div style={{ width: '100%', maxWidth: 280, display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'center' }}>
            <input
              type="range"
              min="0"
              max="180"
              value={currentAngle}
              onChange={handleSlider}
              disabled={locked}
              style={{ width: '100%', accentColor: statusColor, cursor: locked ? 'default' : 'pointer' }}
              aria-label="Angle in degrees"
            />
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }}>
              <Button size="sm" variant="outline" onClick={() => changeAngle(-10)} disabled={locked}>-10°</Button>
              <Button size="sm" variant="outline" onClick={() => changeAngle(-5)} disabled={locked}>-5°</Button>
              <Button size="sm" variant="outline" onClick={() => changeAngle(-1)} disabled={locked}>-1°</Button>
              <Button size="sm" variant="outline" onClick={() => changeAngle(1)} disabled={locked}>+1°</Button>
              <Button size="sm" variant="outline" onClick={() => changeAngle(5)} disabled={locked}>+5°</Button>
              <Button size="sm" variant="outline" onClick={() => changeAngle(10)} disabled={locked}>+10°</Button>
            </div>
          </div>
        </div>

        {/* Right: Readout & Lock In */}
        <div style={{
          flex: 1, height: '100%', background: 'rgba(15,15,45,0.6)',
          borderRadius: 14, border: '1px solid rgba(255,255,255,0.1)',
          padding: 16, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
        }}>
          <div>
            <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase' }}>
              Current Bearing
            </div>
            <div style={{ fontSize: '2.4rem', fontWeight: 900, color: statusColor, margin: '2px 0' }}>
              {currentAngle}°
            </div>
            <div style={{ fontSize: '0.95rem', color: 'var(--gold)', marginBottom: 12 }}>
              Target: {round.target}° · {round.hint}
            </div>

            <div style={{
              padding: '10px 14px', borderRadius: 10,
              background: isDirectHit ? 'rgba(76,175,80,0.15)' : 'rgba(255,255,255,0.04)',
              border: `1px solid ${isDirectHit ? 'var(--green)' : 'rgba(255,255,255,0.1)'}`,
              fontSize: '0.92rem', lineHeight: 1.4,
            }}>
              {isDirectHit
                ? '🎯 Perfect alignment! Within ±2° tolerance.'
                : isClose
                ? '⚡ Getting very close! Fine-tune with ±1° buttons.'
                : 'Rotate the signpost towards the dashed target bearing.'}
            </div>
          </div>

          <div>
            {!locked ? (
              <Button
                variant={isDirectHit ? 'primary' : 'outline'}
                size="md"
                onClick={handleConfirm}
                disabled={!isDirectHit}
                style={{ width: '100%' }}
              >
                {isDirectHit ? 'Lock In Alignment 📌' : `Off by ${diff}° (Need ±2°)`}
              </Button>
            ) : (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                <Button variant="primary" size="md" onClick={handleNextRound} style={{ width: '100%' }}>
                  {roundIdx + 1 < ROUNDS.length ? 'Next Street →' : 'Complete Station ✓'}
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
