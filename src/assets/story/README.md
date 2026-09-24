# Story Slide Images — `src/assets/story/`

These 4 images are the banner artwork displayed at the top of each Story-phase slide card ("SegmentQuest: The City Planning Bureau"). They match the exact dimensions and specifications from the reference codebase.

## Technical Specifications

| Property | Value |
|---|---|
| Dimensions | **1600 × 420 px** (landscape banner, ~3.8 : 1) |
| Format | PNG |
| File names | `1.png`, `2.png`, `3.png`, `4.png` |
| Displayed size | Full card width × ~210px tall (desktop), scales down responsively on mobile (`object-fit: cover`, keep subject vertically centered) |
| Rounded corners | Top corners rounded via CSS (`var(--radius-md)`) — do not bake rounding into the image itself |

If a file is missing or fails to load, `StoryPhase.jsx` automatically displays a graceful fallback icon and label.

---

## Art Brief & Visual Descriptions

### `1.png` — The Fallen Sign 🪧
- **Characters**: Kavya (attentive, clipboard in hand), Farhan (curious, examining street sign), Vertex the Drone 🛰️ (small high-tech survey drone floating between them).
- **Scene**: A modern city intersection (Metro Junction) with construction cones and glass skyscrapers in background. A directional signpost pointing towards Grand Avenue has fallen off its mount.
- **Mood**: High stakes, engaging, colorful, summer internship atmosphere.
- **Palette**: Deep navy, cyber blue (`#29b6f6`), amber orange (`#ff7043`), clean white.

### `2.png` — Naming the Grid 🗺️
- **Characters**: Vertex projecting a holographic grid; Kavya and Farhan studying the projection.
- **Scene**: Digital city map overlay showing glowing blue lines with bidirectional arrows (lines), orange street blocks with endpoints (line segments), and cyan one-way roads with single arrowheads (rays).
- **Mood**: Futuristic, educational, clear diagrammatic framing.
- **Palette**: Indigo, neon cyan (`#00e5ff`), gold (`#ffc107`), clean violet.

### `3.png` — The Angle Rules 📐
- **Characters**: Vertex the Drone hovering near a large architectural blueprint display.
- **Scene**: Glowing geometric angle rules displayed: a 360° circle around a roundabout, a 180° protractor arc across a straight road, and crossed avenues highlighting equal vertically opposite angles in gold.
- **Mood**: Illuminating, structured, empowering.
- **Palette**: Deep purple (`#7c5cbf`), gold highlights (`#ffd54f`), vibrant emerald green (`#66bb6a`).

### `4.png` — Case Solved — Let's Investigate! 🔍
- **Characters**: Kavya, Farhan, and Vertex celebrating as the re-aligned sign clicks securely into place at an 80° angle.
- **Scene**: Sun rising over the gleaming new city skyline; city map with four mission icons (Angle Playground, Signpost Alignment, Intersection Fixer, Blueprint Review) unlocked and glowing.
- **Mood**: Triumphant, adventurous, ready for action!
- **Palette**: Sunrise gold, teal, vibrant orange, warm sky gradient.
