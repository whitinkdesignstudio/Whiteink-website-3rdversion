import { Banner } from '../components/Banner';
import { ClientFinder } from '../components/ClientFinder';
import { Heading } from '../components/Heading';
import { Page } from '../components/Page';
import { SwipeRow } from '../components/SwipeRow';
import { CL } from '../data/site';
import { A, clientPath, img } from '../lib/links';

const LOGO_SCALE: Record<string, number> = {
  'Dr-Harshil-shah': 1.23,
  airvionengineers: 1.27,
  ananta: 1.12,
  'arihant-uniform': 0.88,
  astha: 1.26,
  bright: 1.25,
  celvion: 1.28,
  devikrupakidswear: 1.26,
  dishant: 1.26,
  dravyaveda: 1.26,
  felkeremedies: 1.26,
  floson: 1.26,
  genzatri: 1.25,
  'goldden-mason': 0.94,
  gplusevents: 1.1,
  guttoogood: 1.28,
  happy: 1.25,
  hcct: 1.14,
  hevert: 1.25,
  ivotic: 1.25,
  jainam: 1.26,
  'jumpx-vadodara': 0.94,
  koreeximacademy: 1.25,
  kothari: 1.28,
  learnandturn: 1.11,
  mandapethnics: 1.25,
  misajewels: 1.25,
  'mystery-mentor': 1.15,
  niddan: 1.25,
  'nuvva-life': 0.94,
  orangeidea: 1.26,
  pmaurajewels: 1.25,
  'premium-mandli': 0.94,
  pushpam: 1.14,
  'reckeweg-india': 1.26,
  samyak: 1.25,
  sealwellpackaging: 1.26,
  setucdc: 1.26,
  sngecoindia: 1.26,
  'special-homeopathy': 1.25,
  sriyaajewel: 1.28,
  thekadi: 1.25,
  unfold: 0.94,
  vaama: 1.25,
  vioniq: 1.25,
  wandfragrance: 1.11,
  wellscience: 1.25,
  womanhood: 1.26,
  zydus: 1.26,
};

export function Clients() {
  return (
    <Page view="clients">
      <Banner
        t="200+ brands *have worked with White Ink*"
        text="Hospitals, jewellers, D2C brands, garba nights and exporters. Every logo opens a story."
        bannerImage="banner_clients.webp"
        images={[
          'c_vioniq1',
          'v_ananta2',
          'c_reck1',
          'v_genz3',
          'c_unfold',
          'c_dishant2',
          'c_vaama3',
          'v_mandap2',
          'c_setu1',
          'a_aura',
          'v_jumpx',
          'c_pmaura2',
          'c_kore2',
          'v_mandli',
          'c_orange',
          'c_pushpam',
        ]}
      />
      <ClientFinder />
      <section className="band bg-white">
        <Heading as="h2" className="mb" t="The brands *we ink for*" />
        <SwipeRow
          className="phone:-mx-gutter phone:px-gutter grid grid-cols-6 gap-3.5 max-[1100px]:grid-cols-4 phone:[scrollbar-width:none] phone:[grid-auto-columns:36vw] phone:[grid-auto-flow:column] phone:grid-cols-none phone:grid-rows-[repeat(4,76px)] phone:gap-2.5 phone:overflow-x-auto"
          id="allc"
        >
          {CL.flatMap((c) => c[2].split('|')).map((x, i) => {
            const [a, b, u] = x.split(':');
            return (
              <A
                className="group bg-line relative flex h-22 items-center justify-center overflow-hidden rounded-[16px] p-[1.5px] transition-shadow duration-300 hover:shadow-[0_14px_30px_-16px_rgba(184,150,46,0.55)] phone:h-18"
                key={i}
                href={clientPath(u)}
              >
                {/* Animated rotating golden border line on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[60%] opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:animate-[spin_2.2s_linear_infinite]"
                  style={{
                    background:
                      'conic-gradient(from 0deg, transparent 0deg, transparent 210deg, #b8962e 280deg, #f3da8b 325deg, #b8962e 360deg)',
                  }}
                />
                {/* Inner white card */}
                <span className="relative z-[1] flex h-full w-full items-center justify-center overflow-hidden rounded-[14.5px] bg-white px-2 py-1.5">
                  {b ? (
                    <img
                      style={{ '--s': LOGO_SCALE[b] ?? 1.22 } as React.CSSProperties}
                      className="h-16 w-full scale-[var(--s)] object-contain opacity-75 grayscale transition-all duration-300 group-hover:scale-[calc(var(--s)+0.08)] group-hover:opacity-100 group-hover:grayscale-0 phone:h-12"
                      src={img(`lg_${b}`)}
                      alt={a}
                      loading="lazy"
                    />
                  ) : (
                    <b className="wm place-items-center text-center opacity-70 grayscale transition-all duration-300 group-hover:opacity-100 group-hover:grayscale-0">
                      {a}
                    </b>
                  )}
                </span>
              </A>
            );
          })}
        </SwipeRow>
      </section>
    </Page>
  );
}
