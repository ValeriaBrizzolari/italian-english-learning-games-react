import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function CategoryCard({ category }) {
  const { language, t } = useLanguage();
  return (
    <article className={`game-card ${category.id === "colors" ? "colours" : category.id}-card`}>
      <div className="game-icon">
        {category.homeIcon || category.icon ? <img src={`/assets/images/interface/${category.homeIcon || category.icon}`} alt="" /> : <span className="game-icon-emoji" aria-hidden="true">{category.emoji}</span>}
      </div>
      <h2>{category.title[language]}</h2>
      <p>{category.description[language]}</p>
      <Link className="card-button" to={`/games/${category.id}`}>{t("Play", "Gioca")}: {category.title[language]}</Link>
    </article>
  );
}
