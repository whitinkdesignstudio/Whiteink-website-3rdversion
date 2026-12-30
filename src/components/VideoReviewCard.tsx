import { A } from '../lib/links';
import { type VideoReview } from '../types';
export function VideoReviewCard({ r }: { r: VideoReview }) {
  return (
    <A
      className="rv flex items-center gap-4.5 rounded-[20px] bg-white p-3 [box-shadow:0_16px_40px_-30px_#5a4104] hover:[transform:translateY(-4px)] phone:gap-3.5 phone:p-2.5"
      href={r[3]}
      data-cur="Watch"
    >
      <img
        className="h-32 w-32 flex-none rounded-[14px] object-cover phone:h-26 phone:w-26"
        src={`/img/${r[0]}.webp`}
        alt={r[1]}
        loading="lazy"
      />
      <div>
        <h3 className="font-bold">{r[1]}</h3>
        <p className="mut">{r[2]}</p>
        <b className="text-gt mt-2 block">Watch review</b>
      </div>
    </A>
  );
}
