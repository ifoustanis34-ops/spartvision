# SPART VISION — Site vitrine

Site vitrine du Studio SPART VISION (photographie & vidéographie, Douala).
Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · GSAP · Swiper · React Hook Form · Zod.

## Démarrage

```bash
npm install
cp .env.example .env.local   # puis renseignez les valeurs
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

Contrôles qualité : `npm run typecheck` · `npm run lint` · `npm run build`.

## Ressources photographiques

Les originaux restent intacts dans `/image`, `/logo` et `/PDG`.
`npm run images` génère les versions web dans `src/assets/` (orientation EXIF corrigée,
2400 px maximum, aucune déformation). Next.js les sert ensuite en AVIF/WebP, avec
dimensions connues (aucun décalage de mise en page) et placeholder flou.

**Ajouter une photo** : ajoutez une ligne dans `PHOTOS` (`scripts/optimize-images.mjs`),
lancez `npm run images`, puis déclarez-la dans `src/data/gallery.ts` (catégorie + texte alternatif).
Une catégorie de galerie n’apparaît que si elle contient au moins une photo.

**Logo** : le fond noir est rendu transparent par calcul. Sur fond noir, le rendu est identique
au fichier d’origine ; formes, couleurs et proportions sont inchangées.

## À compléter

| Élément | Où | Statut |
|---|---|---|
| Réseaux sociaux | `src/data/site.ts` (`socials`) | aucun lien officiel fourni, donc masqués |
| Domaine | `NEXT_PUBLIC_SITE_URL` | requis pour le sitemap, Open Graph et les données structurées |
| Copie e-mail des devis | voir « Formulaire de devis » | facultatif, non configuré |

## Formulaire de devis

À l’envoi, le formulaire est validé (nom, téléphone camerounais ou international, e-mail, date,
champs obligatoires) puis la demande, mise en forme, s’ouvre **dans WhatsApp** à destination du
numéro de SPART VISION (`site.whatsapp.number` dans `src/data/site.ts`). Le visiteur n’a plus qu’à
appuyer sur « Envoyer ». Sur mobile, l’application WhatsApp s’ouvre ; sur ordinateur, WhatsApp Web.

En complément (facultatif), une copie est envoyée à `POST /api/devis`, qui la transmet par e-mail
ou webhook si un canal est configuré :

- **E-mail via Resend** : `RESEND_API_KEY`, `QUOTE_TO_EMAIL`, `QUOTE_FROM_EMAIL`
- **Webhook JSON** (Make, Zapier, n8n, API maison) : `QUOTE_WEBHOOK_URL`

Sans canal configuré, cette copie est simplement ignorée ; l’envoi WhatsApp fonctionne toujours.
L’API applique validation serveur, champ piège anti-robots, délai minimal de saisie et limitation
à 5 envois par IP toutes les 10 minutes.

> La limitation de débit est stockée en mémoire : suffisante sur un serveur unique. En déploiement
> serverless multi-instances, remplacez-la par un stockage partagé (Redis/Upstash).

## Structure

```
src/
  app/            layout (SEO, JSON-LD), page d’accueil, /galerie, /contact, api/devis, sitemap, robots
  components/
    layout/       Header, MobileMenu, Footer, PageHeader
    sections/     Hero, Vision, CEOSection, GallerySection (GalleryCarousel + MasonryGallery),
                  Services, Portfolio, WhyChooseUs, Location, QuoteForm
    ui/           Button, SectionTitle, Logo, ImageLightbox, WhatsAppButton
    motion/       Reveal (Framer Motion), Parallax (GSAP ScrollTrigger), MotionProvider
  data/           site (coordonnées), navigation, gallery, services (+ réalisations)
  lib/            utils, validation (Zod), quote-delivery (serveur)
scripts/          optimize-images.mjs
```

Toutes les animations respectent `prefers-reduced-motion`.
