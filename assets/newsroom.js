
(function () {
  "use strict";

  var input = document.getElementById("nr-q");
  var list = document.getElementById("nr-list");
  var count = document.getElementById("nr-count");
  var empty = document.getElementById("nr-empty");
  if (!list) return;

  var cards = [].slice.call(list.querySelectorAll(".nr-card"));
  var VOICES = ["g-red", "g-black", "g-white"];

  function columnCount() {
    var t = getComputedStyle(list).gridTemplateColumns;
    return t && t !== "none" ? t.split(" ").length : 1;
  }

  function solve() {
    var C = columnCount();
    var vis = cards.filter(function (c) { return !c.hidden; });
    cards.forEach(function (c) {
      c.style.gridColumn = "";
      c.style.gridRow = "";
      c.classList.remove("is-wide", "is-tall", "is-narrow", "is-short");
    });
    if (!vis.length) return;

    function shape(card) {
      var colour = !card.classList.contains("g-img");
      var w = card.classList.contains("g-w2") && !(C === 2 && colour) ? 2 : 1;
      var h = C > 1 && card.classList.contains("g-h2") ? 2 : 1;
      return { w: Math.min(w, C), h: h };
    }

    function grow(placed, occ, maxRow) {
      var grew = true;
      while (grew) {
        grew = false;
        for (var gi = 0; gi < placed.length && !grew; gi++) {
          var p = placed[gi], nc = p.c + p.w, gr, side = nc < C;
          for (gr = 0; gr < p.h && side; gr++) if (occ[(p.r + gr) + ":" + nc]) side = false;
          if (side) {
            for (gr = 0; gr < p.h; gr++) occ[(p.r + gr) + ":" + nc] = gi + 1;
            p.w++; grew = true;
          }
        }
        for (var gj = 0; gj < placed.length && !grew; gj++) {
          var q = placed[gj], nr = q.r + q.h, gc, down = nr < maxRow;
          for (gc = 0; gc < q.w && down; gc++) if (occ[nr + ":" + (q.c + gc)]) down = false;
          if (down) {
            for (gc = 0; gc < q.w; gc++) occ[nr + ":" + (q.c + gc)] = gj + 1;
            q.h++; grew = true;
          }
        }
      }
      var holes = 0;
      for (var hr = 0; hr < maxRow; hr++)
        for (var hc = 0; hc < C; hc++) if (!occ[hr + ":" + hc]) holes++;
      return holes;
    }

    var occ = {}, maxRow = 0, explicit = false;
    var placed = vis.map(function (card, i) {
      var sh = shape(card), w = sh.w, h = sh.h;
      for (var r = 0; ; r++) {
        for (var c = 0; c + w <= C; c++) {
          var free = true;
          for (var dr = 0; dr < h && free; dr++)
            for (var dc = 0; dc < w && free; dc++)
              if (occ[(r + dr) + ":" + (c + dc)]) free = false;
          if (!free) continue;
          for (var er = 0; er < h; er++)
            for (var ec = 0; ec < w; ec++)
              occ[(r + er) + ":" + (c + ec)] = i + 1;
          if (r + h > maxRow) maxRow = r + h;
          return { r: r, c: c, w: w, h: h };
        }
      }
    });
    var holes = C > 1 ? grow(placed, occ, maxRow) : 0;

    if (holes) {
      explicit = true;
      occ = {}; maxRow = 0;
      var at = 0;
      placed = vis.map(function (card, i) {
        while (occ[Math.floor(at / C) + ":" + (at % C)]) at++;
        var r = Math.floor(at / C), c = at % C, sh = shape(card), w = 1, h = 1;
        while (w < sh.w && c + w < C && !occ[r + ":" + (c + w)]) w++;
        while (h < sh.h) {
          var ok = true;
          for (var dc = 0; dc < w; dc++) if (occ[(r + h) + ":" + (c + dc)]) ok = false;
          if (!ok) break;
          h++;
        }
        for (var er = 0; er < h; er++)
          for (var ec = 0; ec < w; ec++) occ[(r + er) + ":" + (c + ec)] = i + 1;
        if (r + h > maxRow) maxRow = r + h;
        return { r: r, c: c, w: w, h: h };
      });
      for (var guard = 0; guard < 50 && grow(placed, occ, maxRow); guard++) {
        var bottom = maxRow - 1;
        placed.forEach(function (p, i) {
          if (p.h > 1 && p.r + p.h - 1 === bottom) {
            for (var dc = 0; dc < p.w; dc++) delete occ[bottom + ":" + (p.c + dc)];
            p.h--;
          }
        });
        maxRow = 0;
        placed.forEach(function (p) { if (p.r + p.h > maxRow) maxRow = p.r + p.h; });
      }
    }

    if (C > 1) {
      vis.forEach(function (card, i) {
        var p = placed[i], sh = shape(card);
        if (explicit) {
          card.style.gridColumn = (p.c + 1) + " / span " + p.w;
          card.style.gridRow = (p.r + 1) + " / span " + p.h;
        } else {
          if (p.w !== sh.w) card.style.gridColumn = "span " + p.w;
          if (p.h !== sh.h) card.style.gridRow = "span " + p.h;
        }
        if (p.w > sh.w) card.classList.add("is-wide");
        if (p.w < sh.w) card.classList.add("is-narrow");
        if (p.h > sh.h) card.classList.add("is-tall");
        if (p.h < sh.h) card.classList.add("is-short");
      });
    }

    var colorIdx = [];
    vis.forEach(function (card, i) {
      if (!card.classList.contains("g-img")) colorIdx.push(i);
    });
    var neighbours = {};
    var interior = {};
    colorIdx.forEach(function (i) {
      neighbours[i] = {};
      interior[i] = true;
      var p = placed[i];
      for (var dr = 0; dr < p.h; dr++) {
        for (var dc = 0; dc < p.w; dc++) {
          var r = p.r + dr, c = p.c + dc;
          [[r - 1, c], [r + 1, c], [r, c - 1], [r, c + 1]].forEach(function (n) {
            var o = occ[n[0] + ":" + n[1]];
            if (!o || n[1] < 0 || n[1] >= C) { interior[i] = false; return; }
            if (o - 1 !== i) neighbours[i][o - 1] = true;
          });
        }
      }
    });

    var assign = {};
    var strict = true;
    function options(k) {
      var i = colorIdx[k];
      var opts = [];
      for (var s = 0; s < 3; s++) {
        var v = VOICES[(k + s) % 3];
        if (v === "g-white" && strict && !interior[i]) continue;
        opts.push(v);
      }
      return opts;
    }
    function bt(k) {
      if (k === colorIdx.length) return true;
      var i = colorIdx[k];
      var opts = options(k);
      for (var o = 0; o < opts.length; o++) {
        var v = opts[o], clash = false;
        for (var n in neighbours[i]) {
          if (assign[n] === v) { clash = true; break; }
        }
        if (clash) continue;
        assign[i] = v;
        if (bt(k + 1)) return true;
        delete assign[i];
      }
      return false;
    }
    if (!bt(0)) { strict = false; assign = {}; }
    if (!strict && !bt(0)) {
      colorIdx.forEach(function (i) {
        assign[i] = VOICES.filter(function (v) {
          if (v === "g-white" && !interior[i]) return false;
          for (var n in neighbours[i]) if (assign[n] === v) return false;
          return true;
        })[0] || "g-red";
      });
    }

    colorIdx.forEach(function (i) {
      var card = vis[i];
      VOICES.forEach(function (v) { card.classList.remove(v); });
      card.classList.add(assign[i]);
    });
  }

  function apply() {
    var q = input ? input.value.trim().toLowerCase() : "";
    var shown = 0;
    cards.forEach(function (row) {
      var hit = !q || row.dataset.title.indexOf(q) !== -1;
      row.hidden = !hit;
      if (hit) shown++;
    });
    if (count) count.textContent = shown + (shown === 1 ? " article" : " articles");
    if (empty) empty.hidden = shown !== 0;
    solve();
  }

  if (input) {
    input.addEventListener("input", apply);
    input.addEventListener("search", apply);
  }

  var lastC = columnCount();
  var rt = null;
  window.addEventListener("resize", function () {
    if (rt) clearTimeout(rt);
    rt = setTimeout(function () {
      var c = columnCount();
      if (c !== lastC) { lastC = c; solve(); }
    }, 120);
  }, { passive: true });

  apply();
})();

