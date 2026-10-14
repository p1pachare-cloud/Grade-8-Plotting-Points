import React from 'react';
import { Star, Lock, MapPin } from 'lucide-react';
import { WORLDS } from '../../data/worlds';
import { calcStars, canUnlockWorld } from '../../utils/scoring';

export default function WorldMap({ worldScores = [], currentWorld = 0, onSelectWorld }) {
  return (
    <div className="world-map-wrapper">
      <div className="world-map-header">
        <div className="map-header-title">
          <MapPin size={20} color="#00e5ff" />
          <h3>Global Landmark Expedition (10 Worlds)</h3>
        </div>
        <span className="world-progress-pill">
          World {currentWorld + 1} of 10
        </span>
      </div>

      <div className="world-scroll-container">
        {WORLDS.map((world, idx) => {
          const score = worldScores[idx];
          const stars = score !== null && score !== undefined ? calcStars(score) : 0;
          const isUnlocked = idx === 0 || canUnlockWorld(worldScores[idx - 1]);
          const isActive = idx === currentWorld;

          return (
            <div
              key={world.id}
              className={`world-card-chip ${isActive ? 'active-world' : ''} ${isUnlocked ? 'unlocked' : 'locked'}`}
              onClick={() => isUnlocked && onSelectWorld(idx)}
              title={isUnlocked ? `World ${idx + 1}: ${world.landmark}` : 'Pass previous world with ≥6/10 to unlock'}
            >
              <div className="world-num-badge">
                <span>{world.flag} W{idx + 1}</span>
              </div>

              <div className="world-landmark-title">{world.landmark}</div>
              <div className="world-country-name">{world.city}, {world.country}</div>

              {isUnlocked ? (
                <div className="world-stars-row">
                  {Array.from({ length: 3 }).map((_, s) => (
                    <Star
                      key={s}
                      size={14}
                      className={s < stars ? 'star-filled' : 'star-empty'}
                    />
                  ))}
                  {score !== null && score !== undefined && (
                    <span className="world-score-text">
                      {score}/10
                    </span>
                  )}
                </div>
              ) : (
                <div className="world-lock-icon">
                  <Lock size={14} color="rgba(255,255,255,0.4)" />
                  <span className="lock-label">Score ≥6 to unlock</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
