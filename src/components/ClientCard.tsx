import { type CSSProperties } from 'react';
import { CI } from '../data/site';
import { A, clientPath, img } from '../lib/links';
export function ClientCard({ client }: { client: string }) {
  const [a, b, u] = client.split(':');
  const k = CI[u];
  const cardImg = u === 'sriyaa-jewels' ? k[0] : `cl_${u}`;
  return (
    <A
      className="cc w-59 overflow-hidden rounded-[20px] bg-white pb-3.5 [box-shadow:inset_0_0_0_1px_var(--color-line)] hover:[transform:translateY(-5px)] phone:w-[60vw] phone:max-w-59"
      href={clientPath(u)}
      style={{ '--k': k[2] } as CSSProperties}
    >
      <span className={cardImg ? 'block h-37.5 overflow-hidden' : 'no block h-37.5 overflow-hidden'}>
        {cardImg ? (
          <img
            className="h-full w-full"
            src={img(cardImg)}
            alt={`${a}, work by White Ink`}
            loading="lazy"
          />
        ) : null}
      </span>
      {b ? (
        <img className="lo" src={img(`lg_${b}`)} alt={`${a} logo`} loading="lazy" />
      ) : (
        <b className="lo wm place-items-center text-center">{a}</b>
      )}
      <p className="text-mut px-4 py-0 text-center leading-[1.4]">{k[1]}</p>
    </A>
  );
}
