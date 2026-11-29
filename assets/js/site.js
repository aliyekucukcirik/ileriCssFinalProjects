// ÖZEL EKLENEN JS: Ön yükleyiciyi güvenli şekilde kapatma ve yukarı çık butonu kontrolü
(function () {
  const preloader = document.getElementById("mimariPreloader");
  const yukariBtn = document.getElementById("yukariCikBtn");

  function preloaderKapat() {
    if (preloader && !preloader.classList.contains("gizlendi")) {
      preloader.classList.add("gizlendi");
    }
  }

  window.addEventListener("load", function () {
    window.setTimeout(preloaderKapat, 350);
  });

  // Sayfa veya ağ yavaş olsa dahi ekranın asılı kalmasını önleyen güvenlik süresi
  window.setTimeout(preloaderKapat, 1500);

  if (yukariBtn) {
    function kaydirmaKontrol() {
      if (window.scrollY > 320) {
        yukariBtn.classList.add("gorunur");
      } else {
        yukariBtn.classList.remove("gorunur");
      }
    }

    window.addEventListener("scroll", kaydirmaKontrol, { passive: true });
    kaydirmaKontrol();

    yukariBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();