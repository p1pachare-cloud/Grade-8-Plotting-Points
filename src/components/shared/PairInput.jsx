import React, { useState } from 'react';
import { formatPoint } from '../../engine/coordMath';

export default function PairInput({ onSubmit, defaultX = 0, defaultY = 0 }) {
  const [x, setX] = useState(defaultX);
  const [y, setY] = useState(defaultY);

  const handleAdjust = (axis, delta) => {
    if (axis === 'x') setX((prev) => Math.max(-10, Math.min(10, prev + delta)));
    if (axis === 'y') setY((prev) => Math.max(-10, Math.min(10, prev + delta)));
  };

  const handleToggleSign = (axis) => {
    if (axis === 'x') setX((prev) => -prev);
    if (axis === 'y') setY((prev) => -prev);
  };

  const handleSubmit = () => {
    onSubmit(formatPoint(x, y));
  };

  return (
    <div className="pair-input-container">
      <div className="pair-controls-group">
        {/* X Control */}
        <div className="coord-axis-control">
          <span className="coord-axis-tag x-tag">x-coordinate</span>
          <div className="coord-stepper-row">
            <button className="stepper-btn" onClick={() => handleAdjust('x', -1)}>−1</button>
            <span className="coord-digit x-digit">{x}</span>
            <button className="stepper-btn" onClick={() => handleAdjust('x', 1)}>+1</button>
            <button className="sign-btn" onClick={() => handleToggleSign('x')}>±</button>
          </div>
        </div>

        {/* Y Control */}
        <div className="coord-axis-control">
          <span className="coord-axis-tag y-tag">y-coordinate</span>
          <div className="coord-stepper-row">
            <button className="stepper-btn" onClick={() => handleAdjust('y', -1)}>−1</button>
            <span className="coord-digit y-digit">{y}</span>
            <button className="stepper-btn" onClick={() => handleAdjust('y', 1)}>+1</button>
            <button className="sign-btn" onClick={() => handleToggleSign('y')}>±</button>
          </div>
        </div>
      </div>

      <div className="pair-preview-row">
        <span className="pair-preview-label">Ordered Pair:</span>
        <span className="pair-preview-value">{formatPoint(x, y)}</span>
        <button className="btn-pair-submit" onClick={handleSubmit}>
          Confirm Point
        </button>
      </div>
    </div>
  );
}
