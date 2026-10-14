# Product Requirements Document (PRD)

## Plotting Points — The Coordinate Plane, Transformations & Distance | Grade 8 Math

### Intellia SG | Global Grade 8 Mathematics Curriculum

---

## 1. Executive Summary

This document defines the product requirements for **"Global Grid Explorers — Plotting Points"**, an interactive, gamified, simulation-based lesson module for **Grade 8 students (age 13–14)** teaching **plotting and reading points on the Cartesian coordinate plane** and the skills built directly on it: four-quadrant coordinates, reflections, translations, rotations, dilations, distance, midpoint, and plotting linear relationships.

The module is a standalone **React 18 (Vite + JSX)** web app that **strictly mirrors the UI, layout, phase structure and interaction patterns** of the reference product:

- Reference site: **<https://grade5-time-intervals.vercel.app/>**
- Reference repository: **<https://github.com/p1pachare-cloud/Grade5-Time-Intervals>**

It is designed to be hosted in the Intellia course catalogue, following the same URL family as `https://intelliasg.com/courses/grade-3-math`:

```
https://intelliasg.com/courses/grade-8-math/lessons/plotting-points/
```

> **Assumption:** The `grade-8-math` path and `plotting-points` slug follow the Grade 3 / Grade 5 pattern. Confirm the final path with the Intellia platform team before deployment.

Audio narration follows the **ElevenLabs pipeline** in `audio_generation_pipeline.md` (Voice **Alice**, ID `Xb7hH8MSUJpSbSDYk0k2`, model `eleven_multilingual_v2`): pre-generated static `.mp3` files, dynamic fallback, per-style voice settings, eager preloading, and the strict rule that **only paragraph text and questions are narrated, never titles or headings**.

The lesson is a **learning-first** experience: students first *discover* (Wonder), *follow a story* (Story), *learn by doing in guided simulations* (Simulate), and only then *practice* with randomized questions (Play), before *reflecting* (Reflect). **Every practice question is procedurally generated and random on every session.**

The module follows Intellia's **6-phase learner journey**: INTRO → WONDER → STORY → SIMULATE → PLAY → REFLECT.

---

## 2. Product Vision & Goals

**Vision:** Make the coordinate plane feel like a real world map and a treasure hunt, so 13–14 year olds can place, read, move, flip, and measure points with confidence, and see that the same two numbers locate a treasure, a city, a pixel, or a GPS position.

| Goal | Metric |
| --- | --- |
| Learning completion | ≥85% of students complete all 6 phases |
| Practice engagement | ≥90% attempt at least 15 practice questions |
| Score achievement | Average Play score ≥70% on first attempt |
| Session duration | Average engagement ≥20 minutes |
| Curriculum alignment | 100% aligned to the global Grade 8 coordinate geometry objectives (Section 4) |
| Phase progression | ≥80% reach Play in a single session |
| Simulation interaction | ≥95% attempt all 3 simulation stations |
| Randomization integrity | 0 identical question sets across 1,000 generated sessions; 0 duplicate questions within a session |
| Misconception reduction | ≥30% drop in swapped-coordinate (x,y → y,x) errors between World 1 and World 10 |

---

## 3. Target Users

**Primary: Grade 8 students (age 13–14)**

- Comfortable with integers, number lines, and basic algebra (substituting into expressions)
- Ready for abstraction, but still gain most from dynamic visuals before rules
- Motivated by progression, streaks, badges, a world map, and a story with real peers
- Global classrooms: familiar with maps, GPS, games, and pixel screens

**Secondary: Teachers & parents**

- Assign as classwork, homework, or revision
- Expect alignment to recognised national standards
- Can see progress through the phase tracker and results screen

**Prerequisites assumed:** integers and number lines (Grade 6–7), basic ordered pairs in Quadrant I (Grade 5–6).

---

## 4. Curriculum Alignment — Global Grade 8 Mathematics (Topic-Specific)

**Topic:** Plotting points on the coordinate plane (four quadrants) and coordinate-based reasoning
**Programme:** Intellia Grade 8 Math, Geometry & Algebra Connections
**Lesson URL:** `https://intelliasg.com/courses/grade-8-math/lessons/plotting-points/`

**Cross-referenced frameworks (topic-related content only):**

