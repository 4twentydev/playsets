import { Card } from "@/components/ui/card";

export function YardTypeCard({
  title,
  description,
  metric,
}: {
  title: string;
  description: string;
  metric: string;
}) {
  return (
    <Card className="overflow-hidden bg-card/70">
      <div className="aspect-[16/10] bg-[linear-gradient(135deg,rgba(180,83,9,0.45),rgba(20,83,45,0.45)),radial-gradient(circle_at_75%_30%,rgba(250,204,21,0.5),transparent_20%),#292524]" />
      <div className="p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          {metric}
        </p>
        <h3 className="mt-3 text-xl font-semibold">{title}</h3>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">
          {description}
        </p>
      </div>
    </Card>
  );
}
