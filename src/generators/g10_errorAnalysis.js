import { formatPoint } from '../engine/coordMath.js';
import { EXPLORERS } from '../data/names.js';
import { makeOptions } from './distractors.js';

export function genErrorAnalysis({ rng, difficulty = 1, world = 2 }) {
  const char = rng.pick(EXPLORERS);
  const isLineCheck = world >= 8 || rng.chance(0.5);

  if (isLineCheck) {
    // Linear relationship check: y = mx + c
    const m = rng.pick([-3, -2, -1, 1, 2, 3]);
    const c = rng.int(-5, 5);
    const x = rng.int(-4, 4);

    const onLine = rng.chance(0.5);
    const y = onLine ? m * x + c : m * x + c + rng.pick([-3, -2, -1, 1, 2, 3]);

    const ptStr = formatPoint(x, y);
    const equationStr = `y = ${m === 1 ? '' : m === -1 ? '−' : m}x ${c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`}`;

    const correct = onLine
      ? `Yes, because ${m}(${x}) ${c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`} = ${y}`
      : `No, because substituting x = ${x} yields y = ${m * x + c}, not ${y}`;

    const distractor1 = onLine
      ? `No, because substituting x = ${x} yields y = ${y + 2}`
      : `Yes, because ${m}(${x}) ${c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`} = ${y}`;

    const distractor2 = `No, because the point is in the wrong quadrant`;
    const distractor3 = `Yes, all integer points lie on the line`;

    const options = makeOptions(correct, [distractor1, distractor2, distractor3], rng);

    return {
      type: 'error_analysis',
      subtype: 'line_check',
      questionText: `${char.name} tests whether the point ${ptStr} lies on the linear equation ${equationStr}. Is ${char.name} correct?`,
      targetPoint: [x, y],
      equation: { m, c },
      correctAnswer: correct,
      options,
      hint1: `Substitute x = ${x} into the right side of ${equationStr} and calculate the resulting y.`,
      hint2: `${m} × (${x}) ${c >= 0 ? `+ ${c}` : `− ${Math.abs(c)}`} = ${m * x + c}. Compare this with the point's y-value (${y}).`,
      explanation: onLine
        ? `Substituting x = ${x} gives y = ${m}(${x}) + ${c} = ${y}, which matches! The point lies on the line.`
        : `Substituting x = ${x} gives y = ${m}(${x}) + ${c} = ${m * x + c}. Since ${y} ≠ ${m * x + c}, the point does not lie on the line.`,
      tags: ['error_analysis', 'linear_relationships'],
    };
  }

  // Conceptual Error Spotting
  const x = rng.pick([-1, 1]) * rng.int(2, 6);
  const y = rng.pick([-1, 1]) * rng.int(2, 6);
  const ptStr = formatPoint(x, y);

  const errorTypes = [
    {
      claim: `${char.name} claims that to plot ${ptStr}, one must count along the y-axis first, then the x-axis.`,
      correct: 'Incorrect: The first coordinate (x) is always horizontal, and the second (y) is vertical.',
      distractors: [
        'Correct: Order does not matter on Cartesian planes.',
        'Correct: y-axis is horizontal and x-axis is vertical.',
        'Incorrect: Points with negative numbers cannot be plotted.'
      ],
      explanation: `Cartesian coordinates are strictly ordered pairs: (x, y). You must walk along the x-axis (horizontal) first, then the y-axis (vertical).`
    },
    {
      claim: `${char.name} says the point (0, ${y}) is located in Quadrant ${y > 0 ? 'I' : 'IV'}.`,
      correct: 'Incorrect: Points with x = 0 lie directly on the y-axis and have no quadrant.',
      distractors: [
        'Correct: Any point with a positive number is in Quadrant I.',
        'Correct: It belongs to both Quadrant I and Quadrant II simultaneously.',
        'Incorrect: The point is located at the origin.'
      ],
      explanation: `The axes divide the plane into four quadrants. Any point lying directly on an axis (like x = 0 or y = 0) does not belong to any quadrant.`
    }
  ];

  const selected = rng.pick(errorTypes);
  const options = makeOptions(selected.correct, selected.distractors, rng);

  return {
    type: 'error_analysis',
    subtype: 'conceptual_error',
    questionText: `${selected.claim} Evaluate this statement:`,
    correctAnswer: selected.correct,
    options,
    hint1: `Remember the definitions of ordered pairs (x, y) and quadrant boundaries.`,
    hint2: `Does an axis count as a quadrant? Which axis is horizontal?`,
    explanation: selected.explanation,
    tags: ['error_analysis', 'misconceptions'],
  };
}
