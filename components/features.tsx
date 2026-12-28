import { Reveal } from "@/components/reveal";

const features = [
  {
    title: "Vue d’ensemble",
    text: "Un seul écran pour la santé de l’équipe : avancement, risques et décisions en attente.",
    className: "md:col-span-2",
    icon: "grid",
  },
  {
    title: "Charge réelle",
    text: "Visualisez la saturation avant qu’elle ne devienne un départ ou un retard.",
    className: "",
    icon: "bars",
  },
  {
    title: "Objectifs vivants",
    text: "Reliez chaque initiative à un résultat mesurable, sans tableur parallèle.",
    className: "",
    icon: "target",
  },
  {
    title: "Rituels légers",
    text: "Préparez le point hebdo en deux minutes, avec le contexte déjà rassemblé.",
    className: "md:col-span-2",
    icon: "calendar",
  },
  {
    title: "Alertes justes",
    text: "Lumen ne crie pas. Il signale uniquement ce qui mérite votre attention.",
    className: "md:col-span-2",
    icon: "bell",
  },
  {
    title: "Rapports prêts",
    text: "Partagez un état clair avec la direction, sans reconstruire les chiffres.",
    className: "",
    icon: "report",
  },
] as const;

function FeatureIcon({ name }: { name: (typeof features)[number]["icon"] }) {
  const common = "h-5 w-5 text-navy";

  switch (name) {
    case "grid":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
          <rect x="3" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <rect x="13" y="3" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <rect x="3" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <rect x="13" y="13" width="8" height="8" rx="2" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "bars":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
          <path d="M5 19V10M12 19V5M19 19v-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "target":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
          <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M8 3v4M16 3v4M4 10h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "bell":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
          <path d="M6 16h12l-1.2-2.2a6 6 0 0 1-.8-3V10a4 4 0 1 0-8 0v.8c0 1.07-.27 2.12-.8 3L6 16Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 18a2 2 0 0 0 4 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "report":
      return (
        <svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
          <path d="M7 4h7l5 5v11a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z" stroke="currentColor" strokeWidth="1.6" />
          <path d="M14 4v5h5M8 13h8M8 17h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

/** Grille Bento des fonctionnalités. */
export function Features() {
  return (
    <section id="fonctionnalites" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-gold-deep">Fonctionnalités</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Tout le pilotage, sans la lourdeur d’un ERP.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {features.map((feature, index) => (
            <Reveal key={feature.title} delay={index * 0.05} className={feature.className}>
              <article className="h-full rounded-3xl border border-ivory-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                <div className="mb-4 grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-gold-glow to-ivory-100 ring-1 ring-gold/20">
                  <FeatureIcon name={feature.icon} />
                </div>
                <h3 className="text-lg font-semibold text-navy">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{feature.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
