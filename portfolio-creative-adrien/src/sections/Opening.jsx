import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight } from 'lucide-react';
import { ChapterControls, useArc, usePanoramaGesture } from '../components/Panorama';
import { chapters, profile } from '../data/portfolio';

export function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="titre">
      <div className="hero-stage">
        <div className="page-contours" aria-hidden="true" />
        <div className="hero-visual" data-opening-image>
          <div className="hero-camera" data-hero-camera>
            <img src="./assets/adrien-768.webp" srcSet="./assets/adrien-768.webp 768w, ./assets/adrien-1254.webp 1254w"
              sizes="(max-width: 680px) 100vw, 55vw" width="1254" height="1254" fetchPriority="high"
              alt="Portrait d’Adrien Calvayrac" data-hero-depth />
          </div>
        </div>
        <div className="hero-content">
          <h1 id="titre">
            <span className="mask"><span data-opening-line>{profile.firstName}</span></span>{' '}
            <span className="mask"><span data-opening-line>{profile.lastName}<span className="hero-period">.</span></span></span>
          </h1>
          <div className="hero-support" data-opening-support>
            <p className="hero-role">Développement Web<br />&amp; Gestion de Projet Digital</p>
            <p className="availability hero-mobile-availability">{profile.availability}</p>
            <p className="hero-description">Étudiant à Epitech Lyon, je développe des applications web et m’appuie sur mon expérience en management de projet.</p>
            <a className="button button-accent" href="#projets">Explorer mes projets <ArrowDownRight aria-hidden="true" /></a>
          </div>
        </div>
      </div>
      <div className="hero-footer">
        <p className="availability hero-availability">{profile.availability}</p>
        <span>{profile.location}</span>
        <a href="#parcours">Défiler <ArrowDown size={16} aria-hidden="true" /></a>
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
    if (index < 0 || index >= chapters.length || index === activeChapter) return;
    track.current.dataset.instant = String(!animate);
    history.pushState(history.state, '', `#chapitre-${index + 1}`);
    setActiveChapter(index);
  }

  useArc(track, panorama, activeChapter);
  const gestures = usePanoramaGesture((direction, animate) => selectChapter(activeChapter + direction, animate), panorama);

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
            const distance = Math.abs(index - activeChapter);
            return (
              <li key={chapter.title} className="chapter" id={`chapitre-${index + 1}`} data-distance={distance}>
                <div className="chapter-panel" inert={panorama && distance !== 0}>
                  <p className="meta chapter-name">{chapter.title}</p>
                  <h3>{chapter.heading}</h3>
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
