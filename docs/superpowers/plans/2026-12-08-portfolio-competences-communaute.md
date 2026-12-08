# Portfolio « compétences prouvées + communauté » Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Refaire l'accueil et ajouter `/evenements` pour que le site prouve les compétences (compétence → projets) et montre l'engagement communautaire (calendrier + carnet d'événements).

**Architecture:** Les données vivent en TS dans `src/content/`. Toutes les valeurs affichées (compteurs, niveaux, totaux) sortent de fonctions pures dans `src/content/stats.ts`, testées avec Vitest. Les pages sont des Server Components. Seuls les îlots interactifs sont client : `SkillExplorer`, `EngagementCalendar`, `EventGallery`, `StatCounter`, `Reveal`, `ActiveSectionNav` et le `ContactForm` existant.

**Tech Stack:** Next.js 16.4 (App Router, `cacheComponents`), React 19.3, TypeScript, Tailwind 4 + shadcn (base-nova), Motion 14, nuqs 2, yet-another-react-lightbox, Vitest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-08-portfolio-competences-communaute-design.md`

## Global Constraints

- Avant d'écrire du code Next, lire le guide concerné dans `node_modules/next/dist/docs/` (règle AGENTS.md).
- Ne jamais lancer `pnpm build`. Vérifier avec `pnpm lint`, `pnpm tsc --noEmit` et `pnpm test`. Lancer `pnpm exec next typegen` si `PageProps` est introuvable.
- Indexer les fichiers nommément (`git add <fichiers>`), jamais `git add -A` ni `git add .`. Pas de `git push`.
- Aucune couleur en dur dans les composants : uniquement les variables CSS ou les classes Tailwind qui en dérivent.
- On n'anime que `transform` et `opacity`. Avec `prefers-reduced-motion: reduce`, aucune animation : les états finaux s'affichent directement.
- Pas de parallaxe, de fond animé ni d'effet qui suit le curseur. Pas de barres ni de pourcentages de niveau.
- WCAG AA :
  - contraste d'au moins 4,5:1, focus visible, tout utilisable au clavier ;
  - `aria-pressed` sur les boutons-bascule, `aria-live="polite"` sur les zones mises à jour ;
  - cibles tactiles d'au moins 44 px.
- Responsive vérifié à 375, 768, 1024 et 1440 px, sans défilement horizontal.
- Toute lecture de `searchParams` ou de `params` se fait dans un enfant placé sous `<Suspense>` (exigence de `cacheComponents`).
- Les chiffres affichés ne sont jamais saisis en dur : ils viennent de `stats.ts`.
- Pas de Typed.js : la dépendance est retirée. La police est Inter (`next/font`) à la place de Geist Sans ; Geist Mono est conservée.
- Textes de l'interface en français.

## Review Focus

1. **Dates locales** : `"2025-03-01"` ne doit jamais glisser en février, quel que soit le fuseau horaire. On parse la chaîne AAAA-MM-JJ, jamais `new Date(str)`. Test dans la tâche 1.
2. **Aucun événement ou aucun projet** : le calendrier affiche l'année courante vide avec le message « Aucun événement pour l'instant », les compteurs valent 0 et rien ne plante. Tests dans les tâches 1 et 4.
3. **Événement à venir** (date future dans l'année courante) : il apparaît dans sa case et dans les listes. Les mois futurs *sans* événement sont des cases inertes (`aria-hidden`, non focusables). Tests dans les tâches 1 et 4.
4. **Compétence au nom spécial** (« C# », « Node.js », « API REST ») : le lien « Voir sur la page projets » utilise `techSlug()` et la correspondance compétence ↔ projet est exacte (« SQL » ne correspond pas à « PostgreSQL »). Tests dans les tâches 1 et 3.
5. **Événement sans photo** : la carte s'affiche sans bouton de galerie et sans mention « 0 photo ». Test dans la tâche 5.

---

## File Structure

| Fichier | Rôle |
|---|---|
| `vitest.config.mts`, `vitest.setup.ts` | Configuration des tests (jsdom, alias `@/`) |
| `src/content/types.ts` | Types `Skill`, `Involvement`, `TechEvent` (refondu), `Project.outcome` |
| `src/content/skills.ts` | Liste des compétences et libellés des domaines |
| `src/content/events.ts` | Événements (données fictives au nouveau format) |
| `src/content/projects.ts` | Ajout de `outcome` et des techs fictives cohérentes avec `skills.ts` |
| `src/content/stats.ts` (+ `.test.ts`) | Toutes les dérivations |
| `src/app/globals.css`, `src/app/layout.tsx` | Variables de couleur, police Inter |
| `src/components/motion/reveal.tsx` | Apparition au défilement |
| `src/components/home/stat-counter.tsx` | Compteur animé |
| `src/components/home/hero.tsx` | Section d'accueil |
| `src/components/projects/project-card.tsx` | Carte projet (refonte) |
| `src/components/skills/skill-explorer.tsx` (+ test) | Compétence → projets |
| `src/components/events/engagement-calendar.tsx` (+ test) | Calendrier |
| `src/components/events/event-card.tsx` | Carte événement |
| `src/components/events/event-gallery.tsx` (+ test) | Filtre par implication et lightbox |
| `src/components/career-list.tsx` | Parcours fusionné (remplace `timeline.tsx`) |
| `src/components/contact-section.tsx` | Mise en page du contact autour de `ContactForm` |
| `src/components/active-section-nav.tsx` | Liens de l'en-tête avec section active |
| `src/app/page.tsx` | Assemblage de l'accueil |
| `src/app/evenements/page.tsx` | Page de tous les événements |
| `src/app/projets/page.tsx`, `src/app/projets/[slug]/page.tsx`, `src/components/projects/project-explorer.tsx` | Restylage |

---

### Task 1 : Modèle de contenu, dérivations et outillage de test

**Files:**
- Create: `vitest.config.mts`, `vitest.setup.ts`, `src/content/skills.ts`, `src/content/stats.ts`, `src/content/stats.test.ts`
- Modify: `package.json`, `src/content/types.ts`, `src/content/events.ts`, `src/content/projects.ts`, `src/content/timeline.ts`

**Interfaces:**
- Produces (types.ts) :
  - `skillDomains = ["front","back","data","outils"] as const` et `type SkillDomain` ;
  - `type Skill = { name: string; domain: SkillDomain }` ;
  - `Project.outcome?: string` ;
  - `involvements = ["speaker","hackathon","bénévole","participant"] as const` et `type Involvement` ;
  - `involvementLabels: Record<Involvement, string>` = `{ speaker: "Speaker", hackathon: "Hackathon", bénévole: "Bénévole", participant: "Participant" }` ;
  - `TechEvent = { slug, name, date /*AAAA-MM-JJ*/, city, involvement, result?, description, takeaway?, link?: {label, href}, featured?, photos: {src, alt}[] }` ;
  - `EventRole` est supprimé.
- Produces (skills.ts) : `skills: Skill[]` et `skillDomainLabels: Record<SkillDomain,string>` = `{ front: "Front", back: "Back", data: "Data", outils: "Outils & design" }`.
- Produces (stats.ts) :
  - `parseDay(date: string): { year: number; month: number /*0-11*/; day: number }`
  - `projectsBySkill(skill: string, list: Project[]): Project[]`
  - `orphanSkills(skills: Skill[], list: Project[]): string[]`
  - `type SkillGroup = { domain: SkillDomain; label: string; skills: { name: string; count: number }[] }` et `skillGroups(skills: Skill[], list: Project[]): SkillGroup[]` (domaines dans l'ordre de `skillDomains`, groupes vides exclus)
  - `type MonthCell = { year: number; month: number; events: TechEvent[]; level: 0|1|2|3; future: boolean }`
  - `eventsByMonth(list: TechEvent[], now: { year: number; month: number }): { years: number[]; cells: MonthCell[] }`
  - `countByInvolvement(list: TechEvent[]): Record<Involvement | "all", number>`
  - `sortEventsByRecent(list: TechEvent[]): TechEvent[]`
  - `homeEvents(list: TechEvent[], limit = 6): TechEvent[]`
  - `homeStats(projects: Project[], events: TechEvent[], skills: Skill[]): { projects: number; skills: number; events: number; talks: number; since: number | null }`
  - `type CareerEntry = TimelineEntry & { kind: "experience" | "education" }` et `careerEntries(): CareerEntry[]`

- [ ] **Step 1 : installer l'outillage de test et retirer Typed.js**

Run :
```
pnpm add -D vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/dom @testing-library/user-event @testing-library/jest-dom vite-tsconfig-paths
pnpm remove typed.js
```
- Ajouter le script `"test": "vitest run"` à `package.json`.
- `vitest.config.mts` reprend la configuration du guide Next (`node_modules/next/dist/docs/01-app/02-guides/testing/vitest.mdx`) : plugins `tsconfigPaths()` et `react()`, `test.environment: "jsdom"`, `test.setupFiles: ["./vitest.setup.ts"]`.
- `vitest.setup.ts` importe `@testing-library/jest-dom/vitest`.

- [ ] **Step 2 : écrire les tests en échec** (`src/content/stats.test.ts`)

Les fixtures sont construites dans le test avec des helpers `ev(date, involvement, extra?)` et `pj(slug, techs, featured?)` ; on ne lit pas les vraies données.

```ts
test("parseDay ne dépend pas du fuseau", () => {
  expect(parseDay("2025-03-01")).toEqual({ year: 2025, month: 2, day: 1 });
});
test("projectsBySkill : correspondance exacte", () => {
  const list = [pj("a", ["PostgreSQL"]), pj("b", ["SQL", "Python"])];
  expect(projectsBySkill("SQL", list).map(p => p.slug)).toEqual(["b"]);
});
test("orphanSkills liste les compétences sans projet", () => {
  expect(orphanSkills([{ name: "Go", domain: "back" }, { name: "SQL", domain: "data" }], [pj("b", ["SQL"])])).toEqual(["Go"]);
});
test("skillGroups compte et exclut les domaines vides", () => {
  const g = skillGroups([{ name: "SQL", domain: "data" }, { name: "React", domain: "front" }], [pj("b", ["SQL"]), pj("c", ["SQL", "React"])]);
  expect(g.map(x => x.domain)).toEqual(["front", "data"]);
  expect(g[1].skills).toEqual([{ name: "SQL", count: 2 }]);
});
test("eventsByMonth couvre de janvier de la première année à décembre de l'année courante", () => {
  const r = eventsByMonth([ev("2024-03-10", "participant")], { year: 2026, month: 4 });
  expect(r.years).toEqual([2024, 2025, 2026]);
  expect(r.cells).toHaveLength(36);
  expect(r.cells.find(c => c.year === 2024 && c.month === 2)!.events).toHaveLength(1);
  expect(r.cells.find(c => c.year === 2026 && c.month === 5)!.future).toBe(true);
  expect(r.cells.find(c => c.year === 2026 && c.month === 4)!.future).toBe(false);
});
test("niveau plafonné à 3", () => {
  const four = ["01", "05", "10", "20"].map(d => ev(`2025-06-${d}`, "participant"));
  expect(eventsByMonth(four, { year: 2025, month: 11 }).cells.find(c => c.month === 5)!.level).toBe(3);
});
test("événement futur de l'année courante placé dans sa case", () => {
  const r = eventsByMonth([ev("2026-11-02", "speaker")], { year: 2026, month: 4 });
  expect(r.cells.find(c => c.month === 10)!.events).toHaveLength(1);
});
test("aucun événement : seulement l'année courante, vide", () => {
  const r = eventsByMonth([], { year: 2026, month: 0 });
  expect(r.years).toEqual([2026]);
  expect(r.cells.every(c => c.events.length === 0)).toBe(true);
});
test("countByInvolvement", () => {
  expect(countByInvolvement([ev("2025-01-01", "speaker"), ev("2025-02-01", "speaker"), ev("2025-03-01", "hackathon")]))
    .toEqual({ all: 3, speaker: 2, hackathon: 1, bénévole: 0, participant: 0 });
});
test("homeEvents : mis en avant d'abord, puis les plus récents, 6 au maximum", () => {
  const list = [ev("2024-01-01", "participant", { slug: "old", featured: true }),
    ...["2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06", "2025-07"].map((m, i) => ev(`${m}-01`, "participant", { slug: `e${i}` }))];
  expect(homeEvents(list).map(e => e.slug)).toEqual(["old", "e6", "e5", "e4", "e3", "e2"]);
});
test("homeStats", () => {
  expect(homeStats([pj("a", ["SQL"])], [ev("2024-05-01", "speaker"), ev("2025-05-01", "participant")],
    [{ name: "SQL", domain: "data" }, { name: "Go", domain: "back" }]))
    .toEqual({ projects: 1, skills: 1, events: 2, talks: 1, since: 2024 });
  expect(homeStats([], [], []).since).toBeNull();
});
```

- [ ] **Step 3 : vérifier l'échec**

Run : `pnpm test`
Expected : FAIL (module `./stats` introuvable).

- [ ] **Step 4 : implémenter**

- Mettre à jour `types.ts` comme décrit dans Interfaces. `homeStats.skills` compte les compétences de `skills` qui ont au moins un projet.
- Créer `skills.ts`. Liste : React, Next.js, TypeScript, Tailwind CSS (front) ; Node.js, PostgreSQL, API REST (back) ; Python, SQL, dbt (data) ; Figma API, Vitest, CI/CD, Accessibilité (outils). Les noms doivent être identiques aux valeurs de `project.techs`.
- Implémenter `stats.ts`. `careerEntries()` fusionne `education` et `experience` de `timeline.ts`, les ajoute `kind`, et les trie avec `sortByMostRecent`.
- Réécrire `events.ts` avec 8 événements fictifs au nouveau format : au moins 1 par implication, répartis sur 2024–2026, dont 1 sans photo et 2 `featured`. Les `photos[].src` pointent vers `/events/<slug>/1.jpg` et les fichiers n'existent pas encore.
- Dans `projects.ts` :
  - passer à 4 projets fictifs, avec un `outcome` chacun ;
  - utiliser uniquement les techs listées dans `skills.ts` ;
  - ajouter un fichier MDX `src/content/projects/<slug>.mdx` pour chaque nouveau slug (même gabarit que les existants).
- Ajouter dans `stats.ts` un contrôle en développement : `if (process.env.NODE_ENV === "development")`, on fait un `console.warn` des `orphanSkills(skills, projects)`.

- [ ] **Step 5 : vérifier**

Run : `pnpm test && pnpm tsc --noEmit`
Expected : tous les tests PASS ; `tsc` signale seulement les usages de `EventRole` et `event.role` dans `src/app/page.tsx`, qui disparaîtront à la tâche 7. Si d'autres fichiers cassent, les corriger ici.

- [ ] **Step 6 : commit**

```
git add package.json pnpm-lock.yaml vitest.config.mts vitest.setup.ts src/content/types.ts src/content/skills.ts src/content/stats.ts src/content/stats.test.ts src/content/events.ts src/content/projects.ts src/content/timeline.ts src/content/projects/
git commit -m "feat(content): compétences, événements et dérivations testées"
```

---

### Task 2 : Couleurs, police Inter et composant d'apparition

**Files:**
- Modify: `src/app/globals.css`, `src/app/layout.tsx`
- Create: `src/components/motion/reveal.tsx`

**Interfaces:**
- Produces : les classes Tailwind `bg-background`, `bg-card`, `border-border`, `text-foreground`, `text-muted-foreground`, `text-brand`, `bg-brand/15`, `text-success`, `font-mono`, et les classes de badge `badge-speaker | badge-hackathon | badge-bénévole | badge-participant`.
- Produces : `Reveal({ children, delay?: number, as?: "div" | "section" | "li", className? })`, un composant client.

- [ ] **Step 1 : définir les variables de couleur** dans `globals.css`

Couleurs (sombre / clair) :

| Variable | Sombre (`.dark`) | Clair (`:root`) |
|---|---|---|
| `--background` | `#0D0F14` | `#FAFAFB` |
| `--card` | `#13161D` | `#FFFFFF` |
| `--border` | `#1F2430` | `#E4E6EB` |
| `--muted-foreground` | `#8C94A4` | `#5B6472` |
| `--foreground` | `#F2F4F8` | `#0D0F14` |
| `--brand` | `#818CF8` | `#4F46E5` |
| `--success` | `#A7F3D0` | `#047857` |

