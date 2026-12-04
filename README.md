# ⚽ Gol Ligi

Çocuklar ve gençler için basit görünümlü ama profesyonel hissiyatlı bir futbol oyunu.
Türkiye Süper Ligi ile başlar; yapı diğer ligleri eklemeye hazırdır.

📖 Oyuncular için ayrıntılı rehber: [KULLANIM-KILAVUZU.md](KULLANIM-KILAVUZU.md)

## Nasıl çalıştırılır?

- **En kolay yol:** `index.html` dosyasına çift tıklayın. Oyun tarayıcıda açılır.
- **Online oyun, telefon ve diğer cihazlar için:** sunucuyla açın (aşağıya bakın): `npm install` sonra `npm start`.

## Başka bilgisayarlarda ve telefonda açmak

### A) Aynı Wi-Fi (evde, okulda) — hemen
1. Bu bilgisayarda `gol-ligi` klasöründe `npm start` çalıştırın (pencere açık kalmalı).
2. Aynı Wi-Fi'daki telefon/tablet/bilgisayarın tarayıcısına **oyunun ana menüsünde yazan adresi** girin (ör. `http://192.168.1.6:8080`).
   Wi-Fi veya modem değişince bu adres değişir; menüde her zaman güncel adres görünür.
3. Telefonda tarayıcı menüsünden **"Ana ekrana ekle"** deyin: oyun uygulama gibi tam ekran açılır.
- Bilgisayar kapanınca veya `npm start` penceresi kapanınca oyun diğer cihazlarda açılmaz.
- Açılmazsa: Windows Güvenlik Duvarı'nda Node.js'e "Özel/Genel ağ" izni verildiğinden emin olun.

### B) İnternette, her yerden — kalıcı adres (ücretsiz)
**Canlı site: https://gol-ligi.onrender.com** (GitHub: `gurlerism/gol-ligi`, Render otomatik yayın açık:
GitHub'a gönderilen her değişiklik birkaç dakikada siteye yansır.)

