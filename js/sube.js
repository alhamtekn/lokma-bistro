/* =========================================================
   sube.html?id=... (isterdeki "Birimlerimiz")
   Gerekenler: layout.js (BRANCHES, SITE), data.js (SUBELER, URUNLER),
   urun.js (adrestenOku, sayfaBasligi, urunKarti).
   ========================================================= */
function subeSayfasi() {
  const sube = BRANCHES.find(b => b.id === adrestenOku("id")) || BRANCHES[0];
  const s = SUBELER[sube.id];
  sayfaBasligi(sube.title, "Şubelerimiz / " + sube.title);

  const saatler = SITE.hours.map(h => `<li>${h.days}: <strong>${h.time}</strong></li>`).join("");
  const ozellikler = s.ozellikler
    .map(o => `<li><i class="fa fa-check" aria-hidden="true"></i> ${o}</li>`).join("");
  const oneri = URUNLER.find(u => u.id === s.ozelLezzet);

  // Google Haritalar: API anahtarı gerektirmeyen "embed" adresi.
  // q= parametresine yazılan yer haritada işaretli gösterilir.
  const harita = "https://maps.google.com/maps?q=" + encodeURIComponent(s.haritaSorgu) + "&z=15&output=embed";

  document.getElementById("sube-detay").innerHTML = `
    <div class="row align-items-center mb-5">
      <div class="col-lg-6 mb-4">
        <img class="img-fluid sube-gorsel" src="${s.gorsel}" alt="${sube.title}">
      </div>
      <div class="col-lg-6">
        <h2 class="mb-3">${sube.title}</h2>
        <p>${s.aciklama}</p>
        <ul class="sube-bilgi">
          <li><i class="fa fa-map-marker" aria-hidden="true"></i> ${s.adres}</li>
          <li><i class="fa fa-phone" aria-hidden="true"></i> <a href="tel:${s.telefon.replace(/\s/g, "")}">${s.telefon}</a></li>
          <li><i class="fa fa-users" aria-hidden="true"></i> ${s.kapasite} kişilik kapasite</li>
          <li><i class="fa fa-calendar" aria-hidden="true"></i> ${s.acilisYili} yılından beri hizmette</li>
        </ul>
        <a href="rezervasyon.html?sube=${sube.id}" class="primary-btn text-uppercase">Bu şubeden rezervasyon</a>
      </div>
    </div>

    <div class="row mb-5">
      <div class="col-md-4 mb-4">
        <h4 class="mb-3">Çalışma Saatleri</h4>
        <ul class="sube-liste">${saatler}</ul>
      </div>
      <div class="col-md-4 mb-4">
        <h4 class="mb-3">Olanaklar</h4>
        <ul class="sube-liste">${ozellikler}</ul>
      </div>
      <div class="col-md-4 mb-4">
        <h4 class="mb-3">Şubenin Önerisi</h4>
        ${oneri ? `<div class="row">${urunKarti(oneri).replace("col-lg-4 col-md-6", "col-12")}</div>` : ""}
      </div>
    </div>

    <h4 class="mb-3">Konum</h4>
    <div class="harita">
      <iframe src="${harita}" title="${sube.title} konumu - Google Haritalar"
              loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>`;
}
