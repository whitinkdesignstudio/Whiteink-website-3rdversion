import { Banner } from '../components/Banner';
import { Heading } from '../components/Heading';
import { Page } from '../components/Page';
import { ReelRow } from '../components/ReelRow';
import { SwipeRow } from '../components/SwipeRow';
import { VideoReviewCard } from '../components/VideoReviewCard';
import { WorkCard } from '../components/WorkCard';
import { BIGQ, GOOGLE, GREV, REELS, REVS, SHOW_EMPTY, WORK } from '../data/site';
import { A } from '../lib/links';
import { gild } from '../lib/text';

const HIDDEN_GROUPS = new Set([
  'Posts and ads',
  'Before and after',
  'Packaging and print',
  'Photo shoots',
  'Reel covers',
  'Client results',
  'Events and stalls',
]);

const GROUPS_SHOWN = WORK.filter((w) => !HIDDEN_GROUPS.has(w[0]))
  .map((w) => [w, w[3].filter((x) => x[0] || SHOW_EMPTY)] as const)
  .filter((w) => w[1].length);

export function Work() {
  return (
    <Page view="work">
      <Banner
        t="Our work, *drop by drop*"
        text="Websites, brands, packs, shoots, reels and client reviews from one table in Mithakhali."
        bannerImage="banner_work.webp"
        bannerClassName="pointer-events-none absolute top-0 right-0 bottom-0 h-full w-full max-[1024px]:w-[92%] origin-right scale-[1.06] object-contain object-right [-webkit-mask-image:linear-gradient(90deg,transparent_0%,#000_32%)] [mask-image:linear-gradient(90deg,transparent_0%,#000_32%)]"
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
        <div className="mt-5 flex flex-wrap items-center gap-5">
          <A className="btn" href="/contact">
            Start a project
          </A>
          <A
            className="gr inline-flex items-center gap-4 bg-transparent p-0 text-left"
            href="https://maps.app.goo.gl/9tMpm26Q1EoHEjXQ7"
          >
            <b className="[color:transparent] [-webkit-background-clip:text]">{GOOGLE[0]}</b>
            <span>
              out of 5, from {GOOGLE[1]}.
              <em className="text-gt m-0 block font-semibold not-italic underline [text-underline-offset:3px]">
                Read all of them on Google
              </em>
            </span>
          </A>
        </div>
      </Banner>

      <div id="wv">
        <ReelRow reels={REELS.slice(0, 10)} title="Ten reels to watch first" />
      </div>

      <div id="wk">
        {GROUPS_SHOWN.map(([w, l], i) => (
          <section key={i} className={i % 2 ? 'band wks' : 'band wks cream'}>
            <div className="top flex flex-wrap items-center justify-between gap-7 phone:gap-3">
              <Heading as="h2" t={gild(w[0])} />
              {w[2] ? <p className="mut m-0">{w[2]}</p> : null}
            </div>
            <SwipeRow arrows className={w[1] == 'reels' ? 'row tall' : 'row'}>
              {l.map((item, j) => (
                <WorkCard key={j} item={item} />
              ))}
            </SwipeRow>
          </section>
        ))}
      </div>

      {/* Merged Client Reviews */}
      <section className="band cream">
        <Heading as="h2" className="mb" t="Video *reviews*" />
        <SwipeRow className="rvs grid-cols-3 max-[1100px]:grid-cols-2" id="vrev">
          {REVS.map((r, i) => (
            <VideoReviewCard key={i} r={r} />
          ))}
        </SwipeRow>
      </section>

      <section className="st1 px-gutter py-[clamp(36px,3.8vw,56px)] text-center text-white">
        <p
          id="bigq"
          className="text-f2 font-display m-auto max-w-[25em] leading-[1.25] font-medium text-balance"
        >
          “{BIGQ[0]}”
        </p>
        <span className="mt-3 block font-semibold text-[#ffe9b0]" id="bigw">
          {BIGQ[1]}
        </span>
      </section>

      <section className="band">
        <div className="top flex flex-wrap items-center justify-between gap-7 phone:gap-3">
          <Heading as="h2" t="From our *Google page*" />
          <A className="btn o" href="https://maps.app.goo.gl/9tMpm26Q1EoHEjXQ7">
            See all reviews
          </A>
        </div>
        <div className="gm -mx-gutter overflow-hidden">
          <div className="flex w-max gap-4.5 px-2.25 pt-1 pb-6" id="grev">
            {[...GREV, ...GREV].map((r, i) => (
              <figure
                className="bg-cream border-t-gold m-0 flex w-95 flex-none flex-col justify-between gap-3.5 rounded-[20px] border-t-[3px] border-solid px-6 py-5.5 phone:w-67.5 phone:p-4.5"
                key={i}
              >
                <blockquote className="m-0">“{r[0]}”</blockquote>
                <figcaption>
                  <b>{r[1]}</b>
                  {r[2] ? `, ${r[2]}` : null}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}
