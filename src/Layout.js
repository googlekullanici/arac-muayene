import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { BLUE, GOLD, Logo, Icon } from "./theme";
import { getSettings, loadSettings } from "./settings";

const NAV_LEFT = [
  { t: "HİZMETLERİMİZ", to: "/hizmetlerimiz" },
  { t: "İSTASYONLAR", to: "/istasyonlar" },
  { t: "MUAYENE REHBERİ", to: "/muayene-rehberi" },
  { t: "SIKÇA SORULAN SORULAR", to: "/sss" },
];
const NAV_RIGHT = [
  { t: "DİJİTAL MUAYENE RAPORU", to: "/hizmetlerimiz" },
  { t: "HAKKIMIZDA", to: "/hakkimizda" },
  { t: "SOSYAL SORUMLULUK", to: "/hakkimizda" },
  { t: "İLETİŞİM", to: "/iletisim" },
];

function NavRow({ items }) {
  return (
    <div style={{ flex: 1, display: "flex", justifyContent: "space-evenly", alignItems: "center", flexWrap: "wrap", gap: 10 }}>
      {items.map((n) => (
        <Link key={n.t} to={n.to} style={{ fontSize: 13.5, fontWeight: 700, letterSpacing: 0.3, color: "#fff", textAlign: "center", lineHeight: 1.3, maxWidth: 96 }}>{n.t}</Link>
      ))}
    </div>
  );
}

export function Header() {
  return (
    <header style={{ background: BLUE, color: "#fff", position: "sticky", top: 0, zIndex: 1000, boxShadow: "0 2px 10px rgba(0,0,0,0.15)" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "10px 20px 14px" }}>
        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 16, marginBottom: 8 }}>
          <Icon name="search" size={18} />
          <Link to="/randevu" style={{ background: "#fff", color: BLUE, borderRadius: 8, padding: "8px 18px", fontWeight: 700, fontSize: 13 }}>Randevu Al</Link>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, minHeight: 92 }}>
          <NavRow items={NAV_LEFT} />
          <Link to="/" style={{ flex: "0 0 auto", padding: "0 14px" }}><Logo size={66} /></Link>
          <NavRow items={NAV_RIGHT} />
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  const col = (items, bold) =>
    items.map((t) => (
      <div key={t} style={{ fontWeight: bold ? 700 : 400, color: bold ? "#fff" : "#e4ecf5", marginBottom: bold ? 16 : 12, fontSize: bold ? 15 : 14, cursor: "pointer" }}>{t}</div>
    ));
  return (
    <footer style={{ background: BLUE, color: "#e4ecf5", marginTop: 40 }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "46px 20px 24px", display: "grid", gridTemplateColumns: "auto 1fr 1fr 1.4fr", gap: 30 }} className="tt-footer">
        <div><Logo size={96} /></div>
        <div>{col(["İstasyonlar", "Hizmetlerimiz", "Muayene Rehberi"], true)}</div>
        <div>{col(["Hakkımızda", "S.S.S.", "İletişim"], true)}</div>
        <div>{col(["Site Haritası", "Bilgi Toplumu Hizmetleri", "Kullanım Koşulları", "Kişisel Verilerin Korunması", "KVKK Çerez İzinleri", "Çerez Politikası"], false)}</div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.18)", padding: "16px 20px", maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <span style={{ fontSize: 13, opacity: 0.85 }}>Copyright © 2026. TÜVTÜRK tarzı demo. Resmi TÜVTÜRK ile bağlantısı yoktur.</span>
        <div style={{ display: "flex", gap: 16, fontSize: 16, fontWeight: 700 }}>
          <span style={{ cursor: "pointer" }}>f</span>
          <span style={{ cursor: "pointer" }}>X</span>
          <span style={{ cursor: "pointer" }}>in</span>
        </div>
      </div>
    </footer>
  );
}

