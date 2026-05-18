import type { Metadata } from "next";
import { CTASection } from "@/components/cta-section";
import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Services
      </p>
      <h1 className="mt-3 max-w-3xl text-5xl font-semibold tracking-tight">
        Install, repair, relocate, and upgrade with the yard in mind.
      </h1>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
      <CTASection />
    </main>
  );
}
