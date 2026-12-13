import { describe, expect, it } from "vitest";
import { properties } from "@/content/properties";
import { imageSizes } from "@/content/image-sizes";
import type { Property } from "./types";
import { HERO_MAX_SLIDES, HERO_MIN_WIDTH, heroSlides, pickHeroProjects } from "./hero";

const fake = (slug: string, developer: string | undefined, order: number, featured = false) => ({ slug, developer, order, featured }) as unknown as Property;

describe("Home hero slides: one per developer first, then the normal order", () => {
  it("today's data: every developer with a qualifying cover gets a slide", () => {
    const devs = new Set(heroSlides.map((s) => s.developer));
    expect([...devs].sort()).toEqual(["Brigade Group", "Godrej Properties", "Prestige Group", "Sreenivasa Constructions", "Vaishnaoi Group", "Vision Infra"]);
    expect(heroSlides).toHaveLength(HERO_MAX_SLIDES);
    expect(heroSlides.map((s) => s.slug)).toEqual([
      "the-prestige-city",
      "brigade-barcelona",
      "vaishnaoi-southwoods",
      "godrej-brooklyn-avenue",
      "sonthalia-ecorise-by-sreenivasa",
      "visions-arsha",
    ]);
  });

  it("keeps the >= 1600px cover rule", () => {
    for (const s of heroSlides) expect(imageSizes[s.image.src as keyof typeof imageSizes][0]).toBeGreaterThanOrEqual(HERO_MIN_WIDTH);
    const small = properties.filter((p) => p.cardImage && !p.images?.length).map((p) => p.slug);
    for (const slug of small) expect(heroSlides.map((s) => s.slug)).not.toContain(slug);
  });

  it("picks each developer's featured project first, then its earliest listing", () => {
    const list = [fake("a1", "a", 1), fake("a2", "a", 2, true), fake("b1", "b", 3), fake("b2", "b", 4)];
    expect(pickHeroProjects(list, 2, () => true).map((p) => p.slug)).toEqual(["a2", "b1"]);
  });

  it("fills the remaining slots in the normal order and shows them in that order", () => {
    const list = [fake("a1", "a", 1, true), fake("a2", "a", 2, true), fake("a3", "a", 3), fake("b1", "b", 9), fake("c1", "c", 10)];
    expect(pickHeroProjects(list, 4, () => true).map((p) => p.slug)).toEqual(["a1", "a2", "b1", "c1"]);
  });

  it("more developers than slots: the first developers in the normal order win; no-developer projects count separately", () => {
    const list = [fake("a1", "a", 1), fake("x", undefined, 2), fake("b1", "b", 3), fake("c1", "c", 4)];
    expect(pickHeroProjects(list, 3, () => true).map((p) => p.slug)).toEqual(["a1", "x", "b1"]);
  });

  it("skips projects whose cover doesn't qualify", () => {
    const list = [fake("a1", "a", 1), fake("b1", "b", 2), fake("b2", "b", 3)];
    expect(pickHeroProjects(list, 6, (p) => p.slug !== "b1").map((p) => p.slug)).toEqual(["a1", "b2"]);
  });
});
