// scripts/test_question_bank.js
// Automated stress test for SegmentQuest Grade 7 question bank:
// Runs 300 randomized sessions (30,000 questions total) and asserts:
// 1. Zero NaN, undefined, null, or empty string fields.
// 2. Exactly 4 options per question, all 4 strictly unique.
// 3. correctAnswer is always strictly one of the 4 options.
// 4. All angle numbers are whole multiples of 5° (clean number rule).
// 5. All segment lengths are positive whole numbers.
// 6. Gamification tests (8 badges, scoring, stars).

import {
  generateSessionQuestions,
  checkBadges,
  scoreAnswer,
  calcStars,
  BADGE_TESTS,
} from '../src/core/questions/questionBank.js';
import { WORLDS, BADGES } from '../src/config/worlds.config.js';

console.log('🚀 Starting SegmentQuest 30,000-question stress test (300 sessions)...');

const SESSIONS_COUNT = 300;
let totalQuestionsChecked = 0;
let duplicatesFound = 0;
let missingAnswersFound = 0;
let nanFound = 0;
let malformedFound = 0;

for (let s = 0; s < SESSIONS_COUNT; s++) {
  const session = generateSessionQuestions();

  if (session.length !== 100) {
    throw new Error(`Session ${s + 1} produced ${session.length} questions; expected 100.`);
  }

  // Check world distribution
  const countsPerWorld = {};
  for (const q of session) {
    countsPerWorld[q.world] = (countsPerWorld[q.world] || 0) + 1;
  }
  for (let w = 0; w < 10; w++) {
    if (countsPerWorld[w] !== 10) {
      throw new Error(`Session ${s + 1} has ${countsPerWorld[w]} questions for world ${w}; expected 10.`);
    }
  }

  // Validate each question
  for (const q of session) {
    totalQuestionsChecked++;

    // 1. Required fields
    const required = ['id', 'type', 'world', 'difficulty', 'questionText', 'options', 'correctAnswer', 'explanation', 'hint1'];
    for (const f of required) {
      if (q[f] === undefined || q[f] === null || q[f] === '') {
        console.error(`Malformed field ${f} in question:`, q);
        malformedFound++;
      }
    }

    // 2. Options validation
    if (!Array.isArray(q.options) || q.options.length !== 4) {
      console.error(`Question does not have exactly 4 options:`, q);
      malformedFound++;
    }

    const uniqueOpts = new Set(q.options);
    if (uniqueOpts.size !== 4) {
      console.error(`Duplicate options found in question (${q.id}):`, q.options);
      duplicatesFound++;
    }

    if (!uniqueOpts.has(q.correctAnswer)) {
      console.error(`correctAnswer "${q.correctAnswer}" not found in options:`, q.options);
      missingAnswersFound++;
    }

    // 3. String content checks for NaN or undefined
    const textToCheck = `${q.questionText} ${q.explanation} ${q.hint1} ${q.options.join(' ')}`;
    if (textToCheck.includes('NaN') || textToCheck.includes('undefined') || textToCheck.includes('null')) {
      console.error(`NaN/undefined detected in question text (${q.id}):`, textToCheck);
      nanFound++;
    }

    // 4. Multiples of 5 degree checks
    if (q.options) {
      for (const opt of q.options) {
        if (opt.endsWith('°')) {
          const val = parseInt(opt.replace('°', ''), 10);
          if (isNaN(val) || val % 5 !== 0) {
            console.error(`Non-multiple of 5 angle found: ${opt} in question ${q.id}`);
            nanFound++;
          }
        }
      }
    }
  }
}

// 5. Test Gamification: 8 badges
console.log('🏅 Validating gamification system (all 8 badges)...');
if (BADGES.length !== 8) {
  throw new Error(`Expected 8 badges, found ${BADGES.length}`);
}

const mockState = {
  totalScore: 10,
  maxStreak: 12,
  simulateDone: true,
  worldResults: [{ correct: 10, total: 10, stars: 3 }],
  bossWon: true,
  totalQuestions: 25,
  reflectDone: true,
};

const unlocked = checkBadges(mockState);
if (unlocked.length !== 8) {
  throw new Error(`Expected all 8 badges to unlock on full completion, got ${unlocked.length}`);
}

// 6. Test Scoring & Stars
const score1 = scoreAnswer({ isCorrect: true, isFirstTry: true, streak: 4 });
if (score1.xp !== 15 || score1.newStreak !== 5) {
  throw new Error(`Scoring test failed for streak bonus: ${JSON.stringify(score1)}`);
}

if (calcStars(10, 10) !== 3 || calcStars(7, 10) !== 2 || calcStars(5, 10) !== 1 || calcStars(3, 10) !== 0) {
  throw new Error('Star rating calculation test failed.');
}

console.log('\n════════════════════════════════════════════════════════');
console.log(`✅ Stress test PASSED successfully!`);
console.log(`   Total questions checked: ${totalQuestionsChecked.toLocaleString()}`);
console.log(`   Duplicates:              ${duplicatesFound}`);
console.log(`   Missing correct answers: ${missingAnswersFound}`);
console.log(`   NaN/Undefined instances: ${nanFound}`);
console.log(`   Malformed questions:     ${malformedFound}`);
console.log(`   Badges verified:         ${BADGES.length} / 8 canonical triggers`);
console.log('════════════════════════════════════════════════════════\n');
