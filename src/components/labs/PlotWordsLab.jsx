import { useState } from 'react';
import { axisPoint } from '../../utils/semanticUtils';

const PLOT_WORDS = [
  {
    label: 'LAPTOP',
    key: 'laptop',
    target: 'tech',
    x: 10,
    y: 0,
    color: '#38bdf8',
    success: 'Correct! Maximum Tech, zero Food.',
  },
  {
    label: 'PIZZA',
    key: 'pizza',
    target: 'food',
    x: 0,
    y: 10,
    color: '#fb923c',
    success: 'Correct! 100% Food, zero Tech.',
  },
  {
    label: 'PARK',
    key: 'park',
    target: 'origin',
    x: 0,
    y: 0,
    color: '#94a3b8',
    success: 'Correct! A park is neither food nor tech. It stays at zero in this universe.',
  },
  {
    label: 'APPLE',
    key: 'apple',
    target: 'middle',
    x: 5,
    y: 5,
    color: '#a855f7',
    success: 'Nailed it! Apple is a tech company AND a fruit. It sits perfectly in the middle.',
  },
];

const DROP_ZONES = [
  { id: 'tech', label: '[10,0]', x: 10, y: 0 },
  { id: 'food', label: '[0,10]', x: 0, y: 10 },
  { id: 'origin', label: '[0,0]', x: 0, y: 0 },
  { id: 'middle', label: '[5,5]', x: 5, y: 5 },
];

const MAP_TICKS = [0, 2.5, 5, 7.5, 10];

