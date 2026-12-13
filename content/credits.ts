// IMAGE CREDITS: one entry per image file the site ships, with where it came
// from and on what basis it's used. Kept in step with public/ by hand; the
// /credits page shows the entries that need a credit line.
//
// - Project images: renders from the developer's own website or a brochure
//   hosted there (domain verified against the developer's LinkedIn page).
//   Godrej: the official brochure, downloaded by the client (godrejproperties.com
//   refuses automated access); only pages marked "Artistic impression".
//   Shown with an "Artist's impression" label. Images the developer marks as
//   AI-generated / representational (Godrej Epoque) are shown with a
//   "Representational image" label instead, and only when no render exists. Basis is the developer's own
//   publication; the client confirms permission with each developer.
// - Partner logos: the developer's official file, untouched.
// - Atmosphere photos (public/sample/): Unsplash (https://unsplash.com/license),
//   general mood only. None shows a Dhaarvi project and they must never be
//   used for one.
// - Area photos (public/areas/): Wikimedia Commons, licences that allow
//   commercial use, credited on /credits as the licence requires.

export type CreditBasis =
  | "Developer official site"
  | "Developer brochure"
  | "Developer brochure — marked AI-generated/representational by the developer"
  | "Unsplash Licence"
  | "CC BY 2.0"
  /** Share-alike: an adapted version (our crop) carries the same licence. */
  | "CC BY-SA 4.0"
  | "CC BY 3.0"
  | "CC BY 4.0";

export type Credit = {
  /** Path under public/, e.g. "/projects/brigade-barcelona/1.webp" */
  file: string;
  usedFor: string;
  /** Who holds the rights: the developer, or the photographer. */
  owner: string;
  /** The original file (or brochure PDF, with the page in `note`). */
  sourceUrl: string;
  /** The page that publishes it. */
  sourcePage: string;
  basis: CreditBasis;
  licenceUrl?: string;
  note?: string;
};

const PRESTIGE = "Prestige Estates Projects Ltd (Prestige Group)";
const BRIGADE = "Brigade Enterprises Ltd (Brigade Group)";
const VAISHNAOI = "Vaishnaoi Group";
const SREENIVASA = "Sreenivasa Constructions";
const GODREJ = "Godrej Properties Ltd";
const VISION = "Vision Infra";

const dev = (file: string, sourceUrl: string, sourcePage: string, owner: string, basis: CreditBasis, note?: string): Credit => ({
  file,
  usedFor: `Project image: ${file.split("/")[2]}`,
  owner,
  sourceUrl,
  sourcePage,
  basis,
  ...(note ? { note } : {}),
});

const TPC = "https://www.prestigeconstructions.com/residential-projects/hyderabad/the-prestige-city-rajendra-nagar/apartment";
const PGG = "https://www.prestigeconstructions.com/residential-projects/hyderabad/prestige-golden-grove";
// Official pages; their disclaimer: "All plans, renders and models displayed herein are artist's perceptions".
const PCL = "https://www.prestigeconstructions.com/residential-projects/hyderabad/prestige-clairemont";
const PRW = "https://www.prestigeconstructions.com/residential-projects/hyderabad/prestige-vaishnaoi-rainbow-waters";
const BB = "https://www.brigadegroup.com/residential/projects/hyderabad/brigade-barcelona";
const BB_PDF = "https://d1di04ifehjy6m.cloudfront.net/media/filer_public/1b/7b/1b7b3c68-2058-4f1d-99c4-7cafe84546c5/brigade_barcelona_digital_brochure.pdf";
const VSW = "https://www.vaishnaoigroup.com/southwoods";
const VG = "https://www.vaishnaoigroup.com/garuda";
const ECO = "https://sreenivasa.in/residential-apartment/rajendra-nagar/ecorise/";
const PRESTIGE_CDN = "https://dsc1bri60i31v.cloudfront.net/projectgallery/";
const PRESTIGE_CDN2 = "https://d1t2fddy6amcvs.cloudfront.net/projectgallery/";
const GARUDA_UP = "https://vaishnaoigroup.com/garuda/wp-content/uploads/2025/04/";
const ECO_UP = "https://sreenivasa.in/wp-content/uploads/";
const GODREJ_SITE = "https://www.godrejproperties.com";
const GEP = (page: number) =>
  `Official brochure "Lowres_GPNH-05_ Godrej Epoque_Flipchart" (RERA P02400011291), page ${page}. Page 1 states "AI generated image used for representational purposes only"; shown with a "Representational image" label. Supplied by the client`;
