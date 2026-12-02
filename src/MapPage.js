import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, Tooltip, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// TÜVTÜRK kurumsal renkleri (siteden alındı)
const BLUE = "#2A67AC";
const BLUE_DARK = "#1f4f88";
const GOLD = "#D68221";
const CREAM = "#f5f2ec";

// Türkiye geneli örnek muayene istasyonları
const STATIONS = [
  { id: 1, name: "TÜVTÜRK İstanbul - Hadımköy", city: "İstanbul", pos: [41.13, 28.68] },
  { id: 2, name: "TÜVTÜRK Ankara - Sincan", city: "Ankara", pos: [39.97, 32.58] },
  { id: 3, name: "TÜVTÜRK İzmir - Kemalpaşa", city: "İzmir", pos: [38.43, 27.42] },
  { id: 4, name: "TÜVTÜRK Bursa - Nilüfer", city: "Bursa", pos: [40.21, 28.95] },
  { id: 5, name: "TÜVTÜRK Antalya - Kepez", city: "Antalya", pos: [36.95, 30.71] },
  { id: 6, name: "TÜVTÜRK Adana - Seyhan", city: "Adana", pos: [37.0, 35.32] },
  { id: 7, name: "TÜVTÜRK Konya - Selçuklu", city: "Konya", pos: [37.93, 32.49] },
];

const CITIES = ["İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Konya", "Gaziantep", "Kayseri", "Samsun"];

// ---- Çizgi ikonlar ----
function Icon({ name, size = 30, color = "#fff" }) {
  const s = { width: size, height: size, stroke: color, strokeWidth: 1.7, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    search: <><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></>,
    steps: <><circle cx="6" cy="12" r="2.5" /><circle cx="18" cy="12" r="2.5" /><line x1="8.5" y1="12" x2="15.5" y2="12" /><path d="M12 7 v-3 M12 20 v-3" /></>,
    calc: <><rect x="5" y="3" width="14" height="18" rx="2" /><line x1="8" y1="7" x2="16" y2="7" /><line x1="8" y1="11" x2="9" y2="11" /><line x1="12" y1="11" x2="13" y2="11" /><line x1="8" y1="15" x2="9" y2="15" /><line x1="12" y1="15" x2="13" y2="15" /></>,
    pin: <><path d="M12 21s-7-5.6-7-11a7 7 0 0 1 14 0c0 5.4-7 11-7 11Z" /><circle cx="12" cy="10" r="2.6" /></>,
    doc: <><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" /><path d="M14 3v5h5" /><line x1="9" y1="13" x2="15" y2="13" /><line x1="9" y1="16" x2="13" y2="16" /></>,
    car: <><path d="M4 16v-3l2-5a2 2 0 0 1 1.9-1.3h8.2A2 2 0 0 1 18 7l2 5v3" /><path d="M4 16h16v2a1 1 0 0 1-1 1h-1a1 1 0 0 1-1-1 M7 19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-2" /><circle cx="7.5" cy="16" r="1.3" /><circle cx="16.5" cy="16" r="1.3" /></>,
    leaf: <><path d="M5 19c0-8 5-13 14-13 0 9-5 14-14 13Z" /><path d="M5 19c3-4 6-6 9-7" /></>,
  };
  return <svg viewBox="0 0 24 24" style={s}>{paths[name]}</svg>;
}

// ---- Sekizgen TÜVTÜRK logosu ----
function Logo({ size = 60 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <polygon points="30,4 70,4 96,30 96,70 70,96 30,96 4,70 4,30" fill="#dfe6ee" stroke="#9fb3c8" strokeWidth="3" />
      <polygon points="33,10 67,10 90,33 90,67 67,90 33,90 10,67 10,33" fill={BLUE} />
      <text x="50" y="46" fontFamily="Arial" fontSize="19" fontWeight="bold" fill="#fff" textAnchor="middle">TÜV</text>
      <text x="50" y="68" fontFamily="Arial" fontSize="19" fontWeight="bold" fill="#fff" textAnchor="middle">TÜRK</text>
    </svg>
  );
}

const NAV_LEFT = ["HİZMETLERİMİZ", "İSTASYONLAR", "MUAYENE REHBERİ", "SIKÇA SORULAN SORULAR"];
const NAV_RIGHT = ["DİJİTAL MUAYENE RAPORU", "HAKKIMIZDA", "SOSYAL SORUMLULUK", "İLETİŞİM"];