Render.com ile oyun ve online sunucu tek adreste yayınlanır (ör. `https://gol-ligi.onrender.com`):
1. [github.com](https://github.com) hesabı açın, yeni bir **private** depo oluşturun ve `gol-ligi` klasörünün içeriğini yükleyin
   (`node_modules` klasörü hariç; GitHub sitesinde "Add file → Upload files" ile sürükle-bırak yeterli).
2. [render.com](https://render.com) hesabı açın (GitHub ile giriş), **New → Blueprint** deyin ve depoyu seçin.
   Klasördeki `render.yaml` her şeyi otomatik ayarlar.
3. Birkaç dakika sonra verilen adresi herkes bilgisayarda veya telefonda açabilir; online maçlar da bu adreste çalışır.
- Ücretsiz planda sunucu 15 dakika kullanılmazsa uyur; ilk açılış ~30-50 saniye sürebilir.
- Oyunda gerçek kulüp/futbolcu isimleri var: adresi herkese açık paylaşmadan önce lisans durumunu düşünün.

## Online oyun (arkadaşınla)

Online oyun için küçük bir Node.js sunucusu dahildir (`server/server.js`). Sunucu hem oyunu yayınlar hem de odaları yönetir.

```
npm install
npm start
```

- Bilgisayarda: `http://localhost:8080`
- **Aynı Wi-Fi'daki** telefon/tabletler: sunucunun ekrana yazdığı adres (ör. `http://192.168.1.20:8080`)
- **Uzaktaki arkadaşlar** için sunucuyu internete koymanız gerekir (Render, Railway, Fly.io, bir VPS vb.;
  `npm start` komutunu çalıştırmaları ve `PORT` değişkenini vermeleri yeterli). Sonra herkes o adresi açar.
- Mobil uygulamada (Capacitor) oyun dosyadan açıldığı için `js/net.js` içindeki `DEFAULT_SERVER` değerine
  sunucu adresini yazın (ör. `wss://golligi.ornek.com`). Menüdeki "Sunucu ayarı" ile de değiştirilebilir.

Nasıl çalışır: Odayı kuran oyuncunun cihazı maçı hesaplar, saniyede 30 kez durumu arkadaşına yollar;
katılan oyuncu sadece tuşlarını yollar. Sunucu yalnızca iki oyuncu arasında mesaj aktarır, kayıt tutmaz.

## Özellikler

- 11'e 11 maç, kamera topu takip eder, mini harita
- 6 lig, 114 takım (2026-27): Süper Lig (18), Premier Lig (20), La Liga (20), Bundesliga (18), Serie A (20), Ligue 1 (18).
  Gerçek ilk 11'ler, forma numaraları ve teknik direktörler (`js/squads.js`, `js/data.js`; Aralık 2026 itibarıyla)
- Teknik Direktör ekranı: 5 diziliş, oyun anlayışı, pres, defans çizgisi, pas stili, genişlik, 7 hazır taktik; maç içinde değiştirilebilir (`js/tactics.js`)
- Online 1'e 1 (oda kodu ile), rövanş
- Pas, şut (basılı tut = güç, yön = köşeye nişan), tek vuruş, kafa vuruşu, top kapma, koşma
- **Kaleci kurtarışları:** şut hızı, açısı, mesafesi ve kaleci gücüne göre tutar, çeler ya da kaçırır
- **Ofsayt:** pas anındaki konuma göre gerçek kurala uygun; sahada ofsayt çizgisi gösterilir
- Taç, korner, kale vuruşu, direk/üst direk, devre arası ve taraf değiştirme
- 3 zorluk seviyesi, 2/4/6 dakikalık maçlar
- **Hızlı Maç** ve **Sezon Modu** (fikstür, diğer maçların simülasyonu, puan tablosu, kayıt)
- Klavye, oyun kolu ve dokunmatik (sanal joystick + butonlar) desteği
- Sesler kodla üretilir; harici dosya, internet veya kütüphane gerekmez

## Dosya yapısı

```
gol-ligi/
├── index.html        Ekran iskeleti
├── css/style.css     Tasarım (menüler, HUD, dokunmatik butonlar)
├── js/data.js        Ligler, takımlar, teknik direktörler  ← yeni lig buraya eklenir
├── js/squads.js      İlk 11'ler ve forma numaraları  ← her sezon/ara transferde güncellenir
├── js/benches.js     Yedek kulübeleri (7 oyuncu)
├── js/tactics.js     Dizilişler ve taktik seçenekleri
├── js/engine.js      Maç motoru: fizik, yapay zeka, kaleci, ofsayt, çizim
├── js/input.js       Klavye / gamepad / dokunmatik
├── js/net.js         Online bağlantı
├── server/server.js  Online oyun sunucusu (Node.js)
├── js/audio.js       Ses efektleri
├── js/ui.js          Menüler, sezon modu, sonuç ekranı
├── manifest.json     PWA (ana ekrana ekleme)
├── sw.js             Çevrimdışı önbellek
└── icon.svg          Uygulama ikonu
```

## Yeni lig eklemek

`js/data.js` içinde ilgili ligin `teams` dizisini doldurup `available: true` yapın:

```js
T('ars', 'Arsenal', 'ARS', '#EF0107', '#FFFFFF', 'trim', 84, 83, 82, 81),
```

Lig ve takım sayısı serbesttir (takım sayısı çift olmalı, fikstür otomatik oluşur).

## Play Store ve App Store'a taşıma

Oyun saf HTML/CSS/JavaScript olduğu için [Capacitor](https://capacitorjs.com) ile doğrudan mobil uygulamaya sarılabilir:

```
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android @capacitor/ios
npx cap init "Gol Ligi" com.ornek.golligi --web-dir .
npx cap add android
npx cap add ios          # macOS + Xcode gerekir
npx cap sync
npx cap open android     # Android Studio'da imzalı AAB üretip Play Console'a yükleyin
```

Mağaza öncesi yapılacaklar:
- 512×512 ve 1024×1024 PNG ikon, ekran görüntüleri, gizlilik politikası
- Çocuklara yönelik uygulama kuralları (Google "Families" politikası, Apple "Kids" kategorisi): reklam/veri toplama yok — bu oyun hiçbir veri toplamaz, kayıtlar yalnızca cihazda tutulur
- Uygulamayı yatay (landscape) moda kilitleyin

## ⚠️ Lisans uyarısı (mağazaya çıkmadan önce önemli)

Kulüp adları ve renkler tescilli markalardır. Oyun resmi arma kullanmaz, ancak **mağazada
yayınlamadan önce** ya TFF / kulüplerden lisans alınmalı ya da takım adları değiştirilmelidir
(ör. "İstanbul Sarı-Kırmızı"). Adlar sadece `js/data.js` içinden değiştirilebilir; oyunun geri kalanı etkilenmez.
