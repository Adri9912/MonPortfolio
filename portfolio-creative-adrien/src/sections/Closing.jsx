import { useState } from 'react';
import { ArrowUpRight, ClipboardList, Code2, Wrench } from 'lucide-react';
import { PageSignature } from '../components/PageSignature';
import { profile, skills } from '../data/portfolio';

const skillIcons = [Code2, Wrench, ClipboardList];

export function Skills() {
  const [activeFilter, setActiveFilter] = useState(null);

  return (
    <section className="skills" id="competences" aria-labelledby="competences-title">
      <div className="page-contours" aria-hidden="true" />
      <div className="wrap">
        <h2 className="display" id="competences-title">Compétences<span>.</span></h2>
        <div className="skill-filters" role="group" aria-label="Filtrer les compétences">
          <button type="button" aria-pressed={activeFilter === null} onClick={() => setActiveFilter(null)}>Toutes</button>
          {skills.map(({ label }) => (
            <button type="button" key={label} aria-pressed={activeFilter === label}
              onClick={() => setActiveFilter(label)}>{label}</button>
          ))}
        </div>
        <div className="skill-results" aria-live="polite">
          {skills.map(({ label, items }, index) => {
            const Icon = skillIcons[index];
            return (
              <div className="skill-row" key={label} hidden={activeFilter !== null && activeFilter !== label}>
                <h3><Icon size={22} aria-hidden="true" />{label}</h3>
                <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="page-contours" aria-hidden="true" />
      <div className="wrap">
        <h2 className="mask" id="contact-title"><span data-scroll-title>On en parle<span>?</span></span></h2>
        <div className="contact-actions">
          <p>Un projet web, une alternance ou une conversation sur ce que nous pourrions construire ensemble.</p>
          <a className="button" href="./contact.html">Me contacter <span className="mail-icon"><ArrowUpRight aria-hidden="true" /></span></a>
        </div>
        <div className="contact-footer">
          <a className="text-link social-link" href={profile.github}><img src="./assets/github.svg" width="20" height="20" alt="" /> GitHub</a>
          <a className="text-link social-link" href={profile.linkedin}><img src="./assets/linkedin.svg" width="20" height="20" alt="" /> LinkedIn</a>
        </div>
        <PageSignature />
      </div>
    </footer>
  );
}
