import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
export default function NotFoundPage() { const { t } = useLanguage(); return <section><h1>{t("Page not found", "Pagina non trovata")}</h1><Link to="/">{t("Return home", "Torna alla home")}</Link></section>; }
