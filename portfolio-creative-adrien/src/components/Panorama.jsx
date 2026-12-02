import { useLayoutEffect, useRef } from 'react';
import { clamp, degToRad } from 'three/src/math/MathUtils.js';
import { Matrix4 } from 'three/src/math/Matrix4.js';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function useArc(track, enabled, active, circular = false) {
  useLayoutEffect(() => {
    if (!enabled) return;
    const stage = track.current;
    const cards = [...stage.children];
    const matrix = new Matrix4();

    function layoutArc() {
      const narrow = stage.clientWidth < 760;
      const radius = Math.max(cards[active].offsetWidth * 0.96, 1);
      cards.forEach((card, index) => {
        let offset = index - active;
        if (circular) {
          if (offset > cards.length / 2) offset -= cards.length;
          if (offset < -cards.length / 2) offset += cards.length;
        }
        const angle = degToRad(clamp(offset, -2, 2) * (narrow ? 46 : 42));
        matrix.makeRotationY(-angle);
        matrix.setPosition(
          radius * Math.sin(angle),
          0,
          radius * (Math.cos(angle) - 1),
        );
        card.style.setProperty('--arc-transform', `matrix3d(${matrix.elements.join(',')})`);
      });
    }

    layoutArc();
    const observer = new ResizeObserver(layoutArc);
    observer.observe(stage);
    observer.observe(cards[active]);
    return () => observer.disconnect();
  }, [track, enabled, active, circular]);
}

export function usePanoramaGesture(select, enabled) {
  const pointer = useRef(null);
  const dragged = useRef(false);

  return {
    onPointerDown(event) {
      if (!enabled || !event.isPrimary || event.button !== 0) return;
      dragged.current = false;
      pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    },
    onPointerMove(event) {
      const start = pointer.current;
      if (start?.id !== event.pointerId || dragged.current) return;
      if (Math.abs(event.clientX - start.x) > 9 &&
          Math.abs(event.clientX - start.x) > Math.abs(event.clientY - start.y) * 1.4) {
        dragged.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    },
    onPointerUp(event) {
      const start = pointer.current;
      pointer.current = null;
      if (start?.id !== event.pointerId || !dragged.current) return;
      const dx = event.clientX - start.x;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(event.clientY - start.y) * 1.4) {
        select(dx < 0 ? 1 : -1);
      }
    },
    onPointerCancel() { pointer.current = null; },
    onDragStart(event) { if (enabled) event.preventDefault(); },
    onClickCapture(event) {
      if (event.detail && dragged.current) {
        event.preventDefault();
        event.stopPropagation();
        dragged.current = false;
      }
    },
    onKeyDown(event) {
      if (!enabled || event.target !== event.currentTarget) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      select(event.key === 'ArrowRight' ? 1 : -1, false);
    },
  };
}

export function ChapterControls({ active, count, onSelect }) {
  return (
    <div className="arc-controls" role="group" aria-label="Naviguer dans le parcours">
      <button type="button" className="icon-button" aria-label="Chapitre précédent" disabled={active === 0}
        onClick={event => onSelect(active - 1, event.detail !== 0)}><ArrowLeft aria-hidden="true" /></button>
      <span aria-live="polite">{active + 1} / {count}</span>
      <button type="button" className="icon-button" aria-label="Chapitre suivant" disabled={active === count - 1}
        onClick={event => onSelect(active + 1, event.detail !== 0)}><ArrowRight aria-hidden="true" /></button>
    </div>
  );
}
