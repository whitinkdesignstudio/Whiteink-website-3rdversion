import { GrowthTimeline } from '../components/GrowthTimeline';
import { Heading } from '../components/Heading';
import { Mark } from '../components/Mark';
import { NumberTiles } from '../components/NumberTiles';
import { Page } from '../components/Page';
import { PersonCard } from '../components/PersonCard';
import { SwipeRow } from '../components/SwipeRow';
import { FOUNDERS, RULES, SAY, TEAM } from '../data/site';
import { A, JumpLink } from '../lib/links';

export function About() {
  return (
    <Page view="about">
      <section className="bn relative items-center overflow-hidden [background:linear-gradient(100deg,#fff_22%,var(--color-soft))]">
        <div className="phone:px-gutter relative z-[2] w-[50%] phone:w-auto phone:pt-0 phone:pb-4">
          <Heading as="h1" t="We ink brands. *We have since 2018.*" />
          <p className="lead text-mut mt-3.5 max-w-[32em] phone:mt-2.5">
            A creative and digital marketing agency in Mithakhali, Ahmedabad.
          </p>
          <div className="mt-5 flex flex-wrap gap-3.5">
            <JumpLink to="team" className="btn">
              Meet the team
            </JumpLink>
          </div>
        </div>
        <img
          src="/img/aboutbanner.webp"
          alt="White Ink team working at the Mithakhali studio in Ahmedabad"
          className="pointer-events-none absolute top-0 right-0 bottom-0 h-full w-[68%] object-cover object-center [-webkit-mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.45)_36%,#000_72%)] [mask-image:linear-gradient(90deg,transparent_0%,rgba(0,0,0,0.45)_36%,#000_72%)] phone:relative phone:inset-auto phone:mt-2 phone:h-56 phone:w-full phone:rounded-[16px] phone:[-webkit-mask-image:none] phone:[mask-image:none]"
        />
      </section>
      <section className="band grid grid-cols-[220px_1fr] items-center gap-[clamp(28px,6vw,96px)] bg-transparent bg-none phone:grid-cols-[86px_1fr] phone:items-start phone:gap-4">
        <img
          className="m-auto w-47.5 phone:m-0 phone:w-21.5"
          loading="lazy"
          src="/img/i_w0.webp"
          alt="The White Ink mark, a gold W with a drop"
        />
        <div>
          <Heading as="h2" t="Why white ink, *in gold?*" />
          <p className="lead text-mut mt-3.5 max-w-[56ch] phone:mt-2.5">
            <Mark>White</Mark> is honesty. It mixes in quietly, so people see your brand and not ours.
          </p>
          <p className="lead text-mut mt-3.5 max-w-[56ch] phone:mt-2.5">
            <Mark>Gold</Mark> is what the drop leaves behind: your golden years.
          </p>
        </div>
      </section>
      <GrowthTimeline />
      <section className="band">
        <Heading as="h2" className="mb" t="White Ink *in numbers*" />
        <div className="bento grid grid-cols-8 gap-3 phone:grid-cols-4 phone:gap-2" id="nums">
          <NumberTiles />
        </div>
      </section>
      <section className="band cream" id="team">
        <Heading as="h2" className="mb" t="The people *behind the ink*" />
        <SwipeRow className="fo grid-cols-3 max-[1100px]:grid-cols-2" id="fo">
          {FOUNDERS.map((m, i) => (
            <PersonCard key={i} m={m} />
          ))}
        </SwipeRow>
        <SwipeRow className="crew grid-cols-4 max-[1000px]:grid-cols-3 phone:grid-cols-2" id="crew">
          {TEAM.map((m, i) => (
            <PersonCard key={i} m={m} />
          ))}
        </SwipeRow>
      </section>
      <section className="band">
        <A
          className="meetb relative block h-67.5 overflow-hidden rounded-[26px] text-white before:absolute before:inset-0 before:z-[1] before:content-[''] before:[background:linear-gradient(95deg,#1b1204f2_25%,#5a410fb3_55%,#b8962e26)] phone:h-57.5"
          href="/contact"
        >
          <img
            className="absolute inset-0 h-full w-full object-cover object-[50%_40%]"
            src="/img/o_team1.webp"
            alt="White Ink team at work in Mithakhali"
            loading="lazy"
          />
          <div className="relative z-[2] px-11 py-11.5 phone:px-5.5 phone:py-7">
            <Heading as="h2" t="Want to *meet us?*" />
            <p className="mx-0 mt-2 mb-4.5">302, 6th Avenue, Mithakhali, Ahmedabad. The chai is on us!</p>
            <span className="btn">Plan a visit</span>
          </div>
        </A>
      </section>
      <section className="band cream">
        <Heading as="h2" className="mb" t="Four rules *for every design*" />
        <div className="grid grid-cols-4 gap-8 max-[1000px]:grid-cols-2 phone:grid-cols-1 phone:gap-6" id="rules">
          {RULES.map((r, i) => (
            <div key={i} className="border-t-gold border-t-2 pt-5">
              <span className="font-display text-gold block text-4xl leading-none font-medium">
                0{i + 1}
              </span>
              <h3 className="text-ink mt-3">{r[0]}</h3>
              <p className="mut mt-2 leading-relaxed">{r[1]}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="band say grid grid-cols-[1fr_1.2fr] gap-10 bg-transparent bg-none phone:grid-cols-[1fr] phone:gap-3.5">
        <div>
          <Heading as="h2" t="What we want you *to say after a year*" />
          <p className="mut mt-5 max-w-[36ch]">
            This is our own goal, not a client review. Real reviews are on our{' '}
            <A className="text-gt font-semibold underline [text-underline-offset:3px]" href="/reviews">
              reviews page
            </A>
            .
          </p>
        </div>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-0 phone:grid-cols-[1fr]" id="say">
          {SAY.map((x, i) => (
            <li key={i}>{x}</li>
          ))}
        </ul>
      </section>
      <section className="band cream grid grid-cols-[380px_1fr] items-center gap-8 max-[900px]:grid-cols-[260px_1fr] phone:grid-cols-1 phone:gap-4">
        <img
          className="h-64 w-full rounded-[18px] object-cover object-center phone:h-52"
          loading="lazy"
          src="/img/about_awards_podium.jpg"
          alt="Three White Ink awards displayed together on a podium"
        />
        <div>
          <Heading as="h2" t="Awards from JITO and HCCT, *two years in a row*" />
          <p className="lead text-mut mt-3.5 max-w-[56ch] phone:mt-2.5 phone:hidden">
            A corner of our Mithakhali office, with the shelf we look at every day.
          </p>
        </div>
      </section>
    </Page>
  );
}
