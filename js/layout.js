/* =========================================================
   Ortak header ve footer (Marco şablonunun yapısıyla)
   Tüm sayfalar <div id="site-header"> ve <div id="site-footer">
   içerir; bu dosya ikisini de buradan doldurur. Böylece menü ve
   footer TEK yerden yönetilir ve her sayfada birebir aynı olur.
   ÖNEMLİ: main.js'ten ÖNCE yüklenmeli; mobil menüyü main.js,
   burada oluşturulan menüyü kopyalayarak üretir.
   ========================================================= */

const SITE = {
  name: "Lokma",
  nameAccent: "Bistro",
  slogan: "Ateşten sofraya, mevsimden tabağa.",
  address: "Kabaoğlu Mah. Baki Komsuoğlu Bulvarı No: 12, Umuttepe, İzmit / Kocaeli",
  phone: "+90 262 555 12 34",
  email: "info@lokmabistro.com",
  crmEmail: "musteri@lokmabistro.com", // şikayet/öneri formunun gideceği temsilci
  hours: [
    { days: "Pazartesi - Cuma", time: "08:00 - 23:00" },
    { days: "Cumartesi", time: "08:00 - 24:00" },
    { days: "Pazar", time: "09:00 - 23:00" }
  ],
  social: [
    { icon: "fa fa-instagram", label: "Instagram", url: "https://instagram.com/" },
    { icon: "fa fa-facebook", label: "Facebook", url: "https://facebook.com/" },
    { icon: "fa fa-twitter", label: "X (Twitter)", url: "https://x.com/" },
    { icon: "fa fa-youtube-play", label: "YouTube", url: "https://youtube.com/" }
  ],
  designer: {
    name: "Ali Hamza Tekinbaş",
    studentNo: "241307034",
    dept: "Kocaeli Üniversitesi - Bilişim Sistemleri Mühendisliği"
  }
};

// "Menümüz" alt menüsü -> menu.html?kategori=...
const MENU_CATEGORIES = [
  { id: "kahvalti", title: "Kahvaltı" },
  { id: "ana-yemek", title: "Ana Yemekler" },
  { id: "tatli", title: "Tatlılar" },
  { id: "icecek", title: "İçecekler" }
];

// "Şubelerimiz" alt menüsü (isterdeki "Birimlerimiz") -> sube.html?id=...
const BRANCHES = [
  { id: "umuttepe", title: "Umuttepe Şubesi" },
  { id: "izmit-merkez", title: "İzmit Merkez Şubesi" },
  { id: "kartepe", title: "Kartepe Şubesi" }
];

function renderHeader() {
  const page = document.body.dataset.page || "";
  const item = (name, href, text) =>
    `<li><a href="${href}"${page === name ? ' class="menu-active"' : ""}>${text}</a></li>`;
  const parent = (name, text, children) =>
    `<li class="menu-has-children${page === name ? " parent-active" : ""}"><a href="#">${text}</a><ul>${children}</ul></li>`;

  const catLinks = MENU_CATEGORIES
    .map(c => `<li><a href="menu.html?kategori=${c.id}">${c.title}</a></li>`)
    .join("");
  const branchLinks = BRANCHES
    .map(b => `<li><a href="sube.html?id=${b.id}">${b.title}</a></li>`)
    .join("");

  document.getElementById("site-header").innerHTML = `
    <a class="skip-link" href="#main">İçeriğe geç</a>
    <header id="header">
      <div class="header-top">
        <div class="container">
          <div class="row justify-content-center">
            <div id="logo">
              <a href="index.html" class="text-logo">${SITE.name} <span>${SITE.nameAccent}</span></a>
            </div>
          </div>
        </div>
      </div>
      <div class="container main-menu">
        <div class="row align-items-center justify-content-center d-flex">
          <nav id="nav-menu-container" aria-label="Ana menü">
            <ul class="nav-menu">
              ${item("index", "index.html", "Ana Sayfa")}
              ${item("hakkimizda", "hakkimizda.html", "Hakkımızda")}
              ${item("misyon-vizyon", "misyon-vizyon.html", "Misyon-Vizyon")}
              ${parent("menu", "Menümüz", catLinks)}
              ${parent("sube", "Şubelerimiz", branchLinks)}
              ${item("duyurular", "duyurular.html", "Kampanyalar")}
              ${item("rakamlarla", "rakamlarla.html", "Rakamlarla Biz")}
              ${item("rezervasyon", "rezervasyon.html", "Rezervasyon")}
              ${item("iletisim", "iletisim.html", "İletişim")}
            </ul>
          </nav>
        </div>
      </div>
    </header>`;
}

