import React, { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, MapPin, Box, Image as ImageIcon, Sparkles, Compass } from 'lucide-react';
import Mascot from '../Mascot';
import CoordinateGrid from '../shared/CoordinateGrid';
import { STORY_PANELS } from '../../data/storyContent';
import { getStoryNarration } from '../../utils/narration';
import { narrate, playClick } from '../../utils/audio';

export default function StoryPhase({ onNext, audioEnabled }) {
  const [panelIndex, setPanelIndex] = useState(0);
  const [viewMode, setViewMode] = useState('image'); // 'image' | 'interactive'
  const panel = STORY_PANELS[panelIndex];

  useEffect(() => {
    narrate(getStoryNarration(panelIndex), audioEnabled);
  }, [panelIndex, audioEnabled]);

  const handleNext = () => {
    playClick();
    if (panelIndex < STORY_PANELS.length - 1) {
      setPanelIndex((prev) => prev + 1);
    } else {
      onNext();
    }
  };

  const handlePrev = () => {
    playClick();
    if (panelIndex > 0) {
      setPanelIndex((prev) => prev - 1);
    }
  };

  // Render geometric visual model for each panel
  const renderPanelModel = () => {
    switch (panel.visualType) {
      case 'worldClub':
        return (
          <div className="story-model-container">
            <svg viewBox="0 0 320 240" width="100%" height="240">
              <ellipse cx="160" cy="120" rx="140" ry="90" fill="none" stroke="#283593" strokeWidth="2" strokeDasharray="5,5" />
              <ellipse cx="160" cy="120" rx="90" ry="60" fill="none" stroke="#3f51b5" strokeWidth="1.5" />
              {/* World Explorers Pins */}
              {[
                { x: 90, y: 80, name: 'London (Sarah)', color: '#00e5ff' },
                { x: 230, y: 160, name: 'Sydney (Mike)', color: '#ffd54f' },
                { x: 170, y: 105, name: 'Cairo (Aisha)', color: '#ff7043' },
                { x: 260, y: 90, name: 'Tokyo (Yuki)', color: '#00e676' },
                { x: 110, y: 165, name: 'Rio (Carlos)', color: '#ff4081' },
              ].map((pin, i) => (
                <g key={i}>
                  <circle cx={pin.x} cy={pin.y} r="8" fill={pin.color} stroke="#ffffff" strokeWidth="2" />
                  <text x={pin.x} y={pin.y - 12} fill="#ffffff" fontSize="11" fontWeight="800" textAnchor="middle">
                    {pin.name}
                  </text>
                </g>
              ))}
            </svg>
          </div>
        );

      case 'hallwayRule':
        return (
          <CoordinateGrid
            range={5}
            width={340}
            height={340}
            points={[{ x: 3, y: 4, label: 'Room (3, 4)', color: '#ffd54f', r: 8 }]}
            segments={[
              { p1: [0, 0], p2: [3, 0], color: '#00e5ff', strokeWidth: 4 },
              { p1: [3, 0], p2: [3, 4], color: '#ff7043', strokeWidth: 4 },
            ]}
          />
        );

      case 'quadrantGrid':
        return (
          <CoordinateGrid
            range={5}
            width={340}
            height={340}
            points={[
              { x: 3, y: 3, label: 'Q I (+,+)', color: '#00e676' },
              { x: -3, y: 3, label: 'Q II (−,+)', color: '#00e5ff' },
              { x: -3, y: -3, label: 'Q III (−,−)', color: '#b388ff' },
              { x: 3, y: -3, label: 'Q IV (+,−)', color: '#ffd54f' },
              { x: 0, y: 0, label: 'Origin (0,0)', color: '#ff4081', r: 8 },
            ]}
          />
        );

      case 'reflectionMirror':
        return (
          <CoordinateGrid
            range={5}
            width={340}
            height={340}
            mirrorAxis="y-axis"
            points={[
              { x: 3, y: 2, label: 'Original (3, 2)', color: '#00e5ff', r: 7 },
              { x: -3, y: 2, label: 'Reflected (−3, 2)', color: '#ff4081', r: 7 },
            ]}
            segments={[
              { p1: [3, 2], p2: [-3, 2], color: 'rgba(255,255,255,0.4)', dashed: true },
            ]}
          />
        );

      case 'translationVector':
        return (
          <CoordinateGrid
            range={6}
            width={340}
            height={340}
            points={[
              { x: -3, y: 3, label: 'Start (−3, 3)', color: '#00e5ff', r: 7 },
              { x: 1, y: 1, label: 'End (1, 1)', color: '#00e676', r: 7 },
            ]}
            vector={{ from: [-3, 3], to: [1, 1], color: '#ffd54f' }}
          />
        );

      case 'treasureFound':
      default:
        return (
          <CoordinateGrid
            range={5}
            width={340}
            height={340}
            points={[
              { x: -3, y: 4, label: '👑 Chest (−3, 4)', color: '#ffd54f', r: 9 },
            ]}
            segments={[
              { p1: [0, 0], p2: [-3, 0], color: '#00e5ff', strokeWidth: 4 },
              { p1: [-3, 0], p2: [-3, 4], color: '#00e676', strokeWidth: 4 },
            ]}
          />
        );
    }
  };

  return (
    <div className="phase-container story-phase">
      <div className="glass-card phase-card">
        {/* Phase Header */}
        <div className="phase-header">
          <div>
            <span className="phase-tag">PHASE 2 — STORY</span>
            <h2>The Lost Map of Meridian</h2>
          </div>

          <div className="panel-dots">
            {STORY_PANELS.map((p, idx) => (
              <button
                key={p.id}
                className={`panel-dot ${idx === panelIndex ? 'active' : ''}`}
                onClick={() => setPanelIndex(idx)}
                title={`Panel ${idx + 1}: ${p.title}`}
              />
            ))}
          </div>
        </div>

        <div className="story-content-wrapper">
          {/* Visual Showcase Card with Image and Toggle */}
          <div className="story-visual-card">
            <div className="story-card-top-bar">
              <div className="story-location-badge">
                <MapPin size={18} />
                <span>{panel.location}</span>
              </div>

              {/* View Toggle (Story Art vs Geometry Model) */}
              <div className="story-view-toggle">
                <button
                  className={`story-toggle-btn ${viewMode === 'image' ? 'active' : ''}`}
                  onClick={() => setViewMode('image')}
                >
                  <ImageIcon size={15} />
                  <span>Story Art</span>
                </button>
                <button
                  className={`story-toggle-btn ${viewMode === 'interactive' ? 'active' : ''}`}
                  onClick={() => setViewMode('interactive')}
                >
                  <Box size={15} />
                  <span>Geometry Model</span>
                </button>
              </div>

              <div className="panel-counter-badge">
                <span>Panel {panelIndex + 1} of {STORY_PANELS.length}</span>
              </div>
            </div>

            {/* Visual Graphic: High-Def Contextual Illustration or Geometry Model */}
            <div className="visual-graphic-container">
              {viewMode === 'image' && panel.image ? (
                <div className="story-image-frame">
                  <img
                    src={panel.image}
                    alt={panel.title}
                    className="story-panel-img"
                  />
                </div>
              ) : (
                <div className="story-geometry-frame">
                  {renderPanelModel()}
                </div>
              )}
            </div>

            {/* Discovery Pedagogical Tip */}
            <div className="story-tip-bar">
              <Compass size={20} color="#ffd54f" />
              <span>{panel.tips}</span>
            </div>
          </div>

          {/* Story Narrative & Dialogue Panel with Increased Font Size */}
          <div className="story-dialogue-panel">
            <div className="story-character-header">
              <Mascot mood={panelIndex === 5 ? 'celebrating' : 'happy'} size="medium" />
              <div>
                <span className="character-name-badge">{panel.character}</span>
                <h3 className="story-panel-title">{panel.title}</h3>
              </div>
            </div>

            <div className="story-narration-box">
              <p className="story-narration-text">"{panel.narration}"</p>
            </div>

            <div className="story-speech-card">
              <p className="dialogue-text">🗣️ <strong>{panel.character}:</strong> "{panel.dialogue}"</p>
            </div>

            {/* Navigation Controls */}
            <div className="story-navigation-footer">
              <button
                className="btn-story-nav prev"
                onClick={handlePrev}
                disabled={panelIndex === 0}
              >
                <ArrowLeft size={20} />
                <span>Previous</span>
              </button>

              <button className="btn-story-nav next" onClick={handleNext}>
                <span>{panelIndex === STORY_PANELS.length - 1 ? 'Enter Simulation Lab! 🧪' : 'Next Panel'}</span>
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
