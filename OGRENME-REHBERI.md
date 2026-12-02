# Lokma Bistro: Öğrenme ve Sunum Rehberi

Bu rehber, sunumda "bu kod ne yapıyor?" sorusuna cevap verebilmen için yazıldı. Sırayla oku, her bölümün sonundaki soruları kendin cevapla. Dosyaları VS Code'da yanına açarak okursan daha kolay olur.

**Çalıştırmak için:** VS Code terminalinde proje klasöründe `node serve.js` yaz, sonra tarayıcıda http://localhost:5500 adresini aç.

---

## 1. Büyük resim: site nasıl çalışıyor?

Sitede **sunucu kodu yok**. Her şey tarayıcıda çalışan HTML, CSS ve JavaScript'ten oluşuyor.

```
data.js  (bütün içerik: ürünler, duyurular, şubeler)
   │
   ├─> anasayfa.js ─> index.html        (slider, duyuru kartları, öne çıkanlar)
   ├─> duyuru.js   ─> index + duyurular.html (kartlar ve modal)
   ├─> urun.js     ─> menu.html, urun-detay.html
   ├─> sube.js     ─> sube.html
   ├─> formlar.js  ─> rezervasyon.html, iletisim.html ──┐
   └─> rakamlarla.js ─> rakamlarla.html                │ localStorage
                                                        │ (tarayıcının deposu)
admin/admin.js ─> admin/index.html  <───────────────────┘
layout.js ─> her sayfada header ve footer
```

**Ana fikir:** İçerik HTML'e tek tek yazılmadı. `data.js` içinde **tek bir yerde** duruyor. Her sayfa bu veriyi okuyup HTML'i JavaScript ile üretiyor. Yeni bir ürün eklemek için tek yapman gereken `data.js`'e bir kayıt eklemek (ya da yönetim panelini kullanmak). Menü, detay sayfası, öne çıkanlar ve panel hepsi kendiliğinden güncellenir.

### Her sayfada aynı kalıp
1. HTML'de boş bir kutu: `<div id="urun-listesi"></div>`
2. JS veriyi seçer: `URUNLER.filter(u => u.kategori === "tatli")`
3. Her kaydı HTML'e çevirir: `.map(u => \`<div>${u.ad}</div>\`)`
4. Hepsini birleştirir: `.join("")`
5. Kutuya koyar: `kutu.innerHTML = html`

Bunu sen yazdın (duyuru kartları). Diğer bütün sayfalar aynı kalıbın tekrarı.

---

## 2. İster → dosya haritası (sunumda bu sırayla göster)

