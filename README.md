# TA7KG — Amatör Telsizcilik Sitesi

**Hazırlayan:** Kerem Gediağaç (TA7KG) · Öğrenci no: 251401001  
Recep Tayyip Erdoğan Üniversitesi, Bilgisayar Mühendisliği

- **Canlı site:** https://gediagac.github.io/TA7KG/  <!-- TODO: GitHub Pages açılınca kontrol et -->
- **GitHub deposu:** https://github.com/Gediagac/TA7KG

CEN303 Web Mobil Programlama final projesi. HTML, CSS ve JavaScript ile yazıldı; tek dış kütüphane, Projelerim sayfasındaki harita için kullanılan Leaflet.

## Amaç

Amatör telsizciliği tanıtmak, lisans sürecini anlatmak, sınava hazırlanan adaylara soru çalışma imkânı sunmak ve TA7KG istasyonunun çalışmalarını sergilemek.

## Sayfalar

- **index.html** — Ana sayfa: amatör telsizcilik nedir, nasıl telsizci olunur, "Ben Kimim?". Sağ sütunda Q kodu kartı, canlı bant durumu (NOAA Kp indeksi) ve TA7IHZ son 10 QSO listesi.
- **rehber.html** — Lisans rehberi: KEGM sınav ve belge alma adımları, A/B/C sınıfı belge karşılaştırması.
- **sinav.html** — Sınav çalışma: konuya göre soru seçme, 50 soruluk deneme sınavı, en iyi puanın kaydı.
- **videolar.html** — Sekmelere ayrılmış YouTube videoları (kanalım, TC7C contestleri, QSO kayıtları).
- **projelerim.html** — Yer aldığım projeler: Karagöl Rölesi (kapsadığı illerin haritasıyla), dağcılar için taşınabilir cross-band sistem, LoRa/Meshtastic ile akıllı ev kontrolü, APRS.
- **iletisim.html** — Doğrulamalı iletişim formu.

Tüm sayfalarda ortak: mobil menü, koyu/açık tema ve Q kodu kartı (`js/main.js`).

## Gereksinimler

| Gereksinim | Nerede |
|---|---|
| CSS değişkenleri | css/style.css, 2. satır (`:root`) |
| Flexbox | css/style.css, 51. satır (header) |
| Grid | css/style.css, 148. satır (`.kartlar`) |
| Medya sorguları | css/style.css, 240. satır (600px) ve 247. satır (900px) |
| Mobil menü | css/style.css, 80. satır (`nav.acik`) + js/main.js, 8. satır |
| Transition | css/style.css, 119. satır (`.btn`) |
| :hover / :focus | css/style.css, 122. satır (`.btn:hover`) ve 211. satır (`input:focus`) |
| 3 farklı olay | click (js/main.js, 8), change (js/sinav.js, 219), submit (js/iletisim.js, 6) |
| createElement | js/main.js, 53. satır (Q kodu kartı); js/qso.js, 49; js/videolar.js, 25 |
| Filtreleme | js/sinav.js, 85. satır (konuya göre sorular); js/videolar.js, 20. satır (sekmeye göre videolar) |
| classList | js/main.js, 9. ve 19. satır |
| fetch + async/await | js/anasayfa.js, 9 (NOAA API); js/sinav.js, 244 (sorular.json); js/qso.js, 74 (ADIF log) |
| Yükleniyor / hata durumu | js/anasayfa.js, js/sinav.js ve js/qso.js (try/catch) |
| localStorage | js/main.js, 23. satır (tema tercihi); js/sinav.js, 191. satır (en iyi puan) |
| preventDefault | js/iletisim.js, 7. satır |
| Güvenli kodlama | Kullanıcı girdisi ve dış veri sadece `textContent` ile yazılıyor, `innerHTML` kullanılmıyor |
| Erişilebilirlik | Görünür klavye odağı (css/style.css, 703), menü butonunda `aria-expanded`, canlı alanlarda `aria-live` |

## Kullanılan API ve kütüphaneler

- **NOAA Planetary K-index** — https://services.swpc.noaa.gov/json/planetary_k_index_1m.json (ücretsiz, anahtarsız). Ana sayfadaki bant durumu.
- **Leaflet 1.9.4** (CDN) ve **OpenStreetMap** altlık haritası — sadece projelerim.html'deki Karagöl kapsama haritası (`js/projeler.js`).
- **Google Fonts** — Manrope ve Space Grotesk.

