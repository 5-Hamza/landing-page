import Image from "next/image";
import { SiteLink } from "@/components/site-link";

/** Hero au-dessus de la ligne de flottaison : pas de lazy-load, image prioritaire. */
export function Hero() {
  return (
    <section id="haut" className="relative overflow-hidden bg-hero-glow">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24">
        <div>
          <p className="mb-4 inline-flex rounded-full border border-gold/30 bg-white/70 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-navy">
            Pilotage d’équipe premium
          </p>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-navy sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
            Voyez clair. Décidez vite. Faites avancer l’équipe.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-muted">
            Lumen réunit objectifs, charge de travail et décisions dans un tableau
            de bord unique — pour que chaque manager avance sans bruit, sans tableur,
            sans réunion de trop.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <SiteLink
              href="#contact"
              className="inline-flex items-center justify-center rounded-full bg-navy px-6 py-3 text-sm font-medium text-ivory-50 shadow-card transition hover:-translate-y-0.5 hover:bg-navy-deep hover:shadow-glow"
            >
              Démarrer l’essai gratuit
            </SiteLink>
            <SiteLink
              href="#tarifs"
              className="inline-flex items-center justify-center rounded-full border border-ivory-200 bg-white px-6 py-3 text-sm font-medium text-navy transition hover:-translate-y-0.5 hover:border-gold/50 hover:shadow-card"
            >
              Voir les tarifs
            </SiteLink>
          </div>
          <p className="mt-4 text-sm text-ink-faint">
            14 jours d’essai · Sans carte bancaire · Mise en place en 10 minutes
          </p>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-gold/20 blur-3xl" aria-hidden />
          <div className="relative overflow-hidden rounded-[1.6rem] shadow-soft ring-1 ring-ivory-200">
            <Image
              src="/hero-dashboard.svg"
              alt="Aperçu du tableau de bord Lumen : charge d’équipe, objectifs et indicateurs"
              width={720}
              height={480}
              priority
              unoptimized
              className="h-auto w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
