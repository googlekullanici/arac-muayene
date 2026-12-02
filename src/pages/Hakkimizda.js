import React from "react";
import Layout from "../Layout";
import { BLUE, CREAM, PageBanner } from "../theme";

const STATS = [
  ["219", "Sabit İstasyon"],
  ["7", "Motosiklet İstasyonu"],
  ["75", "Gezici İstasyon"],
  ["9M+", "Yıllık Muayene"],
];
const VALUES = [
  ["Vizyonumuz", "Trafik ve taşıt güvenliği konularında bağımsız ve yetkin otorite olarak model kabul edilmek."],
  ["Misyonumuz", "Trafik ve taşıtlara yönelik çok yönlü hizmetler sunarak yol güvenliğini artırmak, Türkiye'ye değer katarak büyümek."],
  ["Değerlerimiz", "Bağımsızlık, tarafsızlık ve dürüstlük temel ilkelerimizdir."],
];

export default function Hakkimizda() {
  return (
    <Layout>
      <PageBanner title="TÜVTÜRK Hakkında" crumb="HAKKIMIZDA" />
      <div style={{ background: BLUE }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "30px 20px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 16 }}>
          {STATS.map(([k, v]) => (
            <div key={v} style={{ textAlign: "center", color: "#fff" }}>
              <div style={{ fontSize: 34, fontWeight: 800 }}>{k}</div>
              <div style={{ fontSize: 14, opacity: 0.9 }}>{v}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 20px 20px" }}>
        <p style={{ color: "#4a5a6b", fontSize: 16, lineHeight: 1.8, margin: "0 0 34px" }}>
          TÜVTÜRK; Türkiye'de periyodik araç muayenesinde yetkili ve görevli tek kuruluş olarak uluslararası standartlarda gerçekleştirdiği muayene hizmeti ile trafik ve araç güvenliğine katkı sağlamayı hedefleyen, konusunda uzman bir kuruluştur. Yılda 9 milyonu aşkın aracın periyodik ve yola uygunluk muayenesi, yaklaşık 4 milyon aracın ise egzoz gazı emisyon ölçümü gerçekleştirilmektedir.
        </p>
        <div style={{ display: "grid", gap: 18 }}>
          {VALUES.map(([t, d]) => (
            <div key={t} style={{ background: CREAM, borderRadius: 12, padding: "22px 24px" }}>
              <h3 style={{ color: BLUE, fontSize: 18, fontWeight: 800, margin: "0 0 8px" }}>{t}</h3>
              <p style={{ color: "#4a5a6b", fontSize: 15, lineHeight: 1.6, margin: 0 }}>{d}</p>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
