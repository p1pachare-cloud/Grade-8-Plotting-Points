# Technical Requirements Document (TRD)

## Plotting Points — The Coordinate Plane, Transformations & Distance | Grade 8 Math

### Intellia SG | Global Grade 8 Mathematics Curriculum

---

## 1. Technical Overview

This document specifies the architecture, component design, state management, data models, simulation logic, **procedural question generation**, gamification, audio pipeline, and quality standards for **"Global Grid Explorers — Plotting Points"**, the Grade 8 interactive lesson module.

The module is a **React 18 (Vite + JSX)** single-page application, structured to mirror the reference repository **<https://github.com/p1pachare-cloud/Grade5-Time-Intervals>** and styled to strictly match **<https://grade5-time-intervals.vercel.app/>**. It is deployed to Vercel and embedded at:

```
https://intelliasg.com/courses/grade-8-math/lessons/plotting-points/
```

> **Assumption:** the lesson path follows the Grade 3 / Grade 5 URL pattern. Confirm with the Intellia platform team.

Audio narration uses **ElevenLabs exclusively** (no Web Speech fallback), implementing the pipeline in `audio_generation_pipeline.md`, extended with a look-ahead strategy for randomized questions (Section 10).

### 1.1 Key Differences from the Reference Module

| Area | Reference (Grade 5 Time Intervals) | This module (Grade 8 Plotting Points) |
| --- | --- | --- |
| Question source | Static 100-question bank, shuffled | **Procedural generators + seeded PRNG**, fresh 100 each session |
| Primary visual | `ClockFace` + `TimelineBar` | `CoordinateGrid` (SVG plane) |
| Math engine | Minutes-since-midnight (`timeMath.js`) | Integer-point geometry (`coordMath.js`) |
| Audio for questions | Pre-generated + dynamic fallback | Three-tier: static map, bounded stems, **look-ahead dynamic** |
| API key handling | Key in client env | **Server proxy for dynamic audio** (key never shipped to the browser in production) |
| Narration parity | Strings compared textually | `toSpoken()` maps numerals/symbols → spoken form, tested |

Everything else (6-phase flow, top/bottom bar, reducer-based state, gamification, folder layout) intentionally matches the reference.

---

## 2. Technology Stack

| Layer | Technology | Rationale |
| --- | --- | --- |
| UI framework | React 18 (JSX) | Matches reference |
| Build tool | Vite | Matches reference (`vite.config.js`) |
| State | `useReducer` + `useState` | Single-module complexity |
| Styling | Tailwind CSS + PostCSS + `App.css` | Matches reference (`tailwind.config.js`, `postcss.config.js`) |
| Icons | Lucide React | Same as reference |
| Animation | CSS keyframes/transitions + SVG transforms | No heavy dependency |
| Diagrams | Inline SVG (React) | Grid, shapes, vectors, arcs |
| Drag & drop | Pointer Events (custom hook), tap-tap fallback | Touch + mouse + keyboard without a library |
| Randomization | `mulberry32` seeded PRNG + Fisher-Yates | Reproducible bug reports |
| Persistence | `localStorage` (24 h resume) | No backend |
| Audio | ElevenLabs API + HTML5 `Audio` | Per pipeline doc |
| Testing | Vitest + React Testing Library + Playwright (smoke) | Unit, component, e2e |
| Lint/format | ESLint + Prettier | Consistency |
| Hosting | Vercel | Matches reference (`*.vercel.app`) |
| Serverless | `api/elevenlabs.js` (Vercel function) | Keeps API key server-side |

---

## 3. Project Structure (mirrors the reference repo)

```
plotting-points/
├── public/
│   └── assets/
│       ├── audio/                          # Pre-generated .mp3 (ElevenLabs)
│       └── images/
│           ├── gridy-idle.svg
│           ├── gridy-happy.svg
│           ├── gridy-thinking.svg
│           ├── gridy-celebrate.svg
│           ├── world-map-bg.svg
│           └── landmarks/                  # 10 world backdrops (SVG)
├── src/
│   ├── main.jsx
│   ├── App.jsx                             # Root: useReducer global state
│   ├── App.css                             # Global styles (mirrors reference CSS)
│   ├── components/
│   │   ├── IntroScreen.jsx
│   │   ├── ProgressMap.jsx                 # 6-phase dot tracker (top bar)
│   │   ├── BottomBar.jsx                   # XP | stars | streak | nav arrows
│   │   ├── phases/
│   │   │   ├── WonderPhase.jsx
│   │   │   ├── StoryPhase.jsx
│   │   │   ├── SimulatePhase.jsx           # Station wrapper (Learn → Guided → Try)
│   │   │   ├── PlayPhase.jsx               # IntelliPlay™ engine
│   │   │   └── ReflectPhase.jsx
│   │   ├── simulations/
│   │   │   ├── GridNavigatorStation.jsx    # Station A (Concrete)
│   │   │   ├── MapDetectiveStation.jsx     # Station B (Pictorial)
│   │   │   ├── RuleWorkshopStation.jsx     # Station C (Abstract)
│   │   │   └── StationShell.jsx            # Learn/Guided/Try stepper + round logic
│   │   ├── quiz/
│   │   │   ├── QuestionRenderer.jsx        # Dispatcher by question.type
│   │   │   ├── ReadPointQ.jsx              # Q1
│   │   │   ├── PlotPointQ.jsx              # Q2 (tap-to-plot)
│   │   │   ├── QuadrantQ.jsx               # Q3
│   │   │   ├── ReflectQ.jsx                # Q4 (+ rotate/dilate variants)
│   │   │   ├── TranslateQ.jsx              # Q5
│   │   │   ├── MissingVertexQ.jsx          # Q6
│   │   │   ├── DistanceQ.jsx               # Q7
│   │   │   ├── MidpointQ.jsx               # Q8
│   │   │   ├── WordProblemQ.jsx            # Q9
│   │   │   ├── ErrorAnalysisQ.jsx          # Q10 (error spotting / line check)
│   │   │   └── HintOverlay.jsx
│   │   ├── gamification/
│   │   │   ├── XPTracker.jsx
│   │   │   ├── StarRating.jsx
│   │   │   ├── BadgePanel.jsx
│   │   │   ├── StreakCounter.jsx
│   │   │   └── WorldMap.jsx
│   │   └── shared/
│   │       ├── CoordinateGrid.jsx          # PRIMARY VISUAL
│   │       ├── GridLayers.jsx              # Shapes, pins, vectors, arcs, mirror lines
│   │       ├── Mascot.jsx                  # "Gridy"
│   │       ├── StepTray.jsx                # Station A chips
│   │       ├── PairInput.jsx               # (x, y) numeric entry with sign toggle
│   │       ├── Captions.jsx                # Narration captions toggle
│   │       └── FeedbackOverlay.jsx
│   ├── data/
│   │   ├── storyContent.js                 # Wonder + 6 story panels
│   │   ├── worldConfig.js                  # 10 worlds: range, type mix, difficulty curve
│   │   ├── names.js                        # Names, cities, contexts
│   │   └── wordTemplates.js                # Q9 templates
│   ├── generators/
│   │   ├── index.js                        # generateSession(seed)
│   │   ├── readPoint.js ... errorAnalysis.js   # One generator per type (10)
│   │   ├── distractors.js                  # Misconception-based distractors
│   │   └── signature.js                    # De-duplication keys
│   ├── hooks/
│   │   ├── useAudio.js
│   │   ├── useGameState.js
│   │   ├── useLocalStorage.js
│   │   ├── useGridPointer.js               # Pointer events: snap, drag, keyboard
│   │   └── useReducedMotion.js
│   └── utils/
│       ├── audio.js                        # Playback engine (narrate/stopNarration)
│       ├── audioMap.js                     # AUTO-GENERATED: text → .mp3 path
│       ├── narration.js                    # Phase scripts using segment helpers
│       ├── toSpoken.js                     # Numerals/symbols → spoken text
│       ├── coordMath.js                    # Core geometry engine
│       ├── prng.js                         # mulberry32 + helpers
│       ├── shuffle.js                      # Fisher-Yates (seeded)
│       ├── scoring.js                      # XP + stars
│       └── badgeEngine.js
├── scripts/
│   ├── generate_audio.js                   # Offline ElevenLabs pre-generation
│   ├── clean_audio.js                      # Remove orphaned .mp3
│   └── check_parity.js                     # Narration/UI/phrases drift check
├── api/
│   └── elevenlabs.js                       # Serverless proxy (holds the API key)
├── tests/                                  # Vitest + Playwright
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.local                              # Local only; never committed
└── .gitignore
```

