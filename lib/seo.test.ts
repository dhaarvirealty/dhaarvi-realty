import { afterEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";
import jsonld, { type Options } from "jsonld";
import { properties } from "@/content/properties";
import { areas } from "@/content/areas";
import { developerBySlug } from "@/content/developers";
import { areaBySlug } from "@/content/areas";
import { settings } from "@/content/settings";
import sitemap from "@/app/sitemap";
import { robotsRules } from "@/app/robots";
import { jsonLdText } from "@/components/seo/JsonLd";
import { SITE_URL } from "./site";
import { founderPerson, realEstateAgent, residence, webSite } from "./schema";
import { CATEGORY_SEO, CONTENT_UPDATED } from "./seo";
import {
  LAUNCHING,
  NOT_FOUND,
  PAGES,
  canonicalUrl,
  launchingMetadata,
  pageMetadata,
  projectDescription,
  projectMetadata,
  projectTitle,
  robotsHeaderFor,
} from "./seo";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

/* C1: duplicate-site guard */
describe("X-Robots-Tag by host (proxy.ts)", () => {
  const call = async (host: string, path = "/") => {
    const { proxy } = await import("@/proxy");
    return proxy(new NextRequest(`https://${host}${path}`, { headers: { host } }));
  };

  it("leaves dhaarvirealty.in indexable", async () => {
    expect((await call("dhaarvirealty.in")).headers.get("x-robots-tag")).toBeNull();
    expect((await call("dhaarvirealty.in", "/properties/the-prestige-city")).headers.get("x-robots-tag")).toBeNull();
  });

  it.each(["dhaarvi-realty.vercel.app", "dhaarvi-realty-git-dev-dhaarvirealty.vercel.app", "www.dhaarvirealty.in", "localhost:3000"])(
    "sends noindex, nofollow on %s",
    async (host) => {
      expect((await call(host)).headers.get("x-robots-tag")).toBe("noindex, nofollow");
      expect((await call(host, "/about")).headers.get("x-robots-tag")).toBe("noindex, nofollow");
    },
  );

  it("ignores NEXT_PUBLIC_ALLOW_INDEXING", async () => {
    vi.stubEnv("NEXT_PUBLIC_ALLOW_INDEXING", "true");
    expect((await call("dhaarvi-realty.vercel.app")).headers.get("x-robots-tag")).toBe("noindex, nofollow");
    expect((await call("dhaarvirealty.in")).headers.get("x-robots-tag")).toBeNull();
  });

  it("also tags 404 rewrites on other hosts", async () => {
    const res = await call("dhaarvi-realty.vercel.app", "/properties/no-such-project");
    expect(res.status).toBe(404);
    expect(res.headers.get("x-robots-tag")).toBe("noindex, nofollow");
  });

  it("matches the host without port and case", () => {
    expect(robotsHeaderFor("DhaarviRealty.in:443")).toBeNull();
    expect(robotsHeaderFor(null)).toBe("noindex, nofollow");
  });
});

/* C2: canonical URLs */
describe("canonical URLs", () => {
  it("are https://dhaarvirealty.in + path, no www, no trailing slash, no query", () => {
    expect(canonicalUrl("/")).toBe("https://dhaarvirealty.in");
    expect(canonicalUrl("/about/")).toBe("https://dhaarvirealty.in/about");
    expect(canonicalUrl("/properties?type=villa&sort=new")).toBe("https://dhaarvirealty.in/properties");
    expect(canonicalUrl("contact#form")).toBe("https://dhaarvirealty.in/contact");
  });

  const shape = /^https:\/\/dhaarvirealty\.in(\/[a-z0-9-]+)*$/;

  it.each(Object.values(PAGES))("$path has a canonical and a matching og:url", (page) => {
    const m = pageMetadata(page);
    expect(m.alternates?.canonical).toBe(canonicalUrl(page.path));
    expect(m.alternates?.canonical).toMatch(shape);
    expect((m.openGraph as { url?: string }).url).toBe(m.alternates?.canonical);
  });

  it.each(Object.values(PAGES))("$path keeps a 1200×630 share image", (page) => {
    const og = pageMetadata(page).openGraph as { images?: { url: string; width: number; height: number }[]; title?: string; description?: string };
    expect(og.images).toEqual([expect.objectContaining({ url: "/opengraph-image", width: 1200, height: 630 })]);
    expect(og.title).toContain(page.path === "/" ? page.title : `${page.title} · Dhaarvi Realty`);
    expect(og.description).toBe(page.description);
  });

  it.each(properties.map((p) => [p.slug, p] as const))("/properties/%s has its canonical", (slug, p) => {
    const m = projectMetadata(p);
    expect(m.alternates?.canonical).toBe(`${SITE_URL}/properties/${slug}`);
    expect(m.alternates?.canonical).toMatch(shape);
  });
});

/* C3: /launching */
describe("/launching", () => {
  it("is noindex, nofollow", () => {
    expect(launchingMetadata.robots).toEqual({ index: false, follow: false });
  });

  it("is not in the sitemap and is disallowed in robots.txt", () => {
    expect(sitemap().some((e) => e.url.includes(LAUNCHING.path))).toBe(false);
    const rules = robotsRules(true).rules;
    expect(Array.isArray(rules) ? rules : [rules]).toContainEqual(expect.objectContaining({ disallow: expect.arrayContaining([LAUNCHING.path]) }));
  });
});

/* C4: sitemap and robots */
describe("sitemap.xml and robots.txt", () => {
  const entries = sitemap();
  const urls = entries.map((e) => e.url);

  it("lists every page and every project on https://dhaarvirealty.in, once each", () => {
    for (const p of Object.values(PAGES)) expect(urls).toContain(canonicalUrl(p.path));
    for (const p of properties) expect(urls).toContain(`${SITE_URL}/properties/${p.slug}`);
    for (const path of ["/apartments", "/villas", "/plots", "/commercial"]) expect(urls).toContain(canonicalUrl(path));
    expect(entries).toHaveLength(Object.keys(PAGES).length + 4 + properties.length);
    expect(new Set(urls).size).toBe(urls.length);
    for (const u of urls) expect(new URL(u).host).toBe("dhaarvirealty.in");
    expect(urls.some((u) => u.includes("/tokens"))).toBe(false);
  });

  it("24 URLs on the apex, every lastmod 2026-12-12 or later", () => {
    expect(CONTENT_UPDATED).toBe("2026-12-12");
    expect(entries).toHaveLength(24);
    for (const e of entries) expect(new Date(e.lastModified!).getTime()).toBeGreaterThanOrEqual(Date.parse("2026-12-12"));
  });

  it("gives every entry a valid lastModified", () => {
    for (const e of entries) expect(Number.isNaN(new Date(e.lastModified!).getTime())).toBe(false);
  });

  it("robots.txt points to the sitemap once indexing is on", () => {
    expect(robotsRules(true)).toMatchObject({ sitemap: "https://dhaarvirealty.in/sitemap.xml", host: "https://dhaarvirealty.in" });
  });

  it("robots.txt disallows everything until NEXT_PUBLIC_ALLOW_INDEXING is true", async () => {
    expect(robotsRules(false)).toEqual({ rules: { userAgent: "*", disallow: "/" } });
    vi.stubEnv("NEXT_PUBLIC_ALLOW_INDEXING", "false");
    const { default: robots } = await import("@/app/robots");
    expect(robots()).toEqual({ rules: { userAgent: "*", disallow: "/" } });
  });
});

/* C5: titles and descriptions */
describe("titles and descriptions", () => {
  const all = [
    ...Object.values(PAGES).map((p) => ({ id: p.path, title: p.title, description: p.description })),
    ...properties.map((p) => ({ id: p.slug, title: projectTitle(p), description: projectDescription(p) })),
    { id: LAUNCHING.path, title: LAUNCHING.title, description: LAUNCHING.description },
    { id: "404", title: NOT_FOUND.title, description: NOT_FOUND.description },
    ...Object.entries(CATEGORY_SEO).map(([c, v]) => ({ id: `category ${c}`, title: v.title, description: v.description })),
  ];

  it("category descriptions promise only up to booking", () => {
    for (const v of Object.values(CATEGORY_SEO)) expect(v.description).not.toMatch(/keys|handover|possession of your|registration/i);
    // Categories with listings end on the shortlist-to-booking promise; plots and
    // commercial (requirement pages for now) offer a shortlist on request.
    for (const c of ["apartment", "villa"] as const) expect(CATEGORY_SEO[c].description).toContain("from shortlist to booking");
    for (const c of ["plot", "commercial"] as const) expect(CATEGORY_SEO[c].description).toMatch(/size, area and budget/);
  });

  it("are unique", () => {
    expect(new Set(all.map((a) => a.title)).size).toBe(all.length);
    expect(new Set(all.map((a) => a.description)).size).toBe(all.length);
  });

  it.each(all)("$id: description is 120–160 characters", ({ description }) => {
    expect(description.length).toBeGreaterThanOrEqual(120);
    expect(description.length).toBeLessThanOrEqual(160);
  });

  it("About: Dhaarvi Realty, Hyderabad, 5+ years and 80+ client deals", () => {
    expect(PAGES.about.description).toMatch(/Dhaarvi Realty.*Hyderabad.*5\+ years.*80\+ client deals/);
  });

  it("Home: brand, Hyderabad and all four categories; title ≤ 60, description 120–160, from the data", () => {
    expect(PAGES.home.title).toBe("Dhaarvi Realty · Hyderabad Flats, Villas, Plots, Commercial");
    expect(PAGES.home.title.length).toBeLessThanOrEqual(60);
    const d = PAGES.home.description;
    expect(d.length).toBeGreaterThanOrEqual(120);
    expect(d.length).toBeLessThanOrEqual(160);
    expect(d).toMatch(/^Dhaarvi Realty, authorised sales partner: \d+ apartment projects and \d+ with villas across 6 Hyderabad areas, plus plots and commercial spaces/);
  });

  it.each(properties.map((p) => [p.slug, p] as const))("%s: title format and facts from content", (_, p) => {
    const area = areaBySlug(p.area)!.name;
    expect(projectTitle(p)).toBe(projectTitle(p).replace(/\s+/g, " "));
    expect(projectTitle(p)).toMatch(new RegExp(`^${escape(p.name)} – .*BHK .* in ${escape(area)} \\| Dhaarvi Realty$`));
    const d = projectDescription(p);
    expect(d).toContain(developerBySlug(p.developer)!.name);
    expect(d).toContain(area);
    if (p.possession) expect(d).toContain(`Possession ${p.possession}`);
    for (const r of p.rera) expect(d).toContain(r.number);
  });
});

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/* C7 + JSON-LD validity */
describe("JSON-LD", () => {
  // Offline schema.org context so the parser runs without the network.
  const documentLoader = async (url: string) => {
    if (!/^https?:\/\/schema\.org\/?$/.test(url)) throw new Error(`unexpected context ${url}`);
    return { contextUrl: undefined, documentUrl: url, document: { "@context": { "@vocab": "https://schema.org/" } } };
  };
  type Node = Record<string, unknown>;
  // safe: fail on anything the parser would otherwise drop silently.
  const options = { documentLoader, safe: true } as unknown as Options.Expand;
  const parse = async (data: object) => (await jsonld.expand(JSON.parse(jsonLdText(data)), options)) as Node[];
  const S = (term: string) => `https://schema.org/${term}`;

  it("Home WebSite parses: name, alternateName, url, published by the agent", async () => {
    const [site] = await parse(webSite());
    expect(site["@type"]).toEqual([S("WebSite")]);
    expect(site["@id"]).toBe("https://dhaarvirealty.in/#website");
    expect(site[S("name")]).toEqual([{ "@value": "Dhaarvi Realty" }]);
    expect(site[S("alternateName")]).toEqual([{ "@value": "Dhaarvi Realty Hyderabad" }]);
    expect(site[S("url")]).toEqual([{ "@value": "https://dhaarvirealty.in" }]);
    expect(site[S("publisher")]).toEqual([{ "@id": "https://dhaarvirealty.in/#organization" }]);
    const [agent] = await parse(realEstateAgent());
    expect(agent["@id"]).toBe("https://dhaarvirealty.in/#organization");
  });

  it("Home RealEstateAgent parses and carries only the agreed fields", async () => {
    const [agent] = await parse(realEstateAgent());
    expect(agent["@type"]).toEqual([S("RealEstateAgent")]);
    for (const key of ["name", "logo", "url", "telephone", "areaServed"]) expect(agent).toHaveProperty(S(key));
    for (const key of ["address", "aggregateRating", "review"]) expect(agent).not.toHaveProperty(S(key));
    if (!settings.socials.length) expect(agent).not.toHaveProperty(S("sameAs"));
    const served = (agent[S("areaServed")] as { [k: string]: { "@value": string }[] }[]).map((a) => a[S("name")][0]["@value"]);
    expect(served).toEqual(areas.map((a) => `${a.name}, ${a.city}`));
    expect(served).toHaveLength(6);
  });

  it("Home names the founder: name, title and the About page only", async () => {
    const [agent] = await parse(realEstateAgent());
    const [person] = agent[S("founder")] as Node[];
    expect(person["@type"]).toEqual([S("Person")]);
    expect(person[S("name")]).toEqual([{ "@value": "Sureddy Santosh Reddy" }]);
    expect(person[S("jobTitle")]).toEqual([{ "@value": "Founder & Director" }]);
    expect(person[S("url")]).toEqual([{ "@value": "https://dhaarvirealty.in/about" }]);
    expect(Object.keys(person).sort()).toEqual(["@type", S("jobTitle"), S("name"), S("url")].sort());
  });

  it("/about Person parses with worksFor the organization and the portrait", async () => {
    const [person] = await parse(founderPerson()!);
    expect(person["@type"]).toEqual([S("Person")]);
    expect(person[S("image")]).toEqual([{ "@value": "https://dhaarvirealty.in/brand/founder.webp" }]);
    const [org] = person[S("worksFor")] as Node[];
    expect(org["@id"]).toBe("https://dhaarvirealty.in/#organization");
    expect(Object.keys(person).sort()).toEqual(["@id", "@type", S("image"), S("jobTitle"), S("name"), S("url"), S("worksFor")].sort());
  });

  it.each(properties.map((p) => [p.slug, p] as const))("%s: Residence and BreadcrumbList parse", async (_, p) => {
    const nodes = await parse(residence(p));
    const types = nodes.flatMap((n) => n["@type"] as string[]);
    expect(types).toContain(S("BreadcrumbList"));
    expect(types.some((t) => t === S("ApartmentComplex") || t === S("Residence"))).toBe(true);
  });

  it("escapes < so data can't close the script tag", () => {
    const text = jsonLdText({ name: "</script><b>" });
    expect(text).not.toContain("<");
    expect(JSON.parse(text).name).toBe("</script><b>");
  });
});
