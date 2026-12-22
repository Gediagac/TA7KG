// iletisim.js — Form doğrulama

const form = document.getElementById("form");
const sonuc = document.getElementById("sonuc");

form.addEventListener("submit", function (olay) {
  olay.preventDefault(); // sayfanın yenilenmesini engelle

  const ad = document.getElementById("ad").value.trim();
  const eposta = document.getElementById("eposta").value.trim();
  const mesaj = document.getElementById("mesaj").value.trim();

  // Önceki hata mesajlarını temizle
  document.getElementById("ad-hata").textContent = "";
  document.getElementById("eposta-hata").textContent = "";
  document.getElementById("mesaj-hata").textContent = "";
  sonuc.textContent = "";

  let hataVar = false;

  if (ad.length < 3) {
    document.getElementById("ad-hata").textContent = "Ad en az 3 karakter olmalı.";
    hataVar = true;
  }

  if (!eposta.includes("@") || !eposta.includes(".")) {
    document.getElementById("eposta-hata").textContent = "Geçerli bir e-posta gir.";
    hataVar = true;
  }

  if (mesaj.length < 10) {
    document.getElementById("mesaj-hata").textContent = "Mesaj en az 10 karakter olmalı.";
    hataVar = true;
  }

  // Hata yoksa başarı mesajı göster
  if (!hataVar) {
    sonuc.textContent = "Teşekkürler " + ad + "! Mesajın alındı. 73 de TA7KG";
    form.reset();
  }
});
