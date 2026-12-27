
(function () {
  "use strict";

  var cc = document.getElementById("curve");
  if (!cc) return;

  var strip = document.getElementById("line-strip");
  if (strip) {
    var slices = Array.prototype.slice.call(strip.querySelectorAll(".ls"));
    var current = 0, stripInView = false, hovered = false;
    var stacked = window.matchMedia("(max-width: 1023px)");
    function openSlice(idx) {
      current = idx;
      slices.forEach(function (el, i) { el.classList.toggle("is-open", i === idx); });
    }
    slices.forEach(function (el, i) {
      el.addEventListener("mouseenter", function () { openSlice(i); });
    });
    strip.addEventListener("mouseenter", function () { hovered = true; });
    strip.addEventListener("mouseleave", function () { hovered = false; });
    var touchPause = 0;
    if (!window.matchMedia("(hover: hover)").matches) {
      slices.forEach(function (el, i) {
        el.addEventListener("click", function (e) {
          if (stacked.matches) return;
          touchPause = Date.now() + 8000;
          if (!el.classList.contains("is-open")) {
            e.preventDefault();
            openSlice(i);
          }
        });
      });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        stripInView = entries[0].isIntersecting;
      }, { threshold: 0, rootMargin: "-25% 0px -25% 0px" }).observe(strip);
    }
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(function () {
        if (stripInView && !hovered && !document.hidden &&
            !stacked.matches && Date.now() > touchPause) {
          openSlice((current + 1) % slices.length);
        }
      }, 3600);
    }
  }

  var facs = Array.prototype.slice.call(document.querySelectorAll(".cc-chapters .fac"));
  if (facs.length) {
    var tick = false;
    function updateLive() {
      tick = false;
      var mid = window.innerHeight * 0.5;
      var best = 0, bestDist = Infinity;
      for (var i = 0; i < facs.length; i++) {
        var r = facs[i].getBoundingClientRect();
        var centre = r.top + r.height / 2;
        var d = (r.top <= mid && r.bottom >= mid) ? 0 : Math.abs(centre - mid);
        if (d < bestDist) { bestDist = d; best = i; }
      }
      for (var k = 0; k < facs.length; k++) {
        facs[k].classList.toggle("is-live",
          k === best && bestDist < window.innerHeight * 0.6);
      }
    }
    window.addEventListener("scroll", function () {
      if (!tick) { tick = true; requestAnimationFrame(updateLive); }
    }, { passive: true });
    updateLive();
  }

  var media = document.querySelectorAll(".cc-chapters .fac-media");
  if (media.length && "IntersectionObserver" in window) {
    var mio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        mio.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "0px 0px 8% 0px" });
    Array.prototype.forEach.call(media, function (el) { mio.observe(el); });
  } else {
    Array.prototype.forEach.call(media, function (el) { el.classList.add("is-in"); });
  }
})();
