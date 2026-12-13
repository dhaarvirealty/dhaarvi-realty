import type { ImageRef, Property, PropertyType } from "@/lib/types";

// Projects Dhaarvi represents. Facts come from the developers and RERA
// records; nothing here is estimated. Leave a field out when it isn't known
// and the site hides it (no price = "Price on request").
//
// Images: `images` holds the developer's own renders (`render()`, labelled
// "Artist's impression") or real photos (`img()`); every file's source is in
// content/credits.ts. Never a stock photo. While it's empty the site shows the
// branded project card. To add images see docs/CONTENT.md.

/** Omit that keeps the apartment/villa vs plot/commercial split of Property. */
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type Defaulted = "floorPlans" | "amenities" | "featured" | "rera" | "configuration" | "bhk";
export type Entry = DistributiveOmit<Property, Defaulted> & Partial<Pick<Property, Defaulted>>;

/** A listing with the empty defaults filled in. */
export const project = (p: Entry): Property => ({ featured: false, rera: [], floorPlans: [], amenities: [], configuration: "", bhk: [], ...p }) as Property;

/** Project photo in public/projects/<slug>/ (see docs/CONTENT.md). */
export const img = (path: string, alt: string): ImageRef => ({ src: `/projects/${path}`, alt });

/** A developer's render in public/projects/<slug>/: shown with an "Artist's impression" label. */
export const render = (path: string, alt: string): ImageRef => ({ ...img(path, alt), imageKind: "render" });
/** Marked by the developer as AI-generated / for representational purposes. Prefer a render when one exists. */
export const representational = (path: string, alt: string): ImageRef => ({ ...img(path, alt), imageKind: "representational" });

