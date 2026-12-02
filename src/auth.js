// Basit demo admin girişi (sadece örnek/çalışma amaçlı - gerçek güvenlik DEĞİLDİR).
const ADMINS = {
  admin1: "123456",
  admin2: "123456",
  admin3: "123456",
};
const SKEY = "tt_admin";

export function login(user, pass) {
  const u = (user || "").trim();
  if (ADMINS[u] && ADMINS[u] === pass) {
    try { sessionStorage.setItem(SKEY, u); } catch {}
    return true;
  }
  return false;
}

export function currentAdmin() {
  try { return sessionStorage.getItem(SKEY); } catch { return null; }
}

export function logout() {
  try { sessionStorage.removeItem(SKEY); } catch {}
}
