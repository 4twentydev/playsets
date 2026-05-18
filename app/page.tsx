import { CTASection } from "@/components/cta-section";
import { FAQAccordion } from "@/components/faq-accordion";
import { GalleryGrid } from "@/components/gallery-grid";
import { HeroSection } from "@/components/hero-section";
import { ProcessSteps } from "@/components/process-steps";
import { ServiceCard } from "@/components/service-card";
import { TestimonialCard } from "@/components/testimonial-card";
import { YardTypeCard } from "@/components/yard-type-card";
import { services, yardTypes } from "@/lib/site-data";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <Section
        eyebrow="Services"
        title="Built for installation day and every season after."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.slice(0, 6).map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </Section>
      <Section
        eyebrow="Yard types"
        title="The yard does not need to be perfect. The plan does."
      >
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {yardTypes.map((yardType) => (
            <YardTypeCard key={yardType.title} {...yardType} />
          ))}
        </div>
      </Section>
      <Section
        eyebrow="Process"
        title="A practical path from rough yard to ready play space."
      >
        <ProcessSteps />
      </Section>
      <Section eyebrow="Transformation" title="Before and after is the point.">
        <div className="grid gap-6 lg:grid-cols-[1fr_0.75fr]">
          <GalleryGrid />
          <TestimonialCard />
        </div>
      </Section>
      <Section eyebrow="FAQ" title="Good planning starts with direct answers.">
        <FAQAccordion />
      </Section>
      <CTASection />
    </main>
  );
}

function Section({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
        {eyebrow}
      </p>
      <h2 className="mt-3 mb-8 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}
