# CLAUDE.md

The website for **Pomalo**. The app is `../pomalo`. Vite, React and vite-react-ssg, plain CSS in `src/index.css`.

## The design

One screen: a sun over still water that swells for 4 s and sinks for 6 s, with "breathe in / out". All CSS, no images. Hyper minimal: resist adding sections.

Light and dark follow the system until the visitor presses ◐ (stored as `theme` in `localStorage`; a
script in `index.html` applies it before the first paint). Fonts: Cormorant Garamond and Karla.

## Commands

```bash
source ~/.nvm/nvm.sh && npm ci && npm run build   # the only gate
```

## Rules

- Calm, very little copy.
- Never write a root-relative `/…` path; pages one directory down use `asset(path, depth)`.
- A new page needs an entry in `routes.jsx` twice: `routes` and `PAGES`.
- `src/pages/Privacy.jsx` mirrors `../pomalo/PRIVACY.md`. Change both together.
- Colours in `src/index.css` match the app's `ui/theme/Palette.kt`.

## What is placeholder

The price ($2.99), the copy, the icon, and the terms (an unreviewed draft). The Play link 404s until the
app is listed. There are no app screenshots yet.

## Publishing (not done)

The repo is `Forge-Tech-Code/pomalo-web` on GitHub, and it is **public**. Commit messages carry no
`Co-Authored-By` or session trailers. No domain and no deploy workflow yet. When a domain is chosen:
copy `deploy.yml` from `booknook-dot-lol`, add `public/CNAME`, a sitemap and `404.html`, set `site.url`,
and add an Open Graph image.
