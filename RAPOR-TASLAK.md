# Rapor Taslağı (hocanın formatına aktarılacak)

> Bu bir **içerik taslağıdır**. Hocanın verdiği rapor şablonuna kendi cümlelerinle aktar. `[DOLDUR]` yazan yerleri sen tamamlamalısın. Ekran görüntülerini (önce/sonra) `restoran/_sablon-orijinal/` ile kendi sitenden al.

**Öğrenci:** Ali Hamza Tekinbaş, 241307034
**Ders:** TBL303 Web Tasarımı, 2026-2027 Güz
**Proje:** Lokma Bistro: Restoran, Kafe ve Rezervasyon Yönetim Web Sitesi
**Proje dosyaları (Drive):** [DOLDUR: paylaşım linki, adının altına]
**Canlı site:** [DOLDUR: GitHub Pages linki]

---

## 1. Konu seçimi ve ön araştırma
- Sektör: Restoran/Kafe. Kocaeli'de üç şubesi olan, öğrenci dostu, kurgusal bir bistro.
- **Rakip analizi** [DOLDUR]: 3-4 restoran sitesini incele. Her biri için 2-3 madde yaz:
  - menü nasıl gösteriliyor
  - online rezervasyon var mı
  - mobilde nasıl görünüyor
  - eksikleri neler
- Kullanıcı beklentileri:
  - Menüyü ve fiyatı hızlı görmek
  - Telefonsuz rezervasyon
  - Şube konumu ve çalışma saatleri
  - Kampanyalardan haberdar olmak

## 2. Şablon seçimi
- İlk tercih Colorlib "Meal" şablonuydu. Ücretli sürüme geçtiği için ücretsiz ve aynı sektöre uygun **Marco** (Colorlib / ThemeWagon, Bootstrap 4, CC BY 3.0 lisansı) seçildi.
- Excel listesinde başka öğrenci tarafından kullanılmadığı kontrol edildi ve kayıt güncellendi. [DOLDUR: tarih]
- Marco'nun hazır sunduğu parçalar:
  - Responsive ızgara
  - Owl Carousel (slider)
  - Isotope (filtreli menü)
  - Linearicons ve Font Awesome ikonları
  - Blog kartı ve menü kartı tasarımları
- Marco'da olmayan ve projede yazılan parçalar:
  - Yönetim paneli
  - Grafik (Chart.js) sayfası
  - Formlar ve doğrulama
  - Ürün/şube detay sayfaları
- Lisans gereği footer'daki Colorlib bağlantısı korunmuştur.

## 3. Site yapısı
- Ana Sayfa
- Hakkımızda
- Misyon & Vizyon
- Menümüz → Kahvaltı / Ana Yemekler / Tatlılar / İçecekler (`menu.html?kategori=...`)
- Şubelerimiz (Birimlerimiz) → Umuttepe / İzmit Merkez / Kartepe (`sube.html?id=...`)
- Kampanyalar (tüm duyurular)
- Rezervasyon
- Rakamlarla Lokma
- İletişim
- Ürün detay sayfası (`urun-detay.html?id=...`)
- Yönetim Paneli (`admin/`)

## 4. Özelleştirme süreci
1. **Ortak header/footer:** şablonda her sayfada tekrar eden menü ve footer `js/layout.js` dosyasında tek yerden üretildi. Bir menü değişikliği tüm sayfalara yansıyor.
2. **Veri ve görünüm ayrımı:** ürün, duyuru ve şube bilgileri `js/data.js` içinde tutuldu. Sayfalar bu veriden JavaScript ile üretiliyor (`filter`, `sort`, `map`, `innerHTML`).
3. **Ana sayfa:**
   - Slider: 3 ürün, 5 saniyede bir otomatik geçiş, tıklayınca ürün detayı
   - Kampanyalar: en yeni 6 duyuru ve modal
   - Öne çıkan lezzetler: şablonun Isotope filtresi, kendi verimizle
4. **Ürün detay:**
   - Galeri
   - Fiyat ve açıklama
   - Porsiyon, kalori, hazırlanma süresi
   - İçindekiler ve alerjenler
   - Benzer ürünler
5. **Şube sayfaları:**
   - Adres, telefon, kapasite, çalışma saatleri
   - Olanaklar
   - Şubenin önerisi
   - Google Haritalar
6. **İletişim:**
   - Google Haritalar (API anahtarı gerektirmeyen embed)
   - Başlık ve içerik alanlı şikâyet/öneri formu; doğrulama sonrası müşteri temsilcisine `mailto:` ile e-posta
7. **Rezervasyon:**
   - Şube, tarih (bugünden itibaren 60 gün), saat, kişi sayısı, iletişim bilgileri
   - Telefon biçimi ve geçmiş saat kontrolü
   - Takip kodu
8. **Rakamlarla Lokma:** Sayılarla KOÜ sayfasından ilham alındı, veriler kurgusaldır.
   - 6 sayaç
   - Chart.js ile çubuk, halka, çizgi ve pasta grafik
   - Her grafiğin tablo karşılığı
