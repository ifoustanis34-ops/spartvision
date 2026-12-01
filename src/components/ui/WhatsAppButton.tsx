"use client";

import { motion } from "framer-motion";
import { whatsappLink } from "@/lib/utils";
import { WhatsAppIcon } from "./WhatsAppIcon";

/** Bouton WhatsApp flottant, présent sur toutes les pages. */
export function WhatsAppButton() {
  return (
    <motion.a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Discuter avec SPART VISION sur WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group fixed bottom-5 right-5 z-40 flex items-center sm:bottom-7 sm:right-7"
    >
      <span className="pointer-events-none mr-3 hidden translate-x-2 rounded-full bg-paper px-4 py-2 text-xs font-semibold text-ink opacity-0 shadow-lg transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        Discutons de votre projet
      </span>
      <span className="relative flex size-14 items-center justify-center rounded-full bg-flame text-ink shadow-[0_10px_30px_-8px_rgba(246,139,31,0.7)] transition-transform duration-500 group-hover:scale-105">
        <span className="animate-halo absolute inset-0 rounded-full bg-flame" aria-hidden />
        <WhatsAppIcon className="relative size-7" />
      </span>
    </motion.a>
  );
}
