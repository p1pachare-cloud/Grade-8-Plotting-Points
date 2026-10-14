import { formatPoint } from '../engine/coordMath.js';

export function makePointDistractors(x, y, rng) {
  const correct = formatPoint(x, y);
  const pool = [
    formatPoint(y, x),            // Swapped (y, x)
    formatPoint(-x, y),           // Negated x
    formatPoint(x, -y),           // Negated y
    formatPoint(-x, -y),          // Both negated
    formatPoint(x + 1, y),        // Off by one
    formatPoint(x, y - 1),        // Off by one
    formatPoint(y, -x),           // Swapped and negated
  ];

  const unique = Array.from(new Set(pool)).filter((p) => p !== correct);
  return rng.shuffle(unique).slice(0, 3);
}

export function makeOptions(correctAnswer, distractors, rng) {
  const all = [correctAnswer, ...distractors];
  const unique = Array.from(new Set(all));
  return rng.shuffle(unique);
}
