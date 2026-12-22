// main.js — Tüm sayfalarda çalışır: mobil menü ve karanlık mod

const menuButonu = document.getElementById("menu-btn");
const menu = document.getElementById("menu");
const temaButonu = document.getElementById("tema-btn");

// 1) Mobil menü: butona basınca "acik" sınıfını ekle/çıkar
menuButonu.addEventListener("click", function () {
  menuButonu.setAttribute("aria-expanded", menu.classList.toggle("acik"));
});

// 2) Karanlık mod
// Sayfa açılınca daha önce kaydedilen tercihi kontrol et
if (localStorage.getItem("tema") === "karanlik") {
  document.body.classList.add("karanlik");
}

temaButonu.addEventListener("click", function () {
  document.body.classList.toggle("karanlik");

  // Tercihi localStorage'a kaydet (sayfa yenilense de hatırlansın)
  if (document.body.classList.contains("karanlik")) {
    localStorage.setItem("tema", "karanlik");
  } else {
    localStorage.setItem("tema", "acik");
  }
});

// 3) Q kodu kartı — her sayfada sağ üstte görünür
// Kodlar burada yazılı olduğu için Live Server olmadan da çalışır.
const qKodlari = [
  { kod: "QRK", anlam: "Sinyallerimin okunabilirliği nedir?" },
  { kod: "QRL", anlam: "Meşgul müsünüz? / Meşgulüm." },
  { kod: "QRM", anlam: "İnsan kaynaklı parazit var." },
  { kod: "QRN", anlam: "Doğal (atmosferik) parazit var." },
  { kod: "QRO", anlam: "Gücü artırın." },
  { kod: "QRP", anlam: "Gücü azaltın. / Düşük güçle yayın." },
  { kod: "QRS", anlam: "Daha yavaş gönderin." },
  { kod: "QRT", anlam: "Yayını kapatıyorum." },
  { kod: "QRV", anlam: "Hazır mısınız? / Hazırım." },
  { kod: "QRX", anlam: "Bekleyin, sizi tekrar arayacağım." },
  { kod: "QRZ", anlam: "Beni kim çağırıyor?" },
  { kod: "QSB", anlam: "Sinyaliniz zayıflayıp güçleniyor." },
  { kod: "QSL", anlam: "Alındı, onaylıyorum." },
  { kod: "QSO", anlam: "İki istasyon arasındaki görüşme." },
  { kod: "QSY", anlam: "Başka frekansa geçelim." },
  { kod: "QTH", anlam: "Konumum / bulunduğum yer." }
];

let qSira = Math.floor(Math.random() * qKodlari.length);

// Kartın HTML'ini createElement ile oluştur
const qKutu = document.createElement("aside");
qKutu.className = "q-kutu";

const qBaslik = document.createElement("h3");
qBaslik.textContent = "Q Kodu Kartı";

const qKart = document.createElement("button");
qKart.type = "button";
qKart.className = "q-kart";

const qKod = document.createElement("span");
qKod.className = "q-kod";

const qAnlam = document.createElement("span");
qAnlam.className = "q-anlam";

qKart.appendChild(qKod);
qKart.appendChild(qAnlam);

const qYeniBtn = document.createElement("button");
qYeniBtn.type = "button";
qYeniBtn.className = "btn";
qYeniBtn.textContent = "Yeni Q Kodu";

qKutu.appendChild(qBaslik);
qKutu.appendChild(qKart);
qKutu.appendChild(qYeniBtn);

// Sağ sütun varsa onun, yoksa <main> kısmının en başına ekle
(document.querySelector(".yan-sutun") || document.querySelector("main")).prepend(qKutu);

function qGoster() {
  qKart.classList.remove("cevrildi");
  qKod.textContent = qKodlari[qSira].kod;
  qAnlam.textContent = "Anlamı için tıkla";
}

// Karta tıklayınca anlamı göster / gizle
qKart.addEventListener("click", function () {
  const cevrildi = qKart.classList.toggle("cevrildi");
  qAnlam.textContent = cevrildi ? qKodlari[qSira].anlam : "Anlamı için tıkla";
});

// Yeni rastgele kod (aynısı art arda gelmesin)
qYeniBtn.addEventListener("click", function () {
  let yeni = qSira;
  while (yeni === qSira) {
    yeni = Math.floor(Math.random() * qKodlari.length);
  }
  qSira = yeni;
  qGoster();
});

qGoster();
