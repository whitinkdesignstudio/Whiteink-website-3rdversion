import { useEffect, useRef } from 'react';
import { img } from '../lib/links';

/** The gold W and drop in 3D. The still picture stays until the 3D logo is ready. */
export function HeroLogo() {
  const box = useRef<HTMLDivElement>(null);
  const spot = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let stop = () => {};
    let gone = false;
    import('../lib/logoScene')
      .then(({ mountLogo }) => {
        if (!gone && box.current && spot.current) stop = mountLogo(box.current, spot.current);
      })
      .catch(() => {}); // no 3D on this device: the picture stays
    return () => {
      gone = true;
      stop();
    };
  }, []);
  return (
    <div
      id="stage"
      ref={box}
      className="group right-gutter max-[900px]:-mx-gutter absolute top-0 h-full w-[40%] [-webkit-mask:none] [mask:none] max-[900px]:relative max-[900px]:mt-2 max-[900px]:mb-0 max-[900px]:max-h-160 phone:relative phone:right-0 phone:mx-0 phone:mt-1 phone:mb-1.5 phone:h-45 phone:w-full"
    >
      <img
        className="absolute inset-0 h-full w-full object-contain group-data-ready:hidden"
        src={img('hero')}
        alt="The White Ink W and drop logo in gold"
      />
      <div ref={spot} />
    </div>
  );
}
