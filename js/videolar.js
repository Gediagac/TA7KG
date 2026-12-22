// videolar.js — Sekmelere göre YouTube videolarını gösterir

// Her videonun YouTube kimliği (linkteki v= kısmı), başlığı ve sekmesi
const videolar = [
  { id: "_FSybZn5C4Y", baslik: "İlk DX çalışmam (2017)", sekme: "kanal" },
  { id: "PCYlDijCCo4", baslik: "Activity time (2017)", sekme: "kanal" },
  { id: "_hstIeadOJM", baslik: "CQ World Wide VHF Contest (2018)", sekme: "kanal" },
  { id: "Nt7AwjbEqB0", baslik: "QRM Remover tanıtım testi — TA7MHZ (2018)", sekme: "kanal" },
  { id: "jmqWO5K1yNA", baslik: "CQ WW SSB Contest 2018 — TC7C", sekme: "tc7c" },
  { id: "LaFAH0knG1k", baslik: "CQ WW SSB 2018 — TC7C ekibi", sekme: "tc7c" },
  { id: "cEzJAwBsLsg", baslik: "20m QSO: TA7OM, DB1EF, TA7K, TA7SO, TA7IHZ, DJ1OHA (2017)", sekme: "qso" }
];

const videoListesi = document.getElementById("video-listesi");
const sekmeButonlari = document.querySelectorAll(".sekme");

function videolariGoster(sekme) {
  videoListesi.textContent = ""; // önce temizle

  const secilenler = videolar.filter(function (video) {
    return video.sekme === sekme;
  });

  for (const video of secilenler) {
    const kart = document.createElement("article");
    kart.className = "video-kart";

    // YouTube oynatıcısı
    const oynatici = document.createElement("iframe");
    oynatici.src = "https://www.youtube-nocookie.com/embed/" + video.id;
    oynatici.title = video.baslik;
    oynatici.loading = "lazy";
    oynatici.allowFullscreen = true;

    const baslik = document.createElement("h3");
    baslik.textContent = video.baslik;

    // Oynatıcı açılmazsa diye YouTube linki
    const link = document.createElement("a");
    link.href = "https://www.youtube.com/watch?v=" + video.id;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "YouTube'da izle →";

    kart.appendChild(oynatici);
    kart.appendChild(baslik);
    kart.appendChild(link);
    videoListesi.appendChild(kart);
  }
}

// Sekmeye tıklanınca: aktif sınıfını taşı ve o sekmenin videolarını göster
sekmeButonlari.forEach(function (buton) {
  buton.addEventListener("click", function () {
    sekmeButonlari.forEach(function (b) {
      b.classList.remove("aktif");
    });
    buton.classList.add("aktif");
    videolariGoster(buton.dataset.sekme);
  });
});

videolariGoster("kanal");
