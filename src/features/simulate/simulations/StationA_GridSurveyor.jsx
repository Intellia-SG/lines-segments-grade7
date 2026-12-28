// src/features/simulate/simulations/StationA_GridSurveyor.jsx
// Station A (Aligned with Story Part A): Metro Grid & Signpost Lab
// 1. Real-World Image Hotspot Selection: Tap Line, Line Segment, Ray, and Vertex directly on Metro Junction Plaza image.
// 2. Field Measurement Workbench: Segment addition (AB + BC = AC) + Live Protractor Signal Alignment.
import React, { useState } from 'react';
import { playClickSound, playCorrectChime, playWrongTone, narrate } from '../../../utils/audio.js';
import { classifyAngle } from '../../../utils/lineSegmentsMath.js';

const HOTSPOTS = [
  {
    id: 'segment',
    name: 'Pedestrian Crosswalk (AB)',
    short: 'Line Segment AB',
    x: 35,
    y: 71,
    prompt: 'Tap the feature on the plaza image that is a Line Segment (two fixed endpoints between bollards).',
    successMsg: 'Correct! The crosswalk starts at bollard A and stops at bollard B — two fixed endpoints make a Line Segment!',
    wrongHint: 'Look for a bounded path connecting two glowing bollard posts with clear start and stop endpoints.',
    color: '#facc15',
  },
  {
    id: 'line',
    name: 'Double-Track Metro Rail',
    short: 'Line MN',
    x: 24,
    y: 25,
    prompt: 'Tap the feature on the plaza image that models a Line (extending endlessly in both directions).',
    successMsg: 'Spot on! The straight Metro Rail runs right across the plaza in both directions like an infinite Line!',
    wrongHint: 'Look for the straight rail tracks continuing off both sides of the plaza.',
    color: '#38bdf8',
  },
  {
    id: 'ray',
    name: 'Beacon Pad & Bus Corridor',
    short: 'Ray PQ',
    x: 72,
    y: 74,
    prompt: 'Tap the feature that models a Ray (starts at one glowing beacon point and shoots outward one way).',
    successMsg: 'Nice eye! The bus corridor starts at the glowing beacon pad P and extends outward in one direction — a Ray!',
    wrongHint: 'Look for the circular glowing beacon pad in the bottom-right launching a one-way lane.',
    color: '#4ade80',
  },
  {
    id: 'vertex',
    name: 'Traffic Signal Pivot Joint',
    short: 'Vertex V',
    x: 78,
    y: 26,
    prompt: 'Tap the feature that models a Vertex (the common pivot point where two signal arms meet to form an angle).',
    successMsg: 'Great catch! Two steel arms meet at the glowing pivot joint V — that common meeting point is a Vertex!',
    wrongHint: 'Look at the tall traffic signal mast in the top-right where the horizontal arm meets the vertical pole.',
    color: '#c084fc',
  },
];

const ANGLE_BADGES = {
  acute: { label: 'Acute (< 90°)', color: '#38bdf8' },
  right: { label: 'Right (= 90°)', color: '#facc15' },
  obtuse: { label: 'Obtuse (90°–180°)', color: '#c084fc' },
  straight: { label: 'Straight (= 180°)', color: '#22d3ee' },
  reflex: { label: 'Reflex (> 180°)', color: '#f43f5e' },
  zero: { label: 'Zero (0°)', color: '#94a3b8' },
  full: { label: 'Full Turn (360°)', color: '#4ade80' },
};

