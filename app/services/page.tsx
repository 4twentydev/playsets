import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  DollarSign,
  Hammer,
  MoveRight,
  PenTool,
  Ruler,
  ShieldCheck,
  Trees,
  Wrench,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { MotionReveal } from "@/components/motion-reveal";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Playset Installation Services",
  description:
    "Denver and Colorado playset installation, yard-fit planning, repair, relocation, custom add-ons, and full custom playset services.",
};

const serviceDetails = [
  {
    title: "Playset Installation",
    slug: "playset-installation",
    icon: Hammer,
    description:
      "Assembly and installation of boxed playsets, including layout, leveling, anchoring, hardware check, and safety walkaround.",
    includes: [
      "Boxed kit assembly",
      "Yard layout and placement review",
      "Leveling and anchoring",
      "Hardware tightening and final walkaround",
    ],
  },
  {
    title: "Yard Fit Planning",
    slug: "yard-fit-planning",
    icon: Ruler,
    description:
      "For small, sloped, narrow, awkward, or odd-shaped yards. Send photos, measurements, and playset ideas. We recommend what fits and what needs to be adjusted.",
    includes: [
      "Photo and measurement review",
      "Slope, gate, and access notes",
      "Playset size and layout recommendations",
      "Fit risks before you buy or schedule",
    ],
  },
  {
    title: "Playset Repair",
    slug: "playset-repair",
    icon: Wrench,
    description:
      "Board replacement, hardware tightening, swing replacement, slide replacement, staining/sealing, safety inspections, and general refresh work.",
    includes: [
      "Loose or worn hardware",
      "Boards, swings, and slide replacements",
      "Staining and sealing guidance",
      "Safety inspection and refresh plan",
    ],
  },
  {
    title: "Playset Relocation",
    slug: "playset-relocation",
    icon: MoveRight,
    description:
      "Disassemble, move, transport coordination notes, reassemble, re-level, anchor, and inspect.",
    includes: [
      "Disassembly plan",
      "Transport coordination notes",
      "Reassembly at the new site",
      "Re-leveling, anchoring, and inspection",
    ],
  },
  {
    title: "Custom Add-ons",
    slug: "custom-add-ons",
    icon: PenTool,
    description:
      "Climbing walls, rope ladders, monkey bars, shade sails, sandbox areas, parent benches, name signs, themed panels, and extra platforms.",
    includes: [
      "Climbing and movement upgrades",
      "Shade, sandbox, and bench concepts",
      "Name signs and themed panels",
      "Extra platform and layout ideas",
    ],
  },
  {
    title: "Full Custom Playsets",
    slug: "full-custom-playsets",
    icon: Trees,
    description:
      "Future higher-ticket service for fully custom backyard play structures designed around the yard, age range, and desired theme.",
    includes: [
      "Yard-first concept planning",
      "Age range and theme direction",
      "Custom platforms and play routes",
      "Higher-ticket backyard structure design",
    ],
  },
];

const pricingItems = [
  ["Small kit assembly", "starting at $350"],
  ["Medium kit assembly", "starting at $650"],
  ["Large kit assembly", "starting at $1,000"],
  ["Yard fit planning", "starting at $99, credited toward install"],
  ["Repairs", "starting at $150"],
  ["Relocation", "starting at $600"],
  ["Custom add-ons", "starting at $300"],
  ["Full custom builds", "starting at $4,500"],
];

const pricingFactors = [
  "Playset model",
  "Yard slope",
  "Ground prep",
  "Access path/gate size",
  "Distance/travel",
  "Timeline",
  "Custom work",
];

const safetyChecks = [
  "Level",
  "Anchors",
  "Hardware",
  "Fall zone",
  "Loose boards",
  "Swing clearance",
  "Slide landing",
  "Sharp edges",
  "Rot or cracked wood",
  "Ground surface",
];

