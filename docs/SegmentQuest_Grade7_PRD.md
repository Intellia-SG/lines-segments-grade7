# SegmentQuest — Product Requirements Document
**Module:** Grade 7 — Lines and Segments
**Produced from:** `Intellia_Module_Blueprint_PRD.md` v(template) + `Intellia_Module_Blueprint_TRD.md` v(template)
**Reference codebase inspected for this build:** `missing-values-grade6-main` (supersedes the blueprint's default `G2-Money-Money-main` reference — see companion TRD §1 "Reference Analysis Notes" for the full diff)
**Special instructions supplied:** none — all defaults documented below

---

## 1. Overview

**SegmentQuest** teaches Grade 7 students (Secondary 1 equivalent) how to name, measure, and reason about points, lines, line segments, and the angles formed where lines meet — building up to the module's capstone skill: writing and solving a simple equation to find an unknown angle in a multi-step, real-world diagram.

Two city-planning interns, **Kavya** and **Farhan**, and their survey-drone mascot **Vertex**, are tasked with fixing a jumbled street map before their city's newest neighborhood opens. Every mission — measuring block lengths, realigning traffic signals, untangling a four-way crossroads — is a line-and-angle problem in disguise.

## 2. Background

Grade 6's **MoneyQuest**-lineage modules (most recently `missing-values-grade6`, "Mystery Value Squad") established the current Wonder → Story → Simulate → Play → Reflect architecture and its procedural, gamified question-bank standard. SegmentQuest is the first geometry-notation module built directly on that lineage's most recent codebase rather than the older `G2-Money-Money-main` reference, and its instructions ask specifically for that codebase's UI, UX, layout, and viewport conventions to be followed. Section B below documents where that actual codebase already matches the standing blueprint, and where it has quietly drifted — each drift is called out and a decision made (full technical detail in the companion TRD).

## 3. Standards Alignment

**Note on curriculum standard (read this first):** The PRD blueprint template instructs research against the *Singapore MOE* syllabus. However, the most recently shipped reference module (`missing-values-grade6`) is explicitly aligned to **CCSS (US Common Core)** in its own code comments and story content (`CCSS 6.EE.B.5, 6.EE.B.6, 6.EE.B.7, 6.RP.A.3`), with no MOE phrasing anywhere — and the TRD blueprint's own gotcha list (§1.5) separately warns to check for *stale* "Singapore MOE-aligned" copy. Read together, this indicates the product's actual current standard has moved to CCSS. **This PRD follows CCSS for Grade 7**, and flags the discrepancy for stakeholder confirmation (§11).

**Primary standard:** CCSS.MATH.CONTENT.7.G.B.5 — use facts about supplementary, complementary, vertical, and adjacent angles in a multi-step problem to write and solve simple equations for an unknown angle in a figure.

**Foundational/prerequisite standards** (assumed prior knowledge, briefly activated but not retaught): 4.MD.C.5 (an angle is formed by two rays sharing an endpoint) and 4.MD.C.7 (angle measure is additive).

**In-scope skills** (become bank-tested worlds):
1. Naming and notating points, lines, line segments, and rays.
2. Measuring/comparing line segment lengths; finding a missing segment length when a point lies between two others (segment addition).
3. Classifying angles by measure: acute, right, obtuse, straight, reflex.
4. Angles at a point sum to 360°.
5. Angles on a straight line sum to 180°.
6. Vertically opposite angles (formed by two intersecting lines) are equal.
7. Complementary (sum 90°), supplementary (sum 180°), and adjacent angle pairs.
8. Combining two or more of the above facts into one multi-step equation for an unknown angle — the 7.G.B.5 capstone.

**Adjacent skill scoped OUT of the bank** (bridge/narrative only, mirroring how CircleQuest treated circumference as a teaser into area): parallel lines cut by a transversal (corresponding, alternate, co-interior angles). This is a natural next module and is name-checked once in Story panel 3 as "next case" foreshadowing, never tested in Play/Practice.

**Domain conventions assumed** (flag for stakeholder confirmation): degrees only, no radians; a segment is named with two capital letters (spoken "line segment A B"); an angle is named with three letters, vertex in the middle (spoken "angle A B C"), though Simulate/Play visuals may default to single-letter angle labels (e.g., "angle x") for younger Grade 7 readability — confirm expected notation rigor before content lock.

## 4. Learning Objectives

By the end of this module, a student should be able to:
1. Identify and correctly name points, lines, line segments, and rays using standard notation.
2. Measure and compare line-segment lengths, and find a missing length when a point lies between two others (segment addition).
3. Classify an angle as acute, right, obtuse, straight, or reflex from its measure, and read/estimate angle measures on a protractor.
4. Apply "angles at a point sum to 360°" to find a missing angle around a point.
5. Apply "angles on a straight line sum to 180°" to find a missing angle on a line.
6. Identify vertically opposite angles at an intersection and use their equality to find a missing angle.
7. Identify complementary, supplementary, and adjacent angle pairs and use them to find a missing angle.
8. Combine two or more angle facts to write and solve a simple equation for an unknown angle in a composite, real-world figure.

## 5. Inherited Standards (Section A — fixed, copied verbatim from the blueprint)

### 5.1 Five-Phase Learning Architecture
Wonder → Story (4 panels) → Simulate (4 stations) → Play/Practice (100 questions, 10 worlds × 10 Qs, 4 modes) → Reflect (3-question recap + scorecard + optional reflection prompt).

### 5.2 Gamification System
XP per question (attempt count, hints, streak); Stars 0–3 per world (9–10✓=3★, 7–8=2★, 5–6=1★, below=0★); continuous streak tracking; 8 fixed badge triggers (relabelled, §9); Boss Battles — 5 questions, 3 lives, one per world (10 total).

### 5.3 Practice Modes
| Mode | Questions | Hints | Timed | Lives |
|---|---|---|---|---|
| Guided Practice | 5 | Yes | No | No |
| Independent Practice | 10 | No | No | No |
| Timed Challenge | 8 | No | Yes (60s) | No |
| Boss Battle | 5 | No | No | Yes (3) |

### 5.4 Audio & Narration Pipeline
ElevenLabs-only, Alice voice (`Xb7hH8MSUJpSbSDYk0k2`), model `eleven_multilingual_v2`, 6–7 emotional style presets; pre-generated static `.mp3`s via `generate_audio.js` → `audioMap.js`, dynamic ElevenLabs calls only for procedurally-varying text; **no browser TTS fallback ever**; strict 1:1 spoken/on-screen parity; every symbol/abbreviation spoken in full (topic-specific list in §10).

### 5.5 Question Bank Shape
10 worlds × 10 questions = 100, procedurally generated from per-world template functions, stress-tested ≥300 randomized runs / 30,000 questions with zero malformed outputs. World 9 is always the mixed-review grand finale with the hardest boss.

### 5.6 Enforced Product Standards
React/Vite/Tailwind/Framer Motion stack; pixel-faithful reuse of the established dark glass-morphism visual system (`design-tokens.css`, Fredoka/Nunito); enlarged fonts/touch targets in Simulate and Play (via the `.game-scale` utility class, confirmed present in the reference); reuse every non-topic-specific file verbatim; deliver as a zip excluding `node_modules`/`dist`, placeholder story art at the reference's exact shipped dimensions, plus an art-brief README.

## 6. Special Instructions / Enhancement Requests

None supplied. All defaults in this document apply.

## 7. Module Identity

- **Module name:** SegmentQuest
- **Story theme/setting:** Summer interns at the City Planning Bureau, racing to fix a jumbled street map before a new neighborhood's grand opening — concrete, real-world, and slightly more "technical/professional" in framing than the Grade 6 reference's shopping/detective theme, fitting Grade 7's older age band.
- **Characters** (Singaporean-multicultural naming convention, per standing default):
  - **Kavya** — the squad's careful measurer, double-checks every reading.
  - **Farhan** — spots patterns fast, always looks for the shortcut rule.
- **Mascot override:** **Vertex the Drone 🛰️** replaces the default Tally the Owl. Rationale (per §A.6's override clause): "vertex" is the actual mathematical term for the point where two rays/lines meet — the mascot's name reinforces core vocabulary every time it's spoken, the same way past overrides (Pip the Parrot for a market-weighing theme, Dash the Cheetah for speed) tied the mascot directly to the topic's core noun.

## 8. Five-Phase Journey Detail

### 8.1 Wonder
Hook: a city intersection's directional sign fell down. The other three angles at that intersection are known — but the fourth (the sign's mounting angle) isn't. Can the player find it before the ribbon-cutting?

### 8.2 Story (4 panels — default count, no override needed)
| # | Title | Concept delivered | Beat |
|---|---|---|---|
| 1 | The Fallen Sign 🪧 | Hook / stakes | Kavya & Farhan find the toppled sign; Vertex the Drone introduces itself and the mission. |
| 2 | Naming the Grid 🗺️ | Points, lines, line segments, rays — vocabulary & notation | Vertex teaches how streets (lines), blocks (segments), and one-way roads (rays) are named and read. |
| 3 | The Angle Rules 📐 | Angles at a point (360°), angles on a line (180°), vertical angles equal | Vertex reveals the "Angle Rules" toolkit — plus a one-line teaser about a *future* rule for parallel roads (the scoped-out transversal skill). |
| 4 | Case Solved — Let's Investigate 🔍 | First worked multi-step application + launch into missions | The squad combines two Angle Rules to re-mount the sign at the correct angle, then heads off to the three field missions. |

*(Build note for the TRD: this reference's `StoryPhase.jsx` already derives panel count and navigation dynamically from `STORY_SLIDES.length` — no hardcoded "4-panel" logic was found, so no generalization fix is needed here, unlike the blueprint's default assumption. Confirmed in TRD §1.)*

### 8.3 Simulate — Four Stations (see full spec in companion TRD §7)
1. **Angle Playground** (Concept Discovery Lab) — drag a ray around a fixed vertex; a live protractor overlay reads the angle and its type (acute/right/obtuse/straight/reflex) in real time.
2. **Signpost Alignment** (Build-to-Target Challenge) — rotate a signpost to hit a target angle exactly, live degree readout, tolerance band, "another round" loop.
3. **Fix the Intersection** (Multi-Step/Composite Construction) — a four-ray intersection with 2–3 known angles; find a missing angle by chaining two Angle Rules together (this module's hardest learning objective, #8).
4. **Blueprint Review** (Error-Detective) — a "surveyor's worked example" with one seeded mistake (almost always: treating a supplementary/adjacent pair as if it were a vertical pair, or vice versa — the single most common real error at this level); find and correct it.

### 8.4 Play / Practice
Standard 100-question bank across 10 worlds, 4 modes (§5.3), unchanged mechanics.

### 8.5 Reflect
3-question conceptual recap (reverting to the blueprint's standing 3-question standard — see §11 for the discrepancy this resolves), scorecard, optional reflection prompt. Recap targets objective #8 (multi-step reasoning) and the vertical-vs-supplementary misconception the Error-Detective station also targets.

## 9. World & Question Bank Table

World object shape (restoring the blueprint's fixed `conceptFocus` field, which the actual reference's `worlds.config.js` had dropped — see TRD §1 gotcha notes):
`{ id, name, emoji, accent, description, conceptFocus, boss: { name, emoji, reward } }`

| # | World | Emoji | conceptFocus | Description | Boss | Reward |
|---|---|---|---|---|---|---|
| 0 | Street Map Basics | 🗺️ | `points_lines_rays_notation` | Name the points, lines, segments, and rays on the new city map | The Blueprint Ghost 👻 | Map Reader Badge 🗺️ |
| 1 | Block Lengths | 📏 | `segment_length_addition` | Measure city blocks and find a missing block length | The Missing Block 🧱 | Block Master Badge 📏 |
| 2 | Signal Junction | 🚦 | `angle_types_by_measure` | Classify traffic-signal angles by their measure | The Foggy Signal 🌫️ | Signal Spotter Badge 🚦 |
| 3 | Traffic Circle | 🔄 | `angles_at_a_point` | Find a missing angle where several roads meet at a roundabout | The Roundabout Riddle 🌀 | Circle Sense Badge 🔄 |
| 4 | Straight Avenue | 🛣️ | `angles_on_a_line` | Find a missing angle on a perfectly straight avenue | The Bent Avenue 〰️ | Straight Shooter Badge 🛣️ |
| 5 | Crossroads | ✖️ | `vertical_angles` | Use vertically opposite angles to fix a crossed intersection | The Copycat Crossing 🪞 | Crossroads Champ Badge ✖️ |
| 6 | Twin Towers | 🏗️ | `complementary_angles` | Complete a right-angle corner brace between two towers | The Leaning Tower 🗼 | Right-Angle Ranger Badge 🏗️ |
| 7 | Bridge Span | 🌉 | `supplementary_adjacent_angles` | Solve linked supplementary/adjacent angles on a bridge support | The Broken Bridge 🌉 | Span Solver Badge 🌉 |
| 8 | Skyline Blueprint | 🏙️ | `multi_step_angle_reasoning` | Chain two Angle Rules together to fix a skyscraper blueprint | The Skyline Saboteur 🏙️ | Blueprint Boss Badge 🏙️ |
| 9 | Grand Opening (finale) | 🏆 | `mixed_review` | Every rule at once — the city's opening-day final inspection | The Grand Surveyor 🏆 | Chief City Planner Trophy 🏆 |

**Sample questions** (illustrative; full 100-item bank is procedurally generated per the "clean number" rule below — see TRD §6 for generator specs):

- **World 0:** "Which name correctly describes the figure between point M and point N, which has two fixed endpoints?" → *Line segment MN* (distractors: Ray MN, Line MN, Angle MN).
- **World 1:** "On Elm Street, point B lies between A and C. AB = 24 m and AC = 61 m. What is BC?" → *37 m*.
- **World 2:** "An angle measures 118°. What type of angle is it?" → *Obtuse*.
- **World 3:** "Four roads meet at a roundabout. Three of the angles between them are 95°, 80°, and 100°. What is the fourth?" → *85°*.
- **World 4:** "Two angles lie on a straight avenue. One is 72°. What is the other?" → *108°*.
- **World 5:** "Two straight roads cross. One angle formed is 63°. What is the angle vertically opposite to it?" → *63°*.
- **World 6:** "Two angles in a corner brace are complementary. One is 34°. What is the other?" → *56°*.
- **World 7:** "Two adjacent angles on a bridge support form a straight line. One angle is twice the other. Find both." → *60° and 120°*.
- **World 8:** "At intersection P, three angles — 3x, 2x, and a straight line's remaining share — are arranged so that 3x and 2x together make angle AOC, a straight line. Find x, then find angle BOC (2x)." → *x = 36, angle BOC = 72°*.
- **World 9 (finale):** "Three angles meet at a point: 2x, x + 10, and 3x − 10, completing a full turn. Find x." → *x = 60*.

**"Clean number" convention** (per §B.6): every angle value is drawn from a curated pool of multiples of 5° between 5° and 175° (never 0° or an awkward decimal); every segment length is a whole unit (meters), sized per-world to feel realistic (city-block lengths ~20–300 m); every multi-step world's linear-equation coefficients/constants are pre-chosen so the unknown always resolves to a positive whole number and every derived angle stays within the readable 5°–175° protractor range. This becomes a hard constraint in `utils/lineSegmentsMath.js` (TRD §6).

## 10. Gamification Naming

| Trigger (fixed) | Badge name |
|---|---|
| First correct answer | First Marker Placed 📍 |
| 5-answer streak | Grid Streak 🔥 |
| 10-answer streak | Master Surveyor Streak ⚡ |
| All 4 Simulate stations complete | Field Certified 🛰️ |
| Any world scores 3 stars | Precision Planner ⭐ |
| Any Boss Battle won | Junction Master 👑 |
| 20+ questions answered in Practice | City Cartographer 📐 |
| Full 5-phase journey complete | Chief City Planner 🏙️ |

*(Note: the reference module's `BADGES` array currently ships only 7 entries and is missing a distinct 10-streak and a distinct 20+-questions trigger — see TRD §1. This table restores the canonical 8.)*

## 11. Audio & Narration Content Rules

Topic-specific terms that must always be spoken in full — never as symbols, abbreviations, or shorthand:
- Degrees: always "sixty-five degrees," never reading "65°" with the symbol skipped or clipped.
- "Line segment A B," "line A B," "ray A B" — always spoken in full, never "seg. AB" or "line-AB" run together.
- "Angle A B C" — the three letters spoken individually in order, vertex named as the middle letter; never abbreviated "∠ABC" as symbols.
- "Vertically opposite angles," "complementary angles," "supplementary angles," "adjacent angles," "midpoint" — always the full technical term, never textbook shorthand ("vert. opp.," "supp.," "comp.").
- "Protractor" and "straight line" always spoken in full when referenced in a rule statement (e.g., "angles on a straight line").

## 12. Accessibility

Enlarged fonts and touch targets in Simulate/Play via the `.game-scale` utility class (confirmed already present and correctly scoped in the reference — reuse verbatim). All angle/segment visual aids carry text labels, never color-only distinctions (important here specifically because angle-type classification is a tested skill — color alone must never be the only cue for "this is obtuse"). Every Simulate drag/rotate interaction (the rotating-ray stations especially) must expose explicit +/− keyboard-operable stepper controls, not drag-only — carried forward as a hard requirement given how central rotation-based interaction is to this topic's stations.

## 13. Assets Required

4 story images (matches the 4-panel Story phase), at the reference's confirmed exact shipped spec: **1600 × 420 px landscape banner PNG**, top-corners-rounded via CSS (do not bake rounding into the art), `object-fit: cover` so subject matter should stay vertically centered. Art-brief README required, describing each panel's required scene, characters, and mood (drafted for the TRD's delivery checklist).

## 14. Success Metrics / Acceptance Criteria

Fixed (every module): question-bank stress test (≥300 randomized generations, zero malformed output), audio parity, clean production build, full-journey walkthrough with zero console errors.

Module-specific:
- The "clean number" degree/segment pool (§9) never produces a fractional, negative, or 0°/180°-degenerate result across the full stress test, including in the chained multi-step worlds (8–9).
- All 4 Simulate stations are genuinely interactive (live-updating angle readouts/visuals), not static reveal screens.
- The Error-Detective station's seeded mistake specifically targets the vertical-vs-supplementary confusion identified in §3 as the topic's most common real misconception.
- Reflect-phase recap (3 questions) specifically probes objective #8 (multi-step, chained reasoning).

## 15. Assumptions & Open Questions

1. **Standard alignment:** this PRD follows CCSS 7.G.B.5 based on the actual reference codebase's demonstrated current practice, not the blueprint template's literal "Singapore MOE" instruction. **Needs stakeholder confirmation** — if MOE alignment (Sec 1 syllabus §10.1–10.2, "Basic Geometrical Concepts") is in fact still the standard, the Standards Alignment section (§3) should be reworded to MOE's own objective language, though the underlying math content is materially the same either way.
2. **Character names and mascot override** (Kavya, Farhan, Vertex the Drone 🛰️ in place of Tally the Owl) are proposed defaults pending approval.
3. **Parallel lines & transversal** is deliberately scoped out of the question bank as a future sibling module; confirm this is the desired scope boundary.
4. **Reflect recap count:** this PRD reverts to the blueprint's standing 3-question standard; the most recent reference actually ships 5 — confirm which is the true current product standard before content lock.
5. **Notation depth:** confirm whether full 3-point angle notation ("angle A B C") is expected in all visuals, or whether a simplified single-letter/variable label ("angle x") is preferred for readability at this grade — the narration rules in §11 assume full notation is spoken whenever it does appear on screen, but visuals may default to the simpler form.
6. **Tech-stack version pins:** the blueprint document states one set of "fixed" dependency versions; the actual, most-recently-shipped reference codebase runs meaningfully older pins (see companion TRD §2 for the exact diff). This PRD defers that decision to the TRD/engineering, but flags it here since it affects delivery risk.
