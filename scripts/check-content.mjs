#!/usr/bin/env node
/**
 * Build-output content check (part of `npm run check`, after `next build`).
 *
 * Fails if dev-only content reached the production build: scans every file
 * in .next/ (source maps included) except the dev server's output (.next/dev)
 * and caches. Dev-only content:
 * - sample testimonials (content/testimonials.sample.ts, loaded by lib/testimonials.ts);
 * - sample plot and commercial listings (content/properties.sample.ts, added
 *   to `properties` in development only by content/properties.ts).
 * Add a marker string here for any future dev-only preview or sample.
 *
 * Also fails if a removed phone number is back in the build (REMOVED_NUMBERS).
 *
 * Also checks the content files: every apartment and villa names its
 * developer (plots and commercial spaces may have none).
 *
 * Usage: node scripts/check-content.mjs
 */
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = ".next";
const SKIP = new Set([join(ROOT, "dev"), join(ROOT, "cache")]);
/** Text that only exists in dev-only files (never in a file production code imports). */
const FORBIDDEN = [
  "Sample testimonial",
  "Sample Buyer",
  "SAMPLE · dev only",
  "SAMPLE Plot Layout",
  "SAMPLE Commercial Space",
  "sample-plot-layout",
  "sample-commercial-space",
  "SAMPLE-0000",
  "SAMPLE layout plan",
];
/**
 * Numbers the client has withdrawn: never in the build, in any spacing. Split
 * into parts so this file never contains the number itself.
 */
const REMOVED_NUMBERS = [new RegExp(["91603", "04234"].join("[\\s\\-]?"))];
const TEXT = /\.(js|mjs|cjs|json|html|rsc|txt|map|css|body|meta|segment)$/i;

// Apartments and villas must name a developer. Each listing starts at its
// `slug:` line, so the text up to the next `slug:` is that listing.
const missingDeveloper = [];
for (const file of ["content/properties.ts", "content/properties.sample.ts"]) {
  const src = readFileSync(file, "utf8");
  for (const chunk of src.split(/(?=\bslug: ")/).slice(1)) {
    const slug = chunk.match(/^slug: "([^"]+)"/)?.[1];
    const type = chunk.match(/\btype: "(\w+)"/)?.[1];
    if ((type === "Apartment" || type === "Villa") && !/\bdeveloper: "[^"]+"/.test(chunk)) missingDeveloper.push(`${file}: ${slug} (${type})`);
  }
}
if (missingDeveloper.length) {
  console.error(`check-content: apartments and villas need a developer:\n  ${missingDeveloper.join("\n  ")}`);
  process.exit(1);
}

if (!existsSync(join(ROOT, "BUILD_ID"))) {
  console.error("check-content: no production build in .next (run `next build` first).");
  process.exit(1);
}

const hits = [];
let files = 0;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (SKIP.has(path)) continue;
    const st = statSync(path);
    if (st.isDirectory()) walk(path);
    else if (TEXT.test(name) || !name.includes(".")) {
      files++;
      const body = readFileSync(path, "utf8");
      for (const s of FORBIDDEN) if (body.includes(s)) hits.push(`${path}: "${s}"`);
      for (const re of REMOVED_NUMBERS) if (re.test(body)) hits.push(`${path}: removed phone number`);
    }
  }
}
walk(ROOT);

if (hits.length) {
  console.error(`check-content: dev-only content found in the production build:\n  ${hits.join("\n  ")}`);
  process.exit(1);
}
console.log(`check-content: ${files} build files scanned, no dev-only content or removed numbers.`);
