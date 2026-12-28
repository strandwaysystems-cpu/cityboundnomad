/*
 * The wardrobe — what's in the bag.
 *
 * The entries at the top are pieces Chandler has confirmed owning. The rest were
 * carried over from the Manus build's capsule list and are still
 * `verified: false`: the brands, prices and quantities were generated as
 * first-draft filler and were never checked against what Chandler actually
 * owns. They render nothing until confirmed. See src/data/flags.ts.
 *
 * Confirming one is a one-word edit. Correcting one is editing the object.
 */

import type { Entry, ListMeta } from './lists';

export const WARDROBE_META: ListMeta = {
  slug: 'wardrobe',
  title: 'Wardrobe',
  intro:
    "What I travel with, added one piece at a time. Functionality first, one suitcase and one backpack, a palette that works in every city. Nothing here I don't wear.",
  empty:
    'Being rebuilt from what is genuinely in the bag right now, rather than approximated. Back shortly.',
  order: ['Tops', 'Bottoms', 'Outerwear', 'Footwear', 'Luggage'],
};

export const WARDROBE: Entry[] = [
  // Confirmed by Chandler, December 2026: worn and carried in Riga. Notes
  // are Chandler's own words, lightly tidied. Model, price and time owned are
  // still to come.
  { name: 'Black hooded coat', category: 'Outerwear', detail: 'FRENN Helsinki', note: "Unique Nordic design from a local Finnish brand. Minimalistic simplicity without compromising on style. To me it has a very Finnish style.", url: null, verified: true },
  { name: 'Black trousers', category: 'Bottoms', detail: 'lululemon', note: "A great brand for versatility. You can use a lot of their pieces both on a hike and going out at night, and they're very packable.", url: null, verified: true },
  { name: 'Black Chelsea boots', category: 'Footwear', detail: 'Thursday Boots', note: "Durable, high quality and at a good price.", url: null, verified: true },
  { name: 'Black suitcase', category: 'Luggage', detail: 'LEVEL8', note: "Looks great and has great wheels, so it rolls easily and smoothly.", url: null, verified: true },
  { name: 'Backpack', category: 'Luggage', detail: 'lululemon', note: "Looks great and makes a great day pack. I have stuffed it full many times and it has held up well, especially around the zippers. That's where you can sometimes see bags start to fall apart, and it never has on this one.", url: null, verified: true },

  // Unconfirmed filler from the Manus build. Not published.
  { name: 'Merino wool crew neck', category: 'Tops', detail: 'Uniqlo · €35', note: '3× black, navy, grey', url: null, verified: false },
  { name: 'Oxford button-down', category: 'Tops', detail: 'COS · €65', note: '2× white, light blue', url: null, verified: false },
  { name: 'Merino T-shirt', category: 'Tops', detail: 'Outlier · €95', note: '2× black, charcoal', url: null, verified: false },
  { name: 'Slim chino', category: 'Bottoms', detail: 'COS · €75', note: '2× black, navy', url: null, verified: false },
  { name: 'Technical jogger', category: 'Bottoms', detail: 'Lululemon · €110', note: '1× black', url: null, verified: false },
  { name: 'Packable down jacket', category: 'Outerwear', detail: "Arc'teryx · €280", note: '1× black. The one splurge.', url: null, verified: false },
  { name: 'Merino cardigan', category: 'Outerwear', detail: 'Uniqlo · €45', note: '1× charcoal', url: null, verified: false },
  { name: 'White leather sneaker', category: 'Footwear', detail: 'Common Projects · €350', note: '1× the only pair', url: null, verified: false },
  { name: 'Merino wool socks', category: 'Footwear', detail: 'Darn Tough · €22', note: '5× black', url: null, verified: false },
  { name: 'Everyday Backpack 26L', category: 'Luggage', detail: 'Peak Design · €290', note: 'The entire wardrobe fits in this.', url: null, verified: false },
];

/** The four principles behind the wardrobe. Brand philosophy, not product claims. */
export const WARDROBE_PRINCIPLES = [
  {
    num: '01',
    title: 'Functionality first',
    body: "Every piece has to work. Not just look good. Work. If it can't be worn three different ways, it doesn't go in the bag.",
  },
  {
    num: '02',
    title: 'Monochromatic palette',
    body: 'Black, navy, grey, and off-white. The palette that works in every city, every context, every season. No decisions in the morning.',
  },
  {
    num: '03',
    title: 'One suitcase, one backpack',
    body: "The space is the design constraint. If it doesn't fit in the suitcase or the backpack, it doesn't come. This forces better decisions.",
  },
  {
    num: '04',
    title: 'Buy once, buy well',
    body: 'The Scandinavian approach to consumption. Fewer, better things. No fast fashion. No impulse purchases. Only what earns its place.',
  },
];
