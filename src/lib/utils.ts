import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { site } from "@/data/site";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function whatsappLink(message: string = site.whatsapp.defaultMessage) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const telLink = `tel:${site.phone.e164}`;

export const mailLink = `mailto:${site.email}?subject=${encodeURIComponent("Demande d’information — SPART VISION")}`;

export const mapsEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
  site.address.mapsQuery,
)}&z=16&hl=fr&output=embed`;

export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  site.address.mapsQuery,
)}`;

export const pad = (n: number) => String(n).padStart(2, "0");
