import { Banner } from '../components/Banner';
import { Heading } from '../components/Heading';
import { Page } from '../components/Page';
import { SwipeRow } from '../components/SwipeRow';
import { VideoReviewCard } from '../components/VideoReviewCard';
import { BIGQ, GOOGLE, GREV, REVS } from '../data/site';
import { A } from '../lib/links';

export function Reviews() {
  return (
    <Page view="reviews">
      <Banner
        t="What our *clients say*"
        text="Watch them, or read their words on Google."
        bannerImage="banner_reviews.webp"
        images={[
          'lg_zydus',
          'lg_reckeweg-india',
          'lg_hevert',
          'lg_vioniq',
          'lg_wellscience',
          'lg_wandfragrance',
          'lg_pmaurajewels',
          'lg_pushpam',
          'lg_sriyaajewel',
          'lg_jainam',
          'lg_genzatri',
          'lg_gplusevents',
          'lg_dishant',
          'lg_felkeremedies',
          'lg_devikrupakidswear',
          'lg_airvionengineers',
        ]}
      >
        <A
          className="gr mt-4.5 inline-flex items-center justify-items-start gap-4.5 self-center bg-transparent bg-none p-0 text-left"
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
      </Banner>
      <section className="band">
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
