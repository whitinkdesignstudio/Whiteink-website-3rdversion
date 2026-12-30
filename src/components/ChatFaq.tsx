import { useEffect, useRef, useState } from 'react';
import { useOnScroll } from '../lib/hooks';
import { A } from '../lib/links';
import { type Pair } from '../types';
import { Heading } from './Heading';

/** Scroll-driven WhatsApp-style messages FAQ on desktop, clean stacked cards on phone. */
export function ChatFaq({ items }: { items: Pair[] }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const totalMessages = items.length * 2;
  const [visibleMessages, setVisibleMessages] = useState(0);
  const [progress, setProgress] = useState(0);

  useOnScroll(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const p = Math.max(0, Math.min(1, -rect.top / scrollable));
    setProgress(p);
    if (p < 0.2) {
      setVisibleMessages(0);
      return;
    }
    const msgProgress = Math.min(1, (p - 0.2) / 0.72);
    setVisibleMessages(Math.min(totalMessages, Math.floor(msgProgress * totalMessages) + 1));
  });

  useEffect(() => {
    const el = chatScrollRef.current;
    if (!el || visibleMessages === 0) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, [visibleMessages]);

  // Smooth heading float from vertical center (0->0.18) to top, then clear upward (0.36->0.5)
  const enterT = Math.min(1, progress / 0.18);
  const exitT = progress <= 0.36 ? 0 : Math.min(1, (progress - 0.36) / 0.14);
  const headingY = progress < 0.18 ? `${(1 - enterT) * 30}vh` : `${-exitT * 16}vh`;
  const headingScale = 1.08 - enterT * 0.16;
  const headingOpacity = 1 - exitT;
  const headingMaxH = 160 * (1 - exitT);

  const waHref = `https://wa.me/918160511477?text=${encodeURIComponent(
    'Hi White Ink! I have a question about starting a project.',
  )}`;

  return (
    <section id="faq" className="border-line bg-cream relative border-y">
      {/* Mobile (< phone): static heading & FAQ cards */}
      <div className="px-gutter hidden space-y-6 py-10 phone:block">
        <Heading as="h2" className="text-center" t="Questions *people ask first*" />
        <div className="space-y-4">
          {items.map((item, idx) => (
            <div
              key={item[0]}
              className="border-line space-y-2 rounded-2xl border bg-white p-4 shadow-[0_8px_22px_-14px_rgba(36,24,15,0.1)]"
            >
              <span className="text-gold block text-[11px] font-bold tracking-wider uppercase">
                Question 0{idx + 1}
              </span>
              <h3 className="text-ink text-base leading-snug font-bold">{item[0]}</h3>
              <p className="text-mut text-sm leading-relaxed">{item[1]}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <A
            href="/contact"
            className="border-line text-ink hover:border-gold inline-flex items-center gap-2 rounded-full border bg-white py-1.5 pr-5 pl-2 text-xs font-bold shadow-xs transition-colors"
          >
            <span className="bg-ink text-btn flex h-7 w-7 items-center justify-center rounded-full">
              →
            </span>
            Talk to our team
          </A>
          <A
            href={waHref}
            className="bg-ink inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#24180f]"
          >
            WhatsApp us
          </A>
        </div>
      </div>

      {/* Desktop: scroll-driven WhatsApp chat thread */}
      <div ref={sectionRef} className="relative h-[320vh] phone:hidden">
        <div className="sticky top-0 flex h-[100svh] w-full flex-col overflow-hidden pt-20 pb-6">
          <div className="mx-auto flex min-h-0 w-full max-w-[820px] flex-1 flex-col px-8">
            <div
              style={{
                transform: `translateY(${headingY}) scale(${headingScale})`,
                opacity: headingOpacity,
                maxHeight: `${headingMaxH}px`,
              }}
              className="shrink-0 origin-top overflow-hidden pb-4 text-center transition-[opacity] duration-200 will-change-transform"
            >
              <Heading as="h2" className="whitespace-nowrap" t="Questions *people ask first*" />
              {visibleMessages === 0 && (
                <p className="text-mut/70 pt-2 text-[11px] font-bold tracking-[0.22em] uppercase">
                  Scroll to read answers
                </p>
              )}
            </div>

            <div
              ref={chatScrollRef}
              style={{
                maskImage:
                  visibleMessages >= 3
                    ? 'linear-gradient(to bottom, transparent 0%, black 14%, black 100%)'
                    : undefined,
                WebkitMaskImage:
                  visibleMessages >= 3
                    ? 'linear-gradient(to bottom, transparent 0%, black 14%, black 100%)'
                    : undefined,
              }}
              className="min-h-0 flex-1 space-y-3.5 overflow-y-auto pt-4 pr-1 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {items.map((item, idx) => {
                const showQ = visibleMessages >= idx * 2 + 1;
                const showA = visibleMessages >= idx * 2 + 2;
                return (
                  <div key={item[0]} className="space-y-2.5">
                    {showQ && (
                      <div className="flex justify-start animate-[lgin_0.45s_var(--ease-ink)]">
                        <div className="max-w-[75%] rounded-2xl rounded-bl-xs bg-[#24180f] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_-10px_rgba(36,24,15,0.35)]">
                          <span className="mb-1 block text-[10px] font-bold tracking-wider text-[#dfc076] uppercase">
                            Client Question • 0{idx + 1}
                          </span>
                          {item[0]}
                        </div>
                      </div>
                    )}
                    {showA && (
                      <div className="flex justify-end animate-[lgin_0.45s_var(--ease-ink)]">
                        <div className="border-line text-mut max-w-[78%] rounded-2xl rounded-br-xs border bg-white px-5 py-3.5 text-sm leading-relaxed shadow-[0_12px_32px_-18px_rgba(36,24,15,0.12)]">
                          <span className="text-gold mb-1 block text-[10px] font-extrabold tracking-wider uppercase">
                            White Ink Studio
                          </span>
                          {item[1]}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {visibleMessages >= totalMessages && (
                <div className="flex flex-wrap items-center justify-center gap-3 pt-4 animate-[lgin_0.45s_var(--ease-ink)]">
                  <A
                    href="/contact"
                    className="border-line text-ink hover:border-gold inline-flex items-center gap-2 rounded-full border bg-white py-1.5 pr-5 pl-2 text-xs font-bold shadow-xs transition-colors"
                  >
                    <span className="bg-ink text-btn flex h-7 w-7 items-center justify-center rounded-full">
                      →
                    </span>
                    Talk to our team
                  </A>
                  <A
                    href={waHref}
                    className="bg-ink inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#24180f]"
                  >
                    WhatsApp us
                  </A>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
