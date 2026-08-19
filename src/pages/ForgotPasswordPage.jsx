import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext.jsx";
import { supabase } from "../lib/supabase.js";

export default function ForgotPasswordPage() {
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (!supabase) return setMessage(t("Supabase has not been connected yet.", "Supabase non è ancora collegato."));
    setBusy(true);
    setMessage("");
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    setBusy(false);
    setMessage(error
      ? error.message
      : t("Check your email for a password reset link.", "Controlla la tua email per il link di reimpostazione della password."));
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <div className="auth-icon" aria-hidden="true">🔑</div>
      <h1>{t("Reset your password", "Reimposta la password")}</h1>
      <p>{t("Enter your email and we will send you a secure reset link.", "Inserisci la tua email e ti invieremo un link sicuro.")}</p>
      <label>Email<input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" required /></label>
      <button className="auth-primary" type="submit" disabled={busy}>{busy ? t("Please wait…", "Attendi…") : t("Send reset link", "Invia il link")}</button>
      {message && <p className="form-message" role="status">{message}</p>}
      <Link className="guest-link" to="/login">{t("Back to log in", "Torna all'accesso")}</Link>
    </form>
  );
}
