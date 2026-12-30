import { useEffect, useRef, useSyncExternalStore } from 'react';

const none = () => () => {};

export function useMedia(query: string) {
  return useSyncExternalStore(
    typeof window === 'undefined'
      ? none
      : (notify) => {
          const m = window.matchMedia(query);
          m.addEventListener('change', notify);
          return () => m.removeEventListener('change', notify);
        },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const usePhone = () => useMedia('(max-width:760px)');

/** Runs once per frame while the page scrolls or changes size. */
export function useOnScroll(run: () => void) {
  const latest = useRef(run);
  useEffect(() => {
    latest.current = run;
  });
  useEffect(() => {
    let waiting = 0;
    const ask = () => {
      if (!waiting)
        waiting = requestAnimationFrame(() => {
          waiting = 0;
          latest.current();
        });
    };
    ask();
    window.addEventListener('scroll', ask, { passive: true });
    window.addEventListener('resize', ask);
    return () => {
      cancelAnimationFrame(waiting);
      window.removeEventListener('scroll', ask);
      window.removeEventListener('resize', ask);
    };
  }, []);
}
