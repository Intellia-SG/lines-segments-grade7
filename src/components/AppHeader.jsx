import React, { useRef } from 'react';
import PhaseNav from './PhaseNav.jsx';
import { HomeButton, AudioButton } from './TopBar.jsx';
import { useHeaderHeight } from '../core/hooks/useViewport.js';

/**
 * Fixed, top-centre header cluster: [Home] [Wonder Story Simulate Practice
 * Reflect] [Audio] — all three pieces sit in one flex row so they read as
 * a single continuous control bar. Uses ResizeObserver to dynamically update
 * --header-h to prevent viewport clipping.
 */
export default function AppHeader({ currentPhase, onPhaseClick, audioEnabled, onToggleAudio, onHome }) {
  const headerRef = useRef(null);
  useHeaderHeight(headerRef);

  if (currentPhase === 'intro') {
    return (
      <div ref={headerRef} className="app-header intro-header">
        <AudioButton audioEnabled={audioEnabled} onToggleAudio={onToggleAudio} />
      </div>
    );
  }

  return (
    <div ref={headerRef} className="app-header">
      <HomeButton onHome={onHome} show />
      <PhaseNav currentPhase={currentPhase} onPhaseClick={onPhaseClick} />
      <AudioButton audioEnabled={audioEnabled} onToggleAudio={onToggleAudio} />
    </div>
  );
}
