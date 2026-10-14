import React, { useState, useEffect } from 'react';
import { Flame, Zap, Star, ArrowRight } from 'lucide-react';
import WorldMap from '../quiz/WorldMap';
import QuestionRenderer from '../quiz/QuestionRenderer';
import FeedbackOverlay from '../shared/FeedbackOverlay';
import { WORLDS } from '../../data/worlds';
import { buildSession } from '../../generators';
import { calcXP, calcStars } from '../../utils/scoring';
import { narrate, playChime, playBuzz } from '../../utils/audio';
import { correctNarration, incorrectNarration } from '../../utils/narration';

export default function PracticePhase({
  onNext,
  audioEnabled,
  xp,
  setXp,
  streak,
  setStreak,
  maxStreak,
  setMaxStreak,
  worldScores,
  setWorldScores,
  onTransformationSolved,
}) {
  const [sessionQuestions, setSessionQuestions] = useState([]);
  const [currentWorld, setCurrentWorld] = useState(0);
  const [questionIdxInWorld, setQuestionIdxInWorld] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [feedback, setFeedback] = useState(null);

  // Generate 100 questions session once
  useEffect(() => {
    const questions = buildSession();
    setSessionQuestions(questions);
  }, []);

  const worldQuestions = sessionQuestions.slice(currentWorld * 10, (currentWorld + 1) * 10);
  const currentQuestion = worldQuestions[questionIdxInWorld] || worldQuestions[0];
  const worldMeta = WORLDS[currentWorld] || WORLDS[0];

  const handleSelectAnswer = (answer) => {
    if (!currentQuestion) return;
    const isCorrect =
      String(answer).trim().toLowerCase() ===
      String(currentQuestion.correctAnswer).trim().toLowerCase();

    if (isCorrect) {
      playChime();
      const xpEarned = calcXP(attemptCount + 1, 0, streak);
      setXp((prev) => prev + xpEarned);

      const newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > maxStreak) setMaxStreak(newStreak);

      const updatedScores = [...worldScores];
      updatedScores[currentWorld] = (updatedScores[currentWorld] || 0) + 1;
      setWorldScores(updatedScores);

      if (['reflect', 'translate'].includes(currentQuestion.type) && onTransformationSolved) {
        onTransformationSolved();
      }

      narrate(correctNarration(), audioEnabled);
      setFeedback({
        isCorrect: true,
        xpEarned,
        explanation: currentQuestion.explanation,
      });
    } else {
      playBuzz();
      setStreak(0);
      const nextAttempt = attemptCount + 1;
      setAttemptCount(nextAttempt);

      narrate(incorrectNarration(), audioEnabled);
      if (nextAttempt >= 3) {
        setFeedback({
          isCorrect: false,
          xpEarned: 0,
          explanation: currentQuestion.explanation,
        });
      }
    }
  };

  const handleContinueFeedback = () => {
    setFeedback(null);
    setAttemptCount(0);

    if (questionIdxInWorld < worldQuestions.length - 1) {
      setQuestionIdxInWorld((prev) => prev + 1);
    } else {
      // Completed world
      if (currentWorld < 9) {
        setCurrentWorld((prev) => prev + 1);
        setQuestionIdxInWorld(0);
      } else {
        onNext();
      }
    }
  };

  const currentScore = worldScores[currentWorld] || 0;
  const starsEarned = calcStars(currentScore);

  return (
    <div className="phase-container practice-phase">
      <div className="glass-card practice-main-card">
        {/* Top Gamification Bar */}
        <div className="practice-header-bar">
          <div className="world-title-meta">
            <span className="phase-tag">PHASE 4 — PRACTICE</span>
            <h2>{worldMeta.landmark} ({worldMeta.city})</h2>
            <span className="world-focus-label">🎯 {worldMeta.focus}</span>
          </div>

          <div className="stats-badges-cluster">
            {/* XP Badge */}
            <div className="stat-pill xp-pill" title="Total XP">
              <Zap size={18} color="#ffd54f" />
              <span>{xp} XP</span>
            </div>

            {/* Streak Badge */}
            <div className={`stat-pill streak-pill ${streak > 0 ? 'streak-active' : ''}`} title="Current Correct Streak">
              <Flame size={18} color="#ff7043" />
              <span>{streak} Streak</span>
            </div>

            {/* World Question Counter */}
            <div className="stat-pill question-counter-pill">
              <span>Q{questionIdxInWorld + 1} of 10</span>
            </div>
          </div>
        </div>

        {/* 10 Landmark Worlds Scroll Carousel */}
        <WorldMap
          worldScores={worldScores}
          currentWorld={currentWorld}
          onSelectWorld={(wIdx) => {
            setCurrentWorld(wIdx);
            setQuestionIdxInWorld(0);
            setFeedback(null);
            setAttemptCount(0);
          }}
        />

        {/* Main Question Display */}
        <div className="practice-question-stage">
          <QuestionRenderer
            question={currentQuestion}
            onSelectAnswer={handleSelectAnswer}
            attemptCount={attemptCount}
            audioEnabled={audioEnabled}
          />
        </div>

        {/* Feedback Modal Overlay */}
        <FeedbackOverlay
          feedback={feedback}
          onContinue={handleContinueFeedback}
          isLastQuestion={questionIdxInWorld === 9 && currentWorld === 9}
        />

        {/* Finish Practice & Reflect Button */}
        <div className="practice-footer-actions">
          <button className="btn-finish-practice" onClick={onNext}>
            <span>View Reflection &amp; Badges</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
