# AIbaaz site (Astro)

Local dev: `npm install && npm run dev`. Build: `npm run build` (output `dist/`).
Content lives in `src/content/{news,tools,articles,learn}` as Markdown with frontmatter schemas in `src/content/config.ts`.
CMS: Decap at `/admin/` (GitHub backend; OAuth proxy activation pending).
Deploy: GitHub Pages via `.github/workflows/deploy.yml`.
