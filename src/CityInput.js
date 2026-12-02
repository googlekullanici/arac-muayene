import React, { useState, useEffect } from "react";
import { CITIES } from "./theme";

// Türkçe karakter duyarsız normalize: İ/I/ı/i -> i, ş->s, ğ->g, ü->u, ö->o, ç->c
const MAP = { "ı": "i", "İ": "i", "I": "i", "ş": "s", "Ş": "s", "ğ": "g", "Ğ": "g", "ü": "u", "Ü": "u", "ö": "o", "Ö": "o", "ç": "c", "Ç": "c" };
function norm(str) {
  return (str || "").split("").map((c) => MAP[c] || c).join("").toLowerCase();
}

export default function CityInput({ value, onChange, placeholder, style }) {
  const [q, setQ] = useState(value || "");
  const [open, setOpen] = useState(false);

  useEffect(() => { setQ(value || ""); }, [value]);

  const nq = norm(q);
  const matches = q.trim()
    ? CITIES.filter((c) => norm(c).startsWith(nq)).concat(
        CITIES.filter((c) => !norm(c).startsWith(nq) && norm(c).includes(nq))
      ).slice(0, 8)
    : [];
  const exact = matches.length === 1 && norm(matches[0]) === nq;

  const pick = (c) => { onChange(c); setQ(c); setOpen(false); };

  return (
    <div style={{ position: "relative" }}>
      <input
        value={q}
        onChange={(e) => { setQ(e.target.value); onChange(e.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        placeholder={placeholder}
        autoComplete="off"
        style={style}
      />
      {open && matches.length > 0 && !exact && (
        <div style={{ position: "absolute", top: "100%", left: 0, right: 0, background: "#fff", border: "1px solid #cfd6de", borderRadius: 8, marginTop: 4, zIndex: 50, maxHeight: 240, overflowY: "auto", boxShadow: "0 10px 28px rgba(0,0,0,0.14)" }}>
          {matches.map((c) => (
            <div key={c} onMouseDown={() => pick(c)} style={{ padding: "11px 14px", cursor: "pointer", fontSize: 15, color: "#1c2b3a" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#eef3f9")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "#fff")}>
              {c}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
