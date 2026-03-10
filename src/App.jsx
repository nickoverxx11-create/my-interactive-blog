import { useEffect, useMemo, useRef, useState } from 'react';
import { BlockMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import heroImage from './assets/image.png';
import './App.css';

const SLINGSHOT_TOPICS = [
  { label: 'Technology', color: '#38bdf8', angle: -25 },
  { label: 'Food', color: '#fb923c', angle: 115 },
  { label: 'Nature', color: '#22c55e', angle: 225 },
];

const WORD_WEIGHTS = {
  apple: { Technology: 0.55, Food: 0.55, Nature: 0.2 },
  macbook: { Technology: 0.95, Food: 0.05, Nature: 0 },
  iphone: { Technology: 0.95, Food: 0, Nature: 0 },
  algorithm: { Technology: 1, Food: 0, Nature: 0 },
  code: { Technology: 0.95, Food: 0, Nature: 0 },
  burger: { Technology: 0.05, Food: 0.95, Nature: 0 },
  pizza: { Technology: 0.05, Food: 0.95, Nature: 0 },
  cheese: { Technology: 0, Food: 0.92, Nature: 0.08 },
  basil: { Technology: 0, Food: 0.55, Nature: 0.45 },
  forest: { Technology: 0.05, Food: 0.05, Nature: 0.95 },
  pine: { Technology: 0.05, Food: 0, Nature: 0.95 },
  tree: { Technology: 0, Food: 0, Nature: 1 },
  river: { Technology: 0, Food: 0, Nature: 0.95 },
  spicy: { Technology: 0, Food: 0.9, Nature: 0.1 },
  noodles: { Technology: 0, Food: 0.95, Nature: 0.05 },
  quantum: { Technology: 0.8, Food: 0, Nature: 0.2 },
  sourdough: { Technology: 0, Food: 0.95, Nature: 0.05 },
};

const TARGETS = [
  { label: 'Wikipedia: Steve Jobs', weights: { Technology: 0.92, Food: 0.08, Nature: 0 } },
  { label: 'Recipe: Margherita Pizza', weights: { Technology: 0.06, Food: 0.94, Nature: 0 } },
  { label: 'Encyclopedia: Pine Forest', weights: { Technology: 0, Food: 0.05, Nature: 0.95 } },
];

const CLUSTERS = [
  {
    id: 0,
    name: 'Culinary Arts',
    color: '#fb923c',
    center: { x: -210, y: 110 },
    keywords: ['spicy', 'noodles', 'sourdough', 'bake', 'bread', 'cooking', 'recipe'],
  },
  {
    id: 1,
    name: 'Programming',
    color: '#38bdf8',
    center: { x: -60, y: -180 },
    keywords: ['python', 'algorithm', 'code', 'react', 'javascript', 'dev'],
  },
  {
    id: 2,
    name: 'History',
    color: '#f97316',
    center: { x: 220, y: -120 },
    keywords: ['rome', 'empire', 'history', 'war', 'ancient'],
  },
  {
    id: 3,
    name: 'Astronomy',
    color: '#a78bfa',
    center: { x: 240, y: 100 },
    keywords: ['galaxy', 'stars', 'nebula', 'planet', 'cosmos'],
  },
  {
    id: 4,
    name: 'Health',
    color: '#22c55e',
    center: { x: 20, y: 200 },
    keywords: ['health', 'sleep', 'diet', 'exercise', 'wellness'],
  },
  {
    id: 5,
    name: 'Business',
    color: '#f43f5e',
    center: { x: -250, y: -80 },
    keywords: ['market', 'startup', 'finance', 'profit', 'economy'],
  },
];

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function normalize(vec) {
  const mag = Math.hypot(vec.x, vec.y);
  if (mag === 0) {
    return { x: 0, y: 0 };
  }
  return { x: vec.x / mag, y: vec.y / mag };
}

function cosine(a, b) {
  const denom = Math.hypot(a.x, a.y) * Math.hypot(b.x, b.y);
  if (!denom) {
    return 0;
  }
  return (a.x * b.x + a.y * b.y) / denom;
}

function tokenize(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);
}

function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

