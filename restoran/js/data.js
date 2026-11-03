/* =========================================================
   Sitenin içerik verisi (ürünler)
   Ürünleri HTML'e tek tek yazmak yerine burada TEK yerde tutuyoruz.
   Slider, menü sayfaları ve ürün detay sayfası buradan okur;
   admin paneli de ileride bu yapıda veri üretecek.

   Her ürünün alanları:
     id           : adreste kullanılan benzersiz ad (urun-detay.html?id=...)
     ad, kategori : kategori, layout.js'teki MENU_CATEGORIES id'lerinden biri
     fiyat        : TL, sayı olarak (hesap yapılabilsin diye metin değil)
     kisaAciklama : kartlarda ve slider'da görünen tek cümle
     aciklama     : detay sayfasındaki uzun metin
     ozellikler   : detay sayfasındaki teknik bilgiler
     gorseller    : detay sayfası galerisi (ilki kapak görseli)
     slider       : ana sayfa slider'ında görünsün mü? Görünecekse geniş görsel
     oneCikan     : ana sayfadaki "Öne Çıkan Lezzetler"de görünsün mü?
   ========================================================= */

const URUNLER = [
  {
    id: "akdeniz-salatasi",
    ad: "Akdeniz Salatası",
    kategori: "kahvalti",
    fiyat: 210,
    kisaAciklama: "Renkli çeri domates, salatalık, siyah zeytin ve ezine peyniri.",
    aciklama: "Bahçeden yeni toplanmış renkli çeri domatesler, çıtır salatalık, kırmızı soğan ve Gemlik zeytini; üzerine ufalanmış ezine peyniri ve soğuk sıkım zeytinyağı. Hafif bir kahvaltı ya da öğle yemeği için ideal.",
    ozellikler: {
      porsiyon: "1 kişilik (350 g)",
      kalori: "320 kcal",
      hazirlanma: "10 dk",
      icindekiler: ["Çeri domates", "Salatalık", "Kırmızı soğan", "Gemlik zeytini", "Ezine peyniri", "Zeytinyağı"],
      alerjenler: ["Süt ürünü"]
    },
    gorseller: ["img/g1.jpg", "img/hero-bg.jpg"],
    slider: { gorsel: "img/hero-bg.jpg", ustBaslik: "Mevsimin en tazesi" },
    oneCikan: true
  },
  {
    id: "kozde-tavuklu-pizza",
    ad: "Közde Tavuklu Pizza",
    kategori: "ana-yemek",
    fiyat: 340,
    kisaAciklama: "Odun ateşinde pişen ince hamur, közlenmiş tavuk ve renkli biber.",
    aciklama: "48 saat dinlendirilmiş ekşi mayalı ince hamur, ev yapımı domates sosu, mozzarella, közde marine edilmiş tavuk göğsü ve renkli biberler. Odun fırınında 90 saniyede pişer.",
    ozellikler: {
      porsiyon: "30 cm, 8 dilim",
      kalori: "1.450 kcal (tamamı)",
      hazirlanma: "15 dk",
      icindekiler: ["Ekşi mayalı hamur", "Domates sosu", "Mozzarella", "Tavuk göğsü", "Renkli biber"],
      alerjenler: ["Gluten", "Süt ürünü"]
    },
    gorseller: ["img/reservation-bg.jpg"],
    slider: { gorsel: "img/reservation-bg.jpg", ustBaslik: "Odun fırınından" },
    oneCikan: true
  },
  {
    id: "ev-yapimi-granola",
    ad: "Ev Yapımı Granola Kase",
    kategori: "kahvalti",
    fiyat: 165,
    kisaAciklama: "Fırınlanmış yulaf, kuruyemiş, bal ve süzme yoğurt.",
    aciklama: "Her sabah fırınımızda balla kavrulan yulaf, badem, fındık ve kabak çekirdeği; süzme yoğurt ve mevsim meyveleriyle servis edilir. Güne enerjik başlamak isteyenler için.",
    ozellikler: {
      porsiyon: "1 kase (300 g)",
      kalori: "410 kcal",
      hazirlanma: "5 dk",
      icindekiler: ["Yulaf", "Badem", "Fındık", "Kabak çekirdeği", "Bal", "Süzme yoğurt", "Mevsim meyvesi"],
      alerjenler: ["Kuruyemiş", "Süt ürünü", "Gluten"]
    },
    gorseller: ["img/review-bg.jpg"],
    slider: { gorsel: "img/review-bg.jpg", ustBaslik: "Güne lezzetli başlayın" },
    oneCikan: false
  },
  {
    id: "lokma-burger",
    ad: "Lokma Burger",
    kategori: "ana-yemek",
    fiyat: 295,
    kisaAciklama: "180 g dana köfte, cheddar, karamelize soğan ve tırtıklı patates.",
    aciklama: "Günlük çekilen 180 g dana köfte, eriyen cheddar, karamelize soğan, marul ve domates; ev yapımı brioche ekmeğinde, tırtıklı patates kızartmasıyla.",
    ozellikler: {
      porsiyon: "1 kişilik",
      kalori: "980 kcal",
      hazirlanma: "15 dk",
      icindekiler: ["Dana köfte", "Cheddar", "Brioche ekmek", "Karamelize soğan", "Marul", "Domates", "Patates"],
      alerjenler: ["Gluten", "Süt ürünü", "Yumurta"]
    },
    gorseller: ["img/about-img.jpg", "img/g3.jpg"],
    slider: null,
    oneCikan: true
  },
  {
    id: "dana-bonfile",
    ad: "Demi-Glace Soslu Dana Bonfile",
    kategori: "ana-yemek",
    fiyat: 690,
    kisaAciklama: "Orta pişmiş bonfile, demi-glace sos ve fırın kök sebzeler.",
    aciklama: "21 gün dinlendirilmiş dana bonfile, döküm tavada mühürlenip orta pişirilir; kemik suyundan hazırlanan demi-glace sos ve fırınlanmış havuç, kereviz, patatesle servis edilir.",
    ozellikler: {
      porsiyon: "220 g",
      kalori: "740 kcal",
      hazirlanma: "25 dk",
      icindekiler: ["Dana bonfile", "Demi-glace sos", "Havuç", "Kereviz", "Patates", "Taze kekik"],
      alerjenler: ["Kereviz"]
    },
    gorseller: ["img/g4.jpg"],
    slider: null,
    oneCikan: true
  },
  {
    id: "cilekli-rulo-pasta",
    ad: "Çilekli Rulo Pasta",
    kategori: "tatli",
    fiyat: 145,
    kisaAciklama: "Pandispanya, hafif krema, taze çilek ve mevsim meyveleri.",
    aciklama: "Pastanemizde her gün taze hazırlanan yumuşak pandispanya; vanilyalı hafif krema, çilek, kivi ve mango ile sarılır.",
    ozellikler: {
      porsiyon: "1 dilim (150 g)",
      kalori: "380 kcal",
      hazirlanma: "Hazır",
      icindekiler: ["Pandispanya", "Krema", "Çilek", "Kivi", "Mango"],
      alerjenler: ["Gluten", "Süt ürünü", "Yumurta"]
    },
    gorseller: ["img/g2.jpg"],
    slider: null,
    oneCikan: true
  }
];

// Fiyatı "1.250 ₺" biçiminde yazar (Türkçe sayı biçimi)
function formatFiyat(tl) {
  return tl.toLocaleString("tr-TR") + " ₺";
}
