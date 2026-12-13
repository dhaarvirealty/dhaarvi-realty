import { describe, expect, it } from "vitest";
import { properties } from "@/content/properties";
import { sampleProperties } from "@/content/properties.sample";
import { developers } from "@/content/developers";
import { areas } from "@/content/areas";
import { footerNav, mainNav } from "@/content/navigation";
import { commercialGuide, plotGuide } from "@/content/category-guides";
import {
  categoryAreaHref,
  categoryNavLinks,
  hasListings,
  heroFacts,
  categoryCountLine,
  homeCategoriesIntro,
  interestFromParam,
  interestOptions,
  requirementMessage,
  keyLine,
  leaseTerms,
  liveCategoryPages,
  priceLine,
  whatsappMessage,
} from "@/lib/category";
import { availableFilters, filterOptions, filterProperties } from "@/lib/filters";
import { BUDGETS } from "@/lib/format";
import { buildIndex, searchProperties, suggest } from "@/lib/search";
import { listingSchema } from "@/lib/schema";
import { CATEGORY_SEO, categoryPageMetadata, projectDescription, projectTitle } from "@/lib/seo";
import { buildEnquiryEmail } from "@/lib/enquiry-email";
import sitemap from "@/app/sitemap";

// Tests run with NODE_ENV=test: `properties` is the real listings only, as in
// production. `withSamples` stands in for a site that has plot and commercial listings.
const withSamples = [...properties, ...sampleProperties];
const sample = (slug: string) => sampleProperties.find((p) => p.slug === slug)!;
const slugs = (list: { slug: string }[]) => list.map((p) => p.slug);

describe("no plot or commercial listings (today): nothing new is visible", () => {
  it("has no plot or commercial listings, and no samples", () => {
    expect(hasListings("plot")).toBe(false);
    expect(hasListings("commercial")).toBe(false);
    expect(properties.some((p) => p.devSample)).toBe(false);
  });

  it("plots and commercial are requirement pages: in the nav, footer and sitemap, not in filters or search", () => {
    expect(liveCategoryPages()).toEqual(["apartment", "villa"]);
    expect(categoryNavLinks()).toEqual([
      { label: "Apartments", href: "/apartments" },
      { label: "Villas", href: "/villas" },
      { label: "Plots", href: "/plots" },
      { label: "Commercial", href: "/commercial" },
    ]);
    expect(mainNav.map((l) => l.label)).toEqual(["Home", "About", "Apartments", "Villas", "Plots", "Commercial", "Contact"]);
    expect(footerNav.find((c) => c.heading === "Categories")?.links.map((l) => l.label)).toEqual(["Apartments", "Villas", "Plots", "Commercial"]);
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain("https://dhaarvirealty.in/plots");
    expect(urls).toContain("https://dhaarvirealty.in/commercial");
  });

  it("plots and commercial: indexed, own titles, 120–160 character descriptions, illustration share image", () => {
    expect(CATEGORY_SEO.plot.title).toBe("Plots for sale in Hyderabad");
    expect(CATEGORY_SEO.commercial.title).toBe("Commercial spaces for rent in Hyderabad");
    const descriptions = Object.values(CATEGORY_SEO).map((s) => s.description);
    expect(new Set(descriptions).size).toBe(descriptions.length);
    for (const c of ["plot", "commercial"] as const) {
      const m = categoryPageMetadata(c);
      expect(m.robots).toBeUndefined();
      expect(m.description!.length).toBeGreaterThanOrEqual(120);
      expect(m.description!.length).toBeLessThanOrEqual(160);
      expect(m.description).not.toMatch(/approval and RERA details for each|rent, deposit and lock-in for each/);
      // The share image is the route's opengraph-image (the drawing), not set here.
      expect((m.openGraph as { images?: unknown }).images).toBeUndefined();
    }
  });

  it("areas link to every project there until the category has listings", () => {
    expect(categoryAreaHref("plot", "kokapet")).toBe("/properties?area=kokapet");
    expect(categoryAreaHref("commercial", "kollur")).toBe("/properties?area=kollur");
    expect(categoryAreaHref("plot", "kokapet", withSamples)).toBe("/plots?area=kokapet");
  });

  it("guides are general: no numbers, prices or rates", () => {
    expect(plotGuide.points.map((p) => p.title)).toEqual([
      "Layout approval and LP number",
      "TS RERA registration",
      "Clear title and encumbrance certificate",
      "Road width and access",
      "Facing",
      "Layout amenities",
    ]);
    expect(commercialGuide.points).toHaveLength(3);
    for (const g of [plotGuide, commercialGuide]) {
      const text = [g.intro, ...g.points.flatMap((p) => [p.title, p.text])].join(" ");
      expect(text).not.toMatch(/\d|₹|%|lakh|crore|sq\.? ?ft|per cent/i);
    }
  });

  it("/properties: Type offers only Apartment and Villa; no Buy/Rent toggle", () => {
    expect(filterOptions(properties).types.map((t) => t.value)).toEqual(["apartment", "villa"]);
    expect(availableFilters(properties).deal).toBe(false);
    // A deal or type param from an old link changes nothing / finds nothing.
    expect(filterProperties(properties, { deal: "rent" })).toHaveLength(properties.length);
    expect(filterProperties(properties, { type: "plot" })).toEqual([]);
  });

  it("enquiry form always offers all four (requirements, not listings); ?interest= pre-selects known values only", () => {
    expect(interestOptions()).toEqual([
      { value: "apartment", label: "Apartment" },
      { value: "villa", label: "Villa" },
      { value: "plot", label: "Plots" },
      { value: "commercial", label: "Commercial space" },
    ]);
    expect(interestFromParam("plot")).toBe("plot");
    expect(interestFromParam("commercial")).toBe("commercial");
    expect(interestFromParam("castle")).toBe("");
    expect(interestFromParam(null)).toBe("");
  });

  it("Home: plots and commercial are “on request”, never counted; cards ask for the requirement", () => {
    expect(homeCategoriesIntro()).toBe(
      `${properties.filter((p) => p.type === "Apartment" || p.alsoTypes?.includes("Apartment")).length} apartment projects and ${
        properties.filter((p) => p.type === "Villa" || p.alsoTypes?.includes("Villa")).length
      } with villas across 6 Hyderabad areas, plus plots and commercial spaces on request.`,
    );
    expect(homeCategoriesIntro()).toBe("12 apartment projects and 2 with villas across 6 Hyderabad areas, plus plots and commercial spaces on request.");
    expect(categoryCountLine("plot")).toBeUndefined();
    expect(categoryCountLine("commercial")).toBeUndefined();
    expect(requirementMessage("plot")).toBe("Hello Dhaarvi Realty, I'm looking for a plot. Could your team help?");
    expect(requirementMessage("commercial")).toBe("Hello Dhaarvi Realty, I'm looking for a commercial space for rent. Could your team help?");
  });

  it.each(["plot", "plots", "open plot", "land", "venture", "layout", "office", "shop", "showroom", "commercial", "rent", "lease", "warehouse"])(
    "search “%s” finds nothing and suggests nothing",
    (q) => {
      expect(searchProperties(q)).toEqual([]);
      expect(suggest(q)).toEqual([]);
    },
  );
});

