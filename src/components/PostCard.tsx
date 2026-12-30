import { postImage } from '../data/blog';
import { A, postPath } from '../lib/links';
import { type Post } from '../types';
export function PostCard({ p, hidden }: { p: Post; hidden?: boolean }) {
  return (
    <A
      className="bc border-t-line items-center gap-4 border-t border-solid px-0 py-2.5 phone:rounded-[18px] phone:border-0 phone:p-2.5"
      href={postPath(p.id)}
      hidden={hidden}
    >
      <img
        className="h-29.5 w-29.5 flex-none rounded-[14px] object-cover phone:h-auto phone:w-23 phone:self-stretch"
        src={`/img/${postImage(p)}.webp`}
        alt={p.alt}
        loading="lazy"
      />
      <div>
        <b className="text-gt">{p.cat}</b>
        <h3 className="mx-0 mt-0.75 mb-1 [display:-webkit-box] overflow-hidden tracking-[0] [text-wrap:pretty] [-webkit-box-orient:vertical] [-webkit-line-clamp:3]">
          {p.t}
        </h3>
        <span className="text-mut">{p.min} min read</span>
      </div>
    </A>
  );
}
