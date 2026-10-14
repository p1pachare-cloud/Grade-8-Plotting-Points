import React, { useState } from 'react';
import { Delete, Check } from 'lucide-react';
import { playClick } from '../../utils/audio';

export default function NumberPad({ onSubmit, unit = '' }) {
  const [val, setVal] = useState('');

  const handleDigit = (d) => {
    playClick();
    if (val.length < 8) {
      setVal((prev) => prev + d);
    }
  };

  const handleToggleMinus = () => {
    playClick();
    if (val.startsWith('-') || val.startsWith('−')) {
      setVal((prev) => prev.slice(1));
    } else {
      setVal((prev) => '−' + prev);
    }
  };

  const handleDelete = () => {
    playClick();
    setVal((prev) => prev.slice(0, -1));
  };

  const handleClear = () => {
    playClick();
    setVal('');
  };

  const handleSubmit = () => {
    if (!val) return;
    const clean = val.replace('−', '-');
    onSubmit(unit ? `${clean} ${unit}` : clean);
  };

  return (
    <div className="numberpad-wrapper">
      <div className="numberpad-display">
        <span className="numberpad-val">{val || '0'}</span>
        {unit && <span className="numberpad-unit">{unit}</span>}
      </div>

      <div className="numberpad-keys-grid">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => (
          <button key={d} className="numpad-btn" onClick={() => handleDigit(d)}>
            {d}
          </button>
        ))}
        <button className="numpad-btn operator" onClick={handleToggleMinus}>
          ±
        </button>
        <button className="numpad-btn" onClick={() => handleDigit('0')}>
          0
        </button>
        <button className="numpad-btn operator" onClick={handleDelete}>
          <Delete size={18} />
        </button>
      </div>

      <div className="numberpad-actions-row">
        <button className="btn-numpad-clear" onClick={handleClear}>
          Clear
        </button>
        <button className="btn-numpad-submit" onClick={handleSubmit} disabled={!val}>
          <Check size={18} />
          <span>Submit</span>
        </button>
      </div>
    </div>
  );
}
