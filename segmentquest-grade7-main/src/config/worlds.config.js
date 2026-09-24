// src/config/worlds.config.js
// Module: SegmentQuest (Grade 7 Lines and Segments)
// Aligned to CCSS.MATH.CONTENT.7.G.B.5 / Sec 1 Lines and Angles

export const WORLDS = [
  {
    id: 0,
    name: 'Street Map Basics',
    emoji: '🗺️',
    accent: '#ff7043',
    conceptFocus: 'points_lines_rays_notation',
    description: 'Name points, lines, segments, and rays on the new city map',
    boss: { name: 'The Blueprint Ghost', emoji: '👻', reward: 'Map Reader Badge 🗺️' },
  },
  {
    id: 1,
    name: 'Block Lengths',
    emoji: '📏',
    accent: '#29b6f6',
    conceptFocus: 'segment_length_addition',
    description: 'Measure city blocks and find missing segment lengths',
    boss: { name: 'The Missing Block', emoji: '🧱', reward: 'Block Master Badge 📏' },
  },
  {
    id: 2,
    name: 'Signal Junction',
    emoji: '🚦',
    accent: '#ffca28',
    conceptFocus: 'angle_types_by_measure',
    description: 'Classify traffic-signal angles by their measure',
    boss: { name: 'The Foggy Signal', emoji: '🌫️', reward: 'Signal Spotter Badge 🚦' },
  },
  {
    id: 3,
    name: 'Traffic Circle',
    emoji: '🔄',
    accent: '#66bb6a',
    conceptFocus: 'angles_at_a_point',
    description: 'Find missing angles where roads meet at a 360° roundabout',
    boss: { name: 'The Roundabout Riddle', emoji: '🌀', reward: 'Circle Sense Badge 🔄' },
  },
  {
    id: 4,
    name: 'Straight Avenue',
    emoji: '🛣️',
    accent: '#ab47bc',
    conceptFocus: 'angles_on_a_line',
    description: 'Find missing angles on a straight 180° avenue',
    boss: { name: 'The Bent Avenue', emoji: '〰️', reward: 'Straight Shooter Badge 🛣️' },
  },
  {
    id: 5,
    name: 'Crossroads',
    emoji: '✖️',
    accent: '#ef5350',
    conceptFocus: 'vertical_angles',
    description: 'Use vertically opposite angles to fix a crossed intersection',
    boss: { name: 'The Copycat Crossing', emoji: '🪞', reward: 'Crossroads Champ Badge ✖️' },
  },
  {
    id: 6,
    name: 'Twin Towers',
    emoji: '🏗️',
    accent: '#26c6da',
    conceptFocus: 'complementary_angles',
    description: 'Complete 90° right-angle corner braces between two towers',
    boss: { name: 'The Leaning Tower', emoji: '🗼', reward: 'Right-Angle Ranger Badge 🏗️' },
  },
  {
    id: 7,
    name: 'Bridge Span',
    emoji: '🌉',
    accent: '#8d6e63',
    conceptFocus: 'supplementary_adjacent_angles',
    description: 'Solve linked supplementary and adjacent angles on a bridge support',
    boss: { name: 'The Broken Bridge', emoji: '🌉', reward: 'Span Solver Badge 🌉' },
  },
  {
    id: 8,
    name: 'Skyline Blueprint',
    emoji: '🏙️',
    accent: '#7c5cbf',
    conceptFocus: 'multi_step_angle_reasoning',
    description: 'Chain two Angle Rules together to fix a skyscraper blueprint',
    boss: { name: 'The Skyline Saboteur', emoji: '🏙️', reward: 'Blueprint Boss Badge 🏙️' },
  },
  {
    id: 9,
    name: 'Grand Opening',
    emoji: '🏆',
    accent: '#ffd54f',
    conceptFocus: 'mixed_review',
    description: 'Every rule at once — the city grand opening inspection finale',
    boss: { name: 'The Grand Surveyor', emoji: '🏆', reward: 'Chief City Planner Trophy 🏆' },
  },
];

// ── Practice modes (within each world) ──
export const PRACTICE_MODES = [
  {
    id: 'guided',
    name: 'Guided Practice',
    icon: '🧭',
    desc: '5 questions with hints, no time pressure',
    questionCount: 5,
    hints: true,
    timed: false,
    lives: false,
  },
  {
    id: 'independent',
    name: 'Independent Practice',
    icon: '✍️',
    desc: '10 questions, no hints, full XP',
    questionCount: 10,
    hints: false,
    timed: false,
    lives: false,
  },
  {
    id: 'timed',
    name: 'Timed Challenge',
    icon: '⏱️',
    desc: '8 questions in 60 seconds, bonus XP',
    questionCount: 8,
    hints: false,
    timed: true,
    timeLimit: 60,
    lives: false,
  },
  {
    id: 'boss',
    name: 'Boss Battle',
    icon: '👑',
    desc: '5 questions, 3 lives — defeat the boss!',
    questionCount: 5,
    hints: false,
    timed: false,
    lives: true,
  },
];

// ── Badges (canonical 8 triggers per PRD §10) ──
export const BADGES = [
  { id: 'first_solve',   name: 'First Marker Placed',       icon: '📍', desc: 'First correct answer' },
  { id: 'hot_streak',    name: 'Grid Streak',               icon: '🔥', desc: '5-answer streak' },
  { id: 'master_streak', name: 'Master Surveyor Streak',    icon: '⚡', desc: '10-answer streak' },
  { id: 'mission_star',  name: 'Field Certified',           icon: '🛰️', desc: 'Completed all 4 Simulate stations' },
  { id: 'perfect_score', name: 'Precision Planner',         icon: '⭐', desc: 'Scored 3 stars in any world' },
  { id: 'boss_slayer',   name: 'Junction Master',           icon: '👑', desc: 'Defeated a Boss Battle' },
  { id: 'cartographer',  name: 'City Cartographer',         icon: '📐', desc: 'Answered 20+ questions in Practice' },
  { id: 'full_journey',  name: 'Chief City Planner',        icon: '🏙️', desc: 'Completed the full 5-phase journey' },
];

// ── XP economy ──
export const XP_REWARDS = {
  CORRECT: 10,
  STREAK_BONUS: 15, // on 5+ streak (replaces base)
  STATION_COMPLETE: 20,
  WORLD_COMPLETE: 50,
  BOSS_WIN: 100,
};
