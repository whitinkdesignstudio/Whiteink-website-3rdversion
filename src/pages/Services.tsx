import { Banner } from '../components/Banner';
import { Heading } from '../components/Heading';
import { Page } from '../components/Page';
import { SwipeRow } from '../components/SwipeRow';
import { GROUPS, SI, SV } from '../data/site';
import { A, servicePath } from '../lib/links';

export function Services() {
  return (
    <Page view="services">
      <Banner
        t="Marketing and design services *in Ahmedabad*"
        text="Branding, websites, ads, SEO, packaging, shoots and events from one team."
        images={[
          'c_vioniq2',
          's_felke',
          'c_vaama3',
          'v_genz3',
          'c_kore1',
          'a_aura',
          'w_zydus',
          'v_ananta2',
          'c_unfold',
          'c_setu1',
          's_vioniq',
          'c_pmaura4',
        ]}
      >
        <div className="mt-5 flex flex-wrap gap-3.5">
          <A className="btn" href="/contact">
            Get a quote
          </A>
        </div>
      </Banner>
      <section className="band">
        <Heading as="h2" className="mb" t="27 services, *one team*" />
        <SwipeRow
          className="svi grid grid-cols-7 gap-3 rounded-[0] bg-transparent bg-none max-[1100px]:grid-cols-4 phone:grid phone:[grid-auto-columns:44vw] phone:[grid-auto-flow:column] phone:grid-cols-none phone:grid-rows-[repeat(3,96px)] phone:gap-2.5"
          id="svi"
          aria-label="Service pages"
        >
          {SV.map(([id, name]) => (
            <A
              className="relative block overflow-hidden rounded-[16px] border-0 p-0 font-medium after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(#1b120426_20%,#1b1204e6)] hover:relative hover:overflow-hidden hover:rounded-[16px] hover:border-0 hover:p-0 phone:hover:h-24"
              key={id}
              href={servicePath(id)}
            >
              <img
                className="absolute inset-0 h-full w-full object-cover opacity-[0.92]"
                src={`/img/${SI[id].split(' ')[0]}.webp`}
                alt=""
                loading="lazy"
              />
              <b className="absolute right-2.5 bottom-2.5 left-3.5 z-[1]">{name}</b>
            </A>
          ))}
          <A
            className="go relative block overflow-hidden rounded-[16px] border-0 p-0 font-medium after:absolute after:inset-0 after:content-[''] after:[background:linear-gradient(#1b120426_20%,#1b1204e6)] hover:relative hover:overflow-hidden hover:rounded-[16px] hover:border-0 hover:p-0 phone:hover:h-24"
            href="/contact"
          >
            <b className="absolute right-2.5 bottom-2.5 left-3.5 z-[1]">Not sure? Ask us</b>
          </A>
        </SwipeRow>
      </section>
      <section className="band cream" id="more">
        <Heading as="h2" className="mb" t="100+ things *under one roof*" />
        <div
          className="grid grid-cols-2 items-start gap-x-4.5 gap-y-2.5 p-0 phone:grid-cols-[1fr] phone:gap-2"
          id="groups"
        >
          {GROUPS.map((g, i) => (
            <section
              key={i}
              className="grp block [scroll-margin-top:100px] grid-cols-[minmax(0,1fr)_minmax(0,1.9fr)] gap-[clamp(20px,4vw,64px)] p-0 max-[820px]:grid-cols-[1fr]"
              id={g.id}
            >
              <details className="bg-white">
                <summary className="items-center px-5 py-3.5">
                  <h3 className="flex-1">{g.t}</h3>
                </summary>
                <ul className="block [columns:2] [column-gap:40px] px-5 pt-1 pb-3">
                  {g.l.split('|').map((x, i) => (
                    <li
                      className="text-f4 hover:text-gt [break-inside:avoid] border-0 px-0 py-1.25 hover:pl-4"
                      key={i}
                    >
                      {x}
                    </li>
                  ))}
                </ul>
                <A className="btn o mx-5 mt-0 mb-4.5" href={servicePath(g.a)}>
                  See how we work
                </A>
              </details>
            </section>
          ))}
        </div>
      </section>
    </Page>
  );
}
