/* ==========================================================================
   Karthikeyan K — motion engine
   No dependencies. Runs after main.js. Every effect is progressive: if this
   file fails to load, the page is fully visible and fully usable.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var supportsIO = "IntersectionObserver" in window;

  /* ---------------------------------------------------------------------
     M1. Motion-ready gate
     main.js marks html.js. We add motion-ready, which is the only thing that
     starts entrance animations. Elements are visible without it.
     --------------------------------------------------------------------- */
  root.classList.add("motion-ready");

  if (reduceMotion) {
    // Nothing further to do: CSS already collapsed every effect.
    return;
  }

  /* ---------------------------------------------------------------------
     M2. Hero name — split into words, each masked and raised in sequence
     --------------------------------------------------------------------- */
  var nameEl = document.querySelector(".hero__name");
  if (nameEl && !nameEl.dataset.split) {
    // Only split the text nodes, leaving the .thin subtitle span untouched.
    var wi = 0;
    Array.prototype.slice.call(nameEl.childNodes).forEach(function (node) {
      if (node.nodeType !== 3) return; // element node (.thin) — leave alone
      var text = node.nodeValue;
      if (!text || !text.trim()) return;
      var frag = document.createDocumentFragment();
      text.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          frag.appendChild(document.createTextNode(part));
          return;
        }
        var mask = document.createElement("span");
        mask.className = "w";
        var inner = document.createElement("span");
        inner.textContent = part;
        mask.style.setProperty("--wi", String(wi++));
        mask.appendChild(inner);
        frag.appendChild(mask);
      });
      node.parentNode.replaceChild(frag, node);
    });
    nameEl.dataset.split = "true";
  }

  /* ---------------------------------------------------------------------
     M3. Scroll progress + hero parallax — one rAF-throttled listener
     --------------------------------------------------------------------- */
  var progressFill = document.querySelector("[data-progress]");
  var hero = document.querySelector(".hero");
  var ticking = false;

  function onFrame() {
    ticking = false;

    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var y = window.scrollY || doc.scrollTop || 0;
    var p = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;

    root.style.setProperty("--scroll-progress", p.toFixed(4));

    if (progressFill) {
      progressFill.parentNode.setAttribute("data-value", String(Math.round(p * 100)));
    }

    // Hero parallax: depth only, so it is clamped to a small fixed budget. The
    // value is a raw scroll offset; each layer below scales it by well under 1,
    // so the largest drift is a handful of pixels and nothing can collide.
    if (hero) {
      var PARALLAX_BUDGET = 90;
      var off = Math.min(PARALLAX_BUDGET, Math.max(0, y));
      root.style.setProperty("--parallax", off.toFixed(1) + "px");
    }
  }

  function requestFrame() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onFrame);
  }

  window.addEventListener("scroll", requestFrame, { passive: true });
  window.addEventListener("resize", requestFrame, { passive: true });
  onFrame();

  /* ---------------------------------------------------------------------
     M4. Reveal — directional, staggered, one-way
     --------------------------------------------------------------------- */
  var revealables = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  // Stagger chips within each work row, spec rows in the hero, cap list items.
  document.querySelectorAll(".work__item").forEach(function (item) {
    item.querySelectorAll(".chip").forEach(function (chip, i) {
      chip.style.setProperty("--ci", String(Math.min(i, 7)));
    });
  });
  document.querySelectorAll(".spec__row").forEach(function (row, i) {
    row.style.setProperty("--si", String(i));
  });
  document.querySelectorAll(".cap").forEach(function (cap, i) {
    cap.style.setProperty("--ri", String(Math.min(i, 5)));
    cap.querySelectorAll("li").forEach(function (li, j) {
      li.style.setProperty("--li", String(Math.min(j, 9)));
    });
  });
  document.querySelectorAll(".cert").forEach(function (cert, i) {
    cert.style.setProperty("--ri", String(Math.min(i, 7)));
  });
  document.querySelectorAll(".archive__row").forEach(function (row, i) {
    row.style.setProperty("--ri", String(Math.min(i, 9)));
  });

  if (!supportsIO) {
    // No observer: show everything immediately, arm nothing.
    revealables.forEach(function (el) { el.classList.add("is-in"); });
    document.querySelectorAll(".section").forEach(function (s) { s.classList.add("is-in"); });
    return;
  }

  var revealer = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
  );

  revealables.forEach(function (el, i) {
    // Only stagger items that share a parent, so separate blocks don't inherit
    // an ever-growing delay further down the page.
    var idx = Number(el.dataset.stagger);
    el.style.setProperty("--reveal-delay", (isNaN(idx) ? (i % 5) : idx) * 60 + "ms");
    revealer.observe(el);
  });

  // Arm the hiding rule only now that an observer exists to undo it. Every
  // [data-reveal] is already observed, so this cannot strand an element.
  root.classList.add("reveal-armed");

  // Section heads get their own trigger so the number/title/note cascade runs
  // when the head is genuinely in view, not when the whole section is.
  var headObserver = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -14% 0px", threshold: 0 }
  );
  document.querySelectorAll(".section").forEach(function (s) { headObserver.observe(s); });

  // Work rows: role/works rows also need their own is-in for the index and chip
  // cascades. They already carry [data-reveal], so observe them separately.
  var rowObserver = new IntersectionObserver(
    function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        obs.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.02 }
  );
  document.querySelectorAll(".work__item, .cap, .cert, .archive__row, .role, .edu").forEach(function (el) {
    rowObserver.observe(el);
  });

  /* ---------------------------------------------------------------------
     M5. Anchor navigation — offset the sticky bar, keep native smooth scroll
     --------------------------------------------------------------------- */
  var topbar = document.querySelector("[data-topbar]");
  if (topbar) {
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function (e) {
        var id = link.getAttribute("href");
        if (!id || id === "#" || id.length < 2) return;
        var target = document.querySelector(id);
        if (!target) return;
        e.preventDefault();
        var barH = topbar.offsetHeight || 0;
        var top = target.getBoundingClientRect().top + window.scrollY - barH - 12;
        window.scrollTo({ top: top, behavior: "smooth" });
        // Keep the URL honest without yanking the scroll back.
        if (history.replaceState) history.replaceState(null, "", id);
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    });
  }

  /* ---------------------------------------------------------------------
     M6. Details: nudge the viewport if an opened panel runs off-screen
     --------------------------------------------------------------------- */
  document.querySelectorAll(".notes").forEach(function (notes) {
    notes.addEventListener("toggle", function () {
      if (!notes.open) return;
      var rect = notes.getBoundingClientRect();
      var vh = window.innerHeight;
      if (rect.bottom > vh + 24) {
        window.scrollBy({ top: Math.min(rect.bottom - vh + 40, rect.top), behavior: "smooth" });
      }
    });
  });
})();
