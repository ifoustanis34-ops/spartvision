"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { heroSlides } from "@/data/gallery";
import { quoteHref } from "@/data/navigation";
import { cn, pad } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

gsap.registerPlugin(ScrollTrigger);

const DURATION = 6500;
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function Hero() {
  const [current, setCurrent] = useState(0);
  // Les diapositives ne sont montées qu’au moment d’être nécessaires (économie de bande passante).
  const [mounted, setMounted] = useState(2);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const root = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);

  // Diaporama
  useEffect(() => {
    if (paused) return;
    const id = window.setTimeout(() => {
      setCurrent((c) => {
        const next = (c + 1) % heroSlides.length;
        setMounted((m) => Math.min(heroSlides.length, Math.max(m, next + 2)));
        return next;
      });
    }, DURATION);
    return () => window.clearTimeout(id);
  }, [current, paused]);

  // Pause lorsque l’onglet est masqué
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  // Introduction du texte + estompage au défilement (GSAP)
  useIsoLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" }, delay: 0.25 });
        tl.set("[data-intro]", { autoAlpha: 1 })
          .from("[data-intro='eyebrow']", { y: 20, autoAlpha: 0, duration: 1.2 })
          .from("[data-line] > span", { yPercent: 110, duration: 1.6, stagger: 0.12 }, "-=0.9")
          .from("[data-intro='text']", { y: 24, autoAlpha: 0, duration: 1.2 }, "-=1.1")
          .from("[data-intro='actions'] > *", { y: 24, autoAlpha: 0, duration: 1.1, stagger: 0.1 }, "-=1")
          .from("[data-intro='meta']", { autoAlpha: 0, duration: 1.2 }, "-=0.8");

        gsap.to(content.current, {
          yPercent: -18,
          autoAlpha: 0,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom 25%", scrub: true },
        });
      });
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set("[data-intro]", { autoAlpha: 1 });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const slide = heroSlides[current];

  return (
    <section
      ref={root}
      aria-label="Présentation de SPART VISION"
      className="grain relative min-h-[100svh] w-full overflow-hidden bg-ink"
    >
      {/* Diaporama */}
      <div className="absolute inset-0" aria-hidden>
        {heroSlides.slice(0, mounted).map(({ photo }, i) => {
          const active = i === current;
          return (
            <motion.div
              key={photo.id}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: active ? 1 : 0 }}
              transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
              style={{ zIndex: active ? 2 : 1 }}
            >
              <motion.div
                className="absolute inset-0"
                initial={false}
                animate={{ scale: active && !reduce ? 1.09 : 1 }}
                transition={{ duration: active ? (DURATION + 1800) / 1000 : 0, ease: "linear" }}
              >
                <Image
                  src={photo.src}
                  alt=""
                  fill
                  priority={i === 0}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  sizes="100vw"
                  quality={78}
                  placeholder="blur"
                  className="object-cover"
                  style={{ objectPosition: photo.focus ?? "50% 40%" }}
                />
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Voiles de lisibilité */}
      <div className="absolute inset-0 z-[3] bg-ink/35" aria-hidden />
      <div className="absolute inset-0 z-[3] bg-gradient-to-t from-ink via-ink/30 to-ink/40" aria-hidden />
      <div className="absolute inset-0 z-[3] bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" aria-hidden />

      {/* Contenu */}
      <div ref={content} className="container-x relative z-10 flex min-h-[100svh] flex-col justify-end pb-24 pt-28 sm:pb-32 sm:pt-32 lg:justify-center lg:pb-28 lg:pt-36">
        <div className="max-w-4xl">
          <p data-intro="eyebrow" className="eyebrow invisible flex items-center gap-3 text-paper/80">
            <span className="light-stroke" aria-hidden />
            <span>
              <span className="text-flame">Studio SPART VISION</span>
              <span className="hidden xs:inline"> — Photo & vidéo à Douala</span>
            </span>
          </p>

          <h1 data-intro="title" className="display invisible mt-6 text-[2.7rem] leading-[0.98] text-paper xs:text-5xl sm:mt-8 sm:text-7xl lg:text-[clamp(3.4rem,9.5vh,5.6rem)] 2xl:text-[clamp(3.4rem,10.5vh,6.4rem)]">
            <span data-line className="block overflow-hidden pb-[0.08em]">
              <span className="block">Nous capturons l’instant.</span>
            </span>
            <span data-line className="block overflow-hidden pb-[0.08em]">
              <span className="block">
                Nous immortalisons <em className="text-flame">l’émotion.</em>
              </span>
            </span>
          </h1>

          <p data-intro="text" className="invisible mt-6 max-w-xl text-[0.95rem] leading-relaxed text-paper/75 sm:mt-8 sm:text-lg">
            Bien plus qu’une image, une histoire, une émotion et un souvenir qui traversent le temps.
            Découvrez l’univers créatif de SPART VISION.
          </p>

          <div data-intro="actions" className="invisible mt-8 flex flex-col gap-3 xs:flex-row sm:mt-10 sm:gap-4">
            <Button href="/#galerie" size="lg" className="w-full xs:w-auto">
              Voir nos albums
              <ArrowRight className="size-4 transition-transform duration-500 group-hover/btn:translate-x-1" />
            </Button>
            <Button href={quoteHref} variant="outline" size="lg" className="w-full backdrop-blur-sm xs:w-auto">
              Demander un devis
            </Button>
          </div>
        </div>
      </div>

      {/* Indicateurs du diaporama */}
      <div data-intro="meta" className="invisible absolute inset-x-0 bottom-0 z-10">
        <div className="container-x flex items-end justify-between pb-7 sm:pb-9">
          <div className="flex items-center gap-4">
            <p className="eyebrow text-paper/60 lg:min-w-[9.5rem]" aria-live="polite">
              <span className="text-paper">{pad(current + 1)}</span>
              <span className="mx-2 text-paper/30">/</span>
              {pad(heroSlides.length)}
              <span className="ml-3 hidden text-paper/50 lg:inline">{slide.label}</span>
            </p>
            <div className="flex gap-0.5 sm:gap-1 lg:gap-1.5">
              {heroSlides.map((s, i) => (
                <button
                  key={s.photo.id}
                  type="button"
                  onClick={() => {
                    setMounted((m) => Math.max(m, i + 2));
                    setCurrent(i);
                  }}
                  aria-label={`Afficher la photo ${i + 1} : ${s.label}`}
                  aria-current={i === current}
                  className="group relative flex h-8 w-1.5 items-center xs:w-2 sm:w-3 lg:w-6"
                >
                  <span className="relative block h-[2px] w-full overflow-hidden bg-paper/25">
                    <span
                      key={i === current ? `on-${current}` : "off"}
                      className={cn(
                        "absolute inset-y-0 left-0 bg-flame",
                        i === current ? "w-full origin-left" : i < current ? "w-full bg-paper/60" : "w-0",
                      )}
                      style={
                        i === current && !reduce && !paused
                          ? { animation: `hero-progress ${DURATION}ms linear forwards` }
                          : undefined
                      }
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>

          <a href="#vision" className="hidden flex-col items-center gap-3 text-paper/60 transition-colors hover:text-paper md:flex" aria-label="Défiler vers la suite">
            <span className="eyebrow [writing-mode:vertical-rl]">Défiler</span>
            <span className="relative h-14 w-px overflow-hidden bg-paper/20">
              <span className="animate-scroll-line absolute inset-0 bg-flame" />
            </span>
          </a>
        </div>
      </div>

      <style>{`@keyframes hero-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
    </section>
  );
}
