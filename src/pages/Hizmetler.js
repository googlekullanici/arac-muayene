import React from "react";
import { Link } from "react-router-dom";
import Layout from "../Layout";
import { BLUE, GOLD, Icon, PageBanner } from "../theme";

const SERVICES = [
  { icon: "car", t: "Periyodik Araç Muayenesi", d: "Trafiğe çıkan araçların teknik yeterliliğinin, trafik ve yolcu güvenliğine uygunluğunun kanunen zorunlu periyodik kontrolüdür." },
  { icon: "shield", t: "Zorunlu Muayene", d: "Zorunlu olarak muayeneye sevk edilen araçlar, periyodik süresi geçmemiş olsa dahi öncelikli olarak muayene edilir." },
  { icon: "doc2", t: "Yola Elverişlilik Muayenesi", d: "Avrupa Birliği ülkelerine yük taşımacılığı yapan kamyon, çekici ve römork gibi araçlara verilen muayene hizmetidir." },
  { icon: "leaf", t: "Egzoz Gazı Emisyon Ölçümü", d: "Araçların egzoz emisyon değerlerinin ölçümü; tüm sabit istasyonlarımızda randevu almadan yaptırılabilir." },
  { icon: "steps", t: "Tadilat Sonrası Muayene", d: "Araç üzerinde yapılan tadilatın projeye ve mevzuata uygunluğunun kontrol edildiği muayenedir (randevu zorunludur)." },
  { icon: "pin", t: "Araç Tespit Muayenesi", d: "Aracın tescil bilgileriyle fiziksel uygunluğunun tespit edildiği muayene hizmetidir." },
];

export default function Hizmetler() {
  return (
    <Layout>
      <PageBanner title="Hizmetlerimiz" crumb="TÜVTÜRK" />
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 20px 20px" }}>
        <p style={{ color: "#4a5a6b", fontSize: 16, lineHeight: 1.7, maxWidth: 820, margin: "0 0 34px" }}>
          TÜVTÜRK, Türkiye'de periyodik araç muayenesinde yetkili ve görevli tek kuruluş olarak uluslararası standartlarda muayene hizmeti sunar. Aşağıda sunduğumuz muayene hizmetlerini inceleyebilirsiniz.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 22 }}>
          {SERVICES.map((s, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 14, padding: 26, border: "1px solid #e8edf3", boxShadow: "0 4px 14px rgba(0,0,0,0.04)" }}>
              <div style={{ width: 54, height: 54, borderRadius: 12, background: BLUE, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <Icon name={s.icon} size={28} />
              </div>
              <h3 style={{ color: BLUE, fontSize: 18, fontWeight: 700, margin: "0 0 10px" }}>{s.t}</h3>
              <p style={{ color: "#5a6b7d", fontSize: 14.5, lineHeight: 1.6, margin: "0 0 14px" }}>{s.d}</p>
              <Link to="/muayene-rehberi/fiyatlar" style={{ color: GOLD, fontWeight: 700, fontSize: 14 }}>Detaya Git →</Link>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
