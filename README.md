# Happy Birthday, Nehal ❤️

A birthday page with a clearer eye portrait, a personal wish, falling flowers/petals/stars, and colorful fireworks with confetti. The portrait uses repeating words of love, care, and admiration: **love, care, admire, adore, cherish, affection, tenderness, devotion, trust, respect, warmth, forever, beloved, together**.

**Live page:** https://mohitsingi1520.github.io/nehal/

The portrait is rendered entirely from love-word letters and their glow, with stronger color and contrast for clearer features. Both eye regions receive a gentle shadow lift, higher letter opacity, and a minimum color brightness so the pupils retain detail rather than disappearing into black. The reference photo is sampled on a hidden canvas to choose the letters' colors and positions. Word drawing is clipped to the portrait; empty space contains decorative flowers and stars instead of floating word rows.

The greeting reads **Happy Birthday, Nehal ❤️**, followed by a warm birthday wish. Fireworks launch automatically. Tap the page or press **Make a wish** for more colorful bursts and confetti. The eyes retain their gentle blink/gaze effects and cursor ripples.

The page fits portrait phones, desktop screens, and landscape phones. The portrait sits between the birthday greeting and the wish. Reduced motion makes the portrait and decorative sky still, disables fireworks, and preserves the wish button's text feedback.

## Files

- `assets/portrait.jpg`: the prepared 450 × 229 eye close-up from the supplied original photo.
- `portrait.js`: photo path, love-word vocabulary, calibrated eyes, brightness, and birthday wish.
- `animated-ascii.js`: word-only portrait rendering, reveal, blinking, gaze, glow, and ripples.
- `celebration.js`: falling stars/flowers/petals, bounded fireworks/confetti, and wish interaction.
- `index.html` and `style.css`: birthday greeting and responsive layout in rose and gold.
- `.github/workflows/pages.yml`: deployment to GitHub Pages when `main` changes.

To preview locally, run `python -m http.server 8000` in this folder and open http://localhost:8000. The photo is read through Canvas, so use an HTTP server rather than a file URL.

To update the portrait, replace the photo and adjust the normalized eye coordinates in `portrait.js`. Edit the `words` array there to customize the vocabulary. Commit and push to `main` to deploy. GitHub Pages must use **GitHub Actions** as its publishing source.

## Validation

Checked in Chrome: no image pixels or solid photo/eyelid fills painted into the visible portrait, birthday greeting/name, love-word rendering, transparent portrait canvas outside the letters, colorful celebration pixels and wish feedback, keyboard activation, 390px and 375px phones, landscape phone layout, reduced-motion still rendering, and no JavaScript exceptions.

Visual direction: a birthday night in rose and gold, with the personal eye portrait as the central element. Palatino/Georgia display type, a dark plum background, warm birthday lettering, and small vector flowers/stars. Design feasibility score: 15. Effects use bounded particle counts, pause in hidden tabs, and respect reduced motion.

## Credits and license

Adapted from [pranjal-samaiya/animated-ASCII-portrait](https://github.com/pranjal-samaiya/animated-ASCII-portrait), which credits [aiwithaarzoo/animated-ASCII-portrait](https://github.com/aiwithaarzoo/animated-ASCII-portrait) as the original project. MIT licensed; the original copyright and permission notice are retained in `LICENSE`.
