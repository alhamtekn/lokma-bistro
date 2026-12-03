/* =========================================================
   Formlar: rezervasyon.html ve iletisim.html
   Sunucu kodu yok: gönderilen kayıtlar tarayıcıda (localStorage) saklanır
   ve yönetim panelinde (admin/) listelenir.
   Gerekenler: layout.js (BRANCHES, SITE), data.js (DEPO, guvenliMetin).
   ========================================================= */

// Kısa, okunabilir bir takip kodu üretir. Örn. "LB-K3F9Q2"
function takipKodu() {
  return "LB-" + Date.now().toString(36).toUpperCase().slice(-6);
}

// Bir alana özel hata mesajı koyar ("" = hata yok).
// setCustomValidity, tarayıcının kendi doğrulamasına bizim kuralımızı ekler.
function alanHatasi(alan, mesaj) {
  alan.setCustomValidity(mesaj);
  const kutu = alan.parentElement.querySelector(".invalid-feedback");
  if (kutu && mesaj) kutu.textContent = mesaj;
}

// Formu doğrular. Geçerliyse true döner; değilse Bootstrap'in kırmızı
// uyarılarını gösterir ve ilk hatalı alana odaklanır (klavye kullanıcıları için).
function formGecerliMi(form) {
  form.classList.add("was-validated");
  if (form.checkValidity()) return true;
  const ilkHata = form.querySelector(":invalid");
  if (ilkHata) ilkHata.focus();
  return false;
}

/* ---------- Rezervasyon ---------- */
function rezervasyonFormu() {
  const form = document.getElementById("rezervasyon-formu");
  const sube = form.elements.sube;
  const tarih = form.elements.tarih;
  const saat = form.elements.saat;
  const telefon = form.elements.telefon;

  // Şube seçenekleri layout.js'teki BRANCHES listesinden gelir
  sube.innerHTML = `<option value="">Şube seçin</option>` +
    BRANCHES.map(b => `<option value="${b.id}">${b.title}</option>`).join("");
  // Şube sayfasındaki "Bu şubeden rezervasyon" butonundan gelindiyse o şubeyi seç
  const gelen = new URLSearchParams(location.search).get("sube");
  if (BRANCHES.some(b => b.id === gelen)) sube.value = gelen;

  // Saat seçenekleri: 09:00 - 22:00 arası yarım saatte bir
  const saatler = [];
  for (let s = 9; s <= 22; s++) {
    saatler.push(String(s).padStart(2, "0") + ":00");
    if (s < 22) saatler.push(String(s).padStart(2, "0") + ":30");
  }
  saat.innerHTML = `<option value="">Saat seçin</option>` +
    saatler.map(x => `<option>${x}</option>`).join("");

  // Tarih: bugünden önce ve 60 günden sonra seçilemesin
  const bugun = new Date();
  const ileri = new Date();
  ileri.setDate(bugun.getDate() + 60);
  const iso = d => d.toLocaleDateString("sv-SE");        // "2026-12-02" biçimi (yerel saat)
  tarih.min = iso(bugun);
  tarih.max = iso(ileri);

  form.addEventListener("submit", function (e) {
    e.preventDefault();                                   // sayfa yenilenmesin

    // Özel kural 1: telefon 05xx xxx xx xx (boşluklar önemsiz)
    const tel = telefon.value.replace(/\D/g, "");
    alanHatasi(telefon, /^05\d{9}$/.test(tel) ? "" : "Telefonu 05xx xxx xx xx biçiminde yazın.");

    // Özel kural 2: bugün için geçmiş bir saat seçilemesin
    let saatHata = "";
    if (tarih.value === iso(bugun) && saat.value) {
      const [sa, dk] = saat.value.split(":").map(Number);
      if (sa * 60 + dk <= bugun.getHours() * 60 + bugun.getMinutes()) saatHata = "Bugün için ileri bir saat seçin.";
    }
    alanHatasi(saat, saatHata);

    if (!formGecerliMi(form)) return;

    const kayit = {
      kod: takipKodu(),
      sube: sube.value,
      tarih: tarih.value,
      saat: saat.value,
      kisi: Number(form.elements.kisi.value),
      ad: form.elements.ad.value.trim(),
      telefon: tel,
      eposta: form.elements.eposta.value.trim(),
      not: form.elements.not.value.trim(),
      olusturma: new Date().toISOString()
    };
    DEPO.ekle("lokma-rezervasyonlar", kayit);

    const subeAdi = BRANCHES.find(b => b.id === kayit.sube).title;
    document.getElementById("form-sonuc").innerHTML = `
      <div class="alert alert-success" role="status">
        <h4 class="alert-heading">Rezervasyon talebiniz alındı</h4>
        <p class="mb-1"><strong>${guvenliMetin(kayit.ad)}</strong>, ${subeAdi} için
           ${formatTarih(kayit.tarih)} ${kayit.saat}, ${kayit.kisi} kişi.</p>
        <p class="mb-0">Takip kodunuz: <strong>${kayit.kod}</strong>. Onay için sizi arayacağız.</p>
      </div>`;
    document.getElementById("form-sonuc").focus();
    form.reset();
    form.classList.remove("was-validated");
  });

  // Kullanıcı yazdıkça özel hata mesajlarını temizle (yoksa alan hep hatalı kalır)
  telefon.addEventListener("input", () => alanHatasi(telefon, ""));
  saat.addEventListener("change", () => alanHatasi(saat, ""));
  tarih.addEventListener("change", () => alanHatasi(saat, ""));
}

