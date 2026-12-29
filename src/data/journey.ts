/*
 * Pillar 03 — Lifestyle Freedom / The Journey.
 *
 * The timeline below is the real one, assembled from the authenticity-pass
 * seeds: Tallinn May 2022, Iceland September 2022, then the 2023, 2024 and 2025
 * trips. The first-draft seed also contained a contradictory timeline (a
 * one-way flight out of Halifax in September 2022, subscriber-count milestones,
 * a brand partnership) which the authenticity pass replaced — none of it is
 * carried over here, because it describes a different, invented history.
 *
 * The origin-story essay is the one piece of long-form that was actually
 * written, so it is published and has a page at /the-journey/tallinn-may-2022.
 * The other five essays are titles and excerpts with no body behind them.
 *
 * Essay body formatting (rendered by src/pages/notes/[slug].astro):
 *   - a block starting with "## " is a subheading
 *   - [text](https://...) is a link (affiliate links get rel="sponsored")
 */

export interface Milestone {
  date: string;
  label: string;
}

export const MILESTONES: Milestone[] = [
  {
    date: 'May 2022',
    label: 'Booked a one-month Airbnb on Narva maantee, Tallinn. First solo trip.',
  },
  {
    date: 'May 2022',
    label:
      'Met strangers at the Butterfly Lounge. Ended up at an apartment party at 7am. Walked home at 8am. Realised this was the life.',
  },
  {
    date: 'September 2022',
    label:
      'Reykjavik, Iceland. Hi Loft Hostel, south coast day trips, and a nightlife scene that proved the people are as wild as the landscape.',
  },
  {
    date: '2023',
    label:
      'A four-month, 21-city run across Europe: London, Prague, Budapest, Belgrade, Sofia, Crete, the Greek islands, the Baltics, Finland, and up through Sweden to Stockholm. The trip that turned travel from a passion into a practice.',
  },
  {
    date: '2024',
    label:
      'Lisbon, Lagos, and Sevilla with a friend. The first trip with company, and proof that the right travel partner changes everything.',
  },
  {
    date: '2025',
    label:
      'Copenhagen, Gothenburg, Jönköping, Stockholm. A return to Scandinavia, the region that started the style obsession.',
  },
];

export type EssayType = 'origin_story' | 'systems' | 'philosophy' | 'honest_notes' | 'update';

export const ESSAY_TYPE_LABELS: Record<EssayType, string> = {
  origin_story: 'Origin Story',
  systems: 'Systems',
  philosophy: 'Philosophy',
  honest_notes: 'Honest Notes',
  update: 'Update',
};

