import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Contact
      </p>
      <h1 className="mt-3 max-w-3xl text-5xl font-semibold tracking-tight">
        Have a yard that looks impossible? Send it over.
      </h1>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        <ContactCard
          icon={<MapPin className="size-5" />}
          title="Service area"
          value="Denver and nearby Colorado communities"
        />
        <ContactCard
          icon={<Mail className="size-5" />}
          title="Email"
          value="quotes@milehighplaysets.com"
        />
        <ContactCard
          icon={<Phone className="size-5" />}
          title="Phone"
          value="Coming soon"
        />
      </div>
      <Button asChild size="lg" className="mt-8">
        <Link href="/quote">Get a Yard Fit Quote</Link>
      </Button>
    </main>
  );
}

function ContactCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <Card className="p-6">
      <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-primary/15 text-primary">
        {icon}
      </div>
      <h2 className="font-semibold">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{value}</p>
    </Card>
  );
}
