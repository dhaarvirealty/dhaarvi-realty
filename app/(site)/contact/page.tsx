import type { Metadata } from "next";
import { PAGES, pageMetadata } from "@/lib/seo";
import { settings } from "@/content/settings";
import { instagram, mailHref, telHref, whatsappHref } from "@/lib/whatsapp";
import { PageHero } from "@/components/layout/PageHero";
import { Enquiry } from "@/components/home/Enquiry";
import { buttonClass } from "@/components/ui/Button";
import { FadeUp } from "@/components/motion";
import { Eyebrow } from "@/components/home/SectionHeading";
import { InstagramIcon, MailIcon, PinIcon, WhatsAppMark } from "@/components/ui/icons";

export const metadata: Metadata = pageMetadata(PAGES.contact);

const textLink =
  "inline-flex min-h-11 items-center gap-2 rounded-sm text-base text-linen underline decoration-champagne/50 underline-offset-[6px] transition-colors duration-500 ease-std hover:text-champagne hover:decoration-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne focus-visible:ring-offset-2 focus-visible:ring-offset-olive";

/**
 * Contact: a compact olive hero (headline, one line, then one row: the
 * WhatsApp button as the main action, the phone number as a plain tel: link
 * beside it, and Email once it is set), then the form beside "What happens
 * next", then the office once its address is set. The footer's CTA band is
 * hidden here. ?property=<slug> and ?interest= pre-fill the form.
 */
export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "Contact", href: "/contact" }]}
        eyebrow="Contact"
        title={["Talk to", "our team."]}
        size="sm"
        className="pb-10! md:pt-28! md:pb-12!"
        aside={
          <FadeUp instant delay={0.4}>
            <p className="text-base leading-relaxed text-sand md:text-[17px]">WhatsApp or call our team.</p>
            {/* Team wording only: the client doesn't want visitors sent to him personally. */}
            <div data-track-area="contact-hero" className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className={buttonClass("onDark", "", "sm")}>
                <WhatsAppMark />
                WhatsApp
              </a>
              {telHref() && (
                <a href={telHref()} className={textLink}>
                  {settings.phone}
                </a>
              )}
              {instagram() && (
                <a
                  href={instagram()!.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="instagram"
                  className={`inline-flex items-center gap-2 ${textLink}`}
                >
                  <InstagramIcon tone="onDark" className="h-3.5 w-3.5" />
                  {instagram()!.handle}
                </a>
              )}
              {settings.email && (
                <a href={mailHref()} className={buttonClass("outlineOnDark", "", "sm")}>
                  <MailIcon className="h-4 w-4" />
                  Email
                </a>
              )}
            </div>
          </FadeUp>
        }
      />
      <Enquiry variant="contact" />

      {/* Office block: hidden until the client confirms the address. */}
      {settings.address && (
      <section aria-label="Office" className="bg-sand py-24 md:py-32">
        <div className="container-site grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-4">
            <FadeUp>
              <Eyebrow tone="sand">Visit us</Eyebrow>
            </FadeUp>
            <FadeUp delay={0.1}>
              <p className="mt-6 font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight text-olive">Our office</p>
              <p className="mt-4 flex items-start gap-3 text-base leading-relaxed text-espresso">
                <span className="mt-1 shrink-0 text-clay">
                  <PinIcon />
                </span>
                {settings.address}
              </p>
            </FadeUp>
          </div>
          <FadeUp delay={0.15} className="lg:col-span-8">
            <div className="relative aspect-[16/9] overflow-hidden rounded-sm bg-linen">
              <iframe
                title="Map showing the Dhaarvi Realty office"
                src={`https://www.google.com/maps?q=${encodeURIComponent(settings.address)}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </FadeUp>
        </div>
      </section>
      )}
    </>
  );
}
