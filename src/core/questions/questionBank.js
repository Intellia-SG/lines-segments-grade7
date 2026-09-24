// src/core/questions/questionBank.js
// Procedural question generator — 100 questions, 10 worlds, 10 types
// Topic: Lines and Segments (Grade 7, CCSS 7.G.B.5 / Sec 1 Lines & Angles)
import { WORLDS, BADGES } from '../../config/worlds.config.js';
import {
  pickCleanAngle,
  pickCleanSegment,
  missingAtPoint,
  missingOnLine,
  verticalAngle,
  complement,
  supplement,
  classifyAngle,
  solveLinearAngleEq,
} from '../../utils/lineSegmentsMath.js';

export function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

// Ensure 4 unique options for numerical angle questions
function angleOptionsWithMisconceptions(correct, misconceptions = [], min = 15, max = 165) {
  const opts = new Set([`${correct}°`]);

  // Try to add valid misconceptions first
  for (const m of misconceptions) {
    if (m > 0 && m < 360 && m !== correct && m % 5 === 0) {
      opts.add(`${m}°`);
      if (opts.size >= 4) break;
    }
  }

  // Fill remainder with plausible multiples of 5
  const spreads = [10, -10, 15, -15, 20, -20, 25, -25, 30, -30];
  for (const sp of shuffleArray(spreads)) {
    if (opts.size >= 4) break;
    const cand = correct + sp;
    if (cand >= min && cand <= max && cand !== correct) {
      opts.add(`${cand}°`);
    }
  }

  // Fallback guard
  let step = 5;
  while (opts.size < 4) {
    const cand = correct + step;
    if (cand >= 5 && cand <= 175) opts.add(`${cand}°`);
    step += 5;
  }

  return {
    options: shuffleArray([...opts]).slice(0, 4),
    correctAnswer: `${correct}°`,
  };
}

