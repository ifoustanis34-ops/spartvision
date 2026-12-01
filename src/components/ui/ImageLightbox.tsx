"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/types";
import { categoryLabels } from "@/data/gallery";
import { pad } from "@/lib/utils";

type Props = {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (i: number) => void;
};

/** Visionneuse plein écran : clavier (← → Échap), glisser sur mobile, boutons. */
export function ImageLightbox({ photos, index, onClose, onIndexChange }: Props) {
  const [mounted, setMounted] = useState(false);
  const [dir, setDir] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const open = index !== null;
  const total = photos.length;

  useEffect(() => setMounted(true), []);

  const go = useCallback(
    (delta: number) => {
      if (index === null) return;
      setDir(delta);
      onIndexChange((index + delta + total) % total);
    },
    [index, total, onIndexChange],
  );

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
      if (e.key === "Tab") {
        // Piège de focus minimal à l’intérieur de la visionneuse
        const nodes = document.querySelectorAll<HTMLElement>("[data-lightbox] button");
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      lastFocus.current?.focus?.();
    };
  }, [open, go, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60 || info.velocity.x < -400) go(1);
    else if (info.offset.x > 60 || info.velocity.x > 400) go(-1);
  };

  if (!mounted) return null;
  const photo = index !== null ? photos[index] : null;

  return createPortal(
    <AnimatePresence>
      {open && photo && (
        <motion.div
          data-lightbox
          role="dialog"
          aria-modal="true"
          aria-label="Visionneuse de photographies"
          className="fixed inset-0 z-[90] flex flex-col bg-ink/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="eyebrow text-paper/60">
              <span className="text-flame">{pad(index! + 1)}</span> / {pad(total)}
              <span className="ml-4 hidden sm:inline">{categoryLabels[photo.category]}</span>
            </p>
            <button
              ref={closeRef}
              onClick={onClose}
              aria-label="Fermer la visionneuse"
              className="flex size-11 items-center justify-center rounded-full border border-paper/20 text-paper transition hover:border-flame hover:text-flame"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative flex-1 overflow-hidden" onClick={onClose}>
            <AnimatePresence initial={false} custom={dir} mode="popLayout">
              <motion.div
                key={photo.id}
                custom={dir}
                className="absolute inset-0 flex items-center justify-center px-4 pb-4 sm:px-24"
                initial={{ opacity: 0, x: dir * 80, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: dir * -80, scale: 0.96 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                drag={total > 1 ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.6}
                onDragEnd={onDragEnd}
              >
                <div className="relative h-full w-full" onClick={(e) => e.stopPropagation()}>
                  <span className="absolute left-1/2 top-1/2 size-8 -translate-x-1/2 -translate-y-1/2 animate-spin rounded-full border-2 border-paper/15 border-t-flame" aria-hidden />
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="100vw"
                    quality={85}
                    className="pointer-events-none relative select-none object-contain"
                    draggable={false}
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    go(-1);
                  }}
                  aria-label="Photo précédente"
                  className="absolute left-3 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-paper/20 bg-ink/40 text-paper transition hover:border-flame hover:text-flame sm:flex lg:left-8"
                >
                  <ChevronLeft className="size-5" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    go(1);
                  }}
                  aria-label="Photo suivante"
                  className="absolute right-3 top-1/2 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-paper/20 bg-ink/40 text-paper transition hover:border-flame hover:text-flame sm:flex lg:right-8"
                >
                  <ChevronRight className="size-5" />
                </button>
              </>
            )}
          </div>

          <div className="flex items-center justify-between gap-4 px-5 pb-6 pt-2 sm:px-8">
            <p className="line-clamp-2 max-w-2xl text-sm text-paper/70">{photo.alt}</p>
            {total > 1 && (
              <div className="flex shrink-0 gap-2 sm:hidden">
                <button onClick={() => go(-1)} aria-label="Photo précédente" className="flex size-11 items-center justify-center rounded-full border border-paper/20">
                  <ChevronLeft className="size-5" />
                </button>
                <button onClick={() => go(1)} aria-label="Photo suivante" className="flex size-11 items-center justify-center rounded-full border border-paper/20">
                  <ChevronRight className="size-5" />
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
