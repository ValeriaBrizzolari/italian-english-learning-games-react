import { Link } from "react-router-dom";
import { useLanguage } from "../../context/LanguageContext.jsx";

const levelOptions = {
  animals: [
    { id: "easy", title: { en: "Easy", it: "Facile" }, description: { en: "Pets, farm animals, and familiar wildlife.", it: "Animali domestici, della fattoria e selvatici molto conosciuti." }, symbol: "★" },
    { id: "medium", title: { en: "Medium", it: "Medio" }, description: { en: "Animals from forests, oceans, and around the world.", it: "Animali dei boschi, degli oceani e di tutto il mondo." }, symbol: "★★" },
    { id: "hard", title: { en: "Hard", it: "Difficile" }, description: { en: "Unusual animals and more challenging words.", it: "Animali insoliti e parole più impegnative." }, symbol: "★★★" },
  ],
  colors: [
    { id: "basic", title: { en: "Basic", it: "Base" }, description: { en: "Everyday colors you will use most often.", it: "I colori di tutti i giorni che userai più spesso." }, symbol: "★" },
    { id: "advanced", title: { en: "Advanced", it: "Avanzato" }, description: { en: "More detailed shades, metallic colors, and color combinations.", it: "Tonalità più precise, colori metallici e combinazioni di colori." }, symbol: "★★" },
  ],
  fruit: [
    { id: "easy", title: { en: "Easy", it: "Facile" }, description: { en: "Familiar fruits from the original game.", it: "I frutti più familiari del gioco originale." }, symbol: "★" },
    { id: "difficult", title: { en: "Difficult", it: "Difficile" }, description: { en: "Tropical fruits and less familiar names.", it: "Frutti tropicali e nomi meno comuni." }, symbol: "★★" },
  ],
  vegetables: [
    { id: "easy", title: { en: "Easy", it: "Facile" }, description: { en: "Familiar vegetables children see every day.", it: "Verdure comuni che i bambini vedono ogni giorno." }, symbol: "★" },
    { id: "difficult", title: { en: "Difficult", it: "Difficile" }, description: { en: "More vegetables from the kitchen and garden.", it: "Altre verdure della cucina e dell'orto." }, symbol: "★★" },
  ],
  vehicles: [
    { id: "easy", title: { en: "Easy", it: "Facile" }, description: { en: "Familiar vehicles used on roads, rails, water, and in the sky.", it: "Veicoli comuni usati su strada, rotaia, acqua e nel cielo." }, symbol: "★" },
    { id: "difficult", title: { en: "Difficult", it: "Difficile" }, description: { en: "Construction machines, emergency vehicles, and special transport.", it: "Macchine da cantiere, mezzi di emergenza e trasporti speciali." }, symbol: "★★" },
  ],
  clothes: [
    { id: "easy", title: { en: "Easy", it: "Facile" }, description: { en: "Everyday clothes children know and wear.", it: "Vestiti di tutti i giorni che i bambini conoscono e indossano." }, symbol: "★" },
    { id: "difficult", title: { en: "Difficult", it: "Difficile" }, description: { en: "Seasonal clothes, accessories, and less familiar words.", it: "Vestiti stagionali, accessori e parole meno comuni." }, symbol: "★★" },
  ],
};

export default function LevelSelection({ category }) {
  const { language, t } = useLanguage();
  const levels = levelOptions[category.id] || [];

  return (
    <section className={`level-selection ${levels.length === 2 ? "has-two-levels" : ""}`}>
      <div className="section-heading">
        {category.icon ? <img className="game-title-icon" src={`/assets/images/interface/${category.icon}`} alt="" /> : <span className="game-title-emoji" aria-hidden="true">{category.emoji}</span>}
        <h1>{t("Choose a level", "Scegli un livello")}</h1>
      </div>
      <div className="level-grid">
        {levels.map((level) => (
          <article className={`level-card level-${level.id}`} key={level.id}>
            <span className="level-stars" aria-hidden="true">{level.symbol}</span>
            <h2>{level.title[language]}</h2>
            <p>{level.description[language]}</p>
            <Link className="card-button" to={`/games/${category.id}/${level.id}`}>{t("Play this level", "Gioca questo livello")}</Link>
          </article>
        ))}
      </div>
    </section>
  );
}
