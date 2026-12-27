(function () {
  "use strict";

  var form = document.getElementById("wc-form");
  if (!form) return;

  var out = {
    kgm: document.getElementById("wc-kgm"),
    kgp: document.getElementById("wc-kgp"),
    tot: document.getElementById("wc-tot"),
    ppt: document.getElementById("wc-ppt"),
    rho: document.getElementById("wc-rho")
  };
  var panel = document.getElementById("wc-out");
  var gauge = document.getElementById("wc-gauge");

  function val(id) {
    var el = document.getElementById(id);
    if (!el) return NaN;
    var raw = String(el.value).replace(/\s+/g, "").replace(/mm$/i, "");
    if (/^[1-9]\d{0,2}(,\d{3})+(\.\d*)?$/.test(raw)) return parseFloat(raw.replace(/,/g, ""));
    if (!/^(\d+([.,]\d*)?|[.,]\d+)$/.test(raw)) return NaN;
    return parseFloat(raw.replace(",", "."));
  }

  function ok(x) { return isFinite(x) && x > 0; }

  function area(shape) {
    var a, b;
    if (shape === "round") {
      a = val("wc-d");
      return ok(a) ? Math.PI * a * a / 4 : NaN;
    }
    if (shape === "square") {
      a = val("wc-a");
      return ok(a) ? a * a : NaN;
    }
    if (shape === "hex") {
      a = val("wc-af");
      return ok(a) ? Math.sqrt(3) / 2 * a * a : NaN;
    }
    if (shape === "flat") {
      a = val("wc-fw"); b = val("wc-ft");
      return ok(a) && ok(b) ? a * b : NaN;
    }
    if (shape === "angle") {
      a = val("wc-al"); b = val("wc-at");
      return ok(a) && ok(b) && b < a ? 2 * a * b - b * b : NaN;
    }
    if (shape === "uangle") {
      a = val("wc-ua"); b = val("wc-ub");
      var ut = val("wc-ut");
      return ok(a) && ok(b) && ok(ut) && ut < b ? (a + b - ut) * ut : NaN;
    }
    if (shape === "channel") {
      a = val("wc-ch"); b = val("wc-cb");
      var cw = val("wc-cw"), cf = val("wc-cf");
      return ok(a) && ok(b) && ok(cw) && ok(cf) && 2 * cf < a && cw < b
        ? cw * (a - 2 * cf) + 2 * b * cf : NaN;
    }
    if (shape === "tee") {
      a = val("wc-tb"); b = val("wc-th");
      var tt = val("wc-tt");
      return ok(a) && ok(b) && ok(tt) && tt < b && tt < a ? a * tt + (b - tt) * tt : NaN;
    }
    if (shape === "pipe") {
      a = val("wc-od"); b = val("wc-wt");
      return ok(a) && ok(b) && b < a / 2 ? Math.PI * (a - b) * b : NaN;
    }
    return NaN;
  }

  function shape() {
    var el = form.querySelector('input[name="wc-shape"]:checked');
    return el ? el.value : "round";
  }

  function fixed(x, places) {
    return x.toFixed(places);
  }

  function grouped(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }

  var last = "";

  function run() {
    var rho = parseFloat(document.getElementById("wc-material").value);
    var A = area(shape());
    var len = val("wc-len");
    var qty = parseFloat(val("wc-qty"));
    if (!isFinite(qty) || qty < 1) qty = 1;
    qty = Math.floor(qty);

    out.rho.textContent = fixed(rho, 2);

    if (!isFinite(A) || A <= 0) {
      out.kgm.textContent = "-";
      out.kgp.textContent = "-";
      out.tot.textContent = "-";
      out.ppt.textContent = "-";
      return;
    }

    var perMetre = A * rho / 1000;
    out.kgm.textContent = fixed(perMetre, 2);

    if (!ok(len)) {
      out.kgp.textContent = "-";
      out.tot.textContent = "-";
      out.ppt.textContent = "-";
    } else {
      var perPiece = perMetre * len;
      var total = perPiece * qty;
      if (!isFinite(perPiece) || !isFinite(total)) {
        out.kgp.textContent = "-";
        out.tot.textContent = "-";
        out.ppt.textContent = "-";
      } else {
        out.kgp.textContent = fixed(perPiece, 1);
        out.tot.textContent = fixed(total, 1);
        out.ppt.textContent = grouped(Math.round(1000 / perPiece));
      }
    }

    var now = out.kgm.textContent + "|" + out.kgp.textContent + "|" +
      out.tot.textContent + "|" + out.ppt.textContent;
    if (last && now !== last) sweep();
    last = now;
  }

  function sweep() {
    if (!gauge || !panel) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gauge.style.setProperty("--gh", panel.offsetHeight + "px");
    gauge.classList.remove("is-run");
    void gauge.offsetWidth;
    gauge.classList.add("is-run");
  }

  form.addEventListener("input", run);
  form.addEventListener("change", run);
  form.addEventListener("submit", function (e) { e.preventDefault(); });
  run();
})();
