import type { GalleryCategory, Photo } from "@/types";

// Mariages
import mariageAlliances from "@/assets/photos/mariage-alliances.jpg";
import mariageCivilSortie from "@/assets/photos/mariage-civil-sortie.jpg";
import marieeVoitureSourire from "@/assets/photos/mariee-voiture-sourire.jpg";
import marieeVoitureBouquet from "@/assets/photos/mariee-voiture-bouquet.jpg";
import marieeCortegeTraditionnel from "@/assets/photos/mariee-cortege-traditionnel.jpg";
import mariesFontaine from "@/assets/photos/maries-fontaine.jpg";
import mariesAllianceJardin from "@/assets/photos/maries-alliance-jardin.jpg";
import mariesCeremonieJoie from "@/assets/photos/maries-ceremonie-joie.jpg";
import mariesBaiser from "@/assets/photos/maries-baiser.jpg";
import marieeDemoisellesHonneur from "@/assets/photos/mariee-demoiselles-honneur.jpg";
import mariesAlleeCeremonie from "@/assets/photos/maries-allee-ceremonie.jpg";
import mariesMairie from "@/assets/photos/maries-mairie.jpg";
import marieeOmbrelle from "@/assets/photos/mariee-ombrelle.jpg";
import marieeDanseSoiree from "@/assets/photos/mariee-danse-soiree.jpg";
import marieeCoffret from "@/assets/photos/mariee-coffret.jpg";
import preparatifsMarieeAmies from "@/assets/photos/preparatifs-mariee-amies.jpg";
import preparatifsDemoisellesSatin from "@/assets/photos/preparatifs-demoiselles-satin.jpg";
import preparatifsMarieeEntouree from "@/assets/photos/preparatifs-mariee-entouree.jpg";
import matineeMarieeLunettes from "@/assets/photos/matinee-mariee-lunettes.jpg";
import matineeMarieeBallons from "@/assets/photos/matinee-mariee-ballons.jpg";
import matineeMarieePanorama from "@/assets/photos/matinee-mariee-panorama.jpg";
import matineeMarieeJournal from "@/assets/photos/matinee-mariee-journal.jpg";
import marieeCortegeBlanc from "@/assets/photos/mariee-cortege-blanc.jpg";
// Beauté
import beauteMaquillageMariee from "@/assets/photos/beaute-maquillage-mariee.jpg";
import beauteMaquillageSourire from "@/assets/photos/beaute-maquillage-sourire.jpg";
import beauteRegard from "@/assets/photos/beaute-regard.jpg";
import beauteClairObscur from "@/assets/photos/beaute-clair-obscur.jpg";
// Portraits
import portraitTenueRouge from "@/assets/photos/portrait-tenue-rouge.jpg";
import portraitRobeDentelle from "@/assets/photos/portrait-robe-dentelle.jpg";
import portraitNoirEtBlanc from "@/assets/photos/portrait-noir-et-blanc.jpg";
// Photographie professionnelle
import portraitProFauteuil from "@/assets/photos/portrait-pro-fauteuil.jpg";
import portraitProStudio from "@/assets/photos/portrait-pro-studio.jpg";
// Shooting
import grossesseChapeau from "@/assets/photos/grossesse-chapeau.jpg";
import grossesseStudio from "@/assets/photos/grossesse-studio.jpg";
import grossesseVoileNoir from "@/assets/photos/grossesse-voile-noir.jpg";
import grossesseDrapeBleu from "@/assets/photos/grossesse-drape-bleu.jpg";
import grossesseRose from "@/assets/photos/grossesse-rose.jpg";
import grossesseCouple from "@/assets/photos/grossesse-couple.jpg";
import grossesseDrapeBronze from "@/assets/photos/grossesse-drape-bronze.jpg";
import coupleDentelle from "@/assets/photos/couple-dentelle.jpg";
import coupleOursRouge from "@/assets/photos/couple-ours-rouge.jpg";
import coupleBougies from "@/assets/photos/couple-bougies.jpg";
import coupleRougeBlanc from "@/assets/photos/couple-rouge-blanc.jpg";
import coupleFleursRouges from "@/assets/photos/couple-fleurs-rouges.jpg";
// Événements
import anniversaireGlamour from "@/assets/photos/anniversaire-glamour.jpg";
import evenementMomDad from "@/assets/photos/evenement-mom-dad.jpg";
import anniversaire5Ans from "@/assets/photos/anniversaire-5-ans.jpg";
import anniversaireGarcon from "@/assets/photos/anniversaire-garcon.jpg";

