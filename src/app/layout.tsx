import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/data/site";
import { services } from "@/data/services";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { MotionProvider } from "@/components/motion/MotionProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const title = "SPART VISION — Photographe professionnel & studio photo à Douala";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: "%s — SPART VISION" },
  description:
    "Studio photo à Douala : photographie de mariage au Cameroun, shooting photo, portraits, photographie événementielle et production audiovisuelle. Demandez votre devis.",
  keywords: [
    "Photographe professionnel à Douala",
    "Studio photo à Douala",
    "Photographie de mariage au Cameroun",
    "Shooting photo à Douala",
    "Production audiovisuelle au Cameroun",
    "Photographie événementielle à Douala",
    "Spart Vision Cameroun",
  ],
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: site.name,
    title,
    description: "Nous capturons l’instant. Nous immortalisons l’émotion. Studio de photographie et vidéographie à Douala.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Mariés photographiés par SPART VISION à Douala" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: "Studio de photographie et vidéographie à Douala, Cameroun.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${site.url}/#business`,
  name: site.name,
  legalName: site.legalName,
  description: site.description,
  url: site.url,
  image: `${site.url}/og-image.jpg`,
  logo: `${site.url}/icon.png`,
  telephone: site.phone.e164,
  email: site.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.locality,
    addressRegion: site.address.region,
    addressCountry: site.address.countryCode,
  },
  areaServed: [
    { "@type": "City", name: "Douala" },
    { "@type": "Country", name: "Cameroun" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Prestations photo & vidéo",
    itemListElement: services.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.description },
    })),
  },
  ...(site.socials.length ? { sameAs: site.socials.map((s) => s.href) } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="min-h-dvh overflow-x-clip">
        <noscript>
          <style>{`[data-intro]{visibility:visible!important}`}</style>
        </noscript>
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-flame focus:px-4 focus:py-2 focus:text-ink"
        >
          Aller au contenu
        </a>
        <MotionProvider>
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
          <WhatsAppButton />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      </body>
    </html>
  );
}
