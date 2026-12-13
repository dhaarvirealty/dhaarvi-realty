// Business contact details: the single source for every phone, WhatsApp and
// email link. Optional fields stay unset until the client confirms them, and
// everything that reads them hides itself meanwhile. Never fill with guesses.

export type SocialNetwork = "instagram" | "facebook" | "linkedin" | "youtube";

export type Settings = {
  /** Main number: calls and every WhatsApp link. */
  phone: string;
  /** Digits only with country code, no + or spaces (used for wa.me links). */
  whatsapp: string;
  city: string;
  email?: string;
  /** Office address. Shows the office block and map on /contact once set. */
  address?: string;
  /** Office hours, e.g. "Mon–Sat, 10am–7pm". Shown on /contact once set. */
  hours?: string;
  /** Telangana RERA real-estate agent registration number. Shown in the footer once set. */
  agentRera?: string;
  socials: { network: SocialNetwork; url: string }[];
};

export const settings: Settings = {
  phone: "+91 95815 88858",
  whatsapp: "919581588858",
  city: "Hyderabad",
  socials: [{ network: "instagram", url: "https://www.instagram.com/dhaarvirealty" }],
};
