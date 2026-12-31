import { type CSSProperties } from 'react';
import { useParams } from 'react-router-dom';
import { Banner } from '../components/Banner';
import { BrandLogo } from '../components/BrandLogo';
import { Heading } from '../components/Heading';
import { InkText } from '../components/InkText';
import { Page } from '../components/Page';
import { PostCard } from '../components/PostCard';
import { ReelCard } from '../components/ReelCard';
import { SwipeRow } from '../components/SwipeRow';
import { CLIENTS } from '../data/clients';
import { POSTS } from '../data/posts';
import { SERVICES } from '../data/services';
import { CI, KW, REELS, SI } from '../data/site';
import { A, clientPath, img, servicePath } from '../lib/links';
import { NotFound } from './NotFound';
/** Reels to show on some service pages. The numbers are places in REELS, from 0. */
const BEST_REELS: Record<string, number[]> = {
  'social-media-marketing': [0, 1, 7, 10, 6],
  'influencer-marketing': [0, 2, 3, 6, 8],
  'video-production': [1, 4, 9, 7, 10],
  'healthcare-marketing': [5, 10, 17, 9, 18],
  'event-management': [6, 3, 14, 22, 15],
  'performance-marketing': [1, 0, 7, 8, 4],
  'd2c-marketing': [0, 24, 25, 8, 20],
  'ai-video-ads': [7, 16, 9, 26, 5],
  'podcast-shoot': [10, 17, 18, 5, 21],
};

const D2C_BRANDS: { id?: string; name: string; logo?: string; note: string; colour: string }[] = [
  {
    id: 'devikrupa-kidswear',
    name: 'Devikrupa Kidswear',
    logo: 'devikrupakidswear',
    note: 'Festive & kids ethnic wear store and ads',
    colour: '#c2417c',
  },
  {
    id: 'dr-reckeweg-india',
    name: 'Dr. Reckeweg India',
    logo: 'reckeweg-india',
    note: 'D2C homeopathy marketing & marketplaces',
    colour: '#c8161d',
  },
  {
    name: 'Tresora',
    note: 'D2C brand positioning & performance',
    colour: '#8a6410',
  },
  {
    id: 'mandap-ethnics',
    name: 'Mandap Ethnics',
    logo: 'mandapethnics',
    note: 'Ethnic wear store & wedding season ads',
    colour: '#a8582c',
  },
  {
    id: 'dishant-ayurvedic',
    name: 'Dishant Ayurvedic',
    logo: 'dishant',
    note: 'Ayurvedic packaging, reels & D2C growth',
    colour: '#5a7d1a',
  },
  {
    id: 'hevert-india',
    name: 'Hevert India',
    logo: 'hevert',
    note: 'Two Shopify stores & brand relaunch',
    colour: '#1c5fa8',
  },
  {
    id: 'misa-jewels',
    name: 'Mesha / MISA Jewels',
    logo: 'misajewels',
    note: 'Shopify store, reels & Meta ads',
    colour: '#9c6b2f',
  },
  {
    id: 'pm-aura-jewels',
    name: 'PM Aura Jewels',
    logo: 'pmaurajewels',
    note: 'Jewellery branding, shoots & online store',
    colour: '#a8587f',
  },
];

const PERF_EXCLUDE = new Set([
  'devikrupa-kidswear',
  'mandap-ethnics',
  'pm-aura-jewels',
  'misa-jewels',
  'wand-fragrance',
  'vioniq',
  'wellscience',
  'floson',
  'unfold',
  'guttoogood',
  'dravyaveda',
]);

const SEO_PRIORITY = ['dr-reckeweg-india', 'mystery-mentor', 'jainam-tours'];

