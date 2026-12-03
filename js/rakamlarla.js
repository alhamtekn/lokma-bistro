/* =========================================================
   rakamlarla.html: sayaçlar ve Chart.js grafikleri
   İSTER: "Sayılarla KOÜ" sayfası gibi istatistikleri grafiklerle sunmak.
   Veriler Lokma Bistro için kurgulanmıştır (KOÜ verileri kullanılmadı).
   Gerekenler: Chart.js (CDN), data.js (URUNLER).
   ========================================================= */

// Tek veri kaynağı: hem grafik hem erişilebilir tablo buradan üretilir
const ISTATISTIK = {
  sayaclar: [
    { simge: "lnr-store", deger: 3, metin: "Şube" },
    { simge: "lnr-users", deger: 186000, metin: "Misafir (2026)" },
    { simge: "lnr-dinner", deger: URUNLER.length, metin: "Menüdeki ürün" },
    { simge: "lnr-briefcase", deger: 42, metin: "Çalışan" },
    { simge: "lnr-calendar-full", deger: 9640, metin: "Online rezervasyon" },
    { simge: "lnr-star", deger: 4.8, metin: "Ortalama puan", ondalik: 1 }
  ],
  grafikler: [
    {
      id: "grafik-yillik",
      baslik: "Yıllara Göre Misafir Sayısı",
      tur: "bar",
      etiketler: ["2019", "2020", "2021", "2022", "2023", "2024", "2025", "2026"],
      seriler: [{ ad: "Misafir", veri: [21000, 14500, 32000, 61000, 88000, 112000, 141000, 186000] }],
      not: "2020'deki düşüş pandemi kısıtlamalarından, 2022 ve 2026'daki artış yeni şubelerden kaynaklanıyor."
    },
    {
      id: "grafik-sube",
      baslik: "Şubelere Göre Misafir Dağılımı (2026)",
      tur: "doughnut",
      etiketler: ["Umuttepe", "İzmit Merkez", "Kartepe"],
      seriler: [{ ad: "Misafir", veri: [82000, 64000, 40000] }]
    },
    {
      id: "grafik-aylik",
      baslik: "Aylara Göre Online Rezervasyon (2026)",
      tur: "line",
      etiketler: ["Oca", "Şub", "Mar", "Nis", "May", "Haz", "Tem", "Ağu", "Eyl", "Eki", "Kas"],
      seriler: [
        { ad: "2026", veri: [520, 610, 700, 760, 880, 940, 1010, 990, 870, 1120, 1240] },
        { ad: "2025", veri: [410, 450, 520, 580, 640, 700, 760, 740, 650, 720, 790] }
      ]
    },
    {
      id: "grafik-kategori",
      baslik: "Kategorilere Göre Satış Payı (%)",
      tur: "pie",
      etiketler: ["Kahvaltı", "Ana Yemekler", "Tatlılar", "İçecekler"],
      seriler: [{ ad: "Pay (%)", veri: [28, 41, 14, 17] }]
    }
  ]
};

// Marco'nun kırmızısıyla uyumlu, birbirinden ayırt edilebilen renkler
const RENKLER = ["#f42f2c", "#222222", "#f39c12", "#2e86c1", "#27ae60", "#8e44ad"];

// Sayıyı Türkçe biçimde yazar: 186000 -> "186.000", 4.8 -> "4,8"
function sayiYaz(n, ondalik = 0) {
  return n.toLocaleString("tr-TR", { minimumFractionDigits: ondalik, maximumFractionDigits: ondalik });
}

