// =========================================================
// script.js — Bütün sayfalarda yüklenen ortak dosya
// Her bölüm, sayfasında ilgili eleman varsa çalışır (if kontrolü).
//  1) Koyu tema        → tüm sayfalar
//  2) Mobil menü       → tüm sayfalar
//  3) Q kodu flashcard → lisans.html
//  4) Kp indeksi (API) → index.html
//  5) Band planı       → band-role.html
//  6) İletişim formu   → iletisim.html
// =========================================================

// ---------- 1) KOYU TEMA ----------
const temaBtn = document.getElementById("temaBtn");

function temayiUygula(koyuMu) {
  document.body.classList.toggle("koyu", koyuMu);
  temaBtn.textContent = koyuMu ? "Açık Tema" : "Koyu Tema";
}

// Sayfa açılınca kayıtlı tercihi uygula
temayiUygula(localStorage.getItem("tema") === "koyu");

temaBtn.addEventListener("click", function () {
  const koyuMu = !document.body.classList.contains("koyu");
  temayiUygula(koyuMu);
  localStorage.setItem("tema", koyuMu ? "koyu" : "acik");
});

// ---------- 2) MOBİL MENÜ ----------
const menuBtn = document.getElementById("menuBtn");
const anaMenu = document.getElementById("anaMenu");

menuBtn.addEventListener("click", function () {
  const acikMi = anaMenu.classList.toggle("acik");
  menuBtn.setAttribute("aria-expanded", acikMi);
});

// Ortak veri dosyasını okuyan yardımcı fonksiyon (Q kodları, bantlar)
async function veriyiGetir() {
  const cevap = await fetch("data/data.json");
  if (!cevap.ok) {
    throw new Error("HTTP " + cevap.status);
  }
  return cevap.json();
}

// ---------- 3) Q KODU FLASHCARD (lisans.html) ----------
const qKart = document.getElementById("qKart");

if (qKart) {
  const qDurum = document.getElementById("qDurum");
  const qSayac = document.getElementById("qSayac");
  const qEtiket = document.getElementById("qEtiket");
  const qKod = document.getElementById("qKod");
  const qMetin = document.getElementById("qMetin");
  const qIpucu = document.getElementById("qIpucu");
  const qCevirBtn = document.getElementById("qCevirBtn");
  const qYenileBtn = document.getElementById("qYenileBtn");

  let qKodlari = [];
  let aktifIndex = 0;
  let gorulen = 0;

  function kartiGoster(index) {
    const kod = qKodlari[index];
    qKart.classList.remove("cevrildi");
    qEtiket.textContent = "Q Kodu";
    qKod.textContent = kod.kod;
    qMetin.textContent = "";
    qIpucu.hidden = false;
    gorulen++;
    qSayac.textContent = gorulen + " / " + qKodlari.length;
  }

  function kartiCevir() {
    const cevrildiMi = qKart.classList.toggle("cevrildi");
    qEtiket.textContent = cevrildiMi ? "Anlamı" : "Q Kodu";
    qMetin.textContent = cevrildiMi ? qKodlari[aktifIndex].anlam : "";
    qIpucu.hidden = cevrildiMi;
  }

  function yeniKart() {
    // Aynı kod art arda gelmesin
    let yeniIndex;
    do {
      yeniIndex = Math.floor(Math.random() * qKodlari.length);
    } while (yeniIndex === aktifIndex && qKodlari.length > 1);
    aktifIndex = yeniIndex;
    kartiGoster(aktifIndex);
  }

  qKart.addEventListener("click", kartiCevir);
  qCevirBtn.addEventListener("click", kartiCevir);
  qYenileBtn.addEventListener("click", yeniKart);

  veriyiGetir()
    .then(function (veri) {
      qKodlari = veri.qKodlari;
      qDurum.hidden = true;
      qKart.hidden = false;
      yeniKart();
    })
    .catch(function () {
      qDurum.textContent = "Q kodları yüklenemedi. Siteyi Live Server ile açın.";
      qDurum.classList.add("hatali");
    });
}

// ---------- 4) KP İNDEKSİ (index.html) ----------
const kpKutusu = document.getElementById("kpKutusu");

if (kpKutusu) {
  const kpYenileBtn = document.getElementById("kpYenileBtn");

  async function kpGetir() {
    kpKutusu.textContent = "Yükleniyor...";
    kpKutusu.className = "durum-kutusu";

    try {
      const cevap = await fetch("https://services.swpc.noaa.gov/json/planetary_k_index_1m.json");
      if (!cevap.ok) {
        throw new Error("HTTP " + cevap.status);
      }
      const veri = await cevap.json();
      const kp = veri[veri.length - 1].kp_index; // son eleman en güncel ölçüm

      let yorum;
      if (kp < 3) {
        yorum = "Sakin — HF bantları için iyi koşullar.";
        kpKutusu.classList.add("basarili");
      } else if (kp < 5) {
        yorum = "Orta seviye hareketlilik.";
      } else {
        yorum = "Jeomanyetik fırtına — HF bantları zayıf olabilir.";
        kpKutusu.classList.add("hatali");
      }
      kpKutusu.textContent = "Kp " + kp + " · " + yorum;
    } catch (hata) {
      kpKutusu.textContent = "Veri alınamadı. İnternet bağlantınızı kontrol edin.";
      kpKutusu.classList.add("hatali");
    }
  }

  kpYenileBtn.addEventListener("click", kpGetir);
  kpGetir();
}

