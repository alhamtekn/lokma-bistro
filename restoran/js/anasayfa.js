/* =========================================================
   Ana sayfaya özel kodlar
   Gerekenler: data.js (URUNLER) ve Owl Carousel önceden yüklenmiş olmalı.
   ========================================================= */

/* ---------- 1) Slider ----------
   İSTER: En az 3 öğe, otomatik ilerler, tıklanınca ürün detayına gider. */
function renderSlider() {
  // Sadece slider bilgisi olan ürünleri al
  const slaytlar = URUNLER.filter(u => u.slider);

  const html = slaytlar.map(u => `
    <a class="hero-slide" href="urun-detay.html?id=${u.id}"
       style="background-image: url('${u.slider.gorsel}')"
       aria-label="${u.ad} - detayları gör">
      <div class="container">
        <div class="hero-slide-content">
          <h6>${u.slider.ustBaslik}</h6>
          <h1>${u.ad}</h1>
          <p>${u.kisaAciklama}</p>
          <span class="hero-price">${formatFiyat(u.fiyat)}</span>
          <span class="primary-btn text-uppercase">Detayları Gör</span>
        </div>
      </div>
    </a>`).join("");

  const slider = document.getElementById("slider");
  slider.innerHTML = html;

  // loop: true olunca Owl, sonsuz dönüş için slaytların kopyalarını (.cloned) üretir.
  // Kopyalar klavye ve ekran okuyucuya görünmesin; yoksa Tab ile aynı slayta 2-3 kez gelinir.
  $(slider).on("initialized.owl.carousel refreshed.owl.carousel", function () {
    $(slider).find(".cloned a").attr({ tabindex: "-1", "aria-hidden": "true" });
  });

  // Owl Carousel'i başlat (seçenekler: https://owlcarousel2.github.io/OwlCarousel2/docs/api-options.html)
  $(slider).owlCarousel({
    items: 1,                 // aynı anda 1 slayt
    loop: true,               // sondan sonra başa dön
    autoplay: true,           // İSTER: otomatik ilerleme
    autoplayTimeout: 5000,    // her slayt 5 saniye
    autoplayHoverPause: true, // fare üstündeyken dur (okumaya fırsat ver)
    smartSpeed: 800,          // geçiş süresi (ms)
    animateOut: "fadeOut",    // animate.css ile yumuşak geçiş
    nav: true,                // sağ/sol okları
    navText: [
      '<span class="lnr lnr-chevron-left" aria-label="Önceki slayt"></span>',
      '<span class="lnr lnr-chevron-right" aria-label="Sonraki slayt"></span>'
    ],
    dots: true                // alttaki noktalar
  });
}

renderSlider();
