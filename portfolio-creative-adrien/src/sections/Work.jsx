import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw, X } from 'lucide-react';
import { useArc, usePanoramaGesture } from '../components/Panorama';
import { ProjectMedia, Technologies } from '../components/ProjectMedia';
import { OriginalProjects } from './OriginalSections';
import { gallery, projects } from '../data/portfolio';

function FeatureVisual({ project, onOpen, buttonRef }) {
  return (
    <button type="button" className="feature-visual" onClick={onOpen} ref={buttonRef}
      aria-label={`Voir la fiche · ${project.name}`}>
      <div className="project-screen">
        <ProjectMedia project={project} sizes="(min-width: 1024px) 65vw, 90vw" />
      </div>
      {project.mobileImage && (
        <div className="device">
          <img src={project.mobileImage} alt={`Capture mobile de ${project.name}`} loading="lazy" decoding="async" />
        </div>
      )}
    </button>
  );
}

function ProjectDetails({ project, onClose, buttonRef }) {
  return (
    <>
      <button type="button" className="ring-back-return" onClick={onClose} ref={buttonRef} aria-label="Retour à la capture">
        <RotateCcw size={18} aria-hidden="true" />
      </button>
      <div className="ring-back-header">
        <figure className="ring-back-preview">
          <ProjectMedia project={project} sizes="(min-width: 760px) 152px, 96px" />
        </figure>
        <h3 className="ring-back-heading">{project.name}</h3>
      </div>
      <div className="ring-back-content" tabIndex={0} role="group" aria-label="Détails du projet">
        <p>{project.description}</p>
        <div className="feature-copy">
          <div>
            <Technologies items={project.tech} />
            <div className="link-row">
              <a className="button button-accent project-cta" href={project.url || project.source} target="_blank" rel="noopener">
                {project.url ? 'Voir le projet' : 'Voir sur GitHub'} <ArrowUpRight aria-hidden="true" />
              </a>
              {project.url && project.source && <a className="text-link" href={project.source} target="_blank" rel="noopener">Voir le code <ArrowUpRight aria-hidden="true" /></a>}
            </div>
          </div>
          <dl className="feature-facts">
            <div><dt>Mon rôle</dt><dd>{project.role}</dd></div>
            <div><dt>Réalisé</dt><dd>{project.shipped}</dd></div>
            {project.refresh && <div><dt>Actualisation</dt><dd>{project.refresh}</dd></div>}
          </dl>
        </div>
      </div>
    </>
  );
}

function projectFromHash() {
  const match = projects.findIndex(project => `#${project.id}` === location.hash);
  return match < 0 ? 0 : match;
}