---

## 4. Application State Architecture

### 4.1 Global State (`App.jsx`, `useReducer`)

```js
const initialState = {
  // Navigation
  phase: 'intro',               // 'intro'|'wonder'|'story'|'simulate'|'play'|'reflect'|'results'
  storyPanel: 0,                // 0–5
  currentSimStation: 0,         // 0=GridNavigator, 1=MapDetective, 2=RuleWorkshop
  simStep: 'learn',             // 'learn'|'guided'|'try'
  simStationsComplete: [false, false, false],
  simRound: 0,
  simRoundsCorrect: 0,
  stationBPerfect: true,        // flips to false on any wrong match

  // Play
  seed: null,                   // session PRNG seed (uint32)
  questionSet: [],              // 100 generated Question objects
  currentQuestion: 0,           // 0–99
  currentWorld: 0,              // 0–9
  worldScores: Array(10).fill(null),
  hintsUsed: 0,
  attemptCount: 0,              // 0–3 on the current question
  noHintReflectCorrect: 0,      // for Mirror Master

  // Gamification
  xp: 0,
  totalStars: 0,
  streak: 0,
  maxStreak: 0,
  badges: [],

  // Session
  phaseComplete: { wonder: false, story: false, simulate: false, play: false, reflect: false },
  sessionId: crypto.randomUUID(),

  // Settings
  audioEnabled: true,
  captionsEnabled: true,
  reducedMotion: false,
  quadrantTints: true,
};
```

### 4.2 Action Types

```js
export const ACTIONS = {
  SET_PHASE: 'SET_PHASE',
  NEXT_STORY_PANEL: 'NEXT_STORY_PANEL',
  SET_SIM_STEP: 'SET_SIM_STEP',
  SIM_ROUND_RESULT: 'SIM_ROUND_RESULT',
  COMPLETE_SIM_STATION: 'COMPLETE_SIM_STATION',
  LOAD_QUESTIONS: 'LOAD_QUESTIONS',
  ANSWER_CORRECT: 'ANSWER_CORRECT',
  ANSWER_INCORRECT: 'ANSWER_INCORRECT',
  USE_HINT: 'USE_HINT',
  NEXT_QUESTION: 'NEXT_QUESTION',
  UNLOCK_BADGE: 'UNLOCK_BADGE',
  COMPLETE_PHASE: 'COMPLETE_PHASE',
  TOGGLE_AUDIO: 'TOGGLE_AUDIO',
  TOGGLE_CAPTIONS: 'TOGGLE_CAPTIONS',
  RESTORE_SESSION: 'RESTORE_SESSION',
  RESET_SESSION: 'RESET_SESSION',
};
```

### 4.3 Key Reducer Logic

```js
case ACTIONS.ANSWER_CORRECT: {
  const q = state.questionSet[state.currentQuestion];
  const xpEarned = calcXP(state.attemptCount + 1, state.hintsUsed, state.streak);
  const newStreak = state.streak + 1;
  const worldIndex = Math.floor(state.currentQuestion / 10);
  const worldScores = [...state.worldScores];
  worldScores[worldIndex] = (worldScores[worldIndex] || 0) + 1;

  const isTransform = q.type === 'reflect';          // includes rotate/dilate variants
  const noHint = state.attemptCount === 0 && state.hintsUsed === 0;

  return {
    ...state,
    xp: state.xp + xpEarned,
    streak: newStreak,
    maxStreak: Math.max(state.maxStreak, newStreak),
    worldScores,
    totalStars: calcTotalStars(worldScores),
    noHintReflectCorrect: state.noHintReflectCorrect + (isTransform && noHint ? 1 : 0),
    hintsUsed: 0,
    attemptCount: 0,
  };
}

case ACTIONS.ANSWER_INCORRECT:
  return { ...state, streak: 0, attemptCount: state.attemptCount + 1 };
```

> A world's score is initialised to `0` (not `null`) the first time its first question is shown, so a world with all wrong answers still records `0` and can be retried.

---

## 5. Coordinate Math Engine (`utils/coordMath.js`)

All geometry uses plain `{ x, y }` integer points. **No floating point is used except for midpoint (half-integers are exact in binary) and non-triple distances (rounded for display only).**

```js
export const pt = (x, y) => ({ x, y });
export const eq = (a, b) => a.x === b.x && a.y === b.y;

// ── Quadrants ──────────────────────────────────────────────
export function quadrantOf({ x, y }) {
  if (x === 0 && y === 0) return 'origin';
  if (x === 0) return 'y-axis';
  if (y === 0) return 'x-axis';
  if (x > 0 && y > 0) return 'I';
  if (x < 0 && y > 0) return 'II';
  if (x < 0 && y < 0) return 'III';
  return 'IV';
}

// ── Transformations ────────────────────────────────────────
export const reflectX = ({ x, y }) => pt(x, -y);   // across the x-axis
export const reflectY = ({ x, y }) => pt(-x, y);   // across the y-axis
export const translate = ({ x, y }, a, b) => pt(x + a, y + b);
export const dilate = ({ x, y }, k) => pt(x * k, y * k);   // centre = origin

// Counter-clockwise rotation about the origin; deg ∈ {90, 180, 270}
export function rotate({ x, y }, deg) {
  switch (((deg % 360) + 360) % 360) {
    case 90:  return pt(-y, x);
    case 180: return pt(-x, -y);
    case 270: return pt(y, -x);
    default:  return pt(x, y);
  }
}

// ── Distance & midpoint ────────────────────────────────────
export const dx = (a, b) => b.x - a.x;
export const dy = (a, b) => b.y - a.y;
export const distSquared = (a, b) => dx(a, b) ** 2 + dy(a, b) ** 2;
export const distance = (a, b) => Math.sqrt(distSquared(a, b));
export const isIntegerDistance = (a, b) => Number.isInteger(distance(a, b));

// Simplest radical form of √n → { outside, inside }  e.g. √40 → { 2, 10 }
export function simplifyRadical(n) {
  let outside = 1, inside = n;
  for (let f = 2; f * f <= inside; f++) {
    while (inside % (f * f) === 0) { inside /= f * f; outside *= f; }
  }
  return { outside, inside };
}

export const midpoint = (a, b) => pt((a.x + b.x) / 2, (a.y + b.y) / 2);

// ── Lines & slope ──────────────────────────────────────────
export const slope = (a, b) => (b.x === a.x ? null : (b.y - a.y) / (b.x - a.x));
export const onLine = ({ x, y }, m, c) => y === m * x + c;

// ── Shapes ─────────────────────────────────────────────────
// Given three vertices of a parallelogram A, B, C (B is the vertex shared by AB and BC),
// the fourth vertex D = A + C − B.
export const fourthVertex = (A, B, C) => pt(A.x + C.x - B.x, A.y + C.y - B.y);

export function areCollinear(a, b, c) {
  return (b.x - a.x) * (c.y - a.y) === (b.y - a.y) * (c.x - a.x);
}

export const inRange = ({ x, y }, r) => Math.abs(x) <= r && Math.abs(y) <= r;
```

**Pythagorean triple helper** (used by distance generators to keep Medium answers integral):

```js
export const TRIPLES = [[3,4,5],[6,8,10],[5,12,13],[9,12,15],[8,15,17],[12,16,20]];
```

---

## 6. Randomization Engine

### 6.1 Seeded PRNG (`utils/prng.js`)

```js
// mulberry32: small, fast, good-enough 32-bit PRNG
export function makeRng(seed) {
  let a = seed >>> 0;
  const next = () => {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return {
    next,
    int: (lo, hi) => lo + Math.floor(next() * (hi - lo + 1)),   // inclusive
    pick: (arr) => arr[Math.floor(next() * arr.length)],
    chance: (p) => next() < p,
    shuffle: (arr) => {
      const out = [...arr];
      for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(next() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
      }
      return out;
    },
  };
}

export const newSeed = () => crypto.getRandomValues(new Uint32Array(1))[0];
```

