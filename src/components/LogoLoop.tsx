import { img } from '../lib/links';

export function LogoLoop({ logos }: { logos: string[] }) {
  return (
    <i>
      {[...logos, ...logos].map((k, i) => (
        <img className="object-contain" key={i} src={img(`lg_${k}`)} alt={`${k.replace(/[-_]/g, ' ')} logo`} loading="lazy" />
      ))}
    </i>
  );
}
