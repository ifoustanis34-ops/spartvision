import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { navigation, quoteHref } from "@/data/navigation";
import { services } from "@/data/services";
import { site } from "@/data/site";
import { mailLink, mapsDirectionsUrl, telLink, whatsappLink } from "@/lib/utils";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="grain relative overflow-hidden border-t border-paper/10 bg-ink">
      <div className="pointer-events-none absolute -bottom-1/2 left-1/2 h-[70%] w-[90%] -translate-x-1/2 rounded-full bg-maroon/50 blur-[140px]" aria-hidden />

      {/* Appel final */}
      <div className="container-x relative border-b border-paper/10 py-16 md:py-24">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          <p className="display max-w-4xl text-4xl text-paper sm:text-6xl lg:text-7xl">
            Votre histoire mérite <em className="text-flame">d’être racontée.</em>
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href={quoteHref} size="lg">
              Demander un devis
            </Button>
            <Button href={whatsappLink()} variant="outline" size="lg">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </Button>
          </div>
        </div>
      </div>

      <div className="container-x relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo variant="full" className="w-[230px]" />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-paper/60">
            Studio de photographie et de vidéographie basé à Douala. Mariages, shootings, portraits,
            événements et production audiovisuelle au Cameroun.
          </p>
        </div>

        <div className="lg:col-span-2">
          <h2 className="eyebrow text-flame">Navigation</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-paper/70 transition-colors hover:text-paper">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-flame">Services</h2>
          <ul className="mt-6 space-y-3 text-sm">
            {services.map((s) => (
              <li key={s.id}>
                <Link href="/#services" className="text-paper/70 transition-colors hover:text-paper">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow text-flame">Coordonnées</h2>
          <address className="mt-6 space-y-4 text-sm not-italic">
            <a href={telLink} className="flex items-center gap-3 text-paper/80 transition-colors hover:text-paper">
              <Phone className="size-4 text-flame" /> {site.phone.display}
            </a>
            <a href={mailLink} className="flex items-center gap-3 break-all text-paper/80 transition-colors hover:text-paper">
              <Mail className="size-4 shrink-0 text-flame" /> {site.email}
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-paper/80 transition-colors hover:text-paper"
            >
              <WhatsAppIcon className="size-4 text-flame" /> WhatsApp
            </a>
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 text-paper/80 transition-colors hover:text-paper"
            >
              <MapPin className="mt-0.5 size-4 shrink-0 text-flame" />
              <span>
                {site.address.street}
                <br />
                {site.address.locality}, {site.address.country}
              </span>
            </a>
          </address>
          {site.socials.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-4 text-sm">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-paper/70 hover:text-flame">
                    {s.label} <ArrowUpRight className="size-3" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="container-x relative flex flex-col gap-3 border-t border-paper/10 py-8 text-xs text-paper/45 md:flex-row md:items-center md:justify-between">
        <p className="font-serif text-base italic text-paper/70">
          {site.name} — {site.signature}
        </p>
        <p>
          © <CurrentYear /> {site.legalName}. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
