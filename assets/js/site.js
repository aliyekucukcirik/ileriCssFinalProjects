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
   MİMARİ İMLEÇ TAKİBİ, AKILLI AÇIKLAMA ETİKETİ VE KRONOLOJİ GİRİŞ ANİMASYONU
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

  /* 2. Masaüstü Mimari İmleç Sahnesi + Bağlamsal Bilgi Etiketi */
  var inceIsaretci = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  if (!inceIsaretci) return;

  var sahne = document.createElement("div");
  sahne.className = "mimari-imlec-sahne";
  sahne.setAttribute("aria-hidden", "true");
  sahne.innerHTML =
    '<span class="mimari-imlec-eksen-x"></span>' +
    '<span class="mimari-imlec-eksen-y"></span>' +
    '<span class="mimari-imlec-cerceve"></span>' +
    '<span class="mimari-imlec-etiket"></span>';

  document.body.appendChild(sahne);
  var etiketKutusu = sahne.querySelector(".mimari-imlec-etiket");

  function imlecAciklamasiBul(hedef) {
    if (!hedef) return "";

    var ozelEtiket = hedef.getAttribute("data-imlec-etiket");
    if (ozelEtiket) return ozelEtiket;

    if (hedef.classList.contains("mimari-antet-marka")) return "ANA PAFTA";
    if (hedef.classList.contains("yukari-cik-btn")) return "EN ÜSTE ÇIK";
    if (hedef.classList.contains("donem-hap-link")) return "DÖNEME ATLA";
    if (hedef.classList.contains("tunel-filtre-btn")) return "EKSENİ FİLTRELE";
    if (hedef.classList.contains("filtre-etiket")) return "KATEGORİ SEÇ";
    if (hedef.classList.contains("vitrin-karti") || hedef.classList.contains("vitrin-incele-tetik")) {
      return "ATÖLYE ESERİ";
    }
    if (hedef.classList.contains("mimari-tunel-karti") || hedef.classList.contains("kronoloji-ogesi")) {
      return "AKADEMİK KAYIT";
    }
    if (hedef.classList.contains("arastirma-pafta-karti")) return "ARAŞTIRMA ALANI";
    if (hedef.classList.contains("nav-link")) return "PAFTAYA GİT";

    if (hedef.tagName === "A") {
      var href = (hedef.getAttribute("href") || "").toLowerCase();
      if (hedef.getAttribute("target") === "_blank") return "DIŞ KAYNAĞA GİT";
      if (href.indexOf("akademik") !== -1) return "KRONOLOJİYİ AÇ";
      if (href.indexOf("yayinlar") !== -1) return "YAYINLARI AÇ";
      if (href.indexOf("deri-atolyesi") !== -1) return "ATÖLYEYİ AÇ";
      if (href.indexOf("iletisim") !== -1) return "İLETİŞİME GEÇ";
      return "BAĞLANTIYI AÇ";
    }

    if (hedef.tagName === "SELECT") return "TARİH SIRALA";
    if (hedef.tagName === "BUTTON") return "SEÇ";
    return "İNCELE";
  }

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

    if (window.innerWidth - hedefX < 185) {
      sahne.classList.add("mimari-imlec-sola");
    } else {
      sahne.classList.remove("mimari-imlec-sola");
    }
  });

  document.addEventListener("mouseover", function (e) {
    var hedef = e.target.closest(
      "[data-imlec-etiket], a, button, select, label, .vitrin-karti, .mimari-tunel-karti, .kronoloji-ogesi, .arastirma-pafta-karti"
    );
    if (hedef) {
      document.body.classList.add("mimari-imlec-etkilesim");
      var metin = imlecAciklamasiBul(hedef);
      if (metin && etiketKutusu) {
        etiketKutusu.textContent = metin;
        document.body.classList.add("mimari-imlec-etiket-aktif");
      }
    } else {
      document.body.classList.remove("mimari-imlec-etkilesim");
      document.body.classList.remove("mimari-imlec-etiket-aktif");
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
    document.body.classList.remove("mimari-imlec-etiket-aktif");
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
/* ==========================================================================
   AKADEMİK SAYFA: CANLI ŞAKÜL HATTI, EKSEN FİLTRESİ VE 3B MAKET EĞİMİ
   ========================================================================== */
(function () {
  var tunel = document.getElementById("ciftKanatTunel");
  var tunelHatti = document.getElementById("tunelIlerlemeHatti");
  var satirlar = document.querySelectorAll("#ciftKanatTunel .tunel-satir");

  /* 1. Kaydırdıkça Merkez Şakül Hattını Çizme ve Geçilen Düğümleri Aktifleştirme */
  function sakulHattiniGuncelle() {
    if (!tunel || !tunelHatti) return;

    var alan = tunel.getBoundingClientRect();
    var ekranOrta = window.innerHeight * 0.62;
    var ilerleme = ekranOrta - alan.top;
    var oran = Math.max(0, Math.min(100, (ilerleme / alan.height) * 100));

    tunelHatti.style.height = oran.toFixed(1) + "%";

    satirlar.forEach(function (satir) {
      if (satir.classList.contains("tunel-gizli")) return;
      var satirUst = satir.getBoundingClientRect().top;
      if (satirUst <= ekranOrta) {
        satir.classList.add("dugum-gecildi");
      } else {
        satir.classList.remove("dugum-gecildi");
      }
    });
  }

  if (tunel && tunelHatti) {
    window.addEventListener("scroll", sakulHattiniGuncelle, { passive: true });
    window.addEventListener("resize", sakulHattiniGuncelle, { passive: true });
    sakulHattiniGuncelle();
  }

  /* 2. Eksen Filtresi (Tümü / Eğitim / Akademik Görev) */
  var filtreButonlari = document.querySelectorAll(".tunel-filtre-btn");
  if (filtreButonlari.length > 0 && satirlar.length > 0) {
    filtreButonlari.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var secim = btn.getAttribute("data-eksen-filtre");

        filtreButonlari.forEach(function (b) {
          b.classList.remove("aktif");
        });
        btn.classList.add("aktif");

        satirlar.forEach(function (satir) {
          var eksen = satir.getAttribute("data-eksen");
          var kart = satir.querySelector(".mimari-tunel-karti");
          if (secim === "tumu" || eksen === secim) {
            satir.classList.remove("tunel-gizli");
            if (kart) {
              kart.classList.add("kronoloji-gorundu");
            }
          } else {
            satir.classList.add("tunel-gizli");
          }
        });

        sakulHattiniGuncelle();
      });
    });
  }

  /* 3. Masaüstü 3B Mimari Maket Eğimi (Tilt Efekti) */
  var inceIsaretci = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
  var hareketAzalt = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (inceIsaretci && !hareketAzalt) {
    var tiltKartlar = document.querySelectorAll("[data-tilt-kart]");
    tiltKartlar.forEach(function (kart) {
      kart.addEventListener("mousemove", function (e) {
        var rect = kart.getBoundingClientRect();
        var x = (e.clientX - rect.left) / rect.width - 0.5;
        var y = (e.clientY - rect.top) / rect.height - 0.5;
        var rotateX = (-y * 6).toFixed(2);
        var rotateY = (x * 7).toFixed(2);
        kart.style.transform =
          "perspective(900px) rotateX(" + rotateX + "deg) rotateY(" + rotateY + "deg) translateY(-5px)";
      });

      kart.addEventListener("mouseleave", function () {
        kart.style.transform = "";
      });
    });
  }

  /* 4. AVESIS Araştırma Kartlarının Kaydırma Giriş Animasyonu */
  var arastirmaKartlari = document.querySelectorAll(".arastirma-animasyonlu");
  if (arastirmaKartlari.length > 0 && "IntersectionObserver" in window) {
    var arastirmaGozlemci = new IntersectionObserver(
      function (girdiler) {
        girdiler.forEach(function (girdi) {
          if (girdi.isIntersecting) {
            var idx = Array.prototype.indexOf.call(arastirmaKartlari, girdi.target);
            window.setTimeout(function () {
              girdi.target.classList.add("kronoloji-gorundu");
            }, idx * 100);
            arastirmaGozlemci.unobserve(girdi.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    arastirmaKartlari.forEach(function (k) {
      arastirmaGozlemci.observe(k);
    });
  }
})();

/* ==========================================================================
   HERO PAFTA VİTRİNİ: MONOGRAFİ / TEKNİK AKS KATMANI DEĞİŞTİRİCİ
   ========================================================================== */
(function () {
  var paftaKarti = document.getElementById("heroPaftaKarti");
  var modButonlari = document.querySelectorAll(".pafta-mod-btn");

  if (!paftaKarti || modButonlari.length === 0) return;

  modButonlari.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var mod = btn.getAttribute("data-pafta-mod");

      modButonlari.forEach(function (b) {
        b.classList.remove("aktif");
      });
      btn.classList.add("aktif");

      if (mod === "teknik") {
        paftaKarti.classList.add("teknik-aks-aktif");
      } else {
        paftaKarti.classList.remove("teknik-aks-aktif");
      }
    });
  });
})();
/* ==========================================================================
   YAYINLAR SAYFASI: TÜR FİLTRESİ, TARİH SIRALAMA, ÖZET ÇEKMECESİ VE KAYNAKÇA KOPYALAMA
   ========================================================================== */
(function () {
  var yayinFiltreButonlari = document.querySelectorAll(".yayin-filtre-btn");
  var yayinKartlari = document.querySelectorAll(".yayin-pafta-karti");
  var tarihSecici = document.getElementById("yayinTarihSirala");
  var listeAlani = document.getElementById("yayinListesiAlani");

  if (yayinFiltreButonlari.length > 0 && yayinKartlari.length > 0) {
    yayinFiltreButonlari.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var secim = btn.getAttribute("data-yayin-filtre");

        yayinFiltreButonlari.forEach(function (b) {
          b.classList.remove("aktif");
        });
        btn.classList.add("aktif");

        yayinKartlari.forEach(function (kart) {
          var tur = kart.getAttribute("data-yayin-tur");
          if (secim === "tumu" || tur === secim) {
            kart.classList.remove("yayin-gizli");
          } else {
            kart.classList.add("yayin-gizli");
          }
        });
      });
    });
  }

  /* Tarihe Göre Sıralama (Yeniden Eskiye / Eskiden Yeniye) */
  if (tarihSecici && listeAlani) {
    tarihSecici.addEventListener("change", function () {
      var kartlar = Array.prototype.slice.call(listeAlani.querySelectorAll(".yayin-pafta-karti"));
      var yon = this.value;

      kartlar.sort(function (a, b) {
        var yilA = parseInt(a.getAttribute("data-yayin-yil"), 10) || 0;
        var yilB = parseInt(b.getAttribute("data-yayin-yil"), 10) || 0;
        return yon === "eski-yeni" ? yilA - yilB : yilB - yilA;
      });

      kartlar.forEach(function (kart, index) {
        var siraNo = (index + 1 < 10 ? "0" : "") + (index + 1);
        var filigran = kart.querySelector(".pafta-filigran-no");
        var paftaKod = kart.querySelector(".yayin-pafta-kod");

        if (filigran) filigran.textContent = siraNo;
        if (paftaKod) paftaKod.textContent = "ESER KODU // YYN-" + siraNo;

        listeAlani.appendChild(kart);
      });
    });
  }

  /* Özet & Kavramlar Çekmecesi Aç/Kapat */
  var ozetButonlari = document.querySelectorAll("[data-ozet-hedef]");
  ozetButonlari.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var hedefId = btn.getAttribute("data-ozet-hedef");
      var kutu = document.getElementById(hedefId);
      if (!kutu) return;

      var acikMi = kutu.classList.toggle("acik");
      if (acikMi) {
        btn.innerHTML = '<i class="bi bi-chevron-up me-1"></i>Özeti Gizle';
      } else {
        btn.innerHTML = '<i class="bi bi-text-paragraph me-1"></i>Özet &amp; Kavramlar';
      }
    });
  });

  /* Tek Tıkla APA 7 Kaynakça Kopyalama */
  var apaButonlari = document.querySelectorAll("[data-apa-metin]");
  apaButonlari.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var metin = btn.getAttribute("data-apa-metin");
      if (!metin) return;

      function kopyalandiGoster() {
        var eskiHtml = btn.innerHTML;
        btn.classList.add("kopyalandi");
        btn.innerHTML = '<i class="bi bi-check2-circle me-1"></i>Kaynakça Kopyalandı';
        window.setTimeout(function () {
          btn.classList.remove("kopyalandi");
          btn.innerHTML = eskiHtml;
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(metin).then(kopyalandiGoster);
      } else {
        var gecici = document.createElement("textarea");
        gecici.value = metin;
        document.body.appendChild(gecici);
        gecici.select();
        document.execCommand("copy");
        document.body.removeChild(gecici);
        kopyalandiGoster();
      }
    });
  });
})();
/* ==========================================================================
   İLETİŞİM SAYFASI: HARİTA / UYDU GEÇİŞİ, E-POSTA KOPYALAMA VE FORM KONTROLÜ
   ========================================================================== */
