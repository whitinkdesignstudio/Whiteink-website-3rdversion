import { useEffect, useRef, useState, type HTMLAttributes, type RefObject } from 'react';
import { usePhone } from '../lib/hooks';
import { prefersCalm } from '../lib/links';

/** Thin gold line that shows how far a row is swiped. */
export function SwipeBar({
  target,
  arrows = false,
}: {
  target: RefObject<HTMLElement | null>;
  arrows?: boolean;
}) {
  const phone = usePhone();
  const bar = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  const [fits, setFits] = useState(false);
  useEffect(() => setReady(true), []);
  const show = ready && (phone || arrows);

  useEffect(() => {
    const row = target.current;
    if (!row || !show) return;
    const update = () => {
      const { scrollWidth: w, clientWidth: c, scrollLeft } = row;
      setFits(w < c + 8);
      bar.current?.style.setProperty('--len', `${(c / w) * 100}%`);
      bar.current?.style.setProperty('--x', w > c ? `${(scrollLeft / (w - c)) * (w / c - 1) * 100}%` : '0%');
    };
    update();
    row.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(row);
    return () => {
      row.removeEventListener('scroll', update);
      ro.disconnect();
    };
  }, [target, show, phone]);

  if (!show) return null;
  const line = (
    <i
      ref={bar}
      className="sb relative mr-auto h-0.75 max-w-40 flex-1 overflow-hidden rounded-[9px] after:absolute after:top-0 after:left-0 after:h-full after:w-[var(--len)] after:[transform:translateX(var(--x))] after:rounded-[9px] after:content-[''] phone:mx-auto phone:mt-3.5 phone:mb-0 phone:w-21 phone:max-w-none"
      aria-hidden="true"
      hidden={fits}
    />
  );
  if (phone) return line;
  const go = (dir: number) =>
    target.current?.scrollBy({
      left: dir * target.current.clientWidth * 0.8,
      behavior: prefersCalm() ? 'auto' : 'smooth',
    });
  return (
    <div className="nv items-center justify-end gap-2" hidden={fits}>
      {line}
      <button
        className="border-gold text-gt text-f4 hover:bg-btn h-11 w-11 cursor-pointer rounded-[50%] border-[1.5px] border-solid bg-white"
        aria-label="Back"
        onClick={() => go(-1)}
      >
        ←
      </button>
      <button
        className="border-gold text-gt text-f4 hover:bg-btn h-11 w-11 cursor-pointer rounded-[50%] border-[1.5px] border-solid bg-white"
        aria-label="Next"
        onClick={() => go(1)}
      >
        →
      </button>
    </div>
  );
}

type RowProps = HTMLAttributes<HTMLElement> & { as?: 'div' | 'ol' | 'ul' | 'section'; arrows?: boolean };

/** A row of cards. On a phone it swipes sideways. With `arrows` it also gets Back and Next on a computer. */
export function SwipeRow({ as = 'div', arrows, children, ...rest }: RowProps) {
  const ref = useRef<HTMLElement>(null);
  const Tag = as as 'div';
  return (
    <>
      <Tag ref={ref as RefObject<HTMLDivElement>} {...rest}>
        {children}
      </Tag>
      <SwipeBar target={ref} arrows={arrows} />
    </>
  );
}
