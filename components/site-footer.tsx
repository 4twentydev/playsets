import Link from "next/link";
import { navItems } from "@/lib/site-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
        <div>
          <p className="text-lg font-semibold">Mile High Playsets</p>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            Denver-area playset installation, repair, relocation, upgrades, and
            yard-fit planning for yards that do not fit the template.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm text-muted-foreground">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
          <Link href="/admin" className="hover:text-foreground">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
