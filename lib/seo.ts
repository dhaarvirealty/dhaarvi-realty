import type { Metadata } from "next";
import type { Property } from "./types";
import { SITE_URL } from "./site";
import { countWord, formatRent, placeLine, plural } from "./format";
import { approvalLabel, CATEGORY_PAGES, hasListings, listingsIn, facingLabel, fitOutLabel, isCommercial, isLand, isRent, type PageCategory, homeCategoriesIntro } from "./category";
import { heroImages } from "./category-hero";
import { settings } from "@/content/settings";
import { areaNames, clientFacts, developerCount, developerShortNames } from "@/content/home";
import { areaBySlug, areas } from "@/content/areas";
import { developerBySlug } from "@/content/developers";

/**
 * Search metadata in one place: canonical URLs, page titles and descriptions,
 * project titles, the sitemap list and which hosts may be indexed.
 * lib/seo.test.ts checks the rules (lengths, uniqueness, canonical shape).
 */

export const SITE_NAME = "Dhaarvi Realty";

/** The only host search engines may index. Every other host (*.vercel.app, www, localhost) gets X-Robots-Tag noindex from proxy.ts. */
export const CANONICAL_HOST = new URL(SITE_URL).host;
export const NOINDEX = "noindex, nofollow";

/** The X-Robots-Tag a response on `host` must carry, or null on the real domain. */
export function robotsHeaderFor(host: string | null): string | null {
  const name = (host ?? "").split(":")[0].toLowerCase();
  return name === CANONICAL_HOST ? null : NOINDEX;
}

/** https://dhaarvirealty.in + path: no www, no trailing slash, no query string. */
export function canonicalUrl(path: string): string {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, "");
  return clean ? `${SITE_URL}${clean.startsWith("/") ? clean : `/${clean}`}` : SITE_URL;
}

/** Date the listed content last changed. Bump it when pages or projects change (sitemap lastModified). */
export const CONTENT_UPDATED = "2026-12-12";

type PageSeo = { path: string; title: string; description: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" };

const phone = settings.phone;

/** Descriptions built from the data: the full wording when it fits 160 characters, else the shorter one. */
export const fit = (full: string, short: string) => (full.length <= 160 ? full : short);

/** Every indexable page except projects (those come from content/properties.ts). Order = sitemap order. */
export const PAGES = {
  home: {
    path: "/",
    // ≤ 60 characters: "Flats" (the usual Indian word for apartments) leaves room for all four.
    title: `${SITE_NAME} · Hyderabad Flats, Villas, Plots, Commercial`,
    // From the listings: "Dhaarvi Realty, authorised sales partner: 9 apartment projects and 2 with
    // villas across 5 Hyderabad areas, plus plots and commercial spaces on request."
    description: `${SITE_NAME}, authorised sales partner: ${homeCategoriesIntro()}`,
    priority: 1,
    changeFrequency: "weekly",
  },
  properties: {
    path: "/properties",
    title: "Properties",
    description: fit(
      `Apartments and villas by ${developerShortNames()} in ${areaNames}, Hyderabad.`,
      `Apartments and villas by ${developerShortNames()} in ${countWord(areas.length)} Hyderabad areas, with filters for area, developer and BHK.`,
    ),
    priority: 0.9,
    changeFrequency: "weekly",
  },
  about: {
    path: "/about",
    title: "About",
    description: `About Dhaarvi Realty, Hyderabad: ${clientFacts.yearsExperience} years and ${clientFacts.clientDeals} client deals as a sales partner for ${developerShortNames()} homes.`,
    priority: 0.6,
    changeFrequency: "monthly",
  },
  contact: {
    path: "/contact",
    title: "Contact",
    description: fit(
      `Contact Dhaarvi Realty in Hyderabad: WhatsApp or call ${phone}, or send an enquiry about a ${developerShortNames("or")} project.`,
      `Contact Dhaarvi Realty in Hyderabad: WhatsApp or call ${phone}, or send an enquiry about a project from any of our ${countWord(developerCount)} developers.`,
    ),
    priority: 0.6,
    changeFrequency: "monthly",
  },
  privacy: {
    path: "/privacy",
    title: "Privacy policy",
    description:
      "How Dhaarvi Realty collects, uses and protects the details you share through this website's enquiry form, on WhatsApp and by phone.",
    priority: 0.2,
    changeFrequency: "yearly",
  },
  terms: {
    path: "/terms",
    title: "Terms of use",
    description:
      "Terms for using dhaarvirealty.in: where project information comes from, why prices are on request, and why nothing here is an offer or a guarantee.",
    priority: 0.2,
    changeFrequency: "yearly",
  },
  credits: {
    path: "/credits",
    title: "Image credits",
    description:
      "Where the images on dhaarvirealty.in come from: developers' own renders, licensed area photographs and atmosphere photos.",
    priority: 0.1,
    changeFrequency: "yearly",
  },
} satisfies Record<string, PageSeo>;

/**
 * The branded default share image (app/opengraph-image.tsx). Pages that set
 * their own openGraph replace the inherited one, so they name it explicitly.
 */
export const DEFAULT_SHARE_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Dhaarvi Realty: Building trust, creating landmarks" };

/** Metadata for a page: title, description, canonical and matching Open Graph and Twitter fields. */
export function pageMetadata(page: PageSeo & { absoluteTitle?: boolean }): Metadata {
  const url = canonicalUrl(page.path);
  const title = page.path === "/" || page.absoluteTitle ? { absolute: page.title } : page.title;
  return {
    title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      url,
      title: page.title === PAGES.home.title ? page.title : `${page.title} · ${SITE_NAME}`,
      description: page.description,
      images: [DEFAULT_SHARE_IMAGE],
    },
    twitter: { card: "summary_large_image", images: [DEFAULT_SHARE_IMAGE.url] },
  };
}

