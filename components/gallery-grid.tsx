import { galleryItems } from "@/lib/site-data";

export function GalleryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {galleryItems.map((item, index) => (
        <div
          key={item}
          className="group overflow-hidden rounded-2xl border border-border bg-card"
        >
          <div
            className="aspect-[4/3] transition duration-500 group-hover:scale-[1.02]"
            style={{
              background:
                index % 2 === 0
                  ? "linear-gradient(135deg, rgba(245,158,11,.42), rgba(20,83,45,.45)), radial-gradient(circle at 70% 25%, rgba(253,224,71,.48), transparent 22%), #292524"
                  : "linear-gradient(135deg, rgba(120,113,108,.45), rgba(87,83,78,.2)), radial-gradient(circle at 35% 30%, rgba(180,83,9,.42), transparent 24%), #1c1917",
            }}
          />
          <div className="p-5">
            <p className="font-semibold">{item}</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Placeholder visual for future project photography.
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
