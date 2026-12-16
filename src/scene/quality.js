/**
 * Device-aware quality tiers.
 *
 * Everything expensive in this scene reads its budget from here rather than
 * guessing. The tier is decided once, before any GL work, from signals that
 * are cheap to read synchronously — no probing, no renderer creation.
 *
 * Tiers
 *   low    software renderers, very low memory → no scene at all, page degrades
 *   medium phones and modest laptops → lighter scene, no shader detail
 *   high   desktop → full node count, instancing, pointer parallax
 */

const IS_TOUCH = typeof matchMedia === "function" && matchMedia("(pointer: coarse)").matches;

export function prefersReducedMotion() {
  return typeof matchMedia === "function" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function hasWebGL() {
  try {
    const c = document.createElement("canvas");
    return !!(window.WebGLRenderingContext &&
      (c.getContext("webgl2") || c.getContext("webgl")));
  } catch {
    return false;
  }
}

/** Heuristic, deliberately coarse: a wrong guess only costs frames, never shape. */
export function deviceTier() {
  if (!hasWebGL()) return "none";

  const mem = navigator.deviceMemory || navigator.hardwareConcurrency || 0;
  const cores = navigator.hardwareConcurrency || 0;
  const w = Math.min(window.screen?.width || 0, window.innerWidth || 0);
  const narrow = w < 720;

  // Software renderers masquerade as WebGL. Cheap sniff via the vendor string.
  let software = false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2") ||
      document.createElement("canvas").getContext("webgl");
    if (gl) {
      const dbg = gl.getExtension("WEBGL_debug_renderer_info");
      const r = dbg ? gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
      software = /swiftshader|basic render|software|llvmpipe/i.test(String(r || ""));
    }
  } catch { /* sniff failure is not fatal */ }

  if (software) return "low";
  // Phones get the lighter scene, not none: a modern phone can render 170
  // instanced nodes comfortably, and the alternative is a hero with no 3D at
  // all. Reserve "low" for software renderers and genuinely tiny devices.
  if ((mem && mem <= 2) || (cores && cores <= 2)) return "low";
  if (narrow) return "medium";
  if (IS_TOUCH && cores && cores <= 4) return "low";
  if (IS_TOUCH || mem && mem <= 4 || cores && cores <= 4) return "medium";
  return "high";
}

/** Per-tier budgets. The single source of truth for scene cost. */
export const BUDGET = {
  none: { render: false },
  low: {
    render: false,        // software / very low-memory: no scene, page degrades
    nodes: 90,          // (unused when render:false — kept for reference)
    edges: 150,
    curveSegments: 4,
    parallax: 0,
    dpr: [1, 1.25],
    frameloop: "demand",
    antialias: false,
    labels: false,
  },
  medium: {
    render: true,
    nodes: 170,
    edges: 300,
    curveSegments: 6,
    parallax: 0.35,
    dpr: [1, 1.5],
    frameloop: "always",
    antialias: true,
    labels: true,
  },
  high: {
    render: true,
    nodes: 260,
    edges: 480,
    curveSegments: 10,
    parallax: 1,
    dpr: [1, 2],
    frameloop: "always",
    antialias: true,
    labels: true,
  },
};

export function budgetFor(tier) {
  return BUDGET[tier] || BUDGET.none;
}
