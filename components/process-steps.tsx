import { processSteps } from "@/lib/site-data";

export function ProcessSteps() {
  return (
    <div className="grid gap-4 md:grid-cols-4">
      {processSteps.map((step, index) => (
        <div
          key={step}
          className="rounded-2xl border border-border bg-card/60 p-5"
        >
          <div className="mb-6 flex size-9 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
            {index + 1}
          </div>
          <p className="text-sm leading-6 text-muted-foreground">{step}</p>
        </div>
      ))}
    </div>
  );
}
