import { r as t, a } from "./vendor-DF6paVjy.js";
typeof matchMedia == "function" && matchMedia("(pointer: coarse)").matches;
t.lazy(() => import("./HeroScene-Ckf0VZGn.js"));
class n extends a.Component {
  constructor(e) {
    super(e), this.state = { failed: !1 };
  }
  static getDerivedStateFromError() {
    return { failed: !0 };
  }
  componentDidCatch(e) {
    console.warn("[scene] disabled — static page unchanged:", e && e.message);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}
document.getElementById("scene-root");
