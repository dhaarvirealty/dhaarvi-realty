import Link from "next/link";
import { footerNav, legalNav } from "@/content/navigation";
import { settings } from "@/content/settings";
import { FadeUp, LineReveal } from "@/components/motion";
import { ButtonLink, buttonClass } from "@/components/ui/Button";
import { InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon, WhatsAppMark } from "@/components/ui/icons";
import { instagram, mailHref, telHref, whatsappHref } from "@/lib/whatsapp";
import { HideOn } from "./HideOn";
import { Logo } from "./Logo";
import { Year } from "./Year";

const TAGLINE = "BUILDING TRUST • CREATING LANDMARKS";
const focus = "rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne";
const linkClass = `text-sm text-linen transition-colors duration-500 ease-std hover:text-champagne ${focus}`;

function ColumnHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[11px] font-medium uppercase tracking-tagline text-champagne">{children}</h3>
  );
}

/** Contact line: a link when the value is real, plain text while it's a placeholder. */
function ContactLine({
  href,
  icon,
  children,
  external = false,
  track,
}: {
  href?: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  external?: boolean;
  /** data-track for GA (components/analytics/Analytics.tsx). */
  track?: string;
}) {
  const inner = (
    <>
      <span className="mt-0.5 shrink-0 text-champagne">{icon}</span>
      <span>{children}</span>
    </>
  );
  return (
    <li>
      {href ? (
        <a
          href={href}
          className={`flex items-start gap-3 ${linkClass}`}
          data-track={track}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {inner}
        </a>
      ) : (
        <p className="flex items-start gap-3 text-sm text-linen">{inner}</p>
      )}
    </li>
  );
}

/** Site footer (SPEC section 4, item 12). */
export function Footer() {
  return (
    <footer data-track-area="footer" className="bg-olive text-linen">
      {/* CTA band: not on /contact, where the form and the contact actions already are. */}
      <HideOn paths={["/contact"]}>
        <div className="container-site pt-24 pb-16 md:pt-36 md:pb-24">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <FadeUp>
                <p className="flex items-center gap-3 text-[11px] font-medium uppercase tracking-tagline text-champagne">
                  <span aria-hidden className="h-px w-8 bg-current" />
                  Begin the conversation
                </p>
              </FadeUp>
              <LineReveal
                as="h2"
                className="mt-6 font-display text-[clamp(2.5rem,4.5vw,3.75rem)] leading-[1.05] font-normal text-linen"
                lines={["Let’s find your", <em key="accent" className="text-champagne italic">landmark.</em>]}
              />
            </div>
            <FadeUp delay={0.16} className="flex flex-wrap gap-4">
              <ButtonLink href="/contact" variant="onDark" arrow>
                Enquire now
              </ButtonLink>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClass("outlineOnDark")}
              >
                <WhatsAppMark />
                WhatsApp
              </a>
            </FadeUp>
          </div>
        </div>
      </HideOn>

      {/* Columns */}
      <div className="container-site">
        <div className="grid gap-12 border-t border-champagne/20 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.4fr] lg:gap-10">
          <div>
            <Link href="/" aria-label="Dhaarvi Realty, home" className={`inline-block ${focus}`}>
              <Logo tone="light" placement="footer" />
            </Link>
          </div>

          {footerNav.map((col) => (
            <nav key={col.heading} aria-label={col.heading}>
              <ColumnHeading>{col.heading}</ColumnHeading>
              <ul className="mt-6 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={linkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <ColumnHeading>Get in touch</ColumnHeading>
            <ul className="mt-6 space-y-4">
              <ContactLine href={telHref()} icon={<PhoneIcon />}>
                {settings.phone}
              </ContactLine>
              <ContactLine href={whatsappHref()} icon={<WhatsAppIcon className="h-4 w-4" />} external>
                Chat on WhatsApp
              </ContactLine>
              {instagram() && (
                <ContactLine href={instagram()!.url} icon={<InstagramIcon tone="onDark" />} external track="instagram">
                  {instagram()!.handle}
                </ContactLine>
              )}
              {settings.email && (
                <ContactLine href={mailHref()} icon={<MailIcon />}>
                  {settings.email}
                </ContactLine>
              )}
              {settings.address && <ContactLine icon={<PinIcon />}>{settings.address}</ContactLine>}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar (extra bottom padding on mobile keeps it clear of the WhatsApp button) */}
      <div className="container-site">
        <div className="flex flex-col gap-4 border-t border-champagne/20 pt-6 pb-24 text-xs text-sand md:flex-row md:items-center md:justify-between md:pb-8">
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span>
              © <Year /> Dhaarvi Realty, {settings.city}
            </span>
            {settings.agentRera && <span>TS RERA agent reg. {settings.agentRera}</span>}
            {legalNav.map((link) => (
              <Link key={link.href} href={link.href} className={`hover:text-champagne ${focus}`}>
                {link.label}
              </Link>
            ))}
          </p>
          <p className="text-[10px] uppercase tracking-tagline text-tagline-dark">{TAGLINE}</p>
        </div>
      </div>
    </footer>
  );
}
