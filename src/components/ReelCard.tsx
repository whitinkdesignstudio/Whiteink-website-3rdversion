import { reelUrl } from '../data/reels';
import { A } from '../lib/links';
import { type Reel } from '../types';
export function ReelCard({ r, ...rest }: { r: Reel; tabIndex?: number }) {
  return (
    <A
      {...rest}
      className="reel bg-soft relative block aspect-[9/16] flex-none overflow-hidden rounded-[20px] text-white after:absolute after:top-[52%] after:right-0 after:bottom-0 after:left-0 after:content-[''] after:[background:linear-gradient(#2b1d0600,#2b1d06d9)]"
      href={reelUrl(r)}
      data-cur="Watch"
    >
      <img
        className="h-full w-full object-cover"
        src={`/img/${r[0]}.webp`}
        alt={`${r[2]} reel: ${r[4]}`}
        loading="lazy"
        width={540}
        height={960}
      />
      <span className="text-mut text-f4 absolute top-3 left-3 z-[1] rounded-full bg-[#fffffff0] px-3.25 pt-0.75 pb-1.25 font-semibold">
        {r[1] ? (
          <>
            <b className="[vertical-align:-2px]">{r[1]}</b> views
          </>
        ) : null}
      </span>
      <div className="absolute right-3 bottom-3.5 left-3.5 z-[1]">
        <em className="text-f3 font-display mb-1.25 block leading-[1.1] font-medium not-italic">{r[2]}</em>
        <i className="text-f4 block leading-[1.35] not-italic">{r[4]}</i>
      </div>
    </A>
  );
}
