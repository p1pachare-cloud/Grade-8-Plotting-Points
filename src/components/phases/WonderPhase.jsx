import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, Sparkles, HelpCircle, Compass, MapPin } from 'lucide-react';
import Mascot from '../Mascot';
import CoordinateGrid from '../shared/CoordinateGrid';
import { formatPoint } from '../../engine/coordMath';
import { wonderNarration } from '../../utils/narration';
import { narrate, playChime, playClick } from '../../utils/audio';

export default function WonderPhase({ onNext, audioEnabled }) {
  const [guessPoint, setGuessPoint] = useState(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    narrate(wonderNarration(), audioEnabled);
  }, [audioEnabled]);

  const handleGridClick = (x, y) => {
    playClick();
    setGuessPoint([x, y]);
  };

  const handleReveal = () => {
    playChime();
    setRevealed(true);
    try {
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.5 },
      });
    } catch (e) {}
  };

  const treasurePoint = [-3, 4];

  // Visual points on grid
  const gridPoints = [];
  if (guessPoint && !revealed) {
    gridPoints.push({
      x: guessPoint[0],
      y: guessPoint[1],
      label: 'Your Guess',
      color: '#ffd54f',
      r: 8,
    });
  }

  if (revealed) {
    gridPoints.push({
      x: treasurePoint[0],
      y: treasurePoint[1],
      label: '👑 TREASURE (−3, 4)',
      color: '#ffd54f',
      r: 9,
    });
  }

  // Path from origin to (-3, 4)
  const pathSegments = revealed
    ? [
        { p1: [0, 0], p2: [-3, 0], color: '#00e5ff', strokeWidth: 4 }, // x walk
        { p1: [-3, 0], p2: [-3, 4], color: '#ff7043', strokeWidth: 4 }, // y walk
      ]
    : [];

  return (
    <div className="phase-container wonder-phase">
      <div className="glass-card phase-card">
        {/* Phase Header */}
        <div className="phase-header">
          <div>
            <span className="phase-tag">PHASE 1 — WONDER</span>
            <h2>The Mystery of the Torn Treasure Map</h2>
          </div>
          <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Sydney, Australia 🇦🇺
          </span>
        </div>

        <div className="wonder-content-grid">
          {/* Visual Interactive Map Grid */}
          <div className="wonder-visual-panel">
            <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#ffd54f' }}>
              Mike's Grandfather's Ancient Grid Map
            </span>

            <div className="interactive-grid-stage">
              <CoordinateGrid
                range={5}
                width={360}
                height={360}
                points={gridPoints}
                segments={pathSegments}
                interactive={!revealed}
                onPlotPoint={handleGridClick}
              />
            </div>

            <div className="wonder-tap-prompt">
              <MapPin size={16} color="#00e5ff" />
              <span>
                {revealed
                  ? 'Path revealed: 3 steps West (−x), then 4 steps North (+y) to (−3, 4)!'
                  : guessPoint
                  ? `You marked: ${formatPoint(guessPoint[0], guessPoint[1])}. Tap "Dig Here" to check!`
                  : 'Tap anywhere on the grid where you think (−3, 4) is hidden!'}
              </span>
            </div>
          </div>

          {/* Wonder Narrative Card */}
          <div className="wonder-narrative-card">
            <div className="mascot-speech-bubble">
              <Mascot mood="thinking" size="medium" />
              <div className="bubble-text">
                <p>
                  "Mike found a torn treasure map in his grandfather's attic in Sydney. It says: <strong>Start in the middle (0, 0), walk to negative three, four, and dig!</strong> Where should Mike dig?"
                </p>
              </div>
            </div>

            <div className="wonder-clue-box">
              <h4 style={{ color: '#ffd54f', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <Compass size={18} />
                <span>The Sailor's Cryptic Instruction:</span>
              </h4>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>
                "Two magical numbers unlock the world: the first walks you left or right across the horizon. The second lifts you straight up into the skies!"
              </p>
            </div>

            <div className="wonder-actions">
              {!revealed ? (
                <button className="btn-reveal-wonder" onClick={handleReveal}>
                  <Sparkles size={18} />
                  <span>Dig Here &amp; Reveal Map Secret!</span>
                </button>
              ) : (
                <button className="btn-next-phase" onClick={onNext}>
                  <span>Follow the Story to London!</span>
                  <ArrowRight size={18} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
