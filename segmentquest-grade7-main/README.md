# SegmentQuest — Grade 7 Mathematics

**Module:** Lines and Segments  
**Standard Alignment:** CCSS.MATH.CONTENT.7.G.B.5 / Singapore MOE Secondary 1 (Basic Geometrical Concepts)  
**Target Audience:** Grade 7 / Secondary 1 (Ages 12–13)  
**Story Theme:** City Planning Bureau — Rebuilding the Metro Grid  
**Characters:** Kavya & Farhan (City Planning Interns) and Vertex the Drone 🛰️  

---

## Overview

**SegmentQuest** is an interactive, gamified 5-phase learning experience designed to guide Grade 7 students through geometry fundamentals:
1. **Wonder Phase**: Real-world hook exploring the fallen signpost at a 4-way intersection.
2. **Story Phase**: 4 narrative panels introducing interns Kavya, Farhan, Vertex the Drone, the notation of points/lines/segments/rays, and core Angle Rules.
3. **Simulate Phase**: 4 interactive laboratories:
   - **Angle Playground** (Concept Discovery): Ray rotation, live protractor overlay, dynamic angle-type classification.
   - **Signpost Alignment** (Build-to-Target): Precision bearing rotation within ±2° tolerance across 3 rounds.
   - **Fix the Intersection** (Multi-Step Construction): 2-step guided deduction combining straight-line (180°) and roundabout (360°) rules.
   - **Blueprint Review** (Error-Detective): Diagnosing and correcting the classic misconception between adjacent supplementary angles and vertically opposite angles.
4. **Play / Practice Phase**: 100 procedurally generated questions spanning 10 thematic worlds across 4 practice modes (Guided, Independent, Timed Challenge, Boss Battles).
5. **Reflect Phase**: 3-question conceptual recap quiz, self-assessment, core takeaway cards, and surveyor scorecard.

---

## 10 Thematic Worlds

| # | World | Focus Area | Boss |
|---|---|---|---|
| 0 | Street Map Basics | Points, lines, segments, and rays notation | The Blueprint Ghost 👻 |
| 1 | Block Lengths | Segment length addition ($AB + BC = AC$) | The Missing Block 🧱 |
| 2 | Signal Junction | Classifying angles by measure (acute, right, obtuse, straight, reflex) | The Foggy Signal 🌫️ |
| 3 | Traffic Circle | Angles at a point sum to 360° | The Roundabout Riddle 🌀 |
| 4 | Straight Avenue | Angles on a straight line sum to 180° | The Bent Avenue 〰️ |
| 5 | Crossroads | Vertically opposite angles are equal | The Copycat Crossing 🪞 |
| 6 | Twin Towers | Complementary angles sum to 90° | The Leaning Tower 🗼 |
| 7 | Bridge Span | Supplementary and adjacent angle pairs | The Broken Bridge 🌉 |
| 8 | Skyline Blueprint | Multi-step algebraic angle equations | The Skyline Saboteur 🏙️ |
| 9 | Grand Opening | Comprehensive mixed-review inspection capstone | The Grand Surveyor 🏆 |

---

## Getting Started

### Prerequisites
- Node.js 18+ (tested on Node v24)
- npm 9+

### Installation & Local Development
```bash
# Navigate to project folder
cd segmentquest-grade7-main

# Install dependencies
npm install

# Start local development server
npm run dev

# Run automated 30,000-question stress test
npm run test:stress

# Build for production
npm run build
```

---

## Audio Pipeline

The narration pipeline uses ElevenLabs with voice profile **Alice** (`Xb7hH8MSUJpSbSDYk0k2`).
- To generate static assets:
  ```bash
  npm run generate-audio
  ```
- If no `VITE_ELEVENLABS_API_KEY` is provided, the application functions seamlessly using pre-generated assets or falls back gracefully to silent visual narration without errors.

---

## Architecture & Codebase Layout

```
segmentquest-grade7-main/
├── public/
│   ├── assets/audio/          # Pre-generated ElevenLabs mp3 files
│   ├── favicon.svg            # Favicon
│   └── icons.svg              # SVG sprite icons
├── scripts/
│   ├── generate_audio.js      # ElevenLabs batch speech generator
│   ├── clean_audio.js         # Audio cache cleaner
│   └── test_question_bank.js  # 30,000 question bank stress test
├── src/
│   ├── assets/story/          # 1600x420 px story banner images & art brief
│   ├── components/            # Reusable UI (AppHeader, LineSegmentVisual, Button, etc.)
│   ├── config/                # Worlds, characters, and audio configurations
│   ├── core/                  # Audio hook, viewport hook, questions engine
│   ├── features/              # Feature modules: wonder, story, simulate, practice, reflect
│   ├── styles/                # Tokens, globals (100dvh + dynamic header height), themes
│   └── utils/                 # Audio engine, narration scripts, lineSegmentsMath
├── index.html
├── package.json
└── vite.config.js
```
