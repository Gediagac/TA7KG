// sinav.js — Sınav Çalışma sayfası
// data/sorular.json içindeki her soru şöyle:
// { "kategori": "İşletme", "soru": "...", "siklar": ["...", "...", "...", "..."], "cevap": 1 }
// cevap: 0 = A, 1 = B, 2 = C, 3 = D

// ----- Sayfadaki elemanlar -----
const baslangicEkrani = document.getElementById("baslangic-ekrani");
const soruEkrani = document.getElementById("soru-ekrani");
const sonucEkrani = document.getElementById("sonuc-ekrani");

const konuSecimi = document.getElementById("konu-secimi");
const adetAlani = document.getElementById("adet-alani");
const adetSecimi = document.getElementById("adet-secimi");
const enIyiPuan = document.getElementById("en-iyi-puan");
const yuklemeDurumu = document.getElementById("yukleme-durumu");
const baslaBtn = document.getElementById("basla-btn");
const bankaBilgisi = document.getElementById("banka-bilgisi");

const soruSayaci = document.getElementById("soru-sayaci");
const skorMetni = document.getElementById("skor-metni");
const ilerlemeCubugu = document.getElementById("ilerleme-cubugu");
const soruKategori = document.getElementById("soru-kategori");
const soruMetni = document.getElementById("soru-metni");
const siklarKutusu = document.getElementById("siklar");
const geriBildirim = document.getElementById("geri-bildirim");
const sonrakiBtn = document.getElementById("sonraki-btn");
const bitirBtn = document.getElementById("bitir-btn");

const sonucBaslik = document.getElementById("sonuc-baslik");
const sonucPuan = document.getElementById("sonuc-puan");
const sonucAciklama = document.getElementById("sonuc-aciklama");
const tekrarBtn = document.getElementById("tekrar-btn");
const yanlislarKutusu = document.getElementById("yanlislar-kutusu");
const yanlisListesi = document.getElementById("yanlis-listesi");

// ----- Sınavın durumu -----
let tumSorular = [];    // JSON'dan gelen bütün sorular
let sinavSorulari = []; // bu sınavda sorulacaklar
let siradaki = 0;       // kaçıncı sorudayız
let dogru = 0;
let yanlis = 0;
let yanlislar = [];
let denemeMi = false;

const HARFLER = ["A", "B", "C", "D"];

// ----- Yardımcı fonksiyonlar -----

// Diziyi karıştırır (orijinal diziyi bozmamak için kopyasını alır)
function karistir(dizi) {
  const kopya = [...dizi];
  for (let i = kopya.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [kopya[i], kopya[j]] = [kopya[j], kopya[i]];
  }
  return kopya;
}

// Üç ekrandan sadece birini göster
function ekranGoster(ekran) {
  baslangicEkrani.hidden = ekran !== baslangicEkrani;
  soruEkrani.hidden = ekran !== soruEkrani;
  sonucEkrani.hidden = ekran !== sonucEkrani;
  window.scrollTo(0, 0);
}

function enIyiPuaniGoster() {
  const kayitli = localStorage.getItem("enIyiDenemePuani");
  if (kayitli) {
    enIyiPuan.textContent = "En iyi deneme puanın: " + kayitli;
  } else {
    enIyiPuan.textContent = "Henüz deneme sınavı çözmedin.";
  }
}

// ----- Sınavı başlat -----
function sinaviBaslat() {
  const konu = konuSecimi.value;
  denemeMi = konu === "deneme";

  if (denemeMi) {
    sinavSorulari = karistir(tumSorular).slice(0, 50);
  } else {
    // Seçilen konuya göre filtrele
    const konununSorulari = tumSorular.filter(function (soru) {
      return soru.kategori === konu;
    });
    sinavSorulari = karistir(konununSorulari).slice(0, Number(adetSecimi.value));
  }

  siradaki = 0;
  dogru = 0;
  yanlis = 0;
  yanlislar = [];

  ekranGoster(soruEkrani);
  soruyuGoster();
}

// ----- Soruyu ekrana bas -----
function soruyuGoster() {
  const soru = sinavSorulari[siradaki];

  soruSayaci.textContent = "Soru " + (siradaki + 1) + " / " + sinavSorulari.length;
  skorMetni.textContent = "Doğru: " + dogru + " · Yanlış: " + yanlis;
  ilerlemeCubugu.style.width = (siradaki / sinavSorulari.length) * 100 + "%";
  soruKategori.textContent = soru.kategori;
  soruMetni.textContent = soru.soru;

  geriBildirim.textContent = "";
  geriBildirim.className = "geri-bildirim";
  sonrakiBtn.disabled = true;
  if (siradaki === sinavSorulari.length - 1) {
    sonrakiBtn.textContent = "Sonucu Gör";
  } else {
    sonrakiBtn.textContent = "Sonraki Soru";
  }

  // Şık butonlarını oluştur
  siklarKutusu.textContent = "";
  soru.siklar.forEach(function (sikMetni, index) {
    const buton = document.createElement("button");
    buton.type = "button";
    buton.className = "sik";
    buton.textContent = HARFLER[index] + ") " + sikMetni;

    buton.addEventListener("click", function () {
      cevapla(index);
    });
    siklarKutusu.appendChild(buton);
  });
}

