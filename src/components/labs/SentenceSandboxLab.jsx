import { useEffect, useMemo, useState } from 'react';
import { axisPoint, clamp, sentenceToTechFoodScores } from '../../utils/semanticUtils';

export default function SentenceSandboxLab() {
  const [sentence, setSentence] = useState('I want a hot pizza.');
  const [debouncedSentence, setDebouncedSentence] = useState(sentence);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSentence(sentence);
    }, 180);
    return () => window.clearTimeout(timer);
  }, [sentence]);

  const analysis = useMemo(() => sentenceToTechFoodScores(debouncedSentence), [debouncedSentence]);
  const maxPull = Math.max(analysis.tech, analysis.food, 0.0001);

  const vector = useMemo(
    () => ({
      x: clamp(analysis.tech / maxPull, 0, 1),
      y: clamp(analysis.food / maxPull, 0, 1),
    }),
    [analysis.food, analysis.tech, maxPull],
  );

  let dominantTopic = 'unknown';
  if (analysis.tech < 0.03 && analysis.food < 0.03) {
    dominantTopic = 'unknown';
  } else if (analysis.tech > analysis.food + 0.04) {
    dominantTopic = 'technology';
  } else if (analysis.food > analysis.tech + 0.04) {
    dominantTopic = 'food';
  } else {
    dominantTopic = 'mixed';
  }

  const size = 340;
  const origin = axisPoint(0, 0, size);
  const arrowPoint = axisPoint(vector.x * 10, vector.y * 10, size);
  const hasMeaning = Math.hypot(vector.x, vector.y) > 0.08;

  return (
    <section className="inline-lab">
      <div className="inline-lab-head">
        <h4>INTERACTIVE 2: THE SENTENCE SANDBOX</h4>
        <p>Type into the box and watch the vector move across the map.</p>
      </div>

      <div className="sentence-lab-grid">
        <div className="sentence-copy">
          <label>
            Input Sentence
            <textarea value={sentence} onChange={(event) => setSentence(event.target.value)} rows={4} />
          </label>
          <div className="prompt-row">
            <button type="button" className="soft-chip" onClick={() => setSentence('I want a hot pizza.')}>Food axis</button>
            <button type="button" className="soft-chip" onClick={() => setSentence('Eating pizza while coding on my laptop.')}>45 degree mix</button>
            <button type="button" className="soft-chip" onClick={() => setSentence('I am walking my dog in the park.')}>Zero meaning</button>
          </div>
          <p className="hint">
            {`Local NLP mode: Tech score ${analysis.tech.toFixed(3)} | Food score ${analysis.food.toFixed(3)} | Topic: ${dominantTopic}`}
            {analysis.recognized.length ? ` | recognized: ${analysis.recognized.join(', ')}` : ''}
          </p>
          <p className={hasMeaning ? 'lab-feedback' : 'lab-feedback zero'}>
            {hasMeaning
              ? 'Vector detected from stemming plus weighted dictionary matching.'
              : 'Error: Zero meaning detected! Your words have no gravity here. Try adding something tasty or digital.'}
          </p>
        </div>

        <div className="map-shell compact">
          <svg viewBox={`0 0 ${size} ${size}`} className="mini-map" role="img" aria-label="Sentence vector map">
            <rect x="0" y="0" width={size} height={size} rx="18" className="mini-map-bg" />
            <line x1="34" y1="306" x2="306" y2="306" className="mini-axis" />
            <line x1="34" y1="306" x2="34" y2="34" className="mini-axis" />
            <text x="314" y="312" className="mini-axis-label">Technology</text>
            <text x="16" y="26" className="mini-axis-label" transform="rotate(-90 16 26)">Food</text>
            <line x1={origin.x} y1={origin.y} x2={arrowPoint.x} y2={arrowPoint.y} className="sandbox-vector" />
            <circle cx={arrowPoint.x} cy={arrowPoint.y} r={hasMeaning ? 9 : 5} className={hasMeaning ? 'sandbox-dot active' : 'sandbox-dot'} />
          </svg>
        </div>
      </div>
    </section>
  );
}
