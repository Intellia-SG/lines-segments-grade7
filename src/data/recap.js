// src/data/recap.js — 3 Conceptual Debrief Questions for Reflect Phase
export const RECAP_QUESTIONS = [
  {
    id: 'recap_1',
    prompt:
      'Two straight avenues cross at Metro Junction, forming an angle of 65° and an adjacent angle B along the straight road. What is Angle B, and why?',
    options: [
      { text: '115° — adjacent angles on a straight line sum to 180°', correct: true },
      { text: '65° — adjacent angles at a crossing are always equal', correct: false },
      { text: '25° — adjacent angles on a straight line sum to 90°', correct: false },
      { text: '295° — angles on a straight line sum to 360°', correct: false },
    ],
    explanation:
      'Adjacent angles lying along a straight line are supplementary and sum to 180° (180° − 65° = 115°). Only vertically opposite angles facing each other are equal!',
  },
  {
    id: 'recap_2',
    prompt:
      'Four roads meet at a central roundabout: 95°, 85°, 100°, and a missing angle x. Which equation correctly finds x?',
    options: [
      { text: '95° + 85° + 100° + x = 360°, so x = 80°', correct: true },
      { text: '95° + 85° + 100° + x = 180°, so x = 100°', correct: false },
      { text: 'x = 100° because angles around a roundabout are equal', correct: false },
      { text: '95° + 85° + 100° + x = 90°, so x = 10°', correct: false },
    ],
    explanation:
      'A complete turn around a single vertex (roundabout) always sums to 360°. Adding 95° + 85° + 100° = 280° gives x = 360° − 280° = 80°.',
  },
  {
    id: 'recap_3',
    prompt:
      'On a straight suspension bridge deck, two cable angles are labeled x and 2x. What is the measure of the larger cable angle 2x?',
    options: [
      { text: '120° (since 3x = 180°, x = 60°, and 2x = 120°)', correct: true },
      { text: '60° (since 3x = 180°, so the larger angle is 60°)', correct: false },
      { text: '90° (since two angles on a bridge always split evenly)', correct: false },
      { text: '240° (since 3x = 360°, x = 120°, and 2x = 240°)', correct: false },
    ],
    explanation:
      'Because x and 2x lie on a straight 180° deck, x + 2x = 180° → 3x = 180° → x = 60°. Multiplying by 2 gives the larger angle 2x = 120°.',
  },
];
