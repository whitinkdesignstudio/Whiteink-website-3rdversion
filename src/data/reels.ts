import { type Reel } from '../types';
/** Address of a reel on Instagram. */
export const reelUrl = (r: Reel) => `https://www.instagram.com/reel/${r[5]}/`;
