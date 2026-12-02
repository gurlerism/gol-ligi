/*
 * GOL LİGİ — Teknik direktör / taktik tanımları
 * Diziliş yerleşimi: kadro sırası (0 kaleci, 1-4 defans, 5-8 orta saha, 9 = 10 numara/ikinci forvet, 10 = santrfor) korunur,
 * her dizilişte bu oyuncuların sahadaki rolü ve yeri değişir.
 * x: kendi kale çizgisinden uzaklık (metre), y: sahanın üst kenarından (0-68)
 */
(function () {
  'use strict';
  const GOL = (window.GOL = window.GOL || {});
  const G = { r: 'GK', x: 1.5, y: 34 };

  const FORMATIONS = {
    '4-4-2': {
      name: '4-4-2', desc: 'Klasik ve dengeli. 4 defans, 4 orta saha, 2 forvet. Yeni başlayanlar için en kolay diziliş.',
      slots: [G, { r: 'DEF', x: 15, y: 9 }, { r: 'DEF', x: 13, y: 26 }, { r: 'DEF', x: 13, y: 42 }, { r: 'DEF', x: 15, y: 59 },
        { r: 'MID', x: 30, y: 11 }, { r: 'MID', x: 28, y: 27 }, { r: 'MID', x: 28, y: 41 }, { r: 'MID', x: 30, y: 57 },
        { r: 'FWD', x: 45, y: 28 }, { r: 'FWD', x: 45, y: 40 }],
    },
    '4-3-3': {
      name: '4-3-3', desc: 'Hücumcu. İki kanat oyuncusu ve bir santrfor önde. Kanatlardan çok atak yapılır.',
      slots: [G, { r: 'DEF', x: 15, y: 9 }, { r: 'DEF', x: 13, y: 26 }, { r: 'DEF', x: 13, y: 42 }, { r: 'DEF', x: 15, y: 59 },
        { r: 'FWD', x: 44, y: 11 }, { r: 'MID', x: 27, y: 26 }, { r: 'MID', x: 27, y: 42 }, { r: 'FWD', x: 44, y: 57 },
        { r: 'MID', x: 33, y: 34 }, { r: 'FWD', x: 47, y: 34 }],
    },
    '4-2-3-1': {
      name: '4-2-3-1', desc: 'Modern ve dengeli. İki ön libero defansı korur, 10 numara forvetin arkasında oyunu kurar.',
      slots: [G, { r: 'DEF', x: 15, y: 9 }, { r: 'DEF', x: 13, y: 26 }, { r: 'DEF', x: 13, y: 42 }, { r: 'DEF', x: 15, y: 59 },
        { r: 'MID', x: 36, y: 12 }, { r: 'MID', x: 25, y: 28 }, { r: 'MID', x: 25, y: 40 }, { r: 'MID', x: 36, y: 56 },
        { r: 'MID', x: 38, y: 34 }, { r: 'FWD', x: 46, y: 34 }],
    },
    '3-5-2': {
      name: '3-5-2', desc: '3 stoper, 2 kanat bek. Orta sahada çok oyuncu olur, top senin elinde daha çok kalır.',
      slots: [G, { r: 'MID', x: 28, y: 7 }, { r: 'DEF', x: 13, y: 22 }, { r: 'DEF', x: 13, y: 46 }, { r: 'MID', x: 28, y: 61 },
        { r: 'MID', x: 30, y: 22 }, { r: 'DEF', x: 11, y: 34 }, { r: 'MID', x: 27, y: 34 }, { r: 'MID', x: 30, y: 46 },
        { r: 'FWD', x: 45, y: 28 }, { r: 'FWD', x: 45, y: 40 }],
    },
    '5-3-2': {
      name: '5-3-2', desc: 'Savunmacı. 5 kişilik defans hattı kaleyi kapatır, kontra ataklarla gol aranır.',
      slots: [G, { r: 'DEF', x: 17, y: 7 }, { r: 'DEF', x: 12, y: 22 }, { r: 'DEF', x: 12, y: 46 }, { r: 'DEF', x: 17, y: 61 },
        { r: 'MID', x: 28, y: 20 }, { r: 'DEF', x: 11, y: 34 }, { r: 'MID', x: 27, y: 34 }, { r: 'MID', x: 28, y: 48 },
        { r: 'FWD', x: 44, y: 28 }, { r: 'FWD', x: 44, y: 40 }],
    },
  };

  // Her ayar: değerler -> {ad, açıklama}
  const OPTIONS = {
    mentality: {
      title: 'Oyun Anlayışı', icon: '🧭',
      values: [
        [-2, 'Çok Defansif', 'Herkes kendi kalesine yakın durur. Gol yememek her şeyden önemli. Öndeyken skoru korumak için iyidir.'],
        [-1, 'Defansif', 'Takım geride bekler, topu kapınca hızlı çıkar. Güçlü rakiplere karşı işe yarar.'],
        [0, 'Dengeli', 'Hem hücum hem savunma. Oyuncular yerini korur. Her maç için güvenli seçim.'],
        [1, 'Hücum', 'Orta saha ve bekler hücuma katılır, daha çok şut çekilir. Arkada boşluk kalabilir!'],
        [2, 'Çok Hücum', 'Herkes gol için ileri! Geride olduğun son dakikalarda kullan, ama kontra atak yiyebilirsin.'],
      ],
    },
    press: {
      title: 'Pres', icon: '⚡',
      values: [
        [0, 'Düşük', 'Rakip kendi yarı sahasındayken üstüne gidilmez. Oyuncular yorulmaz, düzen bozulmaz.'],
        [1, 'Orta', 'Top yakına gelince baskı yapılır. Dengeli bir seçim.'],
        [2, 'Yüksek', 'Topu kaybeder kaybetmez iki oyuncu birden rakibe koşar. Topu hızlı geri alırsın, ama arkada boşluk açılır.'],
      ],
    },
    line: {
      title: 'Defans Çizgisi', icon: '🧱',
      values: [
        [0, 'Derin', 'Defans kendi ceza sahasına yakın durur. Arkaya atılan toplar tehlikeli olmaz.'],
        [1, 'Normal', 'Defans hattı orta yükseklikte. Dengeli seçim.'],
        [2, 'Önde (Ofsayt Taktiği)', 'Defans öne çıkar, rakip forvetler sık sık ofsayta düşer. Ama arkaya kaçan topa dikkat!'],
      ],
    },
    pass: {
      title: 'Pas Stili', icon: '🎯',
      values: [
        [0, 'Kısa Pas', 'Yakındaki arkadaşa yerden kısa paslar. Top kaybı az olur, sabırla atak kurulur. (Tiki-taka)'],
        [1, 'Karışık', 'Duruma göre kısa ya da uzun pas.'],
        [2, 'Uzun Top', 'Topu hızla ileriye, forvetlere havadan gönder. Hızlı ama daha riskli.'],
      ],
    },
    width: {
      title: 'Oyun Genişliği', icon: '↔️',
      values: [
        [0, 'Dar', 'Oyuncular ortada toplanır. Ortayı kapatır, kısa pas için yakın durur.'],
        [1, 'Normal', 'Sahanın tamamı dengeli kullanılır.'],
        [2, 'Geniş', 'Kanat oyuncuları çizgiye açılır. Kanatlardan atak ve orta için ideal.'],
      ],
    },
  };

  const PRESETS = [
    { id: 'balanced', name: 'Dengeli', icon: '⚖️', desc: 'Her maça uyan güvenli plan.', tac: { formation: '4-4-2', mentality: 0, press: 1, line: 1, pass: 1, width: 1 } },
    { id: 'tiki', name: 'Tiki-Taka', icon: '🎯', desc: 'Kısa paslarla topu elde tut, rakibi yor.', tac: { formation: '4-3-3', mentality: 1, press: 2, line: 2, pass: 0, width: 1 } },
    { id: 'counter', name: 'Kontra Atak', icon: '🏹', desc: 'Geride bekle, topu kapınca uzun topla hızlı çık.', tac: { formation: '4-4-2', mentality: -1, press: 0, line: 0, pass: 2, width: 1 } },
    { id: 'bus', name: 'Otobüsü Çek', icon: '🚌', desc: 'Kaleyi kapat, skoru koru.', tac: { formation: '5-3-2', mentality: -2, press: 0, line: 0, pass: 2, width: 0 } },
    { id: 'gegen', name: 'Tam Saha Pres', icon: '🔥', desc: 'Her yerde baskı, topu rakip yarı sahada kap.', tac: { formation: '4-2-3-1', mentality: 1, press: 2, line: 2, pass: 1, width: 1 } },
    { id: 'wings', name: 'Kanat Oyunu', icon: '🪽', desc: 'Kanatlardan git, ceza sahasına orta yap.', tac: { formation: '4-3-3', mentality: 1, press: 1, line: 1, pass: 1, width: 2 } },
    { id: 'allout', name: 'Topyekûn Hücum', icon: '🚀', desc: 'Son dakikalarda gol lazımsa!', tac: { formation: '3-5-2', mentality: 2, press: 2, line: 2, pass: 2, width: 2 } },
  ];

  const DEFAULT = PRESETS[0].tac;

  function normalize(t) {
    const d = Object.assign({}, DEFAULT, t || {});
    if (!FORMATIONS[d.formation]) d.formation = DEFAULT.formation;
    for (const k of Object.keys(OPTIONS)) { const vals = OPTIONS[k].values.map((v) => v[0]); if (!vals.includes(d[k])) d[k] = DEFAULT[k]; }
    return d;
  }

  // Bilgisayar takımı için taktik seçimi (güç farkına göre)
  function aiTactic(team, opp) {
    const s = (t) => t.rating.att * 0.35 + t.rating.mid * 0.3 + t.rating.def * 0.25 + t.rating.gk * 0.1;
    const diff = s(team) - s(opp);
    let id;
    if (diff > 5) id = Math.random() < 0.5 ? 'gegen' : 'tiki';
    else if (diff > 1.5) id = Math.random() < 0.5 ? 'wings' : 'balanced';
    else if (diff > -3) id = 'balanced';
    else id = Math.random() < 0.7 ? 'counter' : 'bus';
    const p = PRESETS.find((x) => x.id === id);
    const tac = Object.assign({}, p.tac);
    if (team.formation && FORMATIONS[team.formation]) tac.formation = team.formation; // hocanın tercih ettiği diziliş
    return { tac, preset: p };
  }

  function presetOf(tac) { return PRESETS.find((p) => Object.keys(p.tac).every((k) => p.tac[k] === tac[k])) || null; }

  GOL.Tactics = { FORMATIONS, OPTIONS, PRESETS, DEFAULT, normalize, aiTactic, presetOf };
})();
