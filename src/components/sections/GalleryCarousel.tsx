"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { useReducedMotion } from "framer-motion";
import { Expand } from "lucide-react";
import "swiper/css";
import type { Photo } from "@/types";
import { categoryLabels } from "@/data/gallery";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

/**
 * Bandeau photographique à défilement continu (droite → gauche).
 * Pause immédiate au survol (ordinateur), glisser au doigt (mobile).
 */
export function GalleryCarousel({ photos }: { photos: Photo[] }) {
  const swiper = useRef<SwiperType | null>(null);
  const [index, setIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const pause = () => {
    const s = swiper.current;
    if (!s || reduce) return;
    // Fige le bandeau exactement à sa position visuelle actuelle.
    const m = new DOMMatrixReadOnly(getComputedStyle(s.wrapperEl).transform);
    s.autoplay.stop();
    s.wrapperEl.style.transitionDuration = "0ms";
    s.setTranslate(m.m41);
  };
  const resume = () => {
    if (!reduce && index === null) swiper.current?.autoplay.start();
  };

  return (
    <div className="marquee relative" onMouseEnter={pause} onMouseLeave={resume}>
      <Swiper
        modules={[Autoplay, FreeMode]}
        onSwiper={(s) => (swiper.current = s)}
        slidesPerView="auto"
        spaceBetween={14}
        loop
        freeMode={{ enabled: true, momentum: true }}
        speed={reduce ? 400 : 5200}
        autoplay={reduce ? false : { delay: 0, disableOnInteraction: false, pauseOnMouseEnter: false }}
        grabCursor
        a11y={{ enabled: false }}
        breakpoints={{ 768: { spaceBetween: 20 } }}
      >
        {photos.map((photo, i) => (
          <SwiperSlide key={photo.id} className="!w-[62vw] xs:!w-[54vw] sm:!w-[300px] lg:!w-[340px]">
            <button
              type="button"
              onClick={() => {
                swiper.current?.autoplay.stop();
                setIndex(i);
              }}
              className="group relative block aspect-[4/5] w-full overflow-hidden bg-graphite text-left"
              aria-label={`Agrandir : ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 62vw, 340px"
                placeholder="blur"
                className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-cine)] group-hover:scale-110"
                style={{ objectPosition: photo.focus }}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <span className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-between opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="eyebrow text-paper">{categoryLabels[photo.category]}</span>
                <Expand className="size-4 text-flame" />
              </span>
            </button>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-ink to-transparent sm:w-24" aria-hidden />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-ink to-transparent sm:w-24" aria-hidden />

      <ImageLightbox
        photos={photos}
        index={index}
        onIndexChange={setIndex}
        onClose={() => {
          setIndex(null);
          if (!reduce) swiper.current?.autoplay.start();
        }}
      />
    </div>
  );
}
