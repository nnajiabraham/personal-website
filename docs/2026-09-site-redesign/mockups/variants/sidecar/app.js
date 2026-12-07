/* Sidecar mockup: minimal vanilla JS for M2, M7, M9, M10, M11. Respects prefers-reduced-motion. */
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // M2: nav indicator. Vertical bar on the rail's left edge (desktop), underline (mobile).
  var links = document.querySelector(".nav-links");
  var indicator = links && links.querySelector(".indicator");
  if (links && indicator) {
    var current = links.querySelector('a[aria-current="page"]');
    var move = function (el) {
      if (!el) { indicator.style.opacity = "0"; return; }
      indicator.style.opacity = "1";
      var vertical = getComputedStyle(links).flexDirection === "column";
      var top = el.offsetTop, left = el.offsetLeft;
      if (vertical) {
        indicator.style.height = el.offsetHeight + "px";
        indicator.style.width = "";
        indicator.style.transform = "translateY(" + top + "px)";
      } else {
        indicator.style.height = "";
        indicator.style.width = el.offsetWidth - 16 + "px";
        indicator.style.transform = "translate(" + (left + 8) + "px," + (top + el.offsetHeight - 3) + "px)";
      }
    };
    move(current);
    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("mouseenter", function () { move(a); });
      a.addEventListener("focus", function () { move(a); });
      a.addEventListener("blur", function () { move(current); });
    });
    links.addEventListener("mouseleave", function () { move(current); });
    window.addEventListener("resize", function () { move(current); });
    if (document.fonts) document.fonts.ready.then(function () { move(current); });
  }

  // M7: copy button on code blocks
  document.querySelectorAll(".codeblock").forEach(function (block) {
    var btn = block.querySelector(".copy"), pre = block.querySelector("pre");
    if (!btn || !pre) return;
    btn.addEventListener("click", function () {
      var done = function () {
        btn.textContent = "Copied";
        btn.classList.add("is-done");
        setTimeout(function () { btn.textContent = "Copy"; btn.classList.remove("is-done"); }, 1200);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(pre.innerText).then(done, done); else done();
    });
  });

  // M9: Spotify / YouTube facades swap in the iframe on click
  document.querySelectorAll("[data-embed]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var iframe = document.createElement("iframe");
      iframe.src = btn.getAttribute("data-embed");
      iframe.title = btn.getAttribute("data-title") || "Embedded player";
      iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      var host = btn.closest(".spotify") || btn.parentNode;
      if (host.classList.contains("spotify")) { host.replaceWith(iframe); } else { host.replaceChild(iframe, btn); }
    });
  });

  // M10: status line cycles its value every 6 s (static under reduced motion)
  document.querySelectorAll(".status .cycle").forEach(function (cycle) {
    if (reduce) return;
    var items = (cycle.getAttribute("data-items") || "").split("|").filter(Boolean);
    var i = 0;
    if (items.length < 2) return;
    setInterval(function () {
      cycle.classList.add("is-fading");
      setTimeout(function () {
        i = (i + 1) % items.length;
        cycle.textContent = items[i];
        cycle.classList.remove("is-fading");
      }, 300);
    }, 6000);
  });

  // M11: rail TOC highlights the current section
  var toc = document.querySelector(".rail-toc");
  if (toc && "IntersectionObserver" in window) {
    var tocLinks = Array.prototype.slice.call(toc.querySelectorAll("a"));
    var headings = tocLinks.map(function (a) { return document.querySelector(a.getAttribute("href")); }).filter(Boolean);
    var setActive = function (id) {
      tocLinks.forEach(function (a) {
        var on = a.getAttribute("href") === "#" + id;
        a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
    };
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: "-15% 0px -70% 0px" });
    headings.forEach(function (h) { io.observe(h); });
    if (headings[0]) setActive(headings[0].id);
  }
})();
