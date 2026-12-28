// src/features/wonder/WonderPhase.jsx
import React, { useEffect, useState } from 'react';
import { FloatingSymbols } from '../../components/shared/FloatingSymbols.jsx';
import { narrate, stopNarration, playClickSound } from '../../utils/audio.js';
import { WONDER_NARRATION } from '../../utils/narration.js';

const REACTIONS = [
  { id: 'wonder', icon: '🤔', label: 'I Wonder!' },
  { id: 'know', icon: '💡', label: 'I Think It’s 70°!' },
  { id: 'wow', icon: '😲', label: 'Geometry Rocks!' },
];

export default function WonderPhase({ muted = false, onNext }) {
  const [reaction, setReaction] = useState(null);

  useEffect(() => {
    if (!muted) {
      narrate(WONDER_NARRATION, true);
    }
    return () => stopNarration();
  }, [muted]);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10">
      <FloatingSymbols />

      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-6 border-2 border-purple-400/40 rounded-3xl shadow-2xl bg-[#160b38]/95 max-h-[calc(100dvh-var(--header-h,56px)-12px)] overflow-y-auto overflow-x-hidden justify-between">
        <div className="phase-band phase-band--wonder w-24 h-1.5 bg-purple-400 rounded-full mb-1 shadow-[0_0_16px_rgba(192,132,252,0.8)] shrink-0" />

        <div className="flex items-center gap-2 mb-1 shrink-0">
          <span className="text-xl sm:text-2xl">🔍</span>
          <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder & Curiosity
          </span>
        </div>

        <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-purple-100 mb-2 max-w-2xl shrink-0">
          Can One Missing Angle Stop Metro Junction?
        </h2>

        {/* Feature Visual Box */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-3 mb-2.5 flex flex-col items-center shadow-xl shrink-0">
          <div className="w-full max-w-md flex items-center justify-center mb-1.5">
            <svg
              viewBox="0 0 360 155"
              className="w-full max-w-[340px] h-auto"
              aria-label="City intersection with 95 degrees, 85 degrees, 110 degrees, and a missing fourth signpost angle"
            >
              <circle cx="180" cy="78" r="56" fill="rgba(139,92,246,0.12)" stroke="rgba(192,132,252,0.45)" strokeWidth="2" strokeDasharray="4 4" />
              {/* 4 road rays at 0°, 95°, 180°, 290° */}
              <line x1="180" y1="78" x2="258" y2="78" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="180" y1="78" x2="173" y2="8" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="180" y1="78" x2="102" y2="78" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="180" y1="78" x2="206" y2="146" stroke="#facc15" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="5 4" />
              {/* Angle Arcs */}
              <path d="M 210 78 A 30 30 0 0 0 177 48" fill="none" stroke="#38bdf8" strokeWidth="2.5" />
              <path d="M 177 48 A 30 30 0 0 0 150 78" fill="none" stroke="#4ade80" strokeWidth="2.5" />
              <path d="M 150 78 A 30 30 0 0 0 190 106" fill="none" stroke="#c084fc" strokeWidth="2.5" />
              <path d="M 190 106 A 30 30 0 0 0 210 78" fill="none" stroke="#facc15" strokeWidth="3" />
              <circle cx="180" cy="78" r="6" fill="#facc15" stroke="#0c0424" strokeWidth="2" />
              <text x="218" y="48" fill="#38bdf8" fontSize="13" fontWeight="900">95°</text>
              <text x="122" y="48" fill="#4ade80" fontSize="13" fontWeight="900">85°</text>
              <text x="115" y="114" fill="#c084fc" fontSize="13" fontWeight="900">110°</text>
              <rect x="210" y="102" width="52" height="22" rx="11" fill="rgba(250,204,21,0.2)" stroke="#facc15" strokeWidth="1.5" />
              <text x="236" y="117" fill="#facc15" fontSize="12" fontWeight="900" textAnchor="middle">?°</text>
            </svg>
          </div>

          <div className="text-amber-300 font-mono font-black text-xs sm:text-sm mb-1">
            3 streets measured (95°, 85°, 110°) · 1 fallen signpost angle missing!
          </div>
          <p className="text-slate-200 text-xs sm:text-sm max-w-xl leading-relaxed font-semibold">
            A city intersection sign fell down before the grand opening! Three streets meet at{' '}
            <strong className="text-cyan-300">95°</strong>, <strong className="text-emerald-300">85°</strong>, and{' '}
            <strong className="text-purple-300">110°</strong>. What angle does the missing fourth sign need to point at?
          </p>

          <div className="grid grid-cols-3 gap-2 w-full max-w-md mt-2.5">
            {REACTIONS.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => {
                  playClickSound();
                  setReaction(r.id);
                }}
                className={`py-1.5 px-2 rounded-xl border-2 text-xs font-display font-bold flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  reaction === r.id
                    ? 'border-amber-400 bg-amber-400/20 text-amber-200 shadow-md scale-[1.03]'
                    : 'border-white/15 bg-white/5 text-slate-200 hover:border-purple-400/50'
                }`}
              >
                <span>{r.icon}</span>
                <span className="truncate">{r.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-2.5 bg-[#14082c]/90 border border-purple-500/40 rounded-2xl px-3.5 py-2 mb-2.5 shrink-0 max-w-xl shadow-md">
          <div className="w-8 h-8 rounded-xl bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-base shrink-0">
            🛰️
          </div>
          <p className="text-slate-100 text-xs sm:text-sm font-bold text-left leading-snug">
            "A full turn around any central intersection always sums to 360° — use what you know to find what is missing!"
          </p>
        </div>

        <button
          onClick={onNext}
          className="btn-gold text-xs sm:text-sm md:text-base font-black px-8 py-2.5 rounded-full flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition shrink-0"
        >
          <span>Start the 3-Part Story Mission</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
