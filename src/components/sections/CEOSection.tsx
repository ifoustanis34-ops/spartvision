import Image from "next/image";
import { ceo } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

/**
 * Mot du Directeur Général.
 * La photo provient du dossier /PDG (voir src/data/site.ts). Sans photo,
 * le cadre présente le logo : aucun visage n’est inventé.
 */
export function CEOSection() {
  return (
    <section
      id="direction"
      aria-labelledby="ceo-title"
      className="grain relative overflow-hidden bg-maroon-deep py-24 sm:py-32 lg:py-40"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(51,0,0,0.95),transparent_60%),radial-gradient(ellipse_at_90%_90%,rgba(246,139,31,0.08),transparent_50%)]" aria-hidden />
      <span
        className="display pointer-events-none absolute -right-6 top-10 select-none text-[28vw] leading-none text-paper/[0.03] lg:text-[16rem]"
        aria-hidden
      >
        « »
      </span>

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12 lg:gap-12">
        {/* Portrait encadré */}
        <Reveal y={40} className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
          {/* Cadre : la photo est centrée avec une marge égale sur les quatre côtés */}
          <figure className="relative border border-flame/60 bg-ink/40 p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)] sm:p-4">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink ring-1 ring-inset ring-paper/10">
              {ceo.photo ? (
                <Parallax amount={6} className="absolute inset-0">
                  <Image
                    src={ceo.photo}
                    alt={`${ceo.name ?? "Le Directeur Général"}, ${ceo.role}`}
                    fill
                    sizes="(max-width: 1024px) 90vw, 40vw"
                    placeholder="blur"
                    className="object-cover object-[50%_18%]"
                  />
                </Parallax>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-8 bg-[radial-gradient(circle_at_50%_40%,#1c0000,#000_70%)] p-10">
                  <Logo variant="full" className="w-[78%]" />
                </div>
              )}
            </div>
            {/* Légende sous la photo (dans le cadre) : ne masque aucune partie du portrait */}
            <figcaption className="flex items-center gap-4 px-1 pb-1 pt-5 sm:pt-6">
              <span className="light-stroke !h-1 !w-7 shrink-0" aria-hidden />
              <span className="min-w-0">
                <span className="block font-serif text-2xl leading-tight text-paper sm:text-[1.7rem]">
                  {ceo.name ?? "Le Directeur Général"}
                </span>
                <span className="eyebrow mt-1.5 block !text-[0.58rem] !tracking-[0.22em] text-flame">{ceo.role}</span>
              </span>
            </figcaption>
          </figure>
        </Reveal>

        {/* Message personnel */}
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <p className="eyebrow flex items-center gap-4 text-flame">
              <span className="text-paper/40">02</span>
              <span className="light-stroke !h-[3px] !w-6" aria-hidden />
              Mot du Directeur Général
            </p>
            <h2 id="ceo-title" className="display mt-6 text-[2.6rem] text-paper sm:text-6xl">
              Une vision, une passion, <em className="text-flame">une signature.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <blockquote className="mt-10 space-y-5 border-l border-flame/50 pl-6 text-base leading-[1.85] text-paper/75 sm:pl-8 sm:text-lg">
              <p className="font-serif text-2xl italic leading-snug text-paper sm:text-[1.75rem]">
                « La photographie est pour moi bien plus qu’un métier : c’est une passion et une manière de
                raconter des histoires qui méritent d’être conservées.
              </p>
              <p>
                À travers SPART VISION, nous avons fait le choix de mettre la créativité, la qualité et la
                satisfaction de nos clients au cœur de chaque réalisation.
              </p>
              <p>
                Notre ambition est de transformer chaque instant en une expérience visuelle unique et de faire
                de chaque projet une œuvre qui porte notre signature.
              </p>
              <p className="text-paper">Bienvenue dans l’univers SPART VISION. »</p>
            </blockquote>
          </Reveal>

          {/* Signature visuelle */}
          <Reveal delay={0.2} className="mt-12 flex flex-wrap items-end justify-between gap-6 border-t border-paper/10 pt-8">
            <div>
              <p className="font-serif text-4xl italic text-flame sm:text-5xl" aria-hidden>
                Spart Vision
              </p>
              <p className="eyebrow mt-3 text-paper/50">
                {ceo.name ? `${ceo.name} — ` : ""}
                {ceo.role}
              </p>
            </div>
            <span className="light-stroke !w-14 !h-1.5" aria-hidden />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
