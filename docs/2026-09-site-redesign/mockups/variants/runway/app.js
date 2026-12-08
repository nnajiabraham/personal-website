/* Runway mockup: grid spotlight, index filter (FLIP), inline work details, facades, status line. */
(function () {
  var d = document, root = d.documentElement;
  root.classList.add("js");
  var mqReduce = matchMedia("(prefers-reduced-motion: reduce)");
  var mqFine = matchMedia("(hover: hover) and (pointer: fine)");
  var reduce = mqReduce.matches;
  var EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";
  var $$ = function (s, el) { return Array.prototype.slice.call((el || d).querySelectorAll(s)); };

  /* Runway grid: "+" geometry and pointer spotlight */
  var rw = d.querySelector(".rw"), pat = d.getElementById("rw-p"), main = d.querySelector("main");
  function layout() {
    if (!rw || !pat || !main) return;
    var cs = getComputedStyle(root), r = main.getBoundingClientRect();
    var g = parseFloat(getComputedStyle(d.querySelector(".grid") || main).columnGap) || 24;
    var cols = parseInt(cs.getPropertyValue("--cols"), 10) || 12;
    var p = (r.width + g) / cols, c = Math.round(p / 2) + 0.5;
    var x0 = r.left + scrollX - g / 2, y0 = r.top + scrollY;
    pat.setAttribute("width", p); pat.setAttribute("height", p);
    pat.setAttribute("x", x0 - c); pat.setAttribute("y", y0 - c);
    pat.firstChild.setAttribute("d", "M" + (c - 4) + " " + c + "h8M" + c + " " + (c - 4) + "v8");
  }
  layout();
  addEventListener("resize", layout);
  if (d.fonts && d.fonts.ready) d.fonts.ready.then(layout);

  var tx = -400, ty = -400, cx = -400, cy = -400, lastClientY = -400, raf = 0, on = false;
  function spotOK() { return rw && !reduce && mqFine.matches; }
  function tick() {
    raf = 0;
    cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
    if (Math.abs(tx - cx) < 0.5 && Math.abs(ty - cy) < 0.5) { cx = tx; cy = ty; }
    rw.style.setProperty("--x", cx.toFixed(1) + "px");
    rw.style.setProperty("--y", cy.toFixed(1) + "px");
    if ((cx !== tx || cy !== ty) && !d.hidden) raf = requestAnimationFrame(tick);
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }
  d.addEventListener("pointermove", function (e) {
    if (e.pointerType !== "mouse" || !spotOK()) return;
    lastClientY = e.clientY; tx = e.clientX + scrollX; ty = e.clientY + scrollY;
    if (!on) { on = true; cx = tx; cy = ty; rw.classList.add("is-on"); }
    kick();
  }, { passive: true });
  addEventListener("scroll", function () {
    if (!on) return;
    var ny = lastClientY + scrollY; cy += ny - ty; ty = ny; kick();
  }, { passive: true });
  d.addEventListener("pointerout", function (e) {
    if (!e.relatedTarget && on) { on = false; rw.classList.remove("is-on"); }
  });
  d.addEventListener("visibilitychange", function () { if (d.hidden && raf) { cancelAnimationFrame(raf); raf = 0; } });
  function syncMotion() {
    reduce = mqReduce.matches;
    if (!spotOK() && rw) { on = false; rw.classList.remove("is-on"); }
  }
  mqReduce.addEventListener("change", syncMotion);
  mqFine.addEventListener("change", syncMotion);

  /* Row approach lights: one per gutter line, title column to past the arrow */
  $$(".row-hit").forEach(function (row) {
    var s = d.createElement("span"); s.className = "lights"; s.setAttribute("aria-hidden", "true");
    for (var c = 3, n = 0; c <= 12; c++, n++) s.innerHTML += '<i style="--c:' + c + ";--n:" + n + '"></i>';
    row.appendChild(s);
  });

  /* M2 nav indicator */
  var links = d.querySelector(".nav-links"), indicator = links && links.querySelector(".indicator");
  if (indicator) {
    var current = links.querySelector('a[aria-current="page"]');
    var move = function (el) {
      if (!el) { indicator.style.width = "0"; return; }
      var r = el.getBoundingClientRect(), p = links.getBoundingClientRect();
      indicator.style.width = r.width + "px";
      indicator.style.transform = "translateX(" + (r.left - p.left) + "px)";
    };
    move(current);
    $$("a", links).forEach(function (a) {
      a.addEventListener("mouseenter", function () { move(a); });
      a.addEventListener("focus", function () { move(a); });
      a.addEventListener("blur", function () { move(current); });
    });
    links.addEventListener("mouseleave", function () { move(current); });
    addEventListener("resize", function () { move(current); });
    if (d.fonts && d.fonts.ready) d.fonts.ready.then(function () { move(current); });
  }

  /* Index filter: FLIP reorder + fade, 240 ms */
  var list = d.querySelector(".rows"), chips = $$(".chip"), shown = d.querySelector(".sort .shown");
  var filter = "all";
  function matches(r, f) { return f === "all" || r.getAttribute("data-kind") === f; }
  function setFilter(f, animate) {
    if (!list) return;
    var rows = $$(":scope > .row", list), prev = filter;
    filter = f;
    chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-filter") === f)); });
    rows.forEach(function (r) {
      r.getAnimations().forEach(function (a) { a.cancel(); });
      if (r.style.position) { r.style.cssText = ""; r.hidden = !matches(r, prev); }
    });
    var count = rows.filter(function (r) { return matches(r, f); }).length;
    if (shown) shown.textContent = count + (count === 1 ? " entry" : " entries");
    if (!animate || reduce) { rows.forEach(function (r) { r.hidden = !matches(r, f); }); return; }
    var lr = list.getBoundingClientRect(), first = new Map();
    rows.forEach(function (r) { if (!r.hidden) first.set(r, r.getBoundingClientRect()); });
    var leaving = rows.filter(function (r) { return !r.hidden && !matches(r, f); });
    var entering = rows.filter(function (r) { return r.hidden && matches(r, f); });
    rows.forEach(function (r) { r.hidden = !matches(r, f); });
    var h1 = list.getBoundingClientRect().height;
    leaving.forEach(function (r) {
      var b = first.get(r);
      r.hidden = false;
      r.style.cssText = "position:absolute;left:0;right:0;pointer-events:none;top:" + (b.top - lr.top) + "px";
      r.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, easing: "ease-out", fill: "forwards" }).onfinish = function () {
        if (!matches(r, filter)) r.hidden = true;
        r.style.cssText = "";
        r.getAnimations().forEach(function (a) { a.cancel(); });
      };
    });
    rows.forEach(function (r) {
      if (!first.has(r) || !matches(r, f)) return;
      var dy = first.get(r).top - r.getBoundingClientRect().top;
      if (dy) r.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], { duration: 240, easing: EASE });
    });
    entering.forEach(function (r) {
      r.animate([{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 200, delay: 50, easing: EASE, fill: "backwards" });
    });
    list.animate([{ height: lr.height + "px" }, { height: h1 + "px" }], { duration: 240, easing: EASE });
  }
  chips.forEach(function (c) {
    c.addEventListener("click", function () { setFilter(c.getAttribute("data-filter"), true); });
  });
  function fromHash(animate) {
    var h = location.hash.slice(1);
    if (h === "writing" || h === "work" || h === "music") setFilter(h, animate);
  }
  fromHash(false);
  addEventListener("hashchange", function () { fromHash(true); });

  /* Work rows: inline disclosure, 240 ms */
  $$(".row--work > .row-hit").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      btn.parentNode.classList.toggle("is-open", open);
    });
  });

  /* M9 facades: load on click, crossfade */
  $$("[data-embed]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var iframe = d.createElement("iframe");
      iframe.src = btn.getAttribute("data-embed");
      iframe.title = btn.getAttribute("data-title") || "Embedded player";
      iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      var host = btn.closest("[data-embed-host]"), slot = host && host.querySelector(".album-player");
      if (slot) {
        slot.appendChild(iframe);
        host.classList.add("is-playing");
        slot.focus({ preventScroll: true });
      } else {
        var stage = btn.parentNode;
        stage.appendChild(iframe);
        requestAnimationFrame(function () { requestAnimationFrame(function () { stage.classList.add("is-playing"); iframe.focus(); }); });
        setTimeout(function () { btn.remove(); }, reduce ? 0 : 420);
      }
    });
  });

  /* M10 status line, 6 s; static on reduced motion */
  var cycle = d.querySelector(".status .cycle");
  if (cycle) {
    var items = (cycle.getAttribute("data-items") || "").split("|").filter(Boolean), i = 0;
    if (items.length > 1) setInterval(function () {
      if (reduce || d.hidden) return;
      cycle.classList.add("is-fading");
      setTimeout(function () { i = (i + 1) % items.length; cycle.textContent = items[i]; cycle.classList.remove("is-fading"); }, 300);
    }, 6000);
  }

  /* M7 copy button */
  $$(".codeblock").forEach(function (block) {
    var btn = block.querySelector(".copy"), pre = block.querySelector("pre");
    if (!btn || !pre) return;
    btn.addEventListener("click", function () {
      var done = function () {
        btn.textContent = "Copied"; btn.classList.add("is-done");
        setTimeout(function () { btn.textContent = "Copy"; btn.classList.remove("is-done"); }, 1200);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(pre.innerText).then(done, done); else done();
    });
  });

  /* M11 TOC marks the current section */
  var toc = d.querySelector(".toc");
  if (toc && "IntersectionObserver" in window) {
    var tocLinks = $$("a", toc);
    var heads = tocLinks.map(function (a) { return d.querySelector(a.getAttribute("href")); }).filter(Boolean);
    var setActive = function (id) {
      tocLinks.forEach(function (a) {
        var hit = a.getAttribute("href") === "#" + id;
        a.classList.toggle("is-active", hit);
        if (hit) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
    };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-20% 0px -70% 0px" });
    heads.forEach(function (h) { io.observe(h); });
    if (heads[0]) setActive(heads[0].id);
  }
})();
