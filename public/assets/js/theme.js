/* ==========================================================================
   Karthikeyan K — the analyst signature layer
   Builds the motifs declared in theme.css. No dependencies.

   Everything here is decoration with a job, and every element it creates is
   aria-hidden or aria-neutral, so the page reads exactly the same to a screen
   reader as it did before this file existed.

   If this file fails, the page loses a picture — never a word.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------------------
     T2. The distribution — a real kernel density estimate
     ----------------------------------------------------------------------
     Not a random squiggle: this is a two-component mixture evaluated as a
     KDE, which is exactly the shape an analyst sees when a clean population
     and an outlying segment sit in the same sample. It is drawn from data so
     the curve has structure you can read rather than wobble that means
     nothing.
     -------------------------------------------------------------------- */
  function buildPlot() {
    var hero = document.querySelector(".hero");
    if (!hero || hero.querySelector(".hero__plot")) return;

    var NS = "http://www.w3.org/2000/svg";
    var W = 1200, H = 190;

    // --- the sample ------------------------------------------------------
    // Deterministic (no RNG) so the figure is identical on every load, and
    // seeded from a fixed sequence so it is stable across deploys.
    var sample = [];
    var seed = 20260;
    function rand() {
      // xorshift, kept tiny and integer-safe
      seed ^= seed << 13; seed |= 0;
      seed ^= seed >>> 17;
      seed ^= seed << 5;  seed |= 0;
      return ((seed >>> 0) % 100000) / 100000;
    }
    // Main population: tight, slightly right-skewed. Plus a small tail of
    // outliers low down — the thing every real dataset has.
    for (var i = 0; i < 190; i++) {
      // sum of uniforms → approximately normal, then skew
      var n = (rand() + rand() + rand() + rand() - 2) / 2;
      var v = 0.56 + n * 0.095;
      if (rand() < 0.06) v -= 0.16 + rand() * 0.1; // outliers
      sample.push(Math.min(0.985, Math.max(0.015, v)));
    }

    // --- Gaussian KDE ----------------------------------------------------
    var STEP = 160;
    var BANDWIDTH = 0.030;
    var xs = [], ys = [], maxY = 0;
    for (var s = 0; s <= STEP; s++) {
      var x = s / STEP;
      var acc = 0;
      for (var k = 0; k < sample.length; k++) {
        var d = (x - sample[k]) / BANDWIDTH;
        acc += Math.exp(-0.5 * d * d);
      }
      var y = acc / (sample.length * BANDWIDTH);
      xs.push(x);
      ys.push(y);
      if (y > maxY) maxY = y;
    }

    // --- scale to viewbox ------------------------------------------------
    // PAD_T is generous because direct labels sit above the peak, inside the
    // figure box. It was 26 when the curve had no labels; at that value the
    // peak label clipped against the top edge.
    var PAD_T = 56, PAD_B = 30, PAD_L = 0, PAD_R = 0;
    var plotH = H - PAD_T - PAD_B;
    function px(x) { return PAD_L + x * (W - PAD_L - PAD_R); }
    function py(y) { return PAD_T + plotH - (y / maxY) * plotH; }

    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("focusable", "false");

    // gradient for the area
    var defs = document.createElementNS(NS, "defs");
    var grad = document.createElementNS(NS, "linearGradient");
    grad.setAttribute("id", "plotFill");
    grad.setAttribute("x1", "0"); grad.setAttribute("y1", "0");
    grad.setAttribute("x2", "0"); grad.setAttribute("y2", "1");
    [["0%", "var(--plot-fill-deep)"], ["100%", "var(--plot-fill)"]].forEach(function (pair) {
      var stop = document.createElementNS(NS, "stop");
      stop.setAttribute("offset", pair[0]);
      stop.setAttribute("stop-color", pair[1]);
      grad.appendChild(stop);
    });
    defs.appendChild(grad);
    svg.appendChild(defs);

    // axis
    var axis = document.createElementNS(NS, "line");
    axis.setAttribute("class", "axis");
    axis.setAttribute("x1", PAD_L); axis.setAttribute("y1", H - PAD_B);
    axis.setAttribute("x2", W - PAD_R); axis.setAttribute("y2", H - PAD_B);
    svg.appendChild(axis);

    // calibration ticks — 24 minor, every 4th major
    for (var t = 0; t <= 24; t++) {
      var tx = PAD_L + (t / 24) * (W - PAD_L - PAD_R);
      var major = t % 4 === 0;
      var tick = document.createElementNS(NS, "line");
      tick.setAttribute("class", "tick" + (major ? " tick--major" : ""));
      tick.setAttribute("x1", tx);
      tick.setAttribute("x2", tx);
      tick.setAttribute("y1", H - PAD_B);
      tick.setAttribute("y2", H - PAD_B + (major ? 8 : 4));
      svg.appendChild(tick);
    }

    // curve + area path
    var lineD = "";
    for (var i2 = 0; i2 < xs.length; i2++) {
      lineD += (i2 === 0 ? "M" : "L") + px(xs[i2]).toFixed(2) + " " + py(ys[i2]).toFixed(2);
    }
    var areaD = lineD + "L" + px(1).toFixed(2) + " " + (H - PAD_B) + "L" + px(0).toFixed(2) + " " + (H - PAD_B) + "Z";

    var area = document.createElementNS(NS, "path");
    area.setAttribute("class", "area");
    area.setAttribute("d", areaD);
    svg.appendChild(area);

    var curve = document.createElementNS(NS, "path");
    curve.setAttribute("class", "curve");
    curve.setAttribute("d", lineD);
    svg.appendChild(curve);

    // --- estimate the path length so the draw-on is exact -----------------
    // Cheap approximation: integrate the segment lengths. Good enough for a
    // dash offset, and far safer than a hardcoded magic number.
    var len = 0;
    for (var i3 = 1; i3 < xs.length; i3++) {
      var dx = px(xs[i3]) - px(xs[i3 - 1]);
      var dy = py(ys[i3]) - py(ys[i3 - 1]);
      len += Math.sqrt(dx * dx + dy * dy);
    }
    curve.style.setProperty("--len", Math.ceil(len));

    // No numeric callout. An earlier draft stamped "n = 190 · μ = 0.55" onto
    // this curve, which was a lie twice over: the 190 samples are synthesised
    // here in JS, not measured, and at 9px over the peak it was unreadable
    // anyway. Chart furniture that invents its own data is worse than none.
    // What remains — curve, area, calibrated axis — reads as apparatus, which
    // is exactly what it is.
    for (var pI = 0; pI < 12; pI++) {
      var fx = 0.04 + (pI / 11) * 0.92;
      var pos2 = fx * STEP;
      var lo2 = Math.floor(pos2), hi2 = Math.min(STEP, lo2 + 1);
      var f2 = pos2 - lo2;
      var yv = ys[lo2] * (1 - f2) + ys[hi2] * f2;
      var pt = document.createElementNS(NS, "circle");
      pt.setAttribute("class", "pt");
      pt.setAttribute("cx", px(fx).toFixed(2));
      pt.setAttribute("cy", py(yv).toFixed(2));
      pt.setAttribute("r", "2.4");
      pt.style.setProperty("--pi", String(pI));
      svg.appendChild(pt);
    }

    // No numeric callout. An earlier draft stamped "n = 190 · μ = 0.55" onto
    // this curve, which was a lie twice over: the 190 samples are synthesised
    // here in JS, not measured, and at 9px over the peak it was unreadable
    // anyway. Chart furniture that invents its own data is worse than none.
    // What remains — curve, area, calibrated axis, mean rule — reads as
    // apparatus, which is exactly what it is.

    // --- direct labels -----------------------------------------------------
    // These are the labels the figure was missing. They name the two things
    // the data actually contains — a main population around 0.56 and a low
    // outlier tail — rather than inventing a scale the drawing cannot support.
    //
    // Positions are computed from the curve the code just produced, not
    // hardcoded, so moving the bandwidth or the mixture moves the labels with
    // it. They are placed in HTML rather than inside the <svg> because the
    // SVG is stretched by preserveAspectRatio:none and would smear the glyphs.

    // Find the global peak and the secondary local maximum left of it.
    var peakIdx = 0;
    for (var pi = 1; pi < ys.length; pi++) if (ys[pi] > ys[peakIdx]) peakIdx = pi;

    var shoulderIdx = -1;
    for (var si = 3; si < peakIdx - 3; si++) {
      // a local maximum: higher than a small window either side
      if (ys[si] > ys[si - 1] && ys[si] >= ys[si + 1] &&
          ys[si] > ys[si - 3] && ys[si] > ys[si + 3]) {
        if (shoulderIdx < 0 || ys[si] > ys[shoulderIdx]) shoulderIdx = si;
      }
    }
    // Only label the shoulder if it is a real feature, not numerical noise.
    // 3% of peak is low, but the outlier tail this labels is by definition a
    // small bump — the 12% first tried filtered out the very feature the label
    // exists to name.
    if (shoulderIdx >= 0 && ys[shoulderIdx] < maxY * 0.03) shoulderIdx = -1;

    // Normalise a curve position into the 0..1 box the HTML labels use.
    // Viewbox y is py(), and the figure is exactly H tall, so this is direct.
    function labelPos(i) {
      return {
        lx: Math.min(0.92, Math.max(0.08, i / STEP)).toFixed(4),
        ly: Math.min(0.94, Math.max(0.12, py(ys[i]) / H)).toFixed(4)
      };
    }

    var fig = document.createElement("div");
    fig.className = "hero__plot__fig";

    // Means of the two subpopulations, computed from the sample rather than
    // written as literals. Split at the valley between the two modes, which is
    // where the density is lowest in that span — the honest boundary between
    // "main body" and "outliers", not an arbitrary 0.5.
    var valleyIdx = peakIdx;
    var valleyMin = Infinity;
    for (var vi = shoulderIdx + 1; vi < peakIdx; vi++) {
      if (ys[vi] < valleyMin) { valleyMin = ys[vi]; valleyIdx = vi; }
    }
    var split = valleyIdx / STEP;
    if (!(split > 0.05 && split < 0.95)) split = 0.48; // sanity fallback

    var mainSum = 0, mainN = 0, outSum = 0, outN = 0;
    for (var mi = 0; mi < sample.length; mi++) {
      if (sample[mi] >= split) { mainSum += sample[mi]; mainN++; }
      else { outSum += sample[mi]; outN++; }
    }
    var mainMean = mainN ? mainSum / mainN : 0;
    var outMean = outN ? outSum / outN : 0;

    var peak = labelPos(peakIdx);
    var peakMark = document.createElement("span");
    peakMark.className = "hero__plot__mark";
    peakMark.style.setProperty("--lx", peak.lx);
    peakMark.style.setProperty("--ly", peak.ly);
    // Name the statistic, not just the number: "0.56" alone forced the reader
    // to guess whether it was a peak, a share, or a bandwidth.
    // Spelled "mean", not "μ". The glyph is present and correct — verified by
    // code point and by its canvas descender — but at 10px with 0.14em tracking
    // the descender is sub-pixel and it reads as a capital M to anyone who does
    // not already know the convention. A word is unambiguous at any size.
    peakMark.textContent = "main population \u00b7 mean " + mainMean.toFixed(2);
    fig.appendChild(peakMark);

    if (shoulderIdx >= 0 && outN) {
      var sh = labelPos(shoulderIdx);
      var shMark = document.createElement("span");
      shMark.className = "hero__plot__mark";
      shMark.style.setProperty("--lx", sh.lx);
      shMark.style.setProperty("--ly", sh.ly);
      // "cluster", not "tail": this is a distinct local mode from the
      // subtracted outliers, not the decaying run of the main body.
      shMark.textContent = "outlier cluster \u00b7 mean " + outMean.toFixed(2);
      fig.appendChild(shMark);
    }

    var wrap = document.createElement("div");
    wrap.className = "hero__plot";
    wrap.setAttribute("aria-hidden", "true");

    fig.appendChild(svg);
    wrap.appendChild(fig);

    // Caption row. Deliberately marked as illustrative: the sample behind the
    // curve is synthesised by this file, so the figure is an illustration of
    // a method, not a measurement of the user's data.
    var keys = document.createElement("div");
    keys.className = "hero__plot__keys";

    var k1 = document.createElement("span");
    var k1b = document.createElement("b");
    k1b.textContent = "Density";
    k1.appendChild(k1b);
    k1.appendChild(document.createTextNode(" \u00b7 gaussian kernel, 190 samples"));
    keys.appendChild(k1);

    var k2 = document.createElement("span");
    k2.className = "hero__plot__note";
    // "synthetic" stated up front, beside the numbers rather than only in a
    // caption row at the fold. The two labels above report means computed from
    // a sample this file invents; without this word next to them the figure
    // claims more than it can support.
    k2.textContent = "synthetic sample \u00b7 illustrative, not measured";
    keys.appendChild(k2);

    wrap.appendChild(keys);

    // Mount inside the hero's .shell, not on the hero itself. The hero is
    // full-bleed, so mounting there aligned the plot to the viewport edge
    // while every other line of the page aligns to the content column — and
    // the end-feather then clipped the caption's first word. The shell gives
    // the figure the same left gutter as the body copy.
    var shell = hero.querySelector(".shell") || hero;
    shell.appendChild(wrap);
  }

  /* ----------------------------------------------------------------------
     T3. Rail read-head
     -------------------------------------------------------------------- */
  function buildKnob() {
    var line = document.querySelector(".rail__line");
    if (!line || line.querySelector(".rail__knob")) return;
    var knob = document.createElement("span");
    knob.className = "rail__knob";
    knob.setAttribute("aria-hidden", "true");
    line.appendChild(knob);
  }

  /* ----------------------------------------------------------------------
     T4. Section KPIs
     One honest metric per section, every one of them already stated elsewhere
     on this page. Nothing here is a new claim: work says "six systems" in its
     own subtitle, experience says "three internships", and the capability
     section really does contain six job groups. Contact deliberately has no
     number — the page never promises a reply time and this layer must not
     invent one.
     -------------------------------------------------------------------- */
  var KPIS = {
    work:         { v: "6",   l: "systems" },
    experience:   { v: "3",   l: "internships" },
    capabilities: { v: "6",   l: "job groups" },
    credentials:  { v: "MSc", l: "data science" }
  };

  function buildKpis() {
    Object.keys(KPIS).forEach(function (id) {
      var section = document.getElementById(id);
      if (!section) return;
      var head = section.querySelector(".section__head");
      if (!head || head.querySelector(".section__kpi")) return;
      var meta = KPIS[id];
      var el = document.createElement("span");
      el.className = "section__kpi";
      el.setAttribute("aria-hidden", "true");
      var b = document.createElement("b");
      b.textContent = meta.v;
      el.appendChild(b);
      el.appendChild(document.createTextNode(meta.l));
      head.appendChild(el);
    });
  }

  /* ----------------------------------------------------------------------
     T5. Work row calibration rules
     A pure CSS instrument scale under each title. Deliberately carries no
     values — an earlier draft used a "confidence bar" with per-row numbers
     (0.92, 0.88, 0.69…) that were invented, had no denominator, and so read
     as data while meaning nothing. A scale that measures nothing cannot lie
     about anything.
     -------------------------------------------------------------------- */
  function buildRules() {
    document.querySelectorAll(".work__item").forEach(function (item) {
      if (item.querySelector(".work__rule")) return;
      var rule = document.createElement("span");
      rule.className = "work__rule";
      rule.setAttribute("aria-hidden", "true");
      var head = item.querySelector(".work__head");
      if (head) head.appendChild(rule);
    });
  }

  /* ----------------------------------------------------------------------
     Go
     -------------------------------------------------------------------- */
  buildPlot();
  buildKnob();
  buildKpis();
  buildRules();

  // The plot's tick marks and labels rely on motion-ready for their entrance,
  // but the resting state must be complete without it.
  if (reduceMotion) root.classList.add("theme-reduced");
})();