// Dossier /pro
import mariageTraditionnelCoupleJardin from "@/assets/photos/mariage-traditionnel-couple-jardin.jpg";
import marieeRobeTullePiscine from "@/assets/photos/mariee-robe-tulle-piscine.jpg";
import marieeRobeTulleVoiture from "@/assets/photos/mariee-robe-tulle-voiture.jpg";
import mariePreparatifsFenetre from "@/assets/photos/marie-preparatifs-fenetre.jpg";
import marieeTenueVerteTraditionnelle from "@/assets/photos/mariee-tenue-verte-traditionnelle.jpg";
import mariesBaiserTraditionnel from "@/assets/photos/maries-baiser-traditionnel.jpg";
import mariesEchangeAlliancesTraditionnel from "@/assets/photos/maries-echange-alliances-traditionnel.jpg";
import mariesBenedictionTraditionnelle from "@/assets/photos/maries-benediction-traditionnelle.jpg";
import demoisellesHonneurCoffrets from "@/assets/photos/demoiselles-honneur-coffrets.jpg";
import garconsHonneurMarie from "@/assets/photos/garcons-honneur-marie.jpg";
import garconsHonneurGroupe from "@/assets/photos/garcons-honneur-groupe.jpg";
import couplePagneDoreTendresse from "@/assets/photos/couple-pagne-dore-tendresse.jpg";
import couplePagneDoreAssis from "@/assets/photos/couple-pagne-dore-assis.jpg";
import coupleUniformesBlancs from "@/assets/photos/couple-uniformes-blancs.jpg";
import coupleNdopBleuPied from "@/assets/photos/couple-ndop-bleu-pied.jpg";
import coupleNdopBleuComplicite from "@/assets/photos/couple-ndop-bleu-complicite.jpg";
import coupleNdopBleuAssis from "@/assets/photos/couple-ndop-bleu-assis.jpg";
import coupleNdopBleuEnlaces from "@/assets/photos/couple-ndop-bleu-enlaces.jpg";
import grossesseCouronneDoree from "@/assets/photos/grossesse-couronne-doree.jpg";
import evjfDecorBrideToBe from "@/assets/photos/evjf-decor-bride-to-be.jpg";
import evjfGroupePeignoirs from "@/assets/photos/evjf-groupe-peignoirs.jpg";
import evjfGroupeLunettes from "@/assets/photos/evjf-groupe-lunettes.jpg";
import evjfGroupeSourires from "@/assets/photos/evjf-groupe-sourires.jpg";
import evjfGroupeCadeaux from "@/assets/photos/evjf-groupe-cadeaux.jpg";
import evjfGroupeBallons from "@/assets/photos/evjf-groupe-ballons.jpg";
import modeRobeNoireBouquet from "@/assets/photos/mode-robe-noire-bouquet.jpg";
import modeCostumeBlancChapeau from "@/assets/photos/mode-costume-blanc-chapeau.jpg";
import modeTenueOrange from "@/assets/photos/mode-tenue-orange.jpg";
import portraitBlazerBlanc from "@/assets/photos/portrait-blazer-blanc.jpg";

// Dossier /jeu
import mariesCortegeEclatsRire from "@/assets/photos/maries-cortege-eclats-rire.jpg";
import marieePeignoirPlumes from "@/assets/photos/mariee-peignoir-plumes.jpg";
import marieeBoucleOreilleNoirBlanc from "@/assets/photos/mariee-boucle-oreille-noir-blanc.jpg";
import detailsAlliancesFairePart from "@/assets/photos/details-alliances-faire-part.jpg";
import alliancesFairePartGrosPlan from "@/assets/photos/alliances-faire-part-gros-plan.jpg";
import marieeBouquetRosesBlanches from "@/assets/photos/mariee-bouquet-roses-blanches.jpg";
import portraitStreetwearFondBleu from "@/assets/photos/portrait-streetwear-fond-bleu.jpg";
import portraitTenueRougeFondRouge from "@/assets/photos/portrait-tenue-rouge-fond-rouge.jpg";
import grossesseSilhouetteLumineuse from "@/assets/photos/grossesse-silhouette-lumineuse.jpg";
import evjfGroupeCanape from "@/assets/photos/evjf-groupe-canape.jpg";

