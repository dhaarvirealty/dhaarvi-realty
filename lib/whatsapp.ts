import { settings } from "@/content/settings";

/**
 * wa.me link with a prefilled message. Without a number (not supplied yet)
 * wa.me/?text= opens WhatsApp's contact picker instead.
 */
export function whatsappHref(message = "Hello Dhaarvi Realty, I'd like to know more."): string {
  const text = encodeURIComponent(message);
  const number = settings.whatsapp.replace(/\D/g, "");
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}

/** tel: link for the main number (or another number passed in). */
export function telHref(phone: string | undefined = settings.phone): string | undefined {
  const digits = (phone ?? "").replace(/[^\d+]/g, "");
  return digits.length >= 8 ? `tel:${digits}` : undefined;
}

/** The Instagram profile (exact URL from settings) and its "@handle", when set. */
export function instagram(): { url: string; handle: string } | null {
  const url = settings.socials.find((s) => s.network === "instagram")?.url;
  const user = url?.match(/^https:\/\/www\.instagram\.com\/([\w.]+)\/?$/)?.[1];
  return url && user ? { url, handle: `@${user}` } : null;
}

export function mailHref(): string | undefined {
  return settings.email?.includes("@") ? `mailto:${settings.email}` : undefined;
}
