/** Métadonnées et contenus partagés de la marque Lumen. */

export const siteConfig = {
  name: "Lumen",
  title: "Lumen — Pilotage d’équipe, en toute clarté",
  description:
    "Lumen est l’outil SaaS premium pour piloter objectifs, charge et décisions d’équipe. Un tableau de bord clair, pensé pour les managers exigeants.",
  locale: "fr_FR",
  twitter: "@lumen",
} as const;

export function getSiteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";
}

export const navLinks = [
  { href: "#fonctionnalites", label: "Fonctionnalités" },
  { href: "#temoignages", label: "Témoignages" },
  { href: "#tarifs", label: "Tarifs" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
] as const;
