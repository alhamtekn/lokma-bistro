/* =========================================================
   Yönetim paneli (sunucu kodu YOK)
   - Giriş: demo amaçlı; oturum sessionStorage'da (sekme kapanınca biter).
   - Eklenen duyuru/ürünler localStorage'a yazılır; sitenin data.js'i
     açılışta bunları DUYURULAR ve URUNLER dizilerine ekler.
   - Dosyalar (PDF, Word, resim) FileReader ile "data URL" metnine
     çevrilip kaydın içinde saklanır.
   Gerekenler: layout.js (MENU_CATEGORIES, BRANCHES), data.js (DEPO...).
   ========================================================= */

const DEMO_KULLANICI = { ad: "admin", sifre: "lokma2026" };   // gösterim amaçlı, gerçek bir sırrı yok
const MAKS_DOSYA = 1024 * 1024;                              // 1 MB: localStorage ~5 MB ile sınırlı

/* ---------- Yardımcılar ---------- */

// Site kökünden verilen yolu admin klasöründen görünür yapar ("img/a.jpg" -> "../img/a.jpg")
function yol(adres) {
  return !adres || adres.startsWith("data:") || adres.startsWith("http") ? adres : "../" + adres;
}

// "Kış Menüsü!" -> "kis-menusu-lx3k9" (adreste kullanılabilir, benzersiz id)
function idUret(metin) {
  const harf = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };
  const kok = metin.toLocaleLowerCase("tr-TR")
    .replace(/[çğıöşü]/g, h => harf[h])
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  return kok + "-" + Date.now().toString(36);
}

// Seçilen dosyayı data URL metnine çevirir (Promise: dosya okunması zaman alır)
function dosyaOku(dosya) {
  return new Promise((coz, reddet) => {
    if (dosya.size > MAKS_DOSYA) {
      reddet(new Error(`"${dosya.name}" 1 MB'tan büyük.`));
      return;
    }
    const okuyucu = new FileReader();
    okuyucu.onload = () => coz(okuyucu.result);
    okuyucu.onerror = () => reddet(new Error(`"${dosya.name}" okunamadı.`));
    okuyucu.readAsDataURL(dosya);
  });
}

// Form altındaki sonuç kutusuna mesaj yazar
function sonuc(form, tur, mesaj) {
  form.querySelector(".panel-sonuc").innerHTML =
    `<div class="alert alert-${tur} mb-0" role="status">${mesaj}</div>`;
}

// localStorage doluysa yazma hata verir; kullanıcıya anlaşılır mesaj göster
function depoHatasi(hata) {
  return hata.name === "QuotaExceededError"
    ? "Tarayıcı deposu doldu. Daha küçük dosyalar seçin ya da eski kayıtları silin."
    : guvenliMetin(hata.message);
}

/* ---------- Giriş / çıkış ---------- */
function oturumAcikMi() {
  return sessionStorage.getItem("lokma-admin") === "1";
}

function ekraniGuncelle() {
  const acik = oturumAcikMi();
  document.getElementById("giris-ekrani").classList.toggle("d-none", acik);
  document.getElementById("panel").classList.toggle("d-none", !acik);
  if (acik) hepsiniCiz();
}

document.getElementById("giris-formu").addEventListener("submit", e => {
  e.preventDefault();
  const ad = document.getElementById("kullanici").value.trim();
  const sifre = document.getElementById("sifre").value;
  const dogru = ad === DEMO_KULLANICI.ad && sifre === DEMO_KULLANICI.sifre;
  document.getElementById("giris-hata").classList.toggle("d-none", dogru);
  if (dogru) {
    sessionStorage.setItem("lokma-admin", "1");
    ekraniGuncelle();
  }
});

document.getElementById("cikis").addEventListener("click", () => {
  sessionStorage.removeItem("lokma-admin");
  ekraniGuncelle();
});

/* ---------- Özet kutuları ---------- */
function ozetCiz() {
  const kutular = [
    { simge: "fa-bullhorn", sayi: DUYURULAR.length, metin: "Duyuru" },
    { simge: "fa-cutlery", sayi: URUNLER.length, metin: "Ürün" },
    { simge: "fa-envelope", sayi: DEPO.oku("lokma-mesajlar").length, metin: "Şikâyet / öneri" },
    { simge: "fa-calendar", sayi: DEPO.oku("lokma-rezervasyonlar").length, metin: "Rezervasyon" }
  ];
  document.getElementById("ozet-kutulari").innerHTML = kutular.map(k => `
    <div class="col-md-3 col-6 mb-3">
      <div class="ozet-kutu"><i class="fa ${k.simge}" aria-hidden="true"></i><strong>${k.sayi}</strong>${k.metin}</div>
    </div>`).join("");
}

