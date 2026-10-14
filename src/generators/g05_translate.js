import { formatPoint, translate } from '../engine/coordMath.js';
import { makePointDistractors, makeOptions } from './distractors.js';

export function genTranslate({ rng, difficulty = 1, world = 4 }) {
  const maxRange = 8;
  const x = rng.int(-4, 4);
  const y = rng.int(-4, 4);

  const dx = rng.pick([-1, 1]) * rng.int(1, 4);
  const dy = rng.pick([-1, 1]) * rng.int(1, 4);

  const img = translate(x, y, dx, dy);
  const correct = formatPoint(img[0], img[1]);
  const ptStr = formatPoint(x, y);
  const vecStr = formatPoint(dx, dy);

  const directionWords = `${Math.abs(dx)} units ${dx > 0 ? 'right' : 'left'} and ${Math.abs(dy)} units ${dy > 0 ? 'up' : 'down'}`;

  const distractors = [
    formatPoint(x - dx, y - dy),       // Subtracted vector
    formatPoint(x + dy, y + dx),       // Swapped vector components
    formatPoint(img[1], img[0]),       // Swapped result
  ].filter((d) => d !== correct);

  const options = makeOptions(correct, distractors, rng);

  return {
    type: 'translate',
    questionText: `Translate the point ${ptStr} by the vector ${vecStr} (${directionWords}). Where does it land?`,
    targetPoint: [x, y],
    vector: [dx, dy],
    imagePoint: img,
    visual: {
      kind: 'grid_translation',
      original: [x, y],
      image: img,
      vector: [dx, dy],
      range: 8,
    },
    correctAnswer: correct,
    options,
    hint1: `Translation rule: (x, y) → (x + a, y + b). Add ${dx} to x, and add ${dy} to y.`,
    hint2: `x' = ${x} + (${dx}) = ${img[0]}, and y' = ${y} + (${dy}) = ${img[1]}.`,
    explanation: `Moving ${directionWords} shifts ${ptStr} to (${x} + ${dx}, ${y} + ${dy}) = ${correct}.`,
    tags: ['transformations', 'translation', 'vector'],
  };
}