### 6.2 World Configuration (`data/worldConfig.js`)

```js
export const WORLDS = [
  { id: 0, name: 'London: Greenwich Meridian Line', range: 5,  quadrants: ['I'],
    mix: { read_point: 4, plot_point: 4, quadrant: 2 } },
  { id: 1, name: 'Sydney: Opera House Harbour',     range: 5,
    mix: { read_point: 3, plot_point: 3, quadrant: 3, word_problem: 1 } },
  { id: 2, name: 'Cairo: Pyramid Survey',           range: 8,
    mix: { read_point: 2, plot_point: 2, quadrant: 4, error_analysis: 2 } },
  { id: 3, name: 'Tokyo: Skytree Mirror Grid',      range: 8,
    mix: { reflect: 6, quadrant: 1, word_problem: 1, error_analysis: 2 } },
  { id: 4, name: 'Paris: Eiffel Blueprint',         range: 8,
    mix: { translate: 6, reflect: 2, word_problem: 1, error_analysis: 1 } },
  { id: 5, name: 'Rio: Christ the Redeemer Plaza',  range: 8,
    mix: { missing_vertex: 5, translate: 2, reflect: 1, word_problem: 2 } },
  { id: 6, name: 'Cape Town: Table Mountain Trail', range: 10,
    mix: { distance: 6, missing_vertex: 1, word_problem: 2, error_analysis: 1 } },
  { id: 7, name: 'Mumbai: Gateway Harbour',         range: 10,
    mix: { midpoint: 5, distance: 3, word_problem: 2 } },
  { id: 8, name: 'New York: Skyline Rotations',     range: 10,
    mix: { reflect: 2, translate: 1, rotate_dilate: 4, word_problem: 2, error_analysis: 1 } },
  { id: 9, name: 'Reykjavik: Aurora Grand Finale',  range: 10,
    mix: { error_analysis: 4, word_problem: 3, distance: 1, midpoint: 1, missing_vertex: 1 } },
];
// Every mix sums to 10. A unit test asserts this.
```

`rotate_dilate` is generated by `reflect.js` (shared interaction) but with `transform: 'rotate' | 'dilate'`.

### 6.3 Difficulty Curve

Within each world, difficulty is assigned by position so the world feels like a ramp:

| Q index in world | Difficulty |
| --- | --- |
| 0–3 | 1 (easy) |
| 4–7 | 2 (medium) |
| 8–9 | 3 (hard) |

World-level range and type mix shift the *overall* session distribution to ≈35 / 40 / 25 (easy / medium / hard) as per the PRD. Each generator accepts `difficulty` and `range` and clamps accordingly.

### 6.4 Generator Contract (`generators/*.js`)

```js
/**
 * @param {object} ctx  { rng, difficulty, range, world, usedSignatures:Set }
 * @returns {Question}
 */
export function generateReflect(ctx) { ... }
```

A generator **must**:
1. Draw all values from `ctx.rng` (never `Math.random`).
2. Produce a **fully solved** question (`correctAnswer`, `explanation`, `hint1`, `hint2`).
3. Produce a **signature** string (type + canonical values).
4. Satisfy the validity rules in Section 6.6.

### 6.5 Session Builder (`generators/index.js`)

```js
import { WORLDS } from '../data/worldConfig';
import { makeRng } from '../utils/prng';
import { GENERATORS } from './registry';
import { signatureOf } from './signature';

export function generateSession(seed) {
  const rng = makeRng(seed);
  const used = new Set();
  const questions = [];

  WORLDS.forEach((world) => {
    // Expand mix into a list of types, then shuffle the order within the world
    const types = rng.shuffle(
      Object.entries(world.mix).flatMap(([type, n]) => Array(n).fill(type))
    );

    // Assign difficulty by position (ramp), independent of type order
    types.forEach((type, i) => {
      const difficulty = i < 4 ? 1 : i < 8 ? 2 : 3;
      let q = null;
      for (let attempt = 0; attempt < 40 && !q; attempt++) {
        const candidate = GENERATORS[type]({ rng, difficulty, range: world.range, world, used });
        const sig = signatureOf(candidate);
        if (!used.has(sig)) { used.add(sig); q = { ...candidate, id: `W${world.id}_Q${i}`, world: world.id, difficulty }; }
      }
      if (!q) throw new Error(`Generator exhausted for ${type} in world ${world.id}`);
      questions.push(q);
    });
  });

  return questions;          // length === 100
}
```

### 6.6 Validity Rules (enforced in generators and re-checked by tests)

| Rule | Detail |
| --- | --- |
| Range | Every given and answer point satisfies `inRange(p, world.range)` |
| Read/plot | Difficulty 1 avoids axis points; difficulty ≥2 includes axis points ~25% of the time |
| Quadrant | Axis points allowed only from difficulty 2; answer set includes "on an axis" |
| Reflect | Original is not on the mirror axis (otherwise the image equals the original) |
| Translate | Vector ≠ (0, 0); image stays in range |
| Missing vertex | Three given vertices are not collinear; rectangle sides axis-aligned at difficulty ≤2 |
| Distance | Difficulty 1: horizontal/vertical only; difficulty 2: integer triples; difficulty 3: any pair, answer as simplified radical or 1-d.p. (the question states which) |
| Midpoint | Difficulty ≤2: both coordinates sum to even numbers; difficulty 3: half-integers allowed |
| Rotate/dilate | Rotations ∈ {90°, 180°, 270°} CCW; dilation k ∈ {2, 3, ½ only if both coordinates even} |
| Line check | `m ∈ [−3, 3] \ {0}`, `c ∈ [−6, 6]`; point on line ≈50% of the time (balanced across session) |
| MCQ | Exactly 4 options, unique, correct included, shuffled by `rng` |
| Word problem | Names/cities from `names.js`; narrated text length ≤ 220 characters |

### 6.7 Misconception Distractors (`generators/distractors.js`)

```js
export const DISTRACTORS = {
  swapped:     (p) => ({ x: p.y, y: p.x }),
  signX:       (p) => ({ x: -p.x, y: p.y }),
  signY:       (p) => ({ x: p.x, y: -p.y }),
  bothSigns:   (p) => ({ x: -p.x, y: -p.y }),
  offByOneX:   (p, rng) => ({ x: p.x + rng.pick([-1, 1]), y: p.y }),
  offByOneY:   (p, rng) => ({ x: p.x, y: p.y + rng.pick([-1, 1]) }),
  // Transformation-specific
  wrongAxisReflection: (p, axis) => (axis === 'y' ? { x: p.x, y: -p.y } : { x: -p.x, y: p.y }),
  subtractVector:      (p, a, b) => ({ x: p.x - a, y: p.y - b }),
  // Distance / midpoint
  noSqrt:      (a, b) => distSquared(a, b),
  sumOfLegs:   (a, b) => Math.abs(dx(a, b)) + Math.abs(dy(a, b)),
  noHalving:   (a, b) => ({ x: a.x + b.x, y: a.y + b.y }),
};

// pickDistractors(correct, strategies, rng, count = 3) returns unique values ≠ correct,
// topping up with ±1/±2 offsets if fewer than `count` unique distractors are available.
```

### 6.8 Signatures (`generators/signature.js`)

```js
export const signatureOf = (q) =>
  [q.type, q.transform ?? '', JSON.stringify(q.given), q.params ? JSON.stringify(q.params) : ''].join('|');
```

---

## 7. Question Data Model

### 7.1 Schema

