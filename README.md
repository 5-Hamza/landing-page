# Lumen — landing page

Landing page premium, en français, pour **Lumen**, un outil SaaS fictif de pilotage d’équipe. Conçue pour la conversion : hero clair, preuve sociale, fonctionnalités en Bento Grid, tarifs, FAQ et formulaire de contact.

## Stack

- Next.js 16.5.2 (App Router), React 19.3.0 et TypeScript strict
- Tailwind CSS et Framer Motion
- `next/image` et `next/font` (Geist)
- Validation Zod + React Hook Form
- Envoi d’e-mail via [Resend](https://resend.com) (`POST /api/contact`)
- SEO : métadonnées, Open Graph, Twitter Cards, `sitemap.xml`, `robots.txt`

## Prérequis

- Node.js 20.9 ou plus récent (requis par Next.js 16)
- Un compte Resend et un domaine (ou adresse) d’expédition vérifié

## Installation

```bash
npm install
cp .env.example .env.local
```

Renseignez ensuite `.env.local` :

| Variable | Rôle |
| --- | --- |
| `RESEND_API_KEY` | Clé API Resend (côté serveur uniquement) |
| `CONTACT_TO_EMAIL` | Adresse qui reçoit les messages du formulaire |
| `CONTACT_FROM_EMAIL` | Expéditeur vérifié dans Resend, par ex. `Lumen <noreply@votre-domaine.fr>` |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site, utilisée pour le SEO, Open Graph et le sitemap |

Ne commitez jamais `.env.local`. Aucune clé n’est écrite en dur dans le code.

## Développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000).

Sans les variables Resend, le formulaire se valide quand même côté client ; l’API répond alors `503` avec un message d’erreur lisible.

## Build de production

```bash
npm run build
npm start
```

## Déploiement sur Vercel

1. Poussez ce dépôt sur GitHub, GitLab ou Bitbucket.
2. Importez le projet dans [Vercel](https://vercel.com/new). Le framework Next.js est détecté automatiquement.
3. Dans **Settings → Environment Variables**, ajoutez les quatre variables de `.env.example` pour les environnements Production, Preview et Development :
   - `RESEND_API_KEY`
   - `CONTACT_TO_EMAIL`
   - `CONTACT_FROM_EMAIL`
   - `NEXT_PUBLIC_SITE_URL` (URL finale, par ex. `https://lumen.exemple.fr`)
4. Dans Resend, vérifiez le domaine d’expédition et autorisez l’adresse `CONTACT_FROM_EMAIL`.
5. Lancez le déploiement. Vercel exécute `npm run build` puis sert l’application.
6. Après le premier déploiement, vérifiez :
   - la page d’accueil
   - `/sitemap.xml` et `/robots.txt`
   - l’envoi réel du formulaire de contact

Les préversions Vercel héritent des variables Preview. Pensez à y renseigner `NEXT_PUBLIC_SITE_URL` si vous voulez des métadonnées Open Graph correctes hors production.

## Structure utile

- `app/page.tsx` — composition de la landing, sections sous la ligne de flottaison en `dynamic()`
- `app/api/contact/route.ts` — route API Resend
- `components/` — navbar, hero, preuve sociale, Bento, tarifs, FAQ, formulaire, footer
- `lib/contact-schema.ts` — schéma Zod partagé client / serveur

## Accessibilité et performance

- Navigation clavier, labels de formulaire, accordéon FAQ avec `aria-expanded`
- Animations au scroll via Framer Motion, désactivées si `prefers-reduced-motion`
- Images `next/image`, police Geist en `display: swap`
- Liens internes via `next/link` avec `prefetch="navigation"` (API réelle de Next.js 16.5.2)
- Objectif Lighthouse : scores supérieurs à 95 sur une build de production
