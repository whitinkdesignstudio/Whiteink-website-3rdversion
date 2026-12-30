import { useEffect, useRef, useState } from 'react';
import { prefersCalm } from '../lib/links';

/** Counts up from 0 to a number when the user scrolls to this section. */
export function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLElement>(null);
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!ref.current || prefersCalm()) return;
    setN(0);
    let frame = 0;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (t: number) => {
          const u = Math.min(1, (t - start) / 1500);
          setN(Math.round(to * (1 - Math.pow(1 - u, 4))));
          if (u < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
      },
      { threshold: 0.35 },
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to]);
  return (
    <b className="block tracking-[-0.03em] [color:transparent] [-webkit-background-clip:text]" ref={ref}>
      {n}+
    </b>
  );
}
