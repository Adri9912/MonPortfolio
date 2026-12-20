import { StrictMode, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800.css';
import { Navigation } from './components/Navigation';
import { Hero, Story } from './sections/Opening';
import { OriginalStory, OriginalSkills } from './sections/OriginalSections';
import { Work } from './sections/Work';
import { Skills, Contact } from './sections/Closing';
import { ContactPage } from './sections/ContactPage';
import { usePortfolioMotion } from './animations/usePortfolioMotion';
import './styles/site.css';
import './styles/original-responsive.css';
import './styles/panorama.css';

const narrowLayout = matchMedia('(width < 900px)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const supportsPanorama = CSS.supports('transform', 'translateZ(1px)') && 'ResizeObserver' in window;

function subscribeToMotion(callback) {
  reducedMotion.addEventListener('change', callback);
  return () => reducedMotion.removeEventListener('change', callback);
}

function subscribeToLayout(callback) {
  narrowLayout.addEventListener('change', callback);
  return () => narrowLayout.removeEventListener('change', callback);
}

function Portfolio({ contactPage }) {
  const originalLayout = useSyncExternalStore(subscribeToLayout, () => narrowLayout.matches);
  return contactPage ? <ContactPage originalLayout={originalLayout} /> : <App originalLayout={originalLayout} />;
}

function App({ originalLayout }) {
  const root = useRef(null);
  const [spatial, setSpatial] = useState(true);
  const reduce = useSyncExternalStore(subscribeToMotion, () => reducedMotion.matches);
  const panorama = !originalLayout && supportsPanorama && spatial && !reduce;
  usePortfolioMotion(root, originalLayout);

  useLayoutEffect(() => {
    const page = root.current;
    const header = page.querySelector('.header');
    const sections = [...page.querySelectorAll('.hero, #parcours, #projets, #competences')];
    let frame = 0;

    function updateHeader() {
      frame = 0;
      const edge = header.getBoundingClientRect().bottom + 1;
      const section = sections.find(element => {
        const { top, bottom } = element.getBoundingClientRect();
        return top <= edge && bottom > edge;
      });
      header.dataset.section = section ? section.id || 'hero' : '';
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateHeader);
    }

    const layout = 'ResizeObserver' in window ? new ResizeObserver(scheduleUpdate) : null;
    layout?.observe(page);
    layout?.observe(header);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    updateHeader();

    return () => {
      cancelAnimationFrame(frame);
      layout?.disconnect();
      window.removeEventListener('scroll', scheduleUpdate);
    };
  }, []);

  useLayoutEffect(() => {
    const hash = window.location.hash;
    const target = document.getElementById(hash.slice(1));
    if (!target) return;

    let cancelled = false;
    document.fonts.ready.then(() => {
      if (!cancelled && window.location.hash === hash) {
        const section = target.closest('.project-ring, .arc-stage') ? target.closest('section') : target;
        section.scrollIntoView({ behavior: 'instant' });
      }
    });
    return () => { cancelled = true; };
  }, []);

  const preference = !originalLayout && supportsPanorama && !reduce && (
    <div className="wrap panorama-preference">
      <button type="button" aria-pressed={panorama} onClick={() => setSpatial(value => !value)}>Galeries 3D</button>
    </div>
  );

  return (
    <div id="haut" ref={root} className={originalLayout ? 'original-responsive' : undefined}>
      <Navigation originalLayout={originalLayout} />
      <main id="contenu" tabIndex={-1}>
        <Hero originalLayout={originalLayout} />
        {originalLayout
          ? <OriginalStory />
          : <Story panorama={panorama} preference={preference} />}
        <Work originalLayout={originalLayout} panorama={panorama} />
        {originalLayout ? <OriginalSkills /> : <Skills />}
      </main>
      <Contact />
    </div>
  );
}

const mount = document.getElementById('root');
const root = createRoot(mount);

if (import.meta.env.DEV && new URLSearchParams(location.search).has('maquettes-projets')) {
  import('./previews/ProjectPreviews').then(({ default: ProjectPreviews }) => {
    root.render(<StrictMode><ProjectPreviews /></StrictMode>);
  });
} else {
  root.render(<StrictMode><Portfolio contactPage={mount.dataset.page === 'contact'} /></StrictMode>);
}
