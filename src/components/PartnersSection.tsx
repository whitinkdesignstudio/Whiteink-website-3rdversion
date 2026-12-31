import { img } from '../lib/links';
import { Heading } from './Heading';

const PARTNERS = [
  {
    name: 'Shopify',
    logo: (
      <div className="flex items-center gap-2.5">
        <svg className="h-8 w-auto" viewBox="0 0 44 48" fill="none" aria-hidden="true">
          <path
            d="M37.5 9.2c-.1-.8-.7-1.2-1.3-1.2-.6 0-4-.2-4-.2s-2.6-2.6-2.9-2.9c-.3-.3-.9-.2-1.1-.1-.2 0-.6.2-1.6.5-.9-2.8-2.6-5.3-5.6-5.3h-.3C19.5.1 18.4 0 17.5 0 11.8 0 9.1 7.1 8.2 10.8c-2.8.9-4.7 1.5-5 1.6-1.5.5-1.5.5-1.7 1.9C1.3 15.3 0 45.8 0 45.8l31.8 2.2 13.6-3.3S37.7 9.9 37.5 9.2zM24.6 5.8l-3.4 1.1c0-2-.3-4.3-1.2-6.1 2.4.5 3.7 3 4.6 5zM19 7.6l-7.2 2.2c.7-2.7 2.2-5.5 4.7-6.5.9 1.2 2 3.1 2.5 4.3zM15.4.6c.4 0 .9.1 1.3.3-2.8 1.3-5.8 4.6-7.1 9.5l-5.7 1.8C5.3 7.6 9 .6 15.4.6z"
            fill="#95BF47"
          />
          <path
            d="M36.2 8c-.6 0-4-.2-4-.2s-2.6-2.6-2.9-2.9c-.1-.1-.3-.2-.4-.2V48l13.6-3.3S37.7 9.9 37.5 9.2c-.1-.8-.7-1.2-1.3-1.2z"
            fill="#5E8E3E"
          />
          <path
            d="M20.5 18.2l-1.6 4.9s-1.5-.8-3.3-.8c-2.7 0-2.8 1.7-2.8 2.1 0 2.3 5.9 3.1 5.9 8.5 0 4.2-2.7 6.9-6.2 6.9-4.3 0-6.5-2.7-6.5-2.7l1.2-3.8s2.2 1.9 4.1 1.9c1.2 0 1.7-1 1.7-1.7 0-3-4.9-3.1-4.9-8 0-4.1 3-8.1 8.9-8.1 2.3 0 3.5.8 3.5.8z"
            fill="#FFF"
          />
        </svg>
        <span className="text-ink text-xl font-bold tracking-tight">Shopify</span>
      </div>
    ),
  },
  {
    name: 'Wix',
    logo: (
      <svg className="h-7 w-auto" viewBox="0 0 92 32" fill="none" aria-hidden="true">
        <path
          d="M4 6h5.5l4.2 14.8L18 6h4.8l4.3 14.8L31.3 6H37l-7.2 21h-5.3l-4.1-13.5L16.3 27H11L4 6zm37 0h5.4v21H41V6zm10.2 0h6.2l4.8 6.8L67 6h6.2l-7.8 10.3L73.6 27h-6.3l-5.2-7.3L56.9 27h-6.2l8.2-10.7L51.2 6z"
          fill="#181410"
        />
        <circle cx="43.7" cy="2.8" r="2.2" fill="#0C6EFC" />
      </svg>
    ),
  },
  {
    name: 'Meta',
    logo: (
      <div className="flex items-center gap-2.5">
        <svg className="h-7 w-auto" viewBox="0 0 54 36" fill="none" aria-hidden="true">
          <path
            d="M15 4C8.8 4 4 10 4 17.8c0 6.8 4 12 9.8 12 4.4 0 7.7-2.8 11.4-8.9l1.8-3.1 1.8 3.1c3.7 6.1 7 8.9 11.4 8.9 5.8 0 9.8-5.2 9.8-12C50 10 45.2 4 39 4c-4.2 0-7.6 2.7-11 7.8l-1 1.7-1-1.7C22.6 6.7 19.2 4 15 4zm0 5.4c2.3 0 4.5 1.8 7.1 5.9l2.2 3.5-2.2 3.5c-2.6 4.1-4.8 5.8-7.1 5.8-3.2 0-5.5-2.8-5.5-6.6 0-4.4 2.3-12.1 5.5-12.1zm24 0c3.2 0 5.5 7.7 5.5 12.1 0 3.8-2.3 6.6-5.5 6.6-2.3 0-4.5-1.7-7.1-5.8l-2.2-3.5 2.2-3.5c2.6-4.1 4.8-5.9 7.1-5.9z"
            fill="#0081FB"
          />
        </svg>
        <span className="text-ink text-xl font-bold tracking-tight">Meta</span>
      </div>
    ),
  },
  {
    name: 'Faster for D2C',
    logo: (
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2B1B54]">
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" fill="#FF6B2B" stroke="#FF6B2B" />
          </svg>
        </span>
        <span className="text-ink text-lg font-extrabold tracking-tight">Faster for D2C</span>
      </div>
    ),
  },
  {
    name: 'JITO Ahmedabad',
    logo: (
      <img
        src={img('partner_jito.png')}
        alt="JITO Ahmedabad"
        className="h-11 w-auto object-contain"
        loading="lazy"
      />
    ),
  },
  {
    name: 'GoKwik',
    logo: (
      <img
        src={img('partner_gokwik.png')}
        alt="GoKwik"
        className="h-10 w-auto object-contain"
        loading="lazy"
      />
    ),
  },
];

/** Clean borderless partner logo grid matching the reference layout. */
export function PartnersSection() {
  return (
    <section className="band">
      <div className="grid grid-cols-[240px_1fr] items-center gap-8 max-[900px]:grid-cols-1 max-[900px]:gap-5">
        <div className="border-line border-r pr-8 max-[900px]:border-r-0 max-[900px]:pr-0">
          <Heading as="h2" t="Our *partners*" />
        </div>
        <div className="grid grid-cols-3 items-center gap-x-6 gap-y-8 py-4 max-[900px]:grid-cols-2 phone:grid-cols-2">
          {PARTNERS.map((p) => (
            <div key={p.name} className="flex items-center justify-center py-2">
              {p.logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
