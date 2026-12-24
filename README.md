# Portfolio de Mor Talla

Site personnel bilingue (français et anglais) : profil, parcours, réalisations, stack et contact.

En ligne : https://portfolio-mortalla.vercel.app

## Stack

- React 18 et Vite 5, sans bibliothèque d'interface
- Animations en CSS, canvas et SVG (elles respectent `prefers-reduced-motion`)
- Vercel : hébergement, déploiement automatique depuis `master`, Web Analytics

## Commandes

```bash
npm install       # dépendances
npm run dev       # serveur de développement
npm run lint      # ESLint
npm run build     # build de production dans dist/
npm run preview   # sert dist/ en local
```

## Modifier le contenu

Les textes sont dans `src/content/content.fr.js` et `src/content/content.en.js`. Pour garder les deux langues alignées, changez toujours les deux fichiers. Les coordonnées et le lien du CV sont dans `src/content/contact.js`.

Dans les textes, `**gras**` et `*italique*` sont interprétés.

Les images et le CV se trouvent dans `public/`.

La structure du code est décrite dans [ARCHITECTURE.md](ARCHITECTURE.md).
