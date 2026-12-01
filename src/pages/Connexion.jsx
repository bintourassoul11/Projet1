import { useState } from "react";
import { Navigate, useOutletContext } from "react-router";

export default function Connexion() {
  const { utilisateur, seConnecter } = useOutletContext();
  const [nom, setNom] = useState("");
  const [erreur, setErreur] = useState("");

  if (utilisateur) {
    return <Navigate to="/mon-espace" replace />;
  }

  function soumettre(event) {
    event.preventDefault();
    if (nom.trim() === "") {
      setErreur("Veuillez entrer votre nom pour vous connecter.");
      return;
    }
    seConnecter(nom.trim());
  }

  return (
    <div>
      <h1>Connexion</h1>
      <p>Connectez-vous pour accéder à votre espace personnel Teranga Blog.</p>

      <form onSubmit={soumettre}>
        <h3>Identification</h3>
        <input
          className="champ"
          type="text"
          placeholder="Votre nom (ex. Coumba)"
          value={nom}
          onChange={(event) => setNom(event.target.value)}
        />
        {erreur && <p className="message-erreur">{erreur}</p>}
        <button className="bouton" type="submit">
          Se connecter
        </button>
      </form>
    </div>
  );
}