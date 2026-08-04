# Practical 5 — Static site (Deployment-ready)

This folder contains a static website (HTML/CSS/JS) ready to be pushed to GitHub and deployed on Vercel.

Quick notes
- Entry file: `index.html` (ensure this exists at the project root)
- This repo is a plain static site — no build step required.

Deploy to GitHub
1. Create a new repository on GitHub.
2. From the project root, run:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

Deploy to Vercel
Option A — Connect GitHub repo (recommended):
- Go to vercel.com, import project -> select the GitHub repository -> Deploy.

Option B — Use the Vercel CLI:

```bash
npm i -g vercel
vercel login
vercel --prod
```

Notes
- A `vercel.json` config is included to ensure a static deployment and SPA fallback.
- Add any environment files to `.gitignore` before committing.