// ---------- 5) BAND PLANI (band-role.html) ----------
const bandTablosu = document.getElementById("bandTablosu");

if (bandTablosu) {
  const bandArama = document.getElementById("bandArama");
  const bandTuru = document.getElementById("bandTuru");
  const bandDurum = document.getElementById("bandDurum");
  const roleListesi = document.getElementById("roleListesi");
  let bantlar = [];

  function satirOlustur(degerler) {
    const tr = document.createElement("tr");
    for (const deger of degerler) {
      const td = document.createElement("td");
      td.textContent = deger;
      tr.appendChild(td);
    }
    return tr;
  }

  function bantlariFiltrele() {
    const aranan = bandArama.value.toLowerCase();
    const tur = bandTuru.value;

    const sonuc = bantlar.filter(function (bant) {
      const turUyuyor = tur === "hepsi" || bant.tur === tur;
      const metin = (bant.ad + " " + bant.aralik + " " + bant.sinif).toLowerCase();
      return turUyuyor && metin.includes(aranan);
    });

    bandTablosu.textContent = "";
    for (const bant of sonuc) {
      bandTablosu.appendChild(satirOlustur([bant.ad, bant.aralik, bant.tur, bant.sinif]));
    }
    bandDurum.textContent = sonuc.length === 0 ? "Eşleşen band yok." : sonuc.length + " band gösteriliyor.";
  }

  function roleleriGoster(roleler) {
    if (roleler.length === 0) {
      roleListesi.textContent = "Röle listesi henüz eklenmedi.";
      return;
    }
    roleListesi.textContent = "";
    for (const role of roleler) {
      const kart = document.createElement("article");
      kart.className = "kart kucuk-kart";

      const baslik = document.createElement("h3");
      baslik.textContent = role.cagri + " — " + role.yer;

      const bilgi = document.createElement("p");
      bilgi.textContent = "Çıkış: " + role.cikis + " MHz · Shift: " + role.shift + " · Ton: " + role.ton;

      kart.appendChild(baslik);
      kart.appendChild(bilgi);
      roleListesi.appendChild(kart);
    }
  }

  bandArama.addEventListener("input", bantlariFiltrele);
  bandTuru.addEventListener("change", bantlariFiltrele);

  veriyiGetir()
    .then(function (veri) {
      bantlar = veri.bantlar;
      bantlariFiltrele();
      roleleriGoster(veri.roleler);
    })
    .catch(function () {
      bandDurum.textContent = "Band planı yüklenemedi. Siteyi Live Server ile açın.";
      bandDurum.classList.add("hatali");
    });
}

// ---------- 6) İLETİŞİM FORMU (iletisim.html) ----------
const iletisimFormu = document.getElementById("iletisimFormu");

if (iletisimFormu) {
  const formSonuc = document.getElementById("formSonuc");

  function hataYaz(alanId, mesaj) {
    document.getElementById(alanId + "Hata").textContent = mesaj;
  }

  iletisimFormu.addEventListener("submit", function (olay) {
    olay.preventDefault(); // sayfa yenilenmesin

    const ad = document.getElementById("ad").value.trim();
    const eposta = document.getElementById("eposta").value.trim();
    const cagri = document.getElementById("cagri").value.trim().toUpperCase();
    const mesaj = document.getElementById("mesaj").value.trim();

    hataYaz("ad", "");
    hataYaz("eposta", "");
    hataYaz("cagri", "");
    hataYaz("mesaj", "");
    formSonuc.textContent = "";

    let hataVar = false;

    if (ad.length < 3) {
      hataYaz("ad", "Ad soyad en az 3 karakter olmalı.");
      hataVar = true;
    }
    if (!eposta.includes("@") || !eposta.includes(".")) {
      hataYaz("eposta", "Geçerli bir e-posta adresi girin.");
      hataVar = true;
    }
    // Çağrı işareti boş bırakılabilir; doluysa TA/TB/TC/YM ile başlamalı
    if (cagri !== "" && !/^(TA|TB|TC|YM)[0-9][A-Z]{1,4}$/.test(cagri)) {
      hataYaz("cagri", "Örnek biçim: TA7KG");
      hataVar = true;
    }
    if (mesaj.length < 10) {
      hataYaz("mesaj", "Mesaj en az 10 karakter olmalı.");
      hataVar = true;
    }

    if (!hataVar) {
      formSonuc.textContent = "Teşekkürler " + ad + ", mesajınız alındı. 73 de TA7KG";
      iletisimFormu.reset();
    }
  });
}
