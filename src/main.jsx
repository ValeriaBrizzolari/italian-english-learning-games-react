import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { LanguageProvider } from "./context/LanguageContext.jsx";
import { initializeAudio } from "./services/audio.js";
import "./styles/global.css";

initializeAudio();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider><AuthProvider><App /></AuthProvider></LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
);
