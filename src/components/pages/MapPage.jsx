import PlotWordsLab from '../labs/PlotWordsLab';

export default function MapPage() {
  return (
    <section className="chapter-card book-page-section">
      <h2>1. The Map: Turning Words into Coordinates</h2>
      <div className="part-one-layout">
        <div className="part-one-copy book-prose">
          <p className="subtext">We begin by mapping meaning into space.</p>
          <p>
            Imagine graph paper where the <strong>X-axis is Technology</strong> and the <strong>Y-axis is Food</strong>.
            In this world, words are no longer strings. They are points.
          </p>
          <p>
            "Laptop" is highly technical, so it sits near <strong>[10, 0]</strong>. "Pizza" is fully culinary, so it
            rises near <strong>[0, 10]</strong>.
          </p>
          <p>
            Ambiguous words like "Apple" can occupy blended space. Meaning becomes navigable, measurable, and visual.
          </p>
        </div>
        <PlotWordsLab />
      </div>
    </section>
  );
}
