import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ReceitaPage from "./pages/ReceitaPage";
import SimplesPage from "./pages/SimplesPage";
import CCCPage from "./pages/CCCPage";
import SuframaPage from "./pages/SuframaPage";
import GeoPage from "./pages/GeoPage";
import FiltroPage from "./pages/FiltroPage";


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/receita" element={<ReceitaPage />} />
      <Route path="/simples" element={<SimplesPage />} />
      <Route path="/ccc" element={<CCCPage />} />
      <Route path="/suframa" element={<SuframaPage />} />
      <Route path="/geo" element={<GeoPage />} />
      <Route path="/filtros" element={<FiltroPage />} />
    </Routes>
  );
}
