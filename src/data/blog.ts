import { type Post } from '../types';
import { POSTS } from './posts';
const ASK: Record<string, string> = {
  guide: 'Want a second opinion on your plan?',
  web: 'Planning a new website?',
  perf: 'Are your ads losing money?',
  brand: 'Starting or changing a brand?',
  social: 'Need more DMs from Instagram?',
  d2c: 'Building a product brand?',
  logo: 'Need a logo people remember?',
  seo: 'Want to be found on Google?',
  health: 'Growing a clinic or a hospital?',
  pack: 'Launching a new pack?',
  shop: 'Building an online store?',
  app: 'Planning an app, portal or CRM?',
  wa: 'Losing leads on WhatsApp?',
  inf: 'Looking for the right creators?',
  qc: 'Going on quick commerce?',
  photo: 'Planning a product shoot?',
  video: 'Need a reel, podcast or ad film?',
  event: 'Planning a garba, launch or stall?',
};
export const askLine = (p: Post) => ASK[p.c];
export const postImage = (p: Post) => p.im || 'b_' + p.c;
export const POST_GROUPS = [...new Set(POSTS.map((p) => p.grp ?? ''))];
