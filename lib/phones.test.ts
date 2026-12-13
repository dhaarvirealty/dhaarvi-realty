import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { settings } from "@/content/settings";
import { properties } from "@/content/properties";
import { whatsappMessage } from "./category";
import { telHref, whatsappHref } from "./whatsapp";
import { realEstateAgent } from "./schema";

/**
 * The secondary number (added in PR #27) was removed at the client's request
 * on 14 Dec 2026. Built from parts so this file doesn't contain it; matches it
 * with or without spaces, dashes or the +91 prefix. scripts/check-content.mjs
 * runs the same check over the production build after `next build`.
 */
const REMOVED = new RegExp(["91603", "04234"].join("[\\s\\-]?"));

function textFiles(dir: string, out: string[] = []): string[] {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) textFiles(p, out);
    else if (/\.(ts|tsx|mjs|js|json|md|html|css|txt|xml|svg|webmanifest)$/.test(f)) out.push(p);
  }
  return out;
}

describe("Phone numbers: one number for calls and WhatsApp", () => {
  it("main number unchanged; every WhatsApp link uses it", () => {
    expect(settings.phone).toBe("+91 95815 88858");
    expect(settings.whatsapp).toBe("919581588858");
    expect(telHref()).toBe("tel:+919581588858");
    expect(whatsappHref()).toMatch(/^https:\/\/wa\.me\/919581588858\?/);
    for (const p of properties) expect(whatsappHref(whatsappMessage(p))).toMatch(/^https:\/\/wa\.me\/919581588858\?/);
  });

  it("no secondary number in the settings", () => {
    expect(Object.keys(settings)).not.toContain("phoneSecondary");
  });

  it("the removed number appears nowhere in the source, public files or docs", () => {
    const files = ["app", "components", "lib", "content", "public", "scripts", "docs", "styles"].flatMap((d) => textFiles(d));
    expect(files.length).toBeGreaterThan(100);
    for (const f of files) expect(REMOVED.test(readFileSync(f, "utf8")), f).toBe(false);
  });

  it("JSON-LD: the main number only, as telephone and the one ContactPoint", () => {
    const agent = realEstateAgent() as unknown as { telephone: string; contactPoint: { telephone: string }[] };
    expect(agent.telephone).toBe("+919581588858");
    expect(agent.contactPoint.map((c) => c.telephone)).toEqual(["+919581588858"]);
    expect(REMOVED.test(JSON.stringify(agent))).toBe(false);
    expect(JSON.stringify(agent)).not.toContain("wa.me");
  });
});
