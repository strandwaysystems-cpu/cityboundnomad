# Content TODO

The site is a catalogue of first-hand experience. That means most of what's
missing can only be written by the person who was there — this file is the list
of what that is.

---

## 1. The lists to fill in

Each of these is a data file in `src/data/`. Adding an entry is copying an
object and filling it in; see "Adding an entry" in the README for the shape.

| List | File | State |
|---|---|---|
| Cafés & bars | `cafes.ts` | **5 entries** — Butterfly Lounge has a note. Mokka Kaffi, Kaffi Loki, Habits Coffee House and H A N S Coffee still need one from Chandler. |
| Tours | `tours.ts` | **1 entry** — Iceland south-coast glacier hike, waterfalls and black sand beaches. Operator and price still to add in `detail`. |
| Hair & skin | `grooming.ts` | **Empty.** |
| Stays | `stays.ts` | **1 published** — Hi Loft Hostel, Reykjavik. Four others held back (below). |
| Wardrobe | `wardrobe.ts` | **5 entries**: coat, trousers, boots, suitcase, backpack. Model and price still to come from Chandler. 10 filler items held back (below). |

Nothing was invented to fill these. A café list for cities someone hasn't sat in
is exactly what this site exists not to be.

### Tours and the GetYourGuide store

The programme is settled: tours book through **GetYourGuide**, partner
`M0TZRO3`, recorded in `AFFILIATES` in `src/data/site.ts` alongside Stay22,
which covers stays. Travelpayouts is not a booking network here — the row on
`/links` is a referral for joining Travelpayouts itself.

For each tour:

1. Build the link in the GetYourGuide partner portal and paste it whole into
   `url`. Do not assemble one by hand: an untagged gyg URL works perfectly for
   the visitor and earns nothing, which is a failure nobody notices.
2. Set `affiliate: true` — that adds `rel="noopener sponsored"`, which is what
   makes the click tracker fire the affiliate event, and surfaces the
   disclosure line on the page.

Never commit a placeholder ID — `affiliate-id-guard.yml` fails the build on
them, deliberately.

---

## 2. Content that is written but not published

Held back behind `verified: false`, rendered by nothing. Set an item's
`verified` to `true` to publish it, or flip `PUBLISH_UNVERIFIED` in
`src/data/flags.ts` to see everything at once while designing.

| What | Where | Why it's held back |
|---|---|---|
| 4 stay reviews — Generator Copenhagen, Reykjavik Downtown Hostel, Old Town Apartment (Tallinn), Pärnu Beach Apartment | `stays.ts` | Invented ratings and pros/cons, and bare `booking.com` / `airbnb.com` links with no affiliate ID. |
| The 10-item wardrobe | `wardrobe.ts` | Brands, prices and quantities were never confirmed — including a €350 sneaker and a €280 jacket. |
| 4 notes | `journey.ts` | Titles and excerpts with no body behind them. |

**Published as-is** (all real): the 28 cities, the trip timeline, the Tallinn
May 2022 origin note, the Hi Loft Hostel review, the Butterfly Lounge, and the
About page story.

### Removed outright

- The **Dispatch** — the newsletter, its signup forms, the four unwritten
  issues, and the Beehiiv configuration. `/dispatch` now 301s to `/notes`.
- The fabricated audience metrics that went with it: **"4,200+ subscribers"**
  and **"52% open rate"**, plus the About page's **"4,000 readers who trust
  me"** and "I've turned down several [partnerships]".
- A **second, contradictory timeline** from the pre-authenticity seed — a
  one-way flight out of Halifax in September 2022, "47 subscribers in week one",
  "first brand partnership". It described a different history from the real one.

If any of those numbers were real, say so and they go back in.

---

## 3. Images

`src/data/images.ts` is the only file with image URLs in it.

**Still pointing at Manus's CDN** (`d2xsxph8kpxj0f.cloudfront.net`) — works
today, but it is not our infrastructure and can disappear without notice: hero,
travel, style, journey, Pärnu. Download each, convert to
`.webp`, put them in `public/images/`, update `images.ts`.

**Lost in the Manus export** — these lived at `/manus-storage/...` paths that
only resolved inside Manus's runtime:

- `londonTowerBridge` — the London card

It is `null`, and every component treats a null image as "render without
media" — a city card without a photo gets a typographic panel carrying the
city's name, so the grid stays even.

`tartuPortrait` was on this list and is now restored from Chandler's own
photos.

**Stock stand-in** worth replacing with Chandler's own shot: Copenhagen
(Unsplash).

**Taken down because they showed the wrong place** (2026-12-29): Reykjavik
(was Vilnius, now on that card) and Chania (stock photo of Santorini). Both need the right
photo.

**Photographs wanted** for the 21 cities with none — the whole 2023 run, plus
Lisbon, Lagos, Sevilla, Gothenburg and Jönköping. Seven have one: Tallinn,
Tartu, Pärnu, Helsinki, Vilnius, Stockholm and Copenhagen.

**Adding photos.** `npm run photos -- <folder>` reads the GPS your camera
wrote and sorts them by city. Photos that came through a messaging app or a
chat window have had their EXIF stripped, so pass `--city "Name"` to place
them by hand. Alt text goes in `ALT_OVERRIDES` in `src/data/photos.ts`, which
survives re-importing.

The fastest way to fix all of this at once is the photo importer: export the
camera roll out of Apple Photos with location data intact and run
`npm run photos`. It sorts the shots into cities by their GPS and puts a gallery
on each city page. See "Photos from Apple Photos" in the README — including the
export checkbox that Apple hides, and what the importer does about the privacy
side.

---

## 4. Configuration

- [ ] **Confirm `hello@cityboundnomad.com`** exists, or change `CONTACT.email`
      in `src/data/site.ts` — it is the only contact route on the site now.
- [ ] **GA4 Measurement ID** → `ANALYTICS.gaId` in `src/data/site.ts` *and*
      `CONFIG.gaId` in `public/consent.js`.
- [ ] **Google Search Console token** → `ANALYTICS.searchConsoleVerification`.
- [ ] **Crazy Egg script** → `CONFIG.crazyEggSrc` if this site joins the
      portfolio's shared account.
- [ ] **Social URLs** — TikTok and Facebook in `SOCIAL` are built from the
      handle; confirm they resolve.
- [ ] **Replace `public/consent.js`** with the portfolio's byte-identical copy
      from `stay-albanian-riviera` and re-set only the `CONFIG` block. This one
      was written from the spec in `docs/analytics-privacy-standard.md` because
      that repo wasn't reachable during the build.

---

## 5. Ideas not built

- **Tech & everyday carry** — bag, laptop, camera, chargers. One data file plus a four-line page.
- **Restaurants** — same shape as cafés; currently they'd go in `cafes.ts`
  under a "Food" category.
- **Books, music, film** — the "things I like" that aren't bought or visited.
- Per-entry detail pages, if any café or tour ever justifies more than a
  paragraph.
- Search across the lists, once there is enough to search.

---

## 6. Security

The Manus export shipped `.project-config.json` containing a **live TiDB
connection string with password, AWS session credentials, a JWT secret, and
Manus API keys**. It is gitignored and was never committed to this repo, but it
existed in a zip file. Rotate all of it.