```ts
type PointT = { x: number; y: number };

type QuestionType =
  | 'read_point' | 'plot_point' | 'quadrant' | 'reflect' | 'translate'
  | 'missing_vertex' | 'distance' | 'midpoint' | 'word_problem' | 'error_analysis';

interface Question {
  id: string;                       // "W3_Q5"
  type: QuestionType;
  world: number;                    // 0–9
  difficulty: 1 | 2 | 3;
  range: 5 | 8 | 10;

  // Math payload
  given: Record<string, any>;       // e.g. { P: {x:3,y:-5}, axis: 'y' }
  params?: Record<string, any>;     // e.g. { vector:[5,-3] } or { deg: 90 }
  transform?: 'reflect' | 'rotate' | 'dilate';

  // Rendering
  visual: 'grid-read' | 'grid-plot' | 'grid-shape' | 'grid-segment' | 'text';
  gridLayers: GridLayer[];          // what to draw (pins, polygon, mirror line, vector…)
  interaction: 'mcq' | 'tap-plot' | 'pair-input' | 'true-false';

  // Text (text === narrated string; displayText === numerals/symbols on screen)
  questionText: string;             // spoken form, passed to narrate()
  displayText: string;              // on-screen form, e.g. "Reflect (3, −5) across the y-axis."

  // Answer
  options?: (string | PointT | number)[];     // MCQ (4)
  correctAnswer: string | PointT | number;
  answerFormat?: 'integer' | 'radical' | 'decimal1' | 'pair' | 'quadrant';

  // Support
  hint1: string;                    // after attempt 1
  hint2: string;                    // after attempt 2 (triggers animated hint)
  explanation: string;              // after attempt 3 (read aloud)
  animatedHint?: AnimatedHint;      // e.g. { kind:'walk', from, to } | { kind:'mirror', axis }

  // Word problem only
  characterName?: string;
  cityName?: string;
  contextObject?: string;           // 'drone' | 'treasure' | 'pixel' | …

  signature: string;
}
```

### 7.2 Sample Generated Questions

```js
// Q4: Reflect (World 4, difficulty 1)
{
  id: "W3_Q1", type: "reflect", transform: "reflect", world: 3, difficulty: 1, range: 8,
  given: { P: { x: 3, y: -5 }, axis: "y" },
  visual: "grid-shape", interaction: "mcq",
  questionText: "Yuki reflects the point three, negative five across the y-axis. Where does it land?",
  displayText:  "Yuki reflects the point (3, −5) across the y-axis. Where does it land?",
  options: ["(−3, −5)", "(3, 5)", "(−3, 5)", "(−5, 3)"],
  correctAnswer: "(−3, −5)",
  hint1: "Reflecting across the y-axis flips left and right. Which coordinate changes sign?",
  hint2: "Only the x-coordinate changes sign. The y-coordinate stays the same.",
  explanation: "Across the y-axis, (x, y) becomes (−x, y). So (3, −5) becomes (−3, −5)."
}

// Q7: Distance (World 7, difficulty 2, integer triple)
{
  id: "W6_Q5", type: "distance", world: 6, difficulty: 2, range: 10,
  given: { A: { x: -2, y: 1 }, B: { x: 4, y: 9 } },
  answerFormat: "integer",
  questionText: "Noah hikes from the cabin at negative two, one to the lake at four, nine. How far apart are they in map units?",
  displayText:  "Noah hikes from the cabin at (−2, 1) to the lake at (4, 9). How far apart are they in map units?",
  options: [10, 14, 100, 8],
  correctAnswer: 10,
  explanation: "Horizontal change is 6 and vertical change is 8. 6² + 8² = 100, and √100 = 10."
}
```

---

## 8. Core Visual Component: `CoordinateGrid.jsx`

### 8.1 Props

```js
<CoordinateGrid
  range={8}                         // plane shows −range … +range
  size={'large'}                    // 'small' | 'medium' | 'large' (px sizes)
  quadrantTints={true}
  labels={true}                     // axis numbers
  layers={[ ...GridLayer ]}         // pins, polygons, ghost images, vectors, arcs, mirror lines, triangles
  interactive={'none'|'tap'|'drag'}
  onPointSelect={(p) => {}}         // snapped integer point
  highlight={[{x,y}]}               // pulsing targets
  cursor={{x,y}}                    // keyboard cursor
  onCursorMove={(p) => {}}
  reducedMotion={false}
/>
```

### 8.2 Layer Types

```ts
type GridLayer =
  | { kind: 'pin';       p: PointT; label?: string; color?: string; ghost?: boolean }
  | { kind: 'polygon';   pts: PointT[]; fill?: string; ghost?: boolean }
  | { kind: 'segment';   a: PointT; b: PointT; dashed?: boolean }
  | { kind: 'vector';    from: PointT; to: PointT; label?: string }
  | { kind: 'mirror';    axis: 'x' | 'y' }
  | { kind: 'arc';       center: PointT; from: PointT; deg: number }     // rotation sweep
  | { kind: 'staircase'; a: PointT; b: PointT }                          // right-triangle overlay for distance
  | { kind: 'trail';     path: PointT[] };                               // Station A walked path
```

### 8.3 Rendering Rules

- `viewBox = "0 0 600 600"`; `unit = 600 / (2 * (range + 1))`; origin at the centre.
- Y axis inverted for SVG: `svgY = 300 − y * unit`.
- **Tick labels** at every integer when `range ≤ 8`, every second integer when `range = 10` on `size = 'small'`.
- **Quadrant tints**: I `#22c55e14`, II `#3b82f614`, III `#a855f714`, IV `#f9731614`, each with a small Roman-numeral label in the corner.
- **Snapping**: `snap(clientX, clientY)` converts the pointer to grid coordinates and rounds to the nearest integer; a 0.35-unit tolerance ring prevents accidental mis-taps on touch.
- **Transitions**: pins and polygons animate with `transition: transform 500ms ease-in-out`; reflections use a Y/X scale flip with a 400 ms mid-point "fold" along the mirror line; rotations animate an SVG `transform: rotate()` around the origin; disabled when `reducedMotion`.

### 8.4 Pointer & Keyboard Hook (`hooks/useGridPointer.js`)

```js
export function useGridPointer({ range, svgRef, onSelect, onCursorMove, cursor }) {
  const toGrid = (e) => {
    const r = svgRef.current.getBoundingClientRect();
    const unit = r.width / (2 * (range + 1));
    const gx = (e.clientX - r.left - r.width / 2) / unit;
    const gy = -(e.clientY - r.top - r.height / 2) / unit;
    const x = Math.max(-range, Math.min(range, Math.round(gx)));
    const y = Math.max(-range, Math.min(range, Math.round(gy)));
    return { x, y };
  };

  const onPointerUp = (e) => onSelect?.(toGrid(e));

  const onKeyDown = (e) => {
    const step = { ArrowRight: [1,0], ArrowLeft: [-1,0], ArrowUp: [0,1], ArrowDown: [0,-1] }[e.key];
    if (step) {
      e.preventDefault();
      const next = {
        x: Math.max(-range, Math.min(range, cursor.x + step[0])),
        y: Math.max(-range, Math.min(range, cursor.y + step[1])),
      };
      onCursorMove?.(next);
    }
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect?.(cursor); }
  };

  return { onPointerUp, onKeyDown };
}
```

The grid element has `role="application"`, an `aria-label`, and an `aria-live="polite"` region that announces "x 3, y negative 2, quadrant IV" on cursor movement.

---

## 9. Simulation Station Specs

All three stations are wrapped by `StationShell.jsx`, which owns the **Learn → Guided → Try** stepper:

```js
const STEPS = ['learn', 'guided', 'try'];
// learn  : Gridy demo plays automatically, "Next" enables after animation + narration end
// guided : same example, student acts with trail/hints visible; must succeed to continue
// try    : 4 rounds; station completes at ≥3 correct (max 3 attempts per round)
```

### 9.1 Station A: `GridNavigatorStation.jsx` (Concrete)

```js
const [pos, setPos] = useState({ x: 0, y: 0 });
const [path, setPath] = useState([{ x: 0, y: 0 }]);   // trail
const [target] = useState(() => pickTarget(round, rng));
```

- **Step chips:** `→ +1`, `← −1`, `↑ +1`, `↓ −1`, plus `±3` accelerators. A chip applies `pos ← clamp(pos + delta)`; the trail is colour-coded (x-move blue, y-move orange).
- **Submit** enabled when the explorer has moved at least once.
- **Correct:** `eq(pos, target)`.
- **Incorrect replay:** the explorer returns to the origin and replays `path` with labelled legs.
- **Target pools (4 rounds):**
  1. Quadrant I: `x, y ∈ [1, 4]`
  2. Quadrant II or IV
  3. Quadrant III
  4. Axis target: `(0, ±1..5)` or `(±1..5, 0)`

