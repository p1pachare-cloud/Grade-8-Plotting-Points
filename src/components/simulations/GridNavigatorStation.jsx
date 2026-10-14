import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, RotateCcw, CheckCircle2, Compass, Sparkles } from 'lucide-react';
import CoordinateGrid from '../shared/CoordinateGrid';
import { formatPoint } from '../../engine/coordMath';
import { playChime, playBuzz, playClick, playStep } from '../../utils/audio';

const ROUNDS = [
  { target: [3, 4], desc: 'Round 1: Quadrant I Target (3, 4)', hint: 'Walk 3 units right on x, then 4 units up on y.' },
  { target: [-3, 2], desc: 'Round 2: Quadrant II Target (−3, 2)', hint: 'Walk 3 units left on x (negative), then 2 units up on y.' },
  { target: [-4, -3], desc: 'Round 3: Quadrant III Target (−4, −3)', hint: 'Walk 4 units left on x, then 3 units down on y.' },
  { target: [0, -4], desc: 'Round 4: Axis Target (0, −4)', hint: 'Stay at 0 on x, and walk 4 units down directly along the y-axis!' },
];

export default function GridNavigatorStation({ onComplete }) {
  const [roundIdx, setRoundIdx] = useState(0);
  const [pos, setPos] = useState([0, 0]);
  const [trail, setTrail] = useState([[0, 0]]);
  const [feedback, setFeedback] = useState(null);

  const curRound = ROUNDS[roundIdx];
  const target = curRound.target;

  const handleStep = (dx, dy) => {
    playStep();
    setPos((prev) => {
      const nextX = Math.max(-5, Math.min(5, prev[0] + dx));
      const nextY = Math.max(-5, Math.min(5, prev[1] + dy));
      const nextPos = [nextX, nextY];
      setTrail((t) => [...t, nextPos]);
      return nextPos;
    });
    setFeedback(null);
  };

  const handleReset = () => {
    playClick();
    setPos([0, 0]);
    setTrail([[0, 0]]);
    setFeedback(null);
  };

  const handleCheck = () => {
    const isAtTarget = pos[0] === target[0] && pos[1] === target[1];
    if (isAtTarget) {
      playChime();
      try {
        confetti({ particleCount: 60, spread: 60, origin: { y: 0.6 } });
      } catch (e) {}

      if (roundIdx < ROUNDS.length - 1) {
        setFeedback({ success: true, text: `Bullseye! You navigated to ${formatPoint(target[0], target[1])} perfectly!` });
      } else {
        setFeedback({ success: true, isFinal: true, text: `Outstanding! You completed all 4 rounds of the Grid Navigator Lab! 🎉` });
      }
    } else {
      playBuzz();
      setFeedback({
        success: false,
        text: `You are currently at ${formatPoint(pos[0], pos[1])}, but the target flag is at ${formatPoint(target[0], target[1])}. Walk along x first, then y!`,
      });
    }
  };

  const handleNextRound = () => {
    if (roundIdx < ROUNDS.length - 1) {
      setRoundIdx((r) => r + 1);
      setPos([0, 0]);
      setTrail([[0, 0]]);
      setFeedback(null);
    } else {
      onComplete();
    }
  };

  // Convert trail into line segments
  const trailSegments = [];
  for (let i = 0; i < trail.length - 1; i++) {
    const p1 = trail[i];
    const p2 = trail[i + 1];
    const isHorizontal = p1[1] === p2[1];
    trailSegments.push({
      p1,
      p2,
      color: isHorizontal ? '#00e5ff' : '#ff7043', // x steps blue, y steps orange
      strokeWidth: 4,
    });
  }

  const plottedPoints = [
    { x: target[0], y: target[1], label: '🚩 FLAG', color: '#ffd54f', r: 8 },
    { x: pos[0], y: pos[1], label: '📍 EXPLORER', color: '#00e676', r: 9 },
  ];

  return (
    <div className="station-container grid-navigator-station">
      <div className="station-card glass-card">
        <div className="station-header">
          <div className="station-title-row">
            <span className="station-round-badge">
              Station A · Round {roundIdx + 1} of {ROUNDS.length}
            </span>
            <span className="station-instruction">{curRound.desc}</span>
          </div>
          <button className="btn-station-reset" onClick={handleReset} title="Reset to Origin">
            <RotateCcw size={16} />
            <span>Reset Origin</span>
          </button>
        </div>

        <div className="station-grid-layout">
          {/* SVG Coordinate Grid */}
          <div className="station-grid-view">
            <CoordinateGrid
              range={5}
              width={380}
              height={380}
              points={plottedPoints}
              segments={trailSegments}
            />
            {/* Live Readout Pill */}
            <div className="live-coord-readout">
              <span className="readout-label">Explorer Coordinates:</span>
              <span className="readout-val">{formatPoint(pos[0], pos[1])}</span>
            </div>
          </div>

          {/* Step Control Tray */}
          <div className="station-controls-view">
            <div className="mission-target-card">
              <span className="mission-title">Mission Objective:</span>
              <p className="mission-goal">
                Walk the explorer to the target flag at <strong style={{ color: '#ffd54f' }}>{formatPoint(target[0], target[1])}</strong>.
              </p>
              <div className="trail-legend">
                <span className="legend-chip blue">■ x-walk (Horizontal)</span>
                <span className="legend-chip orange">■ y-walk (Vertical)</span>
              </div>
            </div>

            {/* Stepper Chips */}
            <div className="step-tray-card">
              <span className="tray-title">Navigation Controls:</span>

              {/* Horizontal X Controls */}
              <div className="step-group">
                <span className="group-label">Walk along x-axis:</span>
                <div className="step-buttons-row">
                  <button className="step-btn x-step" onClick={() => handleStep(-1, 0)}>← −1 x</button>
                  <button className="step-btn x-step" onClick={() => handleStep(1, 0)}>+1 x →</button>
                  <button className="step-btn x-step bonus" onClick={() => handleStep(-3, 0)}>−3 x</button>
                  <button className="step-btn x-step bonus" onClick={() => handleStep(3, 0)}>+3 x</button>
                </div>
              </div>

              {/* Vertical Y Controls */}
              <div className="step-group">
                <span className="group-label">Walk along y-axis:</span>
                <div className="step-buttons-row">
                  <button className="step-btn y-step" onClick={() => handleStep(0, 1)}>↑ +1 y</button>
                  <button className="step-btn y-step" onClick={() => handleStep(0, -1)}>−1 y ↓</button>
                  <button className="step-btn y-step bonus" onClick={() => handleStep(0, 3)}>+3 y</button>
                  <button className="step-btn y-step bonus" onClick={() => handleStep(0, -3)}>−3 y</button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="tray-action-buttons">
                {!feedback?.success ? (
                  <button className="btn-verify-station" onClick={handleCheck}>
                    <CheckCircle2 size={18} />
                    <span>Verify Position</span>
                  </button>
                ) : (
                  <button className="btn-next-round" onClick={handleNextRound}>
                    <span>{curRound.isFinal || roundIdx === ROUNDS.length - 1 ? 'Station Completed! Next Lab' : 'Next Round'}</span>
                    <ArrowRight size={18} />
                  </button>
                )}
              </div>
            </div>

            {/* Feedback Banner */}
            {feedback && (
              <div className={`station-feedback-banner ${feedback.success ? 'success' : 'error'}`}>
                <span>{feedback.text}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
