import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, CheckCircle2, Eye, Sparkles, RefreshCw } from 'lucide-react';
import CoordinateGrid from '../shared/CoordinateGrid';
import { formatPoint, reflectX, reflectY, translate, rotate90CCW } from '../../engine/coordMath';
import { playChime, playBuzz, playClick } from '../../utils/audio';

const WORKSHOP_MODES = [
  {
    id: 'reflection',
    title: '1. Reflection Across y-axis',
    rule: '(x, y) → (−x, y)',
    original: [3, 4],
    compute: (x, y) => reflectY(x, y),
    axis: 'y-axis',
    desc: 'Notice how the y-value stays identical, while x flips sign!',
  },
  {
    id: 'translation',
    title: '2. Vector Translation [4, −3]',
    rule: '(x, y) → (x + 4, y − 3)',
    original: [-3, 2],
    compute: (x, y) => translate(x, y, 4, -3),
    vector: [4, -3],
    desc: 'Each point slides 4 units right (positive x) and 3 units down (negative y).',
  },
  {
    id: 'distance',
    title: '3. Pythagorean Distance Triangle',
    rule: 'd = √(Δx² + Δy²)',
    original: [-2, 1],
    target: [2, 4], // Δx = 4, Δy = 3 => d = 5
    staircase: true,
    desc: 'Horizontal leg Δx = 4, vertical leg Δy = 3, hypotenuse d = √(16 + 9) = 5 units!',
  },
  {
    id: 'rotation',
    title: '4. 90° Rotation About Origin',
    rule: '(x, y) → (−y, x)',
    original: [2, 5],
    compute: (x, y) => rotate90CCW(x, y),
    desc: 'Rotate 90° counter-clockwise: the coordinates swap and the new x is negated!',
  },
];

export default function RuleWorkshopStation({ onComplete }) {
  const [modeIdx, setModeIdx] = useState(0);
  const [showPreview, setShowPreview] = useState(true);
  const [completedModes, setCompletedModes] = useState([false, false, false, false]);

  const mode = WORKSHOP_MODES[modeIdx];
  const original = mode.original;

  let imagePoint = null;
  if (mode.compute) {
    imagePoint = mode.compute(original[0], original[1]);
  } else if (mode.target) {
    imagePoint = mode.target;
  }

  const handleTestRule = () => {
    playChime();
    const updated = [...completedModes];
    updated[modeIdx] = true;
    setCompletedModes(updated);

    try {
      confetti({ particleCount: 50, spread: 50, origin: { y: 0.6 } });
    } catch (e) {}

    if (updated.every(Boolean)) {
      setTimeout(() => {
        onComplete();
      }, 1200);
    }
  };

  const handleNextMode = () => {
    playClick();
    if (modeIdx < WORKSHOP_MODES.length - 1) {
      setModeIdx((m) => m + 1);
    } else {
      onComplete();
    }
  };

  // Build grid visual data
  const gridPoints = [
    { x: original[0], y: original[1], label: 'A (Original)', color: '#00e5ff', r: 8 },
  ];

  if (showPreview && imagePoint) {
    gridPoints.push({
      x: imagePoint[0],
      y: imagePoint[1],
      label: mode.staircase ? 'B (Target)' : "A' (Image)",
      color: '#ff7043',
      r: 8,
    });
  }

  const gridSegments = [];
  if (mode.staircase && showPreview) {
    gridSegments.push({
      p1: original,
      p2: imagePoint,
      color: '#ffd54f',
      strokeWidth: 3.5,
    });
  }

  const allDone = completedModes.every(Boolean);

  return (
    <div className="station-container rule-workshop-station">
      <div className="station-card glass-card">
        <div className="station-header">
          <div className="station-title-row">
            <span className="station-round-badge">Station C · Abstract Rule Workshop</span>
            <span className="station-instruction">{mode.title}</span>
          </div>

          <div className="workshop-mode-tabs">
            {WORKSHOP_MODES.map((m, idx) => (
              <button
                key={m.id}
                className={`mode-tab-btn ${idx === modeIdx ? 'active' : ''} ${completedModes[idx] ? 'done' : ''}`}
                onClick={() => setModeIdx(idx)}
              >
                <span>{idx + 1}</span>
                {completedModes[idx] && <CheckCircle2 size={12} />}
              </button>
            ))}
          </div>
        </div>

        <div className="station-grid-layout">
          {/* Coordinate Grid with Live Transformations */}
          <div className="station-grid-view">
            <CoordinateGrid
              range={6}
              width={380}
              height={380}
              points={gridPoints}
              segments={gridSegments}
              mirrorAxis={mode.axis}
              vector={mode.vector && showPreview ? { from: original, to: imagePoint, color: '#ffd54f' } : null}
              staircase={mode.staircase && showPreview ? { p1: original, p2: imagePoint, dx: 4, dy: 3 } : null}
            />

            <div className="transformation-legend-row">
              <span className="legend-chip blue">● Original: {formatPoint(original[0], original[1])}</span>
              {imagePoint && (
                <span className="legend-chip orange">
                  ● {mode.staircase ? 'Target' : 'Transformed'}: {formatPoint(imagePoint[0], imagePoint[1])}
                </span>
              )}
            </div>
          </div>

          {/* Rule Formula Card & Workshop Controls */}
          <div className="station-controls-view">
            <div className="formula-highlight-card">
              <span className="formula-tag">Mathematical Formula:</span>
              <div className="formula-display-text">{mode.rule}</div>
              <p className="formula-explanation">{mode.desc}</p>
            </div>

            <div className="formula-breakdown-box">
              <h4 className="breakdown-title">Step-by-Step Calculation:</h4>
              <div className="step-calc-line">
                <span>Original Coordinate:</span>
                <strong>{formatPoint(original[0], original[1])}</strong>
              </div>
              <div className="step-calc-line">
                <span>Applied Transformation:</span>
                <strong style={{ color: '#00e5ff' }}>{mode.rule}</strong>
              </div>
              <div className="step-calc-line">
                <span>Resulting Coordinate:</span>
                <strong style={{ color: '#ff7043' }}>{formatPoint(imagePoint[0], imagePoint[1])}</strong>
              </div>
            </div>

            {/* Toggle Preview & Verify */}
            <div className="workshop-action-buttons">
              <button
                className={`btn-preview-toggle ${showPreview ? 'active' : ''}`}
                onClick={() => setShowPreview((p) => !p)}
              >
                <Eye size={16} />
                <span>{showPreview ? 'Hide Image' : 'Show Live Preview'}</span>
              </button>

              {!completedModes[modeIdx] ? (
                <button className="btn-verify-station" onClick={handleTestRule}>
                  <CheckCircle2 size={18} />
                  <span>Master This Rule</span>
                </button>
              ) : (
                <button className="btn-next-round" onClick={handleNextMode}>
                  <span>{modeIdx === WORKSHOP_MODES.length - 1 ? 'Complete Simulation Phase! 🚀' : 'Next Rule'}</span>
                  <ArrowRight size={18} />
                </button>
              )}
            </div>

            {allDone && (
              <div className="all-stations-complete-banner">
                <Sparkles size={20} color="#ffd54f" />
                <span>All 3 Simulation Stations Mastered! Practice Phase Unlocked!</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
