// Quantum Correlations Lab — shared site behaviour (no dependencies)

(function () {
  // Mark the current page in the navigation (uses <body data-page="...">)
  var page = document.body.getAttribute("data-page");
  document.querySelectorAll(".main-nav a").forEach(function (a) {
    if (a.getAttribute("data-page") === page) a.setAttribute("aria-current", "page");
  });

  // Mobile menu
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Thin border under the header once the page scrolls
  var header = document.querySelector(".site-header");
  function onScroll() { header && header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Team page: make the PI photo a square exactly as tall as the text next to it.
  // A wider photo makes the text narrower and taller, so repeat until the two agree.
  var pi = document.querySelector(".pi");
  var bio = document.querySelector(".pi-bio");
  if (pi && bio) {
    var sideBySide = window.matchMedia("(min-width: 1001px)");
    var fitPhoto = function () {
      pi.style.removeProperty("--pi-photo");
      if (!sideBySide.matches) return;
      var size = 160;
      for (var i = 0; i < 40; i++) {
        pi.style.setProperty("--pi-photo", size + "px");
        var height = bio.getBoundingClientRect().height;
        if (Math.abs(height - size) < 0.5) return;
        size = height;
        if (size > pi.clientWidth / 2) break;   // text too long to match: use the default size
      }
      pi.style.removeProperty("--pi-photo");
    };
    fitPhoto();
    window.addEventListener("resize", fitPhoto);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPhoto);
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
