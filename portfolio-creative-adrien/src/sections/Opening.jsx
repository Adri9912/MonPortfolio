import { useRef, useState } from 'react';
import { ArrowDown, ArrowDownRight } from 'lucide-react';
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

export function Story() {
  const [activeChapter, setActiveChapter] = useState(0);
  const trackRef = useRef(null);

  function openChapter(event, index) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const track = trackRef.current;
    if (track.scrollWidth <= track.clientWidth) return;

    event.preventDefault();
    const chapter = track.children[index];
    const hash = `#${chapter.id}`;
    if (window.location.hash !== hash) window.history.pushState(null, '', hash);

    track.scrollTo({
      left: chapter.offsetLeft - track.firstElementChild.offsetLeft,
      behavior: event.detail === 0 ? 'instant' : 'smooth',
    });
  }

  function updateActiveChapter({ currentTarget: track }) {
    if (track.scrollWidth <= track.clientWidth) return;

    const first = track.firstElementChild.offsetLeft;
    const center = track.scrollLeft;
    let closest = 0;
    for (let index = 1; index < track.children.length; index += 1) {
      if (Math.abs(track.children[index].offsetLeft - first - center) <
          Math.abs(track.children[closest].offsetLeft - first - center)) {
        closest = index;
      }
    }
    setActiveChapter(closest);
  }

  return (
    <section className="story" id="parcours" aria-labelledby="parcours-title">
      <div className="page-contours" aria-hidden="true" />
      <div className="wrap story-grid">
        <h2 id="parcours-title" className="display">Mon parcours<span>.</span></h2>
        <ol className="story-index">
          {chapters.map((chapter, index) => (
            <li key={chapter.title}>
              <a href={`#chapitre-${index + 1}`} className={index === activeChapter ? 'is-current' : undefined}
                onClick={event => openChapter(event, index)}>
                {chapter.title}
              </a>
            </li>
          ))}
        </ol>
        <ol className="story-chapters" ref={trackRef} tabIndex={0} aria-labelledby="parcours-title" onScroll={updateActiveChapter}>
          {chapters.map((chapter, index) => (
            <li key={chapter.title} className="chapter" id={`chapitre-${index + 1}`}
              data-position={index === activeChapter ? 'current' : index < activeChapter ? 'previous' : 'next'}>
              <div className="chapter-panel">
                <p className="meta chapter-name">{chapter.title}</p>
                <h3>{chapter.heading}</h3>
                <p>{chapter.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
