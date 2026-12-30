import { Fragment, type ReactNode, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AskBox } from '../components/AskBox';
import { Heading } from '../components/Heading';
import { Page } from '../components/Page';
import { PostCard } from '../components/PostCard';
import { SwipeRow } from '../components/SwipeRow';
import { postImage } from '../data/blog';
import { POSTS } from '../data/posts';
import { SV } from '../data/site';
import { A, JumpLink, servicePath } from '../lib/links';
import { Gold, gild } from '../lib/text';
import { NotFound } from './NotFound';
/** One heading of the article. On a phone it folds, so the page stays short. */
function ArticlePart({
  id,
  title,
  first,
  children,
}: {
  id: string;
  title: string;
  first: boolean;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(first);
  useEffect(() => {
    const onJump = (e: Event) => {
      if ((e as CustomEvent).detail === id) setOpen(true);
    };
    window.addEventListener('jump', onJump);
    return () => window.removeEventListener('jump', onJump);
  }, [id]);
  return (
    <section
      className={
        open
          ? 'as op phone:border-t-line phone:border-t phone:border-solid'
          : 'as phone:border-t-line phone:border-t phone:border-solid'
      }
    >
      <h2
        className="mx-0 mt-9 mb-3 [scroll-margin-top:110px] phone:relative phone:m-0 phone:cursor-pointer phone:py-3.5 phone:pr-8.5 phone:pl-0"
        id={id}
        onClick={() => setOpen(!open)}
      >
        <Gold t={gild(title)} />
      </h2>
      <div className="phone:pb-4.5">{children}</div>
    </section>
  );
}

export function Article() {
  const { id } = useParams();
  const p = POSTS.find((x) => x.id === id);
  if (!p) return <NotFound />;
  const a = (i: number) => p.id + '-' + (i + 1);
  const rel = [
    ...POSTS.filter((x) => x !== p && x.grp === p.grp),
    ...POSTS.filter((x) => x !== p && x.grp !== p.grp),
  ].slice(0, 3);
  const title = p.t.includes(':') ? p.t.replace(/: (.*)$/, ': *$1*') : gild(p.t);
  return (
    <Page view={p.id}>
      <article className="art px-gutter pt-6.5 pb-11">
        <header className="static block max-w-250 bg-transparent bg-none p-0 [backdrop-filter:none]">
          <p>
            <A className="text-gt font-semibold" href="/blog">
              Blog
            </A>{' '}
            / {p.cat}
          </p>
          <Heading className="mx-0 mt-2 mb-2.5" as="h1" t={title} />
          <p className="mut">By the White Ink team, Ahmedabad. December 2026. {p.min} min read.</p>
        </header>
        <img
          loading="lazy"
          className="mx-0 mt-5 mb-7.5 aspect-[auto] h-80 max-h-80 w-full rounded-[22px] object-cover object-[50%_25%] phone:h-47.5"
          src={`/img/${postImage(p)}.webp`}
          alt={p.alt}
        />
        <div className="grid grid-cols-[minmax(0,270px)_minmax(0,780px)] justify-center gap-12 max-[1000px]:grid-cols-[minmax(0,780px)]">
          <div className="text-f4 max-[1000px]:bg-cream sticky top-27.5 grid gap-0.5 self-start bg-transparent bg-none max-[1000px]:static max-[1000px]:rounded-[22px] max-[1000px]:px-6 max-[1000px]:py-5 phone:hidden">
            <b>In this article</b>
            {p.b.map((x, i) => (
              <JumpLink
                className="text-mut hover:text-gt px-0 py-2 max-[480px]:px-0 max-[480px]:py-2.5"
                key={i}
                to={a(i)}
              >
                {x.title}
              </JumpLink>
            ))}
          </div>
          <div className="txt1 text-f4 leading-[1.7] phone:text-[16px]">
            <p className="bg-soft text-f4 rounded-[18px] px-6 py-5 leading-[1.6]">{p.s}</p>
            {p.b.map((x, i) => (
              <Fragment key={i}>
                <ArticlePart id={a(i)} title={x.title} first={i === 0}>
                  {x.body}
                </ArticlePart>
                {i == 1 ? <AskBox p={p} /> : null}
              </Fragment>
            ))}
            <h2 className="mx-0 mt-9 mb-3 [scroll-margin-top:110px]">
              <Gold t="Questions *people ask*" />
            </h2>
            {p.q.map((x, i) => (
              <details key={i} open={i === 0}>
                <summary>{x.title}</summary>
                <p className="text-f4">{x.body}</p>
              </details>
            ))}
            <p className="mt-4.5 flex flex-wrap items-center gap-2">
              <b className="mr-2">Services in this guide</b>
              {(p.sv ?? []).map((i, k) => (
                <A
                  className="text-gt border-gold text-f4 rounded-full border-[1.5px] border-solid bg-white px-3.5 py-1.75 font-semibold underline [text-underline-offset:3px]"
                  key={k}
                  href={servicePath(i)}
                >
                  {SV.find((x) => x[0] === i)?.[1]}
                </A>
              ))}
            </p>
            <div className="mt-5 flex flex-wrap gap-3.5">
              <A className="btn" href={p.svc[0]}>
                {p.svc[1]}
              </A>
            </div>
            {p.src.length ? (
              <p className="srcs text-f4 text-mut leading-[1.9]">
                <b>Sources</b>
                <br />
                {p.src.map(([url, label]) => (
                  <Fragment key={url}>
                    <A className="text-gt font-semibold underline [text-underline-offset:3px]" href={url}>
                      {label}
                    </A>
                    <br />
                  </Fragment>
                ))}
              </p>
            ) : null}
          </div>
        </div>
      </article>
      <section className="band cream">
        <Heading as="h2" className="mb" t="Read *next*" />
        <SwipeRow className="bg3 grid-cols-3 max-[1100px]:grid-cols-2">
          {rel.map((p, i) => (
            <PostCard key={i} p={p} />
          ))}
        </SwipeRow>
      </section>
    </Page>
  );
}