/** /launching: the holding page. Never indexed, never in the sitemap. */
export const LAUNCHING = {
  path: "/launching",
  title: "Launching soon",
  description: `Dhaarvi Realty's website is launching soon. Until then, WhatsApp or call ${phone} about apartments and villas in Hyderabad.`,
};

export const launchingMetadata: Metadata = {
  title: LAUNCHING.title,
  description: LAUNCHING.description,
  robots: { index: false, follow: false },
};

export const NOT_FOUND = {
  title: "Page not found",
  description:
    "This page isn't on dhaarvirealty.in. Search projects by name, developer or area, or go back to the Dhaarvi Realty home page.",
};

/* ---------- Projects ---------- */

/** "2–4 BHK apartments & villas", "3, 4 BHK apartments", "4, 5 BHK villas". */
export function configurationLabel(p: Pick<Property, "configuration" | "type">): string {
  const c = p.configuration.replace(/;\s*/g, " & ");
  if (/apartment|villa|plot|commercial/i.test(c)) return c;
  return `${c} ${p.type === "Villa" ? "villas" : p.type === "Plot" ? "plots" : p.type === "Commercial" ? "commercial spaces" : "apartments"}`;
}

const n = (v: number) => v.toLocaleString("en-IN");
const span = (r: { min: number; max: number }, unit: string) => (r.min === r.max ? `${n(r.min)} ${unit}` : `${n(r.min)}–${n(r.max)} ${unit}`);

/**
 * What a listing is, for titles and descriptions. Homes: the configuration
 * ("3, 4 BHK apartments"). Plots: "150–300 sq.yd plots". Commercial:
 * "2,400 sq.ft office for rent". Only the facts on file.
 */
export function listingLabel(p: Property): string {
  if (isLand(p)) return [p.plot?.plotSizeSqYd && span(p.plot.plotSizeSqYd, "sq.yd"), "plots"].filter(Boolean).join(" ");
  if (isCommercial(p))
    return [p.areaSqft && span(p.areaSqft, "sq.ft"), p.commercial?.spaceType ?? "commercial space", isRent(p) ? "for rent" : "for sale"]
      .filter(Boolean)
      .join(" ");
  return configurationLabel(p);
}

/**
 * Absolute titles, no template:
 * "<Project> – <configuration> in <area> | Dhaarvi Realty",
 * "<Name> – <sizes> plots in <area> | Dhaarvi Realty",
 * "<Name> – <sq ft> <type> for rent in <area> | Dhaarvi Realty".
 */
export function projectTitle(p: Property): string {
  if (p.seo?.title) return p.seo.title;
  const area = areaBySlug(p.area)?.name;
  return `${p.name} – ${listingLabel(p)}${area ? ` in ${area}` : ""} | ${SITE_NAME}`;
}

const DESC_MIN = 120;
const DESC_MAX = 160;

/**
 * Developer, place, possession and every RERA number, from content only, in
 * 120–160 characters. Long place names shorten first (locality dropped, then
 * "Hyderabad"); short descriptions get "Price on request" and a sign-off.
 */
