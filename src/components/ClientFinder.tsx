import { useState } from 'react';
import { CL } from '../data/site';
import { ClientCard } from './ClientCard';
import { Heading } from './Heading';
import { SwipeRow } from './SwipeRow';
/** Pick an industry, then swipe its client stories. */
export function ClientFinder() {
  const [n, setN] = useState(0);
  const [, line, clients] = CL[n];
  return (
    <section
      className="band px-gutter m-0 [scroll-margin-top:100px] rounded-[0] bg-transparent bg-none py-[clamp(34px,3.6vw,52px)]"
      id="open"
      aria-live="polite"
    >
      <Heading className="mb" t="Pick an industry, *open a story*" />
      <div
        className="chips phone:-mx-gutter phone:px-gutter mb-4.5 flex flex-wrap gap-2 phone:[scrollbar-width:none] phone:flex-nowrap phone:overflow-x-auto"
        id="cf"
        role="group"
        aria-label="Industries"
      >
        {CL.map((c, i) => (
          <button
            className="text-ink min-h-11 cursor-pointer rounded-full px-4.5 py-0 phone:flex-none"
            key={c[0]}
            aria-pressed={i === n}
            onClick={() => setN(i)}
          >
            {c[0]}
          </button>
        ))}
      </div>
      <p className="mut mb-3.5" id="od">
        {line}
      </p>
      <SwipeRow key={n} arrows className="row m-0" id="ol">
        {clients.split('|').map((c) => (
          <ClientCard key={c} client={c} />
        ))}
      </SwipeRow>
    </section>
  );
}
