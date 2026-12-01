# Journal de bord — Teranga Blog

## Étapes réalisées

1. **Initialisation et structure du projet**
   - Mise en place du projet React + Vite et organisation des dossiers (`layouts`, `pages`, `components`, `data`, `styles`).
   - Configuration du routeur central avec `createBrowserRouter` et le layout principal (`LayoutPrincipal`).

2. **Pages et navigation**
   - Création des pages `Accueil`, `Articles`, `Article` (avec `useParams`), `Auteurs`, `Auteur`, `Favoris` et `Introuvable`.
   - Mise en place des liens de navigation (`Link` / `NavLink`) et de l'affichage des cartes d'articles (`ArticleCard`).

3. **Fonctionnalités niveau Or (`Connexion` et `MonEspace`)**
   - Ajout de l'état d'authentification simulée et des fonctions de connexion/déconnexion dans `LayoutPrincipal`, transmises via `useOutletContext`.
   - Implémentation de `/connexion` et de la route protégée `/mon-espace` avec redirection via `<Navigate replace />`.

4. **Tests, correction d'erreurs et préparation au déploiement**
   - Vérification en local avec `npm run dev` et `npm run build`.
   - Ajout de la configuration `vercel.json` pour supporter le rechargement direct des routes côté client en production.

## Problèmes rencontrés et solutions

- **Page blanche et erreur Vite (`500` / exports multiples dans `Connexion.jsx`)** : lors de la mise à jour de `Connexion.jsx`, plusieurs déclarations `export default function Connexion` coexistaient dans le fichier. Le problème a été résolu en remplaçant intégralement le contenu du fichier par une version propre contenant un seul export par défaut.
- **Vérification des chemins d'import** : contrôle de la cohérence entre le nom du dossier du layout (`./layouts/LayoutPrincipal.jsx`) et les imports dans `src/router.jsx`.

## Ce que ce projet m'a apporté

- Compréhension concrète du routage déclaratif et des routes imbriquées avec `Outlet`.
- Partage d'état entre un layout et des pages enfants via `useOutletContext` sans multiplier les props manuelles.
- Gestion de la protection de routes et de la redirection conditionnelle avec `<Navigate>`.