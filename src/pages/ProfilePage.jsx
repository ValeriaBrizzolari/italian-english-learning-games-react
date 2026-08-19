import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { getProgress } from "../services/progress.js";
import { categories } from "../data/categories.js";
import { useLanguage } from "../context/LanguageContext.jsx";

export default function ProfilePage() {
  const { user, configured, loading } = useAuth();
  const { language, t } = useLanguage();
  const [results, setResults] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    getProgress(user.id).then(setResults).catch((problem) => setError(problem.message));
  }, [user]);

  const summaries = useMemo(() => categories.map((category) => {
    const games = results.filter((result) => result.category === category.id);
    const best = games.reduce((highest, result) => Math.max(highest, result.score), 0);
    return { ...category, gamesPlayed: games.length, best, total: games[0]?.total_questions ?? category.items.length };
  }), [results]);

  if (loading) return <section className="profile-card"><p>{t("Loading your progress…", "Caricamento dei progressi…")}</p></section>;
  if (!configured) return <section className="profile-card"><h1>{t("My progress", "I miei progressi")}</h1><p>{t("Account saving will become available after Supabase is connected. Guest games already work normally.", "Il salvataggio sarà disponibile dopo il collegamento di Supabase. I giochi come ospite funzionano già normalmente.")}</p><Link className="btn btn-primary" to="/#games">{t("Play as guest", "Gioca come ospite")}</Link></section>;
  if (!user) return <section className="profile-card"><h1>{t("Save your progress", "Salva i tuoi progressi")}</h1><p>{t("Log in or create an account to keep separate scores for every game.", "Accedi o crea un account per conservare punteggi separati per ogni gioco.")}</p><div className="result-actions"><Link className="btn btn-primary" to="/login">{t("Log in", "Accedi")}</Link><Link className="btn btn-secondary" to="/signup">{t("Sign up", "Registrati")}</Link></div></section>;

  return (
    <section className="profile-card">
      <p className="eyebrow">{t("Signed in as", "Accesso effettuato come")} {user.email}</p>
      <h1>{t("My progress", "I miei progressi")}</h1>
      {error && <p role="alert">{error}</p>}
      <div className="progress-cards">{summaries.map((summary) => (
        <article className={`progress-card ${summary.id}-progress`} key={summary.id}>
          {summary.icon ? <img src={`/assets/images/interface/${summary.icon}`} alt="" /> : <span className="profile-icon-emoji" aria-hidden="true">{summary.emoji}</span>}
          <h2>{summary.title[language]}</h2>
          <p className="best-score">{summary.gamesPlayed ? `${summary.best}/${summary.total}` : "—"}</p>
          <p>{t("Best score", "Miglior punteggio")} · {summary.gamesPlayed} {summary.gamesPlayed === 1 ? t("game played", "partita giocata") : t("games played", "partite giocate")}</p>
          <Link className="card-button" to={`/games/${summary.id}`}>{t("Play", "Gioca")}: {summary.title[language]}</Link>
        </article>
      ))}</div>
    </section>
  );
}
