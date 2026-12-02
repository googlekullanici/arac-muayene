const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

const DEFAULT_SETTINGS = {
  whatsapp: '908502228888',
  cagri: '0850 222 88 88',
  email: 'info@ornek-muayene.com',
  yazi1: 'Ücretsiz randevunuzu online olarak hızlıca oluşturabilirsiniz.',
  yazi2: 'Randevu işlemleri tamamen ücretsizdir; resmi kanallar dışında ödeme yapmayınız.',
  yazi3: 'Muayene öncesi ruhsat ve zorunlu trafik sigortanızı yanınızda bulundurunuz.',
  yazi4: 'Randevu saatinizden en az 15 dakika önce istasyonda hazır bulununuz.',
};

// --- Depolama: PostgreSQL varsa onu kullan, yoksa belleğe düş ---
let pool = null;
let useMemory = false;
let memSettings = { ...DEFAULT_SETTINGS };
let memRandevular = [];

async function initDb() {
  const url = process.env.DATABASE_URL;
  // Local örnek .env'deki sahte URL ile uğraşmamak için: gerçek bir host yoksa belleğe düş
  if (!url || url.includes('user:password@localhost')) {
    useMemory = true;
    console.log('⚠️  Geçerli DATABASE_URL yok — BELLEK modunda çalışılıyor.');
    return;
  }
  const needSSL = /render\.com|amazonaws|heroku|neon|supabase|\.com/i.test(url) && !url.includes('localhost');
  pool = new Pool({ connectionString: url, ssl: needSSL ? { rejectUnauthorized: false } : false });
  try {
    await pool.query('CREATE TABLE IF NOT EXISTS settings (k text PRIMARY KEY, v text)');
    await pool.query(`CREATE TABLE IF NOT EXISTS randevular (
      id bigint PRIMARY KEY,
      olusturma timestamptz DEFAULT now(),
      ad text, tel text, plaka text, ruhsat text, sehir text, tarih text, saat text
    )`);
    const r = await pool.query('SELECT count(*)::int AS c FROM settings');
    if (r.rows[0].c === 0) {
      for (const [k, v] of Object.entries(DEFAULT_SETTINGS)) {
        await pool.query('INSERT INTO settings (k, v) VALUES ($1, $2)', [k, v]);
      }
      console.log('🌱 Varsayılan ayarlar eklendi');
    }
    console.log('✅ PostgreSQL bağlı');
  } catch (e) {
    console.error('❌ DB başlatılamadı, BELLEK moduna geçildi:', e.message);
    useMemory = true; pool = null;
  }
}

async function readSettings() {
  if (useMemory) return memSettings;
  const r = await pool.query('SELECT k, v FROM settings');
  const o = { ...DEFAULT_SETTINGS };
  r.rows.forEach((x) => { o[x.k] = x.v; });
  return o;
}

// --- Ayarlar ---
app.get('/api/settings', async (req, res) => {
  try { res.json(await readSettings()); }
  catch (e) { res.status(500).json({ error: e.message }); }
});

app.put('/api/settings', async (req, res) => {
  try {
    const body = req.body || {};
    if (useMemory) { memSettings = { ...memSettings, ...body }; return res.json(memSettings); }
    for (const [k, v] of Object.entries(body)) {
      await pool.query(
        'INSERT INTO settings (k, v) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET v = $2',
        [k, String(v)]
      );
    }
    res.json(await readSettings());
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// --- Randevular ---
app.get('/api/randevular', async (req, res) => {
  try {
    if (useMemory) return res.json(memRandevular);
    const r = await pool.query('SELECT * FROM randevular ORDER BY id DESC');
    res.json(r.rows);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/api/randevular', async (req, res) => {
  try {
    const b = req.body || {};
    const kayit = {
      id: Date.now(),
      olusturma: new Date().toISOString(),
      ad: b.ad || '', tel: b.tel || '', plaka: b.plaka || '', ruhsat: b.ruhsat || '',
      sehir: b.sehir || '', tarih: b.tarih || '', saat: b.saat || '',
    };
    if (useMemory) { memRandevular.unshift(kayit); return res.status(201).json(kayit); }
    await pool.query(
      `INSERT INTO randevular (id, ad, tel, plaka, ruhsat, sehir, tarih, saat)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [kayit.id, kayit.ad, kayit.tel, kayit.plaka, kayit.ruhsat, kayit.sehir, kayit.tarih, kayit.saat]
    );
    const r = await pool.query('SELECT * FROM randevular WHERE id = $1', [kayit.id]);
    console.log('📅 Yeni randevu:', kayit.plaka, kayit.tarih, kayit.saat);
    res.status(201).json(r.rows[0]);
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.delete('/api/randevular', async (req, res) => {
  try {
    if (useMemory) { memRandevular = []; return res.json({ ok: true }); }
    await pool.query('DELETE FROM randevular');
    res.json({ ok: true });
  } catch (e) { res.status(500).json({ error: e.message }); }
});

// Uyku önleme / sağlık kontrolü
app.get('/health', (req, res) => {
  res.json({ status: 'OK', mode: useMemory ? 'memory' : 'postgres', time: new Date().toISOString() });
});

initDb().then(() => {
  app.listen(port, () => console.log(`🚀 Server http://localhost:${port} (${useMemory ? 'bellek' : 'postgres'})`));
});
