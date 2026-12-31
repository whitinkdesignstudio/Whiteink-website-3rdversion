import { NUMS } from '../data/site';
import { img } from '../lib/links';
const BIG = [
  ['200+', 'brands', 'c_vioniq1'],
  ['70+', 'healthcare brands', 'c_reck3'],
  ['50+', 'websites made', 's_felke'],
  ['500+', 'product shoots', 'c_pmaura4'],
];
const SMALL = NUMS.filter((n) => !BIG.some((b) => b[0] === n[0] && n[1].includes(b[1].split(' ')[0]))).slice(
  0,
  8,
);

export function NumberTiles() {
  return (
    <>
      {BIG.map(([n, what, image]) => (
        <div
          key={what}
          className="bg relative [grid-column:span_2] grid h-47.5 content-end overflow-hidden rounded-[20px] [background-size:cover] [background-position:50%_25%] px-5 py-4 text-left text-white before:absolute before:inset-0 before:content-[''] before:[background:linear-gradient(#1b120400_25%,#1b1204e0)] phone:h-30 phone:px-3.5 phone:py-2.5"
          style={{ backgroundImage: `url(${img(image)})` }}
        >
          <b className="relative bg-transparent bg-none text-[#ffe9b0] [-webkit-background-clip:text]">{n}</b>
          <span className="relative">{what}</span>
        </div>
      ))}
      {SMALL.map(([n, what]) => (
        <div
          className="text-mut grid content-start px-1 py-1.5 text-center phone:text-[13px] phone:[overflow-wrap:anywhere]"
          key={what}
        >
          <b className="[color:transparent] [-webkit-background-clip:text]">{n}</b>
          <span>{what}</span>
        </div>
      ))}
    </>
  );
}
