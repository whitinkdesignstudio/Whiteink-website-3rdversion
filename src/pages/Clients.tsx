import { Banner } from '../components/Banner';
import { ClientFinder } from '../components/ClientFinder';
import { Heading } from '../components/Heading';
import { Page } from '../components/Page';
import { SwipeRow } from '../components/SwipeRow';
import { CL } from '../data/site';
import { A, clientPath } from '../lib/links';

export function Clients() {
  return (
    <Page view="clients">
      <Banner
        t="200+ brands *have worked with White Ink*"
        text="Hospitals, jewellers, D2C brands, garba nights and exporters. Every logo opens a story."
        images={[
          'c_vioniq1',
          'v_ananta2',
          'c_reck1',
          'v_genz3',
          'c_unfold',
          'c_dishant2',
          'c_vaama3',
          'v_mandap2',
          'c_setu1',
          'a_aura',
          'v_jumpx',
          'c_pmaura2',
          'c_kore2',
          'v_mandli',
          'c_orange',
          'c_pushpam',
        ]}
      />
      <ClientFinder />
      <section className="band cream">
        <Heading as="h2" className="mb" t="The brands *we ink for*" />
        <SwipeRow
          className="phone:-mx-gutter phone:px-gutter grid grid-cols-9 gap-x-3.5 gap-y-1.5 max-[1100px]:grid-cols-6 phone:[scrollbar-width:none] phone:[grid-auto-columns:28vw] phone:[grid-auto-flow:column] phone:grid-cols-none phone:grid-rows-[repeat(5,64px)] phone:overflow-x-auto"
          id="allc"
        >
          {CL.flatMap((c) => c[2].split('|')).map((x, i) => {
            const [a, b, u] = x.split(':');
            return (
              <A
                className="grid h-18 place-items-center hover:[transform:scale(1.12)] phone:h-16"
                key={i}
                href={clientPath(u)}
              >
                {b ? (
                  <img
                    className="h-18 w-full object-contain phone:h-16"
                    src={`/img/lg_${b}.webp`}
                    alt={a}
                    loading="lazy"
                  />
                ) : (
                  <b className="wm place-items-center text-center">{a}</b>
                )}
              </A>
            );
          })}
        </SwipeRow>
      </section>
    </Page>
  );
}
