# Editing site content

All content lives in typed files under `content/`. After any change run `npm run check` (typecheck, lint, unit tests, build, placeholder and link check).

Golden rule: **never invent** a price, size, date, RERA number, quote, stat or name. Leave a field out and the site hides it.

## Projects: `content/properties.ts`

One `project({ ... })` entry per project. Optional fields and what happens when they're missing:

| Field | Missing → |
|---|---|
| `priceMin` / `priceMax` (rupees) | "Price on request"; budget filter and price sort stay hidden until any project has a price |
| `areaSqft` `{ min, max }` | Size row hidden |
| `possession` | Possession row hidden |
| `rera` `[{ number, label? }]` | RERA row hidden |
| `images` | Branded project card (olive, project name) instead of photos |
| `amenities` | Amenities block hidden |
| `location` `{ lat, lng }` | "Search on Google Maps" link instead of an embedded map |
| `floorPlans`, `brochure` | "Request plans and brochure" button |

`featured: true` puts a project on the homepage (first four by `order`). A featured project without a real cover image (branded card, or only a `cardImage`) is skipped automatically.

### Adding project images

1. **Source**: only the developer's own website or a brochure PDF hosted there (check the domain is the one listed on the developer's LinkedIn page), or our own shoot. If a developer's site can't be fetched (Godrej), the client downloads the official brochure in their browser into `incoming/<developer>/` (gitignored); check its text names the developer's domain and the project's RERA number. Use only images on pages marked as an artist's impression; skip anything marked "AI generated" or "stock image", and skip a whole brochure if it says images are AI generated without saying which. A verified brochure is also a source for facts such as the RERA number (Godrej Epoque: P02400011291, from page 1 of its brochure); note the source in a comment. Never property portals, broker or lookalike microsites, Google Images, social reposts or anything watermarked. **Never a stock photo under a project's name.** Don't edit, recolour or crop renders beyond a clean crop of a brochure page.
2. **Cover rule**: the cover (first image: listing cards, featured rows, the property gallery's lead and the share image) must show the project's building: exterior, tower or aerial. Never an amenity, interior, dining or people scene; those may only come later in the gallery, and never with people as the main subject.
   **Size**: the cover at least **1600px** wide (at least 1200px when it is the only exterior); other images at least **1200px**. Never shown larger than the source pixels: check `docs/image-review.html` (Visual QA). Up to 4 more after the cover: exterior or aerial first, then amenities and interiors. No baked-in text, logos or watermarks.
3. **Files**: WebP in `public/projects/<slug>/1.webp`, `2.webp`, …, at most 2400px wide, quality about 80, aiming for 200–400 KB.
4. **Content**: add the list to the project's entry. Each image's `imageKind` decides its label on cards, featured rows, the gallery and the lightbox:
   - `render()` (`imageKind: "render"`): a developer render, labelled "Artist's impression".
   - `representational()` (`imageKind: "representational"`): an image the developer itself marks as "AI generated" or "for representational purposes", labelled "Representational image". The property page then adds one line under the gallery: "Some images are representational, as published by the developer." Use these only from the developer's own brochure or site, only when no render of the same thing exists, and never for a generic stock scene or anything that isn't the project. Example: Godrej Epoque.
   - `img()`: a real photograph, no label.

```ts
images: [render("the-prestige-city/1.webp", "Towers beside the lake at The Prestige City"), render("the-prestige-city/2.webp", "Aerial view of the towers")],
```

   If a crop cuts off something important (e.g. the top of a tower), add `position` to that image, e.g. `{ ...render("x/1.webp", "…"), position: "50% 20%" }` (CSS object-position, used wherever the image is cropped).
5. **Image sizes**: run `node scripts/image-sizes.mjs` after adding or replacing any file in `public/projects/`. It records each image's pixel size in `content/image-sizes.ts`, which the homepage hero uses to pick covers at least 1600px wide; `npm run check` fails (lib/image-sizes.test.ts) if you forget.
6. **Credits**: add one entry per file to `projectCredits` in `content/credits.ts` (file, source file URL, source page, owner, basis, and the brochure page in `note`). Representational images use the basis "Developer brochure — marked AI-generated/representational by the developer".

Never generate, edit, upscale or composite an image yourself; only convert and resize down.

**Card-only image.** If the developer's only official images are too small for a cover (under 1600px) but at least 800px wide, set `cardImage: render("<slug>/card.webp", "…")` instead of `images`. It shows on listing cards only (they render ~400px wide); the property page and featured rows keep the branded card. Example: Prestige Spring Heights.

## Category pages: /apartments, /villas, /plots, /commercial

Each category has its own page, with a hero chosen from the data (`lib/category-hero.ts`); nothing needs editing by hand.

- **Photo hero ("project spotlight").** Used when the category has real covers that fill the frame without being stretched beyond 1.25×. It shows up to 3 projects whose main type is that category, featured first. Each slide has a caption with the project name, developer, area, one key fact (its BHK range, else its possession year) and "View project →". Today: Apartments shows The Prestige City, Golden Grove and Brigade Barcelona; Villas shows Southwoods only.
- **Illustrated hero.** Used when there are no such photos (Plots, Commercial today). It shows an original line drawing with Enquire and WhatsApp buttons.
- **Choosing images by hand.** To pick a category's hero images yourself, list them in `content/category-heroes.ts`. Images that fail the 1.25× rule are still left out.
- **Developers and facts.** The line "From Prestige Group, Godrej Properties, Brigade Group and 3 more." names the category's developers, most projects first. The facts are counted from the listings: number of projects, then BHK range · sizes · possession years. Each of those shows only when every listing in the category has it; if one listing lacks it, the fact is left out (same rule for all four categories). Today Apartments shows "12 projects · 2–5 BHK" (sq.ft is missing on 5 projects, possession on Godrej Epoque, Prestige Vaishnaoi Rainbow Waters and Vision's Arsha) and Villas shows "2 projects" (no villa BHK for The Prestige City, no possession year for Southwoods). Filling those fields in brings the facts back by themselves.
- **Location.** Areas are chosen only in the filter panel below the hero; the hero has no area links.
- **When a page exists.** A category page, its nav item and its sitemap entry exist only while the category has listings.

