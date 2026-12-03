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
  },
  {
    id: "firin-sutlac",
    ad: "Fırın Sütlaç",
    kategori: "tatli",
    fiyat: 120,
    kisaAciklama: "Taş fırında üstü kızartılmış, tarçınlı geleneksel sütlaç.",
    aciklama: "Günlük sütle ağır ateşte pişirilen pirinç muhallebisi, toprak kaselerde taş fırına girer ve üstü kızarana kadar bekletilir. Soğuk servis edilir, isteğe göre tarçın ve fındıkla.",
    ozellikler: {
      porsiyon: "1 kase (200 g)",
      kalori: "290 kcal",
      hazirlanma: "Hazır",
      icindekiler: ["Süt", "Pirinç", "Şeker", "Pirinç unu", "Tarçın"],
      alerjenler: ["Süt ürünü"]
    },
    gorseller: ["img/urun/sutlac.svg"],
    slider: null,
    oneCikan: false
  },
  {
    id: "ordek-gogsu",
    ad: "Pancar Püreli Ördek Göğsü",
    kategori: "ana-yemek",
    fiyat: 560,
    kisaAciklama: "Çıtır derili ördek göğsü, pancar püresi ve fırın havuç.",
    aciklama: "Derisi çıtırlaşana kadar tavada pişirilen ördek göğsü; kremamsı pancar püresi, balla fırınlanmış bebek havuç ve taze fesleğenle. Şefimizin kış menüsü önerisi.",
    ozellikler: {
      porsiyon: "1 kişilik (250 g)",
      kalori: "690 kcal",
      hazirlanma: "25 dk",
      icindekiler: ["Ördek göğsü", "Pancar", "Bebek havuç", "Bal", "Tereyağı", "Fesleğen"],
      alerjenler: ["Süt ürünü"]
    },
    gorseller: ["img/g6.jpg"],
    slider: null,
    oneCikan: false
  },
  {
    id: "kozlenmis-sebze-sandvic",
    ad: "Közlenmiş Sebzeli Köy Sandviçi",
    kategori: "kahvalti",
    fiyat: 185,
    kisaAciklama: "Odun fırını köy ekmeği, közlenmiş biber, roka ve kaşar.",
    aciklama: "Sabah fırından çıkan köy ekmeği; közlenmiş kırmızı biber, roka, ince dilim kaşar ve ev yapımı biber ezmesiyle. Kahvaltıda ya da hafif bir öğle yemeği olarak.",
    ozellikler: {
      porsiyon: "1 adet",
      kalori: "520 kcal",
      hazirlanma: "8 dk",
      icindekiler: ["Köy ekmeği", "Közlenmiş biber", "Roka", "Kaşar", "Biber ezmesi"],
      alerjenler: ["Gluten", "Süt ürünü"]
    },
    gorseller: ["img/about/s1.jpg"],
    slider: null,
    oneCikan: false
  },
  {
    id: "turk-kahvesi",
    ad: "Közde Türk Kahvesi",
    kategori: "icecek",
    fiyat: 75,
    kisaAciklama: "Kum ocağında pişen bol köpüklü Türk kahvesi ve lokum.",
    aciklama: "Taze çekilmiş kahve, bakır cezvede kum ocağında yavaşça pişirilir. Yanında bir bardak su ve ev yapımı güllü lokumla servis edilir.",
    ozellikler: {
      porsiyon: "1 fincan",
      kalori: "15 kcal (şekersiz)",
      hazirlanma: "7 dk",
      icindekiler: ["Türk kahvesi", "Su", "İsteğe göre şeker"],
      alerjenler: []
    },
    gorseller: ["img/urun/turk-kahvesi.svg"],
    slider: null,
    oneCikan: true
  },
  {
    id: "ev-limonatasi",
    ad: "Ev Yapımı Naneli Limonata",
    kategori: "icecek",
    fiyat: 90,
    kisaAciklama: "Taze sıkılmış limon, nane ve az şekerle soğuk limonata.",
    aciklama: "Günlük sıkılan limonlar, taze nane ve az miktarda şekerle hazırlanır; buzla servis edilir. Katkı maddesi içermez.",
    ozellikler: {
      porsiyon: "400 ml",
      kalori: "120 kcal",
      hazirlanma: "3 dk",
      icindekiler: ["Limon", "Nane", "Şeker", "Su", "Buz"],
      alerjenler: []
    },
    gorseller: ["img/urun/limonata.svg"],
    slider: null,
    oneCikan: false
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
     ekler  : (isteğe bağlı) modalda indirilebilen dosyalar
              [{ ad, tur: "pdf" | "word" | "resim", url }]
              Admin panelinden eklenen dosyalarda url, dosyanın kendisidir (data URL).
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
    ],
    ekler: [
      { ad: "Kış Menüsü 2026", tur: "pdf", url: "data/kis-menusu.pdf" }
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

/* =========================================================
   Şubeler (isterdeki "Birimlerimiz"). Anahtarlar layout.js'teki
   BRANCHES id'leriyle aynı: sube.html?id=kartepe -> SUBELER.kartepe
   ========================================================= */
const SUBELER = {
  "umuttepe": {
    adres: "Kabaoğlu Mah. Baki Komsuoğlu Bulvarı No: 12, Umuttepe, İzmit / Kocaeli",
    telefon: "+90 262 555 12 34",
    acilisYili: 2019,
    kapasite: 120,
    gorsel: "img/hero-bg.jpg",
    aciklama: "İlk şubemiz. Üniversite kampüsüne yürüme mesafesinde; öğrencilerin ve akademisyenlerin buluşma noktası. Geniş bahçesi ve uzun çalışma saatleriyle sabah kahvaltısından gece kahvesine kadar açık.",
    ozellikler: ["Bahçe oturma alanı", "Ücretsiz Wi-Fi", "Öğrenci indirimi", "Engelli erişimine uygun giriş"],
    ozelLezzet: "akdeniz-salatasi",
    haritaSorgu: "Kocaeli Üniversitesi Umuttepe Yerleşkesi"
  },
  "izmit-merkez": {
    adres: "Ömerağa Mah. Alemdar Cad. No: 8, İzmit / Kocaeli",
    telefon: "+90 262 555 12 35",
    acilisYili: 2022,
    kapasite: 80,
    gorsel: "img/reservation-bg.jpg",
    aciklama: "Şehrin kalbinde, Saat Kulesi'ne birkaç adım uzaklıkta. Odun fırınımız bu şubede; pizzalarımız ve ekşi maya ekmeklerimiz burada pişiyor.",
    ozellikler: ["Odun fırını", "İş yemeği menüsü", "Paket servis", "Engelli erişimine uygun giriş"],
    ozelLezzet: "kozde-tavuklu-pizza",
    haritaSorgu: "İzmit Saat Kulesi"
  },
  "kartepe": {
    adres: "Maşukiye Mah. Şelale Cad. No: 21, Kartepe / Kocaeli",
    telefon: "+90 262 555 12 36",
    acilisYili: 2026,
    kapasite: 150,
    gorsel: "img/top-banner.jpg",
    aciklama: "En yeni şubemiz. Şömineli kış salonu ve dağ manzaralı terasıyla hafta sonu kahvaltıları ve kalabalık aile yemekleri için tasarlandı.",
    ozellikler: ["Şömineli salon", "Dağ manzaralı teras", "Çocuk oyun alanı", "Ücretsiz otopark"],
    ozelLezzet: "ordek-gogsu",
    haritaSorgu: "Maşukiye Kartepe Kocaeli"
  }
};

/* =========================================================
   Yönetim paneli verileri (localStorage)
   Sunucu olmadığı için admin panelinden eklenen duyuru ve ürünler,
   formlardan gelen mesaj ve rezervasyonlar tarayıcının kendi
   deposunda (localStorage) JSON metni olarak saklanır.
   ========================================================= */
const DEPO = {
  // Listeyi okur; anahtar yoksa ya da veri bozuksa boş liste döner
  oku(anahtar) {
    try {
      return JSON.parse(localStorage.getItem(anahtar)) || [];
    } catch (e) {
      return [];
    }
  },
  // Listeyi yazar. Depo doluysa (yaklaşık 5 MB) hata fırlatır; çağıran yakalamalı.
  yaz(anahtar, liste) {
    localStorage.setItem(anahtar, JSON.stringify(liste));
  },
  // Listenin sonuna bir kayıt ekler
  ekle(anahtar, kayit) {
    const liste = DEPO.oku(anahtar);
    liste.push(kayit);
    DEPO.yaz(anahtar, liste);
  }
};

// Admin panelinden eklenenleri sitenin verisine kat: sayfalar fark görmeden gösterir
DUYURULAR.push(...DEPO.oku("lokma-duyurular"));
URUNLER.push(...DEPO.oku("lokma-urunler"));

// Fiyatı "1.250 ₺" biçiminde yazar (Türkçe sayı biçimi)
function formatFiyat(tl) {
  return Number(tl).toLocaleString("tr-TR") + " ₺";
}

// "2026-11-01" -> "1 Kasım 2026"
function formatTarih(iso) {
  return new Date(iso).toLocaleDateString("tr-TR", {
    day: "numeric", month: "long", year: "numeric"
  });
}

// Kullanıcının yazdığı metni HTML'e güvenle koymak için özel karakterleri kaçırır.
// Örn. bir mesajda "<script>" yazılırsa kod olarak değil, düz yazı olarak görünür.
function guvenliMetin(metin) {
  return String(metin ?? "").replace(/[&<>"']/g, k => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[k]);
}

// Kategori id'sinden okunur adı bulur: "ana-yemek" -> "Ana Yemekler"
function kategoriAdi(id) {
  const k = MENU_CATEGORIES.find(c => c.id === id);
  return k ? k.title : id;
}
