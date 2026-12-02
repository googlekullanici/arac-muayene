import React from "react";
import { Link } from "react-router-dom";
import Layout from "../Layout";
import { BLUE, GOLD, CREAM, PageBanner } from "../theme";

const STEPS = [
  { t: "Randevu Alın", d: "Plakanızı girerek size en yakın istasyon ve uygun randevu tarihini ücretsiz seçin." },
  { t: "Belgelerinizi Hazırlayın", d: "Ruhsat, zorunlu trafik sigortası ve varsa LPG/CNG montaj belgesini hazırlayın." },
  { t: "Giriş ve Kayıt", d: "Randevu saatinde istasyona gelin; araç ve belge bilgileriniz sisteme kaydedilir." },
  { t: "Fren ve Süspansiyon Testi", d: "Fren performansı, el freni ve süspansiyon sistemi test cihazlarıyla ölçülür." },
  { t: "Far, Işık ve Alt Takım Kontrolü", d: "Far ayarları, sinyalizasyon ve alt takım (rot, rotil, lastik) kontrol edilir." },
  { t: "Egzoz Emisyon Ölçümü", d: "Aracın egzoz gazı emisyon değerleri ölçülerek çevre standartlarına uygunluğu denetlenir." },
  { t: "Sonuç ve Rapor", d: "Muayene raporunuz anında hazırlanır. Ağır kusur yoksa aracınız trafiğe uygundur." },
];

export default function Rehber() {
  return (
    <Layout>
      <PageBanner title="Adım Adım Araç Muayenesi" crumb="MUAYENE REHBERİ" />
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px 20px" }}>
        <p style={{ color: "#4a5a6b", fontSize: 16, lineHeight: 1.7, margin: "0 0 34px" }}>
          Araç muayeneniz, randevu alımından rapor teslimine kadar aşağıdaki adımlarla ortalama 20 dakikada tamamlanır.
        </p>
        <div style={{ position: "relative" }}>
          {STEPS.map((s, i) => (
            <div key={i} style={{ display: "flex", gap: 20, paddingBottom: 26 }}>
              <div style={{ flex: "0 0 auto", display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 44, height: 44, borderRadius: "50%", background: BLUE, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18 }}>{i + 1}</div>
                {i < STEPS.length - 1 && <div style={{ width: 2, flex: 1, background: "#d9e2ec", marginTop: 4 }} />}
              </div>
              <div style={{ background: CREAM, borderRadius: 12, padding: "16px 20px", flex: 1 }}>
                <h3 style={{ color: BLUE, fontSize: 17, fontWeight: 700, margin: "0 0 6px" }}>{s.t}</h3>
                <p style={{ color: "#5a6b7d", fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>{s.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <Link to="/randevu" style={{ background: GOLD, color: "#fff", borderRadius: 8, padding: "14px 30px", fontWeight: 700, fontSize: 16, display: "inline-block" }}>Hemen Ücretsiz Randevu Al</Link>
        </div>
      </div>
    </Layout>
  );
}