## Plots: `content/properties.ts`

A plot layout is a `project({ ... })` entry with `type: "Plot"`. The site has no plot pages, nav item or filter option until the first real plot entry exists; then `/plots`, the "Plots" nav item and the Type filter option appear by themselves, and the Home "Plots" card switches from "Tell us your size, area and budget" (a link to `/contact?interest=plot`) to the layout count and `/plots`. The enquiry form always offers "Plots" (a requirement, not a listing).

| Field | Missing → |
|---|---|
| `developer` | Optional for plots (required for apartments and villas; `npm run check` fails without it) |
| `plot.layoutName` | Layout row hidden |
| `plot.plotSizeSqYd` `{ min, max }` (square yards) | Plot sizes hidden on the card, facts bar and title |
| `plot.facing` `["East", "North"]` | Facing hidden |
| `plot.extentAcres` | Extent hidden |
| `plot.approvals` `[{ authority: "HMDA" \| "DTCP" \| "GHMC", number }]` | Approval rows hidden |
| `rera` `[{ number }]` | RERA row hidden |
| `priceMin` / `priceMax`, or `plot.pricePerSqYd` | "Price on request" |
| `plot.layoutPlan` (image) | "The layout plan is shared on request." |
| `amenities` (roads, compound wall, plantation, drainage…) | Amenities block hidden |
| `location` `{ lat, lng }` | "Search on Google Maps" link instead of the (taller) map |

**What the client sends for the first plot listing:** layout name and location (locality, area); developer, if any; plot sizes (smallest and largest, sq.yd); facing options; total extent (acres); each approval (authority and number: HMDA / DTCP / GHMC); TS RERA number, if registered; price (total range or per sq.yd), or "on request"; amenities; map pin (or the exact address); the developer's layout plan file; real site photos, if any.

**Images:** real site photos (taken by us or the owner, of this site) or the developer's own layout plan and renders, labelled as on other projects. **Never a stock photo** of land or a generic layout. Same file rules as project images (WebP in `public/projects/<slug>/`, sizes in `content/image-sizes.ts`, an entry in `content/credits.ts`). The layout plan goes in `plot.layoutPlan` (PNG or WebP, at least 1600px wide so it reads in the lightbox).

## Commercial: `content/properties.ts`

A commercial space is a `project({ ... })` entry with `type: "Commercial"`; add `listing: "rent"` when it is for rent (otherwise it is for sale). No commercial listing shows until the first real entry exists; then `/commercial`, the "Commercial" nav item, the Type option and (for rentals) the Buy / Rent toggle with monthly budgets appear by themselves, and the Home "Commercial" card switches from the requirement link (`/contact?interest=commercial`) to the count and `/commercial`. The enquiry form always offers "Commercial space".

