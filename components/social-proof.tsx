import Image from "next/image";
import { Reveal } from "@/components/reveal";

const logos = [
  { src: "/logos/atelier-nord.svg", alt: "Atelier Nord", width: 160 },
  { src: "/logos/helios.svg", alt: "Maison Helios", width: 150 },
  { src: "/logos/cobalt.svg", alt: "Cobalt et Cie", width: 150 },
  { src: "/logos/rivage.svg", alt: "Rivage", width: 120 },
  { src: "/logos/nebula.svg", alt: "Nébula", width: 120 },
  { src: "/logos/oree.svg", alt: "Orée", width: 110 },
];

const testimonials = [
  {
    quote:
      "Lumen a remplacé trois outils et le rituel du lundi. On voit enfin qui est saturé avant que ça casse.",
    name: "Camille Morel",
    role: "Directrice des opérations, Atelier Nord",
    avatar: "/avatars/camille.svg",
  },
  {
    quote:
      "Les objectifs ne vivent plus dans un slide oublié. Chaque équipe sait ce qui compte cette semaine.",
    name: "Julien Hart",
    role: "CEO, Maison Helios",
    avatar: "/avatars/julien.svg",
  },
  {
    quote:
      "Le ton est calme, les alertes sont justes. C’est rare dans un outil de pilotage.",
    name: "Amina Benali",
    role: "Head of People, Nébula",
    avatar: "/avatars/amina.svg",
  },
];

/** Logos clients et témoignages. */
export function SocialProof() {
  return (
    <section id="temoignages" className="scroll-mt-24 border-y border-ivory-200 bg-white/60 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Reveal>
          <p className="text-center text-sm font-medium uppercase tracking-[0.16em] text-ink-faint">
            Ils pilotent déjà avec Lumen
          </p>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6 opacity-80">
            {logos.map((logo) => (
              <li key={logo.src}>
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={32}
                  unoptimized
                  className="h-8 w-auto"
                />
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.08}>
              <figure className="flex h-full flex-col rounded-3xl border border-ivory-200 bg-ivory-50 p-6 shadow-card transition hover:-translate-y-1 hover:shadow-soft">
                <blockquote className="flex-1 text-[15px] leading-relaxed text-ink">
                  « {item.quote} »
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <Image
                    src={item.avatar}
                    alt={`Portrait de ${item.name}`}
                    width={44}
                    height={44}
                    unoptimized
                    className="h-11 w-11 rounded-full"
                  />
                  <div>
                    <p className="text-sm font-medium text-navy">{item.name}</p>
                    <p className="text-xs text-ink-muted">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
