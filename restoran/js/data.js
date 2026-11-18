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

/* =========================================================
   Duyurular / Kampanyalar / Etkinlikler
   Bilerek tarih sırasına göre YAZILMADI: sıralamayı kod yapıyor
   (sirali() fonksiyonu, js/duyurular.js). Admin panelinden eklenen
   yeni duyuru da dizinin sonuna gelse bile en üstte görünecek.

   Alanlar:
     tarih  : "YIL-AY-GÜN" (ISO biçimi; bu biçimde metin sırası = tarih sırası)
     tur    : "Kampanya" | "Duyuru" | "Etkinlik" (kartın etiketi)
     ozet   : kartta görünen kısa metin
     icerik : modalda görünen paragraflar (her eleman bir paragraf)
   ========================================================= */

const DUYURULAR = [
  {
    id: "hafta-sonu-kahvalti",
    baslik: "Hafta Sonu Kahvaltısında %20 İndirim",
    tarih: "2026-11-01",
    tur: "Kampanya",
    gorsel: "img/b2.jpg",
    ozet: "Cumartesi ve pazar 09:00-12:00 arası serpme kahvaltıda %20 indirim.",
    icerik: [
      "Kasım ayı boyunca her cumartesi ve pazar 09:00-12:00 saatleri arasında serpme kahvaltımız %20 indirimli.",
      "Kampanya tüm şubelerimizde geçerlidir; 4 kişi ve üzeri gruplar için rezervasyon yapmanızı öneririz.",
      "Başka kampanyalarla birleştirilemez."
    ]
  },
  {
    id: "kartepe-subesi-acildi",
    baslik: "Kartepe Şubemiz Açıldı",
    tarih: "2026-10-15",
    tur: "Duyuru",
    gorsel: "img/g6.jpg",
    ozet: "Üçüncü şubemiz, şömineli salonu ve dağ manzaralı terasıyla hizmetinizde.",
    icerik: [
      "Kartepe Şubemiz 120 kişilik şömineli salonu ve dağ manzaralı terasıyla misafirlerini ağırlamaya başladı.",
      "Açılışa özel ilk ay boyunca tüm sıcak içecekler ikramımızdır.",
      "Adres ve çalışma saatleri için Şubelerimiz menüsünden Kartepe Şubesi sayfasına göz atabilirsiniz."
    ]
  },
  {
    id: "cumhuriyet-bayrami-menusu",
    baslik: "Cumhuriyet Bayramı'na Özel Menü",
    tarih: "2026-10-25",
    tur: "Etkinlik",
    gorsel: "img/g1.jpg",
    ozet: "29 Ekim'e özel 4 tabaklık tadım menüsü ve canlı müzik.",
    icerik: [
      "Cumhuriyetimizin 103. yılını kutlamak için 29 Ekim akşamı 4 tabaklık özel bir tadım menüsü hazırladık.",
      "Akşam boyunca Umuttepe Şubemizde canlı müzik olacaktır. Yerler sınırlı olduğundan rezervasyon zorunludur."
    ]
  },
  {
    id: "ogrenci-indirimi",
    baslik: "Öğrencilere %15 İndirim",
    tarih: "2026-10-20",
    tur: "Kampanya",
    gorsel: "img/b1.jpg",
    ozet: "Öğrenci kimliğini gösteren herkese hafta içi tüm menüde %15 indirim.",
    icerik: [
      "Pazartesi-cuma günleri, geçerli öğrenci kimliğini gösteren misafirlerimize tüm menüde %15 indirim uyguluyoruz.",
      "İndirim, içecekler dahil tüm siparişlerde geçerlidir; paket serviste geçerli değildir."
    ]
  },
  {
    id: "kis-menusu",
    baslik: "Kış Menümüz Yayında",
    tarih: "2026-11-03",
    tur: "Duyuru",
    gorsel: "img/g4.jpg",
    ozet: "Fırın kök sebzeler, ağır ateşte pişen etler ve sıcak tatlılarla yeni kış menüsü.",
    icerik: [
      "Mevsimin değişmesiyle menümüz de yenilendi: demi-glace soslu dana bonfile, fırın kök sebzeler ve sıcak tatlılar artık menüde.",
      "Kış menüsünün tamamını Menümüz sayfasından inceleyebilirsiniz."
    ]
  },
  {
    id: "eksi-maya-atolyesi",
    baslik: "Ekşi Maya Ekmek Atölyesi",
    tarih: "2026-10-05",
    tur: "Etkinlik",
    gorsel: "img/b4.jpg",
    ozet: "Şefimizle birlikte ekşi maya ekmek yapımını öğrenin, ekmeğinizi evinize götürün.",
    icerik: [
      "Her ayın ilk cumartesi günü 14:00-17:00 arasında şefimiz eşliğinde ekşi maya ekmek atölyesi düzenliyoruz.",
      "Katılımcılar kendi maya başlangıçlarını ve pişirdikleri ekmeği evlerine götürür. Kontenjan 12 kişiyle sınırlıdır."
    ]
  },
  {
    id: "dogum-gunu-pastasi",
    baslik: "Doğum Günü Pastası Bizden",
    tarih: "2026-09-25",
    tur: "Kampanya",
    gorsel: "img/g2.jpg",
    ozet: "Doğum gününüzü bizde kutlayın, 6 kişi ve üzeri rezervasyonlarda pasta ikramımız.",
    icerik: [
      "Doğum gününüzü Lokma Bistro'da kutlarsanız, 6 kişi ve üzeri rezervasyonlarda çilekli rulo pastamız ikramımızdır.",
      "Rezervasyon sırasında not alanına doğum günü kutlaması olduğunu belirtmeniz yeterli."
    ]
  },
  {
    id: "steak-haftasi",
    baslik: "Steak Haftası Başlıyor",
    tarih: "2026-10-10",
    tur: "Etkinlik",
    gorsel: "img/b3.jpg",
    ozet: "Bir hafta boyunca 21 gün dinlendirilmiş özel kesimler menüde.",
    icerik: [
      "10-17 Ekim tarihleri arasında kasabımızın seçtiği 21 gün dinlendirilmiş özel kesimleri ızgaramızda sunuyoruz.",
      "Her steak, seçeceğiniz iki garnitür ve ev yapımı sosla servis edilir."
    ]
  }
];

// Fiyatı "1.250 ₺" biçiminde yazar (Türkçe sayı biçimi)
function formatFiyat(tl) {
  return tl.toLocaleString("tr-TR") + " ₺";
}

function formatTarih(iso) {
  return new Date(iso).toLocaleDateString("tr-TR",
     { day: "numeric", month: "long", year: "numeric" 

     }
    );

  }
