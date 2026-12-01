import Image from "next/image";
import { Aperture, Ear, Handshake, Lightbulb, ScanSearch, ShieldCheck, type LucideIcon } from "lucide-react";
import { photos } from "@/data/gallery";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

const values: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: Lightbulb, title: "Créativité", text: "Des mises en scène, des lumières et des cadrages imaginés pour chaque projet." },
  { icon: ShieldCheck, title: "Professionnalisme", text: "Ponctualité, préparation rigoureuse et matériel adapté à chaque prestation." },
  { icon: Aperture, title: "Qualité visuelle", text: "Une retouche soignée et des images fidèles à l’émotion du moment." },
  { icon: ScanSearch, title: "Sens du détail", text: "Une robe, un regard, une alliance : rien n’échappe à notre objectif." },
  { icon: Ear, title: "Écoute du client", text: "Votre histoire, vos envies et vos contraintes guident chacune de nos décisions." },
  { icon: Handshake, title: "Respect des attentes", text: "Un accompagnement clair, du premier échange à la livraison des images." },
];

export function WhyChooseUs() {
  const bg = photos.grossesseDrapeBronze;
  return (
    <section aria-labelledby="pourquoi-title" className="relative overflow-hidden bg-ink py-24 sm:py-32 lg:py-40">
      <Parallax amount={16} className="!absolute inset-0 opacity-[0.18]">
        <Image src={bg.src} alt="" fill sizes="100vw" className="object-cover grayscale" style={{ objectPosition: bg.focus }} />
      </Parallax>
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" aria-hidden />

      <div className="container-x relative">
        <SectionTitle
          index="06"
          eyebrow="Pourquoi choisir SPART VISION ?"
          align="center"
          title={<span id="pourquoi-title">L’exigence d’un studio, <em className="text-flame">la chaleur d’une rencontre.</em></span>}
        />

        <ul className="mt-16 grid border-l border-t border-paper/10 sm:mt-24 sm:grid-cols-2 lg:grid-cols-3">
          {values.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="border-b border-r border-paper/10">
              <Reveal delay={(i % 3) * 0.08} className="group relative h-full p-8 transition-colors duration-700 hover:bg-maroon/40 sm:p-10">
                <span className="absolute right-6 top-6 font-serif text-sm italic text-paper/25">0{i + 1}</span>
                <span className="flex size-14 items-center justify-center rounded-full border border-flame/40 text-flame transition-all duration-700 group-hover:scale-110 group-hover:border-flame group-hover:bg-flame group-hover:text-ink">
                  <Icon className="size-6" strokeWidth={1.5} />
                </span>
                <h3 className="display mt-8 text-3xl text-paper">{title}</h3>
                <p className="mt-3 leading-relaxed text-paper/60">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
