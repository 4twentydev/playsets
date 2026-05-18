import {
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Hammer,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { GalleryGrid } from "@/components/gallery-grid";
import { HeroSection } from "@/components/hero-section";
import { MotionReveal } from "@/components/motion-reveal";
import { ProcessSteps } from "@/components/process-steps";
import { ServiceCard } from "@/components/service-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { YardTypeCard } from "@/components/yard-type-card";
import {
  addOns,
  parentProblems,
  qualityChecks,
  services,
  yardTypes,
} from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Denver Playset Installation for Any Yard",
  description:
    "Custom playset installation in Denver and Colorado for small, sloped, narrow, awkward, and oddly shaped yards. Get a yard-fit quote for installs, repairs, relocations, and add-ons.",
  keywords: [
    "Denver playset installation",
    "Colorado playset installer",
    "sloped yard playset installation",
    "playset assembly Denver",
    "Backyard Discovery installer Denver",
    "playset repair Colorado",
    "playset relocation Denver",
  ],
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <main>
      <HeroSection />

      <Section
        eyebrow="The real problem"
        title="Most yards are not showroom yards."
        intro="Parents usually call after the easy version falls apart: the yard is tighter than expected, the slope is worse than it looked, access is limited, or the installer will not touch the job."
      >
        <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          <MotionReveal>
            <Card className="flex h-full flex-col justify-between bg-card/70 p-6 sm:p-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  Odd yard? Perfect.
                </p>
                <h3 className="mt-4 text-3xl font-semibold tracking-tight">
                  Send the photos before the boxes become a weekend problem.
                </h3>
                <p className="mt-4 leading-7 text-muted-foreground">
                  A serious install starts with the yard you actually have:
                  grade, gate width, soft spots, fences, safe fall zones, and
                  where parents can still use the rest of the space.
                </p>
              </div>
              <Button asChild size="lg" className="mt-8 w-full sm:w-fit">
                <Link href="/quote">
                  Start a Quote
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </Card>
          </MotionReveal>
          <div className="grid gap-3 sm:grid-cols-2">
            {parentProblems.map((problem, index) => (
              <MotionReveal key={problem} delay={index * 0.04}>
                <div className="flex h-full gap-3 rounded-2xl border border-border bg-card/50 p-5">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                  <p className="text-sm leading-6 text-muted-foreground">
                    {problem}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Services"
        title="Installation help before, during, and after the build."
        intro="Whether the set is still in boxes, already in the yard, or sitting at another house, the work is planned around fit, structure, and safe use."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service, index) => (
            <MotionReveal key={service.title} delay={index * 0.04}>
              <ServiceCard {...service} />
            </MotionReveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Yard types"
        title="Small, sloped, narrow, awkward, and still workable."
        intro="The right playset is not just about size. It has to clear the gate, sit correctly on the grade, leave safe movement zones, and make sense for the way your family uses the yard."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {yardTypes.map((yardType, index) => (
            <MotionReveal key={yardType.title} delay={index * 0.05}>
              <YardTypeCard {...yardType} />
            </MotionReveal>
          ))}
        </div>
        <div className="mt-8">
          <Button asChild variant="outline" size="lg">
            <Link href="/yard-types">
              See Yard Types We Handle
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Section>

      <Section
        eyebrow="How it works"
        title="A clear path from yard photos to a solid playset."
      >
        <ProcessSteps />
      </Section>

      <Section
        eyebrow="Custom add-ons"
        title="Upgrade the set without overbuilding the yard."
        intro="Add-ons can make a standard kit work harder for your kids and your space. We focus on practical upgrades that fit the structure and the yard."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {addOns.map((addOn, index) => (
            <MotionReveal key={addOn} delay={index * 0.03}>
              <Link
                href="/quote"
                className="flex min-h-20 items-center gap-3 rounded-2xl border border-border bg-card/50 p-5 font-semibold transition hover:border-primary/50 hover:bg-card"
              >
                <Hammer className="size-5 shrink-0 text-primary" />
                {addOn}
              </Link>
            </MotionReveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Safety and quality"
        title="Built like kids will actually use it."
        intro="The goal is not just getting the kit assembled. The goal is a level, anchored, inspected play space that feels solid before the first climb."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {qualityChecks.map((item, index) => (
            <MotionReveal key={item.title} delay={index * 0.05}>
              <Card className="h-full bg-card/70 p-6">
                <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <item.icon className="size-5" />
                </div>
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="Gallery preview"
        title="The work starts with fit. The photos come after."
        intro="Project photography will live here as installs are completed. For now, the preview shows the types of transformations the business is built around."
      >
        <GalleryGrid />
        <div className="mt-8">
          <Button asChild variant="outline" size="lg">
            <Link href="/gallery">
              View Gallery
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </Section>

      <Section eyebrow="FAQ" title="Direct answers before install day.">
        <FAQAccordion />
      </Section>

      <section className="mx-auto max-w-7xl px-4 pt-2 pb-8 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="grid gap-4 rounded-3xl border border-border bg-card/60 p-6 sm:grid-cols-3">
            {[
              {
                title: "Before you buy",
                text: "Ask if the model fits your yard.",
                icon: ShieldCheck,
              },
              {
                title: "Before delivery",
                text: "Confirm gate, storage, and staging.",
                icon: Hammer,
              },
              {
                title: "Before the party",
                text: "Share the date so timing is realistic.",
                icon: CalendarClock,
              },
            ].map((item) => (
              <div key={item.title} className="flex gap-3">
                <item.icon className="mt-1 size-5 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </MotionReveal>
      </section>

      <CTASection />
    </main>
  );
}

function Section({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <MotionReveal>
        <div className="mb-8 max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            {title}
          </h2>
          {intro ? (
            <p className="mt-4 text-base leading-7 text-muted-foreground">
              {intro}
            </p>
          ) : null}
        </div>
      </MotionReveal>
      {children}
    </section>
  );
}
