import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CityInput from "../CityInput";
import { MapContainer, TileLayer, Marker, Tooltip, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Layout from "../Layout";
import { BLUE, GOLD, CREAM, Icon, STATIONS, nearestStation, isValidPlate } from "../theme";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const SERVICES = [
  { icon: "search", label: "Araç Muayene Sorgulama", to: "/muayene-rehberi" },
  { icon: "steps", label: "Adım Adım Araç Muayenesi", to: "/muayene-rehberi" },
  { icon: "calc", label: "Gecikme Bedeli Hesaplama", to: "/muayene-rehberi/fiyatlar" },
  { icon: "pin", label: "Gezici İstasyon Programı", to: "/istasyonlar" },
  { icon: "doc", label: "Dijital Muayene Raporu", to: "/hizmetlerimiz" },
  { icon: "car", label: "Araç Muayene İstasyonları", to: "/istasyonlar" },
];

const NEWS = [
  { tag: "Duyuru", title: "Kredi Kartı Ödemesi Hakkında", text: "Tüm istasyonlarımızda kredi kartı, banka kartı veya nakit ile ödeme yapılabilmektedir.", c1: "#2A67AC", c2: "#4a82c4" },
  { tag: "Bilgilendirme", title: "Egzoz Gazı Emisyon Ölçümü", text: "Aracınızın egzoz gazı emisyon ölçümünü TÜVTÜRK istasyonlarında randevu almadan yaptırabilirsiniz.", c1: "#7cb342", c2: "#9ccc65" },
  { tag: "Hatırlatma", title: "Randevu İşlemleri Ücretsizdir", text: "Araç muayene randevularınızı resmi kanallardan hiçbir ücret ödemeden oluşturabilirsiniz.", c1: "#D68221", c2: "#e9a85a" },
];

const REMIND_TABS = ["Muayeneden Önce", "Muayene Esnasında", "Muayene Değerlendirme", "Basit Kontroller"];
const REMIND = [
  [
    "Ücretsiz randevunuzu alınız. Online randevu ile daha hızlı ve kolay hizmet alabilirsiniz.",
    "Aracınızın borç (trafik cezası, vergi) durumunu kontrol ediniz.",
    "Geçerli egzoz gazı emisyon ölçümünüzü kontrol ediniz.",
    "Gerekli belgelerin (ruhsat, trafik sigortası) yanınızda olması gerekmektedir.",
    "Muayene öncesi aracınızın temel kontrollerini yaptırınız.",
  ],
  [
    "Randevu saatinizde istasyonda hazır bulununuz.",
    "Görevli personelin yönlendirmelerini takip ediniz.",
    "Test sırasında aracınızı personel talimatına göre kullanınız.",
    "Araç içinde mümkünse yalnızca sürücü bulunmalıdır.",
  ],
  [
    "Muayene sonucunuz Kusursuz, Hafif Kusurlu, Ağır Kusurlu veya Emniyetsiz olabilir.",
    "Ağır kusurlu veya emniyetsiz bulunan araçlar onaylanmaz.",
    "Ücretli muayene tarihinden itibaren 1 ay içinde ücretsiz muayene tekrarı hakkınız vardır.",
    "Muayene raporunuzu dijital olarak görüntüleyebilirsiniz.",
  ],
  [
    "Lastik diş derinliği ve basıncını kontrol ediniz.",
    "Far, stop ve sinyal lambalarının çalıştığından emin olunuz.",
    "Cam suyu seviyesini ve sileceklerin durumunu kontrol ediniz.",
    "Fren ve el freni performansını gözden geçiriniz.",
  ],
];

export default function Home() {
  const [plate, setPlate] = useState("");
  const [ruhsat, setRuhsat] = useState("");
  const [city, setCity] = useState("");
  const [rTab, setRTab] = useState(0);

  const near = nearestStation(city);
  const navigate = useNavigate();

  const handleRandevu = (e) => {
    e.preventDefault();
    if (!isValidPlate(plate)) { alert("Lütfen geçerli bir plaka giriniz (örn. 34 ABC 123)."); return; }
    navigate("/randevu", { state: { plate, ruhsat, city } });
  };

  return (
    <Layout>
      {/* HERO */}
      <section style={{ background: CREAM, borderBottom: "1px solid #e7e1d6" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto", padding: "56px 20px 60px", textAlign: "center" }}>
          <h1 style={{ color: BLUE, fontSize: 40, fontWeight: 800, margin: "0 0 14px", lineHeight: 1.15 }}>Aracınızın muayene tarihi yaklaştı mı?</h1>
          <p style={{ color: BLUE, fontSize: 19, margin: "0 0 34px", opacity: 0.92 }}>Ücretsiz randevu alabilir, randevuyu güncelleyebilir veya iptal edebilirsiniz.</p>
          <form onSubmit={handleRandevu} style={{ maxWidth: 820, margin: "0 auto", textAlign: "left" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 18 }}>
              <div>
                <label style={{ display: "block", fontWeight: 700, color: "#2b3a4d", marginBottom: 7, fontSize: 15 }}>Plaka No</label>
                <input value={plate} onChange={(e) => setPlate(e.target.value.toUpperCase())} placeholder="Lütfen plakanızı yazın" style={{ width: "100%", padding: "13px 14px", fontSize: 15, border: "1px solid #cfd6de", borderRadius: 8 }} />
              </div>
              <div>
                <label style={{ display: "block", fontWeight: 700, color: "#2b3a4d", marginBottom: 7, fontSize: 15 }}>Ruhsat Seri ve No</label>
                <input value={ruhsat} onChange={(e) => setRuhsat(e.target.value.toUpperCase())} placeholder="Lütfen ruhsat seri ve no yazın" style={{ width: "100%", padding: "13px 14px", fontSize: 15, border: "1px solid #cfd6de", borderRadius: 8 }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 16, alignItems: "flex-end", flexWrap: "wrap" }}>
              <div style={{ flex: "1 1 260px" }}>
                <label style={{ display: "block", fontWeight: 700, color: "#2b3a4d", marginBottom: 7, fontSize: 15 }}>Şehir (81 il)</label>
                <CityInput value={city} onChange={setCity} placeholder="Şehir yazın (örn. ist...)" style={{ width: "100%", padding: "13px 14px", fontSize: 15, border: "1px solid #cfd6de", borderRadius: 8, boxSizing: "border-box" }} />
                {near && (
                  <div style={{ marginTop: 6, fontSize: 13, color: BLUE, fontWeight: 600 }}>
                    📍 En yakın istasyon: {near.station.name} (~{near.km} km)
                  </div>
                )}
              </div>
              <button type="button" onClick={() => alert("Randevu güncelleme / iptal ekranı (demo).")} style={{ background: GOLD, color: "#fff", border: "none", borderRadius: 8, padding: "14px 24px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Güncelle / İptal et</button>
              <button type="submit" style={{ background: BLUE, color: "#fff", border: "none", borderRadius: 8, padding: "14px 28px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Randevu Al</button>
            </div>
          </form>
        </div>
      </section>

      {/* HİZMET ŞERİDİ */}
      <section style={{ background: BLUE }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", display: "grid", gridTemplateColumns: `repeat(${SERVICES.length + 1}, 1fr)`, minHeight: 130 }} className="tt-services">
          {SERVICES.map((s, i) => (
            <Link key={i} to={s.to} style={{ padding: "22px 10px", textAlign: "center", color: "#fff", borderRight: "1px solid rgba(255,255,255,0.14)", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, justifyContent: "center" }}>
              <Icon name={s.icon} size={34} />
              <span style={{ fontSize: 13, fontWeight: 600, lineHeight: 1.3 }}>{s.label}</span>
            </Link>
          ))}
          <Link to="/hizmetlerimiz" style={{ background: "#7cb342", padding: "22px 10px", textAlign: "center", color: "#fff", display: "flex", flexDirection: "column", alignItems: "center", gap: 12, justifyContent: "center" }}>
            <Icon name="leaf" size={34} />
            <span style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.3 }}>Egzoz Gazı Emisyon Ölçümü</span>
          </Link>
        </div>
      </section>

      {/* HABERLER */}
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

      {/* HARİTA */}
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
                  <Link to="/randevu" style={{ background: GOLD, color: "#fff", borderRadius: 6, padding: "6px 12px", fontWeight: 700, display: "inline-block" }}>Randevu Al</Link>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </section>

      {/* ÖNEMLİ HATIRLATMALAR */}
      <section style={{ background: CREAM, borderTop: "1px solid #e7e1d6" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "56px 20px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 26, flexWrap: "wrap", gap: 12 }}>
            <h2 style={{ color: "#2b3a4d", fontSize: 24, fontWeight: 800, letterSpacing: 1, margin: 0 }}>ARAÇ MUAYENE SÜREÇLERİ HAKKINDA ÖNEMLİ HATIRLATMALAR</h2>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
            {REMIND_TABS.map((t, i) => (
              <button key={t} onClick={() => setRTab(i)} style={{ background: rTab === i ? BLUE : "#fff", color: rTab === i ? "#fff" : BLUE, border: `1.5px solid ${BLUE}`, borderRadius: 24, padding: "9px 18px", fontWeight: 700, fontSize: 13.5, cursor: "pointer" }}>{t}</button>
            ))}
          </div>
          <div style={{ background: `linear-gradient(135deg, ${BLUE} 0%, #1b3c66 100%)`, borderRadius: 16, padding: "30px 34px", boxShadow: "0 10px 30px rgba(0,0,0,0.12)" }}>
            {REMIND[rTab].map((item, i) => (
              <div key={i} style={{ display: "flex", gap: 20, alignItems: "center", padding: "16px 0", borderBottom: i < REMIND[rTab].length - 1 ? "1px solid rgba(255,255,255,0.12)" : "none" }}>
                <div style={{ flex: "0 0 auto", width: i === 0 ? 50 : 38, height: i === 0 ? 50 : 38, borderRadius: "50%", background: i === 0 ? GOLD : "rgba(255,255,255,0.16)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: i === 0 ? 21 : 16 }}>{i + 1}</div>
                <div style={{ color: "#eaf1fa", fontSize: 15.5, lineHeight: 1.5, fontWeight: i === 0 ? 700 : 400 }}>{item}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
