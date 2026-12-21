import { ArrowUpRight, ClipboardList, Code2, Wrench } from 'lucide-react';
import { PageSignature } from '../components/PageSignature';
import { profile, skills } from '../data/portfolio';

const skillIcons = [Code2, Wrench, ClipboardList];

export function Skills() {
  return (
    <section className="skills" id="competences" aria-labelledby="competences-title">
      <div className="page-contours" aria-hidden="true" />
      <div className="wrap">
        <h2 className="display" id="competences-title">Compétences<span>.</span></h2>
        <div className="skill-results">
          {skills.map(({ label, items }, index) => {
            const Icon = skillIcons[index];
            return (
              <div className="skill-row" key={label}>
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
      </div>
      <div className="contact-footer-band">
        <div className="contact-footer wrap">
          <a className="text-link social-link" href={profile.github}><img src="./assets/github.svg" width="20" height="20" alt="" /> GitHub</a>
          <a className="text-link social-link" href={profile.linkedin}><img src="./assets/linkedin.svg" width="20" height="20" alt="" /> LinkedIn</a>
          <PageSignature />
        </div>
      </div>
    </footer>
  );
}
