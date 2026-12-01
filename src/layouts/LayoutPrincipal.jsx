import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router";

export default function LayoutPrincipal() {
  // On retient l'article entier : la page Favoris peut ainsi afficher les titres
  const [favoris, setFavoris] = useState([]);
  const [utilisateur, setUtilisateur] = useState(null);

  function basculerFavori(article) {
    const dejaFavori = favoris.some((favori) => favori.id === article.id);
    if (dejaFavori) {
      setFavoris(favoris.filter((favori) => favori.id !== article.id));
    } else {
      setFavoris([...favoris, article]);
    }
  }

  function seConnecter(nom) {
    setUtilisateur({ nom });
  }

  function seDeconnecter() {
    setUtilisateur(null);
  }

  return (
    <div>
      <header className="barre-nav">
        <div className="conteneur">
          <Link to="/">
            <img
              className="logo"
              src="/logo-teranga-blog.png"
              alt="Teranga Blog"
            />
          </Link>
          <NavLink to="/" end>
            Accueil
          </NavLink>
          <NavLink to="/articles">Articles</NavLink>
          <NavLink to="/auteurs">Auteurs</NavLink>
          <NavLink to="/favoris">Favoris ({favoris.length})</NavLink>
          {utilisateur ? (
            <NavLink to="/mon-espace">Mon espace</NavLink>
          ) : (
            <NavLink to="/connexion">Connexion</NavLink>
          )}
        </div>
      </header>

      <main className="conteneur">
        <Outlet
          context={{
            favoris,
            basculerFavori,
            utilisateur,
            seConnecter,
            seDeconnecter,
          }}
        />
      </main>
    </div>
  );
}