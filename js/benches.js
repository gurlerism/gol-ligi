/*
 * GOL LİGİ — 2026-27 yedek kulübeleri (7 oyuncu: 1 kaleci, 2 defans, 2 orta saha, 2 forvet)
 * Kaynak: Ekim-Kasım 2026 maç kadroları ve kulüp kadro sayfaları (FotMob, bundesliga.com, LaLiga, Serie A maç sayfaları, Wikipedia).
 * Her satır: ['İsim', formaNumarası, 'GK' | 'DEF' | 'MID' | 'FWD']
 * İlk 11 ile çakışan isim/numara otomatik atlanır; eksik kalan mevki kurgusal oyuncuyla tamamlanır.
 */
(function () {
  'use strict';
  const GOL = (window.GOL = window.GOL || {});
  GOL.BENCH = {

    // ==================== SÜPER LIG ====================
    // Galatasaray — güven: yüksek
    gs: [["Günay",19,"GK"],["Singo",90,"DEF"],["Kaan Ayhan",23,"DEF"],["Sara",8,"MID"],["Gündoğan",20,"MID"],["Sané",10,"FWD"],["Deniz Gül",21,"FWD"]],
    // Fenerbahçe — güven: yüksek
    fb: [["Mert Günok",34,"GK"],["Aké",15,"DEF"],["Archie Brown",3,"DEF"],["Kanté",91,"MID"],["Mert Hakan",8,"MID"],["Kerem",7,"FWD"],["Nene",45,"FWD"]],
    // Beşiktaş — güven: orta
    bjk: [["Doğan",80,"GK"],["Ouattara",11,"DEF"],["Emirhan Topçu",53,"DEF"],["Kartal Yılmaz",8,"MID"],["Miretti",21,"MID"],["Černý",18,"FWD"],["Oh Hyeon-gyu",9,"FWD"]],
    // Trabzonspor — güven: orta
    ts: [["Ahmet Yıldırım",1,"GK"],["Nwaiwu",27,"DEF"],["Mustafa Eskihellaç",19,"DEF"],["Bouchouari",8,"MID"],["Malinovskyi",17,"MID"],["Franculino",9,"FWD"],["Umut Nayir",14,"FWD"]],
    // Başakşehir — güven: yüksek
    ibf: [["Volkan Babacan",1,"GK"],["Opoku",3,"DEF"],["Onur Bulut",6,"DEF"],["Višća",10,"MID"],["Berkay Özcan",19,"MID"],["Bertuğ Yıldırım",91,"FWD"],["Umut Bozok",17,"FWD"]],
    // Samsunspor — güven: orta
    sam: [["Okan Kocuk",1,"GK"],["Guarino",34,"DEF"],["Bedirhan Çetin",96,"DEF"],["Yalçın Kayan",20,"MID"],["Celil Yüksel",5,"MID"],["Tavşan",7,"FWD"],["Fatih Kaya",14,"FWD"]],
    // Göztepe — güven: orta
    goz: [["Gugeshashvili",25,"GK"],["Godói",3,"DEF"],["Ogün Bayrak",16,"DEF"],["Alex Matos",6,"MID"],["Anjorin",18,"MID"],["Janderson",39,"FWD"],["Armstrong",22,"FWD"]],
    // Eyüpspor — güven: orta
    eyp: [["Moldovan",31,"GK"],["El Yamiq",5,"DEF"],["Giordano",21,"DEF"],["Sabiri",10,"MID"],["Ndoye",14,"MID"],["Barası",9,"FWD"],["Michalak",77,"FWD"]],
    // Kasımpaşa — güven: orta
    ksm: [["Ali Yanar",25,"GK"],["Jessen",5,"DEF"],["Ömer Bayram",18,"DEF"],["Baldursson",16,"MID"],["Atakan Müjde",8,"MID"],["Güven Yalçın",50,"FWD"],["Diarra",11,"FWD"]],
    // Kocaelispor — güven: orta
    koc: [["Jovanović",1,"GK"],["Zoukrou",4,"DEF"],["Maglica",6,"DEF"],["Gulliksen",8,"MID"],["Tayfur Bingöl",75,"MID"],["Petković",9,"FWD"],["Gonçalo Sousa",11,"FWD"]],
    // Gençlerbirliği — güven: orta
    gb: [["Gökhan Akkan",23,"GK"],["Pedro Pereira",13,"DEF"],["Fıratcan Üzüm",88,"DEF"],["Salih Uçan",48,"MID"],["Rafael Luís",83,"MID"],["Koïta",20,"FWD"],["Orakpo",12,"FWD"]],
    // Alanyaspor — güven: düşük
    aln: [["Mahmut Can",1,"GK"],["Bilal Demirağ",44,"DEF"],["Fatih Aksoy",20,"DEF"],["Enes Keskin",8,"MID"],["Emre Demir",14,"MID"],["Ben Ali",9,"FWD"],["Elia",12,"FWD"]],
    // Konyaspor — güven: orta
    kon: [["Deniz Ertaş",1,"GK"],["Andzouana",17,"DEF"],["Arif Boşluk",3,"DEF"],["Bardhi",10,"MID"],["Jevtović",8,"MID"],["Mostafa Mohamed",42,"FWD"],["Emir Bars",45,"FWD"]],
    // Gaziantep FK — güven: orta
    gfk: [["Ataberk",35,"GK"],["Luis Pérez",2,"DEF"],["Sylla",21,"DEF"],["Bacuna",7,"MID"],["Gassama",17,"MID"],["Serdar Dursun",19,"FWD"],["Sontje Hansen",22,"FWD"]],
    // Çaykur Rizespor — güven: orta
    riz: [["Efe Doğan",97,"GK"],["Sagnan",93,"DEF"],["Tayyip Talha Sanuç",5,"DEF"],["Diakité",6,"MID"],["Varešanović",8,"MID"],["Borrelli",29,"FWD"],["Mihăilă",7,"FWD"]],
    // Erzurumspor FK — güven: düşük
    erz: [["Orbanić",31,"GK"],["Mustafa Yumlu",22,"DEF"],["Yakup Kırtay",3,"DEF"],["Sefa Akgün",8,"MID"],["Agyekum",77,"MID"],["Kerk",9,"FWD"],["Mustafa Fettahoğlu",99,"FWD"]],
    // Amedspor — güven: orta
    amd: [["Bozan",27,"GK"],["Gökhan Gül",18,"DEF"],["Miraç Acer",3,"DEF"],["Cem Üstündağ",6,"MID"],["Krasniqi",7,"MID"],["Ballet",10,"FWD"],["Khalil",74,"FWD"]],
    // Çorum FK — güven: orta
    cor: [["Erhan Erentürk",18,"GK"],["Penetra",5,"DEF"],["Serdar Saatçı",4,"DEF"],["Fredy",16,"MID"],["Karlsbakk",8,"MID"],["Moukoko",14,"FWD"],["Thiam",9,"FWD"]],

    // ==================== PREMIER LIG ====================
    // Arsenal — güven: yüksek
    ars: [["Kepa",13,"GK"],["Saliba",2,"DEF"],["White",4,"DEF"],["Zubimendi",36,"MID"],["Merino",23,"MID"],["Saka",7,"FWD"],["Gyökeres",14,"FWD"]],
    // Aston Villa — güven: orta
    avl: [["Bizot",40,"GK"],["Cash",2,"DEF"],["Mings",5,"DEF"],["Onana",24,"MID"],["Buendía",10,"MID"],["Garnacho",17,"FWD"],["Abraham",18,"FWD"]],
    // Bournemouth — güven: orta
    bou: [["Di Gregorio",20,"GK"],["Diakité",18,"DEF"],["Juanlu",24,"DEF"],["Scott",8,"MID"],["Adli",21,"MID"],["Kroupi",22,"FWD"],["Álvaro Rodríguez",30,"FWD"]],
    // Brentford — güven: orta
    bre: [["Valdimarsson",12,"GK"],["Collins",22,"DEF"],["Hickey",2,"DEF"],["Jensen",8,"MID"],["Yarmolyuk",6,"MID"],["Schade",7,"FWD"],["Wilson",13,"FWD"]],
    // Brighton — güven: orta
    bha: [["Steele",23,"GK"],["Struijk",4,"DEF"],["Wieffer",27,"DEF"],["Hinshelwood",8,"MID"],["O'Riley",33,"MID"],["Minteh",11,"FWD"],["Kostoulas",19,"FWD"]],
    // Chelsea — güven: orta
    che: [["Penders",39,"GK"],["James",24,"DEF"],["Gusto",27,"DEF"],["Barco",4,"MID"],["Henderson",14,"MID"],["João Pedro",9,"FWD"],["Estêvão",41,"FWD"]],
    // Crystal Palace — güven: yüksek
    cry: [["Benítez",44,"GK"],["Mingueza",30,"DEF"],["Tomiyasu",17,"DEF"],["Lerma",8,"MID"],["Hughes",19,"MID"],["Nketiah",9,"FWD"],["Mateta",14,"FWD"]],
    // Everton — güven: yüksek
    eve: [["Travers",12,"GK"],["Keane",5,"DEF"],["Maitland-Niles",2,"DEF"],["Hackney",30,"MID"],["Alcaraz",24,"MID"],["Johnson",22,"FWD"],["Grealish",10,"FWD"]],
    // Fulham — güven: yüksek
    ful: [["Lecomte",23,"GK"],["Castagne",21,"DEF"],["Robinson",33,"DEF"],["Palacios",8,"MID"],["Larsson",15,"MID"],["García",7,"FWD"],["Kevin",11,"FWD"]],
    // Leeds United — güven: orta
    lee: [["Zetterer",16,"GK"],["Rodon",6,"DEF"],["Bijol",15,"DEF"],["Stach",18,"MID"],["Aaronson",11,"MID"],["Wilson",10,"FWD"],["Nmecha",14,"FWD"]],
    // Liverpool — güven: yüksek
    liv: [["Mamardashvili",25,"GK"],["Gomez",2,"DEF"],["Bradley",12,"DEF"],["Gravenberch",38,"MID"],["Nyoni",42,"MID"],["Ekitike",22,"FWD"],["Gakpo",18,"FWD"]],
    // Manchester City — güven: orta
    mci: [["Rulli",28,"GK"],["Aït-Nouri",21,"DEF"],["Nunes",27,"DEF"],["O'Reilly",33,"MID"],["Kovačić",8,"MID"],["Semenyo",42,"FWD"],["Foden",47,"FWD"]],
    // Manchester United — güven: yüksek
    mun: [["Darlow",12,"GK"],["Martínez",6,"DEF"],["Shaw",23,"DEF"],["Mount",7,"MID"],["Santos",17,"MID"],["Zirkzee",11,"FWD"],["Šeško",30,"FWD"]],
    // Newcastle United — güven: orta
    new: [["Pope",1,"GK"],["Botman",4,"DEF"],["Dedić",37,"DEF"],["Joelinton",7,"MID"],["González",6,"MID"],["Wissa",9,"FWD"],["Murphy",23,"FWD"]],
    // Nottingham Forest — güven: orta
    nfo: [["John Victor",12,"GK"],["Aina",34,"DEF"],["Savona",37,"DEF"],["Domínguez",8,"MID"],["Sangaré",6,"MID"],["Wood",9,"FWD"],["Igor Jesus",11,"FWD"]],
    // Sunderland — güven: yüksek
    sun: [["Ellborg",31,"GK"],["Ballard",5,"DEF"],["Danso",4,"DEF"],["Xhaka",34,"MID"],["Rigg",11,"MID"],["Brobbey",9,"FWD"],["Angulo",10,"FWD"]],
    // Tottenham Hotspur — güven: düşük
    tot: [["Dúbravka",39,"GK"],["Udogie",13,"DEF"],["Davies",33,"DEF"],["Simons",7,"MID"],["Bergvall",15,"MID"],["Richarlison",9,"FWD"],["Kulusevski",21,"FWD"]],
    // Coventry City — güven: yüksek
    cov: [["Bentley",25,"GK"],["Dasilva",3,"DEF"],["Amenda",24,"DEF"],["Hamer",38,"MID"],["Onyeka",16,"MID"],["Thomas-Asante",23,"FWD"],["Cherif",49,"FWD"]],
    // Ipswich Town — güven: orta
    ips: [["Palmer",1,"GK"],["Kipré",4,"DEF"],["Greaves",24,"DEF"],["Matusiwa",5,"MID"],["Núñez",32,"MID"],["Flemming",9,"FWD"],["Mehmeti",33,"FWD"]],
    // Hull City — güven: orta
    hul: [["Butland",1,"GK"],["Hughes",4,"DEF"],["Giles",3,"DEF"],["Morita",5,"MID"],["Gyabi",24,"MID"],["Ansah",28,"FWD"],["Thomas",7,"FWD"]],

    // ==================== LA LIGA ====================
    // Real Madrid — güven: orta
    rma: [["Lunin",13,"GK"],["Asencio",2,"DEF"],["Rüdiger",22,"DEF"],["Camavinga",6,"MID"],["Bernardo Silva",20,"MID"],["Rodrygo",11,"FWD"],["Endrick",9,"FWD"]],
    // Barcelona — güven: orta
    bar: [["Szczęsny",13,"GK"],["Koundé",23,"DEF"],["Balde",3,"DEF"],["Olmo",20,"MID"],["Gavi",6,"MID"],["Gabriel Jesus",9,"FWD"],["Gordon",17,"FWD"]],
    // Atlético Madrid — güven: orta
    atm: [["Musso",1,"GK"],["Le Normand",24,"DEF"],["Romero",21,"DEF"],["Koke",6,"MID"],["Cardoso",5,"MID"],["Sørloth",9,"FWD"],["Lookman",11,"FWD"]],
    // Athletic Club — güven: orta
    ath: [["Padilla",13,"GK"],["Vivian",3,"DEF"],["Areso",12,"DEF"],["Jauregizar",18,"MID"],["Prados",6,"MID"],["Guruzeta",11,"FWD"],["Navarro",23,"FWD"]],
    // Real Sociedad — güven: orta
    rso: [["Marrero",13,"GK"],["Zubeldia",5,"DEF"],["Aihen Muñoz",3,"DEF"],["Turrientes",8,"MID"],["Yangel Herrera",21,"MID"],["Barrenetxea",7,"FWD"],["Ochieng",12,"FWD"]],
    // Real Betis — güven: orta
    bet: [["Conde",13,"GK"],["Diego Llorente",3,"DEF"],["Valentín Gómez",16,"DEF"],["Lo Celso",20,"MID"],["Fidalgo",15,"MID"],["Parrott",19,"FWD"],["Ruibal",24,"FWD"]],
    // Villarreal — güven: orta
    vil: [["Luiz Júnior",1,"GK"],["Foyth",8,"DEF"],["Sergi Cardona",23,"DEF"],["Comesaña",14,"MID"],["Saliba",24,"MID"],["Gerard Moreno",7,"FWD"],["Pépé",19,"FWD"]],
    // Valencia — güven: orta
    val: [["Rivero",13,"GK"],["Diakhaby",4,"DEF"],["Foulquier",20,"DEF"],["Elliott",10,"MID"],["Ugrinić",23,"MID"],["Hugo Duro",9,"FWD"],["Danjuma",7,"FWD"]],
    // Sevilla — güven: orta
    sev: [["Fran González",13,"GK"],["Carmona",22,"DEF"],["Marcão",23,"DEF"],["Kochorashvili",8,"MID"],["Peque",10,"MID"],["Isaac Romero",16,"FWD"],["Ejuke",21,"FWD"]],
    // Celta Vigo — güven: düşük
    cel: [["Bayındır",1,"GK"],["Starfelt",2,"DEF"],["Carreira",5,"DEF"],["Miguel Román",8,"MID"],["Febas",14,"MID"],["Aspas",10,"FWD"],["Borja Iglesias",7,"FWD"]],
    // Osasuna — güven: orta
    osa: [["Aitor Fernández",13,"GK"],["Catena",24,"DEF"],["Bretones",23,"DEF"],["Torró",6,"MID"],["Iker Muñoz",8,"MID"],["Raúl García",9,"FWD"],["Kike Barja",11,"FWD"]],
    // Rayo Vallecano — güven: orta
    ray: [["Batalla",13,"GK"],["Luiz Felipe",5,"DEF"],["Balliu",20,"DEF"],["Óscar Valentín",23,"MID"],["Pedro Díaz",4,"MID"],["Alemão",9,"FWD"],["Fran Pérez",21,"FWD"]],
    // Getafe — güven: orta
    get: [["Letáček",1,"GK"],["Abqar",5,"DEF"],["Carvajal",14,"DEF"],["Uche",18,"MID"],["Gudelj",8,"MID"],["Borja Mayoral",9,"FWD"],["Azón",20,"FWD"]],
    // Espanyol — güven: orta
    esp: [["Dmitrović",13,"GK"],["Gorosabel",2,"DEF"],["Unai Núñez",14,"DEF"],["Edu Expósito",8,"MID"],["Urko González",4,"MID"],["Puado",7,"FWD"],["Dolan",24,"FWD"]],
    // Alavés — güven: orta
    ala: [["Adrián Rodríguez",13,"GK"],["Garcés",5,"DEF"],["Valentini",2,"DEF"],["Guevara",6,"MID"],["Aleñá",10,"MID"],["Boyé",15,"FWD"],["Mañas",20,"FWD"]],
    // Elche — güven: orta
    elc: [["Iturbe",13,"GK"],["Bigas",6,"DEF"],["Bambo Diaby",4,"DEF"],["Aguado",8,"MID"],["Buonanotte",10,"MID"],["Tete Morente",20,"FWD"],["Ponce",9,"FWD"]],
    // Levante — güven: orta
    lev: [["Pablo Campos",1,"GK"],["Toljan",22,"DEF"],["Manu Sánchez",23,"DEF"],["Tape",16,"MID"],["Bardeli",18,"MID"],["Brugué",7,"FWD"],["Etta Eyong",21,"FWD"]],
    // Racing Santander — güven: orta
    rac: [["Eriksson",1,"GK"],["Manu Hernando",4,"DEF"],["Aarón Martín",3,"DEF"],["Sainz-Maza",6,"MID"],["André Almeida",8,"MID"],["Andrés Martín",11,"FWD"],["Arana",9,"FWD"]],
    // Deportivo La Coruña — güven: orta
    dep: [["Parreño",1,"GK"],["Ximo Navarro",23,"DEF"],["Barcia",5,"DEF"],["Villares",8,"MID"],["Casadó",6,"MID"],["Eddahchouri",9,"FWD"],["Aubameyang",7,"FWD"]],
    // Málaga — güven: orta
    mal: [["Carlos López",13,"GK"],["Galilea",4,"DEF"],["Álex Pastor",5,"DEF"],["Ramón Enríquez",6,"MID"],["Dotor",8,"MID"],["Chupete",9,"FWD"],["Jauregi",17,"FWD"]],

    // ==================== BUNDESLIGA ====================
    // Bayern München — güven: orta
    bay: [["Urbig",40,"GK"],["Kim",3,"DEF"],["Davies",19,"DEF"],["Laimer",27,"MID"],["Bischof",8,"MID"],["Gnabry",7,"FWD"],["Musiala",10,"FWD"]],
    // Borussia Dortmund — güven: orta
    bvb: [["Meyer",33,"GK"],["Bensebaini",5,"DEF"],["Ryerson",26,"DEF"],["Sabitzer",20,"MID"],["Can",23,"MID"],["Silva",21,"FWD"],["Nwaneri",18,"FWD"]],
    // Bayer Leverkusen — güven: orta
    b04: [["Blaswich",28,"GK"],["Badé",5,"DEF"],["Vázquez",17,"DEF"],["Andrich",8,"MID"],["Hofmann",7,"MID"],["Boniface",22,"FWD"],["Kofane",35,"FWD"]],
    // RB Leipzig — güven: düşük
    rbl: [["Zingerle",25,"GK"],["Klostermann",16,"DEF"],["Henrichs",39,"DEF"],["Seiwald",13,"MID"],["Baumgartner",14,"MID"],["Bakayoko",11,"FWD"],["Guiu",9,"FWD"]],
    // Eintracht Frankfurt — güven: düşük
    sge: [["Santos",40,"GK"],["Collins",34,"DEF"],["Kosugi",26,"DEF"],["Højlund",6,"MID"],["Uzun",42,"MID"],["Amaimouni-Echghouyab",29,"FWD"],["Ngankam",44,"FWD"]],
    // VfB Stuttgart — güven: orta
    vfb: [["Bredlow",1,"GK"],["Stergiou",20,"DEF"],["Assignon",22,"DEF"],["Stiller",6,"MID"],["Nartey",28,"MID"],["Führich",10,"FWD"],["Tomás",8,"FWD"]],
    // SC Freiburg — güven: orta
    scf: [["Müller",21,"GK"],["Günter",30,"DEF"],["Kübler",17,"DEF"],["Osterhage",6,"MID"],["Muslija",23,"MID"],["Höler",9,"FWD"],["Grifo",32,"FWD"]],
    // Mainz 05 — güven: orta
    m05: [["Schwolow",1,"GK"],["Bell",16,"DEF"],["da Costa",21,"DEF"],["Kohr",31,"MID"],["Lee",7,"MID"],["Tietz",9,"FWD"],["Hollerbach",17,"FWD"]],
    // Borussia M'gladbach — güven: orta
    bmg: [["Nicolas",1,"GK"],["Itakura",6,"DEF"],["Ullrich",26,"DEF"],["Stöger",7,"MID"],["Honorat",9,"MID"],["Kleindienst",11,"FWD"],["Kühn",19,"FWD"]],
    // Union Berlin — güven: orta
    fcu: [["Klaus",25,"GK"],["Trimmel",28,"DEF"],["Nsoki",34,"DEF"],["Khedira",8,"MID"],["Kemlein",6,"MID"],["Latte Lath",29,"FWD"],["Skarke",21,"FWD"]],
    // Werder Bremen — güven: orta
    svw: [["Kolke",25,"GK"],["Stark",4,"DEF"],["Agu",27,"DEF"],["Stage",6,"MID"],["Lynen",14,"MID"],["Grüll",17,"FWD"],["Topp",9,"FWD"]],
    // FC Augsburg — güven: orta
    fca: [["Labrović",22,"GK"],["Gouweleeuw",6,"DEF"],["Matsima",5,"DEF"],["Massengo",4,"MID"],["Kömür",10,"MID"],["Ribeiro",9,"FWD"],["Mounié",15,"FWD"]],
    // TSG Hoffenheim — güven: düşük
    tsg: [["Petersson",36,"GK"],["Hranáč",2,"DEF"],["Bernardo",13,"DEF"],["Wimmer",8,"MID"],["Lenz",32,"MID"],["Hložek",10,"FWD"],["Moerstedt",9,"FWD"]],
    // 1. FC Köln — güven: orta
    koe: [["Zieler",20,"GK"],["Hübers",4,"DEF"],["van den Berg",33,"DEF"],["Skhiri",6,"MID"],["Jóhannesson",8,"MID"],["Waldschmidt",7,"FWD"],["Ache",9,"FWD"]],
    // Hamburger SV — güven: orta
    hsv: [["Tangvik",12,"GK"],["Torunarigha",23,"DEF"],["Lemke",37,"DEF"],["Remberg",21,"MID"],["Sambi Lokonga",6,"MID"],["Poulsen",15,"FWD"],["Jatta",18,"FWD"]],
    // Schalke 04 — güven: orta
    s04: [["Müller",22,"GK"],["T. Becker",5,"DEF"],["Wöber",39,"DEF"],["Schallenberg",6,"MID"],["Bachmann",14,"MID"],["Sylla",9,"FWD"],["Hwang",7,"FWD"]],
    // SV Elversberg — güven: düşük
    elv: [["Lehmann",1,"GK"],["Le Joncour",3,"DEF"],["Sirch",26,"DEF"],["Condé",6,"MID"],["Darvich",10,"MID"],["Pfeiffer",16,"FWD"],["Zimmerschied",29,"FWD"]],
    // SC Paderborn — güven: orta
    scp: [["Schubert",1,"GK"],["Hoffmeier",33,"DEF"],["Sticker",3,"DEF"],["Götze",20,"MID"],["Klaas",26,"MID"],["Michel",11,"FWD"],["Pieringer",18,"FWD"]],

    // ==================== SERIE A ====================
    // Inter — güven: orta
    int: [["Provedel",49,"GK"],["Bastoni",95,"DEF"],["Spence",99,"DEF"],["Mkhitaryan",22,"MID"],["Zieliński",7,"MID"],["Pio Esposito",94,"FWD"],["Luis Henrique",11,"FWD"]],
    // Napoli — güven: orta
    nap: [["Contini",14,"GK"],["Rafa Marín",16,"DEF"],["Marianucci",35,"DEF"],["De Bruyne",11,"MID"],["Neres",7,"MID"],["Lucca",20,"FWD"],["Giovane",23,"FWD"]],
    // Juventus — güven: orta
    juv: [["Grabara",1,"GK"],["Kelly",6,"DEF"],["Cabal",32,"DEF"],["Locatelli",5,"MID"],["Thuram",19,"MID"],["Conceição",7,"FWD"],["Zhegrova",11,"FWD"]],
    // Milan — güven: orta
    mil: [["Terracciano",1,"GK"],["Pavlović",31,"DEF"],["Bartesaghi",33,"DEF"],["Jashari",30,"MID"],["Loftus-Cheek",8,"MID"],["Cisse",70,"FWD"],["Camarda",73,"FWD"]],
    // Atalanta — güven: yüksek
    ata: [["Sportiello",57,"GK"],["Kristensen",31,"DEF"],["Bellanova",16,"DEF"],["Pašalić",8,"MID"],["Elmas",99,"MID"],["Scamacca",9,"FWD"],["Sulemana",7,"FWD"]],
    // Roma — güven: yüksek
    rom: [["Gollini",95,"GK"],["Ghilardi",87,"DEF"],["Koulierakis",3,"DEF"],["De Roon",15,"MID"],["Pisilli",61,"MID"],["Dybala",21,"FWD"],["Castro",9,"FWD"]],
    // Bologna — güven: yüksek
    bol: [["Pessina",25,"GK"],["Vitík",41,"DEF"],["Heggem",14,"DEF"],["Moro",6,"MID"],["Amondarain",8,"MID"],["Orsolini",7,"FWD"],["Dovbyk",9,"FWD"]],
    // Fiorentina — güven: orta
    fio: [["Christensen",53,"GK"],["Viery",33,"DEF"],["Pongračić",5,"DEF"],["Brescianini",4,"MID"],["Atta",14,"MID"],["Pedro Gonçalves",28,"FWD"],["Beto",23,"FWD"]],
    // Lazio — güven: orta
    laz: [["Motta",40,"GK"],["Doekhi",5,"DEF"],["Marušić",77,"DEF"],["Rovella",6,"MID"],["Dele-Bashiru",7,"MID"],["Pinamonti",9,"FWD"],["Guðmundsson",80,"FWD"]],
    // Como — güven: orta
    com: [["Vigorito",22,"GK"],["Kempf",2,"DEF"],["Valle",3,"DEF"],["Ricci",21,"MID"],["Caqueret",8,"MID"],["Kean",90,"FWD"],["Jesús Rodríguez",17,"FWD"]],
    // Torino — güven: orta
    tor: [["Israel",81,"GK"],["Biraghi",3,"DEF"],["Patterson",2,"DEF"],["Fitz-Jim",28,"MID"],["Bragança",21,"MID"],["Zapata",91,"FWD"],["Aboukhlal",7,"FWD"]],
    // Udinese — güven: orta
    udi: [["Padelli",93,"GK"],["Palma",16,"DEF"],["Zanoli",59,"DEF"],["Piotrowski",24,"MID"],["Chakvetadze",30,"MID"],["Davis",9,"FWD"],["Bayo",15,"FWD"]],
    // Genoa — güven: orta
    gen: [["Stolz",99,"GK"],["Østigård",5,"DEF"],["Sabelli",20,"DEF"],["Frendrup",32,"MID"],["Sow",97,"MID"],["Vitinha",9,"FWD"],["El Shaarawy",92,"FWD"]],
    // Sassuolo — güven: orta
    sas: [["Turati",80,"GK"],["Candé",5,"DEF"],["Odenthal",26,"DEF"],["Bakola",50,"MID"],["Koné",90,"MID"],["Sebastiano Esposito",94,"FWD"],["Volpato",7,"FWD"]],
    // Cagliari — güven: yüksek
    cag: [["Radunović",23,"GK"],["Sugawara",28,"DEF"],["Idrissi",3,"DEF"],["Deiola",14,"MID"],["Fazzini",10,"MID"],["Nzola",18,"FWD"],["Kevin Carlos",9,"FWD"]],
    // Parma — güven: yüksek
    par: [["Corvi",40,"GK"],["Carboni",29,"DEF"],["Britschgi",27,"DEF"],["Bernabé",10,"MID"],["Sierro",4,"MID"],["Frigan",20,"FWD"],["Almqvist",11,"FWD"]],
    // Lecce — güven: orta
    lec: [["Bleve",1,"GK"],["Tiago Gabriel",44,"DEF"],["Ndaba",3,"DEF"],["Maleh",14,"MID"],["Kaba",77,"MID"],["Štulić",9,"FWD"],["Monteiro",99,"FWD"]],
    // Venezia — güven: orta
    ven: [["Montipò",96,"GK"],["Mazzocchi",70,"DEF"],["Schingtienne",3,"DEF"],["Bašić",26,"MID"],["Duncan",32,"MID"],["Lauberbach",29,"FWD"],["Adorante",9,"FWD"]],
    // Monza — güven: orta
    mon: [["Törnqvist",1,"GK"],["Lucchesi",3,"DEF"],["Antov",6,"DEF"],["Akinsanmiro",14,"MID"],["Touré",27,"MID"],["Ngonge",16,"FWD"],["Zeballos",22,"FWD"]],
    // Frosinone — güven: orta
    fro: [["Desplanches",91,"GK"],["Tchato",90,"DEF"],["Cittadini",2,"DEF"],["Grillitsch",27,"MID"],["Cichella",16,"MID"],["Bîrligea",11,"FWD"],["Raimondo",9,"FWD"]],

    // ==================== LIGUE 1 ====================
    // Paris Saint-Germain — güven: orta
    psg: [["Chevalier",30,"GK"],["Zabarnyi",6,"DEF"],["Nuno Mendes",25,"DEF"],["Dro",27,"MID"],["Ndjantou",47,"MID"],["Ferran Torres",9,"FWD"],["Akliouche",11,"FWD"]],
    // Olympique Marseille — güven: orta
    olm: [["Van Neck",40,"GK"],["Meïté",18,"DEF"],["Emerson",33,"DEF"],["Gomes",7,"MID"],["Kondogbia",19,"MID"],["Maupay",11,"FWD"],["Moumbagna",29,"FWD"]],
    // AS Monaco — güven: orta
    asm: [["Köhn",16,"GK"],["Nazinho",20,"DEF"],["Touré",49,"DEF"],["Coulibaly",28,"MID"],["Diop",37,"MID"],["Biereth",14,"FWD"],["Detourbet",7,"FWD"]],
    // LOSC Lille — güven: orta
    lil: [["Gill",12,"GK"],["Verdonk",24,"DEF"],["Cossier",26,"DEF"],["Kjærgaard",14,"MID"],["Önal",19,"MID"],["Giroud",9,"FWD"],["Bakwa",7,"FWD"]],
    // Olympique Lyonnais — güven: orta
    lyo: [["Descamps",40,"GK"],["Tagliafico",3,"DEF"],["Kluivert",21,"DEF"],["Nartey",99,"MID"],["Boudache",26,"MID"],["Openda",17,"FWD"],["Himbert",45,"FWD"]],
    // OGC Nice — güven: orta
    nic: [["Ponsot",60,"GK"],["Abdelmonem",5,"DEF"],["Abdi",2,"DEF"],["Sanson",8,"MID"],["Abdul Samed",99,"MID"],["Jansson",21,"FWD"],["N'Goumou",29,"FWD"]],
    // RC Lens — güven: orta
    len: [["Gurtner",1,"GK"],["Gradit",24,"DEF"],["Ganiou",25,"DEF"],["Titraoui",8,"MID"],["Bulatović",5,"MID"],["Ivanović",29,"FWD"],["Hazard",9,"FWD"]],
    // Stade Rennais — güven: orta
    ren: [["Lemaître",16,"GK"],["Frankowski",95,"DEF"],["Cresswell",4,"DEF"],["Thomasson",28,"MID"],["Blas",10,"MID"],["Mayenda",12,"FWD"],["Nordin",70,"FWD"]],
    // RC Strasbourg — güven: orta
    str: [["Piekutowski",12,"GK"],["Mitchell",4,"DEF"],["Antwi",16,"DEF"],["Oyedele",8,"MID"],["Reyna",10,"MID"],["Amo-Ameyaw",7,"FWD"],["Kellyman",26,"FWD"]],
    // Stade Brestois — güven: orta
    bst: [["Patouillet",30,"GK"],["Zogbé",20,"DEF"],["Bourgault",18,"DEF"],["Diambou",6,"MID"],["Boende",7,"MID"],["Baldé",17,"FWD"],["Versini",10,"FWD"]],
    // Toulouse FC — güven: orta
    tou: [["Niflore",60,"GK"],["Koumbassa",5,"DEF"],["Messali",22,"DEF"],["Dønnum",15,"MID"],["Schmidt",31,"MID"],["Hidalgo",9,"FWD"],["Vignolo",7,"FWD"]],
    // Paris FC — güven: orta
    pfc: [["Nkambadio",16,"GK"],["Mbow",5,"DEF"],["De Smet",28,"DEF"],["Zabi",8,"MID"],["Marchetti",4,"MID"],["Krasso",11,"FWD"],["Koleosho",15,"FWD"]],
    // AJ Auxerre — güven: orta
    aux: [["Diop",23,"GK"],["Akpa",92,"DEF"],["Makosso",15,"DEF"],["Piedfort",46,"MID"],["Namaso",10,"MID"],["Lascary",3,"FWD"],["Zossou",77,"FWD"]],
    // Angers SCO — güven: orta
    ang: [["Sacko",50,"GK"],["Biumla",24,"DEF"],["Louër",20,"DEF"],["Mouton",6,"MID"],["Bouffandeau",37,"MID"],["El Ouazzani",19,"FWD"],["Allevinah",18,"FWD"]],
    // Le Havre AC — güven: orta
    lha: [["Gallon",93,"GK"],["Sasso",23,"DEF"],["Koffi",27,"DEF"],["Ndiaye",14,"MID"],["Nakamura",30,"MID"],["Tincrès",19,"FWD"],["Fofana",38,"FWD"]],
    // FC Lorient — güven: düşük
    lor: [["Leroy",1,"GK"],["Mendy",5,"DEF"],["Le Bris",11,"DEF"],["Mbamba",72,"MID"],["Bernardeau",33,"MID"],["Tosin",15,"FWD"],["Jensen",10,"FWD"]],
    // ES Troyes AC — güven: orta
    tro: [["Boucher",1,"GK"],["Diaz",4,"DEF"],["Titi",44,"DEF"],["Phliponeau",26,"MID"],["Gomis",11,"MID"],["Ripart",20,"FWD"],["Nkada",23,"FWD"]],
    // Le Mans FC — güven: orta
    lms: [["Hatfout",1,"GK"],["Torrente",16,"DEF"],["Boissé",15,"DEF"],["Lauray",8,"MID"],["Vercruysse",10,"MID"],["Diallo",13,"FWD"],["Colas",28,"FWD"]],
  };
})();
