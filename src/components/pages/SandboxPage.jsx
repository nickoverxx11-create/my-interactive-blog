import SentenceSandboxLab from '../labs/SentenceSandboxLab';

export default function Chapter3Page() {
  return (
    <section className="chapter-card book-page-section">
      <h2>3. The Sentence Sandbox</h2>
      <div className="book-prose">
        <p>
          Single words are easy. Real search is sentence-level. The model averages token weights and emits a vector
          from the origin.
        </p>
        <p>
          Try food-heavy input, tech-heavy input, and mixed input. Watch the arrow move as your sentence drags the
          semantic center of gravity.
        </p>
      </div>
      <SentenceSandboxLab />
    </section>
  );
}