/** Real listings: the only ones a production build contains. */
const listed: Property[] = [
  project({
    slug: "the-prestige-city",
    name: "The Prestige City",
    type: "Apartment",
    alsoTypes: ["Villa"],
    developer: "prestige-group",
    area: "rajendra-nagar",
    locality: "Budvel",
    configuration: "2–4 BHK apartments; villas",
    bhk: [2, 3, 4],
    // 2027 (was 2028): client confirmation, 12 Dec 2026.
    possession: "2027",
    status: "Under construction",
    rera: [
      { number: "P02400007209", label: "Apartments" },
      { number: "P02400006711", label: "Villas" },
    ],
    featured: true,
    images: [
      render("the-prestige-city/1.webp", "Towers and clubhouses beside the lake at The Prestige City"),
      render("the-prestige-city/2.webp", "Aerial view of The Prestige City's towers and villa rows"),
      render("the-prestige-city/3.webp", "The Prestige City from above, beside the lake"),
      render("the-prestige-city/4.webp", "Clubhouse in front of the towers at The Prestige City"),
      render("the-prestige-city/5.webp", "Tree-lined walk between the towers at The Prestige City"),
    ],
    order: 1,
    overview: "A lakefront township by Prestige Group in Budvel, Rajendra Nagar, with 2–4 BHK apartments and villas. Under construction, with possession in 2027.",
  }),
  project({
    slug: "prestige-spring-heights",
    name: "Prestige Spring Heights",
    type: "Apartment",
    developer: "prestige-group",
    area: "rajendra-nagar",
    locality: "Budvel, Manasa Hills",
    configuration: "3, 4 BHK",
    bhk: [3, 4],
    areaSqft: { min: 1571, max: 3233 },
    possession: "2030",
    status: "Under construction",
    rera: [{ number: "P02400009416" }],
    // Official images are only 820px wide: good for cards, too small for the property page.
    cardImage: render("prestige-spring-heights/card.webp", "Prestige Spring Heights towers beside a landscaped boulevard"),
    order: 2,
    overview: "3 and 4 BHK apartments by Prestige Group at Manasa Hills, Budvel, from 1,571 to 3,233 sq.ft. Under construction, with possession in 2030.",
  }),
  project({
    slug: "prestige-golden-grove",
    name: "Prestige Golden Grove",
    type: "Apartment",
    developer: "prestige-group",
    area: "kollur",
    locality: "Velimela, near ORR Exit 2",
    configuration: "2, 3, 4 BHK",
    bhk: [2, 3, 4],
    areaSqft: { min: 1169, max: 3013 },
    possession: "2031",
    status: "Under construction",
    featured: true,
    images: [
      render("prestige-golden-grove/1.webp", "Prestige Golden Grove towers at dusk"),
      render("prestige-golden-grove/2.webp", "Clubhouse, pools and courts from above at Prestige Golden Grove"),
      render("prestige-golden-grove/3.webp", "Pool deck with sunken seating at Prestige Golden Grove"),
      render("prestige-golden-grove/4.webp", "Clubhouse and pool at dusk, Prestige Golden Grove"),
      render("prestige-golden-grove/5.webp", "Clubhouse entrance beneath the skywalk at Prestige Golden Grove"),
    ],
    order: 3,
    overview: "2, 3 and 4 BHK apartments by Prestige Group in Velimela, near ORR Exit 2, from 1,169 to 3,013 sq.ft. Under construction, with possession in 2031.",
  }),
  // Official sources only (docs/CONTENT.md):
  //   [P] https://www.prestigeconstructions.com/residential-projects/hyderabad/prestige-clairemont
  //   [R] TS RERA registration certificate (Form C), linked from [P]:
  //       https://d1t2fddy6amcvs.cloudfront.net/reraregistration/53e55021-d125-4832-befb-af5188e9750d.pdf
  // Left out: price (site shows "Price on request"); status ([P] says both
  // "Ready to move in" and "under construction, nearing possession").
  // Official map pin [P]: 17.405845, 78.305176. Not set as `location` yet, so
  // the page keeps the "Search on Google Maps" link like every other project.
  project({
    slug: "prestige-clairemont",
    name: "Prestige Clairemont", // [P], [R]
    // Prestige also spells it "Clairmont"; "Clear mount" is how the client wrote it.
    aliases: ["Prestige Clairmont", "Clairmont", "Clear mount"],
    type: "Apartment", // [P]
    developer: "prestige-group",
    area: "kokapet",
    locality: "Neopolis", // [P] "in Neopolis, Kokapet"; [R] "koKapet, Gandipet"
    configuration: "3, 4 BHK", // [P]
    bhk: [3, 4], // [P]
    areaSqft: { min: 1989, max: 4060 }, // [P] plans: Type A 1,989 to Type N 4,060 sq.ft
    // [R] registration valid to 26/11/2027, the completion date declared to TS RERA.
    possession: "2027",
    rera: [{ number: "P02400005677" }], // [P], [R]
    images: [
      render("prestige-clairemont/1.webp", "Prestige Clairemont's four towers seen from the road"),
      render("prestige-clairemont/2.webp", "Two of Prestige Clairemont's towers against the sky"),
      render("prestige-clairemont/3.webp", "Street-level entrance below the towers at Prestige Clairemont"),
      render("prestige-clairemont/4.webp", "Living and dining room in a Prestige Clairemont apartment"),
      render("prestige-clairemont/5.webp", "Bedroom in a Prestige Clairemont apartment"),
    ],
    order: 4,
    // [P]: 7.56 acres, 928 units, four high-rise towers, 3 and 4 BHK in Neopolis, Kokapet.
    overview:
      "3 and 4 BHK apartments by Prestige Group in Neopolis, Kokapet, from 1,989 to 4,060 sq.ft, in four high-rise towers on 7.56 acres (928 homes). Possession in 2027.",
  }),
  // Official sources only (docs/CONTENT.md):
  //   [P] https://www.prestigeconstructions.com/residential-projects/hyderabad/prestige-vaishnaoi-rainbow-waters
  // Left out: price ("Price on request"); possession (not on [P]; the TS RERA
  // record needs a captcha, so it waits for a manual download).
  // Official map pin [P]: 17.419572, 78.385168. Not set as `location` yet (see Clairemont).
  project({
    slug: "prestige-vaishnaoi-rainbow-waters",
    name: "Prestige Vaishnaoi Rainbow Waters", // [P]
    aliases: ["Prestige Rainbow Waters", "Rainbow Waters"],
    type: "Apartment", // [P]
    developer: "prestige-group",
    area: "gachibowli",
    locality: "Raidurgam", // [P] "Chitrapuri Hills Road, near KIMS Hospital, At Raidurg, Gachibowli"
    configuration: "4, 5 BHK", // [P]
    bhk: [4, 5], // [P]
    areaSqft: { min: 4955, max: 8001 }, // [P] plans: Unit 1 4,955 to Unit 6 (5 BHK) 8,001 sq.ft
    status: "Under construction", // [P] badge
    rera: [{ number: "P02400006240" }], // [P] "Reg No: P02400006240 (Telangana)"
    images: [
      render("prestige-vaishnaoi-rainbow-waters/1.webp", "Prestige Vaishnaoi Rainbow Waters tower in daylight"),
      render("prestige-vaishnaoi-rainbow-waters/2.webp", "Aerial view of Prestige Vaishnaoi Rainbow Waters beside Malkam Cheruvu"),
      render("prestige-vaishnaoi-rainbow-waters/3.webp", "Prestige Vaishnaoi Rainbow Waters tower at dusk"),
      render("prestige-vaishnaoi-rainbow-waters/4.webp", "Terrace lounge at Prestige Vaishnaoi Rainbow Waters"),
      render("prestige-vaishnaoi-rainbow-waters/5.webp", "Courtyard café at Prestige Vaishnaoi Rainbow Waters"),
    ],
    order: 5,
    // [P]: joint project with Vaishnaoi Group; 2.42 acres; around 150 homes; next to Malkam Cheruvu; 4 BHK and sky villas, 5 BHK too.
    overview:
      "4 and 5 BHK apartments and sky villas by Prestige Group with Vaishnaoi Group in Raidurgam, Gachibowli, from 4,955 to 8,001 sq.ft. A low-density community of around 150 homes on 2.42 acres beside Malkam Cheruvu. Under construction.",
  }),
  project({
    slug: "godrej-regal-pavilion",
    name: "Godrej Regal Pavilion",
    type: "Apartment",
    developer: "godrej-properties",
    area: "rajendra-nagar",
    locality: "Gaganpahad",
    // Configuration and possession from Godrej's official project page.
    // No brochure yet, so it keeps the branded card.
    configuration: "2, 3, 4 BHK",
    bhk: [2, 3, 4],
    possession: "July 2030",
    status: "Under construction",
    rera: [{ number: "P02400009910" }],
    order: 6,
    overview: "2, 3 and 4 BHK apartments by Godrej Properties in Gaganpahad, Rajendra Nagar. Under construction, with possession in July 2030.",
  }),
  project({
    slug: "godrej-epoque",
    name: "Godrej Epoque",
    type: "Apartment",
    developer: "godrej-properties",
    area: "kokapet",
    locality: "Neopolis",
    configuration: "3, 3.5, 4 BHK",
    bhk: [3, 3.5, 4],
    status: "New launch",
    // RERA from the official Godrej brochure (Epoque_Flipchart, page 1), supplied by the client.
    rera: [{ number: "P02400011291" }],
    // From the official brochure, which marks its images "AI generated image used for
    // representational purposes only" (page 1): shown as "Representational image".
    // Cover: the only image showing the building (clubhouse with the tower behind).
    // No dining or people-led scenes (rooftop terrace, staircase) are used.
    images: [
      representational("godrej-epoque/2.webp", "Glass-fronted clubhouse beside the Godrej Epoque tower at dusk"),
      representational("godrej-epoque/3.webp", "Arrival driveway at the tower entrance, lit at dusk"),
      representational("godrej-epoque/4.webp", "Children's play area with the towers behind"),
    ],
    order: 7,
    overview: "3, 3.5 and 4 BHK apartments by Godrej Properties in Neopolis, Kokapet. A new launch.",
  }),
  project({
    slug: "godrej-brooklyn-avenue",
    name: "Godrej Brooklyn Avenue",
    type: "Apartment",
    developer: "godrej-properties",
    area: "kukatpally",
    locality: "KPHB Phase 4",
    configuration: "3, 4 BHK",
    bhk: [3, 4],
    possession: "2031",
    status: "New launch",
    rera: [{ number: "P02200010981" }],
    // From the official brochure (RERA P02200010981): pages marked "Artistic impression".
    images: [
      render("godrej-brooklyn-avenue/1.webp", "Godrej Brooklyn Avenue's towers rising above trees in morning light"),
      render("godrej-brooklyn-avenue/2.webp", "Tree-lined pocket garden walkway between the towers"),
      render("godrej-brooklyn-avenue/3.webp", "Children's play area with a Brooklyn Bridge themed climbing frame"),
      render("godrej-brooklyn-avenue/4.webp", "Landscaped podium with a skating path and play area"),
      render("godrej-brooklyn-avenue/5.webp", "Home theatre room with tiered lounge seating"),
    ],
    order: 8,
    overview: "3 and 4 BHK apartments by Godrej Properties in KPHB Phase 4, Kukatpally. A new launch, with possession in 2031.",
  }),
  project({
    slug: "sonthalia-ecorise-by-sreenivasa",
    name: "Sonthalia Ecorise by Sreenivasa",
    type: "Apartment",
    developer: "sreenivasa-constructions",
    area: "rajendra-nagar",
    locality: "Gaganpahad",
    configuration: "3, 4 BHK",
    bhk: [3, 4],
    areaSqft: { min: 2250, max: 4695 },
    possession: "2031",
    status: "New launch",
    rera: [{ number: "P02400010642" }],
    images: [
      render("sonthalia-ecorise-by-sreenivasa/1.webp", "Sonthalia Ecorise towers at sunset beside the road"),
      render("sonthalia-ecorise-by-sreenivasa/2.webp", "Clubhouse at Sonthalia Ecorise"),
      render("sonthalia-ecorise-by-sreenivasa/3.webp", "Shared workspace from above, Sonthalia Ecorise"),
    ],
    order: 9,
    overview: "3 and 4 BHK apartments by Sreenivasa Constructions in Gaganpahad, Rajendra Nagar, from 2,250 to 4,695 sq.ft. A new launch, with possession in 2031.",
  }),
  project({
    slug: "brigade-barcelona",
    name: "Brigade Barcelona",
    type: "Apartment",
    developer: "brigade-group",
    area: "kokapet",
    locality: "Neopolis",
    configuration: "3, 3.5, 4 BHK",
    bhk: [3, 3.5, 4],
    possession: "2031",
    status: "New launch",
    rera: [{ number: "P02400011156" }],
    featured: true,
    images: [
      render("brigade-barcelona/1.webp", "Brigade Barcelona's tower rising above greenery"),
      render("brigade-barcelona/2.webp", "Landscaped garden paths and fire-pit pavilion at Brigade Barcelona"),
      render("brigade-barcelona/3.webp", "Rooftop pool at sunset, Brigade Barcelona"),
      render("brigade-barcelona/4.webp", "Deep planted balcony at Brigade Barcelona"),
      render("brigade-barcelona/5.webp", "Brick and stone façade under a banyan tree at Brigade Barcelona"),
    ],
    order: 10,
    overview: "3, 3.5 and 4 BHK apartments by Brigade Group in Neopolis, Kokapet. A new launch, with possession in 2031.",
  }),
  project({
    slug: "vaishnaoi-southwoods",
    name: "Vaishnaoi Southwoods",
    type: "Villa",
    developer: "vaishnaoi-group",
    area: "mamidipally",
    locality: "Shamshabad–Mamidipally Road",
    configuration: "4, 5 BHK",
    bhk: [4, 5],
    status: "Under construction",
    rera: [{ number: "P02400008419" }],
    featured: true,
    images: [
      render("vaishnaoi-southwoods/1.webp", "Aerial view of the villa community at Vaishnaoi Southwoods"),
      render("vaishnaoi-southwoods/2.webp", "Clubhouse at dusk, Vaishnaoi Southwoods"),
      render("vaishnaoi-southwoods/3.webp", "Central park between villa streets at Vaishnaoi Southwoods"),
    ],
    order: 11,
    overview: "4 and 5 BHK villas by Vaishnaoi Group on the Shamshabad–Mamidipally Road. Under construction.",
  }),
  project({
    slug: "vaishnaoi-garuda",
    name: "Vaishnaoi Garuda",
    type: "Apartment",
    developer: "vaishnaoi-group",
    area: "mamidipally",
    locality: "Mamidipally",
    configuration: "2, 3 BHK",
    bhk: [2, 3],
    areaSqft: { min: 1303, max: 2113 },
    possession: "2030",
    status: "Under construction",
    rera: [{ number: "P02400009380" }],
    images: [
      render("vaishnaoi-garuda/1.webp", "Vaishnaoi Garuda's towers across a lawn"),
      render("vaishnaoi-garuda/2.webp", "Football pitch and basketball court from above, Vaishnaoi Garuda"),
      render("vaishnaoi-garuda/3.webp", "Shaded social seating beneath the towers at Vaishnaoi Garuda"),
      render("vaishnaoi-garuda/4.webp", "Community plaza at Vaishnaoi Garuda"),
      render("vaishnaoi-garuda/5.webp", "Clubhouse frontage on the road, Vaishnaoi Garuda"),
    ],
    order: 12,
    overview: "2 and 3 BHK apartments by Vaishnaoi Group in Mamidipally, from 1,303 to 2,113 sq.ft. Under construction, with possession in 2030.",
  }),
  // Sources (docs/CONTENT.md):
  //   [B] the developer's official brochure, "643402835O-1757133844255.pdf"
  //       (Vision Infra, www.vidipl.com), supplied by the client; kept at
  //       incoming/vision/arsha-brochure.pdf (not committed). pN = page N.
  //   [M] the developer's message to the client: "VISION'S ARSHA – Lifestyle
  //       Apartments @ Tellapur, on 100 feet Road …" (every fact used below is
  //       also in [B]).
  // Left out: price (none given); possession (not stated); status (not stated);
  // "78% open space" ([M] only, not in [B]); "first-of-its-kind" ([B] p5).
  // Map: [M] https://goo.gl/maps/oLRxkmxaa2XMy1Pw8 (could not be resolved to
  // coordinates), so the page keeps the "Search on Google Maps" link.
  // Images: renders from [B] (p10: "The brochure is conceptual presentation
  // only and not a legal offering"), shown as "Artist's impression".
  project({
    slug: "visions-arsha",
    name: "Vision's Arsha", // [B] p1 "Vision's ARSHA"
    aliases: ["Arsha", "Vision Arsha", "Visions Arsha"],
    type: "Apartment", // [B] p2 "premium residences", p7–p8 floor plans
    developer: "vision-infra", // [B] p1 "A project by Vision Infra"
    area: "kollur", // Tellapur is listed under Kollur (content/areas.ts)
    locality: "Tellapur", // [B] p1 "Tellapur, Hyderabad", p2
    configuration: "2, 2.5, 3, 3.5 BHK", // [B] p7–p8 area statements, [M]
    bhk: [2, 2.5, 3, 3.5],
    // [B] p7 (Blocks A, D, G) and p8 (Blocks B, C, E, F): saleable 1,390
    // (2 and 2.5 BHK), 1,625 / 1,845 / 2,000 / 2,115 (3 BHK), 2,355 / 2,700 (3.5 BHK).
    areaSqft: { min: 1390, max: 2700 },
    rera: [{ number: "P01100005595" }], // [B] p1 "TS RERA Regn. No. - P01100005595", [M]
    images: [
      render("visions-arsha/1.webp", "Vision's Arsha towers seen from the road"), // [B] p2 "Front elevation", 3042×1838
      render("visions-arsha/2.webp", "Master plan of Vision's Arsha: seven towers around a central courtyard beside the 100 ft road"), // [B] p6, 3309×3322
      render("visions-arsha/3.webp", "Clubhouse and swimming pool at Vision's Arsha"), // [B] p4 "Club House", 1579×1024
      render("visions-arsha/4.webp", "Central park from above at Vision's Arsha"), // [B] p3 "Central Park – Aerial View", 2001×1149
      render("visions-arsha/5.webp", "Jungle play area with swings under the stilt at Vision's Arsha"), // [B] p3 "Jungle Play Area – Stilt", 1840×1149
    ],
    order: 13,
    // [B] p2: 11 acres, 7 towers, "DS + 28 Floors", 1561 units, on the 100 ft road.
    // [B] p5: 3.5-acre central courtyard. [B] p3–p4: 45,000 sq.ft clubhouse,
    // 10,000 sq.ft sports complex, 90+ amenities. [B] p6: temple (master plan
    // item 21). [B] p9: one EV charging point for each apartment.
    overview:
      "2, 2.5, 3 and 3.5 BHK apartments by Vision Infra in Tellapur, Kollur, from 1,390 to 2,700 sq.ft: 1,561 homes in seven towers of 28 floors on 11 acres, beside a 100 ft road and around a 3.5-acre central courtyard. The community has a 45,000 sq.ft clubhouse, a 10,000 sq.ft sports complex and 90+ amenities, a temple within the grounds, and an EV charging point for each apartment.",
  }),
];

