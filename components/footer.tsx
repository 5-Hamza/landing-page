import { SiteLink } from "@/components/site-link";
import { navLinks } from "@/lib/site";

/** Pied de page complet. */
export function Footer() {
  return (
    <footer className="border-t border-ivory-200 bg-navy text-ivory-100">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="flex items-center gap-2 text-lg font-semibold text-ivory-50">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-gold/20" aria-hidden>
              <span className="h-3 w-3 rounded-full bg-gold" />
            </span>
            Lumen
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory-200">
            L’outil de pilotage d’équipe pour les managers qui préfèrent la clarté
            au bruit. Conçu en France, hébergé en Europe.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold text-ivory-50">Produit</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory-200">
            {navLinks.map((link) => (
              <li key={link.href}>
                <SiteLink href={link.href} className="transition hover:text-gold-light">
                  {link.label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-ivory-50">Légal</p>
          <ul className="mt-4 space-y-2 text-sm text-ivory-200">
            <li>
              <SiteLink href="#contact" className="transition hover:text-gold-light">
                Mentions légales
              </SiteLink>
            </li>
            <li>
              <SiteLink href="#contact" className="transition hover:text-gold-light">
                Confidentialité
              </SiteLink>
            </li>
            <li>
              <SiteLink href="#contact" className="transition hover:text-gold-light">
                CGU
              </SiteLink>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-ivory-200 sm:px-6">
          © {new Date().getFullYear()} Lumen. Tous droits réservés.
        </p>
      </div>
    </footer>
  );
}
