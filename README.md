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

## Deploying to Vercel via GitHub

This repository is pre-configured for instant zero-configuration deployment to [Vercel](https://vercel.com):

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Organize repo for Vercel deployment"
   git push origin main
   ```

2. **Import into Vercel**:
   - Go to [vercel.com/new](https://vercel.com/new).
   - Connect your GitHub account and select this repository: `lines-segments-grade7`.
   - Vercel automatically detects the **Vite** framework preset:
     - **Build Command**: `vite build` (or `npm run build`)
     - **Output Directory**: `dist`
     - **Install Command**: `npm install`
   - *(Optional)* If you have an ElevenLabs API key, add it under **Environment Variables**:
     - Key: `VITE_ELEVENLABS_API_KEY`
     - Value: `<your-api-key>`
   - Click **Deploy**!

3. **Routing & Caching**:
   - The included [`vercel.json`](./vercel.json) configures single-page app (SPA) rewrites to prevent 404 errors on browser refresh and enables immutable caching for static assets.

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
├── docs/                      # PRD, TRD, and architecture specifications
├── public/
│   ├── assets/audio/          # Pre-generated ElevenLabs mp3 files
│   ├── favicon.svg            # Favicon
│   └── icons.svg              # SVG sprite icons
├── scripts/
│   ├── generate_audio.js      # ElevenLabs batch speech generator
│   ├── clean_audio.js         # Audio cache cleaner
│   └── test_question_bank.js  # 30,000 question bank stress test
├── src/
│   ├── assets/story/          # Story artwork (1376x768 px widescreen)
│   ├── components/            # Reusable UI (AppHeader, LineSegmentVisual, Button, etc.)
│   ├── config/                # Worlds, characters, and audio configurations
│   ├── core/                  # Audio hook, viewport hook, questions engine
│   ├── features/              # Feature modules: wonder, story, simulate, practice, reflect
│   ├── styles/                # Tokens, globals (100dvh + dynamic header height), themes
│   └── utils/                 # Audio engine, narration scripts, lineSegmentsMath
├── index.html
├── package.json
├── vercel.json                # Vercel SPA routing & caching configuration
└── vite.config.js
```
