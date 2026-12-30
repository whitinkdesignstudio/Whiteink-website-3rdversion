import { type CSSProperties } from 'react';
import { Banner } from '../components/Banner';
import { Heading } from '../components/Heading';
import { Mark } from '../components/Mark';
import { NumberTiles } from '../components/NumberTiles';
import { Page } from '../components/Page';
import { PersonCard } from '../components/PersonCard';
import { SwipeRow } from '../components/SwipeRow';
import { FOUNDERS, RULES, SAY, TEAM, TIMELINE } from '../data/site';
import { A, JumpLink } from '../lib/links';

export function About() {
  return (
    <Page view="about">
      <Banner
        t="We ink brands. *We have since 2018.*"
        text="A creative and digital marketing agency in Mithakhali, Ahmedabad."
        images={[
          'o_team1',
          'r_box',
          'c_dishant4',
          'o_team2',
          'c_vaama4',
          'o_out',
          'b_d2c',
          'r_stall',
          't_forum-studio',
          'c_kore1',
          't_sarthak-studio',
          'r_flower',
        ]}
      >
        <div className="mt-5 flex flex-wrap gap-3.5">
          <JumpLink to="team" className="btn">
            Meet the team
          </JumpLink>
        </div>
      </Banner>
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
      <section className="band cream">
        <div className="top flex flex-wrap items-center justify-between gap-7 phone:gap-3">
          <Heading as="h2" t="One desk in 2022, *sixteen today*" />
          <p className="mut">The taller the bar, the bigger the team.</p>
        </div>
        <SwipeRow as="ol" className="growth grid-cols-6 items-end phone:items-end" id="tl">
          {TIMELINE.map((t, k) => (
            <li
              className="flex flex-col [border-bottom:0] phone:[flex:0_0_40vw] phone:snap-start"
              key={k}
              style={{ '--n': t[3] || 1 } as CSSProperties}
            >
              <div className="flex h-[calc(34px_+_var(--n)_*_9.5px)] [transform-origin:bottom] [align-items:baseline] gap-1.5 overflow-hidden [border-radius:14px_14px_0_0] px-3.5 py-1 text-[#2b1d06] [background:linear-gradient(#e8c869,#a37a22)]">
                {t[3] ? (
                  <>
                    <b>{t[3]}</b>
                    <i className="not-italic">people</i>
                  </>
                ) : null}
              </div>
              <h3 className="border-t-gold text-gt border-t-[3px] border-solid pt-2.5">{t[0]}</h3>
              <p className="text-mut mt-0.5 min-h-[5.8em] leading-[1.45]">
                <strong className="text-ink font-semibold">{t[1]}.</strong> {t[2]}
              </p>
            </li>
          ))}
        </SwipeRow>
      </section>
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
        <SwipeRow className="g4 grid-cols-4 max-[1000px]:grid-cols-2" id="rules">
          {RULES.map((r, i) => (
            <div key={i} className="card step bg-white px-5 py-4.5">
              <b className="text-gold mb-1.5 block">{i + 1}</b>
              <h3>{r[0]}</h3>
              <p className="mut mt-2">{r[1]}</p>
            </div>
          ))}
        </SwipeRow>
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
      <section className="band cream grid grid-cols-[150px_1fr_300px] items-center gap-8 phone:grid-cols-[96px_1fr] phone:gap-4">
        <img
          className="h-52.5 w-full rounded-[18px] object-cover phone:h-32.5"
          loading="lazy"
          src="/img/o_award.webp"
          alt="Trophies and certificates on a shelf in the White Ink office"
        />
        <div>
          <Heading as="h2" t="Awards from JITO and HCCT, *two years in a row*" />
          <p className="lead text-mut mt-3.5 max-w-[56ch] phone:mt-2.5 phone:hidden">
            A corner of our Mithakhali office, with the shelf we look at every day.
          </p>
        </div>
        <img
          className="h-52.5 w-full rounded-[18px] object-cover phone:hidden phone:h-32.5"
          loading="lazy"
          src="/img/o_out.webp"
          alt="6th Avenue building in Mithakhali, Ahmedabad"
        />
      </section>
    </Page>
  );
}
