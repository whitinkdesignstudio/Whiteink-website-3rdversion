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
const THUMBS = new Set([
  'blog_guide',
  'blog_app',
  'blog_brand',
  'blog_d2c',
  'blog_event',
  'blog_healthcare',
  'blog_inf',
  'blog_logo',
  'blog_pack',
  'blog_perf',
  'blog_photo',
  'blog_qc',
  'blog_seo',
  'blog_shop',
  'blog_social',
  'blog_video',
  'blog_web',
  'blog_whap-auto',
]);
const THUMB_OVERRIDE: Record<string, string> = {
  blog_app: 'blog_app_thumb.webp',
  blog_brand: 'blog_brand_thumb.webp',
  blog_d2c: 'blog_d2c_thumb.webp',
  blog_event: 'blog_event_thumb.webp',
  blog_guide: 'blog_guide_thumb.webp',
  blog_healthcare: 'blog_healthcare_thumb.webp',
  blog_logo: 'blog_logo_thumb.webp',
  blog_perf: 'performance marketing.webp',
  blog_photo: 'blog_photo_thumb.webp',
  blog_shop: 'blog_shop_thumb.webp',
  blog_social: 'blog_social_thumb.webp',
  blog_video: 'blog_video_thumb.webp',
};

export const askLine = (p: Post) => ASK[p.c];
export const postImage = (p: Post) => p.im || 'b_' + p.c;
export const postThumb = (p: Post) => {
  const im = postImage(p);
  if (THUMB_OVERRIDE[im]) return THUMB_OVERRIDE[im];
  return THUMBS.has(im) ? `${im}_thumb` : im;
};
export const POST_GROUPS = [...new Set(POSTS.map((p) => p.grp ?? ''))];
