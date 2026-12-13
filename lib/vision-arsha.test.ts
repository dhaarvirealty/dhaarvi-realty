import { describe, expect, it } from "vitest";
import { properties, countByArea, countByDeveloper } from "@/content/properties";
import { developers, developerBySlug } from "@/content/developers";
import { logoCredits, projectCredits } from "@/content/credits";
import { imageSizes } from "@/content/image-sizes";
import { founder, hero, story, developerShortNames, partnerDevelopers } from "@/content/home";
import { filterOptions, filterProperties } from "./filters";
import { searchProperties } from "./search";
import { PAGES, projectDescription, projectTitle } from "./seo";
import { developerLine } from "./category-hero";
import { heroSlides } from "./hero";
import { realEstateAgent, residence } from "./schema";

const A = properties.find((p) => p.slug === "visions-arsha")!;

describe("Vision's Arsha: facts from the Vision Infra brochure only", () => {
  it("brochure pages 1–9 (and the developer's message)", () => {
    expect(A.name).toBe("Vision's Arsha");
    expect(A).toMatchObject({ developer: "vision-infra", area: "kollur", locality: "Tellapur", type: "Apartment", configuration: "2, 2.5, 3, 3.5 BHK", bhk: [2, 2.5, 3, 3.5] });
    expect(A.areaSqft).toEqual({ min: 1390, max: 2700 });
    expect(A.rera).toEqual([{ number: "P01100005595" }]);
  });

  it("description: the brochure's numbers, no superlatives, no 78% open space", () => {
    for (const f of ["1,561 homes", "seven towers", "28 floors", "11 acres", "100 ft road", "3.5-acre central courtyard", "45,000 sq.ft clubhouse", "10,000 sq.ft sports complex", "90+ amenities", "temple", "EV charging point for each apartment"])
      expect(A.overview, f).toContain(f);
    expect(A.overview).not.toMatch(/78|open space|first.of.its.kind|best|finest|luxur/i);
  });

  it("left out: price, possession, status, map embed; not featured; listed last", () => {
    expect(A.priceMin).toBeUndefined();
    expect(A.possession).toBeUndefined();
    expect(A.status).toBeUndefined();
    expect(A.location).toBeUndefined();
    expect(A.featured).toBe(false);
    expect(A.order).toBe(Math.max(...properties.map((p) => p.order)));
  });

  it("five brochure renders: cover >= 1600px, all <= 2400px, labelled Artist's impression, credited", () => {
    expect(A.images).toHaveLength(5);
    for (const [i, img] of A.images!.entries()) {
      expect(img.src).toBe(`/projects/visions-arsha/${i + 1}.webp`);
      expect(img.imageKind).toBe("render");
      expect(img.alt).toContain("Vision's Arsha");
      const [w, h] = imageSizes[img.src as keyof typeof imageSizes];
      expect(Math.max(w, h)).toBeLessThanOrEqual(2400);
      const c = projectCredits.find((x) => x.file === img.src)!;
      expect(c).toMatchObject({ owner: "Vision Infra", basis: "Developer brochure", sourcePage: "https://www.vidipl.com" });
      expect(c.note).toMatch(/^Vision Infra brochure: .*page \d+/);
    }
    expect(imageSizes["/projects/visions-arsha/1.webp"][0]).toBeGreaterThanOrEqual(1600);
  });
});

describe("Vision Infra: the sixth developer", () => {
  it("developer with website and the brochure logo (transparent PNG, credited)", () => {
    const d = developerBySlug("vision-infra")!;
    expect(d).toMatchObject({ name: "Vision Infra", website: "https://www.vidipl.com", logo: { src: "/partners/vision-infra.png", width: 2519, height: 1081 } });
    expect(logoCredits.find((c) => c.file === "/partners/vision-infra.png")).toMatchObject({ owner: "Vision Infra", basis: "Developer brochure" });
    expect(countByDeveloper("vision-infra")).toBe(1);
    expect(countByArea("kollur")).toBe(2);
  });

  it("every developer list comes from the data: six names everywhere", () => {
    expect(partnerDevelopers.map((d) => d.slug)).toEqual(developers.map((d) => d.slug));
    expect(developerShortNames()).toBe("Prestige, Godrej, Brigade, Vaishnaoi, Sreenivasa and Vision Infra");
    expect(hero.intro).toContain("Vaishnaoi, Sreenivasa and Vision Infra across Hyderabad");
    const full = "Prestige Group, Godrej Properties, Brigade Group, Vaishnaoi Group, Sreenivasa Constructions and Vision Infra";
    expect(story[0]).toContain(full);
    expect(founder!.story![0]).toContain(full);
    expect(PAGES.about.description).toContain("Sreenivasa and Vision Infra homes");
    expect(PAGES.properties.description).toContain("Vision Infra in six Hyderabad areas");
    expect(PAGES.contact.description).toContain("any of our six developers");
    expect(developerLine("apartment")).toBe("From Prestige Group, Godrej Properties, Brigade Group and 3 more.");
  });

  it("no hard-coded five-area list left: Our story names all six areas", () => {
    expect(story[1]).toBe("We help buyers compare projects in Rajendra Nagar, Kokapet, Mamidipally, Kollur, Kukatpally and Gachibowli, and stay with them from the first call to booking.");
  });

  it("Home hero: one slide per developer, Arsha included", () => {
    expect(new Set(heroSlides.map((s) => s.developer)).size).toBe(6);
    expect(heroSlides.map((s) => s.slug)).toContain("visions-arsha");
  });
});

describe("Finding Vision's Arsha", () => {
  const top = (q: string) => searchProperties(q).map((r) => r.property.slug);
  it.each(["arsha", "vision arsha", "vision's arsha", "vision infra", "visions arsha"])("search %s: Arsha first", (q) => {
    expect(top(q)[0]).toBe("visions-arsha");
  });
  it("search tellapur finds it (with the other Tellapur listing)", () => {
    expect(top("tellapur")).toContain("visions-arsha");
  });
  it("filters: developer Vision Infra, area Kollur, 2.5 BHK", () => {
    expect(filterProperties(properties, { developer: "vision-infra" }).map((p) => p.slug)).toEqual(["visions-arsha"]);
    expect(filterProperties(properties, { area: "kollur" }).map((p) => p.slug)).toContain("visions-arsha");
    expect(filterOptions(properties).beds.map((o) => o.value)).toContain("2.5");
  });
});

describe("SEO and JSON-LD", () => {
  it("title, description and Residence", () => {
    expect(projectTitle(A)).toBe("Vision's Arsha – 2, 2.5, 3, 3.5 BHK apartments in Kollur | Dhaarvi Realty");
    const d = projectDescription(A);
    expect(d).toContain("Vision Infra");
    expect(d.length).toBeLessThanOrEqual(160);
    const ld = JSON.stringify(residence(A));
    expect(ld).toContain("P01100005595");
    expect(ld).toContain("Kollur, Hyderabad");
  });
  it("RealEstateAgent: one phone", () => {
    const agent = realEstateAgent() as unknown as { contactPoint: unknown[] };
    expect(agent.contactPoint).toHaveLength(1);
  });
});
