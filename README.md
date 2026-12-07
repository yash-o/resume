# Yash — portfolio

A single-page developer portfolio inspired by a split **builder / coder** portrait layout.
The site is plain HTML, CSS and JavaScript — no build step, no dependencies, no external CDN.

## Run locally

From this folder:

```bash
python3 -m http.server 4173
```

Open <http://localhost:4173>.

## Preview

![Desktop hero](preview/desktop-hero.png)

![Mobile hero](preview/mobile-hero.png)

A full-page capture is in [`preview/full-page.jpg`](preview/full-page.jpg).

## Structure

```text
index.html              page content
css/style.css           layout, type, colour and responsive rules
js/main.js              menu, scroll reveals, active nav, local clock
assets/fonts/           self-hosted Archivo + DM Mono
assets/img/             split portrait, avatar and project screenshots
assets/yash-resume-2026.pdf
```

The portrait is a custom split treatment built from the supplied front-facing
photograph: the left half is a painted screen-print study, the right half is the
natural, colour-corrected photograph.

## Editing

- Links, phone number, email and résumé path are in `index.html`.
- Project links live on each `.project` block.
- Colours and the type scale are the custom properties at the top of `css/style.css`.
- The hero portrait is `assets/img/yash-split.webp`; replace it with another transparent
  portrait at the same 1400 × 1868 ratio if you want to swap the image.

## Deploy

Drop the folder onto Netlify, Vercel, GitHub Pages or any static host. All paths are relative.
