import { Link } from "react-router";

export default function ArticleCard({ article, estFavori, onBasculerFavori }) {
  const extrait =
    article.body.length > 120
      ? `${article.body.slice(0, 120).trimEnd()}...`
      : article.body;

  return (
    <article className="carte">
      <h2>
        <Link to={`/articles/${article.id}`}>{article.title}</Link>
      </h2>
      <p>{extrait}</p>
      <button className="bouton" onClick={() => onBasculerFavori(article)}>
        {estFavori ? "Retirer des favoris" : "Ajouter aux favoris"}
      </button>
    </article>
  );
}