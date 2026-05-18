import { ArrowRight, CheckCircle2, Mountain } from "lucide-react";
import Link from "next/link";
import { MotionReveal } from "@/components/motion-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(245,158,11,0.18),transparent_34%),linear-gradient(135deg,rgba(20,83,45,0.32),transparent_42%)]" />
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <MotionReveal>
          <div className="relative z-10">
            <Badge className="border-primary/30 bg-primary/10 text-primary">
              Denver-area playset experts
            </Badge>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              We turn impossible yards into play spaces.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              No yard too big, too small, sloped, narrow, awkward, or oddly
              shaped. Get installation, repair, relocation, upgrades, and fit
              planning built for Colorado backyards.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/quote">
                  Get a Yard Fit Quote
                  <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/yard-types">See yard types</Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
              {[
                "Slope-aware planning",
                "Contractor-grade installs",
                "Custom add-on ready",
              ].map((item) => (
                <span key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="size-4 text-primary" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </MotionReveal>
        <MotionReveal delay={0.12}>
          <div className="relative z-10">
            <div className="overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl">
              <div className="aspect-[4/5] bg-[linear-gradient(155deg,rgba(120,113,108,0.25),rgba(12,10,9,0.1)),radial-gradient(circle_at_70%_20%,rgba(251,191,36,0.45),transparent_22%),linear-gradient(135deg,#1c1917,#3f2f21_45%,#14532d)] p-8">
                <div className="flex h-full flex-col justify-between rounded-[1.5rem] border border-white/15 bg-black/20 p-6 backdrop-blur-[2px]">
                  <Mountain className="size-12 text-amber-200" />
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-amber-100/80">
                      Before / After
                    </p>
                    <p className="mt-3 text-3xl font-semibold text-white">
                      Awkward slope to cedar adventure zone.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
