import { formatPoint, formatPointStd } from '../engine/coordMath.js';
import { makePointDistractors, makeOptions } from './distractors.js';

export function genReadPoint({ rng, difficulty = 1, world = 0 }) {
  const maxRange = world === 0 ? 5 : world < 6 ? 7 : 10;
  let x, y;

  if (world === 0) {
    // Quadrant 1 for World 1
    x = rng.int(1, maxRange);
    y = rng.int(1, maxRange);
  } else if (difficulty === 1) {
    x = rng.pick([-1, 1]) * rng.int(1, 5);
    y = rng.pick([-1, 1]) * rng.int(1, 5);
  } else if (difficulty === 2) {
    // Include axis points
    if (rng.chance(0.3)) {
      if (rng.chance(0.5)) {
        x = rng.pick([-1, 1]) * rng.int(1, maxRange);
        y = 0;
      } else {
        x = 0;
        y = rng.pick([-1, 1]) * rng.int(1, maxRange);
      }
    } else {
      x = rng.int(-maxRange, maxRange);
      y = rng.int(-maxRange, maxRange);
    }
  } else {
    x = rng.int(-maxRange, maxRange);
    y = rng.int(-maxRange, maxRange);
  }

  const pointLabel = rng.pick(['P', 'Q', 'R', 'A', 'B', 'M', 'T']);
  const correct = formatPoint(x, y);
  const distractors = makePointDistractors(x, y, rng);
  const options = makeOptions(correct, distractors, rng);

  return {
    type: 'read_point',
    questionText: `What are the coordinates of point ${pointLabel} plotted on the grid?`,
    targetPoint: [x, y],
    pointLabel,
    gridRange: maxRange,
    visual: {
      kind: 'grid_point',
      points: [{ x, y, label: pointLabel, color: '#00e5ff' }],
      range: maxRange,
    },
    correctAnswer: correct,
    options,
    hint1: `Find the horizontal position on the x-axis first, then move vertically to read the y-axis.`,
    hint2: `Point ${pointLabel} aligns with x = ${x} and y = ${y}.`,
    explanation: `Always list (x, y) with x first and y second. The x-coordinate is ${x} and the y-coordinate is ${y}, giving ${correct}.`,
    tags: ['reading', 'coordinates'],
  };
}
