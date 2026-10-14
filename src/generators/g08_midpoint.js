import { formatPoint, midpoint } from '../engine/coordMath.js';
import { makeOptions } from './distractors.js';

export function genMidpoint({ rng, difficulty = 1, world = 7 }) {
  const maxRange = 10;
  // Pick even sums so midpoint is an integer, or allow .5 in hard difficulty
  const allowHalf = difficulty >= 3;

  let x1 = rng.int(-8, 6);
  let y1 = rng.int(-8, 6);
  let x2 = rng.int(-8, 6);
  let y2 = rng.int(-8, 6);

  if (!allowHalf) {
    if ((x1 + x2) % 2 !== 0) x2 += 1;
    if ((y1 + y2) % 2 !== 0) y2 += 1;
  }

  const [mx, my] = midpoint(x1, y1, x2, y2);

  const formatCoord = (n) => (n % 1 === 0 ? String(n) : String(n));
  const correct = `(${formatCoord(mx)}, ${formatCoord(my)})`;

  const distractors = [
    `(${formatCoord(x1 + x2)}, ${formatCoord(y1 + y2)})`,        // Forgot to divide by 2
    `(${formatCoord((x1 - x2) / 2)}, ${formatCoord((y1 - y2) / 2)})`, // Subtracted
    `(${formatCoord(my)}, ${formatCoord(mx)})`,                  // Swapped
    `(${formatCoord(mx + 1)}, ${formatCoord(my)})`,              // Off by one
  ].filter((d) => d !== correct);

  const options = makeOptions(correct, distractors.slice(0, 3), rng);

  return {
    type: 'midpoint',
    questionText: `What is the midpoint of the segment connecting A${formatPoint(x1, y1)} and B${formatPoint(x2, y2)}?`,
    points: [[x1, y1], [x2, y2]],
    midpoint: [mx, my],
    visual: {
      kind: 'grid_midpoint',
      p1: [x1, y1],
      p2: [x2, y2],
      midpoint: [mx, my],
      range: maxRange,
    },
    correctAnswer: correct,
    options,
    hint1: `The midpoint is the average of coordinates: ((x₁ + x₂) / 2, (y₁ + y₂) / 2).`,
    hint2: `x-mid = (${x1} + ${x2}) / 2 = ${mx}. y-mid = (${y1} + ${y2}) / 2 = ${my}.`,
    explanation: `Average the x-values and average the y-values: ((${x1} + ${x2})/2, (${y1} + ${y2})/2) = ${correct}.`,
    tags: ['midpoint', 'segments'],
  };
}
