# landing/

The landing page code lives here.

## How it gets populated
Generate the page using the brief in `../docs/landing-page-prompt.md` (v0 / Lovable / Bolt / Framer AI), then drop the exported project into this folder.

## Railway deploy notes
- **If the generated project is Next.js / Node:** Railway auto-detects and builds it. No extra config.
- **If it's a plain static `index.html`:** add this `package.json` in `landing/` so Railway serves it:

```json
{
  "name": "carefile-landing",
  "version": "1.0.0",
  "scripts": {
    "start": "serve . -l ${PORT:-3000}"
  },
  "dependencies": { "serve": "^14.2.4" }
}
```

> Do **not** add `-s`/`--single` to the serve command. That is single-page-app mode: it
> rewrites every path to `index.html`, which silently makes `privacy.html` unreachable.

Then in Railway: New Project → Deploy from GitHub repo → select this repo → set the **root directory** to `landing/` if the repo root isn't the app.

## Lead capture
Wire the form using `../docs/lead-capture.md`. The recommended path (Google Apps Script → Google Sheet) needs **no new product signup** and lands leads directly in your tracker sheet.
