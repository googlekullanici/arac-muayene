import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../auth";
import { BLUE, GOLD, CREAM, Logo } from "../theme";

export default function Login() {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");
  const navigate = useNavigate();

  const submit = (e) => {
    e.preventDefault();
    if (login(user, pass)) {
      navigate("/admin");
    } else {
      setErr("Kullanıcı adı veya şifre hatalı.");
    }
  };

  const inp = { width: "100%", padding: "13px 14px", fontSize: 15, border: "1px solid #cfd6de", borderRadius: 8, marginBottom: 14 };

  return (
    <div style={{ minHeight: "100vh", background: CREAM, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
      <div style={{ background: "#fff", borderRadius: 16, boxShadow: "0 18px 50px rgba(0,0,0,0.12)", padding: 36, width: "100%", maxWidth: 400 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 24 }}>
          <Logo size={64} />
          <h1 style={{ color: BLUE, fontSize: 22, fontWeight: 800, margin: "14px 0 2px" }}>Yönetim Paneli</h1>
          <p style={{ color: "#8a97a5", fontSize: 13, margin: 0 }}>Giriş yapın</p>
        </div>
        <form onSubmit={submit}>
          <label style={{ fontWeight: 700, fontSize: 14, color: "#2b3a4d", display: "block", marginBottom: 6 }}>Kullanıcı Adı</label>
          <input style={inp} value={user} onChange={(e) => { setUser(e.target.value); setErr(""); }} placeholder="admin1" autoFocus />
          <label style={{ fontWeight: 700, fontSize: 14, color: "#2b3a4d", display: "block", marginBottom: 6 }}>Şifre</label>
          <input style={inp} type="password" value={pass} onChange={(e) => { setPass(e.target.value); setErr(""); }} placeholder="••••••" />
          {err && <div style={{ color: "#c0392b", fontSize: 13.5, marginBottom: 12 }}>{err}</div>}
          <button type="submit" style={{ width: "100%", background: BLUE, color: "#fff", border: "none", borderRadius: 8, padding: "13px", fontWeight: 700, fontSize: 15, cursor: "pointer" }}>Giriş Yap</button>
        </form>
        <div style={{ marginTop: 18, paddingTop: 16, borderTop: "1px solid #eef2f6", fontSize: 12.5, color: "#98a3b0", textAlign: "center" }}>
          Yetkili kullanıcılar: admin1 · admin2 · admin3
          <br />
          <span style={{ color: GOLD }}>Bu panel demo amaçlıdır.</span>
        </div>
      </div>
    </div>
  );
}
