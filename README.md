# Bratati Mukherjee — Portfolio

A single-page interactive portfolio: **Operations · AI Operations · Process Excellence | Content & Workflow Management**.

Built with React 18 + TypeScript + Vite + Tailwind CSS v4 + Framer Motion + Lucide icons.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
```

## Build for production

```bash
npm run build      # outputs static site to dist/
npm run preview    # preview the production build locally
```

## Update content

**All copy, metrics, links and case studies live in one file: `src/data/content.ts`.**
You should rarely need to touch a component to change what the site says.

- `identity` — name, headline, intro, email, phone, LinkedIn, CV path, closing statement
- `heroStats` / `dashboard` — the metrics shown on the homepage and the Operational Intelligence section
- `journey` — the 7-phase professional timeline
- `expertise` — the four expertise categories
- `caseStudies` — the featured case studies (full structure: context, objectives, approach, tools, outcomes, learnings)
- `workflowStages` / `thinkSteps` — Workflow Explorer and "How I Think" content
- `scripts`, `videos`, `trainingPrograms`, `workshops`, `creativeWriting` — the Content Portfolio archive
- `recognitions` — certifications and awards gallery
- `experience` / `education` — the concise experience table

**Assets** live in `public/assets/` (photo, certificates, video thumbnails) and
`public/cv/Bratati-Mukherjee-CV.pdf` (the file served by every "Download CV" button —
replace this file with the latest CV, keeping the same filename).

**Design tokens** (colors, fonts) are in `src/index.css` under `@theme`. No red anywhere, by design.

## Deploy

The build output (`dist/`) is a fully static site. Any static host works:

- **Netlify / Vercel**: connect the repo (or drag-and-drop `dist/`), build command `npm run build`, output directory `dist`.
- **GitHub Pages**: `npm run build`, push `dist/` to a `gh-pages` branch (set `base` in `vite.config.ts` if the site is served from a sub-path).
- **Cloudflare Pages**: build command `npm run build`, output `dist`.

## Information still needed from the owner (flagged during build)

1. **"Bratati Mukherjee 2026.pdf"** (updated CV) was not among the supplied files — the Extended CV is
   currently the downloadable CV. Replace `public/cv/Bratati-Mukherjee-CV.pdf` when ready.
2. **AI Content Expert employer + exact dates** — the Extended CV labels both the YouTuber Labs role and the
   AI role "Phase 6, Jan–Aug 2025". The site currently shows "2025 — Present" with no employer name. Confirm.
3. **Metric discrepancies to confirm**: brief says 25+ AI workflows, Extended CV says 20+ (site uses 25+);
   brief lists 18 writers / 16 video editors / 6 creative specialists mentored, 24M+ YouTube views, 40% review
   efficiency, 60% new-hire readiness, 30% content output, 25% editorial turnaround, 25% CTR, 1,300+ academic
   pieces, 8+ years — these appear in the brief but not in the two supplied PDFs, so only the ones that could be
   anchored to a role were used. Supply the 2026 CV to verify and expand.
4. **Third published video** ("When Detective Realizes Teen Killed Family For Fame", 1.7M+ views) has no link
   in the source PDF — shown without a link. Add `href` in `src/data/content.ts` → `videos` when available.
5. **Google Docs/Sheets/Drive links** (script samples, training programs, workshops) are the ones embedded in
   "My works.pdf" — confirm they are set to public/anyone-with-link, or visitors will hit a permission wall.
6. A **higher-resolution portrait photo** would improve the About strip (current one is 227px, extracted from the PDF).
