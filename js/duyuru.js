/* =========================================================
   Duyurular: ana sayfa ve duyurular.html'in ORTAK kodu
   Gerekenler: data.js (DUYURULAR, formatTarih), jQuery ve Bootstrap JS.
   İSTER: en az 5 duyuru, tıklanınca modal, tüm duyurular yeniden eskiye.
   ========================================================= */

// Yeniden eskiye sıralı bir KOPYA döndürür ([...] kopyası: asıl dizi bozulmasın)
function duyurulariSirala(liste) {
  return [...liste].sort((a, b) => b.tarih.localeCompare(a.tarih));
}

// Tek bir duyuruyu kart HTML'ine çevirir.
// Kartın tamamı bir link: JS kapalıysa duyurular.html'de o duyuruya gider,
// JS açıksa tıklama yakalanır ve modal açılır.
// Kutunun id'si duyurunun id'si: duyurular.html#kis-menusu adresi sayfayı o karta kaydırır
// (şablonun main.js'i adresteki #... ile aynı id'li öğeyi arıyor).
function duyuruKarti(d) {
  return `
    <div class="col-lg-4 col-md-6 single-blog" id="${d.id}">
      <a class="duyuru-kart" href="duyurular.html#${d.id}" data-id="${d.id}" aria-haspopup="dialog">
        <div class="thumb"><img class="img-fluid" src="${d.gorsel}" alt=""></div>
        <p class="date">${formatTarih(d.tarih)}</p>
        <span class="duyuru-tur">${guvenliMetin(d.tur)}</span>
        <h4>${guvenliMetin(d.baslik)}</h4>
        <p>${guvenliMetin(d.ozet)}</p>
        <span class="duyuru-devam">Devamını oku <span class="lnr lnr-arrow-right" aria-hidden="true"></span></span>
      </a>
    </div>`;
}

// Duyuruları sıralayıp verilen kutuya basar. adet verilmezse hepsi gösterilir.
function duyurulariGoster(kutuId, adet) {
  let liste = duyurulariSirala(DUYURULAR);
  if (adet) liste = liste.slice(0, adet);
  document.getElementById(kutuId).innerHTML = liste.map(duyuruKarti).join("");
}

/* ---------- Modal ----------
   Bootstrap 4 modal iskeleti. Sayfaya bir kez eklenir, her tıklamada
   içi o duyurunun bilgileriyle yeniden doldurulur. */
function duyuruModaliKur() {
  document.body.insertAdjacentHTML("beforeend", `
    <div class="modal fade" id="duyuru-modal" tabindex="-1" role="dialog"
         aria-labelledby="duyuru-modal-baslik" aria-hidden="true">
      <div class="modal-dialog modal-lg modal-dialog-centered" role="document">
        <div class="modal-content">
          <div class="modal-header">
            <h4 class="modal-title" id="duyuru-modal-baslik"></h4>
            <button type="button" class="close" data-dismiss="modal" aria-label="Kapat">
              <span aria-hidden="true">&times;</span>
            </button>
          </div>
          <div class="modal-body">
            <img id="duyuru-modal-gorsel" class="img-fluid mb-3" src="" alt="">
            <p class="duyuru-modal-tarih" id="duyuru-modal-tarih"></p>
            <div id="duyuru-modal-icerik"></div>
          </div>
          <div class="modal-footer">
            <a href="rezervasyon.html" class="primary-btn text-uppercase">Rezervasyon Yap</a>
          </div>
        </div>
      </div>
    </div>`);

  // Olay yetkilendirme (event delegation): dinleyiciyi tek tek kartlara değil
  // document'a koyuyoruz. Kartlar sonradan JS ile üretilse de tıklama yakalanır.
  $(document).on("click", ".duyuru-kart", function (e) {
    e.preventDefault();                     // linkin sayfa değiştirmesini engelle
    duyuruAc(this.dataset.id);
  });
}

// id'si verilen duyuruyu bulup modalda açar
function duyuruAc(id) {
  const d = DUYURULAR.find(x => x.id === id);
  if (!d) return;                           // yanlış id: hiçbir şey yapma
  duyuruModaliniDoldur(d);
  $("#duyuru-modal").modal("show");
}

// Modalın içini tıklanan duyuru (d) ile doldurur.
// textContent: düz yazı koyar (HTML olarak yorumlanmaz, güvenli).
// innerHTML  : HTML koyar; bu yüzden içine giren metni guvenliMetin'den geçiriyoruz.
function duyuruModaliniDoldur(d) {
  document.getElementById("duyuru-modal-baslik").textContent = d.baslik;
  document.getElementById("duyuru-modal-tarih").textContent = d.tur + " · " + formatTarih(d.tarih);

  const gorsel = document.getElementById("duyuru-modal-gorsel");
  gorsel.src = d.gorsel || "";
  gorsel.alt = d.baslik;

  // icerik bir dizi: her eleman bir paragraf -> <p>...</p>
  const paragraflar = (d.icerik || []).map(p => `<p>${guvenliMetin(p)}</p>`).join("");
  document.getElementById("duyuru-modal-icerik").innerHTML = paragraflar + eklerHtml(d.ekler);
}

// Ek dosyalar (PDF, Word, resim) için indirme bağlantıları üretir.
// İSTER: duyuruya başlık, içerik, PDF, Word ve resim eklenebilmeli.
function eklerHtml(ekler) {
  if (!ekler || ekler.length === 0) return "";
  const simge = { pdf: "fa-file-pdf-o", word: "fa-file-word-o", resim: "fa-file-image-o" };
  const satirlar = ekler.map(e => `
    <li>
      <a href="${e.url}" download="${guvenliMetin(e.dosyaAdi || e.ad)}" target="_blank" rel="noopener">
        <i class="fa ${simge[e.tur] || "fa-file-o"}" aria-hidden="true"></i>
        ${guvenliMetin(e.ad)} <small>(${e.tur.toUpperCase()})</small>
      </a>
    </li>`).join("");
  return `<h5 class="duyuru-ekler-baslik">Ekler</h5><ul class="duyuru-ekler">${satirlar}</ul>`;
}
