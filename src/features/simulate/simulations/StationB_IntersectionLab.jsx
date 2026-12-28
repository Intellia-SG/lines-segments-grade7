// src/features/simulate/simulations/StationB_IntersectionLab.jsx
// Station B (Aligned with Story Part B): Roundabout & Crossroads Angle Rules Lab
// Round 1: Metro Junction 360° Fallen Signpost (95° + 85° + 100° + θ = 360°)
// Round 2: 4th & Pine Crossroads (180° Straight Avenue + Vertically Opposite = Equal)
// Round 3: Twin Towers Crane Corner Brace (90° Complementary Angles)
import React, { useState } from 'react';
import { playClickSound, playCorrectChime, playWrongTone, narrate } from '../../../utils/audio.js';

export default function StationB_IntersectionLab({ onComplete, audioEnabled = true }) {
  const [round, setRound] = useState(0); // 0, 1, 2
  const [completedRounds, setCompletedRounds] = useState([false, false, false]);

  // Round 0: 360° fallen sign dial (target 80°)
  const [signAngle, setSignAngle] = useState(35);

  // Round 1: Crossroads 2-step (65° -> straight line adj B=115°, vertical opposite C=65°)
  const [crossStep1, setCrossStep1] = useState(null);
  const [crossStep2, setCrossStep2] = useState(null);

  // Round 2: 90° Corner Brace dial (known 35°, target upper strut 55°)
  const [braceAngle, setBraceAngle] = useState(20);

  const [stationDone, setStationDone] = useState(false);

  const markRoundDone = (idx, spokenMsg) => {
    playCorrectChime();
    const next = [...completedRounds];
    next[idx] = true;
    setCompletedRounds(next);
    if (audioEnabled && spokenMsg) {
      narrate(spokenMsg, true);
    }
  };

  // Round 0 Handler
  const signDiff = Math.abs(signAngle - 80);
  const isSignValid = signDiff <= 2;
  const handleLockSign = () => {
    playClickSound();
    if (isSignValid) {
      setSignAngle(80);
      markRoundDone(
        0,
        ["A full turn around any central intersection always sums to 360 degrees — use what you know to find what is missing!"]
      );
    } else {
      playWrongTone();
    }
  };

  // Round 1 Handlers
  const handleCross1 = (val) => {
    playClickSound();
    setCrossStep1(val);
    if (val === 115) {
      playCorrectChime();
      if (audioEnabled) {
        narrate(["Every straight line forms a 180 degrees angle — two angles that make a line are supplementary!"], true);
      }
    } else {
      playWrongTone();
    }
  };

  const handleCross2 = (val) => {
    playClickSound();
    setCrossStep2(val);
    if (val === 65) {
      markRoundDone(
        1,
        ["Vertically opposite angles face each other across an intersection and are always equal!"]
      );
    } else {
      playWrongTone();
    }
  };

  // Round 2 Handler
  const braceDiff = Math.abs(braceAngle - 55);
  const isBraceValid = braceDiff <= 2;
  const handleLockBrace = () => {
    playClickSound();
    if (isBraceValid) {
      setBraceAngle(55);
      markRoundDone(
        2,
        ["Angles that add up to 90 degrees are complementary — together they form a clean right angle!"]
      );
    } else {
      playWrongTone();
    }
  };

  const allDone = completedRounds.every(Boolean);

  // Round 2 SVG endpoints for rotating strut
  const bcx = 70;
  const bcy = 128;
  const lowerRad = (35 * Math.PI) / 180;
  const upperRad = ((35 + braceAngle) * Math.PI) / 180;

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto md:overflow-hidden pr-0.5">
      {/* Round Tabs */}
      <div className="grid grid-cols-3 gap-2 shrink-0">
        {[
          { idx: 0, label: '🔄 1. Roundabout (360°)' },
          { idx: 1, label: '✖️ 2. Crossroads (180° & =)' },
          { idx: 2, label: '🏗️ 3. Tower Brace (90°)' },
        ].map((r) => (
          <button
            key={r.idx}
            onClick={() => {
              playClickSound();
              setRound(r.idx);
            }}
            className={`py-1.5 px-2 rounded-xl border text-xs font-display font-black transition cursor-pointer flex items-center justify-center gap-1.5 ${
              round === r.idx
                ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 shadow-md'
                : completedRounds[r.idx]
                ? 'bg-emerald-950/60 border-emerald-400/50 text-emerald-200'
                : 'bg-white/5 border-white/15 text-slate-300 hover:border-cyan-400/40'
            }`}
          >
            <span className="truncate">{r.label}</span>
            <span>{completedRounds[r.idx] ? '✅' : ''}</span>
          </button>
        ))}
      </div>

      {/* ROUND 0: 360° ROUNDABOUT SIGNPOST */}
      {round === 0 && (
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-2.5 overflow-hidden">
          {/* Visual Scene with Aerial Image Backdrop */}
          <div className="md:col-span-7 relative rounded-2xl border-2 border-purple-400/35 bg-[#0b041c] overflow-hidden flex items-center justify-center">
            <img
              src="/assets/sim/sim_station_b.jpg"
              alt="Aerial Metro Roundabout Crossroads"
              className="absolute inset-0 w-full h-full object-cover opacity-35"
            />
            <svg viewBox="0 0 320 200" className="relative z-10 w-full max-w-[320px] h-auto">
              <circle cx="160" cy="100" r="68" fill="rgba(12,4,36,0.68)" stroke="rgba(56,189,248,0.5)" strokeWidth="2" />
              {/* 0° East baseline target */}
              <line x1="160" y1="100" x2="245" y2="100" stroke="#f8fafc" strokeWidth="3.5" strokeLinecap="round" />
              {/* 95° North-ish */}
              <line x1="160" y1="100" x2="152" y2="16" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
              {/* 180° West */}
              <line x1="160" y1="100" x2="75" y2="100" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" />
              {/* 280° South-East (95+85+100 = 280) */}
              <line x1="160" y1="100" x2="175" y2="184" stroke="#c084fc" strokeWidth="3.5" strokeLinecap="round" />

              {/* Rotating fallen signpost ray & swept wedge arc from 280° */}
              {(() => {
                const startRad = (280 * Math.PI) / 180;
                const targetAngle = (280 + signAngle) * (Math.PI / 180);
                const sx = 160 + Math.cos(targetAngle) * 82;
                const sy = 100 - Math.sin(targetAngle) * 82;
                const ax1 = 160 + Math.cos(startRad) * 34;
                const ay1 = 100 - Math.sin(startRad) * 34;
                const ax2 = 160 + Math.cos(targetAngle) * 34;
                const ay2 = 100 - Math.sin(targetAngle) * 34;
                return (
                  <>
                    <path
                      d={`M ${ax1} ${ay1} A 34 34 0 0 0 ${ax2} ${ay2}`}
                      fill="none"
                      stroke={isSignValid ? '#4ade80' : '#facc15'}
                      strokeWidth="3.5"
                    />
                    <line
                      x1="160"
                      y1="100"
                      x2={sx}
                      y2={sy}
                      stroke={isSignValid ? '#4ade80' : '#facc15'}
                      strokeWidth="4"
                      strokeDasharray={completedRounds[0] ? undefined : '5 3'}
                      strokeLinecap="round"
                    />
                  </>
                );
              })()}

              <circle cx="160" cy="100" r="6" fill="#facc15" />
              <text x="198" y="64" fill="#38bdf8" fontSize="14" fontWeight="900">95°</text>
              <text x="108" y="64" fill="#4ade80" fontSize="14" fontWeight="900">85°</text>
              <text x="98" y="142" fill="#c084fc" fontSize="14" fontWeight="900">100°</text>
              <rect x="190" y="128" width="54" height="24" rx="12" fill="rgba(250,204,21,0.22)" stroke="#facc15" strokeWidth="1.5" />
              <text x="217" y="144" fill="#facc15" fontSize="13" fontWeight="900" textAnchor="middle">
                {signAngle}°
              </text>
            </svg>
          </div>

          {/* Right Controls */}
          <div className="md:col-span-5 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col justify-between gap-2">
            <div>
              <span className="text-xs font-display font-black text-amber-300 uppercase block mb-1">
                Story Part A/B: Fix the Fallen Signpost
              </span>
              <p className="text-xs text-slate-200 font-semibold leading-snug">
                Three roads meet at 95°, 85°, and 100°. Dial the missing signpost angle so the full turn equals{' '}
                <strong className="text-cyan-300">360°</strong>!
              </p>
            </div>

            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2.5 text-center">
              <span className="text-[11px] text-slate-400 font-bold block">Live 360° Sum Check:</span>
              <span className="font-mono font-black text-sm text-cyan-200">
                95° + 85° + 100° + <span className="text-amber-300">{signAngle}°</span> ={' '}
                <span className={280 + signAngle === 360 ? 'text-emerald-400' : 'text-rose-400'}>
                  {280 + signAngle}°
                </span>
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <input
                type="range"
                min="10"
                max="150"
                value={signAngle}
                disabled={completedRounds[0]}
                onChange={(e) => setSignAngle(parseInt(e.target.value, 10))}
                aria-label="Signpost angle in degrees"
                className="w-full accent-amber-400 cursor-pointer"
              />
              <div className="flex items-center justify-center gap-1.5 flex-wrap">
                {[-10, -5, -1, 1, 5, 10].map((d) => (
                  <button
                    key={d}
                    disabled={completedRounds[0]}
                    onClick={() => {
                      playClickSound();
                      setSignAngle((a) => Math.max(10, Math.min(150, a + d)));
                    }}
                    className="px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-mono font-bold disabled:opacity-40 cursor-pointer"
                  >
                    {d > 0 ? `+${d}°` : `${d}°`}
                  </button>
                ))}
              </div>
              <button
                disabled={completedRounds[0]}
                onClick={handleLockSign}
                className={`py-2 px-4 rounded-xl text-xs font-display font-black transition cursor-pointer ${
                  completedRounds[0]
                    ? 'bg-emerald-950/90 border border-emerald-400 text-emerald-300'
                    : isSignValid
                    ? 'btn-gold'
                    : 'bg-white/10 hover:bg-white/15 border border-white/20 text-white'
                }`}
              >
                {completedRounds[0]
                  ? '✓ Signpost Fixed at 80°!'
                  : isSignValid
                  ? 'Lock Signpost at 80° 📌'
                  : `Set to 80° (Off by ${signDiff}°)`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ROUND 1: 180° STRAIGHT LINE & VERTICALLY OPPOSITE */}
      {round === 1 && (
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-2.5 overflow-hidden">
          <div className="md:col-span-6 relative rounded-2xl border-2 border-purple-400/35 bg-[#0b041c] overflow-hidden flex items-center justify-center">
            <img
              src="/assets/sim/sim_station_b.jpg"
              alt="Aerial crossroads intersection"
              className="absolute inset-0 w-full h-full object-cover opacity-30"
            />
            <svg viewBox="0 0 300 190" className="relative z-10 w-full max-w-[300px] h-auto">
              {/* Two intersecting straight streets */}
              <line x1="30" y1="95" x2="270" y2="95" stroke="#f8fafc" strokeWidth="4" strokeLinecap="round" />
              <line x1="100" y1="20" x2="200" y2="170" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
              {/* Arcs */}
              <path d="M 185 95 A 35 35 0 0 0 130 66" fill="none" stroke="#facc15" strokeWidth="2.5" />
              <path d="M 130 66 A 35 35 0 0 0 115 95" fill="none" stroke="#c084fc" strokeWidth="2.5" />
              <path d="M 115 95 A 35 35 0 0 0 170 124" fill="none" stroke="#facc15" strokeWidth="2.5" />

              <circle cx="150" cy="95" r="5.5" fill="#facc15" />
              {/* Labels */}
              <text x="192" y="70" fill="#facc15" fontSize="14" fontWeight="900">A = 65°</text>
              <text x="72" y="70" fill="#c084fc" fontSize="14" fontWeight="900">
                {crossStep1 === 115 ? 'B = 115°' : 'B = ?'}
              </text>
              <text x="82" y="136" fill="#4ade80" fontSize="14" fontWeight="900">
                {crossStep2 === 65 ? 'C = 65°' : 'C = ?'}
              </text>
            </svg>
          </div>

          <div className="md:col-span-6 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col justify-between gap-2">
            <div>
              <span className="text-xs font-display font-black text-amber-300 uppercase block mb-1">
                2-Step Crossroads Solver
              </span>
              <p className="text-xs text-slate-200 font-semibold leading-snug mb-2">
                Two straight avenues cross at <strong className="text-amber-300">A = 65°</strong>.
              </p>

              {/* Step 1 */}
              <div className="bg-[#0b041c] border border-purple-400/30 rounded-xl p-2 mb-2">
                <p className="text-xs font-bold text-purple-200 mb-1.5">
                  Step 1: Find adjacent angle <strong className="text-white">B</strong> on the straight road (180° rule):
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {[65, 95, 115, 125].map((opt) => (
                    <button
                      key={opt}
                      disabled={crossStep1 === 115}
                      onClick={() => handleCross1(opt)}
                      className={`py-1.5 rounded-lg border text-xs font-mono font-black cursor-pointer ${
                        crossStep1 === opt
                          ? opt === 115
                            ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                            : 'bg-rose-950 border-rose-400 text-rose-300'
                          : 'bg-white/5 hover:bg-white/15 border-white/20 text-white'
                      }`}
                    >
                      {opt}°
                    </button>
                  ))}
                </div>
              </div>

              {/* Step 2 */}
              <div className="bg-[#0b041c] border border-amber-400/30 rounded-xl p-2">
                <p className="text-xs font-bold text-amber-200 mb-1.5">
                  Step 2: Find vertically opposite angle <strong className="text-white">C</strong> (facing A = 65°):
                </p>
                <div className="grid grid-cols-4 gap-1.5">
                  {[65, 115, 90, 180].map((opt) => (
                    <button
                      key={opt}
                      disabled={crossStep1 !== 115 || crossStep2 === 65}
                      onClick={() => handleCross2(opt)}
                      className={`py-1.5 rounded-lg border text-xs font-mono font-black cursor-pointer disabled:opacity-40 ${
                        crossStep2 === opt
                          ? opt === 65
                            ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                            : 'bg-rose-950 border-rose-400 text-rose-300'
                          : 'bg-white/5 hover:bg-white/15 border-white/20 text-white'
                      }`}
                    >
                      {opt}°
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {completedRounds[1] && (
              <div className="text-xs font-black text-emerald-300 bg-emerald-950/70 border border-emerald-400/50 rounded-xl px-3 py-1.5 text-center">
                ✓ Straight line = 180° (B = 115°) & Vertically opposite = Equal (C = 65°)!
              </div>
            )}
          </div>
        </div>
      )}

      {/* ROUND 2: 90° COMPLEMENTARY TOWER BRACE */}
      {round === 2 && (
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-2.5 overflow-hidden">
          <div className="md:col-span-7 relative rounded-2xl border-2 border-purple-400/35 bg-[#0b041c] overflow-hidden flex items-center justify-center">
            <svg viewBox="0 0 240 165" className="w-full max-w-[270px] h-auto">
              {/* Tower base & vertical wall (90° right corner) */}
              <line x1={bcx} y1={bcy} x2={bcx + 125} y2={bcy} stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
              <line x1={bcx} y1={bcy} x2={bcx} y2={bcy - 105} stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
              <path d={`M ${bcx} ${bcy - 18} L ${bcx + 18} ${bcy - 18} L ${bcx + 18} ${bcy}`} fill="none" stroke="#facc15" strokeWidth="2" />

              {/* Lower fixed strut at 35° */}
              <line
                x1={bcx}
                y1={bcy}
                x2={bcx + Math.cos(lowerRad) * 100}
                y2={bcy - Math.sin(lowerRad) * 100}
                stroke="#38bdf8"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Upper rotating brace at 35° + braceAngle */}
              <line
                x1={bcx}
                y1={bcy}
                x2={bcx + Math.cos(upperRad) * 100}
                y2={bcy - Math.sin(upperRad) * 100}
                stroke={isBraceValid ? '#4ade80' : '#c084fc'}
                strokeWidth="3.5"
                strokeDasharray={completedRounds[2] ? undefined : '5 3'}
                strokeLinecap="round"
              />
              <circle cx={bcx} cy={bcy} r="5.5" fill="#facc15" />
              <text x={bcx + 95} y={bcy - 22} fill="#38bdf8" fontSize="12" fontWeight="900">Lower = 35°</text>
              <text x={bcx + 32} y={bcy - 78} fill={isBraceValid ? '#4ade80' : '#e879f9'} fontSize="12" fontWeight="900">
                Upper = {braceAngle}°
              </text>
            </svg>
          </div>

          <div className="md:col-span-5 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col justify-between gap-2">
            <div>
              <span className="text-xs font-display font-black text-amber-300 uppercase block mb-1">
                Complementary Corner Brace (90°)
              </span>
              <p className="text-xs text-slate-200 font-semibold leading-snug">
                Twin Towers meet at a <strong className="text-amber-300">90°</strong> right corner. With the lower strut at{' '}
                <strong className="text-cyan-300">35°</strong>, set the complementary upper brace!
              </p>
            </div>

            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2.5 text-center">
              <span className="font-mono font-black text-sm text-cyan-200">
                35° + <span className="text-amber-300">{braceAngle}°</span> ={' '}
                <span className={35 + braceAngle === 90 ? 'text-emerald-400' : 'text-rose-400'}>
                  {35 + braceAngle}°
                </span>{' '}
                {35 + braceAngle === 90 ? '✓' : '(Need 90°)'}
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <input
                type="range"
                min="10"
                max="85"
                value={braceAngle}
                disabled={completedRounds[2]}
                onChange={(e) => setBraceAngle(parseInt(e.target.value, 10))}
                aria-label="Upper corner brace angle in degrees"
                className="w-full accent-purple-400 cursor-pointer"
              />
              <div className="flex items-center justify-center gap-1.5 flex-wrap">
                {[-10, -5, -1, 1, 5, 10].map((d) => (
                  <button
                    key={d}
                    disabled={completedRounds[2]}
                    onClick={() => {
                      playClickSound();
                      setBraceAngle((a) => Math.max(10, Math.min(85, a + d)));
                    }}
                    className="px-2 py-0.5 rounded-md bg-white/10 hover:bg-white/20 border border-white/20 text-[11px] font-mono font-bold disabled:opacity-40 cursor-pointer"
                  >
                    {d > 0 ? `+${d}°` : `${d}°`}
                  </button>
                ))}
              </div>
              <button
                disabled={completedRounds[2]}
                onClick={handleLockBrace}
                className={`py-2 px-4 rounded-xl text-xs font-display font-black transition cursor-pointer ${
                  completedRounds[2]
                    ? 'bg-emerald-950/90 border border-emerald-400 text-emerald-300'
                    : isBraceValid
                    ? 'btn-gold'
                    : 'bg-white/10 hover:bg-white/15 border border-white/20 text-white'
                }`}
              >
                {completedRounds[2]
                  ? '✓ 55° Complementary Brace Locked!'
                  : isBraceValid
                  ? 'Lock 55° Corner Brace 📌'
                  : `Aim for 55° (Off by ${braceDiff}°)`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Completion Bar */}
      {allDone && (
        <div className="bg-emerald-950/90 border-2 border-emerald-400/70 rounded-2xl px-4 py-2 flex items-center justify-between gap-2 shrink-0 fade-in-up">
          <span className="text-xs sm:text-sm font-black text-emerald-200">
            🎉 Station B Complete: 360° Roundabout, 180° & Vertical Crossroads, and 90° Tower Brace solved!
          </span>
          <button
            disabled={stationDone}
            onClick={() => {
              setStationDone(true);
              onComplete?.(3);
            }}
            className="btn-gold text-xs sm:text-sm px-5 py-1.5 rounded-full shrink-0 cursor-pointer"
          >
            {stationDone ? 'Completed ✓' : 'Complete Station B ✓'}
          </button>
        </div>
      )}
    </div>
  );
}
