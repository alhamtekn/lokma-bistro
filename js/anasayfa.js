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

/* ---------- 2) Duyurular ----------
   İSTER: En az 5 duyuru, yeniden eskiye sıralı, tıklanınca modal.
   Senin yazdığın sırala -> kes -> map -> innerHTML mantığı aynen duruyor;
   duyurular.html de kullanacağı için js/duyuru.js'e taşındı. */
function renderDuyurular() {
  duyurulariGoster("duyuru-listesi", 6);   // ana sayfada en yeni 6 duyuru
  duyuruModaliKur();
}

/* ---------- 3) Öne Çıkan Lezzetler ----------
   Marco'nun kendi "menu-area" bölümü: üstte kategori düğmeleri, altta ürünler.
   Filtrelemeyi şablonun main.js'teki Isotope kodu yapıyor; biz sadece
   HTML'i veriden üretiyoruz. (main.js bu bölümü id="menu" ile bulur.) */
function renderOneCikanlar() {
  const urunler = URUNLER.filter(u => u.oneCikan);

  // Sadece öne çıkan ürünü olan kategoriler için düğme göster
  const kategoriler = MENU_CATEGORIES.filter(k => urunler.some(u => u.kategori === k.id));

  // data-filter=".kahvalti": Isotope, sınıfı "kahvalti" olan kutuları gösterir
  const dugmeler = [{ id: "*", title: "Tümü" }, ...kategoriler].map((k, i) => `
    <li class="${i === 0 ? "active" : ""}" data-filter="${k.id === "*" ? "*" : "." + k.id}"
        tabindex="0" role="button">${k.title}</li>`).join("");

  const kartlar = urunler.map(u => `
    <div class="col-md-6 all ${u.kategori}">
      <a class="single-menu d-block" href="urun-detay.html?id=${u.id}">
        <div class="title-wrap d-flex justify-content-between">
          <h4>${u.ad}</h4>
          <h4 class="price">${formatFiyat(u.fiyat)}</h4>
        </div>
        <p>${u.kisaAciklama}</p>
      </a>
    </div>`).join("");

  document.getElementById("one-cikan-filtre").innerHTML = dugmeler;
  document.getElementById("one-cikan-liste").innerHTML = kartlar;

  // Erişilebilirlik: şablonun düğmeleri sadece fareyle çalışıyor.
  // Klavyede Enter veya Boşluk'a basılınca da tıklanmış gibi davransın.
  $("#one-cikan-filtre").on("keydown", "li", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      $(this).trigger("click");
    }
  });
}

// Slider en sonda: Owl Carousel bir hata verirse diğer bölümler yine de oluşsun
renderDuyurular();
renderOneCikanlar();
renderSlider();