- **U.S. Common Core, Grade 8:** transformations on the coordinate plane (8.G.A.3), distance between two points using the Pythagorean theorem (8.G.B.8), and graphing proportional/linear relationships (8.EE.B.5, 8.F.B.4). Builds on 6.NS.C.6 (ordered pairs in all four quadrants).
- **UK National Curriculum, KS3:** work with coordinates in all four quadrants; plot graphs of linear functions; transformations (reflection, rotation, translation, enlargement).
- **Singapore MOE, Secondary 1–2 Mathematics:** Cartesian coordinates, graphs of linear equations, distance and midpoint.
- **CBSE/NCERT Class 8:** introduction to graphs and linear graphs; plotting points from tables.
- **Australian Curriculum, Year 8:** linear relationships on the Cartesian plane; transformations and congruence.
- **IB MYP Year 3 / Cambridge Lower Secondary Stage 8:** coordinates in four quadrants, transformations, and midpoints.

> Standard codes are included where well-established. Teachers should confirm local code mappings for their school.

**Learning Objectives**

| LO | Description |
| --- | --- |
| LO1 | Identify the parts of the coordinate plane: x-axis, y-axis, origin, quadrants I–IV |
| LO2 | Read the ordered pair (x, y) of a plotted point, including negatives and points on axes |
| LO3 | Plot a point from an ordered pair, understanding x-first, y-second |
| LO4 | Identify the quadrant (or axis) of a point from the signs of its coordinates |
| LO5 | Reflect a point or shape across the x-axis and y-axis |
| LO6 | Translate a point or shape by a vector (a, b) |
| LO7 | Rotate a point 90°, 180°, 270° about the origin; dilate by a scale factor from the origin |
| LO8 | Find the missing vertex of a rectangle, square, or parallelogram on the grid |
| LO9 | Find horizontal/vertical distance by counting or subtracting; find the distance between two points using the Pythagorean theorem |
| LO10 | Find the midpoint of a segment |
| LO11 | Complete a table of values, plot the points of a linear relationship, and check whether a point lies on a line |
| LO12 | Solve multi-step real-world problems using coordinates (maps, games, navigation) |

**Concrete → Pictorial → Abstract (CPA) progression**

- **Concrete:** Move an explorer step by step on the grid (right/left, up/down)
- **Pictorial:** Read pins on a map, match them to ordered pairs and quadrants, see mirror images
- **Abstract:** Apply rules: `(x, y) → (−x, y)`, `(x, y) → (x + a, y + b)`, `d = √((x₂−x₁)² + (y₂−y₁)²)`

**Coordinate ranges**

- Easy: −5 to 5, integers only, no axis edge cases
- Medium: −8 to 8, points on axes, multi-step moves
- Hard: −10 to 10, rotations, dilations, distance formula, linear relationships, half-integer midpoints

**Vocabulary focus:** coordinate plane, Cartesian plane, x-axis, y-axis, origin, ordered pair, x-coordinate, y-coordinate, quadrant, reflection, translation, rotation, dilation, scale factor, image, vertex/vertices, distance, midpoint, slope, line, table of values

**Common misconceptions to design against**

| Misconception | Design response |
| --- | --- |
| Writing (y, x) instead of (x, y) | "Walk along the hallway first, then take the stairs" mnemonic; swapped-pair distractors in every read/plot question |
| Plotting negatives on the wrong side | Explorer-walk simulation; sign-to-direction labels on axes |
| Treating axis points as having a quadrant | Dedicated axis-point cases in Quadrant Radar |
| Reflecting over the wrong axis | Live mirror-line preview in Station C |
| Subtracting when translating by a positive vector | Explorer-walk replay of the vector |
| Using only horizontal + vertical distance for diagonals | Staircase-triangle overlay before the distance formula |

---

## 5. The 6-Phase Learner Journey (Intellia Model)

