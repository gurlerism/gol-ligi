/*
 * GOL LİGİ — Online bağlantı (WebSocket)
 * Oyun sunucudan açıldıysa (http://...) aynı adrese bağlanır.
 * Dosyadan veya mobil uygulamadan açıldıysa DEFAULT_SERVER kullanılır
 * (sunucuyu internete koyduğunuzda buraya adresini yazın, ör. 'wss://golligi.ornek.com').
 */
(function () {
  'use strict';
  const GOL = (window.GOL = window.GOL || {});
  const DEFAULT_SERVER = '';

  let ws = null;
  const handlers = {};

  function serverUrl() {
    let saved = '';
    try { saved = localStorage.getItem('gol_server') || ''; } catch (e) {}
    if (saved) return saved;
    if (location.protocol === 'http:' || location.protocol === 'https:') return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host;
    return DEFAULT_SERVER;
  }
  function setServer(url) { try { if (url) localStorage.setItem('gol_server', url); else localStorage.removeItem('gol_server'); } catch (e) {} }

  function connect() {
    return new Promise((resolve, reject) => {
      const url = serverUrl();
      if (!url) return reject(new Error('Sunucu adresi yok'));
      if (ws && ws.readyState === 1) return resolve();
      try { ws = new WebSocket(url); } catch (e) { return reject(e); }
      const to = setTimeout(() => { reject(new Error('Sunucuya bağlanılamadı')); try { ws.close(); } catch (e) {} }, 7000);
      ws.onopen = () => { clearTimeout(to); resolve(); };
      ws.onerror = () => { clearTimeout(to); reject(new Error('Sunucuya bağlanılamadı')); };
      ws.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch (err) { return; } const h = handlers[m.t]; if (h) h(m); };
      ws.onclose = () => { const h = handlers.close; ws = null; if (h) h(); };
    });
  }

  GOL.Net = {
    serverUrl, setServer, connect,
    send(obj) { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); },
    on(type, fn) { handlers[type] = fn; },
    off(type) { delete handlers[type]; },
    close() { for (const k in handlers) delete handlers[k]; if (ws) { try { ws.send(JSON.stringify({ t: 'leave' })); ws.close(); } catch (e) {} ws = null; } },
    connected: () => !!ws && ws.readyState === 1,
  };

  // Online maçta arkadaşın tuşlarını oyun motoruna veren giriş kaynağı
  GOL.RemoteInput = function () {
    const st = { mx: 0, my: 0, sprint: false, held: false, at: 0 }, latch = { pass: false, shoot: false };
    return {
      feed(m) {
        st.mx = +m.mx || 0; st.my = +m.my || 0; st.sprint = !!m.s; st.held = !!m.sh; st.at = performance.now();
        if (m.pp) latch.pass = true; if (m.sp) latch.shoot = true;
      },
      poll() {
        // Arkadaştan 1 sn haber gelmezse (bağlantı takıldı) tuşları bırakılmış say
        if (st.at && performance.now() - st.at > 1000) { st.mx = st.my = 0; st.sprint = st.held = false; }
        const o = { mx: st.mx, my: st.my, sprint: st.sprint, passPressed: latch.pass, shootPressed: latch.shoot, shootHeld: st.held || latch.shoot, pause: false };
        latch.pass = latch.shoot = false;
        return o;
      },
    };
  };
})();
