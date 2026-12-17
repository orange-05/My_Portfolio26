import { r as w, R as X, c as P, s as z } from "./vendor-DF6paVjy.js";
import { L as D, R as K, U as V } from "./three-Cn6ydDkO.js";
const G = {};
function J(e, o) {
  function a(t, {
    args: r = [],
    attach: f,
    ...i
  }, n) {
    let _ = `${t[0].toUpperCase()}${t.slice(1)}`, l;
    if (t === "primitive") {
      if (i.object === void 0) throw new Error("R3F: Primitives without 'object' are invalid!");
      const u = i.object;
      l = j(u, {
        type: t,
        root: n,
        attach: f,
        primitive: !0
      });
    } else {
      const u = G[_];
      if (!u)
        throw new Error(`R3F: ${_} is not part of the THREE namespace! Did you forget to extend? See: https://docs.pmnd.rs/react-three-fiber/api/objects#using-3rd-party-objects-declaratively`);
      if (!Array.isArray(r)) throw new Error("R3F: The args prop must be an array!");
      l = j(new u(...r), {
        type: t,
        root: n,
        attach: f,
        // Save args in case we need to reconstruct later for HMR
        memoizedProps: {
          args: r
        }
      });
    }
    return l.__r3f.attach === void 0 && (l.isBufferGeometry ? l.__r3f.attach = "geometry" : l.isMaterial && (l.__r3f.attach = "material")), _ !== "inject" && O(l, i), l;
  }
  function s(t, r) {
    let f = !1;
    if (r) {
      var i, n;
      (i = r.__r3f) != null && i.attach ? x(t, r, r.__r3f.attach) : r.isObject3D && t.isObject3D && (t.add(r), f = !0), f || (n = t.__r3f) == null || n.objects.push(r), r.__r3f || j(r, {}), r.__r3f.parent = t, k(r), E(r);
    }
  }
  function c(t, r, f) {
    let i = !1;
    if (r) {
      var n, _;
      if ((n = r.__r3f) != null && n.attach)
        x(t, r, r.__r3f.attach);
      else if (r.isObject3D && t.isObject3D) {
        r.parent = t, r.dispatchEvent({
          type: "added"
        }), t.dispatchEvent({
          type: "childadded",
          child: r
        });
        const l = t.children.filter((p) => p !== r), u = l.indexOf(f);
        t.children = [...l.slice(0, u), r, ...l.slice(u)], i = !0;
      }
      i || (_ = t.__r3f) == null || _.objects.push(r), r.__r3f || j(r, {}), r.__r3f.parent = t, k(r), E(r);
    }
  }
  function m(t, r, f = !1) {
    t && [...t].forEach((i) => g(r, i, f));
  }
  function g(t, r, f) {
    if (r) {
      var i, n, _;
      if (r.__r3f && (r.__r3f.parent = null), (i = t.__r3f) != null && i.objects && (t.__r3f.objects = t.__r3f.objects.filter((y) => y !== r)), (n = r.__r3f) != null && n.attach)
        U(t, r, r.__r3f.attach);
      else if (r.isObject3D && t.isObject3D) {
        var l;
        t.remove(r), (l = r.__r3f) != null && l.root && oe(R(r), r);
      }
      const p = (_ = r.__r3f) == null ? void 0 : _.primitive, v = !p && (f === void 0 ? r.dispose !== null : f);
      if (!p) {
        var u;
        m((u = r.__r3f) == null ? void 0 : u.objects, r, v), m(r.children, r, v);
      }
      if (delete r.__r3f, v && r.dispose && r.type !== "Scene") {
        const y = () => {
          try {
            r.dispose();
          } catch {
          }
        };
        typeof IS_REACT_ACT_ENVIRONMENT > "u" ? z.unstable_scheduleCallback(z.unstable_IdlePriority, y) : y();
      }
      E(t);
    }
  }
  function d(t, r, f, i) {
    var n;
    const _ = (n = t.__r3f) == null ? void 0 : n.parent;
    if (!_) return;
    const l = a(r, f, t.__r3f.root);
    if (t.children) {
      for (const u of t.children)
        u.__r3f && s(l, u);
      t.children = t.children.filter((u) => !u.__r3f);
    }
    t.__r3f.objects.forEach((u) => s(l, u)), t.__r3f.objects = [], t.__r3f.autoRemovedBeforeAppend || g(_, t), l.parent && (l.__r3f.autoRemovedBeforeAppend = !0), s(_, l), l.raycast && l.__r3f.eventCount && R(l).getState().internal.interaction.push(l), [i, i.alternate].forEach((u) => {
      u !== null && (u.stateNode = l, u.ref && (typeof u.ref == "function" ? u.ref(l) : u.ref.current = l));
    });
  }
  const C = () => {
  };
  return {
    reconciler: X({
      createInstance: a,
      removeChild: g,
      appendChild: s,
      appendInitialChild: s,
      insertBefore: c,
      supportsMutation: !0,
      isPrimaryRenderer: !1,
      supportsPersistence: !1,
      supportsHydration: !1,
      noTimeout: -1,
      appendChildToContainer: (t, r) => {
        if (!r) return;
        const f = t.getState().scene;
        f.__r3f && (f.__r3f.root = t, s(f, r));
      },
      removeChildFromContainer: (t, r) => {
        r && g(t.getState().scene, r);
      },
      insertInContainerBefore: (t, r, f) => {
        if (!r || !f) return;
        const i = t.getState().scene;
        i.__r3f && c(i, r, f);
      },
      getRootHostContext: () => null,
      getChildHostContext: (t) => t,
      finalizeInitialChildren(t) {
        var r;
        return !!((r = t == null ? void 0 : t.__r3f) != null ? r : {}).handlers;
      },
      prepareUpdate(t, r, f, i) {
        var n;
        if (((n = t == null ? void 0 : t.__r3f) != null ? n : {}).primitive && i.object && i.object !== t)
          return [!0];
        {
          const {
            args: l = [],
            children: u,
            ...p
          } = i, {
            args: v = [],
            children: y,
            ...S
          } = f;
          if (!Array.isArray(l)) throw new Error("R3F: the args prop must be an array!");
          if (l.some((q, W) => q !== v[W])) return [!0];
          const A = I(t, p, S, !0);
          return A.changes.length ? [!1, A] : null;
        }
      },
      commitUpdate(t, [r, f], i, n, _, l) {
        r ? d(t, i, _, l) : O(t, f);
      },
      commitMount(t, r, f, i) {
        var n;
        const _ = (n = t.__r3f) != null ? n : {};
        t.raycast && _.handlers && _.eventCount && R(t).getState().internal.interaction.push(t);
      },
      getPublicInstance: (t) => t,
      prepareForCommit: () => null,
      preparePortalMount: (t) => j(t.getState().scene),
      resetAfterCommit: () => {
      },
      shouldSetTextContent: () => !1,
      clearContainer: () => !1,
      hideInstance(t) {
        var r;
        const {
          attach: f,
          parent: i
        } = (r = t.__r3f) != null ? r : {};
        f && i && U(i, t, f), t.isObject3D && (t.visible = !1), E(t);
      },
      unhideInstance(t, r) {
        var f;
        const {
          attach: i,
          parent: n
        } = (f = t.__r3f) != null ? f : {};
        i && n && x(n, t, i), (t.isObject3D && r.visible == null || r.visible) && (t.visible = !0), E(t);
      },
      createTextInstance: C,
      hideTextInstance: C,
      unhideTextInstance: C,
      // https://github.com/pmndrs/react-three-fiber/pull/2360#discussion_r916356874
      // @ts-expect-error
      getCurrentEventPriority: () => o ? o() : P.DefaultEventPriority,
      beforeActiveInstanceBlur: () => {
      },
      afterActiveInstanceBlur: () => {
      },
      detachDeletedInstance: () => {
      },
      now: typeof performance < "u" && h.fun(performance.now) ? performance.now : h.fun(Date.now) ? Date.now : () => 0,
      // https://github.com/pmndrs/react-three-fiber/pull/2360#discussion_r920883503
      scheduleTimeout: h.fun(setTimeout) ? setTimeout : void 0,
      cancelTimeout: h.fun(clearTimeout) ? clearTimeout : void 0
    }),
    applyProps: O
  };
}
var M, N;
const T = (e) => "colorSpace" in e || "outputColorSpace" in e, Q = () => {
  var e;
  return (e = G.ColorManagement) != null ? e : null;
}, H = typeof window < "u" && ((M = window.document) != null && M.createElement || ((N = window.navigator) == null ? void 0 : N.product) === "ReactNative") ? w.useLayoutEffect : w.useEffect;
function Y(e) {
  const o = w.useRef(e);
  return H(() => void (o.current = e), [e]), o;
}
class Z extends w.Component {
  constructor(...o) {
    super(...o), this.state = {
      error: !1
    };
  }
  componentDidCatch(o) {
    this.props.set(o);
  }
  render() {
    return this.state.error ? null : this.props.children;
  }
}
Z.getDerivedStateFromError = () => ({
  error: !0
});
const L = "__default", F = /* @__PURE__ */ new Map(), ee = (e) => e && !!e.memoized && !!e.changes;
function R(e) {
  let o = e.__r3f.root;
  for (; o.getState().previousRoot; ) o = o.getState().previousRoot;
  return o;
}
const h = {
  obj: (e) => e === Object(e) && !h.arr(e) && typeof e != "function",
  fun: (e) => typeof e == "function",
  str: (e) => typeof e == "string",
  num: (e) => typeof e == "number",
  boo: (e) => typeof e == "boolean",
  und: (e) => e === void 0,
  arr: (e) => Array.isArray(e),
  equ(e, o, {
    arrays: a = "shallow",
    objects: s = "reference",
    strict: c = !0
  } = {}) {
    if (typeof e != typeof o || !!e != !!o) return !1;
    if (h.str(e) || h.num(e) || h.boo(e)) return e === o;
    const m = h.obj(e);
    if (m && s === "reference") return e === o;
    const g = h.arr(e);
    if (g && a === "reference") return e === o;
    if ((g || m) && e === o) return !0;
    let d;
    for (d in e) if (!(d in o)) return !1;
    if (m && a === "shallow" && s === "shallow") {
      for (d in c ? o : e) if (!h.equ(e[d], o[d], {
        strict: c,
        objects: "reference"
      })) return !1;
    } else
      for (d in c ? o : e) if (e[d] !== o[d]) return !1;
    if (h.und(d)) {
      if (g && e.length === 0 && o.length === 0 || m && Object.keys(e).length === 0 && Object.keys(o).length === 0) return !0;
      if (e !== o) return !1;
    }
    return !0;
  }
};
function j(e, o) {
  const a = e;
  return a.__r3f = {
    type: "",
    root: null,
    previousAttach: null,
    memoizedProps: {},
    eventCount: 0,
    handlers: {},
    objects: [],
    parent: null,
    ...o
  }, e;
}
function B(e, o) {
  let a = e;
  if (o.includes("-")) {
    const s = o.split("-"), c = s.pop();
    return a = s.reduce((m, g) => m[g], e), {
      target: a,
      key: c
    };
  } else return {
    target: a,
    key: o
  };
}
const $ = /-\d+$/;
function x(e, o, a) {
  if (h.str(a)) {
    if ($.test(a)) {
      const m = a.replace($, ""), {
        target: g,
        key: d
      } = B(e, m);
      Array.isArray(g[d]) || (g[d] = []);
    }
    const {
      target: s,
      key: c
    } = B(e, a);
    o.__r3f.previousAttach = s[c], s[c] = o;
  } else o.__r3f.previousAttach = a(e, o);
}
function U(e, o, a) {
  var s, c;
  if (h.str(a)) {
    const {
      target: m,
      key: g
    } = B(e, a), d = o.__r3f.previousAttach;
    d === void 0 ? delete m[g] : m[g] = d;
  } else (s = o.__r3f) == null || s.previousAttach == null || s.previousAttach(e, o);
  (c = o.__r3f) == null || delete c.previousAttach;
}
function I(e, {
  children: o,
  key: a,
  ref: s,
  ...c
}, {
  children: m,
  key: g,
  ref: d,
  ...C
} = {}, b = !1) {
  const t = e.__r3f, r = Object.entries(c), f = [];
  if (b) {
    const n = Object.keys(C);
    for (let _ = 0; _ < n.length; _++)
      c.hasOwnProperty(n[_]) || r.unshift([n[_], L + "remove"]);
  }
  r.forEach(([n, _]) => {
    var l;
    if ((l = e.__r3f) != null && l.primitive && n === "object" || h.equ(_, C[n])) return;
    if (/^on(Pointer|Click|DoubleClick|ContextMenu|Wheel)/.test(n)) return f.push([n, _, !0, []]);
    let u = [];
    n.includes("-") && (u = n.split("-")), f.push([n, _, !1, u]);
    for (const p in c) {
      const v = c[p];
      p.startsWith(`${n}-`) && f.push([p, v, !1, p.split("-")]);
    }
  });
  const i = {
    ...c
  };
  return t != null && t.memoizedProps && t != null && t.memoizedProps.args && (i.args = t.memoizedProps.args), t != null && t.memoizedProps && t != null && t.memoizedProps.attach && (i.attach = t.memoizedProps.attach), {
    memoized: i,
    changes: f
  };
}
function O(e, o) {
  var a;
  const s = e.__r3f, c = s == null ? void 0 : s.root, m = c == null || c.getState == null ? void 0 : c.getState(), {
    memoized: g,
    changes: d
  } = ee(o) ? o : I(e, o), C = s == null ? void 0 : s.eventCount;
  e.__r3f && (e.__r3f.memoizedProps = g);
  for (let f = 0; f < d.length; f++) {
    let [i, n, _, l] = d[f];
    if (T(e)) {
      const y = "srgb", S = "srgb-linear";
      i === "encoding" ? (i = "colorSpace", n = n === 3001 ? y : S) : i === "outputEncoding" && (i = "outputColorSpace", n = n === 3001 ? y : S);
    }
    let u = e, p = u[i];
    if (l.length && (p = l.reduce((v, y) => v[y], e), !(p && p.set))) {
      const [v, ...y] = l.reverse();
      u = y.reverse().reduce((S, A) => S[A], e), i = v;
    }
    if (n === L + "remove")
      if (u.constructor) {
        let v = F.get(u.constructor);
        v || (v = new u.constructor(), F.set(u.constructor, v)), n = v[i];
      } else
        n = 0;
    if (_ && s)
      n ? s.handlers[i] = n : delete s.handlers[i], s.eventCount = Object.keys(s.handlers).length;
    else if (p && p.set && (p.copy || p instanceof D)) {
      if (Array.isArray(n))
        p.fromArray ? p.fromArray(n) : p.set(...n);
      else if (p.copy && n && n.constructor && // Some environments may break strict identity checks by duplicating versions of three.js.
      // Loosen to unminified names, ignoring descendents.
      // https://github.com/pmndrs/react-three-fiber/issues/2856
      // TODO: fix upstream and remove in v9
      p.constructor === n.constructor)
        p.copy(n);
      else if (n !== void 0) {
        var b;
        const v = (b = p) == null ? void 0 : b.isColor;
        !v && p.setScalar ? p.setScalar(n) : p instanceof D && n instanceof D ? p.mask = n.mask : p.set(n), !Q() && m && !m.linear && v && p.convertSRGBToLinear();
      }
    } else {
      var t;
      if (u[i] = n, (t = u[i]) != null && t.isTexture && // sRGB textures must be RGBA8 since r137 https://github.com/mrdoob/three.js/pull/23129
      u[i].format === K && u[i].type === V && m) {
        const v = u[i];
        T(v) && T(m.gl) ? v.colorSpace = m.gl.outputColorSpace : v.encoding = m.gl.outputEncoding;
      }
    }
    E(e);
  }
  if (s && s.parent && e.raycast && C !== s.eventCount) {
    const f = R(e).getState().internal, i = f.interaction.indexOf(e);
    i > -1 && f.interaction.splice(i, 1), s.eventCount && f.interaction.push(e);
  }
  return !(d.length === 1 && d[0][0] === "onUpdate") && d.length && (a = e.__r3f) != null && a.parent && k(e), e;
}
function E(e) {
  var o, a;
  const s = (o = e.__r3f) == null || (a = o.root) == null || a.getState == null ? void 0 : a.getState();
  s && s.internal.frames === 0 && s.invalidate();
}
function k(e) {
  e.onUpdate == null || e.onUpdate(e);
}
function te() {
  var e;
  const o = typeof self < "u" && self || typeof window < "u" && window;
  if (!o) return P.DefaultEventPriority;
  switch ((e = o.event) == null ? void 0 : e.type) {
    case "click":
    case "contextmenu":
    case "dblclick":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
      return P.DiscreteEventPriority;
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "pointerenter":
    case "pointerleave":
    case "wheel":
      return P.ContinuousEventPriority;
    default:
      return P.DefaultEventPriority;
  }
}
function re(e, o, a, s) {
  const c = a.get(o);
  c && (a.delete(o), a.size === 0 && (e.delete(s), c.target.releasePointerCapture(s)));
}
function oe(e, o) {
  const {
    internal: a
  } = e.getState();
  a.interaction = a.interaction.filter((s) => s !== o), a.initialHits = a.initialHits.filter((s) => s !== o), a.hovered.forEach((s, c) => {
    (s.eventObject === o || s.object === o) && a.hovered.delete(c);
  }), a.capturedMap.forEach((s, c) => {
    re(a.capturedMap, o, s, c);
  });
}
const ne = /* @__PURE__ */ w.createContext(null);
function ie() {
  const e = w.useContext(ne);
  if (!e) throw new Error("R3F: Hooks can only be used within the Canvas component!");
  return e;
}
function ue(e, o = 0) {
  const a = ie(), s = a.getState().internal.subscribe, c = Y(e);
  return H(() => s(c, o, a), [o, s, a]), null;
}
const se = /* @__PURE__ */ new Map(), {
  reconciler: ae
} = J(se, te);
ae.injectIntoDevTools({
  bundleType: 0,
  rendererPackageName: "@react-three/fiber",
  version: w.version
});
export {
  ue as u
};
