# Artifact 3: final White Ink website

React 19 + TypeScript + Tailwind CSS v4 (Vite).

The version that is live now: 52 client pages, 27 service pages, 18 blog articles and the new design.

## Start
1. Install Node.js 22 or newer.
2. `npm install`
3. `npm run dev` and open the address it shows.

`npm run build` makes the `dist` folder. Upload that folder to your host (Vercel, Netlify or your own server).

## Where things are
- `src/pages`: one file for each kind of page
- `src/components`: pieces used on many pages
- `src/data`: all words, lists and links. Change text here. Blog articles are in `src/data/posts`
- `src/index.css`: colours, fonts and sizes as Tailwind tokens (`text-gold`, `bg-cream`, `text-f2`, `px-gutter`)
- `src/styles/components.css`: shared pieces, swipe rows, hover and scroll movements that are not easy to read as Tailwind classes
- `src/styles/animations.css`: keyframes
- `src/lib/logoScene.ts`: the 3D logo (three.js)
- `public/img`: all pictures
- `3d-logo`: the logo as a 3D model file. The site does not need it

## Good to know
- Every page has its own address, for example `/clients/vioniq`. Google can read each one, because the build writes a ready HTML file for every page.
- The contact form does not save anything. It opens WhatsApp with the message.
- Words between *stars* in a heading turn gold.
- Empty places say "Coming soon". Add the picture name in `src/data/site.ts`, or set `SHOW_EMPTY` to false to hide them on the Work page.
