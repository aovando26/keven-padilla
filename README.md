# Keven Padilla — Artist Portfolio

Modern, single-page dark-mode editorial artist portfolio for **Keven Padilla** (Dominican Republic → New York City · R&B / Latin / Pop).

## Structure
- `index.html` — Single-page layout (Hero, Venue Marquee, About, Featured Performances, Socials & Contact Footer)
- `styles.css` — Dark-mode editorial design system, responsive grids, marquee & scroll-reveal styles
- `script.js` — Scroll animations, parallax, inline YouTube embeds, and editable `PERFORMANCE_VENUES` config
- `assets/` — Editorial hero and studio visuals

## Easy Customization
- **Add/edit performance venues:** Update the `PERFORMANCE_VENUES` array at the top of `script.js`.
- **Update press photos:** Replace `assets/hero-stage.jpg` or `assets/studio-nyc.jpg` with your own photography.
- **Edit video titles/links:** Update the cards inside `#performances` in `index.html`.

## Deploying to Netlify
This is a static site with zero build dependencies:
- **Build command:** *(leave empty)*
- **Publish directory:** `.`