- Exposer `--color-brand` et `--color-success` dans `@theme inline`.
- Badges d'implication, en `@layer components` :
  - `badge-speaker` : fond rose à 15 %, texte rose-300 en sombre et rose-700 en clair ;
  - `badge-hackathon`, `badge-bénévole` et `badge-participant` : même logique avec ambre, émeraude et ardoise.
- Rayons : `--radius: 0.5rem` (8 px). Les cartes utilisent `rounded-xl` (12 px).

- [ ] **Step 2 : charger Inter** dans `layout.tsx`

- Remplacer `Geist` par `Inter` de `next/font/google` avec `variable: "--font-inter"`. Garder `Geist_Mono`.
- Dans `globals.css` : `--font-sans: var(--font-inter)`, `--font-heading: var(--font-inter)`.

- [ ] **Step 3 : implémenter `Reveal`**

- Utiliser `motion` de `motion/react` avec `initial={{ opacity: 0, y: 12 }}`, `whileInView={{ opacity: 1, y: 0 }}`, `viewport={{ once: true, amount: 0.15 }}` et `transition={{ duration: 0.6, delay }}`.
- Si `useReducedMotion()` renvoie vrai, rendre l'élément brut, sans `motion`.

- [ ] **Step 4 : vérifier**

Run : `pnpm lint && pnpm tsc --noEmit`, puis `preview_start {name:"dev"}`.
- Sur `/` : la police Inter est appliquée (vérifier par JS `getComputedStyle(document.body).fontFamily`).
- Le fond calculé vaut `rgb(13, 15, 20)` en thème sombre.
- Le sélecteur de thème bascule le fond à `rgb(250, 250, 251)`.

