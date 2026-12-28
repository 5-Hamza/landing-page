import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";

/** Section contact avec le formulaire branché sur Resend. */
export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 bg-white/70 py-16 sm:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <p className="text-sm font-medium uppercase tracking-[0.16em] text-gold-deep">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
            Parlons de votre équipe.
          </h2>
          <p className="mt-4 max-w-md text-ink-muted">
            Une question sur l’essai, le plan Maison ou une migration ? Écrivez-nous.
            Nous répondons sous un jour ouvré.
          </p>
          <dl className="mt-8 space-y-3 text-sm text-ink-muted">
            <div>
              <dt className="font-medium text-navy">E-mail</dt>
              <dd>hello@lumen.example</dd>
            </div>
            <div>
              <dt className="font-medium text-navy">Horaires</dt>
              <dd>Lundi – vendredi, 9 h – 18 h (heure de Paris)</dd>
            </div>
          </dl>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="rounded-3xl border border-ivory-200 bg-ivory-50 p-6 shadow-card sm:p-8">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
