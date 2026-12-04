/* GOL LİGİ — Menüler, sezon modu ve ekran akışı */
(function () {
  'use strict';
  const GOL = window.GOL;
  const $ = (s, r = document) => r.querySelector(s);
  const screenEl = $('#screen'), gameEl = $('#game');

  const S = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  const prefs = Object.assign({ difficulty: 'normal', minutes: 4, double: false, subs: 5 }, S.get('gol_prefs', {}));
  const savePrefs = () => S.set('gol_prefs', prefs);

  let match = null, lastCfg = null;

  const leagueById = (id) => GOL.LEAGUES.find((l) => l.id === id);
  const teamById = (lg, id) => lg.teams.find((t) => t.id === id);
  const ovr = (t) => Math.round(t.rating.att * 0.35 + t.rating.mid * 0.3 + t.rating.def * 0.25 + t.rating.gk * 0.1);
  const starN = (t) => Math.max(1, Math.min(5, Math.round((ovr(t) - 64) / 4.5) + 1));
  const stars = (t) => '★'.repeat(starN(t)) + '<i>' + '★'.repeat(5 - starN(t)) + '</i>';
  const badge = (t, size) => `<span class="badge ${size || ''}" data-p="${t.pattern}" style="--c1:${t.colors[0]};--c2:${t.colors[1]}"><b>${t.short}</b></span>`;
  const DIFF_LABEL = { easy: 'Kolay', normal: 'Orta', hard: 'Zor' };

  function render(html, keepScroll) {
    const y = screenEl.scrollTop;
    screenEl.innerHTML = html;
    screenEl.scrollTop = keepScroll ? y : 0;
  }
  function bind(map) {
    screenEl.querySelectorAll('[data-act]').forEach((el) => {
      const fn = map[el.dataset.act];
      if (fn) el.addEventListener('click', () => { GOL.Audio.init(); fn(el.dataset); });
    });
  }
  const back = (fn) => `<button class="back" data-act="back" aria-label="Geri">‹</button>`;

  // ---------------- Ana menü ----------------
  function menu() {
    const s = S.get('gol_season', null);
    render(`<div class="wrap menu">
      <div class="logo">
        <div class="logo-ball"></div>
        <h1>GOL<span>LİGİ</span></h1>
        <p class="tag">Süper Lig'den başla, şampiyon ol!</p>
      </div>
      <div class="menu-btns">
        <button class="btn big primary" data-act="quick"><span class="ico">⚡</span><span><b>Hızlı Maç</b><small>İki takım seç, hemen oyna</small></span></button>
        <button class="btn big" data-act="season"><span class="ico">🏆</span><span><b>Sezon Modu</b><small>${s ? `Devam et · ${leagueById(s.league).name} · ${Math.min(s.week + 1, s.fixtures.length)}. hafta` : 'Takımını seç, ligi kazan'}</small></span></button>
        <button class="btn big" data-act="online"><span class="ico">🌐</span><span><b>Online Oyna</b><small>Arkadaşınla oda kodu ile karşılaş</small></span></button>
        <div class="row2">
          <button class="btn" data-act="howto">🎮 Nasıl Oynanır?</button>
          <button class="btn" data-act="sound">${GOL.Audio.isMuted() ? '🔇 Ses Kapalı' : '🔊 Ses Açık'}</button>
        </div>
      </div>
      <div id="lan" class="lan" hidden></div>
      <p class="foot">v0.1 · Bilgisayar, tablet ve telefonda oynanır</p>
    </div>`);
    showLanAddress();
    bind({
      quick: () => leagues('quick'),
      season: () => (s ? seasonHub() : leagues('season')),
      online: () => onlineMenu(),
      howto,
      sound: () => { GOL.Audio.setMuted(!GOL.Audio.isMuted()); menu(); },
    });
  }

  // Aynı Wi-Fi'daki diğer cihazların gireceği güncel adresi menüde göster
  async function showLanAddress() {
    if (!/^https?:$/.test(location.protocol)) return;
    // Sadece evdeki sunucudan açıldığında göster (internetteki sitede gereksiz)
    if (!/^(localhost|127\.|192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(location.hostname)) return;
    try {
      const r = await fetch('lan', { cache: 'no-store' }); if (!r.ok) return;
      const d = await r.json(), el = $('#lan');
      if (!el || !d.urls || !d.urls.length) return;
      el.innerHTML = `📱 Başka telefon veya bilgisayardan oynamak için <b>aynı Wi-Fi'a</b> bağlanıp tarayıcıya yaz:${d.urls.map((u) => `<code>${u}</code>`).join('')}`;
      el.hidden = false;
    } catch (e) {}
  }

  // ---------------- Lig seçimi ----------------
  function leagues(mode) {
    render(`<div class="wrap">
      <header class="top">${back()}<h2>Lig Seç</h2></header>
      <div class="league-grid">
        ${GOL.LEAGUES.map((l) => `<button class="league ${l.available ? '' : 'soon'}" data-act="pick" data-id="${l.id}" ${l.available ? '' : 'disabled'}>
          <span class="flag">${l.flag}</span><b>${l.name}</b>
          <small>${l.country}${l.available ? ` · ${l.teams.length} takım` : ''}</small>
          ${l.available ? '' : '<em>Yakında</em>'}
        </button>`).join('')}
      </div>
    </div>`);
    bind({ back: mode === 'online' ? onlineMenu : menu, pick: (d) => teamSelect(mode, leagueById(d.id)) });
  }

  // ---------------- Takım seçimi ----------------
  function teamSelect(mode, lg, preset) {
    const sel = preset || { mine: null, opp: null, slot: 'mine' };
    const two = mode === 'quick' || mode === 'online';
    const ready = () => (two ? sel.mine && sel.opp : !!sel.mine);
    const slot = (k, label) => {
      const t = sel[k];
      return `<button class="slot ${sel.slot === k ? 'active' : ''}" data-act="slot" data-k="${k}">
        <small>${label}</small>${t ? `${badge(t, 'lg')}<b>${t.name}</b>` : '<span class="q">?</span><b>Seç</b>'}</button>`;
    };
    const draw = (keep) => {
      render(`<div class="wrap">
        <header class="top">${back()}<h2>${lg.flag} ${lg.name}</h2></header>
        <div class="slots">${slot('mine', 'Senin Takımın')}${two ? '<div class="vs">VS</div>' + slot('opp', mode === 'online' ? 'Arkadaşının Takımı' : 'Rakip') : ''}</div>
        <p class="hint">${sel.slot === 'mine' ? 'Oynamak istediğin takıma dokun' : mode === 'online' ? 'Arkadaşının oynayacağı takımı seç' : 'Şimdi rakibini seç'}</p>
        <div class="team-grid">
          ${lg.teams.map((t) => `<button class="team ${sel.mine === t ? 'is-mine' : ''} ${sel.opp === t ? 'is-opp' : ''}" data-act="team" data-id="${t.id}">
            ${badge(t)}<span class="tn">${t.name}</span><span class="stars">${stars(t)}</span><span class="ovr">${ovr(t)}</span>
          </button>`).join('')}
        </div>
        <div class="bottom-bar">
          ${two ? '<button class="btn ghost" data-act="random">🎲 Rastgele</button>' : ''}
          <button class="btn primary" data-act="next" ${ready() ? '' : 'disabled'}>Devam ›</button>
        </div>
      </div>`, keep);
      bind({
        back: () => leagues(mode),
        slot: (d) => { sel.slot = d.k; draw(true); },
        team: (d) => {
          const t = teamById(lg, d.id);
          if (sel.slot === 'mine') { if (sel.opp === t) sel.opp = null; sel.mine = t; if (two) sel.slot = 'opp'; }
          else { if (sel.mine === t) return; sel.opp = t; }
          draw(true);
        },
        random: () => {
          const pool = lg.teams.slice().sort(() => Math.random() - 0.5);
          if (!sel.mine) sel.mine = pool[0];
          sel.opp = pool.find((t) => t !== sel.mine); sel.slot = 'opp'; draw(true);
        },
        next: () => settings(mode, lg, sel),
      });
    };
    draw(false);
  }

  // ---------------- Teknik Direktör / Taktik ----------------
  const TX = GOL.Tactics;
  const myTactic = () => TX.normalize(prefs.tactic);
  const tacSummary = (tac) => { const p = TX.presetOf(tac); return `${tac.formation} · ${p ? p.icon + ' ' + p.name : 'Özel taktik'}`; };

  // Taktik panelini verilen kutuya çizer (menüde ve maç içinde ortak kullanılır)
  function tacticsPanel(box, team, onChange) {
    let tac = myTactic();
    const squad = GOL.squadOf(team);
    const draw = () => {
      const fm = TX.FORMATIONS[tac.formation], active = TX.presetOf(tac);
      const dots = fm.slots.map((s, i) => {
        const top = Math.max(4, Math.min(94, 100 - (s.x / 52) * 92)), left = (s.y / 68) * 100;
        return `<div class="pd ${s.r}" style="top:${top}%;left:${left}%"><b>${squad[i].num}</b><span>${esc(squad[i].name)}</span></div>`;
      }).join('');
      box.innerHTML = `
        <div class="coach-head">${badge(team, 'lg')}<div><small>👔 Teknik Direktör</small><b>${esc(team.coach || 'Sen!')}</b><span>${esc(team.name)} · ${tacSummary(tac)}</span></div></div>
        <label class="lbl">Hazır Taktikler</label>
        <div class="presets">${TX.PRESETS.map((p) => `<button class="preset ${active && active.id === p.id ? 'on' : ''}" data-preset="${p.id}"><span>${p.icon}</span><b>${p.name}</b><small>${p.desc}</small></button>`).join('')}</div>
        <div class="tac-grid">
          <div>
            <label class="lbl">Diziliş</label>
            <div class="seg wrapseg">${Object.keys(TX.FORMATIONS).map((f) => `<button class="${f === tac.formation ? 'on' : ''}" data-k="formation" data-v="${f}">${f}</button>`).join('')}</div>
            <p class="tdesc">${fm.desc}</p>
            <div class="pitch-mini"><div class="pm-half"></div><div class="pm-box"></div>${dots}</div>
          </div>
          <div>${Object.entries(TX.OPTIONS).map(([k, o]) => {
            const cur = o.values.find((v) => v[0] === tac[k]);
            return `<label class="lbl">${o.icon} ${o.title}</label>
              <div class="seg wrapseg">${o.values.map((v) => `<button class="${v[0] === tac[k] ? 'on' : ''}" data-k="${k}" data-v="${v[0]}">${v[1]}</button>`).join('')}</div>
              <p class="tdesc">${cur[2]}</p>`;
          }).join('')}</div>
        </div>`;
      box.querySelectorAll('[data-preset]').forEach((b) => b.addEventListener('click', () => { tac = Object.assign({}, TX.PRESETS.find((p) => p.id === b.dataset.preset).tac); commit(); }));
      box.querySelectorAll('[data-k]').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.k; tac[k] = k === 'formation' ? b.dataset.v : +b.dataset.v; commit(); }));
    };
    const commit = () => { prefs.tactic = tac; savePrefs(); draw(); onChange && onChange(tac); };
    draw();
  }

  function coachScreen(team, onBack) {
    render(`<div class="wrap">
      <header class="top">${back()}<h2>📋 Teknik Direktör</h2></header>
      <p class="hint">Takımının nasıl oynayacağına sen karar ver! Bir hazır taktik seç ya da ayarları tek tek değiştir. Her seçeneğin altında ne işe yaradığı yazıyor.</p>
      <div id="tac-box"></div>
      <div class="bottom-bar"><button class="btn primary" data-act="back">✔ Taktiği Kaydet</button></div>
    </div>`);
    tacticsPanel($('#tac-box'), team);
    bind({ back: onBack });
  }

  // ---------------- Ayarlar ----------------
  function settings(mode, lg, sel) {
    const seg = (name, opts, val) => `<div class="seg" data-name="${name}">${opts.map(([v, l]) => `<button class="${String(v) === String(val) ? 'on' : ''}" data-act="seg" data-name="${name}" data-v="${v}">${l}</button>`).join('')}</div>`;
    const draw = () => {
      render(`<div class="wrap narrow">
        <header class="top">${back()}<h2>Maç Ayarları</h2></header>
        <div class="matchup">
          <div>${badge(sel.mine, 'xl')}<b>${sel.mine.name}</b></div>
          ${mode !== 'season' ? `<span class="vs">VS</span><div>${badge(sel.opp, 'xl')}<b>${sel.opp.name}</b></div>` : ''}
        </div>
        <button class="btn coach-btn" data-act="coach"><span class="ico">📋</span><span><b>Teknik Direktör · Taktik</b><small>${tacSummary(myTactic())}</small></span><i>›</i></button>
        <label class="lbl">${mode === 'online' ? 'Takım arkadaşlarının seviyesi' : 'Zorluk'}</label>
        ${seg('difficulty', [['easy', '😊 Kolay'], ['normal', '😎 Orta'], ['hard', '🔥 Zor']], prefs.difficulty)}
        <label class="lbl">Maç Süresi</label>
        ${seg('minutes', [[2, '2 dk'], [4, '4 dk'], [6, '6 dk']], prefs.minutes)}
        <label class="lbl">🔄 Oyuncu Değişikliği Hakkı</label>
        ${seg('subs', [[3, '3 değişiklik'], [5, '5 değişiklik'], [0, 'Değişiklik yok']], prefs.subs)}
        ${mode === 'season' ? `<label class="lbl">Sezon Uzunluğu</label>${seg('double', [['false', `Kısa · ${lg.teams.length - 1} hafta`], ['true', `Tam · ${(lg.teams.length - 1) * 2} hafta`]], prefs.double)}` : ''}
        <button class="btn primary huge" data-act="go">${mode === 'quick' ? '⚽ MAÇA BAŞLA' : mode === 'online' ? '🌐 ODA KUR' : '🏆 SEZONU BAŞLAT'}</button>
      </div>`, true);
      bind({
        back: () => teamSelect(mode, lg, sel),
        coach: () => coachScreen(sel.mine, () => settings(mode, lg, sel)),
        seg: (d) => { prefs[d.name] = d.name === 'minutes' || d.name === 'subs' ? +d.v : d.name === 'double' ? d.v === 'true' : d.v; savePrefs(); draw(); },
        go: () => {
          if (mode === 'quick') {
            const cfg = { mode, home: sel.mine, away: sel.opp, userSide: 0, difficulty: prefs.difficulty, minutes: prefs.minutes, lg, sel };
            cfg.onEnd = (res) => resultScreen(res, cfg);
            startMatch(cfg);
          } else if (mode === 'online') {
            hostRoom({ league: lg.id, home: sel.mine.id, away: sel.opp.id, difficulty: prefs.difficulty, minutes: prefs.minutes, subs: prefs.subs });
          } else {
            S.set('gol_season', newSeason(lg, sel.mine.id, prefs.difficulty, prefs.minutes, prefs.double));
            seasonHub();
          }
        },
      });
    };
    draw();
  }

  // ---------------- Maç ----------------
  const hud = {
    c: {},
    setup(h, a) {
      this.c = {};
      $('#sb-hn').textContent = h.short; $('#sb-an').textContent = a.short;
      $('#sb-hb').outerHTML = `<span id="sb-hb">${badge(h, 'sm')}</span>`;
      $('#sb-ab').outerHTML = `<span id="sb-ab">${badge(a, 'sm')}</span>`;
      $('#banner').className = ''; $('#ticker').textContent = ''; $('#ticker').className = '';
    },
    frame(d) {
      const c = this.c;
      if (c.hs !== d.hs) { $('#sb-hs').textContent = d.hs; c.hs = d.hs; }
      if (c.as !== d.as) { $('#sb-as').textContent = d.as; c.as = d.as; }
      if (c.clock !== d.clock) { $('#sb-clock').textContent = d.clock; c.clock = d.clock; }
      const key = d.att + '|' + d.corner;
      if (c.key !== key) {
        c.key = key;
        $('#tb-pass').textContent = d.att ? 'PAS' : 'DEĞİŞ';
        $('#tb-shoot').textContent = d.att ? (d.corner ? 'ORTA' : 'ŞUT') : 'KAP';
        $('#touch').classList.toggle('defending', !d.att);
      }
    },
    banner(t, sub, cls) {
      const el = $('#banner');
      el.querySelector('h2').textContent = t; el.querySelector('p').textContent = sub || '';
      el.className = ''; void el.offsetWidth; el.className = 'show ' + (cls || '');
      clearTimeout(this.bt); this.bt = setTimeout(() => { el.className = ''; }, cls === 'goal' ? 2600 : 1600);
    },
    say(t) { const el = $('#ticker'); el.textContent = t; el.className = ''; void el.offsetWidth; el.className = 'show'; },
    goal(side) { const el = $(side === 0 ? '#sb-hs' : '#sb-as'); el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); },
    pause(v) { $('#pause').hidden = !v; $('#p-sound').textContent = GOL.Audio.isMuted() ? '🔇 Ses Kapalı' : '🔊 Ses Açık'; },
  };

  function startMatch(cfg) {
    lastCfg = cfg;
    GOL.Audio.init(); GOL.Audio.startCrowd();
    screenEl.hidden = true; gameEl.hidden = false; document.body.classList.add('in-game');
    $('#pause').hidden = true;
    if (GOL.Input.isTouch()) {
      document.body.classList.add('touch');
      const de = document.documentElement;
      try { const p = de.requestFullscreen && de.requestFullscreen({ navigationUI: 'hide' }); if (p && p.catch) p.catch(() => {}); } catch (e) {}
      try { screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {}); } catch (e) {}
    }
    hud.setup(cfg.home, cfg.away);
    GOL.Input.setActive(true);
    const online = cfg.mode === 'online';
    $('#p-restart').hidden = online;
    $('#p-resume').textContent = online ? '▶ Oyuna Dön' : '▶ Devam Et';
    const opts = {
      canvas: $('#cv'), home: cfg.home, away: cfg.away, localSide: cfg.userSide,
      difficulty: cfg.difficulty, minutes: cfg.minutes, subs: cfg.subs == null ? prefs.subs : cfg.subs, audio: GOL.Audio, input: GOL.Input, hud,
      onEnd: (res) => { leaveMatch(); cfg.onEnd(res); },
    };
    // Taktikler: senin taktiğin + bilgisayarın seçtiği rakip taktiği
    const mySide = cfg.userSide, myTeam = mySide === 0 ? cfg.home : cfg.away, oppTeam = mySide === 0 ? cfg.away : cfg.home;
    const ai = online ? null : TX.aiTactic(oppTeam, myTeam);
    opts.tactics = [];
    opts.tactics[mySide] = myTactic();
    opts.tactics[1 - mySide] = ai ? ai.tac : TX.DEFAULT;
    if (online) {
      opts.role = cfg.role; opts.humans = [0, 1]; opts.net = GOL.Net;
      if (cfg.role === 'host') {
        const ri = GOL.RemoteInput(); opts.remoteInput = ri;
        GOL.Net.on('i', (m) => ri.feed(m));
        GOL.Net.on('tac', (m) => match && match.setTactic(1, m.tac));
        GOL.Net.on('sub', (m) => match && match.substitute(1, m.i, m.b));
      } else GOL.Net.on('s', (m) => match && match.applySnap(m));
    }
    match = new GOL.Match(opts);
    match.start();
    if (cfg.role === 'guest') GOL.Net.send({ t: 'tac', tac: myTactic() });
    if (ai) setTimeout(() => hud.say(`Rakip hoca${oppTeam.coach ? ' ' + oppTeam.coach : ''}: ${ai.tac.formation} · ${ai.preset.icon} ${ai.preset.name}`), 2200);
  }

  // Maç içinde taktik değiştirme (duraklatma menüsünden)
  function openTacticsInGame() {
    if (!match || !lastCfg) return;
    const team = lastCfg.userSide === 0 ? lastCfg.home : lastCfg.away;
    $('#tactics').hidden = false;
    tacticsPanel($('#tactics-box'), team, (tac) => {
      if (!match) return;
      if (match.role === 'guest') GOL.Net.send({ t: 'tac', tac });
      else match.setTactic(lastCfg.userSide, tac);
    });
  }
  $('#p-tactics').addEventListener('click', openTacticsInGame);

  // ---------------- Oyuncu değişikliği ekranı ----------------
  const ROLE_TR = { GK: 'KL', DEF: 'DF', MID: 'OS', FWD: 'FV' };
  const stBar = (v) => `<span class="stb"><i style="width:${Math.round(v * 100)}%;background:${v > 0.6 ? '#4ade80' : v > 0.3 ? '#facc15' : '#ef4444'}"></i></span>`;
  let subSel = { i: null, b: null };
  function drawSubs() {
    if (!match) return;
    const t = match.teams[match.localSide], box = $('#subs-box');
    if (t.subsMax === 0) { box.innerHTML = '<p class="hint">Bu maçta oyuncu değişikliği kapalı (Maç Ayarları → Oyuncu Değişikliği Hakkı).</p>'; return; }
    const okPair = subSel.i != null && subSel.b != null && match.canSub(match.localSide, subSel.i, subSel.b);
    box.innerHTML = `
      <p class="subs-left">Kalan değişiklik hakkı: <b>${t.subsLeft} / ${t.subsMax}</b></p>
      <p class="hint">1) Sahadan çıkacak oyuncuyu seç &nbsp; 2) Girecek yedeği seç &nbsp; 3) Değiştir. Çubuk oyuncunun kondisyonunu gösterir.</p>
      <div class="subs-grid">
        <div><label class="lbl">Sahada</label>${t.players.map((p) => `<button class="sub-row ${subSel.i === p.i ? 'sel' : ''}" data-si="${p.i}"><b>${p.num}</b><span class="nm">${esc(p.name)}</span><em>${ROLE_TR[p.isGK ? 'GK' : p.role]}</em>${p.isGK ? '' : stBar(p.stamina)}</button>`).join('')}</div>
        <div><label class="lbl">Yedekler</label>${t.bench.map((bn, bi) => `<button class="sub-row ${subSel.b === bi ? 'sel' : ''} ${bn.used || bn.out ? 'dim' : ''}" data-sb="${bi}" ${bn.used || bn.out ? 'disabled' : ''}><b>${bn.num}</b><span class="nm">${esc(bn.name)}</span><em>${ROLE_TR[bn.role] || ''}</em>${bn.out ? '<small>çıktı</small>' : bn.used ? '<small>oyunda</small>' : ''}</button>`).join('')}</div>
      </div>
      <p class="sub-msg">${subSel.i != null && subSel.b != null && !okPair ? (t.subsLeft <= 0 ? 'Değişiklik hakkın bitti.' : 'Kaleci sadece yedek kaleciyle değiştirilebilir.') : ''}</p>
      <button class="btn primary" id="sub-do" ${okPair ? '' : 'disabled'}>🔄 Değiştir</button>`;
    box.querySelectorAll('[data-si]').forEach((el) => el.addEventListener('click', () => { subSel.i = +el.dataset.si; drawSubs(); }));
    box.querySelectorAll('[data-sb]').forEach((el) => el.addEventListener('click', () => { subSel.b = +el.dataset.sb; drawSubs(); }));
    const doBtn = $('#sub-do');
    if (doBtn) doBtn.addEventListener('click', () => { if (match.userSub(subSel.i, subSel.b)) { subSel = { i: null, b: null }; drawSubs(); } });
  }
  $('#p-subs').addEventListener('click', () => { subSel = { i: null, b: null }; $('#subsov').hidden = false; drawSubs(); });
  $('#subs-close').addEventListener('click', () => { $('#subsov').hidden = true; });
  $('#tactics-close').addEventListener('click', () => { $('#tactics').hidden = true; });

  function leaveMatch() {
    GOL.Net.off('i'); GOL.Net.off('s'); GOL.Net.off('tac'); GOL.Net.off('sub');
    $('#subsov').hidden = true;
    $('#tactics').hidden = true;
    if (match) { match.destroy(); match = null; }
    GOL.Audio.stopCrowd(); GOL.Input.setActive(false);
    gameEl.hidden = true; screenEl.hidden = false; document.body.classList.remove('in-game');
    $('#pause').hidden = true;
  }

  // Duraklatma paneli
  $('#btn-pause').addEventListener('click', () => GOL.Input.requestPause());
  $('#p-resume').addEventListener('click', () => match && match.setPaused(false));
  $('#p-restart').addEventListener('click', () => { const c = lastCfg; leaveMatch(); startMatch(c); });
  $('#p-quit').addEventListener('click', () => {
    const c = lastCfg; leaveMatch();
    if (c && c.mode === 'online') { GOL.Net.close(); menu(); } else if (c && c.mode === 'season') seasonHub(); else menu();
  });
  $('#p-sound').addEventListener('click', () => { GOL.Audio.setMuted(!GOL.Audio.isMuted()); hud.pause(true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && match && match.role === 'local' && !match.paused && !match.ended) match.setPaused(true); });

  // ---------------- Sonuç ----------------
  function resultScreen(res, cfg) {
    const u = res.userSide, us = u === 0 ? res.hs : res.as, them = u === 0 ? res.as : res.hs;
    const [title, cls] = us > them ? ['KAZANDIN! 🎉', 'win'] : us === them ? ['BERABERE 🤝', 'draw'] : ['BİR DAHAKİNE! 💪', 'loss'];
    const goals = (side) => res.goals.filter((g) => g.side === side).map((g) => `<span>⚽ ${g.name ? g.name + ' ' : ''}${g.min}'${g.own ? ' (k.k.)' : ''}</span>`).join('') || '<span class="muted">—</span>';
    const [h, a] = res.stats;
    const rows = [
      ['Topla Oynama', res.possession[0], res.possession[1], '%'],
      ['Şut', h.shots, a.shots], ['İsabetli Şut', h.onTarget, a.onTarget], ['Kurtarış', h.saves, a.saves],
      ['Korner', h.corners, a.corners], ['Ofsayt', h.offsides, a.offsides],
    ];
    render(`<div class="wrap narrow result ${cls}">
      <h2 class="res-title">${title}</h2>
      <div class="scoreline">
        <div>${badge(res.home, 'xl')}<b>${res.home.name}</b></div>
        <div class="big">${res.hs}<i>-</i>${res.as}</div>
        <div>${badge(res.away, 'xl')}<b>${res.away.name}</b></div>
      </div>
      <div class="scorers"><div>${goals(0)}</div><div>${goals(1)}</div></div>
      <div class="stats">${rows.map(([l, x, y, suf]) => { const tot = x + y || 1; return `<div class="st"><span>${x}${suf || ''}</span><label>${l}</label><span>${y}${suf || ''}</span><div class="bar"><i style="width:${(x / tot) * 100}%;background:${res.home.colors[0]}"></i><i style="width:${(y / tot) * 100}%;background:${res.away.colors[0]}"></i></div></div>`; }).join('')}</div>
      ${cfg.mode === 'online' ? `
      ${cfg.role === 'host'
        ? '<button class="btn primary" data-act="rematch">🔁 Rövanş</button>'
        : '<p class="hint" id="rematch-wait">Oda kurucusu rövanşı başlatırsa maç kendiliğinden açılır…</p>'}
      <button class="btn ghost" data-act="leave">Odadan Çık</button>` : `
      <div class="row2">
        ${cfg.mode === 'season'
          ? '<button class="btn primary" data-act="hub">🏆 Sezona Dön</button>'
          : '<button class="btn primary" data-act="again">🔁 Tekrar Oyna</button><button class="btn" data-act="teams">Takım Değiştir</button>'}
      </div>
      ${cfg.mode === 'season' ? '' : '<button class="btn ghost" data-act="menu">Ana Menü</button>'}`}
    </div>`);
    bind({
      hub: seasonHub, again: () => startMatch(cfg), menu,
      teams: () => teamSelect('quick', cfg.lg, Object.assign(cfg.sel, { slot: 'mine' })),
      rematch: () => { if (GOL.Net.connected()) startOnline('host', cfg.setup); else peerLeft(); },
      leave: () => { GOL.Net.close(); menu(); },
    });
  }

  // ---------------- Online ----------------
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function onlineMenu(err) {
    const url = GOL.Net.serverUrl();
    render(`<div class="wrap narrow online">
      <header class="top">${back()}<h2>🌐 Online Oyna</h2></header>
      <p class="hint">Bir kişi oda kurar ve <b>oda kodunu</b> arkadaşına söyler. Arkadaşı kodu yazarak katılır.</p>
      ${err ? `<div class="err">${esc(err)}</div>` : ''}
      <button class="btn big primary" data-act="host"><span class="ico">🏟️</span><span><b>Oda Kur</b><small>Takımları sen seç, kodu arkadaşına gönder</small></span></button>
      <div class="join-box">
        <label class="lbl">Arkadaşının oda kodu</label>
        <div class="join-row">
          <input id="code" maxlength="4" placeholder="ABCD" autocomplete="off" autocapitalize="characters" spellcheck="false">
          <button class="btn primary" data-act="join">Katıl</button>
        </div>
      </div>
      <details class="adv" ${url ? '' : 'open'}>
        <summary>Sunucu ayarı</summary>
        <p class="muted small">Online oyun için Gol Ligi sunucusu gerekir. ${url ? 'Şu an kullanılan:' : 'Sunucu adresi girilmemiş.'}</p>
        <div class="join-row"><input id="srv" value="${esc(url)}" placeholder="ws://192.168.1.20:8080"><button class="btn" data-act="srv">Kaydet</button></div>
      </details>
    </div>`);
    const codeEl = $('#code');
    codeEl.addEventListener('input', () => { codeEl.value = codeEl.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });
    codeEl.addEventListener('keydown', (e) => { if (e.key === 'Enter') joinRoom(codeEl.value); });
    bind({
      back: menu,
      host: () => leagues('online'),
      join: () => joinRoom(codeEl.value),
      srv: () => { GOL.Net.setServer($('#srv').value.trim()); onlineMenu(); },
    });
  }

  function waiting(title, body, code) {
    render(`<div class="wrap narrow online center">
      <h2>${title}</h2>
      ${code ? `<div class="code">${code.split('').map((c) => `<span>${c}</span>`).join('')}</div>` : ''}
      <p class="hint">${body}</p>
      <div class="spinner"></div>
      <button class="btn ghost" data-act="cancel">İptal</button>
    </div>`);
    bind({ cancel: () => { GOL.Net.close(); onlineMenu(); } });
  }

  function peerLeft() {
    leaveMatch(); GOL.Net.close();
    onlineMenu('Arkadaşının bağlantısı koptu veya odadan çıktı.');
  }

  function bindCommon() {
    GOL.Net.on('peer-left', peerLeft);
    GOL.Net.on('close', () => { if (lastCfg && lastCfg.mode === 'online' && match) { leaveMatch(); onlineMenu('Sunucu bağlantısı koptu.'); } });
    GOL.Net.on('error', (m) => { GOL.Net.close(); onlineMenu(m.msg); });
  }

  async function hostRoom(setup) {
    waiting('Oda kuruluyor…', 'Sunucuya bağlanılıyor');
    try { await GOL.Net.connect(); } catch (e) { onlineMenu('Sunucuya bağlanılamadı. Sunucunun çalıştığından emin ol.'); return; }
    bindCommon();
    GOL.Net.on('created', (m) => {
      const lg = leagueById(setup.league);
      waiting('Oda hazır!', `Bu kodu arkadaşına gönder.<br>${badge(teamById(lg, setup.home), 'sm')} <b>${teamById(lg, setup.home).name}</b> (sen) – <b>${teamById(lg, setup.away).name}</b> ${badge(teamById(lg, setup.away), 'sm')} (arkadaşın)<br>Arkadaşın katılınca maç başlar.`, m.code);
    });
    GOL.Net.on('peer-joined', () => startOnline('host', setup));
    GOL.Net.send({ t: 'create' });
  }

  async function joinRoom(code) {
    code = String(code || '').toUpperCase().trim();
    if (code.length !== 4) { onlineMenu('Oda kodu 4 karakter olmalı.'); return; }
    waiting('Odaya katılınıyor…', 'Sunucuya bağlanılıyor');
    try { await GOL.Net.connect(); } catch (e) { onlineMenu('Sunucuya bağlanılamadı. Sunucunun çalıştığından emin ol.'); return; }
    bindCommon();
    GOL.Net.on('joined', () => waiting('Odaya katıldın!', 'Maç birazdan başlıyor…'));
    GOL.Net.on('start', (m) => startOnline('guest', m.setup));
    GOL.Net.send({ t: 'join', code });
  }

  function startOnline(role, setup) {
    const lg = leagueById(setup.league);
    if (!lg) return;
    if (role === 'host') GOL.Net.send({ t: 'start', setup });
    const cfg = {
      mode: 'online', role, setup, home: teamById(lg, setup.home), away: teamById(lg, setup.away),
      userSide: role === 'host' ? 0 : 1, difficulty: setup.difficulty, minutes: setup.minutes, subs: setup.subs == null ? 5 : setup.subs,
    };
    cfg.onEnd = (res) => resultScreen(res, cfg);
    if (match) leaveMatch();
    startMatch(cfg);
  }

  // ---------------- Sezon ----------------
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function makeFixtures(ids, double) {
    const arr = ids.slice(), n = arr.length, weeks = [];
    for (let r = 0; r < n - 1; r++) {
      const w = [];
      for (let i = 0; i < n / 2; i++) { const a = arr[i], b = arr[n - 1 - i]; w.push((r + i) % 2 === 0 ? [a, b] : [b, a]); }
      weeks.push(w);
      arr.splice(1, 0, arr.pop());
    }
    if (double) weeks.push(...weeks.map((w) => w.map(([a, b]) => [b, a])));
    return weeks;
  }
  function newSeason(lg, team, difficulty, minutes, double) {
    const fx = makeFixtures(shuffle(lg.teams.map((t) => t.id)), double);
    return { v: 1, league: lg.id, team, difficulty, minutes, double, week: 0, fixtures: fx, results: fx.map((w) => w.map(() => null)) };
  }
  const str = (t) => t.rating.att * 0.35 + t.rating.mid * 0.3 + t.rating.def * 0.25 + t.rating.gk * 0.1;
  function poisson(l) { const L = Math.exp(-l); let k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L && k < 10); return k - 1; }
  function simScore(h, a) { const sh = str(h), sa = str(a); return [poisson(1.3 * Math.pow(sh / sa, 2.5) + 0.15), poisson(1.05 * Math.pow(sa / sh, 2.5))]; }
  function standings(s, lg) {
    const T = {};
    lg.teams.forEach((t) => (T[t.id] = { t, O: 0, G: 0, B: 0, M: 0, A: 0, Y: 0, P: 0 }));
    s.results.forEach((w, wi) => w.forEach((r, i) => {
      if (!r) return;
      const [hid, aid] = s.fixtures[wi][i], H = T[hid], A = T[aid], [hg, ag] = r;
      H.O++; A.O++; H.A += hg; H.Y += ag; A.A += ag; A.Y += hg;
      if (hg > ag) { H.G++; H.P += 3; A.M++; } else if (hg < ag) { A.G++; A.P += 3; H.M++; } else { H.B++; A.B++; H.P++; A.P++; }
    }));
    return Object.values(T).sort((x, y) => y.P - x.P || (y.A - y.Y) - (x.A - x.Y) || y.A - x.A || x.t.name.localeCompare(y.t.name, 'tr'));
  }
  function completeWeek(s, lg, userRes) {
    const w = s.week;
    s.fixtures[w].forEach((f, i) => {
      s.results[w][i] = f.includes(s.team) && userRes ? userRes : simScore(teamById(lg, f[0]), teamById(lg, f[1]));
    });
    s.week++;
    S.set('gol_season', s);
  }

  function seasonHub() {
    const s = S.get('gol_season', null);
    if (!s) { menu(); return; }
    const lg = leagueById(s.league);
    // Eski sezon kaydında artık ligde olmayan takım varsa (yeni sezona geçildi) kaydı sıfırla
    if (!lg || s.fixtures.some((w) => w.some((f) => !teamById(lg, f[0]) || !teamById(lg, f[1])))) {
      S.del('gol_season'); alert('Lig 2026-27 sezonuna güncellendi. Eski sezon kaydın silindi, yeni bir sezon başlatabilirsin.'); menu(); return;
    }
    const me = teamById(lg, s.team);
    const total = s.fixtures.length, done = s.week >= total;
    const table = standings(s, lg), pos = table.findIndex((r) => r.t.id === s.team) + 1;
    let card;
    if (!done) {
      const f = s.fixtures[s.week].find((x) => x.includes(s.team));
      const h = teamById(lg, f[0]), a = teamById(lg, f[1]);
      card = `<div class="next-card">
        <small>${s.week + 1}. Hafta · ${f[0] === s.team ? 'İç saha' : 'Deplasman'} · ${DIFF_LABEL[s.difficulty]} · ${s.minutes} dk</small>
        <div class="nm">${badge(h, 'xl')}<span class="vs">VS</span>${badge(a, 'xl')}</div>
        <div class="nn"><b>${h.name}</b> – <b>${a.name}</b></div>
        <div class="row2"><button class="btn primary" data-act="play">▶ Maça Çık</button><button class="btn" data-act="sim">⏩ Simüle Et</button></div>
      </div>`;
    } else {
      const champ = table[0].t;
      card = `<div class="next-card done">
        <div class="trophy">🏆</div><h3>Sezon Bitti!</h3>
        <p>Şampiyon: <b>${champ.name}</b></p>
        <p>${pos === 1 ? '🎉 ŞAMPİYON OLDUN! 🎉' : `${me.name} sezonu <b>${pos}.</b> sırada bitirdi.`}</p>
        <button class="btn primary" data-act="newseason">Yeni Sezon</button>
      </div>`;
    }
    let lastWeek = '';
    if (s.week > 0) {
      const wi = s.week - 1;
      lastWeek = `<details class="lastweek" ${done ? '' : 'open'}><summary>${wi + 1}. Hafta Sonuçları</summary><div class="lw">${s.fixtures[wi].map((f, i) => {
        const r = s.results[wi][i], h = teamById(lg, f[0]), a = teamById(lg, f[1]);
        return `<div class="lw-row ${f.includes(s.team) ? 'me' : ''}"><span>${h.name}</span>${badge(h, 'sm')}<b>${r[0]} - ${r[1]}</b>${badge(a, 'sm')}<span>${a.name}</span></div>`;
      }).join('')}</div></details>`;
    }
    const n = table.length;
    render(`<div class="wrap">
      <header class="top">${back()}<h2>${lg.flag} ${lg.name} · Sezon</h2><span class="wk">${Math.min(s.week + (done ? 0 : 1), total)}/${total}</span></header>
      <div class="hub">
        <div class="hub-left">${card}${lastWeek}</div>
        <div class="hub-right">
          <table class="tbl">
            <thead><tr><th>#</th><th class="l">Takım</th><th>O</th><th>G</th><th>B</th><th>M</th><th>AV</th><th>P</th></tr></thead>
            <tbody>${table.map((r, i) => `<tr class="${r.t.id === s.team ? 'me' : ''} ${i === 0 ? 'z1' : i < 4 ? 'z2' : i >= n - 3 ? 'z3' : ''}">
              <td>${i + 1}</td><td class="l">${badge(r.t, 'sm')} <span class="nm-full">${r.t.name}</span><span class="nm-short">${r.t.short}</span></td>
              <td>${r.O}</td><td>${r.G}</td><td>${r.B}</td><td>${r.M}</td><td>${r.A - r.Y > 0 ? '+' : ''}${r.A - r.Y}</td><td><b>${r.P}</b></td></tr>`).join('')}</tbody>
          </table>
          <p class="legend"><i class="z1"></i>Şampiyon <i class="z2"></i>Avrupa <i class="z3"></i>Küme düşme</p>
        </div>
      </div>
      <div class="bottom-bar"><button class="btn ghost" data-act="del">🗑 Sezonu Sil</button><button class="btn" data-act="back">Ana Menü</button></div>
    </div>`);
    bind({
      back: menu,
      play: () => {
        const f = s.fixtures[s.week].find((x) => x.includes(s.team));
        const cfg = { mode: 'season', home: teamById(lg, f[0]), away: teamById(lg, f[1]), userSide: f[0] === s.team ? 0 : 1, difficulty: s.difficulty, minutes: s.minutes };
        cfg.onEnd = (res) => { completeWeek(s, lg, [res.hs, res.as]); resultScreen(res, cfg); };
        startMatch(cfg);
      },
      sim: () => { completeWeek(s, lg, null); seasonHub(); },
      newseason: () => { S.del('gol_season'); leagues('season'); },
      del: () => { if (confirm('Sezon kaydı silinsin mi? Bu işlem geri alınamaz.')) { S.del('gol_season'); menu(); } },
    });
  }

  // ---------------- Nasıl oynanır ----------------
  function howto() {
    render(`<div class="wrap narrow howto">
      <header class="top">${back()}<h2>Nasıl Oynanır?</h2></header>
      <div class="cards2">
        <section><h3>💻 Bilgisayar</h3>
          <ul>
            <li><kbd>←↑↓→</kbd> veya <kbd>W A S D</kbd> Hareket</li>
            <li><kbd>Boşluk</kbd> / <kbd>J</kbd> / <kbd>Z</kbd> Pas · savunmada oyuncu değiştir</li>
            <li><kbd>K</kbd> / <kbd>X</kbd> Şut (basılı tut = güç) · savunmada top kap</li>
            <li><kbd>Shift</kbd> / <kbd>L</kbd> Koş</li>
            <li><kbd>Esc</kbd> / <kbd>P</kbd> Duraklat</li>
            <li>🎮 Oyun kolu da desteklenir</li>
          </ul></section>
        <section><h3>📱 Telefon / Tablet</h3>
          <ul>
            <li>Ekranın <b>sol</b> yarısına dokun ve kaydır: joystick</li>
            <li><b>PAS</b>: pas ver / savunmada <b>DEĞİŞ</b></li>
            <li><b>ŞUT</b>: basılı tut, bırak / savunmada <b>KAP</b></li>
            <li><b>KOŞ</b>: hızlan</li>
            <li>Telefonu yan çevirerek oyna</li>
          </ul></section>
      </div>
      <section class="tips"><h3>⭐ İpuçları</h3>
        <ul>
          <li><b>Şut gücü:</b> Şut tuşunu basılı tutunca oyuncunun üstünde bar dolar. <span class="g">Yeşil</span> = plase, <span class="y">sarı</span> = sert, <span class="r">kırmızı</span> = top üstten auta gidebilir!</li>
          <li><b>Nişan al:</b> Şut çekerken yukarı veya aşağı yön vererek kalenin köşesine vur. Köşeler kaleci için zordur.</li>
          <li><b>Pas yönü:</b> Pas tuşuna basarken hangi yöne bakıyorsan oradaki arkadaşına pas gider.</li>
          <li><b>Tek vuruş:</b> Top sana gelirken ŞUT'a basarsan topu kontrol etmeden vurursun.</li>
          <li><b>Kaleci:</b> Kaleciler bilgisayar tarafından yönetilir ve şutları kurtarabilir. Yakından ve köşeye vur!</li>
        </ul></section>
      <section class="tips"><h3>🌐 Online Oyun</h3>
        <ul>
          <li><b>Oda Kur</b> ile takımları seç, ekrandaki <b>4 harfli kodu</b> arkadaşına söyle.</li>
          <li>Arkadaşın <b>Online Oyna</b> ekranında kodu yazıp <b>Katıl</b>'a basar, maç başlar.</li>
          <li>Senin oyuncun <span class="y">sarı</span>, arkadaşınınki <b style="color:#4cc9f0">mavi</b> halkayla gösterilir.</li>
        </ul></section>
      <section class="tips"><h3>🚩 Ofsayt Nedir?</h3>
        <p>Pas atıldığı anda arkadaşın <b>rakip yarı sahadaysa</b> ve hem <b>toptan</b> hem de <b>sondan ikinci rakip oyuncudan</b> (genelde son defans) daha ileride duruyorsa, o oyuncu <b>ofsaytta</b> olur. Topa dokunduğu an hakem düdük çalar, rakip serbest vuruş kullanır.</p>
        <p>Oyunda ofsayt olunca sahada <span class="y">sarı kesikli çizgi</span> çıkar: bu, pas anındaki ofsayt çizgisidir.</p>
        <p>Taç, korner ve kale vuruşundan ofsayt olmaz.</p>
      </section>
      <button class="btn primary" data-act="back">Anladım!</button>
    </div>`);
    bind({ back: menu });
  }

  // ---------------- Tam ekran (tek tuş) ----------------
  const de = document.documentElement;
  const fsEl = () => document.fullscreenElement || document.webkitFullscreenElement;
  const canFS = () => !!(de.requestFullscreen || de.webkitRequestFullscreen);
  const isStandalone = () => (window.matchMedia && matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches) || navigator.standalone === true;
  const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  function updateFsBtn() {
    const btn = $('#btn-fs'), on = !!fsEl();
    // Ana ekrandan açıldıysa zaten tam ekran: buton gerekmez
    btn.hidden = isStandalone() || (!canFS() && !isIOS());
    btn.querySelector('.fs-ico').textContent = on ? '🗗' : '⛶';
    btn.querySelector('.fs-txt').textContent = on ? 'Küçült' : 'Tam Ekran';
    btn.setAttribute('aria-label', on ? 'Tam ekrandan çık' : 'Tam ekran');
    document.body.classList.toggle('is-fs', on);
    if (on) $('#fs-hint').hidden = true;
    document.body.classList.toggle('has-fs', !btn.hidden);
  }
  async function enterFullscreen() {
    try {
      let p;
      if (de.requestFullscreen) p = de.requestFullscreen({ navigationUI: 'hide' });
      else if (de.webkitRequestFullscreen) p = de.webkitRequestFullscreen();
      else return false;
      // Bazı tarayıcılar isteğe hiç cevap vermiyor: 2 sn içinde açılmazsa başarısız say
      await Promise.race([Promise.resolve(p), new Promise((res) => setTimeout(res, 2000))]);
      if (!fsEl()) return false;
      if (document.body.classList.contains('in-game') && screen.orientation && screen.orientation.lock) screen.orientation.lock('landscape').catch(() => {});
      return true;
    } catch (e) { return false; }
  }
  function showFsHint() {
    const ios = isIOS(), box = $('#fs-hint');
    box.querySelector('p').innerHTML = ios
      ? "iPhone'da tarayıcı oyunları tam ekran açmaya izin vermiyor. Bunun yerine oyunu <b>ana ekrana ekleyin</b>, uygulama gibi tam ekran açılır:"
      : 'Tarayıcınız tam ekrana izin vermedi. Oyunu <b>ana ekrana ekleyin</b>, uygulama gibi tam ekran açılır:';
    box.querySelector('ol').innerHTML = ios
      ? '<li>Safari\'nin altındaki <b>Paylaş</b> düğmesine dokunun <span class="ios-share">⬆︎</span></li><li><b>“Ana Ekrana Ekle”</b> seçeneğine dokunun</li><li>Sağ üstte <b>Ekle</b>\'ye basın</li><li>Oyunu ana ekrandaki <b>Gol Ligi</b> simgesinden açın</li>'
      : '<li>Tarayıcının sağ üstündeki <b>⋮</b> menüsüne dokunun</li><li><b>“Ana ekrana ekle”</b> veya <b>“Uygulamayı yükle”</b> seçeneğine dokunun</li><li><b>Ekle / Yükle</b>\'ye basın</li><li>Oyunu ana ekrandaki <b>Gol Ligi</b> simgesinden açın</li>';
    box.hidden = false;
  }
  $('#btn-fs').addEventListener('click', async () => {
    if (fsEl()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    const ok = canFS() && (await enterFullscreen());
    if (!ok) showFsHint();
  });
  $('#fs-hint-ok').addEventListener('click', () => { $('#fs-hint').hidden = true; });
  document.addEventListener('fullscreenchange', updateFsBtn);
  document.addEventListener('webkitfullscreenchange', updateFsBtn);
  updateFsBtn();

  // ---------------- Başlat ----------------
  GOL.Input.bindTouch();
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
  menu();
  GOL.UI = { menu, current: () => match };
})();
