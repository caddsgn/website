# CAD Design, Inc. — Website

One-page marketing site for **CAD Design, Inc.** (caddsgn.com), a PCB layout & design firm established 1988. Built as a plain static site — no build step, no dependencies — from the design handoff in `Website refresh request/` (excluded from git).

## Files

- `index.html` — the entire site (single page)
- `styles.css` — all styling; design tokens as CSS variables at the top
- `script.js` — footer year, quote-form success panel, mobile menu
- `assets/` — board photo and favicon
- `.nojekyll` — tells GitHub Pages to skip Jekyll processing

## Run locally

Just open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

## Deploy to GitHub Pages

1. Create a GitHub repository and push this folder:
   ```
   git init
   git add .
   git commit -m "CAD Design, Inc. website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. On GitHub: **Settings → Pages → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
3. The site goes live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

To use the custom domain (caddsgn.com): in **Settings → Pages → Custom domain**, enter the domain, then point the domain's DNS at GitHub Pages (a `CNAME` record for `www`, and/or `A` records `185.199.108.153`–`185.199.111.153` for the apex). GitHub creates a `CNAME` file in the repo automatically.

## TODO: wire the quote form to a real backend

The form currently shows the success panel without sending anything (per the prototype). The easiest fix for a static GitHub Pages site is [Formspree](https://formspree.io) (free tier is fine for a small firm):

1. Create a Formspree form and copy its endpoint (`https://formspree.io/f/XXXXXXXX`).
2. In `index.html`, add to the form tag:
   `<form id="quote-form" action="https://formspree.io/f/XXXXXXXX" method="POST">`
3. In `script.js`, replace the submit handler body with a `fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })` call and show the success panel when it resolves.

Alternatives: Netlify Forms (requires hosting on Netlify instead), Basin, or Google Forms.