// ----- Cevap kontrolü -----
function cevapla(secilen) {
  const soru = sinavSorulari[siradaki];
  const butonlar = siklarKutusu.querySelectorAll(".sik");

  // Aynı soruya iki kez cevap verilmesin
  butonlar.forEach(function (buton) {
    buton.disabled = true;
  });

  // Doğru şık her zaman yeşil olur
  butonlar[soru.cevap].classList.add("dogru");

  if (secilen === soru.cevap) {
    dogru++;
    geriBildirim.textContent = "Doğru! 👍";
    geriBildirim.classList.add("basarili");
  } else {
    yanlis++;
    butonlar[secilen].classList.add("yanlis");
    geriBildirim.textContent = "Yanlış. Doğru cevap: " + HARFLER[soru.cevap];
    geriBildirim.classList.add("hatali");
    yanlislar.push(soru);
  }

  skorMetni.textContent = "Doğru: " + dogru + " · Yanlış: " + yanlis;
  sonrakiBtn.disabled = false;
}

function sonrakiSoru() {
  siradaki++;
  if (siradaki < sinavSorulari.length) {
    soruyuGoster();
  } else {
    sonucuGoster();
  }
}

// ----- Sonuç -----
function sonucuGoster() {
  const toplam = sinavSorulari.length;
  const puan = Math.round((dogru / toplam) * 100); // 100 üzerinden

  if (puan >= 75) {
    sonucBaslik.textContent = "Tebrikler, A sınıfı seviyesindesin!";
  } else if (puan >= 60) {
    sonucBaslik.textContent = "B sınıfı seviyesindesin.";
  } else {
    sonucBaslik.textContent = "Biraz daha çalışmalısın.";
  }
  sonucPuan.textContent = puan + " puan";
  sonucAciklama.textContent = toplam + " sorudan " + dogru + " doğru, " + yanlis + " yanlış.";

  // Deneme sınavıysa en iyi puanı kaydet
  if (denemeMi) {
    const eski = Number(localStorage.getItem("enIyiDenemePuani")) || 0;
    if (puan > eski) {
      localStorage.setItem("enIyiDenemePuani", puan);
    }
  }

  // Yanlış yapılan soruları listele
  yanlisListesi.textContent = "";
  yanlislarKutusu.hidden = yanlislar.length === 0;
  for (const soru of yanlislar) {
    const li = document.createElement("li");

    const soruP = document.createElement("p");
    soruP.textContent = soru.soru;

    const cevapP = document.createElement("p");
    cevapP.className = "basarili";
    cevapP.textContent = "Doğru cevap: " + HARFLER[soru.cevap] + ") " + soru.siklar[soru.cevap];

    li.appendChild(soruP);
    li.appendChild(cevapP);
    yanlisListesi.appendChild(li);
  }

  ekranGoster(sonucEkrani);
}

// ----- Olaylar -----

// Deneme sınavı hep 50 soru, o yüzden adet seçimini gizle
konuSecimi.addEventListener("change", function () {
  adetAlani.hidden = konuSecimi.value === "deneme";
});

baslaBtn.addEventListener("click", sinaviBaslat);
sonrakiBtn.addEventListener("click", sonrakiSoru);

bitirBtn.addEventListener("click", function () {
  if (dogru + yanlis === 0) {
    ekranGoster(baslangicEkrani);
    return;
  }
  // O ana kadar cevaplanan sorularla sonucu göster
  sinavSorulari = sinavSorulari.slice(0, dogru + yanlis);
  sonucuGoster();
});

tekrarBtn.addEventListener("click", function () {
  enIyiPuaniGoster();
  ekranGoster(baslangicEkrani);
});

// ----- Soruları yükle -----
async function sorulariYukle() {
  try {
    const cevap = await fetch("data/sorular.json");
    tumSorular = await cevap.json();

    yuklemeDurumu.hidden = true;
    baslaBtn.disabled = false;
    bankaBilgisi.textContent = "Soru bankasında " + tumSorular.length + " soru var.";
  } catch (hata) {
    yuklemeDurumu.textContent = "Sorular yüklenemedi. Siteyi Live Server ile aç.";
  }
}

enIyiPuaniGoster();
sorulariYukle();
