/* Contour mockup: live contour field, index filter, work disclosures, reveals, M2, M7, M9, M10, M11. */
(function () {
  var d = document, de = d.documentElement, mq = matchMedia("(prefers-reduced-motion: reduce)"), reduce = mq.matches;
  var each = function (s, f) { Array.prototype.forEach.call(d.querySelectorAll(s), f); };
  de.classList.add("js");

  /* Contour field: marching squares over smooth value noise, a pointer hill on desktop. */
  var cv = d.querySelector("canvas.contour");
  if (cv) (function () {
    var ctx = cv.getContext("2d"), cs = getComputedStyle(de), tok = function (n) { return cs.getPropertyValue(n).trim(); };
    var rgb = function (h) { h = h.replace("#", ""); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); };
    var mix = function (p) { var a = rgb(tok("--color-ink")), b = rgb(tok("--color-paper")); return "rgb(" + a.map(function (v, i) { return Math.round(v * p + b[i] * (1 - p)); }) + ")"; };
    var minor = mix(0.09), major = mix(0.16), ink = tok("--color-ink"), acc = tok("--color-accent");
    var fine = matchMedia("(hover: hover) and (pointer: fine)").matches, band = cv.classList.contains("contour--band");
    var S = fine ? 9 : 12, W, H, dpr, cols, rows, v, t0 = performance.now(), last = 0, raf = 0, onscreen = true;
    var P = { x: 0, y: 0, tx: 0, ty: 0, a: 0, ta: 0, seen: 0 };
    var T = ["", "32", "21", "31", "01", "0132", "02", "30", "30", "02", "3021", "01", "31", "21", "32", ""];
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr; cols = Math.ceil(W / S) + 2; rows = Math.ceil(H / S) + 2; v = new Float32Array(cols * rows);
    }
    function hash(x, y, z) { var n = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1440662683) | 0; n = Math.imul(n ^ n >>> 13, 1274126177); return ((n ^ n >>> 16) >>> 0) / 4294967296; }
    function noise(x, y, z) {
      var xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z), s = function (t) { return t * t * (3 - 2 * t); };
      var xf = s(x - xi), yf = s(y - yi), zf = s(z - zi);
      var L = function (k) { var a = hash(xi, yi, k), b = hash(xi + 1, yi, k), c = hash(xi, yi + 1, k), e = hash(xi + 1, yi + 1, k); return a + (b - a) * xf + (c - a + (e - c - b + a) * xf) * yf; };
      var p = L(zi); return p + (L(zi + 1) - p) * zf;
    }
    function seg(L) {
      for (var j = 0; j < rows - 1; j++) for (var i = 0; i < cols - 1; i++) {
        var o = j * cols + i, a = v[o], b = v[o + 1], c = v[o + cols + 1], e = v[o + cols];
        var s = T[(a > L) << 3 | (b > L) << 2 | (c > L) << 1 | (e > L)];
        for (var q = 0; q < s.length; q += 2) for (var r = 0; r < 2; r++) {
          var m = s[q + r], x, y;
          if (m == "0") { x = i + (L - a) / (b - a); y = j; } else if (m == "1") { x = i + 1; y = j + (L - b) / (c - b); }
          else if (m == "2") { x = i + (L - e) / (c - e); y = j + 1; } else { x = i; y = j + (L - a) / (e - a); }
          r ? ctx.lineTo(x * S, y * S) : ctx.moveTo(x * S, y * S);
        }
      }
    }
    function frame(now) {
      var z = (now - t0) / 52000, g = 2 * 125 * 125, i, j, k, p;
      P.x += (P.tx - P.x) * 0.12; P.y += (P.ty - P.y) * 0.12; P.a += (P.ta - P.a) * 0.05;
      for (j = 0; j < rows; j++) for (i = 0; i < cols; i++) {
        var x = i * S, y = j * S, f = 0.7 * noise(x / 280 + z * 0.15, y / 280, z) + 0.3 * noise(x / 120 + 31, y / 120 + 17, z * 1.4);
        if (P.a > 0.01) { var dx = x - P.x, dy = y - P.y; f += 0.46 * P.a * Math.exp(-(dx * dx + dy * dy) / g); }
        v[j * cols + i] = f;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H); ctx.lineWidth = 1;
      for (p = 0; p < 2; p++) {
        ctx.beginPath();
        for (k = 1; k < 16; k++) if ((k % 5 == 0) == !!p) seg(k / 12);
        var st = p ? major : minor;
        if (P.a > 0.02) { /* contours near the hill read a little stronger */
          st = ctx.createRadialGradient(P.x, P.y, 0, P.x, P.y, 260);
          st.addColorStop(0, mix((p ? 0.16 : 0.09) + 0.12 * P.a)); st.addColorStop(1, p ? major : minor);
        }
        ctx.strokeStyle = st; ctx.stroke();
      }
      if (P.a > 0.04) {
        ctx.globalAlpha = Math.min(1, P.a * 1.2); ctx.beginPath(); ctx.arc(P.x, P.y, 3.5, 0, 7);
        ctx.fillStyle = acc; ctx.fill(); ctx.strokeStyle = ink; ctx.stroke(); ctx.globalAlpha = 1;
      }
    }
    function loop(now) { raf = requestAnimationFrame(loop); if (now - last < (fine ? 33 : 50)) return; last = now; frame(now); }
    function start() { if (!raf && !reduce && onscreen && !d.hidden) raf = requestAnimationFrame(loop); }
    function stop() { cancelAnimationFrame(raf); raf = 0; }
    function still() { stop(); P.a = P.ta = 0; frame(t0); }
    size(); frame(t0); start();
    var rq = 0; addEventListener("resize", function () { if (!rq) rq = requestAnimationFrame(function () { rq = 0; size(); frame(performance.now()); }); });
    d.addEventListener("visibilitychange", function () { d.hidden ? stop() : start(); });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { onscreen = es[0].isIntersecting; onscreen ? start() : stop(); }).observe(cv);
    mq.addEventListener && mq.addEventListener("change", function (e) { reduce = e.matches; reduce ? still() : start(); });
    if (fine) {
      addEventListener("pointermove", function (e) {
        var r = cv.getBoundingClientRect(); P.tx = e.clientX - r.left; P.ty = e.clientY - r.top;
        if (!P.seen) { P.x = P.tx; P.y = P.ty; P.seen = 1; }
        P.ta = P.ty > 0 && P.ty < r.height ? 1 : 0;
      }, { passive: true });
      de.addEventListener("mouseleave", function () { P.ta = 0; });
    }
  })();

  /* Index filter: the legend doubles as the filter */
  var fb = d.querySelectorAll("[data-f]");
  Array.prototype.forEach.call(fb, function (b) {
    b.addEventListener("click", function () {
      var f = b.getAttribute("data-f");
      Array.prototype.forEach.call(fb, function (x) { x.setAttribute("aria-pressed", x === b); });
      each(".group", function (g) {
        var n = 0;
        Array.prototype.forEach.call(g.querySelectorAll(".entry"), function (e) {
          var on = f == "all" || e.getAttribute("data-kind") == f;
          e.hidden = !on; n += on;
          e.classList.remove("pop", "pre");
          if (on && !reduce) { void e.offsetWidth; e.classList.add("pop"); }
        });
        g.hidden = !n;
      });
    });
  });

  /* Work entries expand inline */
  each(".toggle", function (b) {
    var li = b.closest(".entry"), set = function (o) { b.setAttribute("aria-expanded", o); li.classList.toggle("is-open", o); };
    set(false);
    b.addEventListener("click", function () { set(b.getAttribute("aria-expanded") != "true"); });
  });

  /* Subtle reveal for index entries below the fold (once, 10px, 380ms) */
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove("pre"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    each(".entry", function (el) { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pre"); io.observe(el); } });
  }

  /* M2: sliding accent bar under the nav links */
  var links = d.querySelector(".nav-links"), ind = links && links.querySelector(".indicator");
  if (ind) {
    var cur = links.querySelector('a[aria-current="page"]');
    var move = function (el) {
      if (!el) { ind.style.width = "0"; return; }
      var r = el.getBoundingClientRect(), p = links.getBoundingClientRect();
      ind.style.width = r.width + "px"; ind.style.transform = "translateX(" + (r.left - p.left) + "px)";
    };
    move(cur);
    Array.prototype.forEach.call(links.querySelectorAll("a"), function (a) {
      a.addEventListener("mouseenter", function () { move(a); });
      a.addEventListener("focus", function () { move(a); });
      a.addEventListener("blur", function () { move(cur); });
    });
    links.addEventListener("mouseleave", function () { move(cur); });
    addEventListener("resize", function () { move(cur); });
    d.fonts && d.fonts.ready.then(function () { move(cur); });
  }

  /* M7: copy button on code blocks */
  each(".codeblock", function (bl) {
    var btn = bl.querySelector(".copy"), pre = bl.querySelector("pre");
    btn && btn.addEventListener("click", function () {
      var done = function () { btn.textContent = "Copied"; btn.classList.add("is-done"); setTimeout(function () { btn.textContent = "Copy"; btn.classList.remove("is-done"); }, 1200); };
      navigator.clipboard ? navigator.clipboard.writeText(pre.innerText).then(done, done) : done();
    });
  });

  /* M9: Spotify and YouTube facades swap in the iframe on click */
  each("[data-embed]", function (btn) {
    btn.addEventListener("click", function () {
      var f = d.createElement("iframe"), host = btn.closest("[data-embed-host]");
      f.src = btn.getAttribute("data-embed"); f.title = btn.getAttribute("data-title") || "Embedded player";
      f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      host && host.classList.add("is-playing");
      btn.parentNode.replaceChild(f, btn);
    });
  });

  /* M10: footer status line cycles every 6 s; static under reduced motion */
  var cy = d.querySelector(".status .cycle");
  if (cy) {
    var items = (cy.getAttribute("data-items") || "").split("|"), n = 0;
    setInterval(function () {
      if (reduce || items.length < 2) return;
      cy.classList.add("is-fading");
      setTimeout(function () { n = (n + 1) % items.length; cy.textContent = items[n]; cy.classList.remove("is-fading"); }, 300);
    }, 6000);
  }

  /* M11: TOC waypoints mark the current section and the ones already passed */
  var toc = d.querySelector(".toc");
  if (toc && "IntersectionObserver" in window) {
    var tl = Array.prototype.slice.call(toc.querySelectorAll("a"));
    var hs = tl.map(function (a) { return d.querySelector(a.getAttribute("href")); });
    var act = function (id) {
      var past = true;
      tl.forEach(function (a) {
        var on = a.getAttribute("href") == "#" + id; if (on) past = false;
        a.classList.toggle("is-active", on); a.classList.toggle("is-past", past && !on);
        on ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current");
      });
    };
    var tio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) act(e.target.id); }); }, { rootMargin: "-20% 0px -70% 0px" });
    hs.forEach(function (h) { h && tio.observe(h); });
    hs[0] && act(hs[0].id);
  }
})();
