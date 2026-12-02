# Lokma Bistro: 5 günlük bitirme planı (1-5 Aralık)

- Son yükleme: **6 Aralık**. Hedef: 5 Aralık'ta yüklemek, 6 Aralık yedek.
- Sunumlar: 7-13 Aralık.
- Yöntem: kodun büyük kısmını Claude yazar ve açıklar. Her gün bir kritik parça `TODO(ben)` olarak Ali'ye kalır (5-20 satır).

Durum (2 Ara): Gün 1-4 kodu bitti ve tarayıcıda doğrulandı. Ali'nin isteğiyle `TODO(ben)` parçaları da Claude tarafından yazıldı; öğrenme için `OGRENME-REHBERI.md`, rapor için `RAPOR-TASLAK.md` var. Kalan: Gün 5 (yayın, Drive, rapor, yükleme).

## Gün 1: 1 Ara, Pzt. Duyurular
- [ ] Ortak duyuru kodu `js/duyuru.js`: kart üretme, sıralama, modal
- [ ] Karta tıklayınca Bootstrap modal: başlık, tarih, görsel, `icerik` paragrafları, ek dosyalar
- [ ] `duyurular.html`: tüm duyurular, yeniden eskiye
- [ ] Ana sayfa "Öne Çıkan Lezzetler": `oneCikan` ürünleri, kategori filtresi
- **TODO(ben):** modalın içini tıklanan duyuruyla dolduran fonksiyon

## Gün 2: 2 Ara, Sal. Ürünler ve içerik sayfaları
- [ ] `menu.html?kategori=`: kategoriye göre ürün kartları
- [ ] `urun-detay.html?id=`: özellikler, açıklama, fiyat, görsel galerisi (ister)
- [ ] `sube.html?id=`: şube bilgileri (Birimlerimiz alt menüsü)
- [ ] Hakkımızda ve Misyon-Vizyon metinleri
- **TODO(ben):** `?id=` ile ürünü bulup sayfaya basan kısım

## Gün 3: 3 Ara, Çar. Formlar ve grafikler
- [ ] İletişim: Google Haritalar iframe ve şikâyet/öneri formu (başlık + içerik, `mailto:` ile müşteri temsilcisine gider)
- [ ] Rezervasyon formu: doğrulama ve başarı mesajı
- [ ] `rakamlarla.html`: Chart.js ile 3-4 grafik ve sayaçlar (Sayılarla KOÜ tarzı, kendi verimiz)
- **TODO(ben):** bir Chart.js grafiğini yazmak

## Gün 4: 4 Ara, Per. Yönetim paneli ve cila
- [ ] `admin/`: demo giriş, duyuru ekleme (başlık, içerik, PDF, Word, resim), ürün listesi ve düzenleme
- [ ] Kayıtlar localStorage'da tutulur, site data.js ile birleştirip gösterir (sunucu kodu yok)
- [ ] Erişilebilirlik turu (kontrast, klavye, alt metinler), renk paleti, mikro animasyonlar
- **TODO(ben):** yeni duyuruyu localStorage'a kaydeden fonksiyon

## Gün 5: 5 Ara, Cum. Yayın ve teslim
- [ ] GitHub Pages ile canlı link (push için Ali'nin onayı gerekir)
- [ ] Proje dosyalarını Drive'a yükle, linki al
- [ ] Rapor (hocanın formatıyla): şablon seçimi, özelleştirme, zorluklar ve çözümler, önce/sonra ekran görüntüleri, yenilikler
- [ ] İsterler listesini baştan sona kontrol et, `241307034.pdf` olarak e-destek'e yükle

## Ali'nin yapması gerekenler (koddan bağımsız)
- [ ] Excel kaydını Marco olarak güncelle
- [ ] Rapor formatı dosyasını bul ve projeye koy
- [ ] Rakip analizi: 3-4 restoran sitesi, rapora girecek
