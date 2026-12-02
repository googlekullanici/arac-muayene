import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Tooltip, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import Layout from "../Layout";
import { BLUE, GOLD, CREAM, PageBanner, STATIONS, nearestStation } from "../theme";
import CityInput from "../CityInput";

export default function Istasyonlar() {
  const [city, setCity] = useState("");
  const near = nearestStation(city);
  // En yakın istasyon en üstte olacak şekilde sırala
  const list = near ? [near.station, ...STATIONS.filter((s) => s.id !== near.station.id)] : STATIONS;
  const center = near ? near.station.pos : [39.3, 35.0];
  return (
    <Layout>
      <PageBanner title="Araç Muayene İstasyonları" crumb="İSTASYONLAR" />
      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "34px 20px 20px" }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 16, flexWrap: "wrap" }}>
          <span style={{ fontWeight: 700, color: "#2b3a4d" }}>İl seçin (81 il):</span>
          <div style={{ minWidth: 260 }}>
            <CityInput value={city} onChange={setCity} placeholder="Şehir yazın (örn. ist...)" style={{ width: "100%", padding: "11px 14px", fontSize: 15, border: "1px solid #cfd6de", borderRadius: 8, boxSizing: "border-box" }} />
          </div>
          {city && <button onClick={() => setCity("")} style={{ background: "none", border: "none", color: BLUE, fontWeight: 700, cursor: "pointer" }}>Temizle</button>}
        </div>
        {near && (
          <div style={{ background: CREAM, border: "1px solid #e7e1d6", borderRadius: 12, padding: "14px 18px", marginBottom: 20, color: "#33465a", fontSize: 15 }}>
            📍 <strong>{near.il}</strong> iline en yakın istasyon: <strong style={{ color: BLUE }}>{near.station.name}</strong> — yaklaşık <strong>{near.km} km</strong>.
          </div>
        )}
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 24, alignItems: "start" }} className="tt-ist">
          <div style={{ borderRadius: 14, overflow: "hidden", border: "1px solid #e2e8f0", boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}>
            <MapContainer key={city || "all"} center={center} zoom={near ? 8 : 6} style={{ height: 480, width: "100%" }} scrollWheelZoom={true}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution="" />
              {list.map((st) => (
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
          <div style={{ display: "grid", gap: 12 }}>
            {list.map((st) => (
              <div key={st.id} style={{ background: "#fff", borderRadius: 12, padding: 16, border: "1px solid #e8edf3" }}>
                <div style={{ fontWeight: 700, color: BLUE, fontSize: 15 }}>{st.name}</div>
                <div style={{ fontSize: 13, color: "#64748b", margin: "4px 0 10px" }}>{st.city} · ☎ 0850 222 88 88</div>
                <Link to="/randevu" style={{ color: GOLD, fontWeight: 700, fontSize: 13.5 }}>Randevu Al →</Link>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
