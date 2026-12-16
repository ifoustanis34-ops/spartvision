/**
 * Prépare les ressources photographiques de SPART VISION pour le web.
 *
 * - Lit les originaux dans /image, /pro, /jeu, /roi, /logo et /PDG (non modifiés).
 * - Applique l'orientation EXIF, redimensionne (sans déformation) et compresse.
 * - Écrit les fichiers optimisés dans src/assets (importés statiquement par
 *   Next.js : dimensions connues => aucun décalage de mise en page, placeholder flou).
 *
 * Usage : npm run images
 * Pour ajouter une photo : ajoutez une ligne dans PHOTOS puis relancez le script
 * et référencez-la dans src/data/gallery.ts.
 */
import sharp from "sharp";
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "src/assets");
const MAX = 2400; // plus grand côté, suffisant pour un affichage plein écran retina

/** fichier original -> nom web descriptif */
const PHOTOS = {
  // Mariages
  "IMG_0306.JPG.jpeg": "mariage-alliances",
  "IMG_0318.JPG.jpeg": "mariage-civil-sortie",
  "IMG_0335.JPG.jpeg": "mariee-voiture-sourire",
  "IMG_0336.JPG.jpeg": "mariee-voiture-bouquet",
  "IMG_0343.JPG.jpeg": "mariee-cortege-traditionnel",
  "IMG_0386.JPG.jpeg": "maries-fontaine",
  "IMG_0390.JPG.jpeg": "maries-alliance-jardin",
  "IMG_0720.JPG.jpeg": "maries-ceremonie-joie",
  "IMG_0725.JPG.jpeg": "maries-baiser",
  "IMG_0731.JPG.jpeg": "mariee-demoiselles-honneur",
  "IMG_0791.JPG.jpeg": "maries-allee-ceremonie",
  "IMG_1103.JPG.jpeg": "maries-mairie",
  "IMG_4530.JPEG": "mariee-ombrelle",
  "IMG_4532.JPEG": "mariee-danse-soiree",
  "IMG_4533.JPEG": "mariee-coffret",
  "IMG_0749.JPG.jpeg": "preparatifs-mariee-amies",
  "IMG_0776.JPG.jpeg": "preparatifs-demoiselles-satin",
  "IMG_0781.JPG.jpeg": "preparatifs-mariee-entouree",
  "IMG_3751.JPG.jpeg": "matinee-mariee-lunettes",
  "IMG_3752.JPG.jpeg": "matinee-mariee-ballons",
  "IMG_3757.JPG.jpeg": "matinee-mariee-panorama",
  "IMG_3758.JPG.jpeg": "matinee-mariee-journal",
  "IMG_4529.JPEG": "mariee-cortege-blanc",
  // Beauté
  "IMG_0748.JPG.jpeg": "beaute-maquillage-mariee",
  "IMG_1998.JPG.jpeg": "beaute-maquillage-sourire",
  "IMG_9961.JPG.jpeg": "beaute-regard",
  "IMG_1086.JPG.jpeg": "beaute-clair-obscur",
  // Portraits
  "IMG_0785.JPG.jpeg": "portrait-tenue-rouge",
  "IMG_1992.JPG.jpeg": "portrait-robe-dentelle",
  "IMG_2001.JPG.jpeg": "portrait-noir-et-blanc",
  // Photographie professionnelle
  "IMG_0783.JPG.jpeg": "portrait-pro-fauteuil",
  "IMG_7689.JPG.jpeg": "portrait-pro-studio",
  // Shooting (maternité & couple)
  "IMG_0217.JPG.jpeg": "grossesse-chapeau",
  "IMG_0232.JPG.jpeg": "grossesse-studio",
  "IMG_2948.JPG.jpeg": "grossesse-voile-noir",
  "IMG_2956.JPG.jpeg": "grossesse-drape-bleu",
  "IMG_3700.JPG.jpeg": "grossesse-rose",
  "IMG_8032.JPG.jpeg": "grossesse-couple",
  "IMG_9657.JPG.jpeg": "grossesse-drape-bronze",
  "IMG_1995.JPG.jpeg": "couple-dentelle",
  "IMG_9183.PNG": "couple-ours-rouge",
  "IMG_9187.JPG.jpeg": "couple-bougies",
  "IMG_9188.JPG.jpeg": "couple-rouge-blanc",
  "IMG_9190.JPG.jpeg": "couple-fleurs-rouges",
  // Événements
  "IMG_2582.JPG.jpeg": "anniversaire-glamour",
  "IMG_2603.JPG.jpeg": "evenement-mom-dad",
  "IMG_3728.JPG.jpeg": "anniversaire-5-ans",
  "IMG_8012.JPG.jpeg": "anniversaire-garcon",

  // ——— Dossier /pro (ajout du 01/12/2026) ———
  // Mariages
  "pro/IMG_3150.JPG.jpeg": "mariage-traditionnel-couple-jardin",
  "pro/IMG_4980.JPG.jpeg": "mariee-robe-tulle-piscine",
  "pro/IMG_4986.JPG.jpeg": "mariee-robe-tulle-voiture",
  "pro/IMG_4988.JPG.jpeg": "marie-preparatifs-fenetre",
  "pro/IMG_5002.JPG.jpeg": "mariee-tenue-verte-traditionnelle",
  "pro/IMG_5008.JPG.jpeg": "maries-baiser-traditionnel",
  "pro/IMG_5013.JPG.jpeg": "maries-echange-alliances-traditionnel",
  "pro/IMG_5041.JPG.jpeg": "maries-benediction-traditionnelle",
  "pro/IMG_6720.JPG.jpeg": "demoiselles-honneur-coffrets",
  "pro/IMG_6742.JPG.jpeg": "garcons-honneur-marie",
  "pro/IMG_6754.JPG.jpeg": "garcons-honneur-groupe",
  // Shooting
  "pro/IMG_4308.JPG.jpeg": "couple-pagne-dore-tendresse",
  "pro/IMG_4310.JPG.jpeg": "couple-pagne-dore-assis",
  "pro/IMG_4313.JPG.jpeg": "couple-uniformes-blancs",
  "pro/IMG_4348.JPG.jpeg": "couple-ndop-bleu-pied",
  "pro/IMG_4349.JPG.jpeg": "couple-ndop-bleu-complicite",
  "pro/IMG_4351.JPG.jpeg": "couple-ndop-bleu-assis",
  "pro/IMG_4352.JPG.jpeg": "couple-ndop-bleu-enlaces",
  "pro/IMG_8853.JPG.jpeg": "grossesse-couronne-doree",
  // Événements
  "pro/IMG_4360.JPG.jpeg": "evjf-decor-bride-to-be",
  "pro/IMG_4453.JPG.jpeg": "evjf-groupe-peignoirs",
  "pro/IMG_4459.JPG.jpeg": "evjf-groupe-lunettes",
  "pro/IMG_4460.JPG.jpeg": "evjf-groupe-sourires",
  "pro/IMG_4465.JPG.jpeg": "evjf-groupe-cadeaux",
  "pro/IMG_4474.JPG.jpeg": "evjf-groupe-ballons",
  // Beauté & mode
  "pro/IMG_4079.JPG.jpeg": "mode-robe-noire-bouquet",
  "pro/IMG_4087.JPG.jpeg": "mode-costume-blanc-chapeau",
  "pro/IMG_4290.JPG.jpeg": "mode-tenue-orange",
  // Portraits
  "pro/IMG_3900.JPG.jpeg": "portrait-blazer-blanc",

  // ——— Dossier /jeu (ajout du 01/12/2026) — IMG_0731 = doublon de image/IMG_0731 ———
  "jeu/IMG_0727.JPG.jpeg": "maries-cortege-eclats-rire",
  "jeu/IMG_0757.JPG.jpeg": "mariee-peignoir-plumes",
  "jeu/IMG_0758.JPG.jpeg": "mariee-boucle-oreille-noir-blanc",
  "jeu/IMG_0760.JPG.jpeg": "details-alliances-faire-part",
  "jeu/IMG_0761.JPG.jpeg": "alliances-faire-part-gros-plan",
  "jeu/IMG_0767.JPG.jpeg": "mariee-bouquet-roses-blanches",
  "jeu/IMG_0602.JPG.jpeg": "portrait-streetwear-fond-bleu",
  "jeu/IMG_1421.JPG.jpeg": "portrait-tenue-rouge-fond-rouge",
  "jeu/IMG_4355.JPG.jpeg": "grossesse-silhouette-lumineuse",
  "jeu/IMG_4477.JPG.jpeg": "evjf-groupe-canape",

  // ——— Dossier /roi (ajout du 01/12/2026) : diaporama de l’accueil ———
  // Copies « (1) » identiques ignorées.
  "roi/IMG_5040.PNG": "matinee-mariee-amies-lit",
  "roi/IMG_5047.PNG": "future-mariee-bouquet-masque",
  "roi/IMG_5049.PNG": "future-mariee-roses-jaunes-bouquet",
  "roi/IMG_5050.PNG": "future-mariee-roses-jaunes-sourire",
  "roi/IMG_5051.PNG": "future-mariee-robe-blanche-pied",
  "roi/IMG_5053.PNG": "future-mariee-couloir",
  "roi/IMG_5041.PNG": "matinee-mariee-montage-duo",
  "roi/IMG_5042.PNG": "matinee-mariee-montage-amies",
  "roi/IMG_5043.PNG": "matinee-mariee-montage-portraits",
  "roi/IMG_5044.PNG": "matinee-mariee-montage-rires",
  "roi/IMG_5045.PNG": "matinee-mariee-montage-mosaique",
  "roi/IMG_5048.PNG": "future-mariee-bouquet-mur-fleurs",
  "roi/IMG_5054.PNG": "future-mariee-couloir-pose",
};

