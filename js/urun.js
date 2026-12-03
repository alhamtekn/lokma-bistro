/* =========================================================
   Ürün sayfaları: menu.html ve urun-detay.html
   Gerekenler: layout.js (MENU_CATEGORIES), data.js (URUNLER, formatFiyat,
   guvenliMetin, kategoriAdi).
   ========================================================= */

// Adresteki ?ad=deger parametresini okur. Örn. menu.html?kategori=tatli -> "tatli"
function adrestenOku(ad) {
  return new URLSearchParams(location.search).get(ad);
}

// Sayfa başlığını, banner başlığını ve "Ana Sayfa > ..." yolunu günceller
function sayfaBasligi(baslik, yol) {
  document.title = baslik + " | Lokma Bistro";
  document.getElementById("page-title").textContent = baslik;
  document.getElementById("page-crumb").textContent = yol;
}

// Bir ürünü menü kartına çevirir (menü sayfası ve "benzer ürünler" kullanır)
function urunKarti(u) {
  return `
    <div class="col-lg-4 col-md-6 mb-4">
      <a class="urun-kart" href="urun-detay.html?id=${encodeURIComponent(u.id)}">
        <div class="urun-kart-gorsel"><img src="${u.gorseller[0]}" alt=""></div>
        <div class="urun-kart-govde">
          <div class="d-flex justify-content-between align-items-start">
            <h4>${guvenliMetin(u.ad)}</h4>
            <span class="urun-fiyat">${formatFiyat(u.fiyat)}</span>
          </div>
          <p>${guvenliMetin(u.kisaAciklama)}</p>
          <span class="duyuru-devam">Detayları gör <span class="lnr lnr-arrow-right" aria-hidden="true"></span></span>
        </div>
      </a>
    </div>`;
}

/* ---------- menu.html?kategori=... ----------
   İSTER: "Ürünlerimiz" alt menüsünden ilgili sayfaya tek tıkla ulaşılmalı. */
function menuSayfasi() {
  // Adresteki kategori yoksa ya da yanlışsa ilk kategoriyi göster
  const kat = MENU_CATEGORIES.find(c => c.id === adrestenOku("kategori")) || MENU_CATEGORIES[0];
  sayfaBasligi(kat.title, "Menümüz / " + kat.title);

  // Kategori sekmeleri: diğer kategorilere sayfadan da geçilebilsin
  document.getElementById("kategori-sekmeleri").innerHTML = MENU_CATEGORIES.map(c => {
    const adet = URUNLER.filter(u => u.kategori === c.id).length;
    const secili = c.id === kat.id;
    return `<a href="menu.html?kategori=${c.id}" class="kategori-sekme${secili ? " active" : ""}"
               ${secili ? 'aria-current="page"' : ""}>${c.title} <span>(${adet})</span></a>`;
  }).join("");

  const urunler = URUNLER.filter(u => u.kategori === kat.id);
  document.getElementById("urun-listesi").innerHTML = urunler.length
    ? urunler.map(urunKarti).join("")
    : `<p class="col-12 text-center">Bu kategoride henüz ürün yok.</p>`;
}

/* ---------- urun-detay.html?id=... ----------
   İSTER: detay sayfasında ürün özellikleri, açıklaması, ücreti ve görselleri olmalı. */
function urunDetaySayfasi() {
  const u = URUNLER.find(x => x.id === adrestenOku("id"));
  const kutu = document.getElementById("urun-detay");

  // Yanlış ya da eksik id: boş sayfa yerine yol gösteren bir mesaj
  if (!u) {
    sayfaBasligi("Ürün bulunamadı", "Menümüz / Ürün bulunamadı");
    kutu.innerHTML = `
      <div class="text-center">
        <p>Aradığınız ürün menümüzde bulunamadı.</p>
        <a href="menu.html" class="primary-btn text-uppercase">Menüye dön</a>
      </div>`;
    return;
  }

  sayfaBasligi(u.ad, "Menümüz / " + kategoriAdi(u.kategori) + " / " + u.ad);
  const oz = u.ozellikler || {};

  // Küçük resimler: birden çok görsel varsa tıklanınca büyük resim değişir
  const kucukler = u.gorseller.length > 1
    ? `<div class="galeri-kucukler">${u.gorseller.map((g, i) => `
        <button type="button" class="galeri-kucuk${i === 0 ? " active" : ""}" data-src="${g}"
                aria-label="${i + 1}. görseli göster"><img src="${g}" alt=""></button>`).join("")}
       </div>`
    : "";

  const etiketler = (liste, bos) => liste && liste.length
    ? liste.map(x => `<span class="etiket">${guvenliMetin(x)}</span>`).join("")
    : `<span class="text-muted">${bos}</span>`;

  kutu.innerHTML = `
    <div class="row">
      <div class="col-lg-6 mb-4">
        <img id="galeri-buyuk" class="galeri-buyuk" src="${u.gorseller[0]}" alt="${guvenliMetin(u.ad)}">
        ${kucukler}
      </div>
      <div class="col-lg-6 urun-bilgi">
        <a class="duyuru-tur" href="menu.html?kategori=${u.kategori}">${kategoriAdi(u.kategori)}</a>
        <h2>${guvenliMetin(u.ad)}</h2>
        <p class="urun-detay-fiyat">${formatFiyat(u.fiyat)}</p>
        <p>${guvenliMetin(u.aciklama)}</p>

        <h5>Ürün Özellikleri</h5>
        <table class="table table-sm ozellik-tablosu">
          <tbody>
            <tr><th scope="row">Porsiyon</th><td>${guvenliMetin(oz.porsiyon || "-")}</td></tr>
            <tr><th scope="row">Kalori</th><td>${guvenliMetin(oz.kalori || "-")}</td></tr>
            <tr><th scope="row">Hazırlanma</th><td>${guvenliMetin(oz.hazirlanma || "-")}</td></tr>
          </tbody>
        </table>

        <h5>İçindekiler</h5>
        <div class="mb-3">${etiketler(oz.icindekiler, "Belirtilmedi")}</div>

        <h5>Alerjenler</h5>
        <div class="mb-4 alerjenler">${etiketler(oz.alerjenler, "Bilinen alerjen içermez")}</div>

        <a href="rezervasyon.html" class="primary-btn text-uppercase">Rezervasyon Yap</a>
        <a href="menu.html?kategori=${u.kategori}" class="geri-link">
          <span class="lnr lnr-arrow-left" aria-hidden="true"></span> ${kategoriAdi(u.kategori)} menüsüne dön
        </a>
      </div>
    </div>`;

  // Galeri: küçük resme tıklayınca büyüğü değiştir
  kutu.querySelectorAll(".galeri-kucuk").forEach(btn => {
    btn.addEventListener("click", () => {
      document.getElementById("galeri-buyuk").src = btn.dataset.src;
      kutu.querySelectorAll(".galeri-kucuk").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Aynı kategoriden en fazla 3 ürün daha
  const benzerler = URUNLER.filter(x => x.kategori === u.kategori && x.id !== u.id).slice(0, 3);
  if (benzerler.length) {
    document.getElementById("benzer-urunler").innerHTML = `
      <h3 class="mb-4">Bunları da beğenebilirsiniz</h3>
      <div class="row">${benzerler.map(urunKarti).join("")}</div>`;
  }
}