export function WhatsApp({ raised }) {
  const [wa, setWa] = useState(getSettings().whatsapp || "908502228888");
  useEffect(() => { loadSettings().then((x) => setWa(x.whatsapp || "908502228888")); }, []);
  return (
    <a href={`https://wa.me/${wa}?text=Merhaba%2C%20ara%C3%A7%20muayene%20randevusu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.`}
      target="_blank" rel="noopener noreferrer" title="WhatsApp Yardım Hattı"
      style={{ position: "fixed", right: 24, bottom: raised ? 108 : 24, zIndex: 2500, transition: "bottom 0.25s", display: "flex", alignItems: "center", gap: 10, background: "#25D366", color: "#fff", padding: "12px 18px 12px 14px", borderRadius: 50, boxShadow: "0 8px 24px rgba(37,211,102,0.45)", fontWeight: 700, fontSize: 15 }}>
      <svg width="26" height="26" viewBox="0 0 32 32" fill="#fff" aria-hidden="true">
        <path d="M16 .4C7.4.4.5 7.3.5 15.9c0 2.8.7 5.4 2 7.8L.3 31.6l8.1-2.1c2.3 1.2 4.9 1.9 7.6 1.9 8.6 0 15.5-6.9 15.5-15.5S24.6.4 16 .4zm0 28.3c-2.4 0-4.7-.6-6.7-1.8l-.5-.3-4.8 1.3 1.3-4.7-.3-.5a12.7 12.7 0 01-2-6.9C2.9 8.6 8.8 2.8 16 2.8s13.1 5.8 13.1 13.1S23.2 28.7 16 28.7zm7.2-9.8c-.4-.2-2.3-1.1-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1-2-2.3-2.2-2.7-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7-.1-.2-.9-2.2-1.3-3-.3-.8-.7-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.4 1.3-1.4 3.3 0 1.9 1.4 3.8 1.6 4.1.2.3 2.8 4.3 6.8 6 .9.4 1.7.6 2.2.8.9.3 1.8.3 2.4.2.7-.1 2.3-.9 2.6-1.9.3-.9.3-1.7.2-1.9-.1-.1-.3-.2-.7-.4z"/>
      </svg>
      WhatsApp Destek
    </a>
  );
}

export function CookieBanner({ open, onClose }) {
  if (!open) return null;
  const btn = (bg) => ({ background: bg, color: "#fff", border: "none", borderRadius: 8, padding: "11px 18px", fontWeight: 700, fontSize: 13.5, cursor: "pointer", whiteSpace: "nowrap" });
  return (
    <div style={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 3000, background: "#1f2b3a", color: "#dfe6ee", boxShadow: "0 -6px 24px rgba(0,0,0,0.25)" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "16px 20px", display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap" }}>
        <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, flex: "1 1 340px" }}>
          Bu web sitesi, deneyiminizi iyileştirmek için çerezler kullanır. Siteyi kullanmaya devam ederek çerez kullanımını kabul etmiş olursunuz. Çerez tercihlerinizi dilediğiniz zaman güncelleyebilirsiniz. (Bu bir demo çerez bildirimidir.)
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <button onClick={onClose} style={btn("#546274")}>Tercihleri Yönet</button>
          <button onClick={onClose} style={btn("#546274")}>Hepsini Reddet</button>
          <button onClick={onClose} style={btn(GOLD)}>Tüm Çerezlere İzin Ver</button>
        </div>
      </div>
    </div>
  );
}

export default function Layout({ children }) {
  const [cookieOpen, setCookieOpen] = useState(() => {
    try { return localStorage.getItem("tt_cookie") !== "1"; } catch { return true; }
  });
  const closeCookie = () => {
    try { localStorage.setItem("tt_cookie", "1"); } catch {}
    setCookieOpen(false);
  };
  return (
    <div style={{ minHeight: "100vh", background: "#fff", display: "flex", flexDirection: "column" }}>
      <Header />
      <main style={{ flex: 1 }}>{children}</main>
      <Footer />
      <WhatsApp raised={cookieOpen} />
      <CookieBanner open={cookieOpen} onClose={closeCookie} />
    </div>
  );
}