/**
 * Every listing on the site. In `npm run dev` only, the clearly marked
 * samples in content/properties.sample.ts are added, so the plot and
 * commercial layouts can be reviewed before real listings exist.
 * `process.env.NODE_ENV` is inlined at build time, so a production build
 * drops this branch and never includes the sample file
 * (scripts/check-content.mjs verifies it).
 */
export const properties: Property[] =
  process.env.NODE_ENV === "development"
    ? [
        ...listed,
        // eslint-disable-next-line @typescript-eslint/no-require-imports -- dev-only, dropped from production builds (see above)
        ...(require("./properties.sample") as typeof import("./properties.sample")).sampleProperties,
      ]
    : listed;

/**
 * Homepage Featured rows: `featured` projects that have a real cover image
 * (a project on the branded card or a card-only image is skipped automatically).
 */
export const featuredProperties = properties
  .filter((p) => p.featured && !!p.images?.[0])
  .sort((a, b) => a.order - b.order)
  .slice(0, 4);

export const propertyBySlug = (slug: string) => properties.find((p) => p.slug === slug);

/** All types a property counts as (main type first). */
export const typesOf = (p: Property): PropertyType[] => [p.type, ...(p.alsoTypes ?? [])];

/** First real photo, or undefined (then the branded project card is shown). */
export const coverOf = (p: Property): ImageRef | undefined => p.images?.[0];

/** What a listing card shows: the cover, else the card-only image. */
export const cardCoverOf = (p: Property): ImageRef | undefined => coverOf(p) ?? p.cardImage;

/**
 * Same type or same area, up to 3, never the property itself. Same-area
 * matches first. Plots and commercial spaces only suggest their own type.
 */
export function similarProperties(p: Property, limit = 3): Property[] {
  const own = p.type === "Plot" || p.type === "Commercial";
  return properties
    .filter((o) => o.slug !== p.slug && (own ? o.type === p.type : typesOf(o).some((t) => typesOf(p).includes(t)) || o.area === p.area))
    .sort((a, b) => Number(b.area === p.area) - Number(a.area === p.area) || a.order - b.order)
    .slice(0, limit);
}

export const countByType = (type: PropertyType) => properties.filter((p) => typesOf(p).includes(type)).length;
export const countByArea = (slug: string) => properties.filter((p) => p.area === slug).length;
export const countByDeveloper = (slug: string) => properties.filter((p) => p.developer === slug).length;
