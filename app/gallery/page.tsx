import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery-grid";

export const metadata: Metadata = {
  title: "Projects",
};

export default function GalleryPage() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
        Projects
      </p>
      <h1 className="mt-3 mb-10 max-w-3xl text-5xl font-semibold tracking-tight">
        Playset concepts, transformations, and future Colorado backyard
        projects.
      </h1>
      <GalleryGrid />
    </main>
  );
}