// Dossier /roi (diaporama de l’accueil)
import matineeMarieeAmiesLit from "@/assets/photos/matinee-mariee-amies-lit.jpg";
import futureMarieeBouquetMasque from "@/assets/photos/future-mariee-bouquet-masque.jpg";
import futureMarieeRosesJaunesBouquet from "@/assets/photos/future-mariee-roses-jaunes-bouquet.jpg";
import futureMarieeRosesJaunesSourire from "@/assets/photos/future-mariee-roses-jaunes-sourire.jpg";
import futureMarieeRobeBlanchePied from "@/assets/photos/future-mariee-robe-blanche-pied.jpg";
import futureMarieeCouloir from "@/assets/photos/future-mariee-couloir.jpg";
import matineeMarieeMontageDuo from "@/assets/photos/matinee-mariee-montage-duo.jpg";
import matineeMarieeMontageAmies from "@/assets/photos/matinee-mariee-montage-amies.jpg";
import matineeMarieeMontagePortraits from "@/assets/photos/matinee-mariee-montage-portraits.jpg";
import matineeMarieeMontageRires from "@/assets/photos/matinee-mariee-montage-rires.jpg";
import matineeMarieeMontageMosaique from "@/assets/photos/matinee-mariee-montage-mosaique.jpg";
import futureMarieeBouquetMurFleurs from "@/assets/photos/future-mariee-bouquet-mur-fleurs.jpg";
import futureMarieeCouloirPose from "@/assets/photos/future-mariee-couloir-pose.jpg";

export const categoryLabels: Record<GalleryCategory, string> = {
  mariages: "Mariages",
  portraits: "Portraits",
  shooting: "Shooting",
  evenements: "Événements",
  beaute: "Beauté",
  professionnelle: "Photographie professionnelle",
};

const p = (
  id: string,
  src: Photo["src"],
  category: GalleryCategory,
  alt: string,
  focus?: string,
): Photo => ({ id, src, category, alt, focus });

