import React, { useState, useEffect } from 'react';
import { Volume2, CheckCircle2 } from 'lucide-react';
import CoordinateGrid from '../shared/CoordinateGrid';
import HintOverlay from './HintOverlay';
import NumberPad from '../shared/NumberPad';
import { formatPoint } from '../../engine/coordMath';
import { narrate, playClick } from '../../utils/audio';
import { questionNarration } from '../../utils/narration';

export default function QuestionRenderer({
  question,
  onSelectAnswer,
  attemptCount = 0,
  audioEnabled = true,
}) {
  const [selectedOption, setSelectedOption] = useState(null);
  const [tappedPoint, setTappedPoint] = useState(null);

  useEffect(() => {
    setSelectedOption(null);
    setTappedPoint(null);
  }, [question?.id]);

  if (!question) return null;

  const handleOptionClick = (opt) => {
    playClick();
    setSelectedOption(opt);
    onSelectAnswer(opt);
  };

  const handleGridPlot = (x, y) => {
    playClick();
    setTappedPoint([x, y]);
  };

  const handleConfirmPlot = () => {
    if (!tappedPoint) return;
    const plottedStr = formatPoint(tappedPoint[0], tappedPoint[1]);
    onSelectAnswer(plottedStr);
  };

  const handleListen = () => {
    narrate(questionNarration(question), true);
  };

  // Build grid visual data if relevant
  const range = question.gridRange || (question.visual?.range) || 6;
  const isInteractivePlot = question.interactivePlot || question.type === 'plot_point';

  let visualPoints = [];
  let visualSegments = [];
  let visualStaircase = null;
  let visualVector = null;
  let visualMirrorAxis = null;
  let visualPolygon = null;

  if (question.visual) {
    const v = question.visual;
    if (v.points) {
      visualPoints = v.points;
    }
    if (v.kind === 'grid_pythagoras') {
      visualStaircase = { p1: v.p1, p2: v.p2, dx: v.dx, dy: v.dy };
      visualPoints = [
        { x: v.p1[0], y: v.p1[1], label: 'A', color: '#00e5ff' },
        { x: v.p2[0], y: v.p2[1], label: 'B', color: '#ffd54f' },
      ];
    } else if (v.kind === 'grid_segment') {
      visualSegments = [{ p1: v.p1, p2: v.p2, color: '#ffd54f' }];
      visualPoints = [
        { x: v.p1[0], y: v.p1[1], label: 'A', color: '#00e5ff' },
        { x: v.p2[0], y: v.p2[1], label: 'B', color: '#ffd54f' },
      ];
    } else if (v.kind === 'grid_transformation') {
      visualPoints = [
        { x: v.original[0], y: v.original[1], label: 'Original', color: '#00e5ff' },
      ];
      visualMirrorAxis = v.axis;
    } else if (v.kind === 'grid_translation') {
      visualPoints = [
        { x: v.original[0], y: v.original[1], label: 'Start', color: '#00e5ff' },
      ];
      visualVector = { from: v.original, to: v.image, color: '#ffd54f' };
    } else if (v.kind === 'grid_midpoint') {
      visualPoints = [
        { x: v.p1[0], y: v.p1[1], label: 'A', color: '#00e5ff' },
        { x: v.p2[0], y: v.p2[1], label: 'B', color: '#00e5ff' },
      ];
      visualSegments = [{ p1: v.p1, p2: v.p2, color: 'rgba(255,255,255,0.4)', dashed: true }];
    } else if (v.kind === 'grid_polygon') {
      visualPolygon = v.vertices;
      visualPoints = v.vertices.map((vt, i) => ({
        x: vt[0],
        y: vt[1],
        label: String.fromCharCode(65 + i),
        color: '#00e5ff',
      }));
    }
  }

  const hasVisualGrid = Boolean(question.visual || isInteractivePlot);

  return (
    <div className="question-renderer-card glass-card">
      {/* Top Header */}
      <div className="question-top-bar">
        <div className="question-type-badge">
          <span>Focus: {question.type?.toUpperCase().replace(/_/g, ' ')}</span>
        </div>

        <button className="listen-btn" onClick={handleListen} title="Listen to question narration">
          <Volume2 size={16} />
          <span>Listen</span>
        </button>
      </div>

      {/* Main Question Text */}
      <h3 className="question-text-title">{question.questionText}</h3>

      {/* Visual Coordinate Grid Scaffold */}
      {hasVisualGrid && (
        <div className="question-visual-scaffold">
          <CoordinateGrid
            range={range}
            width={340}
            height={340}
            points={visualPoints}
            segments={visualSegments}
            staircase={visualStaircase}
            vector={visualVector}
            polygon={visualPolygon}
            mirrorAxis={visualMirrorAxis}
            interactive={isInteractivePlot}
            selectedPoint={tappedPoint}
            onPlotPoint={handleGridPlot}
          />

          {isInteractivePlot && (
            <div className="interactive-plot-action-row">
              <span className="selected-plot-label">
                Tapped Location: {tappedPoint ? formatPoint(tappedPoint[0], tappedPoint[1]) : 'None yet'}
              </span>
              <button
                className="btn-confirm-plotted-point"
                onClick={handleConfirmPlot}
                disabled={!tappedPoint}
              >
                <CheckCircle2 size={16} />
                <span>Confirm This Point</span>
              </button>
            </div>
          )}
        </div>
      )}

      {/* Format-specific answer controls */}
      {question.format === 'numeric' ? (
        <NumberPad onSubmit={(val) => onSelectAnswer(val)} unit={question.unit} />
      ) : (
        <div className="mcq-options-grid">
          {question.options &&
            question.options.map((option, idx) => {
              const isSelected = selectedOption === option;
              return (
                <button
                  key={idx}
                  className={`mcq-option-btn ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleOptionClick(option)}
                >
                  <span className="option-letter">{String.fromCharCode(65 + idx)}.</span>
                  <span className="option-text">{String(option)}</span>
                </button>
              );
            })}
        </div>
      )}

      {/* Graduated Hints */}
      <HintOverlay
        hint1={question.hint1}
        hint2={question.hint2}
        explanation={question.explanation}
        attemptCount={attemptCount}
      />
    </div>
  );
}
