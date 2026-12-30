import { A } from '../lib/links';
import { type Person } from '../types';
export function PersonCard({ m }: { m: Person }) {
  return (
    <div className="card">
      <img
        src={
          m[2]
            ? m[2].includes('.')
              ? `/img/${m[2]}`
              : `/img/${m[2]}.webp`
            : `/img/p_${m[3]}.webp`
        }
        alt={m[2] ? m[0] : 'Placeholder for the photo of ' + m[0]}
        loading="lazy"
      />
      {m[2] ? null : <span className="soon text-gt absolute rounded-full bg-white">Photo coming soon</span>}
      <div>
        <h3>{m[0]}</h3>
        <p className="mut">{m[1]}</p>
        {m[4] ? (
          <A className="text-gt font-semibold" href={m[4]} aria-label={`${m[0]} on LinkedIn`}>
            LinkedIn
          </A>
        ) : null}
      </div>
    </div>
  );
}
