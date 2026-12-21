import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function usePortfolioMotion(root, originalLayout) {
  useLayoutEffect(() => {
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    if ((location.hash && location.hash !== '#haut') || window.scrollY > 24) return;

    const sessionKey = 'portfolio-intro-played';
    try {
      if (sessionStorage.getItem(sessionKey)) return;
    } catch {
      // The intro still works when storage is disabled.
    }

    const page = root.current;
    const portrait = page.querySelector('[data-hero-depth]');
    let cancelled = false;
    page.classList.add('play-opening');

    function cleanup() {
      cancelled = true;
      window.clearTimeout(fallback);
      page.classList.remove('play-opening', 'is-ready');
      page.removeEventListener('animationend', onEnd);
      window.removeEventListener('keydown', finish);
      window.removeEventListener('pointerdown', finish);
      window.removeEventListener('scroll', finish);
    }

    function finish() {
      cleanup();
      try {
        sessionStorage.setItem(sessionKey, 'true');
      } catch {
        // Storage is optional.
      }
    }

    function onEnd(event) {
      if (event.animationName === 'reveal-page') finish();
    }

    // Never leave the page covered on a slow connection or a cancelled animation.
    const fallback = window.setTimeout(finish, 1700);
    page.addEventListener('animationend', onEnd);
    window.addEventListener('keydown', finish);
    window.addEventListener('pointerdown', finish);
    window.addEventListener('scroll', finish);

    const reveal = () => {
      if (!cancelled) page.classList.add('is-ready');
    };
    const deadline = window.setTimeout(reveal, 550);
    Promise.allSettled([
      portrait.decode(),
      document.fonts.load('800 1em "Barlow Condensed"'),
      document.fonts.load('700 1em "Barlow Condensed"'),
      document.fonts.load('400 1em Manrope'),
    ]).then(() => {
      window.clearTimeout(deadline);
      reveal();
    });

    return () => {
      window.clearTimeout(deadline);
      cleanup();
    };
  }, [root]);

  useLayoutEffect(() => {
    const select = gsap.utils.selector(root);
    const media = gsap.matchMedia();

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const replay = { start: 'top bottom', end: 'bottom top', toggleActions: 'restart reset restart reset' };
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