9. **Yönetim paneli** (sunucu kodu yok):
   - Demo giriş
   - Duyuru ekleme: başlık, içerik, kapak resmi, PDF, Word ve resim eki
   - Ürün ekleme
   - Gelen şikâyet/öneriler ve rezervasyonların listesi
   - Silme
   - Veriler tarayıcının `localStorage` deposunda; site açılışta bunları kendi verisine katıyor.

[DOLDUR: her madde için önce/sonra ekran görüntüsü]

## 5. Renk, yazı tipi ve görsel kimlik
- Ana renk: Marco'nun kırmızısı `#f42f2c`. İştah açıcı, enerjik; restoran sektöründe yaygın.
- Koyu gri `#222` ile metin kontrastı sağlandı.
- Yazı tipi: Poppins. Modern, okunaklı ve Türkçe karakter desteği var.
- Görseller:
  - Şablonun yemek fotoğrafları
  - Fotoğrafı olmayan içecek ve tatlılar için projeye özel SVG çizimler
  - Tüm kart görselleri tek CSS kuralıyla aynı orana getirildi (`aspect-ratio` + `object-fit: cover`)

## 6. Erişilebilirlik
- "İçeriğe geç" bağlantısı
- Klavyede görünür odak çerçevesi
- Klavyeyle çalışan filtre düğmeleri
- Tüm görsellerde `alt` metni, form alanlarında `label`
- Hatalı alana otomatik odak; durum mesajları `aria-live` ile ekran okuyucuya duyuruluyor
- Slider görselleri üzerine koyu katman (yazı kontrastı)
- Grafiklerin tablo karşılığı
- İşletim sistemindeki "hareketi azalt" tercihine saygı

## 7. Yenilikçi eklemeler (sunumda belirtilecek)
1. Tek veri kaynağından üretilen sayfalar
2. Gerçekten çalışan yönetim paneli (eklenen içerik anında sitede)
3. Rezervasyon takip kodu ve şube sayfasından önceden seçili şube
4. Duyurulara doğrudan link (`duyurular.html#kis-menusu` modalı açar)
5. Grafiklerin tablo karşılığı ve animasyonlu sayaçlar
6. Kullanıcı metinlerine XSS koruması

## 8. Karşılaşılan zorluklar ve çözümler
| Zorluk | Çözüm |
|---|---|
| Seçilen Meal şablonu ücretli oldu | Ücretsiz ve sektöre uygun Marco'ya geçildi, Excel kaydı güncellendi |
| 9 menü öğesi orta genişlikteki ekranlarda tek satıra sığmadı | Mobil menüye geçiş sınırı 991 px'ten 1199 px'e çekildi |
| Şablonda başkasına ait bir Google Maps API anahtarı vardı | Satır kaldırıldı; harita API anahtarı gerektirmeyen iframe ile eklendi |
| Footer'daki koyu yazı kırmızı zeminde okunmuyordu | Footer metinleri beyaz yapıldı (kontrast) |
| Proje klasörü taşınırken `js/vendor` (jQuery, Bootstrap) kayboldu, sayfalar çalışmadı | Console'daki `$ is not defined` hatasından teşhis edildi, dosyalar şablonun kaynağından geri yüklendi |
| Duyuru kartları elle yazılınca bilgiler karıştı ve tekrarlandı | Kartlar `data.js`'ten JavaScript ile üretildi |
| Kare ve yatay görseller kartları farklı yükseklikte gösterdi | `aspect-ratio` ve `object-fit: cover` ile standartlaştırıldı |
| Şablonun `main.js`'i adresteki `#...` ile aynı id'li öğeyi bulamayınca hata veriyordu | Her duyuru kartına duyurunun id'si verildi |
| Sunucu olmadan veri saklama | `localStorage` + JSON; 5 MB sınırı için dosya başına 1 MB limiti ve anlaşılır hata mesajı |
| Bootstrap 4 beta sürümünde `.table-responsive` sınıfı yoktu, panel tablosu mobilde taştı | Sınıf `admin.css`'te tanımlandı |
| Git, PDF dosyasının satır sonlarını değiştirip bozabilirdi | `.gitattributes` ile PDF ikili dosya olarak işaretlendi |

[DOLDUR: kendi yaşadığın 1-2 zorluk, örneğin kaydedilmemiş dosya, yanlış yerde açılan Console, süslü parantez hatası]

## 9. Kullanılan teknolojiler
- HTML5, CSS3 (CSS değişkenleri, `aspect-ratio`)
- JavaScript (ES6+: arrow function, template literal, spread, `async/await`)
- Bootstrap 4, jQuery, Owl Carousel, Isotope (şablonla gelen)
- Chart.js 4 (CDN)
- Google Haritalar embed
- `localStorage` / `sessionStorage`, `FileReader`, `IntersectionObserver`
- Git; yayın için GitHub Pages

## 10. Sonuç
[DOLDUR: 4-5 cümle. Ne öğrendin, en zor kısım neydi, ileride ne eklerdin (ör. gerçek e-posta servisi, sunucu tarafı veritabanı, online sipariş)]
