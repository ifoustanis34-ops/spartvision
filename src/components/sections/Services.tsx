import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { pad } from "@/lib/utils";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/motion/Reveal";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative bg-paper py-24 text-ink sm:py-32 lg:py-40">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionTitle
            tone="light"
            index="04"
            eyebrow="Nos services"
            title={<span id="services-title">Des prestations pensées <em className="text-maroon">comme des œuvres.</em></span>}
          />
          <Reveal className="max-w-sm text-ink/60 lg:pb-3">
            De la photographie de mariage au Cameroun à la production audiovisuelle, chaque prestation est
            préparée avec vous, dans le moindre détail.
          </Reveal>
        </div>
      </div>

      {/* Mobile : défilement horizontal aimanté — Tablette/ordinateur : grille */}
      <ul className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mt-20 md:container-x md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-14 md:overflow-visible md:pb-0 lg:grid-cols-3">
        {services.map((s, i) => {
          const href = s.quoteValue ? `/contact?prestation=${s.quoteValue}#devis` : "/contact#devis";
          return (
            <li key={s.id} className="w-[82vw] shrink-0 snap-center xs:w-[72vw] sm:w-[60vw] md:w-auto">
              <Reveal delay={(i % 3) * 0.08} className="h-full">
                <article className="group flex h-full flex-col">
                  <Link href={href} className="relative block aspect-[4/5] overflow-hidden bg-ink" tabIndex={-1} aria-hidden>
                    <Image
                      src={s.photo.src}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 82vw, (max-width: 1024px) 50vw, 33vw"
                      placeholder="blur"
                      className="object-cover transition-transform duration-[1.6s] ease-[var(--ease-cine)] group-hover:scale-[1.08]"
                      style={{ objectPosition: s.photo.focus }}
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-maroon/80 via-transparent to-transparent opacity-60 transition-opacity duration-700 group-hover:opacity-100" />
                    <span className="display absolute left-5 top-4 text-5xl text-paper/90">{pad(i + 1)}</span>
                  </Link>
                  <div className="flex flex-1 flex-col border-b border-ink/15 pb-6 pt-6">
                    <h3 className="display text-[1.9rem] text-ink">{s.title}</h3>
                    <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-ink/65">{s.description}</p>
                    <Link
                      href={href}
                      className="mt-6 inline-flex items-center gap-2 self-start text-[0.7rem] font-bold uppercase tracking-[0.24em] text-ink"
                      aria-label={`En savoir plus : ${s.title}`}
                    >
                      <span className="relative">
                        En savoir plus
                        <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-flame transition-transform duration-500 group-hover:scale-x-100" />
                      </span>
                      <span className="flex size-8 items-center justify-center rounded-full border border-ink/20 transition-all duration-500 group-hover:rotate-45 group-hover:border-flame group-hover:bg-flame">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
