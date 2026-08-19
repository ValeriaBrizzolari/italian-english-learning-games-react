import { Outlet } from "react-router-dom";
import Header from "./Header.jsx";
import Footer from "./Footer.jsx";

export default function AppLayout() {
  return (
    <div className="app-shell">
      <div className="bg-clouds" aria-hidden="true" />
      <Header />
      <main className="page-shell"><Outlet /></main>
      <Footer />
    </div>
  );
}
