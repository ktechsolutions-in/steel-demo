
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var says = document.querySelectorAll("[data-say]");
  var words = [], tops = [], lit = 0;
  if (says.length && !reduce) {
    says.forEach(function (block) {
      (function split(node) {
        Array.prototype.slice.call(node.childNodes).forEach(function (n) {
          if (n.nodeType === 3) {
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function (p) {
              if (!p) return;
              if (/^\s+$/.test(p)) { frag.appendChild(document.createTextNode(p)); return; }
              var w = document.createElement("span");
              w.className = "w";
              w.textContent = p;
              frag.appendChild(w);
              words.push(w);
            });
            n.parentNode.replaceChild(frag, n);
          } else if (n.nodeType === 1 && n.classList.contains("chip")) {
            words.push(n);
            var img = n.querySelector("img");
            var ready = function () { n.classList.add("ready"); };
            if (img.complete && img.naturalWidth) ready();
            else if (img.decode) img.decode().then(ready, ready);
            else img.addEventListener("load", ready);
            img.loading = "eager";
          } else if (n.nodeType === 1) {
            split(n);
          }
        });
      })(block);
      block.classList.add("is-reading");
    });
  }
  function measure() {
    var y = window.scrollY;
    tops = words.map(function (w) { return w.getBoundingClientRect().top + y; });
    lit = -1;
    read();
  }
  function read() {
    if (!words.length) return;
    var line = window.scrollY + window.innerHeight * 0.72;
    for (var i = 0; i < words.length; i++) {
      var on = tops[i] < line;
      if (on !== words[i].classList.contains("on")) words[i].classList.toggle("on", on);
    }
  }
  if (words.length) {
    measure();
    window.addEventListener("scroll", function () { requestAnimationFrame(read); }, { passive: true });
    window.addEventListener("resize", measure);
    window.addEventListener("load", measure);
  }

  var jrn = document.getElementById("journey");
  if (!jrn) return;

  var side = jrn.querySelector(".jrn-side");
  var rows = Array.prototype.slice.call(jrn.querySelectorAll(".jm"));
  var yearEl = document.getElementById("jrn-year");
  var photos = jrn.querySelectorAll(".jrn-photo");
  var panel = jrn.querySelector(".jrn-panel");
  var stacked = window.matchMedia("(max-width: 1023px)");
  var nav = document.getElementById("nav");
  var lastNavh = -1;
  function navh() {
    if (!nav) return false;
    var h = Math.round(nav.getBoundingClientRect().bottom);
    if (h === lastNavh) return false;
    lastNavh = h;
    jrn.style.setProperty("--navh", h + "px");
    return true;
  }
  if ("IntersectionObserver" in window) {
    var pio = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      photos.forEach(function (p) { p.loading = "eager"; });
      pio.disconnect();
    }, { rootMargin: "600px 0px" });
    pio.observe(jrn);
  }
  if (!rows.length || !side) return;

  var lastY = window.scrollY, heat = 0, draw = 0, running = false;

  function frame() {
    var navMoving = stacked.matches && navh();
    var y = window.scrollY;
    var v = Math.abs(y - lastY);
    lastY = y;

    var target = Math.min(v / 22, 1);
    heat += (target - heat) * (target > heat ? 0.32 : 0.012);
    side.style.setProperty("--jheat", heat.toFixed(3));

    var mid = window.innerHeight * 0.5;
    if (panel && stacked.matches) {
      var pb = panel.getBoundingClientRect().bottom;
      mid = pb + (window.innerHeight - pb) * 0.45;
    }
    var t = side.getBoundingClientRect();
    var p = (mid - t.top) / t.height * 100;
    var drawTarget = Math.max(0, Math.min(100, p));
    draw += (drawTarget - draw) * 0.14;
    if (Math.abs(drawTarget - draw) < 0.02) draw = drawTarget;
    side.style.setProperty("--draw", draw.toFixed(3));
    side.style.setProperty("--by", (-t.top).toFixed(1) + "px");
    side.style.setProperty("--vh", window.innerHeight + "px");
    var drawPx = t.top + (draw / 100) * t.height;

    var best = -1, bestDist = Infinity;
    for (var i = 0; i < rows.length; i++) {
      var r = rows[i].getBoundingClientRect();
      var c = r.top + r.height / 2;
      if (Math.abs(c - mid) < bestDist) { bestDist = Math.abs(c - mid); best = i; }
      rows[i].classList.toggle("is-past", c < drawPx);
    }
    for (var k = 0; k < rows.length; k++) {
      rows[k].classList.toggle("is-live", k === best && bestDist < window.innerHeight * 0.5);
    }

    if (best >= 0) {
      if (yearEl) {
        var yr = rows[best].querySelector(".jm-year");
        var label = yr ? yr.textContent : "";
        if (label && yearEl.textContent !== label) {
          yearEl.textContent = label;
          yearEl.classList.toggle("word", !/^\d/.test(label));
          yearEl.classList.remove("tick");
          void yearEl.offsetWidth;
          yearEl.classList.add("tick");
        }
      }
      var match = null;
      for (var m = 0; m < photos.length; m++) {
        if (parseInt(photos[m].getAttribute("data-idx"), 10) === best) { match = photos[m]; break; }
      }
      if (match) {
        for (var q = 0; q < photos.length; q++) {
          photos[q].classList.toggle("is-on", photos[q] === match);
        }
      }
    }

    if (heat > 0.015 || draw !== drawTarget || navMoving) {
      requestAnimationFrame(frame);
    } else {
      running = false;
    }
  }

  function kick() {
    if (!running) { running = true; requestAnimationFrame(frame); }
  }
  window.addEventListener("scroll", kick, { passive: true });
  window.addEventListener("resize", kick, { passive: true });
  kick();
})();