| Field | Missing → |
|---|---|
| `developer` | Optional (a landlord's space may have none) |
| `commercial.spaceType` (`office`, `shop`, `showroom`, `warehouse`) | "Commercial space" |
| `areaSqft` `{ min, max }` | Size hidden |
| `commercial.rentPerMonth` (rupees) | "Rent on request" |
| `commercial.deposit`, `commercial.maintenance` (per month), `commercial.lockInMonths` | That lease row hidden |
| `commercial.floor`, `commercial.fitOut` (`bare shell`, `warm shell`, `furnished`), `commercial.parking`, `commercial.availableFrom` | That row hidden |
| `location` `{ lat, lng }` | "Search on Google Maps" link instead of the map |

**What the client sends for the first commercial listing:** building name and location (locality, area); owner or developer, if it should be named; space type; carpet or built-up area (sq.ft, and which one); for rent or for sale; monthly rent (or "on request"); security deposit; maintenance per month; lock-in period (months); floor; fit-out (bare shell / warm shell / furnished); parking; available from; map pin or address; floor plan, if any; real photos of the space.

**Images:** real photos of the space or building (ours or the owner's), or the developer's own renders, labelled. **Never stock photos** of offices or shops. Same file rules as project images.

**Dev samples.** `content/properties.sample.ts` holds two clearly marked sample plots and two sample commercial spaces. They show only in `npm run dev` (each card and page is badged "SAMPLE · dev only") and never reach a production build (`npm run check` fails if they do). Never copy anything from them into `content/properties.ts`.

## Areas: `content/areas.ts`

`aliases` are other names people search for (localities, landmarks, short forms). They feed every search box: typing "KPHB" finds Kukatpally, "Airport" finds Mamidipally – RGIA Road. Add any name buyers actually use. Listing counts are computed. Add `image` only with a real photo of that area or its nearest landmark (alt text says exactly what and where it is), from Unsplash, Pexels or Wikimedia Commons under a licence that allows commercial use; add it to `areaCredits` in `content/credits.ts` (it's credited on `/credits`). Where no honest area photo exists, the tile may use a render of a project we represent there, with `imageCaption: "<Project>, <Area> · Artist’s impression"` (Rajendra Nagar and Kollur do this). Without an image the tile is typographic.

Search also matches project names (and a project's own `aliases`: other spellings and short names, e.g. "Clairmont" or "Rainbow Waters"), developers, the project's `locality`, type ("villa", "flat") and BHK ("3 bhk"). The rules live in `lib/search.ts`, with tests in `lib/search.test.ts` (`npm test`).

## Developers and partner logos: `content/developers.ts`

Without a logo, the homepage partner strip sets each developer's name as a Cormorant wordmark, with its project count, linking to its projects.

Each developer has a `name` ("Prestige Group") and may have a `shortName` ("Prestige") and its official `website`. Every developer list in running text is built from this file (developers with at least one listing, in file order): the Home hero line and "Our story", the founder story, the /about intro, and the SEO descriptions (`developerShortNames()` / `developerFullNames` in `content/home.ts`). A new developer with a listing therefore appears everywhere by itself, including a Home hero slide when its cover is at least 1600px wide.

If a developer's logo exists only in its brochure, render the brochure's vector artwork to a transparent PNG (as for Vision Infra: pdf.js at 16x, nothing redrawn or recoloured) and record the page in `logoCredits`.

To show an official logo (only with the developer's written permission, and only their own file, never redrawn or recoloured by us):

1. Save it as `public/partners/<slug>.svg` (preferred) or `.png`/`.webp` (if the developer's site blocks automated access, as Godrej's does, the site owner saves it from the official site in a browser), e.g. `public/partners/prestige-group.svg`. **Transparent background**, trimmed to the mark with no extra padding. For an SVG, check it contains no `<script>`, event handlers (`onload=` …) or external references (`href`/`url()` to other sites) and remove any; never touch the artwork.
2. Add to that developer's entry its intrinsic size (the PNG's pixel size, or the SVG's `viewBox` width and height):

```ts
{ slug: "prestige-group", name: "Prestige Group", logo: { src: "/partners/prestige-group.svg", width: 240, height: 80 } },
```

All logos are sized to the same optical weight (wide wordmarks and square marks look equally prominent), so the numbers only set the shape.

By default a logo appears in a muted taupe silhouette and comes to full colour on hover or keyboard focus. If a developer's brand rules don't allow that, add `logoMode: "original"` to keep it in full colour at all times. If the only official file is drawn for dark backgrounds (e.g. a white logo), add `logoOn: "dark"`: its cell turns olive on hover so the original shows on the background it was made for. Record each logo in `logoCredits` in `content/credits.ts`.

## Business details: `content/settings.ts`

`email`, `address`, `agentRera` (TS RERA agent registration) and `socials` are optional. Each one appears in the header, footer, contact page and enquiry card as soon as it's set; the office map appears with the address.

`hours` (optional, e.g. "Mon–Sat, 10 AM – 7 PM") shows as "Office hours" in the /contact side panel once it's set; leave it out until the client confirms the hours. On /contact, `email` adds an Email button beside WhatsApp and the phone number in the hero. The panel's "Areas we cover" line comes from `content/areas.ts`.

Every enquiry email now says how the visitor wants to be contacted ("Preferred contact: WhatsApp" or "Call").

## Plots and Commercial guides: `content/category-guides.ts`

/plots and /commercial are always live: until there are listings they show the illustrated hero, "Tell us what you need" (the enquiry form set to the category, plus WhatsApp), a short guide and the areas we cover. The guides ("What to check before buying a plot", "Understanding a commercial lease") are marked CLIENT REVIEW. Keep them general: add a threshold, rate, price or legal number only when it is verified from an official source, and cite the source in a comment beside it. When the first plot or commercial listing is added, the listings appear above "Tell us what you need" and the page description switches to the listing version (lib/seo.ts).

## Homepage and About copy: `content/home.ts`

- `clientFacts`: the client's own figures (5+ years of experience, 80+ successful client deals). They feed the stats row, the hero stat line, the About intro and the story. Never add "best" or "No.1" claims.
- `FOUNDER_NAME` / `FOUNDER_TITLE` / `FOUNDER_SHORT_NAME`: exactly as the client wants them shown. With both name and title set, About shows the founder block (portrait `public/brand/founder.webp`, name, title, founder story approved by the client on 10 Dec 2026) and Home shows the "Founded by …" line. Contact points never name him: they say "Talk to our team" / "us" (client's wish). Clear the name to hide all of it.
- `showFounderOnHome`: the quiet "Founded by … · Founder & Director" link under the Home story. Set `false` to hide it.
- `story`: the brand-led company story on Home. Facts only.
- `stats`: real numbers only. Years and deals come from `clientFacts`; projects and developers are counted from `content/properties.ts`. The block hides while empty.
- `whyDhaarvi.quote`: a real line from the founder.
- `heroFocus`: where the homepage hero crops each project cover (CSS object-position), `portrait` for phones and upright tablets and `landscape` for desktops. Add one when a new cover enters the hero and the building drifts out of frame; omitted means centre. The hero's slides and stat line ("5+ years · 80+ client deals · 10 projects · 5 developers") are computed from the data in `lib/hero.ts`, so they need no editing.

## Testimonials: `content/testimonials.ts`

Real customers only, in their own words, with permission to publish. Never write, edit or paraphrase a quote. No subtitles, project names, photos, star ratings or Review/AggregateRating JSON-LD.

To add one, append an entry to `testimonials`:

```ts
{
  quote: "…exactly as the buyer wrote it…",
  name: "A. Reddy",                 // as the customer agreed to be named
  consent: true,                    // only true once permission is on file
},
```

Only entries with `consent: true` are shown; keep `consent: false` while permission is pending. The homepage section adapts to the number shown:

| Entries | Layout |
|---|---|
| 0 | Section hidden |
| 1–2 | Static cards, centred |
| 3–5 | One marquee row |
| 6+ | Two marquee rows, opposite directions |

Marquees have a pause button and pause on hover or focus. With reduced motion they become a scrollable row.

`PAGE_QUOTES` picks, by name, one short quote for /about (under the founder story) and one for the /contact "What happens next" panel. Each shows only while that entry has `consent: true`.

**Dev-only samples.** While `testimonials` has no published entries, `npm run dev` shows six clearly fake quotes from `content/testimonials.sample.ts`, with a "Sample testimonials — dev only" badge. Start it with `SAMPLE_TESTIMONIALS=2 npm run dev` to preview another count. Production builds never include them: the section stays hidden, and `npm run check` (`scripts/check-content.mjs`) fails if sample text reaches the build.

## Photos that are not projects

`content/credits.ts` records every image the site ships: project renders, partner logos, the four Unsplash atmosphere photos (hero, type cards, enquiry card) and the area photos. The atmosphere photos show no Dhaarvi project and must never be used for one. `/credits` (linked in the footer) shows the credit lines the licences ask for.