function ensure(dir) {
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });
}

async function photos() {
  ensure(path.join(OUT, "photos"));
  for (const [src, slug] of Object.entries(PHOTOS)) {
    // Clé « dossier/fichier » (ex. pro/IMG_1.jpeg) ou simple nom de fichier du dossier /image.
    const rel = src.includes("/") ? src : `image/${src}`;
    const input = path.join(ROOT, rel);
    if (!existsSync(input)) {
      console.warn(`! introuvable : ${rel}`);
      continue;
    }
    const out = path.join(OUT, "photos", `${slug}.jpg`);
    // Déjà à jour : on ne retraite pas (accélère l’ajout de nouvelles photos).
    if (existsSync(out) && statSync(out).mtimeMs >= statSync(input).mtimeMs) continue;
    const info = await sharp(input)
      .rotate()
      .resize({ width: MAX, height: MAX, fit: "inside", withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true, progressive: true })
      .toFile(out);
    console.log(`✓ ${slug}.jpg ${info.width}x${info.height}`);
  }
}

async function logo() {
  const dir = path.join(ROOT, "logo");
  const file = readdirSync(dir).find((f) => /\.(jpe?g|png|webp)$/i.test(f));
  if (!file) return console.warn("! aucun logo trouvé dans /logo");
  ensure(path.join(OUT, "brand"));
  const input = path.join(dir, file);

  // Le logo n’est ni redessiné ni recoloré : on retire seulement la marge vide.
  // « logo-alpha » = marque seule (en-tête) ; « logo-full-alpha » = avec la ligne
  // de contact (pied de page).
  const { hasAlpha } = await sharp(input).metadata();
  for (const [name, h] of [["logo-alpha.png", 640], ["logo-full-alpha.png", 770]]) {
    const crop = sharp(input)
      .extract({ left: 660, top: 820, width: 2310, height: h })
      .resize({ width: name.startsWith("logo-full") ? 1200 : 900 });

    if (hasAlpha) {
      // Logo fourni avec fond transparent (PNG) : utilisé tel quel.
      await crop.png({ compressionLevel: 9 }).toFile(path.join(OUT, "brand", name));
      continue;
    }

    // Logo sur fond noir (JPG) : transparence obtenue mathématiquement (« unscreen ») :
    // alpha = luminosité max, couleur = couleur / alpha. Superposé sur du noir,
    // le résultat est identique au pixel près au logo original.
    const { data, info } = await crop.removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const out = Buffer.alloc(info.width * info.height * 4);
    for (let i = 0, j = 0; i < data.length; i += 3, j += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const a = Math.max(r, g, b);
      const k = a ? 255 / a : 0;
      out[j] = Math.min(255, Math.round(r * k));
      out[j + 1] = Math.min(255, Math.round(g * k));
      out[j + 2] = Math.min(255, Math.round(b * k));
      out[j + 3] = a < 12 ? 0 : a; // le noir pur du fond devient transparent
    }
    await sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } })
      .png({ compressionLevel: 9 })
      .toFile(path.join(OUT, "brand", name));
  }
  // Icône (logo complet centré sur fond noir carré).
  const mark = await sharp(input)
    .extract({ left: 660, top: 820, width: 2310, height: 640 })
    .resize({ width: 480 })
    .png()
    .toBuffer();
  await sharp({ create: { width: 512, height: 512, channels: 3, background: "#000" } })
    .composite([{ input: mark, gravity: "centre" }])
    .png()
    .toFile(path.join(ROOT, "src/app/icon.png"));
  await sharp({ create: { width: 180, height: 180, channels: 3, background: "#000" } })
    .composite([{ input: await sharp(mark).resize({ width: 168 }).toBuffer(), gravity: "centre" }])
    .png()
    .toFile(path.join(ROOT, "src/app/apple-icon.png"));
  console.log("✓ logo");
}

async function ceo() {
  const dir = path.join(ROOT, "PDG");
  if (!existsSync(dir)) {
    console.warn("! dossier /PDG absent : la section du dirigeant s'affichera sans photo.");
    return;
  }
  const file = readdirSync(dir).find((f) => /\.(jpe?g|png|webp|heic)$/i.test(f));
  if (!file) return console.warn("! aucune photo trouvée dans /PDG");
  ensure(path.join(OUT, "ceo"));
  await sharp(path.join(dir, file))
    .rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(path.join(OUT, "ceo/pdg.jpg"));
  console.log("✓ photo du dirigeant -> src/assets/ceo/pdg.jpg (activez-la dans src/data/site.ts)");
}

async function openGraph() {
  ensure(path.join(ROOT, "public"));
  await sharp(path.join(ROOT, "image/IMG_0386.JPG.jpeg"))
    .rotate()
    .resize({ width: 1200, height: 630, fit: "cover", position: "attention" })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(path.join(ROOT, "public/og-image.jpg"));
  console.log("✓ public/og-image.jpg");
}

ensure(path.join(ROOT, "src/app"));
await photos();
await logo();
await ceo();
await openGraph();