- [ ] **Step 5 : commit**

```
git add src/app/globals.css src/app/layout.tsx src/components/motion/reveal.tsx
git commit -m "feat(ui): couleurs du design, police Inter, composant Reveal"
```

---

### Task 3 : `ProjectCard` et `SkillExplorer`

**Files:**
- Modify: `src/components/projects/project-card.tsx`
- Create: `src/components/skills/skill-explorer.tsx`, `src/components/skills/skill-explorer.test.tsx`

**Interfaces:**
- Consumes : `Project`, `SkillGroup`, `projectsBySkill` (tâche 1) et `techSlug` (`src/lib/tech.ts`).
- Produces :
  - `ProjectCard({ project: Project; state?: "default" | "match" | "dim"; highlightTech?: string })` ;
  - `SkillExplorer({ groups: SkillGroup[]; projects: Project[] })`, un composant client (`projects` = projets mis en avant).

- [ ] **Step 1 : écrire les tests en échec**

Fixtures : 2 groupes, 3 projets (`a: ["React","TypeScript"]`, `b: ["TypeScript"]`, `c: ["Python"]`) et une compétence « Go » sans projet mis en avant.

```tsx
test("cliquer une compétence met en avant ses projets", async () => {
  render(<SkillExplorer groups={groups} projects={projects} />);
  await user.click(screen.getByRole("button", { name: /TypeScript/ }));
  expect(screen.getByRole("button", { name: /TypeScript/ })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getByTestId("project-a")).toHaveAttribute("data-state", "match");
  expect(screen.getByTestId("project-c")).toHaveAttribute("data-state", "dim");
  expect(screen.getByRole("status")).toHaveTextContent("TypeScript · prouvé par 2 projets");
  expect(screen.getByRole("link", { name: /Voir sur la page projets/ })).toHaveAttribute("href", "/projets?tech=typescript");
});
test("second clic réinitialise", async () => {
  /* clic, clic → aria-pressed false, tous data-state="default" */
});
test("« Tout afficher » réinitialise", async () => { /* … */ });
test("compétence sans projet mis en avant : propose le lien /projets", async () => {
  await user.click(screen.getByRole("button", { name: /Go/ }));
  expect(screen.getByRole("status")).toHaveTextContent("Go · aucun projet mis en avant");
  expect(screen.getByRole("link", { name: /Voir sur la page projets/ })).toHaveAttribute("href", "/projets?tech=go");
});
test("nom spécial : lien slugifié et encodé", async () => {
  // groupe contenant la compétence "C#"
  await user.click(screen.getByRole("button", { name: /C#/ }));
  expect(screen.getByRole("link", { name: /Voir sur la page projets/ })).toHaveAttribute("href", "/projets?tech=c%23");
});
```

