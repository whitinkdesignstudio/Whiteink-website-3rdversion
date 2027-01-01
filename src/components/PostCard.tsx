import { postThumb } from '../data/blog';
import { A, img, postPath } from '../lib/links';
import { type Post } from '../types';
export function PostCard({ p, hidden }: { p: Post; hidden?: boolean }) {
  const thumb = postThumb(p);
  const isContain = thumb.includes('thumb') || thumb.includes('performance marketing');
  return (
    <A
      className="bc border-t-line items-center gap-4 border-t border-solid px-0 py-2.5 phone:rounded-[18px] phone:border-0 phone:p-2.5"
      href={postPath(p.id)}
      hidden={hidden}
    >
      <img
        className={
          isContain
            ? 'bg-cream h-24 w-38 flex-none rounded-[14px] object-contain object-center phone:h-20 phone:w-30'
            : 'h-24 w-38 flex-none rounded-[14px] object-cover object-center phone:h-20 phone:w-30'
        }
        src={img(thumb)}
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
