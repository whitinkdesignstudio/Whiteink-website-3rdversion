import { useEffect, useRef, useState } from 'react';
import { useOnScroll } from '../lib/hooks';
import { prefersCalm } from '../lib/links';

/** A big line that fills with ink, word by word, as you scroll. */
export function InkText({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [fills, setFills] = useState(false);
  useEffect(() => setFills(!prefersCalm()), []);
  useOnScroll(() => {
    const p = ref.current;
    if (!p) return;
    const box = p.getBoundingClientRect();
    const h = window.innerHeight;
    if (box.bottom < 0 || box.top > h) return;
    const done = Math.max(0, Math.min(1, (h * 0.86 - box.top) / (h * 0.5 + box.height * 0.6)));
    [...p.children].forEach((w, i, all) => w.classList.toggle('on', i < done * all.length));
  });
  return (
    <p
      className="inkt text-f2 font-display m-auto max-w-[25em] leading-[1.25] font-medium tracking-[-0.02em] text-balance"
      ref={ref}
    >
      {!fills
        ? children
        : children
            .trim()
            .split(/\s+/)
            .flatMap((w, i) => [
              i ? ' ' : '',
              <s className="no-underline" key={i}>
                {w}
              </s>,
            ])}
    </p>
  );
}
