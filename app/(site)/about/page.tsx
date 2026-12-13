import type { Metadata } from "next";
import { PAGES, pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/layout/PageHero";
import { NextStep } from "@/components/layout/NextStep";
import { IntroFounder, Stats } from "@/components/home/IntroFounder";
import { Partners } from "@/components/home/Partners";
import { WhyDhaarvi } from "@/components/home/WhyDhaarvi";
import { Process } from "@/components/home/Process";
import { Photo } from "@/components/home/Photo";
import { FadeUp } from "@/components/motion";
import { ButtonLink } from "@/components/ui/Button";
import { settings } from "@/content/settings";
import { clientFacts, developerShortNames } from "@/content/home";
import { propertyBySlug } from "@/content/properties";
import { developerBySlug } from "@/content/developers";
import { placeLine } from "@/lib/format";
import { areaBySlug } from "@/content/areas";
import { JsonLd } from "@/components/seo/JsonLd";
import { founderPerson } from "@/lib/schema";
import { pageQuote } from "@/content/testimonials";

export const metadata: Metadata = pageMetadata(PAGES.about);

/** The hero render: The Prestige City from above, beside the lake (a developer render). */
const project = propertyBySlug("the-prestige-city");
const aerial = project?.images?.[2];

/**
 * About: editorial linen hero (title, facts-only intro), a wide framed aerial
 * render with the stats panel overlapping its bottom edge, then the founder
 * block, partners, values and process, and the next-step band.
 */
export default function AboutPage() {
  const person = founderPerson();
  return (
    <>
      {person && <JsonLd data={person} />}
      <PageHero
        tone="linen"
        crumbs={[{ name: "About", href: "/about" }]}
        eyebrow="About Dhaarvi"
        title={["Building trust,", "creating landmarks."]}
        intro={`Dhaarvi Realty is a Hyderabad real-estate sales partner for ${developerShortNames()} projects, with ${clientFacts.yearsExperience} years of experience and ${clientFacts.clientDeals} successful client deals.`}
      />

      <section aria-label="At a glance" className="bg-linen pb-8 md:pb-12">
        <div className="container-site">
          <div className="max-w-[1080px]">
            {aerial && project && (
              <figure>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-sand md:aspect-[16/9]">
                  {/* Width ≤ 1080px keeps the 1920px render ≤ ~1.1× on 2× screens. */}
                  <Photo image={aerial} sizes="(min-width: 1180px) 1080px, (min-width: 768px) 100vw, 120vw" preload labelClass="top-5 right-5 md:top-8 md:right-8" />
                  <div aria-hidden className="pointer-events-none absolute inset-3 border border-champagne/60 md:inset-5" />
                </div>
                <FadeUp className="relative z-10 mx-3 -mt-12 rounded-sm bg-white p-6 shadow-raised sm:mx-8 md:-mt-20 md:p-10">
                  <Stats bare />
                </FadeUp>
                <figcaption className="mt-4 text-xs text-taupe md:text-sm">
                  {`${project.name}, ${placeLine(project.locality, areaBySlug(project.area)?.name)}, by ${developerBySlug(project.developer)?.name ?? "the developer"}. A project we represent.`}
                </figcaption>
              </figure>
            )}
            {!aerial && <Stats bare />}
          </div>
        </div>
      </section>

      <IntroFounder numbered={false} aboutLink={false} founderBlock showStats={false} quote={pageQuote("about")} />
      <Partners />
      <WhyDhaarvi numbered={false} />
      <Process numbered={false} />

      <NextStep
        label="Explore projects"
        title={["Ready when", "you are."]}
        text={`Browse the projects we represent, or call or WhatsApp ${settings.phone}.`}
        actions={
          <>
            <ButtonLink href="/properties" arrow>
              Explore projects
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              Talk to us
            </ButtonLink>
          </>
        }
      />
    </>
  );
}
