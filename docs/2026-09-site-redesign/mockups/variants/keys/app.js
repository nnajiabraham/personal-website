/* Keys mockup: dot field, command-palette index, nav bar, TOC bar, copy, facades, status line. Vanilla, no deps. */
(function () {
  var d = document, root = d.documentElement, mq = matchMedia("(prefers-reduced-motion: reduce)"), reduce = mq.matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var onReduce = [];
  root.classList.add("js");
  (mq.addEventListener ? mq.addEventListener.bind(mq, "change") : mq.addListener.bind(mq))(function (e) {
    reduce = e.matches; onReduce.forEach(function (f) { f(); });
  });

  // Sliding bar helper (nav underline, TOC bar, index selection): move el to target box
  function slide(els, y, h, snap) {
    els.forEach(function (b) {
      if (snap) { b.style.transition = "none"; }
      b.style.transform = "translateY(" + y + "px)"; b.style.height = h + "px";
      if (snap) { b.offsetHeight; b.style.transition = ""; }
    });
  }

  // M2 nav indicator
  var links = $(".nav-links"), ind = links && $(".indicator", links);
  if (ind) {
    var cur = $('a[aria-current="page"]', links);
    var mv = function (el) {
      if (!el) { ind.style.width = "0"; return; }
      var r = el.getBoundingClientRect(), p = links.getBoundingClientRect();
      ind.style.width = r.width + "px"; ind.style.transform = "translateX(" + (r.left - p.left) + "px)";
    };
    mv(cur);
    $$("a", links).forEach(function (a) {
      a.addEventListener("mouseenter", function () { mv(a); });
      a.addEventListener("focus", function () { mv(a); });
      a.addEventListener("blur", function () { mv(cur); });
    });
    links.addEventListener("mouseleave", function () { mv(cur); });
    addEventListener("resize", function () { mv(cur); });
    d.fonts && d.fonts.ready.then(function () { mv(cur); });
  }

  // M7 copy
  $$(".codeblock").forEach(function (b) {
    var btn = $(".copy", b), pre = $("pre", b);
    btn && btn.addEventListener("click", function () {
      var done = function () {
        btn.textContent = "Copied"; btn.classList.add("is-done");
        setTimeout(function () { btn.textContent = "Copy"; btn.classList.remove("is-done"); }, 1200);
      };
      navigator.clipboard ? navigator.clipboard.writeText(pre.innerText).then(done, done) : done();
    });
  });

  // M9 facades
  $$("[data-embed]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = d.createElement("iframe");
      f.src = btn.getAttribute("data-embed"); f.title = btn.getAttribute("data-title") || "Embedded player";
      f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      var host = btn.closest("[data-embed-host]");
      host && host.classList.add("is-playing");
      btn.parentNode.replaceChild(f, btn);
    });
  });

  // M10 status line
  var cyc = $(".status .cycle");
  if (cyc) {
    var items = cyc.getAttribute("data-items").split("|"), ci = 0;
    setInterval(function () {
      if (reduce || d.hidden) return;
      cyc.classList.add("is-fading");
      setTimeout(function () { ci = (ci + 1) % items.length; cyc.textContent = items[ci]; cyc.classList.remove("is-fading"); }, 300);
    }, 6000);
  }

  // M11 TOC with sliding bar
  var toc = $(".toc");
  if (toc && "IntersectionObserver" in window) {
    var tl = $$("a", toc), bar = $(".toc-bar", toc), first = true;
    var hs = tl.map(function (a) { return d.getElementById(a.getAttribute("href").slice(1)); });
    var act = function (id) {
      tl.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + id;
        a.classList.toggle("is-active", on);
        if (on) { a.setAttribute("aria-current", "location"); bar && slide([bar], a.offsetTop, a.offsetHeight, first); first = false; }
        else a.removeAttribute("aria-current");
      });
    };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) act(e.target.id); });
    }, { rootMargin: "-15% 0px -75% 0px" });
    hs.forEach(function (h) { h && io.observe(h); });
    hs[0] && act(hs[0].id);
  }

  // Keycap legend: pressed state when the matching key goes down
  d.addEventListener("keydown", function (e) {
    var k = $('.legend kbd[data-k="' + (e.key === "/" ? "/" : e.key) + '"]');
    if (!k) return;
    k.classList.add("is-down"); setTimeout(function () { k.classList.remove("is-down"); }, 160);
  });

  // The index: filter, chips, selection bar, keyboard
  var list = $(".entries");
  if (list) {
    var q = $("#q"), rows = $$(".entry", list), chips = $$(".chip"), count = $("#count"), empty = $(".empty");
    var bars = [$(".sel-bg"), $(".sel-bar")], kind = "all", sel = null, hover = false;
    rows.forEach(function (li, i) {
      li.style.setProperty("--i", i);
      li._s = (li.textContent + " " + (li.getAttribute("data-search") || "") + " " + li.getAttribute("data-group")).toLowerCase().replace(/\s+/g, " ");
      $$("[data-hl]", li).forEach(function (el) { el._t = el.textContent; });
    });
    var prim = function (li) { return li && $("a.row, button.row, .cover, iframe", li); };
    var shown = function () { return rows.filter(function (li) { return !li.hidden; }); };

    var place = function (li) {
      var was = sel; sel = li || null;
      rows.forEach(function (r) { r.classList.toggle("is-sel", r === sel); });
      if (!sel) { bars.forEach(function (b) { b.classList.remove("on"); }); return; }
      slide(bars, sel.offsetTop, sel.offsetHeight, !was || !bars[0].classList.contains("on"));
      bars.forEach(function (b) { b.classList.add("on"); });
    };
    var rest = function () {
      var f = d.activeElement && d.activeElement.closest && d.activeElement.closest(".entry");
      place(f && list.contains(f) ? f : (q.value.trim() ? shown()[0] : null));
    };

    var hl = function (el, toks) {
      var t = el._t, lo = t.toLowerCase(), rs = [];
      toks.forEach(function (k) { var i = lo.indexOf(k); while (k && i > -1) { rs.push([i, i + k.length]); i = lo.indexOf(k, i + k.length); } });
      if (!rs.length) { if (el.childElementCount) el.textContent = t; return; }
      rs.sort(function (a, b) { return a[0] - b[0]; });
      el.textContent = ""; var at = 0;
      rs.forEach(function (r) {
        var s = Math.max(r[0], at); if (s >= r[1]) return;
        el.append(t.slice(at, s)); var m = d.createElement("mark"); m.textContent = t.slice(s, r[1]); el.append(m); at = r[1];
      });
      el.append(t.slice(at));
    };

    var apply = function () {
      var s = q.value.trim().toLowerCase(), toks = s ? s.split(/\s+/) : [], n = 0;
      rows.forEach(function (li) {
        var ok = (kind === "all" || li.getAttribute("data-group") === kind) && toks.every(function (k) { return li._s.indexOf(k) > -1; });
        if (ok && li.hidden) { li.classList.add("is-new"); }
        li.hidden = !ok; if (ok) n++;
        $$("[data-hl]", li).forEach(function (el) { hl(el, toks); });
      });
      count.textContent = n === rows.length ? n + " entries" : n + " of " + rows.length;
      empty.hidden = n > 0;
      requestAnimationFrame(rest);
    };
    list.addEventListener("animationend", function (e) { e.target.classList && e.target.classList.remove("is-new"); });

    var setKind = function (k) {
      kind = k;
      chips.forEach(function (c) { c.setAttribute("aria-pressed", String(c.getAttribute("data-kind") === k)); });
      apply();
    };
    chips.forEach(function (c) { c.addEventListener("click", function () { setKind(c.getAttribute("data-kind")); }); });
    q.addEventListener("input", apply);
    $$(".try").forEach(function (b) { b.addEventListener("click", function () { q.value = b.textContent; setKind("all"); q.focus(); }); });

    // work rows expand inline
    $$("button.row[aria-expanded]", list).forEach(function (b) {
      b.addEventListener("click", function () { b.setAttribute("aria-expanded", String(b.getAttribute("aria-expanded") !== "true")); });
    });

    list.addEventListener("mouseover", function (e) { var li = e.target.closest(".entry"); hover = true; if (li && li !== sel) place(li); });
    list.addEventListener("mouseleave", function () { hover = false; rest(); });
    list.addEventListener("focusin", function (e) { place(e.target.closest(".entry")); });
    list.addEventListener("focusout", function (e) { if (!list.contains(e.relatedTarget) && !hover) setTimeout(rest, 0); });
    if ("ResizeObserver" in window) new ResizeObserver(function () { if (sel) slide(bars, sel.offsetTop, sel.offsetHeight); }).observe(list);

    var go = function (li) { var p = prim(li); if (p) { p.focus(); p.scrollIntoView({ block: "nearest" }); } };
    d.addEventListener("keydown", function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var k = e.key, t = e.target, typing = /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable;
      if (t === q) {
        if (k === "ArrowDown") { e.preventDefault(); go(shown()[0]); }
        else if (k === "Enter") { e.preventDefault(); var tg = sel || shown()[0]; if (tg) { go(tg); prim(tg).click(); } }
        else if (k === "Escape") { if (q.value) { q.value = ""; apply(); } else q.blur(); }
        return;
      }
      if (typing) return;
      if (k === "/") { e.preventDefault(); q.focus(); q.select(); return; }
      var curLi = t.closest && t.closest(".entry"), vis = shown(), i = curLi ? vis.indexOf(curLi) : -1;
      var down = k === "ArrowDown" || k === "j", up = k === "ArrowUp" || k === "k";
      if (!down && !up) return;
      if (!curLi && (k === "ArrowDown" || k === "ArrowUp")) return; // arrows outside the list keep scrolling the page
      e.preventDefault();
      if (down) go(vis[Math.min(i + 1, vis.length - 1)]);
      else if (i <= 0) q.focus();
      else go(vis[i - 1]);
    });

    // hash filters: #work, #writing, #music (nav "Projects" points at #work)
    var fromHash = function () {
      var h = location.hash.slice(1);
      if (h === "work" || h === "writing" || h === "music") { setKind(h); $("#index").scrollIntoView(); }
    };
    addEventListener("hashchange", fromHash); fromHash();

    // reveal rows once
    if ("IntersectionObserver" in window && !reduce) {
      var ro = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { list.classList.add("is-in"); ro.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
      ro.observe(list);
    } else list.classList.add("is-in");
  }

  // The dot field. Static dots are the CSS background on <html>; this canvas only draws the dots that change.
  var cv = $(".dots");
  if (cv && cv.getContext) {
    var ctx = cv.getContext("2d"), G = 22, R = 140, W = 0, H = 0, raf = 0, vis = !d.hidden, inView = true;
    var cs = getComputedStyle(root), INK = cs.getPropertyValue("--color-ink").trim(), ACC = cs.getPropertyValue("--color-accent").trim();
    var P = { x: -999, y: -999, tx: -999, ty: -999, a: 0, on: 0 }, rip = [];
    var size = function () {
      var r = Math.min(2, devicePixelRatio || 1); W = innerWidth; H = innerHeight;
      cv.width = Math.round(W * r); cv.height = Math.round(H * r); ctx.setTransform(r, 0, 0, r, 0, 0); req();
    };
    var req = function () { if (!raf && vis && inView && !reduce) raf = requestAnimationFrame(draw); };
    var draw = function (now) {
      raf = 0; ctx.clearRect(0, 0, W, H);
      P.a += (P.on - P.a) * 0.14; P.x += (P.tx - P.x) * 0.3; P.y += (P.ty - P.y) * 0.3;
      rip = rip.filter(function (r) { return now - r.t < 700; });
      var ox = G / 2 - (scrollX % G), oy = G / 2 - (scrollY % G), x, y, i;
      for (y = oy; y < H + G; y += G) for (x = ox; x < W + G; x += G) {
        var f = 0, g = 0, dx = x - P.x, dy = y - P.y, dd = Math.sqrt(dx * dx + dy * dy);
        if (P.a > 0.01 && dd < R) { f = 1 - dd / R; f = f * f * (3 - 2 * f) * P.a; }
        for (i = 0; i < rip.length; i++) {
          var r = rip[i], p = Math.max(0, (now - r.t) / 700), rr = (1 - Math.pow(1 - p, 3)) * 340;
          var e = Math.sqrt((x - r.x) * (x - r.x) + (y - r.y) * (y - r.y)), v = (1 - Math.abs(e - rr) / 36) * Math.sqrt(1 - p);
          if (v > g) g = v;
        }
        if (f < 0.02 && g < 0.02) continue;
        var rad = 1 + 1.5 * f + 1.6 * g;
        ctx.beginPath(); ctx.arc(x, y, rad, 0, 6.2832);
        if (f > 0.86) {
          ctx.globalAlpha = 1; ctx.fillStyle = ACC; ctx.fill();
          ctx.globalAlpha = 0.55; ctx.lineWidth = 0.8; ctx.strokeStyle = INK; ctx.stroke();
        } else {
          ctx.globalAlpha = Math.min(0.7, 0.13 + 0.3 * f + 0.55 * g); ctx.fillStyle = INK; ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      if (Math.abs(P.on - P.a) > 0.01 || Math.abs(P.tx - P.x) > 0.3 || Math.abs(P.ty - P.y) > 0.3 || rip.length) req();
    };
    addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      P.tx = e.clientX; P.ty = e.clientY;
      if (P.a < 0.02) { P.x = P.tx; P.y = P.ty; }
      P.on = 1; req();
    }, { passive: true });
    d.addEventListener("mouseout", function (e) { if (!e.relatedTarget) { P.on = 0; req(); } });
    addEventListener("blur", function () { P.on = 0; req(); });
    addEventListener("pointerdown", function (e) {
      rip.push({ x: e.clientX, y: e.clientY, t: performance.now() }); if (rip.length > 3) rip.shift(); req();
    }, { passive: true });
    addEventListener("scroll", function () { if (P.a > 0.01 || rip.length) req(); }, { passive: true });
    addEventListener("resize", size);
    d.addEventListener("visibilitychange", function () { vis = !d.hidden; if (vis) req(); else { cancelAnimationFrame(raf); raf = 0; } });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { inView = es[0].isIntersecting; req(); }).observe(cv);
    onReduce.push(function () { if (reduce) { cancelAnimationFrame(raf); raf = 0; ctx.clearRect(0, 0, W, H); } else req(); });
    size();
  }
})();