export function projectDescription(p: Property): string {
  if (p.seo?.description) return p.seo.description;
  const developer = developerBySlug(p.developer)?.name;
  const area = areaBySlug(p.area)?.name;
  const rera = p.rera.length > 0 && `TS RERA ${p.rera.map((r) => r.number).join(", ")}.`;
  const rent = isRent(p) && p.commercial?.rentPerMonth;
  const facts = (
    isLand(p)
      ? [facingLabel(p) && `${facingLabel(p)}.`, approvalLabel(p) && `${approvalLabel(p)}.`, rera]
      : isCommercial(p)
        ? [fitOutLabel(p) && `${fitOutLabel(p)}.`, p.commercial?.availableFrom && `Available from ${p.commercial.availableFrom}.`, rent && `Rent ${formatRent(rent)}.`, rera]
        : [p.possession && `Possession ${p.possession}.`, rera]
  ).filter(Boolean) as string[];
  const places = [`${placeLine(p.locality, area)}, Hyderabad`, area ? `${area}, Hyderabad` : "Hyderabad", area ?? "Hyderabad"];
  const onRequest = isRent(p) ? (rent ? [] : ["Rent on request."]) : p.priceMin || p.priceMax || p.plot?.pricePerSqYd ? [] : ["Price on request."];
  const extras = [...onRequest, "Enquire with Dhaarvi Realty."];

  let best = "";
  for (const place of places) {
    const core = [`${p.name}: ${listingLabel(p)}${developer ? ` by ${developer}` : ""} in ${place}.`, ...facts].join(" ");
    if (core.length > DESC_MAX) continue;
    best = core;
    for (const extra of extras) {
      if (best.length >= DESC_MIN) break;
      if (`${best} ${extra}`.length <= DESC_MAX) best = `${best} ${extra}`;
    }
    break;
  }
  return best || `${p.name}: ${listingLabel(p)}. ${facts.join(" ")}`.slice(0, DESC_MAX);
}

export function projectMetadata(p: Property): Metadata {
  const url = canonicalUrl(`/properties/${p.slug}`);
  const description = projectDescription(p);
  const title = projectTitle(p);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", url, title, description },
  };
}

/* ---------- Category pages (/apartments, /villas, /plots, /commercial) ---------- */

/** "9 apartment projects by 5 developers across 5 Hyderabad areas", from the listings. */
function categoryReach(c: "apartment" | "villa"): string {
  const list = listingsIn(c);
  const devs = new Set(list.map((p) => p.developer).filter(Boolean)).size;
  const areaCount = new Set(list.map((p) => p.area)).size;
  const what = c === "apartment" ? plural(list.length, "apartment project") : `${plural(list.length, "project")} with villas`;
  return `${what} by ${plural(devs, "developer")} across ${plural(areaCount, "Hyderabad area")}`;
}

/**
 * Title and description of each category page (all four are indexed).
 * Apartments and villas: from the listings, ending on "Our team guides you
 * from shortlist to booking." Plots and commercial: the listing version once
 * the category has listings, else the requirement-page version (what the page
 * offers today: a shortlist on request and the guide).
 */
export const CATEGORY_SEO: Record<PageCategory, { title: string; description: string }> = {
  apartment: {
    title: "Apartments for sale in Hyderabad",
    description: `${categoryReach("apartment")}, prices on request. Our team guides you from shortlist to booking.`,
  },
  villa: {
    title: "Villas for sale in Hyderabad",
    description: `Villas in Hyderabad: ${categoryReach("villa")}, with prices on request. Our team guides you from shortlist to booking.`,
  },
  plot: {
    title: "Plots for sale in Hyderabad",
    description: hasListings("plot")
      ? "Open plots in approved layouts across Hyderabad, with plot size, facing, approval and RERA details for each. Our team guides you from shortlist to booking."
      : "Looking for a plot in Hyderabad? Tell our team your size, area and budget for a shortlist, and see what to check before buying a plot.",
  },
  commercial: {
    title: "Commercial spaces for rent in Hyderabad",
    description: hasListings("commercial")
      ? "Offices, shops and showrooms for rent across Hyderabad, with size, fit-out, rent, deposit and lock-in for each. Our team guides you from shortlist to booking."
      : "Looking for an office, shop or showroom to rent in Hyderabad? Tell our team your size, area and budget, and see how a commercial lease works.",
  },
};

export function categoryPageMetadata(c: PageCategory): Metadata {
  const { title, description } = CATEGORY_SEO[c];
  const url = canonicalUrl(CATEGORY_PAGES[c].path);
  // Plots and commercial: their opengraph-image.tsx (the illustration) is the
  // share image, so none is set here. Others: the hero's first photo, else
  // the branded card.
  if (c === "plot" || c === "commercial") {
    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", url, title, description },
      twitter: { card: "summary_large_image", title, description },
    };
  }
  const first = heroImages(c)[0];
  const image = first ? { url: first.src, width: first.width, height: first.height, alt: first.alt } : DEFAULT_SHARE_IMAGE;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", siteName: SITE_NAME, locale: "en_IN", url, title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}
