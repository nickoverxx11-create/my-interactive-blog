import coverImage from '../../assets/2.png';

export default function ProloguePage({ typedFirstLine, typedSecondLine, activeLine }) {
  return (
    <header className="hero book-cover">
      <p className="eyebrow">An Interactive Guide to the Vector Space Model</p>
      <h1>
        The Meaning Machine:
        <br />
        How Search Engines Read Your Mind
      </h1>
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
            When you type "best pizza near me" into a search bar, the computer doesn't smell the melting cheese or
            understand the concept of hunger. To a machine, your words are just meaningless symbols.
          </p>
          <p>
            Yet, it reads your intent in milliseconds. How?
          </p>
          <p>
            At the core of this machine is the <strong>Vector Space Model (VSM)</strong>. First pioneered in 1975 for
            the{' '}
            <a
              className="hero-link"
              href="https://en.wikipedia.org/wiki/SMART_Information_Retrieval_System"
              target="_blank"
              rel="noreferrer"
            >
              SMART Information Retrieval System
            </a>
            , VSM is the algebraic engine that translates text into vectors (mathematical arrows).
          </p>
          <p>
            By converting language into coordinates, the system no longer has to "understand" words. It just measures
            the distance between them. The closer the arrows, the more relevant the documents. It's the hidden math
            powering every search, filter, and ranking on the web.
          </p>
          <p>
          </p>
          <p>
            Today, you aren't just going to read about how search works. You're going to take the controls and operate
            the meaning machine yourself.
          </p>
        </div>
        <section className="hero-image-wrap" aria-label="Cover illustration">
          <img src={coverImage} alt="Cover illustration" className="hero-image" />
        </section>
      </div>
    </header>
  );
}
