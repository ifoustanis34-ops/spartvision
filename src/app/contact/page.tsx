import type { Metadata } from "next";
import { photos } from "@/data/gallery";
import { quoteServiceOptions } from "@/data/services";
import type { QuoteServiceValue } from "@/types";
import { PageHeader } from "@/components/layout/PageHeader";
import { Location } from "@/components/sections/Location";
import { QuoteForm } from "@/components/sections/QuoteForm";

export const metadata: Metadata = {
  title: "Contact & devis — Photographe à Douala",
  description:
    "Contactez SPART VISION à Makepè Rhône-Poulenc, Douala : demande de devis pour mariage, shooting photo, événement ou production vidéo. Appel et WhatsApp au +237 679 49 00 96, e-mail : contact.spartvision@gmail.com.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact & devis — SPART VISION" },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ prestation?: string }>;
}) {
  const { prestation } = await searchParams;
  const defaultService = quoteServiceOptions.some((o) => o.value === prestation)
    ? (prestation as QuoteServiceValue)
    : undefined;

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Parlons de <em className="text-flame">votre histoire.</em>
          </>
        }
        intro="Une question, une date à réserver, un projet à imaginer ? Écrivez-nous, appelez-nous ou passez nous voir au studio à Makepè Rhône-Poulenc."
        photo={photos.mariesFontaine}
      />
      <QuoteForm defaultService={defaultService} />
      <Location />
    </>
  );
}
