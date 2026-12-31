import type { ComponentPropsWithoutRef } from 'react';
import { Link } from 'react-router-dom';

export const servicePath = (id: string) => `/services/${id}`;
export const clientPath = (id: string) => `/clients/${id}`;
export const postPath = (id: string) => `/blog/${id}`;

const BASE_URL = import.meta.env.BASE_URL.endsWith('/')
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

/** Prefix a public/ asset path with Vite's BASE_URL so subpath deployments resolve correctly. */
export const asset = (path: string) => `${BASE_URL}${path.replace(/^\/+/, '')}`;

/** Build a public/img/ URL, appending .webp when no file extension is present. */
export const img = (name: string) =>
  asset(/\.[a-z0-9]{2,5}$/i.test(name) ? `img/${name}` : `img/${name}.webp`);

/** '/contact/' and '/contact' are the same page. */
export const cleanPath = (p: string) => p.replace(/(.)\/+$/, '$1');

/** One link for the whole site: own pages use the router, other websites open in a new tab. */
export function A({ href = '', ...rest }: ComponentPropsWithoutRef<'a'>) {
  if (href.startsWith('/')) return <Link to={href} {...rest} />;
  const outside = href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {};
  return <a href={href} {...outside} {...rest} />;
}

/** Smooth scroll to a part of the same page. Folded parts open first. */
export function jumpTo(id: string) {
  window.dispatchEvent(new CustomEvent('jump', { detail: id }));
  requestAnimationFrame(() => {
    const el = document.getElementById(id);
    const folded = el?.querySelector('details');
    if (folded && el?.matches('.grp')) folded.open = true;
    el?.scrollIntoView({ behavior: prefersCalm() ? 'auto' : 'smooth' });
  });
}

type JumpProps = ComponentPropsWithoutRef<'a'> & { to: string };
export function JumpLink({ to, ...rest }: JumpProps) {
  return (
    <a
      href={`#${to}`}
      onClick={(e) => {
        e.preventDefault();
        jumpTo(to);
      }}
      {...rest}
    />
  );
}

/** True when the visitor asked their device for less movement. */
export const prefersCalm = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion:reduce)').matches;
