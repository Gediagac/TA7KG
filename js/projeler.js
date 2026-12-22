// projeler.js — Karagöl Rölesi kapsama haritası (Leaflet + OpenStreetMap)
// Haberleşme sağlanan iller: DHA haberi (06.05.2023). Koordinatlar il merkezleri,
// rölenin konumu Karagöl zirvesinin yaklaşık konumudur.

const haritaKutusu = document.getElementById("karagol-harita");

const role = { ad: "Karagöl Rölesi (3140 m)", konum: [40.52, 38.17] };

const iller = [
  { ad: "Ordu", konum: [40.984, 37.879], yon: "left" },
  { ad: "Giresun", konum: [40.913, 38.389], yon: "top" },
  { ad: "Trabzon", konum: [41.002, 39.717], yon: "bottom", tandem: true },
  { ad: "Artvin", konum: [41.183, 41.818], yon: "top" },
  { ad: "Samsun", konum: [41.286, 36.33], yon: "right" },
  { ad: "Sinop", konum: [42.026, 35.151], yon: "top" },
  { ad: "Merzifon", konum: [40.873, 35.463], yon: "top" },
  { ad: "Tokat", konum: [40.314, 36.554], yon: "left" },
  { ad: "Sivas", konum: [39.75, 37.017], yon: "left" },
  { ad: "Kayseri", konum: [38.722, 35.487], yon: "left" },
  { ad: "Malatya", konum: [38.355, 38.309], yon: "bottom" },
  { ad: "Erzincan", konum: [39.75, 39.491], yon: "right" },
  { ad: "Tunceli", konum: [39.108, 39.548], yon: "right" }
];

function haritaKur() {
  // Leaflet yüklenemezse (internet yoksa) il listesi zaten sayfada duruyor
  if (typeof L === "undefined") {
    haritaKutusu.textContent = "Harita yüklenemedi. İnternet bağlantını kontrol et; iller aşağıda listeleniyor.";
    haritaKutusu.classList.add("harita-hata");
    return;
  }

  const vurgu = getComputedStyle(document.body).getPropertyValue("--vurgu").trim() || "#e85d04";

  const harita = L.map(haritaKutusu, {
    scrollWheelZoom: false, // sayfa kaydırılırken harita yakınlaşmasın
    zoomSnap: 0.25 // harita kutuyu daha iyi doldursun
  });

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 12,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> katkıcıları'
  }).addTo(harita);

  // Dar ekranda etiketler üst üste biniyor: il adları dokununca görünsün
  const darEkran = window.matchMedia("(max-width: 599px)").matches;

  const sinirlar = [role.konum];

  iller.forEach(function (il) {
    sinirlar.push(il.konum);

    // Röleden ile çizgi
    L.polyline([role.konum, il.konum], {
      color: vurgu,
      weight: il.tandem ? 4 : 1.5,
      opacity: il.tandem ? 0.95 : 0.55,
      dashArray: il.tandem ? null : "4 6"
    }).addTo(harita);

    // İl noktası ve adı
    L.circleMarker(il.konum, {
      radius: 5,
      color: "#1e2230",
      weight: 1.5,
      fillColor: "#ffffff",
      fillOpacity: 1
    })
      .addTo(harita)
      .bindTooltip(il.tandem ? il.ad + " (tandem link)" : il.ad, {
        permanent: il.tandem || !darEkran,
        direction: il.yon,
        className: "il-etiketi"
      });
  });

  // Rölenin kendisi en üstte dursun
  L.circleMarker(role.konum, {
    radius: 9,
    color: "#ffffff",
    weight: 2,
    fillColor: vurgu,
    fillOpacity: 1
  })
    .addTo(harita)
    .bindTooltip(role.ad, {
      permanent: true,
      direction: "bottom",
      offset: [0, 8],
      className: "il-etiketi role-etiketi"
    });

  harita.fitBounds(sinirlar, { padding: [40, 70] });
}

haritaKur();