(function () {
  /* 1. Kurumsal E-Posta Adresi Kopyalama */
  var mailKopyalaBtn = document.getElementById("mailKopyalaBtn");
  if (mailKopyalaBtn) {
    mailKopyalaBtn.addEventListener("click", function () {
      var adres = mailKopyalaBtn.getAttribute("data-kopyala-metin") || "pelin.hocaoglu@samsun.edu.tr";
      var eskiHtml = mailKopyalaBtn.innerHTML;

      function kopyalandiBildir() {
        mailKopyalaBtn.classList.add("kopyalandi");
        mailKopyalaBtn.innerHTML = '<i class="bi bi-check2 me-1"></i>Kopyalandı';
        window.setTimeout(function () {
          mailKopyalaBtn.classList.remove("kopyalandi");
          mailKopyalaBtn.innerHTML = eskiHtml;
        }, 1800);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(adres).then(kopyalandiBildir);
      } else {
        var gecici = document.createElement("textarea");
        gecici.value = adres;
        document.body.appendChild(gecici);
        gecici.select();
        document.execCommand("copy");
        document.body.removeChild(gecici);
        kopyalandiBildir();
      }
    });
  }

  /* 2. Harita / Uydu Görünümü Değiştirici */
  var haritaFrame = document.getElementById("kampusHaritaFrame");
  var haritaModButonlari = document.querySelectorAll(".harita-mod-btn");

  if (haritaFrame && haritaModButonlari.length > 0) {
    var temelSorgu =
      "https://maps.google.com/maps?q=Samsun%20%C3%9Cniversitesi%20Ball%C4%B1ca%20Kamp%C3%BCs%C3%BC%20Mimarlik%20ve%20Tasarim%20Fakultesi&z=15&output=embed&iwloc=near&t=";

    haritaModButonlari.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var mod = btn.getAttribute("data-harita-mod");
        haritaModButonlari.forEach(function (b) {
          b.classList.remove("aktif");
        });
        btn.classList.add("aktif");

        haritaFrame.src = temelSorgu + (mod === "uydu" ? "k" : "m");
      });
    });
  }

  /* 3. İletişim Formu Doğrulama ve Doğrudan E-Posta Aktarımı */
  var iletisimForm = document.getElementById("iletisimPaftaFormu");
  var sonucKutusu = document.getElementById("iletisimFormSonuc");

  if (iletisimForm && sonucKutusu) {
    iletisimForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var ad = document.getElementById("gonderenAd").value.trim();
      var mail = document.getElementById("gonderenMail").value.trim();
      var konu = document.getElementById("mesajKonusu").value;
      var mesaj = document.getElementById("mesajIcerik").value.trim();

      if (!ad || !mail || !mesaj) {
        sonucKutusu.classList.remove("d-none");
        sonucKutusu.innerHTML =
          '<strong>Eksik Bilgi:</strong> Lütfen adınız, e-posta adresiniz ve mesaj alanlarını eksiksiz doldurunuz.';
        return;
      }

      var mailGovde =
        "Gönderen: " + ad + " (" + mail + ")\n" +
        "Konu: " + konu + "\n\n" +
        mesaj;

      var mailtoBaglanti =
        "mailto:pelin.hocaoglu@samsun.edu.tr?subject=" +
        encodeURIComponent("[" + konu + "] " + ad) +
        "&body=" +
        encodeURIComponent(mailGovde);

      sonucKutusu.classList.remove("d-none");
      sonucKutusu.innerHTML =
        '<strong>Mesajınız Hazırlandı:</strong> E-posta uygulamanız üzerinden doğrudan iletmek için ' +
        '<a href="' + mailtoBaglanti + '" class="fw-bold text-decoration-underline">buraya tıklayabilirsiniz</a>.';

      window.location.href = mailtoBaglanti;
    });
  }
})();
/* ==========================================================================
   DERİ ATÖLYESİ VİTRİN MODALI: ESER DETAYLARINI OTOMATİK YÜKLEME
   ========================================================================== */
