// Writes one ready HTML file for each page, so Google and AI tools can read the words without running JavaScript.
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://www.whiteinkdesignstudio.com';
const { render, allPaths, metaFor } = await import('./dist-ssr/entry-server.js');
const page = fs.readFileSync('dist/index.html', 'utf8');
const safe = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const write = (url, file, head) => {
  const [title, description] = metaFor(url);
  const html = page
    .replace(/<title>.*?<\/title>/, () => `<title>${safe(title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, (_, start) => start + safe(description))
    .replace('<!--head-->', () => head)
    .replace('<div id="root"><!--app-->', () => `<div id="root" data-page="${url}">${render(url)}`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

for (const url of allPaths)
  write(url, path.join('dist', url, 'index.html'), `<link rel="canonical" href="${SITE}${url}" />`);
write('/404', 'dist/404.html', '<meta name="robots" content="noindex" />');

const list = allPaths.map((url) => `<url><loc>${SITE}${url}</loc></url>`).join('\n');
fs.writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${list}\n</urlset>\n`);

const base = process.env.VITE_BASE || '/';
if (base !== '/') {
  const prefix = base.replace(/\/$/, '');
  const rewrite = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) rewrite(full);
      else if (/\.(html|js|css)$/.test(entry.name)) {
        const text = fs.readFileSync(full, 'utf8');
        const next = text
          .replaceAll('"/img/', `"${prefix}/img/`)
          .replaceAll("'/img/", `'${prefix}/img/`)
          .replaceAll('url(/img/', `url(${prefix}/img/`);
        if (next !== text) fs.writeFileSync(full, next);
      }
    }
  };
  rewrite('dist');
}

fs.rmSync('dist-ssr', { recursive: true });
console.log(`${allPaths.length} pages written`);
