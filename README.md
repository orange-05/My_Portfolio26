# My Portfolio 2026

![HTML](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![License: GPL-3.0](https://img.shields.io/badge/License-GPL--3.0-blue.svg?style=for-the-badge)
![Last Commit](https://img.shields.io/github/last-commit/orange-05/My_Portfolio26?style=for-the-badge)
![Repo Size](https://img.shields.io/github/repo-size/orange-05/My_Portfolio26?style=for-the-badge)

> **Personal portfolio web app** â€” A clean, responsive showcase of projects, skills, and experience built with vanilla HTML/CSS/JS.

---

## ðŸŒŸ Overview

**My_Portfolio26** is a lightweight, single-page portfolio website designed to present my work as a developer. No frameworks, no build steps â€” just clean, semantic HTML5 with modern CSS and vanilla JavaScript. Deployed on GitHub Pages.

**Live Demo:** https://orange-05.github.io/My_Portfolio26/

---

## âœ¨ Features

- **Responsive Design** â€” Mobile-first, works on all screen sizes
- **Semantic HTML5** â€” Accessible, SEO-friendly markup
- **Smooth Animations** â€” CSS transitions + IntersectionObserver scroll effects
- **Project Showcase** â€” Filterable project cards with tech tags
- **Contact Form** â€” Formspree/Netlify Forms integration ready
- **Dark Mode** â€” System preference detection + manual toggle
- **Performance Optimized** â€” No dependencies, <50KB total

---

## ðŸ›  Tech Stack

| Layer | Technology |
|-------|------------|
| **Markup** | HTML5 (semantic) |
| **Styling** | CSS3 (Custom Properties, Grid, Flexbox) |
| **Scripting** | Vanilla ES6+ (modules) |
| **Deployment** | GitHub Pages |
| **License** | GPL-3.0 |

---

## ðŸ“ Project Structure

```text
My_Portfolio26/
â”œâ”€â”€ index.html          # Main entry point
â”œâ”€â”€ assets/
â”‚   â”œâ”€â”€ css/
â”‚   â”‚   â”œâ”€â”€ main.css    # Core styles
â”‚   â”‚   â”œâ”€â”€ components.css  # Reusable components
â”‚   â”‚   â””â”€â”€ themes.css  # Dark/light mode
â”‚   â”œâ”€â”€ js/
â”‚   â”‚   â”œâ”€â”€ main.js     # App initialization
â”‚   â”‚   â”œâ”€â”€ navigation.js   # Smooth scroll, mobile menu
â”‚   â”‚   â”œâ”€â”€ projects.js     # Project filtering/rendering
â”‚   â”‚   â””â”€â”€ theme.js        # Dark mode toggle
â”‚   â””â”€â”€ images/         # Optimized WebP/AVIF assets
â”œâ”€â”€ LICENSE             # GPL-3.0
â””â”€â”€ README.md           # This file
```

---

## ðŸš€ Quick Start

### Prerequisites
- Any modern browser
- Optional: VS Code + Live Server extension for local dev

### Local Development

```bash
# Clone the repository
git clone https://github.com/orange-05/My_Portfolio26.git
cd My_Portfolio26

# Option 1: Open directly in browser
open index.html

# Option 2: Serve locally (recommended for routing)
npx serve .
# or
python -m http.server 8000
```

Visit `http://localhost:8000` (or `5500` for Live Server).

---

## ðŸŽ¨ Customization

### Personal Info
Edit `index.html` â€” update:
- Name, title, bio in `<header>`
- Social links in `<footer>`
- Project data in `<section id="projects">`

### Styling
Modify CSS custom properties in `assets/css/main.css`:
```css
:root {
  --color-primary: #2563eb;
  --color-accent: #f59e0b;
  --font-sans: 'Inter', system-ui, sans-serif;
  --spacing-unit: 1rem;
  /* ... more variables */
}
```

### Projects
Projects are defined in `assets/js/projects.js` as an array of objects:
```js
const projects = [
  {
    title: "Project Name",
    description: "Brief description",
    tech: ["HTML", "CSS", "JS"],
    link: "https://github.com/...",
    image: "assets/images/project.webp"
  },
  // ...
];
```

---

## ðŸ“¦ Deployment

### GitHub Pages (Automatic)
1. Push to `main` branch
2. Go to **Settings â†’ Pages**
3. Source: **Deploy from branch â†’ main â†’ / (root)**
4. Your site: `https://orange-05.github.io/My_Portfolio26/`

### Netlify / Vercel
Connect repo â†’ auto-detects static site â†’ deploy.

---

## â™¿ Accessibility

- Semantic landmarks (`<header>`, `<main>`, `<section>`, `<footer>`)
- ARIA labels on interactive elements
- Focus-visible outlines for keyboard navigation
- Color contrast ratios â‰¥ 4.5:1 (WCAG AA)
- Reduced motion support (`prefers-reduced-motion`)

---

## ðŸ¤ Contributing

This is a personal portfolio, but suggestions welcome!

1. Fork the repo
2. Create a feature branch: `git checkout -b feat/amazing-idea`
3. Commit changes: `git commit -m "feat: add amazing idea"`
4. Push: `git push origin feat/amazing-idea`
5. Open a Pull Request

---

## ðŸ“„ License

**GPL-3.0** â€” See [LICENSE](LICENSE) for details.

> This license requires derivative works to be open source. If you use this as a template for your own portfolio, please keep it open source or contact me for alternative licensing.

---

## ðŸ‘¤ Author

**Karthikeyan K** (BCA Analytics)
- GitHub: [@orange-05](https://github.com/orange-05)
- Location: Bengaluru, India
- "Passionate Developer âœ¨ðŸ˜‰"

---

*Generated with care â€” last updated July 2026*