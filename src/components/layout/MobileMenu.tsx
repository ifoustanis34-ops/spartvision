"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MapPin, Phone, X } from "lucide-react";
import { navigation, quoteHref } from "@/data/navigation";
import { site } from "@/data/site";
import { mailLink, pad, telLink, whatsappLink } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="grain fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink lg:hidden"
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="pointer-events-none absolute -right-1/3 top-1/4 size-[80vw] rounded-full bg-maroon/60 blur-[120px]" aria-hidden />

          <div className="container-x relative flex items-center justify-between py-5">
            <Link href="/" onClick={onClose} aria-label="Accueil">
              <Logo className="w-[150px]" />
            </Link>
            <button
              onClick={onClose}
              aria-label="Fermer le menu"
              autoFocus
              className="flex size-11 items-center justify-center rounded-full border border-paper/25 text-paper"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav aria-label="Navigation mobile" className="container-x relative mt-6 flex-1">
            <ul className="space-y-1">
              {navigation.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="group flex items-baseline gap-4 border-b border-paper/10 py-4"
                  >
                    <span className="eyebrow text-flame">{pad(i + 1)}</span>
                    <span className="display text-4xl text-paper transition-colors group-active:text-flame xs:text-5xl">
                      {item.label}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </nav>

          <motion.div
            className="container-x relative space-y-6 py-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.6 }}
          >
            <Button href={quoteHref} onClick={onClose} size="lg" className="w-full">
              Demander un devis
            </Button>
            <div className="grid grid-cols-2 gap-3">
              <Button href={telLink} variant="outline" className="w-full px-3">
                <Phone className="size-4" /> Appeler
              </Button>
              <Button href={whatsappLink()} variant="outline" className="w-full px-3">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </Button>
            </div>
            <p className="flex items-start gap-2 text-sm text-paper/55">
              <MapPin className="mt-0.5 size-4 shrink-0 text-flame" />
              {site.address.street}, {site.address.locality}
            </p>
            <a href={mailLink} onClick={onClose} className="-mt-3 flex items-center gap-2 text-sm text-paper/55">
              <Mail className="size-4 shrink-0 text-flame" />
              {site.email}
            </a>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
