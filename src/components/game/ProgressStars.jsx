import { useLanguage } from "../../context/LanguageContext.jsx";

export default function ProgressStars({ current, total }) {
  const { t } = useLanguage();
  const progress = total ? (current / total) * 100 : 0;
  return (
    <div className="progress-wrap" aria-label={`${current} of ${total} questions completed`}>
      <div className="progress-label"><span>{t("Question", "Domanda")} {Math.min(current + 1, total)} {t("of", "di")} {total}</span><span>{Math.round(progress)}%</span></div>
      <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
    </div>
  );
}
