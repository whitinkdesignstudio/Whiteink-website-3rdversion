import { CL } from '../data/site';
import { img } from '../lib/links';
const LOGOS = CL.flatMap((c) => c[2].split('|'))
  .map((x) => x.split(':'))
  .filter((x) => x[1] && x[1] !== 'kothari');

/** Client logos that move in one line. */
export function LogoWall() {
  return (
    <div className="mq overflow-hidden p-0">
      <div className="flex w-max gap-8.5 phone:gap-5">
        {[...LOGOS, ...LOGOS].map((x, i) => (
          <img
            className="h-21.25 w-42.5 flex-none rounded-[0] border-0 bg-transparent bg-none object-contain p-0 phone:h-17.25 phone:w-34.5"
            key={i}
            src={img(`lg_${x[1]}`)}
            alt={x[0]}
            loading="lazy"
          />
        ))}
      </div>
    </div>
  );
}
