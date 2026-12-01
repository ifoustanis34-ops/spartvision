import type { StaticImageData } from "next/image";
import pdgPhoto from "@/assets/ceo/pdg.jpg";

/**
 * Informations officielles de SPART VISION.
 * Toute la communication du site (SEO, contact, pied de page) lit ces valeurs :
 * modifiez-les ici uniquement.
 */
export const site = {
  name: "SPART VISION",
  legalName: "Studio Spart Vision SARL",
  tagline: "Photographie & Vidéographie",
  signature: "L’art de capturer l’instant et d’immortaliser l’émotion.",
  description:
    "Studio photo à Douala : photographe professionnel pour mariages, shootings, portraits, événements et production audiovisuelle au Cameroun.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://spart-vision.com").replace(/\/$/, ""),
  locale: "fr_CM",

  email: "contact.spartvision@gmail.com",
  phone: {
    display: "+237 679 49 00 96",
    e164: "+237679490096",
  },
  whatsapp: {
    number: "237679490096",
    defaultMessage:
      "Bonjour SPART VISION, je souhaite obtenir des informations concernant vos prestations.",
  },
  address: {
    street: "Makepè, Rhône-Poulenc",
    locality: "Douala",
    region: "Littoral",
    country: "Cameroun",
    countryCode: "CM",
    /** Requête utilisée pour la carte et l’itinéraire Google Maps. */
    mapsQuery: "Rhône Poulenc, Makepe, Douala, Cameroun",
  },

  /**
   * Réseaux sociaux officiels. Ajoutez uniquement des liens vérifiés :
   * ils apparaîtront automatiquement dans le pied de page et le SEO.
   * ex. { label: "Instagram", href: "https://www.instagram.com/..." }
   */
  socials: [] as { label: string; href: string }[],
};

/**
 * Dirigeant. Photo d’origine : /PDG (traitée par `npm run images`
 * vers src/assets/ceo/pdg.jpg).
 */
export const ceo: { name: string | null; role: string; photo: StaticImageData | null } = {
  name: "Tsafack Tsafack Ronaldo",
  role: "Directeur Général de SPART VISION",
  photo: pdgPhoto,
};
