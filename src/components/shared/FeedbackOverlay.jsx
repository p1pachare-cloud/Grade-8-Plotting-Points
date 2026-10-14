import React from 'react';
import { CheckCircle2, XCircle, ArrowRight, Sparkles } from 'lucide-react';
import Mascot from '../Mascot';

export default function FeedbackOverlay({
  feedback,
  onContinue,
  isLastQuestion = false,
}) {
  if (!feedback) return null;

  const { isCorrect, xpEarned = 0, explanation = '' } = feedback;

  return (
    <div className="feedback-overlay-backdrop">
      <div className={`feedback-modal-card glass-card ${isCorrect ? 'correct-border' : 'incorrect-border'}`}>
        <div className="feedback-modal-header">
          <Mascot mood={isCorrect ? 'celebrating' : 'thinking'} size="medium" />
          <div className="feedback-title-group">
            {isCorrect ? (
              <div className="correct-title-row">
                <CheckCircle2 size={24} color="#00e676" />
                <h3 className="feedback-heading correct">Magnificent!</h3>
                {xpEarned > 0 && (
                  <span className="xp-bubble">
                    <Sparkles size={14} /> +{xpEarned} XP
                  </span>
                )}
              </div>
            ) : (
              <div className="incorrect-title-row">
                <XCircle size={24} color="#ef5350" />
                <h3 className="feedback-heading incorrect">Let's Study The Path!</h3>
              </div>
            )}
          </div>
        </div>

        {explanation && (
          <div className="feedback-explanation-box">
            <h4 className="explanation-title">📐 Coordinate Breakdown:</h4>
            <p className="explanation-text">{explanation}</p>
          </div>
        )}

        <div className="feedback-modal-footer">
          <button className="btn-continue-feedback" onClick={onContinue}>
            <span>{isLastQuestion ? 'Complete World 🏆' : 'Continue 🚀'}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