function useTopicVectors(anchors) {
  return useMemo(() => {
    const map = {};
    anchors.forEach((anchor) => {
      const rad = toRadians(anchor.angle);
      map[anchor.label] = { x: Math.cos(rad), y: Math.sin(rad) };
    });
    return map;
  }, [anchors]);
}

function vectorFromWeights(weights, topicVectors) {
  let x = 0;
  let y = 0;
  Object.entries(weights).forEach(([topic, weight]) => {
    const basis = topicVectors[topic];
    if (!basis) {
      return;
    }
    x += basis.x * weight;
    y += basis.y * weight;
  });
  return { x, y };
}

function sentenceToVector(sentence, topicVectors) {
  const words = tokenize(sentence);
  if (!words.length) {
    return { x: 0, y: 0, recognized: [] };
  }

  let x = 0;
  let y = 0;
  let hits = 0;
  const recognized = [];

  words.forEach((word) => {
    const weights = WORD_WEIGHTS[word];
    if (!weights) {
      return;
    }
    hits += 1;
    recognized.push(word);
    const v = vectorFromWeights(weights, topicVectors);
    x += v.x;
    y += v.y;
  });

  if (!hits) {
    return { x: 0, y: 0, recognized: [] };
  }

  return { x: x / hits, y: y / hits, recognized };
}

function suggestSentenceFromVector(vector, topicVectors) {
  const topicScores = Object.entries(topicVectors)
    .map(([name, dir]) => ({
      name,
      score: cosine(vector, dir),
    }))
    .sort((a, b) => b.score - a.score);

  const top = topicScores[0]?.name;
  const second = topicScores[1]?.name;

  if (top === 'Technology' && second === 'Food') {
    return 'I want an apple macbook';
  }
  if (top === 'Food' && second === 'Technology') {
    return 'pizza with code tutorials';
  }
  if (top === 'Nature') {
    return 'pine tree forest river';
  }
  if (top === 'Technology') {
    return 'algorithm code quantum';
  }
  if (top === 'Food') {
    return 'spicy noodles sourdough';
  }

  return 'apple pizza pine tree';
}

