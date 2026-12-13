import type { Property } from "@/lib/types";
import { settings } from "@/content/settings";
import { infoRows, isRent, listingNoun, priceHeading, priceLine, whatsappMessage } from "@/lib/category";
import { telHref, whatsappHref } from "@/lib/whatsapp";
import { buttonClass, ButtonLink } from "@/components/ui/Button";
import { PhoneIcon, WhatsAppMark } from "@/components/ui/icons";

export const enquireHref = (p: Property) => `/contact?property=${encodeURIComponent(p.slug)}`;
export const propertyWhatsApp = (p: Property) => whatsappHref(whatsappMessage(p));

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 py-3">
      <dt className="text-[10px] font-medium tracking-[0.2em] text-taupe uppercase">{label}</dt>
      <dd className="min-w-0 text-right text-sm break-words text-espresso">{value}</dd>
    </div>
  );
}

/** Key facts + enquiry actions. Sticky beside the content on desktop, in flow on mobile. */
export function InfoCard({ property: p }: { property: Property }) {
  const tel = telHref();
  return (
    <aside aria-label="Key facts and enquiry" data-track-area="property-info" data-property={p.name} className="rounded-sm bg-white p-7 shadow-raised md:p-9">
      <div className="flex flex-wrap items-center gap-2">
        {p.status && (
          <span className="rounded-sm bg-sage-tint px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-olive uppercase">{p.status}</span>
        )}
        <span className="rounded-sm bg-linen px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-olive uppercase">{p.type}</span>
        {isRent(p) && (
          <span className="rounded-sm bg-champagne px-3 py-1 text-[10px] font-medium tracking-[0.2em] text-olive uppercase">For rent</span>
        )}
      </div>
      <p className="mt-5 text-[10px] font-medium tracking-[0.2em] text-taupe uppercase">{priceHeading(p)}</p>
      <p className="mt-1 font-display text-4xl leading-tight text-olive">{priceLine(p)}</p>

      <dl className="mt-6 divide-y divide-espresso/10 border-y border-espresso/10">
        {infoRows(p).map((r) => (
          <Row key={`${r.label}-${r.value}`} label={r.label} value={r.value} />
        ))}
      </dl>

      <div className="mt-7 grid grid-cols-1 gap-3">
        <ButtonLink href={enquireHref(p)} arrow className="w-full">
          Enquire about this {listingNoun(p)}
        </ButtonLink>
        <a href={propertyWhatsApp(p)} target="_blank" rel="noopener noreferrer" className={buttonClass("outline", "w-full")}>
          <WhatsAppMark />
          WhatsApp
        </a>
        {tel ? (
          <a href={tel} className={buttonClass("outline", "w-full")}>
            <PhoneIcon />
            Call {settings.phone}
          </a>
        ) : (
          <p className="flex items-center justify-center gap-3 py-3 text-sm text-taupe">
            <PhoneIcon />
            {settings.phone}
          </p>
        )}
      </div>
    </aside>
  );
}
