
(function () {
  "use strict";

  var prose = document.getElementById("prose");
  var toc = document.getElementById("toc");
  var bar = document.getElementById("read-bar");
  if (!prose) return;

  var heads = [].slice.call(prose.querySelectorAll("h2[id]"));
  var links = [];
  var grid = prose.closest(".art-grid");
  if (grid && heads.length <= 2) grid.classList.add("is-solo");

  if (toc && heads.length > 2) {
    var label = document.createElement("p");
    label.className = "toc-t";
    label.textContent = "On this page";
    var list = document.createElement("ol");
    heads.forEach(function (h) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + h.id;
      Array.prototype.forEach.call(h.childNodes, function (n) {
        if (n.nodeType === 1 && n.classList.contains("nw")) {
          var s = document.createElement("span");
          s.className = "nw";
          s.textContent = n.textContent;
          a.appendChild(s);
        } else if (n.nodeType === 1 || n.nodeType === 3) {
          a.appendChild(document.createTextNode(n.textContent));
        }
      });
      li.appendChild(a);
      list.appendChild(li);
      links.push(a);
    });
    toc.appendChild(label);
    toc.appendChild(list);
  }

  var current = -1;
  function markSection() {
    if (!links.length) return;
    var line = 150, found = 0;
    for (var i = 0; i < heads.length; i++) {
      if (heads[i].getBoundingClientRect().top <= line) found = i;
      else break;
    }
    if (found === current) return;
    if (current >= 0) links[current].classList.remove("is-on");
    links[found].classList.add("is-on");
    current = found;
  }

  if (links.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(markSection, {
      rootMargin: "-140px 0px -60% 0px",
      threshold: [0, 1]
    });
    heads.forEach(function (h) { io.observe(h); });
  }

  var rail = document.getElementById("rail");
  var form = rail ? rail.querySelector(".frm-rail") : null;

  if (form) {
    window.LXDemoForm = { ready: function () { return Promise.resolve(); } };

    var map = null;
    try { map = JSON.parse(rail.getAttribute("data-products") || "null"); } catch (e) { map = null; }
    var select = form.querySelector("#product");
    var pic = document.getElementById("rail-pic");
    var name = rail.querySelector(".rail-t strong");
    if (map && select && pic && name) {
      select.addEventListener("change", function () {
        var opt = select.options[select.selectedIndex];
        var row = opt && map[opt.getAttribute("data-slug")];
        if (!row) return;
        name.textContent = row[0];
        pic.href = row[1];
        var img = pic.querySelector("img");
        img.src = row[2];
        img.width = row[3];
        img.height = row[4];
        img.alt = row[5];
      });
    }

    var TOP = parseFloat(getComputedStyle(rail).top) || 88, BOTTOM = 24;
    var mode = "top", lastY = window.scrollY, offset = 0, frozen = false;
    var wide = window.matchMedia("(min-width: 1024px)");

    function naturalTop() {
      var pos = rail.style.position, top = rail.style.top;
      rail.style.position = "static";
      rail.style.top = "";
      var t = rail.getBoundingClientRect().top;
      rail.style.position = pos;
      rail.style.top = top;
      return t;
    }

    function room() {
      var g = rail.parentNode, cs = getComputedStyle(g);
      var inner = g.clientHeight - parseFloat(cs.paddingTop || 0) - parseFloat(cs.paddingBottom || 0);
      return Math.max(0, inner - rail.offsetHeight);
    }

    function set(m, top) {
      mode = m;
      if (m === "free") {
        rail.style.position = "relative";
        rail.style.top = offset + "px";
      } else {
        rail.style.position = "";
        rail.style.top = top + "px";
      }
    }

    function freeAtCurrentPosition() {
      offset = Math.max(0, Math.min(rail.getBoundingClientRect().top - naturalTop(), room()));
      set("free", 0);
    }

    function pin() {
      if (!wide.matches) {
        rail.style.position = "";
        rail.style.top = "";
        mode = "top";
        return;
      }
      var y = window.scrollY, down = y > lastY;
      lastY = y;
      var vh = window.innerHeight, h = rail.offsetHeight;
      if (h + TOP + BOTTOM <= vh) {
        if (mode !== "top") { offset = 0; set("top", TOP); }
        return;
      }
      var r = rail.getBoundingClientRect();
      if (down) {
        if (mode === "top") freeAtCurrentPosition();
        if (mode === "free" && r.bottom <= vh - BOTTOM) set("bottom", vh - h - BOTTOM);
      } else {
        if (mode === "bottom") freeAtCurrentPosition();
        if (mode === "free" && r.top >= TOP) { offset = 0; set("top", TOP); }
      }
    }

    rail.addEventListener("focusin", function () { frozen = true; });
    rail.addEventListener("focusout", function (e) {
      if (e.relatedTarget && rail.contains(e.relatedTarget)) return;
      frozen = false;
      pin();
    });

    if (window.ResizeObserver) {
      new ResizeObserver(function () {
        if (frozen) {
          if (mode === "free") {
            offset = Math.max(0, Math.min(offset, room()));
            rail.style.top = offset + "px";
          }
          return;
        }
        if (mode === "bottom") set("bottom", window.innerHeight - rail.offsetHeight - BOTTOM);
        else pin();
      }).observe(rail);
    }

    window.addEventListener("resize", function () {
      if (!wide.matches) { pin(); return; }
      var vh = window.innerHeight, h = rail.offsetHeight;
      if (h + TOP + BOTTOM <= vh) { offset = 0; set("top", TOP); return; }
      freeAtCurrentPosition();
      lastY = window.scrollY;
    });
    window.addEventListener("scroll", pin, { passive: true });
    pin();
  }

  var fill = bar ? bar.querySelector("span") : null;
  function progress() {
    if (!fill) return;
    var box = prose.getBoundingClientRect();
    var top = box.top + window.scrollY;
    var run = box.height - window.innerHeight * 0.7;
    var p = run > 0 ? (window.scrollY - top) / run : (box.top < 0 ? 1 : 0);
    p = p < 0 ? 0 : (p > 1 ? 1 : p);
    bar.classList.toggle("is-live", p > 0.002);
    fill.style.transform = "scaleX(" + p.toFixed(4) + ")";
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      markSection();
      progress();
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  markSection();
  progress();
})();