```
┌────────────────────────────────────────────────────────────────────────────┐
│ INTRO SCREEN → Progress Map (6-step visual tracker, top bar)               │
│ "Hello, Explorer! Ready to master Plotting Points? 🌍📍"                   │
│ Lesson badge shown (locked). 6 glowing phase dots visible.                 │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 1: WONDER (≈1–2 min)                                                 │
│ Hook: Mike finds a torn treasure map in his grandfather's attic in Sydney. │
│ "Start at the middle, walk to negative three, four, and dig!"              │
│ Visual: animated map with a glowing "X" that the student can try to tap.   │
│ Narration (Alice) reads the hook. Mascot "Gridy" appears, puzzled.         │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 2: STORY (≈3 min): "The Lost Map of Meridian"                        │
│ 6 illustrated panels with the Global Grid Explorers Club (Section 6).      │
│ World-map background with a pin on each character's city.                  │
│ Key vocabulary highlighted: origin, axes, quadrant, reflection, etc.       │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 3: SIMULATE (≈8–10 min): Learn → Guided → Try                        │
│ 3 stations, all required (Section 7)                                       │
│  A. Grid Navigator   (Concrete)                                            │
│  B. Map Detective    (Pictorial)                                           │
│  C. Rule Workshop    (Abstract)                                            │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 4: PLAY (≈10–15 min): IntelliPlay™                                   │
│ 100 procedurally generated questions across 10 landmark worlds             │
│ 10 per world, unlocks at ≥6/10. Stars, XP, badges, streak.                 │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     ▼
┌────────────────────────────────────────────────────────────────────────────┐
│ PHASE 5: REFLECT (≈1–2 min)                                                │
│ Journal prompt + optional LearnFlow AI chat. Lesson-complete badge.        │
│ Summary of XP, stars and badges. "Share with your teacher" export.         │
└────────────────────────────────────────────────────────────────────────────┘
```

**Learning-first rule:** Play is locked until all three Simulate stations are complete. Inside each station, students always see a **Learn** step (worked example with animation) before they **Try**.

---

## 6. Phase 1–2 Content: Wonder & Story

### 6.1 Characters (global cast)

**Names:** John, Mike, Sarah, Emma, Liam, Sofia, Noah, Aisha, Carlos, Yuki, Priya, Fatima, Diego, Chloe, Ravi

**Club:** The **Global Grid Explorers Club** is a video-call group of friends from different countries who solve map mysteries together.

| Character | City | Role in story |
| --- | --- | --- |
| Mike | Sydney | Finds the torn map |
| Sarah | London | Explains ordered pairs |
| Aisha | Cairo | Explains axes, origin and quadrants |
| Yuki | Tokyo | Demonstrates reflection |
| Carlos | Rio de Janeiro | Demonstrates translation |
| John, Emma, Liam, Sofia, Noah | New York, Paris, Cape Town, Mumbai, Reykjavik | Appear in the club panel and in Play word problems |
| Priya, Fatima, Diego, Chloe, Ravi | Mumbai, Cairo, Rio, Sydney, London | Appear in Play word problems |

### 6.2 Wonder Phase (narrated script)

Style in brackets. Narration text and on-screen text must match (see Section 9.5).

1. *[thinking]* "Mike found a torn treasure map in his grandfather's attic in Sydney."
2. *[question]* "It says: start in the middle, walk to negative three, four, and dig! Where should Mike dig?"
3. *[encouragement]* "Let's discover how points on a grid help us find any place in the world!"

**Interaction:** The student may tap the grid before learning anything. Any tap gets a gentle "Good guess! Let's see how the map really works." This is a diagnostic only; nothing is scored.

### 6.3 Story Phase: "The Lost Map of Meridian" (6 panels)

| Panel | Visual | Narration (style) |
| --- | --- | --- |
| 1 | World map with 10 pins; avatars on a video-call tile grid | *[statement]* "John, Mike, Sarah, Emma, Liam, Sofia, Noah, Aisha, Carlos, and Yuki are the Global Grid Explorers Club." "They live in different countries, but they meet on a video call to solve map mysteries together." |
| 2 | Sarah's tile; two number-line arrows form an "L" to a point | *[statement]* "Sarah in London says every point has two numbers called an ordered pair." "The first number tells you how far to go left or right. The second tells you how far to go up or down." |
| 3 | Aisha's tile; the grid with axes, origin and four coloured quadrants | *[emphasis]* "Aisha in Cairo points out the x-axis, the y-axis, and the origin where they cross at zero, zero." "The axes split the map into four quadrants!" |
| 4 | Yuki's tile; shape flips over the y-axis with a dotted mirror line | *[emphasis]* "Yuki in Tokyo flips the map like a mirror. The point three, two jumps across the y-axis and lands at negative three, two!" |
| 5 | Carlos's tile; treasure marker slides with a vector arrow | *[statement]* "Carlos in Rio slides the treasure marker four steps right and two steps down." "Every move changes the coordinates!" |
| 6 | Treasure chest opens at (−3, 4); confetti; all tiles cheer | *[celebration]* "Mike thanks his friends. Together they find the treasure at negative three, four!" "Coordinates help us find any place in the world, from a treasure map to a phone's GPS!" |

