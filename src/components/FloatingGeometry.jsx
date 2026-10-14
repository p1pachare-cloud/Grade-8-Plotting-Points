import React from 'react';

const FLOATING_ITEMS = [
  { text: '(3, 4)', top: '12%', left: '8%', delay: '0s', duration: '28s' },
  { text: '(−5, 2)', top: '22%', left: '88%', delay: '4s', duration: '32s' },
  { text: 'Q II', top: '75%', left: '12%', delay: '2s', duration: '26s' },
  { text: '(0, 0)', top: '65%', left: '82%', delay: '6s', duration: '30s' },
  { text: 'd = √(a²+b²)', top: '40%', left: '4%', delay: '8s', duration: '34s' },
  { text: '(x, y)', top: '85%', left: '45%', delay: '5s', duration: '29s' },
  { text: 'Q IV', top: '18%', left: '60%', delay: '7s', duration: '25s' },
  { text: '(−3, −4)', top: '50%', left: '92%', delay: '1s', duration: '31s' },
  { text: 'y = mx + c', top: '8%', left: '40%', delay: '3s', duration: '33s' },
];

export default function FloatingGeometry() {
  return (
    <div className="floating-numbers" aria-hidden="true">
      {FLOATING_ITEMS.map((item, index) => (
        <span
          key={index}
          className="floating-number"
          style={{
            top: item.top,
            left: item.left,
            animationDelay: item.delay,
            animationDuration: item.duration,
          }}
        >
          {item.text}
        </span>
      ))}
    </div>
  );
}
