import type { Developer } from "@/lib/types";

// Developers Dhaarvi works with. Without a logo the name is set as a text
// wordmark. Logos are the official files from each developer's own website,
// untouched (sources in content/credits.ts). Add one at
// public/partners/<slug>.svg (or .png/.webp, transparent background) and e.g.
//   logo: { src: "/partners/prestige-group.svg", width: 240, height: 80 },
//   logoMode: "original", // only if the mark must keep its colours at rest
//   logoOn: "dark",       // only if the file is drawn for dark backgrounds
// See docs/CONTENT.md.
export const developers: Developer[] = [
  { slug: "prestige-group", name: "Prestige Group", shortName: "Prestige", logo: { src: "/partners/prestige-group.svg", width: 48, height: 59 } },
  // Official SVG saved from godrejproperties.com by the site owner (the site refuses automated access); unaltered.
  { slug: "godrej-properties", name: "Godrej Properties", shortName: "Godrej", logo: { src: "/partners/godrej-properties.svg", width: 213, height: 44 } },
  { slug: "brigade-group", name: "Brigade Group", shortName: "Brigade", logo: { src: "/partners/brigade-group.svg", width: 89, height: 102, ink: { x: 1.68, y: 5.04, width: 84.68, height: 88.07 } } },
  // The only full-size transparent logo on vaishnaoigroup.com is white (for dark backgrounds).
  { slug: "vaishnaoi-group", name: "Vaishnaoi Group", shortName: "Vaishnaoi", logo: { src: "/partners/vaishnaoi-group.png", width: 968, height: 320 }, logoOn: "dark" },
  {
    slug: "sreenivasa-constructions",
    name: "Sreenivasa Constructions",
    shortName: "Sreenivasa",
    logo: { src: "/partners/sreenivasa-constructions.webp", width: 2560, height: 1152, ink: { x: 84, y: 273, width: 2335, height: 557 } },
  },
  // Logo: the vector artwork on page 1 of the official Vision's Arsha brochure
  // (incoming/vision/arsha-brochure.pdf, supplied by the developer via the
  // client), rendered at 16x with pdf.js to a transparent PNG. Not redrawn or
  // recoloured; only the page's white fill and the separate black words
  // "A project by" beside the mark were left out. Credit in content/credits.ts.
  {
    slug: "vision-infra",
    name: "Vision Infra",
    website: "https://www.vidipl.com", // brochure p10
    logo: { src: "/partners/vision-infra.png", width: 2519, height: 1081 },
  },
];

export const developerBySlug = (slug?: string) => (slug ? developers.find((d) => d.slug === slug) : undefined);
