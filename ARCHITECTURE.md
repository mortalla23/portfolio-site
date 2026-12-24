# Architecture

## Vue d'ensemble

C'est une page unique en React, sans routeur ni backend.

`Portfolio.jsx` :
- garde la langue choisie (enregistrée dans `localStorage`, sinon prise du navigateur) ;
- passe le contenu de cette langue à chaque section ;
- gère les effets globaux : barre de progression, section active dans la nav, halo du curseur.

Tout le texte vient de `src/content/`. Les composants n'en contiennent pas, à part les libellés techniques.

```mermaid
flowchart LR
  main[main.jsx] --> P[Portfolio.jsx]
  C[content/site-content.js] --> P
  P --> S[sections/*Section.jsx]
  S --> UI[ui/ : Icon, RichText, SectionHead, effets]
  S --> H[hero/HeroCanvas]
  S --> PV[projects/MessagingVisual]
  S --> HK[hooks/ : useReveal, useTypewriter]
```

## Carte des dossiers

| Chemin | Rôle |
|---|---|
| `src/main.jsx` | Point d'entrée : monte `Portfolio` et Vercel Analytics |
| `src/Portfolio.jsx` | Assemble les sections, langue, effets de défilement globaux |
| `src/content/` | Contenu : `content.fr.js`, `content.en.js` (même forme), `contact.js` (coordonnées, CV, ordre des sections), `site-content.js` (index par langue) |
| `src/sections/` | Un composant par section de la page, plus `SiteNav` et `SiteFooter` |
| `src/hero/` | Canvas animé du hero (bus d'événements entre services) |
| `src/projects/` | Visuels de projets dessinés en SVG |
| `src/ui/` | Briques réutilisables : icônes, texte enrichi, en-tête de section, effets de pointeur, détection du mouvement réduit |
| `src/hooks/` | Apparition au défilement (`useReveal`) et texte tapé (`useTypewriter`) |
| `src/styles/` | `reset.css`, puis `portfolio.css` (tout le style du site) |
| `public/` | CV, avatar, favicons, `robots.txt`, `sitemap.xml`, `media/` (images des projets, image de partage) |

## Deux parcours

**Changer de langue.**
1. Le bouton de `SiteNav` appelle `toggleLang` dans `Portfolio`.
2. La nouvelle langue est enregistrée.
3. `CONTENT[lang]` est repassé aux sections.
4. `useReveal(lang)` observe les nouveaux éléments `[data-reveal]`.

**Ajouter un projet.**
1. Ajoutez un objet à `recentProjects` ou `featuredProjects` dans les deux fichiers de contenu.
2. Mettez son image dans `public/media/`.
3. `ProjectsSection` le numérote et l'affiche sans autre changement.

## Conventions

- Composants React en `PascalCase.jsx`, un composant principal par fichier, nommé comme son export.
- Les sections se terminent par `Section`. Les hooks commencent par `use`.
- Les autres modules sont en `kebab-case.js` et nommés d'après ce qu'ils font (`pointer-effects`, `reduced-motion`). Pas de `utils` ni de `helpers`.
- Constantes en `MAJUSCULES_SNAKE` (`HERO_NODES`, `CV_URL`).
- Les classes CSS sont courtes et vivent toutes dans `portfolio.css`. Les variables CSS comme `--d` (délai) et `--a` (accent) sont passées en `style`.
- Toute animation a une version réduite sous `prefers-reduced-motion`.
