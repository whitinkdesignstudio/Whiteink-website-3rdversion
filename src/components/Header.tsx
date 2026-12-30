import { useEffect, useState } from 'react';
import { A, cleanPath } from '../lib/links';
import { useLocation } from 'react-router-dom';
const NAV = [
  ['/services', 'Services'],
  ['/work', 'Work'],
  ['/services/performance-marketing', 'Performance'],
  ['/services/d2c-marketing', 'D2C'],
  ['/clients', 'Clients'],
  ['/reviews', 'Reviews'],
  ['/about', 'About'],
  ['/blog', 'Blog'],
  ['/contact', 'Contact'],
];

export function Header() {
  const pathname = cleanPath(useLocation().pathname);
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  // a service page without its own link lights up "Services", and so on
  const here = NAV.some(([to]) => to === pathname) ? pathname : '/' + pathname.split('/')[1];
  return (
    <header>
      <A href="/" aria-label="White Ink home">
        <img className="h-12.5 w-auto phone:h-11" src="/img/logo.webp" alt="White Ink" />
      </A>
      <nav id="nav" className={open ? 'open' : undefined}>
        {NAV.map(([to, name]) => (
          <A key={to} href={to} className={to === here ? 'on' : undefined} onClick={() => setOpen(false)}>
            {name}
          </A>
        ))}
      </nav>
      <A className="btn max-[1180px]:hidden" href="/contact">
        Start a project
      </A>
      <button
        className="max-[1180px]:border-gold max-[1180px]:text-f4 max-[1180px]:text-ink hidden max-[1180px]:inline-flex max-[1180px]:min-h-11 max-[1180px]:items-center max-[1180px]:rounded-full max-[1180px]:border-[1.5px] max-[1180px]:border-solid max-[1180px]:bg-white max-[1180px]:px-5 max-[1180px]:py-0 max-[1180px]:font-sans max-[1180px]:leading-[normal] max-[1180px]:font-semibold"
        id="menu"
        aria-expanded={open}
        aria-controls="nav"
        onClick={() => setOpen(!open)}
      >
        Menu
      </button>
    </header>
  );
}