### 9.2 Station B: `MapDetectiveStation.jsx` (Pictorial)

```js
const round = buildDetectiveRound(roundIndex, rng);
// { pins: [{id:'A', p:{x,y}}, ...4–6], cards: [{kind:'pair'|'claim', ...}], solution: Map }
```

- Pins labelled A–F. **Pair cards** are drag-matched (or tap-pin → tap-card). **Claim cards** (`"C is in Quadrant III"`) are marked True/False.
- Each round deliberately includes: one **swapped pair** card, one **sign-flip** card, one **axis-point** claim.
- Any wrong match sets `stationBPerfect = false` (for **Sharp Eye**).
- Station complete: ≥3 of 4 rounds fully correct.

### 9.3 Station C: `RuleWorkshopStation.jsx` (Abstract)

```js
const task = buildRuleTask(roundIndex, rng);
// { kind:'reflect'|'translate'|'distance'|'rotate', shape: PointT[3..4], params }
const [inputs, setInputs] = useState(task.shape.map(() => ({ x: '', y: '' })));
const imagePreview = useMemo(() => inputs.map(parseOrNull), [inputs]);   // live ghost
```

- Student types the **image coordinates** for each vertex using `PairInput` (sign toggle + stepper), or completes the rule card `(x, y) → ( __ , __ )`.
- Ghost preview updates live as values are entered.
- **Distance round:** `staircase` layer is shown; the student gives horizontal/vertical distance (integers). The formula is introduced in Play.
- **Rotation round** is optional (stretch) and grants bonus XP but does not block completion.
- Checks use `eq()` per vertex; partial credit highlights the correct vertices green.

---

## 10. Audio Pipeline (ElevenLabs, per `audio_generation_pipeline.md`)

### 10.1 Voice Configuration

- **Voice:** Alice, `Xb7hH8MSUJpSbSDYk0k2`
- **Model:** `eleven_multilingual_v2`
- **Offline script key:** `VITE_ELEVENLABS_API_KEY` in `.env.local` (used only by `scripts/generate_audio.js`)
- **Runtime key:** `ELEVENLABS_API_KEY` as a **Vercel environment variable**, used only by `api/elevenlabs.js`

> The pipeline doc allows direct browser-to-ElevenLabs calls. For a public production site that exposes the key to every visitor, so this module routes dynamic requests through the proxy and keeps the key out of the client bundle. Local development may still use the direct path.

### 10.2 Style Settings

```js
export const STYLE_SETTINGS = {
  celebration:   { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement: { stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question:      { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis:      { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:      { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement:     { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction:   { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};
```

### 10.3 Content Policy

Audio is generated **only for paragraph text and questions**. Titles, headings, world names, station names and badge names are never narrated. (Badge *descriptions* are narrated; badge *titles* are not.)

### 10.4 Three-Tier Strategy for Randomized Questions

| Tier | What | Latency | Coverage |
| --- | --- | --- | --- |
| **1. Static map** | All fixed scripts: Wonder, Story, station instructions, feedback, badges, reflect | 0 ms | 100% of fixed text |
| **2. Bounded stems** | Q1, Q2, Q3, Q8 stems with a bounded value set, enumerated at build time for Worlds 1–3 (range ±5) | 0 ms | World 1–3 simple questions |
| **3. Dynamic + look-ahead** | Everything else: request `questionText` for question *n + 1* (and *n + 2*) while the student works on *n*; cache in memory | ~0 ms (prefetched), fallback ≤ 2 s | Remaining randomized questions |

**Tier 2 enumeration** (in `generate_audio.js`):

```js
import { toSpoken } from '../src/utils/toSpoken.js';

const R = 5;                                   // ±5 grid
const pts = [];
for (let x = -R; x <= R; x++) for (let y = -R; y <= R; y++) pts.push([x, y]);   // 121 points

const stemPhrases = [
  ...pts.map(([x, y]) => ({ text: `Plot the point ${toSpoken({ x, y })}.`, style: 'question' })),
  ...pts.map(([x, y]) => ({ text: `In which quadrant is the point ${toSpoken({ x, y })}?`, style: 'question' })),
];
// ≈ 242 clips (~2–3 minutes of audio, a few MB). Q1 ("What are the coordinates of point P?")
// has a fixed stem, so it only needs one clip per label A–F.
```

If the clip budget is a concern, enumerate only `R = 3` or skip Tier 2 entirely. Tier 3 alone is sufficient when the proxy is reliable.

**Tier 3 look-ahead** (`PlayPhase.jsx`):

```js
useEffect(() => {
  const next = state.questionSet[state.currentQuestion + 1];
  const next2 = state.questionSet[state.currentQuestion + 2];
  [next, next2].filter(Boolean).forEach((q) =>
    getAudioUrl(q.questionText, 'question').catch(() => {})   // fire-and-forget; fills the cache
  );
}, [state.currentQuestion]);
```

If `audioEnabled` is false, no requests are made.

### 10.5 Spoken Forms (`utils/toSpoken.js`)

```js
const NUM = ['zero','one','two','three','four','five','six','seven','eight','nine','ten'];
const word = (n) => (n < 0 ? 'negative ' : '') + NUM[Math.abs(n)];

export function toSpoken(p) {                           // { x, y } → "negative three, four"
  return `${word(p.x)}, ${word(p.y)}`;
}

export const spokenQuadrant = (q) =>
  ({ I: 'quadrant one', II: 'quadrant two', III: 'quadrant three', IV: 'quadrant four' }[q] ?? q);

export function spokenNumber(n) {                       // integer or half-integer
  if (Number.isInteger(n)) return Math.abs(n) <= 10 ? word(n) : String(n);
  const sign = n < 0 ? 'negative ' : '';
  const whole = Math.trunc(Math.abs(n));                 // e.g. -2.5 → "negative two and a half"
  return `${sign}${NUM[whole]} and a half`;
}
```

Rules used by all generators when composing `questionText` from the same values as `displayText`:

| On screen | Spoken |
| --- | --- |
| `(−3, 4)` | "negative three, four" |
| `√40` | "square root of forty" |
| `90°` | "ninety degrees" |
| `y = 2x − 7` | "y equals two x minus seven" |
| `I`, `II`, `III`, `IV` | "quadrant one" … "quadrant four" |

### 10.6 Offline Generation Script (`scripts/generate_audio.js`)

