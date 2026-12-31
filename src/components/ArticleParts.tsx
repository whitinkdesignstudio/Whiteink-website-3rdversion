import { Fragment, type ReactNode } from 'react';
import { img } from '../lib/links';
/** Small pieces used inside blog articles. */
export function Photo({ image: k, alt: a, caption: c }: { image: string; alt: string; caption: ReactNode }) {
  return (
    <figure className="ph1 mx-0 my-7">
      <img className="bg-cream w-full rounded-[24px]" src={img(k)} alt={a} loading="lazy" />
      <figcaption className="text-f4 text-mut mt-3 leading-[1.5]">{c}</figcaption>
    </figure>
  );
}

export function DataTable({
  head: h,
  rows: r,
  note: c,
}: {
  head: string[];
  rows: ReactNode[][];
  note?: ReactNode;
}) {
  return (
    <figure className="tb mx-0 my-7">
      <div className="bg-cream overflow-hidden rounded-[22px]">
        <table className="text-f4 w-full [border-collapse:collapse] leading-[1.45]">
          <thead className="max-[620px]:hidden">
            <tr className="max-[620px]:border-b-line max-[620px]:block max-[620px]:border-b max-[620px]:border-solid max-[620px]:px-4.5 max-[620px]:py-3.5">
              {h.map((x, i) => (
                <th
                  className="bg-soft px-4.5 py-3.5 text-left [vertical-align:top] font-semibold max-[620px]:block max-[620px]:px-0 max-[620px]:py-0.5"
                  key={i}
                >
                  {x}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {r.map((x, k) => (
              <tr
                className="max-[620px]:border-b-line max-[620px]:block max-[620px]:border-b max-[620px]:border-solid max-[620px]:px-4.5 max-[620px]:py-3.5"
                key={k}
              >
                {x.map((y, i) => (
                  <Fragment key={i}>
                    {i ? (
                      <td
                        className="max-[620px]:before:text-mut max-[620px]:before:text-f4 px-4.5 py-3.5 text-left [vertical-align:top] max-[620px]:block max-[620px]:px-0 max-[620px]:py-0.5 max-[620px]:pl-0 max-[620px]:before:content-[attr(data-l)_':_']"
                        data-l={h[i]}
                      >
                        {y}
                      </td>
                    ) : (
                      <th
                        className="px-4.5 py-3.5 text-left [vertical-align:top] font-semibold max-[620px]:block max-[620px]:px-0 max-[620px]:py-0.5"
                        scope="row"
                      >
                        {y}
                      </th>
                    )}
                  </Fragment>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {c ? <figcaption className="text-f4 text-mut mt-3 leading-[1.5]">{c}</figcaption> : null}
    </figure>
  );
}

/** rows: [label, from %, to %, text] */
export function BarChart({
  title: t,
  rows: r,
  note: c,
}: {
  title: string;
  rows: [string, number, number, string][];
  note: ReactNode;
}) {
  return (
    <figure className="bg-cream mx-0 my-7 rounded-[24px] px-7 py-6 max-[700px]:p-5">
      <p className="phone:px-gutter relative z-[2] mb-3.5 w-[50%] font-semibold phone:w-auto phone:pt-0 phone:pb-4">
        {t}
      </p>
      {r.map((x, k) => (
        <div
          key={k}
          className="text-f4 grid grid-cols-[200px_1fr_190px] items-center gap-4 px-0 py-2.25 leading-[1.35] max-[700px]:grid-cols-[1fr_auto] max-[700px]:gap-x-3.5 max-[700px]:gap-y-1.5"
        >
          <span>{x[0]}</span>
          <i className="relative h-3.5 overflow-hidden rounded-[9px] bg-white max-[700px]:[order:3] max-[700px]:[grid-column:1/-1]">
            <b
              className="bg-gold absolute top-0 bottom-0 rounded-[9px]"
              style={{ left: `${x[1]}%`, width: `${x[2] - x[1]}%` }}
            />
          </i>
          <em className="font-semibold not-italic">{x[3]}</em>
        </div>
      ))}
      <figcaption className="text-f4 text-mut mt-3 leading-[1.5]">{c}</figcaption>
    </figure>
  );
}
