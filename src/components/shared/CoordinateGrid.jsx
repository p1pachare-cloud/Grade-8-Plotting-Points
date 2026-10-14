import React, { useState, useRef } from 'react';
import { formatPoint } from '../../engine/coordMath';

export default function CoordinateGrid({
  range = 5,
  width = 380,
  height = 380,
  points = [],             // [{ x, y, label, color, r }]
  segments = [],           // [{ p1: [x1, y1], p2: [x2, y2], color, dashed }]
  polygon = null,          // [[x1, y1], [x2, y2], ...]
  vector = null,           // { from: [x1, y1], to: [x2, y2], color, label }
  staircase = null,        // { p1: [x1, y1], p2: [x2, y2], dx, dy }
  mirrorAxis = null,       // 'x-axis' | 'y-axis'
  interactive = false,     // enables click/tap to plot
  selectedPoint = null,    // [x, y]
  onPlotPoint = null,      // (x, y) => void
  showQuadrantTints = true,
  className = '',
}) {
  const [hoverCoord, setHoverCoord] = useState(null);
  const svgRef = useRef(null);

  const padding = 34;
  const graphSize = 400;
  const innerSize = graphSize - padding * 2;
  const origin = graphSize / 2;
  const stepPx = innerSize / (range * 2);

  // Convert math coordinate (x, y) to SVG pixel (px, py)
  const toPx = (x, y) => ({
    x: origin + x * stepPx,
    y: origin - y * stepPx,
  });

  // Convert SVG pixel to math coordinate (x, y) rounded to nearest integer
  const toMathCoord = (clientX, clientY) => {
    if (!svgRef.current) return null;
    const rect = svgRef.current.getBoundingClientRect();
    const scale = graphSize / rect.width;
    const svgX = (clientX - rect.left) * scale;
    const svgY = (clientY - rect.top) * scale;

    const rawX = (svgX - origin) / stepPx;
    const rawY = (origin - svgY) / stepPx;

    const snappedX = Math.round(rawX);
    const snappedY = Math.round(rawY);

    if (Math.abs(snappedX) > range || Math.abs(snappedY) > range) return null;
    return [snappedX, snappedY];
  };

  const handlePointerMove = (e) => {
    const pt = toMathCoord(e.clientX, e.clientY);
    setHoverCoord(pt);
  };

  const handlePointerLeave = () => {
    setHoverCoord(null);
  };

  const handleClick = (e) => {
    if (!interactive || !onPlotPoint) return;
    const pt = toMathCoord(e.clientX, e.clientY);
    if (pt) {
      onPlotPoint(pt[0], pt[1]);
    }
  };

  // Generate tick marks
  const ticks = [];
  for (let i = -range; i <= range; i++) {
    if (i !== 0) ticks.push(i);
  }

  return (
    <div className={`coordinate-grid-container ${className}`} style={{ maxWidth: width }}>
      <svg
        ref={svgRef}
        viewBox={`0 0 ${graphSize} ${graphSize}`}
        className={`coordinate-grid-svg ${interactive ? 'is-interactive' : ''}`}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
        style={{ width: '100%', height: 'auto', touchAction: 'none' }}
      >
        <defs>
          <radialGradient id="gridOriginGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffd54f" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#ffd54f" stopOpacity="0" />
          </radialGradient>
          <filter id="pointGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <marker
            id="vectorArrow"
            viewBox="0 0 10 10"
            refX="6"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#00e5ff" />
          </marker>
        </defs>

        {/* Quadrant Tints */}
        {showQuadrantTints && (
          <g className="quadrant-tints" opacity="0.12">
            {/* Q1: Top-Right (Green) */}
            <rect x={origin} y={padding} width={origin - padding} height={origin - padding} fill="#00e676" />
            {/* Q2: Top-Left (Blue) */}
            <rect x={padding} y={padding} width={origin - padding} height={origin - padding} fill="#00e5ff" />
            {/* Q3: Bottom-Left (Purple) */}
            <rect x={padding} y={origin} width={origin - padding} height={origin - padding} fill="#b388ff" />
            {/* Q4: Bottom-Right (Orange/Gold) */}
            <rect x={origin} y={origin} width={origin - padding} height={origin - padding} fill="#ffd54f" />
          </g>
        )}

        {/* Quadrant Watermark Labels */}
        <text x={graphSize - padding - 28} y={padding + 28} fill="rgba(255,255,255,0.18)" fontSize="18" fontWeight="800" textAnchor="middle">Q I</text>
        <text x={padding + 28} y={padding + 28} fill="rgba(255,255,255,0.18)" fontSize="18" fontWeight="800" textAnchor="middle">Q II</text>
        <text x={padding + 28} y={graphSize - padding - 18} fill="rgba(255,255,255,0.18)" fontSize="18" fontWeight="800" textAnchor="middle">Q III</text>
        <text x={graphSize - padding - 28} y={graphSize - padding - 18} fill="rgba(255,255,255,0.18)" fontSize="18" fontWeight="800" textAnchor="middle">Q IV</text>

        {/* Grid Lines */}
        <g className="grid-lines" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1">
          {ticks.map((t) => {
            const p = toPx(t, t);
            return (
              <React.Fragment key={t}>
                {/* Vertical grid line */}
                <line x1={p.x} y1={padding} x2={p.x} y2={graphSize - padding} />
                {/* Horizontal grid line */}
                <line x1={padding} y1={p.y} x2={graphSize - padding} y2={p.y} />
              </React.Fragment>
            );
          })}
        </g>

        {/* Mirror Axis Highlight (if active) */}
        {mirrorAxis === 'x-axis' && (
          <line
            x1={padding - 10}
            y1={origin}
            x2={graphSize - padding + 10}
            y2={origin}
            stroke="#ff4081"
            strokeWidth="3.5"
            strokeDasharray="6,4"
          />
        )}
        {mirrorAxis === 'y-axis' && (
          <line
            x1={origin}
            y1={padding - 10}
            x2={origin}
            y2={graphSize - padding + 10}
            stroke="#ff4081"
            strokeWidth="3.5"
            strokeDasharray="6,4"
          />
        )}

        {/* Main Axes */}
        <g className="main-axes" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round">
          {/* X Axis */}
          <line x1={padding - 12} y1={origin} x2={graphSize - padding + 12} y2={origin} />
          {/* Y Axis */}
          <line x1={origin} y1={graphSize - padding + 12} x2={origin} y2={padding - 12} />
        </g>

        {/* Axis Labels */}
        <text x={graphSize - padding + 16} y={origin + 5} fill="#00e5ff" fontSize="16" fontWeight="900" textAnchor="start">x</text>
        <text x={origin} y={padding - 18} fill="#ffd54f" fontSize="16" fontWeight="900" textAnchor="middle">y</text>

        {/* Axis Tick Marks & Numbers */}
        <g className="axis-ticks" fill="rgba(255,255,255,0.7)" fontSize="11" fontFamily="var(--font-body)" fontWeight="700">
          {ticks.map((t) => {
            const p = toPx(t, t);
            const showNum = range <= 6 || Math.abs(t) % 2 === 0;
            return (
              <React.Fragment key={t}>
                {/* X axis tick */}
                <line x1={p.x} y1={origin - 4} x2={p.x} y2={origin + 4} stroke="#ffffff" strokeWidth="1.5" />
                {showNum && (
                  <text x={p.x} y={origin + 16} textAnchor="middle">
                    {t}
                  </text>
                )}
                {/* Y axis tick */}
                <line x1={origin - 4} y1={p.y} x2={origin + 4} y2={p.y} stroke="#ffffff" strokeWidth="1.5" />
                {showNum && (
                  <text x={origin - 8} y={p.y + 4} textAnchor="end">
                    {t}
                  </text>
                )}
              </React.Fragment>
            );
          })}
          {/* Origin (0,0) */}
          <text x={origin - 8} y={origin + 14} fill="#ffd54f" fontWeight="800">0</text>
        </g>

        {/* Polygon Shape (if provided) */}
        {polygon && polygon.length > 2 && (
          <polygon
            points={polygon.map(([px, py]) => `${toPx(px, py).x},${toPx(px, py).y}`).join(' ')}
            fill="rgba(0, 229, 255, 0.22)"
            stroke="#00e5ff"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        )}

        {/* Staircase Triangle for Pythagorean Distance */}
        {staircase && (
          <g className="pythagoras-staircase">
            {/* Horizontal Leg */}
            <line
              x1={toPx(staircase.p1[0], staircase.p1[1]).x}
              y1={toPx(staircase.p1[0], staircase.p1[1]).y}
              x2={toPx(staircase.p2[0], staircase.p1[1]).x}
              y2={toPx(staircase.p1[0], staircase.p1[1]).y}
              stroke="#00e5ff"
              strokeWidth="2.5"
              strokeDasharray="4,3"
            />
            {/* Vertical Leg */}
            <line
              x1={toPx(staircase.p2[0], staircase.p1[1]).x}
              y1={toPx(staircase.p1[0], staircase.p1[1]).y}
              x2={toPx(staircase.p2[0], staircase.p2[1]).x}
              y2={toPx(staircase.p2[0], staircase.p2[1]).y}
              stroke="#ff7043"
              strokeWidth="2.5"
              strokeDasharray="4,3"
            />
            {/* Hypotenuse */}
            <line
              x1={toPx(staircase.p1[0], staircase.p1[1]).x}
              y1={toPx(staircase.p1[0], staircase.p1[1]).y}
              x2={toPx(staircase.p2[0], staircase.p2[1]).x}
              y2={toPx(staircase.p2[0], staircase.p2[1]).y}
              stroke="#ffd54f"
              strokeWidth="3.5"
            />
            {/* Right Angle Symbol */}
            <rect
              x={toPx(staircase.p2[0], staircase.p1[1]).x - (staircase.p2[0] > staircase.p1[0] ? 12 : 0)}
              y={toPx(staircase.p2[0], staircase.p1[1]).y - (staircase.p2[1] > staircase.p1[1] ? 12 : 0)}
              width="12"
              height="12"
              fill="none"
              stroke="rgba(255,255,255,0.6)"
              strokeWidth="1.5"
            />
          </g>
        )}

        {/* Line Segments */}
        {segments.map((seg, idx) => {
          const p1 = toPx(seg.p1[0], seg.p1[1]);
          const p2 = toPx(seg.p2[0], seg.p2[1]);
          return (
            <line
              key={idx}
              x1={p1.x}
              y1={p1.y}
              x2={p2.x}
              y2={p2.y}
              stroke={seg.color || '#ffd54f'}
              strokeWidth={seg.strokeWidth || 3}
              strokeDasharray={seg.dashed ? '5,4' : 'none'}
            />
          );
        })}

        {/* Vector Arrow */}
        {vector && (
          <line
            x1={toPx(vector.from[0], vector.from[1]).x}
            y1={toPx(vector.from[0], vector.from[1]).y}
            x2={toPx(vector.to[0], vector.to[1]).x}
            y2={toPx(vector.to[0], vector.to[1]).y}
            stroke={vector.color || '#00e5ff'}
            strokeWidth="3"
            markerEnd="url(#vectorArrow)"
          />
        )}

        {/* Plotted Points */}
        {points.map((pt, idx) => {
          const p = toPx(pt.x, pt.y);
          const color = pt.color || '#00e5ff';
          const r = pt.r || 6.5;

          return (
            <g key={idx} className="coordinate-plotted-point" filter="url(#pointGlow)">
              {/* Outer pulsing ring */}
              <circle cx={p.x} cy={p.y} r={r + 4} fill={color} opacity="0.35" />
              {/* Inner core */}
              <circle cx={p.x} cy={p.y} r={r} fill={color} stroke="#ffffff" strokeWidth="2" />
              {/* Label */}
              {pt.label && (
                <text
                  x={p.x + (pt.x >= 0 ? 12 : -12)}
                  y={p.y - 10}
                  fill="#ffffff"
                  fontSize="13"
                  fontWeight="800"
                  textAnchor={pt.x >= 0 ? 'start' : 'end'}
                  filter="drop-shadow(0 2px 4px rgba(0,0,0,0.8))"
                >
                  {pt.label} {pt.showCoords ? formatPoint(pt.x, pt.y) : ''}
                </text>
              )}
            </g>
          );
        })}

        {/* User Selected / Tapped Point */}
        {selectedPoint && (
          <g className="user-selected-point" filter="url(#pointGlow)">
            <circle cx={toPx(selectedPoint[0], selectedPoint[1]).x} cy={toPx(selectedPoint[0], selectedPoint[1]).y} r="12" fill="none" stroke="#ffd54f" strokeWidth="2.5" strokeDasharray="3,3" />
            <circle cx={toPx(selectedPoint[0], selectedPoint[1]).x} cy={toPx(selectedPoint[0], selectedPoint[1]).y} r="7" fill="#ffd54f" stroke="#ffffff" strokeWidth="2" />
            <text
              x={toPx(selectedPoint[0], selectedPoint[1]).x}
              y={toPx(selectedPoint[0], selectedPoint[1]).y - 16}
              fill="#ffd54f"
              fontSize="13"
              fontWeight="900"
              textAnchor="middle"
            >
              {formatPoint(selectedPoint[0], selectedPoint[1])}
            </text>
          </g>
        )}

        {/* Hover Coordinate Cursor Indicator */}
        {hoverCoord && (
          <g className="hover-point-indicator" pointerEvents="none">
            <circle
              cx={toPx(hoverCoord[0], hoverCoord[1]).x}
              cy={toPx(hoverCoord[0], hoverCoord[1]).y}
              r="5"
              fill="rgba(255, 255, 255, 0.75)"
              stroke="#00e5ff"
              strokeWidth="2"
            />
            <rect
              x={toPx(hoverCoord[0], hoverCoord[1]).x - 28}
              y={toPx(hoverCoord[0], hoverCoord[1]).y - 32}
              width="56"
              height="22"
              rx="6"
              fill="rgba(10, 10, 46, 0.9)"
              stroke="rgba(0, 229, 255, 0.5)"
              strokeWidth="1"
            />
            <text
              x={toPx(hoverCoord[0], hoverCoord[1]).x}
              y={toPx(hoverCoord[0], hoverCoord[1]).y - 17}
              fill="#00e5ff"
              fontSize="11"
              fontWeight="800"
              textAnchor="middle"
            >
              {formatPoint(hoverCoord[0], hoverCoord[1])}
            </text>
          </g>
        )}
      </svg>

      {/* Tap-to-plot hint on mobile/touch */}
      {interactive && (
        <div className="grid-interactive-hint">
          <span>📍 Tap or click grid intersections to plot</span>
        </div>
      )}
    </div>
  );
}
