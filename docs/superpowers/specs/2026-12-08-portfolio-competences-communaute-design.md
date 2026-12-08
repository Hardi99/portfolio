# Spec : portfolio « compétences prouvées + communauté »

- **Date :** 2026-12-08
- **Statut :** validé en brainstorming, à relire
- **Maquette de référence :** `.superpowers/brainstorm/1343-1796755428/content/competences-communaute.html`. Elle n'est pas versionnée et sert seulement d'illustration ; en cas d'écart, la spec fait foi.
- **Remplace :** toutes les pistes visuelles précédentes (aurore, halo, plan technique, canvas, deux colonnes…).

## 1. Objectif

Le site doit faire passer deux messages à un recruteur, en moins d'une minute :

1. **Ce que je sais faire.** Chaque compétence est prouvée par des projets concrets, avec un résultat mesurable.
2. **Je suis actif dans la communauté.** Meetups, conférences, hackathons, bénévolat, talks, avec de la régularité dans le temps.

Le style est sobre. Ce qui doit marquer, c'est le contenu et deux interactions signatures :

- la sélection d'une compétence qui allume les projets correspondants ;
- le calendrier d'engagement.

On n'ajoute aucun effet décoratif qui ne serve pas l'un des deux messages.

## 2. Pages et navigation

| Route | Contenu | Statut |
|---|---|---|
| `/` | Accueil en une page : Accueil, Compétences, Communauté, Parcours, Contact | À refaire |
| `/projets` | Tous les projets, filtrables par techno et par type (`?tech=`, `?type=` via nuqs) | Existe, à restyler |
| `/projets/[slug]` | Détail d'un projet (MDX) | Existe, à restyler |
| `/evenements` | Tous les événements : calendrier complet et liste filtrable par implication (`?role=`) | **Nouveau** |

**En-tête :**
- l'en-tête reste visible en haut (sticky) : nom à gauche ; à droite Compétences, Communauté, Parcours, Contact (ancres sur l'accueil) et le sélecteur de thème ;
- le lien de la section visible est mis en évidence au défilement ;
- sur mobile, le menu `<details>` existant est conservé.

## 3. Sections de l'accueil

### 3.1 Accueil (hero)

- **Ligne de tête** en police mono : « Software engineer · Ville ».
- **Titre `h1`** sur deux idées, la seconde en couleur d'accent : « Je construis des produits web solides, *et je partage ce que j'apprends.* »
- **Une phrase d'introduction.**
- **Deux boutons** : « Voir mes compétences » (lien vers `#competences`) et « Mes événements » (lien vers `#communaute`).
- **Bandeau de 4 compteurs** : projets livrés, compétences, événements depuis l'année du premier événement, talks donnés.
  - Ils sont **calculés à partir des données**, jamais saisis en dur.
  - Le comptage animé (0 → n) se joue à l'entrée dans l'écran.
  - Avec `prefers-reduced-motion`, la valeur finale s'affiche directement.
- **Typed.js** (souhaité dans les user stories) : **question ouverte**. On peut l'utiliser pour faire défiler 3 ou 4 domaines dans la phrase d'introduction (« … des interfaces / des API / des plugins Figma »). Le texte complet doit alors être lisible par les lecteurs d'écran, et le texte reste fixe avec `prefers-reduced-motion`. La maquette validée ne l'utilise pas.

### 3.2 Compétences (`#competences`)

- Titre : « Ce que je sais faire, preuves à l'appui. »
- **Grille de 4 groupes** : Front, Back, Data, Outils & design. Elle passe à 2 colonnes sur tablette et à 1 sur mobile.
- Chaque compétence est un `<button aria-pressed>` qui affiche son nom et le nombre de projets qui l'utilisent. Ce nombre est calculé.
- Il n'y a **ni barre ni pourcentage de niveau**.
- **Interaction signature.** Cliquer sur une compétence :
  - met en avant les projets qui l'utilisent et estompe les autres (opacité réduite, toujours cliquables) ;
  - surligne la techno correspondante dans les pastilles des cartes ;
  - affiche une ligne d'état (`aria-live="polite"`) : « **React** · prouvé par 3 projets · Tout afficher · Voir sur la page projets → ». Ce dernier lien pointe vers `/projets?tech=<slug>`.
  - Un second clic sur la même compétence, ou « Tout afficher », réinitialise la sélection.
- **L'état reste local au composant** (pas d'URL sur l'accueil). La page n'a ainsi pas à lire `searchParams`, ce que `cacheComponents` obligerait à placer dans un `<Suspense>`.
- **Cartes projet affichées :** les projets `featured` (4 au maximum), en 2 colonnes. Chaque carte contient :
  - l'image, avec le type en pastille ;
  - le titre ;
  - le résumé ;
  - le **résultat mesurable** (`outcome`), en vert ;
  - les pastilles de technos.

  Toute la carte est un lien vers `/projets/[slug]`.
