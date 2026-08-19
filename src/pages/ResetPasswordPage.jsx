import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { supabase } from "../lib/supabase.js";

export default function ResetPasswordPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [checking, setChecking] = useState(true);
  const [canReset, setCanReset] = useState(false);

  useEffect(() => {
    if (!supabase) {
      setChecking(false);
      return;
    }
    supabase.auth.getSession().then(({ data }) => {
      setCanReset(Boolean(data.session));
      setChecking(false);
    });
  }, []);

  async function submit(event) {
    event.preventDefault();
    if (password !== confirmation) return setMessage(t("The passwords do not match.", "Le password non corrispondono."));
    setBusy(true);
    setMessage("");
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setMessage(error.message);
    await supabase.auth.signOut();
    navigate("/login", { replace: true });
  }

  if (checking) return <section className="auth-form"><p>{t("Checking your reset link…", "Controllo del link…")}</p></section>;

  if (!canReset) return (
    <section className="auth-form">
      <div className="auth-icon" aria-hidden="true">🔒</div>
      <h1>{t("Reset link unavailable", "Link non disponibile")}</h1>
      <p>{t("This reset link is invalid or has expired. Request a new one.", "Questo link non è valido o è scaduto. Richiedine uno nuovo.")}</p>
      <Link className="guest-link" to="/forgot-password">{t("Request another link", "Richiedi un altro link")}</Link>
    </section>
  );

  return (
    <form className="auth-form" onSubmit={submit}>
      <div className="auth-icon" aria-hidden="true">🔒</div>
      <h1>{t("Choose a new password", "Scegli una nuova password")}</h1>
      <label>{t("New password", "Nuova password")}<input value={password} onChange={(event) => setPassword(event.target.value)} type="password" minLength="8" autoComplete="new-password" required /></label>
      <label>{t("Confirm new password", "Conferma la nuova password")}<input value={confirmation} onChange={(event) => setConfirmation(event.target.value)} type="password" minLength="8" autoComplete="new-password" required /></label>
      <button className="auth-primary" type="submit" disabled={busy}>{busy ? t("Please wait…", "Attendi…") : t("Save new password", "Salva la nuova password")}</button>
      {message && <p className="form-message" role="status">{message}</p>}
    </form>
  );
}
