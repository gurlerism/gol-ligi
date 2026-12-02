/*
 * GOL LİGİ — 2026-27 kadroları (ilk 11 ve forma numaraları): Süper Lig, Premier Lig, La Liga
 * -------------------------------------------------------------------
 * Kaynak: Kasım 2026 maç kadroları ve kulüp kadro sayfaları (FotMob, LaLiga.com, beIN Sports, NTV, starting11 vb.).
 * Son güncelleme: Süper Lig 29 Kasım 2026, Premier Lig ve La Liga 2 Aralık 2026.
 * 3'lü/5'li defans oynayan takımlarda sıra 3-5-2 / 5-3-2 dizilişine göredir.
 *
 * Sıra (oyun bu sırayı kullanır): Kaleci, Sağ bek, Stoper, Stoper, Sol bek,
 *                                 Sağ orta/kanat, Merkez, Merkez, Sol orta/kanat, Forvet, Forvet
 * Her satır: ['İsim', formaNumarası]
 * Kadro değişirse sadece bu dosyayı düzenleyin. Takım id'leri js/data.js içindedir.
 */
(function () {
  'use strict';
  const GOL = (window.GOL = window.GOL || {});

  GOL.SQUADS = {
    // Galatasaray — güven: orta (Ekim-Kasım 2026, 4-2-3-1)
    gs: [['Uğurcan', 1], ['Sallai', 7], ['Sanchez', 6], ['Abdülkerim', 42], ['Jakobs', 4],
      ['Yunus', 11], ['Torreira', 34], ['Lemina', 99], ['Barış Alper', 53], ['Batrakov', 83], ['Osimhen', 45]],

    // Fenerbahçe — güven: orta (4-2-3-1)
    fb: [['Ederson', 31], ['Semedo', 27], ['Skriniar', 37], ['Oppong', 21], ['Levent', 22],
      ['Greenwood', 11], ['Guendouzi', 6], ['İsmail Yüksek', 5], ['Oğuz Aydın', 70], ['İrfan Can', 17], ['Lukaku', 9]],

    // Beşiktaş — güven: orta (lig maçları 8 ve 22 Kasım 2026)
    bjk: [['Nübel', 1], ['Murillo', 62], ['Agbadou', 12], ['Djalo', 35], ['Rıdvan', 33],
      ['Trossard', 19], ['Ndidi', 4], ['Salih Özcan', 6], ['Poku', 17], ['Orkun', 10], ['Vlahović', 28]],

    // Trabzonspor — güven: orta (4-3-3; Mohamed Salah Ağustos 2026'da 2 yıllık imza attı)
    ts: [['Onana', 24], ['Pina', 20], ['Savić', 15], ['Özkaçar', 39], ['Cabral', 55],
      ['Salah', 10], ['Fabinho', 6], ['Ozan Tufan', 11], ['Saviolo', 70], ['Muçi', 7], ['Onuachu', 30]],

    // Başakşehir — güven: orta (4-2-3-1)
    ibf: [['Şengezer', 16], ['Karbownik', 33], ['Emin Bayram', 23], ['Ba', 27], ['Kharebashvili', 38],
      ['Skov Olsen', 70], ['Kemen', 8], ['Kaluzinski', 18], ['Brnic', 77], ['Shomurodov', 14], ['Selke', 9]],

    // Samsunspor — güven: yüksek (7 ve 28 Kasım 2026'da aynı 11)
    sam: [['Bilal', 25], ['Mendes', 2], ['Eraković', 16], ['Drapinski', 3], ['Tomasson', 17],
      ['Coulibaly', 10], ['Watt', 4], ['Samed Onur', 8], ['Sousa', 77], ['Sekongo', 42], ['Bayo', 18]],

    // Konyaspor — güven: yüksek
    kon: [['Bahadır Güngördü', 13], ['Ahmet Oğuz', 2], ['Uğurcan Yazğılı', 5], ['Baniya', 22], ['Masuaku', 26],
      ['Deniz Türüç', 9], ['Toth', 66], ['Melih İbrahimoğlu', 77], ['Dompe', 91], ['Muleka', 11], ['Enis Destan', 94]],

    // Gaziantep FK — güven: orta
    gfk: [['Tobiasz', 25], ['Sorescu', 18], ['Arda Kızıldağ', 4], ['Abena', 14], ['Efe Sarıkaya', 5],
      ['Kozlowski', 10], ['Meleke', 6], ['Gidado', 8], ['Camara', 3], ['Maxim', 44], ['Halil Dervişoğlu', 28]],

    // Çaykur Rizespor — güven: yüksek (21 ve 27 Kasım 2026'da aynı 11)
    riz: [['Zafer Görgen', 30], ['Mithat Pala', 54], ['Mocsi', 4], ['Bakayoko', 21], ['Ariss', 17],
      ['Mebude', 11], ['Taylan Antalyalı', 14], ['Laçi', 20], ['Ahmed Kutucu', 23], ['Olawoyin', 10], ['Sowe', 9]],

    // Erzurumspor FK — güven: orta (3'lü defans oynuyor)
    erz: [['Ertuğrul Taşkıran', 1], ['Orhan Ovacıklı', 53], ['Gerxhaliu', 4], ['Mujakic', 18], ['Giorbelidze', 15],
      ['Rodriguez', 65], ['Baiye', 6], ['Owusu', 42], ['Cardoso', 20], ['Eren Tozlu', 10], ['Diabate', 19]],

    // Amedspor — güven: orta (Lutin'in numarası kesin değil)
    amd: [['Lafont', 40], ['Cisse', 33], ['Mehmet Yeşil', 21], ['Bates', 4], ['Umut Meraş', 17],
      ['Lutin', 93], ['Raveloson', 22], ['Furkan Soyalp', 8], ['Yira Sor', 11], ['Dia Saba', 91], ['Orban', 99]],

    // Çorum FK — güven: orta
    cor: [['Marcos Felipe', 1], ['Gökhan Sazdağı', 11], ['Çağlar Söyüncü', 2], ['Smolcic', 6], ['Borza', 24],
      ['Cengiz Ünder', 7], ['Ramadani', 20], ['Diomande', 10], ['Kyziridis', 89], ['Mahmic', 26], ['Ramirez', 19]],

    // Göztepe — güven: yüksek (22 Kasım 2026 ilk 11'i)
    goz: [['Arda Özçimen', 1], ['Taha', 4], ['Sonko', 19], ['Bokele', 26], ['Akonnor', 12],
      ['Arda Okan', 2], ['Miroshi', 20], ['Rhaldney', 5], ['Antunes', 8], ['Henrique', 7], ['Juan', 9]],

    // Eyüpspor — güven: düşük (ilk 11 sürekli değişiyor; 22 Kasım 2026 maçı esas alındı)
    eyp: [['Emre Bilgin', 1], ['Yiğit Demir', 27], ['Jules', 33], ['Anıl Yaşar', 4], ['Mete Kaan Demir', 70],
      ['Sadia', 93], ['Taşkın İlter', 28], ['Costa', 8], ['Hamza Akman', 18], ['Raux Yao', 15], ['Abdullahi', 29]],

    // Kasımpaşa — güven: yüksek (Ekim-Kasım 2026'da aynı 11)
    ksm: [['Gianniotis', 1], ['Winck', 2], ['Arous', 4], ['Ilie', 27], ['Ayberk Karapo', 45],
      ['Rak-Sakyi', 17], ['Kerem Demirbay', 26], ['Mendes', 51], ['Ali Yavuz Kol', 7], ['Hajradinović', 10], ['Benedyczak', 9]],

    // Kocaelispor — güven: orta
    koc: [['Serhat Öztaşdelen', 83], ['Uğur Kaan Yıldız', 22], ['Dijksteel', 2], ['Emir Ortakaya', 5], ['Rivas', 99],
      ['Agyei', 7], ['Show', 14], ['Susoho', 20], ['Baku', 32], ['Berkan Kutlu', 10], ['Ayé', 97]],

    // Gençlerbirliği — güven: orta
    gb: [['İrfan Can Eğribayat', 70], ['Arda Çağan Çelik', 15], ['Metehan Baltacı', 90], ['Thalisson', 2], ['Hamza Aydar', 3],
      ['Traore', 14], ['Niasse', 19], ['Oğulcan Ülgün', 35], ['Gouveia', 7], ['Tongya', 10], ['Mendes', 9]],

    // Alanyaspor — güven: orta (27 Kasım 2026 ilk 11'i)
    aln: [['Victor', 48], ['Hadergjonaj', 94], ['Lima', 3], ['Aliti', 5], ['Yusuf Özdemir', 88],
      ['İbrahim Kaya', 7], ['Makouta', 42], ['Maestro', 58], ['Ruan', 11], ['Hagi', 10], ['Hwang', 16]],

    // ==================== PREMİER LİG 2026-27 (Kasım 2026 maç kadroları) ====================
    ars: [['Raya', 1], ['Timber', 12], ['Konsa', 15], ['Gabriel', 6], ['Calafiori', 33],
      ['Madueke', 20], ['Rice', 41], ['Bruno Guimarães', 39], ['Tzolis', 17], ['Ødegaard', 8], ['Havertz', 29]],
    avl: [['Suzuki', 1], ['Harwood-Bellis', 4], ['Lindelöf', 3], ['Pau Torres', 14], ['Maatsen', 22],
      ['Alysson', 47], ['Kamara', 8], ['Goretzka', 27], ['Manzambi', 44], ['McGinn', 7], ['Jackson', 11]],
    bou: [['Petrović', 1], ['Smith', 15], ['Hill', 5], ['António Silva', 14], ['Truffert', 3],
      ['Rayan', 37], ['Adams', 12], ['Christie', 10], ['Tavernier', 16], ['Kluivert', 19], ['Evanilson', 9]],
    // Brentford: kaynaklar bazı numaralarda çelişiyor (Lewis-Potter, Anthony)
    bre: [['Kelleher', 1], ['Kayode', 33], ['Ajer', 20], ['van den Berg', 4], ['Lewis-Potter', 23],
      ['Ouattara', 11], ['Sangaré', 18], ['Janelt', 27], ['Anthony', 19], ['Damsgaard', 24], ['Igor Thiago', 9]],
    bha: [['Verbruggen', 1], ['Kadıoğlu', 24], ['Vušković', 44], ['Dunk', 5], ['Boscagli', 21],
      ['Gómez', 25], ['Groß', 13], ['Chema Andrés', 14], ['De Cuyper', 29], ['Ayari', 26], ['Rutter', 10]],
    // Chelsea: güven düşük (sabit santrfor yok)
    che: [['Martínez', 1], ['Acheampong', 34], ['Fofana', 3], ['Colwill', 6], ['Chavarría', 29],
      ['Neto', 7], ['Caicedo', 25], ['Lavia', 45], ['Rogers', 17], ['Palmer', 10], ['Welbeck', 18]],
    // Crystal Palace: 3'lü defans (3-5-2 sırası)
    cry: [['Henderson', 1], ['Khalaili', 25], ['Richards', 26], ['Canvot', 6], ['Mitchell', 3],
      ['Wharton', 20], ['Disasi', 5], ['Timber', 23], ['Pino', 10], ['Kamada', 18], ['Strand Larsen', 22]],
    eve: [['Pickford', 1], ["O'Brien", 15], ['Tarkowski', 6], ['Branthwaite', 4], ['Mykolenko', 16],
      ['Röhl', 34], ['Garner', 37], ['Armstrong', 45], ['George', 19], ['Dewsbury-Hall', 8], ['Barry', 11]],
    ful: [['Leno', 1], ['Tete', 2], ['Affengruber', 22], ['Bassey', 3], ['Sessegnon', 30],
      ['Bobb', 14], ['Berge', 16], ['Charles', 19], ['Iwobi', 17], ['King', 24], ['Muniz', 9]],
    // Leeds: 3'lü defans (3-5-2 sırası)
    lee: [['Trafford', 1], ['Bogle', 2], ['Justin', 24], ['Muharemović', 5], ['Gudmundsson', 3],
      ['Ampadu', 4], ['Elvedi', 30], ['Tanaka', 22], ['Okafor', 19], ['Longstaff', 8], ['Calvert-Lewin', 9]],
    liv: [['Alisson', 1], ['Frimpong', 30], ['Jacquet', 5], ['van Dijk', 4], ['Kerkez', 6],
      ['Barcola', 29], ['Szoboszlai', 8], ['Mac Allister', 10], ['Ngumoha', 73], ['Wirtz', 7], ['Isak', 9]],
    mci: [['Donnarumma', 1], ['Khusanov', 45], ['Dias', 3], ['Guéhi', 6], ['Gvardiol', 24],
      ['Ndiaye', 7], ['Anderson', 5], ['Fernández', 17], ['Doku', 11], ['Cherki', 10], ['Haaland', 9]],
    // Manchester United: güven düşük (Kasım'da hoca değişti)
    mun: [['Lammens', 1], ['Dalot', 2], ['Yoro', 15], ['Maguire', 5], ['Dorgu', 13],
      ['Amad', 16], ['Tielemans', 18], ['Mainoo', 37], ['Cunha', 10], ['Fernandes', 8], ['Mbeumo', 19]],
    new: [['Hornícek', 21], ['Livramento', 2], ['Thiaw', 12], ['Burn', 33], ['Hall', 3],
      ['Elanga', 19], ['Miley', 67], ['Ramsey', 41], ['Barnes', 11], ['Willock', 28], ['Osula', 10]],
    // Nottingham Forest: 3'lü defans (3-5-2 sırası)
    nfo: [['Sels', 26], ['Muñoz', 27], ['Cunha', 23], ['Murillo', 5], ['Williams', 3],
      ['Yates', 22], ['Milenković', 31], ['Schlager', 21], ['McAtee', 24], ['Gibbs-White', 10], ['Delap', 19]],
    sun: [['Roefs', 22], ['Meunier', 12], ['Mukiele', 20], ["O'Nien", 13], ['Reinildo', 17],
      ['Hume', 32], ['Ahoka', 29], ['Sadiki', 27], ['Talbi', 7], ['Le Fée', 28], ['Isidor', 18]],
    tot: [['Kinský', 31], ['Porro', 23], ['van Hecke', 6], ['Van de Ven', 37], ['Robertson', 3],
      ['Kudus', 20], ['Tonali', 16], ['Bentancur', 30], ['Marmoush', 22], ['Maddison', 10], ['Solanke', 19]],
    cov: [['Rushworth', 19], ['van Ewijk', 27], ['Thomas', 4], ['Pinnock', 2], ['Mfuni', 12],
      ['Sakamoto', 7], ['Torp', 29], ['Grimes', 6], ['Gboho', 34], ['Rudoni', 5], ['Awoniyi', 14]],
    // Ipswich: santrfor kesin değil (Maeda yazıldı)
    ips: [['Walton', 28], ['Ouattara', 42], ['Diop', 6], ["O'Shea", 26], ['Davis', 3],
      ['Fatawu', 7], ['Lukić', 23], ['Palacios', 25], ['Philogene', 11], ['Enciso', 10], ['Maeda', 38]],
    // Hull City: güven düşük (diziliş sık değişiyor)
    hul: [['Tzolakis', 19], ['Coyle', 2], ['Ajayi', 6], ['Mendy', 32], ['Stroud', 21],
      ['Belloumi', 10], ['Slater', 27], ['Iroegbunam', 42], ['Cho', 50], ['Crooks', 25], ['McBurnie', 9]],

    // ==================== LA LIGA 2026-27 (Kasım 2026 maç kadroları) ====================
    rma: [['Courtois', 1], ['Valverde', 8], ['Konaté', 16], ['Huijsen', 4], ['Cucurella', 17],
      ['Diomande', 25], ['Tchouaméni', 14], ['Arda Güler', 15], ['Vinícius Jr.', 7], ['Bellingham', 5], ['Mbappé', 10]],
    bar: [['Joan García', 1], ['Cancelo', 2], ['Cubarsí', 5], ['Eric García', 24], ['Gerard Martín', 18],
      ['Lamine Yamal', 10], ['De Jong', 21], ['Pedri', 8], ['Raphinha', 11], ['Fermín', 7], ['Adeyemi', 14]],
    atm: [['Oblak', 13], ['Llorente', 14], ['Pubill', 18], ['Hancko', 17], ['Grimaldo', 22],
      ['Giuliano', 20], ['Barrios', 8], ['Hjulmand', 23], ['Baena', 10], ['Lee Kang-in', 7], ['Julián Álvarez', 19]],
    ath: [['Unai Simón', 1], ['Rincón', 15], ['Paredes', 4], ['Laporte', 14], ['Yuri', 17],
      ['Berenguer', 7], ['Ruiz de Galarreta', 16], ['Gerenabarrena', 24], ['Nico Williams', 10], ['Sancet', 8], ['Iñaki Williams', 9]],
    rso: [['Remiro', 1], ['Aramburu', 2], ['Jon Martín', 6], ['Sarr', 19], ['Sergio Gómez', 17],
      ['Kubo', 14], ['Gorrotxategi', 4], ['Sučić', 24], ['Guedes', 11], ['Carlos Soler', 18], ['Óskarsson', 9]],
    bet: [['Vallés', 1], ['Bellerín', 2], ['Bartra', 5], ['Natan', 4], ['Firpo', 23],
      ['Antony', 7], ['Marc Roca', 21], ['Fornals', 8], ['Abde', 10], ['Isco', 22], ['Cucho Hernández', 9]],
    vil: [['Gulácsi', 25], ['Freeman', 3], ['Logan Costa', 2], ['Renato Veiga', 12], ['Carlos Romero', 20],
      ['Buchanan', 17], ['Gueye', 18], ['Maciá', 16], ['Oluwaseyi', 21], ['Moleiro', 10], ['Mikautadze', 9]],
    // Valencia: güven düşük (defans rotasyonu)
    val: [['Dimitrievski', 1], ['Arnau Martínez', 22], ['Copete', 3], ['Tárrega', 5], ['Gayà', 14],
      ['Raba', 19], ['Pepelu', 18], ['Guido Rodríguez', 2], ['Rioja', 11], ['Javi Guerra', 8], ['Sadiq', 6]],
    sev: [['Vlachodimos', 1], ['Juan Iglesias', 2], ['Kike Salas', 4], ['Castrín', 5], ['Suazo', 17],
      ['Félix Correia', 20], ['Agoumé', 6], ['Fofana', 24], ['Rubén Vargas', 11], ['Guridi', 18], ['Stassin', 19]],
    // Celta: 3'lü defans (3-5-2 sırası), güven düşük
    cel: [['Radu', 13], ['Javi Rueda', 17], ['Álvaro Núñez', 15], ['Marcos Alonso', 3], ['Javi Galán', 22],
      ['Moriba', 6], ['Cáceres', 21], ['Antañón', 28], ['Hugo Álvarez', 23], ['Williot', 19], ['Jutglà', 9]],
    osa: [['Sergio Herrera', 1], ['Rosier', 19], ['Herrando', 5], ['Boyomo', 22], ['Rico', 15],
      ['Dubasin', 21], ['Moncayola', 7], ['Moi Gómez', 16], ['Raúl Moro', 18], ['Aimar Oroz', 10], ['Budimir', 17]],
    ray: [['Audero', 25], ['Ratiu', 2], ['Lejeune', 24], ['Sadick', 15], ['Pedrosa', 17],
      ['De Frutos', 19], ['Unai López', 8], ['Ciss', 6], ['Álvaro García', 18], ['Isi Palazón', 7], ['Camello', 10]],
    // Getafe: güven düşük (yoğun rotasyon)
    get: [['Soria', 13], ['Andrés García', 21], ['Djené', 2], ['Zaid Romero', 24], ['Mojica', 22],
      ['Terrats', 11], ['Mario Martín', 6], ['Mangala', 23], ['Kiko', 17], ['Satriano', 10], ['Ünal', 19]],
    // Espanyol: 5'li defans (5-3-2 sırası)
    esp: [['Fortuño', 1], ['Alejandro Santiago', 36], ['El Hilali', 23], ['Riedel', 5], ['Hartman', 3],
      ['Pol Lozano', 10], ['Cabrera', 6], ['Bauzà', 26], ['Hinojo', 21], ['Pere Milla', 11], ['Roberto Fernández', 9]],
    // Alavés: 5'li defans (5-3-2 sırası)
    ala: [['Sivera', 1], ['Ángel Pérez', 7], ['Tenaglia', 14], ['Jonny Otto', 17], ['Rebbach', 21],
      ['Antonio Blanco', 8], ['Koski', 16], ['Pablo Ibáñez', 19], ['Denis Suárez', 4], ['Mariano', 9], ['Toni Martínez', 11]],
    elc: [['Dituro', 1], ['Sangaré', 2], ['Redondo', 5], ['Chust', 23], ['Revivo', 3],
      ['Cepeda', 21], ['Villar', 12], ['Morcillo', 47], ['Valera', 11], ['Martim Neto', 16], ['Fer Niño', 14]],
    lev: [['Ryan', 13], ['Nacho Pérez', 29], ['De La Fuente', 4], ['Mandi', 2], ['Marc Santos', 33],
      ['Víctor García', 17], ['Olasagasti', 8], ['Oriol Rey', 20], ['Thiago Fernández', 24], ['Requena', 6], ['Iván Romero', 9]],
    rac: [['Agirrezabala', 13], ['Mantilla', 2], ['Pablo Ramón', 5], ['Belocian', 24], ['Jorge Salinas', 17],
      ['Iker Luque', 19], ['Prati', 18], ['Iván Martín', 23], ['Iñigo Vicente', 10], ['Canales', 20], ['Zabiri', 21]],
    dep: [['Leo Román', 13], ['Altimira', 2], ['Loureiro', 15], ['José Giménez', 20], ['Quagliata', 12],
      ['Mella', 11], ['Soriano', 21], ['Amatucci', 16], ['Yeremay', 10], ['Luismi Cruz', 19], ['Nsongo', 32]],
    mal: [['Alfonso Herrero', 1], ['Puga', 3], ['Murillo', 16], ['Recio', 15], ['José Salinas', 12],
      ['Larrubia', 10], ['Izan Merino', 23], ['Dani Lorenzo', 22], ['Joaquín Muñoz', 11], ['Cajuste', 2], ['Adrián Niño', 21]],
  };

  // Teknik direktörler ve tercih ettikleri diziliş (Premier Lig ve La Liga, Aralık 2026)
  const COACHES = {
    ars: ['Mikel Arteta', '4-2-3-1'], avl: ['Unai Emery', '4-2-3-1'], bou: ['Marco Rose', '4-2-3-1'],
    bre: ['Keith Andrews', '4-2-3-1'], bha: ['Fabian Hürzeler', '4-2-3-1'], che: ['Xabi Alonso', '4-2-3-1'],
    cry: ['Pierre Sage', '3-5-2'], eve: ['David Moyes', '4-2-3-1'], ful: ['Álvaro Arbeloa', '4-2-3-1'],
    lee: ['Daniel Farke', '3-5-2'], liv: ['Andoni Iraola', '4-2-3-1'], mci: ['Enzo Maresca', '4-2-3-1'],
    mun: ['Mauricio Pochettino', '4-2-3-1'], new: ['Matthias Jaissle', '4-2-3-1'], nfo: ['Oliver Glasner', '3-5-2'],
    sun: ['Régis Le Bris', '4-2-3-1'], tot: ['Roberto De Zerbi', '4-2-3-1'], cov: ['Frank Lampard', '4-2-3-1'],
    ips: ["Gary O'Neil", '4-2-3-1'], hul: ['Sergej Jakirović', '4-2-3-1'],
    rma: ['José Mourinho', '4-2-3-1'], bar: ['Hansi Flick', '4-3-3'], atm: ['Diego Simeone', '4-4-2'],
    ath: ['Edin Terzić', '4-4-2'], rso: ['Pellegrino Matarazzo', '4-2-3-1'], bet: ['Manuel Pellegrini', '4-2-3-1'],
    vil: ['Íñigo Pérez', '4-2-3-1'], val: ['Javier Aguirre', '4-4-2'], sev: ['Luis García', '4-2-3-1'],
    cel: ['Claudio Giráldez', '3-5-2'], osa: ['Jagoba Arrasate', '4-2-3-1'], ray: ['Beñat San José', '4-2-3-1'],
    get: ['José Bordalás', '4-4-2'], esp: ['Eder Sarabia', '5-3-2'], ala: ['Quique Sánchez Flores', '5-3-2'],
    elc: ['Martín Anselmi', '4-3-3'], lev: ['Luís Castro', '4-3-3'], rac: ['José Alberto', '4-2-3-1'],
    dep: ['Antonio Hidalgo', '4-2-3-1'], mal: ['Juanfran Funes', '4-4-2'],
  };
  for (const lg of GOL.LEAGUES || []) for (const t of lg.teams) {
    const c = COACHES[t.id];
    if (c) { if (!t.coach) t.coach = c[0]; if (!t.formation) t.formation = c[1]; }
  }
})();
