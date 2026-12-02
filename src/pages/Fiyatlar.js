import React, { useState } from "react";
import Layout from "../Layout";
import { BLUE, GOLD, CREAM, PageBanner } from "../theme";

const FEES = [
  { group: "Traktör (Römorklu, Römorksuz), Motosiklet ve Motorlu Bisiklet", price: "1.674,00 TL" },
  { group: "Otomobil, Minibüs, Kamyonet, Özel Amaçlı Taşıt, Arazi Taşıtı, Römork ve Yarı Römork", price: "3.288,00 TL" },
  { group: "Otobüs, Kamyon, Çekici ve Tanker", price: "4.446,00 TL" },
];

const PERIODS = [
  ["Hususi / Resmi Otomobiller", "İlk 3 yaş ve sonrası her 2 yılda bir"],
  ["Lastik Tekerlekli Traktör (LTT)", "İlk 3 yaş ve sonrası her 3 yılda bir"],
  ["Diğer Motorlu Araçlar (taksi, kamyon, otobüs vb.)", "İlk 1 yaş ve sonrası yılda bir"],
  ["İki/Üç Tekerlekli Araçlar (motosiklet, motorlu bisiklet)", "İlk 3 yaş ve sonrası her 2 yılda bir"],
  ["Römork ve Yarı Römorklar", "İlk 1 yaş ve sonrası yılda bir"],
];

const TABS = ["Fiyat Listesi", "Araç Muayene Periyodları", "Ödeme ve Gecikme"];

export default function Fiyatlar() {
  const [tab, setTab] = useState(0);
  return (
    <Layout>
      <PageBanner title="Araç Muayene Fiyatları" crumb="MUAYENE REHBERİ" />
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "36px 20px 20px" }}>
        {/* sekmeler */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 26, borderBottom: "2px solid #e8edf3" }}>
          {TABS.map((t, i) => (
            <button key={t} onClick={() => setTab(i)} style={{ background: "none", border: "none", borderBottom: tab === i ? `3px solid ${GOLD}` : "3px solid transparent", color: tab === i ? BLUE : "#6b7b8c", fontWeight: 700, fontSize: 15, padding: "12px 10px", marginBottom: -2, cursor: "pointer" }}>{t}</button>
          ))}
        </div>

        {tab === 0 && (
          <>
            <h2 style={{ color: BLUE, fontSize: 22, fontWeight: 800, margin: "0 0 18px" }}>2026 Yılı Güncel Araç Muayene Fiyat Listesi</h2>
            <div style={{ overflow: "hidden", borderRadius: 12, border: "1px solid #e2e8f0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
                <thead>
                  <tr style={{ background: BLUE, color: "#fff" }}>
                    <th style={{ textAlign: "left", padding: "14px 18px", fontWeight: 700 }}>Araç Grubu</th>
                    <th style={{ textAlign: "right", padding: "14px 18px", fontWeight: 700, whiteSpace: "nowrap" }}>Muayene Ücreti</th>
                  </tr>
                </thead>
                <tbody>
                  {FEES.map((f, i) => (
                    <tr key={i} style={{ background: i % 2 ? "#f7f9fc" : "#fff", borderTop: "1px solid #eef2f6" }}>
                      <td style={{ padding: "15px 18px", color: "#33465a", lineHeight: 1.5 }}>{f.group}</td>
                      <td style={{ padding: "15px 18px", textAlign: "right", fontWeight: 800, color: BLUE, whiteSpace: "nowrap" }}>{f.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p style={{ color: "#6b7b8c", fontSize: 13.5, marginTop: 14 }}>* Araç muayene fiyatlarına KDV dahildir. Fiyatlar örnek olup resmi güncel liste tuvturk.com.tr üzerinden teyit edilmelidir.</p>
          </>
        )}

        {tab === 1 && (
          <>
            <h2 style={{ color: BLUE, fontSize: 22, fontWeight: 800, margin: "0 0 18px" }}>Araç Muayene Periyodları</h2>
            <div style={{ overflow: "hidden", borderRadius: 12, border: "1px solid #e2e8f0" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 15 }}>
                <thead>
                  <tr style={{ background: BLUE, color: "#fff" }}>
                    <th style={{ textAlign: "left", padding: "14px 18px" }}>Araç Tipi</th>
                    <th style={{ textAlign: "left", padding: "14px 18px" }}>Muayene Periyodu</th>
                  </tr>
                </thead>
                <tbody>
                  {PERIODS.map((p, i) => (
                    <tr key={i} style={{ background: i % 2 ? "#f7f9fc" : "#fff", borderTop: "1px solid #eef2f6" }}>
                      <td style={{ padding: "14px 18px", color: "#33465a" }}>{p[0]}</td>
                      <td style={{ padding: "14px 18px", color: "#33465a" }}>{p[1]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {tab === 2 && (
          <div style={{ display: "grid", gap: 16, maxWidth: 820 }}>
            {[
              ["Ödeme Yöntemleri", "Tüm istasyonlarımızda kredi kartı, banka kartı ve nakit ile ödeme yapılabilmektedir. Kart ile yapılan işlemlerde hizmet sağlayıcının belirlediği hizmet bedeli ödeme tutarına eklenir."],
              ["Gecikme Bedeli", "2918 sayılı Karayolları Trafik Kanunu'nun 35. maddesi uyarınca, muayene süresi geçirilen her araçtan gecikilen her ay için muayene ücretinin %5'i oranında fazla bedel tahsil edilir."],
              ["Ücretsiz Muayene Tekrarı", "Ücretli muayene tarihinden itibaren 1 ay içinde, aynı araç grubuna hizmet veren tüm istasyonlarda ücretsiz muayene tekrarı hakkınız bulunur."],
            ].map(([t, d]) => (
              <div key={t} style={{ background: CREAM, borderRadius: 12, padding: "20px 22px", borderLeft: `4px solid ${GOLD}` }}>
                <div style={{ fontWeight: 800, color: BLUE, marginBottom: 8, fontSize: 17 }}>{t}</div>
                <div style={{ color: "#4a5a6b", fontSize: 15, lineHeight: 1.6 }}>{d}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
