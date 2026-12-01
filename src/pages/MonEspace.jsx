import { Link, Navigate, useOutletContext } from "react-router";

export default function MonEspace() {
  const { utilisateur, favoris, seDeconnecter } = useOutletContext();

  if (!utilisateur) {
    return <Navigate to="/connexion" replace />;
  }

  return (
    <div>
      <h1>Mon espace</h1>
      <p>
        Bienvenue, <strong>{utilisateur.nom}</strong> !
      </p>

      <div className="carte">
        <h3>Résumé de votre activité</h3>
        <p>
          Vous avez actuellement <strong>{favoris.length}</strong> article(s)
          enregistré(s) dans vos favoris.
        </p>
        <p>
          <Link to="/favoris">Voir mes favoris</Link>
        </p>
        <button className="bouton secondaire" onClick={seDeconnecter}>
          Se déconnecter
        </button>
      </div>
    </div>
  );
}