const SERVICES = [
  { icon: "search", label: "Araç Muayene Sorgulama" },
  { icon: "steps", label: "Adım Adım Araç Muayenesi" },
  { icon: "calc", label: "Gecikme Bedeli Hesaplama" },
  { icon: "pin", label: "Gezici İstasyon Programı" },
  { icon: "doc", label: "Dijital Muayene Raporu" },
  { icon: "car", label: "Araç Muayene İstasyonları" },
];

const NEWS = [
  { tag: "Duyuru", title: "Kredi Kartı Ödemesi Hakkında", text: "Tüm istasyonlarımızda kredi kartı, banka kartı veya nakit ile ödeme yapılabilmektedir.", c1: "#2A67AC", c2: "#4a82c4" },
  { tag: "Bilgilendirme", title: "Egzoz Gazı Emisyon Ölçümü", text: "Aracınızın egzoz gazı emisyon ölçümünü TÜVTÜRK istasyonlarında randevu almadan yaptırabilirsiniz.", c1: "#7cb342", c2: "#9ccc65" },
  { tag: "Hatırlatma", title: "Randevu İşlemleri Ücretsizdir", text: "Araç muayene randevularınızı resmi kanallardan hiçbir ücret ödemeden oluşturabilirsiniz.", c1: "#D68221", c2: "#e9a85a" },
];

function TopNavRow({ items, align }) {
  return (
    <div style={{ display: "flex", gap: 22, justifyContent: align, flexWrap: "wrap" }}>
      {items.map((t) => (
        <span key={t} style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: 0.3, cursor: "pointer", color: "#fff" }}>{t}</span>
      ))}
    </div>
  );
}

