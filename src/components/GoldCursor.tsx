import { useEffect, useRef } from 'react';
import { prefersCalm } from '../lib/links';

/** Gold drop that follows the mouse and says what a card does (`data-cur="Open"`). */
export function GoldCursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (!c || prefersCalm() || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    let x = 0,
      y = 0,
      a = 0,
      b = 0,
      frame = 0;
    const go = () => {
      a += (x - a) * 0.2;
      b += (y - b) * 0.2;
      c.style.transform = `translate(${a}px,${b}px)`;
      frame = Math.abs(x - a) + Math.abs(y - b) > 0.3 ? requestAnimationFrame(go) : 0;
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as Element | null)?.closest?.<HTMLElement>('[data-cur]');
      c.textContent = t?.dataset.cur ?? '';
      c.classList.toggle('big', !!t);
      c.style.opacity = '1';
      if (!frame) frame = requestAnimationFrame(go);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div
      className="pointer-events-none fixed -top-1.75 -left-1.75 z-80 h-3.5 w-3.5 [rotate:135deg] [border-radius:50%_50%_50%_0] bg-[#d9b04e] text-[#0000] text-[0] opacity-0"
      id="cur"
      ref={ref}
      aria-hidden="true"
    />
  );
}
