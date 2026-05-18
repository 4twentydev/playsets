import Link from "next/link";
import type { ReactNode } from "react";
import { adminNavItems } from "@/lib/site-data";

export function AdminShell({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[240px_1fr] lg:px-8">
      <aside className="rounded-2xl border border-border bg-card/60 p-4 lg:sticky lg:top-24 lg:h-fit">
        <p className="px-3 pb-3 text-sm font-semibold text-muted-foreground">
          Admin
        </p>
        <nav className="grid gap-1">
          {adminNavItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-muted-foreground hover:bg-accent hover:text-foreground"
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main>
        <h1 className="mb-6 text-3xl font-semibold tracking-tight">{title}</h1>
        {children}
      </main>
    </div>
  );
}
