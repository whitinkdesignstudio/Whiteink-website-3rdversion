import { Banner } from '../components/Banner';
import { Heading } from '../components/Heading';
import { Page } from '../components/Page';
import { ServiceStack } from '../components/ServiceStack';
import { GROUPS } from '../data/site';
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
      <ServiceStack />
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