/* ---------- Duyurular ---------- */
const panelDuyuruIdleri = () => DEPO.oku("lokma-duyurular").map(d => d.id);

function duyuruTablosuCiz() {
  const panelde = panelDuyuruIdleri();
  const sirali = [...DUYURULAR].sort((a, b) => b.tarih.localeCompare(a.tarih));
  document.getElementById("duyuru-tablosu").innerHTML = `
    <thead><tr><th scope="col">Tarih</th><th scope="col">Başlık</th><th scope="col">Tür</th><th scope="col">Kaynak</th><th scope="col"><span class="sr-only">İşlemler</span></th></tr></thead>
    <tbody>${sirali.map(d => {
      const panelMi = panelde.includes(d.id);
      return `<tr>
        <td class="text-nowrap">${formatTarih(d.tarih)}</td>
        <td>${guvenliMetin(d.baslik)}${d.ekler && d.ekler.length ? ` <i class="fa fa-paperclip" title="${d.ekler.length} ek" aria-label="${d.ekler.length} ek"></i>` : ""}</td>
        <td>${guvenliMetin(d.tur)}</td>
        <td><span class="kaynak${panelMi ? " panel" : ""}">${panelMi ? "Panel" : "data.js"}</span></td>
        <td class="text-nowrap">
          <a href="../duyurular.html#${encodeURIComponent(d.id)}" target="_blank" rel="noopener" class="btn btn-sm btn-outline-secondary">Gör</a>
          ${panelMi ? `<button type="button" class="btn btn-sm btn-outline-danger" data-sil-duyuru="${d.id}">Sil</button>` : ""}
        </td>
      </tr>`;
    }).join("")}</tbody>`;
}

document.getElementById("duyuru-formu").addEventListener("submit", async function (e) {
  e.preventDefault();
  const form = this;
  form.classList.add("was-validated");
  if (!form.checkValidity()) return;

  try {
    // Ekler: her dosya girişi doluysa okunur ve { ad, tur, url } olarak eklenir
    const ekler = [];
    for (const [alanId, tur] of [["d-pdf", "pdf"], ["d-word", "word"], ["d-resim", "resim"]]) {
      const dosya = document.getElementById(alanId).files[0];
      if (dosya) ekler.push({ ad: dosya.name, dosyaAdi: dosya.name, tur, url: await dosyaOku(dosya) });
    }
    const kapak = document.getElementById("d-gorsel").files[0];

    const baslik = document.getElementById("d-baslik").value.trim();
    const kayit = {
      id: idUret(baslik),
      baslik,
      tarih: document.getElementById("d-tarih").value,
      tur: document.getElementById("d-tur").value,
      gorsel: kapak ? await dosyaOku(kapak) : "img/b1.jpg",
      ozet: document.getElementById("d-ozet").value.trim(),
      // Boş satırla ayrılmış her blok bir paragraf olur
      icerik: document.getElementById("d-icerik").value.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean),
      ekler
    };

    DEPO.ekle("lokma-duyurular", kayit);   // kalıcı kayıt
    DUYURULAR.push(kayit);                  // bu sayfadaki listeye de ekle
    form.reset();
    form.classList.remove("was-validated");
    document.getElementById("d-tarih").value = new Date().toLocaleDateString("sv-SE");
    sonuc(form, "success", `"${guvenliMetin(baslik)}" yayınlandı. <a href="../duyurular.html#${kayit.id}" target="_blank" rel="noopener">Sitede gör</a>`);
    hepsiniCiz();
  } catch (hata) {
    sonuc(form, "danger", depoHatasi(hata));
  }
});

/* ---------- Ürünler ---------- */
const panelUrunIdleri = () => DEPO.oku("lokma-urunler").map(u => u.id);
const virgulListesi = metin => metin.split(",").map(x => x.trim()).filter(Boolean);

