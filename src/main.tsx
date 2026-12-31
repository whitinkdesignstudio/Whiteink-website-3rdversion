import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { cleanPath } from './lib/links';
import './index.css';

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
const routePath = cleanPath(
  base && location.pathname.startsWith(base)
    ? location.pathname.slice(base.length) || '/'
    : location.pathname,
);

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// `npm run build` writes ready HTML for each page. React joins it when it belongs to this address.
if (root.dataset.page === routePath) hydrateRoot(root, app);
else {
  root.replaceChildren();
  createRoot(root).render(app);
}
