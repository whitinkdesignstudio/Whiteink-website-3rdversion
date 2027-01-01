import { type CSSProperties, useState } from 'react';
import { useParams } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';
import { Cut } from '../components/Cut';
import { Heading } from '../components/Heading';
import { LineArt } from '../components/LineArt';
import { Page } from '../components/Page';
import { ReelCard } from '../components/ReelCard';
import { SwipeRow } from '../components/SwipeRow';
import { CLIENTS, KIND } from '../data/clients';
import { CI, REELS } from '../data/site';
import { A, clientPath, img, servicePath } from '../lib/links';
import { gild } from '../lib/text';
import { type Client } from '../types';
import { NotFound } from './NotFound';
/** Which pictures suit which service. */
const WANT: Record<string, RegExp> = {
  'website-design': /^(w_|s_)/,
  'shopify-store-design': /^(s_|w_|a_)/,
  'ui-ux-design': /^(w_|s_|m_)/,
  'custom-portal-development': /^w_/,
  seo: /^(w_|s_)/,
  'app-development': /^w_/,
  'crm-development': /^w_/,
  'influencer-marketing': /^v_/,
  'video-production': /^v_/,
  'podcast-shoot': /^(v_|f_)/,
  'ai-video-ads': /^v_/,
  'event-management': /^(v_|c_)/,
  'packaging-design': /^(c_|a_|r_)/,
  photoshoot: /^(c_|v_|a_)/,
  'product-photography': /^(c_|a_)/,
  'social-media-marketing': /^(c_|v_)/,
  'performance-marketing': /^(c_|v_|a_)/,
  'logo-design': /(logo|c_pmaura1|c_kore1|c_dishant4)/,
  'brand-development': /^c_/,
};

export function ClientStory() {
  const { id } = useParams();
  const c = CLIENTS.find((x) => x.id === id);
  return c ? <Story key={c.id} c={c} /> : <NotFound />;
}

