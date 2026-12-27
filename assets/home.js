
(function () {
  "use strict";

  var heroVid = document.querySelector(".hero-media video");
  if (heroVid) {
    var pending = heroVid.getAttribute("data-src") ||
                  (heroVid.querySelector("source[data-src]") &&
                   heroVid.querySelector("source[data-src]").getAttribute("data-src"));
    var conn = navigator.connection || {};
    var thin = conn.saveData === true ||
               /^(slow-2g|2g|3g)$/.test(conn.effectiveType || "");
    var stillPlease = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var heroSeen = true;
    function heroPlay() {
      if (pending || !heroSeen || !heroVid.paused) return;
      var go = heroVid.play();
      if (go && go.catch) { go.catch(function () {}); }
    }
    function loadHero() {
      if (!pending) return;
      var s = heroVid.querySelector("source[data-src]");
      if (s) { s.src = pending; } else { heroVid.src = pending; }
      pending = null;
      heroVid.load();
      heroPlay();
    }

    if (pending && !thin && !stillPlease) {
      var idle = function () {
        if (window.requestIdleCallback) {
          window.requestIdleCallback(loadHero, { timeout: 1500 });
        } else {
          setTimeout(loadHero, 200);
        }
      };
      if (document.readyState === "complete") { idle(); }
      else { window.addEventListener("load", idle, { once: true }); }
    }

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        heroSeen = entries[0].isIntersecting;
        if (heroSeen) { heroPlay(); }
        else if (!heroVid.paused) { heroVid.pause(); }
      }, { threshold: 0 }).observe(heroVid);
    }
  }

  var tilt = document.getElementById("hero-tilt");
  var hero = document.querySelector(".hero");
  if (tilt && hero && window.matchMedia("(hover: hover)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null;
    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = (e.clientX - r.left) / r.width - 0.5;
      ty = (e.clientY - r.top) / r.height - 0.5;
      if (!raf) raf = requestAnimationFrame(ease);
    });
    hero.addEventListener("mouseleave", function () {
      tx = ty = 0;
      if (!raf) raf = requestAnimationFrame(ease);
    });
    function ease() {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      tilt.style.transform =
        "translate3d(" + (cx * 44) + "px," + (cy * 30) + "px,0)" +
        " rotateY(" + (cx * 13) + "deg) rotateX(" + (-cy * 10) + "deg)";
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) {
        raf = requestAnimationFrame(ease);
      } else {
        raf = null;
      }
    }
  }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var infra = document.getElementById("infra");
  if (infra) {
    var acc = infra.querySelector(".infra-acc");
    var panels = infra.querySelectorAll(".unit-panel");
    var current = 0, inView = false, hovered = false;
    function openPanel(idx) {
      current = idx;
      panels.forEach(function (el, i) { el.classList.toggle("is-open", i === idx); });
    }
    openPanel(0);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
      }, { threshold: 0, rootMargin: "-25% 0px -25% 0px" }).observe(infra);
    } else {
      inView = true;
    }
    acc.addEventListener("mouseenter", function () { hovered = true; });
    acc.addEventListener("mouseleave", function () { hovered = false; });
    var accStacked = window.matchMedia("(max-width: 1023px)");
    var touchPause = 0;
    if (!window.matchMedia("(hover: hover)").matches) {
      panels.forEach(function (el, i) {
        el.addEventListener("click", function (e) {
          if (accStacked.matches) return;
          touchPause = Date.now() + 8000;
          if (!el.classList.contains("is-open")) {
            e.preventDefault();
            openPanel(i);
          }
        });
      });
    }
    if (!reduced) {
      setInterval(function () {
        if (inView && !hovered && !document.hidden && Date.now() > touchPause) {
          openPanel((current + 1) % panels.length);
        }
      }, 3800);
    }
  }

  var stacked = window.matchMedia("(max-width: 1023px)");
  var hasHover = window.matchMedia("(hover: hover)").matches;
  document.querySelectorAll(".line-strip").forEach(function (strip) {
    var slices = Array.prototype.slice.call(strip.querySelectorAll(".ls"));
    if (!slices.length) return;
    var current = 0, inView = false, hovered = false, touchPause = 0;
    function openSlice(idx) {
      current = idx;
      slices.forEach(function (el, i) { el.classList.toggle("is-open", i === idx); });
    }
    slices.forEach(function (el, i) {
      el.addEventListener("mouseenter", function () { openSlice(i); });
    });
    strip.addEventListener("mouseenter", function () { hovered = true; });
    strip.addEventListener("mouseleave", function () { hovered = false; });
    if (!hasHover) {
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
        inView = entries[0].isIntersecting;
      }, { threshold: 0, rootMargin: "-25% 0px -25% 0px" }).observe(strip);
    }
    if (!reduced) {
      setInterval(function () {
        if (inView && !hovered && !document.hidden &&
            !stacked.matches && Date.now() > touchPause) {
          openSlice((current + 1) % slices.length);
        }
      }, 3600);
    }
  });

  var qa = document.getElementById("qa");
  if (qa) {
    var qaRows = Array.prototype.slice.call(qa.querySelectorAll(".qa-row"));
    var qaShots = Array.prototype.slice.call(qa.querySelectorAll(".qa-shot"));
    var qaSpec = qa.querySelector(".qa-spec");
    var qaFrame = qa.querySelector(".qa-frame") || qaSpec;
    var qaLive = 0, qaHover = -1, qaScroll = 0, qaTicking = false, qaSeen = false;
    var qaReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function qaApply() {
      var next = qaHover >= 0 ? qaHover : qaScroll;
      if (next === qaLive) return;
      var down = next > qaLive;
      qaLive = next;
      qaRows.forEach(function (r, i) { r.classList.toggle("is-live", i === qaLive); });
      qaShots.forEach(function (im, i) { im.classList.toggle("is-shown", i <= qaLive); });
      if (qaReduced) return;
      qaSpec.classList.remove("is-sweep-down", "is-sweep-up");
      qaSpec.style.setProperty("--gh", qaFrame.clientHeight + "px");
      void qaSpec.offsetWidth;
      qaSpec.classList.add(down ? "is-sweep-down" : "is-sweep-up");
    }

    qaRows.forEach(function (r, i) {
      r.addEventListener("mouseenter", function () { qaHover = i; qaApply(); });
      r.addEventListener("mouseleave", function () { qaHover = -1; qaApply(); });
      r.addEventListener("focus", function () { qaHover = i; qaApply(); });
      r.addEventListener("blur", function () { qaHover = -1; qaApply(); });
    });

    function qaMeasure() {
      qaTicking = false;
      if (!qaSeen) return;
      var mid = window.innerHeight / 2, best = 0, bestD = Infinity;
      if (qaSpec && getComputedStyle(qaSpec).position === "sticky") {
        var sb = qaSpec.getBoundingClientRect().bottom;
        if (sb > mid) mid = sb + (window.innerHeight - sb) * 0.45;
      }
      qaRows.forEach(function (r, i) {
        var b = r.getBoundingClientRect();
        var d = Math.abs(b.top + b.height / 2 - mid);
        if (d < bestD) { bestD = d; best = i; }
      });
      qaScroll = best;
      qaApply();
    }
    window.addEventListener("scroll", function () {
      if (!qaTicking) { qaTicking = true; requestAnimationFrame(qaMeasure); }
    }, { passive: true });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        qaSeen = entries[0].isIntersecting;
        if (qaSeen) qaMeasure();
      }, { threshold: 0 }).observe(qa);
    } else {
      qaSeen = true;
    }
  }
})();
