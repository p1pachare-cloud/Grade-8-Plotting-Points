import React, { useState, useEffect } from 'react';
import { Award, Sparkles, CheckCircle2, RotateCcw, Compass, Share2 } from 'lucide-react';
import Mascot from '../Mascot';
import { BADGES } from '../../utils/badgeEngine';
import { getExplorerTitle } from '../../utils/scoring';
import { reflectNarration } from '../../utils/narration';
import { narrate, playChime, playClick } from '../../utils/audio';

export default function ReflectPhase({
  onRestart,
  audioEnabled,
  xp,
  worldScores = [],
  unlockedBadges = [],
}) {
  const [journalText, setJournalText] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    narrate(reflectNarration(), audioEnabled);
  }, [audioEnabled]);

  const handleSaveJournal = () => {
    playChime();
    setSaved(true);
  };

  const totalCorrect = worldScores.reduce((sum, ws) => sum + (ws || 0), 0);
  const explorerTitle = getExplorerTitle(xp);

  return (
    <div className="phase-container reflect-phase">
      <div className="glass-card phase-card">
        {/* Phase Header */}
        <div className="phase-header">
          <div>
            <span className="phase-tag">PHASE 5 — REFLECT</span>
            <h2>Lesson Completion &amp; Navigator's Field Log</h2>
          </div>
          <span style={{ color: '#ffd54f', fontWeight: 800 }}>
            Global Grid Network Restored! 🌍📍
          </span>
        </div>

        {/* Certificate Card */}
        <div className="completion-certificate-card glass-card">
          <div className="cert-header">
            <Mascot mood="celebrating" size="large" />
            <div>
              <span className="phase-tag" style={{ background: 'rgba(255,193,7,0.2)', color: '#ffd54f' }}>
                {explorerTitle}
              </span>
              <h1 className="cert-title">Certified Global Grid Explorer!</h1>
              <p className="cert-subtitle">Plotting Points &amp; Coordinate Geometry — Grade 8 Mathematics</p>
            </div>
          </div>

          <div className="cert-stats-row">
            <div className="cert-stat-box">
              <span className="stat-value">{xp}</span>
              <span className="stat-label">Total XP Earned</span>
            </div>
            <div className="cert-stat-box">
              <span className="stat-value">{totalCorrect}/100</span>
              <span className="stat-label">Questions Correct</span>
            </div>
            <div className="cert-stat-box">
              <span className="stat-value">{unlockedBadges.length}/{BADGES.length}</span>
              <span className="stat-label">Badges Unlocked</span>
            </div>
          </div>

          {/* Badges Panel */}
          <div className="badges-grid-container">
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', fontSize: '1.3rem', marginBottom: 12 }}>
              🏅 Explorer Achievement Badges
            </h3>
            <div className="badges-flex-row">
              {BADGES.map((badge) => {
                const isUnlocked = unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`badge-chip-card ${isUnlocked ? 'badge-unlocked' : 'badge-locked'}`}
                    title={badge.description}
                  >
                    <span className="badge-chip-icon">{badge.icon}</span>
                    <span className="badge-chip-name">{badge.title}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Reflection Journal Prompt */}
          <div className="reflection-journal-box">
            <h3 style={{ fontFamily: 'var(--font-display)', color: '#ffd54f', fontSize: '1.25rem', marginBottom: 8 }}>
              📓 Navigator's Engineering Journal
            </h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: 12 }}>
              "Describe one coordinate discovery you mastered today (walking x before y, 4 quadrants, reflection over axes, translation vectors, or Pythagorean distance). Explain how coordinates power real-world GPS, maps, or video games!"
            </p>

            <textarea
              className="journal-textarea"
              rows={4}
              placeholder="Record your field observations here..."
              value={journalText}
              onChange={(e) => setJournalText(e.target.value)}
            />

            <div className="journal-actions-row">
              <button className="btn-save-journal" onClick={handleSaveJournal}>
                <CheckCircle2 size={16} />
                <span>{saved ? 'Saved to Field Log! ✓' : 'Save Field Journal'}</span>
              </button>
            </div>
          </div>

          {/* Footer Reset & Restart */}
          <div className="cert-footer-row">
            <button className="btn-restart-lesson" onClick={onRestart}>
              <RotateCcw size={18} />
              <span>Restart Expedition</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