function MapPage() {
  const [plate, setPlate] = useState("");
  const [ruhsat, setRuhsat] = useState("");
  const [city, setCity] = useState("");
  const [result, setResult] = useState(null);

  const handleRandevu = (e) => {
    e.preventDefault();
    if (plate.trim().length < 5) { alert("Lütfen geçerli bir plaka giriniz (örn. 34 ABC 123)."); return; }
    const st = STATIONS.find((s) => s.city === city) || STATIONS[0];
    setResult({ plate, station: st.name });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#fff" }}>
      {/* HEADER */}
      <header style={{ background: BLUE, color: "#fff", position: "sticky", top: 0, zIndex: 1000, boxShadow: "0 2px 10px rgba(0,0,0,0.15)" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "10px 20px 14px" }}>
          {/* üst satır: arama + randevu */}
          <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 16, marginBottom: 8 }}>
            <Icon name="search" size={18} />
            <button style={{ background: "#fff", color: BLUE, border: "none", borderRadius: 8, padding: "8px 18px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>Randevu Al</button>
          </div>
          {/* alt satır: nav + logo */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
            <div style={{ flex: 1 }}><TopNavRow items={NAV_LEFT} align="flex-start" /></div>
            <div style={{ flex: "0 0 auto", padding: "0 10px" }}><Logo size={58} /></div>
            <div style={{ flex: 1 }}><TopNavRow items={NAV_RIGHT} align="flex-end" /></div>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section style={{ background: CREAM, borderBottom: "1px solid #e7e1d6" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "56px 20px 60px", textAlign: "center" }}>
          <h1 style={{ color: BLUE, fontSize: 40, fontWeight: 800, margin: "0 0 14px", lineHeight: 1.15 }}>
            Aracınızın muayene tarihi yaklaştı mı?
          </h1>
          <p style={{ color: BLUE, fontSize: 19, margin: "0 0 34px", opacity: 0.92 }}>
            Ücretsiz randevu alabilir, randevuyu güncelleyebilir veya iptal edebilirsiniz.
          </p>

          {/* FORM */}
          <form onSubmit={handleRandevu} style={{ maxWidth: 820, margin: "0 auto", textAlign: "left" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 18 }}>
              <div>
                <label style={{ display: "block", fontWeight: 700, color: "#2b3a4d", marginBottom: 7, fontSize: 15 }}>Plaka No</label>
                <input value={plate} onChange={(e) => setPlate(e.target.value.toUpperCase())} placeholder="Lütfen plakanızı yazın"
                  style={{ width: "100%", padding: "13px 14px", fontSize: 15, border: "1px solid #cfd6de", borderRadius: 8, background: "#fff" }} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: 700, color: "#2b3a4d", marginBottom: 7, fontSize: 15 }}>Ruhsat Seri ve No</label>
                <input value={ruhsat} onChange={(e) => setRuhsat(e.target.value.toUpperCase())} placeholder="Lütfen ruhsat seri ve no yazın"
                  style={{ width: "100%", padding: "13px 14px", fontSize: 15, border: "1px solid #cfd6de", borderRadius: 8, background: "#fff" }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-end", flexWrap: "wrap" }}>
              <div style={{ flex: "1 1 260px" }}>
                <label style={{ display: "block", fontWeight: 700, color: "#2b3a4d", marginBottom: 7, fontSize: 15 }}>Şehir</label>
                <select value={city} onChange={(e) => setCity(e.target.value)}
                  style={{ width: "100%", padding: "13px 14px", fontSize: 15, border: "1px solid #cfd6de", borderRadius: 8, background: "#fff", color: city ? "#1c2b3a" : "#98a3b0" }}>
                  <option value="">Lütfen şehir seçin</option>
                  {CITIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <button type="button" onClick={() => alert("Randevu güncelleme / iptal ekranı (demo).")}
                style={{ background: GOLD, color: "#fff", border: "none", borderRadius: 8, padding: "14px 24px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
                Güncelle / İptal et
              </button>
              <button type="submit"
                style={{ background: BLUE, color: "#fff", border: "none", borderRadius: 8, padding: "14px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
                Randevu Al
              </button>
            </div>
          </form>

          {result && (
            <div style={{ maxWidth: 820, margin: "22px auto 0", background: "#eaf1fa", border: "1px solid #bcd3ec", borderRadius: 10, padding: "14px 18px", textAlign: "left", color: BLUE_DARK, fontSize: 15 }}>
              <strong>{result.plate}</strong> plakalı aracınız için en uygun istasyon: <strong>{result.station}</strong>. En erken randevu: <strong>yarın 10:30</strong>.
            </div>
          )}
        </div>
      </section>

      {/* HİZMET ŞERİDİ */}
      <section style={{ background: BLUE }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: `repeat(${SERVICES.length + 1}, 1fr)`, minHeight: 130 }} className="tt-services">
          {SERVICES.map((s, i) => (
            <div key={i} style={{ padding: "22px 10px", textAlign: "center", color: "#fff", cursor: "pointer", borderRight: "1px solid rgba(255,255,255,0.14)", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, justifyContent: "center" }}>
              <Icon name={s.icon} size={34} />
              <span style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{s.label}</span>
            </div>
          ))}
          {/* yeşil egzoz kartı */}
          <div style={{ background: "#7cb342", padding: "22px 10px", textAlign: "center", color: "#fff", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, justifyContent: "center" }}>
            <Icon name="leaf" size={34} />
            <span style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.3 }}>Egzoz Gazı Emisyon Ölçümü</span>
          </div>
        </div>
      </section>

      {/* HABERLER VE DUYURULAR */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "56px 20px 20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 30, flexWrap: "wrap", gap: 12 }}>
          <h2 style={{ color: "#2b3a4d", fontSize: 26, fontWeight: 800, letterSpacing: 2, margin: 0 }}>HABERLER VE DUYURULAR</h2>
          <button style={{ background: "#fff", color: BLUE, border: `1.5px solid ${BLUE}`, borderRadius: 24, padding: "10px 22px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>TÜMÜNÜ GÖR</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
          {NEWS.map((n, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 12, overflow: "hidden", border: "1px solid #e8edf3", boxShadow: "0 4px 14px rgba(0,0,0,0.05)" }}>
              <div style={{ height: 150, background: `linear-gradient(135deg, ${n.c1} 0%, ${n.c2} 100%)`, display: "flex", alignItems: "flex-end", padding: 14 }}>
                <span style={{ background: "rgba(255,255,255,0.9)", color: "#2b3a4d", fontSize: 12, fontWeight: 700, padding: "4px 12px", borderRadius: 20 }}>{n.tag}</span>
              </div>
              <div style={{ padding: 20 }}>
                <h3 style={{ color: BLUE, fontSize: 18, fontWeight: 700, margin: "0 0 10px" }}>{n.title}</h3>
                <p style={{ color: "#5a6b7d", fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>{n.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* İSTASYON HARİTASI */}
      <section style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 20px 56px" }}>
        <h2 style={{ color: "#2b3a4d", fontSize: 26, fontWeight: 800, letterSpacing: 1, margin: "0 0 6px", textAlign: "center" }}>MUAYENE İSTASYONLARIMIZ</h2>
        <p style={{ color: "#5a6b7d", fontSize: 16, textAlign: "center", margin: "0 0 26px" }}>Size en yakın TÜVTÜRK istasyonunu haritadan bulun.</p>
        <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid #e2e8f0", boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}>
          <MapContainer center={[39.3, 35.0]} zoom={6} style={{ height: 440, width: "100%" }} scrollWheelZoom={true}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="" />
            {STATIONS.map((st) => (
              <Marker key={st.id} position={st.pos}>
                <Tooltip direction="top" offset={[0, -12]} className="tt-tooltip">{st.city}</Tooltip>
                <Popup>
                  <div style={{ fontWeight: 700, color: BLUE }}>{st.name}</div>
                  <div style={{ fontSize: 13, color: "#5a6b7d", marginBottom: 8 }}>{st.city}</div>
                  <button style={{ background: GOLD, color: "#fff", border: "none", borderRadius: 6, padding: "6px 12px", fontWeight: 700, cursor: "pointer" }}>Randevu Al</button>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background: BLUE, color: "#e4ecf5" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "46px 20px 24px", display: "grid", gridTemplateColumns: "auto 1fr 1fr 1.4fr", gap: 30 }} className="tt-footer">
          <div><Logo size={96} /></div>
          <div>
            {["İstasyonlar", "Hizmetlerimiz", "Muayene Rehberi"].map((t) => (
              <div key={t} style={{ fontWeight: 700, color: "#fff", marginBottom: 16, cursor: "pointer" }}>{t}</div>
            ))}
          </div>
          <div>
            {["Hakkımızda", "S.S.S.", "İletişim"].map((t) => (
              <div key={t} style={{ fontWeight: 700, color: "#fff", marginBottom: 16, cursor: "pointer" }}>{t}</div>
            ))}
          </div>
          <div>
            {["Site Haritası", "Bilgi Toplumu Hizmetleri", "Kullanım Koşulları", "Kişisel Verilerin Korunması", "KVKK Çerez İzinleri", "Çerez Politikası"].map((t) => (
              <div key={t} style={{ fontSize: 14, marginBottom: 12, cursor: "pointer" }}>{t}</div>
            ))}
          </div>
        </div>
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.18)", padding: "16px 20px", maxWidth: 1180, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
          <span style={{ fontSize: 13, opacity: 0.85 }}>Copyright © 2026. TÜVTÜRK tarzı demo. Resmi TÜVTÜRK ile bağlantısı yoktur.</span>
          <div style={{ display: "flex", gap: 16, fontSize: 18 }}>
            <span style={{ cursor: "pointer" }}>f</span>
            <span style={{ cursor: "pointer" }}>X</span>
            <span style={{ cursor: "pointer" }}>in</span>
          </div>
        </div>
      </footer>

      {/* WHATSAPP YARDIM HATTI */}
      <a href="https://wa.me/908502228888?text=Merhaba%2C%20ara%C3%A7%20muayene%20randevusu%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum."
        target="_blank" rel="noopener noreferrer" title="WhatsApp Yardım Hattı"
        style={{ position: "fixed", right: 24, bottom: 24, zIndex: 2000, display: "flex", alignItems: "center", gap: 10, background: "#25D366", color: "#fff", padding: "12px 18px 12px 14px", borderRadius: 50, boxShadow: "0 8px 24px rgba(37,211,102,0.45)", fontWeight: 700, fontSize: 15 }}>
        <svg width="26" height="26" viewBox="0 0 32 32" fill="#fff" aria-hidden="true">
          <path d="M16 .4C7.4.4.5 7.3.5 15.9c0 2.8.7 5.4 2 7.8L.3 31.6l8.1-2.1c2.3 1.2 4.9 1.9 7.6 1.9 8.6 0 15.5-6.9 15.5-15.5S24.6.4 16 .4zm0 28.3c-2.4 0-4.7-.6-6.7-1.8l-.5-.3-4.8 1.3 1.3-4.7-.3-.5a12.7 12.7 0 01-2-6.9C2.9 8.6 8.8 2.8 16 2.8s13.1 5.8 13.1 13.1S23.2 28.7 16 28.7zm7.2-9.8c-.4-.2-2.3-1.1-2.7-1.3-.4-.1-.6-.2-.9.2-.3.4-1 1.3-1.3 1.6-.2.3-.5.3-.9.1-.4-.2-1.7-.6-3.2-2-1.2-1-2-2.3-2.2-2.7-.2-.4 0-.6.2-.8.2-.2.4-.5.6-.7.2-.2.3-.4.4-.7.1-.3.1-.5 0-.7-.1-.2-.9-2.2-1.3-3-.3-.8-.7-.7-.9-.7h-.8c-.3 0-.7.1-1 .5-.4.4-1.4 1.3-1.4 3.3 0 1.9 1.4 3.8 1.6 4.1.2.3 2.8 4.3 6.8 6 .9.4 1.7.6 2.2.8.9.3 1.8.3 2.4.2.7-.1 2.3-.9 2.6-1.9.3-.9.3-1.7.2-1.9-.1-.1-.3-.2-.7-.4z"/>
        </svg>
        WhatsApp Destek
      </a>
    </div>
  );
}

export default MapPage;
