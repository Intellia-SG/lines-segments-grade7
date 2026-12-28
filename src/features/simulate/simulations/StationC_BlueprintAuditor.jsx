// src/features/simulate/simulations/StationC_BlueprintAuditor.jsx
// Station C (Aligned with Story Part C): Harbor Bridge Blueprint Audit & Multi-Step Equations (7.G.B.5)
// Step 1: Error-Detective — catch & fix the classic adjacent-vs-vertical misconception in a surveyor's log.
// Step 2: Harbor Cable-Stayed Bridge Equation Workbench — write equation x + 2x = 180°, solve x = 60°, find 2x = 120°.
import React, { useState } from 'react';
import { playClickSound, playCorrectChime, playWrongTone, narrate } from '../../../utils/audio.js';

const LOG_STEPS = [
  { num: 1, text: 'West Bridge Crossing: two straight girders cross at vertex O.', isError: false },
  { num: 2, text: 'Surveyor measured North-East Angle A = 50°.', isError: false },
  {
    num: 3,
    text: 'Angle B is adjacent to A on the straight girder, so Angle B = 50° (angles are equal).',
    isError: true,
  },
  { num: 4, text: 'Final Blueprint Entry: Angle B = 50°.', isError: false },
];

export default function StationC_BlueprintAuditor({ onComplete, audioEnabled = true }) {
  const [tab, setTab] = useState('audit'); // 'audit' | 'equation'

  // Task 1: Blueprint Error-Detective
  const [tappedLine, setTappedLine] = useState(null);
  const [errorFound, setErrorFound] = useState(false);
  const [correctionChoice, setCorrectionChoice] = useState(null);
  const [auditDone, setAuditDone] = useState(false);

  // Task 2: Bridge Cable Equation (x + 2x = 180°)
  const [eqRule, setEqRule] = useState(null); // correct: 180
  const [eqX, setEqX] = useState(null); // correct: 60
  const [eqTarget, setEqTarget] = useState(null); // correct: 120
  const [bridgeCertified, setBridgeCertified] = useState(false);

  const handleLogTap = (step) => {
    if (errorFound) return;
    playClickSound();
    setTappedLine(step.num);
    if (step.isError) {
      playCorrectChime();
      setErrorFound(true);
      if (audioEnabled) {
        narrate(["Not quite, but good try! Remember, check whether the angles lie on a straight line or around a point."], true);
      }
    } else {
      playWrongTone();
    }
  };

  const handleCorrection = (id) => {
    if (auditDone) return;
    playClickSound();
    setCorrectionChoice(id);
    if (id === '130') {
      playCorrectChime();
      setAuditDone(true);
      if (audioEnabled) {
        narrate(["Every straight line forms a 180 degrees angle — two angles that make a line are supplementary!"], true);
      }
    } else {
      playWrongTone();
    }
  };

  const handleSelectRule = (val) => {
    playClickSound();
    setEqRule(val);
    if (val === 180) {
      playCorrectChime();
    } else {
      playWrongTone();
    }
  };

  const handleSelectX = (val) => {
    playClickSound();
    setEqX(val);
    if (val === 60) {
      playCorrectChime();
    } else {
      playWrongTone();
    }
  };

  const handleSelectTarget = (val) => {
    playClickSound();
    setEqTarget(val);
    if (val === 120) {
      playCorrectChime();
      if (audioEnabled) {
        narrate(["Excellent geometric precision! You found it!"], true);
      }
    } else {
      playWrongTone();
    }
  };

  const equationDone = eqRule === 180 && eqX === 60 && eqTarget === 120;
  const allComplete = auditDone && equationDone;

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto md:overflow-hidden pr-0.5">
      {/* Step Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-[#120728]/95 border border-purple-400/30 rounded-2xl px-3 py-2 shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              playClickSound();
              setTab('audit');
            }}
            className={`px-3 py-1 rounded-xl text-xs font-display font-black border transition cursor-pointer flex items-center gap-1.5 ${
              tab === 'audit'
                ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200 shadow-md'
                : 'bg-white/5 border-white/15 text-slate-300 hover:border-cyan-400/40'
            }`}
          >
            <span>🔍 Step 1: Blueprint Error Audit</span>
            <span>{auditDone ? '✅' : ''}</span>
          </button>

          <button
            onClick={() => {
              playClickSound();
              setTab('equation');
            }}
            className={`px-3 py-1 rounded-xl text-xs font-display font-black border transition cursor-pointer flex items-center gap-1.5 ${
              tab === 'equation'
                ? 'bg-amber-500/25 border-amber-400 text-amber-200 shadow-md'
                : 'bg-white/5 border-white/15 text-slate-300 hover:border-amber-400/40'
            }`}
          >
            <span>🌉 Step 2: Bridge Cable Equation</span>
            <span>{equationDone ? '✅' : ''}</span>
          </button>
        </div>

        <span className="text-[11px] font-bold text-slate-300">
          {allComplete ? (
            <span className="text-emerald-300 font-black">✓ Ready to Certify Blueprint!</span>
          ) : (
            <span>Audit the flawed note & solve the bridge cable equation</span>
          )}
        </span>
      </div>

      {/* TAB 1: ERROR-DETECTIVE AUDIT */}
      {tab === 'audit' && (
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-2.5 overflow-hidden">
          {/* Left: Clickable Surveyor Field Log */}
          <div className="md:col-span-7 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col justify-between gap-2">
            <div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-display font-black text-amber-300 uppercase">
                  Surveyor Field Note #104 — Tap the Flawed Step
                </span>
              </div>
              <p className="text-xs text-slate-300 font-semibold mb-2">
                A junior surveyor tried to find adjacent Angle B next to 50° on a straight bridge girder. Tap the line with the geometry error:
              </p>

              <div className="flex flex-col gap-1.5">
                {LOG_STEPS.map((s) => {
                  const isSel = tappedLine === s.num;
                  const isGoodCatch = isSel && s.isError;
                  const isNotError = isSel && !s.isError;

                  return (
                    <button
                      key={s.num}
                      type="button"
                      onClick={() => handleLogTap(s)}
                      className={`w-full text-left px-3 py-2 rounded-xl border text-xs font-bold flex items-center gap-2.5 transition cursor-pointer ${
                        isGoodCatch
                          ? 'bg-rose-950/85 border-rose-400 text-rose-100 shadow-md'
                          : isNotError
                          ? 'bg-amber-950/40 border-amber-400/50 text-amber-100'
                          : 'bg-[#0b041c] hover:bg-white/10 border-white/15 text-slate-200'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-black shrink-0 ${
                          isGoodCatch ? 'bg-rose-500 text-white' : 'bg-white/10 text-slate-200'
                        }`}
                      >
                        {s.num}
                      </span>
                      <span className="flex-1 leading-snug">{s.text}</span>
                      {isGoodCatch && <span className="text-base shrink-0">⚠️</span>}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="text-xs font-bold text-slate-300 bg-black/30 rounded-xl px-3 py-1.5">
              {!errorFound
                ? tappedLine
                  ? `Step ${tappedLine} is valid — look closely at which step uses the wrong angle rule!`
                  : '🔍 Tap the step where the surveyor confused equal vertical angles with straight-line angles.'
                : '⚠️ Error caught in Step 3! Now pick the true correction on the right.'}
            </div>
          </div>

          {/* Right: Diagram + Correction Picker */}
          <div className="md:col-span-5 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col justify-between gap-2">
            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2 flex flex-col items-center">
              <svg viewBox="0 0 240 105" className="w-full max-w-[220px] h-auto">
                <line x1="20" y1="80" x2="220" y2="80" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
                <line x1="120" y1="80" x2="178" y2="20" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
                <path d="M 152 80 A 32 32 0 0 0 142 57" fill="none" stroke="#facc15" strokeWidth="2.5" />
                <path d="M 142 57 A 32 32 0 0 0 88 80" fill="none" stroke="#c084fc" strokeWidth="2.5" />
                <circle cx="120" cy="80" r="4.5" fill="#facc15" />
                <text x="165" y="72" fill="#facc15" fontSize="11" fontWeight="900">A = 50°</text>
                <text x="72" y="64" fill="#c084fc" fontSize="11" fontWeight="900">
                  {auditDone ? 'B = 130°' : 'B = ?'}
                </text>
              </svg>
            </div>

            {!errorFound ? (
              <div className="flex-1 flex items-center justify-center text-center text-xs text-slate-400 font-bold border border-dashed border-white/15 rounded-xl p-3">
                Flag the flawed step in the log on the left to unlock the correction choices.
              </div>
            ) : (
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-display font-black text-amber-300">
                  Fix Step 3: What is Angle B?
                </span>
                {[
                  { id: '130', label: '180° − 50° = 130° (Angles on a straight line sum to 180°)' },
                  { id: '40', label: '90° − 50° = 40° (Angles on a straight line sum to 90°)' },
                  { id: '310', label: '360° − 50° = 310° (Angles on a straight line sum to 360°)' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    disabled={auditDone}
                    onClick={() => handleCorrection(opt.id)}
                    className={`p-2 rounded-xl border text-left text-[11px] font-bold transition cursor-pointer ${
                      correctionChoice === opt.id
                        ? opt.id === '130'
                          ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200'
                          : 'bg-rose-950/90 border-rose-400 text-rose-200'
                        : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
                {auditDone && (
                  <button
                    onClick={() => {
                      playClickSound();
                      setTab('equation');
                    }}
                    className="btn-gold text-xs py-1.5 px-4 rounded-full mt-1 cursor-pointer"
                  >
                    Proceed to Step 2: Bridge Equation →
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: HARBOR SUSPENSION BRIDGE MULTI-STEP EQUATION */}
      {tab === 'equation' && (
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-2.5 overflow-hidden">
          {/* Left: Real-World Harbor Bridge Image + Live Equation Overlay */}
          <div className="md:col-span-6 relative rounded-2xl border-2 border-purple-400/35 bg-[#0b041c] overflow-hidden flex flex-col justify-between">
            <img
              src="/assets/sim/sim_station_c.jpg"
              alt="Harbor Cable-Stayed Suspension Bridge Blueprint"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="relative z-10 bg-black/55 backdrop-blur-sm px-3 py-1.5 border-b border-white/15 flex items-center justify-between">
              <span className="text-xs font-display font-black text-cyan-300">
                🌉 Harbor Cable Deck Blueprint
              </span>
              <span className="text-[11px] font-mono font-bold text-amber-300">
                Straight Deck = {eqRule === 180 ? '180° ✓' : '?°'}
              </span>
            </div>

            {/* Clean Centered SVG Overlay on the Bridge Deck */}
            <svg viewBox="0 0 300 130" className="relative z-10 w-full max-w-[300px] h-auto mx-auto my-auto drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
              <line x1="25" y1="100" x2="275" y2="100" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
              <line x1="150" y1="100" x2="215" y2="25" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
              <path d="M 185 100 A 35 35 0 0 0 172 73" fill="none" stroke="#4ade80" strokeWidth="3" />
              <path d="M 172 73 A 35 35 0 0 0 115 100" fill="none" stroke="#c084fc" strokeWidth="3" />
              <circle cx="150" cy="100" r="6" fill="#facc15" stroke="#0b041c" strokeWidth="2" />

              <rect x="190" y="72" width="66" height="22" rx="8" fill="rgba(12,4,36,0.88)" stroke="#4ade80" strokeWidth="1.5" />
              <text x="223" y="87" fill="#4ade80" fontSize="12" fontWeight="900" textAnchor="middle">
                {eqX === 60 ? 'x = 60°' : 'x'}
              </text>

              <rect x="65" y="58" width="76" height="22" rx="8" fill="rgba(12,4,36,0.88)" stroke="#c084fc" strokeWidth="1.5" />
              <text x="103" y="73" fill="#e879f9" fontSize="12" fontWeight="900" textAnchor="middle">
                {eqTarget === 120 ? '2x = 120°' : '2x'}
              </text>
            </svg>

            <div className="relative z-10 bg-black/65 px-3 py-1.5 text-[11px] font-mono font-bold text-center text-slate-200 border-t border-white/15">
              Equation: <span className="text-amber-300">x + 2x = {eqRule === 180 ? '180°' : '?'}</span>
              {eqX === 60 && <span className="text-emerald-300"> → 3x = 180° → x = 60°</span>}
              {eqTarget === 120 && <span className="text-cyan-300"> → 2x = 120° ✓</span>}
            </div>
          </div>

          {/* Right: 3-Step Grade 7 Equation Solver */}
          <div className="md:col-span-6 bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-3 flex flex-col justify-between gap-2">
            {/* Step 2A */}
            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2">
              <p className="text-xs font-bold text-cyan-200 mb-1.5">
                1. Stay-cable angles <strong className="text-white">x</strong> and <strong className="text-white">2x</strong> sit on a straight bridge deck. Their sum is:
              </p>
              <div className="grid grid-cols-3 gap-1.5">
                {[90, 180, 360].map((v) => (
                  <button
                    key={v}
                    disabled={eqRule === 180}
                    onClick={() => handleSelectRule(v)}
                    className={`py-1.5 rounded-lg border text-xs font-mono font-black cursor-pointer ${
                      eqRule === v
                        ? v === 180
                          ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                          : 'bg-rose-950 border-rose-400 text-rose-300'
                        : 'bg-white/5 hover:bg-white/15 border-white/20 text-white'
                    }`}
                  >
                    {v}°
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2B */}
            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2">
              <p className="text-xs font-bold text-purple-200 mb-1.5">
                2. Solve <strong className="text-white">x + 2x = 180°</strong> (so <strong className="text-white">3x = 180°</strong>). What is <strong className="text-amber-300">x</strong>?
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {[45, 60, 90, 120].map((v) => (
                  <button
                    key={v}
                    disabled={eqRule !== 180 || eqX === 60}
                    onClick={() => handleSelectX(v)}
                    className={`py-1.5 rounded-lg border text-xs font-mono font-black cursor-pointer disabled:opacity-40 ${
                      eqX === v
                        ? v === 60
                          ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                          : 'bg-rose-950 border-rose-400 text-rose-300'
                        : 'bg-white/5 hover:bg-white/15 border-white/20 text-white'
                    }`}
                  >
                    {v}°
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2C */}
            <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2">
              <p className="text-xs font-bold text-amber-200 mb-1.5">
                3. Finally, calculate the main stay-cable angle <strong className="text-white">2x</strong>:
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {[60, 90, 120, 150].map((v) => (
                  <button
                    key={v}
                    disabled={eqX !== 60 || eqTarget === 120}
                    onClick={() => handleSelectTarget(v)}
                    className={`py-1.5 rounded-lg border text-xs font-mono font-black cursor-pointer disabled:opacity-40 ${
                      eqTarget === v
                        ? v === 120
                          ? 'bg-emerald-950 border-emerald-400 text-emerald-300'
                          : 'bg-rose-950 border-rose-400 text-rose-300'
                        : 'bg-white/5 hover:bg-white/15 border-white/20 text-white'
                    }`}
                  >
                    {v}°
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Completion Bar */}
      {allComplete && (
        <div className="bg-emerald-950/90 border-2 border-emerald-400/70 rounded-2xl px-4 py-2 flex items-center justify-between gap-2 shrink-0 fade-in-up">
          <span className="text-xs sm:text-sm font-black text-emerald-200">
            🎉 Station C Complete: Blueprint error fixed & Bridge cable equation certified (60° + 120° = 180°)!
          </span>
          <button
            disabled={bridgeCertified}
            onClick={() => {
              setBridgeCertified(true);
              onComplete?.(3);
            }}
            className="btn-gold text-xs sm:text-sm px-5 py-1.5 rounded-full shrink-0 cursor-pointer"
          >
            {bridgeCertified ? 'Certified ✓' : 'Complete Station C ✓'}
          </button>
        </div>
      )}
    </div>
  );
}
