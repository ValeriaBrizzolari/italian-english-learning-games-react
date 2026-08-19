import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

function ReviewImage({ item }) {
  const [failed, setFailed] = useState(false);
  const placeholderEmoji = item.id.startsWith("fruit-") ? "🍓" : item.id.startsWith("vegetable-") ? "🥕" : item.id.startsWith("vehicle-") ? "🚜" : item.id.startsWith("clothing-") ? "👕" : "🐾";
  if (failed) return <span className="review-placeholder" aria-hidden="true">{placeholderEmoji}</span>;
  return <img src={item.image} alt="" onError={() => setFailed(true)} />;
}

export default function ScoreSummary({ score, total, missedWords, onReplay, difficultyPath = null }) {
  const { t } = useLanguage();
  return (
    <section className="score-summary" aria-live="polite">
      <div className="result-emoji" aria-hidden="true">{score === total ? "🏆" : "⭐"}</div>
      <h1>{t("Great work!", "Bravo!")}</h1>
      <p className="final-score">{t("You scored", "Hai totalizzato")} <strong>{score} {t("out of", "su")} {total}</strong></p>
      {missedWords.length > 0 ? (
        <div className="missed-review">
          <h2>{t("Words to practise", "Parole da ripassare")}</h2>
          <div className="missed-list">{missedWords.map((item) => (
            <div className="missed-item" key={item.id}>
              {item.image && <ReviewImage item={item} />}
              {item.color && <span className="mini-swatch" style={{ backgroundColor: item.color }} />}
              <span><strong>{item.translations.it}</strong> · {item.translations.en}</span>
            </div>
          ))}</div>
        </div>
      ) : <p>{t("Perfect score—you answered every question on your first try!", "Punteggio perfetto: hai risposto correttamente a ogni domanda al primo tentativo!")}</p>}
      <div className="result-actions">
        <button className="btn btn-primary" type="button" onClick={onReplay}>{t("Play again", "Gioca ancora")}</button>
        {difficultyPath && <Link className="btn btn-secondary" to={difficultyPath}>{t("Play another difficulty", "Gioca un altro livello")}</Link>}
        <Link className="btn btn-secondary" to="/#games">{t("Choose another game", "Scegli un altro gioco")}</Link>
      </div>
    </section>
  );
}
