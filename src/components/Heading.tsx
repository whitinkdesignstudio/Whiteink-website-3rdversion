import {
  Fragment,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type CSSProperties,
} from 'react';
import { prefersCalm } from '../lib/links';
import { Gold, splitGold } from '../lib/text';

type Props = ComponentPropsWithoutRef<'h2'> & { as?: 'h1' | 'h2'; t: string };

/** Heading whose words rise one by one when it comes on screen. */
export function Heading({ as: Tag = 'h2', t, className = '', ...rest }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);
  const [moves, setMoves] = useState(false);
  const [seen, setSeen] = useState(false);

  useLayoutEffect(() => {
    if (prefersCalm() || !ref.current) return;
    setMoves(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const cls = `${className}${moves ? ' sp' : ''}${seen ? ' in' : ''}`.trim() || undefined;
  if (!moves)
    return (
      <Tag ref={ref} className={cls} {...rest}>
        <Gold t={t} />
      </Tag>
    );

  const words = splitGold(t).flatMap(({ text, gold }) =>
    text
      .split(/(\s+)/)
      .filter(Boolean)
      .map((word) => ({ word, gold })),
  );
  let n = 0;
  return (
    <Tag ref={ref} className={cls} {...rest}>
      {words.map(({ word, gold }, i) =>
        word.trim() ? (
          <span key={i} className={gold ? 'w au' : 'w'}>
            <i style={{ '--i': n++ } as CSSProperties}>{word}</i>
          </span>
        ) : (
          <Fragment key={i}> </Fragment>
        ),
      )}
    </Tag>
  );
}
