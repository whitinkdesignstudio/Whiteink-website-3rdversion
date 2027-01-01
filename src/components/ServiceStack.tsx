import { useEffect, useRef, useState } from 'react';
import { SERVICES } from '../data/services';
import { GROUPS } from '../data/site';
import { A, img, prefersCalm, servicePath } from '../lib/links';
import { Heading } from './Heading';

const SERVICE_TAGLINE: Record<string, string> = Object.fromEntries(
  SERVICES.map((s) => [s.id, s.p]),
);

/** Match a sub-service label from GROUPS to its dedicated service page when one exists. */
function matchServiceId(label: string, fallbackId: string): string {
  const q = label.toLowerCase();
  if (q.includes('logo')) return 'logo-design';
  if (q.includes('rebrand') || q.includes('brand book') || q.includes('brand strategy') || q.includes('naming'))
    return 'brand-development';
  if (q.includes('brand')) return 'brand-marketing';
  if (q.includes('shopify')) return 'shopify-store-design';
  if (q.includes('ui and ux')) return 'ui-ux-design';
  if (q.includes('website') || q.includes('landing') || q.includes('wordpress') || q.includes('wix') || q.includes('speed'))
    return 'website-design';
  if (q.includes('influencer')) return 'influencer-marketing';
  if (q.includes('whatsapp')) return 'whatsapp-automation';
  if (q.includes('ai video')) return 'ai-video-ads';
  if (q.includes('podcast')) return 'podcast-shoot';
  if (q.includes('product photo')) return 'product-photography';
  if (q.includes('shoot') || q.includes('model')) return 'photoshoot';
  if (q.includes('film') || q.includes('video') || q.includes('motion')) return 'video-production';
  if (q.includes('visiting') || q.includes('letterhead') || q.includes('stationery')) return 'stationery-design';
  if (q.includes('catalogue') || q.includes('brochure') || q.includes('flyer') || q.includes('hoarding') || q.includes('standee') || q.includes('menu') || q.includes('print'))
    return 'printing-services';
  if (q.includes('pack') || q.includes('label') || q.includes('pouch')) return 'packaging-design';
  if (q.includes('quick commerce') || q.includes('marketplace')) return 'quick-commerce-marketing';
  if (q.includes('d2c') || q.includes('loyalty')) return 'd2c-marketing';
  if (q.includes('review')) return 'online-reputation-management';
  if (q.includes('seo') || q.includes('google business') || q.includes('keyword') || q.includes('schema') || q.includes('ai search') || q.includes('blog') || q.includes('link'))
    return 'seo';
  if (q.includes('ads') || q.includes('retarget') || q.includes('pixel') || q.includes('performance'))
    return 'performance-marketing';
  if (q.includes('instagram') || q.includes('facebook') || q.includes('linkedin') || q.includes('reels') || q.includes('carousel') || q.includes('festival') || q.includes('community') || q.includes('youtube') || q.includes('content calendar'))
    return 'social-media-marketing';
  if (q.includes('event') || q.includes('garba') || q.includes('exhibition') || q.includes('ticket') || q.includes('artist') || q.includes('launch'))
    return 'event-management';
  return fallbackId;
}

