# 🌐 Karthikeyan K — Personal Portfolio

> A single-file, **theme-switchable** personal portfolio website with five built-in visual themes, a glitch effect on the headline, and zero build step — just open `index.html`.

🌐 **Live:** Open `index.html` in any modern browser — no server required

![HTML5](https://img.shields.io/badge/HTML5-Single%20File-E34F26?style=for-the-badge&logo=html5)
![Tailwind CDN](https://img.shields.io/badge/Tailwind-CDN-38B2AC?style=for-the-badge&logo=tailwind-css)
![React 18](https://img.shields.io/badge/React-18%20CDN-61DAFB?style=for-the-badge&logo=react)
![Babel](https://img.shields.io/badge/Babel-Standalone-F9DC3E?style=for-the-badge)
![License](https://img.shields.io/badge/License-GPLv3-blue?style=for-the-badge)

---

## ✨ Highlights

- 🎨 **5 themes** — switch with one click
  - 🟦 **Cybernetic Neon** (default — neon cyan on deep blue)
  - 🟫 **Dark Elegance** (gold / orange-red on black)
  - ⬛ **Standard Monochrome** (pure black & white)
  - 🟧 **Grunge Gray** (electric orange / gold on charcoal)
  - 🟩 **Forest Night** (mint / emerald on deep green)
- 🌀 **Glitch text effect** on the headline (CSS animations)
- 🪟 **Custom scrollbar** per theme
- 💡 **Interactive cards** with hover scale + neon glow
- 📱 **Responsive** — works on mobile, tablet, and desktop
- ⚡ **Zero build step** — React + Tailwind loaded from CDN, JSX compiled in the browser

---

## 🏗️ Architecture

```
My_Portfolio26/
├── index.html         # entire site (HTML + inline CSS + inline JSX)
├── LICENSE            # GPL-3.0
└── README.md
```

The whole site is one `index.html` with:

- **Tailwind** via `<script src="https://cdn.tailwindcss.com">`
- **React 18 UMD** + **ReactDOM UMD** from `unpkg`
- **Babel Standalone** to compile inline JSX
- **CSS custom properties** (`--color-primary-base`, `--bg-base`, …) that the active theme overrides

---

## 🚀 Quick Start

### Just open it

```bash
# clone
git clone https://github.com/orange-05/My_Portfolio26.git
cd My_Portfolio26

# open in browser (any of these works)
start index.html           # Windows
open index.html            # macOS
xdg-open index.html        # Linux
```

No `npm install`, no build, no server. Internet access is required on first load (CDN scripts).

### Or serve it

```bash
python -m http.server 8000
# then visit http://localhost:8000
```

```bash
npx serve .
# then visit http://localhost:3000
```

---

## 🎨 Adding a new theme

1. Add a new class in the `<style>` block, e.g.:

   ```css
   .theme-sunset {
     --color-primary-base:   #FF7E5F;
     --color-secondary-base: #FEB47B;
     --bg-base:    #2D1B2E;
     --bg-card:    #3D2A3E;
     --bg-header:  #4D3A4E;
   }
   ```

2. Add a button in the theme-switcher UI:

   ```jsx
   <button onClick={() => setTheme('sunset')}>🌅 Sunset</button>
   ```

That's it — every component on the page re-themes automatically through the CSS variables.

---

## 🧰 Tech Stack

- **HTML5** + semantic tags
- **Tailwind CSS** (CDN) for utility classes
- **React 18** (UMD) for component-driven UI
- **Babel Standalone** for in-browser JSX
- **Pure CSS animations** for the glitch effect and card glow

---

## 📄 License

[GPL-3.0](LICENSE) — based on the original `My_Portfolio26` distribution. Free to use, modify, and redistribute under the same license.