> Panel visuals contain the on-screen numerals (e.g. `(−3, 2)`). Narration uses spoken forms ("negative three, two"). See the parity rule in Section 9.5.

---

## 7. Phase 3: Simulation Design (Detailed)

Each station follows **Learn → Guided → Try**:

1. **Learn:** Gridy demonstrates one worked example with animation and narration.
2. **Guided:** The student repeats the same example with scaffolds visible (path trace, hint chips).
3. **Try:** 3–4 randomized rounds with scaffolds removable. A station completes when the student gets **≥3 rounds correct** (at most 3 attempts per round).

### 7.1 Station A: "Grid Navigator" (Concrete)

**Visual**
- A large SVG coordinate plane (−5 to 5), with an explorer avatar at the origin
- A target flag (shown as a pin with a hidden label at first)
- A **step tray**: `→ +1 x`, `← −1 x`, `↑ +1 y`, `↓ −1 y`, plus multi-step chips `+3`, `−3` for faster play

**Interaction**
- Drag (or tap-tap) chips to move the explorer. The path draws as a glowing trail; a live readout shows the current ordered pair `(x, y)`.
- Student must reach the **target ordered pair** (e.g. "Walk to (−3, 4)").
- A **"walk x first, then y"** rule is highlighted: the trail is colour-coded (x-steps blue, y-steps orange).
- Submit appears once the explorer stops moving.

**Rounds (randomized from pools, in order of difficulty)**
1. Quadrant I target
2. Quadrant II or IV target
3. Quadrant III target
4. Target on an axis, e.g. `(0, −4)` or `(5, 0)`

**Feedback**
- Correct: Gridy spins, "You walked it perfectly!" 🎉
- Incorrect: the explorer replays the path in slow motion, with the x-leg and y-leg labelled; narration "Not quite there yet. Walk the x steps first, then the y steps."

### 7.2 Station B: "Map Detective" (Pictorial)

**Visual**
- A world-map-style grid with 4–6 pins labelled with letters (A–F)
- Beneath, a column of cards, each showing an ordered pair, a quadrant claim, or both

**Interaction**
- Students **match** pins to ordered pairs (drag card → pin) and **flag** claims as true or false (e.g. "Point C is in Quadrant III").
- Multi-step: correct matches lock and glow green; wrong ones bounce back.

**Distractor design**
- Every set contains one **swapped pair** `(y, x)` distractor
- One **sign-flip** distractor
- One **axis-point** case (no quadrant)

**Rounds**
1. Read ordered pairs (Quadrant I and II)
2. Read ordered pairs (all four quadrants)
3. Quadrant/axis claims including axis points
4. Mixed reading with a reflected "twin" point

Achievement hook: **Sharp Eye** badge for a perfect Station B.

### 7.3 Station C: "Rule Workshop" (Abstract)

**Visual**
- Left: grid with the **original shape** (a triangle or flag) in blue and a ghost **image** in orange
- Right: a **rule card**: `(x, y) → ( ___ , ___ )` and a numeric **input pad** with sign toggle
- A "**Show me**" toggle animates the transformation

**Interaction**
- A transformation is described in words ("Reflect across the y-axis"). The student **fills the rule** or **types the image coordinates** for each vertex.
- Live preview: as the student types, the ghost image updates so they can check their thinking.
- Hint chip reveals the mirror line, vector arrow, or rotation arc.

**Rounds (one of each, order randomized)**
1. Reflection over the x-axis or y-axis
2. Translation by a vector (a, b)
3. Distance: build the staircase triangle between two points, then compute the distance (counts only for horizontal/vertical in round 3; formula in the Play phase)
4. Rotation by 90° or 180° about the origin (stretch round; optional but awarded bonus XP)

ElevenLabs narrates each rule description aloud when displayed.

---

## 8. Phase 4: Question Bank (100 Randomized Questions)

### 8.1 Procedural, Not Fixed

Unlike a static bank, **every question is generated from a parameterised template** with a seeded random-number generator. Each session produces a fresh set of 100 questions. A **signature check** prevents duplicates within a session, and validity rules (Section 8.5) guarantee mathematically clean, solvable problems.

- Total per session: **100 questions = 10 worlds × 10 questions**
- Per-session seed stored with the session (for reproducible bug reports and teacher replay)
- Randomized: question type order within a world, values, characters, cities, objects, MCQ option order, and distractor selection

### 8.2 Question Types (10 types)

