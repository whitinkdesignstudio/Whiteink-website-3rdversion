import { useEffect, useState } from 'react';
import { prefersCalm } from '../lib/links';

/** The word in the first heading that changes every two seconds. */
export function RotatingWords({ words }: { words: string[] }) {
  const [{ now, last }, set] = useState({ now: 0, last: -1 });
  useEffect(() => {
    if (prefersCalm()) return;
    const t = setInterval(() => set((s) => ({ now: (s.now + 1) % words.length, last: s.now })), 2200);
    return () => clearInterval(t);
  }, [words.length]);
  return (
    <span className="text-gt relative block h-[1.2em] overflow-hidden italic" id="rot">
      {words.map((w, i) => (
        <b key={w} className={i === now ? 'in' : i === last ? 'out' : undefined}>
          {w}
        </b>
      ))}
    </span>
  );
}
