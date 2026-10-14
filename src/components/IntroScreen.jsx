import React from 'react';

const PHASE_CARDS = [
  {
    id: 'wonder',
    emoji: '🔍',
    title: 'Wonder',
    subtitle: 'The Torn Map Mystery (Sydney)',
  },
  {
    id: 'story',
    emoji: '📖',
    title: 'Story',
    subtitle: 'The Lost Map of Meridian',
  },
  {
    id: 'simulate',
    emoji: '🧪',
    title: 'Simulate',
    subtitle: '3 Interactive Grid Labs',
  },
  {
    id: 'practice',
    emoji: '🎮',
    title: 'Practice',
    subtitle: '100 Procedural Challenges',
  },
  {
    id: 'reflect',
    emoji: '📓',
    title: 'Reflect',
    subtitle: 'Badges & Field Journal',
  },
];

export default function IntroScreen({ onStart, onSelectPhase }) {
  return (
    <div className="intro-screen-layout">
      {/* Top Grade Pill */}
      <div className="grade-badge-pill">
        <span>✨ Grade 8 Math • Global Grid Explorers</span>
      </div>

      {/* Main Title & Subtitle */}
      <h1 className="hero-main-title">Global Grid Explorers — Plotting Points</h1>
      <h2 className="hero-subtitle">Cartesian Coordinates, Transformations &amp; Linear Geometry!</h2>

      {/* Intro Description Box */}
      <div className="hero-description-box">
        <p>
          Stop wandering in the dark and start plotting with precision! Join the Global Grid Explorers Club from London to Tokyo to master coordinates, reflections, translations, vectors, distance, and linear relationships across the globe. 🌍📍
        </p>
      </div>

      {/* 5 Phase Cards Row */}
      <div className="phase-cards-row">
        {PHASE_CARDS.map((card) => (
          <div
            key={card.id}
            className="home-phase-card"
            onClick={() => (onSelectPhase ? onSelectPhase(card.id) : onStart())}
          >
            <div className="phase-card-emoji">{card.emoji}</div>
            <h3 className="phase-card-title">{card.title}</h3>
            <span className="phase-card-subtitle">{card.subtitle}</span>
          </div>
        ))}
      </div>

      {/* Main CTA Button */}
      <button className="btn-begin-journey" onClick={onStart}>
        <span className="rocket-icon">🚀</span>
        <span>Begin Your Journey!</span>
      </button>

      {/* Bottom Feature Tags */}
      <div className="bottom-feature-tags">
        <div className="feature-tag-pill">
          <span>🎯 100 Procedural Questions</span>
        </div>
        <div className="feature-tag-pill">
          <span>🧭 3 Guided Simulation Labs</span>
        </div>
        <div className="feature-tag-pill">
          <span>🏆 8 Explorer Badges &amp; XP Streak</span>
        </div>
      </div>
    </div>
  );
}