export default function ServicesPage() {
  return (
    <main>
      <section className="relative overflow-hidden border-b border-border/70">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_0%,rgba(245,158,11,0.18),transparent_34%),linear-gradient(135deg,rgba(20,83,45,0.25),transparent_45%)]" />
        <div className="relative mx-auto grid min-h-[540px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.78fr] lg:px-8">
          <MotionReveal>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Services
              </p>
              <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-6xl">
                Playset work planned around the yard, not just the box.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                Installation, yard-fit planning, repairs, relocations, add-ons,
                and custom playset planning for Denver-area families with real
                backyard constraints.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-14 px-8 text-base">
                  <Link href="/quote">
                    Get a Yard Fit Quote
                    <ArrowRight className="size-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="h-14 px-8 text-base"
                >
                  <Link href="#pricing">View Starting Prices</Link>
                </Button>
              </div>
            </div>
          </MotionReveal>
          <MotionReveal delay={0.1}>
            <Card className="bg-card/70 p-6 sm:p-8">
              <div className="mb-6 flex size-12 items-center justify-center rounded-xl bg-primary/15 text-primary">
                <ClipboardCheck className="size-6" />
              </div>
              <h2 className="text-2xl font-semibold tracking-tight">
                Every quote starts with fit.
              </h2>
              <p className="mt-4 leading-7 text-muted-foreground">
                Send the model, yard photos, measurements, gate/access details,
                and timing. The recommendation accounts for slope, ground prep,
                safe use zones, and what needs to happen before install day.
              </p>
            </Card>
          </MotionReveal>
        </div>
      </section>

      <PageSection
        eyebrow="Service categories"
        title="Choose the help you need now."
        intro="Start with a boxed kit, a tough yard, an older structure, or a larger custom idea. Each service can lead into a quote."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {serviceDetails.map((service, index) => (
            <MotionReveal key={service.title} delay={index * 0.04}>
              <a href={`#${service.slug}`} className="block h-full">
                <Card className="h-full bg-card/70 transition hover:border-primary/50 hover:bg-card">
                  <CardHeader>
                    <IconBox icon={service.icon} />
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="leading-6">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                </Card>
              </a>
            </MotionReveal>
          ))}
        </div>
      </PageSection>

      <PageSection eyebrow="Service details" title="What each service covers.">
        <div className="grid gap-5">
          {serviceDetails.map((service, index) => (
            <MotionReveal key={service.slug} delay={index * 0.04}>
              <Card id={service.slug} className="scroll-mt-24 bg-card/70">
                <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[0.8fr_1.2fr]">
                  <div>
                    <IconBox icon={service.icon} />
                    <h2 className="mt-5 text-3xl font-semibold tracking-tight">
                      {service.title}
                    </h2>
                    <p className="mt-4 leading-7 text-muted-foreground">
                      {service.description}
                    </p>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {service.includes.map((item) => (
                      <div
                        key={item}
                        className="flex gap-3 rounded-2xl border border-border bg-background/30 p-4"
                      >
                        <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                        <p className="text-sm leading-6 text-muted-foreground">
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            </MotionReveal>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow="Pricing"
        title="Starting points for planning."
        intro="These are starting prices, not final quotes. Final pricing depends on the playset model, yard slope, ground prep, access path/gate size, distance/travel, timeline, and custom work."
        id="pricing"
      >
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <MotionReveal>
            <Card className="bg-card/70">
              <CardHeader>
                <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
                  <DollarSign className="size-5" />
                </div>
                <CardTitle className="text-2xl">Pricing teaser</CardTitle>
                <CardDescription>
                  Use these ranges to decide whether the project is in scope
                  before requesting a detailed yard-fit quote.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="divide-y divide-border rounded-2xl border border-border">
                  {pricingItems.map(([label, price]) => (
                    <div
                      key={label}
                      className="grid gap-2 p-4 sm:grid-cols-[1fr_auto] sm:items-center"
                    >
                      <p className="font-semibold">{label}</p>
                      <p className="text-sm font-semibold text-primary">
                        {price}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </MotionReveal>
          <MotionReveal delay={0.08}>
            <Card className="h-full bg-card/70 p-6 sm:p-8">
              <h3 className="text-2xl font-semibold tracking-tight">
                What changes the quote
              </h3>
              <div className="mt-6 grid gap-3">
                {pricingFactors.map((factor) => (
                  <div key={factor} className="flex items-center gap-3">
                    <CheckCircle2 className="size-5 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      {factor}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </MotionReveal>
        </div>
      </PageSection>

      <PageSection
        eyebrow="Safety checklist"
        title="What we check before the job is complete."
        intro="A playset should feel solid before kids climb on it. The final walkaround focuses on the structure, the yard, and the clear space around active play areas."
      >
        <Card className="bg-card/70 p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
              <ShieldCheck className="size-5" />
            </div>
            <h2 className="text-2xl font-semibold tracking-tight">
              What we check
            </h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {safetyChecks.map((check) => (
              <div
                key={check}
                className="flex items-center gap-3 rounded-2xl border border-border bg-background/30 p-4"
              >
                <CheckCircle2 className="size-5 shrink-0 text-primary" />
                <span className="text-sm font-medium">{check}</span>
              </div>
            ))}
          </div>
        </Card>
      </PageSection>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="rounded-[2rem] border border-primary/25 bg-[linear-gradient(135deg,rgba(180,83,9,0.22),rgba(20,83,45,0.2)),#1c1917] p-8 shadow-xl sm:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  Ready for a quote?
                </p>
                <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
                  Send the model, the yard photos, and what you want done.
                </h2>
                <p className="mt-4 max-w-2xl text-muted-foreground">
                  We will review fit, access, slope, timing, and the right
                  service path before installation day.
                </p>
              </div>
              <Button asChild size="lg" className="h-14 px-8 text-base">
                <Link href="/quote">
                  Get a Yard Fit Quote
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </MotionReveal>
      </section>
    </main>
  );
}

function PageSection({
  eyebrow,
  title,
  intro,
  id,
  children,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="mx-auto max-w-7xl scroll-mt-24 px-4 py-16 sm:px-6 lg:px-8"
    >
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

function IconBox({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
      <Icon className="size-5" />
    </div>
  );
}
