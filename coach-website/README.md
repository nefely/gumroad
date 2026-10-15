# Stillwater — Coach & Therapist Website Template

A warm, calming one-page website for life coaches, counsellors, therapists and consultants. Instead of just talking about calm, the site lets visitors feel it: they can take a guided breath in the hero, watch the page drift from dawn to dusk as they scroll, and book a call by writing a short letter.

Pure HTML, CSS and JavaScript: no frameworks, no build step, nothing to install. Host it on any static host (Netlify, Vercel, GitHub Pages, Cloudflare Pages).

## What's inside

- **Breathing hero.** Visitors tap the orb for a one-minute 4·4·6 breathing exercise.
- **A day in one scroll.** The background shifts gently from dawn to night as visitors move through the page.
- **Floating thoughts.** Visitors catch the worries that feel familiar, and the site suggests which service fits best.
- **About** with an organic, slowly morphing photo frame, a handwritten note and your signature.
- **Approach path.** A winding line draws itself as visitors scroll through your four steps.
- **Services as tides.** Three panels expand on hover or tap, with a single-session / package price toggle.
- **Client stories** pinned to a board like handwritten notes.
- **FAQ** accordion.
- **Booking letter.** A fill-in-the-blanks letter ("Dear Clara, my name is ___…") with a list of upcoming weekdays. It opens the visitor's email app with everything filled in, so no server is needed.
- Crisis-line notice in the footer, which most counselling sites need.
- Fully responsive, keyboard accessible, and respects the "reduce motion" system setting.

## Files

```
index.html   — all markup and content
style.css    — styles; colors, fonts and section tones are at the top of the file
script.js    — interactivity (breathing, tones, thoughts, path, tides, pricing, letter)
```

## Getting started

Open `index.html` in any modern browser.

## Customization

1. **Name and copy.** Replace "Stillwater" and "Clara Bennett", headings, bio, credentials, steps, FAQ and stories in `index.html`. Also update "Dear Clara" in `index.html` and in the email text in `script.js`.
2. **Photos.** Replace the `images.unsplash.com/...` links with your own files, e.g. `images/portrait.jpg`.
3. **Services and prices.** Edit each `.tide` block in `index.html`. Prices live in `data-single` and `data-package` on `.amount` and `.per`. Change a panel's color with its `--tide` style.
4. **Thought bubbles.** Each bubble has a `data-service` (`clarity`, `calm` or `together`) that decides which service it suggests. Move a bubble with `--x` and `--y`, and change its float speed with `--d`. On phones the bubbles stack, and their left/right offsets are set by the `.thought:nth-child(...)` rules in the mobile section of `style.css`. Service names live in the `SERVICES` object in `script.js`.
5. **Section tones.** Each section has a `data-tone` (`dawn`, `day`, `sand`, `sage`, `mist`, `dusk`, `night`). Edit the colors under `body[data-tone=...]` at the top of `style.css`.
6. **Fonts.** Swap the Google Fonts link in `index.html` and the `--serif`, `--sans`, `--hand` variables.
7. **Contact.** Replace `hello@stillwater.coach`, the phone number and the address in `index.html`, and the email in `script.js`. To receive requests without email, connect Formspree or Netlify Forms.
8. **Crisis notice.** Update the helpline in the footer for your country.

## Demo images

The demo photos are loaded from Unsplash and are included for preview purposes only. Replace them with your own photos before publishing your site.
