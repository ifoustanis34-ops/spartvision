import { z } from "zod";
import { budgetOptions, quoteServiceOptions } from "@/data/services";
import type { QuoteServiceValue } from "@/types";

const serviceValues = quoteServiceOptions.map((o) => o.value) as [
  QuoteServiceValue,
  ...QuoteServiceValue[],
];

/** Retire espaces, points, tirets et parenthèses. */
export const normalizePhone = (v: string) => v.replace(/[\s.\-()]/g, "");

/**
 * Numéros acceptés :
 *  - Cameroun : 9 chiffres commençant par 6 ou 2, avec ou sans +237 / 00237 / 237.
 *  - International : +XXXXXXXX (8 à 15 chiffres, format E.164).
 */
export function isValidPhone(raw: string) {
  const v = normalizePhone(raw);
  if (/^(?:\+237|00237|237)?[62]\d{8}$/.test(v)) return true;
  return /^(?:\+|00)[1-9]\d{7,14}$/.test(v);
}

const today = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const quoteSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Indiquez votre nom complet.")
    .max(80, "Nom trop long (80 caractères maximum)."),
  phone: z
    .string()
    .trim()
    .min(1, "Indiquez votre numéro de téléphone.")
    .refine(isValidPhone, "Numéro invalide. Ex. : 6 79 49 00 96 ou +237 679 49 00 96."),
  email: z
    .string()
    .trim()
    .min(1, "Indiquez votre adresse e-mail.")
    .max(120, "Adresse trop longue.")
    .email("Adresse e-mail invalide."),
  service: z.enum(serviceValues, { error: "Choisissez un type de prestation." }),
  date: z
    .string()
    .trim()
    .optional()
    .refine((v) => !v || /^\d{4}-\d{2}-\d{2}$/.test(v), "Date invalide.")
    .refine(
      (v) => !v || new Date(`${v}T00:00:00`) >= today(),
      "La date souhaitée doit être aujourd’hui ou plus tard.",
    ),
  location: z
    .string()
    .trim()
    .min(2, "Indiquez le lieu de la prestation.")
    .max(120, "Lieu trop long (120 caractères maximum)."),
  budget: z.enum(budgetOptions, { error: "Choisissez une estimation de budget." }),
  message: z
    .string()
    .trim()
    .min(20, "Décrivez votre projet en quelques phrases (20 caractères minimum).")
    .max(2000, "Description trop longue (2000 caractères maximum)."),
  /** Champ piège invisible : doit rester vide (anti-robots). */
  website: z.string().max(200).optional(),
  /** Horodatage d’ouverture du formulaire (anti-soumission automatique). */
  startedAt: z.number().int().positive(),
});

export type QuoteInput = z.infer<typeof quoteSchema>;
