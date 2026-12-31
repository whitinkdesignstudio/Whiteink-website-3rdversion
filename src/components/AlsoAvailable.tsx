import { A, asset } from '../lib/links';
import { Heading } from './Heading';

const PLATFORMS = [
  { name: 'Behance', href: 'https://www.behance.net', icon: asset('/img/plat_behance.svg') },
  { name: 'Fiverr', href: 'https://www.fiverr.com', icon: asset('/img/plat_fiverr.svg') },
  { name: 'Upwork', href: 'https://www.upwork.com', icon: asset('/img/plat_upwork.svg') },
  { name: 'Justdial', href: 'https://www.justdial.com', icon: asset('/img/plat_justdial.ico') },
];

/** Compact, vertically centered "Also available on" bar placed below the FAQ section. */
export function AlsoAvailable() {
  return (
    <section className="px-gutter bg-soft border-line border-y py-5 phone:py-4">
      <div className="flex flex-wrap items-center justify-between gap-6 phone:gap-4">
        <Heading as="h2" className="m-0 leading-none" t="Also *available on*" />
        <div className="flex flex-wrap items-center gap-8 phone:gap-5">
          {PLATFORMS.map((p) => (
            <A
              key={p.name}
              href={p.href}
              data-cur="Open"
              className="group text-ink hover:text-gt inline-flex items-center gap-3 text-xl font-bold leading-none transition-colors phone:text-lg"
            >
              <img
                src={p.icon}
                alt={`${p.name} logo`}
                className="h-9 w-9 shrink-0 object-contain transition-transform group-hover:scale-105 phone:h-7 phone:w-7"
                loading="lazy"
              />
              <span>{p.name}</span>
            </A>
          ))}
        </div>
      </div>
    </section>
  );
}
