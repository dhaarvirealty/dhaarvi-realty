import { describe, expect, it } from "vitest";
import { possessionYear } from "./format";
import { analyticsQuery, compact, normalize, parseQuery, searchProperties, suggest } from "./search";

const slugs = (q: string) => searchProperties(q).map((r) => r.property.slug);

describe("normalize", () => {
  it("lowercases, strips accents and punctuation", () => {
    expect(normalize("  Mamidipally – RGIA Road ")).toBe("mamidipally rgia road");
    expect(normalize("Kokapét")).toBe("kokapet");
    expect(normalize("Godrej's  Époque!")).toBe("godrej s epoque");
    expect(compact("Rajendra Nagar")).toBe("rajendranagar");
  });

  it("pulls BHK out of the query", () => {
    expect(parseQuery("3 BHK kokapet")).toMatchObject({ tokens: ["kokapet"], bhk: [3] });
    expect(parseQuery("3bhk")).toMatchObject({ tokens: [], bhk: [3] });
    expect(parseQuery("3.5 bhk")).toMatchObject({ tokens: [], bhk: [3.5] });
    expect(parseQuery("bhk").tokens).toEqual([]);
  });
});

describe("searchProperties", () => {
  it("matches an area typed without spaces", () => {
    expect(slugs("rajendranagar")).toEqual(["the-prestige-city", "prestige-spring-heights", "godrej-regal-pavilion", "sonthalia-ecorise-by-sreenivasa"]);
    expect(slugs("Rajendra Nagar")).toEqual(slugs("rajendranagar"));
  });

  it("matches words across fields", () => {
    expect(slugs("godrej kokapet")).toEqual(["godrej-epoque"]);
    expect(slugs("prestige kollur")).toEqual(["prestige-golden-grove"]);
  });

  it("uses area aliases", () => {
    expect(slugs("airport")).toEqual(["vaishnaoi-southwoods", "vaishnaoi-garuda"]);
    expect(slugs("kphb")).toEqual(["godrej-brooklyn-avenue"]);
    expect(slugs("neopolis")).toEqual(expect.arrayContaining(["godrej-epoque", "brigade-barcelona"]));
  });

  it("matches property types, including a township's second type", () => {
    expect(slugs("villa").sort()).toEqual(["the-prestige-city", "vaishnaoi-southwoods"]);
    expect(slugs("villas")).toEqual(slugs("villa"));
  });

  it("filters by BHK", () => {
    const three = slugs("3 bhk");
    expect(three).toContain("prestige-spring-heights");
    expect(three).not.toContain("vaishnaoi-southwoods"); // 4, 5 BHK
    expect(slugs("3.5 bhk").sort()).toEqual(["brigade-barcelona", "godrej-epoque", "visions-arsha"]);
    expect(slugs("5bhk").sort()).toEqual(["prestige-vaishnaoi-rainbow-waters", "vaishnaoi-southwoods"]);
    expect(slugs("2 bhk")).toContain("godrej-regal-pavilion"); // 2, 3, 4 BHK (official page)
  });

  it("returns nothing for unknown words", () => {
    expect(slugs("xyz")).toEqual([]);
    expect(slugs("godrej xyz")).toEqual([]);
  });

  it("ranks exact and prefix name matches first", () => {
    expect(slugs("prestige city")[0]).toBe("the-prestige-city");
    expect(slugs("brigade barcelona")[0]).toBe("brigade-barcelona");
    // "Sreenivasa" is a word of Sonthalia's name and its developer: the name weight (30) wins over developer (20).
    expect(searchProperties("sreenivasa")).toMatchObject([{ score: 30 }]);
  });

  it("ranks name, then developer/area, then locality/alias", () => {
    // "kokapet" is an area for Epoque and Barcelona; nobody's name contains it.
    const kokapet = searchProperties("kokapet");
    expect(kokapet.every((r) => r.score === 20)).toBe(true);
    const budvel = searchProperties("budvel");
    expect(budvel.every((r) => r.score === 10)).toBe(true);
    const godrej = searchProperties("godrej");
    expect(godrej[0].score).toBeGreaterThan(20); // name prefix + developer
  });
});

describe("suggest", () => {
  const kinds = (q: string) => suggest(q).map((s) => `${s.kind}:${s.slug}`);

  it("offers the developer and its projects", () => {
    const s = kinds("godrej");
    expect(s[0]).toMatch(/^project:godrej-/);
    expect(s).toContain("developer:godrej-properties");
  });

  it("offers an area found through an alias", () => {
    const s = suggest("airport");
    expect(s.find((x) => x.kind === "area")).toMatchObject({ slug: "mamidipally", href: "/properties?area=mamidipally" });
    expect(s.find((x) => x.kind === "area")?.detail).toMatch(/Airport/);
  });

  it("offers type and BHK shortcuts", () => {
    expect(kinds("villa")[0]).toBe("type:villa");
    expect(kinds("3 bhk")[0]).toBe("bhk:3");
  });

  it("links projects to their pages", () => {
    expect(suggest("barcelona")[0]).toMatchObject({ kind: "project", href: "/properties/brigade-barcelona" });
  });

  it("is empty for no query or no match", () => {
    expect(suggest("")).toEqual([]);
    expect(suggest("xyz")).toEqual([]);
  });
});

describe("analyticsQuery", () => {
  it("drops phone numbers and emails", () => {
    expect(analyticsQuery("98765 43210")).toBeUndefined();
    expect(analyticsQuery("me@example.com")).toBeUndefined();
    expect(analyticsQuery(" Kokapet ")).toBe("kokapet");
    expect(analyticsQuery("3 bhk")).toBe("3 bhk");
  });
});

describe("possessionYear", () => {
  it("keeps only the year where only the year fits", () => {
    expect(possessionYear("July 2030")).toBe("2030");
    expect(possessionYear("2031")).toBe("2031");
    expect(possessionYear("Ready to move")).toBe("Ready to move");
    expect(possessionYear(undefined)).toBeUndefined();
  });
});
