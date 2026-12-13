# Build prompts for Claude Code

Run one phase per session. Start each with `/clear`, paste the prompt, review the plan before saying "go", and commit when the phase passes. Paste screenshots of the matching canvas board when a phase builds something visual.

## Status

| Phase | Status |
|---|---|
| 0 Scaffold | Done, pushed (9fbb7c6) |
| 1 Layout shell | Done, pushed (6ce55ff) |
| 2 Homepage | Done, pushed (6fd54b0). Left for later: slow hero zoom (only once the real hero photo arrives), real partner logos, founder story and stats |
| 3 Pages + Properties | Done, pushed (5aec5e7) |
| 4 Enquiries | Done, pushed (fc24184; launch gate b9c97f9) |
| Launch readiness | Done, merged (PR #4, 6e2e471) (real projects, branded project cards, no placeholders, legal drafts, sitemap/robots/OG/JSON-LD, Lighthouse) |
| Search & partners | Done, merged (PR #5, c979007) (lib/search + tests, homepage search with suggestions, /properties search/chips/sorts, quick search, logo-ready partner strip, GA4 search events) |
| Project imagery | Done, merged (PR #6, af59672) (developer renders for 7 projects incl. Godrej Brooklyn Avenue from the official brochure, a card-only image for Prestige Spring Heights, "Artist's impression" labels, 4 official partner logos sized by visual weight, area tiles from Commons photos or captioned project renders, recommended sort, Regal Pavilion data fix, content/credits.ts + /credits, docs/image-review.html) |
| Godrej assets | Done, merged (PR #7, 7337e4c) (official Godrej logo in the partner strip; Godrej Epoque images from its brochure, labelled "Representational image" via `imageKind`; homepage performance: 0.6s loader overlay, visible-from-first-paint headings, fewer image preloads, `content-visibility` below the fold; property page reads params inside Suspense; LCP watermark fixes). Left: Regal Pavilion keeps the branded card until its brochure arrives |
| Image quality fixes | Done, merged (PR #8, 99d6f9c) (cover rule: every cover shows the building; Godrej Epoque cover is the clubhouse with the tower, gallery trimmed to 2 amenity images; Featured skips projects without a real cover, Golden Grove replaces Regal Pavilion; listing cards keep labels and tags off the building; per-image `position`; visual QA grid with measured scale in docs/image-review.html) |
| Testimonials | Done, merged (PR #9, f32e116) (layout by count: hidden / 1–2 static / 3–5 one marquee / 6+ two marquees; consent-gated entries; dev-only marked samples, excluded from production and checked by scripts/check-content.mjs) |
| Hero redesign | Closed: PR #10 superseded by "Hero A + founder & stats" (Cinematic Showcase chosen; Editorial Arch and the dev-only switch deleted) |
| Hero A + founder & stats | Done, merged (PR #11, 6c6efbe). Cinematic Showcase is the only hero (calmer 6s slides, clickable progress lines, pause button, keyboard-only focus pause, static under reduced motion); client facts 5+ years / 80+ client deals in the stats row, hero stat line, About intro and story; brand-led Home "Our story" with a founder line (`showFounderOnHome`); founder block on About and round portrait on Contact from the client's photo (classical edits, duotone; docs/founder-photo-review.html). Founder story is a CLIENT REVIEW draft |
| Hero timing + WhatsApp icon | Done, merged (PR #13, 8659de0). Home hero: 4s slides, 1.0s ease-in-out crossfade, Ken Burns from first paint and through each crossfade, next image fetched once the first has loaded, dots under reduced motion. Official WhatsApp glyph (simple-icons, WhatsApp green `--whatsapp`) everywhere; the floating button hides on /contact and while an enquiry form is in view (search forms don't count) |
| Launch SEO + WhatsApp button fix | Done, merged (PR #14, fa08e36). Also carries the founder story (CLIENT REVIEW until the client approves story + photo), founder Person JSON-LD and docs/LAUNCH.md. Every host but dhaarvirealty.in sends X-Robots-Tag noindex (proxy.ts); canonical, titles, descriptions, sitemap and robots from lib/seo.ts; per-project share image from the cover; Home RealEstateAgent trimmed to name, logo, url, telephone and the five areas; WhatsApp glyph on an olive circle wherever green is under 3:1 |
| Page heroes | Done, merged into dev (PR #12, 7f3529e) and released to main (PR #15, faf315b). `feat/page-heroes` was a one-time exception |
| New categories: Plots + Commercial | Done, merged into dev (PR #16, 5101ac9); in PR #17 (dev → main, "Filter fix + new categories"). Plots (for sale) and commercial spaces (for rent): types, cards, detail pages, /plots and /commercial, Buy / Rent with monthly budgets, search aliases, enquiry category, SEO and JSON-LD; hidden in production until a real listing exists. Home section 02 "Homes, land / and spaces to work." with the "Beyond homes" row; enquiry ?interest=; intro script in app/(site)/layout.tsx. docs/categories-review.html |
| Category heroes | Done, merged into dev (PR #18, 5a936d1). /apartments and /villas (nav, footer, Home cards, search and the Home search bar point to them; /properties?type= keeps working as an in-page filter with /properties as its canonical; the category pages are found through internal links and the sitemap). One CategoryHero chosen by data: photo hero as a project spotlight (up to 3 real projects within 1.25×, caption per slide with name, developer, area, BHK or possession and "View project →", clickable progress lines that pause on hover/focus/off screen, developer line, project count plus BHK · sizes · possession only when every listing in the category has them, "See all <n> …" to the listings and a quiet Enquire; no area chips) or illustrated hero (original SVG layout plan / building front, Enquire + WhatsApp). /plots and /commercial keep hide-until-listings. Descriptions end "from shortlist to booking". docs/category-heroes-review.html |
| Contact redesign + buttons | Done, merged into dev (PR #20, c20d557) and released to main (PR #21, 5a1298a). Compact /contact hero ("Talk to / our team.", "WhatsApp or call our team.", WhatsApp button + phone number as text + Email once set); form beside a "What happens next" panel (areas, office hours once set); shared form on /contact and Home: Name + Phone side by side, "Interested in" chips, Preferred area, Preferred contact WhatsApp/Call (in the enquiry email and the success line), "Add email" / "Add a note", Turnstile above Send, full-width Send on phones; footer CTA band hidden on /contact. Buttons: md 48px / sm 44px, 0.12em tracking, text links 44px tall with an underline, new `textOnDark`; every button audited. docs/contact-review.html |
| Mobile fixes + Plots/Commercial pages | Done, merged (PR #22, 507265d). Nothing starts hidden on scroll (FadeUp / Unmask / headings settle by transform only, started early; no content-visibility on touch screens; sand/olive behind photos; solid header and a lighter shadow on touch). No horizontal overflow on phones (single-column grids use grid-cols-1). /plots and /commercial always live and indexed: illustrated hero, listings once they exist, "Tell us what you need" (form pre-set to the category + WhatsApp), a guide (content/category-guides.ts, CLIENT REVIEW) and the areas we cover; illustration share images; in the nav, mobile menu, footer and sitemap; filters and search still hide empty categories. "from the first call to booking" on Home |
| SEO polish | Done, merged (PR #23, 84b980d). Home title "Dhaarvi Realty · Hyderabad Flats, Villas, Plots, Commercial" (59) and a description computed from the listings (151); WebSite JSON-LD (name, alternateName "Dhaarvi Realty Hyderabad", url, publisher = the RealEstateAgent) beside the RealEstateAgent; CONTENT_UPDATED 2026-12-12 (21 sitemap URLs) |
| Sharp logos | Done, merged (PR #24, 27749a1). Logo `sizes` per placement (header, menu, footer, /launching) so the file is ≥ 2× the drawn width on 1–2× screens and never stretched on 3×; quality 90 (images.qualities [75, 90]); emblem watermarks (decorative, 6–7% opacity) capped by screen density (--emblem-max) so the 565–566 px files stretch ≤ 2×, close to their design size on 2× and 3× screens. Proof in docs/logo-qa |
| Client testimonials | Done, merged (PR #25, 8541f7a). Six real quotes in content/testimonials.ts (wording as approved, consent: true for all six, confirmed 12 Dec); name only, no subtitle, project, photo, rating or Review JSON-LD. Home: two marquee rows; /about: S. Venkat Reddy under the founder story; /contact: Faizal in "What happens next" (PAGE_QUOTES). Proof in docs/testimonials-qa |
| Fix enquiry verification | Done, merged (PR #26, 357033f). Turnstile always visible above Send (appearance "always", flexible, compact under 300px, space reserved); Send shows "Verifying…" until the token arrives; error/expired/timeout reset the widget (max 3 in a row) and show "Please tick the verification box above." with the WhatsApp link after first touch. Server unchanged; lib/enquiry-action.test.ts mocks siteverify. Tested with keys 3x…FF and 2x…AB at 390/1440. |
| The Prestige City 2027 | Done, merged (PR #28, 5e340f4). Possession 2027 (was 2028), client confirmation 12 Dec 2026; lib/prestige-city-possession.test.ts. |
| Secondary number | Added in PR #27 (02c675d), then removed at the client's request on `feat/vision-arsha` (14 Dec 2026). Only the main number remains; lib/phones.test.ts and scripts/check-content.mjs fail if the old number reappears. |
| Privacy: analytics disclosure | Done, merged (PR #29, 21a7327). /privacy names Google Analytics 4, its _ga cookies, the events counted and Google's opt-out add-on (PRIVACY_UPDATED 12 Dec 2026). track() sends only an allowlist of parameters per event and drops anything that looks like a phone or email (lib/analytics.test.ts). |
| Instagram | In review (dev → main PR "Instagram"). https://www.instagram.com/dhaarvirealty in settings.socials; official simple-icons glyph (v16.40.0), white on olive, black (--instagram-black) on light; "@dhaarvirealty" in footer "Get in touch", mobile menu, /contact hero and "What happens next" ("Follow us"); new tab, rel noopener noreferrer, data-track="instagram" → GA instagram_click {placement}; RealEstateAgent sameAs. lib/instagram.test.ts. |
| 5 CMS | Not started |
| 6 Launch checks | Done in Launch readiness + PR #14. Go-live runbook (Saturday 12 Dec 2026, 10:00 AM IST; rollback steps): docs/LAUNCH.md. Left: client review of legal pages |

Ownership: the repo lives in the client's personal GitHub account (`dhaarvirealty/dhaarvi-realty`) and is hosted on the client's Vercel account (Hobby plan for now; upgrade to Pro if Vercel flags commercial use — no code changes needed). Work and push only on `dev`; `main` changes only through a pull request that the client account merges with "Create a merge commit", and that merge triggers the Vercel production deploy. The domain `dhaarvirealty.in` lives in the client's GoDaddy account. Every new service (Resend, Turnstile, GA4, Sanity, Zoho) is created under `dhaarvirealty@gmail.com`.

## Next (after launch)

**New categories (draft PR into dev):** nothing shows until the client sends the first real plot or commercial listing (the list is in docs/CONTENT.md, "Plots" and "Commercial"). Later: category chips on /properties instead of the Type dropdown.

**SEO foundation**
- Area pages (5) and developer pages, with internal links between projects, areas and developers.
- GA4 key events: enquiry sent, WhatsApp click, call click.
- Link Search Console to GA4.

**Clean-up**
- A few days after launch, remove `LAUNCH_AT` and `LAUNCH_PREVIEW_KEY`, from Vercel and from the gate code once it's no longer needed.

**Email (Resend)**
- Verify the dhaarvirealty.in domain DNS.
- Set `ENQUIRY_FROM=enquiries@dhaarvirealty.in`.
- Redeploy without the build cache.

**Performance**
- LazyMotion for Framer Motion.
- PageSpeed Insights on the live domain.

**Phase 5:** Sanity CMS. It also updates the sitemap date automatically, replacing `CONTENT_UPDATED` in lib/seo.ts.

**From the client**
- Google Business Profile, and Google reviews from past clients.
- TS RERA agent number (shown in the footer via `settings.agentRera`).
- Address, email and socials: add them to content/settings.ts; the JSON-LD picks them up.
- Real testimonials, with permission.
- The first plot and commercial listings (details and images listed in docs/CONTENT.md).
- Godrej Regal Pavilion images.
- A daylight portrait.
- Sign-off on: renders and logos, privacy and terms, the "Why Dhaarvi" and Process lines.

**Accounts**
- 2FA everywhere (GitHub, Vercel, GoDaddy, Resend, Google).
- Delete the old Vercel project and the empty org.
- Transfer the domain to the client's GoDaddy after the 10-day lock.
- Zoho email.


## Phase 0 — Scaffold (done)
This is a fresh create-next-app project (App Router, TypeScript, Tailwind, ESLint) with our kit copied in: CLAUDE.md, docs/, styles/ and public/brand/. Keep those as they are. Map every variable in styles/tokens.css into the Tailwind theme (colours, fonts, ease curves, container), load Cormorant Garamond and Inter with next/font, and set the favicon and apple icon from public/brand/. Install framer-motion and lenis. Finish with a bare home page that shows the tokens as swatches so I can check them. Run typecheck, lint and build and show me the output.

## Phase 1 — Layout shell (done)
Read docs/SPEC.md sections 2, 3 and 6. Build the site shell: header (transparent over the hero, then linen with blur after 40px scroll), full-screen mobile menu on olive, footer exactly as SPEC section 4 item 12, floating WhatsApp button, Lenis smooth scroll on desktop, and reusable motion primitives (LineReveal, FadeUp, Unmask) that respect prefers-reduced-motion. Plan first, then build. Check at 390px and 1440px.

## Phase 2 — Homepage (done)
Build homepage sections 1–12 from docs/SPEC.md section 4 using placeholder content from content/*.ts (no invented facts: use [PLACEHOLDER] strings). Match the "Homepage preview" board for colours and spacing. Be ambitious: loader, hover states, empty states, keyboard access. Plan first.

## Phase 3 — Pages + Properties
Read docs/SPEC.md sections 3, 5 and 6 first.
1. Properties: finish lib/types.ts from SPEC section 5. Keep the 4 placeholder properties in content/properties.ts, all marked as sample. Prices, RERA numbers and developer names stay [PLACEHOLDER]; never invent them. Build /properties with URL-synced filters (show a filter only when at least one property has data for it), a working search from the homepage search bar and Framer layout animation. Build /properties/[slug] with gallery + lightbox, sticky info card, a mobile bottom bar with Enquire + WhatsApp, amenities, map embed and similar homes. Add generateStaticParams and metadata.
2. Missing pages: /about and /contact (reuse homepage sections and components; copy stays [PLACEHOLDER]; /contact?property=slug shows an "Enquiring about" chip), /privacy and /terms as simple placeholder pages linked from the footer, and a custom app/not-found.tsx in the Linen & Olive style with a search bar and links to Home and Properties.
3. Hide /tokens in production: call notFound() when NODE_ENV === "production".
4. Check every internal link (header, footer, hero buttons, search, cards) and confirm none goes to a 404.
5. Check at 390px and 1440px with no console errors. If the in-app browser isn't available, say so and I'll check with npm run dev.
Plan first, then wait for "go".

## Phase 4 — Enquiries
Build the enquiry form as a server action with zod validation, honeypot and Turnstile, sending email through Resend. Replace the PHASE 4 stub in components/home/EnquiryForm.tsx; the form lives on the homepage and /contact; property pages link to /contact?property=slug, and the hidden property slug goes into the email. Keys go in .env.local; add a .env.example with the names only. Add WhatsApp and call links with the property name pre-filled, and GA4 events for enquiry, WhatsApp and call clicks.
Accounts: I'll create Resend, Turnstile and GA4 under the client's email (dhaarvirealty@gmail.com) and add the keys to the client's Vercel project (Settings → Environment Variables). Tell me exactly which variables to add and where. Never commit a key. Verify the Resend sending domain on dhaarvirealty.in and list the DNS records I need to add in GoDaddy.
Plan first.

## Phase 5 — CMS
Set up Sanity (project created under the client's email) with schemas matching lib/types.ts, an embedded studio at /studio, and swap content/*.ts reads for GROQ queries with revalidation (respect cacheComponents: use "use cache" / cacheLife, not route segment configs). Keep the sample data as a seed script. Add the Sanity env vars to .env.example and tell me which ones to add in Vercel. Write a one-page docs/CLIENT-GUIDE.md showing the client how to add a property.
Plan first.

## Phase 6 — Launch checks
Add sitemap, robots, JSON-LD (RealEstateAgent + property listings) and OG images, all using SITE_URL from lib/site.ts. Run Lighthouse on home, /properties and one property page and fix anything under 90. Check contrast and keyboard navigation. Confirm /tokens is hidden and no [PLACEHOLDER] or "(sample photo)" text is left. List any that remain as client content still needed; don't invent replacements.
Re-check that unknown property slugs return 404 or noindex once slugs come from Sanity.
Set NEXT_PUBLIC_ALLOW_INDEXING=true in Vercel and redeploy.
Then give me a go-live checklist for the client's Vercel project: production env vars set, dhaarvirealty.in and www (redirect to the bare domain) attached, DNS correct in GoDaddy, HTTPS working, the enquiry form sending a real email, GA4 receiving events, and the site submitted to Google Search Console.
Plan first.
