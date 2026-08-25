/* الشموع للديكور — demo interactions.
   No frameworks, no trackers, no storage. transform/opacity only. */
(function () {
  "use strict";

  var reduce = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var hdr = document.getElementById("hdr");
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  /* ── scroll reveal ────────────────────────────────────────
     IntersectionObserver alone drops a band of elements on a
     fast flick-scroll and leaves them permanently invisible,
     so it is paired with a rAF sweep that un-hides anything at
     or above the fold threshold. Nothing may stay hidden. */
  function sweep() {
    var fold = window.innerHeight * 0.94;
    for (var i = 0; i < revealEls.length; i++) {
      var el = revealEls[i];
      if (el.classList.contains("in")) continue;
      if (el.getBoundingClientRect().top < fold) el.classList.add("in");
    }
  }

  function showAll() {
    for (var i = 0; i < revealEls.length; i++) revealEls[i].classList.add("in");
  }

  /* ── sticky header condense (same rAF tick as the sweep) ── */
  var ticking = false;

  function onFrame() {
    ticking = false;
    if (hdr) hdr.classList.toggle("is-stuck", window.pageYOffset > 24);
    sweep();
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(onFrame);
    }
  }

  /* ── mobile nav ───────────────────────────────────────── */
  var burger = document.getElementById("burger");
  var mobnav = document.getElementById("mobnav");

  function setNav(open) {
    burger.setAttribute("aria-expanded", open ? "true" : "false");
    burger.setAttribute("aria-label", open ? "إغلاق القائمة" : "فتح القائمة");
    if (open) mobnav.removeAttribute("hidden");
    else mobnav.setAttribute("hidden", "");
  }

  if (burger && mobnav) {
    setNav(false); // never paint open on load
    burger.addEventListener("click", function () {
      setNav(burger.getAttribute("aria-expanded") !== "true");
    });
    mobnav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
  }

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 900 && burger && mobnav) setNav(false);
    sweep();
  }, { passive: true });

  /* ── wire up ──────────────────────────────────────────── */
  if (reduce || !("IntersectionObserver" in window)) {
    showAll();
  } else {
    var io = new IntersectionObserver(function (entries, obs) {
      for (var i = 0; i < entries.length; i++) {
        if (entries[i].isIntersecting) {
          entries[i].target.classList.add("in");
          obs.unobserve(entries[i].target);
        }
      }
    }, { rootMargin: "0px 0px -6% 0px", threshold: 0.01 });

    for (var j = 0; j < revealEls.length; j++) io.observe(revealEls[j]);

    document.addEventListener("visibilitychange", sweep);
    window.addEventListener("load", function () {
      sweep();
      window.setTimeout(sweep, 700);
      window.setTimeout(sweep, 2200);
    });
    sweep();
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  if (hdr) hdr.classList.toggle("is-stuck", window.pageYOffset > 24);
})();
