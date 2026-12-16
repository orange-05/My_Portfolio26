import { r as c, b as h, d as w, j as s } from "./vendor-CRfIs4JH.js";
import { C as g } from "./r3f-Clfid1QO.js";
const d = typeof matchMedia == "function" && matchMedia("(pointer: coarse)").matches;
function v() {
  return typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function f() {
  try {
    const e = document.createElement("canvas");
    return !!(window.WebGLRenderingContext && (e.getContext("webgl2") || e.getContext("webgl")));
  } catch {
    return !1;
  }
}
function y() {
  var i;
  if (!f()) return "none";
  const e = navigator.deviceMemory || navigator.hardwareConcurrency || 0, t = navigator.hardwareConcurrency || 0, r = Math.min(((i = window.screen) == null ? void 0 : i.width) || 0, window.innerWidth || 0) < 720;
  let a = !1;
  try {
    const o = document.createElement("canvas").getContext("webgl2") || document.createElement("canvas").getContext("webgl");
    if (o) {
      const l = o.getExtension("WEBGL_debug_renderer_info"), p = l ? o.getParameter(l.UNMASKED_RENDERER_WEBGL) : o.getParameter(o.RENDERER);
      a = /swiftshader|basic render|software|llvmpipe/i.test(String(p || ""));
    }
  } catch {
  }
  return a || e && e <= 2 || t && t <= 2 ? "low" : r ? "medium" : d && t && t <= 4 ? "low" : d || e && e <= 4 || t && t <= 4 ? "medium" : "high";
}
const u = {
  none: { render: !1 },
  low: {
    render: !1,
    // software / very low-memory: no scene, page degrades
    nodes: 90,
    // (unused when render:false — kept for reference)
    edges: 150,
    curveSegments: 4,
    parallax: 0,
    dpr: [1, 1.25],
    frameloop: "demand",
    antialias: !1,
    labels: !1
  },
  medium: {
    render: !0,
    nodes: 170,
    edges: 300,
    curveSegments: 6,
    parallax: 0.35,
    dpr: [1, 1.5],
    frameloop: "always",
    antialias: !0,
    labels: !0
  },
  high: {
    render: !0,
    nodes: 260,
    edges: 480,
    curveSegments: 10,
    parallax: 1,
    dpr: [1, 2],
    frameloop: "always",
    antialias: !0,
    labels: !0
  }
};
function b(e) {
  return u[e] || u.none;
}
const x = c.lazy(() => import("./HeroScene-RGli0rFm.js"));
class E extends h.Component {
  constructor(t) {
    super(t), this.state = { failed: !1 };
  }
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  componentDidCatch(t) {
    console.warn("[scene] disabled — static page unchanged:", t && t.message);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
function C(e) {
  const [t, n] = c.useState(!1);
  return c.useEffect(() => {
    if (!e) return;
    let r = !1;
    const a = () => {
      r || n(!0);
    };
    if ("requestIdleCallback" in window) {
      const o = window.requestIdleCallback(a, { timeout: 2200 });
      return () => {
        r = !0, window.cancelIdleCallback(o);
      };
    }
    const i = window.setTimeout(a, 1400);
    return () => {
      r = !0, window.clearTimeout(i);
    };
  }, [e]), t;
}
function R({ reduced: e }) {
  const t = y(), n = b(t), r = n.render === !0 && !e && f(), a = C(r);
  return !r || !a ? null : /* @__PURE__ */ s.jsx("div", { className: "scene-root is-live", "data-scene": "active", "aria-hidden": "true", children: /* @__PURE__ */ s.jsx(E, { children: /* @__PURE__ */ s.jsx(c.Suspense, { fallback: null, children: /* @__PURE__ */ s.jsx(
    g,
    {
      dpr: n.dpr,
      frameloop: n.frameloop,
      gl: {
        antialias: n.antialias,
        alpha: !0,
        // let the page's own background show through
        stencil: !1,
        powerPreference: "high-performance"
      },
      camera: { position: [0, 0, 9], fov: 38, near: 0.1, far: 80 },
      children: /* @__PURE__ */ s.jsx(x, { budget: n, reduced: e })
    }
  ) }) }) });
}
function S() {
  if (document.getElementById("scene-styles")) return;
  const e = document.createElement("style");
  e.id = "scene-styles", e.textContent = `
    .hero { position: relative; }
    #scene-root {
      position: absolute;
      inset: 0;
      z-index: 0;
      pointer-events: none;   /* never blocks links or text selection */
      overflow: hidden;
    }
    .scene-root {
      position: absolute;
      inset: 0;
      opacity: 0;
      transition: opacity 900ms ease;
    }
    .scene-root.is-live { opacity: 1; }
    .scene-root canvas { display: block; width: 100%; height: 100%; }
    .hero > .shell { position: relative; z-index: 1; }
  `, document.head.appendChild(e);
}
const m = document.getElementById("scene-root");
m && (S(), w(m).render(/* @__PURE__ */ s.jsx(R, { reduced: v() })));
