# Saleem Jibril — Portfolio

Personal portfolio built with Next.js (App Router) and Sass.

## Sections

- **About me** — dark bento-grid "monitor" landing (currently watching, to-dos, toolbox, stats)
- **Projects** — editorial featured-projects layout with oversized display type and rotating "visit live site" badges
- **Say hi** — light minimal contact form (opens a prefilled email) + footer with socials

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Notes

- Fonts: [Inter](https://fonts.google.com/specimen/Inter) (body) and [Anton](https://fonts.google.com/specimen/Anton) (display), loaded via `next/font`.
- Project card images are placeholders from [picsum.photos](https://picsum.photos) — swap them for real screenshots by replacing the `seed` URLs in `app/components/projects.jsx`.
- Content (bio, project links, socials, email) lives directly in the components under `app/components/`.
