/*
 * GOL LİGİ — Maç motoru
 * Saha ölçüleri metre cinsindendir (105 x 68). Ev sahibi ilk yarıda sağa hücum eder.
 *
 * Roller:
 *   local : tek bilgisayarda oyun (bir insan takımı + bilgisayar)
 *   host  : online maçta odayı kuran; maçı o hesaplar, durumu arkadaşına yollar
 *   guest : online maçta katılan; sadece kendi tuşlarını yollar, gelen durumu çizer
 */
(function () {
  'use strict';
  const GOL = (window.GOL = window.GOL || {});

  const F = { W: 105, H: 68, GW: 7.32, GH: 2.44, BOXD: 16.5, BOXW: 40.32, SIXD: 5.5, SIXW: 18.32, SPOT: 11, CR: 9.15 };
  const CX = F.W / 2, CY = F.H / 2;
  const PR = 0.8, GRAV = 9.81, RUN = 6.3;

  const DIFF = {
    easy:   { id: 'easy',   react: 0.75, tackle: 0.20, acc: 0.45, aiGk: -0.18, myGk: 0.10,  speed: 0.90, aware: 0.55, userTackle: 0.75 },
    normal: { id: 'normal', react: 0.45, tackle: 0.34, acc: 0.72, aiGk: -0.04, myGk: 0.0,   speed: 0.97, aware: 0.75, userTackle: 0.60 },
    hard:   { id: 'hard',   react: 0.25, tackle: 0.48, acc: 0.86, aiGk: 0.06,  myGk: -0.05, speed: 1.04, aware: 0.92, userTackle: 0.50 },
  };

  // 4-4-2 dizilişi (x: kendi kale çizgisinden uzaklık)
  const FORM = [
    { r: 'GK', x: 1.5, y: 34 },
    { r: 'DEF', x: 15, y: 9 }, { r: 'DEF', x: 13, y: 26 }, { r: 'DEF', x: 13, y: 42 }, { r: 'DEF', x: 15, y: 59 },
    { r: 'MID', x: 30, y: 11 }, { r: 'MID', x: 28, y: 27 }, { r: 'MID', x: 28, y: 41 }, { r: 'MID', x: 30, y: 57 },
    { r: 'FWD', x: 45, y: 28 }, { r: 'FWD', x: 45, y: 40 },
  ];
  const NUMS = [1, 2, 4, 5, 3, 7, 8, 6, 11, 9, 10];
  const CORNER_ATT = { 9: [97, 30], 10: [95, 38], 6: [92, 34], 7: [99, 36], 2: [89, 28] };
  const CORNER_DEF = { 2: [4, 31], 3: [4, 37], 1: [8, 27], 4: [8, 41], 6: [11, 34], 7: [6, 34] };

  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const rand = (a, b) => a + Math.random() * (b - a);
  const randn = () => { let u = 0, v = 0; while (!u) u = Math.random(); while (!v) v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  const sign = (v) => (v < 0 ? -1 : 1);
  const r2 = (v) => Math.round(v * 100) / 100;
  const lerp = (a, b, t) => a + (b - a) * t;
  function segDist(p, a, b) {
    const abx = b.x - a.x, aby = b.y - a.y, l2 = abx * abx + aby * aby || 1;
    const t = clamp(((p.x - a.x) * abx + (p.y - a.y) * aby) / l2, 0, 1);
    return Math.hypot(a.x + abx * t - p.x, a.y + aby * t - p.y);
  }
  function rollDist(v) { const a = 2.2, k = 0.35; return (v - (a / k) * Math.log((k * v + a) / a)) / k; }
  function speedFor(D) { let lo = 3, hi = 34; for (let i = 0; i < 24; i++) { const m = (lo + hi) / 2; if (rollDist(m) < D) lo = m; else hi = m; } return (lo + hi) / 2; }
  function stepBall(b, dt) {
    b.x += b.vx * dt; b.y += b.vy * dt;
    if (b.z > 0 || b.vz > 0) {
      b.vz -= GRAV * dt; b.z += b.vz * dt;
      const drag = 1 - 0.08 * dt; b.vx *= drag; b.vy *= drag;
      if (b.z <= 0) { b.z = 0; if (b.vz < -2.5) { b.vz = -b.vz * 0.45; b.vx *= 0.8; b.vy *= 0.8; } else b.vz = 0; }
    } else {
      const sp = Math.hypot(b.vx, b.vy);
      if (sp > 0) { const ns = Math.max(0, sp - (2.2 + 0.35 * sp) * dt); b.vx *= ns / sp; b.vy *= ns / sp; }
    }
  }
  function hexRgb(h) { h = h.replace('#', ''); if (h.length === 3) h = h.split('').map((c) => c + c).join(''); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function colorDist(a, b) { const A = hexRgb(a), B = hexRgb(b); return Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]); }
  function lum(h) { const [r, g, b] = hexRgb(h); return (0.299 * r + 0.587 * g + 0.114 * b) / 255; }

  class Match {
    constructor(o) {
      this.o = o;
      this.role = o.role || 'local';
      this.canvas = o.canvas; this.ctx = this.canvas.getContext('2d');
      this.diff = DIFF[o.difficulty] || DIFF.normal;
      this.audio = o.audio; this.hud = o.hud;
      this.localSide = o.localSide == null ? 0 : o.localSide;
      const humans = o.humans || [this.localSide];
      this.rate = 90 / o.minutes;
      this.time = 0; this.half = 1;
      const tacs = o.tactics || [];
      this.teams = [this.makeTeam(o.home, 0, humans.includes(0), tacs[0]), this.makeTeam(o.away, 1, humans.includes(1), tacs[1])];
      this.teams[0].opp = this.teams[1]; this.teams[1].opp = this.teams[0];
      this.lt = this.teams[this.localSide];
      if (this.lt.human) this.lt.human.input = o.input;
      if (o.remoteInput) this.lt.opp.human.input = o.remoteInput;
      this.resolveKits();
      this.all = this.teams[0].players.concat(this.teams[1].players);
      this.all.forEach((p, i) => (p.gi = i));
      this.ball = { x: CX, y: CY, z: 0, vx: 0, vy: 0, vz: 0, owner: null, last: null, hands: false, off: null, shot: false, plan: null, target: null, tried: new Set(), spin: 0, postHit: 0 };
      this.cam = { x: CX, y: CY, init: false };
      this.paused = false; this.ended = false;
      this.offLine = null; this.particles = []; this.goals = [];
      this.outbox = []; this.netTick = 0;
      this.firstKick = Math.random() < 0.5 ? 0 : 1;
      this.setupKickoff(this.firstKick);
      this.state = 'intro'; this.stateT = 0;
      this.loopB = this.loop.bind(this);
      if (this.role !== 'guest') this.banner('MAÇ BAŞLIYOR', `${o.home.name} – ${o.away.name}`);
    }

    // ---------- kurulum ----------
    makeTeam(data, side, human, tac) {
      const r = data.rating;
      const squad = GOL.squadOf ? GOL.squadOf(data) : [];
      tac = GOL.Tactics ? GOL.Tactics.normalize(tac) : null;
      const slots = tac ? GOL.Tactics.FORMATIONS[tac.formation].slots : FORM;
      const t = {
        data, side, dir: side === 0 ? 1 : -1, score: 0, players: [], tac: tac || { mentality: 0, press: 1, line: 1, pass: 1, width: 1 },
        stats: { shots: 0, onTarget: 0, saves: 0, offsides: 0, corners: 0, poss: 0, passes: 0 },
        human: human ? { controlled: null, switchCD: 0, charge: -1, buffer: { shoot: 0, pass: 0 }, aim: { x: 0, y: 0 }, input: null } : null,
      };
      slots.forEach((f, i) => {
        const rr = f.r === 'GK' ? r.gk : f.r === 'DEF' ? r.def : f.r === 'MID' ? r.mid : r.att;
        let sm = 0.9 + clamp((rr - 60) / 25, 0, 1) * 0.2;
        if (!human) sm *= this.diff.speed;
        t.players.push({
          team: t, i, role: f.r, isGK: f.r === 'GK', base: { x: f.x, y: f.y }, num: squad[i] ? squad[i].num : NUMS[i], name: squad[i] ? squad[i].name : String(NUMS[i]), rating: rr, sm,
          x: 0, y: 0, vx: 0, vy: 0, face: 0, tx: 0, ty: 0, ws: 0,
          kickLock: 0, tackleCD: rand(0, 1), stun: 0, decT: rand(0, 0.5), aware: true, awareT: rand(0, 3), overshoot: 2,
          holdT: 0, planT: 0, diving: 0, diveDir: 1, dash: 0, tackleDone: false, anim: Math.random() * 10,
          stamina: 1, ballSprintT: 0, sprintLock: 0, inAt: 0,
        });
      });
      t.gk = t.players[0];
      // Yedek kulübesi ve oyuncu değişikliği hakkı
      t.bench = (GOL.benchOf ? GOL.benchOf(data) : []).map((b) => Object.assign({ used: false, out: false }, b));
      t.subsLeft = this.o.subs == null ? 5 : this.o.subs;
      t.subsMax = t.subsLeft; t.nextAiSub = 0;
      return t;
    }

    // ---------- yorulma ----------
    // Kondisyon 0..1: depar (hızlı koşu) enerji harcar, yürüyüş/durma enerji toplar.
    // Maç ilerledikçe oyuncunun ulaşabileceği en yüksek kondisyon düşer: yorulan oyuncuyu değiştirmek işe yarar.
    fatigue(p, dt, sprinting, withBall) {
      if (p.isGK) { p.stamina = Math.min(1, p.stamina + dt * 0.02); return; }
      const played = clamp((this.time - p.inAt) / 5400, 0, 1), cap = 1 - 0.32 * played;
      const sp = Math.hypot(p.vx, p.vy);
      if (sprinting) p.stamina -= dt * (withBall ? 0.07 : 0.05);
      else if (sp > RUN * 0.6) p.stamina -= dt * 0.004;
      else p.stamina += dt * 0.035;
      p.stamina = clamp(p.stamina, 0, cap);
    }
    fatigueMul(p) { return 0.78 + 0.22 * p.stamina; }

    // Topla hızlı koşu en fazla 3 sn: sonra 1.5 sn depar yapılamaz (top kaptırmadan tüm sahayı geçmeyi engeller)
    canSprint(p, wants, withBall, dt) {
      if (!wants) { p.ballSprintT = 0; return false; }
      if (p.sprintLock > 0 || p.stamina < 0.12) return false;
      if (withBall) {
        p.ballSprintT += dt;
        if (p.ballSprintT > 3) {
          p.ballSprintT = 0; p.sprintLock = 1.5;
          if (p.team.human && this.isCtrl(p)) this.hint(p.team, `${p.name} yoruldu! Topla en fazla 3 saniye hızlı koşabilirsin.`);
          return false;
        }
      } else p.ballSprintT = 0;
      return true;
    }

    // ---------- oyuncu değişikliği ----------
    canSub(side, i, bi) {
      const t = this.teams[side], p = t.players[i], bn = t.bench[bi];
      if (!p || !bn || t.subsLeft <= 0 || bn.used || bn.out) return false;
      return (bn.role === 'GK') === p.isGK; // kaleci sadece kaleciyle değişir
    }
    applySub(side, i, bi) {
      const t = this.teams[side], p = t.players[i], bn = t.bench[bi];
      if (!p || !bn || bn.used) return null;
      const outP = { name: p.name, num: p.num };
      const rr = t.data.rating, roleR = p.isGK ? rr.gk : p.role === 'DEF' ? rr.def : p.role === 'MID' ? rr.mid : rr.att;
      p.name = bn.name; p.num = bn.num; p.rating = roleR - 2; p.stamina = 1; p.inAt = this.time; p.ballSprintT = 0; p.sprintLock = 0;
      bn.used = true; t.bench.push({ name: outP.name, num: outP.num, role: p.isGK ? 'GK' : p.role, used: true, out: true });
      t.subsLeft = Math.max(0, t.subsLeft - 1);
      return outP;
    }
    substitute(side, i, bi) {
      if (!this.canSub(side, i, bi)) return false;
      const t = this.teams[side], bn = t.bench[bi], outP = this.applySub(side, i, bi);
      if (!outP) return false;
      const min = Math.min(90, Math.floor(this.time / 60) + 1);
      this.banner('🔄 DEĞİŞİKLİK', `${t.data.short}: ${outP.num} ${outP.name} çıktı · ${bn.num} ${bn.name} girdi`, 'small');
      this.say(`${min}' ${t.data.short} oyuncu değişikliği: ${bn.name} oyunda, ${outP.name} kenara geldi.`);
      this.emit(['u', side, i, bi]);
      return true;
    }
    // Arayüzden (yerel, kurucu veya katılan oyuncu)
    userSub(i, bi) {
      const side = this.localSide;
      if (!this.canSub(side, i, bi)) return false;
      if (this.role === 'guest') { this.o.net && this.o.net.send({ t: 'sub', i, b: bi }); this.applySub(side, i, bi); return true; }
      return this.substitute(side, i, bi);
    }
    // Bilgisayar takımı: 55. dakikadan sonra yorulan oyuncuyu değiştirir
    aiSubs() {
      for (const t of this.teams) {
        if (t.human || t.subsLeft <= 0 || this.time < 55 * 60 || this.time < t.nextAiSub) continue;
        let worst = null;
        for (const p of t.players) if (!p.isGK && p.stamina < 0.5 && (!worst || p.stamina < worst.stamina)) worst = p;
        if (!worst) continue;
        let bi = t.bench.findIndex((b) => !b.used && !b.out && b.role === worst.role);
        if (bi < 0) bi = t.bench.findIndex((b) => !b.used && !b.out && b.role !== 'GK');
        if (bi >= 0 && this.substitute(t.side, worst.i, bi)) t.nextAiSub = this.time + 8 * 60;
      }
    }

    // Maç içinde taktik değişikliği (teknik direktör)
    setTactic(side, tac) {
      if (!GOL.Tactics) return;
      const t = this.teams[side]; t.tac = GOL.Tactics.normalize(tac);
      const slots = GOL.Tactics.FORMATIONS[t.tac.formation].slots;
      t.players.forEach((p, i) => { if (i > 0) { p.role = slots[i].r; p.base = { x: slots[i].x, y: slots[i].y }; } });
      if (this.role === 'host' || this.role === 'local') {
        const pr = GOL.Tactics.presetOf(t.tac);
        this.say(`${t.data.short} taktik değiştirdi: ${t.tac.formation}${pr ? ' · ' + pr.name : ''}`);
      }
    }

    resolveKits() {
      const h = this.teams[0], a = this.teams[1];
      h.kit = { c1: h.data.colors[0], c2: h.data.colors[1], pattern: h.data.pattern };
      let ak = { c1: a.data.colors[0], c2: a.data.colors[1], pattern: a.data.pattern };
      const clash = (k1, k2) => colorDist(k1.c1, k2.c1) < 140 || (colorDist(k1.c1, k2.c2) < 90 && colorDist(k1.c2, k2.c1) < 90);
      if (clash(h.kit, ak)) {
        const alts = [
          { c1: '#f4f4f4', c2: a.data.colors[0], pattern: 'trim' },
          { c1: a.data.colors[1], c2: a.data.colors[0], pattern: 'solid' },
          { c1: '#1d2433', c2: a.data.colors[0], pattern: 'trim' },
        ];
        ak = alts.find((k) => !clash(h.kit, k)) || alts[2];
      }
      a.kit = ak;
      const gkOpts = ['#22c55e', '#f97316', '#a855f7', '#06b6d4', '#ec4899', '#eab308'];
      const used = [h.kit.c1, h.kit.c2, a.kit.c1, a.kit.c2];
      const pick = (excl) => gkOpts.find((c) => used.concat(excl).every((u) => colorDist(u, c) > 110)) || gkOpts[0];
      h.gkKit = { c1: pick([]), c2: '#111111', pattern: 'solid' };
      a.gkKit = { c1: pick([h.gkKit.c1]), c2: '#111111', pattern: 'solid' };
      for (const t of this.teams) { t.kit.txt = lum(t.kit.c1) > 0.6 ? '#111' : '#fff'; t.gkKit.txt = lum(t.gkKit.c1) > 0.6 ? '#111' : '#fff'; }
    }

    // ---------- yardımcılar ----------
    wx(t, rx) { return t.dir > 0 ? rx : F.W - rx; }
    depth(t, x) { return t.dir > 0 ? x : F.W - x; }
    ownGoal(t) { return { x: t.dir > 0 ? 0 : F.W, y: CY }; }
    oppGoal(t) { return { x: t.dir > 0 ? F.W : 0, y: CY }; }
    inOwnBox(t, pt) { const d = this.depth(t, pt.x); return d < F.BOXD && d > -2 && Math.abs(pt.y - CY) < F.BOXW / 2; }
    inAttBox(t, pt) { const d = this.depth(t, pt.x); return d > F.W - F.BOXD && Math.abs(pt.y - CY) < F.BOXW / 2; }
    nearestOpp(p) { let best = null, bd = 1e9; for (const o of p.team.opp.players) { const d = dist(o, p); if (d < bd) { bd = d; best = o; } } return { p: best, d: bd }; }
    nearestOf(t, pt, noGK, excl) { let best = null, bd = 1e9; for (const p of t.players) { if ((noGK && p.isGK) || p === excl) continue; const d = dist(p, pt); if (d < bd) { bd = d; best = p; } } return best; }
    nearestAll(pt) { let best = null, bd = 1e9; for (const p of this.all) { const d = dist(p, pt); if (d < bd) { bd = d; best = p; } } return best; }
    isCtrl(p) { const h = p.team.human; return !!h && h.controlled === p; }
    ctrlOf(t) { return t.human ? t.human.controlled : null; }
    humans() { return this.teams.filter((t) => t.human); }

    // ---------- olay yayını (online'da arkadaşa da gider) ----------
    emit(ev) { if (this.role === 'host') this.outbox.push(ev); }
    banner(t, sub, cls) { this.hud.banner(t, sub, cls); this.emit(['b', t, sub || '', cls || '']); }
    say(t) { const now = performance.now(); if (now - (this.lastSay || 0) < 400) return; this.lastSay = now; this.hud.say(t); this.emit(['s', t]); }
    hint(team, t) { if (team === this.lt) this.hud.say(t); else if (team.human) this.emit(['s', t]); }
    sfx(name, arg) { this.audio[name](arg); this.emit(['a', name, arg == null ? null : r2(arg)]); }
    playEvent(ev) {
      const k = ev[0];
      if (k === 'b') this.hud.banner(ev[1], ev[2], ev[3]);
      else if (k === 's') this.hud.say(ev[1]);
      else if (k === 'a' && this.audio[ev[1]]) this.audio[ev[1]](ev[2] == null ? undefined : ev[2]);
      else if (k === 'g') { this.hud.goal(ev[1]); this.confetti(this.teams[ev[1]].kit); }
      else if (k === 'u') this.applySub(ev[1], ev[2], ev[3]); // oyuncu değişikliği (zaten yapıldıysa bir şey olmaz)
      else if (k === 'e' && !this.ended) { this.ended = true; const res = ev[1]; res.userSide = this.localSide; this.o.onEnd && this.o.onEnd(res); }
    }

    // ---------- döngü ----------
    start() { this.running = true; this.last = performance.now(); this.acc = 0; this.raf = requestAnimationFrame(this.loopB); }
    destroy() { this.running = false; cancelAnimationFrame(this.raf); }
    setPaused(v) { this.paused = v; this.hud.pause(v); }
    loop(ts) {
      if (!this.running) return;
      const dt = Math.min(0.05, Math.max(0, (ts - this.last) / 1000));
      this.last = ts; this.acc += dt;
      const step = 1 / 60; let n = 0;
      while (this.acc >= step && n < 5) { if (this.role === 'guest') this.guestUpdate(step); else this.update(step); this.acc -= step; n++; }
      if (n === 5) this.acc = 0;
      if (this.running) { this.render(); this.raf = requestAnimationFrame(this.loopB); }
    }

    update(dt) {
      const inps = {};
      for (const t of this.humans()) inps[t.side] = t.human.input ? t.human.input.poll() : null;
      const li = inps[this.localSide];
      if (li && li.pause && !this.ended) this.setPaused(!this.paused);
      if (this.ended || (this.paused && this.role === 'local')) return;
      this.stateT += dt;
      for (const t of this.humans()) t.human.switchCD -= dt;
      if (this.offLine) { this.offLine.t -= dt; if (this.offLine.t <= 0) this.offLine = null; }
      this.updateParticles(dt);
      const b = this.ball;
      switch (this.state) {
        case 'intro':
          this.simPlayers(dt, null);
          if (this.stateT > 1.8) {
            this.state = 'restart'; this.stateT = 0; this.sfx('whistle', 1);
            if (this.restart && this.restart.team.human) this.hint(this.restart.team, 'Başlama vuruşu için PAS tuşuna bas!');
          }
          break;
        case 'restart':
          for (const t of this.humans()) if (inps[t.side]) t.human.aim = { x: inps[t.side].mx, y: inps[t.side].my };
          this.updateRestart(dt, inps);
          if (this.state === 'restart' || this.state === 'play') this.simPlayers(dt, inps);
          break;
        case 'play':
          this.time += dt * this.rate;
          if (b.owner) b.owner.team.stats.poss += dt;
          this.aiSubs();
          for (const t of this.humans()) this.autoSwitch(t);
          for (const t of this.humans()) { if (this.state === 'play' && inps[t.side]) this.handleUser(t, dt, inps[t.side]); }
          if (this.state !== 'play') break;
          this.simPlayers(dt, inps);
          this.simBall(dt);
          this.checkTouches(dt);
          if (this.state === 'play') this.checkBounds();
          if (this.state === 'play') this.checkClock();
          break;
        case 'goal':
          this.simPlayers(dt, null); this.simBall(dt);
          if (this.stateT > 3.2) {
            this.setupKickoff(this.pendingKick); this.sfx('whistle', 1);
            if (this.restart.team.human) this.hint(this.restart.team, 'Başlama vuruşu için PAS tuşuna bas!');
          }
          break;
        case 'stop':
          this.simPlayers(dt, null); this.simBall(dt);
          if (this.stateT > this.pending.delay) this.beginRestart(this.pending);
          break;
        case 'half':
          this.simPlayers(dt, null);
          if (this.stateT > 3) {
            this.half = 2;
            for (const t of this.teams) { t.dir *= -1; for (const p of t.players) p.stamina = Math.min(1, p.stamina + 0.25); } // devre arası dinlenme
            this.setupKickoff(1 - this.firstKick);
            this.state = 'intro'; this.stateT = 0;
            this.banner('2. YARI', 'Takımlar taraf değiştirdi ↔');
          }
          break;
        case 'full':
          this.simPlayers(dt, null);
          if (this.stateT > 3.5 && !this.ended) {
            this.ended = true;
            const res = this.result();
            this.emit(['e', res]); this.sendSnap();
            this.o.onEnd && this.o.onEnd(res);
            return;
          }
          break;
      }
      this.updateCamera(dt);
      if (this.role === 'host' && ++this.netTick % 3 === 0) this.sendSnap();
    }

    checkClock() {
      if (this.ball.shot) return;
      const sc = `${this.teams[0].data.short} ${this.teams[0].score} - ${this.teams[1].score} ${this.teams[1].data.short}`;
      if (this.half === 1 && this.time >= 45 * 60) {
        this.time = 45 * 60; this.state = 'half'; this.stateT = 0; this.restart = null;
        this.sfx('whistle', 2); this.banner('DEVRE ARASI', sc);
      } else if (this.half === 2 && this.time >= 90 * 60) {
        this.time = 90 * 60; this.state = 'full'; this.stateT = 0; this.restart = null;
        this.sfx('whistle', 3); this.banner('MAÇ SONU', sc, 'goal');
      }
    }

    result() {
      const [h, a] = this.teams; const tot = h.stats.poss + a.stats.poss || 1;
      const ph = Math.round((h.stats.poss / tot) * 100);
      return { home: h.data, away: a.data, hs: h.score, as: a.score, goals: this.goals, stats: [h.stats, a.stats], possession: [ph, 100 - ph], userSide: this.localSide };
    }

    // ---------- online: durum paketi ----------
    // Paket küçültme: konumlar desimetre cinsinden tam sayı (52.37 m -> 524), gereksiz alanlar gönderilmez.
    // Saniyede 20 paket (motor 60 Hz çalışır, arkadaşın ekranı aradaki kareleri yumuşatır).
    sendSnap() {
      if (!this.o.net) return;
      const b = this.ball, p = [], d = (v) => Math.round(v * 10);
      for (const q of this.all) p.push(d(q.x), d(q.y), d(q.face), q.diving > 0 ? q.diveDir : 0);
      const r = this.restart;
      const s = {
        t: 's', tm: Math.round(this.time), st: this.state, sc: [this.teams[0].score, this.teams[1].score], p,
        b: [d(b.x), d(b.y), d(b.z), Math.round((b.spin % 4.18879) * 100), b.hands ? 1 : 0, b.owner ? b.owner.team.side : -1],
        c: this.teams.map((t) => (t.human && t.human.controlled ? t.human.controlled.gi : -1)),
        ch: this.teams.map((t) => (t.human ? Math.round(t.human.charge * 100) : -100)),
      };
      if (this.offLine) s.ol = [d(this.offLine.x), d(this.offLine.px), d(this.offLine.py), d(this.offLine.t)];
      if (r && this.state === 'restart') s.r = [r.team.side, r.taker.gi, d(r.x), d(r.y), r.type];
      if (this.outbox.length) s.ev = this.outbox;
      if (this.netTick % 60 === 0) s.sta = this.all.map((q) => Math.round(q.stamina * 100)); // kondisyonlar saniyede bir
      this.o.net.send(s);
      this.outbox = [];
    }

    applySnap(s) {
      const now = performance.now();
      // tam sayıları metreye geri çevir
      s.p = s.p.map((v, i) => (i % 4 === 3 ? v : v / 10));
      s.b = [s.b[0] / 10, s.b[1] / 10, s.b[2] / 10, s.b[3] / 100, s.b[4], s.b[5]];
      this.snapPrev = this.snapCur || s; this.snapCur = s;
      this.snapInt = clamp(now - (this.snapAt || now - 50), 16, 150); this.snapAt = now;
      this.time = s.tm; this.state = s.st;
      this.teams[0].score = s.sc[0]; this.teams[1].score = s.sc[1];
      this.teams.forEach((t, i) => { if (t.human) { t.human.controlled = s.c[i] >= 0 ? this.all[s.c[i]] : null; t.human.charge = s.ch[i] / 100; } });
      this.offLine = s.ol ? { x: s.ol[0] / 10, px: s.ol[1] / 10, py: s.ol[2] / 10, t: s.ol[3] / 10 } : null;
      this.restart = s.r ? { team: this.teams[s.r[0]], taker: this.all[s.r[1]], x: s.r[2] / 10, y: s.r[3] / 10, type: s.r[4] } : null;
      this.ball.hands = !!s.b[4]; this.ownerSide = s.b[5];
      if (s.sta) this.all.forEach((q, i) => { q.stamina = s.sta[i] / 100; });
      for (const ev of s.ev || []) this.playEvent(ev);
    }

    guestUpdate(dt) {
      const inp = this.o.input.poll();
      if (inp.pause && !this.ended) this.setPaused(!this.paused);
      // Tuşları sadece değişince (veya 4 kez/sn "hâlâ buradayım" olarak) gönder: 60 paket/sn yerine çoğu an 0-10
      if (this.o.net && !this.ended) {
        const mx = Math.round(inp.mx * 10) / 10, my = Math.round(inp.my * 10) / 10;
        const key = mx + ',' + my + ',' + (inp.sprint ? 1 : 0) + ',' + (inp.shootHeld ? 1 : 0);
        const now = performance.now();
        if (key !== this.lastInKey || inp.passPressed || inp.shootPressed || now - (this.lastInAt || 0) > 250) {
          this.lastInKey = key; this.lastInAt = now;
          this.o.net.send({ t: 'i', mx, my, s: inp.sprint ? 1 : 0, pp: inp.passPressed ? 1 : 0, sp: inp.shootPressed ? 1 : 0, sh: inp.shootHeld ? 1 : 0 });
        }
      }
      this.updateParticles(dt);
      const A = this.snapPrev, B = this.snapCur;
      if (B) {
        const a = clamp((performance.now() - this.snapAt) / this.snapInt, 0, 1), inv = 1 / Math.max(0.016, this.snapInt / 1000);
        this.all.forEach((q, i) => {
          const k = i * 4;
          q.vx = (B.p[k] - A.p[k]) * inv; q.vy = (B.p[k + 1] - A.p[k + 1]) * inv;
          q.x = lerp(A.p[k], B.p[k], a); q.y = lerp(A.p[k + 1], B.p[k + 1], a);
          q.face = B.p[k + 2]; q.diving = B.p[k + 3] ? 0.3 : 0; q.diveDir = B.p[k + 3] || 1;
          q.anim += dt * Math.hypot(q.vx, q.vy);
        });
        const b = this.ball;
        b.x = lerp(A.b[0], B.b[0], a); b.y = lerp(A.b[1], B.b[1], a); b.z = lerp(A.b[2], B.b[2], a); b.spin = B.b[3];
        b.vx = (B.b[0] - A.b[0]) * inv; b.vy = (B.b[1] - A.b[1]) * inv;
      }
      this.updateCamera(dt);
    }

    // ---------- duran toplar ----------
    setupKickoff(kIdx) {
      const b = this.ball;
      Object.assign(b, { x: CX, y: CY, z: 0, vx: 0, vy: 0, vz: 0, owner: null, hands: false, off: null, shot: false, plan: null, target: null });
      b.tried.clear();
      for (const t of this.teams) for (const p of t.players) {
        let rx = p.base.x;
        if (t.side !== kIdx && p.role === 'FWD') rx = 40;
        p.x = this.wx(t, rx); p.y = p.base.y; p.vx = p.vy = 0; p.face = t.dir > 0 ? 0 : Math.PI;
        p.kickLock = 0; p.stun = 0; p.diving = 0; p.holdT = 0; p.dash = 0;
      }
      const kt = this.teams[kIdx];
      const taker = kt.players[9], mate = kt.players[10];
      taker.x = CX - kt.dir * 1.3; taker.y = CY; taker.face = kt.dir > 0 ? Math.PI : 0;
      mate.x = CX - kt.dir * 2; mate.y = CY + 5;
      b.last = taker;
      this.restart = { type: 'kickoff', team: kt, taker, timer: 0, x: CX, y: CY };
      this.state = 'restart'; this.stateT = 0;
      for (const t of this.humans()) { t.human.charge = -1; t.human.controlled = t === kt ? taker : t.players[9]; }
    }

    stopPlay(pending, label, cls) {
      const b = this.ball;
      this.state = 'stop'; this.stateT = 0; this.pending = pending;
      for (const t of this.humans()) t.human.charge = -1;
      b.owner = null; b.plan = null; b.shot = false; b.hands = false;
      if (label) this.banner(label, pending.sub || '', cls || 'small');
      if (pending.type !== 'throw') this.sfx('whistle', 1);
    }

    beginRestart(r) {
      const b = this.ball, t = r.team;
      let x = r.x, y = r.y, taker;
      const outfield = t.players.filter((p) => !p.isGK);
      const near = (arr) => arr.reduce((a, p) => (dist(p, { x, y }) < dist(a, { x, y }) ? p : a));
      const g = this.oppGoal(t);
      let face = 0;
      if (r.type === 'goalkick') {
        taker = t.gk; x = this.wx(t, F.SIXD); y = CY + (r.y < CY ? -5 : 5);
        taker.x = x - t.dir * 1.2; taker.y = y; face = t.dir > 0 ? 0 : Math.PI;
      } else if (r.type === 'corner') {
        taker = near(outfield.filter((p) => p.role !== 'DEF'));
        taker.x = x + (x < CX ? -1 : 1); taker.y = y + (y < CY ? -1 : 1);
        face = Math.atan2(CY - y, g.x - t.dir * F.SPOT - x);
      } else if (r.type === 'throw') {
        taker = near(outfield); taker.x = x; taker.y = y < CY ? -1.1 : F.H + 1.1;
        face = Math.atan2(y < CY ? 1 : -1, t.dir * 0.7);
      } else {
        taker = near(outfield);
        const og = this.ownGoal(t); const a = Math.atan2(og.y - y, og.x - x);
        taker.x = x + Math.cos(a) * 1.3; taker.y = y + Math.sin(a) * 1.3;
        face = Math.atan2(g.y - y, g.x - x);
      }
      taker.vx = taker.vy = 0; taker.face = face; taker.stun = 0;
      Object.assign(b, { x, y, z: 0, vx: 0, vy: 0, vz: 0, owner: null, hands: false, shot: false, plan: null, target: null, off: null, last: taker });
      b.tried.clear();
      this.restart = { type: r.type, team: t, taker, timer: 0, x, y };
      this.state = 'restart'; this.stateT = 0;
      if (t.human && !taker.isGK) {
        this.setControlled(t, taker);
        const hint = r.type === 'corner' ? 'Korner: PAS ile kısa, ŞUT ile ceza sahasına orta!' : r.type === 'freekick' ? 'Serbest vuruş: yön seç, PAS veya ŞUT!' : 'Taç: yön seç ve PAS tuşuna bas';
        this.hint(t, hint);
      }
    }

    updateRestart(dt, inps) {
      const r = this.restart; if (!r) return;
      r.timer += dt;
      const b = this.ball; b.x = r.x; b.y = r.y; b.z = 0; b.vx = b.vy = 0;
      const inp = r.team.human ? inps[r.team.side] : null;
      if (r.team.human && !r.taker.isGK && inp) {
        r.team.human.controlled = r.taker;
        if (Math.hypot(inp.mx, inp.my) > 0.25) r.taker.face = Math.atan2(inp.my, inp.mx);
        if (r.timer > 0.35) {
          const ax = Math.cos(r.taker.face), ay = Math.sin(r.taker.face);
          if (inp.passPressed) { this.execRestart(r, 'pass', ax, ay); return; }
          if (inp.shootPressed && r.type !== 'throw' && r.type !== 'kickoff') { this.execRestart(r, 'shoot', ax, ay); return; }
        }
        if (r.timer > 8) this.aiRestart(r);
      } else if (r.timer > 1.4) this.aiRestart(r);
    }

    execRestart(r, mode, ax, ay) {
      const p = r.taker;
      const noOff = r.type === 'throw' || r.type === 'corner' || r.type === 'goalkick';
      this.restart = null; this.state = 'play'; this.stateT = 0;
      if (mode === 'shoot') {
        if (r.type === 'corner') this.cross(p);
        else this.userShoot(p, 0.78, r.team.human.aim.y);
      } else {
        this.userPass(p, ax, ay, { noOff, loft: r.type === 'corner' || r.type === 'throw', vz: r.type === 'throw' ? 3 : undefined });
      }
    }

    aiRestart(r) {
      const p = r.taker, t = r.team;
      this.restart = null; this.state = 'play'; this.stateT = 0;
      const mates = t.players.filter((q) => q !== p && !q.isGK);
      const openness = (q) => { let o = 99; for (const e of t.opp.players) o = Math.min(o, dist(e, q)); return o; };
      if (r.type === 'kickoff') {
        const q = t.players.filter((m) => m.role === 'MID').reduce((a, c) => (dist(c, p) < dist(a, p) ? c : a));
        this.passTo(p, q, { ground: true }); return;
      }
      if (r.type === 'corner') { this.cross(p); return; }
      if (r.type === 'goalkick') {
        const opts = mates.filter((q) => q.role !== 'DEF').sort((a, b) => openness(b) - openness(a)).slice(0, 3);
        this.passTo(p, opts[Math.floor(Math.random() * opts.length)], { loft: true, noOff: true }); return;
      }
      if (r.type === 'throw') {
        const opts = mates.filter((q) => dist(q, p) < 22).sort((a, b) => (openness(b) - dist(b, p) * 0.2) - (openness(a) - dist(a, p) * 0.2));
        const q = opts[0] || this.nearestOf(t, p, true, p);
        this.passTo(p, q, { loft: true, vz: 3, noOff: true }); return;
      }
      const g = this.oppGoal(t);
      if (dist(p, g) < 28 && Math.abs(p.y - CY) < 14 && Math.random() < 0.7) { this.aiShoot(p); return; }
      const best = this.bestPass(p);
      this.passTo(p, best ? best.q : this.nearestOf(t, p, true, p));
    }

    cross(p) {
      const t = p.team, g = this.oppGoal(t);
      const spot = { x: g.x - t.dir * rand(6, 11), y: CY + rand(-5, 5) };
      let q = null, qd = 1e9;
      for (const m of t.players) { if (m === p || m.isGK) continue; const d = dist(m, spot); if (d < qd) { qd = d; q = m; } }
      const D = dist(p, spot) || 1, vz = 8.5, T = (2 * vz) / GRAV, vh = (D / T) * 1.04;
      this.kick(p, ((spot.x - p.x) / D) * vh, ((spot.y - p.y) / D) * vh, vz, { target: q, noOff: true });
      if (t.human && q) this.setControlled(t, q);
      this.say(`${p.name} ceza sahasına ortaladı!`);
    }

    // ---------- insan oyuncu ----------
    setControlled(t, q) {
      const h = t.human; if (!h || !q || q.isGK) return;
      if (h.controlled !== q) h.charge = -1;
      h.controlled = q; h.switchCD = 0.5;
    }

    autoSwitch(t) {
      const b = this.ball, h = t.human, c = h.controlled;
      if (b.owner && b.owner.team === t) { if (!b.owner.isGK && b.owner !== c) this.setControlled(t, b.owner); return; }
      if (h.switchCD > 0) return;
      if (!b.owner && b.target && b.target.team === t) return;
      const pt = { x: b.x + b.vx * 0.4, y: b.y + b.vy * 0.4 };
      const n = this.nearestOf(t, pt, true); if (!n) return;
      const cd = c ? dist(c, pt) : 1e9, nd = dist(n, pt);
      if (!b.owner) { if (cd - nd > 7) this.setControlled(t, n); }
      else if (cd > 20 && cd - nd > 8) this.setControlled(t, n);
    }

    manualSwitch(t) {
      const b = this.ball, c = t.human.controlled;
      const n = this.nearestOf(t, { x: b.x + b.vx * 0.3, y: b.y + b.vy * 0.3 }, true, c);
      if (n) { this.setControlled(t, n); t.human.switchCD = 1.2; }
    }

    handleUser(t, dt, inp) {
      const b = this.ball, h = t.human, c = h.controlled; if (!c) return;
      h.aim = { x: inp.mx, y: inp.my };
      h.buffer.shoot -= dt; h.buffer.pass -= dt;
      if (b.owner === c) {
        if (inp.passPressed) { this.userPass(c, inp.mx, inp.my); return; }
        if (inp.shootPressed) h.charge = 0;
        if (h.charge >= 0) {
          if (inp.shootHeld) h.charge = Math.min(1, h.charge + dt * 1.05);
          if (!inp.shootHeld) this.userShoot(c, Math.max(0.25, h.charge), inp.my);
        }
      } else {
        h.charge = -1;
        const oppHas = b.owner && b.owner.team !== t;
        if (inp.passPressed) {
          if (!b.owner && dist(c, b) < 4) h.buffer.pass = 0.5;
          else if (oppHas || !b.owner) this.manualSwitch(t);
        }
        if (inp.shootPressed) {
          if (oppHas) this.userTackle(c);
          else if (!b.owner) h.buffer.shoot = 0.5;
        }
      }
    }

    userMove(p, inp, dt) {
      const b = this.ball, withBall = b.owner === p;
      const mx = inp.mx, my = inp.my, mag = Math.hypot(mx, my);
      const sprint = this.canSprint(p, inp.sprint && mag > 0.2, withBall, dt);
      let spd = RUN * p.sm * (sprint ? 1.35 : 1) * (withBall ? (sprint ? 0.9 : 0.85) : 1) * this.fatigueMul(p);
      this.fatigue(p, dt, sprint, withBall);
      if (p.stun > 0) spd *= 0.4;
      let dvx = mx * spd, dvy = my * spd;
      if (mag < 0.15 && b.target === p && !b.owner) {
        const tx = b.x + b.vx * 0.2 - p.x, ty = b.y + b.vy * 0.2 - p.y, d = Math.hypot(tx, ty);
        if (d > 0.5) { dvx = (tx / d) * spd; dvy = (ty / d) * spd; }
      }
      if (p.dash > 0) { const dx = b.x - p.x, dy = b.y - p.y, d = Math.hypot(dx, dy) || 1; dvx = (dx / d) * spd * 1.5; dvy = (dy / d) * spd * 1.5; }
      const k = Math.min(1, 10 * dt);
      p.vx += (dvx - p.vx) * k; p.vy += (dvy - p.vy) * k;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (Math.hypot(p.vx, p.vy) > 0.4) p.face = Math.atan2(p.vy, p.vx);
      this.clampPlayer(p);
    }

    userPass(p, ax, ay, opts = {}) {
      const t = p.team;
      if (Math.hypot(ax, ay) < 0.2) { ax = Math.cos(p.face); ay = Math.sin(p.face); }
      const m = Math.hypot(ax, ay) || 1; ax /= m; ay /= m;
      let best = null, bs = -1e9;
      for (const q of t.players) {
        if (q === p) continue;
        const dx = q.x - p.x, dy = q.y - p.y, D = Math.hypot(dx, dy);
        if (D < 3 || D > 45) continue;
        const cos = (dx * ax + dy * ay) / D;
        if (cos < 0.55 || (q.isGK && cos < 0.9)) continue;
        const s = cos * 3 - D / 25 - (q.isGK ? 1.5 : 0);
        if (s > bs) { bs = s; best = q; }
      }
      if (best) this.passTo(p, best, opts);
      else { const v = 17; this.kick(p, ax * v, ay * v, opts.loft ? 5 : 0, { noOff: opts.noOff }); t.stats.passes++; }
    }

    userShoot(p, power, ay) {
      const g = this.oppGoal(p.team);
      const ai = Math.abs(ay) > 0.2 ? clamp(ay, -1, 1) : rand(-0.35, 0.35);
      const aimY = CY + ai * (F.GW / 2 - 0.45);
      const D = dist(p, g);
      const skill = clamp((p.rating - 60) / 25, 0, 1);
      let sigma = (0.25 + D * 0.028) * (1.25 - skill * 0.5);
      if (this.diff === DIFF.easy && this.role === 'local') sigma *= 0.8;
      this.shoot(p, power, aimY, sigma);
    }

    userTackle(c) {
      if (c.tackleCD > 0 || c.stun > 0) return;
      c.tackleCD = 0.7; c.dash = 0.25; c.tackleDone = false;
    }

    // ---------- top hareketleri ----------
    kick(p, vx, vy, vz, opts = {}) {
      const b = this.ball;
      b.owner = null; b.hands = false;
      b.vx = vx; b.vy = vy; b.vz = vz;
      if (vz > 0 && b.z <= 0) b.z = 0.02;
      b.last = p; b.shot = !!opts.shot; b.plan = null; b.target = opts.target || null; b.tried.clear();
      b.off = opts.noOff ? null : this.computeOffside(p);
      p.kickLock = 0.3; p.face = Math.atan2(vy, vx);
      this.sfx('kick', Math.min(1, Math.hypot(vx, vy) / 30));
      if (p.team.human) p.team.human.charge = -1;
    }

    passTo(p, q, opts = {}) {
      if (!q) return;
      let D = dist(p, q);
      const lead = clamp(D / 18, 0.2, 1.2);
      const tx = clamp(q.x + q.vx * lead * 0.7, 1, F.W - 1), ty = clamp(q.y + q.vy * lead * 0.7, 1, F.H - 1);
      D = Math.hypot(tx - p.x, ty - p.y) || 1;
      const dx = (tx - p.x) / D, dy = (ty - p.y) / D;
      const loft = opts.loft || D > 30 || (!opts.ground && D > 14 && this.laneBlocked(p, { x: tx, y: ty }));
      if (loft) {
        const vz = opts.vz || clamp(4 + D * 0.12, 5, 9), T = (2 * vz) / GRAV, vh = (D * 0.85) / T;
        this.kick(p, dx * vh, dy * vh, vz, { target: q, noOff: opts.noOff });
      } else {
        const v = clamp(speedFor(D * 1.1 + 1.5), 8, 26);
        this.kick(p, dx * v, dy * v, 0, { target: q, noOff: opts.noOff });
      }
      p.team.stats.passes++;
      if (p.team.human && !q.isGK) this.setControlled(p.team, q);
    }

    laneBlocked(p, pt) { for (const o of p.team.opp.players) if (segDist(o, p, pt) < 1.5) return true; return false; }

    shoot(p, power, aimY, sigmaY) {
      const t = p.team, gx = t.dir > 0 ? F.W : 0;
      const y = aimY + randn() * sigmaY;
      const dx = gx - p.x, dy = y - p.y, D = Math.hypot(dx, dy) || 1;
      const speed = 15 + power * 17;
      let vz = 0.8 + power * 2.4 + rand(-0.4, 0.6);
      if (power > 0.88) vz += (power - 0.88) * 45;
      this.kick(p, (dx / D) * speed, (dy / D) * speed, Math.max(0, vz), { shot: true });
      t.stats.shots++;
      this.makePlan(p);
      this.say(`${p.name} şut çekti!`);
    }

    aiShoot(p) {
      const t = p.team, g = this.oppGoal(t);
      const side = Math.random() < 0.5 ? -1 : 1;
      const aimY = CY + side * rand(1.2, F.GW / 2 - 0.4);
      const acc = t.human ? 0.7 : this.diff.acc;
      const D = dist(p, g);
      const power = clamp(0.5 + D / 45 + rand(-0.1, 0.15), 0.45, 0.86);
      this.shoot(p, power, aimY, (1 - acc) * 4.2 + D * 0.04);
    }

    header(p) {
      const t = p.team, g = this.oppGoal(t);
      const side = Math.random() < 0.5 ? -1 : 1;
      const y = CY + side * rand(0.8, F.GW / 2 - 0.5) + randn() * 1.1;
      const dx = g.x - p.x, dy = y - p.y, D = Math.hypot(dx, dy) || 1, sp = rand(13, 18);
      this.kick(p, (dx / D) * sp, (dy / D) * sp, rand(-1.5, 1.0), { shot: true });
      t.stats.shots++; this.makePlan(p);
      this.banner('KAFA!', p.name, 'small'); this.say(`${p.name} kafayı vurdu!`);
    }

    headClear(p) {
      const og = this.ownGoal(p.team);
      const a = Math.atan2(p.y - og.y, p.x - og.x) + rand(-0.6, 0.6);
      this.kick(p, Math.cos(a) * 13, Math.sin(a) * 13, 4, {});
      this.say(`${p.name} kafayla uzaklaştırdı!`);
    }

    deflect(p, keep) {
      const b = this.ball, sp = Math.hypot(b.vx, b.vy) * keep, a = Math.atan2(b.vy, b.vx) + Math.PI + rand(-1.2, 1.2);
      b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.vz = rand(0.5, 2.5); b.z = Math.max(b.z, 0.05);
      b.last = p; b.off = null; b.plan = null; b.shot = false; b.target = null;
      p.kickLock = 0.2;
      this.sfx('kick', 0.4);
    }

    computeLines() {
      for (const t of this.teams) {
        const ds = t.players.map((p) => this.depth(t, p.x)).sort((a, b) => a - b);
        t.offLineX = this.wx(t, ds[1]);
      }
    }

    isOffsidePos(q) {
      const t = q.team;
      const a = this.depth(t, q.x), line = this.depth(t, t.opp.offLineX), bl = this.depth(t, this.ball.x);
      return a > CX && a > bl + 0.3 && a > line + 0.3;
    }

    computeOffside(kicker) {
      const map = new Map();
      for (const q of kicker.team.players) if (q !== kicker && !q.isGK && this.isOffsidePos(q)) map.set(q, { x: q.x, y: q.y });
      return map.size ? { team: kicker.team, map, lineX: kicker.team.opp.offLineX } : null;
    }

    makePlan(shooter) {
      const b = this.ball, def = shooter.team.opp, gk = def.gk;
      const gx = def.dir > 0 ? 0 : F.W;
      const s = { x: b.x, y: b.y, z: b.z, vx: b.vx, vy: b.vy, vz: b.vz };
      let tt = 0, cross = null; const dt = 1 / 120;
      while (tt < 3.5) {
        stepBall(s, dt); tt += dt;
        if ((def.dir > 0 && s.x <= gx) || (def.dir < 0 && s.x >= gx)) { cross = { y: s.y, z: s.z, t: tt }; break; }
        if (Math.hypot(s.vx, s.vy) < 1) break;
      }
      if (!cross) return;
      if (!(Math.abs(cross.y - CY) < F.GW / 2 && cross.z < F.GH)) return;
      shooter.team.stats.onTarget++;
      const react = 0.16 + clamp((90 - gk.rating) * 0.006, 0, 0.2);
      const reachR = cross.z < 1.7 ? 2.4 : 1.6;
      const need = Math.abs(cross.y - gk.y);
      const avail = Math.max(0.05, cross.t - react);
      const reachable = need <= reachR + 5.5 * avail;
      const spd = Math.hypot(b.vx, b.vy);
      const edge = Math.pow(Math.abs(cross.y - CY) / (F.GW / 2), 2);
      const D = Math.hypot(shooter.x - gx, shooter.y - CY);
      let p = 0.74 + (gk.rating - 75) * 0.012 - (spd - 24) * 0.02 - edge * 0.28 + (D > 20 ? 0.14 : D < 10 ? -0.12 : 0) - (cross.z > 1.8 ? 0.08 : 0);
      if (this.role === 'local') p += def.human ? this.diff.myGk : this.diff.aiGk;
      if (!reachable) p *= 0.3;
      p = clamp(p, 0.06, 0.94);
      const save = Math.random() < p;
      let ty = cross.y;
      if (!save) { const sd = sign(cross.y - gk.y); ty = Math.abs(cross.y - gk.y) < 1.5 ? gk.y - sd * 1.8 : cross.y - sd * (reachR * 0.5 + 0.9); }
      const tx = gx + def.dir * 0.7;
      const mv = Math.hypot(tx - gk.x, ty - gk.y);
      b.plan = { gk, save, catch: save && spd < 23 && cross.z < 1.6 && Math.random() < 0.5, tx, ty, react, spd: clamp(mv / avail + 1, 3, 12) };
      gk.planT = 0;
    }

    doSave(gk) {
      const b = this.ball, plan = b.plan, t = gk.team;
      gk.x += (b.x - gk.x) * 0.6; gk.y += (b.y - gk.y) * 0.6;
      t.stats.saves++;
      gk.diving = 0.6; gk.diveDir = sign(b.y - gk.y);
      if (plan.catch) {
        b.x = gk.x; b.y = gk.y; this.gain(gk, true);
        this.say(`${gk.name} topu kucakladı!`);
      } else {
        if (Math.random() < 0.35) { // kenara çeler -> korner
          b.x = (t.dir > 0 ? 0 : F.W) + t.dir * 0.8;
          b.vx = -t.dir * 1.2; b.vy = sign(b.y - CY) * rand(10, 13); b.vz = rand(1.5, 3); b.z = Math.max(b.z, 0.3);
        } else { b.vx = t.dir * rand(3, 8); b.vy = sign(b.y - CY) * rand(4, 10); b.vz = rand(1.5, 4.5); b.z = Math.max(b.z, 0.3); }
        b.shot = false; b.plan = null; b.last = gk; b.off = null; b.target = null; b.tried.clear();
        gk.kickLock = 0.6;
        this.say(`Müthiş kurtarış! ${gk.name} topu çeldi!`);
      }
      this.banner('KURTARIŞ!', gk.name, 'save');
      this.sfx('ooh'); this.sfx('kick', 0.6);
    }

    gain(p, hands = false) {
      const b = this.ball;
      b.owner = p; b.hands = hands; b.vx = b.vy = b.vz = 0; b.z = 0;
      b.shot = false; b.plan = null; b.target = null; b.off = null; b.last = p; b.tried.clear();
      p.holdT = hands ? 1.0 + Math.random() * 0.6 : 0.3;
      const h = p.team.human;
      if (h && !p.isGK) {
        this.setControlled(p.team, p);
        if (h.buffer.shoot > 0) { h.buffer.shoot = 0; this.userShoot(p, 0.72, h.aim.y); }
        else if (h.buffer.pass > 0) { h.buffer.pass = 0; this.userPass(p, h.aim.x, h.aim.y); }
      }
    }

    steal(owner, p) {
      const b = this.ball;
      owner.kickLock = 0.5; owner.stun = 0.35;
      b.owner = null; b.hands = false;
      if (owner.team.human && this.isCtrl(owner)) owner.team.human.charge = -1;
      if (Math.random() < 0.6) this.gain(p);
      else {
        const a = Math.atan2(owner.y - p.y, owner.x - p.x) + rand(-0.8, 0.8);
        b.vx = Math.cos(a) * 5; b.vy = Math.sin(a) * 5; b.last = p; b.off = null; b.target = null; b.tried.clear();
        p.kickLock = 0.15;
      }
      this.say(`${p.name} topu ${owner.name}'dan kaptı!`);
      this.sfx('kick', 0.3);
    }

    keeperDistribute(p) {
      const t = p.team; let best = null, bs = -1e9;
      for (const q of t.players) {
        if (q === p) continue;
        const D = dist(p, q); if (D < 8 || D > 50) continue;
        let open = 99; for (const o of t.opp.players) open = Math.min(open, dist(o, q));
        const s = Math.min(open, 10) * 0.3 + (q.role === 'DEF' ? 0.5 : 0) - D * 0.02 + Math.random() * 0.8;
        if (s > bs) { bs = s; best = q; }
      }
      this.ball.hands = false;
      best = best || t.players[6];
      const D = dist(p, best);
      this.passTo(p, best, { loft: D > 25, ground: D <= 25 });
    }

    // ---------- yapay zeka ----------
    pickChasers() {
      const b = this.ball;
      for (const t of this.teams) { t.chaser = null; t.support = null; }
      if (this.state !== 'play' || b.hands) return;
      for (const t of this.teams) {
        if (b.owner && b.owner.team === t) continue;
        const ctrl = this.ctrlOf(t);
        let best = null, bd = 1e9, second = null, sd = 1e9;
        for (const p of t.players) {
          if (p.isGK || p === ctrl) continue;
          const d = dist(p, b);
          if (d < bd) { second = best; sd = bd; best = p; bd = d; } else if (d < sd) { second = p; sd = d; }
        }
        const press = t.tac.press, inOwnHalf = this.depth(t, b.x) < CX + 8;
        if (t.human) {
          const cd = ctrl ? dist(ctrl, b) : 1e9;
          if (!b.owner) { if (bd < cd - 2) t.chaser = best; }
          else if (bd < [7, 12, 20][press] && bd < cd) t.chaser = best;
        } else {
          // Pres: düşük = sadece kendi yarı sahamızda baskı, yüksek = her yerde iki kişiyle baskı
          if (!b.owner || press > 0 || inOwnHalf) t.chaser = best;
          if (b.owner) {
            // Önü kesen savunmacı: top sürenin 7 m önüne (kendi kalemize doğru) en yakın oyuncu oraya koşar
            const o = b.owner, g = this.ownGoal(t), gd = Math.hypot(g.x - o.x, g.y - o.y) || 1;
            const ahead = { x: o.x + ((g.x - o.x) / gd) * 7, y: o.y + ((g.y - o.y) / gd) * 7 };
            t.support = this.nearestOf(t, ahead, true, best) || second;
          }
        }
      }
    }

    homePos(p) {
      const t = p.team, b = this.ball, r = this.restart;
      if (r && this.state === 'restart' && r.type === 'corner') {
        const spots = t === r.team ? CORNER_ATT : CORNER_DEF;
        const s = spots[p.i];
        if (s) return { x: this.wx(t, s[0]), y: s[1] };
      }
      const bx = this.depth(t, b.x), att = this.possTeam === t;
      const tc = t.tac, m = tc.mentality, ln = tc.line - 1, wf = 0.8 + tc.width * 0.2;
      let x;
      if (p.role === 'DEF') { x = p.base.x + (bx - 30) * 0.7 + (att ? 6 + m * 2 : -2 + m) + ln * 5; x = clamp(x, 6, att ? 62 + ln * 4 : Math.max(8, bx - 5 + ln * 2)); }
      else if (p.role === 'MID') { x = p.base.x + (bx - 40) * 0.65 + (att ? 8 + m * 3 : -3 + m * 2); x = clamp(x, 12, att ? 88 : Math.max(16, bx + 4 + m * 2)); }
      else { x = p.base.x + (bx - 45) * 0.6 + (att ? 12 + m * 2 : m * 3); x = clamp(x, 26 + Math.min(0, m) * 4, 97); }
      let y = CY + (p.base.y - CY) * wf + (b.y - CY) * (p.role === 'DEF' ? 0.3 : 0.4);
      if (att && p.role === 'FWD') y += Math.sin(this.time * 0.02 + p.i * 2) * 4;
      y = clamp(y, 3, F.H - 3);
      const line = Math.max(this.depth(t, t.opp.offLineX), bx);
      if (p.role === 'FWD') {
        // forvet son defans çizgisinde bekler; dikkatsiz anlarında ofsayta düşer
        if (att) x = Math.min(line + (p.aware ? -0.8 : p.overshoot), bx + 35, 97);
        else x = Math.max(x, Math.min(line - 2, bx + 22 + m * 4));
      } else if (att && p.role === 'MID' && p.aware && x > line - 0.7) x = line - 0.7;
      return { x: this.wx(t, x), y };
    }

    aiIdle(p) { p.tx = p.x; p.ty = p.y; p.ws = 0; }

    aiOffBall(p) {
      const b = this.ball, t = p.team, r = this.restart;
      if (r && this.state !== 'play' && r.type === 'kickoff') { this.aiIdle(p); return; }
      const h = this.homePos(p);
      p.tx = h.x; p.ty = h.y;
      p.ws = RUN * p.sm * (Math.hypot(h.x - p.x, h.y - p.y) > 8 || (p.role === 'FWD' && this.possTeam === t) ? 1.05 : 0.75);
      if (this.state === 'play') {
        if (b.target === p && !b.owner) { p.tx = b.x + b.vx * 0.25; p.ty = b.y + b.vy * 0.25; p.ws = RUN * p.sm * 1.15; }
        else if (t.chaser === p) { const lead = b.owner ? 0.2 : 0.35; p.tx = b.x + b.vx * lead; p.ty = b.y + b.vy * lead; p.ws = RUN * p.sm * (t.human ? 1.0 : [1.05, 1.2, 1.3][t.tac.press]); }
        else if (t.support === p) { // top sürenin önüne geç, yolu kapat
          const g = this.ownGoal(t), gd = Math.hypot(g.x - b.x, g.y - b.y) || 1, k = Math.min(6, gd * 0.5);
          p.tx = b.x + b.vx * 0.3 + ((g.x - b.x) / gd) * k; p.ty = b.y + b.vy * 0.3 + ((g.y - b.y) / gd) * k; p.ws = RUN * p.sm * 1.2;
        }
      }
      if (r && this.state === 'restart' && t !== r.team) {
        const md = r.type === 'throw' ? 3 : 8, d = Math.hypot(p.tx - r.x, p.ty - r.y);
        if (d < md) { const a = Math.atan2(p.ty - r.y, p.tx - r.x) || 0; p.tx = r.x + Math.cos(a) * md; p.ty = r.y + Math.sin(a) * md; }
      }
    }

    aiCarrier(p, dt) {
      const t = p.team, g = this.oppGoal(t), toG = dist(p, g);
      let ax = g.x - p.x, ay = (toG < 20 ? CY : CY + clamp((p.y - CY) * 0.5, -10, 10)) - p.y;
      let n = Math.hypot(ax, ay) || 1; ax /= n; ay /= n;
      const no = this.nearestOpp(p);
      if (no.d < 6) {
        const od = no.d || 1, w = ((6 - no.d) / 6) * 1.2;
        ax += ((p.x - no.p.x) / od) * w * 0.6; ay += ((p.y - no.p.y) / od) * w;
        n = Math.hypot(ax, ay) || 1; ax /= n; ay /= n;
      }
      if (p.y < 4) ay += 0.6; if (p.y > F.H - 4) ay -= 0.6;
      p.tx = p.x + ax * 5; p.ty = p.y + ay * 5; p.ws = RUN * p.sm * (no.d > 8 ? 1.2 : 0.95);
      p.decT -= dt;
      if (p.decT > 0) return;
      p.decT = (t.human ? 0.4 : this.diff.react) * rand(0.6, 1.3);
      const tc = t.tac, m = tc.mentality;
      if (toG < 24 + m * 2 && Math.abs(p.y - CY) < 16) {
        const pr = (toG < 12 ? 0.9 : toG < 18 ? 0.45 : 0.18) * (1 + m * 0.2);
        if (Math.random() < pr) { this.aiShoot(p); return; }
      }
      const best = this.bestPass(p);
      if (this.depth(t, p.x) < 25 && no.d < 4) {
        if (best) this.passTo(p, best.q, { loft: true });
        else { const a = (t.dir > 0 ? 0 : Math.PI) + rand(-0.5, 0.5); this.kick(p, Math.cos(a) * 20, Math.sin(a) * 20, 6, {}); }
        return;
      }
      if (best) {
        const loft = tc.pass === 2 && dist(p, best.q) > 18;
        if (no.d < 3.2 && Math.random() < 0.8) { this.passTo(p, best.q, { loft }); return; }
        // kısa pas stili daha sık pas verir, uzun top stili daha az ama ileri
        if (best.score > [0.9, 1.2, 1.4][tc.pass] && Math.random() < [0.65, 0.45, 0.4][tc.pass]) { this.passTo(p, best.q, { loft, ground: tc.pass === 0 }); return; }
      }
    }

    bestPass(p) {
      const t = p.team, hard = !t.human && this.diff === DIFF.hard, ps = t.tac.pass;
      const maxD = [24, 38, 48][ps], progW = [0.04, 0.06, 0.1][ps], distW = [0.04, 0.015, 0][ps];
      let best = null;
      for (const q of t.players) {
        if (q === p || q.isGK) continue;
        const D = dist(p, q); if (D < 6 || D > maxD) continue;
        const prog = this.depth(t, q.x) - this.depth(t, p.x);
        let lane = 99, open = 99;
        for (const o of t.opp.players) { lane = Math.min(lane, segDist(o, p, q)); open = Math.min(open, dist(o, q)); }
        if (lane < (ps === 2 ? 0 : 1.6)) continue; // uzun topta havadan gider
        if (hard && this.isOffsidePos(q) && Math.random() < 0.85) continue;
        const s = prog * progW + Math.min(open, 8) * 0.18 + Math.min(lane, 6) * 0.12 - D * distW;
        if (!best || s > best.score) best = { q, score: s };
      }
      return best;
    }

    aiKeeper(p, dt) {
      const b = this.ball, t = p.team, g = this.ownGoal(t);
      p.diving = Math.max(0, p.diving - dt);
      if (b.owner === p) { this.aiIdle(p); p.holdT -= dt; if (p.holdT <= 0 && this.state === 'play') this.keeperDistribute(p); return; }
      const plan = b.plan;
      if (plan && plan.gk === p && this.state === 'play') {
        p.planT += dt;
        if (p.planT >= plan.react) {
          p.tx = plan.tx; p.ty = plan.ty; p.ws = plan.spd;
          if (Math.abs(plan.ty - p.y) > 1.0) { p.diving = 0.5; p.diveDir = sign(plan.ty - p.y); }
        } else this.aiIdle(p);
        return;
      }
      const ballInBox = this.inOwnBox(t, b);
      if (this.state === 'play' && !b.owner && ballInBox && !b.shot) {
        if (this.nearestAll(b) === p || dist(p, b) < 5) { p.tx = b.x + b.vx * 0.2; p.ty = b.y + b.vy * 0.2; p.ws = 7; return; }
      }
      if (this.state === 'play' && b.owner && b.owner.team !== t && ballInBox && dist(p, b.owner) < 8 && Math.abs(b.y - CY) < 12) {
        p.tx = b.owner.x; p.ty = b.owner.y; p.ws = 6.2; return;
      }
      const off = 1 + clamp(dist(b, g) * 0.07, 0, 4.5);
      p.tx = g.x + t.dir * off; p.ty = CY + clamp((b.y - CY) * 0.3, -2.8, 2.8); p.ws = 5.5;
    }

    // ---------- simülasyon ----------
    simPlayers(dt, inps) {
      const b = this.ball;
      this.possTeam = b.owner ? b.owner.team : b.last ? b.last.team : null;
      this.computeLines();
      this.pickChasers();
      const r = this.restart;
      for (const p of this.all) {
        p.kickLock -= dt; p.tackleCD -= dt; p.stun -= dt; p.dash -= dt; p.sprintLock -= dt;
        p.anim += dt * Math.hypot(p.vx, p.vy);
        p.awareT -= dt;
        if (p.awareT <= 0) { p.awareT = rand(2, 4); p.aware = Math.random() < (p.team.human ? 0.75 : this.diff.aware); p.overshoot = rand(1, 3.5); }
        if (r && this.state === 'restart' && p === r.taker) { p.vx = p.vy = 0; continue; }
        const inp = inps && p.team.human ? inps[p.team.side] : null;
        if (inp && this.isCtrl(p) && (this.state === 'play' || this.state === 'restart')) { this.userMove(p, inp, dt); continue; }
        if (this.state === 'goal' || this.state === 'half' || this.state === 'full') this.aiIdle(p);
        else if (p.isGK) this.aiKeeper(p, dt);
        else if (b.owner === p) this.aiCarrier(p, dt);
        else this.aiOffBall(p);
        this.steer(p, dt);
      }
      this.separate();
    }

    steer(p, dt) {
      const dx = p.tx - p.x, dy = p.ty - p.y, d = Math.hypot(dx, dy);
      let ws = p.ws; if (p.stun > 0) ws *= 0.4;
      // Bilgisayar oyuncuları da yorulur ve topla 3 sn'den uzun depar atamaz
      if (!p.isGK && this.state === 'play') {
        const withBall = this.ball.owner === p, jog = RUN * p.sm * 1.02;
        const sprint = this.canSprint(p, ws > jog && d > 1, withBall, dt);
        if (!sprint && ws > jog) ws = jog;
        ws *= this.fatigueMul(p);
        this.fatigue(p, dt, sprint, withBall);
      }
      let dvx = 0, dvy = 0;
      if (d > 0.25) { const s = Math.min(ws, d * 2.5); dvx = (dx / d) * s; dvy = (dy / d) * s; }
      const k = Math.min(1, (p.isGK && p.diving > 0 ? 14 : 7) * dt);
      p.vx += (dvx - p.vx) * k; p.vy += (dvy - p.vy) * k;
      p.x += p.vx * dt; p.y += p.vy * dt;
      if (Math.hypot(p.vx, p.vy) > 0.5) p.face = Math.atan2(p.vy, p.vx);
      else if (!(this.restart && p === this.restart.taker)) {
        const want = Math.atan2(this.ball.y - p.y, this.ball.x - p.x);
        let df = want - p.face; while (df > Math.PI) df -= 2 * Math.PI; while (df < -Math.PI) df += 2 * Math.PI;
        p.face += df * Math.min(1, dt * 5);
      }
      this.clampPlayer(p);
    }

    clampPlayer(p) { p.x = clamp(p.x, -2, F.W + 2); p.y = clamp(p.y, -2, F.H + 2); }

    separate() {
      const a = this.all, n = a.length, taker = this.restart && this.state === 'restart' ? this.restart.taker : null;
      const owner = this.ball.owner;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
        const p = a[i], q = a[j]; const dx = q.x - p.x, dy = q.y - p.y, d = Math.hypot(dx, dy);
        // Top sürene rakip savunmacı daha çok yaklaşabilir (yoksa müdahale mesafesine hiç giremiyordu)
        const minD = owner && (p === owner || q === owner) && p.team !== q.team ? 0.9 : 1.5;
        if (d < minD && d > 0.001) {
          const push = (minD - d) * 0.25, ux = dx / d, uy = dy / d;
          if (p !== taker) { p.x -= ux * push; p.y -= uy * push; }
          if (q !== taker) { q.x += ux * push; q.y += uy * push; }
        }
      }
    }

    simBall(dt) {
      const b = this.ball;
      if (b.postHit > 0) b.postHit -= dt;
      if (b.owner) {
        const o = b.owner;
        if (b.hands) { b.x = o.x + Math.cos(o.face) * 0.4; b.y = o.y + Math.sin(o.face) * 0.4; b.z = 0.6; }
        else {
          const off = PR + 0.35, tx = o.x + Math.cos(o.face) * off, ty = o.y + Math.sin(o.face) * off, k = Math.min(1, dt * 20);
          b.x += (tx - b.x) * k; b.y += (ty - b.y) * k; b.z = 0;
        }
        b.vx = o.vx; b.vy = o.vy; b.vz = 0;
        b.spin += Math.hypot(o.vx, o.vy) * dt;
        return;
      }
      stepBall(b, dt);
      b.spin += Math.hypot(b.vx, b.vy) * dt;
      if (this.state === 'goal') {
        if (b.x < 0 || b.x > F.W) {
          if (b.x < -1.8) { b.x = -1.8; b.vx *= -0.15; }
          if (b.x > F.W + 1.8) { b.x = F.W + 1.8; b.vx *= -0.15; }
          if (Math.abs(b.y - CY) > F.GW / 2 - 0.3) { b.y = CY + sign(b.y - CY) * (F.GW / 2 - 0.3); b.vy *= -0.2; }
          if (b.z > F.GH - 0.3) { b.z = F.GH - 0.3; b.vz = -Math.abs(b.vz) * 0.2; }
          b.vx *= 0.9; b.vy *= 0.9;
        }
      }
      if (this.state === 'stop') { b.vx *= 0.95; b.vy *= 0.95; }
    }

    checkTouches() {
      const b = this.ball;
      for (const t of this.humans()) {
        const c = t.human.controlled;
        if (!c) continue;
        if (c.dash > 0 && !c.tackleDone && b.owner && b.owner.team !== t && !b.hands && dist(c, b.owner) < 1.7) {
          c.tackleDone = true;
          if (Math.random() < (b.owner.isGK ? 0.3 : this.diff.userTackle)) { this.steal(b.owner, c); return; }
          c.stun = 0.45; c.dash = 0;
        }
        if (c.dash <= 0) c.tackleDone = false;
      }
      if (b.owner) {
        if (b.hands) return;
        const owner = b.owner;
        for (const p of owner.team.opp.players) {
          if (this.isCtrl(p) || p.tackleCD > 0 || p.stun > 0) continue;
          if (dist(p, owner) < (p.isGK ? 1.6 : 1.5)) {
            p.tackleCD = (0.7 + Math.random() * 0.5) * [1.2, 1.0, 0.8][p.team.tac.press];
            let pr = this.isCtrl(owner) ? this.diff.tackle : 0.33;
            // Depar atan veya yorgun top sürücüden top almak daha kolay
            if (Math.hypot(owner.vx, owner.vy) > RUN * 1.1) pr += 0.08;
            if (owner.stamina < 0.4) pr += 0.08;
            // Savunmacı top sürenin tam önündeyse (yolu kapatmışsa) topu kaybetmek çok daha olası
            const ov = Math.hypot(owner.vx, owner.vy);
            if (ov > 1 && ((p.x - owner.x) * owner.vx + (p.y - owner.y) * owner.vy) / ov > 0.5) pr += 0.25;
            if (p.team.human) pr *= 0.85;
            if (p.isGK) pr = 0.5;
            if (Math.random() < pr) { this.steal(owner, p); return; }
          }
        }
        return;
      }
      const plan = b.plan;
      if (plan && plan.save) {
        const gk = plan.gk, lineD = Math.abs(b.x - (gk.team.dir > 0 ? 0 : F.W));
        if ((dist(gk, b) < 1.9 && b.z < 2.7) || lineD < 0.7) { this.doSave(gk); return; }
      }
      // "Denedi, kontrol edemedi" işareti sadece hızlı top içindir; top yavaşlayınca herkes tekrar alabilir
      if (b.tried.size && Math.hypot(b.vx, b.vy) < 8 && b.z < 0.5) b.tried.clear();
      let cand = null, cd = 1e9;
      for (const p of this.all) {
        if (p.kickLock > 0 || b.tried.has(p) || (plan && p === plan.gk)) continue;
        const d = dist(p, b);
        const box = p.isGK && this.inOwnBox(p.team, p) && this.inOwnBox(p.team, b);
        if (d < (box ? 1.6 : 1.05) && b.z < (box ? 2.7 : 2.4) && d < cd) { cand = p; cd = d; }
      }
      if (!cand) return;
      const p = cand;
      if (b.off && b.off.team === p.team && b.off.map.has(p)) { this.callOffside(p); return; }
      if (p.isGK && this.inOwnBox(p.team, p) && this.inOwnBox(p.team, b)) { this.gain(p, true); return; }
      if (b.z > 1.15) {
        if (this.inAttBox(p.team, p) && Math.random() < 0.85) { this.header(p); return; }
        if (b.target === p && b.z < 2.2) { this.gain(p); return; }
        if (b.last && b.last.team === p.team) { this.gain(p); return; }
        this.headClear(p); return;
      }
      if (b.shot) { b.tried.add(p); this.deflect(p, 0.35); this.say(`${p.name} şutu blokladı!`); return; }
      const sp = Math.hypot(b.vx, b.vy);
      if (b.target === p || sp < 15 || Math.random() < 0.5) { this.gain(p); return; }
      b.tried.add(p); this.deflect(p, 0.6);
    }

    callOffside(p) {
      const b = this.ball, o = b.off, pos = o.map.get(p);
      p.team.stats.offsides++;
      this.offLine = { x: o.lineX, t: 2.4, px: pos.x, py: pos.y };
      this.stopPlay({ type: 'freekick', team: p.team.opp, x: clamp(pos.x, 1, F.W - 1), y: clamp(pos.y, 1, F.H - 1), delay: 2.0, sub: `${p.team.data.short} · ${p.num} ${p.name}` }, 'OFSAYT! 🚩', 'offside');
      this.say(`Ofsayt! Pas atıldığında ${p.name} son defans oyuncusunun gerisindeydi.`);
    }

    checkBounds() {
      const b = this.ball;
      if (b.hands) return;
      if (b.x < 0 || b.x > F.W) {
        const left = b.x < 0;
        const def = this.teams.find((t) => (t.dir > 0) === left), att = def.opp;
        const ay = Math.abs(b.y - CY);
        const postZone = Math.abs(ay - F.GW / 2) < 0.15 && b.z < F.GH;
        const barZone = ay < F.GW / 2 && b.z >= F.GH - 0.12 && b.z < F.GH + 0.2;
        if ((postZone || barZone) && !(b.postHit > 0)) {
          b.x = left ? 0.05 : F.W - 0.05; b.vx = -b.vx * 0.5;
          if (barZone) b.vz = -Math.abs(b.vz) * 0.4; else b.vy += sign(b.y - CY) * 2;
          b.postHit = 0.3; b.plan = null; b.shot = false; b.off = null;
          this.banner(barZone ? 'ÜST DİREK!' : 'DİREK!', '', 'small');
          this.sfx('clang'); this.sfx('ooh');
          return;
        }
        if (ay < F.GW / 2 && b.z < F.GH) { this.scoreGoal(att, def); return; }
        const wasShot = b.shot;
        b.owner = null;
        if (b.last && b.last.team === att) {
          if (wasShot) { this.sfx('ooh'); this.say('Az farkla dışarı!'); }
          this.stopPlay({ type: 'goalkick', team: def, x: 0, y: b.y, delay: 1.2 }, 'KALE VURUŞU');
        } else {
          att.stats.corners++;
          this.stopPlay({ type: 'corner', team: att, x: left ? 0.4 : F.W - 0.4, y: b.y < CY ? 0.4 : F.H - 0.4, delay: 1.3 }, 'KORNER');
        }
        return;
      }
      if (b.y < 0 || b.y > F.H) {
        const t = b.last ? b.last.team.opp : this.teams[0];
        b.owner = null;
        this.stopPlay({ type: 'throw', team: t, x: clamp(b.x, 1, F.W - 1), y: b.y < 0 ? 0 : F.H, delay: 1.0 }, 'TAÇ');
      }
    }

    scoreGoal(att, def) {
      const b = this.ball;
      att.score++;
      const min = Math.min(90, Math.floor(this.time / 60) + 1);
      const own = !!(b.last && b.last.team === def);
      const name = b.last ? b.last.name : '';
      this.goals.push({ side: att.side, min, own, name });
      this.state = 'goal'; this.stateT = 0; this.pendingKick = def.side; this.restart = null;
      for (const t of this.humans()) t.human.charge = -1;
      b.plan = null; b.shot = false; b.owner = null; b.off = null;
      this.banner('GOOOL!', own ? `${name} (kendi kalesine)` : `${name} · ${att.data.name}`, 'goal');
      this.hud.goal(att.side); this.confetti(att.kit); this.emit(['g', att.side]);
      this.sfx('whistle', 1); this.sfx('cheer');
      this.say(`${min}' GOL! ${name}! ${att.data.name} ${att.score}-${def.score}`);
    }

    // ---------- efektler ----------
    confetti(kit) {
      const cw = this.view ? this.view.cw : innerWidth;
      const cols = [kit.c1, kit.c2, '#ffffff', '#ffd23f'];
      for (let i = 0; i < 140; i++) this.particles.push({ x: Math.random() * cw, y: -20 - Math.random() * 200, vx: rand(-40, 40), vy: rand(80, 220), r: Math.random() * 6, vr: rand(-6, 6), c: cols[i % cols.length], life: 4 });
    }
    updateParticles(dt) {
      for (const q of this.particles) { q.x += q.vx * dt; q.y += q.vy * dt; q.r += q.vr * dt; q.life -= dt; q.vx += Math.sin(q.life * 3) * 20 * dt; }
      if (this.particles.length) this.particles = this.particles.filter((q) => q.life > 0);
    }

    // ---------- kamera & çizim ----------
    updateCamera(dt) {
      if (!this.view) return;
      const { cw, ch, sc } = this.view, b = this.ball;
      let tx = b.x + clamp(b.vx * 0.25, -6, 6), ty = b.y + clamp(b.vy * 0.2, -4, 4);
      const hw = cw / sc / 2, hh = ch / sc / 2;
      tx = hw * 2 > F.W + 12 ? CX : clamp(tx, -6 + hw, F.W + 6 - hw);
      ty = hh * 2 > F.H + 14 ? CY : clamp(ty, -7 + hh, F.H + 7 - hh);
      const k = Math.min(1, dt * 4);
      this.cam.x += (tx - this.cam.x) * k; this.cam.y += (ty - this.cam.y) * k;
    }

    render() {
      const cv = this.canvas, ctx = this.ctx;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cw = cv.clientWidth || innerWidth, ch = cv.clientHeight || innerHeight;
      const W = Math.round(cw * dpr), H = Math.round(ch * dpr);
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const viewW = cw >= 1000 ? 64 : cw >= 700 ? 52 : 44;
      let sc = cw / viewW; if (ch / sc < 32) sc = ch / 32;
      this.view = { cw, ch, sc };
      if (!this.cam.init) { this.cam.init = true; this.cam.x = CX; this.cam.y = CY; }
      const camx = this.cam.x, camy = this.cam.y;
      this.X = (x) => (x - camx) * sc + cw / 2;
      this.Y = (y) => (y - camy) * sc + ch / 2;
      this.sc = sc;

      this.drawPitch(ctx, cw, ch);
      this.drawGoals(ctx, false);
      if (this.offLine) this.drawOffLine(ctx);
      const b = this.ball;
      const ents = this.all.slice().sort((a, c) => a.y - c.y);
      for (const p of ents) this.drawPlayer(ctx, p);
      this.drawGoals(ctx, true);
      this.drawNames(ctx);
      this.drawBall(ctx); // top her zaman en üstte: oyuncu ya da isim yazısı altında kaybolmaz
      this.drawOverlays(ctx);
      this.drawMinimap(ctx, cw, ch);
      this.drawParticles(ctx);

      const mm = Math.floor(this.time / 60), ss = Math.floor(this.time % 60);
      const ownerSide = this.role === 'guest' ? this.ownerSide : b.owner ? b.owner.team.side : -1;
      const att = ownerSide === this.localSide || (this.state === 'restart' && this.restart && this.restart.team === this.lt);
      this.hud.frame({ hs: this.teams[0].score, as: this.teams[1].score, clock: `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, att, corner: this.state === 'restart' && this.restart && this.restart.type === 'corner' });
    }

    drawPitch(ctx, cw, ch) {
      const X = this.X, Y = this.Y, sc = this.sc;
      ctx.fillStyle = '#1b3a24'; ctx.fillRect(0, 0, cw, ch);
      const sw = F.W / 14;
      for (let i = -1; i < 15; i++) {
        const x0 = X(i * sw), x1 = X((i + 1) * sw);
        if (x1 < 0 || x0 > cw) continue;
        ctx.fillStyle = (i + 14) % 2 === 0 ? '#3f9f47' : '#37913f';
        ctx.fillRect(x0, Y(-6.5), x1 - x0 + 0.5, (F.H + 13) * sc);
      }
      this.drawBoards(ctx);
      ctx.strokeStyle = 'rgba(255,255,255,0.92)'; ctx.lineWidth = Math.max(1.5, 0.13 * sc); ctx.lineCap = 'round';
      ctx.strokeRect(X(0), Y(0), F.W * sc, F.H * sc);
      ctx.beginPath(); ctx.moveTo(X(CX), Y(0)); ctx.lineTo(X(CX), Y(F.H)); ctx.stroke();
      ctx.beginPath(); ctx.arc(X(CX), Y(CY), F.CR * sc, 0, Math.PI * 2); ctx.stroke();
      const spot = (x, y) => { ctx.beginPath(); ctx.arc(X(x), Y(y), Math.max(2, 0.22 * sc), 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill(); };
      spot(CX, CY);
      for (const side of [0, 1]) {
        const gx = side ? F.W : 0, s = side ? -1 : 1;
        ctx.strokeRect(Math.min(X(gx), X(gx + s * F.BOXD)), Y(CY - F.BOXW / 2), F.BOXD * sc, F.BOXW * sc);
        ctx.strokeRect(Math.min(X(gx), X(gx + s * F.SIXD)), Y(CY - F.SIXW / 2), F.SIXD * sc, F.SIXW * sc);
        spot(gx + s * F.SPOT, CY);
        ctx.beginPath();
        if (side) ctx.arc(X(gx - F.SPOT), Y(CY), F.CR * sc, Math.PI - 0.927, Math.PI + 0.927);
        else ctx.arc(X(F.SPOT), Y(CY), F.CR * sc, -0.927, 0.927);
        ctx.stroke();
      }
      const corners = [[0, 0, 0], [F.W, 0, Math.PI / 2], [F.W, F.H, Math.PI], [0, F.H, Math.PI * 1.5]];
      for (const [x, y, a] of corners) {
        ctx.beginPath(); ctx.arc(X(x), Y(y), 1 * sc, a, a + Math.PI / 2); ctx.stroke();
        ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.moveTo(X(x), Y(y)); ctx.lineTo(X(x) + 9, Y(y) - 14); ctx.lineTo(X(x), Y(y) - 18); ctx.closePath(); ctx.fill();
      }
    }

    drawBoards(ctx) {
      const X = this.X, Y = this.Y, sc = this.sc;
      const texts = ['GOL LİGİ', 'FAIR PLAY', 'HAYDİ!', 'SÜPER MAÇ', 'FUTBOL ŞÖLENİ'];
      const cols = ['#e63946', '#1d3557', '#f4a261', '#2a9d8f', '#7b2cbf'];
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.font = `900 ${Math.max(8, 0.75 * sc)}px system-ui, sans-serif`;
      for (const yb of [-5.4, F.H + 4.2]) {
        for (let i = 0; i < 12; i++) {
          const x0 = -6 + i * 10;
          ctx.fillStyle = cols[i % cols.length];
          ctx.fillRect(X(x0), Y(yb), 10 * sc - 1, 1.2 * sc);
          ctx.fillStyle = '#fff'; ctx.fillText(texts[i % texts.length], X(x0 + 5), Y(yb + 0.6));
        }
      }
    }

    drawGoals(ctx, front) {
      const X = this.X, Y = this.Y, sc = this.sc;
      for (const side of [0, 1]) {
        const gx = side ? F.W : 0, s = side ? 1 : -1, depth = 2;
        const y0 = Y(CY - F.GW / 2), y1 = Y(CY + F.GW / 2), xl = X(gx), xb = X(gx + s * depth);
        if (!front) {
          ctx.fillStyle = 'rgba(255,255,255,0.13)';
          ctx.fillRect(Math.min(xl, xb), y0, Math.abs(xb - xl), y1 - y0);
          ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1;
          ctx.beginPath();
          for (let yy = 0; yy <= F.GW; yy += 0.45) { ctx.moveTo(xl, Y(CY - F.GW / 2 + yy)); ctx.lineTo(xb, Y(CY - F.GW / 2 + yy)); }
          for (let xx = 0; xx <= depth; xx += 0.45) { ctx.moveTo(X(gx + s * xx), y0); ctx.lineTo(X(gx + s * xx), y1); }
          ctx.stroke();
        } else {
          ctx.strokeStyle = '#ffffff'; ctx.lineCap = 'round';
          ctx.lineWidth = Math.max(2, 0.12 * sc);
          ctx.beginPath(); ctx.moveTo(xl, y0); ctx.lineTo(xb, y0); ctx.lineTo(xb, y1); ctx.lineTo(xl, y1); ctx.stroke();
          ctx.lineWidth = Math.max(3, 0.24 * sc);
          ctx.beginPath(); ctx.moveTo(xl, y0); ctx.lineTo(xl, y1); ctx.stroke();
          ctx.fillStyle = '#fff';
          for (const yy of [y0, y1]) { ctx.beginPath(); ctx.arc(xl, yy, Math.max(2.5, 0.2 * sc), 0, Math.PI * 2); ctx.fill(); }
        }
      }
    }

    drawOffLine(ctx) {
      const X = this.X, Y = this.Y, o = this.offLine;
      ctx.save(); ctx.globalAlpha = Math.min(1, o.t);
      ctx.strokeStyle = '#ffeb3b'; ctx.lineWidth = 3; ctx.setLineDash([10, 8]);
      ctx.beginPath(); ctx.moveTo(X(o.x), Y(0)); ctx.lineTo(X(o.x), Y(F.H)); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = '#ff3b3b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(X(o.px), Y(o.py), 1.4 * this.sc, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }

    ringColor(p) { return p.team === this.lt ? '#ffe94d' : '#4cc9f0'; }

    drawPlayer(ctx, p) {
      const t = p.team, kit = p.isGK ? t.gkKit : t.kit, sc = this.sc;
      const x = this.X(p.x), y = this.Y(p.y), r = Math.max(7, PR * sc);
      if (x < -40 || y < -40 || x > this.view.cw + 40 || y > this.view.ch + 40) return;
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.beginPath(); ctx.ellipse(x + r * 0.25, y + r * 0.4, r, r * 0.68, 0, 0, Math.PI * 2); ctx.fill();
      if (this.isCtrl(p)) {
        const col = this.ringColor(p), pulse = 1.45 + Math.sin(performance.now() / 160) * 0.1;
        ctx.strokeStyle = col; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(x, y, r * pulse, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.moveTo(x, y - r * 1.9); ctx.lineTo(x - r * 0.55, y - r * 2.7); ctx.lineTo(x + r * 0.55, y - r * 2.7); ctx.closePath(); ctx.fill();
      }
      ctx.save(); ctx.translate(x, y);
      const sp = Math.hypot(p.vx, p.vy);
      if (p.isGK && p.diving > 0) ctx.scale(0.85, 1.55);
      else { const bob = 1 + Math.sin(p.anim * 2.2) * 0.05 * Math.min(1, sp / 3); ctx.scale(bob, bob); }
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.save(); ctx.clip();
      ctx.fillStyle = kit.c1; ctx.fillRect(-r, -r, 2 * r, 2 * r);
      ctx.fillStyle = kit.c2;
      switch (kit.pattern) {
        case 'stripes': for (const k of [-0.72, 0, 0.72]) ctx.fillRect(k * r - 0.18 * r, -r, 0.36 * r, 2 * r); break;
        case 'halves': ctx.fillRect(0, -r, r, 2 * r); break;
        case 'hoops': for (const k of [-0.6, 0.15, 0.9]) ctx.fillRect(-r, k * r - 0.17 * r, 2 * r, 0.34 * r); break;
        case 'sash': ctx.beginPath(); ctx.moveTo(-r, -r * 0.5); ctx.lineTo(-r * 0.5, -r); ctx.lineTo(r, r * 0.5); ctx.lineTo(r * 0.5, r); ctx.closePath(); ctx.fill(); break;
        case 'trim': ctx.lineWidth = r * 0.24; ctx.strokeStyle = kit.c2; ctx.beginPath(); ctx.arc(0, 0, r * 0.86, 0, Math.PI * 2); ctx.stroke(); break;
        default: ctx.fillRect(-r, -r, 2 * r, 0.55 * r);
      }
      ctx.restore();
      ctx.lineWidth = Math.max(1.5, r * 0.14); ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.stroke();
      ctx.restore();
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      ctx.beginPath(); ctx.arc(x + Math.cos(p.face) * r * 1.18, y + Math.sin(p.face) * r * 1.18, r * 0.2, 0, Math.PI * 2); ctx.fill();
      ctx.font = `900 ${Math.round(r * 0.95)}px system-ui, sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineWidth = 3; ctx.strokeStyle = kit.txt === '#fff' ? 'rgba(0,0,0,0.6)' : 'rgba(255,255,255,0.6)';
      ctx.strokeText(p.num, x, y + 1); ctx.fillStyle = kit.txt; ctx.fillText(p.num, x, y + 1);
    }

    // Futbolcu isimleri (oyuncuların altında)
    drawNames(ctx) {
      const sc = this.sc, r = Math.max(7, PR * sc), fs = Math.round(Math.max(10, Math.min(14, r * 0.72)));
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.lineJoin = 'round';
      for (const p of this.all) {
        const x = this.X(p.x), y = this.Y(p.y) + r * 1.25;
        if (x < -60 || y < -40 || x > this.view.cw + 60 || y > this.view.ch + 40) continue;
        const ctrl = this.isCtrl(p), hasBall = this.ball.owner === p;
        ctx.font = `${ctrl || hasBall ? 900 : 700} ${ctrl ? fs + 2 : fs}px system-ui, sans-serif`;
        ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(0,0,0,0.75)';
        ctx.strokeText(p.name, x, y);
        ctx.fillStyle = ctrl ? this.ringColor(p) : 'rgba(255,255,255,0.95)';
        ctx.fillText(p.name, x, y);
        if (ctrl && !p.isGK) { // kondisyon barı
          const w = 34, h = 4, bx = x - w / 2, by = y + fs + 4, st = p.stamina;
          ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(bx - 1, by - 1, w + 2, h + 2);
          ctx.fillStyle = p.sprintLock > 0 ? '#ef4444' : st > 0.6 ? '#4ade80' : st > 0.3 ? '#facc15' : '#ef4444';
          ctx.fillRect(bx, by, w * st, h);
        }
      }
    }

    drawBall(ctx) {
      const b = this.ball, sc = this.sc;
      const x = this.X(b.x), y = this.Y(b.y), r = Math.max(6, 0.42 * sc) * (1 + b.z * 0.07);
      ctx.fillStyle = `rgba(0,0,0,${0.35 / (1 + b.z * 0.5)})`;
      ctx.beginPath(); ctx.ellipse(x + r * 0.2, y + r * 0.35, r, r * 0.6, 0, 0, Math.PI * 2); ctx.fill();
      const by = y - b.z * sc * 0.55;
      ctx.save(); ctx.translate(x, by);
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fillStyle = '#fff'; ctx.fill();
      ctx.save(); ctx.clip(); ctx.rotate(b.spin * 1.5); ctx.fillStyle = '#1f1f1f';
      ctx.beginPath(); ctx.arc(0, 0, r * 0.36, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 5; i++) { const a = (i * Math.PI * 2) / 5; ctx.beginPath(); ctx.arc(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95, r * 0.28, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
      ctx.lineWidth = Math.max(1, r * 0.12); ctx.strokeStyle = '#222'; ctx.stroke();
      ctx.restore();
    }

    drawOverlays(ctx) {
      const sc = this.sc;
      for (const t of this.humans()) {
        const c = t.human.controlled;
        if (!c || !(t.human.charge >= 0)) continue;
        const ch = t.human.charge;
        const x = this.X(c.x), y = this.Y(c.y) - Math.max(7, PR * sc) * 3.2, w = 48, h = 8;
        ctx.fillStyle = 'rgba(0,0,0,0.6)'; ctx.fillRect(x - w / 2 - 2, y - 2, w + 4, h + 4);
        ctx.fillStyle = ch < 0.6 ? '#4ade80' : ch < 0.88 ? '#facc15' : '#ef4444';
        ctx.fillRect(x - w / 2, y, w * ch, h);
      }
      const r = this.restart;
      if (this.state === 'restart' && r && r.team.human && !r.taker.isGK) {
        const bx = this.X(r.x), by = this.Y(r.y), L = 5 * sc, a = r.taker.face;
        const ex = bx + Math.cos(a) * L, ey = by + Math.sin(a) * L;
        ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 3; ctx.setLineDash([6, 6]);
        ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.beginPath(); ctx.moveTo(ex + Math.cos(a) * 10, ey + Math.sin(a) * 10); ctx.lineTo(ex + Math.cos(a + 2.5) * 10, ey + Math.sin(a + 2.5) * 10); ctx.lineTo(ex + Math.cos(a - 2.5) * 10, ey + Math.sin(a - 2.5) * 10); ctx.closePath(); ctx.fill();
      }
    }

    drawMinimap(ctx, cw, ch) {
      const w = Math.min(170, cw * 0.2, ch * 0.3 * (F.W / F.H)), h = (w * F.H) / F.W;
      const x0 = (cw - w) / 2, y0 = ch - h - 10;
      ctx.fillStyle = 'rgba(8,20,14,0.55)'; ctx.fillRect(x0 - 3, y0 - 3, w + 6, h + 6);
      ctx.strokeStyle = 'rgba(255,255,255,0.6)'; ctx.lineWidth = 1;
      ctx.strokeRect(x0, y0, w, h);
      ctx.beginPath(); ctx.moveTo(x0 + w / 2, y0); ctx.lineTo(x0 + w / 2, y0 + h); ctx.stroke();
      const mx = (x) => x0 + (x / F.W) * w, my = (y) => y0 + (y / F.H) * h;
      for (const t of this.teams) for (const p of t.players) {
        const ctrl = this.isCtrl(p);
        ctx.fillStyle = p.isGK ? t.gkKit.c1 : t.kit.c1;
        ctx.beginPath(); ctx.arc(mx(p.x), my(p.y), ctrl ? 3.6 : 2.6, 0, Math.PI * 2); ctx.fill();
        ctx.lineWidth = ctrl ? 2 : 1; ctx.strokeStyle = ctrl ? this.ringColor(p) : 'rgba(0,0,0,0.7)'; ctx.stroke();
      }
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(mx(this.ball.x), my(this.ball.y), 2.4, 0, Math.PI * 2); ctx.fill();
    }

    drawParticles(ctx) {
      for (const q of this.particles) {
        ctx.save(); ctx.translate(q.x, q.y); ctx.rotate(q.r); ctx.globalAlpha = Math.min(1, q.life);
        ctx.fillStyle = q.c; ctx.fillRect(-4, -2.5, 8, 5); ctx.restore();
      }
    }
  }

  GOL.Match = Match;
  GOL.DIFFICULTIES = DIFF;
})();
