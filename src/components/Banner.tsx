import { type ReactNode } from 'react';
import { img } from '../lib/links';
import { Heading } from './Heading';
type Props = {
  t: string;
  text: string;
  images: string[];
  bannerImage?: string;
  bannerClassName?: string;
  sectionClassName?: string;
  small?: boolean;
  children?: ReactNode;
};

/** Top of a page: heading, one line, buttons, and either a banner image or a moving wall of our own work. */
export function Banner({
  t,
  text,
  images,
  bannerImage,
  bannerClassName,
  sectionClassName,
  small,
  children,
}: Props) {
  const columns = small ? 3 : 4;
  return (
    <section
      className={
        sectionClassName ??
        (bannerImage
          ? small
            ? 'bn sm relative items-center overflow-hidden [background:linear-gradient(100deg,#fff_12%,#f3ede4_42%)]'
            : 'bn relative items-center overflow-hidden [background:linear-gradient(100deg,#fff_12%,#f3ede4_42%)]'
          : small
            ? 'bn sm relative items-center overflow-hidden [background:linear-gradient(100deg,#fff_20%,var(--color-soft))]'
            : 'bn relative items-center overflow-hidden [background:linear-gradient(100deg,#fff_20%,var(--color-soft))]')
      }
    >
      <div
        className={
          bannerImage
            ? 'phone:px-gutter relative z-[2] w-[42%] max-[1024px]:w-[48%] phone:w-auto phone:pt-0 phone:pb-4'
            : 'phone:px-gutter relative z-[2] w-[50%] phone:w-auto phone:pt-0 phone:pb-4'
        }
      >
        <Heading as="h1" t={t} />
        <p className="lead text-mut mt-3.5 max-w-[32em] phone:mt-2.5">{text}</p>
        {children}
      </div>
      {bannerImage ? (
        <img
          src={img(bannerImage)}
          alt={t.replace(/\*/g, '')}
          className={
            (bannerClassName ??
              'pointer-events-none absolute top-0 right-0 bottom-0 h-full w-[88%] max-[1024px]:w-[80%] object-contain object-right [-webkit-mask-image:linear-gradient(90deg,transparent_0%,#000_34%)] [mask-image:linear-gradient(90deg,transparent_0%,#000_34%)]') +
            ' phone:hidden'
          }
        />
      ) : null}
      <div
        className={
          bannerImage
            ? 'wall hidden phone:relative phone:flex phone:w-full phone:transform-none phone:gap-2 phone:overflow-hidden phone:px-2 phone:py-0 phone:[-webkit-mask:linear-gradient(#0000,#000_22%)] phone:[mask:linear-gradient(#0000,#000_22%)]'
            : 'wall absolute top-0 right-0 bottom-0 flex w-[52%] [transform:rotate(4deg)_scale(1.14)] gap-3 [-webkit-mask:linear-gradient(90deg,#0000,#000_34%)] [mask:linear-gradient(90deg,#0000,#000_34%)] phone:relative phone:w-full phone:transform-none phone:gap-2 phone:overflow-hidden phone:px-2 phone:py-0 phone:[-webkit-mask:linear-gradient(#0000,#000_22%)] phone:[mask:linear-gradient(#0000,#000_22%)]'
        }
        aria-hidden="true"
      >
        {Array.from({ length: columns }, (_, c) => {
          const mine = images.filter((_, i) => i % columns === c);
          return (
            <div className="flex-1 overflow-visible" key={c}>
              <p className="grid gap-3 phone:gap-2">
                {[...mine, ...mine].map((x, i) => (
                  <img
                    className={
                      x.startsWith('lg_')
                        ? 'border-line aspect-square w-full rounded-[12px] border bg-white object-contain p-2.5 shadow-xs'
                        : 'aspect-[1/1.12] w-full rounded-[14px]'
                    }
                    key={i}
                    src={img(x)}
                    alt={`${t.replace(/\*/g, '')} showcase`}
                  />
                ))}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
