import type { StaticImageData } from "next/image";

export type GalleryCategory =
  | "mariages"
  | "portraits"
  | "shooting"
  | "evenements"
  | "beaute"
  | "professionnelle";

export interface Photo {
  id: string;
  src: StaticImageData;
  alt: string;
  category: GalleryCategory;
  /** Point focal pour les recadrages (object-position CSS). */
  focus?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  photo: Photo;
  /** Valeur pré-sélectionnée dans le formulaire de devis. */
  quoteValue?: QuoteServiceValue;
}

export interface Project {
  id: string;
  type: string;
  title: string;
  description: string;
  cover: Photo;
  photos: Photo[];
}

export interface NavItem {
  label: string;
  href: string;
}

export type QuoteServiceValue =
  | "mariage"
  | "shooting-individuel"
  | "anniversaire"
  | "evenement-professionnel"
  | "photographie-corporate"
  | "production-video"
  | "autre";
