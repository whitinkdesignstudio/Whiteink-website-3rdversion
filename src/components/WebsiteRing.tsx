import { useRef, useState } from 'react';
import { RING } from '../data/site';
import { useOnScroll, usePhone } from '../lib/hooks';
import { A, clientPath, img } from '../lib/links';
import { Heading } from './Heading';
import { SwipeBar } from './SwipeRow';

const pull = 'translateZ(calc(-1*var(--r)))';

/** Six websites on a 3D ring. Scrolling turns it. On a phone it is a swipe row. */
export function WebsiteRing({ t }: { t: string }) {
  const wrap = useRef<HTMLElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const phone = usePhone();
  const [now, setNow] = useState(0);

  useOnScroll(() => {
    if (phone || !wrap.current || !ring.current) return;
    const box = wrap.current.getBoundingClientRect();
    if (box.bottom < 0 || box.top > window.innerHeight) return;
    const p = Math.max(
      0,
      Math.min(1, (window.innerHeight - box.top - 160) / (window.innerHeight + box.height - 320)),
    );
    ring.current.style.transform = `${pull} rotateX(${-7 + p * 3}deg) rotateY(${-p * 300}deg)`;
    setNow(Math.round(p * 5));
  });

  return (
    <section className="relative h-auto phone:h-auto" id="ringwrap" ref={wrap}>
      <div
        className="px-gutter static top-20 block h-auto grid-rows-[auto_1fr_auto] overflow-clip pt-9 pb-6.5 [background:linear-gradient(#fff,var(--color-cream)_60%,#fff)] phone:static phone:block phone:h-auto phone:px-0 phone:py-7"
        id="ringpin"
      >
        <div className="text-center">
          <Heading t={t} />
        </div>
        <div
          className="grid place-items-center overflow-visible [--r:clamp(220px,29vw,420px)] [--sw:clamp(260px,31vw,450px)] [perspective:1900px] phone:mt-3.5 phone:block phone:[perspective:none]"
          id="ringbox"
        >
          <div
            className="phone:px-gutter relative aspect-[16/9.6] w-[var(--sw)] [transform-style:preserve-3d] phone:flex phone:aspect-[auto] phone:w-auto phone:[scroll-snap-type:x_mandatory] phone:[scroll-padding:0_var(--spacing-gutter)] phone:[scrollbar-width:none] phone:gap-3 phone:overflow-x-auto phone:pt-1 phone:pb-7.5 phone:[transform-style:flat]"
            id="ring"
            ref={ring}
            style={{ transform: `${pull} rotateX(-7deg)` }}
          >
            {RING.flatMap(([image, name, , clientId], i) => [
              <figure
                className="phone:after:text-f3 phone:after:font-display absolute inset-0 m-0 rounded-[18px] bg-white p-2.5 [box-shadow:0_0_0_1px_var(--color-line),0_40px_60px_-30px_#8b6a1f66] [backface-visibility:hidden] phone:relative phone:inset-auto phone:mb-6 phone:aspect-[16/10] phone:[flex:0_0_72vw] phone:snap-start phone:p-1.5 phone:[box-shadow:0_0_0_1px_var(--color-line)] phone:after:absolute phone:after:top-[calc(100%_+_8px)] phone:after:left-1 phone:after:leading-none phone:after:font-medium phone:after:content-[attr(data-t)]"
                key={name}
                data-t={name}
                style={{ transform: `rotateY(${i * 60}deg) translateZ(var(--r))` }}
              >
                <A
                  href={clientPath(clientId)}
                  className="block h-full w-full cursor-pointer"
                  aria-label={`Open ${name} case study`}
                  data-cur="Open"
                >
                  <img
                    className="h-full w-full rounded-[10px] object-cover object-[left_top]"
                    loading="lazy"
                    src={img(image)}
                    alt={`${name} website`}
                  />
                </A>
              </figure>,
              <figure
                key={name + ' back'}
                className="phone:after:text-f3 phone:after:font-display bg-soft absolute inset-0 m-0 rounded-[18px] bg-[length:28%] bg-center bg-no-repeat p-2.5 [box-shadow:0_0_0_1px_var(--color-line),0_40px_60px_-30px_#8b6a1f66] [backface-visibility:hidden] phone:relative phone:inset-auto phone:mb-6 phone:hidden phone:aspect-[16/10] phone:[flex:0_0_72vw] phone:snap-start phone:p-1.5 phone:[box-shadow:0_0_0_1px_var(--color-line)] phone:after:absolute phone:after:top-[calc(100%_+_8px)] phone:after:left-1 phone:after:leading-none phone:after:font-medium phone:after:content-[attr(data-t)]"
                style={{
                  transform: `rotateY(${i * 60 + 180}deg) ${pull}`,
                  backgroundImage: `url(${img('i_w0')})`,
                }}
              />,
            ])}
          </div>
          <SwipeBar target={ring} />
        </div>
        <div className="text-center phone:hidden">
          <div
            className="text-f2 font-display text-f3 mt-1.5 text-center leading-[1.1] font-medium"
            id="ringname"
          >
            {RING[now][1]}
          </div>
          <p className="mut" id="ringkind">
            {RING[now][2]}
          </p>
        </div>
      </div>
    </section>
  );
}
