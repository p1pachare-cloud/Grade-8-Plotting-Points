import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

export default function HintOverlay({ hint1, hint2, explanation, attemptCount = 0 }) {
  const [showManualHint, setShowManualHint] = useState(false);

  const hasHint1 = attemptCount >= 1 || showManualHint;
  const hasHint2 = attemptCount >= 2;

  return (
    <div className="hint-overlay-container">
      {/* Manual hint toggle button if no mistake yet */}
      {attemptCount === 0 && (
        <button
          className="btn-toggle-hint"
          onClick={() => setShowManualHint((prev) => !prev)}
        >
          <HelpCircle size={15} />
          <span>{showManualHint ? 'Hide Hint' : 'Need a Hint?'}</span>
          {showManualHint ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      )}

      {/* Graduated Hints */}
      {hasHint1 && hint1 && (
        <div className="hint-pill-card hint-level-1">
          <span className="hint-badge">💡 Hint 1:</span>
          <p className="hint-text">{hint1}</p>
        </div>
      )}

      {hasHint2 && hint2 && (
        <div className="hint-pill-card hint-level-2">
          <span className="hint-badge">🧭 Hint 2:</span>
          <p className="hint-text">{hint2}</p>
        </div>
      )}
    </div>
  );
}