| Type | Name | Description | Example |
| --- | --- | --- | --- |
| Q1 | Read the point | Identify the ordered pair of a plotted point | "What are the coordinates of point P?" |
| Q2 | Plot the point | Tap the grid to place a given ordered pair | "Plot (−4, 2)." |
| Q3 | Quadrant / axis | Name the quadrant or axis from the signs | "In which quadrant is (−6, −1)?" |
| Q4 | Reflect | Find the image after a reflection over the x- or y-axis | "Reflect (3, −5) across the y-axis." |
| Q5 | Translate | Find the image after a translation by a vector | "Translate (−2, 4) by (5, −3)." |
| Q6 | Missing vertex | Find the 4th vertex of a rectangle/square/parallelogram | "Three vertices are (1, 1), (5, 1), (5, 4). Find the fourth." |
| Q7 | Distance | Horizontal/vertical distance, then diagonal via Pythagoras | "Distance from (−2, 3) to (4, −5)?" |
| Q8 | Midpoint | Midpoint of a segment | "Midpoint of (−4, 2) and (6, −6)?" |
| Q9 | Word problem | Multi-step map/game/GPS scenario with a global character | "Priya's drone starts at (−3, 4) and flies 5 east, 6 south…" |
| Q10 | Error analysis / line check | Spot the mistake, or decide whether a point lies on `y = mx + c` | "Diego says (2, −3) is on y = 2x − 7. Is he right?" |

Q2 (Plot the point) is a **tap-to-plot** interaction rather than an MCQ. Q6 may also allow tap-to-plot of the missing vertex.

### 8.3 World Progression and Question Mix

Each world has 10 questions drawn from the types listed (counts sum to 10).

| World | Landmark / Theme | Focus | Range | Question mix (type × count) |
| --- | --- | --- | --- | --- |
| 1 | **London: Greenwich Meridian Line** | Read & plot, Quadrant I | −5…5 (Q-I only) | Q1×4, Q2×4, Q3×2 |
| 2 | **Sydney: Opera House Harbour** | Four quadrants | −5…5 | Q1×3, Q2×3, Q3×3, Q9×1 |
| 3 | **Cairo: Pyramid Survey** | Signs, axes, quadrants | −8…8 | Q1×2, Q2×2, Q3×4, Q10×2 |
| 4 | **Tokyo: Skytree Mirror Grid** | Reflections | −8…8 | Q4×6, Q3×1, Q9×1, Q10×2 |
| 5 | **Paris: Eiffel Blueprint** | Translations | −8…8 | Q5×6, Q4×2, Q9×1, Q10×1 |
| 6 | **Rio: Christ the Redeemer Plaza** | Shapes & missing vertices | −8…8 | Q6×5, Q5×2, Q4×1, Q9×2 |
| 7 | **Cape Town: Table Mountain Trail** | Distance (H/V → diagonal) | −10…10 | Q7×6, Q6×1, Q9×2, Q10×1 |
| 8 | **Mumbai: Gateway Harbour** | Midpoint + distance | −10…10 | Q8×5, Q7×3, Q9×2 |
| 9 | **New York: Skyline Rotations** | Rotations & dilations | −10…10 | Q4×2, Q5×1, rotate/dilate variants of Q4×4, Q9×2, Q10×1 |
| 10 | **Reykjavik: Aurora Grand Finale** | Linear relationships + mixed | −10…10 | Q10×4, Q9×3, Q7×1, Q8×1, Q6×1 |

*(In World 9, the "rotate/dilate variants" use the Q4 interaction but ask for 90°/180°/270° rotations or a scale factor from the origin.)*

### 8.4 Difficulty Distribution (target per session)

| Difficulty | Share | Description |
| --- | --- | --- |
| Easy | ~35 | Single-step, small values, Quadrant I/II, no axis edge cases |
| Medium | ~40 | Two-step, all quadrants, points on axes, translations with two negatives |
| Hard | ~25 | Diagonal distance, rotations, dilations, half-integer midpoints, multi-step word problems, line checks |

### 8.5 Generation Rules and Validity

