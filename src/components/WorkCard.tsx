import { A } from '../lib/links';
import { type WorkItem } from '../types';
/** One picture on the Work page. An empty place shows "Coming soon". */
export function WorkCard({ item }: { item: WorkItem }) {
  const [image, title, text, placeholder, link] = item;
  const className = image ? 'card slot' : 'card slot empty';
  const inside = (
    <>
      <span className="im bg-soft block overflow-hidden">
        <img
          className="h-full w-full"
          src={`/img/${image || 'i_' + placeholder}.webp`}
          alt={image ? title : ''}
          loading="lazy"
        />
      </span>
      {image ? null : <span className="soon text-gt absolute rounded-full bg-white">Coming soon</span>}
      <div className="px-4 pt-3 pb-4">
        <h3 className="tracking-[0]">{title}</h3>
        {text ? <p className="mut mt-0.5">{text}</p> : null}
      </div>
    </>
  );
  return link ? (
    <A href={link} className={className}>
      {inside}
    </A>
  ) : (
    <div className={className}>{inside}</div>
  );
}
