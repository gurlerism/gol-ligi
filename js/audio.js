/* GOL LİGİ — Sentezlenmiş ses efektleri (dosya gerektirmez) */
(function () {
  'use strict';
  const GOL = (window.GOL = window.GOL || {});
  let ctx = null, master = null, crowdGain = null;
  let muted = false;
  try { muted = localStorage.getItem('gol_muted') === '1'; } catch (e) {}

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    master = ctx.createGain(); master.gain.value = muted ? 0 : 0.8; master.connect(ctx.destination);
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; }
    const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 700; f.Q.value = 0.6;
    crowdGain = ctx.createGain(); crowdGain.gain.value = 0;
    src.connect(f); f.connect(crowdGain); crowdGain.connect(master); src.start();
  }
  function crowd(v, tc) { if (!ctx) return; crowdGain.gain.setTargetAtTime(v, ctx.currentTime, tc || 0.5); }

  function whistle(n) {
    if (!ctx) return; n = n || 1;
    for (let i = 0; i < n; i++) {
      const t0 = ctx.currentTime + i * 0.45, len = n === 3 && i === 2 ? 0.8 : 0.3;
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = 2900;
      const lfo = ctx.createOscillator(); lfo.frequency.value = 28;
      const lg = ctx.createGain(); lg.gain.value = 180; lfo.connect(lg); lg.connect(o.frequency);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(0.16, t0 + 0.02);
      g.gain.setValueAtTime(0.16, t0 + len - 0.05); g.gain.linearRampToValueAtTime(0, t0 + len);
      o.connect(g); g.connect(master);
      o.start(t0); lfo.start(t0); o.stop(t0 + len + 0.05); lfo.stop(t0 + len + 0.05);
    }
  }
  function kick(p) {
    if (!ctx) return; p = p == null ? 0.5 : p;
    const t0 = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(150, t0); o.frequency.exponentialRampToValueAtTime(45, t0 + 0.12);
    g.gain.setValueAtTime(0.12 + 0.25 * p, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.15);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + 0.16);
  }
  function clang() {
    if (!ctx) return;
    const t0 = ctx.currentTime;
    for (const fr of [1150, 1730, 2480]) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = fr;
      g.gain.setValueAtTime(0.08, t0); g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.6);
      o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + 0.65);
    }
  }
  function cheer() { crowd(0.55, 0.15); setTimeout(() => crowd(0.12, 1.2), 2600); }
  function ooh() { crowd(0.32, 0.1); setTimeout(() => crowd(0.12, 0.8), 1100); }
  function setMuted(m) { muted = m; try { localStorage.setItem('gol_muted', m ? '1' : '0'); } catch (e) {} if (master) master.gain.value = m ? 0 : 0.8; }

  GOL.Audio = {
    init, whistle, kick, clang, cheer, ooh, setMuted,
    isMuted: () => muted,
    startCrowd: () => crowd(0.12, 1),
    stopCrowd: () => crowd(0, 0.3),
  };
})();
