# Sarmas Hussain — Portfolio

Next.js 15 + React 19 + TypeScript. No backend, no database.

## Run
```
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Edit content
Everything lives in `data/portfolio.ts`. Empty/null fields are hidden automatically.
- Portrait: put the file in `public/images/profile/` and set `profile.portrait`.
- Resume: put the PDF in `public/resume/` and set `profile.resume` (the button appears only then).
- NISHAAN / projects: add `image`, `bullets`, `role`, `technologies`, `sourceUrl`, `demoUrl`.
- Replace the `Future U` entry with date/organiser/proof once you have them.

## Deploy (Vercel)
Push to GitHub → vercel.com → Add New Project → import repo → Deploy. No env vars needed.
