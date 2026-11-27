# Sarmas Hussain — Developer Portfolio

Personal developer portfolio built with Next.js 15, React 19, and TypeScript. Designed in a Swiss editorial layout with high-contrast typography, minimalist grid systems, and smooth interactive animations.

**Live Deployment:** [https://sharmashussain07.github.io/portfolio/](https://sharmashussain07.github.io/portfolio/)

---

## Technical Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, Static HTML Export)
- **Library:** [React 19](https://react.dev/)
- **Language:** TypeScript 5
- **Styling:** Custom CSS with Swiss editorial design principles, responsive 12-column grid, fluid typography (`clamp()`), and CSS custom properties
- **Fonts:** Inter Tight & JetBrains Mono (Google Fonts)
- **Deployment:** GitHub Pages via GitHub Actions

---

## Local Development

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Open in browser at http://localhost:3000 (or http://localhost:3002 if 3000 is occupied)
```

---

## Static Build & GitHub Pages Deployment

To test the GitHub Pages static export locally:

```bash
# Build for GitHub Pages export
GITHUB_PAGES=true npm run build
```

This generates a fully static export in the `out/` directory with:
- `basePath` configured to `/portfolio`
- `public/.nojekyll` included to preserve `_next/` chunk directories
- Unoptimized static images compatible with GitHub Pages hosting

Deployments are automated on every push to the `main` branch via `.github/workflows/deploy.yml`.

---

## Content Configuration

Portfolio data is maintained in [`data/portfolio.ts`](./data/portfolio.ts):
- **Profile:** Name, biography, status, facts, and profile portrait.
- **Projects:** Featured projects (e.g. NISHAAN) and personal projects (BITM-BUS-TRACKER, RedBloom).
- **Technical Skills:** Categorized competencies (Languages, Frontend, AI/ML, Workflow, Tooling).
- **Experience & Education:** BE CSE (AIML) at Ballari Institute of Technology and Management.
- **Achievements:** Future U 1st Place.
- **Social Links:** GitHub, LinkedIn, and email.

---

## License

MIT © [Sarmas Hussain](https://github.com/sharmashussain07)