```js
import fs from 'node:fs';
import path from 'node:path';
import 'dotenv/config';                         // loads .env.local via dotenv config path
import { slugify } from './lib/slugify.js';

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL_ID = 'eleven_multilingual_v2';
const OUT_DIR  = 'public/assets/audio';
const API_KEY  = process.env.VITE_ELEVENLABS_API_KEY;

const phrases = [
  // ── Phase 1: Wonder ──────────────────────────────────────
  { text: "Mike found a torn treasure map in his grandfather's attic in Sydney.", style: 'thinking' },
  { text: "It says: start in the middle, walk to negative three, four, and dig! Where should Mike dig?", style: 'question' },
  { text: "Let's discover how points on a grid help us find any place in the world!", style: 'encouragement' },

  // ── Phase 2: Story ───────────────────────────────────────
  { text: "John, Mike, Sarah, Emma, Liam, Sofia, Noah, Aisha, Carlos, and Yuki are the Global Grid Explorers Club.", style: 'statement' },
  { text: "They live in different countries, but they meet on a video call to solve map mysteries together.", style: 'statement' },
  { text: "Sarah in London says every point has two numbers called an ordered pair.", style: 'statement' },
  { text: "The first number tells you how far to go left or right. The second tells you how far to go up or down.", style: 'statement' },
  { text: "Aisha in Cairo points out the x-axis, the y-axis, and the origin where they cross at zero, zero.", style: 'emphasis' },
  { text: "The axes split the map into four quadrants!", style: 'emphasis' },
  { text: "Yuki in Tokyo flips the map like a mirror. The point three, two jumps across the y-axis and lands at negative three, two!", style: 'emphasis' },
  { text: "Carlos in Rio slides the treasure marker four steps right and two steps down.", style: 'statement' },
  { text: "Every move changes the coordinates!", style: 'emphasis' },
  { text: "Mike thanks his friends. Together they find the treasure at negative three, four!", style: 'celebration' },
  { text: "Coordinates help us find any place in the world, from a treasure map to a phone's GPS!", style: 'celebration' },

  // ── Phase 3: Simulation ──────────────────────────────────
  { text: "Walk the explorer to the flag. Go left or right first, then up or down!", style: 'instruction' },
  { text: "Not quite there yet. Walk the x steps first, then the y steps.", style: 'encouragement' },
  { text: "Read each pin carefully. Which ordered pair matches it? The x number always comes first!", style: 'instruction' },
  { text: "Follow the rule and fill in the new coordinates. Watch the orange shape to check your thinking!", style: 'instruction' },
  { text: "You walked it perfectly!", style: 'celebration' },

  // ── Phase 4: Play feedback ───────────────────────────────
  { text: "Amazing! You found the exact spot! You are a Grid Explorer superstar!", style: 'celebration' },
  { text: "Not quite! Let's look at the grid again.", style: 'encouragement' },
  { text: "Watch the explorer walk. Can you count the steps with me?", style: 'thinking' },
  { text: "That's okay! Let's see how it works together.", style: 'encouragement' },
  { text: "World complete! The next landmark is open!", style: 'celebration' },

  // ── Fixed question stems (Q1) ────────────────────────────
  ...['A','B','C','D','E','F'].map((L) => ({
    text: `What are the coordinates of point ${L}?`, style: 'question',
  })),

  // ── Phase 5: Reflect ─────────────────────────────────────
  { text: "What an adventure today! Can you tell me one thing you learned about plotting points?", style: 'thinking' },
  { text: "Lesson complete! You are a Global Grid Explorer Champion!", style: 'celebration' },

  // ── Badge descriptions (titles are never narrated) ───────
  { text: "Badge unlocked! You finished the Wonder and Story. You are a Map Finder!", style: 'celebration' },
  { text: "Badge unlocked! You completed all three stations!", style: 'celebration' },
  { text: "Badge unlocked! You scored over eighty percent!", style: 'celebration' },
  { text: "Badge unlocked! A perfect score in one world!", style: 'celebration' },
  { text: "Badge unlocked! Ten correct answers in a row!", style: 'celebration' },
  { text: "Badge unlocked! You found every point in the Station B map!", style: 'celebration' },
  { text: "Badge unlocked! Five mirror and rotation questions without a hint!", style: 'celebration' },

  // ── Tier 2 stems (optional) are appended by `import './lib/tier2.js'` ──
];

// For each phrase: skip if mp3 exists; else POST to
//   https://api.elevenlabs.io/v1/text-to-speech/{VOICE_ID}
// with { text, model_id: MODEL_ID, voice_settings: STYLE_SETTINGS[style] }, save to OUT_DIR/<slug>_<n>.mp3,
// wait 500 ms (rate limit), and finally write src/utils/audioMap.js:
//   export const audioMap = { "<exact text>": "/assets/audio/<file>.mp3", ... };
```

> Exact wording in this array must match `narration.js` and the on-screen `questionText` strings. `scripts/check_parity.js` enforces it.

### 10.7 Audio Map & Cleanup

- `src/utils/audioMap.js` is **auto-generated**: exact text → relative `.mp3` path. The frontend uses exact string match to bypass dynamic generation.
- `scripts/clean_audio.js` imports `audioMap.js`, scans `public/assets/audio/`, and deletes any `.mp3` not referenced. Run after editing or deleting phrases.

### 10.8 Playback Engine (`src/utils/audio.js`)

Implements the pipeline's queue model: a `currentQueue` symbol prevents overlapping narration and `stopNarration()` halts playback immediately.

```js
import { audioMap } from './audioMap';
import { STYLE_SETTINGS } from './styleSettings';

// ── Segment helpers (same names as the pipeline doc) ──────
export const say        = (text) => ({ text, style: 'statement' });
export const ask        = (text) => ({ text, style: 'question' });
export const cheer      = (text) => ({ text, style: 'encouragement' });
export const emphasize  = (text) => ({ text, style: 'emphasis' });
export const think      = (text) => ({ text, style: 'thinking' });
export const celebrate  = (text) => ({ text, style: 'celebration' });
export const instruct   = (text) => ({ text, style: 'instruction' });

const memoryCache = new Map();     // `${text}::${style}` → blob URL
const inflight    = new Map();     // de-dupe concurrent requests
let currentQueue  = null;          // Symbol of the active narration
let currentAudio  = null;

export async function getAudioUrl(text, style = 'statement') {
  if (audioMap[text]) return audioMap[text];                          // Tier 1 / 2

  const key = `${text}::${style}`;
  if (memoryCache.has(key)) return memoryCache.get(key);
  if (inflight.has(key)) return inflight.get(key);

  const p = (async () => {
    const res = await fetch('/api/elevenlabs', {                       // Tier 3 via proxy
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, style }),
    });
    if (!res.ok) return null;                                          // silent skip
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    memoryCache.set(key, url);
    return url;
  })().finally(() => inflight.delete(key));

  inflight.set(key, p);
  return p;
}

function playUrl(url) {
  return new Promise((resolve) => {
    const audio = new Audio(url);
    currentAudio = audio;
    audio.onended = resolve;
    audio.onerror = resolve;                                           // never block the UX
    audio.play().catch(resolve);                                       // autoplay-blocked → resolve
  });
}

export async function narrate(segments, { onSegmentStart } = {}) {
  stopNarration();
  const queue = Symbol('narration');
  currentQueue = queue;

  for (let i = 0; i < segments.length; i++) {
    if (currentQueue !== queue) return;                                // superseded or stopped
    const { text, style } = segments[i];
    const url = await getAudioUrl(text, style);
    if (currentQueue !== queue) return;
    if (i + 1 < segments.length) getAudioUrl(segments[i + 1].text, segments[i + 1].style);   // eager preload
    onSegmentStart?.(i);
    if (url) await playUrl(url);
  }
}

export function stopNarration() {
  currentQueue = null;
  if (currentAudio) { currentAudio.pause(); currentAudio = null; }
}
```

### 10.9 Server Proxy (`api/elevenlabs.js`, Vercel function)

```js
import { STYLE_SETTINGS } from '../src/utils/styleSettings.js';

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const MAX_CHARS = 400;

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  const { text, style = 'statement' } = req.body || {};
  if (typeof text !== 'string' || !text.trim() || text.length > MAX_CHARS) return res.status(400).end();

  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      model_id: 'eleven_multilingual_v2',
      voice_settings: STYLE_SETTINGS[style] ?? STYLE_SETTINGS.statement,
    }),
  });

  if (!r.ok) return res.status(502).end();
  res.setHeader('Content-Type', 'audio/mpeg');
  res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  res.send(Buffer.from(await r.arrayBuffer()));
}
```

**Abuse controls:** reject text > 400 chars; only allow requests whose `Origin`/`Referer` is the lesson domain or the Vercel deployment; basic per-IP rate limit (e.g. Vercel KV or Upstash, ≈30 requests/min); respond with `Cache-Control: immutable` so identical text is served from CDN cache after the first request.

### 10.10 Narration Scripts (`utils/narration.js`)

