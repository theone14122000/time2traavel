import type { Metadata } from "next";
import Link from "next/link";
import { Compass, Mail, MountainSnow, Waves, Wind, Tent } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { SectionWrapper, SectionHeading } from "@/components/shared/section";
import { Container } from "@/components/shared/container";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/shared/reveal";
import { Breadcrumbs } from "@/components/ui/breadcrumbs";
import { buttonVariants } from "@/components/ui/button-variants";
import { ActivitiesExplorer } from "@/components/activities/activities-explorer";
import { renderHeading } from "@/lib/render-heading";
import { ACTIVITIES } from "@/lib/activities";
import { buildBreadcrumbJsonLd, buildMetadata, JsonLd } from "@/lib/seo";

export function generateMetadata(): Metadata {
  return buildMetadata({
    title: "Activities",
    description:
      "Adventure and experience activities across India and Himachal Pradesh — paragliding, river rafting, skiing, treks, desert safaris, scuba diving and more.",
    path: "/activities",
  });
}

const himachalCount = ACTIVITIES.filter((activity) => activity.region === "Himachal Pradesh").length;

const SPOTLIGHT = [
  { Icon: Wind, title: "In the air", text: "Paragliding over Bir Billing and Solang." },
  { Icon: Waves, title: "On the water", text: "Rafting the Beas and fishing for trout in Tirthan." },
  { Icon: MountainSnow, title: "On the snow", text: "Skiing at Solang, Kufri and Narkanda." },
  { Icon: Tent, title: "Under the stars", text: "Camping in Kasol, Sangla, Spiti and Bir." },
];

export default function ActivitiesPage() {
  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Activities", path: "/activities" },
        ])}
      />

      <div className="w-full border-b border-line bg-paper">
        <Container className="py-3">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Activities" }]} />
        </Container>
      </div>

      <PageHeader
        eyebrow="Activities"
        title="Adventures worth the [[journey]]"
        description={`${ACTIVITIES.length} adventure and experience activities across India — ${himachalCount} of them in our home state, Himachal Pradesh. Filter by place and type, then tell us which ones you want in your trip.`}
        tone="sky"
      >
        <Link className={buttonVariants({ variant: "dark", size: "lg" })} href="/plan-my-trip">
          <Compass aria-hidden="true" className="size-4" />
          Plan my adventure
        </Link>
        <Link className={buttonVariants({ variant: "outline", size: "lg" })} href="/about-us#contact">
          <Mail aria-hidden="true" className="size-4" />
          Ask us anything
        </Link>
      </PageHeader>

      <SectionWrapper tone="ink" aria-labelledby="himachal-spotlight" containerClassName="py-12 sm:py-16">
        <Reveal>
          <p className="lux-eyebrow text-[#e6cf9f]">Home turf</p>
          <h2 id="himachal-spotlight" className="mt-3 max-w-[22ch] font-display text-h2 text-cream">
            {renderHeading("Himachal is our [[playground]]", "onDark")}
          </h2>
        </Reveal>
        <StaggerGroup className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SPOTLIGHT.map(({ Icon, title, text }) => (
            <StaggerItem key={title} className="h-full">
              <div className="card-shine h-full rounded-2xl border border-white/15 bg-white/5 p-5 backdrop-blur-sm transition-colors hover:border-gold/60 hover:bg-white/10">
                <Icon aria-hidden="true" className="size-7 text-gold" />
                <h3 className="mt-3 font-display text-xl text-white">{title}</h3>
                <p className="mt-1 text-sm text-white/70">{text}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </SectionWrapper>

      <SectionWrapper tone="cream" bordered gridLines aria-labelledby="activities-explorer" containerClassName="py-12 sm:py-16 lg:py-20">
        <SectionHeading
          id="activities-explorer"
          eyebrow="Explore"
          title="Pick your [[adrenaline]]"
          description="Seasons and durations are general guidance — weather and conditions change, and we will confirm what is possible for your dates."
        />
        <div className="mt-8">
          <ActivitiesExplorer />
        </div>
      </SectionWrapper>
    </>
  );
}
