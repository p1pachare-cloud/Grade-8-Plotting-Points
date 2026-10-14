import { buildSession } from '../src/generators/index.js';
import {
  getQuadrant,
  reflectX,
  reflectY,
  translate,
  rotate90CCW,
  rotate180,
  distance,
  midpoint,
  findFourthVertex,
  areCollinear,
} from '../src/engine/coordMath.js';
import { checkBadges } from '../src/utils/badgeEngine.js';

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    passed++;
  } else {
    failed++;
    console.error(`❌ Assertion Failed: ${message}`);
  }
}

console.log('🧪 Starting Grade 8 Plotting Points Test Suite...\n');

// 1. Math Engine Tests
console.log('--- 1. Testing Coordinate Math Engine ---');
assert(getQuadrant(3, 4) === 'Quadrant I', 'getQuadrant(3, 4) is Quadrant I');
assert(getQuadrant(-3, 4) === 'Quadrant II', 'getQuadrant(-3, 4) is Quadrant II');
assert(getQuadrant(-4, -5) === 'Quadrant III', 'getQuadrant(-4, -5) is Quadrant III');
assert(getQuadrant(2, -7) === 'Quadrant IV', 'getQuadrant(2, -7) is Quadrant IV');
assert(getQuadrant(0, 5) === 'y-axis', 'getQuadrant(0, 5) is y-axis');
assert(getQuadrant(-3, 0) === 'x-axis', 'getQuadrant(-3, 0) is x-axis');
assert(getQuadrant(0, 0) === 'Origin', 'getQuadrant(0, 0) is Origin');

const refX = reflectX(3, -5);
assert(refX[0] === 3 && refX[1] === 5, 'reflectX across x-axis negates y');

const refY = reflectY(3, -5);
assert(refY[0] === -3 && refY[1] === -5, 'reflectY across y-axis negates x');

const trans = translate(-2, 4, 5, -3);
assert(trans[0] === 3 && trans[1] === 1, 'translate adds vector components');

const rot90 = rotate90CCW(3, 2);
assert(rot90[0] === -2 && rot90[1] === 3, 'rotate90CCW follows (-y, x)');

const rot180 = rotate180(3, 2);
assert(rot180[0] === -3 && rot180[1] === -2, 'rotate180 follows (-x, -y)');

const d = distance(0, 0, 3, 4);
assert(Math.round(d) === 5, 'distance(0,0, 3,4) is 5');

const m = midpoint(-4, 2, 6, -6);
assert(m[0] === 1 && m[1] === -2, 'midpoint of (-4,2) and (6,-6) is (1, -2)');

const fourth = findFourthVertex([0, 0], [4, 0], [4, 3]);
assert(fourth[0] === 0 && fourth[1] === 3, 'findFourthVertex finds rectangle vertex');

// 2. Procedural Question Generation & 100 Questions Tests
console.log('\n--- 2. Testing 100 Procedural Question Generation ---');
const session = buildSession(12345);
assert(session.length === 100, `Session generated exactly 100 questions (got ${session.length})`);

const signatures = new Set();
let duplicates = 0;
let invalidQuestions = 0;

session.forEach((q, idx) => {
  if (signatures.has(q.signature)) {
    duplicates++;
  }
  signatures.add(q.signature);

  // Validate question structure
  if (!q.questionText || typeof q.questionText !== 'string') invalidQuestions++;
  if (q.correctAnswer === undefined || q.correctAnswer === null) invalidQuestions++;
  if (!Array.isArray(q.options) || q.options.length < 2) invalidQuestions++;
  if (!q.options.includes(q.correctAnswer)) invalidQuestions++;
  if (!q.hint1 || !q.explanation) invalidQuestions++;
});

assert(duplicates === 0, `0 duplicate signatures within session (got ${duplicates})`);
assert(invalidQuestions === 0, `0 invalid questions (got ${invalidQuestions})`);

// 3. World Distribution
console.log('\n--- 3. Testing 10-World Distribution ---');
for (let w = 0; w < 10; w++) {
  const worldQs = session.filter((q) => q.world === w);
  assert(worldQs.length === 10, `World ${w + 1} has exactly 10 questions`);
}

// 4. Badge Engine Test
console.log('\n--- 4. Testing Badge Engine ---');
const testBadges = checkBadges({
  phaseComplete: { wonder: true, story: true },
  stationsComplete: [true, true, true],
  worldScores: [10, 8, 9, 7, 8, 9, 8, 9, 9, 10],
  maxStreak: 12,
  badges: [],
  stationBPerfect: true,
  transformationCorrect: 6,
});

assert(testBadges.includes('map_finder'), 'Map Finder badge unlocked');
assert(testBadges.includes('grid_navigator'), 'Grid Navigator badge unlocked');
assert(testBadges.includes('coord_champion'), 'Coordinate Champion badge unlocked');
assert(testBadges.includes('perfect_plot'), 'Perfect Plot badge unlocked');
assert(testBadges.includes('streak_star'), 'Streak Star badge unlocked');
assert(testBadges.includes('sharp_eye'), 'Sharp Eye badge unlocked');
assert(testBadges.includes('mirror_master'), 'Mirror Master badge unlocked');

// Final Summary
console.log('\n=======================================');
console.log(`Test Results: ${passed} passed, ${failed} failed`);
console.log('=======================================');

if (failed > 0) {
  process.exit(1);
} else {
  console.log('🎉 ALL UNIT & INTEGRATION TESTS PASSED!');
  process.exit(0);
}
