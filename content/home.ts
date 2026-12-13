import type { Stat, TeamMember } from "@/lib/types";
import { atmosphere } from "./credits";
import { properties } from "./properties";
import { areas } from "./areas";
import { developers } from "./developers";
import { countWord, listAnd } from "@/lib/format";

/** The areas as named in running text, from content/areas.ts: "Mamidipally – RGIA Road" reads "Mamidipally". */
export const areaNames = listAnd(areas.map((a) => a.name.split(" – ")[0]));

/** Developers with at least one listing, in content/developers.ts order (the partners strip shows the same set). */
export const partnerDevelopers = developers.filter((d) => properties.some((p) => p.developer === d.slug));
/** "Prestige, Godrej, Brigade, Vaishnaoi, Sreenivasa and Vision Infra" (or "… or …"). */
export const developerShortNames = (conj: "and" | "or" = "and") => listAnd(partnerDevelopers.map((d) => d.shortName ?? d.name), conj);
/** "Prestige Group, Godrej Properties, … and Vision Infra". */
export const developerFullNames = listAnd(partnerDevelopers.map((d) => d.name));

// Homepage and About copy. Facts only from what the client has confirmed:
// Hyderabad, the developers and the areas (from the data), plus `clientFacts`
// below. Anything not yet supplied (founder, quotes) is left empty and its
// block hides itself.
//
// CLIENT REVIEW: the Why Dhaarvi reasons and Process steps describe the
// service in plain words. They make no claims or numbers, but the client
// should confirm they match how Dhaarvi works before launch.

export const hero: { intro: string } = {
  intro: `Homes by ${developerShortNames()} across Hyderabad, with one point of contact from the first call to booking.`,
};

/**
 * Hero focal points per project cover (CSS object-position), so the building
 * stays in frame. `portrait`: phones and tablets held upright, where a tall
 * crop shows under half of a 16:9 image's width. `landscape`: laptops and
 * desktops, where the image fills the right 70% of the hero. Checked in docs/hero-review.html (Visual QA). Omitted = centre.
 */
export const heroFocus: Record<string, { portrait?: string; landscape?: string }> = {
  "the-prestige-city": { portrait: "50% 50%", landscape: "45% 30%" },
  "prestige-golden-grove": { portrait: "48% 50%", landscape: "50% 40%" },
  "brigade-barcelona": { portrait: "49% 50%", landscape: "50% 35%" },
  "vaishnaoi-southwoods": { portrait: "45% 50%", landscape: "50% 50%" },
  "godrej-brooklyn-avenue": { portrait: "57% 50%", landscape: "55% 40%" },
  "sonthalia-ecorise-by-sreenivasa": { portrait: "50% 50%", landscape: "60% 50%" },
  // Towers sit right of centre in both official covers.
  "prestige-clairemont": { portrait: "70% 50%", landscape: "60% 40%" },
  "prestige-vaishnaoi-rainbow-waters": { portrait: "60% 50%", landscape: "60% 40%" },
};


/**
 * Numbers supplied by the client (10 Dec 2026). Shown as given; don't round
 * up or turn them into claims ("best", "No.1", "leading"). Update here only.
 */
export const clientFacts = { yearsExperience: "5+", clientDeals: "80+" } as const;

/**
 * Projects on the site and developers behind them, counted from
 * content/properties.ts. Spaces for rent aren't projects, and listings
 * without a developer (plots, commercial) don't add one.
 */
export const projectCount = properties.filter((p) => p.listing !== "rent").length;
export const developerCount = new Set(properties.map((p) => p.developer).filter(Boolean)).size;

/**
 * Founder, exactly as the client wants the name and title shown. The founder
 * block (About), the founder line on Home and the Contact portrait appear
 * once both are filled in. `FOUNDER_SHORT_NAME` is used in the founder story.
 * Contact points never name him: the client wants visitors to reach the team
 * ("Talk to our team", "us"), not him personally.
 */
const FOUNDER_NAME = "Sureddy Santosh Reddy";
const FOUNDER_TITLE = "Founder & Director";
const FOUNDER_SHORT_NAME = "Santosh";

