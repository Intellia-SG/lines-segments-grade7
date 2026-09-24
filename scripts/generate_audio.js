// scripts/generate_audio.js
// Pre-generates all known narration phrases as .mp3 files into public/assets/audio/
// and writes src/utils/audioMap.js.
// Usage: npm run generate-audio
// Requires: VITE_ELEVENLABS_API_KEY in .env.local

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const [key, ...vals] = line.split('=');
    if (key && !process.env[key.trim()]) {
      process.env[key.trim()] = vals.join('=').trim();
    }
  }
}
loadEnv();

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const VOICE_MODEL = 'eleven_multilingual_v2';
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH  = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

const VOICE_SETTINGS = {
  statement:     { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
  question:      { stability: 0.55, similarity_boost: 0.75, style: 0.50 },
  encouragement: { stability: 0.50, similarity_boost: 0.85, style: 0.60 },
  emphasis:      { stability: 0.75, similarity_boost: 0.90, style: 0.20 },
  thinking:      { stability: 0.70, similarity_boost: 0.78, style: 0.40 },
  celebration:   { stability: 0.45, similarity_boost: 0.85, style: 0.80 },
  instruction:   { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
};

const phrases = [
  // INTRO
  { text: "Let's join the City Planning Squad and master lines, segments, and angles to rebuild the city!", style: 'encouragement' },

  // WONDER
  { text: "Hmm, I wonder! A city intersection sign fell down before the grand opening! Three streets meet at angles of 95 degrees, 85 degrees, and 110 degrees. What angle does the missing fourth sign need to point at?", style: 'encouragement' },
  { text: "A full turn around any central intersection always sums to 360 degrees — use what you know to find what is missing!", style: 'thinking' },
  { text: "Hmm, I wonder! Grand Avenue is a perfectly straight line. A new bike path branches off at an angle of 65 degrees. What is the measure of the angle on the other side of the path?", style: 'encouragement' },
  { text: "Every straight line forms a 180 degrees angle — two angles that make a line are supplementary!", style: 'thinking' },
  { text: "Hmm, I wonder! Two rail tracks cross directly over each other. If one corner angle measures 52 degrees, does the angle directly opposite to it have to be exactly 52 degrees too?", style: 'encouragement' },
  { text: "Vertically opposite angles face each other across an intersection and are always equal!", style: 'thinking' },
  { text: "Hmm, I wonder! A skyscraper corner brace must fit inside a perfect 90 degrees right angle. If the lower strut is set at 38 degrees, what angle must the upper strut have?", style: 'encouragement' },
  { text: "Angles that add up to 90 degrees are complementary — together they form a clean right angle!", style: 'thinking' },
  { text: "Hmm, I wonder! Why do city planners, architects, and drone surveyors rely on angle rules rather than guessing?", style: 'encouragement' },
  { text: "From bridges to satellite grids, lines and angles keep our entire world aligned and standing strong!", style: 'thinking' },

  // STORY — SegmentQuest
  { text: "At the newly built Metro Junction, city planning interns Kavya and Farhan discover an urgent problem: the main directional signpost has toppled over just days before the grand opening! Three roads branch off at angles of 95 degrees, 85 degrees, and 100 degrees, but the fourth angle for the avenue sign is missing. A friendly survey-drone named Vertex swoops in: Don't worry, team — geometry gives us the exact rules to align the entire grid!", style: 'statement' },
  { text: "Vertex projects a glowing digital map. First, every surveyor must speak the same language! A street extending forever in both directions is a line, labeled with arrows on both ends. A single city block with two fixed endpoints is a line segment, like line segment A B. A one-way road or laser beam starting at a point and shooting outward forever is a ray, like ray C D. And whenever two rays meet at a common endpoint, they form a vertex!", style: 'statement' },
  { text: "Farhan spots a pattern on the blueprint. Vertex, are there rules we can rely on every time? Absolutely! hums Vertex. Rule 1: Angles at a single point always sum to 360 degrees. Rule 2: Angles on a straight line always sum to 180 degrees — they are supplementary. Rule 3: When two straight lines cross, the vertically opposite angles facing each other are equal! Together, these three rules can unlock almost any angle in the city.", style: 'statement' },
  { text: "Kavya adds the three known intersection angles: 95 degrees plus 85 degrees plus 100 degrees equals 280 degrees. Subtracting from 360 degrees leaves exactly 80 degrees for the fallen signpost! With the sign perfectly aligned, Vertex activates the city's four simulation stations: Angle Playground, Signpost Alignment, Intersection Fixer, and Blueprint Review. Grab your digital protractors, interns — let's inspect the entire city!", style: 'celebration' },

  // SIMULATE
  { text: "Station one — Angle Playground! Rotate the survey ray to discover acute, right, obtuse, straight, and reflex angles. Let's go!", style: 'statement' },
  { text: "Station two — Signpost Alignment! Rotate the street signpost to match the target bearing within tolerance. You've got this!", style: 'statement' },
  { text: "Station three — Fix the Intersection! Chain two angle rules together to solve for the missing intersection angles step by step.", style: 'statement' },
  { text: "Final station — Blueprint Review! Locate the surveyor's calculation error and correct the geometric misconception!", style: 'statement' },

  // PRACTICE
  { text: "Excellent geometric precision! You found it!", style: 'encouragement' },
  { text: "Brilliant! Keep going, surveyor!", style: 'encouragement' },
  { text: "That's exactly right! Well done!", style: 'encouragement' },
  { text: "Not quite, but good try! Remember, check whether the angles lie on a straight line or around a point.", style: 'thinking' },
  { text: "Almost! Double-check your angle addition or subtraction and try again.", style: 'thinking' },
  { text: "The Boss Battle begins! Use your Angle Rules to defeat the boss and claim your Chief City Planner badge!", style: 'emphasis' },
  { text: "You defeated the boss! The Chief City Planner Trophy is yours!", style: 'celebration' },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 55);
}

async function generateAudio(text, style) {
  const settings = VOICE_SETTINGS[style] ?? VOICE_SETTINGS.statement;
  const res = await fetch(
    `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'xi-api-key': API_KEY },
      body: JSON.stringify({ text, model_id: VOICE_MODEL, voice_settings: settings }),
    }
  );
  if (!res.ok) throw new Error(`ElevenLabs error ${res.status}: ${await res.text()}`);
  const buf = await res.arrayBuffer();
  return Buffer.from(buf);
}

(async () => {
  if (!API_KEY) {
    console.log('ℹ️  No VITE_ELEVENLABS_API_KEY found in .env.local.');
    console.log('   Audio generation skipped. App will function normally using pre-generated/fallback audio.');
    return;
  }

  fs.mkdirSync(AUDIO_DIR, { recursive: true });
  console.log(`🎙️  Generating ${phrases.length} phrases via ElevenLabs (Alice)...`);

  const map = {};
  for (let i = 0; i < phrases.length; i++) {
    const p = phrases[i];
    const filename = `audio_${slugify(p.text)}_${i}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);
    const relPath = `assets/audio/${filename}`;
    map[p.text] = relPath;

    if (fs.existsSync(filePath)) {
      console.log(`  ✓ [${i + 1}/${phrases.length}] Cached: ${filename}`);
      continue;
    }

    try {
      console.log(`  ⏳ [${i + 1}/${phrases.length}] Fetching: "${p.text.slice(0, 40)}..."`);
      const buffer = await generateAudio(p.text, p.style);
      fs.writeFileSync(filePath, buffer);
      console.log(`  ✅ Saved ${filename}`);
    } catch (err) {
      console.error(`  ❌ Failed: ${err.message}`);
    }
  }

  const mapContent = `// src/utils/audioMap.js\n// AUTO-GENERATED by scripts/generate_audio.js — do not edit by hand.\n\nexport const audioMap = ${JSON.stringify(map, null, 2)};\n`;
  fs.writeFileSync(MAP_PATH, mapContent);
  console.log(`🎉 Audio map written to ${MAP_PATH}`);
})();