function ProjectsRing({ panorama }) {
  const [index, setIndex] = useState(projectFromHash);
  const [flipped, setFlipped] = useState(false);
  const frontButton = useRef(null);
  const backButton = useRef(null);
  const stage = useRef(null);

  const rotation = useRef(null);

  function cancelRotation() {
    rotation.current?.cancel();
    rotation.current = null;
  }

  useEffect(() => cancelRotation, [index, panorama]);

  function flipCard(showBack, animate = false) {
    cancelRotation();
    const card = stage.current.querySelector('[data-placement="front"] .ring-flip');
    const swap = () => {
      flushSync(() => setFlipped(showBack));
      (showBack ? backButton : frontButton).current?.focus({ preventScroll: true });
    };
    if (!animate || !panorama || !card?.animate) {
      swap();
      return;
    }

    // The wider details panel takes over when the card is edge-on.
    const edge = showBack ? -90 : 90;
    const turn = angle => `perspective(1600px) rotateY(${angle}deg)`;
    const outgoing = card.animate(
      { transform: [getComputedStyle(card).transform, turn(edge)] },
      { duration: 210, easing: 'ease-in', fill: 'forwards' },
    );
    rotation.current = outgoing;
    outgoing.onfinish = () => {
      outgoing.cancel();
      swap();
      rotation.current = card.animate(
        { transform: [turn(-edge), turn(0)] },
        { duration: 270, easing: 'ease-out' },
      );
    };
  }

  const project = projects[index];
  const previous = (index + projects.length - 1) % projects.length;
  const next = (index + 1) % projects.length;

  useEffect(() => {
    const syncProject = () => {
      cancelRotation();
      setFlipped(false);
      setIndex(projectFromHash());
    };
    window.addEventListener('hashchange', syncProject);
    return () => window.removeEventListener('hashchange', syncProject);
  }, []);

  function selectProject(selected, animate = true) {
    if (selected === index) return;
    cancelRotation();
    stage.current.dataset.instant = String(!animate);
    const hash = `#${projects[selected].id}`;
    if (location.hash !== hash) history.replaceState(history.state, '', hash);
    setFlipped(false);
    setIndex(selected);
  }

  useArc(stage, panorama, index);
  const gestures = usePanoramaGesture(
    stage,
    (direction, animate) => selectProject(direction < 0 ? previous : next, animate),
    !flipped,
  );

  return (
    <>
      <nav className="project-index" aria-label="Accès direct aux projets">
        {projects.map((item, position) => (
          <a key={item.id} href={`#${item.id}`} aria-current={position === index ? 'true' : undefined}
            onClick={event => {
              if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              selectProject(position, event.detail !== 0);
            }}>
            {item.name}
          </a>
        ))}
      </nav>
      <article className="feature project-ring" id={project.id} data-theme={project.theme}>
        <div className={`ring-stage ${panorama ? 'arc-stage' : 'flat-ring'}`} ref={stage}
          tabIndex={0} role="group" aria-label="Galerie des projets" {...gestures}
          onKeyDown={event => {
            if (flipped && event.key === 'Escape') {
              event.preventDefault();
              flipCard(false);
            } else {
              gestures.onKeyDown(event);
            }
          }}>
          {projects.map((item, position) => {
            const placement = position === index ? 'front' : position === previous ? 'left' : position === next ? 'right' : 'back';
            const isNeighbor = placement === 'left' || placement === 'right';
            const isActive = placement === 'front';
            const showBack = isActive && flipped;
            return (
              <div key={item.id} className="ring-slide" data-placement={placement} data-theme={item.theme}>
                <div className="ring-flip" data-flipped={showBack}>
                  <div className="ring-face ring-face-front" inert={!isActive || showBack} aria-hidden={!isActive || showBack}>
                    <FeatureVisual project={item} onOpen={event => flipCard(true, event.detail > 0)} buttonRef={isActive ? frontButton : null} />
                  </div>
                  <div className="ring-face ring-face-back" inert={!showBack} aria-hidden={!showBack}
                    onClick={event => {
                      if (event.target.closest('a, button') || window.getSelection()?.toString()) return;
                      flipCard(false, true);
                    }}>
                    <ProjectDetails project={item} onClose={event => flipCard(false, event.detail > 0)} buttonRef={isActive ? backButton : null} />
                  </div>
                </div>
                {panorama && isNeighbor && !flipped && (
                  <button type="button" className="ring-select" onClick={() => {
                    stage.current.focus({ preventScroll: true });
                    selectProject(position);
                  }}
                    aria-label={`Afficher ${item.name}`} />
                )}
              </div>
            );
          })}
        </div>
        <div className="ring-caption">
          <button type="button" className="icon-button ring-arrow" onClick={event => selectProject(previous, event.detail !== 0)} aria-label="Projet précédent"><ArrowLeft aria-hidden="true" /></button>
          <header className="feature-heading" aria-live="polite">
            <h3>{project.name}</h3>
            <span className="meta feature-type">{project.type}</span>
            <p className="feature-lead">{project.description}</p>
          </header>
          <button type="button" className="icon-button ring-arrow" onClick={event => selectProject(next, event.detail !== 0)} aria-label="Projet suivant"><ArrowRight aria-hidden="true" /></button>
        </div>
        {!flipped && (
          <button type="button" className="ring-details-toggle" onClick={event => flipCard(true, event.detail > 0)}>
            Voir la fiche du projet <RotateCcw size={16} aria-hidden="true" />
          </button>
        )}
      </article>
    </>
  );
}

function GalleryEntry({ project }) {
  const dialog = useRef(null);
  const titleId = `fiche-${project.id}`;

  return (
    <>
      <button className="gallery-entry" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        <span className="gallery-image">
          {project.image ? <ProjectMedia project={project} sizes="(min-width: 681px) 45vw, 92vw" /> :
            <span className="game-poster" aria-hidden="true"><span>{project.name}</span><small>RPG · Java</small></span>}
        </span>
        <span className="gallery-caption">
          <span><strong>{project.name}</strong><small>{project.type}</small></span>
          <ArrowUpRight aria-hidden="true" />
        </span>
      </button>
      <dialog className="project-dialog" ref={dialog} aria-labelledby={titleId}>
        <div className="dialog-top">
          <h3 id={titleId}>{project.name}</h3>
          <button className="icon-button" aria-label="Fermer la fiche" onClick={() => dialog.current.close()}><X aria-hidden="true" /></button>
        </div>
        <p className="meta">{project.type}</p>
        <p>{project.description}</p>
        <Technologies items={project.tech} />
        {project.role && <p>{project.role}</p>}
        {project.url && <a className="button" href={project.url} target="_blank" rel="noopener">Voir le projet <ArrowUpRight aria-hidden="true" /></a>}
      </dialog>
    </>
  );
}

export function Work({ originalLayout, panorama }) {
  return (
    <>
      {originalLayout && !panorama ? <OriginalProjects /> : (
        <section className="work" id="projets" aria-labelledby="projets-title">
          <div className="page-contours" aria-hidden="true" />
          <div className="wrap">
            <h2 className="display" id="projets-title">Mes projets<span>.</span></h2>
            <ProjectsRing panorama={panorama} />
          </div>
        </section>
      )}
      <section className="gallery" aria-labelledby="galerie-title">
        <div className="page-contours" aria-hidden="true" />
        <div className="wrap">
          <h2 className="display" id="galerie-title">{originalLayout ? 'Autres projets' : 'Mes autres projets'}<span>.</span></h2>
          <div className="gallery-grid">
            {gallery.map(project => <GalleryEntry key={project.id} project={project} />)}
          </div>
        </div>
      </section>
    </>
  );
}
