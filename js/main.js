(function () {
  var hamburger = document.querySelector(".hamburger");
  var mobileNav = document.querySelector(".mobile-nav");

  if (hamburger && mobileNav) {
    hamburger.addEventListener("click", function () {
      var isOpen = mobileNav.classList.toggle("open");
      hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.classList.toggle("nav-open", isOpen);
    });

    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      });
    });
  }

  var toggleButtons = document.querySelectorAll("[data-toggle-target]");
  toggleButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var target = document.getElementById(btn.getAttribute("data-toggle-target"));
      if (!target) return;
      var willShow = target.hasAttribute("hidden");

      if (willShow) {
        toggleButtons.forEach(function (otherBtn) {
          if (otherBtn === btn) return;
          var otherTarget = document.getElementById(otherBtn.getAttribute("data-toggle-target"));
          if (otherTarget && !otherTarget.hasAttribute("hidden")) {
            otherTarget.setAttribute("hidden", "");
            otherBtn.textContent = otherBtn.getAttribute("data-label-closed");
          }
        });
      }

      target.toggleAttribute("hidden");
      btn.textContent = willShow ? btn.getAttribute("data-label-open") : btn.getAttribute("data-label-closed");
      if (willShow) {
        target.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  document.querySelectorAll("[data-hero-carousel]").forEach(function (hero) {
    var bgs = Array.prototype.slice.call(hero.querySelectorAll(".hero-bg"));
    if (bgs.length < 2) return;
    var i = 0;
    setInterval(function () {
      bgs[i].classList.remove("active");
      i = (i + 1) % bgs.length;
      bgs[i].classList.add("active");
    }, 5000);
  });

  document.querySelectorAll("[data-carousel]").forEach(function (carousel) {
    var track = carousel.querySelector(".carousel-track");
    var slides = Array.prototype.slice.call(track.children);
    var dotsWrap = carousel.querySelector(".carousel-dots");
    var index = 0;

    slides.forEach(function (_, i) {
      var dot = document.createElement("button");
      dot.className = "dot" + (i === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Foto " + (i + 1));
      dot.addEventListener("click", function () { goTo(i); });
      dotsWrap.appendChild(dot);
    });

    function goTo(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(-" + (index * 100) + "%)";
      dotsWrap.querySelectorAll(".dot").forEach(function (d, di) {
        d.classList.toggle("active", di === index);
      });
    }

    var prevBtn = carousel.querySelector(".carousel-btn.prev");
    var nextBtn = carousel.querySelector(".carousel-btn.next");
    if (prevBtn) prevBtn.addEventListener("click", function (e) { e.preventDefault(); goTo(index - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function (e) { e.preventDefault(); goTo(index + 1); });

    slides.forEach(function (img, i) {
      img.style.cursor = "zoom-in";
      img.addEventListener("click", function () {
        openLightbox(slides, i);
      });
    });
  });

  document.querySelectorAll(".house-detail > img").forEach(function (img) {
    img.style.cursor = "zoom-in";
    img.addEventListener("click", function () {
      openLightbox([img], 0);
    });
  });

  var lightbox = document.createElement("div");
  lightbox.className = "lightbox-overlay";
  lightbox.innerHTML =
    '<button class="lightbox-close" aria-label="Fechar">&times;</button>' +
    '<button class="lightbox-nav prev" aria-label="Foto anterior">&#8249;</button>' +
    '<img alt="">' +
    '<button class="lightbox-nav next" aria-label="Próxima foto">&#8250;</button>';
  document.body.appendChild(lightbox);
  var lightboxImg = lightbox.querySelector("img");
  var lightboxPrev = lightbox.querySelector(".lightbox-nav.prev");
  var lightboxNext = lightbox.querySelector(".lightbox-nav.next");
  var lbSlides = [];
  var lbIndex = 0;

  function showLightboxSlide(i) {
    lbIndex = (i + lbSlides.length) % lbSlides.length;
    var img = lbSlides[lbIndex];
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt || "";
    var multi = lbSlides.length > 1;
    lightboxPrev.style.display = multi ? "" : "none";
    lightboxNext.style.display = multi ? "" : "none";
  }
  function openLightbox(slideImgs, startIndex) {
    lbSlides = slideImgs;
    showLightboxSlide(startIndex);
    lightbox.classList.add("open");
    document.body.classList.add("lightbox-open");
  }
  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.classList.remove("lightbox-open");
    lightboxImg.src = "";
  }
  lightboxPrev.addEventListener("click", function (e) { e.stopPropagation(); showLightboxSlide(lbIndex - 1); });
  lightboxNext.addEventListener("click", function (e) { e.stopPropagation(); showLightboxSlide(lbIndex + 1); });
  lightbox.addEventListener("click", function (e) {
    if (e.target !== lightboxImg && e.target !== lightboxPrev && e.target !== lightboxNext) closeLightbox();
  });
  document.addEventListener("keydown", function (e) {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showLightboxSlide(lbIndex - 1);
    if (e.key === "ArrowRight") showLightboxSlide(lbIndex + 1);
  });
})();
