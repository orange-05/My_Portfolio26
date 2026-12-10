/* ==========================================================================
   Karthikeyan K — portfolio interactions
   No dependencies. Everything degrades gracefully without JS.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------------------
     Theme: stored preference → system preference → dark default
     --------------------------------------------------------------------- */
  var STORAGE_KEY = "kk-theme";

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var btn = document.querySelector("[data-theme-toggle]");
    if (btn) {
      var next = theme === "light" ? "dark" : "light";
      btn.setAttribute("aria-label", "Switch to " + next + " theme");
      btn.setAttribute("title", "Switch to " + next + " theme");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "light" ? "#f4f1ea" : "#0b0b0c");
  }

  function storedTheme() {
    try { return localStorage.getItem(STORAGE_KEY); } catch (e) { return null; }
  }

  var initial = storedTheme();
  if (!initial) {
    initial = window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
  }
  applyTheme(initial);

  document.addEventListener("click", function (e) {
    var toggle = e.target.closest("[data-theme-toggle]");
    if (!toggle) return;
    var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    applyTheme(next);
    try { localStorage.setItem(STORAGE_KEY, next); } catch (err) {}
  });

  /* ---------------------------------------------------------------------
     Mobile drawer
     --------------------------------------------------------------------- */
  var drawer = document.querySelector("[data-drawer]");
  var menuBtn = document.querySelector("[data-menu-toggle]");

  function setDrawer(open) {
    if (!drawer || !menuBtn) return;
    drawer.setAttribute("data-open", open ? "true" : "false");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      setDrawer(drawer.getAttribute("data-open") !== "true");
    });
  }

  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target.closest("a")) setDrawer(false);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setDrawer(false);
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 800) setDrawer(false);
  });

  /* ---------------------------------------------------------------------
     Sticky bar hairline
     --------------------------------------------------------------------- */
  var topbar = document.querySelector("[data-topbar]");
  if (topbar) {
    var onScroll = function () {
      topbar.setAttribute("data-stuck", window.scrollY > 8 ? "true" : "false");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------------------------------------------------------------
     Scroll spy for nav
     --------------------------------------------------------------------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-navlink]"));
  var sections = navLinks
    .map(function (link) {
      var id = link.getAttribute("href");
      return id && id.charAt(0) === "#" ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            var match = link.getAttribute("href") === "#" + entry.target.id;
            if (match) link.setAttribute("aria-current", "true");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------------------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------------------- */
  var revealables = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var revealer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealables.forEach(function (el, i) {
      el.style.setProperty("--reveal-delay", Math.min(i % 4, 3) * 55 + "ms");
      revealer.observe(el);
    });
  }

  /* ---------------------------------------------------------------------
     Copy email
     --------------------------------------------------------------------- */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy]");
    if (!btn) return;
    var value = btn.getAttribute("data-copy");
    var label = btn.querySelector("[data-copy-label]");
    var original = label ? label.textContent : "";

    var done = function () {
      btn.setAttribute("data-copied", "true");
      if (label) label.textContent = "Copied";
      window.setTimeout(function () {
        btn.removeAttribute("data-copied");
        if (label) label.textContent = original;
      }, 1800);
    };

    var fallbackCopy = function () {
      var tmp = document.createElement("textarea");
      tmp.value = value;
      tmp.setAttribute("readonly", "");
      tmp.style.position = "fixed";
      tmp.style.top = "0";
      tmp.style.opacity = "0";
      document.body.appendChild(tmp);
      tmp.select();
      tmp.setSelectionRange(0, value.length);
      var ok = false;
      try { ok = document.execCommand("copy"); } catch (err) { ok = false; }
      document.body.removeChild(tmp);
      if (ok) {
        done();
      } else if (label) {
        // Last resort: tell the user the address is selectable instead of lying.
        label.textContent = "Select";
        window.setTimeout(function () { label.textContent = original; }, 2200);
      }
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(done, fallbackCopy);
    } else {
      fallbackCopy();
    }
  });

  /* ---------------------------------------------------------------------
     Footer year
     --------------------------------------------------------------------- */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
