import Image from "next/image";
import logo from "@/assets/brand/logo-alpha.png";
import logoFull from "@/assets/brand/logo-full-alpha.png";
import { cn } from "@/lib/utils";

/**
 * Logo officiel. Le fond noir d’origine est rendu transparent par calcul
 * (voir scripts/optimize-images.mjs) : sur fond noir, le rendu est identique
 * au fichier source ; aucune forme, couleur ou proportion n’est modifiée.
 */
export function Logo({
  variant = "mark",
  className,
  priority,
}: {
  variant?: "mark" | "full";
  className?: string;
  priority?: boolean;
}) {
  const src = variant === "full" ? logoFull : logo;
  return (
    <Image
      src={src}
      alt="Studio SPART VISION — Photographie & Vidéographie"
      priority={priority}
      sizes="(max-width: 768px) 160px, 220px"
      className={cn("h-auto select-none", className)}
    />
  );
}
