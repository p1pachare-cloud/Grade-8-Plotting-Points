import { formatPoint, getQuadrantShort } from '../engine/coordMath.js';
import { makePointDistractors, makeOptions } from './distractors.js';

export function genPlotPoint({ rng, difficulty = 1, world = 0 }) {
  const maxRange = world === 0 ? 5 : world < 6 ? 7 : 9;
  let x, y;

  if (world === 0) {
    x = rng.int(1, maxRange);
    y = rng.int(1, maxRange);
  } else if (difficulty === 1) {
    x = rng.pick([-1, 1]) * rng.int(1, 5);
    y = rng.pick([-1, 1]) * rng.int(1, 5);
  } else {
    x = rng.int(-maxRange, maxRange);
    y = rng.int(-maxRange, maxRange);
  }

  const pointLabel = rng.pick(['A', 'K', 'S', 'T', 'Z', 'M']);
  const correct = formatPoint(x, y);
  const distractors = makePointDistractors(x, y, rng);
  const options = makeOptions(correct, distractors, rng);

  const quadDesc = getQuadrantShort(x, y);

  return {
    type: 'plot_point',
    questionText: `Plot point ${pointLabel} at ${correct} on the coordinate plane.`,
    targetPoint: [x, y],
    pointLabel,
    gridRange: maxRange,
    interactivePlot: true,
    visual: {
      kind: 'grid_interactive',
      target: [x, y],
      label: pointLabel,
      range: maxRange,
    },
    correctAnswer: correct,
    options,
    hint1: `Start at the origin (0, 0). Move along the x-axis ${x >= 0 ? `right ${x}` : `left ${Math.abs(x)}`} units.`,
    hint2: `Then move along the y-axis ${y >= 0 ? `up ${y}` : `down ${Math.abs(y)}`} units. It lands in ${quadDesc}.`,
    explanation: `To plot ${correct}, count ${Math.abs(x)} units ${x >= 0 ? 'right' : 'left'} on the x-axis, then ${Math.abs(y)} units ${y >= 0 ? 'up' : 'down'} on the y-axis.`,
    tags: ['plotting', 'tap_to_plot'],
  };
}
