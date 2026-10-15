# Halflight — Photographer Portfolio Template

A dark, single-page portfolio with a film-inspired look, made for documentary, portrait, landscape and street photographers. Pure HTML, CSS and JavaScript: no frameworks, no build step, nothing to install. Host it on any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## What's inside

- **Hero** with large editorial typography and an endless film strip that pauses on hover.
- **Index** of photo series. On desktop a preview image follows the cursor; on phones thumbnails are shown inline. Clicking a series opens the archive with the matching filter.
- **Archive** in a masonry grid with category filters, photo counts and EXIF-style captions.
- **Lightbox** for full-screen viewing, with arrow buttons, keyboard and swipe navigation.
- **Statement** whose words light up one by one as you scroll.
- **About** with stats, clients and awards, a three-step **Process**, and a **Contact** form with an inquiry-type picker.
- Film grain, a live studio clock and reveal-on-scroll animations. Fully responsive down to 320px and respects the "reduce motion" system setting.

## Files

```
index.html   — all markup and content
style.css    — styles; colors and fonts are CSS variables at the top of the file
script.js    — interactivity (filters, lightbox, menu, clock, statement, form)
```

## Getting started

Open `index.html` in any modern browser.

## Customization

1. **Name and copy** — replace "Halflight" and "Oren Vale", headings, series descriptions, bio and client list in `index.html`.
2. **Photos** — replace the `images.unsplash.com/...` links with your own files, e.g. `images/01.jpg`. For each archive photo set `data-category` (`portrait`, `landscape` or `street`), `data-caption` and `data-meta`.
3. **New category** — add a `.chip` button with a new `data-filter` and use the same category on your photos. The counter updates automatically.
4. **Colors** — change `--bg`, `--ink` and `--accent` in `:root` in `style.css`.
5. **Fonts** — swap the Google Fonts link in `index.html` and the `--serif`, `--sans`, `--mono` variables.
6. **Contact** — replace `studio@halflight.photo` in `index.html` and `script.js`. The form opens the visitor's email app, so no server is needed. To receive inquiries without email, connect Formspree or Netlify Forms.
7. **Clock** — change the `Europe/Kyiv` time zone in `script.js` and the city name in the header.

## Demo images

The demo photos are loaded from Unsplash and are included for preview purposes only. Replace them with your own work before publishing your site.
