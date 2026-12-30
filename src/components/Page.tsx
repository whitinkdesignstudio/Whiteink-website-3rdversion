import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { metaFor } from '../data/meta';

/** Wraps every page and sets its Google title and description. */
export function Page({ view, children }: { view: string; children: ReactNode }) {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, description] = metaFor(pathname);
    document.title = title;
    document.querySelector('meta[name=description]')?.setAttribute('content', description);
  }, [pathname]);
  return (
    <div data-view={view} className="on">
      {children}
    </div>
  );
}