```js
import { say, ask, cheer, emphasize, think, celebrate, instruct } from './audio';

export const wonderNarration = () => [
  think("Mike found a torn treasure map in his grandfather's attic in Sydney."),
  ask("It says: start in the middle, walk to negative three, four, and dig! Where should Mike dig?"),
  cheer("Let's discover how points on a grid help us find any place in the world!"),
];

export const storyPanelNarration = (i) => [
  [ say("John, Mike, Sarah, Emma, Liam, Sofia, Noah, Aisha, Carlos, and Yuki are the Global Grid Explorers Club."),
    say("They live in different countries, but they meet on a video call to solve map mysteries together.") ],
  [ say("Sarah in London says every point has two numbers called an ordered pair."),
    say("The first number tells you how far to go left or right. The second tells you how far to go up or down.") ],
  [ emphasize("Aisha in Cairo points out the x-axis, the y-axis, and the origin where they cross at zero, zero."),
    emphasize("The axes split the map into four quadrants!") ],
  [ emphasize("Yuki in Tokyo flips the map like a mirror. The point three, two jumps across the y-axis and lands at negative three, two!") ],
  [ say("Carlos in Rio slides the treasure marker four steps right and two steps down."),
    emphasize("Every move changes the coordinates!") ],
  [ celebrate("Mike thanks his friends. Together they find the treasure at negative three, four!"),
    celebrate("Coordinates help us find any place in the world, from a treasure map to a phone's GPS!") ],
][i];

export const stationIntro = {
  A: () => [instruct("Walk the explorer to the flag. Go left or right first, then up or down!")],
  B: () => [instruct("Read each pin carefully. Which ordered pair matches it? The x number always comes first!")],
  C: () => [instruct("Follow the rule and fill in the new coordinates. Watch the orange shape to check your thinking!")],
};

export const questionNarration = (q) => [ask(q.questionText)];     // Tier 1/2/3 resolved by getAudioUrl
export const correctNarration  = () => [celebrate("Amazing! You found the exact spot! You are a Grid Explorer superstar!")];
export const attempt1Narration = () => [cheer("Not quite! Let's look at the grid again.")];
export const attempt2Narration = () => [think("Watch the explorer walk. Can you count the steps with me?")];
export const reflectNarration  = () => [think("What an adventure today! Can you tell me one thing you learned about plotting points?")];
```

**Component wiring (same pattern as the pipeline doc):**

```js
useEffect(() => {
  if (state.audioEnabled) narrate(wonderNarration());
  return () => stopNarration();
}, [state.audioEnabled]);
```

### 10.11 Parity Check (`scripts/check_parity.js`)

CI step that fails the build when:
1. A string passed to `say/ask/cheer/...` in `narration.js` is missing from `generate_audio.js`'s `phrases` (and Tier 2 stems).
2. A `generate_audio.js` phrase is not referenced anywhere (orphan).
3. For 200 sampled generated questions, `questionText !== spoken(displayText)` (i.e. the two forms diverge in wording).
4. Any narrated string equals a title/heading registered in `data/titles.js`.

---

## 11. Gamification Implementation

### 11.1 XP (`utils/scoring.js`)

```js
export function calcXP(attemptNumber, hintsUsed, streak) {
  const base = attemptNumber === 1 ? 10 : hintsUsed > 0 ? 5 : 7;
  const streakBonus = streak >= 5 ? 5 : 0;
  return base + streakBonus;
}
```

### 11.2 Stars & World Unlock

```js
export function calcStars(correct) {
  if (correct >= 9) return 3;
  if (correct >= 8) return 2;
  if (correct >= 6) return 1;
  return 0;
}
export const canUnlockWorld = (score) => score !== null && score >= 6;
export const calcTotalStars = (scores) =>
  scores.reduce((s, ws) => s + (ws !== null ? calcStars(ws) : 0), 0);
```

> The reference PRD states the gate as ≥6/10 while its TRD code uses ≥5. This module uses **≥6/10 everywhere**, and a unit test asserts the PRD and code agree.

**Retry logic:** a student who finishes a world below 6/10 can replay it. The world regenerates with `rng` offset by `retryCount`, so a retry never shows the same questions.

### 11.3 Badge Engine (`utils/badgeEngine.js`)

```js
export const BADGES = [
  { id: 'map_finder',          label: '🏅 Map Finder',          description: 'Complete Wonder and Story',
    condition: (s) => s.phaseComplete.wonder && s.phaseComplete.story },
  { id: 'grid_navigator',      label: '🥈 Grid Navigator',      description: 'Complete all 3 Simulation stations',
    condition: (s) => s.simStationsComplete.every(Boolean) },
  { id: 'coordinate_champion', label: '🥇 Coordinate Champion', description: 'Score 80%+ in Play',
    condition: (s) => s.worldScores.reduce((a, b) => a + (b || 0), 0) >= 80 },
  { id: 'perfect_plot',        label: '💎 Perfect Plot',        description: 'Score 10/10 in any world',
    condition: (s) => s.worldScores.some((w) => w === 10) },
  { id: 'streak_star',         label: '🔥 Streak Star',         description: 'Streak of 10 correct answers',
    condition: (s) => s.maxStreak >= 10 },
  { id: 'global_explorer',     label: '🌍 Global Explorer',     description: 'Complete all 6 phases',
    condition: (s) => Object.values(s.phaseComplete).every(Boolean) },
  { id: 'sharp_eye',           label: '🎯 Sharp Eye',           description: 'Perfect Station B',
    condition: (s) => s.simStationsComplete[1] && s.stationBPerfect },
  { id: 'mirror_master',       label: '🪞 Mirror Master',       description: '5 reflection/rotation answers with no hint',
    condition: (s) => s.noHintReflectCorrect >= 5 },
];

export const checkBadges = (state) =>
  BADGES.filter((b) => !state.badges.includes(b.id) && b.condition(state)).map((b) => b.id);
```

Badge unlock toasts narrate the **description-style celebration lines** in Section 10.6 (never the badge title).

---

## 12. Persistence & Hosting Integration

### 12.1 Session Persistence (24-hour resume)

```js
const SESSION_KEY = 'intellia_plotting_points_v1';

// Restore on mount
const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
if (saved && Date.now() - saved.timestamp < 24 * 60 * 60 * 1000) {
  dispatch({ type: ACTIONS.RESTORE_SESSION, payload: saved });
}

// Persist on change (debounced 300 ms)
localStorage.setItem(SESSION_KEY, JSON.stringify({
  phase, storyPanel, simStationsComplete, stationBPerfect,
  seed, currentQuestion, currentWorld, worldScores,
  xp, streak, maxStreak, badges, noHintReflectCorrect, phaseComplete,
  timestamp: Date.now(),
}));
```

Because the question set is **fully determined by `seed`**, only the seed (not 100 question objects) is stored; on restore, `generateSession(seed)` rebuilds the identical set.

### 12.2 Embedding at Intellia

- **Primary:** the Vercel app is embedded by the Intellia lesson page via `<iframe src="https://<deployment>.vercel.app" allow="autoplay; fullscreen">`.
- **Progress events:** the app posts `window.parent.postMessage({ source: 'intellia-lesson', lesson: 'plotting-points', event, payload }, targetOrigin)` on `phase_complete`, `world_complete`, `badge_unlock`, `lesson_complete`. `targetOrigin` is the configured Intellia origin (never `'*'`).
- **Autoplay:** browsers block audio before a user gesture. The Intro screen's **Start** button is the gesture that unlocks audio for the session; Wonder narration begins immediately after.

### 12.3 Security Headers (`vercel.json`)

```json
{
  "headers": [{
    "source": "/(.*)",
    "headers": [
      { "key": "Content-Security-Policy",
        "value": "default-src 'self'; img-src 'self' data:; media-src 'self' blob:; connect-src 'self'; frame-ancestors https://intelliasg.com https://*.intelliasg.com" },
      { "key": "X-Content-Type-Options", "value": "nosniff" },
      { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
    ]
  }]
}
```

No student personal data is collected. `localStorage` holds game progress only.

---

## 13. CSS Animation Keyframes (matching the reference's style)

```css
@keyframes bounceIn   { 0%{transform:scale(.3);opacity:0} 50%{transform:scale(1.05);opacity:1} 70%{transform:scale(.9)} 100%{transform:scale(1)} }
@keyframes shake      { 0%,100%{transform:translateX(0)} 20%{transform:translateX(-8px)} 40%{transform:translateX(8px)} 60%{transform:translateX(-6px)} 80%{transform:translateX(6px)} }
@keyframes floatUp    { 0%{transform:translateY(0) scale(1);opacity:1} 100%{transform:translateY(-60px) scale(1.5);opacity:0} }
@keyframes pulseGlow  { 0%,100%{box-shadow:0 0 0 0 rgba(74,144,217,.4)} 50%{box-shadow:0 0 0 12px rgba(74,144,217,0)} }
@keyframes celebrate  { 0%{transform:rotate(-5deg) scale(1)} 25%{transform:rotate(5deg) scale(1.1)} 50%{transform:rotate(-3deg) scale(1.05)} 75%{transform:rotate(3deg) scale(1.1)} 100%{transform:rotate(0) scale(1)} }
@keyframes slideInUp  { from{transform:translateY(30px);opacity:0} to{transform:translateY(0);opacity:1} }

/* Plotting-specific */
@keyframes pinDrop    { 0%{transform:translateY(-24px) scale(.6);opacity:0} 60%{transform:translateY(4px) scale(1.1);opacity:1} 100%{transform:translateY(0) scale(1)} }
@keyframes foldFlip   { 0%{transform:scaleX(1)} 50%{transform:scaleX(0)} 100%{transform:scaleX(-1)} }   /* reflection across y-axis; use scaleY for the x-axis */
@keyframes trailDraw  { from{stroke-dashoffset:var(--len)} to{stroke-dashoffset:0} }
@keyframes ringPulse  { 0%{r:6;opacity:.9} 100%{r:18;opacity:0} }

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
}
```

