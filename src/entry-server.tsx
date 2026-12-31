import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { App } from './App';

export { allPaths, metaFor } from './data/meta';

const base = process.env.VITE_BASE || '/';
const prefix = base.replace(/\/$/, '');

export const render = (path: string) =>
  renderToString(
    <StaticRouter basename={base} location={`${prefix}${path}`}>
      <App />
    </StaticRouter>,
  );