/** Home "Our story" ends with a quiet "Founded by … · Founder & Director" link to /about. Set false to hide it. */
export const showFounderOnHome = true;

/**
 * Founder story, approved by the client on 10 Dec 2026 together with portrait
 * (b). Facts are the client's own: 5+ years, 80+ client deals. Change the
 * wording only with the client. The area list (agreed 12 Dec 2026) and the
 * developer list (agreed 14 Dec 2026; the client is told) are built from the
 * data, so a new area or developer appears by itself.
 */
const founderStory = (shortName: string) => [
  `${shortName} founded Dhaarvi Realty with a simple aim: to make buying a new home in Hyderabad clearer and easier to trust. In more than five years as a real-estate sales partner, he has closed 80+ successful client deals, working with leading developers including ${developerFullNames}.`,
  `His work centres on the neighbourhoods where Hyderabad is growing fastest: ${areaNames}. He helps buyers compare projects side by side, understand each one’s RERA registration and possession timeline, and move from the first site visit to booking with our team beside them at every step.`,
  `For ${shortName}, every deal rests on the same thing: honest advice, so that clients come back and refer their families and friends.`,
];

/** Portrait: public/brand/founder.webp (640 × 800, the client's photo in the espresso/linen duotone; docs/founder-photo-review.html). */
export const founder: (TeamMember & { story: string[]; shortName: string }) | null =
  FOUNDER_NAME && FOUNDER_TITLE
    ? {
        name: FOUNDER_NAME,
        shortName: FOUNDER_SHORT_NAME,
        role: FOUNDER_TITLE,
        photo: { src: "/brand/founder.webp", alt: `${FOUNDER_NAME}, ${FOUNDER_TITLE}, Dhaarvi Realty` },
        bio: "",
        story: founderStory(FOUNDER_SHORT_NAME),
      }
    : null;

/** Brand-led company story: Home "Our story" (and About while there's no founder block). */
export const story: string[] = [
  `Dhaarvi Realty is a Hyderabad real-estate sales partner with ${clientFacts.yearsExperience} years of experience and ${clientFacts.clientDeals} successful client deals, working with ${developerFullNames}.`,
  `We help buyers compare projects in ${areaNames}, and stay with them from the first call to booking.`,
];

/** Real numbers only (SPEC 4.5): the client's facts plus counts from the data. Shown on Home and About ("Our story"). */
export const stats: Stat[] = [
  { value: clientFacts.yearsExperience, label: "Years of experience" },
  { value: clientFacts.clientDeals, label: "Successful client deals" },
  { value: String(projectCount), label: "Projects represented" },
  { value: String(developerCount), label: "Developer partners" },
];

export const homeTypes = {
  apartments: atmosphere("type-apartments.webp", "Modern apartment building with timber balconies"),
  villas: atmosphere("type-villas.webp", "White villa beside a swimming pool"),
};

export const whyDhaarvi: { quote?: { text: string; attribution: string }; reasons: { title: string; text: string }[] } = {
  // quote: a real line from the founder, once supplied.
  reasons: [
    { title: "Curated selection", text: "Projects from the developers we work with, matched to your brief rather than every listing in the city." },
    { title: "Personal guidance", text: "One team to talk to, by phone or WhatsApp, from the first call onwards." },
    { title: "Location insight", text: `We focus on ${countWord(areas.length)} Hyderabad areas, so we can talk you through each one.` },
    { title: "Transparency", text: "RERA numbers shown where a project has them, and straight answers on price and possession." },
    { title: "End-to-end support", text: "Help with site visits, booking and the developer’s paperwork through to handover." },
  ],
};

export const process = [
  { title: "Understand", text: "We start with your budget, preferred areas, size and timeline." },
  { title: "Discover", text: "We shortlist projects that fit and share the developer’s details." },
  { title: "Evaluate", text: "We arrange site visits and compare the options with you." },
  { title: "Own", text: "We help you through booking and paperwork with the developer." },
];

export const enquiryImage = atmosphere("enquiry-interior.webp", "Calm living room with leather lounge chairs");
