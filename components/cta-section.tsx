import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CTASection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-primary/25 bg-[linear-gradient(135deg,rgba(180,83,9,0.22),rgba(20,83,45,0.2)),#1c1917] p-8 shadow-xl sm:p-12">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
              Yard-fit first
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Send the awkward photos. We will tell you what can actually work.
            </h2>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Share slope, access, measurements, and the playset goal. We will
              turn constraints into a practical plan.
            </p>
          </div>
          <Button asChild size="lg">
            <Link href="/quote">
              Get a Yard Fit Quote
              <ArrowRight className="size-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
