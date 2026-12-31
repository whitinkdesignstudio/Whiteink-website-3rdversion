import { useRef, useState } from 'react';
import { Banner } from '../components/Banner';
import { Heading } from '../components/Heading';
import { Page } from '../components/Page';
import { PostCard } from '../components/PostCard';
import { SwipeBar, SwipeRow } from '../components/SwipeRow';
import { POST_GROUPS } from '../data/blog';
import { POSTS } from '../data/posts';
/** All articles, with one button for each service. */
function Guides() {
  const [group, setGroup] = useState('');
  const [all, setAll] = useState(false);
  const row = useRef<HTMLDivElement>(null);
  return (
    <section className="band cream">
      <div className="top flex flex-wrap items-center justify-between gap-7 phone:gap-3">
        <Heading t="Pick *a service*" />
      </div>
      <div
        className="chips phone:-mx-gutter phone:px-gutter mb-4.5 flex flex-wrap gap-2 phone:[scrollbar-width:none] phone:flex-nowrap phone:overflow-x-auto"
        role="group"
        aria-label="Filter articles"
      >
        {['', ...POST_GROUPS].map((g) => (
          <button
            className="text-ink min-h-11 cursor-pointer rounded-full px-4.5 py-0 phone:flex-none"
            key={g}
            aria-pressed={g === group}
            onClick={() => setGroup(g)}
          >
            {g || 'All'}
          </button>
        ))}
      </div>
      <div
        className={
          !group && !all
            ? 'bg3 few9 grid-cols-3 max-[1100px]:grid-cols-2 phone:flex-nowrap'
            : 'bg3 grid-cols-3 max-[1100px]:grid-cols-2 phone:flex-nowrap'
        }
        id="ba"
        ref={row}
      >
        {POSTS.map((p) => (
          <PostCard key={p.id} p={p} hidden={!!group && p.grp !== group} />
        ))}
      </div>
      <SwipeBar target={row} />
      {!group && !all ? (
        <button className="btn o mt-4.5" id="bm" onClick={() => setAll(true)}>
          Show all guides
        </button>
      ) : null}
    </section>
  );
}

export function Blog() {
  return (
    <Page view="blog">
      <Banner
        t="Marketing guides for *Ahmedabad businesses*"
        text="Branding, websites, SEO, ads, shoots and events, in plain words."
        small
        bannerImage="banner_blog.webp"
        images={[
          'c_vaama_logo',
          'v_genz3',
          's_felke',
          'c_vioniq2',
          'c_pmaura4',
          'c_reck3',
          'b_guide',
          'c_unfold',
          'v_ananta2',
        ]}
      />
      <section className="band">
        <Heading as="h2" className="mb" t="Trending *now*" />
        <SwipeRow className="bg3 grid-cols-3 max-[1100px]:grid-cols-2">
          {POSTS.filter((p) => p.trend)
            .slice(0, 6)
            .map((p, i) => (
              <PostCard key={i} p={p} />
            ))}
        </SwipeRow>
      </section>
      <Guides />
    </Page>
  );
}
