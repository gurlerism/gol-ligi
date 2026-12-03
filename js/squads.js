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

    // ==================== SERIE A 2026-27 (Ekim-Kasım 2026 kadroları) ====================
    // 3'lü defans oynayanlarda sıra 3-5-2 dizilişine göredir
    int: [['Martínez', 1], ['Diouf', 17], ['Bisseck', 31], ['Carlos Augusto', 30], ['Dimarco', 32],
      ['Barella', 23], ['Akanji', 25], ['Çalhanoğlu', 20], ['Sučić', 8], ['Thuram', 9], ['Lautaro', 10]],
    // Napoli: güven düşük (Allegri dizilişi sık değiştiriyor)
    nap: [['Milinković-Savić', 32], ['Spinazzola', 37], ['Beukema', 31], ['Rrahmani', 13], ['Olivera', 17],
      ['Politano', 21], ['Anguissa', 99], ['Gilmour', 6], ['Lang', 70], ['McTominay', 8], ['Højlund', 19]],
    ata: [['Carnesecchi', 29], ['Zappacosta', 77], ['Scalvini', 42], ['Kolašinac', 23], ['Bernasconi', 47],
      ['Zalewski', 59], ['Kessié', 19], ['Éderson', 13], ['Rowe', 11], ['De Ketelaere', 17], ['Krstović', 90]],
    juv: [['Vicario', 25], ['Çelik', 2], ['Kalulu', 15], ['Lucumí', 26], ['Cambiaso', 20],
      ['McKennie', 22], ['Bremer', 3], ['Koopmeiners', 8], ['Sarr', 29], ['Woltemade', 27], ['Kolo Muani', 9]],
    rom: [['Svilar', 99], ['Molina', 20], ['Mancini', 23], ['Hermoso', 22], ['Wesley', 43],
      ['Koné', 17], ['Ndicka', 5], ['Cristante', 4], ['Mora', 86], ['Soulé', 18], ['Malen', 14]],
    fio: [['De Gea', 43], ['Jiménez', 20], ['Dragusin', 3], ['Ranieri', 6], ['João Mário', 17],
      ['Mastantuono', 30], ['Ndour', 27], ['Fagioli', 44], ['Njie', 25], ['Oulai', 42], ['Pellegrino', 32]],
    laz: [['Mandas', 35], ['Floriani Mussolini', 15], ['Provstgaard', 25], ['Leite', 2], ['Pedraza', 23],
      ['Isaksen', 11], ['Frattesi', 16], ['Belahyane', 21], ['Zaccagni', 10], ['Taylor', 24], ['Noslin', 14]],
    // Milan: güven düşük (dizilişi oturmamış)
    mil: [['Maignan', 16], ['Gila', 34], ['De Winter', 5], ['Tomori', 23], ['Diawara', 13],
      ['Moreira', 22], ['Musah', 80], ['Modrić', 14], ['Pulisic', 11], ['Rabiot', 12], ['Gonçalo Ramos', 9]],
    bol: [['Skorupski', 1], ['Zortea', 20], ['Darmian', 36], ['Theate', 3], ['Miranda', 33],
      ['Pobega', 4], ['Casale', 16], ['Ferguson', 19], ['Cambiaghi', 28], ['Bernardeschi', 10], ['Odgaard', 21]],
    com: [['Butez', 1], ['Couto', 27], ['Ramón', 4], ['Chalobah', 99], ['Kaiki', 16],
      ['Da Cunha', 7], ['Perrone', 5], ['Milla', 6], ['Baturina', 20], ['Nico Paz', 10], ['Douvikas', 9]],
    tor: [['Perri', 20], ['Belghali', 45], ['Comuzzo', 15], ['Coco', 23], ['Cacciamani', 77],
      ['Mandragora', 8], ['Ismajli', 44], ['Casadei', 22], ['Vlašić', 10], ['Adams', 19], ['Simeone', 18]],
    udi: [['Okoye', 40], ['Vojvoda', 23], ['Abankwah', 14], ['Solet', 28], ['Kamara', 11],
      ['Zarraga', 6], ['Kabasele', 27], ['Karlström', 8], ['Lovrić', 4], ['Ekkelenkamp', 32], ['Zaniolo', 10]],
    gen: [['Bijlow', 1], ['Ehizibue', 3], ['Marcandalli', 27], ['Vásquez', 22], ['Mitaj', 2],
      ['Traorè', 25], ['Otoa', 34], ['Wiafe', 71], ['Ellertsson', 77], ['Messias', 10], ['Osmajić', 18]],
    cag: [['Caprile', 1], ['Fadera', 39], ['Zé Pedro', 2], ['Rodríguez', 15], ['Obert', 33],
      ['Adopo', 8], ['Kofler', 22], ['Romano', 4], ['Winks', 6], ['Maldini', 70], ['Mendy', 31]],
    // Lecce: güven düşük (yoğun rotasyon)
    lec: [['Falcone', 30], ['Veiga', 17], ['Gaspar', 4], ['Siebert', 5], ['Gallo', 25],
      ['N\'Dri', 11], ['Coulibaly', 29], ['Ngom', 79], ['Fatah', 7], ['Berisha', 10], ['Geubbels', 69]],
    par: [['Daffara', 30], ['Cremaschi', 8], ['Delprato', 15], ['Ndiaye', 3], ['Valeri', 14],
      ['Keita', 16], ['Troilo', 37], ['Nicolussi Caviglia', 41], ['Fabbian', 80], ['Elphege', 23], ['Touré', 19]],
    sas: [['Muric', 49], ['Walukiewicz', 6], ['Idzes', 21], ['Ćaleta-Car', 15], ['Doig', 3],
      ['Berardi', 10], ['Matić', 18], ['Sulemana', 55], ['Laurienté', 45], ['Thorstvedt', 42], ['Bowie', 9]],
    ven: [['Stanković', 1], ['Hainaut', 18], ['Halhal', 25], ['Juan Jesus', 15], ['Haps', 5],
      ['Kike Pérez', 71], ['Moreno', 2], ['Busio', 6], ['Sohm', 19], ['Yeboah', 10], ['Akor Adams', 45]],
    fro: [['Palmisani', 22], ['Oyono', 20], ['Calvani', 3], ['Monterisi', 30], ['Bracaglia', 79],
      ['Ghedjemis', 7], ['Calò', 14], ['Masini', 73], ['Kvernadze', 17], ['Schmid', 10], ['Bobček', 89]],
    mon: [['Thiam', 20], ['Birindelli', 19], ['Kouadio', 60], ['Carboni', 44], ['Mangas', 7],
      ['Colombo', 21], ['Goglichidze', 2], ['Pessina', 32], ['Robinson', 46], ['Mota', 47], ['Varela', 9]],

    // ==================== BUNDESLIGA 2026-27 (Kasım 2026 kadroları) ====================
    // Bayern: sağlıklı ilk 11 (Aralık 2026'da Neuer, Kane, Musiala sakat)
    bay: [['Neuer', 1], ['Stanišić', 44], ['Upamecano', 2], ['Tah', 4], ['Brown', 11],
      ['Olise', 17], ['Kimmich', 6], ['Pavlović', 45], ['Díaz', 14], ['Karl', 42], ['Kane', 9]],
    bvb: [['Kobel', 1], ['Anton', 3], ['Gadou', 22], ['Schlotterbeck', 4], ['Svensson', 24],
      ['Karetsas', 19], ['Nmecha', 8], ['Veerman', 25], ['Beier', 14], ['Bellingham', 7], ['Guirassy', 9]],
    b04: [['Flekken', 1], ['Quansah', 4], ['Tapsoba', 12], ['Medina', 2], ['Gutiérrez', 3],
      ['Tella', 23], ['Fernández', 6], ['García', 24], ['Moreira', 9], ['Maza', 30], ['Schick', 14]],
    rbl: [['Vandevoordt', 26], ['Baku', 17], ['Orbán', 4], ['Lukeba', 23], ['Raum', 22],
      ['Gruda', 10], ['Banzuzi', 6], ['El Aynaoui', 21], ['Nusa', 7], ['Nkunku', 28], ['Rômulo', 40]],
    sge: [['Atubolu', 1], ['Knauff', 7], ['Koch', 4], ['Brassier', 3], ['Baum', 2],
      ['Dōan', 20], ['Onyedika', 25], ['Götze', 27], ['Chaïbi', 8], ['Burkardt', 9], ['Ebnoutalib', 11]],
    vfb: [['Seimen', 41], ['Leweling', 18], ['Jaquez', 14], ['Hendriks', 3], ['Mittelstädt', 7],
      ['Karazor', 16], ['Chabot', 24], ['Prömel', 21], ['El Khannouss', 11], ['Demirović', 9], ['Undav', 26]],
    scf: [['Backhaus', 1], ['Treu', 29], ['Lienhart', 3], ['Ginter', 28], ['Makengo', 33],
      ['Beste', 19], ['Eggestein', 8], ['Engelhardt', 16], ['Scherhant', 7], ['Suzuki', 14], ['Matanović', 31]],
    // Mainz: güven düşük (mevkiler tahmini)
    m05: [['Zentner', 27], ['Widmer', 30], ['Gruber', 3], ['Potulski', 48], ['Caci', 19],
      ['Sano', 6], ['Posch', 4], ['Amiri', 10], ['Nebel', 8], ['Königsdörffer', 11], ['Becker', 23]],
    bmg: [['Batz', 33], ['Hack', 25], ['Scally', 29], ['Chiarodia', 2], ['Castrop', 17],
      ['Neuhaus', 10], ['Diks', 4], ['Sander', 16], ['Mohya', 36], ['Uno', 47], ['Machino', 18]],
    fcu: [['Rønnow', 1], ['Haberer', 19], ['Querfeld', 14], ['Friedrich', 5], ['Köhn', 17],
      ['Jeong', 11], ['Aebischer', 20], ['Schäfer', 13], ['Imeri', 30], ['Burke', 7], ['Ilić', 23]],
    svw: [['Hein', 1], ['Arthur', 13], ['Pieper', 5], ['Friedl', 32], ['Deman', 2],
      ['Dinkçi', 18], ['Reis', 15], ['Regeer', 44], ['Njinmah', 11], ['Chuki', 20], ['Füllkrug', 10]],
    fca: [['Dahmen', 1], ['Wolf', 27], ['Bah', 35], ['Brackelmann', 2], ['Behrens', 16],
      ['Fellhauer', 19], ['Keitel', 14], ['Rieder', 32], ['Claude-Maurice', 20], ['Kade', 30], ['Gregoritsch', 11]],
    tsg: [['Baumann', 1], ['Coufal', 34], ['Kabak', 5], ['Machida', 28], ['Rots', 39],
      ['Asllani', 11], ['Avdullahu', 7], ['Burger', 18], ['Prass', 22], ['Kramarić', 27], ['Lemperle', 19]],
    koe: [['Schwäbe', 1], ['Sebulonsen', 28], ['Schmied', 2], ['Krauß', 5], ['Sosa', 3],
      ['Okon-Engstler', 23], ['Simpson-Pusey', 22], ['Maina', 37], ['Moore', 47], ['El Mala', 10], ['Bülter', 30]],
    // HSV: güven düşük (mevkiler tahmini)
    hsv: [['Heuer Fernandes', 1], ['El Ouahdi', 7], ['Omari', 17], ['Muheim', 28], ['Møller Wolfe', 3],
      ['Capaldo', 24], ['Bornauw', 33], ['Adeline', 5], ['Grønbæk', 11], ['Røssing-Lelesiit', 38], ['Daka', 27]],
    s04: [['Karius', 1], ['Dina Ebimbe', 29], ['Katić', 25], ['Kuruçay', 4], ['Becker', 33],
      ['Adamu', 20], ['Ljubičić', 21], ['El-Faouzi', 23], ['Karaman', 19], ['Aouchiche', 24], ['Džeko', 10]],
    elv: [['Kristof', 20], ['Gyamerah', 30], ['Pinckert', 19], ['Rohr', 31], ['Günther', 21],
      ['Petkov', 25], ['Keidel', 43], ['Poręba', 8], ['Krattenmacher', 7], ['Onyeka', 40], ['Mokwa', 42]],
    scp: [['Noll', 15], ['Curda', 17], ['ter Horst', 21], ['Hansen', 22], ['Obermair', 23],
      ['Castañeda', 5], ['Scheller', 25], ['Baack', 6], ['Müller', 2], ['Vidović', 40], ['Marino', 30]],

    // ==================== LIGUE 1 2026-27 (Ekim-Kasım 2026 kadroları) ====================
    // PSG: Kvaratskhelia ve Doué sezonu kapattı (çapraz bağ)
    psg: [['Safonov', 39], ['Hakimi', 2], ['Marquinhos', 5], ['Pacho', 51], ['Hernández', 21],
      ['Mayulu', 24], ['Vitinha', 17], ['João Neves', 87], ['Godts', 22], ['Zaïre-Emery', 33], ['Dembélé', 10]],
    olm: [['De Lange', 1], ['Weah', 22], ['Egan-Riley', 4], ['Aguerd', 21], ['Ulisses Garcia', 25],
      ['Harit', 77], ['Højbjerg', 23], ['Nnadi', 6], ['Paixão', 14], ['Abdelli', 8], ['Gouiri', 9]],
    asm: [['Hrádecký', 1], ['Vanderson', 2], ['Teze', 4], ['Sané', 72], ['Mawissa', 13],
      ['Zakaria', 6], ['Dier', 15], ['Camara', 8], ['Abline', 11], ['Minamino', 18], ['Balogun', 9]],
    nic: [['Diouf', 23], ['Clauss', 92], ['Seidu', 36], ['Mandza', 35], ['Nkounkou', 27],
      ['Boudaoui', 6], ['Ndayishimiye', 55], ['Witsel', 28], ['Diop', 10], ['Amoura', 9], ['Wahi', 11]],
    lil: [['Özer', 1], ['Goffi', 38], ['Ngoy', 3], ['Alexsandro', 4], ['Perraud', 15],
      ['E. Mbappé', 8], ['Bentaleb', 6], ['André', 21], ['Diaoune', 35], ['Mukau', 17], ['Haraldsson', 10]],
    lyo: [['Greif', 1], ['Athekame', 13], ['Bacher', 20], ['Niakhaté', 19], ['Abner', 16],
      ['Nuamah', 7], ['Tessmann', 6], ['Bidstrup', 2], ['Nakamura', 11], ['Tolisso', 8], ['Merah', 18]],
    // Strasbourg ve Lens: güven düşük (Kasım'da hoca değişti)
    str: [['Jørgensen', 1], ['Høgsberg', 24], ['Doukouré', 6], ['Coulibaly', 31], ['Del Blanco', 15],
      ['Yassine', 80], ['El Mourabet', 29], ['Essugo', 14], ['Godo', 20], ['Nanasi', 11], ['Harder', 40]],
    len: [['Risser', 40], ['Abdulhamid', 23], ['Todibo', 20], ['Chávez', 13], ['Udol', 14],
      ['Cuisance', 27], ['Baidoo', 6], ['Haidara', 21], ['Mesloub', 38], ['Thauvin', 10], ['Sima', 19]],
    bst: [['Selvik', 1], ['Lala', 70], ['Tousart', 29], ['Lloris', 4], ['Locko', 2],
      ['Edjouma', 11], ['Chotard', 13], ['Magnetti', 8], ['Mboup', 9], ['Doumbia', 23], ['Ajorque', 19]],
    tou: [['Restes', 16], ['Diallo', 94], ['McKenzie', 3], ['Nicolaisen', 2], ['Tapé', 12],
      ['Jørgensen', 8], ['Cásseres', 23], ['Sigur', 14], ['Oppong', 11], ['Russell-Rowe', 13], ['Tengstedt', 20]],
    aux: [['Nardi', 1], ['Senaya', 29], ['Tuanzebe', 4], ['Siwe', 13], ['Oppegård', 22],
      ['Ahamada', 8], ['Diomandé', 20], ['Ekwah', 17], ['Danois', 5], ['Faivre', 21], ['Archer', 9]],
    // Rennes: güven düşük (27 Kasım'da hoca değişti, geçici hoca)
    ren: [['Samba', 30], ['Nagida', 18], ['Aït Boudlal', 48], ['Rouault', 24], ['Merlin', 26],
      ['Dia', 22], ['Rongier', 21], ['Camara', 45], ['Al Tamari', 11], ['Szymański', 17], ['Lepaul', 9]],
    ang: [['Lopes', 1], ['Arcus', 2], ['Camara', 4], ['Rao-Lisoa', 27], ['Kalulu', 17],
      ['Belkhdim', 14], ['Lefort', 21], ['van den Boomen', 8], ['Belkebla', 93], ['Sbaï', 10], ['Peter', 9]],
    // Le Havre: güven düşük (12 Kasım'da yeni hoca)
    lha: [['Bodart', 16], ['Jelert', 12], ['Seko', 15], ['Touba', 5], ['Ouziad', 20],
      ['Dongopandji', 33], ['Richardson', 7], ['Mwanga', 6], ['Samatta', 25], ['Mizuta', 17], ['Maja', 9]],
    lor: [['Mvogo', 38], ['Sylla', 20], ['Adjei', 32], ['Obaretin', 55], ['Kouassi', 43],
      ['Cadiou', 8], ['Talbi', 3], ['Avom', 62], ['Makengo', 17], ['Faye', 19], ['Koné', 42]],
    pfc: [['Trapp', 1], ['Traoré', 14], ['Chergui', 31], ['Coppola', 42], ['Otávio', 6],
      ['Kebbal', 10], ['Lopez', 20], ['Lees-Melou', 33], ['Simon', 27], ['Pagis', 7], ['Sinayoko', 9]],
    tro: [['Konaté', 40], ['Maronnier', 2], ['Monfray', 6], ['Boura', 14], ['Ouzenadji', 3],
      ['Ifnaou', 10], ['Karim', 29], ['Diop', 8], ['Diawara', 7], ['Mille', 17], ['Le Douaron', 9]],
    lms: [['Kocik', 98], ['Bretelle', 29], ['Bamba', 26], ['Voyer', 5], ['Calodat', 22],
      ['Traoré', 23], ['Yohou', 17], ['Buadés', 18], ['Rabillard', 9], ['Gueye', 25], ['Mafouta', 14]],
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
    // Serie A
    int: ['Cristian Chivu', '3-5-2'], nap: ['Massimiliano Allegri', '4-3-3'], ata: ['Maurizio Sarri', '4-2-3-1'],
    juv: ['Luciano Spalletti', '3-5-2'], rom: ['Gian Piero Gasperini', '3-5-2'], fio: ['Paolo Vanoli', '4-3-3'],
    laz: ['Gennaro Gattuso', '4-3-3'], mil: ['Ruben Amorim', '4-3-3'], bol: ['Raffaele Palladino', '3-5-2'],
    com: ['Cesc Fàbregas', '4-2-3-1'], tor: ['Ignazio Abate', '3-5-2'], udi: ['Paolo Zanetti', '3-5-2'],
    gen: ['Daniele De Rossi', '3-5-2'], cag: ['Fabio Pisacane', '3-5-2'], lec: ['Eusebio Di Francesco', '4-3-3'],
    par: ['Alberto Gilardino', '3-5-2'], sas: ["Roberto D'Aversa", '4-3-3'], ven: ['Davide Nicola', '3-5-2'],
    fro: ['Massimiliano Alvini', '4-2-3-1'], mon: ['Ivan Jurić', '3-5-2'],
    // Bundesliga
    bay: ['Vincent Kompany', '4-2-3-1'], bvb: ['Niko Kovač', '4-3-3'], b04: ['Carles Martínez Novell', '4-2-3-1'],
    rbl: ['Martín Demichelis', '4-2-3-1'], sge: ['Adi Hütter', '4-4-2'], vfb: ['Sebastian Hoeneß', '3-5-2'],
    scf: ['Julian Schuster', '4-2-3-1'], m05: ['Urs Fischer', '3-5-2'], bmg: ['Alexander Blessin', '3-5-2'],
    fcu: ['Jess Thorup', '4-4-2'], svw: ['Daniel Thioune', '4-2-3-1'], fca: ['Manuel Baum', '3-5-2'],
    tsg: ['Christian Ilzer', '4-2-3-1'], koe: ['René Wagner', '3-5-2'], hsv: ['Merlin Polzin', '3-5-2'],
    s04: ['Miron Muslić', '4-2-3-1'], elv: ['Vincent Wagner', '4-2-3-1'], scp: ['Ralf Kettemann', '3-5-2'],
    // Ligue 1
    psg: ['Luis Enrique', '4-3-3'], olm: ['Bruno Génésio', '4-2-3-1'], asm: ['Filipe Luís', '3-5-2'],
    nic: ['Olivier Pantaloni', '3-5-2'], lil: ['Davide Ancelotti', '4-3-3'], lyo: ['Carlos Vicens', '4-3-3'],
    str: ['Vítor Matos', '4-2-3-1'], len: ['Didier Digard', '3-5-2'], bst: ['Julien Lachuer', '4-2-3-1'],
    tou: ['Jens Berthel Askou', '4-4-2'], aux: ['Will Still', '3-5-2'], ren: ['Sébastien Tambouret (geçici)', '4-2-3-1'],
    ang: ['Stéphane Gilli', '5-3-2'], lha: ['Valérien Ismaël', '4-4-2'], lor: ['Alexandre Dujeux', '3-5-2'],
    pfc: ['Liam Rosenior', '4-2-3-1'], tro: ['Stéphane Dumont', '4-3-3'], lms: ['Patrick Videira', '3-5-2'],
  };
  for (const lg of GOL.LEAGUES || []) for (const t of lg.teams) {
    const c = COACHES[t.id];
    if (c) { if (!t.coach) t.coach = c[0]; if (!t.formation) t.formation = c[1]; }
  }
})();
