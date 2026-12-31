import { img } from '../lib/links';
import { type Client } from '../types';
export function BrandLogo({ client: c, className: k = '' }: { client: Client; className?: string }) {
  return c.l ? (
    <img className={k || undefined} src={img(`lg_${c.l}`)} alt={`${c.n} logo`} />
  ) : (
    <b className={`wm place-items-center text-center ${k}`}>{c.n}</b>
  );
}
