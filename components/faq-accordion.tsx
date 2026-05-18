import { ChevronDown } from "lucide-react";
import { faqs } from "@/lib/site-data";

export function FAQAccordion() {
  return (
    <div className="divide-y divide-border rounded-2xl border border-border bg-card/60">
      {faqs.map((faq) => (
        <details key={faq.question} className="group p-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
            {faq.question}
            <ChevronDown className="size-5 shrink-0 text-muted-foreground transition group-open:rotate-180" />
          </summary>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
