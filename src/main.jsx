import React, { Suspense, lazy, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { Canvas } from "@react-three/fiber";
import { budgetFor, deviceTier, prefersReducedMotion, hasWebGL } from "./scene/quality.js";

const HeroScene = lazy(() => import("./scene/HeroScene.jsx"));

// Hero 3D paused by request: it sat behind the name/role and its motion
// competed with the text. Flip to true to restore it (the M13 rules in
// motion.css then need to be removed/relaxed too).
const SCENE_ENABLED = false;

/**
 * The scene is additive and optional. If it fails for any reason — chunk 404,
 * WebGL lost, a runtime error — the page is still the complete static portfolio,
 * because every word of content is plain HTML and this renders nothing but a
 * canvas behind it.
 */
class SceneBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err) {
    console.warn("[scene] disabled — static page unchanged:", err && err.message);
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * Defer the heavy chunks. The entry is small and loads immediately; three.js
 * and R3F are pulled in only after the page is idle, so first paint is never
 * waiting on an 800 kB module graph. The canvas then fades in rather than
 * popping, which also hides the swap from the composition.
 */
function useSceneReady(enabled) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    let cancelled = false;
    const start = () => {
      if (!cancelled) setReady(true);
    };

    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(start, { timeout: 2200 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback(id);
      };
    }
    const t = window.setTimeout(start, 1400);
    return () => {
      cancelled = true;
      window.clearTimeout(t);
    };
  }, [enabled]);

  return ready;
}

function App({ reduced }) {
  const tier = deviceTier();
  const budget = budgetFor(tier);
  const enabled = budget.render === true && !reduced && hasWebGL();
  const ready = useSceneReady(enabled);

  // R3F disposes geometries, materials and textures on unmount. The root
  // unmounting is the disposal — there is no manual teardown to write.
  if (!enabled || !ready) return null;

  return (
    <div className="scene-root is-live" data-scene="active" aria-hidden="true">
      <SceneBoundary>
        <Suspense fallback={null}>
          <Canvas
            dpr={budget.dpr}
            frameloop={budget.frameloop}
            gl={{
              antialias: budget.antialias,
              alpha: true,          // let the page's own background show through
              stencil: false,
              powerPreference: "high-performance",
            }}
            camera={{ position: [0, 0, 9], fov: 38, near: 0.1, far: 80 }}
          >
            <HeroScene budget={budget} reduced={reduced} />
          </Canvas>
        </Suspense>
      </SceneBoundary>
    </div>
  );
}

// Layout contract for the injected island. Kept here rather than in theme.css so
// the 3D can be removed by deleting one file, leaving the page's own styles
// untouched. .hero needs a containing block; .shell must sit above the canvas.
function injectStyles() {
  if (document.getElementById("scene-styles")) return;
  const style = document.createElement("style");
  style.id = "scene-styles";
  style.textContent = `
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
  `;
  document.head.appendChild(style);
}

const host = document.getElementById("scene-root");
if (host && SCENE_ENABLED) {
  injectStyles();
  createRoot(host).render(<App reduced={prefersReducedMotion()} />);
}
