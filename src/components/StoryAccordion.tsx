import { type CSSProperties, useEffect, useRef, useState } from 'react';
import { STACK } from '../data/site';
import { A, clientPath, img, prefersCalm } from '../lib/links';
import { SwipeBar } from './SwipeRow';

/** Eight brands interactive horizontal accordion. Hovering or focusing expands a card. */
export function StoryAccordion() {
  const [open, setOpen] = useState(0);
  const row = useRef<HTMLDivElement>(null);
  const held = useRef(false);

  useEffect(() => {
    if (prefersCalm()) return;
    const t = setInterval(() => {
      if (!held.current) setOpen((n) => (n + 1) % STACK.length);
    }, 3800);
    return () => clearInterval(t);
  }, []);

  return (
    <>
      <div className="h-[360px] phone:h-auto" id="ac" ref={row}>
        {STACK.map(([id, name, logo, colour, image], i) => {
          const isOpen = i === open;
          const num = String(i + 1).padStart(2, '0');
          const imgSrc = img(image);

          return (
            <A
              key={id}
              href={clientPath(id)}
              className={
                isOpen
                  ? 'on group bg-line relative flex min-w-0 overflow-hidden rounded-[22px] p-[1.5px] transition-shadow duration-300 hover:shadow-[0_14px_32px_-14px_rgba(184,150,46,0.55)]'
                  : 'group bg-line relative flex min-w-0 overflow-hidden rounded-[22px] p-[1.5px] transition-shadow duration-300 hover:shadow-[0_14px_32px_-14px_rgba(184,150,46,0.55)]'
              }
              style={{ '--k': colour } as CSSProperties}
              data-cur="Open"
              onPointerEnter={(e) => {
                if (e.pointerType === 'mouse') {
                  held.current = true;
                  setOpen(i);
                }
              }}
              onPointerLeave={() => {
                held.current = false;
              }}
              onFocus={() => setOpen(i)}
            >
              {/* Animated rotating golden border line on hover */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[60%] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-[spin_2.2s_linear_infinite]"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0deg, transparent 210deg, #b8962e 280deg, #f3da8b 325deg, #b8962e 360deg)',
                }}
              />
              {/* Collapsed vertical pill state (desktop only when not open) */}
              <div
                className={
                  isOpen
                    ? 'hidden phone:hidden'
                    : 'bg-cream relative z-[1] flex h-full w-full flex-col items-center justify-between rounded-[20.5px] py-5 phone:hidden'
                }
              >
                <div className="flex flex-1 items-center justify-center overflow-hidden">
                  {logo ? (
                    <img
                      src={img(`lg_${logo}`)}
                      alt={`${name} logo`}
                      className="h-12 w-[170px] max-w-none -rotate-90 object-contain"
                      loading="lazy"
                    />
                  ) : (
                    <span className="text-ink font-display flex items-center justify-center text-lg font-semibold tracking-wide whitespace-nowrap [writing-mode:vertical-rl] rotate-180">
                      {name}
                    </span>
                  )}
                </div>
                <span className="text-ink flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#eae2d3] text-xs font-bold">
                  {num}
                </span>
              </div>

              {/* Expanded card state (desktop when open, and always on phone) */}
              <div
                className={
                  isOpen
                    ? 'relative z-[1] flex h-full w-full flex-col justify-end overflow-hidden rounded-[20.5px] bg-[#1b1204]'
                    : 'hidden phone:relative phone:z-[1] phone:flex phone:h-full phone:w-full phone:flex-col phone:justify-end phone:overflow-hidden phone:rounded-[20.5px] phone:bg-[#1b1204]'
                }
              >
                <img
                  className={
                    image.startsWith('w_')
                      ? 'absolute inset-0 h-full w-full object-cover object-top'
                      : 'absolute inset-0 h-full w-full object-cover object-center'
                  }
                  src={imgSrc}
                  alt={`${name}, work by White Ink`}
                  loading="lazy"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#160f05]/85 via-[#160f05]/45 to-transparent" />

                <div className="relative z-[1] flex items-center justify-between gap-3 px-4 py-3.5 phone:px-3.5 phone:py-3">
                  <span className="text-ink flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-xs font-bold shadow-sm phone:h-8 phone:w-8">
                    {num}
                  </span>
                  <h3 className="font-display min-w-0 flex-1 truncate text-center text-[clamp(20px,1.8vw,26px)] leading-none font-bold text-white drop-shadow-sm">
                    {name}
                  </h3>
                  <span
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#d4962a] text-white shadow-md transition-transform duration-300 group-hover:scale-110 phone:h-8 phone:w-8"
                    aria-hidden="true"
                  >
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 16 16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4.5 11.5L11.5 4.5" />
                      <path d="M5.5 4.5H11.5V10.5" />
                    </svg>
                  </span>
                </div>
              </div>
            </A>
          );
        })}
      </div>
      <SwipeBar target={row} />
    </>
  );
}
