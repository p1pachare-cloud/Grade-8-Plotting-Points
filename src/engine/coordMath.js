// Core Cartesian Coordinate Geometry Engine for Grade 8 Mathematics

export function getQuadrant(x, y) {
  if (x === 0 && y === 0) return 'Origin';
  if (y === 0) return 'x-axis';
  if (x === 0) return 'y-axis';
  if (x > 0 && y > 0) return 'Quadrant I';
  if (x < 0 && y > 0) return 'Quadrant II';
  if (x < 0 && y < 0) return 'Quadrant III';
  return 'Quadrant IV';
}

export function getQuadrantShort(x, y) {
  if (x === 0 && y === 0) return 'Origin (0,0)';
  if (y === 0) return 'x-axis';
  if (x === 0) return 'y-axis';
  if (x > 0 && y > 0) return 'Quadrant I (Q1)';
  if (x < 0 && y > 0) return 'Quadrant II (Q2)';
  if (x < 0 && y < 0) return 'Quadrant III (Q3)';
  return 'Quadrant IV (Q4)';
}

export function reflectX(x, y) {
  return [x, -y];
}

export function reflectY(x, y) {
  return [-x, y];
}

export function translate(x, y, dx, dy) {
  return [x + dx, y + dy];
}

export function rotate90CCW(x, y) {
  return [-y, x];
}

export function rotate180(x, y) {
  return [-x, -y];
}

export function rotate270CCW(x, y) {
  return [y, -x];
}

export function dilate(x, y, k) {
  return [x * k, y * k];
}

export function distance(x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return Math.sqrt(dx * dx + dy * dy);
}

export function midpoint(x1, y1, x2, y2) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return [mx, my];
}

export function formatPoint(x, y) {
  const formatNum = (n) => (n < 0 ? `−${Math.abs(n)}` : `${n}`);
  return `(${formatNum(x)}, ${formatNum(y)})`;
}

export function formatPointStd(x, y) {
  return `(${x}, ${y})`;
}

const NUM_WORDS = {
  '-10': 'negative ten', '-9': 'negative nine', '-8': 'negative eight',
  '-7': 'negative seven', '-6': 'negative six', '-5': 'negative five',
  '-4': 'negative four', '-3': 'negative three', '-2': 'negative two',
  '-1': 'negative one', '0': 'zero', '1': 'one', '2': 'two',
  '3': 'three', '4': 'four', '5': 'five', '6': 'six',
  '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten'
};

export function toSpokenNum(n) {
  const s = String(n);
  return NUM_WORDS[s] || (n < 0 ? `negative ${Math.abs(n)}` : `${n}`);
}

export function toSpokenPoint(x, y) {
  return `${toSpokenNum(x)}, ${toSpokenNum(y)}`;
}

export function areCollinear(p1, p2, p3) {
  return (p2[1] - p1[1]) * (p3[0] - p2[0]) === (p3[1] - p2[1]) * (p2[0] - p1[0]);
}

// Given 3 vertices of a rectangle/parallelogram A, B, C where B is the corner vertex
// D = A + C - B
export function findFourthVertex(A, B, C) {
  return [A[0] + C[0] - B[0], A[1] + C[1] - B[1]];
}

export const PYTHAGOREAN_TRIPLES = [
  { a: 3, b: 4, c: 5 },
  { a: 5, b: 12, c: 13 },
  { a: 6, b: 8, c: 10 },
  { a: 8, b: 15, c: 17 },
  { a: 9, b: 12, c: 15 },
];
