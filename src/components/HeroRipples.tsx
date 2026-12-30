import { useEffect, useRef } from 'react';
import { prefersCalm } from '../lib/links';

interface Ripple {
  x: number;
  y: number;
  born: number;
  delay: number;
  strength: number;
}

/** Full-hero liquid ripple canvas in the hero section's own white/cream tone. */
export function HeroRipples() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || prefersCalm()) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const ripples: Ripple[] = [];
    let raf = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const onImpact = (e: Event) => {
      const detail = (e as CustomEvent<{ x: number; y: number; box: HTMLElement }>).detail;
      const parent = canvas.parentElement;
      if (!detail || !parent) return;
      const pRect = parent.getBoundingClientRect();
      const bRect = detail.box.getBoundingClientRect();
      const cx = bRect.left - pRect.left + detail.x;
      const cy = bRect.top - pRect.top + detail.y;
      const now = performance.now();
      ripples.push(
        { x: cx, y: cy, born: now, delay: 0, strength: 1 },
        { x: cx, y: cy, born: now, delay: 160, strength: 0.72 },
        { x: cx, y: cy, born: now, delay: 340, strength: 0.5 },
        { x: cx, y: cy, born: now, delay: 540, strength: 0.34 },
      );
    };

    window.addEventListener('hero-drop-impact', onImpact);

    const duration = 2300;
    const tick = (now: number) => {
      const parent = canvas.parentElement;
      const w = parent?.clientWidth || 0;
      const h = parent?.clientHeight || 0;
      ctx.clearRect(0, 0, w, h);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        const age = now - rp.born - rp.delay;
        if (age < 0) continue;
        if (age > duration) {
          ripples.splice(i, 1);
          continue;
        }
        const p = age / duration;
        const ease = 1 - Math.pow(1 - p, 2.4);
        const maxR = Math.hypot(w, h);
        const radius = 8 + ease * maxR;
        const fade = Math.pow(1 - p, 1.5) * rp.strength;

        // Soft liquid wave trough in the hero's subtle warm-white tone (no golden border)
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(rp.x, rp.y, radius, radius * 0.42, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(218, 210, 194, ${0.58 * fade})`;
        ctx.lineWidth = Math.max(1.2, 5.5 * (1 - p * 0.7));
        ctx.stroke();

        // Inner bright white liquid crest highlight
        if (radius > 10) {
          ctx.beginPath();
          ctx.ellipse(rp.x, rp.y, radius - 3.5, Math.max(2, (radius - 3.5) * 0.42), 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 255, 255, ${0.85 * fade})`;
          ctx.lineWidth = Math.max(1, 3 * (1 - p * 0.6));
          ctx.stroke();
        }
        ctx.restore();
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('hero-drop-impact', onImpact);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none absolute inset-0 z-[1] h-full w-full" aria-hidden="true" />;
}
