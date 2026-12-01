import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80svh] items-center bg-ink pt-24">
      <div className="container-x text-center">
        <p className="eyebrow text-flame">Erreur 404</p>
        <h1 className="display mt-6 text-5xl text-paper sm:text-7xl">
          Cette image <em className="text-flame">n’existe pas.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-paper/60">La page que vous cherchez a peut-être été déplacée.</p>
        <div className="mt-10 flex justify-center gap-3">
          <Button href="/">Retour à l’accueil</Button>
          <Button href="/galerie" variant="outline">Voir la galerie</Button>
        </div>
      </div>
    </section>
  );
}
