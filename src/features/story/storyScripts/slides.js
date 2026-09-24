// src/features/story/storyScripts/slides.js
export const STORY_SLIDES = [
  {
    title: 'The Fallen Sign 🪧',
    text: "At the newly built Metro Junction, city planning interns Kavya and Farhan discover an urgent problem: the main directional signpost has toppled over just days before the grand opening! Three roads branch off at angles of 95°, 85°, and 100°, but the fourth angle for the avenue sign is missing. A friendly survey-drone named Vertex swoops in: 'Don't worry, team — geometry gives us the exact rules to align the entire grid!'",
    highlight: '🤔 A full turn around any intersection always totals 360° — can we find the missing angle?',
    answer: null,
    img: 'assets/story/1.png',
  },
  {
    title: 'Naming the Grid 🗺️',
    text: "Vertex projects a glowing digital map. 'First, every surveyor must speak the same language! A street extending forever in both directions is a line, labeled with arrows on both ends. A single city block with two fixed endpoints is a line segment, like segment AB. A one-way road or laser beam starting at a point and shooting outward forever is a ray, like ray CD. And whenever two rays meet at a common endpoint, they form a vertex!'",
    highlight: '📍 Line = infinite both ways · Line Segment = two endpoints · Ray = one endpoint · Vertex = common meeting point',
    answer: null,
    img: 'assets/story/2.png',
  },
  {
    title: 'The Angle Rules 📐',
    text: "Farhan spots a pattern on the blueprint. 'Vertex, are there rules we can rely on every time?' 'Absolutely!' hums Vertex. 'Rule 1: Angles at a single point always sum to 360°. Rule 2: Angles on a straight line always sum to 180° — they are supplementary. Rule 3: When two straight lines cross, the vertically opposite angles facing each other are equal! Together, these three rules can unlock almost any angle in the city.'",
    highlight: '📐 Around a point = 360° · On a straight line = 180° · Vertically opposite angles = Equal',
    answer: 'Master the three Angle Rules: Point (360°), Line (180°), and Vertically Opposite (=)!',
    img: 'assets/story/3.png',
  },
  {
    title: "Case Solved — Let's Investigate! 🔍",
    text: "Kavya adds the three known intersection angles: 95° + 85° + 100° = 280°. Subtracting from 360° leaves exactly 80° for the fallen signpost! With the sign perfectly aligned, Vertex activates the city's four simulation stations: Angle Playground, Signpost Alignment, Intersection Fixer, and Blueprint Review. 'Grab your digital protractors, interns — let's inspect the entire city!'",
    highlight: '🎯 360° − 280° = 80°! Sign re-aligned — City Planning Missions unlocked!',
    answer: null,
    img: 'assets/story/4.png',
  },
];