export default function PlotWordsLab() {
  const [placed, setPlaced] = useState({});
  const [message, setMessage] = useState('Drag a word pill onto its matching coordinate.');
  const [selectedWord, setSelectedWord] = useState(null);
  const [isMapArmed, setIsMapArmed] = useState(false);
  const placedCount = Object.keys(placed).length;

  function resetLab() {
    setPlaced({});
    setSelectedWord(null);
    setMessage('Drag a word pill onto its matching coordinate.');
  }

  function placeWord(word, zoneId) {
    if (word.target === zoneId) {
      setPlaced((prev) => ({ ...prev, [word.key]: zoneId }));
      setSelectedWord(null);
      setMessage(word.success);
      return;
    }
    setMessage('Not quite. Try matching the word to its Technology/Food coordinate.');
  }

  function nearestZoneFromDrop(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const localX = ((event.clientX - rect.left) / rect.width) * 340;
    const localY = ((event.clientY - rect.top) / rect.height) * 340;

    return DROP_ZONES.reduce(
      (best, zone) => {
        const point = axisPoint(zone.x, zone.y);
        const dist = Math.hypot(localX - point.x, localY - point.y);
        if (dist < best.dist) {
          return { zone, dist };
        }
        return best;
      },
      { zone: DROP_ZONES[0], dist: Number.POSITIVE_INFINITY },
    ).zone;
  }

  return (
    <section className="inline-lab plot-lab">
      <div className="inline-lab-head inline-lab-head-row">
        <div>
          <h4>INTERACTIVE 1: PLOT THE WORDS</h4>
          <p>Drag each word pill to the coordinate that best matches its meaning.</p>
        </div>
        <div className="lab-toolbar">
          <span className="lab-progress">{placedCount}/4 placed</span>
          <button type="button" className="soft-chip reset-chip" onClick={resetLab}>Reset</button>
        </div>
      </div>

      <div className="word-pills">
        {PLOT_WORDS.filter((word) => !placed[word.key]).map((word) => (
          <button
            key={word.key}
            type="button"
            draggable
            className={selectedWord === word.key ? 'word-pill selected' : 'word-pill'}
            style={{ borderColor: word.color, color: word.color }}
            onClick={() => setSelectedWord(word.key)}
            onDragStart={(event) => {
              event.dataTransfer.effectAllowed = 'move';
              event.dataTransfer.setData('text/plain', word.key);
              event.dataTransfer.setData('application/x-word-key', word.key);
            }}
          >
            <span className="word-pill-dot" style={{ backgroundColor: word.color }} />
            {word.label}
          </button>
        ))}
      </div>

      <div
        className={isMapArmed ? 'map-shell plot-map-shell armed' : 'map-shell plot-map-shell'}
        onDragOver={(event) => {
          event.preventDefault();
          if (!isMapArmed) {
            setIsMapArmed(true);
          }
        }}
        onDragLeave={() => setIsMapArmed(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsMapArmed(false);
          const key = event.dataTransfer.getData('application/x-word-key') || event.dataTransfer.getData('text/plain');
          const word = PLOT_WORDS.find((item) => item.key === key);
          if (!word) {
            return;
          }
          const zone = nearestZoneFromDrop(event);
          placeWord(word, zone.id);
        }}
      >
        <svg viewBox="0 0 340 340" className="mini-map" role="img" aria-label="Technology and Food coordinate map">
          <rect x="0" y="0" width="340" height="340" rx="18" className="mini-map-bg" />

          {MAP_TICKS.map((tick) => {
            const xPoint = axisPoint(tick, 0);
            const yPoint = axisPoint(0, tick);
            return (
              <g key={tick}>
                <line x1={xPoint.x} y1="34" x2={xPoint.x} y2="306" className="mini-grid" />
                <line x1="34" y1={yPoint.y} x2="306" y2={yPoint.y} className="mini-grid" />
              </g>
            );
          })}

          {DROP_ZONES.map((zone) => {
            const point = axisPoint(zone.x, zone.y);
            return (
              <g key={zone.id}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r="20"
                  className="drop-zone"
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={(event) => {
                    event.preventDefault();
                    setIsMapArmed(false);
                    const key =
                      event.dataTransfer.getData('application/x-word-key') || event.dataTransfer.getData('text/plain');
                    const word = PLOT_WORDS.find((item) => item.key === key);
                    if (word) {
                      placeWord(word, zone.id);
                    }
                  }}
                  onClick={() => {
                    if (!selectedWord) {
                      return;
                    }
                    const word = PLOT_WORDS.find((item) => item.key === selectedWord);
                    if (word) {
                      placeWord(word, zone.id);
                    }
                  }}
                />
                <text x={point.x} y={point.y + 4} textAnchor="middle" className="drop-zone-label">
                  {zone.label}
                </text>
              </g>
            );
          })}

          <line x1="34" y1="306" x2="306" y2="306" className="mini-axis strong" />
          <line x1="34" y1="306" x2="34" y2="34" className="mini-axis strong" />

          {MAP_TICKS.map((tick) => {
            const xPoint = axisPoint(tick, 0);
            const yPoint = axisPoint(0, tick);
            return (
              <g key={`label-${tick}`}>
                <line x1={xPoint.x} y1="302" x2={xPoint.x} y2="310" className="mini-tick" />
                <line x1="30" y1={yPoint.y} x2="38" y2={yPoint.y} className="mini-tick" />
                <text x={xPoint.x} y="324" textAnchor="middle" className="mini-tick-label">
                  {tick}
                </text>
                <text x="22" y={yPoint.y + 4} textAnchor="middle" className="mini-tick-label">
                  {tick}
                </text>
              </g>
            );
          })}

          <text x="250" y="330" className="mini-axis-label">X / Technology</text>
          <text x="44" y="48" className="mini-axis-label">Y / Food</text>

          {PLOT_WORDS.filter((word) => placed[word.key]).map((word) => {
            const point = axisPoint(word.x, word.y);
            return (
              <g key={word.key}>
                <circle cx={point.x} cy={point.y} r="10" fill={word.color} className="placed-dot" />
                <text x={point.x + 14} y={point.y - 10} className="placed-label">
                  {word.label}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="lab-feedback">{message}</p>
    </section>
  );
}