- **Ce qu'on montre quand une compétence ne prouve aucun projet mis en avant :** la ligne d'état propose directement le lien vers `/projets?tech=…`.

### 3.3 Communauté (`#communaute`)

- Titre : « Là où la tech se passe, j'y suis. » suivi d'une phrase d'introduction.
- **Calendrier d'engagement** (interaction signature) :
  - une grille avec une ligne par année (de l'année du premier événement à l'année en cours) et une colonne par mois ;
  - la couleur de chaque case suit le nombre d'événements du mois sur 4 niveaux (0, 1, 2, 3 et plus), et le nombre est écrit dans la case ;
  - au survol, au focus ou au clic, le panneau de détail sous la grille (`aria-live="polite"`) affiche le mois, l'année et la liste des événements ;
  - **accessibilité** : chaque case est un `<button>` avec un `aria-label` du type « mars 2025 : 2 événements, React Paris et Meetup a11y ». On navigue au clavier avec Tab, et la grille est annoncée comme un groupe nommé ;
  - la légende « moins → plus » et le total « N événements en X ans » sont calculés ;
  - sur mobile, la grille garde 12 colonnes avec des cases plus petites et sans chiffre, et le détail s'ouvre au tap.
- **Filtre par implication** : des puces Tous, Speaker, Hackathon, Bénévole, Participant, chacune avec son compteur.
- **Grille de cartes événement** : les 6 plus récents ou mis en avant, sur 3 colonnes, puis 2 sur tablette et 1 sur mobile. Chaque carte contient :
  - la photo principale, avec la mention « N photos » ; un clic ouvre la galerie dans `yet-another-react-lightbox` (dépendance déjà installée) ;
  - le mois, l'année et la ville en police mono ;
  - le nom de l'événement et une phrase de description ;
  - un badge d'implication de couleur propre (speaker rose, hackathon ambre, bénévole vert, participant gris), avec un résultat éventuel (« 2ᵉ place ») ;
  - une ligne « ce que j'en retire / lien » (slides, repo, article), facultative.
- **Lien « Tous les événements (N) → »** vers `/evenements`.

### 3.4 Parcours (`#parcours`)

- Une seule liste compacte, de la plus récente à la plus ancienne, qui mélange expérience et formation.
- Chaque ligne affiche : période (mono), intitulé en gras · organisme, et une étiquette « Expérience » ou « Formation ».
- Le composant `Timeline` actuel (deux frises) est remplacé.

### 3.5 Contact (`#contact`)

- Deux colonnes, qui s'empilent sur mobile.
  - À gauche : le titre « On se croise au prochain meetup ? », une phrase, puis les liens GitHub, LinkedIn et CV (PDF).
  - À droite : le formulaire existant (Server Action, Zod, honeypot, limitation de débit, Resend), **inchangé côté logique**, seulement restylé.

### 3.6 Pied de page

© année · nom · « Next.js · Vercel ».

## 4. Modèle de contenu (`src/content/`)

Tous les chiffres affichés sont dérivés de ces données.

```ts
// types.ts : évolutions
export const skillDomains = ["front", "back", "data", "outils"] as const;
export type Skill = { name: string; domain: (typeof skillDomains)[number] };

export type Project = {
  // … champs existants
  /** Résultat mesurable affiché sur la carte : « 2 000 réservations / mois ». */
  outcome?: string;
};

export const involvements = ["speaker", "hackathon", "bénévole", "participant"] as const;
export type Involvement = (typeof involvements)[number];

export type TechEvent = {
  slug: string;
  name: string;
  /** AAAA-MM-JJ */
  date: string;
  city: string;
  involvement: Involvement;
  /** « 2ᵉ place », « Talk : Design tokens de Figma au code » */
  result?: string;
  description: string;
  takeaway?: string;
  link?: { label: string; href: string };
  featured?: boolean;
  photos: { src: string; alt: string }[];
};
```

- **`skills.ts`** : la liste des compétences avec leur domaine. Le nom d'une compétence doit correspondre exactement à une valeur de `project.techs`. Une fonction de contrôle vérifie, en développement, qu'aucune compétence n'est orpheline.
- **Fonctions de dérivation** (`src/content/stats.ts`) : `projectsBySkill`, `eventsByMonth`, `homeStats` (les 4 compteurs), `countByInvolvement`.
- **Migration** : `EventRole` disparaît au profit de `Involvement` (« organisateur » est fusionné dans « bénévole »). `events.ts` est mis à jour.
- **Photos** dans `public/events/<slug>/`, servies avec `next/image`. Chaque photo a un `alt` descriptif obligatoire.

## 5. Direction visuelle

