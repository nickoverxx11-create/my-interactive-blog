export default function ProloguePage({ typedFirstLine, typedSecondLine, activeLine }) {
  return (
    <header className="hero book-cover">
      <p className="eyebrow">An Interactive Guide to the Vector Space Model</p>
      <h1>The Meaning Machine: How Search Engines Read Your Mind</h1>
      <div className="hero-detail-row">
        <div className="hero-detail-text">
          <p className="typewriter-line">
            {typedFirstLine}
            {activeLine === 1 ? <span className="typewriter-cursor" aria-hidden="true">|</span> : null}
          </p>
          <p className="typewriter-line">
            {typedSecondLine}
            {activeLine === 2 ? <span className="typewriter-cursor" aria-hidden="true">|</span> : null}
          </p>
          <p>
            When you type "best pizza near me" into a search bar, the computer does not smell the melting cheese or
            feel hunger. To the machine, your words start as symbols with no built-in meaning.
          </p>
          <p>
            Yet in milliseconds, it infers intent. The engine behind that inference is the <strong>Vector Space
            Model</strong>, where language is converted into <strong>coordinates</strong> and compared as geometry.
          </p>
          <p>
            Turn the pages to read this like a living book: each concept isolated, interactive, and animated as if
            you are walking through the machine one chamber at a time.
          </p>
        </div>
      </div>
    </header>
  );
}
