"use client";

import { useState } from "react";
import { Reveal } from "@/components/reveal";

const items = [
  {
    question: "Lumen remplace-t-il notre outil de projet ?",
    answer:
      "Non. Lumen se place au-dessus : il lit l’avancement, la charge et les objectifs pour aider le manager à décider. Vos outils d’exécution restent en place.",
  },
  {
    question: "Combien de temps pour démarrer ?",
    answer:
      "La plupart des équipes invitent leurs membres et posent leurs premiers objectifs en moins de dix minutes. Aucune carte bancaire n’est demandée pour l’essai.",
  },
  {
    question: "Les données sont-elles hébergées en Europe ?",
    answer:
      "Oui. L’hébergement et les sauvegardes sont situés dans l’Union européenne, avec chiffrement en transit et au repos.",
  },
  {
    question: "Peut-on changer de plan en cours de route ?",
    answer:
      "Oui. Vous pouvez passer d’Essentiel à Équipe à tout moment. Le plan Maison se construit avec notre équipe, selon vos contraintes SSO et conformité.",
  },
  {
    question: "Proposez-vous un accompagnement ?",
    answer:
      "Le plan Équipe inclut un onboarding guidé. Maison ajoute un interlocuteur dédié et des ateliers avec vos managers.",
  },
];

/** FAQ en accordéon accessible. */
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-gold-deep">FAQ</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Questions fréquentes
          </h2>
        </Reveal>

        <div className="mt-10 divide-y divide-ivory-200 rounded-3xl border border-ivory-200 bg-white shadow-card">
          {items.map((item, index) => {
            const open = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={item.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left text-base font-medium text-navy transition hover:bg-ivory-50"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    {item.question}
                    <span
                      aria-hidden
                      className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border border-ivory-200 text-lg transition ${
                        open ? "rotate-45 bg-navy text-ivory-50" : "bg-ivory-50"
                      }`}
                    >
                      +
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!open}
                  className="px-5 pb-5 text-sm leading-relaxed text-ink-muted"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
