import { ArrowRight } from "lucide-react";
import { carouselPhotos, gallery } from "@/data/gallery";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { GalleryCarousel } from "./GalleryCarousel";
import { MasonryGallery } from "./MasonryGallery";

export function GallerySection() {
  return (
    <section id="galerie" aria-labelledby="galerie-title" className="relative overflow-hidden bg-ink py-24 sm:py-32">
      <div className="container-x">
        <SectionTitle
          index="03"
          eyebrow="Galerie"
          align="center"
          title={<span id="galerie-title">Notre univers <em className="text-flame">en images</em></span>}
          subtitle="Chaque image est une histoire. Chaque instant mérite d’être immortalisé."
        />
      </div>

      <Reveal className="mt-14 sm:mt-20">
        <GalleryCarousel photos={carouselPhotos} />
      </Reveal>

      <div className="container-x mt-20 sm:mt-28">
        <MasonryGallery photos={gallery} initial={12} step={12} />
        <Reveal className="mt-14 flex justify-center">
          <Button href="/galerie" size="lg">
            Découvrir toutes nos réalisations
            <ArrowRight className="size-4 transition-transform duration-500 group-hover/btn:translate-x-1" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