describe("with plot and commercial listings (the dev samples)", () => {
  it("all four categories have listings", () => {
    expect(liveCategoryPages(withSamples)).toEqual(["apartment", "villa", "plot", "commercial"]);
  });

  it("Home counts listings once they exist", () => {
    expect(homeCategoriesIntro(withSamples)).toBe(
      "12 apartment projects and 2 with villas across 6 Hyderabad areas, plus 2 plot layouts and 2 commercial spaces for rent.",
    );
    expect(categoryCountLine("plot", withSamples)).toBe("2 layouts");
    expect(categoryCountLine("commercial", withSamples)).toBe("2 spaces for rent");
    const onlyPlots = [...properties, ...sampleProperties.filter((p) => p.type === "Plot").slice(0, 1)];
    expect(homeCategoriesIntro(onlyPlots)).toBe(
      "12 apartment projects and 2 with villas across 6 Hyderabad areas, plus 1 plot layout, and commercial spaces on request.",
    );
  });

  it("Type gains Plot and Commercial; Buy/Rent appears; Rent keeps rent listings only", () => {
    expect(filterOptions(withSamples).types.map((t) => t.value)).toEqual(["apartment", "villa", "plot", "commercial"]);
    expect(availableFilters(withSamples).deal).toBe(true);
    expect(slugs(filterProperties(withSamples, { deal: "rent" }))).toEqual(["sample-commercial-space-a", "sample-commercial-space-b"]);
    expect(filterProperties(withSamples, { deal: "buy" }).some((p) => p.listing === "rent")).toBe(false);
  });

  it("Rent uses the monthly budget bands, matched on the monthly rent", () => {
    expect(filterOptions(withSamples, "rent").budget.map((b) => b.label)).toEqual(BUDGETS.rent.map((b) => b.label));
    expect(filterOptions(withSamples).budget.map((b) => b.label)).toEqual(BUDGETS.sale.map((b) => b.label));
    expect(slugs(filterProperties(withSamples, { deal: "rent", budget: "rent-1l-2l" }))).toEqual(["sample-commercial-space-a"]); // ₹1.20 L
    expect(filterProperties(withSamples, { deal: "rent", budget: "rent-under-25k" })).toEqual([]);
  });

  const index = buildIndex(withSamples, developers, areas);
  const found = (q: string) => slugs(searchProperties(q, index).map((r) => r.property));
  it.each(["plot", "plots", "open plot", "land", "venture", "layout"])("search “%s” finds the plots", (q) => {
    expect(found(q)).toEqual(["sample-plot-layout-a", "sample-plot-layout-b"]);
  });
  it.each(["office", "shop", "showroom", "commercial", "warehouse"])("search “%s” finds the commercial spaces", (q) => {
    expect(found(q)).toEqual(["sample-commercial-space-a", "sample-commercial-space-b"]);
  });
  it.each(["rent", "lease", "office for rent"])("search “%s” finds the rent listings", (q) => {
    expect(found(q)).toEqual(["sample-commercial-space-a", "sample-commercial-space-b"]);
  });
  it("suggests the type and “For rent”", () => {
    // The type suggestion opens the category page (the dev build has the samples, so /plots exists there).
    expect(suggest("plots", index).some((s) => s.kind === "type" && s.slug === "plot")).toBe(true);
    expect(suggest("rent", index).some((s) => s.href === "/properties?deal=rent")).toBe(true);
  });
});

