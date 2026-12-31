import { SV } from '../data/site';
import { A, asset, servicePath } from '../lib/links';
import { Heading } from './Heading';

const GROUP_ICON: Record<string, string> = {
  Brand: asset('/img/icon_brand.webp'),
  'Digital marketing': asset('/img/icon_digital.webp'),
  'Design and print': asset('/img/icon_design.webp'),
  Technology: asset('/img/icon_tech.webp'),
  Production: asset('/img/icon_prod.webp'),
  Events: asset('/img/icon_events.webp'),
};

const SERVICE_DESC: Record<string, string> = {
  'logo-design': 'Distinctive marks and wordmarks built to stay memorable at every size.',
  'brand-development': 'Positioning, naming, visual systems and complete brand books.',
  'brand-marketing': 'Campaigns that turn your brand story into recall and demand.',
  'online-reputation-management': 'Review growth, search presence and trust signals across Google.',
  'performance-marketing': 'Meta and Google ads built around real ROI and weekly tracking.',
  'social-media-marketing': 'Content calendars, reels and community growth tailored to your voice.',
  seo: 'Rank higher on Google Search, Maps and AI-powered answers.',
  'influencer-marketing': 'Creator collaborations that bring authentic reach and conversions.',
  'd2c-marketing': 'From packaging and Shopify store to repeat customer retention.',
  'healthcare-marketing': 'Compliant, patient-first marketing for doctors, clinics and hospitals.',
  'quick-commerce-marketing': 'High-converting listings and visibility on Blinkit, Zepto and Amazon.',
  'packaging-design': 'Shelf-stopping boxes, labels and pouches ready for print.',
  'stationery-design': 'Visiting cards, letterheads and corporate collateral that feel cohesive.',
  'printing-services': 'Print-checked catalogues, brochures, flyers and large-format hoardings.',
  'website-design': 'Fast, mobile-first websites designed to convert visitors into leads.',
  'shopify-store-design': 'Custom Shopify storefronts optimised for speed and checkout.',
  'app-development': 'Clean mobile and web applications engineered for daily use.',
  'ui-ux-design': 'Intuitive user flows, wireframes and polished interface systems.',
  'custom-portal-development': 'Dealer, patient and client portals tailored to your operations.',
  'crm-development': 'Lead pipelines and workflow tools built around your sales team.',
  'whatsapp-automation': 'Automated replies, reminders and order updates on WhatsApp.',
  'video-production': 'Brand films, reels and ad shoots from script to final edit.',
  photoshoot: 'Editorial, model and lifestyle shoots that elevate your brand.',
  'product-photography': 'Crisp studio and catalogue photography for e-commerce and print.',
  'ai-video-ads': 'High-impact AI-assisted video creatives for rapid ad testing.',
  'podcast-shoot': 'Multi-camera studio podcast recording, lighting and post-production.',
  'event-management': 'Garba nights, brand launches and exhibition stalls from end to end.',
};

/** 27 services grid with hover-emerging Nano Banana icons matching the reference UI. */
export function ServiceStack() {
  return (
    <section className="band bg-cream border-line border-y">
      <Heading as="h2" className="mb" t="27 services, *one team*" />

      <div className="grid grid-cols-3 gap-x-7 gap-y-12 pt-8 max-[980px]:grid-cols-2 phone:grid-cols-1 phone:gap-y-10">
        {SV.map(([id, name, group]) => {
          const iconSrc = GROUP_ICON[group] ?? asset('/img/icon_brand.webp');
          const desc = SERVICE_DESC[id] ?? `Specialised ${group.toLowerCase()} service by White Ink.`;

          return (
            <A
              key={id}
              href={servicePath(id)}
              data-cur="Open"
              className="group border-line hover:border-gold/60 relative flex flex-col justify-between rounded-[20px] border bg-white px-6 pt-11 pb-6 text-center shadow-[0_14px_34px_-24px_rgba(36,24,15,0.16)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-[0_24px_48px_-22px_rgba(184,150,46,0.28)]"
            >
              {/* Hidden by default; smoothly births out of the top center of the card on hover */}
              <span
                aria-hidden="true"
                className="border-line pointer-events-none absolute -top-8 left-1/2 z-10 flex h-16 w-20 -translate-x-1/2 translate-y-6 scale-75 items-center justify-center rounded-t-[10px] rounded-b-[20px] border bg-white p-2 opacity-0 shadow-[0_12px_26px_-10px_rgba(36,24,15,0.22)] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100"
              >
                <img src={iconSrc} alt="" className="h-full w-full object-contain" loading="lazy" />
              </span>

              <div>
                <h3 className="font-display text-ink text-[24px] leading-tight font-bold">{name}</h3>
                <p className="text-mut mx-auto mt-2 max-w-[32ch] text-xs leading-relaxed">{desc}</p>
              </div>

              <span
                aria-hidden="true"
                className="bg-cream text-gt group-hover:bg-btn group-hover:text-ink mx-auto mt-5 flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold transition-all duration-300 group-hover:scale-110"
              >
                →
              </span>
            </A>
          );
        })}
      </div>
    </section>
  );
}