function Story({ c }: { c: Client }) {
  const [open, setOpen] = useState(false);
  const i = CLIENTS.indexOf(c),
    nx = CLIENTS[(i + 1) % CLIENTS.length],
    rl = REELS.filter((r) => r[3] == c.id),
    pics = c.im || [];
  const pool: string[] = [...pics.map((x) => x[0]), ...rl.map((r) => r[0])],
    used = new Set<string>(),
    pick = (id: string) => {
      const w = WANT[id],
        x = pool.find((p) => !used.has(p) && w?.test(p));
      if (x) used.add(x);
      return x;
    };
  const got = c.sv.map((s) => pick(s[2]));
  c.sv.forEach((_, j) => {
    if (!got[j]) {
      const x = pool.find((p) => !used.has(p));
      if (x) {
        used.add(x);
        got[j] = x;
      }
    }
  });

  const steps = (
    <>
      <SwipeRow as="ol" className="path max-[1100px]:[grid-auto-flow:row] max-[1100px]:grid-cols-3">
        {c.st.map((s, i) => (
          <li className="m-0 transform-none rounded-[18px] border-0 bg-[var(--kb)]" key={i}>
            <span className="text-f4 bg-white px-3 py-0.5">{KIND[s[0]]}</span>
            <h3>{s[1]}</h3>
            <p className="text-mut text-f4 mt-1.5 max-w-[52ch] leading-[1.45]">
              <Cut text={s[2]} />
            </p>
          </li>
        ))}
      </SwipeRow>
      <button className="btn o mt-4.5" onClick={() => setOpen(!open)}>
        {open ? 'Show less' : 'Read the full story'}
      </button>
    </>
  );
  return (
    <Page view="dyn">
      <article
        className={
          open
            ? 'cs open [--kb:color-mix(in_srgb,var(--k)_9%,#fff)] [--kl:color-mix(in_srgb,var(--k)_26%,#fff)] [--kt:color-mix(in_srgb,var(--k)_58%,#2b1d06)]'
            : 'cs [--kb:color-mix(in_srgb,var(--k)_9%,#fff)] [--kl:color-mix(in_srgb,var(--k)_26%,#fff)] [--kt:color-mix(in_srgb,var(--k)_58%,#2b1d06)]'
        }
        style={{ '--k': c.c } as CSSProperties}
      >
        <section className="cs1 px-gutter phone:px-gutter grid min-h-95 grid-cols-[1.25fr_0.75fr] items-center gap-[clamp(24px,4vw,72px)] overflow-clip bg-[var(--kb)] pt-7 pb-8.5 phone:relative phone:flex phone:min-h-0 phone:flex-col-reverse phone:items-stretch phone:pt-3.5 phone:pb-6">
          <div className="phone:w-full">
            <A
              className="text-f4 mb-2 inline-block px-0 py-2 font-semibold underline [text-decoration-color:var(--color-gold)] [text-underline-offset:4px]"
              href="/clients"
            >
              All clients
            </A>
            <Heading className="text-[color:var(--kt)]" as="h1" t={gild(c.h)} />
            <p className="lead text-mut mt-3.5 max-w-[56ch] phone:mt-2.5">
              <Cut text={c.p} />
            </p>
            <p className="phone:-mx-gutter phone:px-gutter mt-4 flex flex-wrap gap-2 phone:[scrollbar-width:none] phone:flex-nowrap phone:overflow-x-auto">
              {c.sv.map((s, i) => (
                <A
                  className="text-f4 hover:bg-btn rounded-full bg-white px-3.5 py-1.25 font-medium text-[color:var(--kt)] phone:flex-none"
                  key={i}
                  href={servicePath(s[2])}
                >
                  {s[0]}
                </A>
              ))}
            </p>
            {c.li.length ? (
              <div className="mt-5 flex flex-wrap gap-3.5">
                {c.li.map((l, j) => (
                  <A key={j} className={j ? 'btn o' : 'btn'} href={l[1]}>
                    {l[0]}
                  </A>
                ))}
              </div>
            ) : null}
          </div>
          <div className="lgm relative grid min-h-55 place-items-center before:absolute before:h-75 before:w-75 before:rounded-[50%] before:content-[''] before:[background:radial-gradient(circle,#fff_30%,#fff0_70%)] phone:min-h-30 phone:w-full phone:before:h-45 phone:before:w-45">
            <BrandLogo client={c} />
          </div>
        </section>
        {rl.length ? (
          <section
            className={
              rl.length < 4
                ? 'band cr2 few phone:pr-gutter grid grid-cols-[1fr_auto] items-center gap-9 pr-[max(var(--spacing-gutter),calc(50vw_-_460px))] text-white [background:linear-gradient(_110deg,#1b1204,color-mix(in_srgb,var(--k)_62%,#1b1204)_55%,color-mix(in_srgb,var(--k)_88%,#fff)_)] phone:block'
                : 'band cr2 phone:pr-gutter grid grid-cols-[1fr_auto] items-center gap-9 pr-[max(var(--spacing-gutter),calc(50vw_-_460px))] text-white [background:linear-gradient(_110deg,#1b1204,color-mix(in_srgb,var(--k)_62%,#1b1204)_55%,color-mix(in_srgb,var(--k)_88%,#fff)_)] phone:block'
            }
          >
            <div>
              {rl[0][1] ? (
                <>
                  <b>{rl[0][1]}</b>
                  <p className="mt-2">views on one reel for {c.n}.</p>
                </>
              ) : (
                <>
                  <Heading as="h2" t="On *Instagram*" />
                  <p className="mt-2">Reels made for {c.n}.</p>
                </>
              )}
              <small className="text-f4 mt-3.5 block text-[#ffffffc9]">
                Seen on Instagram on 28 December 2026.
              </small>
            </div>
            <SwipeRow arrows className="rrow [scrollbar-color:var(--color-btn)_#0000] phone:mt-4">
              {rl.map((r, i) => (
                <ReelCard key={i} r={r} />
              ))}
            </SwipeRow>
          </section>
        ) : null}
        <section className="band cream">
          <Heading as="h2" className="mb" t={`What we did for *${c.n}*`} />
          <SwipeRow className="imc grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
            {c.sv.map((s, j) => (
              <A key={j} href={servicePath(s[2])}>
                <span
                  className={
                    got[j]
                      ? 'grid h-37.5 place-items-center overflow-hidden rounded-[18px] bg-[color-mix(in_srgb,var(--k,#b8962e)_12%,#fff)] phone:h-35'
                      : 'lgt grid h-37.5 place-items-center overflow-hidden rounded-[18px] bg-[color-mix(in_srgb,var(--k,#b8962e)_12%,#fff)] phone:h-35'
                  }
                >
                  {got[j] ? (
                    <img src={img(got[j])} alt={`${s[0]} for ${c.n}`} loading="lazy" />
                  ) : got.findIndex((x) => !x) == j ? (
                    <BrandLogo client={c} />
                  ) : (
                    <LineArt
                      motif={
                        ['drops', c.m, 'grid', 'star', 'bridge', 'bloom'][
                          got.slice(0, j).filter((x) => !x).length
                        ] || c.m
                      }
                      colour={c.c}
                    />
                  )}
                </span>
                <h3 className="mt-3 tracking-[0]">{s[0]}</h3>
                <p className="text-mut mt-1 leading-[1.45]">{s[1]}.</p>
              </A>
            ))}
          </SwipeRow>
        </section>

        <section className="band cs3">
          <Heading as="h2" className="mb" t="How the *work happened*" />
          {steps}
        </section>

        <section className="band">
          <Heading as="h2" className="mb" t="Our *success story*" />
          <div className="grid grid-cols-[1.2fr_1fr] gap-8 max-[900px]:grid-cols-1 max-[900px]:gap-5">
            <div className="border-line rounded-[22px] border bg-[var(--kb)] p-7 phone:p-5">
              <p className="font-display text-ink text-2xl leading-snug font-medium">
                {/[.?!]$/.test(c.h) ? c.h : c.h + '.'}
              </p>
              <p className="text-mut mt-3.5 text-base leading-relaxed">
                <Cut text={c.p} />
              </p>
            </div>
            <div className="border-line flex flex-col justify-between gap-4 rounded-[22px] border bg-white p-7 phone:p-5">
              <ul className="space-y-3">
                {c.sv.map((s, j) => (
                  <li key={j} className="border-line border-b pb-2.5 last:border-b-0 last:pb-0">
                    <span className="text-gt block text-xs font-bold tracking-wider uppercase">
                      {s[0]}
                    </span>
                    <span className="text-ink mt-0.5 block text-sm leading-snug">{s[1]}.</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        {c.q ? (
          <section className="st1 px-gutter py-[clamp(36px,3.8vw,56px)] text-center text-white">
            <p className="text-f2 font-display m-auto max-w-[25em] leading-[1.25] font-medium text-balance">
              “{c.q[0]}”
            </p>
            <span className="mt-3 block font-semibold text-[#ffe9b0]">{c.q[1]}</span>
          </section>
        ) : null}
        <section className="band">
          <A
            className="next m-0 grid h-44 grid-cols-[240px_1fr_260px] items-center gap-7 overflow-hidden rounded-[24px] border-0 bg-[color-mix(in_srgb,var(--k)_9%,#fff)] py-0 pr-0 pl-6 max-[1100px]:grid-cols-[180px_1fr_180px] phone:h-37.5 phone:grid-cols-[1fr_120px] phone:gap-3 phone:pl-4 phone:before:content-[none]"
            href={clientPath(nx.id)}
            style={{ '--k': nx.c } as CSSProperties}
          >
            <BrandLogo client={nx} />
            <div>
              <span className="text-gt font-semibold">Next story</span>
              <Heading as="h2" t={nx.n} />
              <p className="text-mut phone:hidden">{/[.?!]$/.test(nx.h) ? nx.h : nx.h + '.'}</p>
            </div>
            {CI[nx.id][0] ? (
              <img
                className="nim h-44 w-full phone:h-37.5"
                src={img(CI[nx.id][0])}
                alt={`${nx.n} case study`}
                loading="lazy"
              />
            ) : null}
          </A>
        </section>
      </article>
    </Page>
  );
}
