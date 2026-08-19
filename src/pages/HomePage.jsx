import CategoryCard from "../components/home/CategoryCard.jsx";
import { categories } from "../data/categories.js";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function HomePage() {
  const { t } = useLanguage();
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <p className="eyebrow">{t("Italian ↔ English vocabulary games", "Giochi di vocabolario italiano ↔ inglese")}</p>
          <h1>{t("Learn and Play Italian English", "Impara e gioca con italiano e inglese")}</h1>
          <p className="hero-copy">{t("Fun little games to practise words in both languages. Pick a category, switch direction, and learn by playing.", "Piccoli giochi divertenti per praticare parole in entrambe le lingue. Scegli una categoria, cambia direzione e impara giocando.")}</p>
          <div className="hero-buttons"><a className="btn btn-primary" href="#games">{t("Choose a game", "Scegli un gioco")}</a></div>
        </div>
        <div className="hero-image-wrap">
          <img className="hero-image" src="/assets/images/interface/hero-original.png" alt={t("Playful Italian and English learning illustration", "Illustrazione per imparare italiano e inglese giocando")} />
        </div>
      </section>
      <section className="games-section" id="games" aria-label={t("Game categories", "Categorie di giochi")}>
        <div className="section-heading"><h2>{t("Choose your game", "Scegli il tuo gioco")}</h2><p>{t("Start with the category you want to practise.", "Inizia dalla categoria che vuoi praticare.")}</p></div>
        <div className="games-grid">{categories.map((category) => <CategoryCard key={category.id} category={category} />)}</div>
      </section>
      <section className="how-section card">
        <div className="section-heading"><h2>{t("How it works", "Come funziona")}</h2></div>
        <div className="steps">
          <div className="step"><div className="step-number">1</div><h3>{t("Pick a category", "Scegli una categoria")}</h3><p>{t("Choose the vocabulary you want to practise.", "Scegli il vocabolario che vuoi praticare.")}</p></div>
          <div className="step"><div className="step-number">2</div><h3>{t("Switch language", "Cambia lingua")}</h3><p>{t("Practise Italian to English or English to Italian.", "Pratica da italiano a inglese oppure da inglese a italiano.")}</p></div>
          <div className="step"><div className="step-number">3</div><h3>{t("Learn by playing", "Impara giocando")}</h3><p>{t("Try until you find the right answer and review missed words.", "Prova finché trovi la risposta giusta e ripassa le parole sbagliate.")}</p></div>
        </div>
      </section>
    </>
  );
}
