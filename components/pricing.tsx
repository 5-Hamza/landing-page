import { Reveal } from "@/components/reveal";
import { SiteLink } from "@/components/site-link";

const plans = [
  {
    name: "Essentiel",
    price: "29 €",
    period: "/ mois",
    description: "Pour une équipe qui veut enfin un cap commun.",
    features: ["Jusqu’à 8 personnes", "Objectifs et rituels", "Support e-mail"],
    cta: "Commencer",
    featured: false,
  },
  {
    name: "Équipe",
    price: "79 €",
    period: "/ mois",
    description: "Le plan le plus choisi par les managers en croissance.",
    features: [
      "Jusqu’à 30 personnes",
      "Charge, alertes et rapports",
      "Intégrations Slack et Notion",
      "Support prioritaire",
    ],
    cta: "Essayer Équipe",
    featured: true,
  },
  {
    name: "Maison",
    price: "Sur devis",
    period: "",
    description: "Pour les organisations multi-équipes et les exigences SSO.",
    features: ["Utilisateurs illimités", "SSO et journaux d’audit", "Accompagnement dédié"],
    cta: "Parler à l’équipe",
    featured: false,
  },
];

/** Tableau de prix à trois offres, plan populaire mis en avant. */
export function Pricing() {
  return (
    <section id="tarifs" className="scroll-mt-24 bg-white/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-gold-deep">Tarifs</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Un prix clair, comme le reste.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delay={index * 0.08}>
              <article
                className={`flex h-full flex-col rounded-3xl border p-7 shadow-card transition hover:-translate-y-1 ${
                  plan.featured
                    ? "border-gold/40 bg-navy text-ivory-50 shadow-glow"
                    : "border-ivory-200 bg-ivory-50 text-ink"
                }`}
              >
                {plan.featured ? (
                  <p className="mb-4 inline-flex w-fit rounded-full bg-gold px-3 py-1 text-xs font-semibold uppercase tracking-wide text-navy">
                    Populaire
                  </p>
                ) : (
                  <p className="mb-4 text-xs font-semibold uppercase tracking-wide text-ink-faint">
                    {plan.name}
                  </p>
                )}
                {plan.featured ? (
                  <h3 className="text-xl font-semibold">{plan.name}</h3>
                ) : (
                  <h3 className="sr-only">{plan.name}</h3>
                )}
                <p className="mt-3 flex items-end gap-1">
                  <span className="text-4xl font-semibold tracking-tight">{plan.price}</span>
                  {plan.period ? (
                    <span className={plan.featured ? "text-gold-light" : "text-ink-muted"}>
                      {plan.period}
                    </span>
                  ) : null}
                </p>
                <p className={`mt-3 text-sm ${plan.featured ? "text-ivory-200" : "text-ink-muted"}`}>
                  {plan.description}
                </p>
                <ul className="mt-6 flex-1 space-y-2 text-sm">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <span aria-hidden className={plan.featured ? "text-gold-light" : "text-gold-deep"}>
                        ✓
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <SiteLink
                  href="#contact"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-medium transition hover:-translate-y-0.5 ${
                    plan.featured
                      ? "bg-gold text-navy hover:bg-gold-light"
                      : "bg-navy text-ivory-50 hover:bg-navy-deep"
                  }`}
                >
                  {plan.cta}
                </SiteLink>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
