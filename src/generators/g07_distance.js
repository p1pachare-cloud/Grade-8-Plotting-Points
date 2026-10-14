import { formatPoint, PYTHAGOREAN_TRIPLES } from '../engine/coordMath.js';
import { makeOptions } from './distractors.js';

export function genDistance({ rng, difficulty = 1, world = 6 }) {
  const maxRange = 10;
  const isDiagonal = difficulty > 1 || world >= 6;

  if (!isDiagonal) {
    // Horizontal or vertical distance
    const isHorizontal = rng.chance(0.5);
    let p1, p2, dist;

    if (isHorizontal) {
      const y = rng.int(-5, 5);
      const x1 = rng.int(-6, 0);
      dist = rng.int(3, 8);
      const x2 = x1 + dist;
      p1 = [x1, y];
      p2 = [x2, y];
    } else {
      const x = rng.int(-5, 5);
      const y1 = rng.int(-6, 0);
      dist = rng.int(3, 8);
      const y2 = y1 + dist;
      p1 = [x, y1];
      p2 = [x, y2];
    }

    const correct = `${dist} units`;
    const distractors = [
      `${dist + 1} units`,
      `${Math.max(1, dist - 1)} units`,
      `${dist + 2} units`,
    ];
    const options = makeOptions(correct, distractors, rng);

    return {
      type: 'distance',
      questionText: `What is the distance between point A${formatPoint(p1[0], p1[1])} and point B${formatPoint(p2[0], p2[1])}?`,
      points: [p1, p2],
      distance: dist,
      visual: {
        kind: 'grid_segment',
        p1,
        p2,
        range: maxRange,
      },
      correctAnswer: correct,
      options,
      hint1: isHorizontal
        ? `Both points have the same y-value. Subtract the x-values: |x₂ − x₁|.`
        : `Both points have the same x-value. Subtract the y-values: |y₂ − y₁|.`,
      hint2: `Count the grid squares between the two points along the straight line.`,
      explanation: `Distance along a grid line is the difference between coordinates: ${dist} units.`,
      tags: ['distance', 'length'],
    };
  }

  // Diagonal distance using Pythagorean Triple
  const triple = rng.pick(PYTHAGOREAN_TRIPLES);
  const dx = rng.pick([-1, 1]) * triple.a;
  const dy = rng.pick([-1, 1]) * triple.b;
  const dist = triple.c;

  const x1 = rng.int(-4, 4);
  const y1 = rng.int(-4, 4);
  const x2 = x1 + dx;
  const y2 = y1 + dy;

  const p1 = [x1, y1];
  const p2 = [x2, y2];

  const correct = `${dist} units`;
  const manhattan = Math.abs(dx) + Math.abs(dy);
  const squared = dx * dx + dy * dy;

  const distractors = [
    `${manhattan} units`,        // Added without Pythagoras
    `${dist + 2} units`,
    `${Math.round(Math.sqrt(squared) * 10) / 10 + 1} units`,
    `${dist - 1} units`,
  ].filter((d) => d !== correct);

  const options = makeOptions(correct, distractors.slice(0, 3), rng);

  return {
    type: 'distance',
    questionText: `Find the straight-line distance between A${formatPoint(p1[0], p1[1])} and B${formatPoint(p2[0], p2[1])} using the Pythagorean theorem.`,
    points: [p1, p2],
    legs: [Math.abs(dx), Math.abs(dy)],
    hypotenuse: dist,
    visual: {
      kind: 'grid_pythagoras',
      p1,
      p2,
      dx: Math.abs(dx),
      dy: Math.abs(dy),
      range: maxRange,
    },
    correctAnswer: correct,
    options,
    hint1: `Construct a right triangle! Horizontal leg = |Δx| = ${Math.abs(dx)}, vertical leg = |Δy| = ${Math.abs(dy)}.`,
    hint2: `Use d = √(a² + b²) = √(${Math.abs(dx)}² + ${Math.abs(dy)}²).`,
    explanation: `d = √(${Math.abs(dx)}² + ${Math.abs(dy)}²) = √(${dx * dx} + ${dy * dy}) = √${squared} = ${dist} units.`,
    tags: ['distance', 'pythagorean_theorem'],
  };
}
