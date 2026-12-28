"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { forwardRef, useState, type InputHTMLAttributes } from "react";
import { useForm } from "react-hook-form";
import { contactSchema, type ContactInput } from "@/lib/contact-schema";

type Status = "idle" | "loading" | "success" | "error";

/** Formulaire de contact validé côté client, envoyé à /api/contact. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      company: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = handleSubmit(async (values) => {
    setStatus("loading");
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const payload = (await response.json()) as { error?: string };

      if (!response.ok) {
        setStatus("error");
        setServerError(payload.error ?? "L’envoi a échoué. Réessayez dans un instant.");
        return;
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
      setServerError("Impossible de joindre le serveur. Vérifiez votre connexion.");
    }
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field
          id="name"
          label="Nom"
          error={errors.name?.message}
          autoComplete="name"
          {...register("name")}
        />
        <Field
          id="email"
          label="E-mail"
          type="email"
          error={errors.email?.message}
          autoComplete="email"
          {...register("email")}
        />
      </div>

      <Field
        id="company"
        label="Entreprise (optionnel)"
        error={errors.company?.message}
        autoComplete="organization"
        {...register("company")}
      />

      <div>
        <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-navy">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          className="w-full rounded-2xl border border-ivory-200 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          {...register("message")}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-sm text-red-700" role="alert">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      {/* Champ leurre : masqué visuellement, ignoré par les humains. */}
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Site web</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center rounded-full bg-navy px-5 py-3 text-sm font-medium text-ivory-50 shadow-card transition hover:-translate-y-0.5 hover:bg-navy-deep disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "loading" ? "Envoi en cours…" : "Envoyer le message"}
      </button>

      {status === "success" ? (
        <p className="text-sm text-emerald-800" role="status">
          Merci. Votre message a bien été envoyé.
        </p>
      ) : null}
      {status === "error" && serverError ? (
        <p className="text-sm text-red-700" role="alert">
          {serverError}
        </p>
      ) : null}
    </form>
  );
}

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  id: string;
  label: string;
  error?: string;
};

/** forwardRef est requis : register() de React Hook Form transmet une ref. */
const Field = forwardRef<HTMLInputElement, FieldProps>(function Field(
  { id, label, error, ...props },
  ref,
) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-navy">
        {label}
      </label>
      <input
        id={id}
        ref={ref}
        className="w-full rounded-2xl border border-ivory-200 bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
});