/* ---------- Sayaçlar ---------- */
function sayaclariCiz() {
  const kutu = document.getElementById("sayaclar");
  kutu.innerHTML = ISTATISTIK.sayaclar.map(s => `
    <div class="col-lg-2 col-md-4 col-6 mb-4">
      <div class="sayac">
        <span class="lnr ${s.simge}" aria-hidden="true"></span>
        <strong class="sayac-deger" data-hedef="${s.deger}" data-ondalik="${s.ondalik || 0}">${sayiYaz(s.deger, s.ondalik)}</strong>
        <span>${s.metin}</span>
      </div>
    </div>`).join("");

  // Hareket azaltma tercihi açıksa (erişilebilirlik) animasyon yapma, son değer kalsın
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

  // Sayaçlar ekrana girince 0'dan hedefe doğru say
  const gozcu = new IntersectionObserver((girdiler) => {
    girdiler.forEach(g => {
      if (!g.isIntersecting) return;
      const el = g.target;
      const hedef = Number(el.dataset.hedef);
      const ondalik = Number(el.dataset.ondalik);
      const sure = 1500;
      const baslangic = performance.now();
      function adim(simdi) {
        const oran = Math.min((simdi - baslangic) / sure, 1);
        el.textContent = sayiYaz(hedef * oran, ondalik);
        if (oran < 1) requestAnimationFrame(adim);
      }
      requestAnimationFrame(adim);
      gozcu.unobserve(el);                       // her sayaç bir kez saysın
    });
  }, { threshold: 0.5 });
  kutu.querySelectorAll(".sayac-deger").forEach(el => gozcu.observe(el));
}

/* ---------- Grafikler ---------- */
function grafikleriCiz() {
  const kutu = document.getElementById("grafikler");

  // Her grafik için: başlık, tuval (canvas) ve aynı verinin tablosu.
  // Tablo, ekran okuyucu kullananlar ve grafiği göremeyenler için.
  kutu.innerHTML = ISTATISTIK.grafikler.map(g => `
    <div class="col-lg-6 mb-5">
      <figure class="grafik-kart">
        <figcaption><h3>${g.baslik}</h3></figcaption>
        <div class="grafik-tuval"><canvas id="${g.id}" role="img" aria-label="${g.baslik} grafiği. Veriler aşağıdaki tabloda."></canvas></div>
        ${g.not ? `<p class="grafik-not">${g.not}</p>` : ""}
        <details>
          <summary>Verileri tablo olarak göster</summary>
          <table class="table table-sm mt-2">
            <thead><tr><th scope="col"></th>${g.seriler.map(s => `<th scope="col">${s.ad}</th>`).join("")}</tr></thead>
            <tbody>${g.etiketler.map((e, i) => `
              <tr><th scope="row">${e}</th>${g.seriler.map(s => `<td>${sayiYaz(s.veri[i])}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </details>
      </figure>
    </div>`).join("");

  // İnternet yoksa Chart.js (CDN) yüklenemez: tablolar açık kalsın, sayfa yine işe yarasın
  if (typeof Chart === "undefined") {
    kutu.querySelectorAll("details").forEach(d => d.open = true);
    return;
  }

  Chart.defaults.font.family = "Poppins, sans-serif";
  Chart.defaults.color = "#555";

  ISTATISTIK.grafikler.forEach(g => {
    const daireMi = g.tur === "pie" || g.tur === "doughnut";
    new Chart(document.getElementById(g.id), {
      type: g.tur,
      data: {
        labels: g.etiketler,
        datasets: g.seriler.map((s, i) => ({
          label: s.ad,
          data: s.veri,
          // Daire grafikte her dilim ayrı renk; diğerlerinde her seri ayrı renk
          backgroundColor: daireMi ? RENKLER : RENKLER[i],
          borderColor: daireMi ? "#fff" : RENKLER[i],
          borderWidth: 2,
          tension: 0.3,                                // çizgi grafikte yumuşak kıvrım
          borderRadius: g.tur === "bar" ? 6 : 0
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: daireMi || g.seriler.length > 1, position: "bottom" },
          tooltip: { callbacks: { label: c => ` ${c.dataset.label}: ${sayiYaz(c.parsed.y ?? c.parsed)}` } }
        },
        scales: daireMi ? {} : { y: { beginAtZero: true, ticks: { callback: v => sayiYaz(v) } } }
      }
    });
  });
}

sayaclariCiz();
grafikleriCiz();
