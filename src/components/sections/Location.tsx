import { Mail, MapPin, Navigation, Phone } from "lucide-react";
import { site } from "@/data/site";
import { mailLink, mapsDirectionsUrl, mapsEmbedUrl, telLink, whatsappLink } from "@/lib/utils";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function Location({ as = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section id="localisation" aria-labelledby="localisation-title" className="relative bg-coal py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionTitle
            as={as}
            index="07"
            eyebrow="Localisation"
            title={<span id="localisation-title">Retrouvez-nous <em className="text-flame">à Douala</em></span>}
            subtitle="Notre studio vous accueille à Makepè Rhône-Poulenc. Nous nous déplaçons également pour vos mariages et événements partout au Cameroun."
          />

          <Reveal delay={0.1}>
            <dl className="mt-12 space-y-7">
              <div className="flex gap-5">
                <dt className="flex size-12 shrink-0 items-center justify-center rounded-full border border-paper/15 text-flame">
                  <MapPin className="size-5" />
                  <span className="sr-only">Adresse</span>
                </dt>
                <dd>
                  <p className="eyebrow text-paper/45">Adresse</p>
                  <p className="mt-1.5 text-lg text-paper">
                    {site.address.street}
                    <br />
                    {site.address.locality}, {site.address.country}
                  </p>
                </dd>
              </div>
              <div className="flex gap-5">
                <dt className="flex size-12 shrink-0 items-center justify-center rounded-full border border-paper/15 text-flame">
                  <Phone className="size-5" />
                  <span className="sr-only">Téléphone</span>
                </dt>
                <dd>
                  <p className="eyebrow text-paper/45">Téléphone & WhatsApp</p>
                  <a href={telLink} className="mt-1.5 block text-lg text-paper transition-colors hover:text-flame">
                    {site.phone.display}
                  </a>
                </dd>
              </div>
              <div className="flex gap-5">
                <dt className="flex size-12 shrink-0 items-center justify-center rounded-full border border-paper/15 text-flame">
                  <Mail className="size-5" />
                  <span className="sr-only">E-mail</span>
                </dt>
                <dd className="min-w-0">
                  <p className="eyebrow text-paper/45">E-mail</p>
                  <a href={mailLink} className="mt-1.5 block break-all text-lg text-paper transition-colors hover:text-flame">
                    {site.email}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.15} className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href={mapsDirectionsUrl} size="lg">
              <Navigation className="size-4" /> Obtenir l’itinéraire
            </Button>
            <div className="grid grid-cols-2 gap-3 sm:flex">
              <Button href={telLink} variant="outline" size="lg" className="px-5">
                <Phone className="size-4" /> Appeler
              </Button>
              <Button href={whatsappLink()} variant="outline" size="lg" className="px-5">
                <WhatsAppIcon className="size-4" /> WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>

        <Reveal y={40} className="lg:col-span-7">
          <div className="group relative h-[360px] overflow-hidden border border-paper/10 sm:h-[460px] lg:h-full lg:min-h-[560px]">
            <iframe
              title={`Carte : ${site.name}, ${site.address.street}, ${site.address.locality}`}
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="absolute inset-0 h-full w-full border-0 [filter:grayscale(1)_invert(0.92)_contrast(0.9)_brightness(0.95)] transition-[filter] duration-700 group-hover:[filter:grayscale(0.2)_invert(0)_contrast(1)]"
            />
            <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-paper/10" aria-hidden />
            <a
              href={mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-4 left-4 flex items-center gap-3 bg-ink/90 px-4 py-3 text-sm text-paper backdrop-blur transition-colors hover:bg-flame hover:text-ink"
            >
              <span className="size-2 rounded-full bg-flame" aria-hidden />
              SPART VISION — Makepè Rhône-Poulenc, Douala
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
