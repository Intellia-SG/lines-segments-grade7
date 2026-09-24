// src/features/story/CharacterDialogue.jsx
import React from 'react';
import { CHARACTERS, MASCOT } from '../../config/characters.config.js';

// Map slide index → character: Kavya, Farhan, Vertex
const SLIDE_CHARACTERS = ['kavya', 'farhan', 'drone', 'drone'];

export default function CharacterDialogue({ slideIndex, character, text }) {
  // Support explicit character key or derivation from slideIndex
  const charKey = character || (slideIndex !== undefined ? SLIDE_CHARACTERS[slideIndex] : null) || 'drone';
  const char = CHARACTERS[charKey] || CHARACTERS.drone || {
    name: MASCOT.name,
    emoji: MASCOT.emoji,
    colour: '#ffd54f',
  };

  return (
    <div className="mascot-container" style={{ marginTop: 14 }}>
      <span className="mascot" role="img" aria-label={char.name}>
        {char.emoji}
      </span>
      <div
        className="speech-bubble"
        style={{ borderColor: `${char.colour}66`, color: '#ffffff' }}
      >
        <span style={{ fontWeight: 800, color: char.colour, marginRight: 6 }}>
          {char.name}:
        </span>
        {text}
      </div>
    </div>
  );
}