/** Index de toutes les photographies, par identifiant. */
export const photos = {
  // Mariages
  mariageAlliances: p("mariage-alliances", mariageAlliances, "mariages", "Échange des alliances lors d’un mariage photographié par SPART VISION à Douala", "50% 40%"),
  mariageCivilSortie: p("mariage-civil-sortie", mariageCivilSortie, "mariages", "Jeunes mariés brandissant leur acte de mariage sous une pluie de confettis", "50% 30%"),
  marieeVoitureSourire: p("mariee-voiture-sourire", marieeVoitureSourire, "mariages", "Mariée souriante à bord de la voiture nuptiale, bouquet de roses blanches"),
  marieeVoitureBouquet: p("mariee-voiture-bouquet", marieeVoitureBouquet, "mariages", "Portrait de la mariée dans la voiture, robe perlée et bouquet blanc", "60% 40%"),
  marieeCortegeTraditionnel: p("mariee-cortege-traditionnel", marieeCortegeTraditionnel, "mariages", "Arrivée de la mariée accompagnée d’un cortège en tenues traditionnelles"),
  mariesFontaine: p("maries-fontaine", mariesFontaine, "mariages", "Les mariés devant une fontaine, longue traîne et voile de la mariée", "50% 55%"),
  mariesAllianceJardin: p("maries-alliance-jardin", mariesAllianceJardin, "mariages", "La mariée dévoile son alliance aux côtés de son époux dans un jardin", "50% 35%"),
  mariesCeremonieJoie: p("maries-ceremonie-joie", mariesCeremonieJoie, "mariages", "Éclat de joie des mariés pendant la cérémonie en plein air", "50% 30%"),
  mariesBaiser: p("maries-baiser", mariesBaiser, "mariages", "Baiser des mariés entourés de leurs invités", "55% 30%"),
  marieeDemoisellesHonneur: p("mariee-demoiselles-honneur", marieeDemoisellesHonneur, "mariages", "La mariée entourée de ses demoiselles d’honneur en robes lilas", "50% 35%"),
  mariesAlleeCeremonie: p("maries-allee-ceremonie", mariesAlleeCeremonie, "mariages", "Entrée des mariés dans l’allée fleurie de la cérémonie", "50% 40%"),
  mariesMairie: p("maries-mairie", mariesMairie, "mariages", "Couple de mariés posant devant la mairie après le mariage civil", "50% 45%"),
  marieeOmbrelle: p("mariee-ombrelle", marieeOmbrelle, "mariages", "Mariée en robe de princesse avec ombrelle, au bord de l’eau", "50% 40%"),
  marieeDanseSoiree: p("mariee-danse-soiree", marieeDanseSoiree, "mariages", "La mariée danse lors de la soirée de réception", "50% 45%"),
  marieeCoffret: p("mariee-coffret", marieeCoffret, "mariages", "La mariée reçoit un coffret cadeau le matin du mariage", "40% 50%"),
  preparatifsMarieeAmies: p("preparatifs-mariee-amies", preparatifsMarieeAmies, "mariages", "Préparatifs de la mariée entourée de ses amies en pyjamas de satin blanc", "50% 30%"),
  preparatifsDemoisellesSatin: p("preparatifs-demoiselles-satin", preparatifsDemoisellesSatin, "mariages", "Complicité entre la mariée et ses demoiselles d’honneur en peignoirs de satin", "50% 35%"),
  preparatifsMarieeEntouree: p("preparatifs-mariee-entouree", preparatifsMarieeEntouree, "mariages", "La mariée en peignoir blanc entourée de ses demoiselles en satin terracotta", "50% 30%"),
  matineeMarieeLunettes: p("matinee-mariee-lunettes", matineeMarieeLunettes, "mariages", "Matinée de la mariée : robe de tulle, lunettes et ballons festifs", "50% 30%"),
  matineeMarieeBallons: p("matinee-mariee-ballons", matineeMarieeBallons, "mariages", "La mariée en robe de tulle sous un plafond de ballons, entourée de ses amies", "50% 40%"),
  matineeMarieePanorama: p("matinee-mariee-panorama", matineeMarieePanorama, "mariages", "Vue d’ensemble de la matinée de la mariée et de ses demoiselles d’honneur"),
  matineeMarieeJournal: p("matinee-mariee-journal", matineeMarieeJournal, "mariages", "Demoiselles d’honneur lisant un journal personnalisé autour de la mariée", "50% 40%"),
  marieeCortegeBlanc: p("mariee-cortege-blanc", marieeCortegeBlanc, "mariages", "La mariée et son cortège en peignoirs blancs parmi les ballons", "50% 35%"),
  // Beauté
  beauteMaquillageMariee: p("beaute-maquillage-mariee", beauteMaquillageMariee, "beaute", "Mise en beauté de la mariée : maquillage et coiffe en dentelle", "45% 35%"),
  beauteMaquillageSourire: p("beaute-maquillage-sourire", beauteMaquillageSourire, "beaute", "Séance maquillage, sourire radieux en gros plan"),
  beauteRegard: p("beaute-regard", beauteRegard, "beaute", "Portrait beauté au regard intense sur fond sombre", "50% 30%"),
  beauteClairObscur: p("beaute-clair-obscur", beauteClairObscur, "beaute", "Portrait artistique en clair-obscur à la lueur d’une allumette", "50% 30%"),
  // Portraits
  portraitTenueRouge: p("portrait-tenue-rouge", portraitTenueRouge, "portraits", "Portrait en pied, tenue traditionnelle rouge et dorée", "50% 25%"),
  portraitRobeDentelle: p("portrait-robe-dentelle", portraitRobeDentelle, "portraits", "Portrait d’une jeune femme en robe de dentelle blanche", "50% 30%"),
  portraitNoirEtBlanc: p("portrait-noir-et-blanc", portraitNoirEtBlanc, "portraits", "Portrait artistique en noir et blanc, robe de dentelle et voilette", "50% 30%"),
  // Photographie professionnelle
  portraitProFauteuil: p("portrait-pro-fauteuil", portraitProFauteuil, "professionnelle", "Portrait professionnel en studio, tenue rouge et lunettes", "50% 30%"),
  portraitProStudio: p("portrait-pro-studio", portraitProStudio, "professionnelle", "Portrait professionnel en studio, blazer noir et lunettes de soleil", "50% 30%"),
  // Shooting
  grossesseChapeau: p("grossesse-chapeau", grossesseChapeau, "shooting", "Shooting grossesse en studio, chapeau de paille et tenue en crochet", "50% 30%"),
  grossesseStudio: p("grossesse-studio", grossesseStudio, "shooting", "Séance photo de grossesse en studio sur fond vert olive", "50% 35%"),
  grossesseVoileNoir: p("grossesse-voile-noir", grossesseVoileNoir, "shooting", "Shooting maternité artistique, voile à franges noires", "50% 35%"),
  grossesseDrapeBleu: p("grossesse-drape-bleu", grossesseDrapeBleu, "shooting", "Shooting grossesse dans un drapé de soie bleue spectaculaire", "45% 55%"),
  grossesseRose: p("grossesse-rose", grossesseRose, "shooting", "Future maman en robe rose entre deux lettres M fleuries", "50% 55%"),
  grossesseCouple: p("grossesse-couple", grossesseCouple, "shooting", "Futurs parents enlacés lors d’un shooting maternité sur fond noir", "50% 40%"),
  grossesseDrapeBronze: p("grossesse-drape-bronze", grossesseDrapeBronze, "shooting", "Shooting grossesse artistique avec drapé bronze en mouvement", "50% 40%"),
  coupleDentelle: p("couple-dentelle", coupleDentelle, "shooting", "Séance couple : étreinte tendre, robe de dentelle blanche", "50% 30%"),
  coupleOursRouge: p("couple-ours-rouge", coupleOursRouge, "shooting", "Shooting thème rouge avec ours en peluche géant et ballons", "45% 30%"),
  coupleBougies: p("couple-bougies", coupleBougies, "shooting", "Séance couple à la lueur des bougies, ambiance rouge et intime", "50% 40%"),
  coupleRougeBlanc: p("couple-rouge-blanc", coupleRougeBlanc, "shooting", "Séance couple élégante, robe rouge et costume blanc", "50% 30%"),
  coupleFleursRouges: p("couple-fleurs-rouges", coupleFleursRouges, "shooting", "Couple complice devant un décor de roses rouges", "50% 35%"),
  // Événements
  anniversaireGlamour: p("anniversaire-glamour", anniversaireGlamour, "evenements", "Shooting d’anniversaire glamour en robe noire avec gâteau", "50% 40%"),
  evenementMomDad: p("evenement-mom-dad", evenementMomDad, "evenements", "Futurs parents en casquettes « Mom » et « Dad »", "50% 30%"),
  anniversaire5Ans: p("anniversaire-5-ans", anniversaire5Ans, "evenements", "Anniversaire des 5 ans : décor rose, ballons et gâteau", "60% 40%"),
  anniversaireGarcon: p("anniversaire-garcon", anniversaireGarcon, "evenements", "Shooting d’anniversaire d’un petit garçon, ballons et oursons", "45% 40%"),
  // Dossier /pro
  mariageTraditionnelCoupleJardin: p("mariage-traditionnel-couple-jardin", mariageTraditionnelCoupleJardin, "mariages", "Couple en tenues traditionnelles assorties lors d’un mariage en plein air", "50% 35%"),
  marieeRobeTullePiscine: p("mariee-robe-tulle-piscine", marieeRobeTullePiscine, "mariages", "La mariée en robe de tulle blanche au bord de la piscine", "50% 35%"),
  marieeRobeTulleVoiture: p("mariee-robe-tulle-voiture", marieeRobeTulleVoiture, "mariages", "La mariée en robe de tulle devant la voiture nuptiale fleurie", "45% 35%"),
  mariePreparatifsFenetre: p("marie-preparatifs-fenetre", mariePreparatifsFenetre, "mariages", "Le marié en tenue traditionnelle, préparatifs à la lumière de la fenêtre", "35% 40%"),
  marieeTenueVerteTraditionnelle: p("mariee-tenue-verte-traditionnelle", marieeTenueVerteTraditionnelle, "mariages", "La mariée en robe traditionnelle verte et pagne kente, instant d’émotion", "50% 25%"),
  mariesBaiserTraditionnel: p("maries-baiser-traditionnel", mariesBaiserTraditionnel, "mariages", "Baiser des mariés lors d’un mariage traditionnel", "50% 40%"),
  mariesEchangeAlliancesTraditionnel: p("maries-echange-alliances-traditionnel", mariesEchangeAlliancesTraditionnel, "mariages", "Échange des alliances lors d’un mariage traditionnel", "50% 45%"),
  mariesBenedictionTraditionnelle: p("maries-benediction-traditionnelle", mariesBenedictionTraditionnelle, "mariages", "Les mariés et leurs proches unissent leurs mains pendant la cérémonie traditionnelle", "55% 45%"),
  demoisellesHonneurCoffrets: p("demoiselles-honneur-coffrets", demoisellesHonneurCoffrets, "mariages", "Demoiselles d’honneur en peignoirs de satin colorés avec leurs coffrets cadeaux", "50% 40%"),
  garconsHonneurMarie: p("garcons-honneur-marie", garconsHonneurMarie, "mariages", "Le marié et ses garçons d’honneur en vestes brodées dorées", "45% 35%"),
  garconsHonneurGroupe: p("garcons-honneur-groupe", garconsHonneurGroupe, "mariages", "Photo de groupe du marié et de ses garçons d’honneur", "50% 45%"),
  couplePagneDoreTendresse: p("couple-pagne-dore-tendresse", couplePagneDoreTendresse, "shooting", "Séance couple : tendresse en tenues traditionnelles et foulard doré", "50% 35%"),
  couplePagneDoreAssis: p("couple-pagne-dore-assis", couplePagneDoreAssis, "shooting", "Séance couple en studio sur fond vert, tenues traditionnelles et voile doré", "50% 30%"),
  coupleUniformesBlancs: p("couple-uniformes-blancs", coupleUniformesBlancs, "shooting", "Couple en uniformes blancs d’officiers, portrait en studio", "50% 30%"),
  coupleNdopBleuPied: p("couple-ndop-bleu-pied", coupleNdopBleuPied, "shooting", "Couple en tenues traditionnelles Ndop, portrait en pied sur fond bleu", "50% 35%"),
  coupleNdopBleuComplicite: p("couple-ndop-bleu-complicite", coupleNdopBleuComplicite, "shooting", "Complicité d’un couple en tenues Ndop sur fond bleu", "50% 30%"),
  coupleNdopBleuAssis: p("couple-ndop-bleu-assis", coupleNdopBleuAssis, "shooting", "Couple en tenues Ndop, pose assise en studio sur fond bleu", "50% 35%"),
  coupleNdopBleuEnlaces: p("couple-ndop-bleu-enlaces", coupleNdopBleuEnlaces, "shooting", "Couple enlacé en tenues Ndop sur fond bleu", "50% 30%"),
  grossesseCouronneDoree: p("grossesse-couronne-doree", grossesseCouronneDoree, "shooting", "Shooting grossesse en studio, couronne dorée et tenue noire", "50% 35%"),
  evjfDecorBrideToBe: p("evjf-decor-bride-to-be", evjfDecorBrideToBe, "evenements", "Décor « Bride to be » préparé pour un enterrement de vie de jeune fille", "50% 40%"),
  evjfGroupePeignoirs: p("evjf-groupe-peignoirs", evjfGroupePeignoirs, "evenements", "Enterrement de vie de jeune fille : la future mariée et ses amies en peignoirs", "50% 45%"),
  evjfGroupeLunettes: p("evjf-groupe-lunettes", evjfGroupeLunettes, "evenements", "Enterrement de vie de jeune fille : photo de groupe avec lunettes", "50% 45%"),
  evjfGroupeSourires: p("evjf-groupe-sourires", evjfGroupeSourires, "evenements", "Enterrement de vie de jeune fille : éclats de rire entre amies", "50% 45%"),
  evjfGroupeCadeaux: p("evjf-groupe-cadeaux", evjfGroupeCadeaux, "evenements", "Enterrement de vie de jeune fille : la future mariée et ses amies avec leurs sacs cadeaux", "50% 45%"),
  evjfGroupeBallons: p("evjf-groupe-ballons", evjfGroupeBallons, "evenements", "Enterrement de vie de jeune fille : photo de groupe sous les ballons", "50% 45%"),
  modeRobeNoireBouquet: p("mode-robe-noire-bouquet", modeRobeNoireBouquet, "beaute", "Shooting mode en studio : robe noire, lunettes et bouquet de roses rouges", "45% 35%"),
  modeCostumeBlancChapeau: p("mode-costume-blanc-chapeau", modeCostumeBlancChapeau, "beaute", "Shooting mode en studio : tailleur blanc, chapeau noir et canne", "50% 30%"),
  modeTenueOrange: p("mode-tenue-orange", modeTenueOrange, "beaute", "Shooting mode : tenue orange et décor de plantes tropicales", "50% 30%"),
  portraitBlazerBlanc: p("portrait-blazer-blanc", portraitBlazerBlanc, "portraits", "Portrait en studio, blazer blanc et escarpins noirs", "50% 35%"),
  // Dossier /jeu
  mariesCortegeEclatsRire: p("maries-cortege-eclats-rire", mariesCortegeEclatsRire, "mariages", "Les mariés entourés de leur cortège dans un éclat de rire", "50% 35%"),
  marieePeignoirPlumes: p("mariee-peignoir-plumes", marieePeignoirPlumes, "mariages", "La mariée en peignoir à plumes le matin du mariage", "50% 30%"),
  marieeBoucleOreilleNoirBlanc: p("mariee-boucle-oreille-noir-blanc", marieeBoucleOreilleNoirBlanc, "mariages", "Détail en noir et blanc : la mariée ajuste sa boucle d’oreille", "50% 40%"),
  detailsAlliancesFairePart: p("details-alliances-faire-part", detailsAlliancesFairePart, "mariages", "Détails du mariage : alliances, bague de fiançailles et faire-part", "45% 40%"),
  alliancesFairePartGrosPlan: p("alliances-faire-part-gros-plan", alliancesFairePartGrosPlan, "mariages", "Gros plan sur les alliances posées sur le faire-part", "40% 40%"),
  marieeBouquetRosesBlanches: p("mariee-bouquet-roses-blanches", marieeBouquetRosesBlanches, "mariages", "La mariée en robe de dentelle et voile, bouquet de roses blanches", "50% 35%"),
  portraitStreetwearFondBleu: p("portrait-streetwear-fond-bleu", portraitStreetwearFondBleu, "portraits", "Portrait en studio, tenue streetwear sur fond bleu texturé", "50% 30%"),
  portraitTenueRougeFondRouge: p("portrait-tenue-rouge-fond-rouge", portraitTenueRougeFondRouge, "portraits", "Portrait en studio, tenue traditionnelle rouge sur fond rouge", "50% 35%"),
  grossesseSilhouetteLumineuse: p("grossesse-silhouette-lumineuse", grossesseSilhouetteLumineuse, "shooting", "Shooting grossesse : silhouette devant un disque lumineux", "50% 40%"),
  evjfGroupeCanape: p("evjf-groupe-canape", evjfGroupeCanape, "evenements", "Enterrement de vie de jeune fille : la future mariée et ses amies sur le canapé", "50% 45%"),
  // Dossier /roi (diaporama de l’accueil)
  matineeMarieeAmiesLit: p("matinee-mariee-amies-lit", matineeMarieeAmiesLit, "mariages", "La future mariée en peignoir blanc entourée de ses amies en satin rose", "50% 30%"),
  futureMarieeBouquetMasque: p("future-mariee-bouquet-masque", futureMarieeBouquetMasque, "evenements", "Future mariée au masque de dentelle, bouquet de roses roses devant un mur de fleurs", "50% 6%"),
  futureMarieeRosesJaunesBouquet: p("future-mariee-roses-jaunes-bouquet", futureMarieeRosesJaunesBouquet, "evenements", "Future mariée masquée avec son bouquet devant un mur de roses jaunes", "50% 12%"),
  futureMarieeRosesJaunesSourire: p("future-mariee-roses-jaunes-sourire", futureMarieeRosesJaunesSourire, "evenements", "Future mariée souriante en robe blanche devant un mur de roses jaunes et blanches", "50% 12%"),
  futureMarieeRobeBlanchePied: p("future-mariee-robe-blanche-pied", futureMarieeRobeBlanchePied, "evenements", "Future mariée en robe blanche courte, portrait en pied devant un mur de fleurs", "50% 14%"),
  futureMarieeCouloir: p("future-mariee-couloir", futureMarieeCouloir, "evenements", "Future mariée en robe blanche dans un couloir blanc fleuri", "50% 22%"),
  matineeMarieeMontageDuo: p("matinee-mariee-montage-duo", matineeMarieeMontageDuo, "mariages", "Montage : la future mariée et ses amies en peignoirs de satin", "50% 50%"),
  matineeMarieeMontageAmies: p("matinee-mariee-montage-amies", matineeMarieeMontageAmies, "mariages", "Montage : complicité entre la future mariée et ses amies", "50% 45%"),
  matineeMarieeMontagePortraits: p("matinee-mariee-montage-portraits", matineeMarieeMontagePortraits, "mariages", "Montage : portraits souriants de la future mariée et de ses amies", "50% 40%"),
  matineeMarieeMontageRires: p("matinee-mariee-montage-rires", matineeMarieeMontageRires, "mariages", "Montage : éclats de rire de la future mariée et de ses amies", "50% 45%"),
  matineeMarieeMontageMosaique: p("matinee-mariee-montage-mosaique", matineeMarieeMontageMosaique, "mariages", "Montage en mosaïque de la matinée de la future mariée", "50% 45%"),
  futureMarieeBouquetMurFleurs: p("future-mariee-bouquet-mur-fleurs", futureMarieeBouquetMurFleurs, "evenements", "Future mariée masquée tenant un grand bouquet devant un mur de roses", "50% 10%"),
  futureMarieeCouloirPose: p("future-mariee-couloir-pose", futureMarieeCouloirPose, "evenements", "Future mariée posant dans un couloir blanc fleuri", "50% 22%"),
} satisfies Record<string, Photo>;

