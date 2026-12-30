import { AlsoAvailable } from '../components/AlsoAvailable';
import { AwardsSection } from '../components/AwardsSection';
import { Counter } from '../components/Counter';
import { Faq } from '../components/Faq';
import { Heading } from '../components/Heading';
import { HeroLogo } from '../components/HeroLogo';
import { InkText } from '../components/InkText';
import { LogoLoop } from '../components/LogoLoop';
import { LogoWall } from '../components/LogoWall';
import { Page } from '../components/Page';
import { PartnersSection } from '../components/PartnersSection';
import { ReelCard } from '../components/ReelCard';
import { RotatingWords } from '../components/RotatingWords';
import { StoryAccordion } from '../components/StoryAccordion';
import { SwipeRow } from '../components/SwipeRow';
import { VideoReviewCard } from '../components/VideoReviewCard';
import { WebsiteRing } from '../components/WebsiteRing';
import { FAQ, GI, GROUPS, REELS, REVS } from '../data/site';
import { A, servicePath } from '../lib/links';

export function Home() {
  return (
    <Page view="home">
      <section className="hero px-gutter phone:px-gutter relative grid h-[clamp(330px,33vw,440px)] min-h-0 items-center overflow-clip py-0 max-[900px]:block phone:block phone:h-auto phone:pt-2.5 phone:pb-0">
        <div className="relative z-[2] w-[54%] phone:w-auto">
          <h1>
            <bdi className="block whitespace-nowrap">
              The creative <em className="g not-italic">marketing</em>
            </bdi>{' '}
            <bdi className="block whitespace-nowrap">
              agency in <em className="g not-italic">Ahmedabad</em>
            </bdi>{' '}
            <bdi className="block whitespace-nowrap">that inks</bdi>{' '}
            <RotatingWords
              words={['websites', 'D2C brands', 'logos', 'ads that sell', 'reels', 'packaging']}
            />
          </h1>
        </div>
        <HeroLogo />
      </section>
      <div className="bg-cream border-line border-y">
        <section className="px-gutter pt-6 pb-4 text-center phone:pt-5 phone:pb-3">
          <Heading
            className="m-auto max-w-[24em] phone:text-balance"
            as="h2"
            t="Branding, websites and digital marketing for *200+ brands in Ahmedabad, Gujarat and India*"
          />
        </section>
        <section className="px-0 pt-0 pb-6.5 phone:pb-4.5" id="mq" aria-label="Client logos">
          <LogoWall />
        </section>
      </div>
      <section
        className="px-0 py-9 [background:linear-gradient(#fff,var(--color-soft))] phone:px-0 phone:py-7"
        id="vw"
        aria-label="Reels with the most views"
      >
        <div id="vpin">
          <div className="px-gutter flex items-end justify-between pt-0 pb-5">
            <Heading as="h2" t="1 crore+ views *on 11 reels*" />
            <p className="mut">Tap one to watch it on Instagram.</p>
          </div>
          <SwipeRow className="phone:px-gutter p-0 phone:m-0 phone:py-0" id="vt">
            <div className="flex flex-none gap-4 pr-4 phone:[display:contents] phone:gap-3 phone:p-0">
              {REELS.slice(0, 11).map((r) => (
                <ReelCard key={r[5]} r={r} />
              ))}
            </div>
            <div className="flex flex-none gap-4 pr-4 phone:hidden phone:gap-3 phone:p-0" aria-hidden="true">
              {REELS.slice(0, 11).map((r) => (
                <ReelCard key={r[5]} r={r} tabIndex={-1} />
              ))}
            </div>
          </SwipeRow>
        </div>
      </section>
      <section className="st1 px-gutter py-[clamp(36px,3.8vw,56px)] text-center text-white">
        <InkText>
          People do not read ads. They stop for a feeling, a face or a good line. We look for that one thing
          first, and then we ink it everywhere.
        </InkText>
      </section>
      <section className="band" id="eight">
        <div className="top flex flex-wrap items-center justify-between gap-7 phone:gap-3">
          <Heading as="h2" t="Eight brands, *eight stories*" />
          <A className="btn o" href="/clients">
            All clients
          </A>
        </div>
        <StoryAccordion />
      </section>
      <WebsiteRing t="50+ websites, *still turning*" />
      <section className="band">
        <div className="top flex flex-wrap items-center justify-between gap-7 phone:gap-3">
          <Heading as="h2" t="Pick one, or *hand us everything*" />
          <A className="btn o" href="/services">
            All 27 services
          </A>
        </div>
        <SwipeRow className="grid-cols-4 max-[1100px]:grid-cols-4" id="sl">
          {GROUPS.map((g, i) => (
            <A
              className="relative block grid-cols-[1.3fr_1fr] items-center gap-5 phone:grid-cols-[1fr] phone:gap-1"
              key={i}
              href={servicePath(g.a)}
            >
              <span className="bg-cream block aspect-[2/1] w-full overflow-hidden rounded-[18px]">
                <img
                  className="pointer-events-none static top-[50%] right-[3%] z-[2] h-full w-full transform-none object-contain object-center opacity-100 phone:block"
                  src={GI[i].includes('.') ? `/img/${GI[i]}` : `/img/${GI[i]}.webp`}
                  alt={`${g.t} by White Ink`}
                  loading="lazy"
                />
              </span>
              <h3 className="mt-2.5 tracking-[0]">{g.t}</h3>
              <p className="text-mut mt-0.5">{g.s}.</p>
            </A>
          ))}
        </SwipeRow>
      </section>
      <SwipeRow as="section" className="band duo grid-cols-2 phone:mx-0">
        <A
          className="bg-soft relative block h-72.5 overflow-hidden rounded-[26px] p-0 hover:bg-[#f1dfaf] phone:h-67.5"
          href="/services/healthcare-marketing"
          data-cur="Open"
        >
          <img
            className="absolute top-0 right-0 h-51.5 w-[62%] rounded-[0] bg-transparent bg-none object-cover object-[50%_25%] p-0 [-webkit-mask:linear-gradient(90deg,#0000,#000_45%)] [mask:linear-gradient(90deg,#0000,#000_45%)] phone:h-46.5"
            src="/img/c_reck3.webp"
            alt="Healthcare campaign for Dr. Reckeweg India"
            loading="lazy"
          />
          <div className="relative w-[62%] px-7 py-10 phone:w-[70%] phone:px-5 phone:py-7">
            <Heading as="h2" t="Health*care*" />
            <p className="text-ink mt-2 max-w-[15em]">70+ hospitals, doctors and remedy brands.</p>
          </div>
          <span
            className="absolute right-0 bottom-0 left-0 m-0 block h-21 grid-cols-3 gap-2.5 overflow-hidden [border-radius:0_0_26px_26px] bg-white [box-shadow:inset_0_0_0_1px_var(--color-line)]"
            id="dh"
          >
            <LogoLoop
              logos={[
                'zydus',
                'reckeweg-india',
                'hevert',
                'felkeremedies',
                'womanhood',
                'special-homeopathy',
                'setucdc',
                'ivotic',
              ]}
            />
          </span>
        </A>
        <A
          className="bg-soft relative block h-72.5 overflow-hidden rounded-[26px] p-0 hover:bg-[#f1dfaf] phone:h-67.5"
          href="/services/d2c-marketing"
          data-cur="Open"
        >
          <img
            className="absolute top-0 right-0 h-51.5 w-[62%] rounded-[0] bg-transparent bg-none object-cover object-[50%_25%] p-0 [-webkit-mask:linear-gradient(90deg,#0000,#000_45%)] [mask:linear-gradient(90deg,#0000,#000_45%)] phone:h-46.5"
            src="/img/c_vioniq1.webp"
            alt="Vioniq skincare catalogue cover"
            loading="lazy"
          />
          <div className="relative w-[62%] px-7 py-10 phone:w-[70%] phone:px-5 phone:py-7">
            <Heading as="h2" t="D2C *brands*" />
            <p className="text-ink mt-2 max-w-[15em]">From the first pack to the repeat order.</p>
          </div>
          <span
            className="absolute right-0 bottom-0 left-0 m-0 block h-21 grid-cols-3 gap-2.5 overflow-hidden [border-radius:0_0_26px_26px] bg-white [box-shadow:inset_0_0_0_1px_var(--color-line)]"
            id="dd"
          >
            <LogoLoop
              logos={[
                'wandfragrance',
                'vioniq',
                'wellscience',
                'devikrupakidswear',
                'guttoogood',
                'mandapethnics',
                'dravyaveda',
                'orangeidea',
              ]}
            />
          </span>
        </A>
      </SwipeRow>
      <section
        className="proof px-gutter grid grid-cols-5 gap-6 py-6.5 text-center max-[800px]:grid-cols-2 phone:grid-cols-3 phone:gap-x-2 phone:gap-y-3.5"
        id="proof"
      >
        <div>
          <Counter to={200} />
          brands
        </div>
        <div>
          <Counter to={8} />
          years
        </div>
        <div>
          <Counter to={50} />
          websites
        </div>
        <div>
          <Counter to={70} />
          healthcare brands
        </div>
        <div>
          <Counter to={500} />
          product shoots
        </div>
      </section>
      <section className="band cream">
        <div className="top flex flex-wrap items-center justify-between gap-7 phone:gap-3">
          <Heading as="h2" t="Hear it *from them*" />
        </div>
        <SwipeRow className="rvs grid-cols-3 max-[1100px]:grid-cols-2" id="revs">
          {REVS.map((r, i) => (
            <VideoReviewCard key={i} r={r} />
          ))}
        </SwipeRow>
      </section>
      <AwardsSection />
      <PartnersSection />
      <section className="band faqs">
        <Heading as="h2" className="mb" t="Questions *people ask first*" />
        <div className="[columns:2] [column-gap:18px] phone:[columns:1]" id="faqh">
          <Faq items={FAQ} />
        </div>
      </section>
      <AlsoAvailable />
    </Page>
  );
}
