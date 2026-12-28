// scripts/generate_audio.js
// Pre-generates all Alice voice narrations as .mp3 files into public/assets/audio/
// and writes src/utils/audioMap.js.
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { WORLDS } from '../src/config/worlds.config.js';
import { RECAP_QUESTIONS } from '../src/data/recap.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  for (const envName of ['.env.local', '.env']) {
    const envPath = path.join(__dirname, '..', envName);
    if (!fs.existsSync(envPath)) continue;
    const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
    for (const line of lines) {
      const [key, ...vals] = line.split('=');
      if (key && !process.env[key.trim()]) {
        process.env[key.trim()] = vals.join('=').trim();
      }
    }
  }
}
loadEnv();

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = process.env.VITE_ELEVENLABS_VOICE_ID || 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const VOICE_MODEL = 'eleven_multilingual_v2';
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

const VOICE_SETTINGS = {
  statement: { stability: 0.65, similarity_boost: 0.8, style: 0.3 },
  encouragement: { stability: 0.5, similarity_boost: 0.85, style: 0.6 },
  emphasis: { stability: 0.75, similarity_boost: 0.9, style: 0.2 },
  thinking: { stability: 0.7, similarity_boost: 0.78, style: 0.4 },
  celebration: { stability: 0.45, similarity_boost: 0.85, style: 0.8 },
};

const PHRASES = [
  // INTRO
  {
    text: "Let's join the City Planning Squad and master lines, segments, and angles to rebuild the city!",
    style: 'encouragement',
  },

  // WONDER
  {
    text: "Hmm, I wonder! A city intersection sign fell down before the grand opening! Three streets meet at angles of 95 degrees, 85 degrees, and 100 degrees. A full turn around any central intersection always sums to 360 degrees. What angle does the missing fourth sign need to point at?",
    style: 'thinking',
  },

  // STORY PART A, B, C
  {
    text: "Part A: The Fallen Sign and Naming the Grid. At Metro Junction, interns Kavya and Farhan discover the directional signpost has fallen before grand opening! Survey-drone Vertex projects a digital map so everyone speaks the same language: a Line extends forever both ways with two arrows; a Line Segment connects two fixed endpoints like block A B, so A B plus B C equals A C; a Ray starts at one endpoint and shines one way; and two rays meeting at a Vertex form an Angle: acute under 90 degrees, right 90 degrees, obtuse between 90 and 180 degrees, straight 180 degrees, and reflex over 180 degrees. Key takeaway: Segments have 2 endpoints, rays have 1, lines extend forever, and angles measure the turn at a vertex!",
    style: 'statement',
  },
  {
    text: "Part B: The Three City Angle Rules. Farhan asks how surveyors solve missing angles without climbing every pole. Vertex reveals the 3 core Angle Rules: Rule 1, angles at a single point around a roundabout always sum to 360 degrees. Rule 2, adjacent angles on a straight road are supplementary and sum to 180 degrees, while angles in a square corner are complementary and sum to 90 degrees. Rule 3, when two straight streets cross like an X, the vertically opposite angles facing each other are always equal! Key takeaway: Around a point equals 360 degrees, on a straight line equals 180 degrees, and vertically opposite angles are equal!",
    style: 'statement',
  },
  {
    text: "Part C: Case Solved and Skyline Blueprint Audit. Kavya puts the rules to work on the fallen Metro Junction sign: 95 degrees plus 85 degrees plus 100 degrees equals 280 degrees, leaving 360 degrees minus 280 degrees equals 80 degrees! The signpost clicks safely upright. Next, the squad audits the Harbor Suspension Bridge blueprints where stay-cable angles use unknown variables like x plus 2 x equals 180 degrees, and catches a surveyor who confused 180 degree supplementary angles with equal opposite angles. Now all 3 simulation labs are open! Key takeaway: Write an equation from the angle rule, solve for x, and audit every step before building!",
    style: 'celebration',
  },

  // SIMULATE STATIONS A, B, C INTROS
  {
    text: "Welcome to Station A: Metro Grid Surveyor. Tap the plaza image to spot lines, segments, rays, and vertices, then check block lengths and signal angles.",
    style: 'statement',
  },
  {
    text: "Welcome to Station B: Roundabout and Crossroads. Apply the 360 degree, 180 degree, vertically opposite, and 90 degree angle rules.",
    style: 'statement',
  },
  {
    text: "Welcome to Station C: Skyline Blueprint Auditor. Catch the surveyor mistake and solve the Harbor Bridge angle equation!",
    style: 'statement',
  },

  // SIMULATE FEEDBACKS
  {
    text: "Correct! The crosswalk starts at bollard A and stops at bollard B — two fixed endpoints make a Line Segment!",
    style: 'encouragement',
  },
  {
    text: "Spot on! The straight Metro Rail runs right across the plaza in both directions like an infinite Line!",
    style: 'encouragement',
  },
  {
    text: "Nice eye! The bus corridor starts at the glowing beacon pad P and extends outward in one direction — a Ray!",
    style: 'encouragement',
  },
  {
    text: "Great catch! Two steel arms meet at the glowing pivot joint V — that common meeting point is a Vertex!",
    style: 'encouragement',
  },
  {
    text: "All four geometric features mapped on Metro Junction Plaza! Now open Step 2 for field measurements.",
    style: 'celebration',
  },
  {
    text: "Block length verified! 35 meters plus 50 meters equals 85 meters.",
    style: 'encouragement',
  },
  {
    text: "Signal arm locked at 125 degrees obtuse! Station A field check complete!",
    style: 'celebration',
  },
  {
    text: "Roundabout complete! 95 degrees plus 85 degrees plus 100 degrees plus 80 degrees equals 360 degrees!",
    style: 'encouragement',
  },
  {
    text: "Correct! Adjacent angles on a straight road sum to 180 degrees, so 180 minus 65 equals 115 degrees!",
    style: 'encouragement',
  },
  {
    text: "Vertically opposite angles are equal! Angle C facing 65 degrees is also 65 degrees!",
    style: 'encouragement',
  },
  {
    text: "Corner brace locked! 35 degrees plus 55 degrees equals 90 degrees complementary right angle!",
    style: 'celebration',
  },
  {
    text: "Mistake spotted in Step 3! Now choose the correct geometric fix.",
    style: 'thinking',
  },
  {
    text: "Blueprint audit passed! Adjacent angles on a straight line sum to 180 degrees, so 180 minus 50 equals 130 degrees.",
    style: 'encouragement',
  },
  {
    text: "Bridge equation solved! x equals 60 degrees and 2 x equals 120 degrees! Click Certify Blueprint to finish.",
    style: 'celebration',
  },

  // PRACTICE
  {
    text: "Welcome to Practice City! Choose a world and mode to test your skills across 10 geometry missions.",
    style: 'statement',
  },
  { text: "Excellent geometric precision! You found it!", style: 'encouragement' },
  { text: "Brilliant! Keep going, surveyor!", style: 'encouragement' },
  { text: "That's exactly right! Well done!", style: 'encouragement' },
  {
    text: "Not quite, but good try! Remember, check whether the angles lie on a straight line, around a point, or face each other across an intersection.",
    style: 'thinking',
  },
  { text: "Almost! Double-check your angle addition or subtraction and try again.", style: 'thinking' },
  { text: "You defeated the boss! The Chief City Planner Trophy is yours!", style: 'celebration' },

  // BOSS BATTLE & WORLD COMPLETE
  ...WORLDS.map((w) => ({
    text: `Boss Battle begins against ${w.boss.name}! Use your Angle Rules to claim your badge!`,
    style: 'emphasis',
  })),
  ...WORLDS.flatMap((w) =>
    [0, 1, 2, 3].map((stars) => ({
      text: `${w.name} complete! You earned ${stars} stars!`,
      style: stars >= 2 ? 'celebration' : 'encouragement',
    }))
  ),

  // REFLECT & CELEBRATION
  {
    text: "Reflect Phase! Consolidate your Grade 7 lines, segments, and angle rules with Vertex the Drone.",
    style: 'statement',
  },
  ...RECAP_QUESTIONS.flatMap((q) => [
    { text: 'Spot on! ' + q.explanation, style: 'encouragement' },
    { text: 'Not quite. ' + q.explanation, style: 'thinking' },
  ]),
  {
    text: "Congratulations! You have completed the SegmentQuest City Planning mission! You are now a certified Chief City Planner!",
    style: 'celebration',
  },
];