/** Ordre d’affichage de la galerie : catégories entremêlées pour un rythme visuel. */
export const gallery: Photo[] = [
  photos.grossesseDrapeBleu,
  photos.coupleNdopBleuPied,
  photos.mariesFontaine,
  photos.grossesseSilhouetteLumineuse,
  photos.modeCostumeBlancChapeau,
  photos.beauteClairObscur,
  photos.mariesBaiserTraditionnel,
  photos.coupleRougeBlanc,
  photos.grossesseCouronneDoree,
  photos.preparatifsMarieeEntouree,
  photos.marieeRobeTulleVoiture,
  photos.marieeBouquetRosesBlanches,
  photos.portraitTenueRouge,
  photos.coupleUniformesBlancs,
  photos.anniversaire5Ans,
  photos.modeTenueOrange,
  photos.mariesBaiser,
  photos.evjfGroupePeignoirs,
  photos.portraitProStudio,
  photos.portraitTenueRougeFondRouge,
  photos.couplePagneDoreAssis,
  photos.grossesseVoileNoir,
  photos.marieeTenueVerteTraditionnelle,
  photos.mariageAlliances,
  photos.portraitBlazerBlanc,
  photos.portraitNoirEtBlanc,
  photos.garconsHonneurMarie,
  photos.detailsAlliancesFairePart,
  photos.beauteMaquillageMariee,
  photos.mariageTraditionnelCoupleJardin,
  photos.mariesAlleeCeremonie,
  photos.modeRobeNoireBouquet,
  photos.coupleBougies,
  photos.coupleNdopBleuComplicite,
  photos.anniversaireGlamour,
  photos.mariesCortegeEclatsRire,
  photos.mariesEchangeAlliancesTraditionnel,
  photos.marieeVoitureBouquet,
  photos.demoisellesHonneurCoffrets,
  photos.grossesseDrapeBronze,
  photos.mariePreparatifsFenetre,
  photos.matineeMarieeBallons,
  photos.couplePagneDoreTendresse,
  photos.portraitStreetwearFondBleu,
  photos.portraitProFauteuil,
  photos.marieeRobeTullePiscine,
  photos.beauteRegard,
  photos.evjfDecorBrideToBe,
  photos.mariageCivilSortie,
  photos.coupleNdopBleuAssis,
  photos.coupleFleursRouges,
  photos.marieePeignoirPlumes,
  photos.mariesBenedictionTraditionnelle,
  photos.anniversaireGarcon,
  photos.garconsHonneurGroupe,
  photos.grossesseRose,
  photos.evjfGroupeLunettes,
  photos.mariesAllianceJardin,
  photos.coupleNdopBleuEnlaces,
  photos.marieeBoucleOreilleNoirBlanc,
  photos.portraitRobeDentelle,
  photos.evjfGroupeCadeaux,
  photos.marieeDanseSoiree,
  photos.evjfGroupeSourires,
  photos.coupleDentelle,
  photos.evjfGroupeBallons,
  photos.beauteMaquillageSourire,
  photos.evjfGroupeCanape,
  photos.marieeDemoisellesHonneur,
  photos.grossesseCouple,
  photos.evenementMomDad,
  photos.mariesCeremonieJoie,
  photos.grossesseChapeau,
  photos.marieeOmbrelle,
  photos.coupleOursRouge,
  photos.alliancesFairePartGrosPlan,
  photos.preparatifsMarieeAmies,
  photos.mariesMairie,
  photos.grossesseStudio,
  photos.matineeMarieeJournal,
  photos.marieeCortegeTraditionnel,
  photos.preparatifsDemoisellesSatin,
  photos.marieeVoitureSourire,
  photos.matineeMarieeLunettes,
  photos.marieeCoffret,
  photos.matineeMarieePanorama,
  photos.marieeCortegeBlanc,
];

