"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { navigation, quoteHref } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : !href.startsWith("/#") && pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,padding] duration-700 ease-[var(--ease-cine)]",
          scrolled
            ? "border-b border-paper/10 bg-ink/85 py-3 backdrop-blur-xl"
            : "border-b border-transparent bg-gradient-to-b from-ink/70 to-transparent py-5 lg:py-7",
        )}
      >
        <div className="container-x flex items-center justify-between gap-6">
          <Link href="/" aria-label="SPART VISION — retour à l’accueil" className="shrink-0">
            <Logo priority className={cn("transition-all duration-700", scrolled ? "w-[132px] lg:w-[150px]" : "w-[150px] lg:w-[188px]")} />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "group relative px-3 py-2 text-[0.8rem] font-medium tracking-wide transition-colors duration-300",
                      isActive(item.href) ? "text-paper" : "text-paper/70 hover:text-paper",
                    )}
                  >
                    {item.label}
                    <span
                      className={cn(
                        "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-flame transition-transform duration-500 ease-[var(--ease-cine)]",
                        isActive(item.href) ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                      )}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Button href={quoteHref} size="md" className="hidden h-11 sm:inline-flex">
              Demander un devis
            </Button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Ouvrir le menu"
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="flex size-11 items-center justify-center rounded-full border border-paper/25 text-paper transition hover:border-flame hover:text-flame lg:hidden"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} />
    </>
  );
}
