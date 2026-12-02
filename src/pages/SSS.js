import React, { useState } from "react";
import Layout from "../Layout";
import { BLUE, GOLD, PageBanner } from "../theme";

const FAQ = [
  { q: "Aracımın muayene tarihi gelmeden muayenesini yaptırabilir miyim?", a: "Evet. Muayene geçerlilik süresinin bitiş tarihinden önceki 45 gün içinde aracınızı muayeneye getirebilirsiniz; bu durumda bir sonraki muayene tarihiniz değişmez." },
  { q: "Araç sahibinin muayeneye gelmesi şart mı?", a: "Hayır. Aracı başka bir kişi de getirebilir. Ancak araç sahibi değilseniz T.C. kimlik numaranızı gösteren bir kimlik belgesini (nüfus cüzdanı, ehliyet veya pasaport) yanınızda bulundurmanız gerekir." },
  { q: "Egzoz emisyon muayenesi için randevu almam gerekir mi?", a: "Hayır. Egzoz gazı emisyon ölçümünü tüm sabit TÜVTÜRK istasyonlarında randevu almadan yaptırabilirsiniz." },
  { q: "Cam filmi muayeneden geçer mi?", a: "Ön cam ve sürücü yan camlarında görüşü engelleyen cam filmi bulunması muayenede kusur olarak değerlendirilir. İlgili mevzuata uygun olmayan uygulamalar onaylanmaz." },
  { q: "Muayene ücretini nasıl ödeyebilirim?", a: "Tüm istasyonlarımızda kredi kartı, banka kartı ve nakit ile ödeme yapabilirsiniz. Kart ile ödemelerde hizmet sağlayıcının belirlediği hizmet bedeli tutara eklenir." },
  { q: "Muayenede kusur çıkarsa ne olur?", a: "Ağır kusurlu veya emniyetsiz bulunan araçlar onaylanmaz. Ücretli muayene tarihinden itibaren 1 ay içinde eksiklerinizi gidererek ücretsiz muayene tekrarı hakkınızı kullanabilirsiniz." },
];

function Item({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: "1px solid #e8edf3", borderRadius: 10, marginBottom: 12, overflow: "hidden", background: "#fff" }}>
      <button onClick={() => setOpen(!open)} style={{ width: "100%", textAlign: "left", background: "none", border: "none", padding: "16px 20px", fontSize: 15.5, fontWeight: 700, color: BLUE, cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
        <span>{q}</span>
        <span style={{ color: GOLD, fontSize: 22, flex: "0 0 auto" }}>{open ? "−" : "+"}</span>
      </button>
      {open && <div style={{ padding: "0 20px 18px", color: "#5a6b7d", fontSize: 14.5, lineHeight: 1.7 }}>{a}</div>}
    </div>
  );
}

export default function SSS() {
  return (
    <Layout>
      <PageBanner title="Sıkça Sorulan Sorular" crumb="MUAYENE REHBERİ" />
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "40px 20px 20px" }}>
        {FAQ.map((f, i) => <Item key={i} {...f} />)}
      </div>
    </Layout>
  );
}
