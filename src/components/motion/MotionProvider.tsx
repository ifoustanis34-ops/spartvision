"use client";

import { MotionConfig } from "framer-motion";

/** Applique automatiquement la préférence système « réduire les animations ». */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
