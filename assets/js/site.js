// ÖZEL EKLENEN JS: Her F5 / yenilemede sayfaya özel çizimi gösterip kapatan kontrol
(function () {
  var preloader = document.getElementById("mimariPreloader");
  var gecisKatmani = document.getElementById("sayfaGecisKatmani");
  var acilisGruplari = document.querySelectorAll("#acilisSvgSahne .sayfa-cizim-grup");
  var gecisGruplari = document.querySelectorAll("#gecisSvgSahne .sayfa-cizim-grup");
  var yukariBtn = document.getElementById("yukariCikBtn");

  function grubuAktifEt(liste, anahtar) {
    for (var i = 0; i < liste.length; i++) {
      var grup = liste[i];
      if (grup.getAttribute("data-sayfa") === anahtar) {
        grup.classList.add("aktif-cizim");
      } else {
        grup.classList.remove("aktif-cizim");
      }
    }
  }

  function sayfaAnahtariBul(kaynak) {
    var temiz = (kaynak || "").split("#")[0].split("?")[0].toLowerCase();
    if (temiz.indexOf("akademik") !== -1) {
      return "akademik";
    }
    if (temiz.indexOf("yayinlar") !== -1) {
      return "yayinlar";
    }
    if (temiz.indexOf("deri-atolyesi") !== -1) {
      return "deri-atolyesi";
    }
    if (temiz.indexOf("iletisim") !== -1) {
      return "iletisim";
    }
    return "index";
  }

  var mevcutAnahtar =
    (preloader && preloader.getAttribute("data-mevcut-sayfa")) ||
    sayfaAnahtariBul(window.location.pathname);

  if (preloader) {
    preloader.classList.remove("kapaniyor");
    preloader.style.display = "flex";
    preloader.style.opacity = "1";
    preloader.style.visibility = "visible";
    preloader.style.pointerEvents = "auto";
    grubuAktifEt(acilisGruplari, mevcutAnahtar);
  }

  function acilisEkraniniKapat() {
    if (!preloader) {
      return;
    }
    preloader.classList.add("kapaniyor");
    preloader.style.opacity = "0";
    preloader.style.visibility = "hidden";
    preloader.style.pointerEvents = "none";
  }

  // Her F5 ve açılışta çizim 1.05 saniye görünür, sonra yumuşakça kapanır
  window.setTimeout(acilisEkraniniKapat, 1050);

  document.addEventListener("click", function (olay) {
    var link = olay.target.closest("a");
    if (!link) {
      return;
    }

    var href = link.getAttribute("href");
    if (
      !href ||
      href.charAt(0) === "#" ||
      href.indexOf("http") === 0 ||
      href.indexOf("mailto:") === 0 ||
      href.indexOf("tel:") === 0 ||
      link.getAttribute("target") === "_blank" ||
      olay.ctrlKey ||
      olay.metaKey ||
      olay.shiftKey ||
      olay.altKey
    ) {
      return;
    }

    olay.preventDefault();

    var hedefAnahtar = sayfaAnahtariBul(href);
    grubuAktifEt(gecisGruplari, hedefAnahtar);

    if (gecisKatmani) {
      gecisKatmani.classList.remove("aktif");
      void gecisKatmani.offsetWidth;
      gecisKatmani.classList.add("aktif");
    }

    window.setTimeout(function () {
      window.location.href = href;
    }, 520);
  });

  window.addEventListener("pageshow", function () {
    if (gecisKatmani) {
      gecisKatmani.classList.remove("aktif");
    }
    if (preloader) {
      preloader.classList.remove("kapaniyor");
      preloader.style.display = "flex";
      preloader.style.opacity = "1";
      preloader.style.visibility = "visible";
      preloader.style.pointerEvents = "auto";
      grubuAktifEt(acilisGruplari, mevcutAnahtar);
      window.setTimeout(acilisEkraniniKapat, 1050);
    }
  });

  if (yukariBtn) {
    function scrollKonumuAl() {
      return (
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0
      );
    }

    function yukariButonGuncelle() {
      if (scrollKonumuAl() > 200) {
        yukariBtn.classList.add("gorunur");
      } else {
        yukariBtn.classList.remove("gorunur");
      }
    }

    window.addEventListener("scroll", yukariButonGuncelle, { passive: true });
    document.addEventListener("scroll", yukariButonGuncelle, { passive: true });
    yukariButonGuncelle();

    yukariBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
      document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

// ÖZEL EKLENEN JS: Sayfa kaydırma ilerleme yüzdesini hesaplama
  var ilerlemeDolgu = document.getElementById("mimariIlerlemeDolgu");
  if (ilerlemeDolgu) {
    function ilerlemeGuncelle() {
      var dokumanYuksekligi =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      var mevcutScroll =
        window.scrollY ||
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;

      if (dokumanYuksekligi > 0) {
        var oran = Math.min(100, Math.max(0, (mevcutScroll / dokumanYuksekligi) * 100));
        ilerlemeDolgu.style.width = oran.toFixed(1) + "%";
      } else {
        ilerlemeDolgu.style.width = "0%";
      }
    }

    window.addEventListener("scroll", ilerlemeGuncelle, { passive: true });
    window.addEventListener("resize", ilerlemeGuncelle, { passive: true });
    ilerlemeGuncelle();
  }

})();