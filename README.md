````markdown
# Mission Led by Love Services — Website

This repository contains a small, responsive website for Mission Led by Love Services. The purpose is to showcase services and collect quote requests that can fund nonprofit initiatives.

Included files:
- `index.html` — semantic HTML with accessible form
- `styles.css` — mobile-first styles
- `script.js` — client-side form handling (POST to endpoint or mailto fallback)

Quick start
1. Copy files into the repository root (or the directory served by GitHub Pages).
2. Edit contact details in `index.html` if needed.
3. Configure form handling:
   - Option A — GitHub Pages + serverless: create a serverless endpoint (Netlify Functions, Vercel Serverless) and set `ENDPOINT` in `script.js`.
   - Option B — Netlify Forms: add `data-netlify="true"` to the `<form>` and deploy to Netlify (no JS required).
   - Option C — Formspree: use your Formspree endpoint URL in `ENDPOINT`.
   - Option D — Mailto fallback (default): script opens user's email client to send request to `MLS1499103@gmail.com`.

Deploy to GitHub Pages
1. Commit files to a branch (e.g., `main`).
2. In repository Settings → Pages, set source to branch `main` and folder `/ (root)`.
3. Save; your site will publish at `https://<your-username>.github.io/<repo>/` within minutes.

Accessibility & SEO notes
- Forms have labels and required attributes.
- Page includes description meta tag and uses semantic tags for better structure.
- Consider adding structured data (JSON-LD) for LocalBusiness if you want richer search results.

Next steps I can do for you
- Push these files into the repository and create a commit/branch.
- Wire up a Netlify Form or Formspree endpoint and configure the site to submit to it.
- Add a simple backend (serverless function) to store requests in a Google Sheet, Airtable, or send SMS notifications.

Tell me which of the above you want me to do next and provide the repository owner/branch if you want me to commit the files.
````
