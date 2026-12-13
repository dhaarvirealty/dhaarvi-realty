import type { PropertyType } from "./types";

const CRORE = 10_000_000;
const LAKH = 100_000;

function amount(rupees: number): { value: string; unit: "Cr" | "L" } {
  if (rupees >= CRORE) return { value: (rupees / CRORE).toFixed(2), unit: "Cr" };
  return { value: String(Math.round(rupees / LAKH)), unit: "L" };
}

/** "₹3.20 – 3.90 Cr" (SPEC 5); "Price on request" when empty. */
export function formatPrice(min?: number, max?: number): string {
  if (!min && !max) return "Price on request";
  const lo = amount(min ?? max!);
  if (!max || max === min) return `₹${lo.value} ${lo.unit}`;
  const hi = amount(max);
  if (lo.unit === hi.unit) return `₹${lo.value} – ${hi.value} ${hi.unit}`;
  return `₹${lo.value} ${lo.unit} – ${hi.value} ${hi.unit}`;
}

const grouped = (n: number) => n.toLocaleString("en-IN");

function range(r: { min: number; max: number } | undefined, unit: string): string | undefined {
  if (!r) return undefined;
  return r.min === r.max ? `${grouped(r.min)} ${unit}` : `${grouped(r.min)} – ${grouped(r.max)} ${unit}`;
}

export const formatSqft = (r?: { min: number; max: number }) => range(r, "sq.ft");
/** Plot sizes: "150 – 300 sq.yd". */
export const formatSqYd = (r?: { min: number; max: number }) => range(r, "sq.yd");

/** A single amount: "₹45,000" below a lakh, "₹1.20 L", "₹2.50 Cr". */
export function formatAmount(rupees: number): string {
  if (rupees < LAKH) return `₹${grouped(rupees)}`;
  if (rupees >= CRORE) return `₹${(rupees / CRORE).toFixed(2)} Cr`;
  return `₹${(rupees / LAKH).toFixed(2).replace(/\.00$/, "")} L`;
}

/** "₹1.20 L / month"; "Rent on request" when empty. */
export function formatRent(perMonth?: number): string {
  return perMonth ? `${formatAmount(perMonth)} / month` : "Rent on request";
}

const CR = CRORE;
const K = 1_000;

/**
 * Every budget band (SPEC 5), in one place: sale prices in crores (search
 * bar and /properties), monthly rents for rent listings (/properties with
 * Rent selected). `min` inclusive, `max` exclusive, rupees.
 */
export const BUDGETS = {
  sale: [
    { value: "under-1", label: "Under ₹1 Cr", min: 0, max: 1 * CR },
    { value: "1-2", label: "₹1 – 2 Cr", min: 1 * CR, max: 2 * CR },
    { value: "2-5", label: "₹2 – 5 Cr", min: 2 * CR, max: 5 * CR },
    { value: "5-10", label: "₹5 – 10 Cr", min: 5 * CR, max: 10 * CR },
    { value: "10-plus", label: "₹10 Cr +", min: 10 * CR, max: Infinity },
  ],
  rent: [
    { value: "rent-under-25k", label: "Under ₹25k / month", min: 0, max: 25 * K },
    { value: "rent-25k-50k", label: "₹25k – 50k / month", min: 25 * K, max: 50 * K },
    { value: "rent-50k-1l", label: "₹50k – 1 L / month", min: 50 * K, max: LAKH },
    { value: "rent-1l-2l", label: "₹1 – 2 L / month", min: LAKH, max: 2 * LAKH },
    { value: "rent-2l-5l", label: "₹2 – 5 L / month", min: 2 * LAKH, max: 5 * LAKH },
    { value: "rent-5l-plus", label: "₹5 L + / month", min: 5 * LAKH, max: Infinity },
  ],
} as const;
export type BudgetBand = (typeof BUDGETS)[keyof typeof BUDGETS][number];

/** Sale bands (kept under the old name for the search bar). */
export const BUDGET_BANDS = BUDGETS.sale;
export const budgetBand = (value?: string): BudgetBand | undefined =>
  [...BUDGETS.sale, ...BUDGETS.rent].find((b) => b.value === value);

/**
 * Property types: URL value, filter label, enquiry-form label and the
 * plural noun used in result lines ("4 plots").
 */
export const PROPERTY_TYPES: { value: string; label: string; enquiryLabel: string; noun: string; type: PropertyType }[] = [
  { value: "apartment", label: "Apartment", enquiryLabel: "Apartment", noun: "apartment", type: "Apartment" },
  { value: "villa", label: "Villa", enquiryLabel: "Villa", noun: "villa", type: "Villa" },
  { value: "plot", label: "Plot", enquiryLabel: "Plots", noun: "plot", type: "Plot" },
  { value: "commercial", label: "Commercial", enquiryLabel: "Commercial space", noun: "commercial space", type: "Commercial" },
];

const WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** "six" for 6 (up to ten), else the digits: for counts inside sentences. */
export const countWord = (n: number) => WORDS[n] ?? String(n);

/** "A, B and C" (or "A, B or C" with conj "or"). */
export const listAnd = (items: string[], conj: "and" | "or" = "and") =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} ${conj} ${items.at(-1)}`;

export function plural(n: number, one: string, many = `${one}s`) {
  return `${n} ${n === 1 ? one : many}`;
}

/** "Budvel, Rajendra Nagar"; the locality is skipped when the area name already contains it. */
export function placeLine(locality?: string, area?: string): string {
  if (!locality) return area ?? "";
  if (!area || area.toLowerCase().includes(locality.toLowerCase())) return area ?? locality;
  return `${locality}, ${area}`;
}

/**
 * Possession where only a year fits (cards, featured specs, the filter):
 * "July 2030" -> "2030". Values without a year are returned as they are.
 */
export function possessionYear(possession?: string): string | undefined {
  return possession?.match(/\b\d{4}\b/)?.[0] ?? possession;
}
