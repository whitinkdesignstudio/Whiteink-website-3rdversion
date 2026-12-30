import { Banner } from '../components/Banner';
import { Heading } from '../components/Heading';
import { Page } from '../components/Page';
import { ReelRow } from '../components/ReelRow';
import { SwipeRow } from '../components/SwipeRow';
import { WorkCard } from '../components/WorkCard';
import { REELS, SHOW_EMPTY, WORK } from '../data/site';
import { A } from '../lib/links';
import { gild } from '../lib/text';
const GROUPS_SHOWN = WORK.map((w) => [w, w[3].filter((x) => x[0] || SHOW_EMPTY)] as const).filter(
  (w) => w[1].length,
);
export function Work() {
  return (
    <Page view="work">
      <Banner
        t="Our work, *drop by drop*"
        text="Websites, brands, packs, shoots and reels from one table in Mithakhali."
        images={[
          'c_pmaura4',
          'c_vioniq1',
          'v_mandap2',
          'c_kore1',
          'w_genz',
          'c_reck1',
          'c_unfold',
          'v_jumpx',
          'c_vaama2',
          'c_dishant3',
          's_devi',
          'c_mandap',
        ]}
      >
        <div className="mt-5 flex flex-wrap gap-3.5">
          <A className="btn" href="/contact">
            Start a project
          </A>
        </div>
      </Banner>
      <div id="wv">
        <ReelRow reels={REELS.slice(0, 10)} title="Ten reels to watch first" />
      </div>
      <div className="pb-[clamp(40px,6vw,80px)]" id="wk">
        {GROUPS_SHOWN.map(([w, l], i) => (
          <section key={i} className={i % 2 ? 'band wks' : 'band wks cream'}>
            <div className="top flex flex-wrap items-center justify-between gap-7 phone:gap-3">
              <Heading as="h2" t={gild(w[0])} />
              {w[2] ? <p className="mut m-0">{w[2]}</p> : null}
            </div>
            <SwipeRow arrows className={w[1] == 'reels' ? 'row tall' : 'row'}>
              {l.map((item, i) => (
                <WorkCard key={i} item={item} />
              ))}
            </SwipeRow>
          </section>
        ))}
      </div>
    </Page>
  );
}
