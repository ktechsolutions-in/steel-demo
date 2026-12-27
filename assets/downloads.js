
(function () {
  "use strict";

  var list = document.getElementById("docs");
  var input = document.getElementById("doc-q");
  var clear = document.getElementById("doc-clear");
  var chipBox = document.getElementById("doc-chips");
  var count = document.getElementById("doc-count");
  var empty = document.getElementById("doc-empty");
  if (!list || !input || !chipBox) return;

  var rows = Array.prototype.slice.call(list.querySelectorAll(".doc-row"));
  var chips = Array.prototype.slice.call(chipBox.querySelectorAll(".chip"));
  var cat = "all";

  function matches(row, terms) {
    var hay = row.dataset.find;
    for (var t = 0; t < terms.length; t++) {
      if (hay.indexOf(terms[t]) === -1) return false;
    }
    return true;
  }

  function apply() {
    var terms = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    var shown = 0;
    var live = {};
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var hit = matches(row, terms);
      if (hit) live[row.dataset.cat] = (live[row.dataset.cat] || 0) + 1;
      var ok = hit && (cat === "all" || row.dataset.cat === cat);
      row.hidden = !ok;
      if (ok) shown++;
    }
    count.textContent = shown + (shown === 1 ? " document" : " documents");
    empty.hidden = shown !== 0;
    if (clear) clear.hidden = !input.value;
    chips.forEach(function (c) {
      var n = c.dataset.cat === "all" ? sum(live) : (live[c.dataset.cat] || 0);
      c.classList.toggle("is-zero", n === 0);
    });
  }

  function sum(obj) {
    var n = 0;
    for (var k in obj) { if (Object.prototype.hasOwnProperty.call(obj, k)) n += obj[k]; }
    return n;
  }

  function reset() {
    input.value = "";
    cat = "all";
    chips.forEach(function (c) {
      var on = c.dataset.cat === "all";
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
    apply();
  }

  input.addEventListener("input", apply);
  input.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && input.value) { input.value = ""; apply(); }
  });
  if (clear) {
    clear.addEventListener("click", function () {
      input.value = "";
      apply();
      input.focus();
    });
  }

  chipBox.addEventListener("click", function (e) {
    var chip = e.target.closest(".chip");
    if (!chip) return;
    cat = chip.dataset.cat;
    chips.forEach(function (c) {
      var on = c === chip;
      c.classList.toggle("is-on", on);
      c.setAttribute("aria-pressed", on ? "true" : "false");
    });
    apply();
  });

  window.addEventListener("hashchange", function () {
    if (!location.hash) return;
    var target = document.querySelector(location.hash);
    if (target && target.parentElement && target.parentElement.hidden) {
      reset();
      target.scrollIntoView();
    }
  });

  if (input.value) apply();
})();

(function () {
  "use strict";

  var cover = document.getElementById("broch-tilt");
  var stage = document.querySelector(".broch");
  if (!cover || !stage) return;
  if (!window.matchMedia("(hover: hover)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  var tx = 0, ty = 0, cx = 0, cy = 0;
  var tl = 0, cl = 0;
  var raf = null;
  stage.addEventListener("mousemove", function (e) {
    var r = stage.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width - 0.5;
    ty = (e.clientY - r.top) / r.height - 0.5;
    tl = 1;
    if (!raf) raf = requestAnimationFrame(ease);
  });
  stage.addEventListener("mouseleave", function () {
    tx = ty = 0;
    tl = 0;
    if (!raf) raf = requestAnimationFrame(ease);
  });
  function ease() {
    cx += (tx - cx) * 0.08;
    cy += (ty - cy) * 0.08;
    cl += (tl - cl) * 0.08;
    cover.style.transform =
      "translate3d(" + (cx * 18) + "px," + (cy * 14) + "px,0)" +
      " rotateY(" + (cx * 17) + "deg) rotateX(" + (-cy * 12) + "deg)" +
      " scale(" + (1 + cl * 0.03).toFixed(4) + ")";
    cover.style.setProperty("--glare", (cx * -110).toFixed(1));
    if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001 ||
        Math.abs(tl - cl) > 0.001) {
      raf = requestAnimationFrame(ease);
    } else {
      raf = null;
    }
  }
})();

(function () {
  var stage = document.querySelector(".appb-stage");
  if (!stage) return;
  stage.addEventListener("contextmenu", function (e) { e.preventDefault(); });
  if (window.matchMedia &&
      matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var timer = null;
  function sweep() {
    stage.classList.remove("lit");
    void stage.offsetWidth;
    stage.classList.add("lit");
    timer = setTimeout(sweep, 11500 + Math.random() * 2000);
  }
  if (!("IntersectionObserver" in window)) { sweep(); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        if (timer === null) sweep();
      } else {
        clearTimeout(timer);
        timer = null;
        stage.classList.remove("lit");
      }
    });
  }, { threshold: 0, rootMargin: "0px 0px -20% 0px" });
  io.observe(stage);
})();
