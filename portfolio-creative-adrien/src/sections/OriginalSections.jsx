import { ArrowUpRight } from 'lucide-react';
import { ProjectFacts, ProjectMedia, Technologies } from '../components/ProjectMedia';
import { chapters, projects, skills } from '../data/portfolio';
import { ChapterHeading } from './Opening';

export function OriginalStory() {
  return (
    <section className="story" id="parcours" aria-labelledby="parcours-title" data-story>
      <div className="page-contours" aria-hidden="true" />
      <div className="wrap story-grid">
        <div className="story-aside">
          <div data-story-pin>
            <h2 id="parcours-title" className="display">Mon<br />parcours<span>.</span></h2>
            <ol className="story-index">
              {chapters.map((chapter, index) => (
                <li key={chapter.title} data-story-step>
                  <a href={`#chapitre-${index + 1}`}>{chapter.title}</a>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <ol className="story-chapters">
          {chapters.map((chapter, index) => (
            <li key={chapter.title} className="chapter" id={`chapitre-${index + 1}`} data-chapter>
              <p className="meta chapter-name">{chapter.title}</p>
              <h3 className="mask"><span data-scroll-title><ChapterHeading heading={chapter.heading} highlight={chapter.highlight} /></span></h3>
              <p>{chapter.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function FeatureVisual({ project }) {
  const action = project.url ? 'Voir le projet' : 'Voir le code';

  return (
    <a className="feature-visual" href={project.url || project.source} target="_blank" rel="noopener" aria-label={`${action} · ${project.name}`} data-image-reveal>
      <div className="project-screen" data-image-depth>
        <ProjectMedia project={project} sizes="(min-width: 1024px) 65vw, 90vw" />
      </div>
      {project.mobileImage && (
        <div className="device" data-device-depth>
          <img src={project.mobileImage} alt={`Capture mobile de ${project.name}`} loading="lazy" decoding="async" />
        </div>
      )}
    </a>
  );
}

function FeaturedProject({ project }) {
  return (
    <article className="feature" id={project.id} data-theme={project.theme}>
      <header className="feature-heading">
        <h3 className="mask"><span data-scroll-title>{project.name}</span></h3>
        <span className="meta feature-type">{project.type}</span>
      </header>
      <FeatureVisual project={project} />
      <div className="feature-copy">
        <div>
          <p className="feature-lead">{project.description}</p>
          <Technologies items={project.tech} />
          <div className="link-row">
            <a className="button button-accent project-cta" href={project.url || project.source} target="_blank" rel="noopener">
              {project.url ? 'Voir le projet' : 'Voir sur GitHub'} <ArrowUpRight aria-hidden="true" />
            </a>
            {project.url && project.source && <a className="text-link" href={project.source} target="_blank" rel="noopener">Voir le code <ArrowUpRight aria-hidden="true" /></a>}
          </div>
        </div>
        <ProjectFacts project={project} />
      </div>
    </article>
  );
}

export function OriginalProjects() {
  return (
      <section className="work" id="projets" aria-labelledby="projets-title">
        <div className="page-contours" aria-hidden="true" />
        <div className="wrap">
          <h2 className="display mask" id="projets-title"><span data-scroll-title>Projets choisis<span>.</span></span></h2>
          <nav className="project-index" aria-label="Accès direct aux projets">
            {projects.map(project => <a key={project.id} href={`#${project.id}`}>{project.name}</a>)}
          </nav>
          <div className="feature-list">
            {projects.map(project => <FeaturedProject key={project.id} project={project} />)}
          </div>
        </div>
      </section>
  );
}

export function OriginalSkills() {
  return (
    <section className="skills" id="competences" aria-labelledby="competences-title">
      <div className="page-contours" aria-hidden="true" />
      <div className="wrap skill-grid">
        <h2 className="display" id="competences-title">Compétences<span>.</span></h2>
        <div>
          {skills.map(({ label, items }) => (
            <div className="skill-row" key={label}>
              <h3>{label}</h3>
              <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
