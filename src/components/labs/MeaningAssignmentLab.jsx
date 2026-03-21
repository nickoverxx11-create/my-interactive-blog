import { useMemo, useState } from 'react';
import appleImage from '../../assets/apple.png';
import bookImage from '../../assets/book.png';
import parkImage from '../../assets/park.png';
import { axisPoint } from '../../utils/semanticUtils';

const ASSIGNMENT_ITEMS = [
  { key: 'apple', image: appleImage, alt: 'Apple icon', defaultTech: 5, defaultFood: 5 },
  { key: 'book', image: bookImage, alt: 'Book icon', defaultTech: 2, defaultFood: 1 },
  { key: 'park', image: parkImage, alt: 'Park icon', defaultTech: 0, defaultFood: 0 },
];

const MAP_TICKS = [0, 2.5, 5, 7.5, 10];
const GRAPH_SIZE = 340;
const ICON_SIZE = 34;

export default function MeaningAssignmentLab() {
  const [values, setValues] = useState(() =>
    Object.fromEntries(
      ASSIGNMENT_ITEMS.map((item) => [item.key, { tech: item.defaultTech, food: item.defaultFood }]),
    ),
  );

  const plottedItems = useMemo(
    () => ASSIGNMENT_ITEMS.map((item) => ({ ...item, ...values[item.key] })),
    [values],
  );

  function updateValue(key, axis, nextValue) {
    setValues((prev) => ({
      ...prev,
      [key]: {
        ...prev[key],
        [axis]: Number(nextValue),
      },
    }));
  }

  function resetAssignments() {
    setValues(
      Object.fromEntries(
        ASSIGNMENT_ITEMS.map((item) => [item.key, { tech: item.defaultTech, food: item.defaultFood }]),
      ),
    );
  }

  return (
    <section className="inline-lab assignment-lab">
      <div className="inline-lab-head inline-lab-head-row">
        <div>
          <h4>PART 2: ASSIGN THE MEANING</h4>
          <p>Use the sliders to decide how much each image belongs to Tech and Food, then watch the map update.</p>
        </div>
        <div className="lab-toolbar">
          <button type="button" className="soft-chip reset-chip" onClick={resetAssignments}>Reset</button>
        </div>
      </div>

      <div className="assignment-lab-grid">
        <div className="assignment-controls" aria-label="Meaning sliders">
          {plottedItems.map((item) => (
            <section key={item.key} className="slider-card">
              <img src={item.image} alt={item.alt} className="slider-token" />
              <div className="slider-fields">
                <label className="slider-field">
                  <span>Tech <strong>{item.tech}</strong></span>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="1"
                    value={item.tech}
                    onChange={(event) => updateValue(item.key, 'tech', event.target.value)}
                  />
                </label>
                <label className="slider-field">
                  <span>Food <strong>{item.food}</strong></span>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="1"
                    value={item.food}
                    onChange={(event) => updateValue(item.key, 'food', event.target.value)}
                  />
                </label>
              </div>
            </section>
          ))}
        </div>

        <div className="assignment-graph-shell">
          <svg viewBox={`0 0 ${GRAPH_SIZE} ${GRAPH_SIZE}`} className="mini-map assignment-map" role="img" aria-label="Interactive meaning assignment graph">
            <rect x="0" y="0" width={GRAPH_SIZE} height={GRAPH_SIZE} rx="24" className="mini-map-bg" />

            {MAP_TICKS.map((tick) => {
              const xPoint = axisPoint(tick, 0, GRAPH_SIZE);
              const yPoint = axisPoint(0, tick, GRAPH_SIZE);
              return (
                <g key={tick}>
                  <line x1={xPoint.x} y1="34" x2={xPoint.x} y2={GRAPH_SIZE - 34} className="mini-grid" />
                  <line x1="34" y1={yPoint.y} x2={GRAPH_SIZE - 34} y2={yPoint.y} className="mini-grid" />
                </g>
              );
            })}

            <line x1="34" y1={GRAPH_SIZE - 34} x2={GRAPH_SIZE - 34} y2={GRAPH_SIZE - 34} className="mini-axis strong" />
            <line x1="34" y1={GRAPH_SIZE - 34} x2="34" y2="34" className="mini-axis strong" />

            {MAP_TICKS.map((tick) => {
              const xPoint = axisPoint(tick, 0, GRAPH_SIZE);
              const yPoint = axisPoint(0, tick, GRAPH_SIZE);
              return (
                <g key={`tick-${tick}`}>
                  <line x1={xPoint.x} y1={GRAPH_SIZE - 38} x2={xPoint.x} y2={GRAPH_SIZE - 30} className="mini-tick" />
                  <line x1="30" y1={yPoint.y} x2="38" y2={yPoint.y} className="mini-tick" />
                  <text x={xPoint.x} y={GRAPH_SIZE - 12} textAnchor="middle" className="mini-tick-label">
                    {tick}
                  </text>
                  <text x="18" y={yPoint.y + 4} textAnchor="middle" className="mini-tick-label">
                    {tick}
                  </text>
                </g>
              );
            })}

            <text x={GRAPH_SIZE - 98} y={GRAPH_SIZE - 10} className="mini-axis-label">Tech</text>
            <text x="20" y="76" className="mini-axis-label" transform="rotate(-90 20 76)">Food</text>

            {plottedItems.map((item) => {
              const point = axisPoint(item.tech, item.food, GRAPH_SIZE);
              return (
                <g key={`plot-${item.key}`}>
                  <circle cx={point.x} cy={point.y} r="24" className="assignment-dot-ring" />
                  <image
                    href={item.image}
                    x={point.x - ICON_SIZE / 2}
                    y={point.y - ICON_SIZE / 2}
                    width={ICON_SIZE}
                    height={ICON_SIZE}
                    preserveAspectRatio="xMidYMid meet"
                    className="assignment-token"
                  />
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </section>
  );
}