---

## 14. Component Prop Contracts

| Component | Props | Returns |
| --- | --- | --- |
| `CoordinateGrid` | `{ range, size?, quadrantTints?, labels?, layers, interactive?, onPointSelect?, highlight?, cursor?, onCursorMove?, reducedMotion? }` | Responsive SVG plane |
| `StepTray` | `{ chips, onChip, disabled }` | Row of step chips (min 44×44 px) |
| `PairInput` | `{ value:{x,y}, onChange, range }` | Two numeric steppers with sign toggles |
| `QuestionRenderer` | `{ question, onAnswer, hints, attemptCount }` | Type-specific question UI |
| `FeedbackOverlay` | `{ isCorrect, explanation?, xpEarned, onContinue }` | Animated modal |
| `WorldMap` | `{ worldScores, currentWorld, onSelectWorld }` | Horizontal world list with stars and locks |
| `BadgePanel` | `{ badges, newBadgeId? }` | Badge grid + unlock toast |
| `Mascot` | `{ mood: 'idle'\|'curious'\|'happy'\|'thinking'\|'celebrating'\|'encouraging' }` | Gridy SVG + CSS animation |
| `StationShell` | `{ station, steps, onComplete }` | Learn/Guided/Try wrapper |

---

## 15. Performance Requirements

| Metric | Target |
| --- | --- |
| Initial load | < 2 s (Vite production build, 4G) |
| First meaningful paint | < 1 s |
| Grid animation | 60 fps |
| `generateSession()` | < 50 ms for 100 questions |
| Memory | < 60 MB |
| JS bundle (gzipped) | < 600 KB |
| Lighthouse Performance / Accessibility | ≥ 90 / ≥ 90 |
| Static audio TTFB | ~0 ms (CDN-cached `.mp3`) |
| Dynamic audio (prefetched) | effectively 0 ms; worst case < 2 s |

Optimisations: lazy-load phase components (`React.lazy`), SVG landmarks as inline symbols, pre-generated audio served with long-cache headers, `React.memo` on `CoordinateGrid` layers.

---

## 16. Browser & Device Support

| Environment | Support |
| --- | --- |
| Chrome 110+ (desktop & Android) | Full |
| Safari 15+ (macOS, iPadOS, iOS) | Full |
| Firefox 110+ | Full |
| Edge 110+ | Full |
| IE 11 | Not supported |

Primary test devices: desktop Chrome (1280px+), tablet (768px, touch), and phone (375px).

---

## 17. Quality & Testing Standards

### 17.1 Unit Tests (Vitest)

- **`coordMath`:** reflections (both axes), translation, all three rotations, dilation, distance (triples and non-triples), simplified radicals, midpoint (including half-integers), `fourthVertex`, `quadrantOf` for all 9 regions, collinearity.
- **Identities:** `reflectY(reflectY(p)) = p`; `rotate(rotate(p, 90), 270) = p`; `rotate(p, 90)` applied four times returns `p`; `midpoint(a, b) = midpoint(b, a)`; `distance(a, b) = distance(b, a)`.
- **World config:** every `mix` sums to 10; total = 100.

### 17.2 Generator Property Tests

Run for 1,000 seeds:

1. `generateSession(seed).length === 100`.
2. No duplicate `signature` within a session.
3. For every question: `correctAnswer` is in `options` (when MCQ); options are unique; the correct answer recomputed from `given`/`params` via `coordMath` equals `correctAnswer`.
4. Every point is within `world.range`.
5. Validity rules in Section 6.6 hold (axis reflection edge case, non-collinear vertices, integer distance at difficulty 2, etc.).
6. **Randomization integrity:** across 1,000 seeds, no two sessions have an identical ordered list of signatures; within a session no question text repeats.
7. **Determinism:** `generateSession(seed)` called twice gives deep-equal output.
8. Word-problem names ∈ the approved global list; no template placeholder (`{name}`) left unresolved.

### 17.3 Component Tests

- `CoordinateGrid` snapshot at each size and range; pointer-to-grid conversion tests at the four corners and the origin; keyboard navigation clamps at the borders.
- Station rounds: correct/incorrect paths, replay animation trigger, `stationBPerfect` flips on a wrong match.
- Reducer: ANSWER_CORRECT/INCORRECT transitions, world unlock gate at exactly 5 vs 6.

### 17.4 End-to-End (Playwright)

Full journey Intro → Reflect with a fixed seed; verifies phase gating (Play locked until all stations complete), world unlock, session resume after reload, and that no console errors occur with audio disabled and with the proxy returning 502.

### 17.5 Accessibility

- Automated Lighthouse + axe on all phases
- Manual keyboard-only pass (grid cursor mode, step chips, all MCQs)
- Screen-reader check of `aria-live` coordinate announcements
- Colour-contrast check for quadrant tints and pin labels
- Reduced-motion pass

### 17.6 Audio Parity

`scripts/check_parity.js` runs in CI (Section 10.11).

---

## 18. Delivery Plan

| Milestone | Scope | Exit criteria |
| --- | --- | --- |
| M1: Foundations | Repo scaffold from reference layout, theme tokens, top/bottom bar, phase shell, `coordMath` + tests | Phases navigable with placeholder content; coordMath 100% covered |
| M2: Visual core | `CoordinateGrid`, layers, pointer/keyboard hook | All layer types render; keyboard mode works |
| M3: Learn phases | Wonder, Story, narration engine, audio map, proxy | Fixed narration plays end to end |
| M4: Simulations | Stations A/B/C with Learn → Guided → Try | All rounds completable; badges A/B/C unlock |
| M5: Play | Generators, session builder, 10 question UIs, world map, gamification | Property tests pass for 1,000 seeds |
| M6: Audio polish | Tier 2 enumeration, look-ahead, parity check in CI | No missing narration in a full run |
| M7: QA & launch | Accessibility, performance, e2e, embed + postMessage, Vercel deploy | Success criteria in the PRD met; lesson URL live |

---

## 19. Risks & Mitigations

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Dynamic audio latency or failure on randomized questions | Silent questions | Look-ahead prefetch, Tier 2 coverage for early worlds, graceful silent skip, captions always on-screen |
| ElevenLabs cost for dynamic requests | Spend growth | CDN `immutable` caching, 400-char cap, rate limit, enumerate common stems in Tier 2 |
| API key exposure | Abuse | Server proxy; key only as a Vercel env var; origin allow-list |
| Autoplay restrictions inside the iframe | No audio | Start-button gesture; `allow="autoplay"`; visible audio toggle |
| Generated questions with ambiguous or wrong answers | Loss of trust | Property tests recompute answers independently; fixed-seed regression suite |
| Touch precision on small grids | Mis-taps | Snap tolerance, enlarge grid on mobile, tap-then-confirm for Q2 |
| Spoken form drift from on-screen text | Confusing UX | `toSpoken()` + parity check in CI |
| Iframe CSP or origin mismatch with intelliasg.com | Embed fails | Confirm exact parent origin before launch; configure `frame-ancestors` and `postMessage` target |

---

**Document Version:** 1.0 | **Date:** October 2026
**Product:** Intellia, Grade 8 Math, Plotting Points
**Reference UI:** <https://grade5-time-intervals.vercel.app/>
**Reference Repo:** <https://github.com/p1pachare-cloud/Grade5-Time-Intervals>
**Audio Pipeline:** ElevenLabs (Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`) per `audio_generation_pipeline.md`
**Target lesson URL:** `https://intelliasg.com/courses/grade-8-math/lessons/plotting-points/`
