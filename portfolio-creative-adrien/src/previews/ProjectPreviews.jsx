import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { ProjectMedia, Technologies } from '../components/ProjectMedia';
import { projects } from '../data/portfolio';
import './project-previews.css';

const variants = [
  ['panorama', 'Galerie panoramique'],
  ['deformation', 'Carrousel avec déformation'],
  ['minimaliste', 'Galerie minimaliste'],
  ['accordeon', 'Galerie avec accordéon'],
];

function ProjectInformation({ project }) {
  return (
    <div className="preview-information">
      <div>
        <h2>{project.name}</h2>
        <p className="meta">{project.type}</p>
      </div>
      <div>
        <p>{project.description}</p>
        <Technologies items={project.tech} />
        <div className="link-row">
          {project.url && <a className="text-link" href={project.url}>Voir le projet <ArrowUpRight aria-hidden="true" /></a>}
          {project.source && <a className="text-link" href={project.source}>{project.url ? 'Voir le code' : 'Voir sur GitHub'} <ArrowUpRight aria-hidden="true" /></a>}
        </div>
        <dl className="feature-facts">
          <div><dt>Mon rôle</dt><dd>{project.role}</dd></div>
          <div><dt>Réalisé</dt><dd>{project.shipped}</dd></div>
          {project.refresh && <div><dt>Actualisation</dt><dd>{project.refresh}</dd></div>}
        </dl>
      </div>
    </div>
  );
}

function Capture({ project, sizes }) {
  return <div className="preview-capture"><ProjectMedia project={project} sizes={sizes} /></div>;
}

function tiltProjectCard(event) {
  if (event.pointerType !== 'mouse') return;

  const card = event.currentTarget;
  const { left, top, width, height } = card.parentElement.getBoundingClientRect();
  const x = (event.clientX - left) / width - 0.5;
  const y = (event.clientY - top) / height - 0.5;
  card.style.setProperty('--tilt-x', `${-y * 14}deg`);
  card.style.setProperty('--tilt-y', `${x * 18}deg`);
}

function resetProjectCard({ currentTarget: card }) {
  card.style.removeProperty('--tilt-x');
  card.style.removeProperty('--tilt-y');
}

function AccordionGallery() {
  const [selection, setSelection] = useState({ project: projects[0], open: true });
  const { project, open } = selection;

  return (
    <section className="preview-accordion" aria-label="Galerie avec accordéon">
      <ul className="preview-accordion-strip">
        {projects.map(item => (
          <li key={item.id}>
            <button type="button" id={`onglet-${item.id}`} aria-expanded={open && project === item}
              aria-controls="fiche-projet" onPointerMove={tiltProjectCard} onPointerLeave={resetProjectCard}
              onClick={() => setSelection({ project: item, open: project !== item || !open })}>
              <Capture project={item} sizes="(min-width: 760px) 25vw, 65vw" />
              <span className="preview-accordion-label">{item.name}<ChevronDown size={18} aria-hidden="true" /></span>
            </button>
          </li>
        ))}
      </ul>
      <div className="preview-accordion-panel" id="fiche-projet" role="region"
        aria-labelledby={`onglet-${project.id}`} data-open={open} inert={!open}>
        <div className="preview-accordion-clip">
          <div className="preview-accordion-content" key={project.id}>
            <Capture project={project} sizes="(min-width: 900px) 48vw, 90vw" />
            <ProjectInformation project={project} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProjectPreviews() {
  const requestedVariant = new URLSearchParams(location.search).get('maquettes-projets');
  const [variant, setVariant] = useState(variants.find(([id]) => id === requestedVariant)?.[0] ?? 'panorama');
  const [slide, setSlide] = useState({ index: 0, direction: 0 });
  const { index, direction } = slide;
  const project = projects[index];
  const previous = (index + projects.length - 1) % projects.length;
  const next = (index + 1) % projects.length;

  return (
    <main className="project-preview">
      <div className="wrap">
        <a className="text-link preview-back" href="./#projets"><ArrowLeft aria-hidden="true" /> Retour au portfolio</a>
        <h1 className="display">Projets choisis<span>.</span></h1>
        <div className="preview-options" role="group" aria-label="Choisir une maquette">
          {variants.map(([id, label]) => (
            <button key={id} type="button" aria-pressed={variant === id} onClick={() => setVariant(id)}>{label}</button>
          ))}
        </div>
        {variant === 'accordeon' ? <AccordionGallery /> : variant === 'minimaliste' ? (
          <div className="preview-grid">
            {projects.map(item => (
              <article key={item.id}>
                <a className="preview-image-link" href={item.url || item.source} aria-label={item.name}>
                  <Capture project={item} sizes="(min-width: 760px) 45vw, 90vw" />
                </a>
                <ProjectInformation project={item} />
              </article>
            ))}
          </div>
        ) : (
          <section aria-label={variants.find(([id]) => id === variant)[1]}>
            <div className={`preview-stage preview-stage--${variant}`}>
              {variant === 'panorama' && (
                <button className="preview-side preview-side--left" onClick={() => setSlide({ index: previous, direction: -1 })} aria-label={projects[previous].name}>
                  <Capture project={projects[previous]} sizes="20vw" />
                </button>
              )}
              <div key={project.id} className="preview-center" data-direction={direction}>
                <Capture project={project} sizes="(min-width: 760px) 72vw, 90vw" />
              </div>
              {variant === 'panorama' && (
                <button className="preview-side preview-side--right" onClick={() => setSlide({ index: next, direction: 1 })} aria-label={projects[next].name}>
                  <Capture project={projects[next]} sizes="20vw" />
                </button>
              )}
            </div>
            <div className="preview-controls">
              <button type="button" onClick={() => setSlide({ index: previous, direction: -1 })} aria-label="Projet précédent"><ArrowLeft aria-hidden="true" /></button>
              <output aria-live="polite">{index + 1} / {projects.length} · {project.name}</output>
              <button type="button" onClick={() => setSlide({ index: next, direction: 1 })} aria-label="Projet suivant"><ArrowRight aria-hidden="true" /></button>
            </div>
            <ProjectInformation project={project} />
          </section>
        )}
      </div>
    </main>
  );
}
