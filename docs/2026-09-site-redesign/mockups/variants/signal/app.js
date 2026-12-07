/* Signal mockup: vanilla JS. Nav bar (M2), copy (M7), facades (M9), status (M10), TOC (M11),
   tracklist filter + liner-note disclosure, subtle reveals, and the hero waveform. */
(function () {
  var d = document, root = d.documentElement;
  root.classList.add("js");
  var mq = matchMedia("(prefers-reduced-motion: reduce)");
  var reduce = mq.matches, onMotion = [];
  var watch = function (e) { reduce = e.matches; onMotion.forEach(function (f) { f(); }); };
  if (mq.addEventListener) mq.addEventListener("change", watch); else mq.addListener(watch);
  var $$ = function (s, el) { return Array.prototype.slice.call((el || d).querySelectorAll(s)); };

  // M2: sliding accent bar under the nav links
  var links = d.querySelector(".nav-links"), bar = links && links.querySelector(".indicator");
  if (bar) {
    var current = links.querySelector('a[aria-current="page"]');
    var move = function (el) {
      if (!el) { bar.style.width = "0"; return; }
      var r = el.getBoundingClientRect(), p = links.getBoundingClientRect();
      bar.style.width = r.width + "px";
      bar.style.transform = "translateX(" + (r.left - p.left) + "px)";
    };
    move(current);
    $$("a", links).forEach(function (a) {
      a.addEventListener("mouseenter", function () { move(a); });
      a.addEventListener("focus", function () { move(a); });
      a.addEventListener("blur", function () { move(current); });
    });
    links.addEventListener("mouseleave", function () { move(current); });
    addEventListener("resize", function () { move(current); });
    if (d.fonts) d.fonts.ready.then(function () { move(current); });
  }

  // M7: copy button on code blocks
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

  var frame = function (src, title) {
    var f = d.createElement("iframe");
    f.src = src; f.title = title || "Embedded player";
    f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    return f;
  };
  // M9: YouTube facade swaps in the iframe on click
  $$("[data-embed]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      btn.parentNode.replaceChild(frame(btn.dataset.embed, btn.dataset.title), btn);
    });
  });
  // M9: Spotify facade. The cover stays (its ring spins); the player loads under it; the hero wave swells.
  $$("[data-spotify]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var host = btn.closest("[data-embed-host]");
      if (host.classList.contains("is-playing")) return;
      host.classList.add("is-playing");
      host.querySelector(".album-player").appendChild(frame(btn.dataset.spotify, btn.dataset.title));
      btn.setAttribute("aria-disabled", "true");
      btn.setAttribute("aria-label", "Album player loaded below");
      d.dispatchEvent(new CustomEvent("signal:play"));
    });
  });

  // M10: footer status cycles every 6 s, with a scrub line; static under reduced motion
  var cycle = d.querySelector(".status .cycle"), prog = d.querySelector(".status .prog"), timer;
  var items = cycle ? (cycle.dataset.items || "").split("|").filter(Boolean) : [], ci = 0;
  var run = function () {
    clearInterval(timer);
    if (!prog) return;
    prog.classList.remove("is-run");
    if (reduce || items.length < 2) return;
    void prog.offsetWidth; prog.classList.add("is-run");
    timer = setInterval(function () {
      cycle.classList.add("is-fading");
      setTimeout(function () {
        ci = (ci + 1) % items.length;
        cycle.textContent = items[ci];
        cycle.classList.remove("is-fading");
        prog.classList.remove("is-run"); void prog.offsetWidth; prog.classList.add("is-run");
      }, 300);
    }, 6000);
  };
  if (cycle) { run(); onMotion.push(run); }

  // M11: TOC marks the current section; each entry gets a "track time" from its word count
  var toc = d.querySelector(".toc");
  if (toc) {
    var tl = $$("a", toc), heads = tl.map(function (a) { return d.querySelector(a.getAttribute("href")); });
    heads.forEach(function (h, i) {
      if (!h) return;
      var words = 0, n = h.nextElementSibling;
      while (n && n.tagName !== "H2" && n.tagName !== "HR") { words += n.textContent.trim().split(/\s+/).length; n = n.nextElementSibling; }
      var s = Math.max(10, Math.round(words / 230 * 60));
      var t = d.createElement("span"); t.className = "t"; t.textContent = Math.floor(s / 60) + ":" + ("0" + (s % 60)).slice(-2);
      tl[i].appendChild(t);
    });
    var setActive = function (id) {
      tl.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + id;
        a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
    };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-20% 0px -70% 0px" });
    heads.forEach(function (h) { if (h) io.observe(h); });
    if (heads[0]) setActive(heads[0].id);
  }

  // Work rows: liner notes disclosure
  $$(".track--work .row").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      btn.closest(".track").classList.toggle("is-open", open);
    });
  });

  // Filter: All, Writing (posts and the talk), Work, Music
  var fbtns = $$(".filters button"), tracks = $$(".track"), count = d.querySelector("[data-count]");
  var groups = { writing: ["post", "talk"], work: ["work"], music: ["music"] };
  fbtns.forEach(function (b) {
    b.addEventListener("click", function () {
      var f = b.dataset.filter, shown = 0;
      fbtns.forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
      tracks.forEach(function (t) {
        var on = f === "all" || groups[f].indexOf(t.dataset.kind) > -1;
        var was = !t.hidden;
        t.hidden = !on;
        if (on) { shown++; if (!was && !reduce) appear(t, shown * 40); }
      });
      if (count) count.textContent = ("0" + shown).slice(-2);
    });
  });

  // Subtle reveal: 10px, 380 ms, once. Content is visible without JS and under reduced motion.
  function appear(el, delay) {
    el.classList.add("pre-reveal");
    void el.offsetWidth;
    setTimeout(function () { el.classList.add("revealed"); el.classList.remove("pre-reveal"); }, delay || 0);
  }
  if (!reduce && "IntersectionObserver" in window) {
    var rv = new IntersectionObserver(function (es) {
      var k = 0;
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        rv.unobserve(e.target);
        appear(e.target, 50 * k++);
      });
    }, { rootMargin: "0px 0px -6% 0px" });
    $$(".track, .tracks-foot, .about-sec").forEach(function (el) {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pre-reveal"); rv.observe(el); }
    });
  }

  // Hero waveform: a sine-sum line. Idles slowly; swells near the pointer; spikes when the album loads.
  var wave = d.querySelector(".wave");
  if (!wave) return;
  var svg = wave.querySelector("svg"), path = wave.querySelector(".wave-line"), marks = $$(".wave-mark", wave);
  var hero = wave.closest(".hero"), fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  var W = 1000, H = 76, t = 0, raf = 0, last = 0, onscreen = true;
  var px = 0, py = 1, active = false, env = 0, boost = 0, playing = 0;
  var mx = [0, 0, 0], stillMode = false;
  var speed = fine ? 1 : 0.55;

  function size() {
    W = Math.max(1, wave.clientWidth); H = Math.max(1, wave.clientHeight);
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("preserveAspectRatio", "none");
  }
  function amp(x) {
    var drift = ((t * 0.045) % 1.5 - 0.25) * W;                 // a slow swell travelling left to right
    var a = (fine ? 3 : 4) + 8 * Math.exp(-Math.pow(x - drift, 2) / (2 * Math.pow(W * 0.11, 2))) * (1 - env);
    if (env > 0.001) a += 24 * env * Math.exp(-Math.pow(x - px, 2) / (2 * 120 * 120));
    a = a * ((stillMode ? 1.9 : 1) + boost * 1.2 + playing * 0.35) + boost * 13 * (0.65 + 0.35 * Math.sin(x * 0.005 + t));
    return Math.min(a, H / 2 - 4);
  }
  function y(x) {
    var s = Math.sin(x * 0.019 + t * 1.6) * 0.55 + Math.sin(x * 0.047 - t * 2.3) * 0.3 + Math.sin(x * 0.0063 + t * 0.8) * 0.15;
    var taper = Math.min(1, x / 80, (W - x) / 80);
    return H / 2 - s * amp(x) * taper;
  }
  function draw(snap) {
    var dstr = "", step = 4, ys = [], x;
    for (x = 0; x <= W + step; x += step) { var xx = Math.min(x, W), yy = y(xx); ys.push(yy); dstr += (x ? "L" : "M") + xx.toFixed(1) + " " + yy.toFixed(1); }
    path.setAttribute("d", dstr);
    marks.forEach(function (m, i) {                              // ride the highest peak in each third
      var a = Math.floor(ys.length * i / 3), b = Math.floor(ys.length * (i + 1) / 3), best = a;
      for (var j = a + 2; j < b - 2; j++) if (ys[j] < ys[best]) best = j;
      var target = best * step;
      mx[i] = snap || !mx[i] ? target : mx[i] + (target - mx[i]) * 0.12;
      m.setAttribute("cx", mx[i].toFixed(1)); m.setAttribute("cy", y(mx[i]).toFixed(1));
    });
  }
  function tick(now) {
    var dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    t += dt * speed * (1 + boost * 1.6 + playing * 0.25);
    var target = active ? 0.4 + 0.6 * Math.max(0, 1 - Math.abs(py) / 420) : 0;
    env += (target - env) * 0.06;
    boost = Math.max(0, boost - dt / 5);                         // decays only while visible, so it is never missed
    draw();
    raf = requestAnimationFrame(tick);
  }
  function start() { if (!raf && !reduce && onscreen && !d.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } }
  function stop() { cancelAnimationFrame(raf); raf = 0; }
  function still() { stop(); stillMode = true; t = 18.9; env = 0; boost = 0; draw(true); stillMode = false; }
  function sync() { if (reduce) still(); else start(); }

  size(); sync(); if (!reduce) draw(true);
  onMotion.push(sync);
  addEventListener("resize", function () { size(); if (reduce) still(); });
  d.addEventListener("visibilitychange", function () { if (d.hidden) stop(); else start(); });
  new IntersectionObserver(function (es) { onscreen = es[0].isIntersecting; if (onscreen) start(); else stop(); }).observe(wave);
  if (fine && hero) {
    hero.addEventListener("pointermove", function (e) {
      if (e.pointerType !== "mouse") return;
      var r = wave.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - (r.top + r.height / 2); active = true;
    });
    hero.addEventListener("pointerleave", function () { active = false; });
  }
  d.addEventListener("signal:play", function () { boost = 1; playing = 1; if (reduce) still(); });
})();
