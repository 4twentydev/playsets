import type { Metadata } from "next";
import { CTASection } from "@/components/cta-section";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main>
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          About
        </p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight">
          A contractor-minded playset company for Colorado yards.
        </h1>
        <div className="mt-8 grid gap-6 text-lg leading-8 text-muted-foreground">
          <p>
            Mile High Playsets is built around the reality that most backyards
            are not flat rectangles. Denver-area families deal with slope, tight
            side access, fences, drainage, trees, patios, and odd corners.
          </p>
          <p>
            The company starts with installation, repair, relocation, upgrades,
            and yard-fit planning, with future full custom playsets designed for
            families who need more than a catalog kit.
          </p>
        </div>
      </section>
      <CTASection />
    </main>
  );
}
