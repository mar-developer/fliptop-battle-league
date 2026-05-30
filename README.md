# FlipTop — Filipino Rap Battle League Showcase

A gritty, street-styled single-page showcase for **FlipTop**, the first Filipino rap battle
league. Built from a Claude Design handoff and deployed as a static site.

🇵🇭 **Tagalog** is the default site (`index.html`) · 🇬🇧 **English** lives at `en.html` —
flip between them with the **EN / FIL** switch in the nav.

## What's inside

- **Fight-card hero** — a boxing-poster face-off (LOONIE vs TIPSY D) with accolades on each
  fighter's wraps, "WINNER TAKES ALL" billing, and a button that plays the real battle video.
- **The Roster** — a Tekken-style character-select grid of the current Isabuhay field, with a
  featured panel showing each emcee's tier, record, style, and hometown.
- **Legendary Battles** — a grid of marquee battles; click any card to watch the real footage
  inline (embedded from FlipTop's official YouTube channel).
- **Hall of Fame** — the most-watched battle rappers, ranked by all-time views.
- **Seasons timeline** — every Isabuhay champion, 2026 → 2010.
- A maangas **yellow caution-tape** marquee and a live **Tweaks** panel (accent, grain, display font).

All emcee/battle imagery uses YouTube thumbnails (`i.ytimg.com`) from real, verified FlipTop
videos — no broken placeholders.

## Tech

Pure static site, zero build step:

- **React 18** (UMD) + **Babel Standalone** — JSX compiled in the browser
- A custom **`<image-slot>`** web component (drag-and-drop image slots; falls back to an author
  `src` on static hosts)
- Plain **CSS** (`styles.css`) — no framework

## Run locally

Any static file server works (the `<image-slot>` sidecar is fetched relative to the page):

```bash
npx serve .
# or
python -m http.server 8000
```

Then open <http://localhost:3000> (or `:8000`) — `/` serves the Tagalog build.

## Deploy

It's static, so Vercel serves it with no configuration — `index.html` is the root.

## Disclaimer

Fan-made showcase. **FlipTop**, **Isabuhay**, **Dos Por Dos**, and all emcee names are the
property of the FlipTop Battle League and their respective artists. All footage links point to
FlipTop's official YouTube channel. Roster win-loss records are illustrative placeholders.
