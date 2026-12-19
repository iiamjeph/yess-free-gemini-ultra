# yess-free-gemini-ultra

A mobile-first static drop page for **Jeph** (`@iiamjeph`) that unlocks the Free Gemini Ultra / Google One AI Student offer.

Visitors complete two steps, then open:

[https://one.google.com/ai-student?g1_landing_page=75](https://one.google.com/ai-student?g1_landing_page=75)

## Flow

1. Paste any `@iiamjeph` X post link.
2. Follow [Jeph on X](https://x.com/intent/follow?screen_name=iiamjeph) and return to the page.
3. Open the Free Gemini Ultra link.

Progress is saved in `localStorage` so a refresh or an app switch does not reset the drop.

## Run locally

No build step is required.

```bash
python3 -m http.server 4173
```

Then open [http://localhost:4173](http://localhost:4173).

## Files

- `index.html` — page structure
- `styles.css` — iPhone frosted-mirror UI
- `app.js` — validation, follow timer, language switcher, unlock flow
- `assets/jeph.jpg` — Jeph profile photo

## Deploy

`.github/workflows/pages.yml` publishes the static root to GitHub Pages on push to `main`.
