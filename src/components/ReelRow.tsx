import { gild } from '../lib/text';
import { type Reel } from '../types';
import { Heading } from './Heading';
import { ReelCard } from './ReelCard';
import { SwipeRow } from './SwipeRow';
export function ReelRow({ reels, title }: { reels: Reel[]; title: string }) {
  if (!reels.length) return null;
  return (
    <section className="band rl">
      <Heading as="h2" className="mb mb-4.5" t={gild(title)} />
      <SwipeRow arrows className="rrow [scrollbar-color:var(--color-btn)_#0000]">
        {reels.map((r, i) => (
          <ReelCard key={i} r={r} />
        ))}
      </SwipeRow>
      <p className="note text-mut mt-3">Views shown on Instagram on 28 December 2026.</p>
    </section>
  );
}