describe("cards, facts and wording", () => {
  it("key line and price per category; missing facts are left out", () => {
    expect(keyLine(sample("sample-plot-layout-a"))).toBe("150 – 300 sq.yd · East, North facing · HMDA approved");
    expect(keyLine(sample("sample-commercial-space-a"))).toBe("2,400 sq.ft · Warm shell · ₹1.20 L / month");
    expect(keyLine(sample("sample-plot-layout-b"))).toBe("");
    expect(priceLine(sample("sample-plot-layout-a"))).toBe("₹60 L – 1.20 Cr");
    expect(priceLine(sample("sample-plot-layout-b"))).toBe("Price on request");
    expect(priceLine(sample("sample-commercial-space-a"))).toBe("₹1.20 L / month");
    expect(priceLine(sample("sample-commercial-space-b"))).toBe("Rent on request");
  });

  it("key facts and lease terms show only what is on file", () => {
    expect(heroFacts(sample("sample-plot-layout-b"))).toEqual([]);
    expect(heroFacts(sample("sample-commercial-space-b"))).toEqual([{ label: "Space", value: "Shop" }]);
    expect(leaseTerms(sample("sample-commercial-space-a")).map((t) => t.label)).toEqual([
      "Rent per month",
      "Security deposit",
      "Maintenance",
      "Lock-in",
      "Available from",
      "Fit-out",
      "Floor",
      "Parking",
    ]);
    expect(leaseTerms(sample("sample-commercial-space-b"))).toEqual([]);
  });

  it("WhatsApp message names the listing, and says “for rent” where it applies", () => {
    expect(whatsappMessage(sample("sample-commercial-space-a"))).toBe("Hello Dhaarvi Realty, I'd like to know more about SAMPLE Commercial Space A (for rent).");
    expect(whatsappMessage(properties[0])).toBe(`Hello Dhaarvi Realty, I'd like to know more about ${properties[0].name}.`);
  });

  it("enquiry email shows the listing's category", () => {
    const mail = buildEnquiryEmail({ name: "Test", phone: "+919876543210", email: "", interest: "", area: "", contactBy: "whatsapp", message: "", property: properties[0].slug });
    expect(mail.text).toContain("Category: Apartment (for sale)");
  });
});

describe("SEO for plots and commercial", () => {
  it("titles follow the category formats", () => {
    expect(projectTitle(sample("sample-plot-layout-a"))).toBe("SAMPLE Plot Layout A – 150–300 sq.yd plots in Kollur | Dhaarvi Realty");
    expect(projectTitle(sample("sample-commercial-space-a"))).toBe("SAMPLE Commercial Space A – 2,400 sq.ft office for rent in Kokapet | Dhaarvi Realty");
    expect(projectTitle(sample("sample-commercial-space-b"))).toBe("SAMPLE Commercial Space B – shop for rent in Kukatpally | Dhaarvi Realty");
  });

  it.each(sampleProperties.map((p) => [p.slug, p] as const))("%s: description 120–160 characters, facts only", (_, p) => {
    const d = projectDescription(p);
    expect(d.length).toBeGreaterThanOrEqual(120);
    expect(d.length).toBeLessThanOrEqual(160);
  });

  it("JSON-LD: a Place with only the facts on file; an offer only with a price or rent", () => {
    const types = (slug: string) => (listingSchema(sample(slug))["@graph"] as unknown as { "@type": string }[]).map((n) => n["@type"]);
    expect(types("sample-commercial-space-a")).toEqual(["Place", "OfferForLease", "BreadcrumbList"]);
    expect(types("sample-plot-layout-a")).toEqual(["Place", "OfferForPurchase", "BreadcrumbList"]);
    expect(types("sample-plot-layout-b")).toEqual(["Place", "BreadcrumbList"]);
    const place = (listingSchema(sample("sample-plot-layout-b"))["@graph"] as unknown as Record<string, unknown>[])[0];
    expect(place.additionalProperty).toBeUndefined();
    expect(place.geo).toBeUndefined();
  });
});

describe("budget bands", () => {
  it.each(Object.entries(BUDGETS))("%s bands are contiguous, from 0 to no limit", (_, bands) => {
    expect(bands[0].min).toBe(0);
    expect(bands.at(-1)!.max).toBe(Infinity);
    bands.slice(1).forEach((b, i) => expect(b.min).toBe(bands[i].max));
  });
});
