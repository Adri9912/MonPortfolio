import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioMotion(root, originalLayout) {
  useLayoutEffect(() => {
    if (originalLayout || !matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    if ((location.hash && location.hash !== '#haut') || window.scrollY > 24) return;

    const sessionKey = 'portfolio-aperture-played';
    try {
      if (sessionStorage.getItem(sessionKey)) return;
    } catch {
      // The intro still works when storage is disabled.
    }

    const page = root.current;
    page.classList.add('play-opening');
    const endIntro = () => {
      page.classList.remove('play-opening');
      try {
        sessionStorage.setItem(sessionKey, 'true');
      } catch {
        // The intro can still finish when storage is disabled.
      }
    };
    const timeout = window.setTimeout(endIntro, 1950);

    return () => {
      window.clearTimeout(timeout);
      page.classList.remove('play-opening');
    };
  }, [root, originalLayout]);

  useLayoutEffect(() => {
    const select = gsap.utils.selector(root);
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const replay = { start: 'top bottom', end: 'bottom top', toggleActions: 'restart reset restart reset' };
      if (originalLayout) {
        const [hero] = select('.hero');
        const [firstName, lastName] = select('[data-opening-line]');
        const opening = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: { ...replay, trigger: hero },
        });

        opening
          .from(select('[data-opening-image]'), {
            clipPath: 'inset(0 0 100% 0)', duration: 0.88,
          }, 0)
          .from(firstName, { yPercent: 105, duration: 0.68 }, 0.06)
          .from(lastName, { yPercent: 105, duration: 0.73 }, 0.19)
          .from(select('[data-opening-support]'), {
            y: 12, opacity: 0, duration: 0.45,
          }, 0.36);
        opening.timeScale(0.85);
      }

      for (const title of select('[data-scroll-title]')) {
        gsap.from(title, {
          yPercent: 90, duration: 0.75, ease: 'power3.out',
          scrollTrigger: { ...replay, trigger: title.parentElement },
        });
      }

      for (const visual of select('[data-image-reveal]')) {
        gsap.from(visual, {
          clipPath: 'inset(9% 0 9% 0)', opacity: 0.66, duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { ...replay, trigger: visual },
        });
      }
    });

    media.add('(min-width: 900px) and (min-height: 650px) and (prefers-reduced-motion: no-preference)', () => {
      const [portrait] = select('[data-hero-depth]');

      gsap.to(portrait, {
        y: 20, scale: 1.1, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
    });

    media.add('(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const [stage] = select('.hero-stage');
      const [light] = select('.hero-light');
      const [name] = select('.hero h1');
      const [camera] = select('[data-hero-camera]');
      const moveName = gsap.quickTo(name, 'x', { duration: 0.35, ease: 'power3.out' });
      const movePortrait = gsap.quickTo(camera, 'x', { duration: 0.5, ease: 'power3.out' });

      const lightX = gsap.quickTo(light, 'x', { duration: 0.5, ease: 'power3.out' });
      const lightY = gsap.quickTo(light, 'y', { duration: 0.5, ease: 'power3.out' });

      function followPointer(event) {
        if (event.pointerType !== 'mouse') return;
        const { left, top, width, height } = stage.getBoundingClientRect();
        const position = (event.clientX - left) / width - 0.5;
        moveName(position * -10);
        movePortrait(position * 18);
        // Keep the light close to the silhouette, even on ultrawide screens.
        lightX(position * Math.min(width, 1600) * 0.2);
        lightY((event.clientY - top - height / 2) * 0.42);
      }

      function resetPosition() {
        moveName(0);
        movePortrait(0);
        lightX(0);
        lightY(0);
      }

      stage.addEventListener('pointermove', followPointer);
      stage.addEventListener('pointerleave', resetPosition);
      return () => {
        stage.removeEventListener('pointermove', followPointer);
        stage.removeEventListener('pointerleave', resetPosition);
      };
    });

    return () => media.revert();
  }, [root, originalLayout]);
}
