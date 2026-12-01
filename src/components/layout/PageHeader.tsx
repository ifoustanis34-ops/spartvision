import Image from "next/image";
import type { Photo } from "@/types";
import { Reveal } from "@/components/motion/Reveal";

/** En-tête des pages secondaires : photographie en fond, titre H1. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  photo,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  photo: Photo;
}) {
  return (
    <section className="grain relative flex min-h-[62svh] items-end overflow-hidden bg-ink pb-16 pt-36 sm:min-h-[70svh] sm:pb-20">
      <Image
        src={photo.src}
        alt=""
        fill
        priority
        sizes="100vw"
        placeholder="blur"
        className="object-cover opacity-55"
        style={{ objectPosition: photo.focus }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/60" aria-hidden />
      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-flame">
            <span className="light-stroke" aria-hidden />
            {eyebrow}
          </p>
          <h1 className="display mt-6 max-w-4xl text-5xl text-paper sm:text-7xl lg:text-8xl">{title}</h1>
          {intro && <p className="mt-6 max-w-xl text-base leading-relaxed text-paper/70 sm:text-lg">{intro}</p>}
        </Reveal>
      </div>
    </section>
  );
}
