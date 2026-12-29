"use client";

import { useEffect, useState } from "react";
import { SiteLink } from "@/components/site-link";
import { navLinks } from "@/lib/site";

/** Barre de navigation sticky, avec menu mobile et CTA. */
export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-soft" : ""
      }`}
    >
      <div className="border-b border-ivory-200/80 bg-ivory-50/85 backdrop-blur-md">
        <nav
          className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6"
          aria-label="Navigation principale"
        >
          <SiteLink href="#haut" className="flex items-center gap-2 font-semibold tracking-tight text-navy">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy text-gold-light" aria-hidden>
              <span className="h-3 w-3 rounded-full bg-gold" />
            </span>
            Lumen
          </SiteLink>

          <ul className="hidden items-center gap-7 text-sm text-ink-muted md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <SiteLink href={link.href} className="transition-colors hover:text-navy">
                  {link.label}
                </SiteLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <SiteLink
              href="#contact"
              className="hidden rounded-full bg-navy px-4 py-2 text-sm font-medium text-ivory-50 shadow-card transition hover:-translate-y-0.5 hover:bg-navy-deep hover:shadow-glow sm:inline-flex"
            >
              Essayer Lumen
            </SiteLink>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory-200 bg-white text-navy md:hidden"
              aria-expanded={open}
              aria-controls="menu-mobile"
              onClick={() => setOpen((value) => !value)}
            >
              <span className="sr-only">{open ? "Fermer le menu" : "Ouvrir le menu"}</span>
              <span aria-hidden className="flex flex-col gap-1.5">
                <span className={`block h-0.5 w-4 bg-navy transition ${open ? "translate-y-2 rotate-45" : ""}`} />
                <span className={`block h-0.5 w-4 bg-navy transition ${open ? "opacity-0" : ""}`} />
                <span className={`block h-0.5 w-4 bg-navy transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </nav>
      </div>

      {open ? (
        <div
          id="menu-mobile"
          className="border-b border-ivory-200 bg-ivory-50 px-4 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-3 text-base text-navy">
            {navLinks.map((link) => (
              <li key={link.href}>
                <SiteLink href={link.href} onClick={() => setOpen(false)} className="block py-1">
                  {link.label}
                </SiteLink>
              </li>
            ))}
          </ul>
          <SiteLink
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-navy px-4 py-3 text-sm font-medium text-ivory-50"
          >
            Essayer Lumen
          </SiteLink>
        </div>
      ) : null}
    </header>
  );
}
