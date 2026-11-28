/* 501–511 Laguna Street — site behavior. No dependencies. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Header turns solid after scrolling past the top */
  var header = document.querySelector(".site-header");
  if (header && !header.classList.contains("site-header--solid")) {
    var onScroll = function () { header.classList.toggle("is-solid", window.scrollY > 40); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* Mobile menu */
  var menuBtn = document.querySelector(".menu-btn");
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".mobile-nav a").forEach(function (a) {
      a.addEventListener("click", function () {
        document.body.classList.remove("menu-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Fade-up reveal as sections enter the viewport */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Background video: don't autoplay for reduced-motion users */
  document.querySelectorAll("video[data-autoplay]").forEach(function (v) {
    if (reduceMotion) { v.removeAttribute("autoplay"); v.pause(); return; }
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  });

  /* Property film: click poster to play with sound and controls */
  document.querySelectorAll(".film").forEach(function (film) {
    var btn = film.querySelector(".film-play");
    var video = film.querySelector("video");
    if (!btn || !video) return;
    btn.addEventListener("click", function () {
      film.classList.add("is-playing");
      video.controls = true;
      video.play();
    });
  });

  /* Gallery: category filters + lightbox */
  var grid = document.querySelector(".masonry");
  if (grid) {
    var figures = Array.prototype.slice.call(grid.querySelectorAll("figure"));
    document.querySelectorAll(".filter").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.querySelectorAll(".filter").forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        var cat = btn.getAttribute("data-filter");
        figures.forEach(function (f) {
          f.classList.toggle("is-hidden", cat !== "all" && f.getAttribute("data-cat") !== cat);
        });
      });
    });

    var lb = document.querySelector(".lightbox");
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector(".lightbox-caption");
    var current = 0;
    var visible = function () { return figures.filter(function (f) { return !f.classList.contains("is-hidden"); }); };
    var show = function (i) {
      var list = visible();
      current = (i + list.length) % list.length;
      var f = list[current];
      lbImg.src = f.getAttribute("data-full");
      lbImg.alt = f.querySelector("img").alt;
      lbCap.textContent = f.querySelector("figcaption") ? f.querySelector("figcaption").textContent : "";
    };
    var open = function (fig) {
      show(visible().indexOf(fig));
      lb.classList.add("is-open");
      document.body.style.overflow = "hidden";
      lb.querySelector(".lb-close").focus();
    };
    var close = function () { lb.classList.remove("is-open"); document.body.style.overflow = ""; };
    figures.forEach(function (f) {
      f.tabIndex = 0;
      f.addEventListener("click", function () { open(f); });
      f.addEventListener("keydown", function (e) { if (e.key === "Enter") open(f); });
    });
    lb.querySelector(".lb-close").addEventListener("click", close);
    lb.querySelector(".lb-prev").addEventListener("click", function () { show(current - 1); });
    lb.querySelector(".lb-next").addEventListener("click", function () { show(current + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) close(); });
    document.addEventListener("keydown", function (e) {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }

  /* Forms: submitted to Netlify Forms without leaving the page */
  document.querySelectorAll("form[data-netlify]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".form-status");
      var submit = form.querySelector("[type=submit]");
      submit.disabled = true;
      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      }).then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        status.className = "form-status is-ok";
        status.textContent = form.getAttribute("data-success");
      }).catch(function () {
        status.className = "form-status is-error";
        status.textContent = "Something went wrong. Please call (650) 667-6000 or email pck@kanecorp.com directly.";
      }).then(function () { submit.disabled = false; });
    });
  });
})();
