import type { Project, QuoteServiceValue, Service } from "@/types";
import { photos } from "./gallery";

export const services: Service[] = [
  {
    id: "photographie-professionnelle",
    title: "Photographie professionnelle",
    description:
      "Portraits, shootings individuels, séances photo et photographie artistique, en studio ou en extérieur.",
    photo: photos.portraitNoirEtBlanc,
    quoteValue: "shooting-individuel",
  },
  {
    id: "photographie-de-mariage",
    title: "Photographie de mariage",
    description:
      "Des préparatifs à la soirée : l’immortalisation des cérémonies, des moments d’émotion et des souvenirs inoubliables.",
    photo: photos.mariesAllianceJardin,
    quoteValue: "mariage",
  },
  {
    id: "couverture-evenementielle",
    title: "Couverture événementielle",
    description:
      "Anniversaires, cérémonies, événements privés et professionnels, couverts avec discrétion et sens du récit.",
    photo: photos.anniversaire5Ans,
  },
  {
    id: "production-video",
    title: "Production vidéo",
    description:
      "Captation, réalisation et production audiovisuelle pour faire revivre vos événements en images animées.",
    photo: photos.marieeDanseSoiree,
    quoteValue: "production-video",
  },
  {
    id: "shooting-beaute-mode",
    title: "Shooting beauté & mode",
    description:
      "Mise en valeur des personnes, de leur personnalité et de leur image, avec une direction artistique soignée.",
    photo: photos.beauteRegard,
    quoteValue: "shooting-individuel",
  },
  {
    id: "photographie-corporate",
    title: "Photographie corporate",
    description:
      "Portraits professionnels et valorisation de l’image des entreprises, de leurs équipes et de leurs dirigeants.",
    photo: photos.portraitProStudio,
    quoteValue: "photographie-corporate",
  },
];

export const quoteServiceOptions: { value: QuoteServiceValue; label: string }[] = [
  { value: "mariage", label: "Mariage" },
  { value: "shooting-individuel", label: "Shooting individuel" },
  { value: "anniversaire", label: "Anniversaire" },
  { value: "evenement-professionnel", label: "Événement professionnel" },
  { value: "photographie-corporate", label: "Photographie corporate" },
  { value: "production-video", label: "Production vidéo" },
  { value: "autre", label: "Autre" },
];

export const budgetOptions = [
  "Moins de 100 000 FCFA",
  "100 000 – 250 000 FCFA",
  "250 000 – 500 000 FCFA",
  "500 000 – 1 000 000 FCFA",
  "Plus de 1 000 000 FCFA",
  "À définir ensemble",
] as const;

/**
 * Réalisations : séries présentées par type de prestation.
 * Aucun nom de client ni de projet n’est mentionné.
 */
export const projects: Project[] = [
  {
    id: "mariage",
    type: "Photographie de mariage",
    title: "Le grand jour, du « oui » à la fête",
    description:
      "La mairie, l’échange des alliances, l’entrée dans l’allée, les rires des invités : une journée racontée dans sa continuité, sans rien laisser échapper.",
    cover: photos.mariesAlleeCeremonie,
    photos: [
      photos.mariesAlleeCeremonie,
      photos.mariesMairie,
      photos.mariageCivilSortie,
      photos.mariageAlliances,
      photos.mariesCeremonieJoie,
      photos.mariesBaiser,
      photos.mariesFontaine,
      photos.marieeDanseSoiree,
    ],
  },
  {
    id: "preparatifs",
    type: "Reportage préparatifs",
    title: "La matinée de la mariée",
    description:
      "Les heures qui précèdent la cérémonie : complicité, mise en beauté, éclats de rire et émotions partagées entre amies.",
    cover: photos.preparatifsMarieeEntouree,
    photos: [
      photos.preparatifsMarieeEntouree,
      photos.preparatifsMarieeAmies,
      photos.preparatifsDemoisellesSatin,
      photos.beauteMaquillageMariee,
      photos.matineeMarieeBallons,
      photos.matineeMarieeJournal,
      photos.marieeCortegeBlanc,
      photos.marieeCoffret,
    ],
  },
  {
    id: "maternite",
    type: "Shooting maternité",
    title: "L’attente, sublimée",
    description:
      "Drapés en mouvement, lumière sculptée et décors pensés sur mesure : des portraits de grossesse conçus comme des œuvres.",
    cover: photos.grossesseDrapeBleu,
    photos: [
      photos.grossesseDrapeBleu,
      photos.grossesseDrapeBronze,
      photos.grossesseVoileNoir,
      photos.grossesseRose,
      photos.grossesseCouple,
      photos.grossesseChapeau,
      photos.grossesseStudio,
    ],
  },
  {
    id: "couple",
    type: "Séance couple",
    title: "Deux regards, une histoire",
    description:
      "Mises en scène en studio, ambiances à la bougie et décors floraux : des séances qui révèlent la complicité de chaque couple.",
    cover: photos.coupleRougeBlanc,
    photos: [
      photos.coupleRougeBlanc,
      photos.coupleFleursRouges,
      photos.coupleBougies,
      photos.coupleOursRouge,
      photos.coupleDentelle,
    ],
  },
  {
    id: "anniversaires",
    type: "Événements & anniversaires",
    title: "Les célébrations qui comptent",
    description:
      "Décors, invités, gâteaux et sourires : des anniversaires et événements familiaux mis en lumière avec soin.",
    cover: photos.anniversaire5Ans,
    photos: [
      photos.anniversaire5Ans,
      photos.anniversaireGarcon,
      photos.anniversaireGlamour,
      photos.evenementMomDad,
    ],
  },
];