const SUB_IMAGE_OVERRIDE: Record<string, string> = {
  'Logo design': 'koris_logo_design.webp',
  'Logo redesign': 'koris_logo_redesign.webp',
  'Brand naming': 'koris_brand_naming.webp',
  'Tagline writing': 'koris_tagline_writing.webp',
  'Brand strategy': 'koris_brand_strategy.webp',
  'Brand book': 'koris_brand_book.webp',
  'Brand guidelines': 'koris_brand_guidelines.webp',
  Rebranding: 'koris_rebranding.webp',
  'Visiting cards': 'koris_visiting_cards.webp',
  'Letterheads and stationery': 'koris_stationery.webp',
  'Brand story': 'koris_brand_story.webp',
  'Company profile': 'koris_company_profile.webp',
  'Pitch deck design': 'koris_pitch_deck.webp',
  Retargeting: 'svc100_retargeting.webp',
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const CATEGORIES = GROUPS.map((g, idx) => {
  const rawItems = g.l.split('|');
  const items = rawItems.map((name, itemIdx) => {
    const matchedId = matchServiceId(name, g.a);
    const slug = slugify(name);
    const fallbackSvc100 =
      slug === 'website-migration' ? 'svc100_custom-coded-websites.webp' : `svc100_${slug}.webp`;
    return {
      id: `${g.id}-${itemIdx}`,
      name,
      group: g.t,
      serviceId: matchedId,
      tagline: SERVICE_TAGLINE[matchedId] ?? g.s,
      image: SUB_IMAGE_OVERRIDE[name] ?? fallbackSvc100,
    };
  });
  return {
    id: g.id,
    label: g.t,
    count: items.length,
    number: `${String(idx + 1).padStart(2, '0')}/${String(GROUPS.length).padStart(2, '0')}`,
    items,
  };
});

/** Bento-style 100+ things under one roof showcase: single-screen fit with all sub-services visible at once. */
export function ServiceStack() {
  const [catIdx, setCatIdx] = useState(0);
  const [shownCatIdx, setShownCatIdx] = useState(0);
  const [selectedItemId, setSelectedItemId] = useState(CATEGORIES[0].items[0].id);
  const [phase, setPhase] = useState<'in' | 'out'>('in');
  const timer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
    };
  }, []);

  const switchCategory = (idx: number) => {
    if (idx === catIdx) return;
    setCatIdx(idx);
    if (timer.current !== null) window.clearTimeout(timer.current);

    const nextFirstId = CATEGORIES[idx].items[0].id;
    if (prefersCalm()) {
      setShownCatIdx(idx);
      setSelectedItemId(nextFirstId);
      setPhase('in');
      return;
    }

    setPhase('out');
    timer.current = window.setTimeout(() => {
      setShownCatIdx(idx);
      setSelectedItemId(nextFirstId);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setPhase('in'));
      });
    }, 180);
  };

  const activeCategory = CATEGORIES[shownCatIdx];
  const selectedItem =
    activeCategory.items.find((x) => x.id === selectedItemId) ?? activeCategory.items[0];
  const otherCategories = CATEGORIES.filter((_, idx) => idx !== catIdx);
  const isHeroContain =
    selectedItem.image.includes('seo_audit') || selectedItem.image.includes('seo_keyword_map');

  return (
    <section className="band bg-cream border-line relative flex flex-col justify-center overflow-hidden border-y py-5 lg:h-[calc(100dvh-76px)] lg:min-h-[600px] lg:py-6">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <Heading as="h2" t="100 things *under the roof*" />
        <span className="text-mut text-sm font-semibold">
          {CATEGORIES[catIdx].number} · {CATEGORIES[catIdx].label}
        </span>
      </div>

      {/* Main Dashboard Shell */}
      <div className="border-line rounded-[24px] border bg-white p-3.5 shadow-[0_18px_48px_-24px_rgba(139,106,31,0.18)] lg:p-4">
        <div
          className={`flex flex-col gap-3.5 transition-all will-change-transform ${
            phase === 'out'
              ? 'scale-[0.97] opacity-0 blur-[6px] duration-180 ease-in'
              : 'scale-100 opacity-100 blur-0 duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]'
          }`}
        >
          {/* Top Row: Selected Service Spotlight + Other 7 Main Category Cards */}
          <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-12">
            {/* Selected Service Spotlight */}
            <div className="border-line relative grid grid-cols-1 items-center gap-4 overflow-hidden rounded-[18px] border bg-[linear-gradient(120deg,var(--color-soft)_0%,#fff_60%,var(--color-cream)_100%)] p-4 sm:grid-cols-[1.15fr_1fr] lg:col-span-7 lg:p-5">
              <div className="relative z-[1] flex flex-col items-start gap-2">
                <h3 className="font-display text-ink m-0 text-2xl leading-tight font-medium sm:text-[28px]">
                  {selectedItem.name}
                </h3>
                {selectedItem.tagline ? (
                  <p className="text-mut m-0 max-w-[34ch] text-sm leading-snug">
                    {selectedItem.tagline}
                  </p>
                ) : null}
                <A className="btn mt-1" href={servicePath(selectedItem.serviceId)}>
                  Explore service →
                </A>
              </div>

              <div className="bg-white border-line relative aspect-[16/10] max-h-[190px] w-full overflow-hidden rounded-xl border shadow-xs">
                <img
                  src={img(selectedItem.image)}
                  alt={selectedItem.name}
                  className={
                    isHeroContain
                      ? 'h-full w-full object-contain object-center p-1'
                      : 'h-full w-full object-cover object-[50%_25%]'
                  }
                />
              </div>
            </div>

            {/* Right Stack: Other 7 Main Categories with counts */}
            <div className="grid grid-cols-2 gap-2 lg:col-span-5">
              {otherCategories.map((cat) => {
                const origIdx = CATEGORIES.findIndex((c) => c.id === cat.id);
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => switchCategory(origIdx)}
                    className="border-line hover:border-gold/70 bg-soft/45 hover:bg-soft/80 group flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-all"
                  >
                    <p className="text-ink group-hover:text-gt m-0 truncate text-[13px] font-semibold">
                      {cat.label}{' '}
                      <span className="text-mut font-normal">({cat.count})</span>
                    </p>
                    <span className="text-gt shrink-0 text-xs font-bold transition-transform group-hover:translate-x-0.5">
                      →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Grid: All sub-categories as text-only boxes visible together */}
          <div>
            <div className="mb-2 flex items-center gap-2.5">
              <h3 className="text-ink m-0 text-sm font-bold sm:text-base">
                {activeCategory.label} services
              </h3>
              <span className="text-gt text-xs font-semibold">({activeCategory.count})</span>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
              {activeCategory.items.map((item) => {
                const isSelected = item.id === selectedItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedItemId(item.id)}
                    className={
                      isSelected
                        ? 'border-gold bg-soft/45 text-ink cursor-pointer rounded-xl border-2 px-3 py-2.5 text-center text-xs font-bold shadow-xs transition-all sm:text-[13px]'
                        : 'border-line hover:border-gold/60 bg-cream/40 text-ink hover:text-gt cursor-pointer rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-all hover:bg-white sm:text-[13px]'
                    }
                  >
                    {item.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