function renderFooter() {
  const year = new Date().getFullYear();
  const hours = SITE.hours
    .map(h => `<li class="d-flex justify-content-between"><span>${h.days}</span> <span>${h.time}</span></li>`)
    .join("");
  const socials = SITE.social
    .map(s => `<li><a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.label}"><i class="${s.icon}" aria-hidden="true"></i></a></li>`)
    .join("");

  document.getElementById("site-footer").innerHTML = `
    <footer class="footer-area">
      <div class="footer-widget-wrap">
        <div class="container">
          <div class="row section-gap">
            <div class="col-lg-3 col-md-6 col-sm-6">
              <div class="single-footer-widget">
                <h4>${SITE.name} ${SITE.nameAccent}</h4>
                <p>${SITE.slogan} Yerel üreticilerden gelen taze malzemelerle hazırladığımız
                   kahvaltı, ızgara ve tatlılarımızla 3 şubede misafirlerimizi ağırlıyoruz.</p>
              </div>
            </div>
            <div class="col-lg-3 col-md-6 col-sm-6">
              <div class="single-footer-widget">
                <h4>Çalışma Saatleri</h4>
                <ul class="hr-list">${hours}</ul>
              </div>
            </div>
            <div class="col-lg-3 col-md-6 col-sm-6">
              <div class="single-footer-widget">
                <h4>İletişim</h4>
                <ul class="footer-list">
                  <li><i class="fa fa-map-marker" aria-hidden="true"></i> ${SITE.address}</li>
                  <li><i class="fa fa-phone" aria-hidden="true"></i> <a href="tel:${SITE.phone.replace(/\s/g, "")}">${SITE.phone}</a></li>
                  <li><i class="fa fa-envelope" aria-hidden="true"></i> <a href="mailto:${SITE.email}">${SITE.email}</a></li>
                </ul>
              </div>
            </div>
            <div class="col-lg-3 col-md-6 col-sm-6">
              <div class="single-footer-widget">
                <h4>Web Tasarım</h4>
                <ul class="footer-list">
                  <li><i class="fa fa-user" aria-hidden="true"></i> ${SITE.designer.name}</li>
                  <li><i class="fa fa-id-card" aria-hidden="true"></i> ${SITE.designer.studentNo}</li>
                  <li><i class="fa fa-graduation-cap" aria-hidden="true"></i> ${SITE.designer.dept}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-bottom-wrap">
        <div class="container">
          <div class="row footer-bottom d-flex justify-content-between align-items-center">
            <!-- Şablon lisansı (CC BY 3.0): Colorlib bağlantısı kaldırılamaz. -->
            <p class="col-lg-8 col-md-6 footer-text m-0">
              &copy; ${year} ${SITE.name} ${SITE.nameAccent} | Tasarım: ${SITE.designer.name} |
              Şablon: <a href="https://colorlib.com" target="_blank" rel="noopener">Colorlib</a> &amp;
              <a href="https://themewagon.com" target="_blank" rel="noopener">ThemeWagon</a> |
              <a href="admin/index.html">Yönetim Paneli</a>
            </p>
            <ul class="col-lg-4 col-md-6 social-icons text-right">${socials}</ul>
          </div>
        </div>
      </div>
    </footer>
    <button class="to-top" type="button" aria-label="Sayfanın başına dön"><i class="fa fa-arrow-up" aria-hidden="true"></i></button>`;
}

function initToTop() {
  const toTop = document.querySelector(".to-top");
  const onScroll = () => toTop.classList.toggle("show", window.scrollY > 400);
  window.addEventListener("scroll", onScroll);
  onScroll();
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

// Yönetim paneli (admin/) bu dosyayı yalnızca SITE, MENU_CATEGORIES ve BRANCHES
// verileri için yükler; orada header/footer kutusu yok, o yüzden çizme.
if (document.getElementById("site-header")) {
  renderHeader();
  renderFooter();
  initToTop();
}
