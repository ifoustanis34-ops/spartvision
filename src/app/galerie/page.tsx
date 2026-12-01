import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { gallery, photos } from "@/data/gallery";
import { quoteHref } from "@/data/navigation";
import { PageHeader } from "@/components/layout/PageHeader";
import { MasonryGallery } from "@/components/sections/MasonryGallery";
import { Portfolio } from "@/components/sections/Portfolio";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Galerie & réalisations — Studio photo à Douala",
  description:
    "Mariages, shootings grossesse, séances couple, portraits et anniversaires : découvrez les réalisations de SPART VISION, photographe professionnel à Douala.",
  alternates: { canonical: "/galerie" },
  openGraph: { url: "/galerie", title: "Galerie SPART VISION — Photographe à Douala" },
};

export default function GaleriePage() {
  return (
    <>
      <PageHeader
        eyebrow="Galerie"
        title={
          <>
            Notre univers <em className="text-flame">en images</em>
          </>
        }
        intro="Chaque image est une histoire. Chaque instant mérite d’être immortalisé. Parcourez nos photographies par catégorie."
        photo={photos.matineeMarieePanorama}
      />

      <section aria-label="Toutes les photographies" className="bg-ink py-16 sm:py-24">
        <div className="container-x">
          <MasonryGallery photos={gallery} initial={16} step={16} />
          <div className="mt-16 flex flex-col items-center gap-6 text-center">
            <p className="display text-3xl text-paper sm:text-4xl">Envie d’une série à votre image ?</p>
            <Button href={quoteHref} size="lg">
              Demander un devis <ArrowRight className="size-4" />
            </Button>
          </div>
        </div>
      </section>

      <Portfolio />
    </>
  );
}
