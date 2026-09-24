# SegmentQuest — Technical Requirements Document
**Module:** Grade 7 — Lines and Segments
**Companion to:** `SegmentQuest_Grade7_PRD.md`
**Clone source for this build:** `missing-values-grade6-main` (the user-supplied reference zip — this **overrides** the blueprint's default `G2-Money-Money-main`, per the TRD blueprint's own "or the most recently-built module, if specified" clause)
**Target repo name:** `segmentquest-grade7-main` · **package.json name:** `segmentquest-grade7`

---

## 1. Reference Analysis Notes

The clone source was extracted and inspected file-by-file rather than assumed from the blueprint template. It is a **materially evolved** codebase relative to what the blueprint's generic §2 folder skeleton describes — most notably, it has no `components/phases/*` + `components/simulations/*` split at all. The real, wired-in architecture is:

```
src/components/     — shared UI atoms (Button, AppHeader, TopBar, PhaseNav, diagrams, etc.)
src/features/*/     — one folder per phase (wonder, story, simulate, practice, reflect), each self-contained
src/core/           — audio hook, keyboard/viewport hooks, question engine
src/config/         — worlds, characters, audio config
src/utils/          — audio playback, audioMap, narration
```

`App.jsx` imports only from `src/features/*` and `src/components/*` — confirming §1.1's generic "unused duplicate folder" gotcha does **not** manifest as a components-vs-features split here. It manifests differently (see 1.2 below). Below is every gotcha check re-run against this actual repo, plus new findings outside the blueprint's original list.

### 1.1 Gotcha checklist (re-verified against this repo)

| # | Blueprint gotcha | Status in this repo | Decision for SegmentQuest |
|---|---|---|---|
| 1 | Unused duplicate `src/features/*` vs `src/components/*` | Not present in that form. **New instance found:** `src/features/simulate/simulations/` ships 6 station components but `SimulatePhase.jsx` only imports 3 (`ShoppingMission`, `SpaceMission`, `BusinessMission`) — `BalanceLab.jsx`, `MachineFixer.jsx`, `PatternBuilder.jsx` are dead code, never imported anywhere. | Do not clone the 3 unused station files. Build exactly 4 new station files and wire all 4 (see §7) — this also corrects the reference's own drift from the blueprint's "4 stations" standard (it only wires 3). |
| 2 | Hardcoded story-panel count (`storyPanel >= 3`) | **Already fixed** — `StoryPhase.jsx` derives everything from `STORY_SLIDES.length` (`total = STORY_SLIDES.length`, `isLast = currentSlide === total - 1`). No magic number found. | No generalization work needed. Reuse `StoryPhase.jsx` as-is; just supply 4 new `STORY_SLIDES`. |
| 3 | Static vs. procedural question bank | **Compliant** — `questionBank.js` generates all 100 questions from per-world template functions drawing from curated value pools. | Follow the same pattern for Lines & Segments (§6). |
| 4 | Viewport-clipping bug (`100vh` + hardcoded header offset) | **Confirmed present.** `globals.css` line 32: `height: 100vh`; multiple hardcoded `top: 100px` / `top: 92px` / `top: 106px` offsets scattered across phase screens and breakpoints (768px/480px/360px). `core/hooks/useViewport.js` only tracks `window.innerWidth` for mobile/tablet/desktop breakpoints — no `ResizeObserver`, no measured header height anywhere. | **Fix proactively** (per standing instruction): switch `100vh` → `100dvh`; replace hardcoded `top:` offsets with a CSS custom property (`--header-h`) set by a `ResizeObserver` on the actual header element, consumed by every phase screen's `top`/`max-height` rules. |
| 5 | Leftover branding / stale "Singapore MOE" copy | Not found verbatim anywhere in this repo — but the deeper issue the gotcha exists to catch **is** present: the repo's own code comments cite CCSS standards (`CCSS 6.EE.B.5` etc.), not MOE, while the PRD blueprint's §B.1 still instructs MOE research. See PRD §3 for the resolution adopted (CCSS, flagged for confirmation). | Title/meta in `index.html` will read "Lines and Segments \| Intellia Global Grade 7 Math" — no stale prior-module wording to strip since this is a from-scratch topic. |

