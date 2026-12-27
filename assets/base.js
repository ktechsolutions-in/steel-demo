
(function () {
  "use strict";

  window.LXBase = 1;

  function onBreakpoint(query, fn) {
    var mq = window.matchMedia(query);
    function fire(e) { if (e.matches) fn(); }
    if (mq.addEventListener) { mq.addEventListener("change", fire); }
    else if (mq.addListener) { mq.addListener(fire); }
  }

  var dot = document.querySelector(".cursor-dot");
  var ring = document.querySelector(".cursor-ring");
  if (dot && ring && window.matchMedia("(hover: hover)").matches) {
    var mx = -100, my = -100, rx = -100, ry = -100;
    var half = 18, sizingUntil = 0, running = false;
    function follow() {
      rx += (mx - rx) * 0.15; ry += (my - ry) * 0.15;
      if (performance.now() < sizingUntil) half = ring.offsetWidth / 2;
      ring.style.transform = "translate(" + (rx - half) + "px," + (ry - half) + "px)";
      if (Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1 ||
          performance.now() < sizingUntil) {
        requestAnimationFrame(follow);
      } else {
        running = false;
      }
    }
    function wakeCursor() {
      if (!running) { running = true; requestAnimationFrame(follow); }
    }
    document.addEventListener("mousemove", function (e) {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = "translate(" + (mx - 4) + "px," + (my - 4) + "px)";
      wakeCursor();
    });
    function hoverTarget(e) {
      var t = e.target;
      return t && t.closest ? t.closest("a, button") : null;
    }
    document.addEventListener("mouseover", function (e) {
      if (!hoverTarget(e)) return;
      ring.classList.add("is-active");
      sizingUntil = performance.now() + 360;
      wakeCursor();
    });
    document.addEventListener("mouseout", function (e) {
      if (!hoverTarget(e)) return;
      ring.classList.remove("is-active");
      sizingUntil = performance.now() + 360;
      wakeCursor();
    });
    dot.style.transform = ring.style.transform = "translate(-100px,-100px)";
    dot.style.top = ring.style.top = "0";
    dot.style.left = ring.style.left = "0";
  }

  var nav = document.getElementById("nav");
  function onScroll() {
    nav.classList.toggle("is-solid", window.scrollY > 50);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  var edge = nav.querySelector(".nav-edge");
  if (edge) {
    var heatEl = edge.querySelector(".heat");
    var spark = edge.querySelector(".nav-spark");
    var ctx = null, sparks = [], dpr = Math.min(window.devicePixelRatio || 1, 2);
    var allowSparks = spark && spark.getContext &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var lastW = 0;
    function sizeCanvas() {
      if (!allowSparks) return;
      if (spark.clientWidth === lastW && ctx) return;
      lastW = spark.clientWidth;
      spark.width = spark.clientWidth * dpr;
      spark.height = spark.clientHeight * dpr;
      ctx = spark.getContext("2d");
    }
    if (allowSparks) { sizeCanvas(); window.addEventListener("resize", sizeCanvas); }

    var lastY = window.scrollY, heat = 0, pos = 0, forging = false;
    var docSpan = 0, docStamp = -1e9;
    function maxScroll() {
      var now = performance.now();
      if (now - docStamp > 500) {
        docSpan = document.documentElement.scrollHeight - window.innerHeight;
        docStamp = now;
      }
      return docSpan;
    }
    function wakeForge() {
      if (!forging) { forging = true; requestAnimationFrame(forge); }
    }
    window.addEventListener("scroll", wakeForge, { passive: true });
    function forge() {
      var y = window.scrollY;
      var v = Math.abs(y - lastY);
      lastY = y;
      var target = Math.min(v / 30, 1);
      heat += (target - heat) * (target > heat ? 0.35 : 0.03);
      var doc = maxScroll();
      var p = doc > 0 ? (y / doc) * 100 : 0;
      pos += (p - pos) * 0.2;
      heatEl.style.setProperty("--heat", heat.toFixed(3));
      heatEl.style.setProperty("--heat2", (heat * heat).toFixed(3));
      heatEl.style.setProperty("--pos", pos.toFixed(2));
      edge.style.setProperty("--pos", pos.toFixed(2));

      if (ctx) {
        if (heat > 0.45 && v > 4 && sparks.length < 140) {
          var n = Math.min(1 + Math.floor(v / 40), 4);
          for (var i = 0; i < n; i++) {
            sparks.push({
              x: (pos / 100) * spark.clientWidth + (Math.random() - 0.5) * 40,
              y: 7,
              vx: (Math.random() - 0.5) * 3.4,
              vy: 0.6 + Math.random() * 1.8,
              ttl: 50 + Math.random() * 170,
              age: 0
            });
          }
        }
        ctx.clearRect(0, 0, spark.width, spark.height);
        ctx.globalCompositeOperation = "lighter";
        for (var k = sparks.length - 1; k >= 0; k--) {
          var sp = sparks[k];
          sp.age++;
          sp.x += sp.vx;
          sp.vy += 0.08;
          sp.y += sp.vy;
          var lifeLeft = 1 - sp.age / sp.ttl;
          if (lifeLeft <= 0 || sp.y > spark.clientHeight) { sparks.splice(k, 1); continue; }
          var glow = Math.sqrt(lifeLeft);
          ctx.fillStyle = "rgba(255," + Math.round(140 + 100 * glow) + ",50," + (0.9 * glow) + ")";
          ctx.fillRect(sp.x * dpr, sp.y * dpr, 1.6 * dpr, 1.6 * dpr);
        }
      }
      if (heat < 0.005 && sparks.length === 0) {
        heat = 0;
        heatEl.style.setProperty("--heat", "0");
        heatEl.style.setProperty("--heat2", "0");
        forging = false;
        return;
      }
      requestAnimationFrame(forge);
    }
    wakeForge();
  }

  var toolsBtn = document.getElementById("nav-tools");
  var band = document.getElementById("nav-band");
  var navEl = document.getElementById("nav");
  if (toolsBtn && band) {
    var bandTimer = null;
    function setBand(open) {
      band.classList.toggle("is-open", open);
      toolsBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (navEl) navEl.classList.toggle("is-tools", open);
    }
    function openBand() { clearTimeout(bandTimer); setBand(true); }
    function closeBand(delay) {
      clearTimeout(bandTimer);
      if (!delay) { setBand(false); return; }
      bandTimer = setTimeout(function () { setBand(false); }, delay);
    }
    var canHover = !!(window.matchMedia && window.matchMedia("(hover: hover)").matches);
    toolsBtn.addEventListener("click", function (e) {
      if (canHover && e.detail !== 0) { openBand(); return; }
      if (band.classList.contains("is-open")) closeBand(0); else openBand();
    });
    if (canHover) {
      toolsBtn.addEventListener("mouseenter", openBand);
      toolsBtn.addEventListener("mouseleave", function () { closeBand(260); });
      band.addEventListener("mouseenter", openBand);
      band.addEventListener("mouseleave", function () { closeBand(260); });
    }
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && band.classList.contains("is-open")) {
        closeBand(0);
        toolsBtn.focus();
      }
    });
    function outside(e) {
      if (!band.classList.contains("is-open")) return;
      if (toolsBtn.contains(e.target) || band.contains(e.target)) return;
      closeBand(0);
    }
    document.addEventListener("click", outside);
    document.addEventListener("focusin", outside);
    onBreakpoint("(max-width: 1023px)", function () { closeBand(0); });
  }

  var mmToggle = document.getElementById("mm-tools");
  var mmGroup = document.getElementById("mm-tools-group");
  var mmStartOpen = false;
  function setSub(open) {
    if (!mmGroup || !mmToggle) return;
    mmGroup.classList.toggle("is-open", open);
    mmToggle.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if (mmToggle && mmGroup) {
    mmStartOpen = mmToggle.getAttribute("aria-expanded") === "true";
    mmToggle.addEventListener("click", function () {
      setSub(!mmGroup.classList.contains("is-open"));
    });
  }

  var burger = document.getElementById("nav-burger");
  var menu = document.getElementById("mobile-menu");
  if (burger && menu) {
    var lockedY = 0;
    function pageInert(on) {
      var parts = [document.getElementById("main"),
                   document.querySelector("footer"),
                   document.querySelector(".skip-link")];
      for (var i = 0; i < parts.length; i++) {
        if (parts[i]) parts[i].inert = on;
      }
    }
    function setMenu(open) {
      if (open) {
        lockedY = window.scrollY;
        document.body.style.top = -lockedY + "px";
        menu.classList.add("is-open");
        document.body.classList.add("menu-open");
        pageInert(true);
      } else {
        menu.classList.remove("is-open");
        document.body.classList.remove("menu-open");
        pageInert(false);
        setSub(mmStartOpen);
        document.body.style.top = "";
        var html = document.documentElement;
        var prev = html.style.scrollBehavior;
        html.style.scrollBehavior = "auto";
        window.scrollTo(0, lockedY);
        html.style.scrollBehavior = prev;
      }
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    }
    burger.addEventListener("click", function () {
      setMenu(!menu.classList.contains("is-open"));
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { setMenu(false); });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        setMenu(false);
        burger.focus();
      }
    });
    onBreakpoint("(min-width: 1024px)", function () {
      if (menu.classList.contains("is-open")) { setMenu(false); }
    });
  }

  var dock = document.querySelector(".qdock");
  var dockFrom = document.querySelector(".p-quote");
  var dockTo = document.querySelector(".footer-cta");
  if (dock && dockFrom && "IntersectionObserver" in window) {
    var atFoot = false;
    var root = document.documentElement;
    dock.hidden = false;
    function away() {
      var r = dockFrom.getBoundingClientRect();
      return r.bottom < 0 || r.bottom > (window.innerHeight || root.clientHeight);
    }
    function dockSet() {
      var on = away() && !atFoot;
      dock.classList.toggle("is-shown", on);
      root.style.scrollPaddingBottom = on ? Math.ceil((window.innerHeight || root.clientHeight) - dock.getBoundingClientRect().top + 12) + "px" : "";
    }
    new IntersectionObserver(dockSet, { threshold: [0, .25, .5, .75, .9, .95, .99, 1] }).observe(dockFrom);
    if (dockTo) {
      var bandIn = false, footIn = false;
      var footEl = dockTo.closest("footer");
      function footSet() {
        atFoot = bandIn || (footIn && dockTo.getBoundingClientRect().bottom < 0);
        dockSet();
      }
      new IntersectionObserver(function (entries) {
        bandIn = entries[0].isIntersecting;
        footSet();
      }, { threshold: 0 }).observe(dockTo);
      if (footEl) {
        new IntersectionObserver(function (entries) {
          footIn = entries[0].isIntersecting;
          footSet();
        }, { threshold: 0 }).observe(footEl);
      }
    }
  }

  var faqMore = document.querySelectorAll(".std-more--faq");
  for (var fm = 0; fm < faqMore.length; fm++) {
    (function (d) {
      var btn = d.querySelector(".std-more-btn"), asked = false;
      if (!btn) return;
      btn.addEventListener("click", function () { asked = !d.open; });
      d.addEventListener("toggle", function () {
        if (!d.open || !asked) return;
        asked = false;
        var first = d.querySelector(".std-more-body summary");
        if (first) first.focus({ preventScroll: true });
      });
    })(faqMore[fm]);
  }

  var revealed = document.querySelectorAll(".rv, .rv-left");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0, rootMargin: "0px 0px 8% 0px" });
    revealed.forEach(function (el) { io.observe(el); });
  } else {
    revealed.forEach(function (el) { el.classList.add("in"); });
  }

  var counters = document.querySelectorAll(".stat-num");
  var canCount = "IntersectionObserver" in window;
  function places(el) {
    return ((el.dataset.count || "").split(".")[1] || "").length;
  }
  if (canCount && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    counters.forEach(function (el) {
      el.textContent = (0).toFixed(places(el)) + (el.dataset.suffix || "");
    });
  }
  if (canCount) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        cio.unobserve(entry.target);
        var el = entry.target;
        var target = parseFloat(el.dataset.count);
        var dp = places(el);
        var suffix = el.dataset.suffix || "";
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          el.textContent = target.toFixed(dp) + suffix;
          return;
        }
        var start = null;
        var dur = 1800;
        function tick(ts) {
          if (!start) start = ts;
          var p = Math.min((ts - start) / dur, 1);
          var eased = 1 - Math.pow(1 - p, 4);
          el.textContent = (target * eased).toFixed(dp) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.25 });
    counters.forEach(function (el) { cio.observe(el); });
  }

  var wm = document.querySelector(".wm-steel");
  if (wm && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var wmFooter = wm.closest(".footer");
    var wmx = 50, wmy = 40;
    var wmTX = null, wmTY = null;

    var wmOn = false, wmRunning = false;

    function sheen(ts) {
      if (!wmOn) { wmRunning = false; return; }
      var free = wmTX == null;
      var tx = free ? 50 + Math.sin(ts / 4600) * 46 : wmTX;
      var ty = free ? 40 + Math.sin(ts / 3300) * 14 : wmTY;
      wmx += (tx - wmx) * (free ? 0.02 : 0.12);
      wmy += (ty - wmy) * (free ? 0.02 : 0.12);
      wm.style.setProperty("--wmx", wmx.toFixed(2));
      wm.style.setProperty("--wmy", wmy.toFixed(2));
      requestAnimationFrame(sheen);
    }
    function wake() {
      if (!wmRunning) { wmRunning = true; requestAnimationFrame(sheen); }
    }

    var wmRect = null, wmRectStamp = -1e9;
    function slabRect() {
      var now = performance.now();
      if (!wmRect || now - wmRectStamp > 250) {
        wmRect = wm.getBoundingClientRect();
        wmRectStamp = now;
      }
      return wmRect;
    }
    wmFooter.addEventListener("mousemove", function (e) {
      var r = slabRect();
      wmTX = (e.clientX / window.innerWidth) * 100;
      wmTY = Math.max(-30, Math.min(130,
        ((e.clientY - r.top) / Math.max(r.height, 1)) * 100));
    });
    wmFooter.addEventListener("mouseleave", function () { wmTX = wmTY = null; });

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        wmOn = entries[0].isIntersecting;
        if (wmOn) wake();
      }).observe(wmFooter);
    } else {
      wmOn = true;
      wake();
    }
  }
})();

