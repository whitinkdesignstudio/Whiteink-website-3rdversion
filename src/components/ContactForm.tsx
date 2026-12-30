import { useState } from 'react';
import type { ChangeEvent } from 'react';
const NEEDS = [
  'Performance marketing',
  'D2C brand launch',
  'Branding and logo',
  'Packaging and print',
  'Website or Shopify store',
  'Social media',
  'SEO',
  'Shoot or film',
  'Event marketing',
  'App, portal or CRM',
  'Not sure yet',
];

/** Writes a WhatsApp message from the form. Nothing is stored. */
export function ContactForm() {
  const [v, setV] = useState({ name: '', brand: '', phone: '', need: NEEDS[0], words: '' });
  const set =
    (key: keyof typeof v) => (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setV({ ...v, [key]: e.target.value });
  const [name, brand, words, phone] = [v.name, v.brand, v.words, v.phone].map((x) => x.trim());
  const text = `Hello White Ink${name && `, I am ${name}`}${brand && ` from ${brand}`}. I need help with: ${v.need}.${words && ` ${words}`}${phone && ` My number: ${phone}`}`;
  const link = `https://wa.me/918160511477?text=${encodeURIComponent(text)}`;
  return (
    <form id="f" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="fn">
        Your name
        <input id="fn" autoComplete="name" value={v.name} onChange={set('name')} />
      </label>
      <label htmlFor="fb">
        Brand or business
        <input id="fb" autoComplete="organization" value={v.brand} onChange={set('brand')} />
      </label>
      <label htmlFor="fp">
        Phone number
        <input
          id="fp"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={v.phone}
          onChange={set('phone')}
        />
      </label>
      <label htmlFor="fs">
        What do you need?
        <select id="fs" value={v.need} onChange={set('need')}>
          {NEEDS.map((n) => (
            <option key={n}>{n}</option>
          ))}
        </select>
      </label>
      <label htmlFor="fm">
        A few words about it
        <textarea id="fm" value={v.words} onChange={set('words')} />
      </label>
      <a className="btn [grid-column:1/-1] justify-center" id="wa" href={link} target="_blank" rel="noopener">
        Open in WhatsApp
      </a>
      <p className="mut">Your message opens in WhatsApp, ready to send.</p>
    </form>
  );
}