/** Catégories effectivement représentées (aucune catégorie vide n’est affichée). */
export const availableCategories = (Object.keys(categoryLabels) as GalleryCategory[]).filter(
  (c) => gallery.some((ph) => ph.category === c),
);

/** Diaporama de la section d’accueil. */
export const heroSlides: { photo: Photo; label: string }[] = [
  { photo: photos.coupleRougeBlanc, label: "Séance couple" },
  { photo: photos.matineeMarieeAmiesLit, label: "Matinée de la mariée" },
  { photo: photos.grossesseDrapeBleu, label: "Shooting grossesse" },
  { photo: photos.matineeMarieeMontageDuo, label: "Matinée entre amies" },
  { photo: photos.futureMarieeBouquetMasque, label: "Future mariée" },
  { photo: photos.matineeMarieeMontageAmies, label: "Complicité" },
  { photo: photos.mariesFontaine, label: "Mariage" },
  { photo: photos.matineeMarieeMontagePortraits, label: "Sourires" },
  { photo: photos.futureMarieeRosesJaunesBouquet, label: "Bride to be" },
  { photo: photos.matineeMarieeMontageRires, label: "Éclats de rire" },
  { photo: photos.mariesAlleeCeremonie, label: "Cérémonie" },
  { photo: photos.matineeMarieeMontageMosaique, label: "Souvenirs" },
  { photo: photos.futureMarieeRosesJaunesSourire, label: "Shooting future mariée" },
  { photo: photos.futureMarieeBouquetMurFleurs, label: "Bouquet de roses" },
  { photo: photos.beauteClairObscur, label: "Portrait artistique" },
  { photo: photos.futureMarieeCouloirPose, label: "Élégance" },
  { photo: photos.futureMarieeRobeBlanchePied, label: "Portrait en pied" },
  { photo: photos.matineeMarieePanorama, label: "Matinée de la mariée" },
  { photo: photos.futureMarieeCouloir, label: "Mise en scène" },
];

/** Sélection pour le carrousel défilant. */
export const carouselPhotos: Photo[] = [
  photos.marieeVoitureBouquet,
  photos.grossesseVoileNoir,
  photos.coupleBougies,
  photos.portraitTenueRouge,
  photos.mariesBaiser,
  photos.beauteMaquillageMariee,
  photos.anniversaire5Ans,
  photos.portraitNoirEtBlanc,
  photos.grossesseDrapeBronze,
  photos.marieeDemoisellesHonneur,
  photos.portraitProStudio,
  photos.coupleFleursRouges,
];
