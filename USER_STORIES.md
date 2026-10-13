# Portfolio : cahier des besoins

## Objectif

Un portfolio de **software engineer / développeur** (et éventuellement **data**) qui permet à un recruteur de comprendre en moins d'une minute qui je suis, ce que je sais faire et comment me contacter.

## Constats sur le portfolio actuel

Site actuel : <https://jazzy-cheesecake-2d68ec.netlify.app/>

- Titre d'onglet générique (« Portfolio ») et en-tête « Mon Portfolio » : ni nom, ni métier. Le site n'apparaît donc pas quand on cherche mon nom sur Google.
- Le hero est une image générée générique qui n'apporte aucune information. Aucune accroche ne dit qui je suis ni ce que je cherche.
- Le contenu n'est pas lisible sans JavaScript (le texte extrait de la page se limite au menu), ce qui pénalise le référencement.
- Pas de métadonnées Open Graph : un lien partagé sur LinkedIn ou Slack n'affiche aucun aperçu.
- Pas de filtre de projets, pas de parcours, pas de section engagement.

---

## User stories

Format : *En tant que [rôle], je veux [action] afin de [bénéfice].* Chaque story a des critères d'acceptation vérifiables.

### US-01 · Filtrer les projets par technologie

**En tant que** recruteur,
**je veux** filtrer les projets par technologie (React, Python, Figma…),
**afin de** trouver rapidement ceux qui correspondent au poste que je cherche à pourvoir.

Critères d'acceptation :
- Un clic sur une techno n'affiche que les projets qui l'utilisent, sans rechargement de page.
- Un bouton « Tous » réinitialise le filtre.
- Le filtre actif est visible, et il est conservé dans l'URL (`?tech=react`) pour pouvoir partager une vue filtrée.
- Le filtre est utilisable au clavier et sur mobile.

### US-02 · Distinguer les types de projets

**En tant que** recruteur,
**je veux** voir le type de chaque projet (site web, librairie, plugin Figma, projet data),
**afin de** comprendre d'un coup d'œil la nature du travail réalisé.

Critères d'acceptation :
- Chaque projet affiche un badge de type.
- Le type est un second filtre, combinable avec le filtre par techno.
- Chaque projet a les liens adaptés à son type : démo en ligne, dépôt GitHub, page npm ou page Figma Community.

> Décision prise : une librairie n'est pas un « site ». C'est un type à part entière, car ce qu'on veut montrer diffère (doc, npm, téléchargements plutôt qu'une démo visuelle).

### US-03 · Consulter mon parcours sur deux timelines

**En tant que** recruteur,
**je veux** voir deux timelines distinctes, **formation** d'un côté et **expériences professionnelles** de l'autre,
**afin de** comprendre clairement mon parcours et mon niveau d'expérience.

Critères d'acceptation :
- Chaque entrée indique les dates, l'établissement ou l'entreprise, l'intitulé et 2 à 3 lignes de réalisations concrètes.
- Les entrées sont triées de la plus récente à la plus ancienne.
- Sur mobile, les deux timelines s'empilent verticalement (ou passent en onglets).

### US-04 · Voir mon engagement dans la communauté tech

**En tant que** recruteur,
**je veux** une section « Engagement » avec une galerie photo des événements tech auxquels j'ai participé (meetups, hackathons, conférences),
**afin de** mesurer ma motivation et mon implication au-delà du code.

Critères d'acceptation :
- Chaque photo a une légende : nom de l'événement, date et rôle (participant, bénévole, speaker…).
- Un clic agrandit la photo (lightbox), et la lightbox se ferme avec Échap.
- Les images sont optimisées (formats modernes, chargement différé) pour ne pas ralentir la page.

> Reformulée du point de vue du recruteur : c'est lui qui tire le bénéfice de cette section.

### US-05 · Me contacter via un formulaire fonctionnel

**En tant que** recruteur,
**je veux** un formulaire de contact qui m'envoie réellement le message,
**afin de** prendre contact rapidement sans quitter le site.

