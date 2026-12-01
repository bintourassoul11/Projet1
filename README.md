# Teranga Blog

Application web monopage (SPA) développée avec **React**, **Vite** et **React Router**, dédiée à la lecture d'articles, à la découverte des auteurs, à la gestion d'une liste de favoris et à un espace utilisateur simulé.

## Fonctionnalités

- **Navigation principale** : barre de navigation avec mise en valeur du lien actif (`NavLink`) et structure partagée via `LayoutPrincipal` et `Outlet`.
- **Catalogue et lecture d'articles** : liste d'articles (`/articles`), recherche ou filtrage selon l'implémentation de la page, et vue détaillée dynamique via paramètre d'URL (`/articles/:id`).
- **Auteurs** : liste des auteurs (`/auteurs`) et page dédiée à chaque auteur avec ses articles (`/auteurs/:id`).
- **Favoris** : ajout/retrait d'articles en favoris partagés dans le contexte du layout et consultation de la liste enregistrée (`/favoris`).
- **Page 404** : gestion des routes inconnues (`/`) avec redirection vers l'accueil.
- **Niveau Or (connexion simulée & espace protégé)** :
  - `/connexion` : formulaire de connexion simulée avec validation du champ et redirection si déjà connecté.
  - `/mon-espace` : route protégée redirigeant vers `/connexion` lorsque l'utilisateur n'est pas connecté, et affichant le nom de l'utilisateur, le nombre de favoris et la déconnexion une fois connecté.

## Stack technique

- **React** + **Vite**
- **React Router** (`createBrowserRouter`, `Outlet`, `useOutletContext`, `useParams`, `NavLink`, `Link`, `Navigate`)
- **CSS** personnalisé

## Installation et exécution en local

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Compiler l'application pour la production
npm run build

## Déploiement

Le projet est configuré pour un hébergement SPA sur **Vercel** (`vercel.json` redirigeant les routes profondes vers `index.html`).

- **Lien en ligne** :https://teranga-blog-ten.vercel.app