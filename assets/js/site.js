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

/* ==========================================================================
   MİMARİ İMLEÇ TAKİBİ VE KRONOLOJİ GİRİŞ ANİMASYONU
   ========================================================================== */
(function () {
  /* 1. Kronolojik Kartların Kaydıkça Canlanması */
  var kronolojiKartlari = document.querySelectorAll(".kronoloji-ogesi, .mimari-tunel-karti");

  if (kronolojiKartlari.length > 0) {
    if ("IntersectionObserver" in window) {
      var gozlemci = new IntersectionObserver(
        function (girdiler) {
          girdiler.forEach(function (girdi) {
            if (girdi.isIntersecting) {
              var sira = Array.prototype.indexOf.call(kronolojiKartlari, girdi.target);
              var gecikme = Math.min((sira % 4) * 90, 270);
              window.setTimeout(function () {
                girdi.target.classList.add("kronoloji-gorundu");
              }, gecikme);
              gozlemci.unobserve(girdi.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );

      kronolojiKartlari.forEach(function (kart) {
        gozlemci.observe(kart);
      });
    } else {
      kronolojiKartlari.forEach(function (kart) {
        kart.classList.add("kronoloji-gorundu");
      });
    }
  }

  /* 2. Masaüstü Mimari İmleç Sahnesi (Gerçek Mouse İmleciyle Birlikte Çalışır) */
  var inceIsaretci = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  if (!inceIsaretci) return;

  var sahne = document.createElement("div");
  sahne.className = "mimari-imlec-sahne";
  sahne.setAttribute("aria-hidden", "true");
  sahne.innerHTML =
    '<span class="mimari-imlec-eksen-x"></span>' +
    '<span class="mimari-imlec-eksen-y"></span>' +
    '<span class="mimari-imlec-cerceve"></span>';

  document.body.appendChild(sahne);

  var hedefX = window.innerWidth / 2;
  var hedefY = window.innerHeight / 2;
  var guncelX = hedefX;
  var guncelY = hedefY;
  var hareketBasladi = false;

  sahne.style.opacity = "0";

  document.addEventListener("mousemove", function (e) {
    hedefX = e.clientX;
    hedefY = e.clientY;
    if (!hareketBasladi) {
      guncelX = hedefX;
      guncelY = hedefY;
      hareketBasladi = true;
    }
    sahne.style.opacity = "1";
  });

  document.addEventListener("mouseover", function (e) {
    var hedef = e.target.closest(
      "a, button, label, .vitrin-karti, .mimari-tunel-karti, .kronoloji-ogesi, .arastirma-pafta-karti"
    );
    if (hedef) {
      document.body.classList.add("mimari-imlec-etkilesim");
    } else {
      document.body.classList.remove("mimari-imlec-etkilesim");
    }
  });

  document.addEventListener("mousedown", function () {
    document.body.classList.add("mimari-imlec-tiklandi");
  });

  document.addEventListener("mouseup", function () {
    document.body.classList.remove("mimari-imlec-tiklandi");
  });

  document.addEventListener("mouseleave", function () {
    sahne.style.opacity = "0";
  });

  document.addEventListener("mouseenter", function () {
    if (hareketBasladi) {
      sahne.style.opacity = "1";
    }
  });

  function adimla() {
    guncelX += (hedefX - guncelX) * 0.16;
    guncelY += (hedefY - guncelY) * 0.16;
    sahne.style.left = guncelX.toFixed(1) + "px";
    sahne.style.top = guncelY.toFixed(1) + "px";
    window.requestAnimationFrame(adimla);
  }

  window.requestAnimationFrame(adimla);
})();