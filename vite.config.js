import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// The portfolio is a hand-written static page that Vite must NOT rewrite.
// So the page lives in public/ and is copied verbatim, while Vite compiles
// only the 3D island into a fixed-name entry the page can reference without
// knowing a build hash:
//
//   public/index.html --<script src="scene/main.js">--> dist/scene/main.js
//                                                            |
//                                                            +- dynamic import
//                                                               of the R3F scene
//
// The fixed entry name is the whole trick: chunks stay hashed internally, so
// the HTML never changes between builds and the legacy page is untouched.
export default defineConfig({
  base: "/My_Portfolio26/",
  plugins: [react()],
  // The lib build leaves `process.env.NODE_ENV` intact (React's production/dev
  // branch), which throws "process is not defined" in the browser. Pin it.
  define: {
    "process.env.NODE_ENV": JSON.stringify("production"),
  },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    assetsInlineLimit: 0,
    lib: {
      entry: "src/main.jsx",
      formats: ["es"],
      fileName: () => "scene/main.js",
    },
    rollupOptions: {
      output: {
        entryFileNames: "scene/main.js",
        chunkFileNames: "scene/[name]-[hash].js",
        assetFileNames: "scene/[name]-[hash][extname]",
        manualChunks(id) {
          if (!id.includes("node_modules")) return;
          // three + drei dominate the payload. Splitting them lets the entry
          // fetch React and the renderer in parallel instead of serially.
          if (id.includes("node_modules/three/")) return "three";
          if (id.includes("@react-three")) return "r3f";
          if (id.includes("gsap")) return "gsap";
          return "vendor";
        },
      },
    },
  },
});
