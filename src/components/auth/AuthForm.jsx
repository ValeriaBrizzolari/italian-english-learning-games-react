import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../../lib/supabase.js";
import { useLanguage } from "../../context/LanguageContext.jsx";

export default function AuthForm({ mode }) {
  const isLogin = mode === "login";
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    if (!supabase) return setMessage(t("Supabase has not been connected yet. You can still play as a guest.", "Supabase non è ancora collegato. Puoi comunque giocare come ospite."));
    setBusy(true);
    setMessage("");
    const result = isLogin
      ? await supabase.auth.signInWithPassword({ email, password })
      : await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } });
    setBusy(false);
    if (result.error) return setMessage(result.error.message);
    if (!isLogin && !result.data.session) return setMessage(t("Check your email to confirm your account, then log in.", "Controlla la tua email per confermare l'account, poi accedi."));
    navigate("/profile");
  }

  async function continueWithGoogle() {
    if (!supabase) return setMessage(t("Supabase has not been connected yet. You can still play as a guest.", "Supabase non è ancora collegato. Puoi comunque giocare come ospite."));
    const { error } = await supabase.auth.signInWithOAuth({ provider: "google", options: { redirectTo: `${window.location.origin}/profile` } });
    if (error) setMessage(error.message);
  }

  return (
    <form className="auth-form" onSubmit={submit}>
      <div className="auth-icon" aria-hidden="true">🌍</div>
      <h1>{isLogin ? t("Welcome back", "Bentornato") : t("Create an account", "Crea un account")}</h1>
      <p>{isLogin ? t("Log in to see your saved progress.", "Accedi per vedere i progressi salvati.") : t("Save your scores and continue learning anytime.", "Salva i tuoi punteggi e continua a imparare quando vuoi.")}</p>
      <label>Email<input value={email} onChange={(event) => setEmail(event.target.value)} type="email" autoComplete="email" required /></label>
      <label>{t("Password", "Password")}<input value={password} onChange={(event) => setPassword(event.target.value)} type="password" minLength="8" autoComplete={isLogin ? "current-password" : "new-password"} required /></label>
      {isLogin && <Link className="forgot-password-link" to="/forgot-password">{t("Forgot your password?", "Hai dimenticato la password?")}</Link>}
      <button className="auth-primary" type="submit" disabled={busy}>{busy ? t("Please wait…", "Attendi…") : isLogin ? t("Log in", "Accedi") : t("Sign up", "Registrati")}</button>
      <div className="auth-divider"><span>{t("or", "oppure")}</span></div>
      <button className="google-button" type="button" onClick={continueWithGoogle}>{t("Continue with Google", "Continua con Google")}</button>
      {message && <p className="form-message" role="status">{message}</p>}
      <p>{isLogin ? <>{t("New here?", "Non hai un account?")} <Link to="/signup">{t("Create an account", "Crea un account")}</Link></> : <>{t("Already registered?", "Hai già un account?")} <Link to="/login">{t("Log in", "Accedi")}</Link></>}</p>
      <Link className="guest-link" to="/#games">{t("Continue as a guest", "Continua come ospite")}</Link>
    </form>
  );
}
