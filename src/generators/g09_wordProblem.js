import { formatPoint } from '../engine/coordMath.js';
import { EXPLORERS, SCENARIO_OBJECTS } from '../data/names.js';
import { makePointDistractors, makeOptions } from './distractors.js';

export function genWordProblem({ rng, difficulty = 1, world = 1 }) {
  const char = rng.pick(EXPLORERS);
  const obj = rng.pick(SCENARIO_OBJECTS);

  const scenarioType = rng.pick(['drone', 'pixel', 'hike']);

  if (scenarioType === 'drone') {
    const startX = rng.int(-4, 4);
    const startY = rng.int(-4, 4);
    const east = rng.int(2, 6);
    const south = rng.int(2, 6);

    const endX = startX + east;
    const endY = startY - south;

    const correct = formatPoint(endX, endY);
    const distractors = makePointDistractors(endX, endY, rng);
    const options = makeOptions(correct, distractors, rng);

    return {
      type: 'word_problem',
      context: { name: char.name, city: char.city, object: obj },
      questionText: `${char.name} launches a ${obj} in ${char.city} from ${formatPoint(startX, startY)}. It flies ${east} units East (positive x) and ${south} units South (negative y). What are its final coordinates?`,
      targetPoint: [endX, endY],
      visual: {
        kind: 'grid_translation',
        original: [startX, startY],
        image: [endX, endY],
        vector: [east, -south],
        range: 10,
      },
      correctAnswer: correct,
      options,
      hint1: `East means +${east} along the x-axis. South means −${south} along the y-axis.`,
      hint2: `Add ${east} to ${startX}, and subtract ${south} from ${startY}.`,
      explanation: `Starting at (${startX}, ${startY}), moving ${east} east gives x = ${startX} + ${east} = ${endX}. Moving ${south} south gives y = ${startY} − ${south} = ${endY}. Final position is ${correct}.`,
      tags: ['word_problem', 'navigation'],
    };
  }

  if (scenarioType === 'pixel') {
    const px = rng.pick([-1, 1]) * rng.int(2, 7);
    const py = rng.pick([-1, 1]) * rng.int(2, 7);
    const axis = rng.pick(['x-axis', 'y-axis']);

    const finalX = axis === 'x-axis' ? px : -px;
    const finalY = axis === 'x-axis' ? -py : py;

    const correct = formatPoint(finalX, finalY);
    const distractors = makePointDistractors(finalX, finalY, rng);
    const options = makeOptions(correct, distractors, rng);

    return {
      type: 'word_problem',
      context: { name: char.name, city: char.city, object: obj },
      questionText: `${char.name} is creating pixel art for a video game in ${char.city}. A glowing ${obj} placed at ${formatPoint(px, py)} is mirrored across the ${axis} for symmetry. Where is the mirrored sprite?`,
      targetPoint: [finalX, finalY],
      visual: {
        kind: 'grid_transformation',
        original: [px, py],
        image: [finalX, finalY],
        axis,
        type: 'reflection',
        range: 8,
      },
      correctAnswer: correct,
      options,
      hint1: axis === 'y-axis'
        ? `Mirroring across the y-axis flips the horizontal x-sign: (x, y) → (−x, y).`
        : `Mirroring across the x-axis flips the vertical y-sign: (x, y) → (x, −y).`,
      hint2: `The distance to the ${axis} stays equal on the opposite side.`,
      explanation: `Reflecting ${formatPoint(px, py)} across the ${axis} produces ${correct}.`,
      tags: ['word_problem', 'reflection'],
    };
  }

  // Hike scenario (Midpoint)
  const x1 = rng.int(-6, 2);
  const y1 = rng.int(-6, 2);
  const x2 = x1 + rng.pick([2, 4, 6, 8]);
  const y2 = y1 + rng.pick([2, 4, 6, 8]);

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;

  const correct = formatPoint(mx, my);
  const distractors = makePointDistractors(mx, my, rng);
  const options = makeOptions(correct, distractors, rng);

  return {
    type: 'word_problem',
    context: { name: char.name, city: char.city, object: obj },
    questionText: `Two trail explorers in ${char.city} start at camp A${formatPoint(x1, y1)} and camp B${formatPoint(x2, y2)}. They agree to meet at a rest shelter located exactly halfway. Where is the shelter?`,
    targetPoint: [mx, my],
    visual: {
      kind: 'grid_midpoint',
      p1: [x1, y1],
      p2: [x2, y2],
      midpoint: [mx, my],
      range: 10,
    },
    correctAnswer: correct,
    options,
    hint1: `The halfway shelter is the midpoint: average the x coordinates and average the y coordinates.`,
    hint2: `x-shelter = (${x1} + ${x2}) / 2. y-shelter = (${y1} + ${y2}) / 2.`,
    explanation: `The midpoint formula ((${x1} + ${x2})/2, (${y1} + ${y2})/2) locates the shelter at ${correct}.`,
    tags: ['word_problem', 'midpoint'],
  };
}
