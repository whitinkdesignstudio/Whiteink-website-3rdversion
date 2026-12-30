import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './App';
import { cleanPath } from './lib/links';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// `npm run build` writes ready HTML for each page. React joins it when it belongs to this address.
if (root.dataset.page === cleanPath(location.pathname)) hydrateRoot(root, app);
else {
  root.replaceChildren();
  createRoot(root).render(app);
}
