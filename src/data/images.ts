/*
 * Every image reference on the site, in one file.
 *
 * ⚠️  These CloudFront URLs are Manus's asset CDN, inherited from the previous
 * build. They render today but they are NOT under our control and can vanish
 * without notice. Before this site is treated as permanent, download each one,
 * convert to .webp, drop it in `public/images/`, and change the value here to
 * the local path — that is the only edit required, nothing else imports these
 * URLs directly.
 *
 * `null` means the original asset did not survive the Manus export (it lived at
 * a `/manus-storage/...` path that only resolved inside Manus's runtime). Every
 * component treats a null image as "render without media", so the layout stays
 * intact — but these are the photos worth restoring first. See CONTENT-TODO.md.
 */

const CDN = 'https://d2xsxph8kpxj0f.cloudfront.net/310519663417824304/F7b6SFnWCLwyMjqYJ7ubHh';

export const IMAGES = {
  /** Strandvägen waterfront, Stockholm — homepage hero */
  hero: `${CDN}/IMG_1068_6e0e777a.jpeg`,
  /** Travel pillar */
  travel: `${CDN}/IMG_8108_df1be0e7.jpeg`,
  /** All-black travel outfit — Style pillar */
  style: `${CDN}/IMG_7866_4114edb3.png`,
  /** Chandler in a European cafe — The Journey pillar */
  journey: `${CDN}/IMG_0943_a7de6966.png`,
  parnu: `${CDN}/parnu-dusk_7e356beb.jpeg`,

  /* Chandler's own, imported by tools/import-photos.mjs and served from this
     origin rather than a CDN we do not control. */
  tallinn: '/images/places/tallinn/tallinn-01.webp',
  /** Strandvägen and the Strömma boats, from the water */
  stockholm: '/images/places/stockholm/stockholm-01.webp',
  /** Uspenski Cathedral. Was on the Stockholm card by mistake until 2026-12-29 */
  helsinki: '/images/places/helsinki/helsinki-01.webp',
  /** Old town street. Was on the Reykjavik card by mistake until 2026-12-29 */
  vilnius: '/images/places/vilnius/vilnius-01.webp',

  /* Stock stand-ins from the original seed — replace with Chandler's own shots */
  copenhagen: 'https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=900&h=600&fit=crop&auto=format',

  /* Chandler's own, imported by tools/import-photos.mjs */
  tartuPortrait: '/images/places/tartu/tartu-01.webp',

  /* Lost in the Manus export */
  londonTowerBridge: null,

  /* Taken down 2026-12-29 because they showed somewhere else: the Reykjavik one
     was Vilnius (now on that card), and the Chania one was a stock photo of Santorini. Waiting for the right photos. */
  reykjavik: null,
  chania: null,
} as const;

export type ImageRef = string | null;