export interface EssayImage {
  src: string;
  /** Optional narrower copy, used on small screens */
  small?: { src: string; width: number };
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export interface Essay {
  title: string;
  slug: string;
  type: EssayType;
  excerpt: string;
  /** Paragraphs, or a row of one or more images. Empty means the essay has a
      title but was never written. */
  body: (string | EssayImage[])[];
  /** Matches a name in cities.ts. Lists the note on that city's page too. */
  city?: string;
  date: string;
  readTime: string;
  verified: boolean;
}

export const ESSAYS: Essay[] = [
  {
    title: 'The Curonian Spit by Bike, from Klaipėda',
    slug: 'curonian-spit-by-bike',
    type: 'honest_notes',
    city: 'Klaipeda',
    excerpt:
      'A bike from the hostel, a short ferry from Klaipėda, and underrated Baltic beaches. How to get over to the Curonian Spit, and how far the cycle path goes.',
    body: [
      'What I remember most about cycling on the Curonian Spit is how underrated Baltic beaches are.',
      'The spit is a long, thin strip of sand dunes and pine forest, with the Baltic Sea on one side and a lagoon on the other. It starts just across the water from Klaipėda, in Lithuania. I went in 2023.',
      '## Getting a bike',
      'I rented mine from the hostel I was staying at, Klaipėda Hostel. I don\'t remember the exact cost, but it was not expensive. Ask them what it costs now.',
      '## Getting across',
      'The Old Ferry Terminal in the city centre takes passengers and bicycles over to Smiltynė, on the spit. Ferries go every 30 minutes in the warmer season and every hour in the colder season. That comes from [Klaipėda\'s tourism site](https://klaipedon.lt/en/transport/ferry-to-smiltyne/), checked in December 2026.',
      '## How far you can go',
      'I don\'t remember how far I rode, so here is the path itself. It runs 52 km from Smiltynė to Nida. It is mostly flat, and most of it is separate from other traffic. The renovation was finished in 2024, after my trip.',
      'Juodkrantė is the first village, 21 km from Klaipėda. Pervalka is another 16.5 km, past the grey dunes of the Nagliai Nature Reserve. The distances are from [EuroVelo](https://en.eurovelo.com/news/2026-05-21_the-curonian-spit-a-coastal-route-of-wildlife-and-culture), checked in December 2026.',
      'You don\'t have to do all of it. Remember that you need to get back to the ferry too.',
    ],
    date: 'December 2026',
    readTime: '1 min',
    verified: true,
  },
  {
    title: 'One Day in Helsinki: Suomenlinna and Löyly Sauna',
    slug: 'one-day-in-helsinki',
    type: 'honest_notes',
    city: 'Helsinki',
    excerpt:
      'Coffee, the cathedral, a boat to a sea fortress, then a sauna by the water. How I would spend one day in Helsinki, with what the ferry and the sauna cost.',
    body: [
      'If you have one day in Helsinki, this is the order I would do it in: coffee, the cathedral, a boat out to the sea fortress for the afternoon, and a sauna before the evening.',
      [
        { src: '/images/notes/helsinki-day/suomenlinna.webp', width: 739, height: 1313, alt: 'Chandler in a black coat on the grass inside the stone walls of Suomenlinna', caption: 'Suomenlinna' },
      ],
      '## Morning: coffee and the cathedral',
      'Start the day with a cup of coffee at one of Helsinki\'s many cafes. Then make your way to Helsinki Cathedral, and take in the sights of the city on the way.',
      '## Afternoon: the boat to Suomenlinna',
      'Market Square is not far from the cathedral. Grab a bite there while you wait for the boat, then take it out to Suomenlinna, the island fortress, and explore it for the afternoon.',
      'The public ferry leaves from the eastern side of Market Square and takes about 15 minutes. It runs all year. A normal AB ticket covers it, €3.30 for an adult and valid for 90 minutes. That comes from [HSL, the Helsinki transport authority](https://www.hsl.fi/en/travelling/visitors/suomenlinna), checked in December 2026.',
      [
        { src: '/images/notes/helsinki-day/waterfront.webp', width: 1200, height: 1200, alt: 'Chandler sitting on a granite wall by the water in Helsinki under a grey sky', caption: 'By the water in Helsinki' },
        { src: '/images/notes/helsinki-day/shore.webp', width: 720, height: 720, alt: 'A curved gravel path and low granite wall in Helsinki, with a church spire behind the trees' },
      ],
      '## Evening: Löyly',
      'Back on the mainland, go to Löyly, relax in the sauna and get ready to go out for the evening. I had a really awesome sauna experience there, and what I remember most is how great I felt walking away from it afterwards. If you have never been to a sauna before, this is the place to go.',
      'It is a public sauna, so you need a swimsuit. You can get into the Gulf of Finland straight from it. A two-hour visit is €29 with a towel included, and booking ahead is recommended. Those details are from [Löyly\'s own page](https://www.loylyhelsinki.fi/en/public-sauna), checked in December 2026.',
    ],
    date: 'December 2026',
    readTime: '2 min',
    verified: true,
  },
  {
    title: 'Chania: Walk Out to the Lighthouse at Sunset',
    slug: 'chania-lighthouse-sunset',
    type: 'honest_notes',
    city: 'Chania',
    excerpt:
      'The best free thing to do in Chania, Crete: walk out to the lighthouse while the sun is setting, and bring something to drink.',
    body: [
      'The best free thing to do in Chania is to walk out to the lighthouse while the sun is setting.',
      [
        { src: '/images/notes/chania-lighthouse/lighthouse.webp', width: 1200, height: 1500, alt: 'Chandler stepping between stone bollards on the Chania waterfront, with the lighthouse across the water', caption: 'The lighthouse' },
      ],
      'I highly recommend taking a bottle of wine or a few beers, sitting out there and watching the sunset.',
      [
        { src: '/images/notes/chania-lighthouse/walk.webp', width: 1200, height: 1500, alt: 'Chandler walking along a stone wall in warm evening light, with the harbour behind', caption: 'On the way out' },
        { src: '/images/notes/chania-lighthouse/breakwater.webp', width: 1200, height: 1500, alt: 'Chandler standing on the breakwater beside a bank of rocks, with the sea and hills behind', caption: 'On the breakwater' },
      ],
      '## Where I stayed',
      'I stayed in two hostels in Chania, Cocoon City Hostel and Kumba Hostel. I preferred Cocoon, which was one of my best hostel experiences.',
      '## One more thing',
      'It\'s pronounced Hania. I still call it Chania.',
    ],
    date: 'December 2026',
    readTime: '1 min',
    verified: true,
  },
  {
    title: 'Pärnu: I Booked One Night and Stayed Another Day',
    slug: 'parnu-one-more-day',
    type: 'honest_notes',
    city: 'Pärnu',
    excerpt:
      'Estonia\'s summer capital was one of the biggest surprises of my time in Estonia. One walk down to the beach was enough to change the plan.',
    body: [
      'Pärnu, the summer capital of Estonia, was one of the biggest surprises from my time there. I had only booked one night. After walking around and going down to the beach, I had to stay for another day.',
      [
        { src: '/images/notes/parnu-extra-day/boardwalk.webp', width: 1200, height: 1500, alt: 'Chandler walking along a wooden boardwalk over pale sand at Pärnu Beach', caption: 'Pärnu Beach, on a later trip' },
      ],
      '## My favourite spot',
      'My favourite spot in the world is on top of the Aloha Cafe, looking over Pärnu Beach and out to the Baltic Sea. I still can\'t get over how peaceful it felt.',
      [
        { src: '/images/notes/parnu-extra-day/aloha.webp', width: 1200, height: 1500, alt: 'Chandler with a drink on the white terrace of the Aloha Cafe, with the beach and sea behind', caption: 'On top of the Aloha Cafe, May 2022' },
      ],
      '## Where I stayed',
      'In 2022 I stayed at the Estonia Resort Hotel & Spa. When I came back in 2023, I stayed in an Airbnb.',
      '## Next time',
      'I can only imagine how fun this place would be during midsummer.',
      'Greece may have the islands, but Pärnu has the best beach around.',
    ],
    date: 'December 2026',
    readTime: '1 min',
    verified: true,
  },
  {
    title: 'Hellasgården Sauna: A Cold Lake Dip Outside Stockholm',
    slug: 'hellasgarden-sauna-cold-lake',
    type: 'honest_notes',
    city: 'Stockholm',
    excerpt:
      'Ten minutes in the sauna, thirty seconds in a cold lake, three times over. My best sauna so far, in March 2025, with how to get there from Stockholm, what it costs and what to bring.',
    body: [
      'Sauna first, then straight into the lake. This was a Saturday in the middle of March 2025, at Hellasgården, just outside Stockholm. I\'m not exactly a first timer, but it was my best experience in saunas so far.',
      [
        { src: '/images/notes/hellasgarden-sauna/lake.webp', width: 1080, height: 810, alt: 'Chandler smiling in the dark water of Källtorpssjön, beside the ladder of a wooden jetty', caption: 'In the lake, Källtorpssjön, 17:06' },
      ],
      '## How it works',
      'You spend about 10 minutes in the sauna, then walk outside and over to the lake and dip into the water. You repeat this 3 times.',
      'I stayed in the lake for thirty seconds, and I remember my midsection feeling numb. It was about 1 or 2 degrees Celsius outside, but as soon as I got out of the water I did not feel cold at all, even with only swim shorts on.',
      'You leave the sauna feeling clean, refreshed and really good, to a point that is hard to explain. After all this you are completely prepared for whatever is next in the day, whether that is going out for drinks or just going to sleep.',
      '## A few notes from me',
      'Drink lots of water, because you sweat a lot. Shower before and after. Sit on your towel in the sauna.',
      'It\'s normal to be completely nude in the sauna, even with others there, but have something to wear when you go outside to the lake. That is also why there are no photos of the sauna here.',
      '## Getting there',
      'You do not need a car. From T-Centralen, take the red or green metro line two stops to Slussen, then bus 401 to the stop called Hellasgården. Tap your phone on the metro, then tap it again on the bus. It carries on with the same 75-minute ticket.',
      'I was on the bus at 16:27, on foot at 16:32, and in the lake at 17:06.',
      [
        { src: '/images/notes/hellasgarden-sauna/bus.webp', width: 1200, height: 1500, alt: 'View through the front window of a Stockholm bus, with a ticket reader and yellow handrail', caption: 'On the bus, 16:27' },
        { src: '/images/notes/hellasgarden-sauna/walk.webp', width: 1200, height: 1500, alt: 'A paved path beside a road under a pale evening sky, with bare trees ahead', caption: 'Walking from the bus, 16:32' },
      ],
      '## Booking, prices and rules',
      'These details come from [Hellasgården\'s sauna page](https://hellasgarden.se/en/aktiviteter/bastu/), checked in December 2026. Look there again before you set off, because hours change on some weekends and in summer.',
      'Booking: you book a start time online and get up to 90 minutes. On weekends the first start is 9:15 and the last is 16:15.',
      'Price: 180 kr on weekends and from 13:00 on Fridays. Weekdays are cheaper, from 110 kr in the daytime. Renting a towel is another 80 kr, so bring your own.',
      'Swimwear: wear it on the terrace and the jetty, where being nude is not allowed. Anything you have worn in the lake cannot go back into the sauna.',
      'Who goes where: women have their own sauna. From Monday to Wednesday they can use the men\'s sauna too.',
      'On the jetty: it can be slippery, and diving is not allowed. Use the ladder.',
      '## The next day',
      'I came back the next morning and walked from the same lake to the train at Solsidan. That one has its own note: [Hellasgården to Solsidan, an 11 km hike](/notes/hellasgarden-to-solsidan-hike).',
    ],
    date: 'December 2026',
    readTime: '3 min',
    verified: true,
  },
  {
    title: 'Hellasgården to Solsidan: An 11 km Hike Outside Stockholm',
    slug: 'hellasgarden-to-solsidan-hike',
    type: 'honest_notes',
    city: 'Stockholm',
    excerpt:
      'The Green Trail from the lake at Hellasgården to the train at Solsidan. About 11 km of pine ridge, boardwalk and lakeshore, walked in March 2025, with a map of the route.',
    body: [
      'The day after [the sauna and the cold lake at Hellasgården](/notes/hellasgarden-sauna-cold-lake), I went back and walked from there to Solsidan, out in Saltsjöbaden. The route is called Gröna spåret, the Green Trail. It is marked with green paint on the trees, and it comes to about 11 km including the last stretch to the station.',
      [
        {
          src: '/images/notes/hellasgarden-solsidan/map.webp',
          small: { src: '/images/notes/hellasgarden-solsidan/map-1200.webp', width: 1200 },
          width: 2400,
          height: 1600,
          alt: 'Map of the hike from Hellasgården, around the north of Källtorpssjön and through Erstavik, to Solsidan station',
          caption: 'The route, with the times and places my photos and videos were taken. Open the map to see it full size. Map data © OpenStreetMap contributors.',
        },
      ],
      '## The first half: lake and pine ridge',
      'The trail starts at Hellasgården and goes around the north side of Källtorpssjön. I was at the lakeshore at 11:46. By 12:55 the path had climbed onto bare rock between pines, about 4 km in.',
      [
        { src: '/images/notes/hellasgarden-solsidan/lake.webp', width: 1200, height: 1500, alt: 'A pine on the shore of Källtorpssjön under a blue sky, with two long shadows on the grass', caption: 'Källtorpssjön, 11:46' },
        { src: '/images/notes/hellasgarden-solsidan/ridge.webp', width: 1200, height: 1500, alt: 'Bare rock and tree roots on a pine ridge, with a green trail mark painted on a trunk', caption: 'The ridge, 12:55. The green mark is on the trunk to the right.' },
      ],
      '## The second half: forest road, boardwalk, water',
      'After the ridge it drops to a forest road, then a boardwalk over boggy ground. There was still snow beside the planks in the middle of March. The path gets rocky again before it reaches Lundsjön-Dammsjön, the last lake before Solsidan. Just after the lake, the Green Trail shares its path with the Blue Trail for about half a kilometre, so keep following the green marks where they split.',
      [
        { src: '/images/notes/hellasgarden-solsidan/board.webp', width: 1200, height: 1500, alt: 'A narrow wooden boardwalk curving through boggy ground with patches of snow', caption: 'The boardwalk, 13:33' },
        { src: '/images/notes/hellasgarden-solsidan/lundsjon.webp', width: 1200, height: 1500, alt: 'A still, dark lake seen from a rock slab with a little snow on it', caption: 'Lundsjön-Dammsjön, 14:37' },
      ],
      'I walked into Solsidan at 15:12. That is just under three and a half hours from the first lake, stops included.',
      '## Getting there and back',
      'From T-Centralen, take the metro two stops to Slussen and change to bus 401 to Hellasgården. The hike ends at Solsidan station, on the Saltsjöbanan line. Trains there do not run all the way into Slussen while it is being rebuilt, and buses cover the gap, so check the SL app before you set off.',
      'If you want to follow the same line, [download the route as a GPX file](/downloads/hellasgarden-to-solsidan.gpx) and open it in your hiking app.',
    ],
    date: 'December 2026',
    readTime: '2 min',
    verified: true,
  },
  {
    title: "Solo Travel in Europe: 6 Things I Wish I'd Done Differently",
    slug: 'solo-travel-europe-lessons',
    type: 'honest_notes',
    excerpt:
      "I've traveled solo through more than 20 countries in Europe. These are the six lessons I wish I'd known at the start: pacing, where to stay, public transport, tours, meeting people, and booking smarter.",
    body: [
      "Disclosure: some links in this post are affiliate links. If you book through them, I may earn a small commission at no extra cost to you. It helps keep CityboundNomad running.",
      "I've traveled solo through more than 20 countries in Europe. I've slept in packed hostel dorms and quiet city apartments, caught early trains and missed a few, and made friends in places I never expected to visit. Looking back, I'd do some things differently. Whether this is your first solo trip or your fifteenth, I hope these save you some money, some stress, and a few regrets.",
      "## 1. Don't move too fast",
      "My biggest early mistake was rushing. I booked everything far ahead, so I had to leave places I loved and stay longer in places I didn't. My advice: don't book anything more than about a week ahead. You keep the freedom to stay when it feels right and move on when it doesn't.",
      "And mix up where you stay. Switching between hostels, hotels and private stays keeps the trip affordable and comfortable, and helps you avoid burning out.",
      "## 2. Balance social time and alone time",
      "Solo travel can get lonely if you only stay in hotels and apartments, and hostels can be overwhelming every single night. A budget tip that solves both: in expensive countries like Switzerland, Norway or the UK, choose hostels. You save a lot and meet people easily. In cheaper countries like the Balkans or parts of Eastern Europe, book a private stay. Your own space is affordable there, and it's a good chance to rest.",
      "## 3. Learn to use public transportation",
      "Public transport in a foreign country can feel intimidating, but once I got confident with it, my travels opened up. It's far cheaper than Uber or taxis, you see neighborhoods you'd never notice from a car, and day trips and small towns suddenly become easy. Start small, like the airport to the city centre, and let Google Maps or Citymapper do the routing.",
      "## 4. Still do tours and experiences",
      "This is one of my biggest regrets. After leaving a city, I'd browse [GetYourGuide](https://gyg.me/hsbxX9Oq) and find amazing tours I had completely missed. Food tours, day trips, boat rides and local workshops can show you a city in ways you'd never manage alone, and they're an easy way to meet people.",
      "Before you arrive anywhere, give [GetYourGuide](https://gyg.me/hsbxX9Oq) a browse for your destination. There's often something great waiting for you.",
      "## 5. Meet locals by starting with other travelers",
      "Meeting locals comes much easier once you're part of a group of travelers. Groups go out more, get invited to more things, and feel more confident starting conversations. The easiest way to find your group is traveler group chats. The most consistent one I've found is the Hostelworld app's chat feature, where you can join chats with other travelers in the same city. You can often use it even if you're in a hotel or apartment, as long as you have a booking through the app.",
      "## 6. Skip Airbnb and pick one booking platform",
      "I'd recommend against Airbnb most of the time. Many of the same apartments are listed on [Booking.com](https://booking.stay22.com/strandwayventures/iUvaeub9gE), [Expedia](https://expedia.stay22.com/strandwayventures/UAGsHDrlyW) and Trip.com, often with lower fees. Choose one platform and book most of your stays through it so the loyalty points and perks add up.",
      "Loyalty hack: if your chosen platform also lists hostels, book your hostels there too. Hostel nights are cheap, so it's an inexpensive way to climb to a higher loyalty tier. With Expedia's One Key program, for example, each night counts toward your tier, including cheap hostel nights.",
      "My ideal setup is Hostelworld for group chats and the best range of hostels, plus one main platform like [Booking.com](https://booking.stay22.com/strandwayventures/iUvaeub9gE) or [Expedia](https://expedia.stay22.com/strandwayventures/UAGsHDrlyW) for everything else.",
      "## Final thoughts",
      "Solo travel in Europe is one of the best things I've ever done, and every one of these lessons came from experience. Slow down, stay flexible, get comfortable with local transport, say yes to experiences, and find your people along the way. Have you traveled solo in Europe? I'd love to hear what you'd do differently.",
      "Ready to plan? Find tours on [GetYourGuide](https://gyg.me/hsbxX9Oq), or search stays on [Booking.com](https://booking.stay22.com/strandwayventures/iUvaeub9gE) and [Expedia](https://expedia.stay22.com/strandwayventures/UAGsHDrlyW).",
    ],
    date: 'December 2026',
    readTime: '6 min',
    verified: true,
  },
  {
    title: 'Tallinn, May 2022: Where It Started',
    slug: 'tallinn-may-2022',
    type: 'origin_story',
    excerpt:
      "I booked the Airbnb on a Tuesday. One month, Narva maantee, Tallinn, Estonia. I had always known I wanted to travel, but it was May 2022 when I found out that travel wasn't just something I wanted to do. It was something I needed to do.",
    body: [
      "I booked the Airbnb on a Tuesday. One month, Narva maantee, Tallinn, Estonia. I had always known I wanted to travel: that vague, persistent feeling that the life I was living wasn't quite the right shape. But it was May 2022 when I found out that travel wasn't just something I wanted to do. It was something I needed to do.",
      'The apartment was on a long, straight road that runs east from the old town. Nothing glamorous about the street itself: tram lines, Soviet-era blocks, a few cafes. But it was mine for a month, and that felt like everything.',
      "I didn't have a plan. I walked. I found the old town, which is one of the best-preserved medieval centres in Europe and somehow still feels lived-in rather than museumified. I found the Butterfly Lounge, which became a regular stop. I found that I was capable of walking into a room full of strangers and starting a conversation, something I hadn't been entirely sure about before I left.",
      "One night I met a group of people at the Butterfly Lounge. We ended up at someone's apartment. I walked home at 8am as the city was waking up, and I remember thinking: this is what I came for. Not the party specifically. The feeling of being somewhere completely new, with people I'd never met, having a night that couldn't have happened anywhere else.",
      "I took day trips to Tartu, Estonia's university city: quieter, more local, a completely different energy. I went to Pärnu, the beach town where Estonians go to decompress. I took the ferry to Helsinki, which is two hours across the Baltic and a completely different world: more expensive, more design-forward, the Scandinavian aesthetic in full effect. Standing in Helsinki was the first time I really understood what I was chasing with the style side of this project. The way people dressed there wasn't about fashion. It was about function and intention.",
      "I came back from that month with a few things I didn't have before. Confidence, mainly: the knowledge that I could go somewhere alone and not just survive it but genuinely thrive. A clearer sense of what I wanted the next few years to look like. And a deep appreciation for the European approach to life: slower, more intentional, rooted in place and history in a way that's hard to find elsewhere.",
      'That trip is where CityboundNomad started. Not as a brand or a project, but as a realisation. The cities, the style, the freedom. They were always connected. It just took a month in Tallinn to see it clearly.',
    ],
    date: 'April 2026',
    readTime: '7 min',
    verified: true,
  },

  /* ── Unpublished: titles and excerpts with no essay behind them ────────── */
  {
    title: 'The Minimalist Travel Budget: What I Actually Spend',
    slug: 'minimalist-travel-budget',
    type: 'systems',
    excerpt:
      'Real numbers. Monthly breakdowns. The actual cost of this lifestyle, including the months where I got it wrong.',
    body: [],
    date: 'March 2026',
    readTime: '8 min',
    verified: false,
  },
  {
    title: 'On Staying Longer: Why I Stopped Rushing Between Cities',
    slug: 'staying-longer',
    type: 'philosophy',
    excerpt:
      'The shift from tourist to traveler. What changes when you stay two weeks instead of two days.',
    body: [],
    date: 'February 2026',
    readTime: '6 min',
    verified: false,
  },
  {
    title: 'Building a Location-Independent Income: Year One',
    slug: 'location-independent-income-year-one',
    type: 'systems',
    excerpt:
      "What worked, what didn't, and what I wish I'd known. A transparent look at the first year of building income while moving.",
    body: [],
    date: 'April 2026',
    readTime: '11 min',
    verified: false,
  },
  {
    title: 'The Loneliness Nobody Talks About',
    slug: 'loneliness-solo-travel',
    type: 'honest_notes',
    excerpt:
      "Solo travel is incredible. It's also sometimes deeply lonely. Both things are true. Here's what I've learned about navigating that.",
    body: [],
    date: 'December 2025',
    readTime: '7 min',
    verified: false,
  },
];
