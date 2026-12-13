import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { SmoothScroll } from "@/components/motion";
import { Analytics } from "@/components/analytics/Analytics";
import { ALLOW_INDEXING, SITE_URL } from "@/lib/site";
import { areaNames, developerShortNames } from "@/content/home";
import { fit } from "@/lib/seo";
import { countWord } from "@/lib/format";
import { areas } from "@/content/areas";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

// Variable font: covers the 300–600 range from the spec.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Dhaarvi Realty · Apartments and villas in Hyderabad", template: "%s · Dhaarvi Realty" },
  // Built from the data (developers with listings, every area), so new ones appear
  // by themselves; names the areas while that fits 160 characters, else counts them.
  description: fit(
    `Dhaarvi Realty, Hyderabad: apartments and villas by ${developerShortNames()} in ${areaNames}.`,
    `Dhaarvi Realty, Hyderabad: apartments and villas by ${developerShortNames()} in ${countWord(areas.length)} Hyderabad areas.`,
  ),
  applicationName: "Dhaarvi Realty",
  openGraph: { type: "website", siteName: "Dhaarvi Realty", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
  // Pre-launch: keep search engines out until NEXT_PUBLIC_ALLOW_INDEXING=true.
  ...(ALLOW_INDEXING ? {} : { robots: { index: false, follow: false } }),
  icons: {
    icon: [{ url: "/brand/favicon-32.png", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/brand/apple-touch-icon.png" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // data-intro is set before hydration by the intro loader script.
    <html lang="en" suppressHydrationWarning className={`${cormorant.variable} ${inter.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-linen font-body text-espresso">
        <SmoothScroll />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