- All coordinates are integers unless the answer is a midpoint (half-integers allowed in Hard).
- **Distance (diagonal):** the generator may pick **Pythagorean triples** (3-4-5, 5-12-13, 6-8-10, 8-15-17) so the answer is an integer in Medium; Hard may ask for an answer in simplest radical form (e.g. `√40 = 2√10`) or rounded to one decimal place. The question states which.
- **Missing vertex:** rectangles axis-aligned (Medium) or parallelograms (Hard); the three given vertices are never collinear.
- **Translations/reflections:** image must stay within the grid range for the world.
- **Line checks:** slope and intercept are small integers; the point is on the line in ~50% of items (balanced).
- **No duplicates:** each question has a signature (type + normalised values); duplicates within a session are rejected.
- **Distractors (MCQ):** at least two of the following per question: swapped pair `(y, x)`, sign error, off-by-one, wrong-axis reflection, add-instead-of-subtract translation, wrong-vector direction, distance without the square root, midpoint without halving.

### 8.6 Global Context for Word Problems

**Names:** John, Mike, Sarah, Emma, Liam, Sofia, Noah, Aisha, Carlos, Yuki, Priya, Fatima, Diego, Chloe, Ravi

**Cities / settings:** London, Sydney, Cairo, Tokyo, Paris, Rio de Janeiro, Cape Town, Mumbai, New York, Reykjavik

**Objects / contexts:** treasure hunts, delivery drones, video-game characters, pixel art on a screen, city maps and GPS, school-yard layouts, kite festivals, ferries and hiking trails

**Templates (examples)**
- "**[Name]**'s drone starts at **(x₁, y₁)** and flies **a** units east and **b** units south. Where does it land?"
- "**[Name]** places a pixel at **(x, y)** on the game screen. The artist mirrors it across the y-axis. Where is the new pixel?"
- "Two hikers, **[Name]** and **[Name]**, are at **A** and **B** on a trail map. A cafe is at the midpoint. Where is the cafe?"

### 8.7 Language and Notation

- Ordered pairs written as `(x, y)` with a true minus sign: `(−3, 4)`
- Axes labelled `x` and `y`; quadrants `I`, `II`, `III`, `IV`
- Transformation vocabulary: "reflect across the …-axis", "translate by (a, b)", "rotate 90° counter-clockwise about the origin", "dilate by scale factor k from the origin"
- Distance written with units where relevant ("units", "km on the map")

---

## 9. Audio & Narration Design

Fully aligned with `audio_generation_pipeline.md` (topic-specific adaptation).

### 9.1 Pipeline Summary

- **Voice provider:** ElevenLabs (no browser Web Speech fallback)
- **Voice:** Alice (Clear, Engaging Educator), Voice ID `Xb7hH8MSUJpSbSDYk0k2`
- **Model:** `eleven_multilingual_v2`
- **API key variable:** `VITE_ELEVENLABS_API_KEY` in `.env.local` (for offline generation); production dynamic audio goes through a server proxy (see TRD)
- **Pre-generation:** `scripts/generate_audio.js` → static `.mp3` in `public/assets/audio/`, auto-writes `src/utils/audioMap.js`, 500 ms rate-limit between calls
- **Dynamic fallback:** question text not pre-generated is requested on the fly, cached in memory
- **Cleanup:** `scripts/clean_audio.js` deletes orphaned `.mp3` files
- **Playback:** sequential queue with eager preloading of the next segment; `stopNarration()` halts instantly

### 9.2 Content Policy: Paragraphs & Questions ONLY

> **IMPORTANT:** Audio is generated ONLY for paragraph/story text and question text. Titles, headings, world names, and section labels are **never** narrated.

### 9.3 Speech Styles → ElevenLabs Settings

| Style | Stability | Similarity Boost | Style | Speaker Boost | Use case |
| --- | --- | --- | --- | --- | --- |
| `celebration` | 0.12 | 0.45 | 0.75 | ✅ | Badge unlock, world complete |
| `encouragement` | 0.16 | 0.50 | 0.65 | ✅ | Correct-answer feedback, hooks |
| `question` | 0.20 | 0.55 | 0.55 | ✅ | Practice question read-aloud |
| `emphasis` | 0.16 | 0.50 | 0.60 | ✅ | Key vocabulary moments |
| `thinking` | 0.24 | 0.60 | 0.35 | ✅ | Mascot thinking, reflect |
| `statement` / `instruction` | 0.20 | 0.55 | 0.50 | ✅ | Story narration, instructions |

### 9.4 Narrating Randomized Questions (new for this module)

Because questions are generated, their exact text cannot all be pre-generated. The module uses a **three-tier strategy** (details in the TRD):

