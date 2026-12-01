import Image from "next/image";
import { photos } from "@/data/gallery";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";

const Mark = ({ children }: { children: React.ReactNode }) => (
  <em className="font-serif text-[1.18em] not-italic text-paper">
    <span className="italic text-flame">{children}</span>
  </em>
);

export function Vision() {
  const main = photos.mariageAlliances;
  const detail = photos.beauteMaquillageMariee;

  return (
    <section id="vision" aria-labelledby="vision-title" className="relative bg-ink py-24 sm:py-32 lg:py-44">
      <div className="container-x">
        <div className="grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-9 lg:col-start-1">
            <SectionTitle
              index="01"
              eyebrow="Notre vision"
              title={
                <span id="vision-title">
                  L’art de raconter des histoires <em className="text-flame">à travers l’image.</em>
                </span>
              }
            />
          </div>

          {/* Composition photographique asymétrique */}
          <div className="relative lg:col-span-7 lg:row-start-2">
            <Reveal y={50}>
              <Parallax amount={14} className="aspect-[5/4] w-full sm:aspect-[4/3] lg:w-[92%]">
                <Image
                  src={main.src}
                  alt={main.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  placeholder="blur"
                  className="object-cover"
                  style={{ objectPosition: main.focus }}
                />
              </Parallax>
            </Reveal>
            <Reveal
              delay={0.2}
              className="absolute -bottom-10 right-0 w-[42%] border-[6px] border-ink sm:-bottom-16 sm:w-[36%] lg:-right-4 lg:w-[38%]"
            >
              <div className="relative aspect-[4/5]">
                <Image src={detail.src} alt={detail.alt} fill sizes="(max-width: 1024px) 40vw, 22vw" placeholder="blur" className="object-cover" style={{ objectPosition: detail.focus }} />
              </div>
            </Reveal>
          </div>

          <div className="mt-10 flex flex-col justify-end lg:col-span-5 lg:row-start-2 lg:mt-0 lg:pl-6">
            <Reveal className="space-y-6 text-base leading-[1.85] text-paper/70 sm:text-lg">
              <p>
                Chez SPART VISION, <Mark>chaque image raconte une histoire.</Mark> Nous croyons que la
                photographie et la production audiovisuelle vont bien au-delà de la simple capture d’un
                instant. Elles permettent de <Mark>préserver des émotions</Mark>, de raconter des histoires
                et de transformer des moments précieux en <Mark>souvenirs intemporels.</Mark>
              </p>
              <p>
                Notre ambition est de proposer une expérience visuelle qui associe{" "}
                <strong className="font-semibold text-paper">créativité</strong>,{" "}
                <strong className="font-semibold text-paper">exigence professionnelle</strong> et{" "}
                <strong className="font-semibold text-paper">sens artistique</strong>.
              </p>
            </Reveal>
            <Reveal delay={0.15} className="mt-10 flex items-center gap-5 border-t border-paper/10 pt-8">
              <span className="light-stroke" aria-hidden />
              <p className="eyebrow text-paper/50">Photographie & vidéographie</p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
