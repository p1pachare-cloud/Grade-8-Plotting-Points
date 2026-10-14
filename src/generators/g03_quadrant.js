import { formatPoint, getQuadrant } from '../engine/coordMath.js';
import { makeOptions } from './distractors.js';

export function genQuadrant({ rng, difficulty = 1, world = 0 }) {
  const maxRange = world < 3 ? 5 : 8;
  let x, y;

  const mode = rng.pick(['normal', 'normal', 'axis', 'signs_only']);

  if (mode === 'axis' && difficulty > 1) {
    if (rng.chance(0.5)) {
      x = rng.pick([-1, 1]) * rng.int(1, maxRange);
      y = 0;
    } else {
      x = 0;
      y = rng.pick([-1, 1]) * rng.int(1, maxRange);
    }
  } else {
    x = rng.pick([-1, 1]) * rng.int(1, maxRange);
    y = rng.pick([-1, 1]) * rng.int(1, maxRange);
  }

  const ptStr = formatPoint(x, y);
  const correct = getQuadrant(x, y);

  const allQuadrants = ['Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV'];
  const pool = (x === 0 || y === 0)
    ? ['x-axis', 'y-axis', 'Quadrant I', 'Quadrant II', 'Quadrant III', 'Quadrant IV']
    : allQuadrants;

  const distractors = pool.filter((q) => q !== correct);
  const options = makeOptions(correct, distractors.slice(0, 3), rng);

  return {
    type: 'quadrant',
    questionText: `In which quadrant or on which axis does the point ${ptStr} lie?`,
    targetPoint: [x, y],
    visual: {
      kind: 'grid_point',
      points: [{ x, y, label: 'Pt', color: '#ffd54f' }],
      range: maxRange,
    },
    correctAnswer: correct,
    options,
    hint1: `Look at the signs: x is ${x > 0 ? 'positive' : x < 0 ? 'negative' : 'zero'}, and y is ${y > 0 ? 'positive' : y < 0 ? 'negative' : 'zero'}.`,
    hint2: `Remember: Q1 is (+,+), Q2 is (−,+), Q3 is (−,−), Q4 is (+,−). Points with 0 lie on an axis.`,
    explanation: `Since x = ${x} and y = ${y}, ${ptStr} lies in ${correct}.`,
    tags: ['quadrant', 'axes'],
  };
}
