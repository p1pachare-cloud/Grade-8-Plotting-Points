import React from 'react';

export default function Mascot({ mood = 'idle', size = 'medium', className = '' }) {
  const sizePx = size === 'large' ? 120 : size === 'medium' ? 80 : 50;

  return (
    <div
      className={`mascot-robot mascot-mood-${mood} ${className}`}
      style={{ width: sizePx, height: sizePx }}
      title={`Gridy the Explorer (${mood})`}
    >
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gridyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00e5ff" />
            <stop offset="50%" stopColor="#2979ff" />
            <stop offset="100%" stopColor="#7c4dff" />
          </linearGradient>
          <linearGradient id="needleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ff5252" />
            <stop offset="100%" stopColor="#ffd54f" />
          </linearGradient>
          <filter id="gridyGlow">
            <feGaussianBlur stdDeviation="3.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Backpack of Map Pins */}
        <rect x="22" y="24" width="56" height="52" rx="14" fill="#1a144b" stroke="#7c4dff" strokeWidth="2" />
        <circle cx="28" cy="22" r="3.5" fill="#ff5252" />
        <circle cx="36" cy="18" r="3" fill="#ffd54f" />
        <circle cx="64" cy="18" r="3" fill="#00e676" />
        <circle cx="72" cy="22" r="3.5" fill="#00e5ff" />

        {/* Compass Needle / Antenna */}
        <line x1="50" y1="18" x2="50" y2="4" stroke="#ffd54f" strokeWidth="3" strokeLinecap="round" />
        <polygon points="50,2 46,10 54,10" fill="url(#needleGrad)" filter="url(#gridyGlow)" />

        {/* Robot Head / Compass Dial Outer Ring */}
        <circle
          cx="50"
          cy="52"
          r="36"
          fill="url(#gridyGrad)"
          filter="url(#gridyGlow)"
          stroke="#ffffff"
          strokeWidth="2.5"
        />

        {/* Compass Cardinal Marks */}
        <line x1="50" y1="20" x2="50" y2="25" stroke="#ffd54f" strokeWidth="2" />
        <line x1="50" y1="79" x2="50" y2="84" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
        <line x1="18" y1="52" x2="23" y2="52" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />
        <line x1="77" y1="52" x2="82" y2="52" stroke="rgba(255,255,255,0.7)" strokeWidth="2" />

        {/* Visor Screen with subtle coordinate crosshairs */}
        <ellipse cx="50" cy="52" rx="26" ry="19" fill="#070624" stroke="#00e5ff" strokeWidth="1.5" />
        <line x1="50" y1="36" x2="50" y2="68" stroke="rgba(0, 229, 255, 0.2)" strokeDasharray="2,2" />
        <line x1="26" y1="52" x2="74" y2="52" stroke="rgba(0, 229, 255, 0.2)" strokeDasharray="2,2" />

        {/* Eyes based on mood */}
        {mood === 'happy' || mood === 'celebrating' ? (
          <>
            <path d="M 37 50 Q 42 42 47 50" stroke="#00e5ff" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 53 50 Q 58 42 63 50" stroke="#00e5ff" strokeWidth="3" fill="none" strokeLinecap="round" />
          </>
        ) : mood === 'thinking' || mood === 'curious' ? (
          <>
            <circle cx="41" cy="50" r="3.5" fill="#ffd54f" />
            <ellipse cx="59" cy="48" rx="4.5" ry="2.5" fill="#ffd54f" />
          </>
        ) : (
          <>
            <circle cx="40" cy="50" r="3.5" fill="#00e5ff" />
            <circle cx="60" cy="50" r="3.5" fill="#00e5ff" />
          </>
        )}

        {/* Mouth based on mood */}
        {mood === 'celebrating' || mood === 'happy' ? (
          <path d="M 42 60 Q 50 67 58 60" stroke="#ffd54f" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        ) : mood === 'thinking' ? (
          <line x1="44" y1="60" x2="56" y2="59" stroke="#ffd54f" strokeWidth="2" strokeLinecap="round" />
        ) : (
          <path d="M 43 60 Q 50 64 57 60" stroke="#ffffff" strokeWidth="2" fill="none" strokeLinecap="round" />
        )}

        {/* Ear bolts / GPS transceivers */}
        <circle cx="13" cy="52" r="3" fill="#ff5252" />
        <circle cx="87" cy="52" r="3" fill="#00e676" />
      </svg>
    </div>
  );
}
