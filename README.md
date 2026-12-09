# A Living Portrait

A dedicated, full-screen animated ASCII portrait using the supplied eye close-up. It opens directly into the portrait: no upload interface, settings panel, or export controls.

**Live page:** https://mohitsingi1520.github.io/living-ascii-portrait/

The eyes blink and follow the cursor. Clicking or tapping creates a ripple. The portrait reveals from the center, with subtle camera movement, glowing characters, and a drifting ASCII backdrop. The supplied photo is framed around both eyes, with their positions calibrated in `portrait.js`.

The page fits desktop and mobile screens and keeps both eyes visible. With reduced motion enabled in system settings, it renders a still portrait.

## Files

- `assets/portrait.jpg`: the prepared portrait photo.
- `portrait.js`: fixed photo path, calibrated eye regions, and optional name/message.
- `animated-ascii.js`: Canvas rendering, tone conversion, reveal, blinking, gaze, glow, and ripples.
- `index.html` and `style.css`: full-screen page and optional dedication.
- `.github/workflows/pages.yml`: deployment to GitHub Pages when `main` changes.

To preview locally, run `python -m http.server 8000` in this folder and open http://localhost:8000. The photo is read through Canvas, so use an HTTP server rather than a file URL.

To update the portrait, replace the photo and adjust the normalized eye coordinates in `portrait.js`. Commit and push to `main` to deploy. GitHub Pages must use **GitHub Actions** as its publishing source.

## Validation

Checked with the actual photo in Chrome: portrait loading, full-screen rendering, calibrated eye regions, cursor/click animation, absence of editing controls, both eyes visible at a 390px mobile width, reduced-motion still rendering, and no JavaScript exceptions.

## Credits and license

Adapted from [pranjal-samaiya/animated-ASCII-portrait](https://github.com/pranjal-samaiya/animated-ASCII-portrait), which credits [aiwithaarzoo/animated-ASCII-portrait](https://github.com/aiwithaarzoo/animated-ASCII-portrait) as the original project. MIT licensed; the original copyright and permission notice are retained in `LICENSE`.
