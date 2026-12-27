
(function () {
  "use strict";

  var input = document.getElementById("gx-q");
  if (!input) return;

  var clearBtn = document.getElementById("gx-clear");
  var countEl = document.getElementById("gx-count");
  var emptyEl = document.getElementById("gx-empty");
  var resetBtn = document.getElementById("gx-reset");
  var chips = [].slice.call(document.querySelectorAll(".chip"));

  var sections = [].slice.call(document.querySelectorAll(".gr-fam")).map(function (el) {
    var cards = [].slice.call(el.querySelectorAll(".gc")).map(function (c) {
      return { el: c, q: c.getAttribute("data-q") };
    });
    return {
      el: el,
      family: el.getAttribute("data-f"),
      count: el.querySelector(".gr-fc i"),
      cards: cards
    };
  });

  var total = sections.reduce(function (n, s) { return n + s.cards.length; }, 0);
  var family = "";

  function normalize(s) {
    return s.toLowerCase().replace(/[^a-z0-9]/g, "");
  }

  function show(el, on) {
    if (el.hidden === on) el.hidden = !on;
  }

  function apply() {
    var q = normalize(input.value);
    var matched = 0;
    var perFamily = {};

    sections.forEach(function (s) {
      var n = 0;
      for (var i = 0; i < s.cards.length; i++) {
        var card = s.cards[i];
        var on = !q || card.q.indexOf(q) !== -1;
        show(card.el, on);
        if (on) n++;
      }
      perFamily[s.family] = n;
      s.count.textContent = n;
      var visible = n > 0 && (!family || family === s.family);
      show(s.el, visible);
      s.el.classList.toggle("is-active", family === s.family);
      if (visible) matched += n;
    });

    chips.forEach(function (chip) {
      var f = chip.getAttribute("data-f");
      var n = f ? (perFamily[f] || 0) : Object.keys(perFamily).reduce(function (a, k) { return a + perFamily[k]; }, 0);
      chip.querySelector("b").textContent = (!q && !family && !f) ? "500+" : n;
      chip.classList.toggle("is-zero", n === 0);
    });

    countEl.textContent = matched === total ? "500+ grades" : matched + " of 500+ grades";
    if (emptyEl) emptyEl.hidden = matched !== 0;
    if (clearBtn) clearBtn.hidden = input.value === "";
  }

  var timer = null;
  input.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(apply, 120);
  });
  input.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { input.value = ""; apply(); }
  });

  function setFamily(f) {
    family = f;
    chips.forEach(function (chip) {
      chip.classList.toggle("is-on", chip.getAttribute("data-f") === f);
    });
    apply();
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      setFamily(chip.getAttribute("data-f") === family ? "" : chip.getAttribute("data-f"));
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", function () { input.value = ""; input.focus(); apply(); });
  }
  if (resetBtn) {
    resetBtn.addEventListener("click", function () { input.value = ""; setFamily(""); input.focus(); });
  }

  apply();

  function land() {
    var id = decodeURIComponent(location.hash.slice(1));
    var t = id && document.getElementById(id);
    if (!t || !t.closest(".gx-cat")) return;
    [].forEach.call(document.querySelectorAll(".gr-tblwrap"), function (w) {
      w.style.contentVisibility = "visible";
    });
    var rv = [];
    for (var el = t; el && el !== document.body; el = el.parentElement) {
      if (el.classList.contains("rv") && !el.classList.contains("in")) rv.push(el);
    }
    rv.forEach(function (el) { el.style.transition = "none"; el.classList.add("in"); });
    if (rv.length) void document.body.offsetHeight;
    t.scrollIntoView({ behavior: "instant" });
    rv.forEach(function (el) { el.style.transition = ""; });
  }
  land();
  window.addEventListener("hashchange", land);
})();
