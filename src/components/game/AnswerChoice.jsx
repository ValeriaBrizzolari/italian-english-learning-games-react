import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function AnswerChoice({ item, type, state, onSelect }) {
  const { language, t } = useLanguage();
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => setImageFailed(false), [item.image]);

  const placeholderEmoji = item.id.startsWith("fruit-") ? "🍓" : item.id.startsWith("vegetable-") ? "🥕" : item.id.startsWith("vehicle-") ? "🚜" : item.id.startsWith("clothing-") ? "👕" : "🐾";

  return (
    <button
      className={`answer-choice ${state ? `is-${state}` : ""}`}
      type="button"
      disabled={state === "wrong" || state === "correct"}
      onClick={() => onSelect(item)}
      aria-label={item.translations.en}
    >
      {type === "image" && !imageFailed ? (
        <img src={item.image} alt={item.translations.en} onError={() => setImageFailed(true)} />
      ) : type === "image" ? (
        <span className="missing-picture">
          <span aria-hidden="true">{placeholderEmoji}</span>
          <strong>{item.translations[language]}</strong>
          <small>{t("Picture coming soon", "Immagine in arrivo")}</small>
        </span>
      ) : (
        <span className="color-swatch" style={{ backgroundColor: item.color }} aria-hidden="true" />
      )}
      {state === "wrong" && <span className="choice-mark">{t("Try another", "Prova ancora")}</span>}
      {state === "correct" && <span className="choice-mark">{t("Correct!", "Esatto!")}</span>}
    </button>
  );
}
