import { z } from "zod";

/** Schéma partagé client / serveur pour le formulaire de contact. */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Indiquez votre nom (2 caractères minimum).")
    .max(80, "Le nom est trop long."),
  email: z
    .string()
    .trim()
    .email("Indiquez une adresse e-mail valide."),
  company: z
    .string()
    .trim()
    .max(80, "Le nom d’entreprise est trop long.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Votre message doit contenir au moins 10 caractères.")
    .max(2000, "Le message est trop long."),
  // Champ leurre anti-spam : doit rester vide.
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactInput = z.infer<typeof contactSchema>;
