import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Mountain,
  Ruler,
} from "lucide-react";
import Link from "next/link";
import { MotionReveal } from "@/components/motion-reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { trustItems } from "@/lib/site-data";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border/70">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_16%_0%,rgba(245,158,11,0.18),transparent_34%),linear-gradient(135deg,rgba(20,83,45,0.32),transparent_45%)]" />
      <div className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
        <MotionReveal>
          <div className="relative z-10">
            <Badge className="border-primary/30 bg-primary/10 text-primary">
              Odd yard? Perfect.
            </Badge>
            <h1 className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-6xl lg:text-7xl">
              Custom Playset Installation for Any Yard
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
              Small, sloped, narrow, awkward, or oddly shaped — we design and
              install play spaces around the yard you actually have.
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
                <Link href="/yard-types">
                  See Yard Types We Handle
                  <ArrowDown className="size-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-8 grid gap-3 text-sm text-muted-foreground sm:grid-cols-3">
              {[
                "Denver and nearby Colorado communities",
                "Boxed kits, repairs, relocations",
                "Slope and access planning before install day",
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
            <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-2xl">
              <div className="aspect-[4/5] bg-[linear-gradient(155deg,rgba(120,113,108,0.25),rgba(12,10,9,0.1)),radial-gradient(circle_at_70%_20%,rgba(251,191,36,0.42),transparent_22%),linear-gradient(135deg,#1c1917,#3f2f21_45%,#14532d)] p-6 sm:p-8">
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/15 bg-black/25 p-5 backdrop-blur-[2px] sm:p-6">
                  <div className="flex items-center justify-between">
                    <Mountain className="size-12 text-amber-200" />
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-amber-100">
                      Yard-fit plan
                    </span>
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-amber-100/80">
                      Installer-ready
                    </p>
                    <p className="mt-3 text-3xl font-semibold text-white">
                      Slope, access, layout, anchors, and final inspection.
                    </p>
                    <div className="mt-6 grid gap-3 text-sm text-amber-50/90 sm:grid-cols-2">
                      <span className="flex items-center gap-2">
                        <Ruler className="size-4 text-amber-200" />
                        Measure first
                      </span>
                      <span className="flex items-center gap-2">
                        <CheckCircle2 className="size-4 text-amber-200" />
                        Build solid
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
      <div className="relative z-10 border-t border-border/70 bg-background/70 backdrop-blur">
        <div className="mx-auto grid max-w-7xl gap-3 px-4 py-4 text-sm font-semibold text-muted-foreground sm:grid-cols-2 sm:px-6 lg:grid-cols-5 lg:px-8">
          {trustItems.map((item) => (
            <Link
              key={item}
              href="/quote"
              className="flex items-center gap-2 rounded-xl border border-border/70 bg-card/50 px-4 py-3 transition hover:border-primary/50 hover:text-foreground"
            >
              <CheckCircle2 className="size-4 text-primary" />
              {item}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
