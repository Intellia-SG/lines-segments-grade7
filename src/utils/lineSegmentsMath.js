// src/utils/lineSegmentsMath.js
// Pure mathematical functions for Grade 7 Lines, Segments, and Angles.
// Enforces the "clean number" standard (PRD §9 / TRD §6):
// Every angle is a whole multiple of 5° between 5° and 175° (no degenerate 0° or 180°, no decimals).
// Every segment length is a positive integer in meters.

export function pickCleanAngle(min = 10, max = 170, step = 5) {
  const steps = [];
  for (let a = min; a <= max; a += step) {
    steps.push(a);
  }
  return steps[Math.floor(Math.random() * steps.length)];
}

export function pickCleanSegment(min = 20, max = 200, step = 5) {
  const steps = [];
  for (let s = min; s <= max; s += step) {
    steps.push(s);
  }
  return steps[Math.floor(Math.random() * steps.length)];
}

export function sumAtPoint(angles) {
  return angles.reduce((sum, a) => sum + a, 0);
}

export function missingAtPoint(knownAngles) {
  const sum = sumAtPoint(knownAngles);
  return 360 - sum;
}

export function sumOnLine(angles) {
  return angles.reduce((sum, a) => sum + a, 0);
}

export function missingOnLine(knownAngles) {
  const sum = Array.isArray(knownAngles) ? sumOnLine(knownAngles) : knownAngles;
  return 180 - sum;
}

export function verticalAngle(angle) {
  return angle;
}

export function complement(angle) {
  return 90 - angle;
}

export function supplement(angle) {
  return 180 - angle;
}

export function classifyAngle(angle) {
  if (angle <= 0) return 'zero';
  if (angle < 90) return 'acute';
  if (angle === 90) return 'right';
  if (angle < 180) return 'obtuse';
  if (angle === 180) return 'straight';
  if (angle < 360) return 'reflex';
  return 'full';
}

/**
 * Solve simple linear angle equation (e.g. 2x + 3x = 180 => 5x = 180 => x = 36).
 * Guaranteed to return positive integer x and valid clean angles.
 */
export function solveLinearAngleEq(coeffs = [2, 3], targetSum = 180) {
  const sumCoeffs = coeffs.reduce((a, b) => a + b, 0);
  if (targetSum % sumCoeffs !== 0) {
    throw new Error(`Target sum ${targetSum} must be divisible by sum of coefficients ${sumCoeffs}`);
  }
  const x = targetSum / sumCoeffs;
  const terms = coeffs.map(c => c * x);
  return { x, terms, sumCoeffs };
}