| İster (ödev PDF'i) | Nerede? | Nasıl? |
|---|---|---|
| Responsive tasarım | Tüm sayfalar | Bootstrap 12 sütun ızgarası (`col-lg-4 col-md-6`). Mobilde menü 1199 px altında hamburger oluyor: `css/custom.css` |
| Üstte menü çubuğu, her sayfada aynı | `js/layout.js` → `renderHeader()` | Header tek yerden üretiliyor, her sayfa `<div id="site-header">` içerir |
| En az 3 öğeli, otomatik ilerleyen, tıklanabilir slider | `js/anasayfa.js` → `renderSlider()` | Owl Carousel, `autoplay: true`, 5 saniye. Her slayt bir `<a href="urun-detay.html?id=...">` |
| Detay sayfası: özellik, açıklama, fiyat, görseller | `js/urun.js` → `urunDetaySayfasi()` | Adresteki `?id=` okunur, ürün bulunur. Galeri, özellik tablosu, içindekiler, alerjenler |
| En az 5 duyuru, tıklanınca modal | `js/duyuru.js` | Bootstrap 4 modal. 8 duyuru var, ana sayfada en yeni 6 tanesi |
| "Daha Fazla" → tüm duyurular, yeniden eskiye | `duyurular.html` + `duyurulariSirala()` | `sort((a, b) => b.tarih.localeCompare(a.tarih))` |
| Duyuruya başlık, içerik, PDF, Word, resim eklenebilmesi | `admin/admin.js` → duyuru formu | `FileReader` ile dosya data URL'e çevrilir, `ekler` dizisine kaydedilir. Modalda indirme linki olur |
| Alt menüler (Ürünlerimiz, Birimlerimiz) | `layout.js` → `MENU_CATEGORIES`, `BRANCHES` | Menümüz (4 kategori) ve Şubelerimiz (3 şube) |
| Tek tık sayfalar | Hakkımızda, Misyon-Vizyon, İletişim | Doğrudan menüde |
| Google Haritalar'da işaretli konum | `iletisim.html`, `sube.js` | `maps.google.com/maps?q=...&output=embed` iframe'i (API anahtarı gerekmez) |
| Şikâyet/öneri formu, temsilciye e-posta | `js/formlar.js` → `iletisimFormu()` | Doğrulama → kayıt → `mailto:` bağlantısı temsilcinin adresine konu ve metinle hazır açılır |
| Footer: adres, telefon, sosyal medya, tasarımcı, tanıtım | `layout.js` → `renderFooter()` | `SITE` nesnesinden |
| Sunucu kodu olmayan yönetim paneli | `admin/` | Giriş, duyuru/ürün ekleme-silme, gelen mesajlar ve rezervasyonlar. `localStorage` |
| Sayılarla KOÜ gibi istatistik sayfası | `js/rakamlarla.js` | 6 sayaç + Chart.js ile 4 grafik (çubuk, halka, çizgi, pasta). Veriler bize ait |
| Erişilebilirlik | Her yerde | Bkz. bölüm 7 |

---

## 3. data.js: verinin kalbi

- **`URUNLER`** (satır 19): her ürün bir nesne `{ id, ad, kategori, fiyat, ... }`. `fiyat` sayı olarak tutuluyor, metin değil; böylece hesap yapılabilir ve `formatFiyat` ile "1.250 ₺" yazılır.
- **`DUYURULAR`** (satır 236): bilerek tarih sırasıyla yazılmadı. Sıralamayı kod yapıyor. Panelden eklenen bir duyuru dizinin sonuna gelse bile en üstte görünür.
- **`SUBELER`** (satır 344): şube bilgileri. Anahtarlar `layout.js`'teki `BRANCHES` id'leriyle aynı.
- **`DEPO`** (satır 386): `localStorage` için küçük bir yardımcı.
  - `localStorage` sadece **metin** saklar. Bu yüzden listeyi `JSON.stringify` ile metne çevirip yazıyoruz, `JSON.parse` ile geri okuyoruz.
  - `try/catch`: veri bozuksa site çökmesin, boş liste dönsün.
- Satır ~408: `DUYURULAR.push(...DEPO.oku("lokma-duyurular"))`. Panelden eklenenler sitenin verisine burada katılıyor. `...` (spread) listenin elemanlarını tek tek eklemek demek.
- **`guvenliMetin`** (satır 425): kullanıcının yazdığı metindeki `<`, `>` gibi karakterleri kaçırır. Biri mesajına `<script>` yazsa kod olarak çalışmaz, düz yazı olarak görünür. Buna **XSS koruması** denir.

**Kontrol soruları**
1. `fiyat: "210"` (metin) yazsaydık ne bozulurdu?
2. `localStorage`'a doğrudan bir dizi yazmaya çalışsak ne olur, neden `JSON.stringify` gerekiyor?

---

## 4. Duyurular ve modal (js/duyuru.js)

- `duyurulariGoster(kutuId, adet)`: senin yazdığın sırala → kes → map → innerHTML. Ana sayfa `adet = 6` verir, `duyurular.html` adet vermez (hepsi).
- Kart bir `<a href="duyurular.html#id">` linki. JS çalışırsa tıklama yakalanıp modal açılır (`e.preventDefault()`), JS çalışmazsa link yine doğru sayfaya gider.
- **Olay yetkilendirme** (`$(document).on("click", ".duyuru-kart", ...)`): dinleyici kartlara değil `document`'a konuyor. Çünkü kartlar sonradan JS ile üretiliyor; dinleyici önceden kurulsaydı o an sayfada kart olmadığı için hiçbir karta bağlanmazdı.
- `duyuruModaliniDoldur(d)`: `textContent` düz yazı koyar (güvenli), `innerHTML` HTML koyar (bu yüzden içine giren metin `guvenliMetin`'den geçiyor).
- `duyurular.html#kis-menusu` adresi: sayfa açılınca o duyurunun modalı açılır ve sayfa o karta kayar.

**Kontrol soruları**
1. Ana sayfada 6 yerine 3 duyuru göstermek için hangi satırda neyi değiştirirsin? (`js/anasayfa.js`)
2. `[...DUYURULAR].sort(...)` yerine `DUYURULAR.sort(...)` yazsaydık ne olurdu?

---

## 5. Ürün ve şube sayfaları (js/urun.js, js/sube.js)

- **Sorgu parametresi:** `menu.html?kategori=tatli` adresindeki `tatli`'yi `new URLSearchParams(location.search).get("kategori")` okur. Tek bir `menu.html` dosyası 4 kategorinin hepsini gösterir.
- Yanlış adres: `urun-detay.html?id=yok` boş sayfa yerine "Ürün bulunamadı" mesajı ve menüye dönüş linki gösterir.
- Galeri: küçük resim düğmelerine tıklanınca büyük resmin `src`'si değişir.
- "Bunları da beğenebilirsiniz": aynı kategoriden, kendisi hariç en fazla 3 ürün (`filter` + `slice`).
- Şube haritası: `encodeURIComponent` ile yer adı adrese uygun hale getirilir ("Ü" → "%C3%9C").

**Kontrol soruları**
1. Yeni bir kategori (örneğin "Çorbalar") eklemek için hangi iki dosyaya ne eklersin?
2. `encodeURIComponent` kullanmasaydık "İzmit Saat Kulesi" adresinde ne sorun çıkardı?

---

## 6. Formlar (js/formlar.js)

- **İki katmanlı doğrulama:**
  1. HTML'in kendi kuralları: `required`, `minlength`, `type="email"`, `min`/`max`.
  2. Bizim kurallarımız: telefon `^05\d{9}$` düzenli ifadesine uymalı, bugün için geçmiş saat seçilemez. Bunları `setCustomValidity` ile tarayıcının doğrulamasına ekliyoruz.
- `novalidate` + `was-validated`: tarayıcının kendi balonları yerine Bootstrap'in kırmızı/yeşil uyarıları görünür.
- Hata varsa **ilk hatalı alana odaklanılır**. Klavye ve ekran okuyucu kullananlar hatayı hemen bulur.
- Gönderilince kayıt `localStorage`'a yazılır ve yönetim panelinde görünür. Kullanıcıya bir takip kodu verilir.
- **E-posta mantığı:** sunucu olmadığı için gerçek bir e-posta gönderemeyiz. `mailto:musteri@lokmabistro.com?subject=...&body=...` bağlantısı kullanıcının e-posta programını alıcı, konu ve mesaj dolu olarak açar. Gerçek bir sitede bu adım EmailJS veya Formspree gibi bir servisle otomatik yapılır. Hoca sorarsa böyle anlat.

**Kontrol soruları**
1. Telefon kuralını sabit hat numaralarını da (0262...) kabul edecek şekilde nasıl değiştirirsin?
2. Form gönderilince sayfa neden yenilenmiyor?

---

## 7. Rakamlarla sayfası (js/rakamlarla.js)

- `ISTATISTIK` nesnesi **tek veri kaynağı**: hem grafikler hem de "Verileri tablo olarak göster" tabloları aynı veriden üretiliyor.
- Chart.js internetten (CDN) yükleniyor. İnternet yoksa `typeof Chart === "undefined"` kontrolü tabloları açık gösterir; sayfa yine işe yarar.
- Sayaçlar ekrana girince 0'dan hedefe sayar (`IntersectionObserver`). Kullanıcı işletim sisteminde "hareketi azalt" seçtiyse animasyon yapılmaz.
- Veriler kurgusal; ödev "KOÜ verilerini doğrudan kullanmayın" diyor.

**Kontrol sorusu:** 2027 yılını çubuk grafiğe eklemek için neyi değiştirirsin?

---

## 8. Yönetim paneli (admin/)

- **Giriş:** demo hesabı `admin` / `lokma2026`. Oturum `sessionStorage`'da tutulur, sekme kapanınca biter. **Sunumda dürüst ol:** şifre JS kodunun içinde görünür, bu gerçek bir güvenlik değil. Gerçek sistemde doğrulama sunucuda yapılır. Ödev sunucu kodu istemediği için bu bir arayüz gösterimi.
- **Dosya ekleme:** `FileReader.readAsDataURL` dosyayı `data:application/pdf;base64,...` biçiminde bir metne çevirir. Bu metin duyurunun içine kaydedilir; modalda `<a download>` bağlantısıyla indirilebilir.
- **1 MB sınırı:** `localStorage` yaklaşık 5 MB. Büyük dosyalar depoyu doldurur, bu yüzden her dosya 1 MB ile sınırlı ve depo dolarsa anlaşılır bir hata gösteriliyor.
- `async/await`: dosya okumak zaman alır. `await dosyaOku(dosya)` "dosya okunana kadar bekle, sonra devam et" demek.
- Silme: `data.js`'teki sabit kayıtlar silinemez, yalnızca panelden eklenenler silinebilir ("Kaynak" sütunu).

**Sınır:** `localStorage` her tarayıcıya özeldir. Panelden kendi bilgisayarında eklediğin duyuruyu hocanın bilgisayarı görmez. Sunumda bunu canlı göstereceksen panelden ekleme ile sitede görme adımlarını **aynı tarayıcıda** yap.

**Kontrol soruları**
1. Panelden eklediğin bir duyuru neden başka bir bilgisayarda görünmez?
2. `await` olmadan `dosyaOku` çağırsak `ekler` dizisine ne girerdi?

---

## 9. Erişilebilirlik ve yenilikler (sunumun "ek özellikler" kısmı)

Ödev, sunumda eklediğin yenilikleri belirtmeni istiyor. Hazır liste:

1. **Tek veri kaynağı + JS ile üretilen sayfalar:** içerik `data.js`'te, sayfalar veriden üretiliyor.
2. **Yönetim paneli** gerçekten çalışıyor: eklenen duyuru ve ürün anında sitede görünüyor; formlardan gelenler panelde listeleniyor.
3. **Rezervasyon takip kodu** ve şubeye göre önceden seçili form (`rezervasyon.html?sube=kartepe`).
4. **Şube sayfalarında** harita, olanaklar ve "şubenin önerisi" ürün kartı.
5. **Grafiklerin tablo karşılığı:** görme engelli kullanıcılar için.
6. **Erişilebilirlik:**
   - "İçeriğe geç" bağlantısı (skip link)
   - Klavyeyle görünür odak çerçevesi (`:focus-visible`)
   - Bütün görsellerde `alt`, formlarda `label`
   - Öne çıkanlar filtresi klavyeyle (Enter/Boşluk) çalışıyor
   - Hatalı form alanına otomatik odak
   - "Hareketi azalt" tercihine saygı
   - Koyu katmanla slider'da yazı kontrastı
7. **XSS koruması:** kullanıcı metinleri `guvenliMetin` ile kaçırılıyor.
8. **Duyuruya derin link:** `duyurular.html#kis-menusu` doğrudan o duyuruyu açıyor.

---

## 10. Hocanın sorabileceği sorular ve kısa cevaplar

- **"Neden sunucu yok, veriler nerede?"** Ödev sunucu kodu istemiyor. Sabit içerik `data.js`'te, panelden eklenenler tarayıcının `localStorage`'ında.
- **"Bu şablonun neresini sen değiştirdin?"** Header/footer tek dosyadan geliyor; bütün içerik veriden üretiliyor; slider, duyuru modalı, menü, detay, şube, form, istatistik ve panel sayfaları şablonda yoktu ya da boştu. Şablonun Owl Carousel ve Isotope eklentilerini kendi verimizle kullandık.
- **"Mobilde nasıl görünüyor?"** Tarayıcıda F12 → cihaz simgesi (Ctrl + Shift + M) ile telefona geçip göster.
- **"Form gerçekten e-posta atıyor mu?"** Sunucu olmadığı için `mailto:` ile kullanıcının e-posta programını hazır açıyor. Gerçek sistemde bir e-posta servisi kullanılır.
- **"Bir hata olursa nereye bakarsın?"** Tarayıcı Console'u (Ctrl + Shift + J). Hata mesajı dosya ve satırı gösterir.

---

## 11. Kendi kendine mini görevler (her biri 5 dakika)

1. `data.js`'e yeni bir içecek ekle (ör. "Taze Portakal Suyu"). Menü → İçecekler sayfasında göründüğünü kontrol et.
2. Ana sayfada 6 yerine 3 duyuru göster.
3. `css/custom.css`'te `--primary` rengini değiştir ve sitenin nasıl değiştiğine bak. Sonra geri al.
4. Yönetim panelinden PDF ekli bir duyuru ekle, ana sayfada modalı açıp PDF'i indir.
5. Rezervasyon formunu yanlış telefonla göndermeyi dene ve hata mesajını gör.
