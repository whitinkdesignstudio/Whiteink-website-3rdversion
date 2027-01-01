import { useState } from 'react';
import { asset } from '../lib/links';
import { Heading } from './Heading';

const AWARDS = [
  {
    title: 'HCCT AGM Award',
    sub: 'Appreciation Plaque',
    desc: 'Honoured for creative excellence, brand identity and event communication.',
    image: asset('/img/award_hcct.webp'),
  },
  {
    title: 'KLV Appreciation Trophy',
    sub: 'Gold Crystal Honour',
    desc: 'Recognised for consistent performance marketing and brand growth.',
    image: asset('/img/award_klv.webp'),
  },
  {
    title: 'Gujarati Award Plaque',
    sub: 'Community Recognition',
    image: asset('/img/award_gujarati.webp'),
    desc: 'Awarded for impactful storytelling and digital presence across Gujarat.',
  },
];

/** Layered 3-card Awards carousel matching the reference slide layout with Prev/Next animation. */
export function AwardsSection() {
  const [active, setActive] = useState(1);
  const total = AWARDS.length;

  const prev = () => setActive((i) => (i - 1 + total) % total);
  const next = () => setActive((i) => (i + 1) % total);

  const getOffset = (idx: number) => {
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section className="band bg-cream border-line overflow-hidden border-y">
      <div className="mb-10 text-center phone:mb-7">
        <Heading as="h2" t="Awards *and certificates*" />
      </div>

      {/* Stacked / layered 3-card carousel */}
      <div className="relative mx-auto flex h-[340px] max-w-[980px] items-center justify-center phone:h-[400px]">
        {AWARDS.map((a, idx) => {
          const offset = getOffset(idx);
          const isCenter = offset === 0;
          const posClass =
            offset === 0
              ? 'z-20 translate-x-0 scale-100 opacity-100 shadow-[0_28px_60px_-22px_rgba(36,24,15,0.35)]'
              : offset < 0
                ? 'z-10 -translate-x-[54%] scale-[0.84] opacity-75 cursor-pointer hover:opacity-95 phone:-translate-x-[12%] phone:opacity-0 phone:pointer-events-none'
                : 'z-10 translate-x-[54%] scale-[0.84] opacity-75 cursor-pointer hover:opacity-95 phone:translate-x-[12%] phone:opacity-0 phone:pointer-events-none';

          return (
            <div
              key={a.title}
              onClick={() => !isCenter && setActive(idx)}
              className={`border-line absolute w-[min(640px,86vw)] rounded-[18px] border bg-[#f8f4ec] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${posClass}`}
            >
              <div className="relative flex min-h-[300px] items-center overflow-hidden rounded-[18px] phone:min-h-[360px] phone:flex-col phone:justify-center phone:py-5">
                {/* Subtle geometric cream facets */}
                <div
                  className="pointer-events-none absolute inset-0 opacity-45"
                  style={{
                    background:
                      'linear-gradient(135deg, #ffffff 0%, #f3ece0 48%, #ebe1cf 100%)',
                  }}
                />

                {/* Dark brown & gold-trimmed horizontal band */}
                <div className="relative z-[1] flex w-full items-center gap-6 bg-[#3b2c1e] px-7 py-6 border-y-2 border-[#d4a644] phone:flex-col phone:gap-4 phone:px-5 phone:py-5 phone:text-center">
                  {/* Award trophy / plaque overlapping band on the left */}
                  <div className="-my-12 flex h-64 w-52 shrink-0 items-center justify-center phone:my-0 phone:h-44 phone:w-44">
                    <img
                      src={a.image}
                      alt={a.title}
                      loading="lazy"
                      className="h-full w-full object-contain drop-shadow-[0_16px_22px_rgba(0,0,0,0.45)]"
                    />
                  </div>

                  {/* Right side title & subtitle */}
                  <div className="min-w-0 flex-1">
                    <h3 className="font-display text-[clamp(24px,2.5vw,32px)] leading-tight font-bold text-[#f2d382]">
                      {a.title}
                    </h3>
                    <div className="mt-1.5 h-px w-24 bg-[#d4a644]/55 phone:mx-auto" />
                    <p className="mt-2 font-sans text-sm font-semibold text-[#e2b95c]">{a.sub}</p>
                    <p className="mt-1.5 font-sans text-xs leading-relaxed text-white/80 phone:text-[13px]">
                      {a.desc}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Prev / Dots / Next controls */}
      <div className="mt-7 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous award"
          className="border-gold text-gt hover:bg-btn flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] bg-white text-base font-semibold transition-colors"
        >
          ←
        </button>
        <div className="flex items-center gap-2">
          {AWARDS.map((a, idx) => (
            <button
              key={a.title}
              type="button"
              onClick={() => setActive(idx)}
              aria-label={`Show ${a.title}`}
              className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 ${
                idx === active ? 'bg-gold w-7' : 'bg-line hover:bg-gold/50 w-2.5'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next award"
          className="border-gold text-gt hover:bg-btn flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-[1.5px] bg-white text-base font-semibold transition-colors"
        >
          →
        </button>
      </div>
    </section>
  );
}
