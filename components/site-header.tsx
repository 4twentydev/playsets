import { Mountain, Ruler } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { navItems } from "@/lib/site-data";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3 font-semibold">
          <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Mountain className="size-5" />
          </span>
          <span className="leading-tight">
            Mile High
            <span className="block text-xs font-medium text-muted-foreground">
              Playsets
            </span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-muted-foreground lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Button asChild size="sm">
          <Link href="/quote">
            <Ruler className="size-4" />
            Get a Yard Fit Quote
          </Link>
        </Button>
      </div>
    </header>
  );
}
