# My Portfolio 2026

![HTML](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-663399?style=for-the-badge&logo=css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg?style=for-the-badge)

> **Personal portfolio** — static, zero-dependency, no build step. One HTML file, one stylesheet, one script.

**Live:** https://orange-05.github.io/My_Portfolio26/

---

## What this is

A single-page portfolio for **Karthikeyan K** — data science, ML systems, applied AI. Six sections: hero, selected work, experience, capabilities, credentials, contact.

The site is deliberately boring to deploy and boring to break:

- **No frameworks, no CDN, no build step.** The previous version loaded React and Babel from CDNs and rendered a blank page when either failed to arrive. This one cannot fail that way.
- **Content is in the HTML.** All copy is real markup — crawlable, printable, readable with JavaScript disabled.
- **Animations are opt-in.** Scroll reveals only activate after JS confirms it is running (`html.js` gate), so a script error degrades to a fully visible page instead of an empty one.

---

## Files

```text
My_Portfolio26/
├── index.html                              # Entire page: markup + metadata
├── favicon.svg                             # Inline SVG mark
├── assets/
│   ├── css/main.css                        # Design tokens → layout → components → responsive → print
│   ├── js/main.js                          # Theme, drawer, reveal, scroll-spy, copy
│   └── resume/Karthikeyan_K_Resume.pdf     # Downloadable résumé
├── .legacy-index.html                      # Previous React build, kept for reference
├── LICENSE                                 # GPL-3.0
└── README.md
```

`.legacy-index.html` is not linked from the site and can be deleted.

---

## Run it locally

No install step. Either:

```bash
# Any static server works
python -m http.server 8000
# → http://localhost:8000
```

…or just open `index.html` directly. Everything works from `file://` except the résumé download, which some browsers restrict for local files — hence the server.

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
- A dedicated print stylesheet: white background, chrome hidden, links expanded

Verified by driving headless Chrome over the DevTools Protocol at **320 / 390 / 768 / 1440 px** — zero horizontal overflow at every width, zero console errors, zero failed requests.

---

## Deployment

GitHub Pages, branch `main`, root folder. Pushing to `main` is the entire deploy:

```bash
git add -A && git commit -m "..." && git push
```

No Actions workflow, no artifact upload — Pages serves the files as they sit in the repo.

---

## Using this as a template

You are welcome to. GPL-3.0 means derivative works stay open source — see [LICENSE](LICENSE). Replace the copy in `index.html`, the résumé PDF, and the tokens in `main.css`; the layout will hold.

---

## Author

**Karthikeyan K** — BCA Data Analytics → MSc Data Science, Bengaluru

- GitHub: [@orange-05](https://github.com/orange-05)
- LinkedIn: [karthikeyan-k](https://www.linkedin.com/in/karthikeyan-k-87050a290/)
- Email: karthikeyankkarthik7@gmail.com
