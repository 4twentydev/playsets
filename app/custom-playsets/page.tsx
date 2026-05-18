import type { Metadata } from "next";
import { CTASection } from "@/components/cta-section";
import { ProcessSteps } from "@/components/process-steps";

export const metadata: Metadata = {
  title: "Custom Playsets",
};

export default function CustomPlaysetsPage() {
  return (
    <main>
      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_0.85fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Future custom builds
          </p>
          <h1 className="mt-3 text-5xl font-semibold tracking-tight">
            Custom playsets for yards that standard kits ignore.
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            The first phase focuses on installation, repairs, relocation,
            add-ons, and yard-fit planning. Full custom cedar builds are planned
            as the service line matures.
          </p>
        </div>
        <div className="rounded-[2rem] border border-border bg-[linear-gradient(145deg,rgba(245,158,11,0.35),rgba(20,83,45,0.25)),#292524] p-8">
          <p className="text-3xl font-semibold">
            Designed around slope, access, setbacks, views, shade, and the way
            your family actually uses the yard.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <ProcessSteps />
      </section>
      <CTASection />
    </main>
  );
}