(function () {
  "use strict";

  var nav = document.querySelector(".nav");
  var wraps = [].slice.call(document.querySelectorAll(".tbl-wrap, .gr-tblwrap"));
  if (!nav || !wraps.length) return;

  var pins = wraps.map(function (wrap) {
    var table = wrap.querySelector("table");
    var head = table && table.tHead;
    if (!head) return null;
    var pin = document.createElement("div");
    pin.className = "tbl-pin";
    pin.setAttribute("aria-hidden", "true");
    var clone = document.createElement("table");
    clone.className = table.className;
    clone.appendChild(document.createElement("colgroup"));
    clone.appendChild(head.cloneNode(true));
    [].forEach.call(clone.querySelectorAll("a, button, [tabindex]"), function (el) {
      el.setAttribute("tabindex", "-1");
    });
    [].forEach.call(clone.querySelectorAll("[id]"), function (el) { el.removeAttribute("id"); });
    pin.appendChild(clone);
    wrap.parentNode.insertBefore(pin, wrap.nextSibling);
    return { wrap: wrap, table: table, head: head, pin: pin, clone: clone, on: false, checked: false };
  }).filter(Boolean);
  if (!pins.length) return;

  function columns(table) {
    var n = 0;
    [].forEach.call(table.rows, function (row) {
      var c = 0;
      [].forEach.call(row.cells, function (cell) { c += cell.colSpan || 1; });
      n = Math.max(n, c);
    });
    var bodies = table.tBodies;
    for (var b = 0; b < bodies.length; b++) {
      var rows = bodies[b].rows;
      for (var r = 0; r < rows.length; r++) {
        if (rows[r].cells.length === n) {
          return [].map.call(rows[r].cells, function (c) { return c.getBoundingClientRect().width; });
        }
      }
    }
    var last = table.tHead.rows[table.tHead.rows.length - 1];
    return [].map.call(last.cells, function (c) { return c.getBoundingClientRect().width; });
  }

  function fit(p) {
    var widths = columns(p.table);
    var cg = p.clone.querySelector("colgroup");
    cg.innerHTML = "";
    widths.forEach(function (w) {
      var col = document.createElement("col");
      col.style.width = w + "px";
      cg.appendChild(col);
    });
    p.clone.style.width = p.table.getBoundingClientRect().width + "px";
  }

  function slide(p) {
    p.clone.style.transform = "translateX(" + (-p.wrap.scrollLeft) + "px)";
  }

  function update() {
    var navBottom = nav.getBoundingClientRect().bottom;
    var tall = window.innerHeight * 0.6;
    pins.forEach(function (p) {
      var r = p.wrap.getBoundingClientRect();
      var hh = p.head.offsetHeight;
      var shut = p.wrap.closest && p.wrap.closest("details:not([open])");
      var on = !shut && r.width > 0 && r.height > tall && r.top < navBottom && r.bottom > navBottom + hh * 2;
      if (on) {
        if (!p.on) { fit(p); slide(p); }
        p.pin.style.top = navBottom + "px";
        p.pin.style.left = (r.left + p.wrap.clientLeft) + "px";
        p.pin.style.width = p.wrap.clientWidth + "px";
      }
      if (on !== p.on) {
        p.on = on;
        p.pin.classList.toggle("is-on", on);
      }
      if (on && !p.checked) {
        p.checked = true;
        if (Math.abs(p.pin.getBoundingClientRect().top - navBottom) > 2) {
          document.body.appendChild(p.pin);
        }
      }
    });
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; update(); });
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", function () {
    pins.forEach(function (p) { if (p.on) fit(p); });
    schedule();
  });
  nav.addEventListener("transitionend", schedule);
  document.addEventListener("toggle", schedule, true);
  pins.forEach(function (p) {
    p.wrap.addEventListener("scroll", function () { slide(p); }, { passive: true });
  });
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(function () {
      pins.forEach(function (p) { if (p.on) fit(p); });
      schedule();
    });
    pins.forEach(function (p) { ro.observe(p.wrap); });
  }
  update();
})();