function SemanticSlingshot() {
  const [anchors, setAnchors] = useState(SLINGSHOT_TOPICS);
  const [inputText, setInputText] = useState('I want an apple');
  const [activeTarget, setActiveTarget] = useState(0);
  const [dragState, setDragState] = useState(null);
  const [manualVector, setManualVector] = useState(null);
  const radarRef = useRef(null);

  const topicVectors = useTopicVectors(anchors);
  const typedVector = useMemo(() => sentenceToVector(inputText, topicVectors), [inputText, topicVectors]);

  const targetVectors = useMemo(() => {
    return TARGETS.map((target) => ({
      label: target.label,
      vector: vectorFromWeights(target.weights, topicVectors),
    }));
  }, [topicVectors]);

  const currentVector = manualVector ?? { x: typedVector.x, y: typedVector.y };
  const currentNorm = normalize(currentVector);
  const targetVector = targetVectors[activeTarget].vector;
  const similarity = cosine(currentVector, targetVector);
  const score = Math.round(Math.max(0, similarity) * 100);

  function pointerToRadar(event) {
    const rect = radarRef.current?.getBoundingClientRect();
    if (!rect) {
      return { x: 0, y: 0 };
    }

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const vx = x - cx;
    const vy = cy - y;
    const mag = Math.hypot(vx, vy);
    const radius = rect.width * 0.38;
    const scale = mag > radius ? radius / mag : 1;

    return { x: (vx * scale) / radius, y: (vy * scale) / radius };
  }

  useEffect(() => {
    function onMove(event) {
      if (!dragState) {
        return;
      }

      if (dragState.type === 'anchor') {
        const point = pointerToRadar(event);
        const angle = (Math.atan2(point.y, point.x) * 180) / Math.PI;
        setAnchors((prev) => prev.map((a, idx) => (idx === dragState.index ? { ...a, angle } : a)));
        return;
      }

      if (dragState.type === 'vector') {
        const point = pointerToRadar(event);
        setManualVector(point);
        setInputText(suggestSentenceFromVector(point, topicVectors));
      }
    }

    function onUp() {
      setDragState(null);
    }

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [dragState, topicVectors]);

  const radarSize = 480;
  const cx = radarSize / 2;
  const cy = radarSize / 2;
  const r = radarSize * 0.38;

  function toRadarPoint(v) {
    return {
      x: cx + v.x * r,
      y: cy - v.y * r,
    };
  }

  const vectorEnd = toRadarPoint(currentVector);

  return (
    <section className="playground slingshot">
      <div className="playground-head">
        <h3>Interactive Playground 1: Semantic Slingshot</h3>
        <p>Type, drag anchors, or physically steer the vector tip. Meaning shifts as word forces tug the arrow around the radar.</p>
      </div>

      <div className="playground-grid">
        <aside className="controls-card">
          <label>
            Input Sentence
            <textarea
              value={inputText}
              onChange={(e) => {
                setManualVector(null);
                setInputText(e.target.value);
              }}
              rows={3}
            />
          </label>

          <div className="word-cloud">
            {inputText.split(/\s+/).filter(Boolean).map((word, idx) => {
              const weights = WORD_WEIGHTS[word.toLowerCase().replace(/[^a-z0-9]/g, '')];
              if (!weights) {
                return (
                  <span key={idx} className="word-unrecognized">
                    {word}
                  </span>
                );
              }
              const dominantTopic = Object.entries(weights).sort((a, b) => b[1] - a[1])[0];
              const topicObj = SLINGSHOT_TOPICS.find((t) => t.label === dominantTopic[0]);
              return (
                <span
                  key={idx}
                  className="word-recognized"
                  style={{ color: topicObj?.color || '#666', fontWeight: dominantTopic[1] > 0.7 ? 'bold' : 'normal' }}
                >
                  {word}
                </span>
              );
            })}
          </div>

          <p className="hint">Recognized words: {typedVector.recognized.join(', ') || 'none yet'}</p>

          <div className="targets">
            {TARGETS.map((target, idx) => (
              <button
                key={target.label}
                type="button"
                className={idx === activeTarget ? 'target-btn active' : 'target-btn'}
                onClick={() => setActiveTarget(idx)}
              >
                {target.label}
              </button>
            ))}
          </div>

          <div className="score-box">
            <span>Cosine Match</span>
            <strong>{score}%</strong>
          </div>

          <p className="hint">Mini-game: steer to 99%+ on the selected target.</p>

          <div className="equation compact" aria-label="Cosine similarity formula">
            <BlockMath math={'\\cos(\\theta)=\\frac{A\\cdot B}{\\lVert A \\rVert \\lVert B \\rVert}'} />
          </div>
        </aside>

        <div className="radar-card" ref={radarRef}>
          <svg viewBox={`0 0 ${radarSize} ${radarSize}`} className="radar-svg">
            <defs>
              <marker id="vector-tip" markerWidth="12" markerHeight="12" refX="9" refY="6" orient="auto">
                <polygon points="0 0, 12 6, 0 12" fill="#22d3ee" />
              </marker>
            </defs>

            {[1, 0.75, 0.5, 0.25].map((scale) => (
              <circle key={scale} cx={cx} cy={cy} r={r * scale} className="radar-ring" />
            ))}
            <line x1={cx - r} y1={cy} x2={cx + r} y2={cy} className="radar-axis" />
            <line x1={cx} y1={cy - r} x2={cx} y2={cy + r} className="radar-axis" />

            {anchors.map((anchor, index) => {
              const dir = topicVectors[anchor.label];
              const point = toRadarPoint(dir);
              return (
                <g key={anchor.label}>
                  <line x1={cx} y1={cy} x2={point.x} y2={point.y} className="anchor-line" />
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="13"
                    fill={anchor.color}
                    className="anchor-handle"
                    onPointerDown={() => setDragState({ type: 'anchor', index })}
                  />
                  <text x={point.x + 14} y={point.y - 12} className="anchor-label">
                    {anchor.label}
                  </text>
                </g>
              );
            })}

            {targetVectors.map((target, idx) => {
              const p = toRadarPoint(normalize(target.vector));
              return (
                <g key={target.label} opacity={idx === activeTarget ? 1 : 0.45}>
                  <circle cx={p.x} cy={p.y} r="8" className="target-dot" />
                  <text x={p.x + 10} y={p.y + 4} className="target-label">
                    {idx + 1}
                  </text>
                </g>
              );
            })}

            <line x1={cx} y1={cy} x2={vectorEnd.x} y2={vectorEnd.y} className="player-vector" markerEnd="url(#vector-tip)" />
            <circle
              cx={vectorEnd.x}
              cy={vectorEnd.y}
              r="10"
              className="vector-handle"
              onPointerDown={() => setDragState({ type: 'vector' })}
            />

            <path
              d={`M ${cx + normalize(targetVector).x * 68} ${cy - normalize(targetVector).y * 68} A 68 68 0 0 0 ${cx + currentNorm.x * 68} ${cy - currentNorm.y * 68}`}
              className="angle-arc"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

function generateDocs(count) {
  const random = seededRandom(21);
  const nounA = ['Guide', 'History', 'How to', 'Review', 'Notes on', 'Introduction to'];
  const nounB = ['Bread', 'Rome', 'Python', 'Nebula', 'Sleep', 'Startups', 'Noodles', 'Algorithms'];

  return Array.from({ length: count }, (_, idx) => {
    const cluster = Math.floor(random() * CLUSTERS.length);
    const jitterA = (random() - 0.5) * 220;
    const jitterB = (random() - 0.5) * 220;
    const blobX = (random() - 0.5) * 180;
    const blobY = (random() - 0.5) * 180;

    return {
      id: idx,
      cluster,
      title: `${nounA[Math.floor(random() * nounA.length)]} ${nounB[Math.floor(random() * nounB.length)]}`,
      localX: jitterA,
      localY: jitterB,
      blobX,
      blobY,
    };
  });
}

function queryScore(query, cluster) {
  const tokens = tokenize(query);
  if (!tokens.length) {
    return 0;
  }

  let score = 0;
  tokens.forEach((token) => {
    if (cluster.keywords.includes(token)) {
      score += 2;
    }
  });
  return score;
}

function DataGalaxy() {
  const docs = useMemo(() => generateDocs(2000), []);
  const [commonGravity, setCommonGravity] = useState(85);
  const [rareGravity, setRareGravity] = useState(18);
  const [query, setQuery] = useState('spicy noodles');
  const [flareMode, setFlareMode] = useState(false);
  const [flare, setFlare] = useState(null);
  const [activeCluster, setActiveCluster] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [view, setView] = useState({ x: 0, y: 0, scale: 1 });
  const [panning, setPanning] = useState(false);
  const panStart = useRef({ x: 0, y: 0, vx: 0, vy: 0 });

  const width = 980;
  const height = 560;

  const docsWithPosition = useMemo(() => {
    const c = commonGravity / 100;
    const r = rareGravity / 100;

    return docs.map((doc) => {
      const cluster = CLUSTERS[doc.cluster];
      const tightness = 1 - r * 0.8;
      const clusterX = cluster.center.x + doc.localX * tightness;
      const clusterY = cluster.center.y + doc.localY * tightness;

      const x = clusterX * (1 - c) + doc.blobX * c;
      const y = clusterY * (1 - c) + doc.blobY * c;

      return { ...doc, x, y };
    });
  }, [docs, commonGravity, rareGravity]);

  function screenToWorld(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const sx = event.clientX - rect.left;
    const sy = event.clientY - rect.top;

    return {
      x: (sx - width / 2 - view.x) / view.scale,
      y: (sy - height / 2 - view.y) / view.scale,
      screenX: sx,
      screenY: sy,
    };
  }

  function onCanvasPointerDown(event) {
    if (flareMode) {
      const world = screenToWorld(event);
      const winner = CLUSTERS.reduce(
        (best, cluster) => {
          const score = queryScore(query, cluster);
          if (score > best.score) {
            return { cluster: cluster.id, score };
          }
          return best;
        },
        { cluster: 0, score: -1 },
      );

      setFlare({ x: world.x, y: world.y, t: Date.now() });
      setActiveCluster(winner.cluster);
      setFlareMode(false);
      return;
    }

    setPanning(true);
    panStart.current = {
      x: event.clientX,
      y: event.clientY,
      vx: view.x,
      vy: view.y,
    };
  }

  useEffect(() => {
    function onMove(event) {
      if (!panning) {
        return;
      }
      const dx = event.clientX - panStart.current.x;
      const dy = event.clientY - panStart.current.y;
      setView((prev) => ({ ...prev, x: panStart.current.vx + dx, y: panStart.current.vy + dy }));
    }

    function onUp() {
      setPanning(false);
    }

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [panning]);

  function onWheel(event) {
    event.preventDefault();
    const delta = event.deltaY < 0 ? 1.12 : 0.9;
    setView((prev) => ({ ...prev, scale: clamp(prev.scale * delta, 0.45, 2.5) }));
  }

  return (
    <section className="playground galaxy">
      <div className="playground-head">
        <h3>Interactive Playground 2: Data Galaxy</h3>
        <p>Drag gravity sliders to break the blob, zoom across neighborhoods, then drop a query flare that only pings centroids.</p>
      </div>

      <div className="galaxy-layout">
        <aside className="controls-card dark">
          <label>
            Gravity of Common Words (The, And, Is)
            <input type="range" min="0" max="100" value={commonGravity} onChange={(e) => setCommonGravity(Number(e.target.value))} />
          </label>
          <label>
            Gravity of Rare Words (Quantum, Sourdough)
            <input type="range" min="0" max="100" value={rareGravity} onChange={(e) => setRareGravity(Number(e.target.value))} />
          </label>

          <label>
            Query Flare
            <input 
              value={query} 
              onChange={(e) => setQuery(e.target.value)} 
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !flareMode) {
                  setFlareMode(true);
                } else if (e.key === 'Enter' && flareMode) {
                  const world = { x: 0, y: 0 };
                  const winner = CLUSTERS.reduce(
                    (best, cluster) => {
                      const score = queryScore(query, cluster);
                      if (score > best.score) {
                        return { cluster: cluster.id, score };
                      }
                      return best;
                    },
                    { cluster: 0, score: -1 },
                  );
                  setFlare({ x: world.x, y: world.y, t: Date.now() });
                  setActiveCluster(winner.cluster);
                  setFlareMode(false);
                }
              }}
              placeholder="Spicy Noodles" 
            />
          </label>

          <button type="button" className={flareMode ? 'action-btn active' : 'action-btn'} onClick={() => setFlareMode((prev) => !prev)}>
            {flareMode ? 'Click Galaxy To Drop Flare' : 'Enable Crosshair Flare Tool'}
          </button>

          <div className="legend">
            {CLUSTERS.map((cluster) => (
              <div key={cluster.id} className="legend-row">
                <span className="swatch" style={{ backgroundColor: cluster.color }} />
                <span>{cluster.name}</span>
              </div>
            ))}
          </div>
        </aside>

        <div className="galaxy-canvas-wrap">
          <svg
            viewBox={`0 0 ${width} ${height}`}
            className={flareMode ? 'galaxy-canvas crosshair' : 'galaxy-canvas'}
            onPointerDown={onCanvasPointerDown}
            onWheel={onWheel}
          >
            <rect x="0" y="0" width={width} height={height} className="space-bg" />

            <g transform={`translate(${width / 2 + view.x} ${height / 2 + view.y}) scale(${view.scale})`}>
              {docsWithPosition.map((doc) => {
                const cluster = CLUSTERS[doc.cluster];
                const dimmed = activeCluster !== null && activeCluster !== doc.cluster;
                return (
                  <circle
                    key={doc.id}
                    cx={doc.x}
                    cy={doc.y}
                    r="1.8"
                    fill={cluster.color}
                    opacity={dimmed ? 0.08 : 0.85}
                    onMouseEnter={(e) => {
                      setHovered({
                        title: doc.title,
                        x: e.clientX,
                        y: e.clientY,
                      });
                    }}
                    onMouseLeave={() => setHovered(null)}
                  />
                );
              })}

              {CLUSTERS.map((cluster) => {
                const isActive = activeCluster === cluster.id;
                return (
                  <g key={cluster.id}>
                    <polygon
                      points={`${cluster.center.x},${cluster.center.y - 12} ${cluster.center.x + 5},${cluster.center.y - 2} ${cluster.center.x + 12},${cluster.center.y - 2} ${cluster.center.x + 7},${cluster.center.y + 3} ${cluster.center.x + 9},${cluster.center.y + 11} ${cluster.center.x},${cluster.center.y + 6} ${cluster.center.x - 9},${cluster.center.y + 11} ${cluster.center.x - 7},${cluster.center.y + 3} ${cluster.center.x - 12},${cluster.center.y - 2} ${cluster.center.x - 5},${cluster.center.y - 2}`}
                      fill={cluster.color}
                      className={isActive ? 'centroid-star active' : 'centroid-star'}
                    />
                    <text x={cluster.center.x + 14} y={cluster.center.y - 12} className="centroid-label">
                      {cluster.name}
                    </text>

                    {isActive ? <circle cx={cluster.center.x} cy={cluster.center.y} r="110" className="cluster-boundary" /> : null}
                  </g>
                );
              })}

              {flare ? (
                <g className="flare-layer">
                  <circle cx={flare.x} cy={flare.y} r="8" className="flare-core" />
                  <circle cx={flare.x} cy={flare.y} r="18" className="flare-ring" />

                  {CLUSTERS.map((cluster) => (
                    <line
                      key={`ping-${cluster.id}`}
                      x1={flare.x}
                      y1={flare.y}
                      x2={cluster.center.x}
                      y2={cluster.center.y}
                      className={cluster.id === activeCluster ? 'centroid-ping active' : 'centroid-ping'}
                    />
                  ))}
                </g>
              ) : null}
            </g>
          </svg>

          {hovered ? (
            <div className="dot-tooltip" style={{ left: hovered.x + 14, top: hovered.y + 14 }}>
              {hovered.title}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const typewriterText = 'SYSTEM INITIALIZED... ';
  const secondParagraphText =
    'Welcome. When you type "best pizza near me" into a search bar, the computer does not smell the cheese or understand hunger. To a machine, your words are dead text.';
  const [typedText, setTypedText] = useState('');

  useEffect(() => {
    let index = 0;
    let isWaiting = false;
    let waitTimer = null;

    const timer = window.setInterval(() => {
      if (isWaiting) {
        return;
      }

      index += 1;
      if (index > typewriterText.length) {
        isWaiting = true;
        waitTimer = window.setTimeout(() => {
          index = 0;
          isWaiting = false;
          setTypedText('');
        }, 2000);
        return;
      }

      setTypedText(typewriterText.slice(0, index));
    }, 50);

    return () => {
      window.clearInterval(timer);
      if (waitTimer) {
        window.clearTimeout(waitTimer);
      }
    };
  }, [typewriterText]);

  return (
    <main className="page-shell">
      <header className="hero">
        <p className="eyebrow">An Interactive Guide to the Vector Space Model</p>
        <h1>The Meaning Machine: How Search Engines Read Your Mind</h1>
        <div className="hero-detail-row">
          <div className="hero-detail-text">
            <p className="typewriter-line">
              {typedText}
              <span className="typewriter-cursor" aria-hidden="true">|</span>
            </p>
            <p>
              {secondParagraphText}
            </p>
            <p>
              So how does it find exactly what you want in 0.2 seconds? It translates English into geometry. Today, you
              will operate the meaning machine directly.
            </p>
          </div>
          <section className="hero-image-wrap" aria-label="Thought factory illustration">
            <img src={heroImage} alt="Thought Factory" className="hero-image" />
          </section>
        </div>
      </header>

      <section className="chapter-card">
        <h2>CHAPTER 1: The Semantic Slingshot</h2>
        <p className="subtext">Fusing Concept 1: Vectorization and Concept 2: Cosine Similarity</p>
        <p>
          Imagine a blank graph where the horizontal axis is Technology and the vertical axis is Food. In VSM, words
          are coordinates, not text. "Computer" might live near [10, 0] while "Pepperoni" lives near [0, 10]. A
          sentence becomes the average of its words, and the system shoots a vector from the center to that location.
        </p>

        <div className="terminal-block">
          <h4>INTERACTIVE TERMINAL 1: The Slingshot</h4>
          <p><strong>&gt; SYSTEM PROMPT:</strong> Grab the controls and pull meaning across the grid.</p>
          <p><strong>&gt; USER ACTION:</strong> Type Laptop.</p>
          <p><strong>[Visual Output]:</strong> Arrow shoots hard toward Technology.</p>
          <p><strong>&gt; USER ACTION:</strong> Add Recipe (Laptop Recipe).</p>
          <p><strong>[Visual Output]:</strong> Arrow jerks diagonally, confused between Food and Technology.</p>
          <p><strong>&gt; USER ACTION:</strong> Drag vector tip toward Food.</p>
          <p><strong>[Visual Output]:</strong> Input rewrites itself: Laptop fades, Pasta/Garlic/Oven appear.</p>
        </div>

        <SemanticSlingshot />

        <h3>Why Angles Matter More Than Distance</h3>
        <p>
          Search does not rank by vector length. A long pizza book and a short pizza menu can point in the same
          direction, which means high relevance. Cosine similarity measures that direction match.
        </p>

        <div className="terminal-block">
          <h4>INTERACTIVE TERMINAL 2: The Sniper Match</h4>
          <p><strong>&gt; SYSTEM PROMPT:</strong> Hit the right target vector.</p>
          <p><strong>&gt; USER ACTION:</strong> Type Apple.</p>
          <p><strong>[Visual Output]:</strong> Arrow splits between Apple Inc and Apple Pie. Score around 50%.</p>
          <p><strong>&gt; USER ACTION:</strong> Type Apple Macbook.</p>
          <p><strong>[Visual Output]:</strong> Arrow snaps to Apple Inc angle. Match climbs near 98%.</p>
        </div>
      </section>

      <section className="chapter-card">
        <h2>CHAPTER 2: The Data Galaxy</h2>
        <p className="subtext">Fusing Concept 3: Density Filtering and Concept 4: Neighborhood Clustering</p>
        <p>
          At internet scale, common words like "the" and "is" pull everything into a useless central blob. Filtering
          these words and up-weighting rare terms unlocks clear clusters. Then centroid search avoids scanning the
          entire universe.
        </p>

        <div className="terminal-block">
          <h4>INTERACTIVE TERMINAL 3: The Gravity Filter (TF-IDF)</h4>
          <p><strong>&gt; SYSTEM PROMPT:</strong> You are staring at a dense noise blob.</p>
          <p><strong>&gt; USER ACTION:</strong> Pull Common Words gravity from 100% to 0%.</p>
          <p><strong>[Visual Output]:</strong> Blob explodes. Particles separate dramatically.</p>
          <p><strong>&gt; USER ACTION:</strong> Increase Rare Words gravity.</p>
          <p><strong>[Visual Output]:</strong> Dots snap into distinct colored galaxies.</p>
        </div>

        <DataGalaxy />

        <h3>Searching the Neighborhood, Not the Universe</h3>
        <p>
          Centroids are VIP representatives of each cluster. Query first touches centroids, rejects irrelevant
          neighborhoods, and only computes full ranking inside the accepted cluster.
        </p>

        <div className="terminal-block">
          <h4>INTERACTIVE TERMINAL 4: The Query Flare</h4>
          <p><strong>&gt; SYSTEM PROMPT:</strong> Bypass most of the internet to save compute.</p>
          <p><strong>&gt; USER ACTION:</strong> Type "How to bake sourdough" and deploy flare.</p>
          <p><strong>[Visual Output]:</strong> Ping touches centroids. Non-matching galaxies are rejected.</p>
          <p><strong>[Visual Output]:</strong> Winning cooking cluster remains lit while others dim.</p>
        </div>
      </section>

      <section className="chapter-card">
        <h2>SYSTEM SHUTDOWN: You Are Now an Algorithm</h2>
        <ol>
          <li>You turned text into vectors.</li>
          <li>You measured meaning with cosine angles.</li>
          <li>You filtered density noise with weighted terms.</li>
          <li>You used centroids to skip huge search space.</li>
        </ol>
        <p className="terminal-line">&gt; SESSION TERMINATED. WOULD YOU LIKE TO SEARCH AGAIN?</p>
      </section>
    </main>
  );
}
