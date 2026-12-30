import { cleanPath, clientPath, postPath, servicePath } from '../lib/links';
import { type Pair } from '../types';
import { CLIENTS } from './clients';
import { POSTS } from './posts';
import { SERVICES } from './services';
const PAGES: Record<string, Pair> = {
  '/work': [
    'Our Work: Websites, Branding, Shoots & Reels | White Ink',
    'Websites, logos, packaging, product shoots, reels and events by White Ink, a creative marketing agency in Ahmedabad.',
  ],
  '/reviews': [
    'White Ink Reviews: What Our Clients Say | Ahmedabad',
    'Video reviews and Google reviews from White Ink clients in healthcare, travel, packaging and more.',
  ],
  '/': [
    'Creative & Digital Marketing Agency in Ahmedabad | White Ink',
    "White Ink is a creative marketing agency in Ahmedabad for branding, websites, D2C and performance marketing. 200+ brands served since 2018. Let's ink it!",
  ],
  '/services': [
    '100+ Branding & Marketing Services | White Ink Ahmedabad',
    'Branding, websites, Meta and Google ads, SEO, packaging, shoots and events. See 100+ marketing services from one Ahmedabad team and pick what you need.',
  ],
  '/clients': [
    'Our Clients: Healthcare, D2C, Jewellery & More | White Ink',
    'See the brands White Ink works with, sorted by industry.',
  ],
  '/about': [
    'About White Ink | Marketing Agency in Ahmedabad Since 2018',
    'Meet the 16 people behind White Ink, a creative marketing agency in Mithakhali, Ahmedabad.',
  ],
  '/contact': [
    'Contact White Ink | Marketing Agency, Mithakhali Ahmedabad',
    'Call or WhatsApp +91 81605 11477, or visit 302, 6th Avenue, Mithakhali, Ahmedabad 380009. Open Monday to Saturday, 10 am to 7 pm.',
  ],
  '/blog': [
    'Marketing Blog: Branding, SEO, Ads, Websites | White Ink Ahmedabad',
    'Plain guides on logo design, websites, SEO, AEO and GEO, performance marketing, healthcare, packaging, shoots and events from an Ahmedabad studio.',
  ],
};
PAGES['/privacy-policy'] = [
  'Privacy policy | White Ink',
  'Privacy policy of White Ink Design Studio, Ahmedabad.',
];
PAGES['/terms-and-conditions'] = [
  'Terms and conditions | White Ink',
  'Terms and conditions of White Ink Design Studio, Ahmedabad.',
];
for (const x of CLIENTS) PAGES[clientPath(x.id)] = [x.mt, x.md];
for (const x of SERVICES) PAGES[servicePath(x.id)] = [x.mt, x.md];
for (const x of POSTS) PAGES[postPath(x.id)] = [x.mt, x.md];

/** Google title and description of a page. */
export const metaFor = (path: string): Pair => PAGES[cleanPath(path)] ?? PAGES['/'];
/** Every page address. Used to build one HTML file for each page. */
export const allPaths = Object.keys(PAGES);
