# Putting this portfolio on YOUR own link — 5-minute guide

Two free options. Option A is the simplest; Option B gives you a code repo you control.

---

## Option A — Netlify (easiest, nicest URL)

1. Go to https://app.netlify.com/signup and create a free account (email or GitHub login).
2. On your computer, unzip **bratati-portfolio-site-root.zip** — you get a folder of files.
3. In Netlify, choose **"Add new site" → "Deploy manually"** and drag that whole folder in.
4. Done — you get a live link like `https://something.netlify.app`.
   Rename it under **Site settings → Change site name** (e.g. `bratati-mukherjee.netlify.app`).

To update the site later: rebuild (see "Updating content" below) and drag the new folder in again.

---

## Option B — GitHub Pages (your own GitHub account)

1. Create a free account at https://github.com/signup (skip if you have one).
2. Create a new **public** repository named exactly: `bratati-portfolio`
   (the name matters — the site's internal links assume it).
3. On a computer with the source code folder (`bratati-portfolio-source.zip`, unzipped):

   ```bash
   cd bratati-portfolio
   npm install
   npm run build
   cd dist
   git init -b gh-pages
   git add -A
   git commit -m "Deploy"
   git push -f https://github.com/YOUR-USERNAME/bratati-portfolio.git gh-pages
   ```

4. In the repo on github.com: **Settings → Pages → Source: deploy from branch → `gh-pages` / root → Save.**
5. Your site goes live at: `https://YOUR-USERNAME.github.io/bratati-portfolio/`

(Alternative: ask for the existing repo to be **transferred** to your GitHub account —
then you only accept the transfer email and re-enable Pages. No uploading needed.)

---

## Updating content

- All text, metrics, links and case studies: edit `src/data/content.ts`
- Replace the CV: overwrite `public/cv/Bratati-Mukherjee-CV.pdf` (same filename)
- Photos/certificates: `public/assets/`

Then rebuild:

```bash
npm run build                      # for GitHub Pages (Option B)
PORTFOLIO_BASE=/ npm run build     # for Netlify/root-domain hosting (Option A)
```

and redeploy using the same steps as above.

---

## Custom domain (optional, later)

Both Netlify and GitHub Pages let you attach a domain like `bratatimukherjee.com`
(bought separately, ~$10/year) in their settings. If you do that on GitHub Pages,
rebuild with `PORTFOLIO_BASE=/ npm run build` first.