- [ ] **Step 2 : vérifier l'échec**

Run : `pnpm test src/components/skills`
Expected : FAIL.

- [ ] **Step 3 : implémenter**

`ProjectCard` :
- un `<article data-testid={`project-${slug}`} data-state={state}>` ;
- une image (`next/image` si `project.image`, sinon un dégradé neutre réservé en 16/10) avec le type en pastille (`projectTypeLabels`) ;
- le lien « Voir sur la page projets » a pour `href` `/projets?tech=${encodeURIComponent(techSlug(nom))}` (dans `SkillExplorer`) ;
- le titre en lien qui couvre toute la carte (`after:absolute after:inset-0`, comme l'existant) ;
- le résumé ;
- `outcome` préfixé de « ✓ » en `text-success` ;
- les pastilles de technos, avec `bg-brand/20` sur `highlightTech` ;
- l'état `dim` donne `opacity-25` et l'état `match` un `ring-2 ring-brand/40` ;
- au survol, `-translate-y-[3px]` avec une transition de 300 ms.

`SkillExplorer` :
- l'état local est `active: string | null` ;
- une grille `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4` de groupes ; chaque compétence est un `<button aria-pressed>` d'au moins 44 px de haut, avec son nom et `count` en police mono ;
- une ligne d'état `<p role="status" aria-live="polite">`. Libellés exacts :
  - sans sélection : « Clique sur une compétence pour voir les projets qui la prouvent. »
  - avec sélection : « {nom} · prouvé par {n} projet(s) », puis le bouton « Tout afficher » et le lien « Voir sur la page projets → » ;
  - si n = 0 : « {nom} · aucun projet mis en avant », suivi du lien seul ;
- les projets sont affichés dans une grille `sm:grid-cols-2` de `ProjectCard` ;
- les changements d'état passent par une transition d'opacité CSS de 300 ms, désactivée par `motion-reduce:transition-none`.

- [ ] **Step 4 : vérifier**

Run : `pnpm test && pnpm lint`
Expected : PASS.

- [ ] **Step 5 : commit**

```
git add src/components/projects/project-card.tsx src/components/skills/
git commit -m "feat(skills): explorateur compétence → projets"
```

---

### Task 4 : `EngagementCalendar`

**Files:**
- Create: `src/components/events/engagement-calendar.tsx`, `src/components/events/engagement-calendar.test.tsx`

**Interfaces:**
- Consumes : `eventsByMonth` et `MonthCell` (tâche 1).
- Produces : `EngagementCalendar({ events: TechEvent[]; now: { year: number; month: number } })`, un composant client. `now` est fourni par la page (tâche 7).

- [ ] **Step 1 : écrire les tests en échec**

```tsx
test("une case par mois et libellé accessible", () => {
  render(<EngagementCalendar events={[ev("2025-03-10", "participant", { name: "React Paris" }), ev("2025-03-20", "participant", { name: "Meetup a11y" })]} now={{ year: 2025, month: 11 }} />);
  expect(screen.getByRole("group", { name: "Calendrier des événements" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "mars 2025 : 2 événements, React Paris et Meetup a11y" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "avril 2025 : aucun événement" })).toBeInTheDocument();
});
test("focus ou clic → détail annoncé", async () => {
  await user.click(screen.getByRole("button", { name: /^mars 2025/ }));
  expect(screen.getByRole("status")).toHaveTextContent("mars 2025 · React Paris · Meetup a11y");
});
test("mois futurs vides inertes", () => {
  render(<EngagementCalendar events={[ev("2026-01-05", "speaker")]} now={{ year: 2026, month: 0 }} />);
  expect(screen.queryByRole("button", { name: /^juin 2026/ })).toBeNull();
});
test("total calculé", () => { /* « 2 événements en 1 an » ; « N événements en X ans » si X > 1 */ });
test("aucun événement : message vide", () => {
  render(<EngagementCalendar events={[]} now={{ year: 2026, month: 3 }} />);
  expect(screen.getByText("Aucun événement pour l'instant")).toBeInTheDocument();
});
```

- [ ] **Step 2 : vérifier l'échec**

Run : `pnpm test src/components/events/engagement-calendar`
Expected : FAIL.

- [ ] **Step 3 : implémenter**

Structure :
- un conteneur `role="group" aria-label="Calendrier des événements"` ;
- une grille CSS `grid-cols-[3rem_repeat(12,1fr)]` : la première ligne porte les initiales de mois `J F M A M J J A S O N D` (`aria-hidden`), puis chaque année forme une ligne (libellé de l'année, puis 12 cellules).

Cellules :
- une cellule passée, ou une cellule future qui a des événements, est un `<button>` avec `aria-label` :
  - « {mois} {année} : aucun événement » ;
  - « {mois} {année} : 1 événement, X » ;
  - « {mois} {année} : n événements, A, B et C » ;
- une cellule future vide est un `<span aria-hidden>` ;
- couleur de fond par niveau : 0 = `bg-muted`, 1 = `bg-brand/30`, 2 = `bg-brand/60`, 3 = `bg-brand` ;
- le nombre est affiché dans la case à partir de `sm`, et masqué en dessous.

Détail :
- `onMouseEnter`, `onFocus` et `onClick` mettent à jour un `<p role="status" aria-live="polite">` : « {mois} {année} · noms séparés par « · » » ;
- texte initial : « Survole ou sélectionne un mois pour voir ses événements. »

Légende et total :
- légende « moins → plus » avec les 4 niveaux (`aria-hidden`) ;
- total « {n} événement(s) en {années} an(s) », où `années` = `years.length`.

Les noms de mois en toutes lettres viennent de `Intl.DateTimeFormat("fr-FR", { month: "long" })`.

- [ ] **Step 4 : vérifier**

Run : `pnpm test && pnpm lint`
Expected : PASS.

- [ ] **Step 5 : commit**

```
git add src/components/events/engagement-calendar.tsx src/components/events/engagement-calendar.test.tsx
git commit -m "feat(events): calendrier d'engagement accessible"
```

---

### Task 5 : `EventCard` et `EventGallery`

**Files:**
- Create: `src/components/events/event-card.tsx`, `src/components/events/event-gallery.tsx`, `src/components/events/event-gallery.test.tsx`

**Interfaces:**
- Consumes : `TechEvent`, `involvements`, `involvementLabels`, `countByInvolvement` et `sortEventsByRecent` (tâche 1).
- Produces :
  - `EventCard({ event: TechEvent; onOpenPhotos?: () => void })` ;
  - `EventGallery({ events: TechEvent[]; filter: Involvement | "all"; onFilterChange: (f: Involvement | "all") => void; counts: Record<Involvement | "all", number> })`, un composant client **contrôlé**. L'accueil le pilote par un `useState` et `/evenements` par nuqs.
  - `EventGalleryLocal({ events: TechEvent[]; counts })`, un enveloppe client avec état local, utilisée sur l'accueil.

- [ ] **Step 1 : écrire les tests en échec**

```tsx
test("filtre par implication avec compteurs", async () => {
  render(<EventGalleryLocal events={list} counts={countByInvolvement(list)} />);
  await user.click(screen.getByRole("button", { name: "Speaker 1" }));
  expect(screen.getByRole("button", { name: "Speaker 1" })).toHaveAttribute("aria-pressed", "true");
  expect(screen.getAllByRole("article")).toHaveLength(1);
});
test("filtre sans résultat : message", async () => {
  /* clic « Bénévole 0 » → texte « Aucun événement de ce type pour l'instant. » */
});
test("événement sans photo : pas de bouton galerie", () => {
  render(<EventCard event={{ ...ev("2025-01-01", "participant"), photos: [] }} />);
  expect(screen.queryByRole("button", { name: /photo/ })).toBeNull();
  expect(screen.queryByText(/0 photo/)).toBeNull();
});
test("ouvrir la galerie", async () => {
  /* clic « Voir les 3 photos de X » → dialog de la lightbox présent (role="dialog") */
});
```

- [ ] **Step 2 : vérifier l'échec**

Run : `pnpm test src/components/events/event-gallery`
Expected : FAIL.

- [ ] **Step 3 : implémenter**

`EventCard` est un `<article>` qui contient :
- si l'événement a des photos : un bouton image (`next/image`, ratio 3/2, `sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"`, `alt` de la première photo) avec l'`aria-label` « Voir les {n} photos de {name} » et une pastille « {n} photo(s) » ;
- une ligne mono « {MOIS AAAA} · {city} » ;
- `h3` {name} ;
- la description ;
- un badge `badge-{involvement}` affichant `involvementLabels[involvement]`, suivi de « · {result} » si présent ;
- `takeaway` et `link` sur une ligne bordée à gauche, s'ils existent.

`EventGallery` :
- une rangée de puces `<button aria-pressed>`, chacune « {label} {count} » : « Tous », puis une par implication ;
- une grille `sm:grid-cols-2 lg:grid-cols-3` ;
- la lightbox `yet-another-react-lightbox` est importée une seule fois, avec un état `{ open: boolean; slides }`.

- [ ] **Step 4 : vérifier**

Run : `pnpm test && pnpm lint`
Expected : PASS.

- [ ] **Step 5 : commit**

```
git add src/components/events/event-card.tsx src/components/events/event-gallery.tsx src/components/events/event-gallery.test.tsx
git commit -m "feat(events): cartes, filtre par implication et galerie photo"
```

---

### Task 6 : Hero, compteurs, parcours, contact, navigation active

**Files:**
- Create: `src/components/home/hero.tsx`, `src/components/home/stat-counter.tsx`, `src/components/home/stat-counter.test.tsx`, `src/components/career-list.tsx`, `src/components/contact-section.tsx`, `src/components/active-section-nav.tsx`
- Modify: `src/components/site-header.tsx`, `src/lib/site.ts`
- Delete: `src/components/timeline.tsx`

**Interfaces:**
- Consumes : `homeStats` et `careerEntries` (tâche 1), `Reveal` (tâche 2) et `ContactForm` (existant).
- Produces :
  - `Hero({ stats: ReturnType<typeof homeStats> })` ;
  - `StatCounter({ value: number; label: string })`, un composant client ;
  - `CareerList()` ;
  - `ContactSection()` ;
  - `ActiveSectionNav({ items: { href: string; label: string }[] })`, un composant client.
- Produces (site.ts) : `navigation` = Compétences `/#competences`, Communauté `/#communaute`, Parcours `/#parcours`, Contact `/#contact`. `site.city` vaut `"Paris"` (fictif) et `site.cvUrl` vaut `"/cv.pdf"`.

- [ ] **Step 1 : écrire les tests en échec** (`stat-counter.test.tsx`)

```tsx
test("valeur finale lisible par les lecteurs d'écran", () => {
  render(<StatCounter value={23} label="événements depuis 2024" />);
  expect(screen.getByText("23 événements depuis 2024")).toHaveClass("sr-only");
});
// en tête de fichier : let reduced = false;
// vi.mock("motion/react", async (orig) => ({ ...(await orig()), useReducedMotion: () => reduced }));
test("reduced motion : valeur finale affichée directement", () => {
  reduced = true;
  render(<StatCounter value={23} label="x" />);
  expect(screen.getByTestId("stat-visual")).toHaveTextContent("23");
});
```

- [ ] **Step 2 : vérifier l'échec**

Run : `pnpm test src/components/home`
Expected : FAIL.

- [ ] **Step 3 : implémenter**

`StatCounter` :
- un `<span class="sr-only">{value} {label}</span>` ;
- une partie visuelle `aria-hidden` (`data-testid="stat-visual"`), en `tabular-nums`, dont l'état initial vaut `value` ;
- au montage, si le mouvement n'est pas réduit, `animate(0, value, { duration: 0.9 })` de `motion/react` met à jour l'affichage ;
- le libellé visible est placé dessous.

`Hero` :
- ligne mono « Software engineer · {site.city} » ;
- `h1` : « Je construis des produits web solides, » suivi de `<span class="text-brand">et je partage ce que j'apprends.</span>` ;
- intro : « Du front au back, des librairies aux plugins Figma. Et très souvent dans un meetup, un hackathon ou une conférence tech. » ;
- boutons (`buttonVariants`) : « Voir mes compétences » vers `#competences` (variante par défaut) et « Mes événements » vers `#communaute` (variante `outline`) ;
- bandeau de 4 `StatCounter` en `grid-cols-2 md:grid-cols-4` : « projets livrés », « compétences prouvées », « événements depuis {since} » (« événements » si `since` est null) et « talks donnés ».

`CareerList` est une `<ol>`. Chaque ligne affiche la période en mono (« 2023 — 2025 » ou « 2025 — auj. »), puis `<b>{title}</b> · {organization}`, puis l'étiquette « Expérience » ou « Formation ».

`ContactSection` est une grille `md:grid-cols-[1fr_1.1fr]` :
- à gauche :
  - un `h2` « On se croise au prochain meetup ? » ;
  - le texte « Ou écris-moi directement : poste, mission ou invitation à parler. » ;
  - les liens GitHub ↗, LinkedIn ↗ et « CV (PDF) ↓ » (`site.cvUrl`, attribut `download`) ;
- à droite, `<ContactForm />` sans changement de logique ; seules les classes changent (`bg-card`, `rounded-xl`).

`ActiveSectionNav` :
- un `IntersectionObserver` sur les `section[id]` (`rootMargin: "-40% 0px -55% 0px"`) ;
- le lien de la section active reçoit `aria-current="true"` et `text-foreground` ;
- `SiteHeader` l'utilise pour la navigation bureau. `MobileMenu` est inchangé.

- [ ] **Step 4 : vérifier**

Run : `pnpm test && pnpm lint && pnpm tsc --noEmit`
Expected : PASS. Seule `src/app/page.tsx` reste en erreur, elle est refaite à la tâche 7.

- [ ] **Step 5 : commit**

```
git add src/components/home/ src/components/career-list.tsx src/components/contact-section.tsx src/components/active-section-nav.tsx src/components/site-header.tsx src/lib/site.ts
git rm src/components/timeline.tsx
git commit -m "feat(home): hero et compteurs, parcours, contact, navigation active"
```

---

### Task 7 : Assemblage de l'accueil et page `/evenements`

**Files:**
- Modify: `src/app/page.tsx`
- Create: `src/app/evenements/page.tsx`, `src/components/events/events-explorer.tsx`, `src/lib/now.ts`

**Interfaces:**
- Consumes : tout ce qui précède.
- Produces :
  - `getNow(): Promise<{ year: number; month: number }>` dans `src/lib/now.ts` ;
  - `EventsExplorer({ events: TechEvent[]; counts })`, un composant client qui lit et écrit `?role=` via `useQueryState("role", parseAsStringLiteral(["all", ...involvements]).withDefault("all"))` et pilote `EventGallery`.

- [ ] **Step 1 : lire la doc et implémenter `getNow`**

Avec `cacheComponents`, lire l'heure courante dans un Server Component impose des règles. Lire `node_modules/next/dist/docs/` (rechercher « current time » et « cacheComponents ») et choisir la forme documentée (fonction `"use cache"` avec `cacheLife("hours")`, ou rendu dynamique sous `<Suspense>`). `getNow` renvoie l'année et le mois (0–11) dans le fuseau `Europe/Paris`.

- [ ] **Step 2 : assembler `page.tsx`**

Les sections, dans l'ordre et chacune avec `id`, sont enveloppées dans `Reveal` :

1. `<Hero stats={homeStats(projects, events, skills)} />`
2. `#competences` :
   - surtitre mono « 01 · Compétences » ;
   - `h2` « Ce que je sais faire, preuves à l'appui. » ;
   - texte « Pas de barres de niveau : clique sur une compétence pour voir les projets où je l'ai utilisée. » ;
   - `<SkillExplorer groups={skillGroups(skills, projects)} projects={featuredProjects} />` ;
   - lien « Tous les projets → » vers `/projets`.
3. `#communaute` :
   - surtitre « 02 · Communauté » ;
   - `h2` « Là où la tech se passe, j'y suis. » ;
   - texte « Meetups, conférences, hackathons : j'y vais pour apprendre, aider et parfois prendre la parole. » ;
   - `<EngagementCalendar events={events} now={await getNow()} />` (sous `<Suspense>` si la doc l'impose) ;
   - `<EventGalleryLocal events={homeEvents(events)} counts={countByInvolvement(events)} />` ;
   - lien « Tous les événements ({n}) → » vers `/evenements`.
4. `#parcours` : surtitre « 03 · Parcours », `h2` « Formation et expérience. », puis `<CareerList />`.
5. `#contact` : `<ContactSection />`.

Mise en page : conteneur `mx-auto max-w-5xl px-4 sm:px-8` ; sections en `py-16 md:py-20` ; un seul `h1` (dans le hero) et un `h2` par section.

- [ ] **Step 3 : créer `/evenements`**

- `metadata` :
  - `title` : « Événements » ;
  - `description` : « Meetups, conférences, hackathons et bénévolat auxquels Hardi participe. »
- Contenu :
  - un `h1` « Événements » ;
  - `<EngagementCalendar events={events} now={…} />` ;
  - `<Suspense fallback={<StaticEventList events={sortEventsByRecent(events)} />}><NuqsAdapter><EventsExplorer … /></NuqsAdapter></Suspense>`, sur le même schéma que `/projets/page.tsx`. `StaticEventList` est une liste d'`EventCard` sans filtre, définie dans le même fichier.

- [ ] **Step 4 : vérifier**

Run : `pnpm lint && pnpm tsc --noEmit && pnpm test`
Expected : PASS sans erreur. Puis avec `preview_start {name:"dev"}` :
- `/` : un clic sur « TypeScript » met les bons projets en avant ; un clic sur une case du calendrier remplit le détail ; un clic sur « Speaker » filtre ; aucune erreur console ;
- `/evenements?role=speaker` affiche seulement les événements speaker, et changer de filtre met l'URL à jour ;
- le log du dev server ne contient aucun avertissement « accessed outside of Suspense ».

- [ ] **Step 5 : commit**

```
git add src/app/page.tsx src/app/evenements/page.tsx src/components/events/events-explorer.tsx src/lib/now.ts
git commit -m "feat: accueil compétences + communauté et page /evenements"
```

---

### Task 8 : Restyler `/projets` et `/projets/[slug]`

**Files:**
- Modify: `src/app/projets/page.tsx`, `src/components/projects/project-explorer.tsx`, `src/app/projets/[slug]/page.tsx`

**Interfaces:**
- Consumes : `ProjectCard` (tâche 3) et les classes de la tâche 2.

- [ ] **Step 1 : aligner `ProjectExplorer` sur le nouveau style**

- Les filtres deviennent des puces arrondies `aria-pressed`, dans le même style que les puces d'implication.
- Les cartes utilisent la nouvelle `ProjectCard` (état `default`, `highlightTech` = techno filtrée).
- La logique nuqs ne change pas.

- [ ] **Step 2 : page de détail**

- Mêmes conteneur et typographie que l'accueil.
- L'en-tête affiche le type, l'année et l'`outcome` en `text-success`.
- Corps : `prose dark:prose-invert`, avec les liens en `prose-a:text-brand`.

- [ ] **Step 3 : vérifier**

Run : `pnpm lint && pnpm tsc --noEmit`. En prévisualisation :
- `/projets?tech=typescript` filtre et surligne la techno ;
- `/projets/<slug>` s'affiche dans les deux thèmes sans erreur.

- [ ] **Step 4 : commit**

```
git add src/app/projets/page.tsx src/components/projects/project-explorer.tsx "src/app/projets/[slug]/page.tsx"
git commit -m "style(projets): alignement sur le nouveau design"
```

---

### Task 9 : Vérification finale

- [ ] **Step 1 : vérifications automatiques**

Run : `pnpm lint && pnpm tsc --noEmit && pnpm test`
Expected : tout passe.

- [ ] **Step 2 : affichage responsive et thèmes**

Avec `resize_window`, contrôler `/`, `/projets` et `/evenements` à 375, 768, 1024 et 1440 px, en thème sombre puis clair. À chaque taille, `document.documentElement.scrollWidth <= innerWidth`, et une capture d'écran par taille est partagée.

- [ ] **Step 3 : clavier et mouvement réduit**

- Clavier : avec Tab, on atteint une compétence, une case du calendrier et une puce de filtre ; Entrée et Espace les activent ; le focus est visible partout.
- Mouvement réduit : émuler `prefers-reduced-motion: reduce` (JS `matchMedia` ou l'émulation DevTools). Les compteurs affichent leur valeur finale et aucun élément ne reste à `opacity: 0`.

- [ ] **Step 4 : Lighthouse mobile**

Sur `/` : Performance ≥ 90 et Accessibilité ≥ 95. Corriger ce qui bloque, puis relancer.

- [ ] **Step 5 : formulaire de contact**

Faire un envoi réel depuis `/` vers l'adresse de `CONTACT_RECIPIENT_EMAIL`. Le message de succès doit s'afficher, et le log serveur ne doit contenir aucune erreur.

- [ ] **Step 6 : commit des corrections éventuelles**, en nommant chaque fichier modifié.