### 1.2 New findings outside the original gotcha list

| # | Finding | Decision |
|---|---|---|
| 6 | `package.json` ships `"api": "node api/index.js"` and `"dev:full"` scripts, and `vite.config.js` has a dev-time `/api` proxy to `localhost:3001` — but **no `api/` folder exists anywhere in the repo**. Dead, stale references. | Drop the `api`/`dev:full` scripts and the `/api` proxy block from the new build's `package.json`/`vite.config.js` — this module has no backend. |
| 7 | `worlds.config.js`'s `WORLDS` entries omit the `conceptFocus` field the blueprint's fixed world shape (§B.6/TRD §3.1) requires. `BADGES` ships only **7** entries, not the canonical 8 (no distinct 10-streak trigger; no distinct 20+-questions trigger). Gamification helpers (`checkBadges`, `scoreAnswer`, `calcStars`) live inside `core/questions/questionBank.js`, not in separate `utils/badgeEngine.js`/`utils/scoring.js` files as the blueprint's §2.4 assumes. | Restore `conceptFocus` and the full 8-badge set (PRD §9–10) — but keep the **actual** file placement (colocated in `core/questions/`), since that's where the real, working logic lives and everything else already imports from there. |
| 8 | `ReflectPhase.jsx` samples **5** recap questions (`getReflectQuestions(5)`), not the blueprint's standing 3. | Revert to 3 for this build per the standing product spec (flagged as an open question in the PRD in case 5 is actually the newer intended standard). |
| 9 | `narration.js` export names/shapes differ substantially from the blueprint's assumed fixed contract (§2.5). Actual exports: `introNarration()`, `wonderHookNarration(wonder)`, `storyNarrations` (object keyed by module slug, not a `storyNarration(panel)` function), `simulationStationNarration(stationIndex)`, `CORRECT_NARRATIONS`/`WRONG_NARRATIONS` (arrays, not `playCorrectNarration`/`playWrongNarration` functions), `bossBattleNarration()`, `bossWinNarration()`. No standalone hint-narration or district/reflect-complete functions were found in the portion inspected. | Follow the **actual** reference's real export contract, since every calling component already imports these exact names. Do not introduce the blueprint's hypothetical names. |
| 10 | Question object schema differs from the blueprint's fixed shape (§3.3): actual fields are `id, type, world, difficulty, visual, questionText, options, correctAnswer, explanation, hint1, hint2, ...` — no `districtId` (uses `world`), no separate `category` (uses `type`), plus an extra `difficulty` field the blueprint doesn't list. No `DISTRICTS` export exists or is needed — `PracticePhase.jsx` imports `WORLDS` from config directly. | Keep the actual schema (`world`, `type`, `difficulty` included) since every cloned Practice/Play component already expects it. |
| 11 | CSS world-accent tokens are `--world-1` … `--world-10` (1-indexed) while `WORLDS[].id` is 0-indexed. | Keep the reference's 1-indexed CSS token convention for consistency with everything else being cloned; map as `--world-${id + 1}` wherever a component reads a world's accent color from CSS. |
| 12 | No `vercel.json` exists in this repo, despite the blueprint listing it as "fixed, reuse as-is." No `.oxlintrc.json` either — this repo uses a flat `eslint.config.js` (ESLint 9 style) instead of oxlint. | Reuse `eslint.config.js` as-is (not oxlint). Omit `vercel.json` unless the delivery target is confirmed to be Vercel — flag as an open question (§10). |
| 13 | Tech-stack versions differ materially from the blueprint's stated "fixed" pins (blueprint: React 19.2.7, framer-motion 12.42, vite 8.1, oxlint; actual repo: React 18.3.1, framer-motion 11, vite 5.3, eslint). | Build against the **actual, proven-working** pins from this repo (§2) rather than the blueprint's untested newer pins, unless engineering confirms the whole product line has already moved to the newer stack elsewhere. |

## 2. Tech Stack

