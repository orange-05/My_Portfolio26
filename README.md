# My Portfolio 2026

![HTML](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-000?style=for-the-badge&logo=three.js&logoColor=white)
![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg?style=for-the-badge)

> **Personal portfolio** — a static page with an optional Three.js island (React Three Fiber + Drei), built with Vite and deployed by GitHub Actions. *The island is currently paused at the request of the site owner; see below.*

**Live:** https://orange-05.github.io/My_Portfolio26/

---

## What this is

A single-page portfolio for **Karthikeyan K** — data science, ML systems, applied AI. Six sections: hero, selected work, experience, capabilities, credentials, contact.

The page itself is deliberately boring to deploy and boring to break: every word is plain HTML, readable with JavaScript disabled, and printable. The 3D layer is a progressive enhancement — a separate, lazily-imported bundle that can fail, or be absent on low-end devices, without changing what the site says.

- **Content is in the HTML.** All copy is real markup — crawlable, printable, readable with JavaScript disabled.
- **The 3D island is optional.** It is a separate dynamic chunk (three.js / R3F / Drei / GSAP) fetched after the page is idle, at a device-appropriate quality tier, and it mounts only when WebGL is available and motion is allowed. If the chunk fails to load, WebGL is missing, or the user prefers reduced motion, nothing renders and the page is exactly as before.
- **No post-processing or bloom.** Depth comes from lighting, scale and overlap, not effects.
- **Animations are opt-in.** Scroll reveals only activate after JS confirms it is running (`html.js` gate), so a script error degrades to a fully visible page instead of an empty one.

---

## The 3D island

A single hero scene, built to communicate analytical work rather than decorate:

| Component | What it is |
|---|---|
| Data network | The primary hero: an instanced point-and-edge graph. Node positions come from a seeded sample of a bimodal distribution, smoothed with a Gaussian kernel, and split at the valley between modes into a main population and an outlier cluster. The reported means are computed from that sample, not typed. |
| Hero object | A low-poly icosahedron ("data prism") with damped pointer response — an instrument, not a decoration. |
| Background | The same canvas sits behind the hero at low opacity; it never blocks links or text. |

Technical constraints it is held to:

- **Instanced geometry** for nodes and edges (two draw calls for the whole graph), no textures, no post-processing, no bloom.
- **Lazy-loaded**: the entry is tiny; three.js/R3F/Drei load as separate chunks after the page is idle.
- **Device-aware quality** (`src/scene/quality.js`): `low` (software renderer / very low memory) renders no scene at all; `medium` (phones, modest laptops) gets a lighter graph; `high` gets the full count. Pixel ratio and frame-loop behaviour follow the tier.
- **Correct disposal**: R3F disposes geometries, materials and textures on unmount; there is no manual teardown.
- **Graceful degradation**: a failed chunk is caught by an error boundary that renders nothing, leaving the static page intact. Reduced motion and no-WebGL skip the scene entirely.

---

## Files

```text
My_Portfolio26/
├── public/                          # the page, copied verbatim to dist/
│   ├── index.html                   # all content: markup + metadata
│   ├── favicon.svg
│   └── assets/
│       ├── css/{main,motion,theme}.css
│       ├── js/{main,motion,theme}.js
│       └── resume/Karthikeyan_K_Resume.pdf
├── src/
│   ├── main.jsx                     # entry: quality tiers, lazy scene, fallbacks, error boundary
│   └── scene/
│       ├── HeroScene.jsx            # composes the network + the hero object
│       ├── DataNetwork.jsx          # instanced graph, seeded data, pointer parallax
│       ├── HeroObject.jsx           # low-poly icosahedron, damped pointer response
│       └── quality.js               # device tiers + per-tier budgets
├── .github/workflows/deploy.yml     # build → publish dist/ to gh-pages
├── package.json / vite.config.js    # Vite + React + R3F + drei + gsap
├── LICENSE
└── README.md
```

