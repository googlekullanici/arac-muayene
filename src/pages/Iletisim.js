import React, { useState, useEffect } from "react";
import Layout from "../Layout";
import { BLUE, GOLD, CREAM, PageBanner } from "../theme";
import { getSettings, loadSettings } from "../settings";

export default function Iletisim() {
  const [st, setSt] = useState(getSettings());
  useEffect(() => { loadSettings().then(setSt); }, []);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ ad: "", email: "", konu: "", mesaj: "" });
  const upd = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = (e) => {
    e.preventDefault();
    if (!form.ad || !form.email || !form.mesaj) { alert("Lütfen ad, e-posta ve mesaj alanlarını doldurun."); return; }
    setSent(true);
  };

  const inp = { width: "100%", padding: "12px 14px", fontSize: 15, border: "1px solid #cfd6de", borderRadius: 8, marginBottom: 14 };

  return (
    <Layout>
      <PageBanner title="İletişim" crumb="İLETİŞİM" />
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "40px 20px 20px", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 36 }} className="tt-ist">
        {/* bilgiler */}
        <div>
          <div style={{ background: CREAM, borderRadius: 14, padding: 26 }}>
            <h3 style={{ color: BLUE, fontSize: 18, fontWeight: 800, margin: "0 0 18px" }}>Çağrı Merkezi</h3>
            <div style={{ fontSize: 22, fontWeight: 800, color: GOLD, marginBottom: 4 }}>{st.cagri}</div>
            <div style={{ color: "#5a6b7d", fontSize: 14, marginBottom: 18 }}>Pazar hariç hafta içi ve Cumartesi 08.00 – 20.00</div>
            <div style={{ display: "grid", gap: 12, fontSize: 14.5, color: "#33465a" }}>
              <div>✉️ <strong>E-posta:</strong> {st.email}</div>
              <div>🏢 <strong>Genel Müdürlük:</strong> +90 212 366 99 00</div>
              <div>📍 <strong>Adres:</strong> Ayazağa Mah. Mimar Sinan Sok. No:21, Sarıyer / İstanbul</div>
              <div>🕑 <strong>Çalışma Saatleri:</strong> Hafta içi 08:00 – 18:00</div>
            </div>
          </div>
        </div>
        {/* form */}
        <div>
          <h3 style={{ color: BLUE, fontSize: 20, fontWeight: 800, margin: "0 0 16px" }}>İletişim Formu</h3>
          {sent ? (
            <div style={{ background: "#eafaf0", border: "1px solid #9fe0b8", borderRadius: 12, padding: "22px 24px", color: "#1d7a46", fontSize: 15 }}>
              ✅ Mesajınız alınmıştır. En kısa sürede sizinle iletişime geçeceğiz. (Demo — mesaj gönderilmez.)
            </div>
          ) : (
            <form onSubmit={submit}>
              <input style={inp} placeholder="Ad Soyad" value={form.ad} onChange={upd("ad")} />
              <input style={inp} placeholder="E-posta" value={form.email} onChange={upd("email")} />
              <input style={inp} placeholder="Konu" value={form.konu} onChange={upd("konu")} />
              <textarea style={{ ...inp, minHeight: 130, resize: "vertical" }} placeholder="Mesajınız" value={form.mesaj} onChange={upd("mesaj")} />
              <button type="submit" style={{ background: BLUE, color: "#fff", border: "none", borderRadius: 8, padding: "13px 32px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Gönder</button>
            </form>
          )}
        </div>
      </div>
    </Layout>
  );
}