Pinned to what this repo actually ships and runs (see §1.1 finding #13):

```json
{
  "dependencies": {
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.383.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1"
  },
  "devDependencies": {
    "@types/react": "^18.3.1",
    "@types/react-dom": "^18.3.1",
    "@vitejs/plugin-react": "^4.3.1",
    "autoprefixer": "^10.4.19",
    "postcss": "^8.4.38",
    "tailwindcss": "^3.4.4",
    "vite": "^5.3.1",
    "eslint": "^9.x (flat config, see eslint.config.js)"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "generate-audio": "node scripts/generate_audio.js",
    "clean-audio": "node scripts/clean_audio.js",
    "lint": "eslint src --ext .js,.jsx --report-unused-disable-directives"
  }
}
```
Dropped from the reference (see §1.2 #6): `api`, `dev:full` scripts, `concurrently` dependency, `/api` dev proxy in `vite.config.js`. `vite.config.js` otherwise reused as-is, including its `manualChunks` vendor-splitting (react/framer-motion/lucide) and `base: '/'`.

## 3. Folder Structure

```
segmentquest-grade7-main/
├── public/
│   ├── assets/audio/               # generated .mp3s — see §8
│   ├── favicon.svg                 # reuse as-is
│   └── icons.svg                   # reuse as-is
├── scripts/
│   ├── generate_audio.js           # MODIFY: new `phrases` array
│   └── clean_audio.js              # reuse as-is
├── src/
│   ├── assets/story/                # 1.png..4.png @ 1600×420px placeholders + art-brief README
│   ├── components/
│   │   ├── AppHeader.jsx/.css       # reuse as-is (but see §1.1 #4 — header height now feeds --header-h)
│   │   ├── Button.jsx               # reuse as-is
│   │   ├── TopBar.jsx               # reuse as-is
│   │   ├── PhaseNav.jsx             # reuse as-is
│   │   ├── IntroScreen.jsx          # MODIFY: title/copy only
│   │   ├── FloatingSymbols.jsx      # reuse as-is (optional reskin: ruler/protractor/vertex glyphs)
│   │   ├── ProgressRing.jsx         # reuse as-is
│   │   ├── XPBar.jsx                # reuse as-is
│   │   ├── HintBubble.jsx           # reuse as-is
│   │   ├── FeedbackOverlay.jsx      # reuse as-is
│   │   ├── NumberPad.jsx            # reuse as-is (numeric-entry questions, e.g. "enter the missing angle")
│   │   ├── CoinCounter.jsx          # DROP — money-specific, not used by this topic
│   │   ├── ValueBondDiagram.jsx     # DROP — Grade-6 "missing value" specific visual
│   │   ├── RatioTableDiagram.jsx    # DROP — Grade-6 "missing value" specific visual
│   │   ├── CompareMeansDiagram.jsx  # DROP — Grade-6 "missing value" specific visual
│   │   └── LineSegmentVisual.jsx    # NEW — replaces the 3 dropped diagram components (§5)
│   ├── config/
│   │   ├── worlds.config.js         # MODIFY: 10 worlds + conceptFocus + 8 badges (§7 PRD) + PRACTICE_MODES (reuse table) + XP_REWARDS (reuse as-is)
│   │   ├── characters.config.js     # MODIFY: Kavya / Farhan / Vertex the Drone
│   │   └── audio.config.js          # reuse as-is verbatim
│   ├── core/
│   │   ├── audio/useAudio.js        # reuse as-is
│   │   ├── hooks/useKeyboard.js     # reuse as-is
│   │   ├── hooks/useViewport.js     # MODIFY: add ResizeObserver header-height measurement (§1.1 #4 fix)
│   │   └── questions/
│   │       ├── questionFactory.js   # reuse as-is (session cache/shuffle is topic-agnostic)
│   │       └── questionBank.js      # MODIFY: 10 world-context template generators + colocated `checkBadges`/`scoreAnswer`/`calcStars` (kept here per §1.2 #7)
│   ├── features/
│   │   ├── wonder/
│   │   │   ├── WonderPhase.jsx        # MODIFY: content only
│   │   │   └── wonder.constants.js    # MODIFY: new hook copy (fallen-sign scenario)
│   │   ├── story/
│   │   │   ├── StoryPhase.jsx         # reuse as-is — panel logic already dynamic (§1.1 #2)
│   │   │   ├── CharacterDialogue.jsx  # reuse as-is
│   │   │   └── storyScripts/slides.js # MODIFY: 4 new STORY_SLIDES
│   │   ├── simulate/
│   │   │   ├── SimulatePhase.jsx      # MODIFY: STATIONS array → the 4 new stations; add `audioEnabled` pass-through (enhancement, §9)
│   │   │   └── simulations/
│   │   │       ├── AnglePlayground.jsx    # NEW — Concept Discovery Lab
│   │   │       ├── SignpostAlignment.jsx  # NEW — Build-to-Target Challenge
│   │   │       ├── IntersectionFixer.jsx  # NEW — Multi-Step/Composite Construction
│   │   │       └── BlueprintReview.jsx    # NEW — Error-Detective
│   │   ├── practice/
│   │   │   ├── PracticePhase.jsx        # reuse as-is
│   │   │   ├── GuidedPractice.jsx       # reuse as-is
│   │   │   ├── IndependentPractice.jsx  # reuse as-is
│   │   │   ├── TimedChallenge.jsx       # reuse as-is
│   │   │   ├── BossBattle.jsx           # reuse as-is
│   │   │   └── QuestionCard.jsx         # MODIFY: swap visual-component import to LineSegmentVisual
│   │   └── reflect/
│   │       └── ReflectPhase.jsx         # MODIFY: 3 new recap questions (reverting the sample count, §1.2 #8) + new copy
│   ├── styles/
│   │   ├── design-tokens.css     # MODIFY: regenerate --world-1..--world-10 accents only (§9)
│   │   ├── globals.css           # MODIFY: fix §1.1 #4 (100dvh + measured --header-h, replacing all hardcoded top:Npx)
│   │   └── themes/{default.css, dyslexia.css}  # reuse as-is
│   ├── utils/
│   │   ├── audio.js              # reuse as-is
│   │   ├── audioMap.js           # auto-generated — do not hand-edit
│   │   └── narration.js          # MODIFY: same export names as the reference (§1.2 #9), new content
│   ├── App.jsx                   # reuse as-is — the phase machine is already topic-agnostic
│   ├── App.css / main.jsx / index.css  # reuse as-is
├── index.html                    # MODIFY: title + meta description only
├── package.json                  # MODIFY: name field; drop `api`/`dev:full` (§1.2 #6)
├── vite.config.js                # MODIFY: drop the dead `/api` proxy block; keep everything else
├── tailwind.config.js / postcss.config.js / eslint.config.js / .gitignore   # reuse as-is
└── README.md                     # MODIFY: module-specific + art-brief for the 4 story images
```

## 4. State Management

`App.jsx` is reused **as-is**. It is a simple `useState('intro')` phase machine driven by a fixed `PHASE_ORDER = ['intro','wonder','story','simulate','practice','reflect']` array, with `go(phase)`, `advance()`, `goHome()`, and `restart()` callbacks (the latter calling `resetSession()` from `questionFactory.js`) — **not** the `useReducer`/fixed-action-type contract the blueprint template assumes (`SET_PHASE`, `NEXT_STORY_PANEL`, etc. do not exist here as reducer actions). Each feature phase owns its own local state internally (e.g. `StoryPhase` manages `currentSlide` itself; `SimulatePhase` manages `activeStation`/`stationScores`/`completed` itself). This is a topic-agnostic pattern — clone verbatim, no changes needed for SegmentQuest.

## 5. Component Specs

**`LineSegmentVisual.jsx`** (new, replaces `ValueBondDiagram`/`RatioTableDiagram`/`CompareMeansDiagram`): takes `{ type, data, compact }`. Renders an SVG diagram matching the question bank's `visual` field:
- `point_line_ray` — labeled points/line/ray diagram for World 0's notation questions.
- `segment_line` — a straight segment with a point between two endpoints, labeled lengths, for World 1's segment-addition questions.
- `angle_single` — one angle with a protractor arc, for World 2's classification questions.
- `angles_at_point` — 3–4 rays from a shared point with given/unknown angle labels, for World 3.
- `angles_on_line` — two rays off a straight baseline, for World 4.
- `intersecting_lines` — two crossing lines with all four angles labeled, for World 5 (and reused inside the Blueprint Review station).
- `angle_pair` — two angles side by side (complementary/supplementary/adjacent framing), for Worlds 6–7.
- `composite_figure` — multiple rays/lines combined, for Worlds 8–9.

`compact` prop shrinks stroke width/label font for the inline Play-phase card context (mirrors the reference's existing inline-vs-full sizing pattern in its diagram components). All colors read from `design-tokens.css` CSS variables — never hardcoded hex in the SVG.

All other `src/components/*` files are cloned verbatim per §3; none need prop-contract changes since none of them are topic-aware.

## 6. Data Layer

**`utils/lineSegmentsMath.js`** (new domain helper module — pure functions, imported by both the question generator and the Simulate stations, so the math logic exists in exactly one place):
- `pickCleanAngle(min = 5, max = 175, step = 5)` — draws from the curated whole-multiples-of-5° pool.
- `pickCleanSegment(min, max, step = 5)` — curated whole-unit segment-length pool, range passed per world context.
- `sumAtPoint(angles)` / `missingAtPoint(knownAngles)` — 360°-sum helper.
- `sumOnLine(angles)` / `missingOnLine(knownAngle)` — 180°-sum helper.
- `verticalAngle(angle)` — identity helper (documents *why* it's just a passthrough, for the Concept Discovery station's explanation copy).
- `complement(angle)` / `supplement(angle)`.
- `solveLinearAngleEq(coeffs, targetSum)` — for the chained multi-step Worlds 7–9 (e.g. `[3, 2]` against a 180° or 360° target).
- All of the above guarantee whole-number, protractor-readable (5°–175°) results — the "clean number" rule from PRD §9 lives here as explicit functions, never as an inline magic number in `questionBank.js`.

**`core/questions/questionBank.js`** (modified): one or more per-`conceptFocus` template functions per world (mirroring the reference's `WORLD_CONTEXTS` pattern), each producing the schema below (kept as-is from the actual reference — see §1.2 #10):
```js
{
  id: Number, type: String, world: Number, difficulty: Number,
  visual: String,          // one of the LineSegmentVisual `type` values
  questionText: String, options: [String], correctAnswer: String,
  explanation: String, hint1: String, hint2: String,
  // plus whatever raw data (angles/points/labels) LineSegmentVisual needs
}
```
Distractors follow the reference's real-misconception pattern (`numOptsAround`-style spread), tuned per concept — e.g. for vertical-angle questions, one distractor is deliberately the *supplement* of the correct answer (the exact confusion the Blueprint Review Simulate station also targets), not just an arbitrary nearby number.

**`data/storyScripts/slides.js`**: `STORY_SLIDES` array, length 4 (PRD §8.2), each `{ title, text, highlight, answer, img }` — same shape as the reference, since `StoryPhase.jsx` is cloned unmodified.

**`config/characters.config.js`**: same fixed shape as the reference (`{ name, role, emoji, colour, mascotEmoji }` per character, plus `MASCOT`), populated per PRD §7 (Kavya, Farhan, Vertex).

**`config/worlds.config.js`**: `WORLDS` (10 entries, PRD §9 table, with `conceptFocus` restored), `PRACTICE_MODES` (reused verbatim from the reference), `BADGES` (8 entries, PRD §10), `XP_REWARDS` (reused verbatim: `CORRECT: 10, STREAK_BONUS: 15, STATION_COMPLETE: 20, WORLD_COMPLETE: 50, BOSS_WIN: 100`).

## 7. Simulate Station Specs

All 4 follow the contract `<StationComponent onComplete={fn} />`, enhanced with an `audioEnabled` prop (see §9 — the reference doesn't currently pass this to stations; this build adds it as a low-risk generalization so in-station SFX can respect the global audio toggle). Each station: self-contained internal state, live SVG visuals themed with CSS variables, a "station-success" panel with a "Complete Station ✓" CTA, and explicit +/− keyboard-operable stepper controls alongside any drag/rotate interaction (PRD §12).

| Station | Archetype | Premise | Student manipulates | Live feedback | Completion gate |
|---|---|---|---|---|---|
| **Angle Playground** | Concept Discovery Lab | A single ray rotates around a fixed vertex on a survey map | Drag the ray (+ stepper buttons) around the vertex | Live protractor-arc readout in degrees; angle-type label (acute/right/obtuse/straight/reflex) recolors live | Explore at least 4 distinct angle types + answer 1 confirmation question ("which type is a 130° angle?") |
| **Signpost Alignment** | Build-to-Target Challenge | Rotate a street signpost to match a target bearing | Rotate the post (+ stepper buttons) | Live degree readout vs. target, color-coded tolerance band | Hit the target (±2°) across 3 rounds before marking complete |
| **Fix the Intersection** | Multi-Step/Composite Construction | A four-ray intersection with 2–3 known angles, one unknown | Enter/derive the missing angle in two guided sub-steps (first the intermediate angle, then the final one) | Each sub-step checked live before unlocking the next; running equation shown as it's built | Both sub-steps correct across 2 rounds |
| **Blueprint Review** | Error-Detective | A "surveyor's worked example" calculation with one seeded mistake | Tap the line where the error occurs, then pick the correction | Tapped line highlights; correction choice shows live before/after angle values | Correctly locate + correct the seeded error across 2 rounds |

Wired into `SimulatePhase.jsx`'s `STATIONS` array exactly as the reference wires its 3 (icon/title/subtitle/tag/tagColor/Component) — the sidebar, workspace pane, progress/`completed` Set, and "all-done" summary screen are all cloned verbatim; only the array contents and its length (3 → 4) change, and the "Total Score: X / 9" copy in the all-done screen becomes "X / 12" (4 stations × 3 max stars).

## 8. Audio Pipeline

Mechanics cloned verbatim from `core/audio/useAudio.js`, `utils/audio.js`, `utils/audioMap.js` (auto-generated), `config/audio.config.js` (Alice voice `Xb7hH8MSUJpSbSDYk0k2`, model `eleven_multilingual_v2`, the 7-preset `VOICE_SETTINGS` block) — cache-check → dynamic ElevenLabs fetch → HTML5 `Audio` playback, no browser TTS fallback, ever.

Only `utils/narration.js`'s function **bodies** change (keeping the reference's actual export names per §1.2 #9: `introNarration`, `wonderHookNarration`, `storyNarrations`, `simulationStationNarration`, `CORRECT_NARRATIONS`/`WRONG_NARRATIONS`, `bossBattleNarration`, `bossWinNarration`) plus `scripts/generate_audio.js`'s `phrases` array, using the topic-specific "always spell in full" term list from PRD §11 (degrees, line/segment/ray/angle names, vertical/complementary/supplementary/adjacent, midpoint, protractor). After content lock: `npm run generate-audio` then `npm run clean-audio`.

## 9. Gamification

`XP_REWARDS`, star thresholds (9–10=3★/7–8=2★/5–6=1★), and streak tracking are reused verbatim (topic-agnostic formulas). `checkBadges`/`scoreAnswer`/`calcStars` are cloned from their actual location inside `core/questions/questionBank.js` (§1.2 #7) and extended to check all 8 canonical triggers (PRD §10), restoring the two the reference is currently missing (distinct 10-streak, distinct 20+-questions-answered).

**Enhancement flagged for this build:** wire an `audioEnabled` prop from `SimulatePhase.jsx` down into each station component (the reference currently doesn't pass this — `<StationComponent onComplete={handleStationComplete} />` only). Low-risk, additive change; needed so in-station rotate/drag SFX can respect the global mute toggle, which matters more here than in the reference given how central the rotate interaction is to 3 of the 4 new stations.

## 10. Design Tokens

`design-tokens.css` core palette, font stack (`Fredoka`/`Nunito`), radii, shadows, and transitions are reused verbatim. Only the world-accent block is regenerated, keeping the reference's confirmed 1-indexed `--world-N` naming (§1.1 #11):

```css
--world-1: #ff7043;  /* 0 Street Map Basics — orange */
--world-2: #29b6f6;  /* 1 Block Lengths — sky blue */
--world-3: #ffca28;  /* 2 Signal Junction — amber (traffic-light nod) */
--world-4: #66bb6a;  /* 3 Traffic Circle — green */
--world-5: #ab47bc;  /* 4 Straight Avenue — violet */
--world-6: #ef5350;  /* 5 Crossroads — red */
--world-7: #26c6da;  /* 6 Twin Towers — cyan */
--world-8: #8d6e63;  /* 7 Bridge Span — brown/steel */
--world-9: #7c5cbf;  /* 8 Skyline Blueprint — indigo */
--world-10: #ffd54f; /* 9 Grand Opening — gold, matches trophy finale */
```

Breakpoints reused as confirmed in the reference: 768px, 480px, 360px. `.game-scale` utility class reused verbatim for Simulate/Play enlarged fonts and touch targets.

## 11. Build & Deploy

`npm install && npm run build` (Vite 5, `outDir: dist`, `manualChunks` vendor-splitting for react/framer-motion/lucide — reused as-is once the dead `/api` proxy is stripped from `vite.config.js`). No `vercel.json` exists in the reference (§1.2 #12) — **open question for stakeholders**: add a fresh one if the delivery target is confirmed as Vercel, otherwise omit and note the deployment target as undetermined in the README.

## 12. QA Plan

1. **Question-bank stress test** — ≥300 randomized generations (30,000 questions); assert no duplicate options, no out-of-range/negative/fractional angle or segment values, no malformed/`NaN`/`undefined` fields, and correct behavior of the clean-number pool functions in `lineSegmentsMath.js` (§6) across every world, especially the chained Worlds 7–9.
2. **Audio parity check** — every string passed through the reference's actual narration exports (§8) has a matching entry in `audioMap.js`, or is confirmed intentionally dynamic.
3. **Full user-journey walkthrough** — Wonder → Story (all 4 panels navigate correctly) → Simulate (all 4 stations completable, sidebar gating correct, "X / 12" all-done score accurate) → Practice (World Map, all 4 modes reachable, Boss Battle winnable, all 8 badges unlockable) → Reflect (3 new recap questions render, scorecard accurate) — zero console/page errors.
4. **Production build check** — `npm install && npm run build` succeeds from a clean extract.
5. **Viewport regression check** (specific to §1.1 #4's fix) — resize/rotate through all three breakpoints and confirm no phase screen clips under the header on any device size, now that `100vh`→`100dvh` and the hardcoded `top:` offsets have been replaced by the measured `--header-h`.
6. **Accessibility spot-check** — `.game-scale` fonts/touch targets present in Simulate/Play; every angle-type/visual aid carries a text label, never color-only (important here specifically because angle classification is a tested skill); all 3 rotate/drag stations have working keyboard stepper equivalents.

## 13. Delivery Checklist

- Zip excludes `node_modules/`, `dist/`.
- Story images delivered as 1600×420px PNG placeholders (§3/§4 of PRD) with the art-brief README describing each of the 4 panels' scene/characters/mood, following the reference's own README format (including its automatic "🖼️ Image coming soon" fallback behavior in `SlideImage` — reuse that logic as-is).
- `README.md` updated: module-specific description, no leftover "Missing Values"/Grade 6 wording anywhere (title, meta description, package.json name, and README all cross-checked).
- `.env.local.example` documents `VITE_ELEVENLABS_API_KEY` with no real key committed.
- `package.json`/`vite.config.js` confirmed free of the dead `api`/`dev:full`/proxy references (§1.2 #6).

## 14. Risks

- **Standard-alignment ambiguity** (CCSS vs. MOE) is the single biggest open item — it affects the Standards Alignment section's wording and possibly marketing copy, though not the underlying math content or code. Resolve before content lock (PRD §15.1).
- **Tech-stack version drift** between the blueprint's stated pins and this repo's actual proven versions (§1.1 #13) — building against the older, proven pins is lower-risk for this delivery, but could create a merge/upgrade cost later if the product line has moved on elsewhere. Flagged, not blocking.
- **Rotate/drag-heavy Simulate stations** (3 of 4 archetypes here involve rotating a ray/post, versus the reference's mostly tap/stepper-based stations) carry more interaction-design and mobile-touch risk than the reference's precedent — extra QA time should be budgeted for the keyboard-stepper equivalents and for touch-drag precision at the 480px/360px breakpoints specifically.
- **Reflect recap count discrepancy** (3 vs. 5) is low-risk either way but should be explicitly decided rather than silently defaulting, since it's a visible, easily-noticed product-consistency detail across modules.