Critères d'acceptation :
- Les champs sont : nom, email, entreprise (facultatif) et message, avec une validation côté client et côté serveur.
- Un message de confirmation s'affiche après l'envoi, ou un message d'erreur clair en cas d'échec.
- Je reçois le message par email.
- Le formulaire est protégé contre le spam (honeypot ou équivalent).
- Un lien direct vers mon email et mon LinkedIn reste disponible à côté du formulaire.

### US-06 · Consulter le site sur mobile

**En tant que** recruteur,
**je veux** que le site s'affiche correctement sur mobile,
**afin de** le consulter entre deux rendez-vous.

Critères d'acceptation :
- Il n'y a aucun défilement horizontal entre 360 px et 1920 px.
- La navigation passe en menu compact sur mobile.
- Les zones cliquables font au moins 44 × 44 px.

### US-07 · Trouver le portfolio sur Google

**En tant que** recruteur,
**je veux** trouver le portfolio en tapant mon nom (« Hardi … développeur ») dans Google,
**afin de** retrouver facilement le candidat après un premier échange.

Critères d'acceptation :
- Le contenu est rendu côté serveur ou statique, donc lisible sans JavaScript.
- Chaque page a un `<title>` et une meta description uniques, avec mon nom et mon métier.
- Le site fournit `sitemap.xml`, `robots.txt` et des données structurées `Person` (schema.org).
- Le score Lighthouse SEO est d'au moins 95, et le site est déclaré dans Google Search Console.

> « Être dans les premiers résultats » ne peut pas être garanti. L'objectif réaliste et mesurable est d'apparaître en premier sur une recherche de mon nom.

### US-08 · Avoir un aperçu riche quand un lien est partagé

**En tant que** recruteur,
**je veux** voir un aperçu (image, titre, description) quand on me partage le lien du portfolio ou d'un projet,
**afin de** savoir ce que je vais ouvrir avant de cliquer.

Critères d'acceptation :
- La page d'accueil et chaque page projet ont leurs propres balises Open Graph et Twitter Card.
- L'aperçu s'affiche correctement sur LinkedIn, Slack et WhatsApp.

> Open Graph ne crée pas de « bulles cliquables » dans le site : il contrôle l'aperçu affiché quand le lien est partagé ailleurs. Pour qu'un projet ait son propre aperçu, il lui faut sa propre URL (`/projets/nom-du-projet`).

### US-09 · Être marqué par le design du site

**En tant que** recruteur,
**je veux** un portfolio visuellement remarquable et mémorable,
**afin de** retenir ce candidat parmi tous ceux que je vois passer, et percevoir son exigence de qualité.

Critères d'acceptation :
- Une direction artistique propre (typographie, couleurs, mise en page, détails) qui ne ressemble pas à un template.
- Des animations soignées mais discrètes, qui respectent `prefers-reduced-motion`.
- Le design ne dégrade ni la performance (Lighthouse Performance ≥ 90) ni l'accessibilité (contraste WCAG AA).
- Le rendu est aussi soigné sur mobile que sur ordinateur.

> Ajoutée après coup : « j'attends aussi que le portfolio soit incroyable visuellement ».

---

## Préférences et contraintes du propriétaire

Ce ne sont pas des user stories mais des choix de conception.

| Sujet | Préférence | Remarque |
|---|---|---|
| Thème | Sombre par défaut | Prévoir un contraste suffisant (WCAG AA). Un bouton clair/sombre reste un plus. |
| Filtrage | Isotope envisagé | Isotope dépend de jQuery et sa licence commerciale est payante (GPLv3 sinon). Un filtrage natif (React/CSS) avec animation suffit et pèse moins lourd. |
| Effet machine à écrire | Typed.js envisagé | OK pour l'accroche du hero (« Software engineer / Développeur / Data »). Respecter `prefers-reduced-motion`. |
| Partage | Open Graph | Voir US-08. |

## Hors périmètre pour l'instant

- Blog / articles
- Multilingue (FR/EN)
- Back-office pour éditer les projets : les données vivent dans des fichiers du dépôt.
