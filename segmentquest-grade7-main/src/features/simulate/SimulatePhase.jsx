// src/features/simulate/SimulatePhase.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import AnglePlayground from './simulations/AnglePlayground.jsx';
import SignpostAlignment from './simulations/SignpostAlignment.jsx';
import IntersectionFixer from './simulations/IntersectionFixer.jsx';
import BlueprintReview from './simulations/BlueprintReview.jsx';
import Button from '../../components/Button.jsx';
import { simulationStationNarration } from '../../utils/narration.js';

const STATIONS = [
  {
    id: 0,
    icon: '📐',
    title: 'Angle Playground',
    subtitle: 'Concept Discovery Lab',
    tag: 'Station A',
    tagColor: '#ff7043',
    Component: AnglePlayground,
  },
  {
    id: 1,
    icon: '🪧',
    title: 'Signpost Alignment',
    subtitle: 'Build-to-Target Challenge',
    tag: 'Station B',
    tagColor: '#29b6f6',
    Component: SignpostAlignment,
  },
  {
    id: 2,
    icon: '✖️',
    title: 'Fix the Intersection',
    subtitle: 'Multi-Step Angle Rules',
    tag: 'Station C',
    tagColor: '#ab47bc',
    Component: IntersectionFixer,
  },
  {
    id: 3,
    icon: '🔍',
    title: 'Blueprint Review',
    subtitle: 'Error-Detective',
    tag: 'Station D',
    tagColor: '#66bb6a',
    Component: BlueprintReview,
  },
];

function StarRow({ score }) {
  const stars = score >= 3 ? 3 : score >= 2 ? 2 : score >= 1 ? 1 : 0;
  return (
    <div className="star-rating" style={{ fontSize: '1.4rem', margin: '4px 0' }}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>⭐</span>
      ))}
    </div>
  );
}

export default function SimulatePhase({ onComplete, playNarration, audioEnabled }) {
  const [activeStation, setActiveStation] = useState(0);
  const [stationScores, setStationScores] = useState({});
  const [completed, setCompleted] = useState(new Set());
  const [showDone, setShowDone] = useState(false);
  const narrationFiredRef = useRef(new Set());

  useEffect(() => {
    if (!narrationFiredRef.current.has(activeStation)) {
      narrationFiredRef.current.add(activeStation);
      const segs = simulationStationNarration(activeStation);
      if (segs.length) playNarration?.(segs);
    }
  }, [activeStation, playNarration]);

  const handleStationComplete = (score) => {
    const next = new Set(completed).add(activeStation);
    setStationScores((prev) => ({ ...prev, [activeStation]: score }));
    setCompleted(next);
    if (next.size >= STATIONS.length) {
      setShowDone(true);
      return;
    }
    const nextStation = STATIONS.find((s) => !next.has(s.id));
    if (nextStation) setActiveStation(nextStation.id);
  };

  /* ── ALL-DONE SCREEN ── */
  if (showDone) {
    const totalScore = Object.values(stationScores).reduce((a, b) => a + b, 0);
    return (
      <div className="simulate-screen game-scale">
        <motion.div
          className="sim-done-card glass-card"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
        >
          <div style={{ fontSize: '3rem', marginBottom: 8, textAlign: 'center' }}>🏆</div>
          <h2 className="sim-done-title">All City Labs Complete!</h2>
          <p className="sim-done-subtitle">Total Score: {totalScore} / 12</p>
          <div className="sim-done-list">
            {STATIONS.map((s) => (
              <div key={s.id} className="sim-done-row">
                <span className="sim-done-row-label">{s.icon} {s.title}</span>
                <StarRow score={stationScores[s.id] ?? 0} />
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: 14 }}>
            <Button variant="primary" size="lg" onClick={onComplete}>
              Practice Phase! 🎯
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  const station = STATIONS[activeStation];
  const StationComponent = station.Component;
  const allDone = completed.size >= STATIONS.length;

  return (
    <div className="simulate-screen game-scale">
      {/* MAIN LAYOUT: sidebar + workspace */}
      <div className="sim-main-card glass-card">
        {/* LEFT SIDEBAR */}
        <aside className="sim-sidebar">
          {STATIONS.map((s) => {
            const isDone = completed.has(s.id);
            const isActive = activeStation === s.id;
            return (
              <button
                key={s.id}
                className={`sim-sidebar-btn${isActive ? ' active' : ''}${isDone ? ' done' : ''}`}
                onClick={() => setActiveStation(s.id)}
              >
                <span className="sim-sb-icon">{s.icon}</span>
                <span className="sim-sb-info">
                  <span style={{
                    fontSize: '0.78rem', fontWeight: 800, color: isDone ? '#00e676' : s.tagColor,
                    textTransform: 'uppercase', letterSpacing: '0.04em', lineHeight: 1.1,
                  }}>
                    {isDone ? '✓ Done' : s.tag}
                  </span>
                  <span className="sim-sb-title">{s.title}</span>
                  <span className="sim-sb-sub">{s.subtitle}</span>
                </span>
              </button>
            );
          })}

          {/* Go to Practice button */}
          <div className="sim-sidebar-footer">
            <Button
              variant={allDone ? 'primary' : 'outline'}
              size="sm"
              onClick={onComplete}
              style={{ width: '100%', fontSize: '0.85rem' }}
            >
              {allDone ? 'Practice Phase! 🎯' : 'Skip to Practice →'}
            </Button>
          </div>
        </aside>

        {/* WORKSPACE: Active simulation station */}
        <main className="sim-workspace">
          <StationComponent
            onComplete={handleStationComplete}
            audioEnabled={audioEnabled}
          />
        </main>
      </div>
    </div>
  );
}
