// src/utils/narration.js
// Alice voice narration helper — every string maps directly to pre-generated
// ElevenLabs Alice .mp3 assets in public/assets/audio/ (via audioMap.js).

export const INTRO_NARRATION = [
  "Let's join the City Planning Squad and master lines, segments, and angles to rebuild the city!",
];

export const WONDER_NARRATION = [
  "Hmm, I wonder! A city intersection sign fell down before the grand opening! Three streets meet at angles of 95 degrees, 85 degrees, and 110 degrees. What angle does the missing fourth sign need to point at?",
  "A full turn around any central intersection always sums to 360 degrees — use what you know to find what is missing!",
];

export const PRACTICE_INTRO_NARRATION = [
  "Let's join the City Planning Squad and master lines, segments, and angles to rebuild the city!",
];

export const REFLECT_INTRO_NARRATION = [
  "From bridges to satellite grids, lines and angles keep our entire world aligned and standing strong!",
];

export const REFLECT_COMPLETE_NARRATION = [
  "That's exactly right! Well done!",
  "From bridges to satellite grids, lines and angles keep our entire world aligned and standing strong!",
];

export const CORRECT_NARRATIONS = [
  "Excellent geometric precision! You found it!",
  "Brilliant! Keep going, surveyor!",
  "That's exactly right! Well done!",
];

export const WRONG_NARRATIONS = [
  "Not quite, but good try! Remember, check whether the angles lie on a straight line or around a point.",
  "Almost! Double-check your angle addition or subtraction and try again.",
];

export function playCorrectNarration(count = 0) {
  return [CORRECT_NARRATIONS[count % CORRECT_NARRATIONS.length]];
}

export function playWrongNarration(idx = 0) {
  return [WRONG_NARRATIONS[idx % WRONG_NARRATIONS.length]];
}

export function bossBattleNarration() {
  return [
    "The Boss Battle begins! Use your Angle Rules to defeat the boss and claim your Chief City Planner badge!",
  ];
}

export function bossWinNarration() {
  return ["You defeated the boss! The Chief City Planner Trophy is yours!"];
}

export function worldCompleteNarration(stars = 0) {
  return stars >= 2
    ? ["Excellent geometric precision! You found it!"]
    : ["Brilliant! Keep going, surveyor!"];
}
