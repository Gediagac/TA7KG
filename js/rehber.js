// rehber.js — Q kodu flashcard
// data.json'daki "Q kodu" kategorisindeki kayıtlardan rastgele kart gösterir.
// Not: Live Server ile açmalısın, yoksa fetch data.json'ı okuyamaz.

const qKart = document.getElementById("q-kart");
const qEtiket = document.getElementById("q-etiket");
const qKod = document.getElementById("q-kod");
const qAnlam = document.getElementById("q-anlam");
const qIpucu = document.getElementById("q-ipucu");
const qDurum = document.getElementById("q-durum");
const qSayac = document.getElementById("q-sayac");
const qCevirBtn = document.getElementById("q-cevir");
const qYeniBtn = document.getElementById("q-yeni");

let qKodlari = [];  // sadece Q kodları
let aktif = 0;      // ekrandaki kartın sırası
let gorulen = 0;    // kaç kart gösterildi

// Kartı ön yüzüyle göster (sadece kod)
function kartiGoster() {
  const kayit = qKodlari[aktif];
  qKart.classList.remove("cevrildi");
  qEtiket.textContent = "Q Kodu";
  qKod.textContent = kayit.baslik;
  qAnlam.textContent = "";
  qIpucu.hidden = false;

  gorulen++;
  qSayac.textContent = gorulen + ". kart · toplam " + qKodlari.length + " Q kodu";
}

// Kartı çevir: anlamı göster / gizle
function kartiCevir() {
  const cevrildi = qKart.classList.toggle("cevrildi");
  qEtiket.textContent = cevrildi ? "Anlamı" : "Q Kodu";
  qAnlam.textContent = cevrildi ? qKodlari[aktif].aciklama : "";
  qIpucu.hidden = cevrildi;
}

// Rastgele yeni kart (aynısı art arda gelmesin)
function yeniKart() {
  let yeni = aktif;
  while (yeni === aktif && qKodlari.length > 1) {
    yeni = Math.floor(Math.random() * qKodlari.length);
  }
  aktif = yeni;
  kartiGoster();
}

async function qKodlariniGetir() {
  try {
    const cevap = await fetch("data/data.json");
    const veri = await cevap.json();

    // data.json'da bantlar da var, sadece Q kodlarını al
    qKodlari = veri.filter(function (kayit) {
      return kayit.kategori === "Q kodu";
    });

    qDurum.hidden = true;
    qKart.hidden = false;
    aktif = Math.floor(Math.random() * qKodlari.length);
    kartiGoster();
  } catch (hata) {
    qDurum.textContent = "Q kodları yüklenemedi.";
  }
}

qKart.addEventListener("click", kartiCevir);
qCevirBtn.addEventListener("click", kartiCevir);
qYeniBtn.addEventListener("click", yeniKart);

qKodlariniGetir();