export function ServicePage() {
  const { id } = useParams();
  const s = SERVICES.find((x) => x.id === id);
  if (!s) return <NotFound />;
  const rel = SERVICES.filter((x) => x.g == s.g && x.id != s.id).slice(0, 6);
  const rawCl = CLIENTS.filter((c) => c.sv.some((v) => v[2] == s.id));
  const cl =
    s.id === 'performance-marketing'
      ? rawCl.filter((c) => !c.sv.some((v) => v[2] === 'd2c-marketing') && !PERF_EXCLUDE.has(c.id))
      : s.id === 'seo'
        ? [...rawCl].sort((a, b) => {
            const ai = SEO_PRIORITY.indexOf(a.id);
            const bi = SEO_PRIORITY.indexOf(b.id);
            return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
          })
        : rawCl;
  const im = SI[s.id].split(' '),
    more = (s.c ?? s.get.map((g): [string, string] => [g, ''])).slice(0, 8),
    post = POSTS.filter((p) => p.sv?.includes(s.id)).slice(0, 3);
  const wall = [...im, ...cl.map((c) => CI[c.id][0]).filter((x) => x && !im.includes(x))].slice(0, 12);
  while (wall.length < 8) wall.push(...im.slice(0, 8 - wall.length));
  const rs = (BEST_REELS[s.id] ?? []).map((i) => REELS[i]);
  return (
    <Page view="dyn">
      <article>
        <Banner
          t={s.k.replace(/( in Ahmedabad)$/, '*$1*').replace('* ', ' *')}
          text={s.p}
          bannerImage={`banner_${s.id}.webp`}
          sectionClassName={
            s.id === 'performance-marketing'
              ? 'bn relative items-center overflow-hidden [background:linear-gradient(100deg,#fff_12%,#f3ede4_42%)]'
              : undefined
          }
          bannerClassName={
            s.id === 'performance-marketing'
              ? 'pointer-events-none absolute top-0 right-0 bottom-0 h-full w-[84%] max-[1024px]:w-[76%] object-contain object-right [-webkit-mask-image:linear-gradient(90deg,transparent_0%,#000_34%)] [mask-image:linear-gradient(90deg,transparent_0%,#000_34%)] phone:relative phone:inset-auto phone:mt-2 phone:h-44 phone:w-full phone:rounded-[16px] phone:object-cover phone:object-right phone:[-webkit-mask-image:none] phone:[mask-image:none]'
              : undefined
          }
          images={wall}
        >
          {s.id === 'seo' || s.id === 'd2c-marketing' ? null : (
            <div className="mt-5 flex flex-wrap gap-3.5">
              <A className="btn" href="/contact">
                Get a quote
              </A>
            </div>
          )}
        </Banner>
        <section className="st1 px-gutter py-[clamp(36px,3.8vw,56px)] text-center text-white">
          <InkText>{s.t}</InkText>
        </section>
        <section className="band">
          <div className="top flex flex-wrap items-center justify-between gap-7 phone:gap-3">
            <Heading as="h2" t={s.c ? 'What we *run for you*' : 'What *you get*'} />
            <p className="mut m-0 max-w-[34em]">{KW[s.id]}</p>
          </div>
          <SwipeRow className="imc grid-cols-[repeat(auto-fit,minmax(170px,1fr))]">
            {more.map((c, i) => (
              <div key={i}>
                <span className="grid h-37.5 place-items-center overflow-hidden rounded-[18px] bg-[color-mix(in_srgb,var(--k,#b8962e)_12%,#fff)] phone:h-35">
                  <img
                    src={img(im[i % im.length])}
                    alt={`${c[0]}, ${s.n} by White Ink`}
                    loading="lazy"
                  />
                </span>
                <h3 className="mt-3 tracking-[0]">{c[0]}</h3>
                {c[1] ? <p className="text-mut mt-1 leading-[1.45]">{c[1]}</p> : null}
              </div>
            ))}
          </SwipeRow>
        </section>
        <section className="band cream">
          <Heading as="h2" className="mb" t={`${s.n}, *step by step*`} />
          <SwipeRow
            as="ol"
            className="stp [grid-auto-columns:1fr] [grid-auto-flow:column] [counter-reset:s] max-[1100px]:[grid-auto-flow:row] max-[1100px]:grid-cols-3"
          >
            {s.s.map((x, i) => (
              <li
                className="relative block grid-cols-[90px_1.7fr_0.9fr] items-start gap-[clamp(14px,2.6vw,44px)] border-0 py-0 pr-1.5 pl-0 max-[1000px]:grid-cols-[60px_1fr] phone:rounded-[18px] phone:bg-white phone:p-4"
                key={i}
              >
                <b className="border-b-gold mb-3 block border-b-[2px] border-solid pb-2 [color:transparent] [-webkit-background-clip:text]">
                  {i + 1}
                </b>
                <h3 className="tracking-[0]">{x[0]}</h3>
                <p className="text-mut mt-1.5 leading-[1.45] max-[1000px]:[grid-column:2]">{x[1]}.</p>
                <p className="text-gt mt-2 leading-[1.45] font-semibold max-[1000px]:[grid-column:2]">
                  You get: {x[3]}.
                </p>
              </li>
            ))}
          </SwipeRow>
        </section>
        {rs.length ? (
          <section
            className="band cr2 grid grid-cols-[minmax(220px,0.55fr)_1fr] items-center gap-9 text-white [background:linear-gradient(_110deg,#1b1204,color-mix(in_srgb,var(--k)_62%,#1b1204)_55%,color-mix(in_srgb,var(--k)_88%,#fff)_)] phone:block"
            style={{ '--k': '#8a6410' } as CSSProperties}
          >
            <div>
              <Heading as="h2" t="Reels that *travelled*" />
              <p className="mt-2">Made for our clients in Ahmedabad and across Gujarat.</p>
              <small className="text-f4 mt-3.5 block text-[#ffffffc9]">
                Views seen on Instagram on 28 December 2026.
              </small>
            </div>
            <SwipeRow arrows className="rrow [scrollbar-color:var(--color-btn)_#0000] phone:mt-4">
              {rs.map((r, i) => (
                <ReelCard key={i} r={r} />
              ))}
            </SwipeRow>
          </section>
        ) : null}
        {s.id === 'd2c-marketing' ? (
          <section className="band">
            <Heading as="h2" className="mb" t="Where we have *done it*" />
            <SwipeRow arrows className="row">
              {D2C_BRANDS.map((b) => {
                const cardContent = (
                  <>
                    <span className="bg-cream grid h-34 place-items-center overflow-hidden px-3">
                      {b.logo ? (
                        <img
                          className="h-24 w-full scale-115 object-contain"
                          src={img(`lg_${b.logo}`)}
                          alt={b.name}
                          loading="lazy"
                        />
                      ) : (
                        <b className="wm text-center text-lg">{b.name}</b>
                      )}
                    </span>
                    <p className="text-mut px-4 py-3 text-center leading-[1.4]">{b.note}</p>
                  </>
                );
                return b.id ? (
                  <A
                    key={b.name}
                    className="cc w-59 overflow-hidden rounded-[20px] bg-white [box-shadow:inset_0_0_0_1px_var(--color-line)] hover:[transform:translateY(-5px)] phone:w-[60vw] phone:max-w-59"
                    href={clientPath(b.id)}
                    style={{ '--k': b.colour } as CSSProperties}
                  >
                    {cardContent}
                  </A>
                ) : (
                  <div
                    key={b.name}
                    className="cc w-59 overflow-hidden rounded-[20px] bg-white [box-shadow:inset_0_0_0_1px_var(--color-line)] phone:w-[60vw] phone:max-w-59"
                    style={{ '--k': b.colour } as CSSProperties}
                  >
                    {cardContent}
                  </div>
                );
              })}
            </SwipeRow>
          </section>
        ) : cl.length ? (
          <section className="band">
            <Heading as="h2" className="mb" t="Where we have *done it*" />
            <SwipeRow arrows className="row">
              {cl.map((c, i) => {
                const v = c.sv.find((v) => v[2] === s.id),
                  k = CI[c.id],
                  cardImg = c.id === 'sriyaa-jewels' ? k[0] : `cl_${c.id}`;
                return (
                  <A
                    key={i}
                    className="cc border-line hover:border-gold/70 w-59 overflow-hidden rounded-[20px] border bg-white pb-3.5 shadow-[0_12px_28px_-18px_rgba(184,150,46,0.35)] hover:[transform:translateY(-5px)] phone:w-[60vw] phone:max-w-59"
                    href={clientPath(c.id)}
                    style={{ '--k': c.c } as CSSProperties}
                  >
                    <span
                      className={cardImg ? 'block h-37.5 overflow-hidden' : 'no block h-37.5 overflow-hidden'}
                    >
                      {cardImg ? (
                        <img
                          className="h-full w-full"
                          src={img(cardImg)}
                          alt={`${c.n}, work by White Ink`}
                          loading="lazy"
                        />
                      ) : null}
                    </span>
                    <BrandLogo client={c} className="lo" />
                    <p className="text-mut px-4 py-0 text-center leading-[1.4]">{v?.[1]}</p>
                  </A>
                );
              })}
            </SwipeRow>
          </section>
        ) : null}
        <section className="band cream faq2 grid grid-cols-[1fr_1.3fr] gap-11 phone:grid-cols-[1fr] phone:gap-5">
          <div>
            <Heading as="h2" t="Good *to know*" />
            <p className="text-mut mt-3">
              <b className="text-ink">Good for:</b> {s.w}.
            </p>
            <p className="text-mut mt-3">
              <b className="text-ink">What we need from you:</b> {s.need}.
            </p>
            <p className="text-mut mt-3">
              <b className="text-ink">Not part of this service:</b> {s.no}.
            </p>
            {rel.length ? (
              <p className="text-mut mt-3 flex flex-wrap items-center gap-2">
                {rel.map((r, i) => (
                  <A
                    className="border-gold text-f4 rounded-full border-[1.5px] border-solid bg-white px-3.5 py-1.75 font-medium"
                    key={i}
                    href={servicePath(r.id)}
                  >
                    {r.n}
                  </A>
                ))}
              </p>
            ) : null}
          </div>
          <div>
            {s.q.map((x, i) => (
              <details key={i} open={!i}>
                <summary>{x[0]}</summary>
                <p>{x[1]}</p>
              </details>
            ))}
          </div>
        </section>
        {post.length ? (
          <section className="band">
            <Heading as="h2" className="mb" t="Read *more about it*" />
            <SwipeRow className="bg3 grid-cols-3 max-[1100px]:grid-cols-2">
              {post.map((p, i) => (
                <PostCard key={i} p={p} />
              ))}
            </SwipeRow>
          </section>
        ) : null}
      </article>
    </Page>
  );
}
