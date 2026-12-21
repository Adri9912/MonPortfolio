import { Availability } from '../components/Availability';
import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight, ChevronDown } from 'lucide-react';
import { ChapterControls, useArc, usePanoramaGesture, wrapCard } from '../components/Panorama';
import { chapters, profile } from '../data/portfolio';

export function ChapterHeading({ heading, highlight }) {
  if (!highlight) return heading;
  const index = heading.indexOf(highlight);
  if (index === -1) return heading;
  return (
    <>
      {heading.slice(0, index)}
      <span className="chapter-highlight">{highlight}</span>
      {heading.slice(index + highlight.length)}
    </>
  );
}

function closeExploreMenu(event) {
  event.currentTarget.closest('details').open = false;
}

export function Hero({ originalLayout }) {
  return (
    <section className="hero" aria-labelledby="titre">
      <div className="hero-stage">
        <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
          <defs>
            <filter id="portrait-background" colorInterpolationFilters="sRGB">
              {/* Fade only the near-white studio background before applying the portrait tone. */}
              <feColorMatrix type="matrix" values="1 0 0 0 0
                                                    0 1 0 0 0
                                                    0 0 1 0 0
                                                   -4 -8 -4 0 15.8" />
            </filter>
          </defs>
        </svg>
        <div className="page-contours" aria-hidden="true">
          <div className="hero-light" />
        </div>
        <div className="hero-visual">
          <div className="hero-camera" data-hero-camera>
            <img src="./assets/adrien-768.webp" srcSet="./assets/adrien-768.webp 768w, ./assets/adrien-1254.webp 1254w"
              sizes="(max-width: 680px) 100vw, 64vw" width="1254" height="1254" fetchPriority="high"
              alt="Portrait d’Adrien Calvayrac" data-hero-depth />
          </div>
        </div>
        <div className="hero-content wrap">
          <h1 id="titre">
            <span className="mask"><span>{profile.firstName}</span></span>{' '}
            <span className="mask"><span>{profile.lastName}<span className="hero-period">.</span></span></span>
          </h1>
          <div className="hero-support">
            <p className="hero-role">Développement Web<br />&amp; Gestion de Projet Digital</p>
            <Availability className="hero-mobile-availability" />
            <p className="hero-description">Étudiant à Epitech Lyon, je développe des applications web et m’appuie sur mon expérience en management de projet.</p>
            {originalLayout ? (
              <a className="button button-accent" href="#projets">Explorer mes projets <ArrowDownRight aria-hidden="true" /></a>
            ) : <details className="hero-explore" onKeyDown={event => {
              if (event.key !== 'Escape' || !event.currentTarget.open) return;
              event.currentTarget.open = false;
              event.currentTarget.querySelector('summary').focus();
            }}>
              <summary className="button button-accent">Explorer <ChevronDown aria-hidden="true" /></summary>
              <nav aria-label="Explorer le portfolio">
                <a href="#parcours" onClick={closeExploreMenu}>Mon parcours</a>
                <a href="#projets" onClick={closeExploreMenu}>Mes projets</a>
                <a href="#competences" onClick={closeExploreMenu}>Compétences</a>
              </nav>
            </details>}
          </div>
        </div>
      </div>
      <div className="hero-footer-band">
        <div className="hero-footer wrap">
          <Availability className="hero-availability" />
          <span>{profile.location}</span>
          <a href="#parcours">Défiler <ArrowDown size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}

function chapterFromHash() {
  const index = chapters.findIndex((_, position) => location.hash === `#chapitre-${position + 1}`);
  return Math.max(0, index);
}

export function Story({ panorama, preference }) {
  const [activeChapter, setActiveChapter] = useState(chapterFromHash);
  const track = useRef(null);

  useEffect(() => {
    const sync = () => setActiveChapter(chapterFromHash());
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  function selectChapter(index, animate = true) {
    const selected = wrapCard(index, chapters.length);
    if (selected === activeChapter) return;
    track.current.dataset.instant = String(!animate);
    history.pushState(history.state, '', `#chapitre-${selected + 1}`);
    setActiveChapter(selected);
  }

  useArc(track, panorama, activeChapter);
  const gestures = usePanoramaGesture(track, (direction, animate) => selectChapter(activeChapter + direction, animate), panorama);

  return (
    <section className="story" id="parcours" aria-labelledby="parcours-title">
      <div className="page-contours" aria-hidden="true" />
      {preference}
      <div className="wrap story-grid">
        <h2 id="parcours-title" className="display">Mon parcours<span>.</span></h2>
        <ol className="story-index">
          {chapters.map((chapter, index) => (
            <li key={chapter.title}>
              <a href={`#chapitre-${index + 1}`} className={index === activeChapter && panorama ? 'is-current' : undefined}
                aria-current={index === activeChapter && panorama ? 'true' : undefined}
                onClick={event => {
                  if (!panorama || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  selectChapter(index, event.detail !== 0);
                }}>
                {chapter.title}
              </a>
            </li>
          ))}
        </ol>
        <ol className={`story-chapters ${panorama ? 'arc-stage' : 'flat-story'}`} ref={track}
          tabIndex={panorama ? 0 : undefined} aria-labelledby="parcours-title" {...gestures}>
          {chapters.map((chapter, index) => {
            const difference = Math.abs(index - activeChapter);
            const distance = Math.min(difference, chapters.length - difference);
            return (
              <li key={chapter.title} className="chapter" id={`chapitre-${index + 1}`} data-distance={distance}>
                <div className="chapter-panel" inert={panorama && distance !== 0}>
                  <p className="meta chapter-name">{chapter.title}</p>
                  <h3><ChapterHeading heading={chapter.heading} highlight={chapter.highlight} /></h3>
                  <p>{chapter.text}</p>
                </div>
                {panorama && distance === 1 && <button type="button" className="ring-select"
                  onClick={() => {
                    track.current.focus({ preventScroll: true });
                    selectChapter(index);
                  }} aria-label={`Afficher ${chapter.title}`} />}
              </li>
            );
          })}
        </ol>
        {panorama && <ChapterControls active={activeChapter} count={chapters.length} onSelect={selectChapter} />}
      </div>
    </section>
  );
}
