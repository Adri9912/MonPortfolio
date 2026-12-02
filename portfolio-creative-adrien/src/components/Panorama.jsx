import { useLayoutEffect, useRef } from 'react';
import { clamp, degToRad } from 'three/src/math/MathUtils.js';
import { Matrix4 } from 'three/src/math/Matrix4.js';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function wrapCard(index, count) {
  return (index + count) % count;
}

export function useArc(track, enabled, active) {
  useLayoutEffect(() => {
    if (!enabled) return;
    const stage = track.current;
    const cards = [...stage.children];
    const matrix = new Matrix4();

    function layoutArc() {
      const narrow = stage.clientWidth < 760;
      const radius = Math.max(cards[active].offsetWidth * 0.96, 1);
      cards.forEach((card, index) => {
        const middle = Math.floor(cards.length / 2);
        const offset = wrapCard(index - active + middle, cards.length) - middle;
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
  }, [track, enabled, active]);
}

export function usePanoramaGesture(track, select, enabled) {
  const pointer = useRef(null);
  const dragged = useRef(false);
  const wheel = useRef({ sum: 0, last: 0, direction: 0, used: false });

  useLayoutEffect(() => {
    if (!enabled) return;
    const stage = track.current;

    function handleWheel(event) {
      if (event.ctrlKey || Math.abs(event.deltaX) <= Math.abs(event.deltaY) * 1.25) return;
      event.preventDefault();
      const direction = Math.sign(event.deltaX);
      const state = wheel.current;
      if (event.timeStamp - state.last > 160 || direction !== state.direction) {
        state.direction = direction;
        state.sum = 0;
        state.used = false;
      }
      state.last = event.timeStamp;
      if (state.used) return;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? stage.clientWidth : 1;
      state.sum += Math.abs(event.deltaX) * unit;
      if (state.sum >= 42) {
        state.used = true;
        select(direction);
      }
    }

    stage.addEventListener('wheel', handleWheel, { passive: false });
    return () => stage.removeEventListener('wheel', handleWheel);
  }, [enabled, select, track]);

  function resetPointer(stage) {
    pointer.current = null;
    stage.style.removeProperty('--arc-drag');
  }

  return {
    onPointerDown(event) {
      if (!enabled || !event.isPrimary || event.button !== 0) return;
      dragged.current = false;
      pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY };
    },
    onPointerMove(event) {
      const start = pointer.current;
      if (start?.id !== event.pointerId) return;
      const dx = event.clientX - start.x;
      if (!dragged.current && Math.abs(dx) > 9 &&
          Math.abs(dx) > Math.abs(event.clientY - start.y) * 1.4) {
        dragged.current = true;
        event.currentTarget.setPointerCapture(event.pointerId);
      }
      if (dragged.current && event.currentTarget.classList.contains('arc-stage')) {
        event.currentTarget.style.setProperty('--arc-drag', `${clamp(dx * 0.45, -90, 90)}px`);
      }
    },
    onPointerUp(event) {
      const start = pointer.current;
      if (start?.id !== event.pointerId) return;
      resetPointer(event.currentTarget);
      if (!dragged.current) return;
      const dx = event.clientX - start.x;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(event.clientY - start.y) * 1.4) {
        select(dx < 0 ? 1 : -1);
      }
    },
    onPointerCancel(event) {
      if (pointer.current?.id === event.pointerId) resetPointer(event.currentTarget);
    },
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
      <button type="button" className="icon-button" aria-label="Chapitre précédent"
        onClick={event => onSelect(active - 1, event.detail !== 0)}><ArrowLeft aria-hidden="true" /></button>
      <span aria-live="polite">{active + 1} / {count}</span>
      <button type="button" className="icon-button" aria-label="Chapitre suivant"
        onClick={event => onSelect(active + 1, event.detail !== 0)}><ArrowRight aria-hidden="true" /></button>
    </div>
  );
}