(function () {
  "use strict";
  var dataEl = document.getElementById("ew-data");
  if (!dataEl) return;
  var DATA = JSON.parse(dataEl.textContent);

  var evx = null, rail = null, count = null, line = null, lastFocus = null;
  var prevBtn = null, nextBtn = null;
  var target = 0, animating = false;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function clampTarget(v) {
    return Math.max(0, Math.min(v, rail.scrollWidth - rail.clientWidth));
  }
  function glide() {
    if (reduce) { rail.scrollLeft = target; return; }
    if (animating) return;
    animating = true;
    (function step() {
      var d = target - rail.scrollLeft;
      if (Math.abs(d) < 1) { rail.scrollLeft = target; animating = false; return; }
      rail.scrollLeft += Math.abs(d) < 7 ? d : d * 0.16;
      requestAnimationFrame(step);
    })();
  }
  function stepBy(dir) {
    var shot = rail.querySelector(".evx-shot");
    var w = shot ? shot.getBoundingClientRect().width + 14 : 400;
    target = clampTarget(target + dir * w);
    glide();
  }
  function build() {
    evx = document.createElement("div");
    evx.className = "evx";
    evx.setAttribute("role", "dialog");
    evx.setAttribute("aria-modal", "true");
    evx.setAttribute("aria-label", "Exhibition photos");
    evx.innerHTML =
      '<div class="evx-panel">' +
      '<div class="evx-head">' +
      '<p class="evx-year" aria-hidden="true"></p>' +
      '<p class="evx-kicker"></p>' +
      '<h3 class="evx-name"></h3>' +
      '<p class="evx-count"></p>' +
      '<button type="button" class="evx-close" aria-label="Close">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12"/><path d="M18 6 6 18"/></svg>' +
      "</button></div>" +
      '<div class="evx-railwrap">' +
      '<div class="evx-rail" tabindex="0"></div>' +
      '<button type="button" class="evx-nav evx-prev" aria-label="Previous photo">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>' +
      "</button>" +
      '<button type="button" class="evx-nav evx-next" aria-label="Next photo">' +
      '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>' +
      "</button>" +
      "</div>" +
      '<div class="evx-foot"><div class="evx-line"><span></span></div></div>' +
      "</div>";
    document.body.appendChild(evx);
    rail = evx.querySelector(".evx-rail");
    count = evx.querySelector(".evx-count");
    line = evx.querySelector(".evx-line span");
    prevBtn = evx.querySelector(".evx-prev");
    nextBtn = evx.querySelector(".evx-next");

    evx.querySelector(".evx-close").addEventListener("click", close);
    evx.addEventListener("click", function (e) {
      if (e.target === evx) close();
    });
    prevBtn.addEventListener("click", function () { stepBy(-1); });
    nextBtn.addEventListener("click", function () { stepBy(1); });
    document.addEventListener("keydown", function (e) {
      if (!evx.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        stepBy(e.key === "ArrowRight" ? 1 : -1);
      }
      if (e.key === "Tab") {
        var stops = evx.querySelectorAll(".evx-close, .evx-rail, .evx-prev, .evx-next");
        if (!stops.length) return;
        var first = stops[0], last = stops[stops.length - 1];
        var at = Array.prototype.indexOf.call(stops, document.activeElement);
        if (at === -1) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
    evx.addEventListener("wheel", function (e) {
      e.preventDefault();
      var d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (e.deltaMode === 1) d *= 40;
      target = clampTarget(target + d);
      glide();
    }, { passive: false });
    rail.addEventListener("scroll", function () {
      if (!animating) target = rail.scrollLeft;
      update();
    }, { passive: true });
  }

  function update() {
    var max = rail.scrollWidth - rail.clientWidth;
    line.style.transform = "scaleX(" + (max > 0 ? rail.scrollLeft / max : 1) + ")";
    prevBtn.classList.toggle("is-off", rail.scrollLeft < 4);
    nextBtn.classList.toggle("is-off", rail.scrollLeft > max - 4);
    var shots = rail.children;
    if (rail.scrollLeft < 20) {
      count.textContent = "1 of " + shots.length;
      return;
    }
    var mid = rail.scrollLeft + rail.clientWidth / 2;
    var best = 0;
    for (var i = 0; i < shots.length; i++) {
      var c = shots[i].offsetLeft + shots[i].offsetWidth / 2;
      if (Math.abs(c - mid) < Math.abs(shots[best].offsetLeft + shots[best].offsetWidth / 2 - mid)) best = i;
    }
    count.textContent = (best + 1) + " of " + shots.length;
  }

  function open(slug, trigger) {
    var ev = DATA[slug];
    if (!ev) return;
    if (!evx) build();
    lastFocus = trigger;
    evx.querySelector(".evx-year").textContent = ev.year;
    evx.querySelector(".evx-kicker").textContent = ev.year;
    evx.querySelector(".evx-name").textContent = ev.name;
    rail.innerHTML = ev.photos.map(function (p, i) {
      return '<figure class="evx-shot" style="animation-delay:' + (0.08 * i) + 's">' +
        '<img src="../images/newsroom/events/g/' + slug + "/" + p[0] + '" width="' + p[1] + '" height="' + p[2] +
        '" alt="' + ev.name.replace(/"/g, "&quot;") + ", photo " + (i + 1) + '" loading="lazy" decoding="async"></figure>';
    }).join("");
    rail.scrollLeft = 0;
    target = 0;
    document.documentElement.classList.add("evx-lock");
    evx.classList.add("is-open");
    update();
    evx.querySelector(".evx-close").focus();
  }

  function close() {
    evx.classList.remove("is-open");
    document.documentElement.classList.remove("evx-lock");
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll(".ew-open").forEach(function (btn) {
    btn.addEventListener("click", function () { open(btn.getAttribute("data-ev"), btn); });
  });

  try {
    var wanted = new URLSearchParams(location.search).get("event");
    if (wanted && DATA[wanted]) {
      open(wanted, null);
      history.replaceState(null, "", location.pathname + location.hash);
    }
  } catch (e) {  }
})();