function sanitizeFilename(text) {
  const hash = crypto.createHash('md5').update(text).digest('hex').slice(0, 10);
  const slug = text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .slice(0, 32);
  return `audio_${slug}_${hash}.mp3`;
}

async function generateAudio(text, style) {
  const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'xi-api-key': API_KEY },
    body: JSON.stringify({ text, model_id: VOICE_MODEL, voice_settings: settings }),
  });
  if (!res.ok) throw new Error(`ElevenLabs error ${res.status}: ${await res.text()}`);
  return Buffer.from(await res.arrayBuffer());
}

(async () => {
  fs.mkdirSync(AUDIO_DIR, { recursive: true });

  const map = {};
  if (fs.existsSync(MAP_PATH)) {
    const content = fs.readFileSync(MAP_PATH, 'utf-8');
    const match = content.match(/export const audioMap = (\{[\s\S]*?\});/);
    if (match) {
      try {
        Object.assign(map, JSON.parse(match[1]));
      } catch {
        // ignore parse errors
      }
    }
  }

  if (!API_KEY) {
    console.log('ℹ️  No VITE_ELEVENLABS_API_KEY found in environment. Keeping existing audioMap entries.');
    return;
  }

  console.log(`🎙️  Generating ${PHRASES.length} Alice phrases...`);
  for (let i = 0; i < PHRASES.length; i++) {
    const p = PHRASES[i];
    const filename = sanitizeFilename(p.text);
    const filePath = path.join(AUDIO_DIR, filename);
    const relPath = `assets/audio/${filename}`;

    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 1000) {
      map[p.text] = relPath;
      console.log(`  ✓ [${i + 1}/${PHRASES.length}] Cached: ${filename}`);
      continue;
    }

    try {
      const buffer = await generateAudio(p.text, p.style);
      fs.writeFileSync(filePath, buffer);
      map[p.text] = relPath;
      console.log(`  ✅ [${i + 1}/${PHRASES.length}] Saved ${filename}`);
      await new Promise((r) => setTimeout(r, 250));
    } catch (err) {
      console.error(`  ❌ [${i + 1}/${PHRASES.length}] Failed: ${err.message}`);
    }
  }

  const mapContent = `// src/utils/audioMap.js\n// AUTO-GENERATED by scripts/generate_audio.js — do not edit by hand.\n\nexport const audioMap = ${JSON.stringify(map, null, 2)};\n`;
  fs.writeFileSync(MAP_PATH, mapContent);
  console.log(`🎉 Audio map updated (${Object.keys(map).length} entries).`);
})();
