import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function Header() {
  const { user, signOut } = useAuth();
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link className="brand" to="/" onClick={closeMenu}>
          <span className="brand-icon"><img src="/assets/images/interface/earth-icon.png" alt="" /></span>
          <span className="brand-text">{t("Learn & Play", "Impara e Gioca")}</span>
        </Link>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" aria-label={t("Open navigation menu", "Apri il menu di navigazione")} onClick={() => setMenuOpen((open) => !open)}>
          <span></span><span></span><span></span>
        </button>
        <nav id="main-navigation" className={`nav-menu ${menuOpen ? "is-open" : ""}`} aria-label={t("Main navigation", "Navigazione principale")}>
          <NavLink to="/" onClick={closeMenu}>Home</NavLink>
          <a href="/#games" onClick={closeMenu}>{t("Games", "Giochi")}</a>
          <NavLink to="/profile" onClick={closeMenu}>{t("My progress", "I miei progressi")}</NavLink>
          {user ? (
            <button className="nav-text-button" type="button" onClick={() => { signOut(); closeMenu(); }}>{t("Log out", "Esci")}</button>
          ) : (
            <><NavLink to="/login" onClick={closeMenu}>{t("Log in", "Accedi")}</NavLink><NavLink className="signup-link" to="/signup" onClick={closeMenu}>{t("Sign up", "Registrati")}</NavLink></>
          )}
          <div className="site-language-toggle" aria-label={t("Website language", "Lingua del sito")}>
            <button type="button" className={language === "it" ? "is-active" : ""} aria-pressed={language === "it"} onClick={() => { setLanguage("it"); closeMenu(); }}>🇮🇹 Italiano</button>
            <button type="button" className={language === "en" ? "is-active" : ""} aria-pressed={language === "en"} onClick={() => { setLanguage("en"); closeMenu(); }}>English 🇬🇧</button>
          </div>
        </nav>
      </div>
    </header>
  );
}
