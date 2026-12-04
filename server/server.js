/*
 * GOL LİGİ — Online oyun sunucusu
 * - Oyun dosyalarını sunar (http://ADRES:PORT)
 * - WebSocket ile 2 kişilik odaları yönetir (4 harfli oda kodu)
 * - Mesajları sadece iki oyuncu arasında aktarır; kişisel veri tutmaz, sohbet yoktur.
 *
 * Çalıştırma:  npm install   sonra   npm start      (varsayılan port 8080, PORT ortam değişkeniyle değişir)
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const crypto = require('crypto');
const { WebSocketServer } = require('ws');

const PORT = Number(process.env.PORT) || 8080;
const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.md': 'text/markdown; charset=utf-8' };

// Aşırı yük sınırları (ücretsiz sunucu çökmesin diye: sınır aşılınca yeni gelenlere "dolu" denir)
const MAX_CONN = Number(process.env.MAX_CONN) || 600;   // aynı anda açık online bağlantı
const MAX_ROOMS = Number(process.env.MAX_ROOMS) || 300; // aynı anda oda
const MAX_MSG_PER_SEC = 90;                             // bir oyuncunun saniyede gönderebileceği mesaj

// ---------- Statik dosya sunucusu ----------
// Dosyalar bir kez okunup bellekte (hazır sıkıştırılmış halde) tutulur; değişmeyen dosya tekrar gönderilmez (304).
const cache = new Map(); // dosya -> { mtime, raw, gz, etag, type }
function getFile(file) {
  let st;
  try { st = fs.statSync(file); } catch (e) { return null; }
  if (!st.isFile()) return null;
  const c = cache.get(file);
  if (c && c.mtime === st.mtimeMs) return c;
  const raw = fs.readFileSync(file);
  const type = TYPES[path.extname(file)] || 'application/octet-stream';
  const zippable = /text|json|svg|javascript/.test(type);
  const entry = {
    mtime: st.mtimeMs, raw, type,
    gz: zippable ? zlib.gzipSync(raw, { level: 9 }) : null,
    etag: '"' + crypto.createHash('sha1').update(raw).digest('base64').slice(0, 16) + '"',
  };
  cache.set(file, entry);
  return entry;
}

const server = http.createServer((req, res) => {
  let p;
  try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch (e) { res.writeHead(400); return res.end(); }
  if (p === '/') p = '/index.html';
  if (p === '/health') { res.writeHead(200, { 'Content-Type': 'text/plain', 'Cache-Control': 'no-store' }); return res.end(`ok rooms=${rooms.size} conn=${wss.clients.size}`); }
  if (p === '/lan') { // Aynı Wi-Fi'daki cihazların gireceği adresler (menüde gösterilir)
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' });
    return res.end(JSON.stringify({ port: PORT, urls: lanUrls() }));
  }
  const file = path.resolve(ROOT, '.' + p);
  const blocked = !file.startsWith(ROOT + path.sep) || /[\\/](server|node_modules|\.git)[\\/]/.test(file.slice(ROOT.length)) || /package(-lock)?\.json$/.test(file);
  if (blocked) { res.writeHead(404); return res.end('Bulunamadı'); }
  let f;
  try { f = getFile(file); } catch (e) { f = null; }
  if (!f) { res.writeHead(404); return res.end('Bulunamadı'); }
  const headers = { 'Content-Type': f.type, 'Cache-Control': 'no-cache', ETag: f.etag, Vary: 'Accept-Encoding' };
  // Önbellekteki dosya aynıysa tekrar gönderme (Cloudflare bazen başına W/ ekliyor)
  const inm = (req.headers['if-none-match'] || '').split(',').map((s) => s.trim().replace(/^W\//, ''));
  if (inm.includes(f.etag)) { res.writeHead(304, headers); return res.end(); }
  const gzipOk = f.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
  if (gzipOk) headers['Content-Encoding'] = 'gzip';
  const body = gzipOk ? f.gz : f.raw;
  headers['Content-Length'] = body.length;
  res.writeHead(200, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
});

// ---------- Odalar ----------
const rooms = new Map(); // kod -> { host, guest, created }
const ALPHA = 'ABCDEFGHJKLMNPRSTUVYZ23456789';
function newCode() {
  for (let i = 0; i < 1000; i++) {
    let c = ''; for (let j = 0; j < 4; j++) c += ALPHA[Math.floor(Math.random() * ALPHA.length)];
    if (!rooms.has(c)) return c;
  }
  return null;
}
function send(ws, obj) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); }
function leave(ws) {
  const code = ws.room; if (!code) return;
  ws.room = null;
  const r = rooms.get(code); if (!r) return;
  const other = r.host === ws ? r.guest : r.host;
  rooms.delete(code);
  if (other) { other.room = null; send(other, { t: 'peer-left' }); }
}

const wss = new WebSocketServer({ server, maxPayload: 32 * 1024, perMessageDeflate: false });
const CONTROL = new Set(['create', 'join', 'leave']);
wss.on('connection', (ws) => {
  if (wss.clients.size > MAX_CONN) { // kapasite dolu: kibarca reddet
    send(ws, { t: 'error', msg: 'Sunucu şu an çok yoğun. Birkaç dakika sonra tekrar dene.' });
    return ws.close();
  }
  ws.alive = true; ws.room = null; ws.win = 0; ws.cnt = 0;
  ws.on('pong', () => { ws.alive = true; });
  ws.on('message', (raw, isBinary) => {
    if (isBinary) return;
    // Mesaj yağmuruna karşı: saniyede MAX_MSG_PER_SEC üstü mesajlar yok sayılır
    const now = Date.now();
    if (now - ws.win >= 1000) { ws.win = now; ws.cnt = 0; }
    if (++ws.cnt > MAX_MSG_PER_SEC) return;
    // Hızlı yol: maç mesajları ({"t":"s"...}, {"t":"i"...}) açılıp okunmadan doğrudan arkadaşa aktarılır
    const head = raw.toString('utf8', 0, 16);
    const mt = head.startsWith('{"t":"') ? head.slice(6, head.indexOf('"', 6)) : '';
    if (mt && !CONTROL.has(mt)) {
      const r = ws.room && rooms.get(ws.room); if (!r) return;
      const other = r.host === ws ? r.guest : r.host;
      if (other && other.readyState === 1 && other.bufferedAmount < 256 * 1024) other.send(raw, { binary: false });
      return;
    }
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m.t !== 'string') return;
    if (m.t === 'create') {
      leave(ws);
      if (rooms.size >= MAX_ROOMS) return send(ws, { t: 'error', msg: 'Şu an çok fazla maç oynanıyor. Birkaç dakika sonra tekrar dene.' });
      const code = newCode(); if (!code) return send(ws, { t: 'error', msg: 'Sunucu dolu, biraz sonra dene.' });
      rooms.set(code, { host: ws, guest: null, created: Date.now() });
      ws.room = code; ws.role = 'host';
      return send(ws, { t: 'created', code });
    }
    if (m.t === 'join') {
      leave(ws);
      const code = String(m.code || '').toUpperCase().trim();
      const r = rooms.get(code);
      if (!r) return send(ws, { t: 'error', msg: 'Bu kodla bir oda bulunamadı.' });
      if (r.guest) return send(ws, { t: 'error', msg: 'Bu oda dolu.' });
      r.guest = ws; ws.room = code; ws.role = 'guest';
      send(ws, { t: 'joined', code });
      return send(r.host, { t: 'peer-joined' });
    }
    if (m.t === 'leave') return leave(ws);
  });
  ws.on('close', () => leave(ws));
  ws.on('error', () => leave(ws));
});

// Kopan bağlantıları ve 2 saatten eski boş odaları temizle
setInterval(() => {
  for (const ws of wss.clients) { if (!ws.alive) { ws.terminate(); continue; } ws.alive = false; ws.ping(); }
  const now = Date.now();
  for (const [code, r] of rooms) if (!r.guest && now - r.created > 2 * 3600 * 1000) { rooms.delete(code); }
}, 15000);

function lanUrls() {
  const out = [], nets = require('os').networkInterfaces();
  for (const list of Object.values(nets)) for (const n of list || []) {
    if ((n.family === 'IPv4' || n.family === 4) && !n.internal && !n.address.startsWith('169.254')) out.push(`http://${n.address}:${PORT}`);
  }
  return out;
}

server.listen(PORT, () => {
  console.log(`Gol Ligi sunucusu çalışıyor:  http://localhost:${PORT}`);
  for (const u of lanUrls()) console.log(`Aynı Wi-Fi'daki telefon/bilgisayarlar için:  ${u}`);
  console.log('Not: Wi-Fi değişirse adres de değişir; güncel adres oyunun ana menüsünde yazar.');
});