1. **Tier 1: exact-match static map.** All fixed scripts (Wonder, Story, station instructions, feedback, badges, reflect) are pre-generated.
2. **Tier 2: bounded question stems.** Q1–Q5 and Q8 use a small, finite set of stems and a bounded coordinate range, so the full set of spoken strings (e.g. "Plot the point negative four, two.") is enumerated and pre-generated for Worlds 1–3.
3. **Tier 3: dynamic with look-ahead.** Any other question text is requested from ElevenLabs via the proxy **while the student answers the previous question**, then cached. If audio is not ready, the question displays normally and audio plays as soon as it arrives. Audio never blocks the UI.

### 9.5 Strict 1:1 Parity Rule (refined)

Every narrated string in `narration.js` must match its on-screen text **exactly in wording**. Numerals and symbols on screen map to their spoken forms through one deterministic function (`toSpoken()`), for example:

| On screen | Spoken text (narrated and pre-generated) |
| --- | --- |
| `(−3, 4)` | "negative three, four" |
| `(0, 0)` | "zero, zero" |
| `Q III` | "quadrant three" |
| `√40` | "square root of forty" |
| `90°` | "ninety degrees" |

An automated test diffs `narration.js`, `generate_audio.js` phrases, and `toSpoken(uiText)` to catch drift.

### 9.6 Narration Script Examples

**Wonder (thinking)**
> "Mike found a torn treasure map in his grandfather's attic in Sydney."

**Station A (instruction)**
> "Walk the explorer to the flag. Go left or right first, then up or down!"

**Station B (instruction)**
> "Read each pin carefully. Which ordered pair matches it? The x number always comes first!"

**Station C (instruction)**
> "Follow the rule and fill in the new coordinates. Watch the orange shape to check your thinking!"

**Correct feedback (celebration)**
> "Amazing! You found the exact spot! You are a Grid Explorer superstar!"

**Incorrect feedback attempt 1 (encouragement)**
> "Not quite! Let's look at the grid again."

**Incorrect feedback attempt 2 (thinking)**
> "Watch the explorer walk. Can you count the steps with me?"

**Reflect (thinking)**
> "What an adventure today! Can you tell me one thing you learned about plotting points?"

---

## 10. Gamification Design

### 10.1 Reward System

- **Stars (⭐):** 1–3 per world based on score (≥6 = 1★, ≥8 = 2★, ≥9 = 3★)
- **XP:** 10 first try | 7 second try | 5 with a hint used
- **Streak 🔥:** consecutive correct answers
- **Streak bonus:** +5 XP per correct answer once streak ≥ 5
- **No negative scoring.** Encouragement-first.

### 10.2 Badges

| Badge | Condition |
| --- | --- |
| 🏅 **Map Finder** | Complete Wonder + Story |
| 🥈 **Grid Navigator** | Complete all 3 Simulation stations |
| 🥇 **Coordinate Champion** | Score ≥80% overall in Play |
| 💎 **Perfect Plot** | 10/10 in any world |
| 🔥 **Streak Star** | Streak of 10 correct answers |
| 🌍 **Global Explorer** | Complete all 6 phases |
| 🎯 **Sharp Eye** | Perfect Station B (no wrong match) |
| 🪞 **Mirror Master** | 5 correct reflection/rotation questions with no hint |

### 10.3 Feedback Mechanics

**✅ Correct:** bounce on the answer, Gridy happy, celebration audio, XP floats up, streak increments.

**❌ Attempt 1:** gentle shake; Hint 1 (e.g. highlight the x-axis leg); audio "Not quite! Let's look at the grid again."

**❌ Attempt 2:** stronger shake; Hint 2 (animated explorer walk or mirror line); audio "Watch the explorer walk. Can you count the steps with me?"

**❌ Attempt 3:** answer revealed with an animated explanation read aloud. No score penalty.

### 10.4 World Map

Horizontal scrolling world map, 10 landmark nodes with locks, star ratings and the player's avatar. **Unlock gate: ≥6/10 correct.** Three stars unlock a hidden **Bonus Challenge** (3 extra questions of the world's focus type).

### 10.5 Mascot: **Gridy**, the Compass-Robot Explorer

- A friendly robot with a compass-rose face and a tiny backpack of map pins
- **Moods:** idle | curious | happy | thinking | celebrating | encouraging
- **Appears in:** Wonder, Story, station feedback, world completion, Reflect
- All mascot speech uses Alice (pre-generated `.mp3`)

---

## 11. UX & Visual Design Requirements

### 11.1 Visual Theme (strict match to the reference)

