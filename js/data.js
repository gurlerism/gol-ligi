/*
 * GOL LİGİ — Lig ve takım verileri
 * ---------------------------------
 * Yeni lig eklemek için LEAGUES dizisine bir nesne ekleyin ve available:true yapın.
 * Takım: T(id, ad, kısaKod, renk1, renk2, forma deseni, hücum, orta saha, defans, kaleci)
 * Forma desenleri: 'solid' (düz), 'stripes' (dikey çizgili), 'halves' (yarım yarım),
 *                  'hoops' (yatay çizgili), 'sash' (çapraz bant), 'trim' (kenar şeritli)
 * Güç değerleri 60-90 arasıdır ve oyundaki hız, isabet ve kaleci performansını etkiler.
 *
 * T(...) sonuna teknik direktör adı ve hocanın tercih ettiği diziliş eklenebilir.
 *
 * NOT: Takım listesi ve teknik direktörler 2026-27 sezonuna göredir (29 Kasım 2026 itibarıyla).
 * Resmi armalar/logolar kullanılmaz; takımlar yalnızca forma renkleriyle gösterilir.
 */
(function () {
  'use strict';
  const GOL = (window.GOL = window.GOL || {});

  function T(id, name, short, c1, c2, pattern, att, mid, def, gk, coach, formation) {
    return { id, name, short, colors: [c1, c2], pattern, rating: { att, mid, def, gk }, coach: coach || '', formation: formation || '' };
  }

  GOL.LEAGUES = [
    {
      id: 'tr1',
      name: 'Süper Lig',
      country: 'Türkiye',
      flag: '🇹🇷',
      season: '2026-27',
      available: true,
      teams: [
        T('gs',  'Galatasaray',       'GS',   '#A90432', '#FDB912', 'halves',  86, 83, 80, 82, 'Okan Buruk', '4-2-3-1'),
        T('fb',  'Fenerbahçe',        'FB',   '#0B1E5B', '#FFE600', 'stripes', 85, 83, 79, 81, 'Emre Belözoğlu', '4-2-3-1'),
        T('bjk', 'Beşiktaş',          'BJK',  '#111111', '#FFFFFF', 'stripes', 80, 79, 76, 78, 'Vincenzo Italiano', '4-2-3-1'),
        T('ts',  'Trabzonspor',       'TS',   '#7A1531', '#5BB4E6', 'halves',  81, 78, 75, 77, 'Thomas Reis', '4-3-3'),
        T('ibf', 'Başakşehir',        'İBFK', '#F26522', '#1B2A4A', 'solid',   75, 74, 73, 74, 'Nuri Şahin', '4-2-3-1'),
        T('sam', 'Samsunspor',        'SAM',  '#E30613', '#FFFFFF', 'trim',    74, 73, 73, 73, 'Nenad Bjelica', '4-2-3-1'),
        T('goz', 'Göztepe',           'GÖZ',  '#FFD200', '#E2001A', 'halves',  73, 72, 73, 74, 'Stanimir Stoilov', '3-5-2'),
        T('eyp', 'Eyüpspor',          'EYP',  '#5B2A86', '#FFD100', 'solid',   70, 70, 70, 71, 'Mustafa Dalcı'),
        T('ksm', 'Kasımpaşa',         'KSM',  '#1C2C5B', '#FFFFFF', 'sash',    71, 71, 69, 70, 'Alfred Schreuder', '4-2-3-1'),
        T('koc', 'Kocaelispor',       'KOC',  '#00843D', '#111111', 'stripes', 70, 69, 70, 71, 'Selçuk İnan', '4-2-3-1'),
        T('gb',  'Gençlerbirliği',    'GB',   '#E30613', '#111111', 'halves',  69, 69, 69, 70, 'Bernd Storck'),
        T('aln', 'Alanyaspor',        'ALN',  '#F7941D', '#00964B', 'solid',   71, 70, 70, 71, 'Uğur Uçar'),
        T('kon', 'Konyaspor',         'KON',  '#00843D', '#FFFFFF', 'hoops',   71, 71, 70, 71, 'İlhan Palut'),
        T('gfk', 'Gaziantep FK',      'GFK',  '#D71920', '#111111', 'trim',    70, 69, 69, 70, 'Volkan Demirel'),
        T('riz', 'Çaykur Rizespor',   'RİZ',  '#0B8A43', '#1D4F91', 'stripes', 70, 70, 69, 70, 'Recep Uçar'),
        T('erz', 'Erzurumspor FK',    'ERZ',  '#2F7FD0', '#FFFFFF', 'stripes', 69, 68, 68, 69, 'Serkan Özbalta', '3-5-2'),
        T('amd', 'Amedspor',          'AMD',  '#00843D', '#E30A17', 'stripes', 68, 68, 67, 68, 'Besnik Hasi', '4-2-3-1'),
        T('cor', 'Çorum FK',          'ÇOR',  '#C8102E', '#111111', 'stripes', 68, 68, 68, 69, 'Burak Yılmaz'),
      ],
    },
    // Sonraki aşamada eklenecek ligler — takımları ekleyip available:true yapmanız yeterli.
    {
      id: 'en1', name: 'Premier Lig', country: 'İngiltere', flag: '\u{1F3F4}\u{E0067}\u{E0062}\u{E0065}\u{E006E}\u{E0067}\u{E007F}', season: '2026-27', available: true,
      teams: [
        T('ars', 'Arsenal',             'ARS', '#EF0107', '#FFFFFF', 'solid',   88, 88, 89, 87),
        T('avl', 'Aston Villa',         'AVL', '#670E36', '#95BFE5', 'solid',   82, 82, 80, 82),
        T('bou', 'Bournemouth',         'BOU', '#DA291C', '#111111', 'stripes', 78, 78, 77, 77),
        T('bre', 'Brentford',           'BRE', '#E30613', '#FFFFFF', 'stripes', 77, 77, 77, 78),
        T('bha', 'Brighton',            'BHA', '#0057B8', '#FFFFFF', 'stripes', 79, 80, 78, 78),
        T('che', 'Chelsea',             'CHE', '#034694', '#FFFFFF', 'solid',   86, 86, 84, 82),
        T('cry', 'Crystal Palace',      'CRY', '#C4122E', '#1B458F', 'stripes', 79, 79, 80, 80),
        T('eve', 'Everton',             'EVE', '#003399', '#FFFFFF', 'solid',   77, 77, 79, 80),
        T('ful', 'Fulham',              'FUL', '#FFFFFF', '#111111', 'trim',    78, 78, 77, 78),
        T('lee', 'Leeds United',        'LEE', '#FFFFFF', '#1D428A', 'trim',    76, 76, 76, 76),
        T('liv', 'Liverpool',           'LIV', '#C8102E', '#FFFFFF', 'solid',   89, 87, 86, 88),
        T('mci', 'Manchester City',     'MCI', '#6CABDD', '#1C2C5B', 'solid',   89, 88, 86, 86),
        T('mun', 'Manchester United',   'MUN', '#DA291C', '#111111', 'solid',   83, 82, 80, 81),
        T('new', 'Newcastle United',    'NEW', '#241F20', '#FFFFFF', 'stripes', 84, 83, 82, 82),
        T('nfo', 'Nottingham Forest',   'NFO', '#DD0000', '#FFFFFF', 'solid',   79, 78, 79, 79),
        T('sun', 'Sunderland',          'SUN', '#EB172B', '#FFFFFF', 'stripes', 76, 76, 76, 77),
        T('tot', 'Tottenham Hotspur',   'TOT', '#FFFFFF', '#132257', 'trim',    83, 82, 80, 82),
        T('cov', 'Coventry City',       'COV', '#59CBE8', '#FFFFFF', 'solid',   74, 74, 73, 74),
        T('ips', 'Ipswich Town',        'IPS', '#0044A9', '#FFFFFF', 'solid',   74, 74, 73, 74),
        T('hul', 'Hull City',           'HUL', '#F5A12D', '#111111', 'stripes', 73, 73, 72, 73),
      ],
    },
    {
      id: 'es1', name: 'La Liga', country: 'İspanya', flag: '🇪🇸', season: '2026-27', available: true,
      teams: [
        T('rma', 'Real Madrid',         'RMA', '#FFFFFF', '#FEBE10', 'trim',    91, 88, 85, 89),
        T('bar', 'Barcelona',           'BAR', '#A50044', '#004D98', 'stripes', 90, 89, 83, 85),
        T('atm', 'Atlético Madrid',     'ATM', '#CB3524', '#FFFFFF', 'stripes', 85, 84, 85, 87),
        T('ath', 'Athletic Club',       'ATH', '#EE2523', '#FFFFFF', 'stripes', 80, 80, 80, 81),
        T('rso', 'Real Sociedad',       'RSO', '#0067B1', '#FFFFFF', 'stripes', 78, 79, 77, 79),
        T('bet', 'Real Betis',          'BET', '#00954C', '#FFFFFF', 'stripes', 80, 79, 77, 77),
        T('vil', 'Villarreal',          'VIL', '#FFE667', '#005187', 'solid',   81, 80, 78, 78),
        T('val', 'Valencia',            'VAL', '#FFFFFF', '#111111', 'trim',    76, 76, 76, 78),
        T('sev', 'Sevilla',             'SEV', '#FFFFFF', '#D81E05', 'trim',    77, 77, 76, 77),
        T('cel', 'Celta Vigo',          'CEL', '#8AC3EE', '#E5254E', 'solid',   77, 77, 76, 76),
        T('osa', 'Osasuna',             'OSA', '#D91A21', '#0A346F', 'solid',   76, 76, 77, 77),
        T('ray', 'Rayo Vallecano',      'RAY', '#FFFFFF', '#E53027', 'sash',    76, 76, 76, 76),
        T('get', 'Getafe',              'GET', '#005999', '#FFFFFF', 'solid',   73, 75, 77, 77),
        T('esp', 'Espanyol',            'ESP', '#007FC8', '#FFFFFF', 'stripes', 74, 74, 75, 77),
        T('ala', 'Alavés',              'ALA', '#0761AF', '#FFFFFF', 'stripes', 74, 74, 75, 76),
        T('elc', 'Elche',               'ELC', '#FFFFFF', '#05642C', 'hoops',   73, 73, 73, 74),
        T('lev', 'Levante',             'LEV', '#B4053F', '#005DAB', 'stripes', 73, 73, 72, 73),
        T('rac', 'Racing Santander',    'RAC', '#FFFFFF', '#00843D', 'trim',    72, 72, 72, 73),
        T('dep', 'Deportivo La Coruña', 'DEP', '#005BAC', '#FFFFFF', 'stripes', 73, 73, 72, 73),
        T('mal', 'Málaga',              'MAL', '#00599C', '#FFFFFF', 'stripes', 72, 72, 72, 73),
      ],
    },
    {
      id: 'de1', name: 'Bundesliga', country: 'Almanya', flag: '🇩🇪', season: '2026-27', available: true,
      teams: [
        T('bay', 'Bayern München',        'FCB', '#DC052D', '#FFFFFF', 'solid',   89, 88, 85, 86),
        T('bvb', 'Borussia Dortmund',     'BVB', '#FDE100', '#111111', 'solid',   84, 83, 81, 82),
        T('b04', 'Bayer Leverkusen',      'B04', '#E32221', '#111111', 'solid',   83, 83, 81, 81),
        T('rbl', 'RB Leipzig',            'RBL', '#FFFFFF', '#DD0741', 'trim',    82, 81, 80, 80),
        T('sge', 'Eintracht Frankfurt',   'SGE', '#111111', '#E1000F', 'trim',    81, 80, 78, 79),
        T('vfb', 'VfB Stuttgart',         'VFB', '#FFFFFF', '#E32219', 'hoops',   81, 80, 78, 79),
        T('scf', 'SC Freiburg',           'SCF', '#E2001A', '#111111', 'solid',   77, 78, 78, 78),
        T('m05', 'Mainz 05',              'M05', '#C3141E', '#FFFFFF', 'solid',   76, 76, 77, 78),
        T('bmg', "Borussia M'gladbach",   'BMG', '#FFFFFF', '#111111', 'trim',    76, 76, 75, 77),
        T('fcu', 'Union Berlin',          'FCU', '#D4011D', '#FFFFFF', 'solid',   75, 76, 77, 77),
        T('svw', 'Werder Bremen',         'SVW', '#1D9053', '#FFFFFF', 'solid',   76, 75, 74, 76),
        T('fca', 'FC Augsburg',           'FCA', '#BA3733', '#46714D', 'halves',  74, 75, 75, 75),
        T('tsg', 'TSG Hoffenheim',        'TSG', '#1C63B7', '#FFFFFF', 'solid',   77, 76, 74, 76),
        T('koe', '1. FC Köln',            'KOE', '#FFFFFF', '#ED1C24', 'trim',    74, 74, 74, 75),
        T('hsv', 'Hamburger SV',          'HSV', '#FFFFFF', '#0A3F86', 'trim',    74, 74, 74, 75),
        T('s04', 'Schalke 04',            'S04', '#004D9D', '#FFFFFF', 'solid',   73, 73, 73, 74),
        T('elv', 'SV Elversberg',         'SVE', '#111111', '#FFFFFF', 'halves',  71, 71, 71, 72),
        T('scp', 'SC Paderborn',          'SCP', '#111111', '#005CA9', 'trim',    73, 72, 71, 72),
      ],
    },
    {
      id: 'it1', name: 'Serie A', country: 'İtalya', flag: '🇮🇹', season: '2026-27', available: true,
      teams: [
        T('int', 'Inter',       'INT', '#0068A8', '#111111', 'stripes', 88, 87, 86, 86),
        T('nap', 'Napoli',      'NAP', '#12A0D7', '#FFFFFF', 'solid',   86, 85, 84, 84),
        T('juv', 'Juventus',    'JUV', '#FFFFFF', '#111111', 'stripes', 84, 83, 84, 85),
        T('mil', 'Milan',       'MIL', '#FB090B', '#111111', 'stripes', 84, 83, 81, 85),
        T('ata', 'Atalanta',    'ATA', '#1E71B8', '#111111', 'stripes', 83, 82, 80, 80),
        T('rom', 'Roma',        'ROM', '#8E1F2F', '#F0BC42', 'solid',   81, 80, 80, 82),
        T('bol', 'Bologna',     'BOL', '#1A2F48', '#A21C26', 'halves',  80, 80, 79, 79),
        T('fio', 'Fiorentina',  'FIO', '#482E92', '#FFFFFF', 'solid',   79, 79, 77, 80),
        T('laz', 'Lazio',       'LAZ', '#87D8F7', '#FFFFFF', 'solid',   79, 79, 78, 80),
        T('com', 'Como',        'COM', '#1E3C78', '#FFFFFF', 'solid',   79, 79, 76, 78),
        T('tor', 'Torino',      'TOR', '#8A1E03', '#FFFFFF', 'solid',   76, 76, 76, 77),
        T('udi', 'Udinese',     'UDI', '#FFFFFF', '#111111', 'stripes', 75, 75, 76, 77),
        T('gen', 'Genoa',       'GEN', '#A41E25', '#1E2B55', 'halves',  75, 75, 75, 77),
        T('sas', 'Sassuolo',    'SAS', '#00A752', '#111111', 'stripes', 75, 75, 74, 75),
        T('cag', 'Cagliari',    'CAG', '#A6192E', '#002350', 'halves',  74, 74, 74, 76),
        T('par', 'Parma',       'PAR', '#FFFFFF', '#111111', 'trim',    74, 74, 74, 76),
        T('lec', 'Lecce',       'LEC', '#FFED00', '#D71920', 'stripes', 73, 73, 74, 76),
        T('ven', 'Venezia',     'VEN', '#111111', '#F37021', 'trim',    73, 73, 73, 74),
        T('mon', 'Monza',       'MON', '#E4002B', '#FFFFFF', 'solid',   73, 73, 72, 74),
        T('fro', 'Frosinone',   'FRO', '#FFDD00', '#004A99', 'solid',   72, 72, 72, 73),
      ],
    },
    {
      id: 'fr1', name: 'Ligue 1', country: 'Fransa', flag: '🇫🇷', season: '2026-27', available: true,
      teams: [
        T('psg', 'Paris Saint-Germain', 'PSG', '#004170', '#DA291C', 'trim',    90, 87, 84, 85),
        T('olm', 'Olympique Marseille', 'OM',  '#FFFFFF', '#2FAEE0', 'trim',    83, 81, 79, 80),
        T('asm', 'AS Monaco',           'ASM', '#E7001E', '#FFFFFF', 'halves',  81, 80, 78, 79),
        T('lil', 'LOSC Lille',          'LOSC','#E01E13', '#1C2C5B', 'solid',   80, 80, 78, 80),
        T('lyo', 'Olympique Lyonnais',  'OL',  '#FFFFFF', '#1B3F8F', 'trim',    80, 79, 77, 78),
        T('nic', 'OGC Nice',            'NIC', '#C8102E', '#111111', 'stripes', 78, 77, 77, 78),
        T('len', 'RC Lens',             'RCL', '#FFE600', '#E30613', 'solid',   78, 78, 78, 79),
        T('ren', 'Stade Rennais',       'SRFC','#E1251B', '#111111', 'solid',   78, 77, 76, 77),
        T('str', 'RC Strasbourg',       'RCSA','#009FE3', '#FFFFFF', 'solid',   78, 77, 76, 77),
        T('bst', 'Stade Brestois',      'SB29','#E30613', '#FFFFFF', 'solid',   75, 75, 75, 76),
        T('tou', 'Toulouse FC',         'TFC', '#5E2B86', '#FFFFFF', 'solid',   75, 75, 75, 76),
        T('pfc', 'Paris FC',            'PFC', '#1B2A4E', '#7EC8E3', 'trim',    76, 76, 75, 76),
        T('aux', 'AJ Auxerre',          'AJA', '#FFFFFF', '#0060A8', 'trim',    72, 72, 73, 74),
        T('ang', 'Angers SCO',          'SCO', '#111111', '#FFFFFF', 'stripes', 72, 72, 73, 74),
        T('lha', 'Le Havre AC',         'HAC', '#6BB4E6', '#1D2F6F', 'halves',  72, 72, 72, 73),
        T('lor', 'FC Lorient',          'FCL', '#F58220', '#111111', 'solid',   72, 72, 72, 73),
        T('tro', 'ES Troyes AC',        'ESTAC','#0066B3', '#FFFFFF', 'solid',  71, 71, 71, 72),
        T('lms', 'Le Mans FC',          'LMFC','#D2141E', '#FFD100', 'stripes', 70, 70, 70, 71),
      ],
    },
  ];

  /*
   * FUTBOLCU İSİMLERİ VE FORMA NUMARALARI
   * Gerçek kadrolar js/squads.js dosyasındadır (her sezon oradan güncellenir).
   * Bir takımın kadrosu yoksa kurgusal isimler ve klasik numaralar kullanılır.
   */
  const DEFAULT_NUMS = [1, 2, 4, 5, 3, 7, 8, 6, 11, 9, 10];

  const SURNAMES = ['Yılmaz', 'Kaya', 'Demir', 'Şahin', 'Çelik', 'Yıldız', 'Yıldırım', 'Öztürk', 'Aydın', 'Özdemir',
    'Arslan', 'Doğan', 'Kılıç', 'Aslan', 'Çetin', 'Kara', 'Koç', 'Kurt', 'Özkan', 'Şimşek', 'Polat', 'Korkmaz', 'Erdem',
    'Tekin', 'Aksoy', 'Uçar', 'Güneş', 'Bulut', 'Turan', 'Avcı', 'Keskin', 'Bozkurt', 'Ateş', 'Coşkun', 'Karaca', 'Akın',
    'Taş', 'Tunç', 'Kaplan', 'Çakır', 'Ekinci', 'Sezer', 'Tuna', 'Bilgin', 'Uysal', 'Duman', 'Toprak', 'Kalkan', 'Eren',
    'Altun', 'Ünal', 'Işık', 'Oral', 'Yavuz', 'Acar', 'Bayram', 'Gürsoy', 'Karakuş', 'Ergün', 'Soylu', 'Akdağ', 'Bal',
    'Silva', 'Santos', 'Mendes', 'Diallo', 'Traoré', 'Novak', 'Petrov', 'Costa', 'Moreno', 'Fischer', 'Okafor', 'Rossi',
    'Larsen', 'Dubois', 'Kovač', 'Mensah', 'Pereira', 'Ivanov'];

  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }

  // Yedek kulübesi: 7 oyuncu (1 kaleci, 2 defans, 2 orta saha, 2 forvet) -> [{name, num, role}]
  // Gerçek yedekler GOL.BENCH[takimId] = [['İsim', no, 'GK|DEF|MID|FWD'], ...] ile verilebilir; yoksa kurgusal isimler.
  const BENCH_ROLES = ['GK', 'DEF', 'DEF', 'MID', 'MID', 'FWD', 'FWD'];
  GOL.benchOf = function (team) {
    const xi = GOL.squadOf(team);
    const usedNums = new Set(xi.map((p) => p.num)), usedNames = new Set(xi.map((p) => p.name));
    // Gerçek yedekler (js/benches.js); ilk 11 ile çakışanlar atlanır, eksik kalan mevkiler kurgusal oyuncuyla tamamlanır
    const real = ((GOL.BENCH || {})[team.id] || [])
      .map((e) => ({ name: e[0], num: e[1], role: e[2] || 'MID' }))
      .filter((b) => !usedNums.has(b.num) && !usedNames.has(b.name) && (usedNums.add(b.num), usedNames.add(b.name), true));
    if (real.length >= 7) return real.slice(0, 7);
    const need = BENCH_ROLES.slice();
    for (const b of real) { const k = need.indexOf(b.role); if (k >= 0) need.splice(k, 1); }
    if (real.length) return real.concat(fakeBench(team, need, usedNums, usedNames));
    return fakeBench(team, BENCH_ROLES, usedNums, usedNames);
  };
  function fakeBench(team, roles, usedNums, usedNames) {
    const nums = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 33, 35, 38, 44, 77, 88, 99].filter((n) => !usedNums.has(n));
    const gkNums = [12, 13, 23, 31, 33, 35, 40, 41, 50, 99].filter((n) => !usedNums.has(n));
    let seed = hash(team.id + 'yedek');
    const out = [];
    roles.forEach((role) => {
      let n;
      do { seed = Math.imul(seed ^ (seed >>> 15), 2246822507) >>> 0; seed = (seed + 0x9e3779b9) >>> 0; n = SURNAMES[seed % SURNAMES.length]; } while (usedNames.has(n));
      usedNames.add(n);
      const pool = role === 'GK' && gkNums.length ? gkNums : nums;
      const num = pool.shift();
      const i2 = nums.indexOf(num); if (i2 >= 0) nums.splice(i2, 1);
      const i3 = gkNums.indexOf(num); if (i3 >= 0) gkNums.splice(i3, 1);
      out.push({ name: n, num, role });
    });
    return out;
  };

  // Takımın 11 kişilik kadrosunu [{name, num}] olarak döndürür
  GOL.squadOf = function (team) {
    const real = (GOL.SQUADS || {})[team.id];
    if (Array.isArray(real) && real.length >= 11) {
      return real.slice(0, 11).map((e, i) => (Array.isArray(e) ? { name: e[0], num: e[1] } : { name: String(e), num: DEFAULT_NUMS[i] }));
    }
    const used = new Set(), out = [];
    let seed = hash(team.id + 'kadro');
    for (let i = 0; i < 11; i++) {
      let n;
      do { seed = Math.imul(seed ^ (seed >>> 15), 2246822507) >>> 0; seed = (seed + 0x9e3779b9) >>> 0; n = SURNAMES[seed % SURNAMES.length]; } while (used.has(n));
      used.add(n); out.push({ name: n, num: DEFAULT_NUMS[i] });
    }
    return out;
  };
})();