- **Thème** : sombre par défaut. Le thème clair reste disponible via le sélecteur existant. Tous les jetons sont définis dans les deux thèmes et le contraste est vérifié dans les deux.
- **Couleurs** (thème sombre, en variables CSS shadcn) :

  | Rôle | Couleur |
  |---|---|
  | Fond | `#0D0F14` |
  | Cartes | `#13161D` |
  | Bordures | `#1F2430` |
  | Texte secondaire | `#8C94A4` |
  | Texte principal | `#F2F4F8` |
  | Accent indigo | `#818CF8` |
  | Résultats (vert) | `#A7F3D0` |

  Les badges d'implication ont 4 teintes dédiées. Aucune couleur en dur dans les composants.
- **Typographie** :
  - Inter pour les titres et le texte, chargée via `next/font` à la place de Geist Sans, avec un interlettrage resserré sur les titres ;
  - une police mono (Geist Mono, déjà chargée) pour les étiquettes, dates et compteurs ;
  - corps de texte à 15–17 px minimum, interligne 1,6–1,7.
- **Formes** : rayons de 8 px (boutons, champs) et 12 px (cartes), bordures fines de 1 px, aucune ombre lourde.
- **Mouvement** (Motion, déjà installé) :
  - apparition des sections au défilement (opacité et translation de 12 px, 0,6 s) ;
  - comptage animé des compteurs ;
  - survols de 150 à 300 ms (soulèvement de 3 px des cartes, zoom léger des photos) ;
  - fondu enchaîné lors de la sélection d'une compétence ;
  - on n'anime que `transform` et `opacity`. Pas de parallaxe, pas de fond animé, pas d'effet qui suit le curseur ;
  - avec `prefers-reduced-motion`, aucune animation : les états finaux s'affichent directement.

## 6. Contraintes non fonctionnelles

- **Accessibilité** (WCAG AA) :
  - contraste d'au moins 4,5:1 ;
  - focus visible partout ;
  - toutes les interactions sont accessibles au clavier ;
  - état des boutons via `aria-pressed` et `aria-live` pour les zones mises à jour ;
  - lightbox utilisable au clavier (Échap, flèches) ;
  - cibles tactiles d'au moins 44 px.
- **Performance** :
  - Lighthouse Performance ≥ 90 sur mobile ;
  - images en `next/image` (AVIF/WebP, `sizes`, chargement différé sous la ligne de flottaison) ;
  - pas de décalage de mise en page (CLS < 0,1), avec un ratio d'image réservé ;
  - JavaScript client limité aux îlots interactifs : sélecteur de compétences, calendrier, filtre d'événements, lightbox, formulaire. Le reste est rendu côté serveur.
- **Responsive** : vérifié à 375, 768, 1024 et 1440 px, sans défilement horizontal.
- **SEO** :
  - US-07 et US-08 sont traités dans une spec séparée ;
  - cette spec impose seulement des titres hiérarchisés (`h1` unique, puis des `h2` par section) et un contenu entièrement rendu côté serveur.

## 7. Composants

| Composant | Type | Rôle |
|---|---|---|
| `Hero` + `StatCounter` | serveur + îlot client | Titre, boutons, compteurs animés |
| `SkillExplorer` | client | Groupes de compétences, sélection, mise en avant des `ProjectCard` |
| `ProjectCard` | serveur | Carte projet avec `outcome` (refonte de l'existant) |
| `EngagementCalendar` | client | Grille mois × années, panneau de détail |
| `EventGallery` | client | Filtre par implication, `EventCard`, lightbox |
| `EventCard` | serveur | Carte événement |
| `CareerList` | serveur | Parcours fusionné |
| `ContactSection` | serveur + `ContactForm` client existant | Contact |
| `SiteHeader` | existant | Ajout de la mise en évidence de la section active |

`/evenements` réutilise `EngagementCalendar` et `EventGallery` sans limite d'affichage. Le filtre y est synchronisé dans l'URL (`?role=`) via nuqs, à l'intérieur d'un `<Suspense>`.

## 8. Hors périmètre

- Le SEO complet, l'Open Graph et le sitemap (spec séparée).
- Le contenu réel : textes, projets, événements, photos, CV. Il sera fourni par Hardi, et les données fictives servent en attendant.
- Le blog, l'i18n et tout back-office.
- La décision d'afficher ou non un email public : le formulaire suffit pour l'instant.

## 9. Critères d'acceptation

1. Cliquer sur une compétence met en avant exactement les projets mis en avant dont `techs` contient cette compétence. Le compteur et la ligne d'état sont justes.
2. Le calendrier affiche une case par mois, du premier événement au mois courant. Les niveaux et le total correspondent aux données. Chaque case est utilisable au clavier et annoncée correctement.
3. Le filtre par implication et ses compteurs correspondent aux données, sur l'accueil comme sur `/evenements`.
4. Les 4 compteurs du hero sont calculés et changent si on ajoute un projet ou un événement.
5. Avec `prefers-reduced-motion: reduce`, aucune animation n'est jouée.
6. Lighthouse mobile : Performance ≥ 90, Accessibilité ≥ 95.
7. `pnpm lint` et `pnpm tsc --noEmit` passent.
8. Le formulaire de contact fonctionne toujours (envoi réel testé).