- **Brand:** Intellia (Think. Explore. Become.)
- **Reference UI:** `https://grade5-time-intervals.vercel.app/` — replicate the top bar, phase tracker, card styles, bottom bar, spacing, colours, button styles, transitions, and mascot placement exactly. Only content, illustrations and the primary visual change.
- **Colours:** reuse the reference brand blue, gold/yellow rewards, coral wrong-state, white cards, soft shadows, per-phase colour bands. The coordinate plane adds four **quadrant tints** (I green, II blue, III purple, IV orange) at low opacity.
- **Typography:** same rounded, playful font as the reference.
- **Illustrations:** cartoon style, inclusive characters, landmark backdrops (Greenwich, Sydney Opera House, Pyramids, Tokyo Skytree, Eiffel Tower, Christ the Redeemer, Table Mountain, Gateway of India, Statue of Liberty, Reykjavik aurora).

### 11.2 Layout (mirrors reference)

- **Top bar:** Intellia logo | lesson title "Plotting Points" | 6-phase dot tracker
- **Main area:** phase content, responsive, smooth transitions
- **Bottom bar:** XP counter | star count | streak fire | phase navigation arrows
- **Sidebar:** hidden on mobile, vertical phase map on tablet+

### 11.3 Primary Visual Component: `CoordinateGrid`

- SVG plane with labelled axes, tick marks, origin marker, quadrant tints (toggle)
- Configurable range (±5, ±8, ±10), snap-to-integer on tap/drag
- Pins, shapes (polygons), ghost images, mirror lines, vectors, rotation arcs, staircase triangles
- Animated transitions on updates (reflection flip, slide, rotation sweep)
- Live coordinate readout under the pointer

### 11.4 Accessibility

- Tap targets ≥44×44 px; snapping tolerance for fingers
- WCAG AA contrast; quadrant tints never the only cue (also labelled)
- Full **keyboard grid mode**: arrow keys move a cursor point by point, `Enter` places, spoken position via `aria-live`
- Narration plus on-screen text for all content; captions toggle
- Reduced-motion setting disables flips/sweeps
- No mandatory time pressure (optional timer in challenge mode only)
- Drag has a tap-tap fallback

### 11.5 Responsive Design

- **Primary:** desktop (1024px+) and tablet (768px+): classroom context
- **Tertiary:** mobile (375px+): single column; grid stays square and scales to viewport width, answer area below

---

## 12. Success Criteria (v1.0)

| Criterion | Target |
| --- | --- |
| All 100 questions procedurally generated and valid | ✅ Required |
| No duplicate question within a session; no repeat set across sessions | ✅ Required |
| All 3 simulation stations functional (Learn → Guided → Try) | ✅ Required |
| All 6 phases navigable end to end | ✅ Required |
| Gamification (XP, stars, 8 badges) working | ✅ Required |
| 10-world progression and unlock logic correct | ✅ Required |
| ElevenLabs audio plays for all fixed narration | ✅ Required |
| Audio pipeline (pre-gen + dynamic + look-ahead) functional | ✅ Required |
| Mobile/tablet/desktop responsive | ✅ Required |
| Global Grade 8 coverage confirmed (Section 4) | ✅ Required |
| Loads in <3 seconds (Vite production build) | ✅ Required |
| WCAG AA accessible incl. keyboard grid mode | ✅ Required |
| UI matches `grade5-time-intervals.vercel.app` structure | ✅ Required |
| Hosted at the Intellia Grade 8 lesson URL | ✅ Required |

---

## 13. Out of Scope (v1.0)

- Teacher dashboard / backend analytics
- Student login / cross-device persistence
- Multiplayer or class competitions
- Parent report emails and printable worksheets
- 3D coordinates and polar coordinates
- Full slope-intercept graphing tool (the module checks and plots points on a given line; equation-from-graph is a future module)
- Non-integer grid scales and logarithmic axes

---

**Document Version:** 1.0 | **Date:** October 2026
**Product:** Intellia, Grade 8 Math, Plotting Points
**Lesson Title:** Global Grid Explorers: Plotting Points
**Reference UI:** <https://grade5-time-intervals.vercel.app/>
**Reference Repo:** <https://github.com/p1pachare-cloud/Grade5-Time-Intervals>
**Audio Pipeline:** ElevenLabs (Alice, `Xb7hH8MSUJpSbSDYk0k2`, `eleven_multilingual_v2`) per `audio_generation_pipeline.md`
**Course family:** <https://intelliasg.com/courses/grade-3-math> · **Target lesson URL:** `https://intelliasg.com/courses/grade-8-math/lessons/plotting-points/`
