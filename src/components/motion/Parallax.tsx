"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: React.ReactNode;
  /** Amplitude du déplacement en % de la hauteur de l’élément. */
  amount?: number;
  className?: string;
};

/**
 * Parallaxe légère pilotée par GSAP ScrollTrigger.
 * Le contenu est légèrement agrandi pour ne jamais laisser apparaître de bord.
 * Désactivée si l’utilisateur préfère réduire les animations.
 */
export function Parallax({ children, amount = 10, className }: Props) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        inner.current,
        { yPercent: -amount / 2 },
        {
          yPercent: amount / 2,
          ease: "none",
          scrollTrigger: { trigger: outer.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
        },
      );
    });
    return () => mm.revert();
  }, [amount]);

  return (
    <div ref={outer} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute inset-0 will-change-transform" style={{ top: `-${amount / 2}%`, bottom: `-${amount / 2}%` }}>
        {children}
      </div>
    </div>
  );
}