## Veri dosyaları

- `data/sorular.json` — Sınav çalışma soru bankası.
- `data/TA7IHZ.adi` — TA7IHZ çağrı işaretiyle yapılan QSO'lar (ADIF biçimi).

### QSO listesini güncelleme

HRDLog kayıt defteri ziyaretçilere kapalı ve başka sitelerin veriyi okumasına izin vermiyor, bu yüzden liste bir dosyadan okunur:

1. HRDLog'a giriş yap, TA7IHZ kayıt defterini **ADIF** olarak dışa aktar (ya da `data/TA7IHZ.adi` dosyasına aynı biçimde yeni satır ekle).
2. Dosyayı `data/TA7IHZ.adi` adıyla kaydet.
3. `js/qso.js` dosyayı okur, en yeni 10 QSO'yu listeler (çağrı, bant, mod, tarih ve UTC saat). Dosya yoksa "QSO kaydı henüz eklenmedi." yazar.


## Karagöl Rölesi kaynakları

- [TRAC — Karagöl Dağına VHF Röle Kuruldu (2022)](https://trac.org.tr/tr/blog/haberler/karagol-dagina-vhf-role-kuruldu-641): konum, kurulum ve frekanslar.
- [DHA / CNN Türk — Karagöl acil afet rölesinin bakımı (2023)](https://www.cnnturk.com/yerel-haberler/ordu/kabaduz/karla-kapli-karagol-yaylasidaki-acil-afet-rolesinin-bakimi-yapildi-2003710): haberleşme sağlanan iller.

## Çalıştırma

VS Code'da **Live Server** eklentisi ile index.html'i aç. Dosyayı çift tıklayarak açarsan tarayıcı `fetch` ile yerel dosyaları okuyamaz; sınav soruları ve QSO listesi yüklenmez.

## Ekran Görüntüleri

### Ana sayfa
Sağ sütunda Q kodu kartı, canlı bant durumu ve TA7IHZ son QSO listesi.

![Ana sayfa: Ben Kimim bölümü ve sağ sütunda Q kodu kartı, bant durumu, son QSO'lar](img/ekran-goruntuleri/anasayfa.png)

### Sınav Çalışma
Soru, şıklar, ilerleme çubuğu ve doğru/yanlış sayacı.

![Sınav çalışma ekranı: 50 soruluk denemeden bir teknik soru](img/ekran-goruntuleri/sinav-calisma.png)

### Projelerim: Karagöl Rölesi kapsama haritası
Rölenin konumu, haberleşme sağlanan 13 il ve Trabzon tandem linki.

![Karagöl Rölesi kapsama haritası ve haberleşme sağlanan iller listesi](img/ekran-goruntuleri/projelerim-karagol-haritasi.webp)

### Rehber (koyu tema)
Tema tercihi localStorage'da saklanır.

![Koyu temada lisans rehberi sayfası](img/ekran-goruntuleri/rehber-koyu-tema.png)

### Telefon görünümü
Menü hamburger butonuna dönüşür; sağ sütun içeriğin altına iner. Haritada il adları noktaya dokununca görünür.

<p>
  <img src="img/ekran-goruntuleri/anasayfa-telefon.png" alt="Telefonda ana sayfa: hamburger menü, başlık ve Ben Kimim bölümü" width="300">
  <img src="img/ekran-goruntuleri/projelerim-telefon.png" alt="Telefonda Karagöl kapsama haritası ve haberleşme sağlanan iller listesi" width="300">
</p>

## Yapay Zekâ Kullanımı

Başlangıç iskeleti Claude ile oluşturuldu. Projelerim sayfasındaki Karagöl haritası yapıldı. Sonraki aşamada Claude ile içeriklerin yazım hataları yerleşimleri ve anomalileri düzeltildi. Sınav sistemi oluşturldu

İçerik bilgileri (hakkımdaki bilgiler, çalışmalarım, projelerim ve QSO kayıtları) bana aittir; yapay zekânın ürettiği metin ve kodları okuyup kontrol ettim.
