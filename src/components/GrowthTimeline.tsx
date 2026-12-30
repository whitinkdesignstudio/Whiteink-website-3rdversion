import { useEffect, useRef, useState } from 'react';
import { TIMELINE } from '../data/site';
import { prefersCalm } from '../lib/links';
import { Heading } from './Heading';

const LINE_HEIGHTS = [70, 118, 166, 214, 262, 310];

/** Staircase timeline for the About page matching the sequential rising-line UI. */
export function GrowthTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (prefersCalm()) {
      setVisible(true);
      return;
    }
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="band cream border-line overflow-hidden border-y" id="tl">
      <div className="top flex flex-wrap items-end justify-between gap-7 phone:gap-3">
        <Heading as="h2" t="One desk in 2022, *sixteen today*" />
        <p className="mut">The taller the line, the bigger the team.</p>
      </div>

      {/* Desktop: 6-step staircase timeline */}
      <div className="grid grid-cols-6 items-end gap-3 pt-4 pb-2 max-[1050px]:hidden">
        {TIMELINE.map(([year, title, text, team], idx) => {
          const lineH = LINE_HEIGHTS[idx] ?? 70 + idx * 48;
          const pillDelay = 120 + idx * 90;
          const lineDelay = 480 + idx * 140;
          const textDelay = lineDelay + 180;

          return (
            <div key={year} className="relative flex flex-col items-center">
              {/* Content + Dot + Rising Line */}
              <div className="flex w-full flex-col items-center">
                <div
                  style={{ transitionDelay: `${textDelay}ms` }}
                  className={`mb-3 px-1.5 text-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    visible ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                  }`}
                >
                  <h3 className="font-display text-ink text-xl leading-tight font-bold">{title}</h3>
                  <p className="text-mut mt-1 text-xs leading-relaxed">{text}</p>
                </div>

                <div
                  style={{ height: `${lineH}px` }}
                  className="relative flex flex-col items-center justify-end"
                >
                  <span
                    style={{ transitionDelay: `${lineDelay + 120}ms` }}
                    className={`border-gold z-10 -mb-0.5 h-4 w-4 shrink-0 rounded-full border-[3.5px] bg-white shadow-[0_0_12px_rgba(184,150,46,0.45)] transition-transform duration-300 ${
                      visible ? 'scale-100' : 'scale-0'
                    }`}
                  />
                  <span
                    style={{
                      transformOrigin: 'bottom',
                      transitionDelay: `${lineDelay}ms`,
                    }}
                    className={`w-[2.5px] flex-1 bg-gradient-to-t from-transparent via-[#b8962e]/65 to-[#b8962e] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      visible ? 'scale-y-100' : 'scale-y-0'
                    }`}
                  />
                </div>
              </div>

              {/* Year Pill + Team Count Badge + Connector Chevrons */}
              <div className="relative mt-1 flex w-full items-center justify-center">
                {idx < TIMELINE.length - 1 && (
                  <span
                    style={{ transitionDelay: `${pillDelay + 60}ms` }}
                    aria-hidden="true"
                    className={`pointer-events-none absolute left-[calc(50%+62px)] flex items-center text-xs font-bold tracking-[-2px] text-[#cbbca1] transition-opacity duration-300 ${
                      visible ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    ›››
                  </span>
                )}

                <div
                  style={{ transitionDelay: `${pillDelay}ms` }}
                  className={`border-line relative z-20 inline-flex items-center gap-2.5 rounded-full border bg-white py-1.5 pr-1.5 pl-4 shadow-[0_10px_28px_-12px_rgba(36,24,15,0.16)] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    visible ? 'translate-x-0 scale-100 opacity-100' : '-translate-x-6 scale-95 opacity-0'
                  }`}
                >
                  <span className="text-ink text-sm font-extrabold whitespace-nowrap">{year}</span>
                  <span className="bg-btn text-ink flex h-8 w-8 items-center justify-center rounded-full text-xs font-extrabold shadow-xs">
                    {team ? `${team}` : '•'}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile / Tablet: Clean sequential cards */}
      <div className="hidden space-y-4 max-[1050px]:block">
        {TIMELINE.map(([year, title, text, team]) => (
          <div
            key={year}
            className="border-line flex items-start gap-4 rounded-2xl border bg-white p-4 shadow-[0_8px_24px_-14px_rgba(36,24,15,0.12)]"
          >
            <div className="border-line bg-cream inline-flex shrink-0 items-center gap-2 rounded-full border py-1 pr-1 pl-3">
              <span className="text-ink text-xs font-extrabold whitespace-nowrap">{year}</span>
              <span className="bg-btn text-ink flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold">
                {team ? `${team}` : '•'}
              </span>
            </div>
            <div>
              <h3 className="font-display text-ink text-lg font-bold">{title}</h3>
              <p className="text-mut mt-0.5 text-xs leading-relaxed sm:text-sm">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
