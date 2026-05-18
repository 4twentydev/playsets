import type { Metadata } from "next";
import { CTASection } from "@/components/cta-section";
import { YardTypeCard } from "@/components/yard-type-card";
import { yardTypes } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Yard Types",
};

export default function YardTypesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Yard-fit planning
      </p>
      <h1 className="mt-3 max-w-3xl text-5xl font-semibold tracking-tight">
        Small, sloped, narrow, awkward, and still completely workable.
      </h1>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {yardTypes.map((yardType) => (
          <YardTypeCard key={yardType.title} {...yardType} />
        ))}
      </div>
      <CTASection />
    </main>
  );
}
