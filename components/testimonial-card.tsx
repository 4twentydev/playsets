import { Card } from "@/components/ui/card";

export function TestimonialCard() {
  return (
    <Card className="bg-card/70 p-6">
      <p className="text-lg leading-8">
        “The yard had a weird slope and no obvious flat spot. The plan made
        sense, the install was clean, and the kids use it every day.”
      </p>
      <p className="mt-5 text-sm font-semibold text-primary">
        Future Denver customer story
      </p>
    </Card>
  );
}
