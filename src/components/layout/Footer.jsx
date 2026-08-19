import { useLanguage } from "../../context/LanguageContext.jsx";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="site-footer">
      {t("Made with care for playful language learning. © 2026 Valeria Brizzolari. All rights reserved.", "Creato con cura per imparare le lingue giocando. © 2026 Valeria Brizzolari. Tutti i diritti riservati.")}
    </footer>
  );
}