/* ---------- Şikâyet ve öneri ----------
   İSTER: başlık ve içerik alanı olan form; gönderildiğinde müşteri ilişkileri
   temsilcisine e-posta ile iletilme mantığı (sunucu kodu yazılmadan). */
function iletisimFormu() {
  const form = document.getElementById("iletisim-formu");
  document.getElementById("crm-eposta").textContent = SITE.crmEmail;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!formGecerliMi(form)) return;

    const mesaj = {
      kod: takipKodu(),
      tur: form.elements.tur.value,
      ad: form.elements.ad.value.trim(),
      eposta: form.elements.eposta.value.trim(),
      baslik: form.elements.baslik.value.trim(),
      icerik: form.elements.icerik.value.trim(),
      olusturma: new Date().toISOString()
    };
    DEPO.ekle("lokma-mesajlar", mesaj);

    // E-posta mantığı: mailto: bağlantısı kullanıcının e-posta programını
    // alıcı, konu ve metin dolu olarak açar. Gerçek bir sitede bu adım
    // EmailJS / Formspree gibi bir servisle otomatik yapılır.
    const konu = `[${mesaj.tur}] ${mesaj.baslik} (${mesaj.kod})`;
    const govde = `${mesaj.icerik}\n\n---\nGönderen: ${mesaj.ad} <${mesaj.eposta}>\nTakip kodu: ${mesaj.kod}`;
    const mailto = `mailto:${SITE.crmEmail}?subject=${encodeURIComponent(konu)}&body=${encodeURIComponent(govde)}`;

    document.getElementById("form-sonuc").innerHTML = `
      <div class="alert alert-success" role="status">
        <h4 class="alert-heading">Teşekkürler, ${guvenliMetin(mesaj.ad)}</h4>
        <p>${mesaj.tur} kaydınız <strong>${mesaj.kod}</strong> koduyla alındı ve müşteri ilişkileri
           temsilcimize (${SITE.crmEmail}) iletilmek üzere hazırlandı.</p>
        <a class="primary-btn text-uppercase" href="${mailto}">E-posta ile gönder</a>
      </div>`;
    document.getElementById("form-sonuc").focus();
    form.reset();
    form.classList.remove("was-validated");
  });
}
