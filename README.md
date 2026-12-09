# Happy Birthday, Nehal ❤️

A birthday page with a clearer eye portrait, a personal wish, falling flowers/petals/stars, and colorful fireworks with confetti. The portrait uses repeating words of love, care, and admiration: **love, care, admire, adore, cherish, affection, tenderness, devotion, trust, respect, warmth, forever, beloved, together**.

**Live page:** https://mohitsingi1520.github.io/nehal/

The portrait uses much finer, denser love-word lettering with natural color shading to preserve pupil, eyelid, and eyebrow detail. At normal size the words form the eye image; pinch/zoom in to read the individual love words. The reference photo is sampled on a hidden canvas to choose letter colors. All visible portrait details are painted as letters into cached canvases. Empty space contains decorative flowers and stars instead of floating word rows.

The greeting reads **Happy Birthday, Nehal ❤️**, followed by a warm birthday wish. Fireworks launch automatically. Tap the page or press **Make a wish** for more colorful bursts and confetti. The eyes retain gentle blink/gaze effects and tap feedback. Celebrations stay outside the portrait area to keep the eye details clear.

The page fits portrait phones, desktop screens, and landscape phones. The portrait sits between the birthday greeting and the wish. Reduced motion makes the portrait and decorative sky still, disables fireworks, and preserves the wish button's text feedback.

## Files

- `assets/portrait.jpg`: the prepared 425 × 229 eye close-up from the supplied original photo.
- `portrait.js`: photo path, love-word vocabulary, calibrated eyes, brightness, and birthday wish.
- `animated-ascii.js`: high-resolution word-only letter layers, a quick reveal, blinking, gaze, and gentle tap feedback. Letter layers are cached so the whole portrait does not need to be redrawn character by character every frame.
- `celebration.js`: falling stars/flowers/petals, bounded fireworks/confetti, and wish interaction.
- `index.html` and `style.css`: birthday greeting and responsive layout in rose and gold.
- `.github/workflows/pages.yml`: deployment to GitHub Pages when `main` changes.

To preview locally, run `python -m http.server 8000` in this folder and open http://localhost:8000. The photo is read through Canvas, so use an HTTP server rather than a file URL.

To update the portrait, replace the photo and adjust the normalized eye coordinates in `portrait.js`. Edit the `words` array there to customize the vocabulary. Commit and push to `main` to deploy. GitHub Pages must use **GitHub Actions** as its publishing source.

## Validation

Checked in Chrome: no source-photo pixels or solid photo/eyelid fills painted into the visible portrait, love-word drawing in cached letter layers, eye movement, birthday greeting/name, transparent canvas outside the portrait, colorful celebration and wish feedback, keyboard activation, 390px and 375px phones, landscape layout, reduced-motion rendering, and no JavaScript exceptions. An area-averaged color-tone comparison confirms that the rendered eye contours closely follow the reference image.

Visual direction: a birthday night in rose and gold, with the personal eye portrait as the central element. Palatino/Georgia display type, fine Consolas/Menlo portrait lettering, a dark plum background, and small vector flowers/stars. Design feasibility score: 15. The renderer bounds its canvas resolution and glyph counts; effects pause in hidden tabs and respect reduced motion.

## Credits and license

Adapted from [pranjal-samaiya/animated-ASCII-portrait](https://github.com/pranjal-samaiya/animated-ASCII-portrait), which credits [aiwithaarzoo/animated-ASCII-portrait](https://github.com/aiwithaarzoo/animated-ASCII-portrait) as the original project. MIT licensed; the original copyright and permission notice are retained in `LICENSE`.