function urunTablosuCiz() {
  const panelde = panelUrunIdleri();
  document.getElementById("urun-tablosu").innerHTML = `
    <thead><tr><th scope="col"><span class="sr-only">Görsel</span></th><th scope="col">Ürün</th><th scope="col">Kategori</th><th scope="col">Fiyat</th><th scope="col">Kaynak</th><th scope="col"><span class="sr-only">İşlemler</span></th></tr></thead>
    <tbody>${URUNLER.map(u => {
      const panelMi = panelde.includes(u.id);
      return `<tr>
        <td><img class="tablo-gorsel" src="${yol(u.gorseller[0])}" alt=""></td>
        <td>${guvenliMetin(u.ad)}${u.oneCikan ? ' <i class="fa fa-star text-warning" title="Öne çıkan" aria-label="Öne çıkan"></i>' : ""}</td>
        <td>${kategoriAdi(u.kategori)}</td>
        <td class="text-nowrap">${formatFiyat(u.fiyat)}</td>
        <td><span class="kaynak${panelMi ? " panel" : ""}">${panelMi ? "Panel" : "data.js"}</span></td>
        <td class="text-nowrap">
          <a href="../urun-detay.html?id=${encodeURIComponent(u.id)}" target="_blank" rel="noopener" class="btn btn-sm btn-outline-secondary">Gör</a>
          ${panelMi ? `<button type="button" class="btn btn-sm btn-outline-danger" data-sil-urun="${u.id}">Sil</button>` : ""}
        </td>
      </tr>`;
    }).join("")}</tbody>`;
}

document.getElementById("urun-formu").addEventListener("submit", async function (e) {
  e.preventDefault();
  const form = this;
  form.classList.add("was-validated");
  if (!form.checkValidity()) return;

  try {
    const dosyalar = [...document.getElementById("u-gorsel").files];
    const gorseller = [];
    for (const dosya of dosyalar) gorseller.push(await dosyaOku(dosya));

    const ad = document.getElementById("u-ad").value.trim();
    const kayit = {
      id: idUret(ad),
      ad,
      kategori: document.getElementById("u-kategori").value,
      fiyat: Number(document.getElementById("u-fiyat").value),
      kisaAciklama: document.getElementById("u-kisa").value.trim(),
      aciklama: document.getElementById("u-aciklama").value.trim(),
      ozellikler: {
        porsiyon: document.getElementById("u-porsiyon").value.trim(),
        kalori: document.getElementById("u-kalori").value.trim(),
        hazirlanma: document.getElementById("u-sure").value.trim(),
        icindekiler: virgulListesi(document.getElementById("u-icindekiler").value),
        alerjenler: virgulListesi(document.getElementById("u-alerjen").value)
      },
      gorseller: gorseller.length ? gorseller : ["img/g1.jpg"],   // görsel seçilmezse varsayılan
      slider: null,
      oneCikan: document.getElementById("u-onecikan").checked
    };

    DEPO.ekle("lokma-urunler", kayit);
    URUNLER.push(kayit);
    form.reset();
    form.classList.remove("was-validated");
    sonuc(form, "success", `"${guvenliMetin(ad)}" menüye eklendi. <a href="../urun-detay.html?id=${kayit.id}" target="_blank" rel="noopener">Sitede gör</a>`);
    hepsiniCiz();
  } catch (hata) {
    sonuc(form, "danger", depoHatasi(hata));
  }
});

/* ---------- Mesajlar ve rezervasyonlar ---------- */
function mesajlariCiz() {
  const mesajlar = DEPO.oku("lokma-mesajlar").slice().reverse();   // en yeni üstte
  document.getElementById("mesaj-listesi").innerHTML = mesajlar.length
    ? mesajlar.map(m => `
      <article class="mesaj-kart">
        <span class="mesaj-tur">${guvenliMetin(m.tur)}</span> · <small class="text-muted">${new Date(m.olusturma).toLocaleString("tr-TR")} · ${guvenliMetin(m.kod)}</small>
        <h3>${guvenliMetin(m.baslik)}</h3>
        <p class="mb-2">${guvenliMetin(m.icerik)}</p>
        <small>${guvenliMetin(m.ad)} &lt;${guvenliMetin(m.eposta)}&gt;</small>
        <div class="mt-2">
          <a class="btn btn-sm btn-outline-secondary" href="mailto:${encodeURIComponent(m.eposta)}?subject=${encodeURIComponent("Ynt: " + m.baslik)}">Yanıtla</a>
          <button type="button" class="btn btn-sm btn-outline-danger" data-sil-mesaj="${guvenliMetin(m.kod)}">Sil</button>
        </div>
      </article>`).join("")
    : `<p class="bos-liste">Henüz mesaj yok. İletişim sayfasındaki formdan gönderilenler burada görünür.</p>`;
}

