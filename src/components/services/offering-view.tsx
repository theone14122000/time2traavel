import Link from "next/link";
import { ArrowLeft, ArrowRight, CircleHelp, ListChecks, Mail } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SectionWrapper, SectionHeading } from "@/components/shared/section";
import { Container } from "@/components/shared/container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button-variants";
import { ContactForm } from "@/components/forms/contact-form";
import { renderHeading } from "@/lib/render-heading";
import { OFFERINGS, type Offering } from "@/lib/offerings";
import { buildBreadcrumbJsonLd, JsonLd } from "@/lib/seo";

/** Full page for one of the core services (railway, cabs, flights, equipment, tracking). */
export function OfferingView({ offering }: { offering: Offering }) {
  const { Icon } = offering;
  const others = OFFERINGS.filter((item) => item.slug !== offering.slug);

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: offering.title, path: `/services/${offering.slug}` },
        ])}
      />

      <div className="w-full border-b border-line bg-paper">
        <Container className="py-3">
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Services", href: "/services" },
              { label: offering.title },
            ]}
          />
        </Container>
      </div>

      <PageHeader eyebrow="Service" title={offering.title} description={offering.description} tone="peach">
        <a className={buttonVariants({ variant: "dark", size: "lg" })} href="#service-enquire">
          <Mail aria-hidden="true" className="size-4" />
          Enquire now
        </a>
        <Link className={buttonVariants({ variant: "outline", size: "lg" })} href="/services">
          <ArrowLeft aria-hidden="true" className="size-4" />
          All services
        </Link>
      </PageHeader>

      <SectionWrapper tone="cream" bordered gridLines aria-labelledby="offering-covers" containerClassName="py-12 sm:py-16 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
          <Reveal>
            <span className="grid size-20 place-items-center rounded-3xl bg-forest text-white shadow-hard-sm">
              <Icon aria-hidden="true" className="size-9" />
            </span>
            <h2 id="offering-covers" className="mt-6 font-display text-h2 text-ink">
              {renderHeading("What we [[cover]]", "forest")}
            </h2>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-ink-soft">{offering.tagline}</p>
          </Reveal>

          <StaggerGroup className="grid gap-4 sm:grid-cols-2">
            {offering.highlights.map((item) => (
              <StaggerItem key={item.title} className="h-full">
                <div className="card-shine h-full rounded-2xl border border-line bg-paper p-5 shadow-hard-sm">
                  <h3 className="font-display text-xl text-ink">{item.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </SectionWrapper>

      <SectionWrapper tone="mint" bordered aria-labelledby="offering-steps" containerClassName="py-12 sm:py-16 lg:py-20">
        <SectionHeading id="offering-steps" eyebrow="How it works" title="Four simple steps" />
        <StaggerGroup className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offering.steps.map((step, index) => (
            <StaggerItem key={step.title} className="h-full">
              <div className="card-shine relative h-full rounded-2xl border border-line bg-paper p-5 shadow-hard-sm">
                <span className="grid size-10 place-items-center rounded-full bg-gold font-display text-lg text-ink">
                  {index + 1}
                </span>
                <h3 className="mt-4 flex items-center gap-2 font-display text-lg text-ink">
                  <ListChecks aria-hidden="true" className="size-4 text-forest" />
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{step.text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </SectionWrapper>

      <SectionWrapper tone="butter" bordered aria-labelledby="offering-faqs" containerClassName="py-12 sm:py-16 lg:py-20">
        <SectionHeading id="offering-faqs" eyebrow="FAQs" title={`Questions about ${offering.title.toLowerCase()}`} />
        <Accordion type="multiple" className="mt-8 grid max-w-3xl gap-4">
          {offering.faqs.map((faq, index) => (
            <AccordionItem key={faq.question} value={`${index}`}>
              <AccordionTrigger>{faq.question}</AccordionTrigger>
              <AccordionContent>{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </SectionWrapper>

      <section id="service-enquire" aria-labelledby="service-enquire-heading" className="relative w-full border-y border-line bg-peach">
        <span aria-hidden="true" className="grid-lines absolute inset-0 opacity-70" />
        <Container className="relative py-12 sm:py-16 lg:py-20">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
            <div>
              <span className="label-brutal inline-flex w-fit items-center gap-2 rounded-full border border-line bg-paper px-3 py-2">
                <CircleHelp aria-hidden="true" className="size-3.5" />
                Enquire
              </span>
              <h2 id="service-enquire-heading" className="mt-5 max-w-[18ch] text-h2">
                Ask about {offering.title.toLowerCase()}
              </h2>
              <p className="mt-4 max-w-xl text-lead font-medium text-ink-soft">
                Tell us your dates and what you need — we&apos;ll reply with what&apos;s possible and what it involves.
              </p>
              <Link className={`${buttonVariants({ variant: "outline", size: "lg" })} mt-6`} href="/plan-my-trip">
                Plan my whole trip instead
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>

              <p className="label-brutal mt-10 text-ink-soft">More services</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {others.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/services/${item.slug}`}
                      className="inline-flex items-center gap-2 rounded-full border border-line bg-paper px-3.5 py-2 text-sm font-medium transition-colors hover:border-gold hover:bg-cream"
                    >
                      <item.Icon aria-hidden="true" className="size-4 text-forest" />
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-line bg-paper p-5 shadow-hard-sm sm:p-6">
              <ContactForm
                heading={`Enquire: ${offering.title}`}
                subject={`Service enquiry: ${offering.title}`}
                inquiryType="SERVICE"
                defaultMessage={`Hi, I'd like help with: ${offering.title}.`}
                showHeading
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
