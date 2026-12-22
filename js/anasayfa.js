// anasayfa.js — NOAA'dan Kp indeksini çeker (ücretsiz, API anahtarı gerekmez)

const kpKutusu = document.getElementById("kp-kutusu");

async function kpGetir() {
  kpKutusu.textContent = "Yükleniyor...";

  try {
    const cevap = await fetch("https://services.swpc.noaa.gov/json/planetary_k_index_1m.json");
    if (!cevap.ok) throw new Error(cevap.status);
    const veri = await cevap.json();

    // Dizinin son elemanı en güncel ölçüm
    const sonOlcum = veri[veri.length - 1];
    const kp = sonOlcum.kp_index;

    let yorum;
    if (kp < 3) {
      yorum = "Sakin, bantlar iyi 👍";
    } else if (kp < 5) {
      yorum = "Orta seviye";
    } else {
      yorum = "Fırtına var, bantlar kötü 👎";
    }

    kpKutusu.textContent = "Kp: " + kp + " — " + yorum;
  } catch (hata) {
    kpKutusu.textContent = "Veri alınamadı. İnternet bağlantını kontrol et.";
  }
}

kpGetir();
