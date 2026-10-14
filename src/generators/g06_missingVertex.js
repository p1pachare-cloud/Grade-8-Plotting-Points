import { formatPoint, findFourthVertex } from '../engine/coordMath.js';
import { makePointDistractors, makeOptions } from './distractors.js';

export function genMissingVertex({ rng, difficulty = 1, world = 5 }) {
  const maxRange = 8;
  const isParallelogram = difficulty >= 3 || world >= 7;

  let A, B, C, D;
  let shapeName;

  if (!isParallelogram) {
    // Axis-aligned rectangle
    shapeName = 'rectangle';
    const x1 = rng.int(-4, 2);
    const x2 = x1 + rng.int(2, 5);
    const y1 = rng.int(-4, 2);
    const y2 = y1 + rng.int(2, 5);

    A = [x1, y1];
    B = [x2, y1];
    C = [x2, y2];
    D = [x1, y2];
  } else {
    // Parallelogram
    shapeName = 'parallelogram';
    const bx = rng.int(-2, 2);
    const by = rng.int(-2, 2);
    const w = rng.int(3, 5);
    const h = rng.int(2, 4);
    const slant = rng.pick([-2, -1, 1, 2]);

    B = [bx, by];
    A = [bx + w, by];
    C = [bx + slant, by + h];
    D = findFourthVertex(A, B, C);
  }

  const correct = formatPoint(D[0], D[1]);
  const distractors = makePointDistractors(D[0], D[1], rng);
  const options = makeOptions(correct, distractors, rng);

  return {
    type: 'missing_vertex',
    shapeName,
    questionText: `Three vertices of a ${shapeName} are A${formatPoint(A[0], A[1])}, B${formatPoint(B[0], B[1])}, and C${formatPoint(C[0], C[1])}. What are the coordinates of the fourth vertex D?`,
    givenVertices: [A, B, C],
    fourthVertex: D,
    visual: {
      kind: 'grid_polygon',
      vertices: [A, B, C],
      missing: D,
      shapeName,
      range: maxRange,
    },
    correctAnswer: correct,
    options,
    hint1: `In a ${shapeName}, opposite sides are equal and parallel. Find the horizontal and vertical jump from B to C.`,
    hint2: `Apply that same vector jump to vertex A to reach vertex D.`,
    explanation: `Opposite sides must match in length and direction. Starting from A${formatPoint(A[0], A[1])} and translating by the vector between B and C gives the missing vertex ${correct}.`,
    tags: ['shapes', 'missing_vertex', 'geometry'],
  };
}
