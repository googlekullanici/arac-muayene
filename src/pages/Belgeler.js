import React from "react";
import Layout from "../Layout";
import { BLUE, GOLD, PageBanner } from "../theme";

const DOCS = [
  { t: "Ruhsat (Trafik Tescil Belgesi)", d: "Aracınızın ruhsatı muayene sırasında mutlaka yanınızda olmalıdır. Satış/devir işlemlerinde, noter tarafından verilen geçerlilik tarihi dolmamış \"EK-44 Araç Tesciline İlişkin Geçici Belge\" ile gelinmelidir." },
  { t: "Trafik Sigortası", d: "Zorunlu trafik sigortanızın geçerlilik tarihini muayene öncesinde kontrol edin. İnsan taşımada kullanılmayan motorlu bisiklet römorkları hariç tüm araçlar için zorunludur." },
  { t: "Vekalet Durumu", d: "Muayeneye getireceğiniz araç size ait değilse, T.C. kimlik numaranızı gösteren nüfus cüzdanı, ehliyet veya pasaportunuzu yanınızda bulundurmanız gerekir." },
  { t: "LPG / CNG'li Araçlar", d: "LPG/CNG tankının üzerindeki etiket bilgilerinin okunur olması gerekir. Tadilat sonrası muayenelerde \"Yakıt Sistemi Montaj Belgesi\" ile gelinmesi zorunludur." },
];

export default function Belgeler() {
  return (
    <Layout>
      <PageBanner title="Gerekli Belgeler" crumb="MUAYENE REHBERİ" />
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px 20px" }}>
        <p style={{ color: "#4a5a6b", fontSize: 16, lineHeight: 1.7, margin: "0 0 30px" }}>
          Periyodik araç muayenesi için aşağıdaki belgelerin asıllarının muayene sırasında yanınızda bulunması gerekmektedir.
        </p>
        <div style={{ display: "grid", gap: 16 }}>
          {DOCS.map((d, i) => (
            <div key={i} style={{ display: "flex", gap: 16, background: "#fff", border: "1px solid #e8edf3", borderRadius: 12, padding: 22 }}>
              <div style={{ flex: "0 0 auto", width: 38, height: 38, borderRadius: "50%", background: BLUE, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>{i + 1}</div>
              <div>
                <h3 style={{ color: BLUE, fontSize: 17, fontWeight: 700, margin: "0 0 8px" }}>{d.t}</h3>
                <p style={{ color: "#5a6b7d", fontSize: 14.5, lineHeight: 1.6, margin: 0 }}>{d.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 22, background: "#fff7ec", border: `1px solid ${GOLD}`, borderRadius: 12, padding: "18px 22px" }}>
          <strong style={{ color: GOLD }}>Önemli Not:</strong>
          <span style={{ color: "#5a6b7d", fontSize: 14.5, marginLeft: 6 }}>Yukarıda belirtilen tüm belgelerin asılları getirilmelidir. Tadilat sonrası muayeneler için yetkili mühendis onaylı tadilat projesi de gereklidir.</span>
        </div>
      </div>
    </Layout>
  );
}
