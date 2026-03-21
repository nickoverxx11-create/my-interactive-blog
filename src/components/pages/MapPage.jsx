import laptopImage from '../../assets/laptop.png';
import pizzaImage from '../../assets/pizza.png';
import { axisPoint } from '../../utils/semanticUtils';

const MAP_TICKS = [0, 5, 10];
const EXAMPLE_GRAPH_SIZE = 320;
const EXAMPLE_ICON_SIZE = 42;

function ExampleGraph({ image, alt, x, y }) {
  const point = axisPoint(x, y, EXAMPLE_GRAPH_SIZE);

  return (
    <div className="example-card">
      <svg viewBox={`0 0 ${EXAMPLE_GRAPH_SIZE} ${EXAMPLE_GRAPH_SIZE}`} className="mini-map example-map" role="img" aria-label={alt}>
        <rect x="0" y="0" width={EXAMPLE_GRAPH_SIZE} height={EXAMPLE_GRAPH_SIZE} rx="22" className="mini-map-bg" />

        {MAP_TICKS.map((tick) => {
          const xPoint = axisPoint(tick, 0, EXAMPLE_GRAPH_SIZE);
          const yPoint = axisPoint(0, tick, EXAMPLE_GRAPH_SIZE);
          return (
            <g key={tick}>
              <line x1={xPoint.x} y1="34" x2={xPoint.x} y2={EXAMPLE_GRAPH_SIZE - 34} className="mini-grid" />
              <line x1="34" y1={yPoint.y} x2={EXAMPLE_GRAPH_SIZE - 34} y2={yPoint.y} className="mini-grid" />
            </g>
          );
        })}

        <line x1="34" y1={EXAMPLE_GRAPH_SIZE - 34} x2={EXAMPLE_GRAPH_SIZE - 34} y2={EXAMPLE_GRAPH_SIZE - 34} className="mini-axis strong" />
        <line x1="34" y1={EXAMPLE_GRAPH_SIZE - 34} x2="34" y2="34" className="mini-axis strong" />

        {MAP_TICKS.map((tick) => {
          const xPoint = axisPoint(tick, 0, EXAMPLE_GRAPH_SIZE);
          const yPoint = axisPoint(0, tick, EXAMPLE_GRAPH_SIZE);
          return (
            <g key={`label-${tick}`}>
              <line x1={xPoint.x} y1={EXAMPLE_GRAPH_SIZE - 38} x2={xPoint.x} y2={EXAMPLE_GRAPH_SIZE - 30} className="mini-tick" />
              <line x1="30" y1={yPoint.y} x2="38" y2={yPoint.y} className="mini-tick" />
              <text x={xPoint.x} y={EXAMPLE_GRAPH_SIZE - 12} textAnchor="middle" className="mini-tick-label">{tick}</text>
              <text x="18" y={yPoint.y + 4} textAnchor="middle" className="mini-tick-label">{tick}</text>
            </g>
          );
        })}

        <text x={EXAMPLE_GRAPH_SIZE - 90} y={EXAMPLE_GRAPH_SIZE - 10} className="mini-axis-label">Technology</text>
        <text x="20" y="76" className="mini-axis-label" transform="rotate(-90 20 76)">Food</text>

        <circle cx={point.x} cy={point.y} r="24" className="assignment-dot-ring" />
        <image
          href={image}
          x={point.x - EXAMPLE_ICON_SIZE / 2}
          y={point.y - EXAMPLE_ICON_SIZE / 2}
          width={EXAMPLE_ICON_SIZE}
          height={EXAMPLE_ICON_SIZE}
          preserveAspectRatio="xMidYMid meet"
          className="assignment-token"
        />
      </svg>
    </div>
  );
}

export default function Chapter1Page() {
  return (
    <section className="chapter-card book-page-section">
      <h2>Chapter 1, Part 1: The Map</h2>
      <div className="book-prose">
        <p>
          To teach a machine what words mean, we first have to turn meaning into a physical location. Let's look at how
          computers draw a map of human language.
        </p>
        <p>
          Imagine a blank piece of graph paper. Let's make the horizontal axis represent <strong>Technology</strong>{' '}
          and the vertical axis represent <strong>Food</strong>.
        </p>
        <p>
          In the Vector Space Model, words aren't letters. They are <strong>coordinates</strong> on this graph.
        </p>
        <p>
          The word <strong>"Laptop"</strong> has nothing to do with food, but everything to do with tech. The machine
          plots it on the horizontal line at <strong>[10, 0]</strong>.
        </p>
        <p>
          The word <strong>"Pizza"</strong> is the opposite. It gets plotted high on the vertical line at{' '}
          <strong>[0, 10]</strong>.
        </p>
      </div>

      <div className="example-graphs" aria-label="Example coordinate maps">
        <ExampleGraph image={laptopImage} alt="Laptop placed at ten zero on a technology and food graph" x={10} y={0} />
        <ExampleGraph image={pizzaImage} alt="Pizza placed at zero ten on a technology and food graph" x={0} y={10} />
      </div>
    </section>
  );
}
