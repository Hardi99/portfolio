# Stack technique

Choix faits pour répondre aux user stories de [USER_STORIES.md](USER_STORIES.md).

## Vue d'ensemble

| Besoin | Choix | Story |
|---|---|---|
| Framework | **Next.js** (App Router) + **TypeScript** | toutes |
| Style | **Tailwind CSS** + composants **shadcn/ui** | US-06 |
| Thème sombre | Sombre par défaut, bascule avec **next-themes** | préférence |
| Contenu (projets, parcours, événements) | Fichiers **TypeScript** typés + **MDX** pour le détail des projets | US-01 à US-04 |
| Filtrage des projets | État React + paramètres d'URL (**nuqs**), animation **Motion** | US-01, US-02 |
| Effet machine à écrire | **Typed.js** (désactivé si `prefers-reduced-motion`) | préférence |
| Galerie photo | **next/image** + **yet-another-react-lightbox** | US-04 |
| Formulaire de contact | Server Action + validation **Zod** + envoi par **Resend** + honeypot | US-05 |
| SEO | Metadata API de Next.js, `sitemap.ts`, `robots.ts`, JSON-LD `Person` | US-07 |
| Aperçus de partage | `opengraph-image.tsx` : une image générée par page projet | US-08 |
| Hébergement | **Vercel** (offre gratuite) + nom de domaine perso | US-07 |
| Outils | **pnpm**, ESLint, Prettier | — |

## Pourquoi ces choix

### Next.js plutôt qu'Astro ou React seul

- **React seul (comme le site actuel)** : le contenu est généré dans le navigateur, donc mal lu par Google. C'est le principal défaut à corriger.
- **Astro** serait un très bon choix pour un site vitrine. Mais Next.js est plus parlant pour un recruteur qui cherche un profil React, et il gère le formulaire de contact (Server Actions) et les images de partage sans outil supplémentaire.
- Les pages sont **générées à l'avance** (statiques) : rapides et entièrement lisibles par Google.

### Pas d'Isotope

Isotope dépend de jQuery et sa licence commerciale est payante. Le filtrage se fait avec un simple état React. Motion (`layout` + `AnimatePresence`) donne la même animation de réorganisation des cartes. Le filtre actif est stocké dans l'URL (`?tech=react&type=library`), ce qui permet de partager une vue filtrée.

### Le contenu dans des fichiers, pas en base de données

Il y a quelques dizaines de projets et d'événements, modifiés rarement. Des fichiers dans le dépôt suffisent :

```
src/content/
  types.ts           types partagés (Project, TimelineEntry, TechEvent)
  projects.ts        liste des projets : titre, type, technos, liens, image
  projects/<slug>.mdx  texte détaillé de chaque projet (page /projets/<slug>)
  timeline.ts        formation + expériences
  events.ts          événements tech + photos
```

Les infos d'un projet sont dans `projects.ts` (et non dans un en-tête du fichier MDX) : TypeScript vérifie ainsi que chaque projet a bien ses champs obligatoires. Pas de base de données, pas de back-office, pas de coût.

### Le formulaire de contact

- Une **Server Action** reçoit le formulaire, **Zod** valide les champs côté serveur, **Resend** m'envoie l'email.
- Anti-spam : un champ caché (honeypot) + une limite d'envois par adresse IP.
- La clé Resend reste dans les variables d'environnement Vercel, jamais dans le code.

### Vercel plutôt que Netlify

Les deux conviennent. Vercel est fait par l'équipe de Next.js : zéro configuration, images optimisées et aperçus OG générés sans réglage. L'offre gratuite suffit pour un portfolio personnel.

## Structure des pages

```
/                     accueil : hero, projets mis en avant, parcours, engagement, contact
/projets              tous les projets + filtres
/projets/[slug]       détail d'un projet (sa propre image de partage)
```

Une page par projet est nécessaire pour qu'un lien de projet partagé ait son propre aperçu (US-08) et puisse être trouvé sur Google.

## Points ouverts

- **Nom de domaine** : un domaine perso (ex. `prenom-nom.dev`, environ 10 à 15 € par an) aide beaucoup pour être trouvé sur son nom. À choisir.
- **Email de réception** : l'adresse qui recevra les messages du formulaire.
- **Langue** : français uniquement pour l'instant (anglais hors périmètre).
