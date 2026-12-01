"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Plus } from "lucide-react";
import type { GalleryCategory, Photo } from "@/types";
import { availableCategories, categoryLabels } from "@/data/gallery";
import { cn } from "@/lib/utils";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

type Filter = "tout" | GalleryCategory;

type Props = {
  photos: Photo[];
  /** Nombre de photos affichées au départ (puis « Voir plus »). */
  initial?: number;
  /** Nombre de photos ajoutées à chaque clic sur « Voir plus ». */
  step?: number;
};

/** Galerie en grille Masonry, filtrable par catégorie, avec « Voir plus » et visionneuse. */
export function MasonryGallery({ photos, initial = 12, step = 12 }: Props) {
  const [filter, setFilter] = useState<Filter>("tout");
  const [index, setIndex] = useState<number | null>(null);
  const [shown, setShown] = useState(initial);

  // Changement de catégorie : on revient au premier palier.
  useEffect(() => setShown(initial), [filter, initial]);

  // Seules les catégories réellement représentées sont proposées.
  const categories = availableCategories.filter((c) => photos.some((p) => p.category === c));

  const filtered = useMemo(
    () => (filter === "tout" ? photos : photos.filter((p) => p.category === filter)),
    [photos, filter],
  );
  const visible = filtered.slice(0, shown);
  const remaining = filtered.length - visible.length;

  const count = (f: Filter) => (f === "tout" ? photos.length : photos.filter((p) => p.category === f).length);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filtrer la galerie par catégorie"
        className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
      >
        {(["tout", ...categories] as Filter[]).map((f) => {
          const active = filter === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(f)}
              className={cn(
                "shrink-0 rounded-full border px-5 py-2.5 text-xs font-semibold tracking-wide transition-all duration-300",
                active
                  ? "border-flame bg-flame text-ink"
                  : "border-paper/15 text-paper/70 hover:border-paper/50 hover:text-paper",
              )}
            >
              {f === "tout" ? "Tout" : categoryLabels[f]}
              <sup className={cn("ml-1.5 text-[0.6rem]", active ? "text-ink/60" : "text-paper/35")}>{count(f)}</sup>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.ul
          key={filter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 columns-2 gap-3 sm:gap-4 md:columns-3 xl:columns-4"
        >
          {visible.map((photo, i) => (
            <li key={photo.id} className="mb-3 break-inside-avoid sm:mb-4">
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="group relative block w-full overflow-hidden bg-graphite"
                aria-label={`Agrandir : ${photo.alt}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  placeholder="blur"
                  className="h-auto w-full transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-[1.07]"
                />
                <span className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/40" />
                <span className="absolute left-1/2 top-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 scale-50 items-center justify-center rounded-full bg-flame text-ink opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                  <Plus className="size-5" />
                </span>
                <span className="eyebrow absolute bottom-3 left-3 text-[0.6rem] text-paper opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {categoryLabels[photo.category]}
                </span>
              </button>
            </li>
          ))}
        </motion.ul>
      </AnimatePresence>

      {remaining > 0 && (
        <div className="mt-12 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => setShown((n) => n + step)}
            className="group inline-flex h-12 items-center gap-3 border border-paper/30 px-7 text-[0.72rem] font-bold uppercase tracking-[0.24em] text-paper transition-colors duration-500 hover:border-flame hover:bg-flame hover:text-ink"
          >
            Voir plus
            <ChevronDown className="size-4 transition-transform duration-500 group-hover:translate-y-0.5" />
          </button>
          <p className="text-xs text-paper/45">
            {visible.length} sur {filtered.length} photos
          </p>
        </div>
      )}

      <ImageLightbox photos={filtered} index={index} onIndexChange={setIndex} onClose={() => setIndex(null)} />
    </div>
  );
}
