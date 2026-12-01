"use client";

/** Année courante calculée côté navigateur (le site statique reste à jour sans rebuild). */
export function CurrentYear() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
