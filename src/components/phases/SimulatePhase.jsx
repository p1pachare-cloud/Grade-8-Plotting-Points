import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { STATIONS } from '../../data/stationContent';
import GridNavigatorStation from '../simulations/GridNavigatorStation';
import MapDetectiveStation from '../simulations/MapDetectiveStation';
import RuleWorkshopStation from '../simulations/RuleWorkshopStation';
import Mascot from '../Mascot';
import { stationLearnNarration } from '../../utils/narration';
import { narrate, playClick } from '../../utils/audio';

export default function SimulatePhase({
  onNext,
  audioEnabled,
  completedStations = [false, false, false],
  setCompletedStations,
  onSimulationsComplete,
}) {
  const [stationIdx, setStationIdx] = useState(0);

  const handleStationComplete = (index) => {
    const updated = [...completedStations];
    updated[index] = true;
    if (setCompletedStations) setCompletedStations(updated);

    if (index < 2) {
      setStationIdx(index + 1);
      narrate(stationLearnNarration(index + 1), audioEnabled);
    } else {
      try {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.5 },
        });
      } catch (e) {}
      if (onSimulationsComplete) onSimulationsComplete();
    }
  };

  const allDone = completedStations.slice(0, 3).every(Boolean);

  return (
    <div className="phase-container simulate-phase-curious">
      <div className="glass-card simulate-main-card">
        {/* Phase Header */}
        <div className="simulate-phase-top-bar">
          <div className="simulate-title-group">
            <span className="phase-tag">PHASE 3 — SIMULATE</span>
            <h2 className="simulate-main-title">The Coordinate Engineering Laboratory</h2>
            <p className="simulate-tagline">
              Master the 3 core coordinate discoveries: Concrete Step Navigation, Pictorial Map Radar, and Abstract Transformation Rules!
            </p>
          </div>

          {/* 3 Stations Hub Tabs */}
          <div className="simulate-stations-hub">
            {STATIONS.map((st, i) => {
              const isActive = i === stationIdx;
              const isDone = completedStations[i];
              return (
                <div
                  key={st.id}
                  className={`station-hub-card ${isActive ? 'is-active-station' : ''} ${isDone ? 'is-station-done' : ''}`}
                  onClick={() => {
                    playClick();
                    setStationIdx(i);
                    narrate(stationLearnNarration(i), audioEnabled);
                  }}
                >
                  <div className="station-card-icon-row">
                    <span className="station-icon-badge">{st.icon}</span>
                    <span className="station-tag-label">{st.tag}</span>
                    {isDone && <CheckCircle size={16} className="done-check-icon" />}
                  </div>
                  <h4 className="station-hub-name">{st.name}</h4>
                  <p className="station-hub-desc">{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Active Station Stage */}
        <div className="simulation-active-stage">
          {stationIdx === 0 && (
            <GridNavigatorStation
              onComplete={() => handleStationComplete(0)}
            />
          )}

          {stationIdx === 1 && (
            <MapDetectiveStation
              onComplete={() => handleStationComplete(1)}
            />
          )}

          {stationIdx === 2 && (
            <RuleWorkshopStation
              onComplete={() => handleStationComplete(2)}
            />
          )}
        </div>

        {/* Bottom Hub Actions */}
        <div className="simulate-bottom-actions">
          <button className="btn-jump-practice" onClick={onNext}>
            <span>{allDone ? 'All Labs Mastered! Launch Practice 🚀' : 'Advance to Practice Phase'}</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