(function () {
  "use strict";
  var root = document.documentElement;
  if (!document.elementsFromPoint || !window.requestAnimationFrame) return;
  var FLOATING = ".nav, .mobile-menu, .qdock, .tbl-pin, .cursor-dot, .cursor-ring, .skip-link, .read-bar";
  var MENU = "#060608";
  var last = "", queued = false;

  function opaque(c) {
    var m = /rgba?\(([^)]+)\)/.exec(c);
    if (!m) return false;
    var p = m[1].split(",");
    return p.length < 4 || parseFloat(p[3]) >= 0.9;
  }
  function colourAt(x, y) {
    var els = document.elementsFromPoint(x, y);
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el === root || el === document.body) break;
      if (el.closest(FLOATING)) continue;
      var c = getComputedStyle(el).backgroundColor;
      if (opaque(c)) return c;
    }
    return "";
  }
  function update() {
    queued = false;
    var c;
    if (document.body.classList.contains("menu-open")) {
      c = MENU;
    } else {
      var y = Math.round(window.innerHeight / 2), w = window.innerWidth;
      c = colourAt(1, y) || colourAt(w - 2, y);
    }
    if (c && c !== last) {
      last = c;
      root.style.backgroundColor = c;
    }
  }
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("load", schedule);
  if (window.MutationObserver) {
    new MutationObserver(schedule).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  }
  schedule();
})();
