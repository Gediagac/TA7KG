// qso.js — TA7IHZ çağrı işaretiyle yapılan QSO'ları listeler.
// HRDLog kayıt defteri ziyaretçilere kapalı olduğu ve başka sitelerden
// okunmasına izin vermediği için log, HRDLog'dan ADIF olarak dışa aktarılıp
// data/TA7IHZ.adi dosyasına konur. Bu dosya fetch ile okunup ayrıştırılır.

const ADIF_DOSYASI = "data/TA7IHZ.adi";
const GOSTERILECEK_QSO = 10;

const qsoDurum = document.getElementById("qso-durum");
const qsoListesi = document.getElementById("qso-listesi");

// ADIF metnini { call, qso_date, band, mode ... } nesnelerine çevirir.
// Biçim: <alan:uzunluk>değer ... <eor>
function adifCoz(metin) {
  const baslikSonu = metin.search(/<eoh>/i);
  if (baslikSonu !== -1) {
    metin = metin.slice(baslikSonu + 5);
  }

  const kayitlar = [];
  let kayit = {};
  const desen = /<(\w+)(?::(\d+)(?::\w)?)?>/g;
  let eslesme;

  while ((eslesme = desen.exec(metin)) !== null) {
    const alan = eslesme[1].toLowerCase();

    if (alan === "eor") {
      if (kayit.call) kayitlar.push(kayit);
      kayit = {};
      continue;
    }

    const uzunluk = Number(eslesme[2] || 0);
    kayit[alan] = metin.substr(desen.lastIndex, uzunluk).trim();
    desen.lastIndex += uzunluk;
  }

  return kayitlar;
}

// 20240501 → 01.05.2024
function tarihYaz(adifTarih) {
  if (!adifTarih || adifTarih.length !== 8) return "";
  return adifTarih.slice(6, 8) + "." + adifTarih.slice(4, 6) + "." + adifTarih.slice(0, 4);
}

function qsoSatiri(qso) {
  const satir = document.createElement("li");

  const cagri = document.createElement("span");
  cagri.className = "qso-cagri";
  cagri.textContent = qso.call.toUpperCase();

  const bantMod = document.createElement("span");
  bantMod.className = "qso-bant";
  bantMod.textContent = [(qso.band || "").toLowerCase(), qso.mode || ""]
    .filter(Boolean)
    .join(" · ");

  const tarih = document.createElement("span");
  tarih.className = "qso-tarih";
  const saat = qso.time_on ? qso.time_on.slice(0, 2) + ":" + qso.time_on.slice(2, 4) + " UTC" : "";
  tarih.textContent = [tarihYaz(qso.qso_date), saat].filter(Boolean).join("  ");

  satir.appendChild(cagri);
  satir.appendChild(bantMod);
  satir.appendChild(tarih);
  return satir;
}

async function qsolariGetir() {
  try {
    const cevap = await fetch(ADIF_DOSYASI);
    if (!cevap.ok) throw new Error(cevap.status);

    const qsolar = adifCoz(await cevap.text());

    if (qsolar.length === 0) {
      qsoDurum.textContent = "Log dosyasında QSO bulunamadı.";
      return;
    }

    // En yeni QSO en üstte
    qsolar.sort(function (a, b) {
      const aZaman = (a.qso_date || "") + (a.time_on || "");
      const bZaman = (b.qso_date || "") + (b.time_on || "");
      return bZaman.localeCompare(aZaman);
    });

    qsolar.slice(0, GOSTERILECEK_QSO).forEach(function (qso) {
      qsoListesi.appendChild(qsoSatiri(qso));
    });

    if (qsolar.length > GOSTERILECEK_QSO) {
      qsoDurum.textContent = "Toplam " + qsolar.length + " QSO, son " + GOSTERILECEK_QSO + " tanesi";
    } else {
      qsoDurum.textContent = "Son " + qsolar.length + " QSO";
    }
    qsoListesi.hidden = false;
  } catch (hata) {
    qsoDurum.textContent = "QSO kaydı henüz eklenmedi.";
  }
}

qsolariGetir();