`node_modules/` and `dist/` are gitignored build output. `.legacy-index.html` is not linked from the site and can be deleted.

---

## Run it locally

The static page needs no install — any static server works:

```bash
# serve the page source
python -m http.server 8000 --directory public
# → http://localhost:8000
```

To develop or rebuild the 3D island:

```bash
npm install
npm run dev      # Vite dev server with the island mounted
npm run build    # production build → dist/
npm run preview  # preview the production build
```

The built site (`dist/`) is what GitHub Pages serves.

---

## Design system

All visual decisions live in custom properties at the top of `assets/css/main.css`. Change them there; nothing is hard-coded downstream.

```css
:root {
  --bg:      #0b0b0c;   /* page */
  --ink:     #f2f0ec;   /* primary text */
  --accent:  #ff7a2f;   /* rules, labels, primary action */
}

:root[data-theme="light"] {
  --bg:      #f4f1ea;
  --ink:     #14130f;
  --accent:  #a63f08;
}
```

- **Type** — Archivo (display), Inter (body), a mono face for labels and data.
- **Themes** — dark by default, light on toggle. The choice persists in `localStorage` under `kk-theme` and is applied before first paint, so there is no flash.
- **Contrast** — every text style is measured against its actual background in both themes; the lowest ratio is 4.88:1 (WCAG AA needs 4.5:1).

---

## Behaviour

`assets/js/main.js` is ~7 KB and does five things, each isolated:

| Feature | Notes |
|---|---|
| Theme toggle | Writes `kk-theme`, respects `prefers-color-scheme` on first visit |
| Mobile drawer | Focus-trapped, closes on nav click and `Escape` |
| Scroll reveal | Gated behind `html.js`; disabled under `prefers-reduced-motion` |
| Scroll spy | Highlights the current section in the nav |
| Copy email | Clipboard API, with an `execCommand` fallback and a visible "Select" state if both are refused |

Every one of these is an enhancement. Turn JavaScript off and the page still reads, navigates, and prints.

---

## Accessibility & print

- One `<h1>`, no skipped heading levels, `<html lang="en">`
- Icon-only buttons carry `aria-label`; all external links have `rel="noopener"`
- Visible focus rings, keyboard-operable disclosure widgets (`<details>`)
- The 3D canvas is `aria-hidden` and `pointer-events: none`; it sits behind content and never intercepts interaction
- A dedicated print stylesheet: white background, chrome hidden, links expanded

Verified by driving headless Chrome over the DevTools Protocol at multiple widths — zero horizontal overflow, zero console errors, zero failed requests — and by confirming the island mounts with WebGL, does not mount under `prefers-reduced-motion`, and leaves the full static page intact when a lazy chunk fails.

---

## Deployment

GitHub Actions builds the site and publishes `dist/` to the `gh-pages` branch, which Pages serves. Set **Settings → Pages → Source** to branch `gh-pages`, folder `/` (one-time; already configured on this repo). Pushing to `main`, or running the workflow manually, deploys:

```bash
git push origin main     # triggers .github/workflows/deploy.yml
```

`main` is the development source (the page lives in `public/`, the island in `src/`); `gh-pages` is the built artifact that Pages serves. Do not point Pages at `main` — the source tree no longer has a root `index.html`.

---

## Using this as a template

You are welcome to. GPL-3.0 means derivative works stay open source — see [LICENSE](LICENSE). Replace the copy in `public/index.html`, the résumé PDF, and the tokens in `public/assets/css/main.css`; the layout will hold. The island lives in `src/scene/` and is independent of the page markup.

---

## Author

**Karthikeyan K** — BCA Data Analytics → MSc Data Science, Bengaluru

- GitHub: [@orange-05](https://github.com/orange-05)
- LinkedIn: [karthikeyan-k](https://www.linkedin.com/in/karthikeyan-k-87050a290/)
- Email: karthikeyankkarthik7@gmail.com
