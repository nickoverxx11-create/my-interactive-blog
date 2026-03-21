import { useEffect, useMemo, useState } from 'react';
import 'katex/dist/katex.min.css';
import './App.css';
import ProloguePage from './components/pages/ProloguePage';
import Chapter1Page from './components/pages/MapPage';
import Chapter2Page from './components/pages/MeaningPage';
import Chapter3Page from './components/pages/SandboxPage';
import Chapter4Page from './components/pages/AnglesPage';
import Chapter5Page from './components/pages/EpiloguePage';

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

const PAGE_CONFIG = [
  {
    id: 'prologue',
    chapter: 'Prologue',
    title: 'The Meaning Machine: How Search Engines Read Your Mind',
    render: (props) => <ProloguePage {...props} />,
  },
  {
    id: 'map',
    chapter: 'Chapter 1',
    title: 'Chapter 1, Part 1: The Map',
    render: () => <Chapter1Page />,
  },
  {
    id: 'meaning',
    chapter: 'Chapter 1',
    title: 'Chapter 1, Part 2: Assigning Meaning',
    render: () => <Chapter2Page />,
  },
  {
    id: 'sandbox',
    chapter: 'Chapter 2',
    title: 'The Sentence Sandbox',
    render: () => <Chapter3Page />,
  },
  {
    id: 'angles',
    chapter: 'Chapter 3',
    title: 'Why Angles Matter More Than Distance',
    render: () => <Chapter4Page />,
  },
  {
    id: 'epilogue',
    chapter: 'Epilogue',
    title: 'You Are Operating the Search Engine',
    render: () => <Chapter5Page />,
  },
];

export default function App() {
  const typewriterText = '> SYSTEM INITIALIZED...';
  const secondParagraphText = '> USER CONNECTION DETECTED.';

  const [typedFirstLine, setTypedFirstLine] = useState('');
  const [typedSecondLine, setTypedSecondLine] = useState('');
  const [activeLine, setActiveLine] = useState(1);

  const [currentPage, setCurrentPage] = useState(0);
  const [turnDirection, setTurnDirection] = useState('next');
  const [isTurning, setIsTurning] = useState(false);

  const pages = useMemo(() => PAGE_CONFIG, []);

  useEffect(() => {
    let firstIndex = 0;
    let secondIndex = 0;
    let isWaiting = false;
    let waitTimer = null;

    const timer = window.setInterval(() => {
      if (isWaiting) {
        return;
      }

      if (firstIndex <= typewriterText.length) {
        setActiveLine(1);
        setTypedFirstLine(typewriterText.slice(0, firstIndex));
        firstIndex += 1;
        return;
      }

      if (secondIndex <= secondParagraphText.length) {
        setActiveLine(2);
        setTypedSecondLine(secondParagraphText.slice(0, secondIndex));
        secondIndex += 1;
        return;
      }

      isWaiting = true;
      waitTimer = window.setTimeout(() => {
        firstIndex = 0;
        secondIndex = 0;
        isWaiting = false;
        setTypedFirstLine('');
        setTypedSecondLine('');
        setActiveLine(1);
      }, 2000);
    }, 50);

    return () => {
      window.clearInterval(timer);
      if (waitTimer) {
        window.clearTimeout(waitTimer);
      }
    };
  }, [typewriterText, secondParagraphText]);

  function navigatePage(nextIndex) {
    const bounded = clamp(nextIndex, 0, pages.length - 1);
    if (bounded === currentPage) {
      return;
    }
    setTurnDirection(bounded > currentPage ? 'next' : 'prev');
    setCurrentPage(bounded);
    setIsTurning(true);
    window.setTimeout(() => setIsTurning(false), 520);
  }

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        navigatePage(currentPage + 1);
      }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        navigatePage(currentPage - 1);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPage, pages.length]);

  const current = pages[currentPage];

  return (
    <main className="page-shell book-reader">
      <section className="book-frame" aria-label="Interactive reading book">
        <div className="book-glow" aria-hidden="true" />
        <div className="book-spine" aria-hidden="true" />

        <article
          key={current.id}
          className={`book-page book-page-flat ${isTurning ? `turn-${turnDirection}` : ''}`}
        >
          {current.render({ typedFirstLine, typedSecondLine, activeLine })}
        </article>

        <footer className="book-nav">
          <button
            type="button"
            className="book-btn"
            onClick={() => navigatePage(currentPage - 1)}
            disabled={currentPage === 0}
            aria-label="Previous Page"
          >
            <i className="fi fi-rr-angle-small-left" aria-hidden="true" />
          </button>

          <div className="book-dots" aria-label="Page selector">
            {pages.map((page, index) => (
              <button
                key={page.id}
                type="button"
                className={index === currentPage ? 'book-dot active' : 'book-dot'}
                onClick={() => navigatePage(index)}
                aria-label={`Go to ${page.chapter}`}
              />
            ))}
          </div>

          <button
            type="button"
            className="book-btn"
            onClick={() => navigatePage(currentPage + 1)}
            disabled={currentPage === pages.length - 1}
            aria-label="Next Page"
          >
            <i className="fi fi-rr-angle-small-right" aria-hidden="true" />
          </button>
        </footer>
      </section>
    </main>
  );
}
