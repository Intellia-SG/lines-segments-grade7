// src/utils/narration.js
// Semantic helper functions wrap narration text with an ElevenLabs "style" tag.
// Every string here MUST exactly match the on-screen text shown in UI components (1:1 parity)
// and the `phrases` array in scripts/generate_audio.js, so audioMap.js lookups succeed.
//
// Units and symbols are always spelled out in full in narrated text —
// "degrees" never "°", "line segment A B", "vertically opposite angles" —
// so text-to-speech reads them naturally.

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });

export {
  VOICE_SETTINGS,
  VOICE_ID,
  VOICE_MODEL,
} from '../config/audio.config.js';

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [cheer("Let's join the City Planning Squad and master lines, segments, and angles to rebuild the city!")];
}

// Spells out math symbols, degrees, and abbreviations in full for speech
function spellGeometryUnits(text) {
  return text
    .replace(/(\d+(?:\.\d+)?)\s*°/g, '$1 degrees')
    .replace(/\bAB\b/g, 'line segment A B')
    .replace(/\bBC\b/g, 'line segment B C')
    .replace(/\bAC\b/g, 'line segment A C')
    .replace(/\bMN\b/g, 'line segment M N')
    .replace(/\bPQ\b/g, 'ray P Q')
    .replace(/(\d+(?:\.\d+)?)\s*m\b/g, '$1 meters');
}

// ─── WONDER ──────────────────────────────────────────────────────────────
export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${spellGeometryUnits(wonder.question)}`),
    think(spellGeometryUnits(wonder.subtext)),
  ];
}

// ─── STORY — "SegmentQuest: The City Planning Bureau" ─────────────────────
export const storyNarrations = {
  segmentQuest: [
    say("At the newly built Metro Junction, city planning interns Kavya and Farhan discover an urgent problem: the main directional signpost has toppled over just days before the grand opening! Three roads branch off at angles of 95 degrees, 85 degrees, and 100 degrees, but the fourth angle for the avenue sign is missing. A friendly survey-drone named Vertex swoops in: Don't worry, team — geometry gives us the exact rules to align the entire grid!"),
    say("Vertex projects a glowing digital map. First, every surveyor must speak the same language! A street extending forever in both directions is a line, labeled with arrows on both ends. A single city block with two fixed endpoints is a line segment, like line segment A B. A one-way road or laser beam starting at a point and shooting outward forever is a ray, like ray C D. And whenever two rays meet at a common endpoint, they form a vertex!"),
    say("Farhan spots a pattern on the blueprint. Vertex, are there rules we can rely on every time? Absolutely! hums Vertex. Rule 1: Angles at a single point always sum to 360 degrees. Rule 2: Angles on a straight line always sum to 180 degrees — they are supplementary. Rule 3: When two straight lines cross, the vertically opposite angles facing each other are equal! Together, these three rules can unlock almost any angle in the city."),
    celebrate("Kavya adds the three known intersection angles: 95 degrees plus 85 degrees plus 100 degrees equals 280 degrees. Subtracting from 360 degrees leaves exactly 80 degrees for the fallen signpost! With the sign perfectly aligned, Vertex activates the city's four simulation stations: Angle Playground, Signpost Alignment, Intersection Fixer, and Blueprint Review. Grab your digital protractors, interns — let's inspect the entire city!"),
  ],
};

// ─── SIMULATE ────────────────────────────────────────────────────────────
const SIMULATION_NARRATIONS = [
  [say("Station one — Angle Playground! Rotate the survey ray to discover acute, right, obtuse, straight, and reflex angles. Let's go!")],
  [say("Station two — Signpost Alignment! Rotate the street signpost to match the target bearing within tolerance. You've got this!")],
  [say("Station three — Fix the Intersection! Chain two angle rules together to solve for the missing intersection angles step by step.")],
  [say("Final station — Blueprint Review! Locate the surveyor's calculation error and correct the geometric misconception!")],
];

export function simulationStationNarration(stationIndex) {
  return SIMULATION_NARRATIONS[stationIndex] ?? [];
}

// ─── PRACTICE ────────────────────────────────────────────────────────────
export const CORRECT_NARRATIONS = [
  cheer("Excellent geometric precision! You found it!"),
  cheer("Brilliant! Keep going, surveyor!"),
  cheer("That's exactly right! Well done!"),
];

export const WRONG_NARRATIONS = [
  think("Not quite, but good try! Remember, check whether the angles lie on a straight line or around a point."),
  think("Almost! Double-check your angle addition or subtraction and try again."),
];

export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Use your Angle Rules to defeat the boss and claim your Chief City Planner badge!")];
}

export function bossWinNarration() {
  return [celebrate("You defeated the boss! The Chief City Planner Trophy is yours!")];
}
