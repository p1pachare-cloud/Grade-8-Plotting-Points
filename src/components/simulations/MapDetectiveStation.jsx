import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2, ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import CoordinateGrid from '../shared/CoordinateGrid';
import { formatPoint } from '../../engine/coordMath';
import { playChime, playBuzz, playClick } from '../../utils/audio';

const PINS_ROUND = [
  { id: 'A', name: 'Pin A (Tokyo Tower)', x: 4, y: 3, quadrant: 'Quadrant I' },
  { id: 'B', name: 'Pin B (Greenwich Dome)', x: -3, y: 4, quadrant: 'Quadrant II' },
  { id: 'C', name: 'Pin C (Sydney Bay)', x: -4, y: -2, quadrant: 'Quadrant III' },
  { id: 'D', name: 'Pin D (Giza Pyramid Station)', x: 5, y: -3, quadrant: 'Quadrant IV' },
];

const CARDS_POOL = [
  { id: 'c-A', label: '(4, 3)', targetId: 'A', isDistractor: false },
  { id: 'c-B', label: '(−3, 4)', targetId: 'B', isDistractor: false },
  { id: 'c-C', label: '(−4, −2)', targetId: 'C', isDistractor: false },
  { id: 'c-D', label: '(5, −3)', targetId: 'D', isDistractor: false },
  // Misconception Distractors
  { id: 'd-1', label: '(3, 4)', isDistractor: true, reason: 'Swapped pair (y, x) for Pin A!' },
  { id: 'd-2', label: '(4, −3)', isDistractor: true, reason: 'Sign-flipped distractor for Pin B!' },
  { id: 'd-3', label: '(−3, 5)', isDistractor: true, reason: 'Swapped coordinates for Pin D!' },
];

export default function MapDetectiveStation({ onComplete }) {
  const [matches, setMatches] = useState({}); // { 'A': cardId, ... }
  const [selectedCard, setSelectedCard] = useState(null);
  const [errorBanner, setErrorBanner] = useState(null);
  const [hasError, setHasError] = useState(false);

  const matchedCount = Object.keys(matches).length;
  const isDone = matchedCount === PINS_ROUND.length;

  const handleCardClick = (card) => {
    playClick();
    setSelectedCard(card);
    setErrorBanner(null);
  };

  const handlePinClick = (pin) => {
    if (matches[pin.id]) return; // already matched
    if (!selectedCard) {
      setErrorBanner('Select an ordered pair card below first, then tap the matching pin!');
      return;
    }

    if (selectedCard.isDistractor) {
      playBuzz();
      setHasError(true);
      setErrorBanner(`Alert! "${selectedCard.label}" is a trap card: ${selectedCard.reason}`);
      setSelectedCard(null);
      return;
    }

    if (selectedCard.targetId === pin.id) {
      playChime();
      setMatches((prev) => ({ ...prev, [pin.id]: selectedCard.label }));
      setSelectedCard(null);
      setErrorBanner(null);

      if (matchedCount + 1 === PINS_ROUND.length) {
        try {
          confetti({ particleCount: 70, spread: 70, origin: { y: 0.5 } });
        } catch (e) {}
      }
    } else {
      playBuzz();
      setHasError(true);
      setErrorBanner(`Not quite! Pin ${pin.id} is at ${formatPoint(pin.x, pin.y)}, which doesn't match "${selectedCard.label}". Check x first, then y!`);
      setSelectedCard(null);
    }
  };

  const gridPoints = PINS_ROUND.map((p) => ({
    x: p.x,
    y: p.y,
    label: matches[p.id] ? `${p.id}: ${matches[p.id]}` : `Pin ${p.id}`,
    color: matches[p.id] ? '#00e676' : '#00e5ff',
    r: matches[p.id] ? 8 : 7,
  }));

  return (
    <div className="station-container map-detective-station">
      <div className="station-card glass-card">
        <div className="station-header">
          <div className="station-title-row">
            <span className="station-round-badge">Station B · Pictorial Lab</span>
            <span className="station-instruction">
              Map Detective: Match each landmark pin to its true ordered pair!
            </span>
          </div>
          <span style={{ color: '#00e5ff', fontWeight: 800 }}>
            Matched: {matchedCount} / {PINS_ROUND.length}
          </span>
        </div>

        <div className="station-grid-layout">
          {/* Coordinate Grid with Pins */}
          <div className="station-grid-view">
            <CoordinateGrid
              range={6}
              width={380}
              height={380}
              points={gridPoints}
            />
            <div className="map-detective-legend">
              <span className="detective-hint">💡 Tap any pin name below to verify against your selected card!</span>
            </div>
          </div>

          {/* Cards & Match Trays */}
          <div className="station-controls-view">
            <div className="mission-target-card">
              <span className="mission-title">Detective Case File:</span>
              <p className="mission-goal">
                Beware of trap cards with swapped coordinates (y, x) or flipped signs. Select a card, then match it to the correct pin!
              </p>
            </div>

            {/* Target Pins Row */}
            <div className="detective-pins-list">
              <span className="tray-title">Active Landmark Pins:</span>
              <div className="pins-action-grid">
                {PINS_ROUND.map((pin) => {
                  const isMatched = Boolean(matches[pin.id]);
                  return (
                    <button
                      key={pin.id}
                      className={`pin-target-btn ${isMatched ? 'is-matched' : ''}`}
                      onClick={() => handlePinClick(pin)}
                    >
                      <span className="pin-badge">{pin.id}</span>
                      <div className="pin-info">
                        <span className="pin-title">{pin.name}</span>
                        <span className="pin-status">
                          {isMatched ? `✓ Matched: ${matches[pin.id]}` : 'Click to match card'}
                        </span>
                      </div>
                      {isMatched && <CheckCircle2 size={18} color="#00e676" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Cards Pool */}
            <div className="detective-cards-tray">
              <span className="tray-title">Select Ordered Pair Card:</span>
              <div className="cards-select-row">
                {CARDS_POOL.map((card) => {
                  const isUsed = Object.values(matches).includes(card.label);
                  const isSelected = selectedCard?.id === card.id;

                  return (
                    <button
                      key={card.id}
                      className={`coord-card-btn ${isSelected ? 'selected' : ''} ${isUsed ? 'used' : ''}`}
                      onClick={() => !isUsed && handleCardClick(card)}
                      disabled={isUsed}
                    >
                      {card.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Error / Alert Banner */}
            {errorBanner && (
              <div className="station-feedback-banner error">
                <span>{errorBanner}</span>
              </div>
            )}

            {/* Finish Action */}
            {isDone && (
              <div className="station-finish-row">
                <button
                  className="btn-next-round"
                  onClick={() => onComplete({ perfect: !hasError })}
                >
                  <span>Lab Completed! Advance to Rule Workshop</span>
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