export default function StationA_GridSurveyor({ onComplete, audioEnabled = true }) {
  const [tab, setTab] = useState('spot'); // 'spot' | 'measure'
  const [foundIds, setFoundIds] = useState([]);
  const [activePromptIdx, setActivePromptIdx] = useState(0);
  const [spotFeedback, setSpotFeedback] = useState({
    type: 'info',
    text: HOTSPOTS[0].prompt,
  });

  // Step 2: Block Length & Signal Protractor
  const [bcGuess, setBcGuess] = useState(30); // Target: AC=85, AB=35 => BC=50
  const [bcLocked, setBcLocked] = useState(false);

  const [signalAngle, setSignalAngle] = useState(45); // Target: 125° Obtuse (±2°)
  const [angleLocked, setAngleLocked] = useState(false);
  const [stationDone, setStationDone] = useState(false);

  const targetHotspot = HOTSPOTS[activePromptIdx] || null;
  const allSpotted = foundIds.length === HOTSPOTS.length;

  const handleHotspotClick = (spot) => {
    if (allSpotted || !targetHotspot) return;

    if (spot.id === targetHotspot.id) {
      playCorrectChime();
      const nextFound = Array.from(new Set([...foundIds, spot.id]));
      setFoundIds(nextFound);

      if (nextFound.length < HOTSPOTS.length) {
        const nextIdx = activePromptIdx + 1;
        setActivePromptIdx(nextIdx);
        setSpotFeedback({
          type: 'success',
          text: `${spot.successMsg} Next: ${HOTSPOTS[nextIdx].prompt}`,
        });
        if (audioEnabled) {
          narrate(["That's exactly right! Well done!"], true);
        }
      } else {
        setSpotFeedback({
          type: 'success',
          text: 'All 4 geometric features mapped on Metro Junction Plaza! Now open Step 2: Field Measurements.',
        });
        if (audioEnabled) {
          narrate(["Excellent geometric precision! You found it!"], true);
        }
      }
    } else {
      playWrongTone();
      setSpotFeedback({
        type: 'warn',
        text: `You tapped ${spot.name}. ${targetHotspot.wrongHint}`,
      });
    }
  };

  const handleCheckBC = () => {
    playClickSound();
    if (bcGuess === 50) {
      playCorrectChime();
      setBcLocked(true);
      if (audioEnabled) {
        narrate(["Brilliant! Keep going, surveyor!"], true);
      }
    } else {
      playWrongTone();
    }
  };

  const angleDiff = Math.abs(signalAngle - 125);
  const isAngleTarget = angleDiff <= 2;

  const handleLockAngle = () => {
    playClickSound();
    if (isAngleTarget) {
      playCorrectChime();
      setAngleLocked(true);
      if (audioEnabled) {
        narrate(["Excellent geometric precision! You found it!"], true);
      }
    } else {
      playWrongTone();
    }
  };

  const bothStep2Done = bcLocked && angleLocked;
  const canComplete = allSpotted && bothStep2Done;

  // Protractor SVG math
  const cx = 130;
  const cy = 112;
  const rLen = 78;
  const rad = (signalAngle * Math.PI) / 180;
  const rayX = cx + Math.cos(rad) * rLen;
  const rayY = cy - Math.sin(rad) * rLen;
  const arcR = 28;
  const arcX = cx + Math.cos(rad) * arcR;
  const arcY = cy - Math.sin(rad) * arcR;
  const largeArc = signalAngle > 180 ? 1 : 0;
  const arcPath =
    signalAngle === 0
      ? ''
      : signalAngle >= 360
      ? `M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 1 0 ${cx + arcR - 0.1} ${cy}`
      : `M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${largeArc} 0 ${arcX} ${arcY}`;
  const angleClass = ANGLE_BADGES[classifyAngle(signalAngle)] || ANGLE_BADGES.acute;

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto md:overflow-hidden pr-0.5">
      {/* Sub-Step Selector Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3 py-2 shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playClickSound();
              setTab('spot');
            }}
            className={`px-3 py-1 rounded-xl text-xs font-display font-black border transition cursor-pointer flex items-center gap-1.5 ${
              tab === 'spot'
                ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 shadow-md'
                : 'bg-white/5 border-white/15 text-slate-300 hover:border-cyan-400/40'
            }`}
          >
            <span>🗺️ Step 1: Spot on Plaza Image</span>
            <span className="bg-black/40 px-1.5 py-0.5 rounded-md text-[10px]">
              {foundIds.length}/4 {allSpotted ? '✓' : ''}
            </span>
          </button>

          <button
            onClick={() => {
              playClickSound();
              setTab('measure');
            }}
            className={`px-3 py-1 rounded-xl text-xs font-display font-black border transition cursor-pointer flex items-center gap-1.5 ${
              tab === 'measure'
                ? 'bg-amber-500/25 border-amber-400 text-amber-200 shadow-md'
                : 'bg-white/5 border-white/15 text-slate-300 hover:border-amber-400/40'
            }`}
          >
            <span>📐 Step 2: Block & Angle Check</span>
            <span className="bg-black/40 px-1.5 py-0.5 rounded-md text-[10px]">
              {(bcLocked ? 1 : 0) + (angleLocked ? 1 : 0)}/2 {bothStep2Done ? '✓' : ''}
            </span>
          </button>
        </div>

        <div className="text-[11px] font-bold text-slate-300">
          {canComplete ? (
            <span className="text-emerald-300 font-black">✓ All Station A Tasks Complete!</span>
          ) : (
            <span>Complete Step 1 (4 spots) & Step 2 (2 checks)</span>
          )}
        </div>
      </div>

      {/* TAB 1: REAL-WORLD IMAGE HOTSPOT SELECTION */}
      {tab === 'spot' && (
        <div className="flex-1 min-h-0 flex flex-col justify-between gap-2 overflow-hidden">
          {/* Prompt Banner */}
          <div
            className={`rounded-xl px-3 py-2 border text-xs sm:text-sm font-bold flex items-center justify-between gap-2 shrink-0 ${
              spotFeedback.type === 'success'
                ? 'bg-emerald-950/75 border-emerald-400/60 text-emerald-200'
                : spotFeedback.type === 'warn'
                ? 'bg-rose-950/75 border-rose-400/60 text-rose-200'
                : 'bg-[#1a103c] border-cyan-400/40 text-cyan-100'
            }`}
          >
            <span className="leading-snug">
              {spotFeedback.type === 'info' ? '🔍 ' : spotFeedback.type === 'success' ? '✅ ' : '💡 '}
              {spotFeedback.text}
            </span>
            {allSpotted && (
              <button
                onClick={() => {
                  playClickSound();
                  setTab('measure');
                }}
                className="btn-gold text-xs px-3.5 py-1 rounded-full shrink-0 cursor-pointer"
              >
                Next: Step 2 →
              </button>
            )}
          </div>

          {/* Interactive Real-World Image Container */}
          <div className="relative flex-1 min-h-0 w-full flex items-center justify-center bg-[#0b041c] border-2 border-purple-400/35 rounded-2xl overflow-hidden p-1.5">
            <div className="relative h-full max-h-full aspect-video max-w-full rounded-xl overflow-hidden shadow-2xl">
              <img
                src="/assets/sim/sim_station_a.jpg"
                alt="Metro Junction Plaza aerial view for selecting Line, Line Segment, Ray, and Vertex"
                className="w-full h-full object-cover select-none pointer-events-none"
              />

              {/* Crisp Vector Geometric Overlay (Ray arrow + discovered geometry highlights) */}
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <defs>
                  <marker id="sim-a-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#4ade80" />
                  </marker>
                  <marker id="sim-a-line-arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8" />
                  </marker>
                </defs>

                {/* Always show clean outward Ray indicator from Beacon Pad P toward bottom-right */}
                <circle cx="66" cy="70" r="1.4" fill="#4ade80" stroke="#0c0424" strokeWidth="0.4" />
                <line
                  x1="66"
                  y1="70"
                  x2="92"
                  y2="92"
                  stroke="#4ade80"
                  strokeWidth="0.9"
                  strokeDasharray="2 1.2"
                  markerEnd="url(#sim-a-arrow)"
                  opacity={foundIds.includes('ray') ? 1 : 0.75}
                />

                {/* Discovered Line overlay */}
                {foundIds.includes('line') && (
                  <line
                    x1="2"
                    y1="48"
                    x2="56"
                    y2="2"
                    stroke="#38bdf8"
                    strokeWidth="1.2"
                    markerStart="url(#sim-a-line-arrow)"
                    markerEnd="url(#sim-a-line-arrow)"
                  />
                )}

                {/* Discovered Segment overlay */}
                {foundIds.includes('segment') && (
                  <g>
                    <line x1="27" y1="54" x2="50" y2="75" stroke="#facc15" strokeWidth="1.4" />
                    <circle cx="27" cy="54" r="1.6" fill="#facc15" />
                    <circle cx="50" cy="75" r="1.6" fill="#facc15" />
                  </g>
                )}

                {/* Discovered Vertex overlay */}
                {foundIds.includes('vertex') && (
                  <g>
                    <line x1="78" y1="26" x2="60" y2="12" stroke="#c084fc" strokeWidth="1.1" />
                    <line x1="78" y1="26" x2="78" y2="56" stroke="#c084fc" strokeWidth="1.1" />
                    <circle cx="78" cy="26" r="2.1" fill="#c084fc" />
                  </g>
                )}
              </svg>

              {/* Clickable Hotspot Target Pins */}
              {HOTSPOTS.map((spot, idx) => {
                const isFound = foundIds.includes(spot.id);
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => handleHotspotClick(spot)}
                    style={{
                      left: `${spot.x}%`,
                      top: `${spot.y}%`,
                      borderColor: spot.color,
                    }}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full px-2.5 py-1 border-2 font-display font-black text-[11px] sm:text-xs shadow-xl transition-all duration-200 cursor-pointer flex items-center gap-1 ${
                      isFound
                        ? 'bg-emerald-950/90 text-emerald-200 scale-105'
                        : 'bg-[#14082c]/90 text-white hover:scale-110 animate-pulse'
                    }`}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: spot.color }}
                    />
                    <span>{isFound ? `✓ ${spot.short}` : `Spot #${idx + 1}`}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4-Item Status Strip */}
          <div className="grid grid-cols-4 gap-1.5 shrink-0">
            {HOTSPOTS.map((spot) => {
              const isFound = foundIds.includes(spot.id);
              const isCurrent = targetHotspot?.id === spot.id && !allSpotted;
              return (
                <div
                  key={spot.id}
                  className={`rounded-xl px-2 py-1 border text-[11px] font-bold flex items-center justify-between ${
                    isFound
                      ? 'bg-emerald-950/60 border-emerald-400/50 text-emerald-200'
                      : isCurrent
                      ? 'bg-amber-950/50 border-amber-400/60 text-amber-200'
                      : 'bg-white/5 border-white/10 text-slate-400'
                  }`}
                >
                  <span className="truncate">{spot.short}</span>
                  <span>{isFound ? '✅' : isCurrent ? '🎯' : '○'}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: FIELD MEASUREMENTS (SEGMENT ADDITION + LIVE PROTRACTOR) */}
      {tab === 'measure' && (
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-2.5 overflow-y-auto md:overflow-hidden">
          {/* Left Card: Block Length Segment Addition (AB + BC = AC) */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col justify-between gap-2">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-display font-black text-amber-300 uppercase">
                  📏 2A: Metro Walk Length (AB + BC = AC)
                </span>
                {bcLocked && (
                  <span className="text-[11px] font-black text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-400/50">
                    ✓ Verified
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-200 font-semibold leading-snug">
                Point <strong className="text-amber-300">B</strong> lies between bollards{' '}
                <strong className="text-amber-300">A</strong> and{' '}
                <strong className="text-amber-300">C</strong>. Total block{' '}
                <strong className="text-cyan-300">AC = 85 m</strong> and{' '}
                <strong className="text-cyan-300">AB = 35 m</strong>. Set segment{' '}
                <strong className="text-emerald-300">BC</strong>!
              </p>
            </div>

            {/* Segment Diagram */}
            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2 flex flex-col items-center">
              <svg viewBox="0 0 280 95" className="w-full max-w-[260px] h-auto">
                <path d="M 30 28 L 30 20 L 250 20 L 250 28" fill="none" stroke="#facc15" strokeWidth="1.5" />
                <text x="140" y="14" fill="#facc15" fontSize="11" fontWeight="900" textAnchor="middle">
                  Total AC = 85 m
                </text>
                <line x1="30" y1="50" x2="250" y2="50" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
                <line x1="30" y1="50" x2="120" y2="50" stroke="#38bdf8" strokeWidth="4" />
                <line x1="120" y1="50" x2="250" y2="50" stroke={bcLocked ? '#4ade80' : '#c084fc'} strokeWidth="4" />
                <circle cx="30" cy="50" r="5" fill="#facc15" />
                <text x="30" y="39" fill="#fff" fontSize="11" fontWeight="900" textAnchor="middle">A</text>
                <circle cx="120" cy="50" r="5" fill="#facc15" />
                <text x="120" y="39" fill="#fff" fontSize="11" fontWeight="900" textAnchor="middle">B</text>
                <circle cx="250" cy="50" r="5" fill="#facc15" />
                <text x="250" y="39" fill="#fff" fontSize="11" fontWeight="900" textAnchor="middle">C</text>

                <text x="75" y="74" fill="#38bdf8" fontSize="11" fontWeight="900" textAnchor="middle">AB = 35 m</text>
                <text x="185" y="74" fill={bcLocked ? '#4ade80' : '#e879f9'} fontSize="11" fontWeight="900" textAnchor="middle">
                  BC = {bcGuess} m
                </text>
                <text x="140" y="90" fill={35 + bcGuess === 85 ? '#4ade80' : '#94a3b8'} fontSize="10" fontWeight="800" textAnchor="middle">
                  35 + {bcGuess} = {35 + bcGuess} m {35 + bcGuess === 85 ? '✓' : '(Need 85 m)'}
                </text>
              </svg>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-center gap-2">
                {[-10, -5, 5, 10].map((d) => (
                  <button
                    key={d}
                    disabled={bcLocked}
                    onClick={() => {
                      playClickSound();
                      setBcGuess((v) => Math.max(5, Math.min(100, v + d)));
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-mono font-black disabled:opacity-40 cursor-pointer"
                  >
                    {d > 0 ? `+${d}m` : `${d}m`}
                  </button>
                ))}
              </div>

              <button
                disabled={bcLocked}
                onClick={handleCheckBC}
                className={`py-2 px-4 rounded-xl text-xs font-display font-black transition cursor-pointer ${
                  bcLocked
                    ? 'bg-emerald-950/90 border border-emerald-400 text-emerald-300'
                    : bcGuess === 50
                    ? 'btn-gold'
                    : 'bg-white/10 hover:bg-white/15 border border-white/20 text-white'
                }`}
              >
                {bcLocked ? '✓ Segment BC = 50 m Locked!' : 'Verify Segment BC Length'}
              </button>
            </div>
          </div>

          {/* Right Card: Traffic Signal Live Protractor */}
          <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col justify-between gap-2">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-display font-black text-amber-300 uppercase">
                  🚦 2B: Signal Arm Protractor
                </span>
                {angleLocked && (
                  <span className="text-[11px] font-black text-emerald-300 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-400/50">
                    ✓ Locked
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-200 font-semibold leading-snug">
                Rotate the signal arm to an <strong className="text-purple-300">Obtuse angle</strong> of{' '}
                <strong className="text-amber-300">125°</strong> (±2° tolerance).
              </p>
            </div>

            {/* Live Protractor SVG */}
            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-1.5 flex flex-col items-center">
              <svg viewBox="0 0 260 135" className="w-full max-w-[245px] h-auto">
                <path
                  d={`M ${cx - 82} ${cy} A 82 82 0 0 1 ${cx + 82} ${cy} Z`}
                  fill="rgba(255,255,255,0.04)"
                  stroke="rgba(255,255,255,0.2)"
                  strokeDasharray="3 3"
                />
                {[0, 30, 60, 90, 120, 150, 180].map((deg) => {
                  const dr = (deg * Math.PI) / 180;
                  return (
                    <g key={deg}>
                      <line
                        x1={cx + Math.cos(dr) * 76}
                        y1={cy - Math.sin(dr) * 76}
                        x2={cx + Math.cos(dr) * 84}
                        y2={cy - Math.sin(dr) * 84}
                        stroke="rgba(255,255,255,0.35)"
                        strokeWidth="1.2"
                      />
                      <text
                        x={cx + Math.cos(dr) * 95}
                        y={cy - Math.sin(dr) * 95 + 3}
                        fill="rgba(255,255,255,0.55)"
                        fontSize="8.5"
                        fontWeight="700"
                        textAnchor="middle"
                      >
                        {deg}°
                      </text>
                    </g>
                  );
                })}
                {/* Baseline */}
                <line x1={cx} y1={cy} x2={cx + 85} y2={cy} stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
                {/* Rotating Arm */}
                <line x1={cx} y1={cy} x2={rayX} y2={rayY} stroke={angleClass.color} strokeWidth="3.5" strokeLinecap="round" />
                {signalAngle === 90 ? (
                  <path d={`M ${cx + 18} ${cy} L ${cx + 18} ${cy - 18} L ${cx} ${cy - 18}`} fill="none" stroke="#facc15" strokeWidth="2" />
                ) : (
                  <path d={arcPath} fill="none" stroke={angleClass.color} strokeWidth="2.5" />
                )}
                <circle cx={cx} cy={cy} r="5" fill="#facc15" />
                <text x={cx - 10} y={cy + 14} fill="#fff" fontSize="10" fontWeight="900">V</text>
              </svg>

              <div className="flex items-center justify-between w-full px-2 text-xs font-black">
                <span className="font-mono text-base" style={{ color: angleClass.color }}>
                  {signalAngle}°
                </span>
                <span
                  className="px-2 py-0.5 rounded-full border text-[11px]"
                  style={{
                    color: angleClass.color,
                    borderColor: angleClass.color,
                    backgroundColor: `${angleClass.color}22`,
                  }}
                >
                  {angleClass.label}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <input
                type="range"
                min="5"
                max="355"
                value={signalAngle}
                disabled={angleLocked}
                onChange={(e) => setSignalAngle(parseInt(e.target.value, 10))}
                aria-label="Signal arm angle in degrees"
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex items-center justify-center gap-1.5 flex-wrap">
                {[-15, -5, -1, 1, 5, 15].map((d) => (
                  <button
                    key={d}
                    disabled={angleLocked}
                    onClick={() => {
                      playClickSound();
                      setSignalAngle((a) => (a + d + 360) % 360);
                    }}
                    className="px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-mono font-bold disabled:opacity-40 cursor-pointer"
                  >
                    {d > 0 ? `+${d}°` : `${d}°`}
                  </button>
                ))}
              </div>
              <button
                disabled={angleLocked}
                onClick={handleLockAngle}
                className={`py-2 px-4 rounded-xl text-xs font-display font-black transition cursor-pointer ${
                  angleLocked
                    ? 'bg-emerald-950/90 border border-emerald-400 text-emerald-300'
                    : isAngleTarget
                    ? 'btn-gold'
                    : 'bg-white/10 hover:bg-white/15 border border-white/20 text-white'
                }`}
              >
                {angleLocked
                  ? '✓ 125° Obtuse Angle Locked!'
                  : isAngleTarget
                  ? 'Lock 125° Signal Bearing 📌'
                  : `Aim for 125° (Currently ${signalAngle}°)`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Completion Bar */}
      {canComplete && (
        <div className="bg-emerald-950/90 border-2 border-emerald-400/70 rounded-2xl px-4 py-2 flex items-center justify-between gap-2 shrink-0 fade-in-up">
          <span className="text-xs sm:text-sm font-black text-emerald-200">
            🎉 Station A Complete: Plaza features spotted, segment BC = 50 m, and 125° obtuse signal aligned!
          </span>
          <button
            disabled={stationDone}
            onClick={() => {
              setStationDone(true);
              onComplete?.(3);
            }}
            className="btn-gold text-xs sm:text-sm px-5 py-1.5 rounded-full shrink-0 cursor-pointer"
          >
            {stationDone ? 'Completed ✓' : 'Complete Station A ✓'}
          </button>
        </div>
      )}
    </div>
  );
}
