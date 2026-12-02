import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { apiPing } from "./api";
import Home from "./pages/Home";
import Hizmetler from "./pages/Hizmetler";
import Istasyonlar from "./pages/Istasyonlar";
import Rehber from "./pages/Rehber";
import Fiyatlar from "./pages/Fiyatlar";
import Belgeler from "./pages/Belgeler";
import SSS from "./pages/SSS";
import Hakkimizda from "./pages/Hakkimizda";
import Iletisim from "./pages/Iletisim";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import Randevu from "./pages/Randevu";

function App() {
  // Render ücretsiz plan 15 dk'da uyur; site açıkken 14 dk'da bir boş istek atıp uyanık tutar.
  useEffect(() => {
    apiPing();
    const t = setInterval(apiPing, 14 * 60 * 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hizmetlerimiz" element={<Hizmetler />} />
        <Route path="/istasyonlar" element={<Istasyonlar />} />
        <Route path="/muayene-rehberi" element={<Rehber />} />
        <Route path="/muayene-rehberi/fiyatlar" element={<Fiyatlar />} />
        <Route path="/muayene-rehberi/belgeler" element={<Belgeler />} />
        <Route path="/sss" element={<SSS />} />
        <Route path="/hakkimizda" element={<Hakkimizda />} />
        <Route path="/iletisim" element={<Iletisim />} />
        <Route path="/randevu" element={<Randevu />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
