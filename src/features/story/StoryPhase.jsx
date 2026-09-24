// src/features/story/StoryPhase.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CharacterDialogue from './CharacterDialogue.jsx';
import Button from '../../components/Button.jsx';
import { STORY_SLIDES } from './storyScripts/slides.js';
import { storyNarrations } from '../../utils/narration.js';

// Import story images directly so Vite resolves them
import story1 from '../../assets/story/1.png';
import story2 from '../../assets/story/2.png';
import story3 from '../../assets/story/3.png';
import story4 from '../../assets/story/4.png';

const SLIDE_IMAGES = [story1, story2, story3, story4];

const CHAR_DIALOGUE = [
  "Let's help Kavya and Farhan solve the fallen sign! 🪧",
  'Points, lines, segments, and rays — every symbol matters! 🗺️',
  'Point = 360°, Line = 180°, Vertical = Equal! 📐',
  'All stations open — time to survey the city! 🛰️',
];

function SlideImage({ src, alt, onZoom }) {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (errored) {
    return (
      <div className="story-image-placeholder">
        <span className="story-image-placeholder-icon">📐</span>
        <span>Survey Blueprint Artwork</span>
      </div>
    );
  }

  return (
    <div
      className="story-image-container"
      onClick={onZoom}
      title="Click to view full image in high resolution"
    >
      <img
        src={src}
        alt={alt}
        className="story-image-element"
        onError={() => setErrored(true)}
      />
      <button
        type="button"
        className="story-image-zoom-btn"
        onClick={(e) => {
          e.stopPropagation();
          onZoom?.();
        }}
        aria-label="Enlarge image to full resolution"
        title="View full resolution image"
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
          <line x1="11" y1="8" x2="11" y2="14" />
          <line x1="8" y1="11" x2="14" y2="11" />
        </svg>
        <span>Full View</span>
      </button>
    </div>
  );
}

export default function StoryPhase({ onComplete, playNarration, stop }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const narrationSlideRef = useRef(-1);

  const total = STORY_SLIDES.length;
  const slide = STORY_SLIDES[currentSlide];
  const isLast = currentSlide === total - 1;
  const progress = ((currentSlide + 1) / total) * 100;

  useEffect(() => {
    const seg = storyNarrations.segmentQuest?.[currentSlide];
    if (seg) {
      narrationSlideRef.current = currentSlide;
      playNarration?.([seg]);
    }

    return () => {
      stop?.();
    };
  }, [currentSlide, playNarration, stop]);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsZoomed(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const goTo = (idx) => {
    stop?.();
    setIsZoomed(false);
    setDirection(idx > currentSlide ? 1 : -1);
    setCurrentSlide(idx);
  };

  const goNext = () => (isLast ? onComplete?.() : goTo(currentSlide + 1));
  const goBack = () => currentSlide > 0 && goTo(currentSlide - 1);

  return (
    <div className="story-screen">
      <div className="story-card glass-card">
        {/* Progress bar + slide counter */}
        <div className="story-progress-header">
          <div className="story-progress-bar-track">
            <motion.div
              className="story-progress-bar-fill"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>
          <span className="story-slide-counter">
            {currentSlide + 1} / {total}
          </span>
        </div>

        {/* Main content: side-by-side layout */}
        <div className="story-main-layout">
          {/* Left: Slide image */}
          <div className="story-image-side">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide}
                custom={direction}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.3 } }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
                style={{
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <SlideImage
                  src={SLIDE_IMAGES[currentSlide]}
                  alt={`Story Panel ${currentSlide + 1}: ${slide.title}`}
                  onZoom={() => setIsZoomed(true)}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Text + speech bubble + buttons */}
          <div className="story-text-side">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide}
                custom={direction}
                initial={{ opacity: 0, x: direction * 16 }}
                animate={{ opacity: 1, x: 0, transition: { duration: 0.28 } }}
                exit={{ opacity: 0, x: -direction * 16, transition: { duration: 0.18 } }}
                style={{ display: 'flex', flexDirection: 'column', gap: 10 }}
              >
                <h2 className="story-slide-title">{slide.title}</h2>
                <p className="story-slide-body">{slide.text}</p>
                {slide.highlight && (
                  <div className="story-highlight-box">{slide.highlight}</div>
                )}
                {slide.answer && (
                  <div className="story-answer-box">{slide.answer}</div>
                )}
              </motion.div>
            </AnimatePresence>

            <CharacterDialogue
              slideIndex={currentSlide}
              text={CHAR_DIALOGUE[currentSlide] ?? "Let's investigate!"}
            />

            <div className="story-nav-footer">
              <Button
                variant="outline"
                size="md"
                onClick={goBack}
                disabled={currentSlide === 0}
              >
                ← Back
              </Button>
              <Button variant="primary" size="md" onClick={goNext}>
                {isLast ? "Begin Simulation! 🧪" : 'Next →'}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox modal for ultra-clear full resolution image viewing */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            className="story-lightbox-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsZoomed(false)}
          >
            <motion.div
              className="story-lightbox-content"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="story-lightbox-close"
                onClick={() => setIsZoomed(false)}
                aria-label="Close full view"
              >
                ✕
              </button>
              <img
                src={SLIDE_IMAGES[currentSlide]}
                alt={`Story Panel ${currentSlide + 1}: ${slide.title}`}
                className="story-lightbox-img"
              />
              <div className="story-lightbox-caption">
                <span className="story-lightbox-slide-num">
                  Panel {currentSlide + 1} of {total}
                </span>
                <span className="story-lightbox-title">{slide.title}</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
