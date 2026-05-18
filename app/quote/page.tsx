import type { Metadata } from "next";
import { QuoteForm } from "@/components/quote-form";

export const metadata: Metadata = {
  title: "Get a Yard Fit Quote",
};

export default function QuotePage() {
  return (
    <main className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1fr] lg:px-8">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Quote
        </p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight">
          Get a Yard Fit Quote.
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Tell us what you are working with: slope, access, small footprint,
          existing set, relocation needs, or custom add-on ideas.
        </p>
      </div>
      <QuoteForm />
    </main>
  );
}
