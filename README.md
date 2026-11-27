# Centre de Dermatologie Dr Zanouni

Site Next.js bilingue (français/arabe), construit avec l'App Router, TypeScript strict et Tailwind CSS.

## Démarrage

```bash
npm install
npm run dev
```

Le site est disponible sur `http://localhost:3000` et redirige vers `/fr`. Les pages arabes sont sous `/ar`.

## Scripts

- `npm run dev` — serveur de développement
- `npm run lint` — ESLint sur les sources applicatives
- `npm run typecheck` — vérification TypeScript
- `npm run build` — build de production
- `npm start` — serveur de production après le build

## Contenu et configuration

- Coordonnées du cabinet : `src/config/clinic.ts`
- Métadonnées, chemins localisés et libellés de navigation : `src/lib/site.ts`
- Pages principales : `src/app/[locale]/`
- Images web sélectionnées : `public/images/`
- Les maquettes sont dans `maquette/`. Les originaux transmis restent en local dans `image/` et ne sont pas inclus dans le dépôt.

Les horaires ne sont pas publiés car ils doivent être confirmés. Les traitements et contenus médicaux détaillés sont volontairement absents tant qu'ils ne sont pas validés par le médecin. Les demandes de rendez-vous redirigent vers le téléphone ou WhatsApp ; aucune confirmation automatique ni collecte de données n'est simulée.

## SEO et déploiement

Le site produit des métadonnées localisées, des URL canoniques et `hreflang`, un sitemap XML et un fichier robots. Le domaine de production est configuré sur `https://dermazanouni.ma`. Pour déployer sur Vercel, importer le projet et utiliser les commandes standard `npm run build` et `npm start`.

## À confirmer avant mise en production

- Exactitude de l'adresse complète et de l'URL Google Maps.
- Horaires de consultation et date effective d'ouverture.
- Prestations et traitements réellement disponibles.
- Concordance des visuels de présentation avec les locaux actuels.
- Textes médicaux, qualification de l'auteur/validateur et conformité locale.
- Mentions légales, politique de confidentialité et éventuel dispositif de consentement analytique.
- URL de production, Search Console, analytics et tout système de prise de rendez-vous.
