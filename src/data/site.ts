/*
 * Site-wide configuration. Everything that is "per-site" lives here so the
 * rest of the codebase never hardcodes a URL, a handle, or an account ID.
 */

export const SITE = {
  name: 'CityboundNomad',
  domain: 'cityboundnomad.com',
  url: 'https://cityboundnomad.com',
  title: "CityboundNomad: Places I've Been, Things I Use",
  tagline: 'A personal catalogue by Chandler',
  description:
    "A Canadian documenting European cities first-hand: the places I've been, the cafés and tours worth the time, what's in the bag, and why I travel this way. Everything here is from experience, not research.",
  author: 'Chandler',
  parentEntity: 'An entity of Strandway Systems',
  locale: 'en',
  ogImage: '/og-image.jpg?v=2',
} as const;

export const SOCIAL = {
  instagram: 'https://instagram.com/cityboundnomad',
  tiktok: 'https://tiktok.com/@cityboundnomad',
  facebook: 'https://facebook.com/cityboundnomad',
} as const;

export const CONTACT = {
  email: 'hello@cityboundnomad.com',
} as const;

/*
 * Analytics / consent. Both are gated behind public/consent.js and stay off
 * until the visitor opts in. Empty values disable the corresponding script, so
 * the site is compliant before these are filled in.
 * See docs/analytics-privacy-standard.md in strandway-ventures.
 */
export const ANALYTICS = {
  gaId: '',
  crazyEggSrc: '',
  /* Plausible runs for every visitor, outside the consent gate, because it is
     cookieless: it stores nothing on the device and reads nothing from it, so
     it does not trigger the ePrivacy consent requirement that GA does. This is
     a deliberate departure from analytics-privacy-standard.md, which assumes a
     GA-shaped tool. The cookie and privacy policies describe it as it is. */
  plausibleSrc: 'https://plausible.io/js/pa-OEjwVouxfvdyZvJ9oikFn.js',
  searchConsoleVerification: 'O6YoGAwfwusHOCZG1KQ-s9l4I4zSq_515shWQY1XQoI',
} as const;

/*
 * Which affiliate programme is used for what.
 *
 * Writing this down because mixing them up is easy and fails quietly: a link
 * sent through the wrong programme, or sent untagged, still works for the
 * visitor and simply earns nothing, so nobody notices.
 *
 *   Tours   GetYourGuide, partner M0TZRO3.
 *   Stays   Stay22, partner `strandwayventures`. See src/data/stays.ts.
 *
 * Travelpayouts is NOT a booking network for this site. The row on /links is a
 * referral link for joining Travelpayouts itself, which is a different thing
 * from booking a tour or a room through it. Do not reach for it when adding a
 * tour or a stay.
 *
 * Both programmes build their links in their own dashboard. Paste the finished
 * link in whole rather than assembling one by hand: the builders already carry
 * the partner ID, and a hand-built URL is how an untagged link gets shipped.
 * The ID below is here to check a pasted link against, not to concatenate.
 */
export const AFFILIATES = {
  getYourGuidePartnerId: 'M0TZRO3',
  stay22Partner: 'strandwayventures',
} as const;

export const NAV = [
  { label: 'Places', href: '/places' },
  { label: 'Things', href: '/things' },
  { label: 'Notes', href: '/notes' },
  { label: 'About', href: '/about' },
] as const;

export const LEGAL_NAV = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Cookie Policy', href: '/cookie-policy' },
  { label: 'Affiliate Disclosure', href: '/affiliate-disclosure' },
] as const;

/*
 * The four things the site is. Used on the homepage and in the footer.
 * Deliberately plain: this is a catalogue of one person's experience, not a
 * content brand with pillars.
 */
export const SECTIONS = [
  {
    label: 'Places',
    href: '/places',
    tagline: "Every city I've been to, and what I did there.",
    description:
      'Cities, what they cost, where I slept, the cafés I kept going back to, and the tours that were worth the day. Grouped by the trip they belong to.',
  },
  {
    label: 'Things',
    href: '/things',
    tagline: 'What I own, what I use, what I travel with.',
    description:
      "The wardrobe that fits in a suitcase and a backpack, the hair and skin routine, the gear. Nothing listed that isn't actually in use.",
  },
  {
    label: 'Notes',
    href: '/notes',
    tagline: 'Why I do it this way.',
    description:
      'The origin story, the trip timeline, and the thinking behind travelling light and staying longer. Written when there is something to say, not on a schedule.',
  },
] as const;