(function () {
  var atolyeModal = document.getElementById("atolyeDetayModal");
  if (!atolyeModal) return;

  atolyeModal.addEventListener("show.bs.modal", function (olay) {
    var tetik = olay.relatedTarget;
    if (!tetik) return;

    var kod = tetik.getAttribute("data-eser-kod") || "";
    var baslik = tetik.getAttribute("data-eser-baslik") || "";
    var gorsel = tetik.getAttribute("data-eser-gorsel") || "";
    var aciklama = tetik.getAttribute("data-eser-aciklama") || "";
    var insta = tetik.getAttribute("data-eser-insta") || "https://www.instagram.com/pelin.mim/";

    var kodEl = document.getElementById("atolyeModalKod");
    var baslikEl = document.getElementById("atolyeModalBaslik");
    var gorselEl = document.getElementById("atolyeModalGorsel");
    var aciklamaEl = document.getElementById("atolyeModalAciklama");
    var instaEl = document.getElementById("atolyeModalInstaLink");

    if (kodEl) kodEl.textContent = kod;
    if (baslikEl) baslikEl.textContent = baslik;
    if (gorselEl) {
      gorselEl.src = gorsel;
      gorselEl.alt = baslik;
    }
    if (aciklamaEl) aciklamaEl.textContent = aciklama;
    if (instaEl) instaEl.href = insta;
  });
})();
/* Köşe Yazıları Sayfası: Seri Akışı / Yeniden Eskiye Sıralama */
document.addEventListener('DOMContentLoaded', function () {
  const siralamaButonlari = document.querySelectorAll('[data-yazi-sirala]');
  const yaziIzgara = document.getElementById('koseYazilariIzgara');

  if (siralamaButonlari.length && yaziIzgara) {
    siralamaButonlari.forEach(function (btn) {
      btn.addEventListener('click', function () {
        siralamaButonlari.forEach(function (b) { b.classList.remove('aktif'); });
        btn.classList.add('aktif');

        const mod = btn.getAttribute('data-yazi-sirala');
        const ogeler = Array.from(yaziIzgara.querySelectorAll('.kose-yazi-oge'));

        ogeler.sort(function (a, b) {
          if (mod === 'yeni') {
            return Number(b.getAttribute('data-tarih')) - Number(a.getAttribute('data-tarih'));
          }
          return Number(a.getAttribute('data-seri')) - Number(b.getAttribute('data-seri'));
        });

        ogeler.forEach(function (oge) {
          yaziIzgara.appendChild(oge);
        });
      });
    });
  }
});