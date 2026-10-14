import { formatPoint, reflectX, reflectY, rotate90CCW, rotate180 } from '../engine/coordMath.js';
import { makePointDistractors, makeOptions } from './distractors.js';

export function genReflect({ rng, difficulty = 1, world = 3 }) {
  const maxRange = world < 6 ? 7 : 9;
  const x = rng.pick([-1, 1]) * rng.int(2, maxRange);
  const y = rng.pick([-1, 1]) * rng.int(2, maxRange);

  const ptStr = formatPoint(x, y);

  // If in world 8 or 9 (New York), rotate questions appear
  const isRotation = world === 8 && rng.chance(0.5);

  if (isRotation) {
    const angle = rng.pick([90, 180]);
    let img;
    let ruleDesc;

    if (angle === 90) {
      img = rotate90CCW(x, y);
      ruleDesc = '90° counter-clockwise about the origin (0, 0)';
    } else {
      img = rotate180(x, y);
      ruleDesc = '180° about the origin (0, 0)';
    }

    const correct = formatPoint(img[0], img[1]);
    const distractors = makePointDistractors(img[0], img[1], rng);
    const options = makeOptions(correct, distractors, rng);

    return {
      type: 'reflect',
      subtype: 'rotation',
      questionText: `What are the coordinates of ${ptStr} after a rotation of ${ruleDesc}?`,
      targetPoint: [x, y],
      imagePoint: img,
      visual: {
        kind: 'grid_transformation',
        original: [x, y],
        image: img,
        type: 'rotation',
        range: maxRange,
      },
      correctAnswer: correct,
      options,
      hint1: angle === 90 ? `A 90° CCW rotation follows rule: (x, y) → (−y, x).` : `A 180° rotation follows rule: (x, y) → (−x, −y).`,
      hint2: `Substitute x = ${x} and y = ${y} into the rotation formula.`,
      explanation: `Rotating ${ptStr} by ${ruleDesc} yields ${correct}.`,
      tags: ['transformations', 'rotation'],
    };
  }

  // Reflection across x-axis or y-axis
  const axis = rng.pick(['x-axis', 'y-axis']);
  const img = axis === 'x-axis' ? reflectX(x, y) : reflectY(x, y);
  const correct = formatPoint(img[0], img[1]);
  const distractors = makePointDistractors(img[0], img[1], rng);
  const options = makeOptions(correct, distractors, rng);

  return {
    type: 'reflect',
    subtype: 'reflection',
    questionText: `Reflect the point ${ptStr} across the ${axis}. What are the coordinates of the image?`,
    targetPoint: [x, y],
    imagePoint: img,
    visual: {
      kind: 'grid_transformation',
      original: [x, y],
      image: img,
      axis,
      type: 'reflection',
      range: maxRange,
    },
    correctAnswer: correct,
    options,
    hint1: axis === 'x-axis'
      ? `Reflecting across the x-axis keeps x the same and changes the sign of y: (x, y) → (x, −y).`
      : `Reflecting across the y-axis keeps y the same and changes the sign of x: (x, y) → (−x, y).`,
    hint2: `Original point: (${x}, ${y}). The ${axis} serves as a mirror line.`,
    explanation: `Across the ${axis}, ${ptStr} reflects to ${correct}.`,
    tags: ['transformations', 'reflection'],
  };
}
