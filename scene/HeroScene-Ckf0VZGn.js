import { r as x, j as n } from "./vendor-DF6paVjy.js";
import { V as h, M as B, Q as E, I as D, P as I, A as P } from "./three-Cn6ydDkO.js";
import { u as F } from "./r3f-ByrD97pl.js";
const S = new D(1, 1), V = new I(1, 1);
function b(s) {
  let r = s >>> 0;
  return () => (r ^= r << 13, r >>>= 0, r ^= r >>> 17, r ^= r << 5, r >>>= 0, r / 4294967296);
}
function q(s, r = 20260) {
  const f = b(r), a = new Float32Array(s * 3), d = new Float32Array(s), y = Math.PI * (3 - Math.sqrt(5));
  for (let o = 0; o < s; o++) {
    const g = 1 - o / (s - 1) * 2, i = Math.sqrt(Math.max(0, 1 - g * g)), c = y * o, e = 2.15 + (f() - 0.5) * 0.55;
    a[o * 3 + 0] = Math.cos(c) * i * e, a[o * 3 + 1] = g * e * 0.82, a[o * 3 + 2] = Math.sin(c) * i * e, d[o] = f() < 0.08 ? 1 : 0.35 + f() * 0.3;
  }
  const t = [], w = 1.45;
  for (let o = 0; o < s && t.length < s * 2.2; o++) {
    const g = a[o * 3], i = a[o * 3 + 1], c = a[o * 3 + 2];
    for (let e = o + 1; e < s; e++) {
      const u = a[e * 3] - g, p = a[e * 3 + 1] - i, m = a[e * 3 + 2] - c;
      if (u * u + p * p + m * m < w * w && (t.push(o, e), t.length >= s * 2.2))
        break;
    }
  }
  return {
    positions: a,
    sizes: d,
    edges: new Uint32Array(t),
    nodeCount: s,
    edgeCount: t.length / 2
  };
}
function O({ count: s = 260, edgeBudget: r = 480, parallax: f = 1 }) {
  const a = x.useRef(), d = x.useRef(), y = x.useRef(), t = x.useMemo(() => q(s), [s]), w = x.useMemo(() => {
    const i = new B(), c = new E(), e = new h(), u = new h(), p = new Float32Array(t.nodeCount), m = b(7717);
    for (let l = 0; l < t.nodeCount; l++) {
      u.set(
        t.positions[l * 3],
        t.positions[l * 3 + 1],
        t.positions[l * 3 + 2]
      );
      const M = t.sizes[l] * 0.035;
      e.set(M, M, M), i.compose(u, c, e), p[l] = m() * Math.PI * 2, i.toArray(G, l * 16);
    }
    return { matrices: G.slice(0, t.nodeCount * 16), phases: p };
  }, [t]), o = x.useMemo(() => {
    const i = new Float32Array(t.edgeCount * 16), c = new B(), e = new h(), u = new h(), p = new h(), m = new h(), l = new E(), M = new h(0, 1, 0), R = new h();
    for (let j = 0; j < t.edgeCount; j++) {
      const A = t.edges[j * 2], C = t.edges[j * 2 + 1];
      e.set(t.positions[A * 3], t.positions[A * 3 + 1], t.positions[A * 3 + 2]), u.set(t.positions[C * 3], t.positions[C * 3 + 1], t.positions[C * 3 + 2]), p.addVectors(e, u).multiplyScalar(0.5), m.subVectors(u, e);
      const z = m.length();
      l.setFromUnitVectors(M, m.clone().normalize()), R.set(6e-3, z, 1), c.compose(p, l, R), c.toArray(i, j * 16);
    }
    return i;
  }, [t]), g = x.useRef(performance.now());
  return F((i, c) => {
    const e = y.current;
    if (!e) return;
    const u = (performance.now() - g.current) / 1e3;
    if (e.rotation.y += c * 0.045, e.rotation.x = Math.sin(u * 0.17) * 0.09, f > 0 && i.pointer) {
      const p = i.pointer.x * 0.13 * f, m = -i.pointer.y * 0.09 * f;
      e.position.x += (p - e.position.x) * Math.min(1, c * 2.4), e.position.y += (m - e.position.y) * Math.min(1, c * 2.4);
    }
  }), /* @__PURE__ */ n.jsxs("group", { ref: y, children: [
    /* @__PURE__ */ n.jsxs(
      "instancedMesh",
      {
        ref: a,
        args: [S, void 0, t.nodeCount],
        frustumCulled: !1,
        children: [
          /* @__PURE__ */ n.jsx(
            "meshBasicMaterial",
            {
              color: "#ff7a2f",
              transparent: !0,
              opacity: 0.92,
              toneMapped: !1
            }
          ),
          /* @__PURE__ */ n.jsx(
            "instancedBufferAttribute",
            {
              attach: "instanceMatrix",
              args: [w.matrices, 16]
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ n.jsxs(
      "instancedMesh",
      {
        ref: d,
        args: [V, void 0, t.edgeCount],
        frustumCulled: !1,
        children: [
          /* @__PURE__ */ n.jsx(
            "meshBasicMaterial",
            {
              color: "#ff7a2f",
              transparent: !0,
              opacity: 0.13,
              depthWrite: !1,
              blending: P,
              toneMapped: !1
            }
          ),
          /* @__PURE__ */ n.jsx(
            "instancedBufferAttribute",
            {
              attach: "instanceMatrix",
              args: [o, 16]
            }
          )
        ]
      }
    )
  ] });
}
const G = new Float32Array(260 * 16);
function _({ parallax: s = 1, reduced: r = !1 }) {
  const f = x.useRef(null);
  return F(({ pointer: a }) => {
    const d = f.current;
    if (!d) return;
    if (r) {
      d.rotation.x = 0.15, d.rotation.y = 0.6;
      return;
    }
    const y = 0.15 + a.y * 0.18 * s, t = 0.6 + a.x * 0.22 * s;
    d.rotation.x += (y - d.rotation.x) * 0.04, d.rotation.y += (t - d.rotation.y) * 0.04;
  }), /* @__PURE__ */ n.jsxs("group", { ref: f, position: [2.45, 0.1, -0.8], children: [
    /* @__PURE__ */ n.jsxs("mesh", { children: [
      /* @__PURE__ */ n.jsx("icosahedronGeometry", { args: [0.95, 1] }),
      /* @__PURE__ */ n.jsx("meshBasicMaterial", { color: "#6fd6c8", wireframe: !0, transparent: !0, opacity: 0.42 })
    ] }),
    /* @__PURE__ */ n.jsxs("mesh", { children: [
      /* @__PURE__ */ n.jsx("icosahedronGeometry", { args: [0.42, 0] }),
      /* @__PURE__ */ n.jsx("meshBasicMaterial", { color: "#e9dfc8", transparent: !0, opacity: 0.16 })
    ] })
  ] });
}
function L({ budget: s, reduced: r }) {
  return /* @__PURE__ */ n.jsxs(n.Fragment, { children: [
    /* @__PURE__ */ n.jsx("ambientLight", { intensity: 0.45 }),
    /* @__PURE__ */ n.jsx("directionalLight", { position: [5, 6, 7], intensity: 1.1 }),
    /* @__PURE__ */ n.jsx(
      O,
      {
        count: s.nodes,
        edgeBudget: s.edges,
        parallax: s.parallax
      }
    ),
    /* @__PURE__ */ n.jsx(_, { parallax: s.parallax, reduced: r })
  ] });
}
export {
  L as HeroScene,
  L as default
};