const VISION_SITE = "https://www.vidipl.com";
const ARSHA_PDF = (page: number) =>
  `Vision Infra brochure: official Vision's Arsha brochure "643402835O-1757133844255.pdf" (TS RERA P01100005595), page ${page}; image extracted as embedded, not cropped. Supplied by the client`;
const GBA_PDF = (page: number) =>
  `Official brochure "Godrej HYD_Brochure-29-06-26" (RERA P02200010981), page ${page}, marked "Artistic impression. Not actual site image."; supplied by the client`;

export const projectCredits: Credit[] = [
  dev("/projects/the-prestige-city/1.webp", `${PRESTIGE_CDN}12312fee-74b6-479d-8d27-f207bae04c97.webp`, TPC, PRESTIGE, "Developer official site"),
  dev("/projects/the-prestige-city/2.webp", `${PRESTIGE_CDN}78827d55-0f20-43dd-aa46-e5ecdf64fad3.webp`, TPC, PRESTIGE, "Developer official site"),
  dev("/projects/the-prestige-city/3.webp", `${PRESTIGE_CDN}724cc809-2ba4-44ed-a5e7-3e54bba99bc5.webp`, TPC, PRESTIGE, "Developer official site"),
  dev("/projects/the-prestige-city/4.webp", `${PRESTIGE_CDN}e2331e3d-0789-49da-9041-191dd98279e2.webp`, TPC, PRESTIGE, "Developer official site"),
  dev("/projects/the-prestige-city/5.webp", `${PRESTIGE_CDN}67d6d77e-ccf8-4009-90a4-c9cb914b2517.webp`, TPC, PRESTIGE, "Developer official site"),

  dev("/projects/prestige-spring-heights/card.webp", `${PRESTIGE_CDN2}8f4e34b0-4725-4f2f-bd63-1fd918e40275.webp`, "https://www.prestigeconstructions.com/residential-projects/hyderabad/prestige-spring-heights", PRESTIGE, "Developer official site", "820px official image: listing card only"),

  dev("/projects/prestige-golden-grove/1.webp", `${PRESTIGE_CDN2}e6dfa5eb-0c62-4321-a041-40ae59c49ea0.webp`, PGG, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-golden-grove/2.webp", `${PRESTIGE_CDN2}7bb38a34-2dac-4bb1-aec4-772500e4fa8b.webp`, PGG, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-golden-grove/3.webp", `${PRESTIGE_CDN2}2ad32fae-fadf-458a-aea2-647749bc214e.webp`, PGG, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-golden-grove/4.webp", `${PRESTIGE_CDN2}6e6c1aaf-9102-4b5a-bf64-cd9116e6e7f7.webp`, PGG, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-golden-grove/5.webp", `${PRESTIGE_CDN2}099a821c-69c7-4277-9f59-4409e2e2f072.webp`, PGG, PRESTIGE, "Developer official site"),

  dev("/projects/prestige-clairemont/1.webp", `${PRESTIGE_CDN}566f179a-bf98-4739-8dea-67cb887b68bb.jpeg`, PCL, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-clairemont/2.webp", `${PRESTIGE_CDN}188ee253-7520-4a92-8236-80b2de568119.jpeg`, PCL, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-clairemont/3.webp", `${PRESTIGE_CDN}ba8e01cf-a616-4f29-a59c-f0774130d176.jpeg`, PCL, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-clairemont/4.webp", `${PRESTIGE_CDN}ead5eda4-09f6-4d0c-9cd2-34101aaee4fe.jpeg`, PCL, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-clairemont/5.webp", `${PRESTIGE_CDN}0f20ff29-5bd2-4dec-a49d-0de7658899d1.jpeg`, PCL, PRESTIGE, "Developer official site"),

  dev("/projects/prestige-vaishnaoi-rainbow-waters/1.webp", `${PRESTIGE_CDN}469624c0-4af8-4b71-ab1e-ece166f0b0e1.jpeg`, PRW, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-vaishnaoi-rainbow-waters/2.webp", `${PRESTIGE_CDN}bb307132-ad03-40b3-98d9-68f37e4764b2.jpeg`, PRW, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-vaishnaoi-rainbow-waters/3.webp", `${PRESTIGE_CDN}f976a01f-c094-4274-963c-3991300c4192.jpeg`, PRW, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-vaishnaoi-rainbow-waters/4.webp", `${PRESTIGE_CDN}3d93c6fd-0646-431c-b33e-c7e76de80d83.jpeg`, PRW, PRESTIGE, "Developer official site"),
  dev("/projects/prestige-vaishnaoi-rainbow-waters/5.webp", `${PRESTIGE_CDN}ea3e845e-99a0-48d2-b4ad-f92fe6004e59.jpeg`, PRW, PRESTIGE, "Developer official site"),

  dev("/projects/brigade-barcelona/1.webp", BB_PDF, BB, BRIGADE, "Developer brochure", "Brochure page 2"),
  dev("/projects/brigade-barcelona/2.webp", BB_PDF, BB, BRIGADE, "Developer brochure", "Brochure page 8"),
  dev("/projects/brigade-barcelona/3.webp", BB_PDF, BB, BRIGADE, "Developer brochure", "Brochure page 12"),
  dev("/projects/brigade-barcelona/4.webp", BB_PDF, BB, BRIGADE, "Developer brochure", "Brochure page 13"),
  dev("/projects/brigade-barcelona/5.webp", BB_PDF, BB, BRIGADE, "Developer brochure", "Brochure page 5"),

  dev("/projects/vaishnaoi-southwoods/1.webp", `${VSW}/assets/img/info-floor-plans-bg.webp`, VSW, VAISHNAOI, "Developer official site"),
  dev("/projects/vaishnaoi-southwoods/2.webp", `${VSW}/assets/img/info-aminities-bg.webp`, VSW, VAISHNAOI, "Developer official site"),
  dev("/projects/vaishnaoi-southwoods/3.webp", `${VSW}/assets/img/info-testmonial-bg.webp`, VSW, VAISHNAOI, "Developer official site"),

  dev("/projects/vaishnaoi-garuda/1.webp", `${GARUDA_UP}1920x1080-banner-01.jpg`, VG, VAISHNAOI, "Developer official site"),
  dev("/projects/vaishnaoi-garuda/2.webp", `${GARUDA_UP}05.-PLAY-COURTS.webp`, VG, VAISHNAOI, "Developer official site"),
  dev("/projects/vaishnaoi-garuda/3.webp", `${GARUDA_UP}07.-SOCIAL-SEATING-CO-WORKING-SPACE.webp`, VG, VAISHNAOI, "Developer official site"),
  dev("/projects/vaishnaoi-garuda/4.webp", `${GARUDA_UP}08.-COMMUNITY-HUB-WITH-SKATE-PLAZA.webp`, VG, VAISHNAOI, "Developer official site"),
  dev("/projects/vaishnaoi-garuda/5.webp", `${GARUDA_UP}Clubhouse_hires_01.webp`, VG, VAISHNAOI, "Developer official site"),

  dev("/projects/sonthalia-ecorise-by-sreenivasa/1.webp", `${ECO_UP}2026/03/ecorise-elevation-Godrays.webp`, ECO, SREENIVASA, "Developer official site"),
  dev("/projects/sonthalia-ecorise-by-sreenivasa/2.webp", `${ECO_UP}2026/04/clubhouse.webp`, ECO, SREENIVASA, "Developer official site"),
  dev("/projects/sonthalia-ecorise-by-sreenivasa/3.webp", `${ECO_UP}2026/04/sreenivasa-ecorise-02.webp`, ECO, SREENIVASA, "Developer official site"),

  dev("/projects/godrej-brooklyn-avenue/1.webp", GODREJ_SITE, GODREJ_SITE, GODREJ, "Developer brochure", GBA_PDF(9)),
  dev("/projects/godrej-brooklyn-avenue/2.webp", GODREJ_SITE, GODREJ_SITE, GODREJ, "Developer brochure", GBA_PDF(17)),
  dev("/projects/godrej-brooklyn-avenue/3.webp", GODREJ_SITE, GODREJ_SITE, GODREJ, "Developer brochure", GBA_PDF(19)),
  dev("/projects/godrej-brooklyn-avenue/4.webp", GODREJ_SITE, GODREJ_SITE, GODREJ, "Developer brochure", GBA_PDF(18)),
  dev("/projects/godrej-brooklyn-avenue/5.webp", GODREJ_SITE, GODREJ_SITE, GODREJ, "Developer brochure", GBA_PDF(28)),

  ...([[2, 16], [3, 14], [4, 25]] as const).map(([file, page]) =>
    dev(`/projects/godrej-epoque/${file}.webp`, GODREJ_SITE, GODREJ_SITE, GODREJ, "Developer brochure — marked AI-generated/representational by the developer", GEP(page)),
  ),

  ...([[1, 2], [2, 6], [3, 4], [4, 3], [5, 3]] as const).map(([file, page]) =>
    dev(`/projects/visions-arsha/${file}.webp`, VISION_SITE, VISION_SITE, VISION, "Developer brochure", ARSHA_PDF(page)),
  ),
];

export const logoCredits: Credit[] = [
  { file: "/partners/prestige-group.svg", usedFor: "Partner logo", owner: PRESTIGE, sourceUrl: "https://d1t2fddy6amcvs.cloudfront.net/images/logo.svg", sourcePage: "https://www.prestigeconstructions.com/", basis: "Developer official site" },
  { file: "/partners/brigade-group.svg", usedFor: "Partner logo", owner: BRIGADE, sourceUrl: "https://d1di04ifehjy6m.cloudfront.net/media/filer_public/8f/24/8f248f87-e2ef-46f8-952b-ff2a3b2fdf9e/89x102_-_full_logo.svg", sourcePage: "https://www.brigadegroup.com/", basis: "Developer official site" },
  { file: "/partners/vaishnaoi-group.png", usedFor: "Partner logo", owner: VAISHNAOI, sourceUrl: "https://assets.vaishnaoigroup.com/home/logo.png", sourcePage: "https://www.vaishnaoigroup.com/", basis: "Developer official site" },
  {
    file: "/partners/godrej-properties.svg",
    usedFor: "Partner logo",
    owner: GODREJ,
    sourceUrl: GODREJ_SITE,
    sourcePage: GODREJ_SITE,
    basis: "Developer official site",
    note: "Official SVG saved manually from godrejproperties.com by the site owner (the site refuses automated access). Unaltered; contained no scripts or external references.",
  },
  {
    file: "/partners/vision-infra.png",
    usedFor: "Partner logo",
    owner: VISION,
    sourceUrl: VISION_SITE,
    sourcePage: VISION_SITE,
    basis: "Developer brochure",
    note: "Vector logo on page 1 of the official Vision's Arsha brochure (supplied by the client), rendered to a transparent PNG at 16x. Not redrawn or recoloured; the words “A project by” beside it are left out.",
  },
  { file: "/partners/sreenivasa-constructions.webp", usedFor: "Partner logo", owner: SREENIVASA, sourceUrl: "https://sreenivasa.in/wp-content/uploads/2026/03/sreenivasa-constructions-logo-scaled.webp", sourcePage: "https://sreenivasa.in/", basis: "Developer official site" },
];

const unsplash = (file: string, id: string, photographer: string, usedFor: string): Credit => ({
  file,
  usedFor,
  owner: photographer,
  sourceUrl: `https://unsplash.com/photos/${id}`,
  sourcePage: `https://unsplash.com/photos/${id}`,
  basis: "Unsplash Licence",
  licenceUrl: "https://unsplash.com/license",
});

export const atmosphereCredits: Credit[] = [
  unsplash("/sample/type-apartments.webp", "4KRJEfaqY-A", "Eduardo Alvarado", "Apartments card"),
  unsplash("/sample/type-villas.webp", "ylyn5r4vxcA", "Alejandra Cifre González", "Villas card"),
  unsplash("/sample/enquiry-interior.webp", "CCQi3pV95k0", "Clay Banks", "Enquiry card"),
];

export const areaCredits: Credit[] = [
  {
    file: "/areas/kokapet.webp",
    usedFor: "Kokapet area tile",
    owner: "Mohammad Anees Qamar",
    sourceUrl: "https://upload.wikimedia.org/wikipedia/commons/f/f4/Kokapet_Financial_District_Skyline_%E2%80%93_View_from_Neopolis.jpg",
    sourcePage: "https://commons.wikimedia.org/wiki/File:Kokapet_Financial_District_Skyline_%E2%80%93_View_from_Neopolis.jpg",
    basis: "CC BY 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by/4.0/",
    note: "Resized and converted to WebP",
  },
  {
    file: "/areas/mamidipally.webp",
    usedFor: "Mamidipally – RGIA Road area tile",
    owner: "Nikhil B",
    sourceUrl: "https://upload.wikimedia.org/wikipedia/commons/c/cd/RGIA_26112021_2.jpg",
    sourcePage: "https://commons.wikimedia.org/wiki/File:RGIA_26112021_2.jpg",
    basis: "CC BY 3.0",
    licenceUrl: "https://creativecommons.org/licenses/by/3.0/",
    note: "Resized and converted to WebP",
  },
  {
    file: "/areas/kukatpally.webp",
    usedFor: "Kukatpally area tile",
    owner: "abhinaba",
    sourceUrl: "https://upload.wikimedia.org/wikipedia/commons/a/ac/Malysian_township_at_Kukatpally.jpg",
    sourcePage: "https://commons.wikimedia.org/wiki/File:Malysian_township_at_Kukatpally.jpg",
    basis: "CC BY 2.0",
    licenceUrl: "https://creativecommons.org/licenses/by/2.0/",
    note: "Resized and converted to WebP",
  },
  {
    file: "/areas/gachibowli.webp",
    usedFor: "Gachibowli area tile",
    owner: "CityOrdinary",
    sourceUrl: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Raidurgam_lake.jpg",
    sourcePage: "https://commons.wikimedia.org/wiki/File:Raidurgam_lake.jpg",
    basis: "CC BY-SA 4.0",
    licenceUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    // Commons: "picture of raidurgam lake looking towards knowledge city", camera at 17.425141, 78.371565 (Raidurg).
    note: "“Raidurgam lake”. Cropped (top third removed, leaving out a construction crane), resized and converted to WebP. This adaptation is shared under the same CC BY-SA 4.0 licence",
  },
];

export const credits: Credit[] = [...projectCredits, ...logoCredits, ...atmosphereCredits, ...areaCredits];

/** Shorthand for an atmosphere image reference. Alt text describes the photo itself. */
export function atmosphere(file: string, alt: string) {
  return { src: `/sample/${file}`, alt, sample: true as const };
}
