import { useMemo, useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import Skeleton from "@/components/ui/Skeleton";
import GalleryGrid from "@/components/gallery/GalleryGrid";
import { useDataFetch } from "@/hooks/useDataFetch";
import { getGalleryItems } from "@/services/dataProvider";
import { usePageTitle } from "@/hooks/usePageTitle";

export default function Gallery() {
  usePageTitle("Gallery");
  const { data: gallery, loading } = useDataFetch(getGalleryItems);
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => {
    if (!gallery) return ["All"];
    return ["All", ...new Set(gallery.map((g) => g.category))];
  }, [gallery]);

  const filtered = useMemo(() => {
    if (!gallery) return [];
    if (category === "All") return gallery;
    return gallery.filter((g) => g.category === category);
  }, [gallery, category]);

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Field record"
          title="Gallery"
          description="Moments from drives, workshops, and campus projects. Photos are placeholders until real ones are added — see the README."
        />

        <div className="mt-10 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={`field-label rounded-full border px-4 py-2 text-xs transition-colors ${
                category === c
                  ? "border-gold bg-gold/10 text-gold"
                  : "border-white/15 text-mist/60 hover:border-white/30"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10">
          {loading ? (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <Skeleton key={i} className="aspect-square" />
              ))}
            </div>
          ) : (
            <GalleryGrid items={filtered} />
          )}
        </div>
      </div>
    </div>
  );
}
