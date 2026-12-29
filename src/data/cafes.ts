/*
 * Cafés, bars and places to eat — by city.
 *
 * Mostly empty on purpose: these have to come from Chandler, because the whole
 * value of the list is that every entry is somewhere he actually sat. Inventing
 * plausible cafés for cities he's visited would be the exact thing this site
 * exists not to do.
 *
 * Every entry below is real. Butterfly Lounge comes out of the Tallinn origin
 * story; the ones without a `note` are places Chandler named from memory, with
 * the address looked up. Their notes are his to write.
 *
 * To add one, copy the object and fill it in. `city` must match a city name in
 * src/data/cities.ts exactly, which is what makes it show up on that city's
 * page as well as here.
 */

import type { Entry, ListMeta } from './lists';

export const CAFES_META: ListMeta = {
  slug: 'cafes',
  title: 'Cafés & Bars',
  intro:
    'Places I actually sat in, drank in, or kept going back to. One entry per place, no rankings, and nothing here from a list someone else wrote.',
  empty:
    'This list is being written from memory and camera roll, city by city. It fills up as I get to each one.',
  order: ['Coffee', 'Bars', 'Food'],
};

export const CAFES: Entry[] = [
  {
    name: 'Mokka Kaffi',
    category: 'Coffee',
    city: 'Reykjavik',
    detail: 'Skólavörðustígur 3a',
    url: 'https://www.mokka.is',
    verified: true,
  },
  {
    name: 'Habits Coffee House',
    category: 'Coffee',
    city: 'Kaunas',
    detail: 'Laisvės alėja 30',
    url: null,
    verified: true,
  },
  {
    name: 'H A N S Coffee',
    category: 'Coffee',
    city: 'Copenhagen',
    detail: 'Boldhusgade 6',
    url: 'https://www.instagram.com/hanscoffeecph',
    verified: true,
  },
  {
    name: 'Aloha Cafe',
    category: 'Coffee',
    city: 'Pärnu',
    note: 'My favourite spot in the world: sitting on top of the cafe, overlooking Pärnu Beach and beyond to the Baltic Sea.',
    detail: 'Ranna puiestee 9, on the beach',
    since: 'May 2022',
    url: null,
    verified: true,
  },
  {
    name: 'Kaffi Loki',
    category: 'Food',
    city: 'Reykjavik',
    detail: 'Lokastígur 28',
    url: 'https://www.loki.is',
    verified: true,
  },
  {
    name: 'Butterfly Lounge',
    category: 'Bars',
    city: 'Tallinn',
    note: "Became the regular stop during the month on Narva maantee. It's where I met the group of people that ended the night at someone's apartment at 7am, the night that made the whole trip make sense.",
    since: 'May 2022',
    url: null,
    verified: true,
  },
];