function rezervasyonlariCiz() {
  const liste = DEPO.oku("lokma-rezervasyonlar")
    .sort((a, b) => (a.tarih + a.saat).localeCompare(b.tarih + b.saat));   // en yakın tarih üstte
  const subeAdi = id => (BRANCHES.find(b => b.id === id) || { title: id }).title;
  document.getElementById("rezervasyon-tablosu").innerHTML = liste.length
    ? `<thead><tr><th scope="col">Kod</th><th scope="col">Tarih</th><th scope="col">Şube</th><th scope="col">Kişi</th><th scope="col">Ad</th><th scope="col">Telefon</th><th scope="col">Not</th><th scope="col"><span class="sr-only">İşlemler</span></th></tr></thead>
       <tbody>${liste.map(r => `<tr>
         <td>${guvenliMetin(r.kod)}</td>
         <td class="text-nowrap">${formatTarih(r.tarih)} ${guvenliMetin(r.saat)}</td>
         <td>${subeAdi(r.sube)}</td>
         <td>${Number(r.kisi)}</td>
         <td>${guvenliMetin(r.ad)}</td>
         <td><a href="tel:${guvenliMetin(r.telefon)}">${guvenliMetin(r.telefon)}</a></td>
         <td>${guvenliMetin(r.not || "-")}</td>
         <td><button type="button" class="btn btn-sm btn-outline-danger" data-sil-rezervasyon="${guvenliMetin(r.kod)}">Sil</button></td>
       </tr>`).join("")}</tbody>`
    : `<tbody><tr><td class="bos-liste">Henüz rezervasyon yok. Rezervasyon sayfasındaki formdan gelenler burada görünür.</td></tr></tbody>`;
}

/* ---------- Silme (tek dinleyici: olay yetkilendirme) ---------- */
document.getElementById("panel").addEventListener("click", e => {
  const btn = e.target.closest("button");
  if (!btn) return;
  const { silDuyuru, silUrun, silMesaj, silRezervasyon } = btn.dataset;

  if (silDuyuru && confirm("Bu duyuru silinsin mi?")) {
    DEPO.yaz("lokma-duyurular", DEPO.oku("lokma-duyurular").filter(d => d.id !== silDuyuru));
    DUYURULAR.splice(DUYURULAR.findIndex(d => d.id === silDuyuru), 1);
  } else if (silUrun && confirm("Bu ürün silinsin mi?")) {
    DEPO.yaz("lokma-urunler", DEPO.oku("lokma-urunler").filter(u => u.id !== silUrun));
    URUNLER.splice(URUNLER.findIndex(u => u.id === silUrun), 1);
  } else if (silMesaj && confirm("Bu mesaj silinsin mi?")) {
    DEPO.yaz("lokma-mesajlar", DEPO.oku("lokma-mesajlar").filter(m => m.kod !== silMesaj));
  } else if (silRezervasyon && confirm("Bu rezervasyon silinsin mi?")) {
    DEPO.yaz("lokma-rezervasyonlar", DEPO.oku("lokma-rezervasyonlar").filter(r => r.kod !== silRezervasyon));
  } else {
    return;
  }
  hepsiniCiz();
});

document.getElementById("depo-temizle").addEventListener("click", () => {
  if (!confirm("Panelden eklenen tüm duyuru, ürün, mesaj ve rezervasyonlar silinsin mi? Bu işlem geri alınamaz.")) return;
  ["lokma-duyurular", "lokma-urunler", "lokma-mesajlar", "lokma-rezervasyonlar"].forEach(k => localStorage.removeItem(k));
  location.reload();
});

/* ---------- Başlangıç ---------- */
function hepsiniCiz() {
  ozetCiz();
  duyuruTablosuCiz();
  urunTablosuCiz();
  mesajlariCiz();
  rezervasyonlariCiz();
}

document.getElementById("u-kategori").innerHTML =
  MENU_CATEGORIES.map(c => `<option value="${c.id}">${c.title}</option>`).join("");
document.getElementById("d-tarih").value = new Date().toLocaleDateString("sv-SE");
ekraniGuncelle();
