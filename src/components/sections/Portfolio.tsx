"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, Images } from "lucide-react";
import type { Photo } from "@/types";
import { projects } from "@/data/services";
import { cn, pad } from "@/lib/utils";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";
import { ImageLightbox } from "@/components/ui/ImageLightbox";

/** Nos réalisations : séries photographiques présentées façon portfolio éditorial. */
export function Portfolio() {
  const [viewer, setViewer] = useState<{ photos: Photo[]; index: number } | null>(null);
  const open = (photos: Photo[], index = 0) => setViewer({ photos, index });

  return (
    <section id="realisations" aria-labelledby="realisations-title" className="relative bg-ink py-24 sm:py-32 lg:py-40">
      <div className="container-x">
        <SectionTitle
          index="05"
          eyebrow="Nos réalisations"
          title={<span id="realisations-title">Des histoires, <em className="text-flame">série après série.</em></span>}
          subtitle="Une sélection de reportages et de séances réalisés par le studio. Ouvrez chaque série pour la parcourir."
        />

        <div className="mt-20 space-y-24 sm:mt-28 sm:space-y-32 lg:space-y-44">
          {projects.map((project, i) => {
            const flip = i % 2 === 1;
            const thumbs = project.photos.filter((p) => p.id !== project.cover.id).slice(0, 3);
            return (
              <article key={project.id} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
                <Reveal y={50} className={cn("lg:col-span-7", flip && "lg:order-2 lg:col-start-6")}>
                  <button
                    type="button"
                    onClick={() => open(project.photos)}
                    className="group relative block w-full overflow-hidden"
                    aria-label={`Ouvrir la série « ${project.title} »`}
                  >
                    <Parallax amount={12} className="aspect-[4/5] sm:aspect-[5/4] lg:aspect-[6/5]">
                      <Image
                        src={project.cover.src}
                        alt={project.cover.alt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        placeholder="blur"
                        className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-cine)] group-hover:scale-105"
                        style={{ objectPosition: project.cover.focus }}
                      />
                    </Parallax>
                    <span className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
                    <span className="eyebrow absolute bottom-5 left-5 flex items-center gap-2 text-paper sm:bottom-7 sm:left-7">
                      <Images className="size-4 text-flame" />
                      {project.photos.length} photographies
                    </span>
                  </button>
                </Reveal>

                <div className={cn("lg:col-span-5", flip && "lg:order-1 lg:col-start-1")}>
                  <Reveal>
                    <p className="flex items-baseline gap-5">
                      <span className="display text-6xl text-paper/15 sm:text-7xl">{pad(i + 1)}</span>
                      <span className="eyebrow text-flame">{project.type}</span>
                    </p>
                    <h3 className="display mt-4 text-4xl text-paper sm:text-5xl">{project.title}</h3>
                    <p className="mt-5 max-w-md leading-relaxed text-paper/65">{project.description}</p>
                  </Reveal>

                  <Reveal delay={0.1} className="mt-8 grid grid-cols-3 gap-3">
                    {thumbs.map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => open(project.photos, project.photos.indexOf(t))}
                        className="group relative aspect-square overflow-hidden bg-graphite"
                        aria-label={`Agrandir : ${t.alt}`}
                      >
                        <Image
                          src={t.src}
                          alt={t.alt}
                          fill
                          sizes="(max-width: 1024px) 30vw, 12vw"
                          placeholder="blur"
                          className="object-cover transition-transform duration-1000 group-hover:scale-110"
                          style={{ objectPosition: t.focus }}
                        />
                      </button>
                    ))}
                  </Reveal>

                  <Reveal delay={0.15} className="mt-8">
                    <button
                      type="button"
                      onClick={() => open(project.photos)}
                      className="group inline-flex items-center gap-3 text-[0.72rem] font-bold uppercase tracking-[0.24em] text-paper transition-colors hover:text-flame"
                    >
                      Parcourir la série
                      <ArrowRight className="size-4 transition-transform duration-500 group-hover:translate-x-1" />
                    </button>
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>

        <Reveal className="mt-24 flex justify-center sm:mt-32">
          <Button href="/galerie" variant="outline" size="lg">
            Voir toutes nos réalisations
            <ArrowRight className="size-4" />
          </Button>
        </Reveal>
      </div>

      <ImageLightbox
        photos={viewer?.photos ?? []}
        index={viewer ? viewer.index : null}
        onIndexChange={(index) => setViewer((v) => (v ? { ...v, index } : v))}
        onClose={() => setViewer(null)}
      />
    </section>
  );
}
