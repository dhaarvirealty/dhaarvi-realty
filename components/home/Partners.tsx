import type { CSSProperties } from "react";
import Link from "next/link";
import { developers } from "@/content/developers";
import { countByDeveloper } from "@/content/properties";
import type { Developer, DeveloperLogo } from "@/lib/types";
import { Stagger } from "@/components/motion";
import { Eyebrow } from "./SectionHeading";

/**
 * Optical sizing by visual weight: the artwork's ink box (padding excluded)
 * gets height = BASE × aspect^-0.33, so compact marks (Prestige, Brigade) sit
 * at ~50px and wide wordmarks shrink to ~30–35px but grow wider, and all
 * read as equally prominent. Held to a maximum width; mobile uses 78%.
 * Returns the desktop ink height in px.
 */
const LOGO_BASE = 50;
const LOGO_MAX_H = 52;
const LOGO_MAX_W = 130;
export const LOGO_MOBILE = 0.78;

const inkOf = (l: DeveloperLogo) => l.ink ?? { x: 0, y: 0, width: l.width, height: l.height };

export function logoHeight(logo: DeveloperLogo): number {
  const ink = inkOf(logo);
  const aspect = ink.width / ink.height;
  const h = LOGO_BASE * Math.pow(aspect, -0.33);
  return Math.round(Math.min(LOGO_MAX_H, LOGO_MAX_W / aspect, h));
}

/**
 * Section 4: the developers Dhaarvi is an authorised sales partner for, each
 * linking to its projects. With a logo file (content/developers.ts) the logo
 * is shown, tinted taupe until hover/focus unless `logoMode: "original"`;
 * without one, the name is set as a Cormorant wordmark.
 */
/**
 * Desktop columns by partner count, so rows are always full: one row up to
 * five, then balanced rows (six = 3 × 2; seven or eight = 4 per row). Six in
 * one row would leave each cell ~106px, too narrow for the wider logos.
 */
const LG_COLS: Record<number, string> = {
  1: "lg:grid-cols-1",
  2: "lg:grid-cols-2",
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
  6: "lg:grid-cols-3",
  7: "lg:grid-cols-4",
  8: "lg:grid-cols-4",
};

export function Partners() {
  const listed = developers.filter((d) => countByDeveloper(d.slug) > 0);
  if (listed.length === 0) return null;
  return (
    <section aria-label="Developer partners" className="bg-linen pt-24 pb-16 md:pt-32 md:pb-20">
      <div className="container-site grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-3">
          <Eyebrow>Authorised sales partner for</Eyebrow>
        </div>
        <Stagger
          as="ul"
          itemAs="li"
          className={`grid grid-cols-2 gap-px bg-olive/10 ring-1 ring-olive/10 lg:col-span-9 ${LG_COLS[listed.length] ?? "lg:grid-cols-4"} [&>*:last-child:nth-child(odd)]:col-span-2 lg:[&>*:last-child:nth-child(odd)]:col-span-1`}
        >
          {listed.map((d) => (
            <PartnerCell key={d.slug} developer={d} count={countByDeveloper(d.slug)} />
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function PartnerCell({ developer: d, count }: { developer: Developer; count: number }) {
  const projects = count === 1 ? "1 project" : `${count} projects`;
  // A logo drawn for dark backgrounds is revealed on olive, not on white.
  const onDark = !!d.logo && d.logoOn === "dark";
  return (
    <Link
      href={`/properties?developer=${d.slug}`}
      aria-label={`${d.name}: ${projects}`}
      className={`group flex h-full min-h-28 flex-col items-center justify-center gap-3 bg-linen px-4 py-5 text-center transition-colors duration-500 ease-std focus-visible:relative focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay motion-reduce:transition-none ${
        onDark ? "hover:bg-olive focus-visible:bg-olive" : "hover:bg-white"
      }`}
    >
      {/* Two lines tall for every partner, so the counts line up across the row. */}
      <span className="flex min-h-13 items-center justify-center">
        {d.logo ? (
          <PartnerLogo logo={d.logo} mode={d.logoMode ?? "tinted"} />
        ) : (
          <span className="font-display text-xl leading-tight text-balance text-olive transition-colors duration-500 ease-std group-hover:text-clay group-focus-visible:text-clay motion-reduce:transition-none">
            {d.name}
          </span>
        )}
      </span>
      <span
        aria-hidden
        className={`text-[10px] font-medium tracking-[0.2em] text-taupe uppercase transition-colors duration-500 ease-std motion-reduce:transition-none ${
          onDark ? "group-hover:text-champagne group-focus-visible:text-champagne" : ""
        }`}
      >
        {projects}
      </span>
    </Link>
  );
}

/**
 * The official file, untouched. "tinted": a taupe silhouette (CSS mask of the
 * same file) sits over it and fades out on hover/focus, 0.5s ease-luxe,
 * instant with reduced motion. Needs a transparent background (SVG or PNG).
 */
function PartnerLogo({ logo, mode }: { logo: DeveloperLogo; mode: "tinted" | "original" }) {
  const ink = inkOf(logo);
  const h = logoHeight(logo);
  // The outer box is the ink box; the file is placed inside it at the same
  // scale, its transparent padding overflowing (invisible, not clipped).
  const k = (n: number) => `calc(var(--h) * ${(n / ink.height).toFixed(4)})`;
  const box = {
    "--h-d": `${h}px`,
    "--h-m": `${Math.round(h * LOGO_MOBILE)}px`,
    height: "var(--h)",
    width: k(ink.width),
  } as CSSProperties;
  // Raster files go through Next's optimizer (the file on disk stays untouched):
  // logos show at most ~130px wide, so the 384px variant covers 2x screens.
  const src = /\.svg$/i.test(logo.src) ? logo.src : `/_next/image?url=${encodeURIComponent(logo.src)}&w=384&q=75`;
  const file: CSSProperties = { left: k(-ink.x), top: k(-ink.y), width: k(logo.width), height: k(logo.height) };
  return (
    <span className="relative block shrink-0 [--h:var(--h-m)] md:[--h:var(--h-d)]" style={box}>
     <span className="absolute block" style={file}>
      {/* eslint-disable-next-line @next/next/no-img-element -- SVG/PNG logo at its own ratio; next/image adds nothing here */}
      <img
        src={src}
        alt=""
        width={logo.width}
        height={logo.height}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-contain ${
          mode === "tinted"
            ? "opacity-0 transition-opacity duration-500 ease-luxe group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none"
            : ""
        }`}
      />
      {mode === "tinted" && (
        <span
          aria-hidden
          className="absolute inset-0 bg-taupe transition-opacity duration-500 ease-luxe group-hover:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none"
          style={{
            maskImage: `url("${src}")`,
            WebkitMaskImage: `url("${src}")`,
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
      )}
     </span>
    </span>
  );
}
