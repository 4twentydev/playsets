import { galleryItems } from "@/lib/site-data";
import { TreehouseWrapScene } from "./treehouse-wrap-scene";

export function GalleryGrid() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div className="group overflow-hidden rounded-2xl border border-border bg-card sm:col-span-2 lg:col-span-3">
        <div className="grid min-w-0 lg:grid-cols-[1.35fr_0.65fr]">
          <div className="min-w-0 aspect-[16/10] lg:aspect-[16/7]">
            <TreehouseWrapScene />
          </div>
          <div className="flex min-w-0 flex-col justify-between p-6 sm:p-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                Featured 3D project
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-wrap">
                The Treehouse Wrap
              </h2>
              <p className="mt-4 text-wrap leading-7 text-muted-foreground">
                A custom structure built around a huge mature tree, with deck
                sections wrapping the trunk and a suspended bridge.
              </p>
            </div>
            <p className="mt-8 text-wrap text-sm text-muted-foreground">
              Concept rendering inspired by a wraparound backyard treehouse
              playset.
            </p>
          </div>
        </div>
      </div>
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
