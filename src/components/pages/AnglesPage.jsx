import { BlockMath } from 'react-katex';

export default function Chapter4Page() {
  return (
    <section className="chapter-card book-page-section">
      <h2>4. Why Angles Matter More Than Distance</h2>
      <div className="book-prose">
        <p>
          A long encyclopedia and a short tweet can discuss the same topic. Their vector lengths differ, but their
          direction can match.
        </p>
        <p>
          That is why ranking relies on <strong>cosine similarity</strong>: the angle between vectors, not the raw
          Euclidean distance between arrow tips.
        </p>
      </div>
      <div className="equation compact" aria-label="Cosine similarity equation">
        <BlockMath math={'\\text{Similarity}=\\cos(\\theta)=\\frac{\\mathbf{A}\\cdot\\mathbf{B}}{\\|\\mathbf{A}\\|\\|\\mathbf{B}\\|}'} />
      </div>
      <p className="book-note">
        If two arrows are aligned, cosine approaches 1. If they are orthogonal, cosine approaches 0.
      </p>
    </section>
  );
}