// Ensure 4 unique options for segment length questions
function segmentOptions(correct, sumMisconception) {
  const opts = new Set([`${correct} m`]);
  if (sumMisconception && sumMisconception !== correct) {
    opts.add(`${sumMisconception} m`);
  }

  const deltas = [5, -5, 10, -10, 15, -15, 20, -20];
  for (const d of shuffleArray(deltas)) {
    if (opts.size >= 4) break;
    const val = correct + d;
    if (val > 0 && val !== correct) {
      opts.add(`${val} m`);
    }
  }

  let offset = 5;
  while (opts.size < 4) {
    const val = correct + offset;
    opts.add(`${val} m`);
    offset += 5;
  }

  return {
    options: shuffleArray([...opts]).slice(0, 4),
    correctAnswer: `${correct} m`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// World 0: Street Map Basics (points, lines, segments, rays)
// ═══════════════════════════════════════════════════════════════════
export function genQ_World0(id, diff) {
  const figures = [
    {
      figureType: 'segment',
      name: 'Line segment MN',
      label: 'between point M and point N with two fixed endpoints',
      options: ['Line segment MN', 'Ray MN', 'Line MN', 'Angle MN'],
      correctAnswer: 'Line segment MN',
      explanation: 'A line segment has two definite endpoints and a measurable length.',
      hint1: 'Look at the endpoints: both ends stop at points M and N.',
      visualData: { points: ['M', 'N'], hasArrows: [false, false] },
    },
    {
      figureType: 'ray',
      name: 'Ray PQ',
      label: 'starting at point P and extending infinitely through point Q',
      options: ['Ray PQ', 'Line segment PQ', 'Line PQ', 'Angle PQ'],
      correctAnswer: 'Ray PQ',
      explanation: 'A ray has one fixed endpoint (initial point) and extends forever in one direction.',
      hint1: 'Notice that it starts at point P and has an arrow at point Q.',
      visualData: { points: ['P', 'Q'], hasArrows: [false, true] },
    },
    {
      figureType: 'line',
      name: 'Line AB',
      label: 'passing through points A and B and extending without end in both directions',
      options: ['Line AB', 'Line segment AB', 'Ray AB', 'Vertex AB'],
      correctAnswer: 'Line AB',
      explanation: 'A line has no endpoints and extends infinitely in two opposite directions with arrows on both ends.',
      hint1: 'Both ends have arrows showing infinite extension.',
      visualData: { points: ['A', 'B'], hasArrows: [true, true] },
    },
    {
      figureType: 'vertex',
      name: 'Vertex V',
      label: 'the common endpoint where two street rays meet to form an angle',
      options: ['Vertex', 'Midpoint', 'Perpendicular', 'Segment'],
      correctAnswer: 'Vertex',
      explanation: 'The point where two rays or lines meet to form an angle is called the vertex.',
      hint1: 'Vertex the Drone is named after this exact geometric feature!',
      visualData: { points: ['A', 'V', 'B'], isAngle: true },
    },
  ];

  const item = figures[(diff + id.length) % figures.length];
  return {
    id,
    type: 'points_lines_rays_notation',
    world: 0,
    difficulty: diff,
    visual: 'point_line_ray',
    visualData: item.visualData,
    questionText: `On the city map, which term correctly describes the figure ${item.label}?`,
    options: shuffleArray(item.options),
    correctAnswer: item.correctAnswer,
    explanation: item.explanation,
    hint1: item.hint1,
    hint2: 'Remember: segments have 2 endpoints, rays have 1, lines have none (arrows on both ends).',
  };
}

// ═══════════════════════════════════════════════════════════════════
// World 1: Block Lengths (segment addition: AB + BC = AC)
// ═══════════════════════════════════════════════════════════════════
export function genQ_World1(id, diff) {
  const streetNames = ['Grand Avenue', 'Maple Boulevard', 'Pine Street', 'Orchard Road', 'Marina Way'];
  const street = pick(streetNames);
  const part1 = pickCleanSegment(25, 120, 5);
  const part2 = pickCleanSegment(20, 95, 5);
  const total = part1 + part2;

  const askForTotal = Math.random() < 0.35;
  if (askForTotal) {
    const qOpts = segmentOptions(total, part1 + 10);
    return {
      id,
      type: 'segment_length_addition',
      world: 1,
      difficulty: diff,
      visual: 'segment_line',
      visualData: { p1: 'A', p2: 'B', p3: 'C', len1: part1, len2: part2, lenTotal: null },
      questionText: `On ${street}, point B lies between points A and C. If AB = ${part1} m and BC = ${part2} m, what is the total length AC?`,
      options: qOpts.options,
      correctAnswer: qOpts.correctAnswer,
      explanation: `Segment addition: AC = AB + BC = ${part1} m + ${part2} m = ${total} m.`,
      hint1: 'Add the two sub-block lengths together: AB + BC = AC.',
      hint2: `${part1} + ${part2} = ?`,
    };
  }

  // Ask for missing sub-segment BC = AC - AB
  const qOpts = segmentOptions(part2, total + part1);
  return {
    id,
    type: 'segment_length_addition',
    world: 1,
    difficulty: diff,
    visual: 'segment_line',
    visualData: { p1: 'A', p2: 'B', p3: 'C', len1: part1, len2: '?', lenTotal: total },
    questionText: `On ${street}, point B lies between A and C. The full block AC = ${total} m and AB = ${part1} m. What is the length of BC?`,
    options: qOpts.options,
    correctAnswer: qOpts.correctAnswer,
    explanation: `By segment addition, BC = AC − AB = ${total} m − ${part1} m = ${part2} m.`,
    hint1: 'Subtract the known segment AB from the total length AC.',
    hint2: `${total} − ${part1} = ?`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// World 2: Signal Junction (classify angle by measure)
// ═══════════════════════════════════════════════════════════════════
export function genQ_World2(id, diff) {
  const angles = [
    { angle: 45, type: 'Acute angle', desc: 'less than 90°' },
    { angle: 65, type: 'Acute angle', desc: 'less than 90°' },
    { angle: 90, type: 'Right angle', desc: 'exactly 90°' },
    { angle: 115, type: 'Obtuse angle', desc: 'greater than 90° and less than 180°' },
    { angle: 135, type: 'Obtuse angle', desc: 'greater than 90° and less than 180°' },
    { angle: 160, type: 'Obtuse angle', desc: 'greater than 90° and less than 180°' },
    { angle: 180, type: 'Straight angle', desc: 'exactly 180° (a straight line)' },
    { angle: 220, type: 'Reflex angle', desc: 'greater than 180° and less than 360°' },
  ];

  const item = pick(angles);
  const allTypes = ['Acute angle', 'Right angle', 'Obtuse angle', 'Straight angle', 'Reflex angle'];
  const distractors = allTypes.filter(t => t !== item.type).slice(0, 3);
  const options = shuffleArray([item.type, ...distractors]);

  return {
    id,
    type: 'angle_types_by_measure',
    world: 2,
    difficulty: diff,
    visual: 'angle_single',
    visualData: { angle: item.angle },
    questionText: `A traffic signal arm at Signal Junction is angled at ${item.angle}°. What type of angle is this?`,
    options,
    correctAnswer: item.type,
    explanation: `An angle measuring ${item.angle}° is a ${item.type.toLowerCase()} because it is ${item.desc}.`,
    hint1: 'Compare the angle to 90° (a square corner) and 180° (a flat line).',
    hint2: 'Acute < 90°, Right = 90°, Obtuse = 90°–180°, Straight = 180°, Reflex > 180°.',
  };
}

// ═══════════════════════════════════════════════════════════════════
// World 3: Traffic Circle (angles at a point sum to 360°)
// ═══════════════════════════════════════════════════════════════════
export function genQ_World3(id, diff) {
  // Four angles summing to 360°
  const a1 = pickCleanAngle(70, 110, 5);
  const a2 = pickCleanAngle(60, 100, 5);
  const a3 = pickCleanAngle(75, 115, 5);
  const missing = 360 - (a1 + a2 + a3);

  // If missing is out of clean bounds, adjust a3
  const validMissing = (missing >= 20 && missing <= 150) ? missing : 85;
  const validA3 = 360 - (a1 + a2 + validMissing);

  const known = [a1, a2, validA3];
  const qOpts = angleOptionsWithMisconceptions(validMissing, [
    180 - validMissing, // misconception: thinking sum is 180
    360 - a1 - a2,
    validMissing + 10,
  ]);

  return {
    id,
    type: 'angles_at_a_point',
    world: 3,
    difficulty: diff,
    visual: 'angles_at_point',
    visualData: { angles: [a1, a2, validA3, '?'] },
    questionText: `Four streets meet at a central roundabout. Three of the angles between them measure ${a1}°, ${a2}°, and ${validA3}°. What is the measure of the fourth angle?`,
    options: qOpts.options,
    correctAnswer: qOpts.correctAnswer,
    explanation: `Angles at a point sum to 360°. Fourth angle = 360° − (${a1}° + ${a2}° + ${validA3}°) = 360° − ${a1 + a2 + validA3}° = ${validMissing}°.`,
    hint1: 'A full turn around a point equals 360°.',
    hint2: `Add the three known angles (${a1} + ${a2} + ${validA3} = ${a1 + a2 + validA3}), then subtract from 360°.`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// World 4: Straight Avenue (angles on a line sum to 180°)
// ═══════════════════════════════════════════════════════════════════
export function genQ_World4(id, diff) {
  const given = pickCleanAngle(35, 145, 5);
  const missing = 180 - given;
  const qOpts = angleOptionsWithMisconceptions(missing, [
    given, // misconception: thinking angles are equal
    90 - (given > 90 ? given - 90 : given), // misconception: 90 sum
    360 - given, // full turn misconception
  ]);

  return {
    id,
    type: 'angles_on_a_line',
    world: 4,
    difficulty: diff,
    visual: 'angles_on_line',
    visualData: { angle1: given, angle2: '?' },
    questionText: `Two adjacent street angles lie on Straight Avenue, which forms a straight line. If one angle is ${given}°, what is the measure of the other angle?`,
    options: qOpts.options,
    correctAnswer: qOpts.correctAnswer,
    explanation: `Angles on a straight line are supplementary and sum to 180°. Missing angle = 180° − ${given}° = ${missing}°.`,
    hint1: 'A straight line has an angle of 180°.',
    hint2: `180° − ${given}° = ?`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// World 5: Crossroads (vertically opposite angles are equal)
// ═══════════════════════════════════════════════════════════════════
export function genQ_World5(id, diff) {
  const angle = pickCleanAngle(30, 150, 5);
  const supp = 180 - angle;
  // Misconceptions: thinking vertical angles are supplementary (supp) or complementary (90 - a)
  const qOpts = angleOptionsWithMisconceptions(angle, [
    supp,
    Math.abs(90 - angle),
    supp + 10,
  ]);

  return {
    id,
    type: 'vertical_angles',
    world: 5,
    difficulty: diff,
    visual: 'intersecting_lines',
    visualData: { angle, missingSlot: 'opposite' },
    questionText: `Two straight streets cross at an intersection. One of the angles formed is ${angle}°. What is the measure of the angle vertically opposite to it?`,
    options: qOpts.options,
    correctAnswer: qOpts.correctAnswer,
    explanation: `When two straight lines intersect, vertically opposite angles are equal. Therefore, the opposite angle is also ${angle}°.`,
    hint1: 'Vertically opposite angles face each other across the vertex and are always equal.',
    hint2: 'You do not need to subtract from 180° — vertical angles are identical in measure!',
  };
}

// ═══════════════════════════════════════════════════════════════════
// World 6: Twin Towers (complementary angles sum to 90°)
// ═══════════════════════════════════════════════════════════════════
export function genQ_World6(id, diff) {
  const given = pickCleanAngle(15, 75, 5);
  const missing = 90 - given;
  const qOpts = angleOptionsWithMisconceptions(missing, [
    180 - given, // major misconception: using 180 instead of 90
    given,
    180 - missing,
  ]);

  return {
    id,
    type: 'complementary_angles',
    world: 6,
    difficulty: diff,
    visual: 'angle_pair',
    visualData: { type: 'complementary', angle1: given, angle2: '?' },
    questionText: `Two angles in a corner brace between Twin Towers are complementary. If one angle measures ${given}°, what is the measure of the other angle?`,
    options: qOpts.options,
    correctAnswer: qOpts.correctAnswer,
    explanation: `Complementary angles add up to 90°. Missing angle = 90° − ${given}° = ${missing}°.`,
    hint1: 'Complementary angles add up to a right angle (90°).',
    hint2: `90° − ${given}° = ?`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// World 7: Bridge Span (supplementary & adjacent angles)
// ═══════════════════════════════════════════════════════════════════
export function genQ_World7(id, diff) {
  // Linear ratio pairs strictly yielding multiples of 5° on 180°:
  // r=2 => x=60, 2x=120
  // r=3 => x=45, 3x=135
  // r=5 => x=30, 5x=150
  // r=8 => x=20, 8x=160
  const ratios = [
    { r: 2, x: 60, big: 120, text: 'One angle is twice as large as the other.' },
    { r: 3, x: 45, big: 135, text: 'One angle is three times as large as the other.' },
    { r: 5, x: 30, big: 150, text: 'One angle is five times as large as the other.' },
    { r: 8, x: 20, big: 160, text: 'One angle is eight times as large as the other.' },
  ];
  const item = ratios[(diff + id.length) % ratios.length];

  const askForLarger = Math.random() < 0.5;
  const ans = askForLarger ? item.big : item.x;
  const other = askForLarger ? item.x : item.big;

  const qOpts = angleOptionsWithMisconceptions(ans, [
    other,
    90 - (item.x % 90),
    180 - ans + 10,
  ]);

  return {
    id,
    type: 'supplementary_adjacent_angles',
    world: 7,
    difficulty: diff,
    visual: 'angles_on_line',
    visualData: { angle1: `${item.r > 1 ? item.r : ''}x`, angle2: 'x' },
    questionText: `On a bridge cable support, two adjacent angles form a straight line. ${item.text} What is the measure of the ${askForLarger ? 'larger' : 'smaller'} angle?`,
    options: qOpts.options,
    correctAnswer: qOpts.correctAnswer,
    explanation: `Let the smaller angle be x. Then x + ${item.r}x = 180° ⇒ ${item.r + 1}x = 180° ⇒ x = ${item.x}°. The ${askForLarger ? 'larger' : 'smaller'} angle is ${ans}°.`,
    hint1: `The two angles sum to 180°. Write an equation: x + ${item.r}x = 180°.`,
    hint2: `${item.r + 1}x = 180° gives x = ${item.x}°. ${askForLarger ? `Multiply by ${item.r} to get the larger angle.` : ''}`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// World 8: Skyline Blueprint (multi-step angle equations)
// ═══════════════════════════════════════════════════════════════════
export function genQ_World8(id, diff) {
  // Problems strictly yielding whole multiples of 5°:
  const problems = [
    {
      c1: 1, c2: 2, x: 60, targetAngle: 120, label: '2x',
      text: 'On the skyline tower strut, angles x and 2x lie on a straight avenue. Find the measure of angle 2x.',
      correct: 120,
      steps: 'x + 2x = 180° ⇒ 3x = 180° ⇒ x = 60°. Then 2x = 2(60°) = 120°.',
    },
    {
      c1: 3, c2: 1, x: 45, targetAngle: 45, label: 'x',
      text: 'Two adjacent angles on a straight wall blueprint measure 3x and x. Find the value of x.',
      correct: 45,
      steps: '3x + x = 180° ⇒ 4x = 180° ⇒ x = 45°.',
    },
    {
      c1: 4, c2: 2, x: 30, targetAngle: 60, label: '2x',
      text: 'Two angles on a straight avenue measure 4x and 2x. Find the value of 2x.',
      correct: 60,
      steps: '4x + 2x = 180° ⇒ 6x = 180° ⇒ x = 30°. Then 2x = 2(30°) = 60°.',
    },
    {
      c1: 5, c2: 1, x: 30, targetAngle: 150, label: '5x',
      text: 'Two adjacent angles on a straight skyline beam measure 5x and x. Find the value of 5x.',
      correct: 150,
      steps: '5x + x = 180° ⇒ 6x = 180° ⇒ x = 30°. Then 5x = 5(30°) = 150°.',
    },
  ];

  const p = problems[(diff + id.length) % problems.length];
  const qOpts = angleOptionsWithMisconceptions(p.correct, [
    p.x, // misconception: reporting x instead of the angle
    180 - p.correct,
    p.correct + 10,
  ]);

  return {
    id,
    type: 'multi_step_angle_reasoning',
    world: 8,
    difficulty: diff,
    visual: 'composite_figure',
    visualData: { expr1: `${p.c1}x`, expr2: `${p.c2}x` },
    questionText: p.text,
    options: qOpts.options,
    correctAnswer: qOpts.correctAnswer,
    explanation: p.steps,
    hint1: `First set up the straight-line equation: ${p.c1}x + ${p.c2}x = 180°.`,
    hint2: `Combine terms to solve for x, then calculate the required angle.`,
  };
}

// ═══════════════════════════════════════════════════════════════════
// World 9: Grand Opening (mixed review finale)
// ═══════════════════════════════════════════════════════════════════
export function genQ_World9(id, diff) {
  // Capstone CCSS 7.G.B.5 challenge: multi-rule synthesis
  const grandProblems = [
    {
      text: 'Three roads meet at a roundabout: 2x, x + 10°, and 3x − 10°, completing a full 360° turn. Find x.',
      correct: 60,
      steps: '2x + (x + 10°) + (3x − 10°) = 360° ⇒ 6x = 360° ⇒ x = 60°.',
      visualData: { angles: ['2x', 'x + 10°', '3x - 10°'] },
    },
    {
      text: 'Two straight roads intersect. Angle A and angle B are vertically opposite. If angle A = 3x and angle B = x + 50°, find x.',
      correct: 25,
      steps: 'Vertically opposite angles are equal: 3x = x + 50° ⇒ 2x = 50° ⇒ x = 25°.',
      visualData: { angle: 75, missingSlot: 'opposite' },
    },
    {
      text: 'Angles on a straight avenue measure 2x and 70°. Find the value of x.',
      correct: 55,
      steps: '2x + 70° = 180° ⇒ 2x = 110° ⇒ x = 55°.',
      visualData: { angle1: '2x', angle2: 70 },
    },
    {
      text: 'Two angles are complementary. One is 2x and the other is x + 15°. What is x?',
      correct: 25,
      steps: '2x + (x + 15°) = 90° ⇒ 3x + 15° = 90° ⇒ 3x = 75° ⇒ x = 25°.',
      visualData: { type: 'complementary', angle1: '2x', angle2: 'x + 15°' },
    },
  ];

  const gp = grandProblems[(diff + id.length) % grandProblems.length];
  const qOpts = angleOptionsWithMisconceptions(gp.correct, [
    gp.correct * 2,
    180 - gp.correct,
    gp.correct + 10,
  ]);

  return {
    id,
    type: 'mixed_review',
    world: 9,
    difficulty: diff,
    visual: 'composite_figure',
    visualData: gp.visualData,
    questionText: `Grand Opening Inspection: ${gp.text}`,
    options: qOpts.options,
    correctAnswer: qOpts.correctAnswer,
    explanation: gp.steps,
    hint1: 'Identify whether the angles lie on a straight line (180°), around a point (360°), or are equal (vertical angles).',
    hint2: 'Write an equation and isolate x using inverse operations.',
  };
}

const WORLD_GENERATORS = [
  genQ_World0,
  genQ_World1,
  genQ_World2,
  genQ_World3,
  genQ_World4,
  genQ_World5,
  genQ_World6,
  genQ_World7,
  genQ_World8,
  genQ_World9,
];

// Generates 100 questions total: 10 worlds × 10 questions each
export function generateSessionQuestions() {
  const all = [];
  let counter = 1;

  for (let w = 0; w < 10; w++) {
    const genFn = WORLD_GENERATORS[w];
    for (let q = 0; q < 10; q++) {
      const diff = ((w + q) % 3) + 1;
      const qId = `q_w${w}_${q + 1}_${counter++}`;
      all.push(genFn(qId, diff));
    }
  }

  return shuffleArray(all);
}

// ═══════════════════════════════════════════════════════════════════
// Gamification: Badges, Scoring, Stars
// ═══════════════════════════════════════════════════════════════════
export const BADGE_TESTS = {
  first_solve:   (s) => (s.totalScore ?? 0) > 0,
  hot_streak:    (s) => (s.maxStreak ?? 0) >= 5,
  master_streak: (s) => (s.maxStreak ?? 0) >= 10,
  mission_star:  (s) => Boolean(s.simulateDone),
  perfect_score: (s) => (s.worldResults ?? []).some((w) => w && w.correct === w.total && w.total > 0),
  boss_slayer:   (s) => Boolean(s.bossWon),
  cartographer:  (s) => (s.totalQuestions ?? 0) >= 20,
  full_journey:  (s) => Boolean(s.reflectDone),
};

export function checkBadges(sessionState) {
  return BADGES.filter((b) => (BADGE_TESTS[b.id] ? BADGE_TESTS[b.id](sessionState) : false));
}

export function scoreAnswer({ isCorrect, isFirstTry, streak }) {
  if (!isCorrect) return { xp: 0, newStreak: 0 };
  let xp = isFirstTry ? 10 : 5;
  const newStreak = streak + 1;
  if (newStreak >= 5 && newStreak % 5 === 0) xp += 5;
  return { xp, newStreak };
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

export function isWorldUnlocked() {
  return true; // Direct exploration supported across all worlds
}
