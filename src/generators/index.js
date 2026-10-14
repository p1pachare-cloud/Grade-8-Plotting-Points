import { makeRng, deriveSeed, newSessionSeed } from './rng.js';
import { WORLDS } from '../data/worlds.js';
import { passesValidation } from './validate.js';

import { genReadPoint } from './g01_readPoint.js';
import { genPlotPoint } from './g02_plotPoint.js';
import { genQuadrant } from './g03_quadrant.js';
import { genReflect } from './g04_reflect.js';
import { genTranslate } from './g05_translate.js';
import { genMissingVertex } from './g06_missingVertex.js';
import { genDistance } from './g07_distance.js';
import { genMidpoint } from './g08_midpoint.js';
import { genWordProblem } from './g09_wordProblem.js';
import { genErrorAnalysis } from './g10_errorAnalysis.js';

export const GENERATORS = {
  read_point: genReadPoint,
  plot_point: genPlotPoint,
  quadrant: genQuadrant,
  reflect: genReflect,
  translate: genTranslate,
  missing_vertex: genMissingVertex,
  distance: genDistance,
  midpoint: genMidpoint,
  word_problem: genWordProblem,
  error_analysis: genErrorAnalysis,
};

function expandMix(mix = { E: 5, M: 4, H: 1 }) {
  const res = [];
  for (let i = 0; i < (mix.E || 0); i++) res.push(1);
  for (let i = 0; i < (mix.M || 0); i++) res.push(2);
  for (let i = 0; i < (mix.H || 0); i++) res.push(3);
  return res;
}

function fillTypes(typePool, count, rng) {
  const types = [...typePool];
  while (types.length < count) {
    types.push(rng.pick(typePool));
  }
  return rng.shuffle(types.slice(0, count));
}

function makeSignature(candidate) {
  const ctxKey = candidate.context ? `${candidate.context.name}_${candidate.context.object}` : '';
  const ptKey = candidate.targetPoint ? `${candidate.targetPoint[0]},${candidate.targetPoint[1]}` : '';
  return `${candidate.type}|${candidate.correctAnswer}|${ctxKey}|${ptKey}|${candidate.questionText?.slice(0, 35)}`;
}

export function buildSession(sessionSeed = newSessionSeed(), recentSignatures = new Set()) {
  const used = new Set();
  const all = [];

  WORLDS.forEach((world, wIdx) => {
    const wr = makeRng(deriveSeed(sessionSeed, wIdx, 99));
    const diffs = wr.shuffle(expandMix(world.mix));
    const types = fillTypes(world.typePool, 10, wr);

    for (let slot = 0; slot < 10; slot++) {
      let q = null;
      for (let attempt = 0; attempt < 60 && !q; attempt++) {
        const seed = deriveSeed(sessionSeed, wIdx, slot * 100 + attempt);
        const rng = makeRng(seed);
        const typeKey = attempt < 10 ? types[slot] : wr.pick(world.typePool);
        const genFn = GENERATORS[typeKey] || genReadPoint;
        const candidate = genFn({ rng, difficulty: diffs[slot] || 1, world: wIdx });
        if (!candidate) continue;

        candidate.signature = makeSignature(candidate);
        const blocked =
          used.has(candidate.signature) ||
          (attempt < 20 && recentSignatures.has(candidate.signature));
        if (blocked) continue;

        if (!passesValidation(candidate)) continue;
        q = { ...candidate, seed, slot, world: wIdx, id: `${candidate.type}-${seed}` };
      }

      if (!q) {
        // Fallback generator ensuring valid question
        const fallbackSeed = deriveSeed(sessionSeed, wIdx, slot * 100 + 99);
        const candidate = genReadPoint({ rng: makeRng(fallbackSeed), difficulty: 1, world: wIdx });
        candidate.signature = `${makeSignature(candidate)}|fallback_${slot}`;
        q = { ...candidate, seed: fallbackSeed, slot, world: wIdx, id: `read_point-${fallbackSeed}` };
      }

      used.add(q.signature);
      all.push(q);
    }
  });

  return all; // 100 questions (10 per world)
}
